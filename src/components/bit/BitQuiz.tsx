"use client";

import { useId, useState } from "react";
import { isEnglish } from "@/lib/lang";
import { saveQuizScore, useProgress } from "@/lib/progress";
import type { QuizQuestion } from "@/lib/types";
import { useMoveFocus } from "@/lib/useMoveFocus";
import { InlineMd } from "../InlineMd";

type Props = {
  questions: QuizQuestion[];
  /** Chave em quizScores (bitId ou `test:<topicId>`). */
  scoreKey: string;
  label?: string;
  /** Texto extra por pergunta (ex.: título do Bit de origem no BitTest). */
  sources?: string[];
  /** Chamado quando a última pergunta é respondida, com o % de acertos. */
  onFinish?: (percent: number) => void;
};

export function BitQuiz({ questions, scoreKey, label = "BitQuiz", sources, onFinish }: Props) {
  const best = useProgress().quizScores[scoreKey];
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [round, setRound] = useState(0);
  const focusRef = useMoveFocus(round);
  const id = useId();
  const answered = answers.filter((a) => a !== null).length;
  const correct = answers.filter((a, i) => a === questions[i].answer).length;
  const finished = answered === questions.length;
  const percent = Math.round((correct / questions.length) * 100);

  function choose(q: number, option: number) {
    if (answers[q] !== null) return;
    const next = answers.map((a, i) => (i === q ? option : a));
    setAnswers(next);
    if (next.every((a) => a !== null)) {
      const score = Math.round((next.filter((a, i) => a === questions[i].answer).length / questions.length) * 100);
      saveQuizScore(scoreKey, score);
      onFinish?.(score);
    }
  }

  if (questions.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      {questions.map((q, qi) => {
        const chosen = answers[qi];
        const englishOptions = isEnglish(q.options.join(" | "), true);
        return (
          <fieldset
            key={qi}
            ref={qi === 0 ? focusRef : undefined}
            tabIndex={-1}
            aria-labelledby={`${id}-n${qi} ${id}-q${qi}`}
            className="bg-surface border-line m-0 flex flex-col gap-3 rounded-lg border p-[18px]"
          >
            <span id={`${id}-n${qi}`} className="label text-accent-ink">
              {label} · {qi + 1}/{questions.length}
              {sources?.[qi] ? <span className="text-muted"> · {sources[qi]}</span> : null}
            </span>
            <span id={`${id}-q${qi}`} className="font-semibold">
              <InlineMd text={q.question} />
            </span>
            <div className="flex flex-wrap gap-2">
              {q.options.map((opt, oi) => {
                const isAnswer = oi === q.answer;
                const isChosen = chosen === oi;
                let cls = "border-line-strong bg-surface";
                if (chosen !== null && isAnswer) cls = "border-ink bg-accent text-on-accent font-semibold border-2";
                else if (isChosen) cls = "border-error text-error border-2 line-through";
                return (
                  <button
                    key={oi}
                    type="button"
                    className={`min-h-11 rounded-lg border px-4 py-2.5 text-left ${cls} ${chosen === null ? "pressable hover:border-ink" : "cursor-default"}`}
                    onClick={() => choose(qi, oi)}
                    aria-disabled={chosen !== null}
                  >
                    <InlineMd text={opt} likelyEnglish={englishOptions} />
                    {chosen !== null && isAnswer && <span className="sr-only"> (resposta certa)</span>}
                    {isChosen && !isAnswer && <span className="sr-only"> (sua resposta, errada)</span>}
                  </button>
                );
              })}
            </div>
            {chosen !== null && (
              <p className="m-0 text-[15px]" role="status">
                <strong className={chosen === q.answer ? "text-ok" : "text-error"}>
                  {chosen === q.answer ? "Correto!" : "Quase."}
                </strong>{" "}
                {q.explanation ? <InlineMd text={q.explanation} /> : chosen !== q.answer ? <>Resposta: <InlineMd text={q.options[q.answer]} likelyEnglish={englishOptions} />.</> : null}
              </p>
            )}
          </fieldset>
        );
      })}
      <div className="flex flex-wrap items-center justify-between gap-3 text-[15px]">
        {finished ? (
          <>
            <span>
              <strong>
                {correct} de {questions.length}
              </strong>{" "}
              corretas ({percent}%)
            </span>
            <button type="button" className="btn-outline" onClick={() => {
                setAnswers(questions.map(() => null));
                setRound((r) => r + 1);
              }}>
              Refazer
            </button>
          </>
        ) : (
          <span className="text-muted">
            {answered} de {questions.length} respondidas
            {best !== undefined ? ` · melhor resultado: ${best}%` : ""}
          </span>
        )}
      </div>
    </div>
  );
}
