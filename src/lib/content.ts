import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Area, Bit, BitCheckQuestion, BitMeta, Flashcard, QuizQuestion, Tips, Topic } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, "utf8")) as T;
}

function isDir(p: string): boolean {
  return fs.existsSync(p) && fs.statSync(p).isDirectory();
}

const BIT_FILE = /^(\d+)-(.+)\.md$/;

export function getAreas(): Area[] {
  return readJson<Area[]>(path.join(CONTENT_DIR, "areas.json"));
}

export function getArea(slug: string): Area | undefined {
  return getAreas().find((a) => a.slug === slug);
}

function readBitFile(area: string, topic: string, file: string): Bit {
  const match = BIT_FILE.exec(file);
  if (!match) throw new Error(`Nome de Bit inválido: ${area}/${topic}/${file}`);
  const slug = match[2];
  const raw = fs.readFileSync(path.join(CONTENT_DIR, area, topic, file), "utf8");
  const { data, content } = matter(raw);
  if (!data.title || !data.objective) {
    throw new Error(`Bit ${area}/${topic}/${file} precisa de title e objective no frontmatter`);
  }
  return {
    id: `${area}/${topic}/${slug}`,
    slug,
    index: Number(match[1]),
    title: String(data.title),
    objective: String(data.objective),
    minutes: Number(data.minutes ?? 5),
    body: content.trim(),
    flashcards: (data.flashcards ?? []) as Flashcard[],
    quiz: (data.quiz ?? []) as QuizQuestion[],
  };
}

function bitFiles(area: string, topic: string): string[] {
  return fs
    .readdirSync(path.join(CONTENT_DIR, area, topic))
    .filter((f) => BIT_FILE.test(f))
    .sort();
}

function toMeta({ body: _b, flashcards: _f, quiz: _q, ...meta }: Bit): BitMeta {
  return meta;
}

export function getTopics(area: string): Topic[] {
  const dir = path.join(CONTENT_DIR, area);
  if (!isDir(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((t) => fs.existsSync(path.join(dir, t, "topic.json")))
    .map((t) => getTopic(area, t)!)
    .sort((a, b) => a.order - b.order);
}

export function getTopic(area: string, topic: string): Topic | undefined {
  const file = path.join(CONTENT_DIR, area, topic, "topic.json");
  if (!fs.existsSync(file)) return undefined;
  const meta = readJson<Omit<Topic, "id" | "slug" | "area" | "bits">>(file);
  return {
    ...meta,
    id: `${area}/${topic}`,
    slug: topic,
    area,
    bits: bitFiles(area, topic).map((f) => toMeta(readBitFile(area, topic, f))),
  };
}

export function getBits(area: string, topic: string): Bit[] {
  return bitFiles(area, topic).map((f) => readBitFile(area, topic, f));
}

export function getBit(area: string, topic: string, bit: string): Bit | undefined {
  return getBits(area, topic).find((b) => b.slug === bit);
}

export function getAllTopics(): Topic[] {
  return getAreas().flatMap((a) => getTopics(a.slug));
}

export function getBitCheck(): BitCheckQuestion[] {
  return readJson<BitCheckQuestion[]>(path.join(CONTENT_DIR, "bitcheck.json"));
}

export function getTips(): Tips {
  return readJson<Tips>(path.join(CONTENT_DIR, "tips.json"));
}

/** Todos os FlashBits, indexados por cardId, para o BitRecall. */
export function getAllFlashcards(): Record<string, Flashcard & { bitId: string; bitTitle: string }> {
  const out: Record<string, Flashcard & { bitId: string; bitTitle: string }> = {};
  for (const topic of getAllTopics()) {
    for (const bit of getBits(topic.area, topic.slug)) {
      bit.flashcards.forEach((card, i) => {
        out[`${bit.id}#${i}`] = { ...card, bitId: bit.id, bitTitle: bit.title };
      });
    }
  }
  return out;
}
