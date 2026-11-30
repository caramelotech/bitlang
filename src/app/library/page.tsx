import type { Metadata } from "next";
import { AreaGrid } from "@/components/AreaGrid";
import { PageHeader } from "@/components/PageHeader";
import { getAreas, getTopics } from "@/lib/content";

export const metadata: Metadata = { title: "BitLibrary" };

export default function LibraryPage() {
  const areas = getAreas().map((a) => ({ ...a, topicCount: getTopics(a.slug).length }));
  return (
    <>
      <PageHeader eyebrow="BitLibrary" title="Todo o acervo, área por área.">
        <p className="text-ink-2 m-0 max-w-[640px] text-[17px] leading-[1.6]">
          Escolha uma área para ver os tópicos (BitPacks). Cada tópico é um conjunto curto de Bits que você pode estudar
          na ordem ou consultar livremente.
        </p>
      </PageHeader>
      <section className="wrap py-12">
        <AreaGrid areas={areas} tone="surface" />
      </section>
    </>
  );
}
