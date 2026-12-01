"use client";

import { useState } from "react";
import type { Flashcard } from "@/lib/types";
import { InlineMd } from "../InlineMd";

export function FlashCard({ card, label = "FlashBit" }: { card: Flashcard; label?: string }) {
  const [flipped, setFlipped] = useState(false);
  // detail === 0: clique gerado pelo teclado (Enter/Espaço) -> vira sem animação
  const [instant, setInstant] = useState(false);
  return (
    <button
      type="button"
      className="flip block min-h-[168px] w-full cursor-pointer text-left"
      onClick={(e) => {
        setInstant(e.detail === 0);
        setFlipped((f) => !f);
      }}
      aria-pressed={flipped}
      aria-label={flipped ? `Resposta: ${card.back}. Toque para ver a frente.` : `${card.front}. Toque para ver a resposta.`}
    >
      <span className="flip-inner relative grid min-h-[168px]" data-flipped={flipped} data-instant={instant}>
        <span className="flip-face bg-ink text-bg col-start-1 row-start-1 flex flex-col justify-between gap-3 rounded-[10px] p-[18px]">
          <span className="label text-accent-on-dark text-[11px]">{label}</span>
          <span className="font-display text-xl">
            <InlineMd text={card.front} />
          </span>
          <span className="text-on-dark text-[13px]">Toque para ver a resposta</span>
        </span>
        <span className="flip-face flip-back bg-surface border-ink col-start-1 row-start-1 flex flex-col justify-between gap-3 rounded-[10px] border-2 p-[18px]">
          <span className="label text-accent-ink text-[11px]">Resposta</span>
          <span className="font-display text-xl">
            <InlineMd text={card.back} />
          </span>
          <span className="text-muted text-[13px]">Toque para voltar</span>
        </span>
      </span>
    </button>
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
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          className="btn-outline px-3"
          onClick={() => setIndex((i) => i - 1)}
          disabled={index === 0}
        >
          Card anterior
        </button>
        <span className="label text-muted">
          {index + 1} / {cards.length}
        </span>
        <button
          type="button"
          className="btn-outline px-3"
          onClick={() => setIndex((i) => i + 1)}
          disabled={index === cards.length - 1}
        >
          Próximo card
        </button>
      </div>
    </div>
  );
}
