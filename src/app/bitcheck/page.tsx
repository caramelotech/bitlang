import type { Metadata } from "next";
import { BitCheckRunner } from "@/components/BitCheckRunner";
import { PageHeader } from "@/components/PageHeader";
import { getAllTopics, getAreas, getBitCheck } from "@/lib/content";
import { topicHref } from "@/lib/site";

export const metadata: Metadata = { title: "BitCheck" };

export default function BitCheckPage() {
  const areas = getAreas();
  const topics = getAllTopics().map((t) => ({
    id: t.id,
    title: t.title,
    level: t.level,
    href: topicHref(t.area, t.slug),
    area: areas.find((a) => a.slug === t.area)?.title ?? t.area,
  }));

  return (
    <>
      <PageHeader eyebrow="BitCheck · Teste de nivelamento" title="Descubra por onde começar.">
        <p className="text-ink-2 m-0 max-w-[640px] text-[17px] leading-[1.6]">
          Um diagnóstico rápido de gramática e vocabulário para sugerir o nível e os primeiros BitPacks.
        </p>
      </PageHeader>
      <section className="wrap py-12">
        <BitCheckRunner questions={getBitCheck()} topics={topics} />
      </section>
    </>
  );
}
