import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { BitQuiz } from "@/components/bit/BitQuiz";
import { CompleteBitButton } from "@/components/bit/CompleteBitButton";
import { FlashBits } from "@/components/bit/FlashBits";
import { Breadcrumbs } from "@/components/PageHeader";
import { BitBar } from "@/components/progress/BitBar";
import { getAllTopics, getArea, getBit, getBits, getTopic } from "@/lib/content";
import { bitHref, topicHref, withBasePath } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTopics().flatMap((t) => t.bits.map((b) => ({ area: t.area, topic: t.slug, bit: b.slug })));
}

export async function generateMetadata({ params }: PageProps<"/library/[area]/[topic]/[bit]">): Promise<Metadata> {
  const { area, topic, bit } = await params;
  const b = getBit(area, topic, bit);
  return { title: b?.title, description: b?.objective };
}

export default async function BitPage({ params }: PageProps<"/library/[area]/[topic]/[bit]">) {
  const { area: areaSlug, topic: topicSlug, bit: bitSlug } = await params;
  const area = getArea(areaSlug);
  const topic = getTopic(areaSlug, topicSlug);
  const bit = getBit(areaSlug, topicSlug, bitSlug);
  if (!area || !topic || !bit) notFound();

  const bits = getBits(areaSlug, topicSlug);
  const position = bits.findIndex((b) => b.slug === bit.slug);
  const nextBit = bits[position + 1];
  const next = nextBit
    ? { href: bitHref(nextBit.id), label: `Próximo: Bit ${String(position + 2).padStart(2, "0")}` }
    : { href: `${topicHref(topic.area, topic.slug)}test/`, label: "Fazer o BitTest" };

  return (
    <article className="wrap flex flex-col gap-8 py-10 sm:py-14">
      <div className="flex flex-col gap-4">
        <Breadcrumbs
          items={[
            { label: area.title, href: `/library/${area.slug}/` },
            { label: topic.title, href: topicHref(topic.area, topic.slug) },
            { label: `Bit ${String(position + 1).padStart(2, "0")}` },
          ]}
        />
        <div className="max-w-[420px]">
          <BitBar bitIds={topic.bits.map((b) => b.id)} currentId={bit.id} height={10} />
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-10">
        <div className="flex min-w-0 flex-[2_1_560px] flex-col gap-6">
          <header className="flex flex-col gap-3">
            <span className="label text-muted">≈ {bit.minutes} min</span>
            <h1 className="font-display m-0 text-[36px] leading-[1.08] font-bold tracking-[-0.025em] sm:text-[44px]">
              {bit.title}
            </h1>
            <p className="bg-surface border-line text-ink-2 m-0 rounded-[10px] border px-4 py-3">
              <strong className="text-ink">Objetivo:</strong> {bit.objective}
            </p>
          </header>
          <div className="prose-bit">
            <Markdown
              remarkPlugins={[remarkGfm]}
              components={{
                // eslint-disable-next-line @next/next/no-img-element -- export estático, sem otimização de imagem
                img: ({ src, alt }) => <img src={typeof src === "string" ? withBasePath(src) : undefined} alt={alt ?? ""} loading="lazy" />,
                a: ({ href, children }) => {
                  const external = href?.startsWith("http");
                  return (
                    <a
                      href={href ? withBasePath(href) : undefined}
                      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    >
                      {children}
                    </a>
                  );
                },
              }}
            >
              {bit.body}
            </Markdown>
          </div>
        </div>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-8 lg:sticky lg:top-6">
          {bit.flashcards.length > 0 && (
            <section className="flex flex-col gap-3" aria-labelledby="flashbits">
              <h2 id="flashbits" className="label text-accent-ink m-0">
                FlashBits
              </h2>
              <FlashBits cards={bit.flashcards} />
            </section>
          )}
        </aside>
      </div>

      {bit.quiz.length > 0 && (
        <section className="flex max-w-[760px] flex-col gap-3" aria-labelledby="bitquiz">
          <h2 id="bitquiz" className="h2 text-[28px] sm:text-[32px]">
            Teste rápido
          </h2>
          <BitQuiz questions={bit.quiz} scoreKey={bit.id} />
        </section>
      )}

      <div className="border-line border-t pt-8">
        <CompleteBitButton bitId={bit.id} flashcardCount={bit.flashcards.length} next={next} />
      </div>
    </article>
  );
}
