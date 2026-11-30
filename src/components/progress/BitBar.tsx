"use client";

import { useProgress } from "@/lib/progress";

type Props = {
  bitIds: string[];
  /** Bit em curso (tracejado). Por padrão, o primeiro não concluído. */
  currentId?: string;
  height?: number;
  showCount?: boolean;
};

export function BitBar({ bitIds, currentId, height = 36, showCount = false }: Props) {
  const { completedBits } = useProgress();
  const done = bitIds.filter((id) => completedBits[id]).length;
  const current = currentId ?? bitIds.find((id) => !completedBits[id]);
  const label = `${done} de ${bitIds.length} Bits concluídos`;

  return (
    <div className="flex flex-col gap-2">
      {showCount && <span className="text-muted text-[15px]">{label}</span>}
      <div className="flex gap-2" role="img" aria-label={label}>
        {bitIds.map((id) => {
          const state = completedBits[id] ? "done" : id === current ? "current" : "todo";
          return (
            <i
              key={id}
              className={`block flex-1 rounded-[5px] ${
                state === "done"
                  ? "bg-accent"
                  : state === "current"
                    ? "border-ink border-2 border-dashed"
                    : "border-line-strong border-2"
              }`}
              style={{ height }}
            />
          );
        })}
      </div>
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
