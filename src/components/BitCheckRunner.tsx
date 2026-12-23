"use client";

import Link from "next/link";
import { useState } from "react";
import { isEnglish } from "@/lib/lang";
import { saveBitCheck, useProgress } from "@/lib/progress";
import { useMoveFocus } from "@/lib/useMoveFocus";
import type { BitCheckQuestion, Level } from "@/lib/types";
import { InlineMd } from "./InlineMd";

const ORDER: Level[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
const PASS = 0.6;

const LEVEL_TEXT: Record<string, string> = {
  "pre-A1": "Iniciante: comece pelo básico, um Bit de cada vez.",
  A1: "Básico: você entende frases simples do dia a dia.",
  A2: "Básico+: você se vira em situações rotineiras.",
  B1: "Intermediário: você lida com a maioria das situações comuns.",
  B2: "Intermediário+: você se comunica com fluidez em contextos variados.",
  C1: "Avançado.",
  C2: "Proficiente.",
};

type SuggestedTopic = { id: string; title: string; level: Level; href: string; area: string };

/** Maior nível em que a pessoa acertou >= 60%, desde que tenha passado nos anteriores. */
function computeLevel(questions: BitCheckQuestion[], answers: number[]) {
  let level: Level | "pre-A1" = "pre-A1";
  for (const l of ORDER) {
    const idx = questions.map((q, i) => (q.level === l ? i : -1)).filter((i) => i >= 0);
    if (idx.length === 0) break;
    const ok = idx.filter((i) => answers[i] === questions[i].answer).length;
    if (ok / idx.length < PASS) break;
    level = l;
  }
  return level;
}

export function BitCheckRunner({ questions, topics }: { questions: BitCheckQuestion[]; topics: SuggestedTopic[] }) {
  const saved = useProgress().bitcheck;
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const finished = started && step === questions.length;
  const focusRef = useMoveFocus(started ? step : -1);

  function answer(option: number) {
    const next = [...answers, option];
    setAnswers(next);
    if (next.length === questions.length) {
      const score = Math.round((next.filter((a, i) => a === questions[i].answer).length / questions.length) * 100);
      saveBitCheck({ level: computeLevel(questions, next), score, at: new Date().toISOString() });
    }
  }

  if (!started) {
    return (
      <div ref={focusRef} tabIndex={-1} className="card flex max-w-[640px] flex-col gap-4">
        <span className="label text-accent-ink">{questions.length} perguntas · ≈ 5 min</span>
        <p className="m-0 text-[17px] leading-[1.6]">
          As perguntas ficam mais difíceis aos poucos, do A1 ao B2. Responda sem consultar: não existe nota ruim, só
          um ponto de partida.
        </p>
        {saved && (
          <p className="text-muted m-0">
            Último resultado: <strong className="text-ink">{saved.level === "pre-A1" ? "Iniciante" : saved.level}</strong>{" "}
            ({saved.score}% de acertos)
          </p>
        )}
        <button type="button" className="btn-accent self-start" onClick={() => setStarted(true)}>
          {saved ? "Refazer o BitCheck" : "Começar o BitCheck"}
        </button>
      </div>
    );
  }

  if (finished) {
    const level = computeLevel(questions, answers);
    const correct = answers.filter((a, i) => a === questions[i].answer).length;
    const target: Level = level === "pre-A1" ? "A1" : level;
    let suggested = topics.filter((t) => t.level === target);
    if (suggested.length === 0) suggested = topics;
    return (
      <div key="resultado" className="flex max-w-[760px] flex-col gap-6">
        <div ref={focusRef} tabIndex={-1} className="card night flex flex-col gap-3">
          <span className="label text-accent-on-dark">Seu nível sugerido</span>
          <span className="text-[56px] leading-none font-bold">
            {level === "pre-A1" ? "Iniciante" : level}
          </span>
          <p className="text-on-dark m-0">{LEVEL_TEXT[level]}</p>
          <p className="text-on-dark m-0 text-sm">
            {correct} de {questions.length} corretas. Resultado salvo neste navegador.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="label text-accent-ink m-0">Sugestões para começar</h2>
          {suggested.map((t) => (
            <Link key={t.id} href={t.href} className="card hover:border-ink flex items-center justify-between gap-3 p-5">
              <span className="flex flex-col">
                <span className="text-xl font-bold">
                  <InlineMd text={t.title} />
                </span>
                <span className="text-muted text-sm">{t.area}</span>
              </span>
              <span className="tag">{t.level}</span>
            </Link>
          ))}
        </div>
        <button
          type="button"
          className="btn-outline self-start"
          onClick={() => {
            setAnswers([]);
            setStarted(false);
          }}
        >
          Refazer
        </button>
      </div>
    );
  }

  const q = questions[step];
  return (
    <div className="flex max-w-[640px] flex-col gap-5">
      <div className="flex gap-1" role="img" aria-label={`Pergunta ${step + 1} de ${questions.length}`}>
        {questions.map((_, i) => (
          <i key={i} className={`block h-2 flex-1 rounded-sm ${i < step ? "bg-accent" : i === step ? "bg-ink" : "bg-line"}`} />
        ))}
      </div>
      <div className="card flex flex-col gap-4">
        <span className="label text-muted">
          Pergunta {step + 1} de {questions.length}
        </span>
        <p id="bitcheck-pergunta" ref={focusRef} tabIndex={-1} className="m-0 text-[26px] font-bold">
          <InlineMd text={q.question} />
        </p>
        <div className="flex flex-col gap-2" role="group" aria-labelledby="bitcheck-pergunta">
          {q.options.map((opt, oi) => (
            <button
              key={`${step}-${oi}`}
              type="button"
              className="pressable border-line-strong bg-surface hover:border-ink min-h-12 rounded-lg border px-4 py-3 text-left"
              onClick={() => answer(oi)}
            >
              <InlineMd text={opt} likelyEnglish={isEnglish(q.options.join(" | "), true)} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
