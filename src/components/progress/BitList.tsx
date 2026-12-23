"use client";

import Link from "next/link";
import { useProgress } from "@/lib/progress";
import { bitHref } from "@/lib/site";
import type { BitMeta } from "@/lib/types";
import { InlineMd } from "../InlineMd";

/** Lista numerada de Bits com status (Feito / Em curso / -), como no card do design. */
export function BitList({ bits, compact = false }: { bits: BitMeta[]; compact?: boolean }) {
  const { completedBits } = useProgress();
  const current = bits.find((b) => !completedBits[b.id])?.id;

  return (
    <ol className="m-0 flex list-none flex-col p-0 text-[15px]">
      {bits.map((b, i) => {
        const done = Boolean(completedBits[b.id]);
        const isCurrent = b.id === current;
        return (
          <li key={b.id} className="border-line border-b last:border-b-0">
            <Link
              href={bitHref(b.id)}
              className={`flex items-center justify-between gap-4 ${compact ? "py-2.5" : "py-4"} ${
                isCurrent ? "font-semibold" : done ? "" : "text-muted"
              }`}
            >
              <span className="flex min-w-0 flex-col gap-0.5">
                <span>
                  {String(i + 1).padStart(2, "0")} · <InlineMd text={b.title} />
                </span>
                {!compact && <span className="text-muted text-sm font-normal">{b.objective}</span>}
              </span>
              <span className={`label shrink-0 ${done ? "text-accent-ink" : "text-ink"}`}>
                {done ? "Feito" : isCurrent ? "Em curso" : "-"}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
