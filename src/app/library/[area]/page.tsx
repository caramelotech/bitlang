import type { Metadata } from "next";
import Link from "next/link";
import { InlineMd } from "@/components/InlineMd";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { BitBar } from "@/components/progress/BitBar";
import { getArea, getAreas, getTopics } from "@/lib/content";
import { SITE, topicHref } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAreas().map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/library/[area]">): Promise<Metadata> {
  const { area } = await params;
  return { title: getArea(area)?.title };
}

export default async function AreaPage({ params }: PageProps<"/library/[area]">) {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();
  const topics = getTopics(slug);

  return (
    <>
      <PageHeader crumbs={[{ label: "BitLibrary", href: "/library/" }, { label: area.title }]} title={area.title}>
        <p className="text-ink-2 m-0 max-w-[640px] text-[17px] leading-[1.6]">{area.description}</p>
      </PageHeader>
      <section className="wrap py-12">
        {topics.length === 0 ? (
          <div className="card flex max-w-[640px] flex-col gap-3">
            <span className="label text-muted">Em breve</span>
            <p className="m-0 text-[17px]">Esta área ainda não tem tópicos publicados.</p>
            <p className="text-muted m-0">
              O BitLang é open source: você pode propor o primeiro BitPack de {area.title} no{" "}
              <a href={SITE.repo} className="text-accent-ink underline" target="_blank" rel="noreferrer">
                repositório
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-4">
            {topics.map((t) => (
              <Link key={t.id} href={topicHref(t.area, t.slug)} className="card hover:border-ink flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="label text-muted">BitPack · {t.bits.length} Bits</span>
                  <span className="tag">{t.level}</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[26px] font-bold tracking-[-0.02em]">
                    <InlineMd text={t.title} />
                  </span>
                  <span className="text-ink-2">{t.description}</span>
                </div>
                <BitBar bits={t.bits} height={14} showCount />
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
