"use client";

import Link from "next/link";
import { useProgress } from "@/lib/progress";
import { bitHref } from "@/lib/site";

type BarBit = { id: string; title: string };

type Props = {
  bits: BarBit[];
  /** Bit aberto na página. Por padrão, o primeiro não concluído. */
  currentId?: string;
  /** Altura visual de cada traço. */
  height?: number;
  /** Mostra "N de M Bits concluídos". */
  showCount?: boolean;
  /** Cada traço vira um link para o Bit. Não use dentro de outro link. */
  linked?: boolean;
};

const MIN_HIT = 24; // área mínima de toque (px), mesmo com traço baixo

export function BitBar({ bits, currentId, height = 36, showCount = false, linked = false }: Props) {
  const { completedBits } = useProgress();
  const done = bits.filter((b) => completedBits[b.id]).length;
  const current = currentId ?? bits.find((b) => !completedBits[b.id])?.id;
  const label = `${done} de ${bits.length} Bits concluídos`;
  const pad = linked ? Math.max(0, (MIN_HIT - height) / 2) : 0;

  return (
    <div className="flex flex-col gap-2">
      {showCount && <span className="text-muted text-[15px]">{label}</span>}
      <ol
        className="m-0 flex list-none gap-2 p-0"
        aria-label={showCount ? "Bits do tópico" : label}
      >
        {bits.map((b, i) => {
          const isDone = Boolean(completedBits[b.id]);
          const isCurrent = b.id === current;
          const status = isDone ? "concluído" : isCurrent ? "em curso" : "pendente";
          const segment = (
            <i
              aria-hidden="true"
              className={`block w-full rounded-[5px] transition-[background-color,border-color,box-shadow] duration-150 ease-out ${
                isDone ? "bg-accent" : isCurrent ? "border-ink border-2 border-dashed" : "border-line-strong border-2"
              } ${isDone && isCurrent && linked ? "ring-ink ring-2 ring-offset-2 ring-offset-bg" : ""} ${
                linked && !isDone ? "group-hover:border-ink" : ""
              }`}
              style={{ height }}
            />
          );
          const name = `Bit ${String(i + 1).padStart(2, "0")}: ${b.title} (${status})`;
          return (
            <li key={b.id} className="flex-1">
              {linked ? (
                <Link
                  href={bitHref(b.id)}
                  title={name}
                  aria-label={name}
                  aria-current={isCurrent ? "step" : undefined}
                  className="group focus-visible:outline-ink block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ paddingBlock: pad }}
                >
                  {segment}
                </Link>
              ) : (
                <span className="sr-only">{name}</span>
              )}
              {!linked && segment}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function BitCount({ bitIds }: { bitIds: string[] }) {
  const { completedBits } = useProgress();
  const done = bitIds.filter((id) => completedBits[id]).length;
  return (
    <>
      {done} de {bitIds.length} Bits concluídos
    </>
  );
}
