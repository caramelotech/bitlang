import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BitQuiz } from "@/components/bit/BitQuiz";
import { PageHeader } from "@/components/PageHeader";
import { getAllTopics, getArea, getBits, getTopic } from "@/lib/content";
import { topicHref } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTopics().map((t) => ({ area: t.area, topic: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/library/[area]/[topic]/test">): Promise<Metadata> {
  const { area, topic } = await params;
  return { title: `BitTest · ${getTopic(area, topic)?.title}` };
}

export default async function TopicTestPage({ params }: PageProps<"/library/[area]/[topic]/test">) {
  const { area: areaSlug, topic: topicSlug } = await params;
  const area = getArea(areaSlug);
  const topic = getTopic(areaSlug, topicSlug);
  if (!area || !topic) notFound();

  const bits = getBits(areaSlug, topicSlug);
  const questions = bits.flatMap((b) => b.quiz);
  const sources = bits.flatMap((b, i) => b.quiz.map(() => `Bit ${String(i + 1).padStart(2, "0")}`));

  return (
    <>
      <PageHeader
        crumbs={[
          { label: area.title, href: `/library/${area.slug}/` },
          { label: topic.title, href: topicHref(topic.area, topic.slug) },
          { label: "BitTest" },
        ]}
        eyebrow="BitTest"
        title={topic.title}
      >
        <p className="text-ink-2 m-0 max-w-[640px] text-[17px] leading-[1.6]">
          {questions.length} perguntas sobre todos os Bits deste tópico. O melhor resultado fica salvo no seu navegador.
        </p>
      </PageHeader>
      <section className="wrap max-w-[808px] py-12">
        <BitQuiz questions={questions} scoreKey={`test:${topic.id}`} label="BitTest" sources={sources} />
      </section>
    </>
  );
}
