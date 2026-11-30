"use client";

import { useProgress } from "@/lib/progress";

export function TestScore({ scoreKey }: { scoreKey: string }) {
  const score = useProgress().quizScores[scoreKey];
  if (score === undefined) return null;
  return <span className="label text-accent-on-dark">Melhor resultado: {score}%</span>;
}
