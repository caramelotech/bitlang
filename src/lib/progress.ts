"use client";

import { useSyncExternalStore } from "react";
import type { Level } from "./types";

/** Caixas do Leitner: índice = caixa - 1, valor = dias até a próxima revisão. */
export const LEITNER_INTERVALS = [1, 2, 4, 8, 16] as const;

export type RecallCard = { box: number; due: string };

export type ProgressState = {
  version: 1;
  /** bitId -> data ISO da conclusão */
  completedBits: Record<string, string>;
  /** bitId ou `test:<topicId>` -> % de acertos (0-100) */
  quizScores: Record<string, number>;
  /** cardId (`<bitId>#<i>`) -> agendamento */
  recall: Record<string, RecallCard>;
  bitcheck?: { level: Level | "pre-A1"; score: number; at: string };
  streak: { last: string; count: number };
};

const KEY = "bitlang:v1";

const EMPTY: ProgressState = {
  version: 1,
  completedBits: {},
  quizScores: {},
  recall: {},
  streak: { last: "", count: 0 },
};

export function today(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

let cachedRaw: string | null = null;
let cachedState: ProgressState = EMPTY;
const listeners = new Set<() => void>();

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function getSnapshot(): ProgressState {
  const raw = readRaw();
  if (raw === cachedRaw) return cachedState;
  cachedRaw = raw;
  try {
    const parsed = raw ? (JSON.parse(raw) as Partial<ProgressState>) : {};
    cachedState = { ...EMPTY, ...parsed, version: 1 };
  } catch {
    cachedState = EMPTY;
  }
  return cachedState;
}

function getServerSnapshot(): ProgressState {
  return EMPTY;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function write(update: (s: ProgressState) => ProgressState): void {
  const next = update(getSnapshot());
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // modo privado ou armazenamento cheio: mantém só em memória
    cachedRaw = JSON.stringify(next);
    cachedState = next;
  }
  listeners.forEach((l) => l());
}

function touchStreak(s: ProgressState): ProgressState["streak"] {
  const t = today();
  if (s.streak.last === t) return s.streak;
  const count = s.streak.last === today(-1) ? s.streak.count + 1 : 1;
  return { last: t, count };
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** BitStreak atual: zera se o último estudo foi antes de ontem. */
export function currentStreak(s: ProgressState): number {
  return s.streak.last === today() || s.streak.last === today(-1) ? s.streak.count : 0;
}

export function completeBit(bitId: string, flashcardCount: number): void {
  write((s) => {
    const recall = { ...s.recall };
    for (let i = 0; i < flashcardCount; i++) {
      const id = `${bitId}#${i}`;
      recall[id] ??= { box: 1, due: today(LEITNER_INTERVALS[0]) };
    }
    return {
      ...s,
      completedBits: { ...s.completedBits, [bitId]: s.completedBits[bitId] ?? new Date().toISOString() },
      recall,
      streak: touchStreak(s),
    };
  });
}

export function uncompleteBit(bitId: string): void {
  write((s) => {
    const { [bitId]: _removed, ...completedBits } = s.completedBits;
    return { ...s, completedBits };
  });
}

export function saveQuizScore(key: string, percent: number): void {
  write((s) => ({
    ...s,
    quizScores: { ...s.quizScores, [key]: Math.max(percent, s.quizScores[key] ?? 0) },
    streak: touchStreak(s),
  }));
}

export function reviewCard(cardId: string, correct: boolean): void {
  write((s) => {
    const current = s.recall[cardId] ?? { box: 1, due: today() };
    const box = correct ? Math.min(current.box + 1, LEITNER_INTERVALS.length) : 1;
    return {
      ...s,
      recall: { ...s.recall, [cardId]: { box, due: today(LEITNER_INTERVALS[box - 1]) } },
      streak: touchStreak(s),
    };
  });
}

export function saveBitCheck(result: NonNullable<ProgressState["bitcheck"]>): void {
  write((s) => ({ ...s, bitcheck: result, streak: touchStreak(s) }));
}

export function resetProgress(): void {
  write(() => EMPTY);
}

export function dueCards(s: ProgressState): string[] {
  const t = today();
  return Object.entries(s.recall)
    .filter(([, c]) => c.due <= t)
    .map(([id]) => id);
}
