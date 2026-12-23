"use client";

import Link from "next/link";
import { completeBit, useProgress } from "@/lib/progress";
import type { QuizQuestion } from "@/lib/types";
import { BitQuiz } from "./BitQuiz";

type Props = {
  bitId: string;
  flashcardCount: number;
  questions: QuizQuestion[];
  next: { href: string; label: string };
};

/**
 * Teste rápido + ação única do Bit (docs/fluxo-do-bit.md).
 * Terminar o teste conclui o Bit; só então aparece o botão de avançar.
 */
export function BitPractice({ bitId, flashcardCount, questions, next }: Props) {
  const done = Boolean(useProgress().completedBits[bitId]);
  const hasQuiz = questions.length > 0;

  return (
    <div className="flex max-w-[760px] flex-col gap-4">
      {hasQuiz && (
        <section className="flex flex-col gap-3" aria-labelledby="bitquiz">
          <h2 id="bitquiz" className="h2 text-[28px] sm:text-[32px]">
            Teste rápido
          </h2>
          <BitQuiz questions={questions} scoreKey={bitId} onFinish={() => completeBit(bitId, flashcardCount)} />
        </section>
      )}

      <div
        className="border-line flex min-h-[76px] flex-wrap items-center justify-between gap-3 border-t pt-5"
        aria-live="polite"
      >
        {done ? (
          <>
            <span key="done" className="appear label text-accent-ink flex items-center gap-2">
              <i className="bit bg-accent size-4" aria-hidden="true" /> Bit concluído
            </span>
            <Link key="next" href={next.href} className="appear btn-secondary">
              {next.label} <span aria-hidden="true">→</span>
            </Link>
          </>
        ) : hasQuiz ? (
          <span className="text-muted text-[15px]">Termine o teste rápido para liberar o próximo Bit.</span>
        ) : (
          <Link href={next.href} className="btn-secondary ml-auto" onClick={() => completeBit(bitId, flashcardCount)}>
            Concluir e seguir: {next.label.replace(/^Próximo: /, "")} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </div>
  );
}
