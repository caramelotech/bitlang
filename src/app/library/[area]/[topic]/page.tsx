import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { BitBar } from "@/components/progress/BitBar";
import { BitList } from "@/components/progress/BitList";
import { TestScore } from "@/components/progress/TestScore";
import { getAllTopics, getArea, getBits, getTopic } from "@/lib/content";
import { bitHref, topicHref } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTopics().map((t) => ({ area: t.area, topic: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/library/[area]/[topic]">): Promise<Metadata> {
  const { area, topic } = await params;
  return { title: getTopic(area, topic)?.title };
}

export default async function TopicPage({ params }: PageProps<"/library/[area]/[topic]">) {
  const { area: areaSlug, topic: topicSlug } = await params;
  const area = getArea(areaSlug);
  const topic = getTopic(areaSlug, topicSlug);
  if (!area || !topic) notFound();
  const questionCount = getBits(areaSlug, topicSlug).reduce((n, b) => n + b.quiz.length, 0);
  const minutes = topic.bits.reduce((n, b) => n + b.minutes, 0);

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "BitLibrary", href: "/library/" },
          { label: area.title, href: `/library/${area.slug}/` },
          { label: topic.title },
        ]}
        eyebrow={`BitPack · ${topic.level} · ≈ ${minutes} min`}
        title={topic.title}
      >
        <p className="text-ink-2 m-0 max-w-[640px] text-[17px] leading-[1.6]">{topic.description}</p>
      </PageHeader>
      <section className="wrap flex flex-wrap items-start gap-8 py-12">
        <div className="card flex min-w-0 flex-[2_1_480px] flex-col gap-5">
          <BitBar bitIds={topic.bits.map((b) => b.id)} showCount />
          <BitList bits={topic.bits} />
        </div>
        <aside className="flex min-w-0 flex-[1_1_280px] flex-col gap-4">
          <div className="card bg-ink border-ink text-bg flex flex-col gap-3">
            <span className="label text-accent-on-dark">BitTest</span>
            <p className="font-display m-0 text-[22px] font-bold">Avalie o tópico inteiro</p>
            <p className="text-on-dark m-0 text-[15px]">
              {questionCount} perguntas reunindo os quizzes de todos os Bits deste BitPack.
            </p>
            <TestScore scoreKey={`test:${topic.id}`} />
            <Link href={`${topicHref(topic.area, topic.slug)}test/`} className="btn-accent">
              Fazer o BitTest
            </Link>
          </div>
          {topic.bits[0] && (
            <Link href={bitHref(topic.bits[0].id)} className="btn-outline">
              Começar do Bit 01
            </Link>
          )}
        </aside>
      </section>
    </>
  );
}
