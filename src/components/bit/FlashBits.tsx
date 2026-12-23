"use client";

import { useState } from "react";
import type { Flashcard } from "@/lib/types";
import { InlineMd } from "../InlineMd";

export function FlashCard({ card, label = "FlashBit" }: { card: Flashcard; label?: string }) {
  const [flipped, setFlipped] = useState(false);
  // detail === 0: clique gerado pelo teclado (Enter/Espaço) -> vira sem animação
  const [instant, setInstant] = useState(false);
  return (
    <>
      <button
        type="button"
        className="flip block min-h-[168px] w-full cursor-pointer text-left"
        onClick={(e) => {
          setInstant(e.detail === 0);
          setFlipped((f) => !f);
        }}
      >
        <span className="flip-inner relative grid min-h-[168px]" data-flipped={flipped} data-instant={instant}>
          <span
            aria-hidden={flipped}
            className="flip-face night border col-start-1 row-start-1 flex flex-col justify-between gap-3 rounded-lg p-[18px]"
          >
            <span className="label text-accent-on-dark">{label}</span>
            <span className="text-xl">
              <InlineMd text={card.front} />
            </span>
            <span className="text-on-dark text-[13px]">Toque para ver a resposta</span>
          </span>
          <span
            aria-hidden={!flipped}
            className="flip-face flip-back bg-surface border-ink col-start-1 row-start-1 flex flex-col justify-between gap-3 rounded-lg border-2 p-[18px]"
          >
            <span className="label text-accent-ink">Resposta</span>
            <span className="text-xl">
              <InlineMd text={card.back} likelyEnglish />
            </span>
            <span className="text-muted text-[13px]">Toque para voltar</span>
          </span>
        </span>
      </button>
      {/* Anuncia a resposta: leitores de tela não releem o botão ao virar */}
      <span className="sr-only" role="status">
        {flipped && <InlineMd text={card.back} likelyEnglish />}
      </span>
    </>
  );
}

export function FlashBits({ cards }: { cards: Flashcard[] }) {
  const [index, setIndex] = useState(0);
  if (cards.length === 0) return null;
  const card = cards[index];

  return (
    <div className="flex flex-col gap-3">
      {/* key força o cartão a voltar para a frente ao trocar */}
      <FlashCard key={index} card={card} />
      {/* aria-disabled em vez de disabled: no último card, o botão não perde o foco */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          className="btn-outline px-3"
          onClick={() => setIndex((i) => Math.max(i - 1, 0))}
          aria-disabled={index === 0}
        >
          Card anterior
        </button>
        <span className="label text-muted" role="status">
          <span className="sr-only">Card </span>
          {index + 1} / {cards.length}
        </span>
        <button
          type="button"
          className="btn-outline px-3"
          onClick={() => setIndex((i) => Math.min(i + 1, cards.length - 1))}
          aria-disabled={index === cards.length - 1}
        >
          Próximo card
        </button>
      </div>
    </div>
  );
}
