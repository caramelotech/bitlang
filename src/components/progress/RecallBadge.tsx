"use client";

import { dueCards, useProgress } from "@/lib/progress";

export function RecallBadge() {
  const due = dueCards(useProgress()).length;
  if (due === 0) return null;
  return (
    <span
      className="bg-accent text-on-accent rounded px-1.5 py-0.5 font-mono text-[13px] font-medium"
      aria-label={`${due} revisões pendentes`}
    >
      {due}
    </span>
  );
}
