import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { RecallSession } from "@/components/RecallSession";
import { getAllFlashcards } from "@/lib/content";

export const metadata: Metadata = { title: "BitRecall" };

export default function RecallPage() {
  return (
    <>
      <PageHeader eyebrow="BitRecall · Revisão espaçada" title="Lembre antes de esquecer.">
        <p className="text-ink-2 m-0 max-w-[640px] text-[17px] leading-[1.6]">
          Os FlashBits dos Bits que você concluiu voltam em intervalos cada vez maiores: 1, 2, 4, 8 e 16 dias. Acertou,
          o card sobe de caixa; errou, volta para o começo.
        </p>
      </PageHeader>
      <section className="wrap py-12">
        <RecallSession cards={getAllFlashcards()} />
      </section>
    </>
  );
}
