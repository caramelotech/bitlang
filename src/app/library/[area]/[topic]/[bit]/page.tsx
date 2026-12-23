import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { BitPractice } from "@/components/bit/BitPractice";
import { InlineMd } from "@/components/InlineMd";
import { FlashBits } from "@/components/bit/FlashBits";
import { ScrollTable } from "@/components/bit/ScrollTable";
import { Breadcrumbs } from "@/components/PageHeader";
import { BitBar, BitCount } from "@/components/progress/BitBar";
import { getAllTopics, getArea, getBit, getBits, getTopic } from "@/lib/content";
import { rehypeEnglish } from "@/lib/rehypeEnglish";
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
        <div className="flex max-w-[520px] flex-col gap-1.5">
          <BitBar bits={topic.bits} currentId={bit.id} height={10} linked />
          <span className="text-muted text-sm">
            <BitCount bitIds={topic.bits.map((b) => b.id)} />
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-10">
        <div className="flex min-w-0 flex-[2_1_560px] flex-col gap-6">
          <header className="flex flex-col gap-3">
            <span className="label text-muted">≈ {bit.minutes} min</span>
            <h1 className="m-0 text-[36px] leading-[1.1] font-bold tracking-[-0.02em] sm:text-[44px]">
              <InlineMd text={bit.title} />
            </h1>
            <p className="bg-surface border-line text-ink-2 m-0 rounded-lg border px-4 py-3">
              <strong className="text-ink">Objetivo:</strong> <InlineMd text={bit.objective} />
            </p>
          </header>
          <div className="prose-bit">
            <Markdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeEnglish]}
              components={{
                // eslint-disable-next-line @next/next/no-img-element -- export estático, sem otimização de imagem
                img: ({ src, alt }) => <img src={typeof src === "string" ? withBasePath(src) : undefined} alt={alt ?? ""} loading="lazy" />,
                table: ({ children }) => <ScrollTable>{children}</ScrollTable>,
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

      <BitPractice bitId={bit.id} flashcardCount={bit.flashcards.length} questions={bit.quiz} next={next} />
    </article>
  );
}
