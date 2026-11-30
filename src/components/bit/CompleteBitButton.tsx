"use client";

import Link from "next/link";
import { completeBit, uncompleteBit, useProgress } from "@/lib/progress";

type Props = {
  bitId: string;
  flashcardCount: number;
  next?: { href: string; label: string };
};

export function CompleteBitButton({ bitId, flashcardCount, next }: Props) {
  const done = Boolean(useProgress().completedBits[bitId]);

  return (
    <div className="flex flex-wrap items-center gap-3">
      {done ? (
        <>
          <span className="label text-accent-ink flex items-center gap-2">
            <i className="bit bg-accent size-4" aria-hidden="true" /> Bit concluído
          </span>
          <button type="button" className="btn text-muted px-3 underline" onClick={() => uncompleteBit(bitId)}>
            Desfazer
          </button>
        </>
      ) : (
        <button type="button" className="btn-accent" onClick={() => completeBit(bitId, flashcardCount)}>
          Concluir Bit
        </button>
      )}
      {next && (
        <Link href={next.href} className={done ? "btn-dark" : "btn-outline"}>
          {next.label}
        </Link>
      )}
    </div>
  );
}
