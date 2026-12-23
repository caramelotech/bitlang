"use client";

import Link from "next/link";
import { useState } from "react";
import { dueCards, LEITNER_INTERVALS, reviewCard, today, useProgress } from "@/lib/progress";
import { bitHref } from "@/lib/site";
import type { Flashcard } from "@/lib/types";
import { useMoveFocus } from "@/lib/useMoveFocus";
import { InlineMd } from "./InlineMd";

type Card = Flashcard & { bitId: string; bitTitle: string };

export function RecallSession({ cards }: { cards: Record<string, Card> }) {
  const progress = useProgress();
  // Fila fixada no início da sessão, para os cards revisados não sumirem no meio.
  const [queue, setQueue] = useState<string[] | null>(null);
  const [pos, setPos] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const focusRef = useMoveFocus(queue ? `${pos}-${revealed}` : "");

  const known = Object.keys(progress.recall).filter((id) => cards[id]);
  const due = dueCards(progress).filter((id) => cards[id]);
  const boxes = LEITNER_INTERVALS.map((_, i) => known.filter((id) => progress.recall[id].box === i + 1).length);
  const nextDue = known
    .map((id) => progress.recall[id].due)
    .filter((d) => d > today())
    .sort()[0];

  if (queue && pos < queue.length) {
    const id = queue[pos];
    const card = cards[id];
    const grade = (correct: boolean) => {
      reviewCard(id, correct);
      setRevealed(false);
      setPos((p) => p + 1);
    };
    return (
      <div className="flex max-w-[560px] flex-col gap-4">
        <span className="label text-muted">
          {pos + 1} de {queue.length} · <Link href={bitHref(card.bitId)}>
            <InlineMd text={card.bitTitle} />
          </Link>
        </span>
        <div className="card flex min-h-[220px] flex-col justify-between gap-6 p-7">
          <p ref={revealed ? undefined : focusRef} tabIndex={-1} className="m-0 text-[28px] font-bold">
            <InlineMd text={card.front} />
          </p>
          {revealed ? (
            <p ref={focusRef} tabIndex={-1} className="border-line text-ink-2 m-0 border-t pt-4 text-xl">
              <InlineMd text={card.back} likelyEnglish />
            </p>
          ) : (
            <button type="button" className="btn-secondary self-start" onClick={() => setRevealed(true)}>
              Mostrar resposta
            </button>
          )}
        </div>
        {revealed && (
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn-outline flex-1" onClick={() => grade(false)}>
              Errei · volta para a caixa 1
            </button>
            <button type="button" className="btn-accent flex-1" onClick={() => grade(true)}>
              Acertei · sobe uma caixa
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex max-w-[760px] flex-col gap-6">
      {queue && (
        <p ref={focusRef} tabIndex={-1} className="label text-accent-ink m-0">
          Sessão concluída: {queue.length} {queue.length === 1 ? "card revisado" : "cards revisados"}.
        </p>
      )}
      <div className="card flex flex-col gap-4">
        <span className="text-[40px] leading-none font-bold">
          {due.length} {due.length === 1 ? "card para hoje" : "cards para hoje"}
        </span>
        {known.length === 0 ? (
          <p className="text-ink-2 m-0">
            Ainda não há FlashBits no seu BitRecall. Eles entram aqui quando você conclui um Bit e voltam no dia
            certo para revisão.
          </p>
        ) : due.length === 0 ? (
          <p className="text-ink-2 m-0">Tudo em dia. {nextDue ? `Próxima revisão em ${formatDate(nextDue)}.` : ""}</p>
        ) : null}
        {due.length > 0 ? (
          <button
            type="button"
            className="btn-accent self-start"
            onClick={() => {
              setQueue(due);
              setPos(0);
              setRevealed(false);
            }}
          >
            Começar revisão
          </button>
        ) : (
          <Link href="/library/" className="btn-secondary self-start">
            Estudar um Bit
          </Link>
        )}
      </div>
      {known.length > 0 && (
        <div className="flex flex-col gap-3">
          <h2 className="label text-accent-ink m-0">Caixas do Leitner</h2>
          <div className="grid grid-cols-5 gap-2">
            {boxes.map((n, i) => (
              <div key={i} className="card flex flex-col items-start gap-1 p-3 sm:p-4">
                <span className="label text-muted">Caixa {i + 1}</span>
                <span className="text-2xl font-bold">{n}</span>
                <span className="text-muted text-xs">a cada {LEITNER_INTERVALS[i]}d</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}
