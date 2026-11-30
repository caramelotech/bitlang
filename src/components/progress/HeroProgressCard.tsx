"use client";

import Link from "next/link";
import { currentStreak, dueCards, useProgress } from "@/lib/progress";
import { bitHref, topicHref } from "@/lib/site";
import type { Topic } from "@/lib/types";
import { BitBar } from "./BitBar";
import { BitList } from "./BitList";

type Props = {
  /** Tópicos com o rótulo "Module NN - Área" já calculado no servidor. */
  topics: (Topic & { moduleLabel: string })[];
};

/** Card de progresso do hero: tópico mais recente em andamento, ou o primeiro como convite. */
export function HeroProgressCard({ topics }: Props) {
  const progress = useProgress();
  const { completedBits } = progress;

  let topic = topics[0];
  let latest = "";
  for (const t of topics) {
    for (const b of t.bits) {
      const at = completedBits[b.id];
      if (at && at > latest && t.bits.some((x) => !completedBits[x.id])) {
        latest = at;
        topic = t;
      }
    }
  }
  if (!topic) return null;

  const next = topic.bits.find((b) => !completedBits[b.id]);
  const nextIndex = next ? topic.bits.indexOf(next) + 1 : 0;
  const streak = currentStreak(progress);
  const due = dueCards(progress).length;

  return (
    <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5">
      <div className="card flex flex-col gap-5 p-7 shadow-[0_20px_40px_-24px_rgba(18,20,23,.25)]">
        <div className="flex items-center justify-between gap-3">
          <span className="label text-muted">{topic.moduleLabel}</span>
          <span className="label bg-ink rounded-md px-2 py-[5px] text-[11px] text-white">{topic.level}</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <Link
            href={topicHref(topic.area, topic.slug)}
            className="font-display text-[34px] font-bold tracking-[-0.02em]"
          >
            {topic.title}
          </Link>
        </div>
        <BitBar bitIds={topic.bits.map((b) => b.id)} showCount />
        <BitList bits={topic.bits} compact />
        {next ? (
          <Link href={bitHref(next.id)} className="btn-dark">
            {latest ? "Continuar" : "Começar"} Bit {String(nextIndex).padStart(2, "0")}
          </Link>
        ) : (
          <Link href={`${topicHref(topic.area, topic.slug)}test/`} className="btn-dark">
            Fazer o BitTest
          </Link>
        )}
      </div>
      <div className="flex flex-wrap gap-3.5">
        <div className="card flex-[1_1_140px] px-[18px] py-4">
          <span className="label text-muted text-[11px]">BitStreak</span>
          <div className="font-display text-[26px] font-bold">
            {streak} {streak === 1 ? "dia" : "dias"}
          </div>
        </div>
        <Link href="/recall/" className="card flex-[1_1_140px] px-[18px] py-4">
          <span className="label text-muted text-[11px]">BitRecall</span>
          <div className="font-display text-[26px] font-bold">
            {due} {due === 1 ? "revisão" : "revisões"}
          </div>
        </Link>
      </div>
    </div>
  );
}
