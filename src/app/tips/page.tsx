import type { Metadata } from "next";
import Link from "next/link";
import { InlineMd } from "@/components/InlineMd";
import { PageHeader } from "@/components/PageHeader";
import { getTips } from "@/lib/content";
import type { Resource } from "@/lib/types";

export const metadata: Metadata = { title: "Dicas para aprender inglês" };

// Uma cor por etapa da rotina: mesma ordem no relógio e na legenda
const STEP_COLORS = [
  { swatch: "bg-accent", css: "var(--color-accent)" },
  { swatch: "bg-accent-ink", css: "var(--color-accent-ink)" },
  { swatch: "bg-ink-2", css: "var(--color-ink-2)" },
  { swatch: "bg-line-strong", css: "var(--color-line-strong)" },
];

const LANGUAGE_LABEL: Record<Resource["language"], string> = {
  en: "Em inglês",
  pt: "Em português",
};

const bin = (n: number) => n.toString(2).padStart(4, "0");

export default function TipsPage() {
  const { routine, tips, youtube, podcasts } = getTips();

  const total = routine.steps.reduce((sum, s) => sum + s.minutes, 0);
  const stops = routine.steps.map((s, i) => {
    const before = routine.steps.slice(0, i).reduce((sum, p) => sum + p.minutes, 0);
    const from = (before / total) * 360;
    const to = ((before + s.minutes) / total) * 360;
    return `${STEP_COLORS[i % STEP_COLORS.length].css} ${from}deg ${to}deg`;
  });

  return (
    <>
      <PageHeader eyebrow="Dicas" title="Como estudar inglês todos os dias.">
        <p className="text-ink-2 m-0 max-w-[640px] text-[17px] leading-[1.6]">
          Uma rotina simples para montar sua hora de estudo, hábitos que fazem diferença e canais e podcasts para ter
          inglês de verdade no ouvido.
        </p>
      </PageHeader>

      {/* Rotina */}
      <section className="wrap flex flex-col gap-10 py-16" aria-labelledby="rotina">
        <div className="flex flex-col gap-3">
          <span className="label text-accent-ink">Rotina</span>
          <h2 id="rotina" className="h2">
            {routine.title}
          </h2>
        </div>

        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start">
          <div
            aria-hidden="true"
            className="border-ink relative grid size-[220px] shrink-0 place-items-center rounded-full border-[6px] sm:size-[260px]"
            style={{ background: `conic-gradient(${stops.join(", ")})` }}
          >
            <span className="bg-bg border-ink font-display grid size-[96px] place-items-center rounded-full border-[3px] text-center text-2xl leading-none font-bold">
              {total}
              <span className="label text-muted mt-1 block text-[10.5px]">min</span>
            </span>
          </div>

          <ol className="m-0 grid w-full list-none gap-3 p-0 sm:grid-cols-2">
            {routine.steps.map((s, i) => (
              <li key={i} className="card flex flex-col gap-2 p-5">
                <span className="flex items-center gap-2.5">
                  <span className={`bit ${STEP_COLORS[i % STEP_COLORS.length].swatch}`} aria-hidden="true" />
                  <span className="label text-accent-ink">{String(s.minutes).padStart(2, "0")} min</span>
                  <span className="font-display text-lg font-bold">{s.title}</span>
                </span>
                <span className="text-ink-2 text-[15.5px] leading-[1.55]">
                  <InlineMd text={s.text} />
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-3">
          <p className="bg-ink text-bg rounded-card m-0 p-6 text-[17px] leading-[1.55] [&_strong]:text-accent-on-dark">
            <InlineMd text={routine.short} />
          </p>
          <p className="text-muted m-0 text-sm">
            Rotina adaptada de{" "}
            <a href={routine.credit.url} target="_blank" rel="noreferrer" className="underline">
              {routine.credit.label}
            </a>
            .
          </p>
        </div>
      </section>

      {/* Hábitos */}
      <section className="bg-surface border-line border-y py-16" aria-labelledby="habitos">
        <div className="wrap flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <span className="label text-accent-ink">Hábitos</span>
            <h2 id="habitos" className="h2">
              Pequenos hábitos, grande diferença.
            </h2>
          </div>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3 p-0">
            {tips.map((t, i) => (
              <li key={i} className="card bg-bg flex flex-col gap-2 p-5">
                <span className="label text-muted">{bin(i + 1)}</span>
                <h3 className="font-display m-0 text-lg leading-[1.25] font-bold">{t.title}</h3>
                <p className="text-ink-2 m-0 text-[15px] leading-[1.55]">
                  <InlineMd text={t.text} />
                </p>
                {t.cta && (
                  <Link
                    href={t.cta.href}
                    className="text-accent-ink mt-auto inline-flex min-h-11 items-center text-[15px] font-semibold"
                  >
                    {t.cta.label} →
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ResourceSection
        id="youtube"
        eyebrow="YouTube"
        title="Canais para assistir."
        intro="Escolha um trecho de 2 a 5 minutos e use na rotina acima. Ative as legendas em inglês."
        items={youtube}
      />
      <ResourceSection
        id="podcasts"
        eyebrow="Podcasts"
        title="Inglês para ouvir no caminho."
        intro="Se estiver começando, alterne os bilíngues com os episódios curtos da BBC, que têm transcrição."
        items={podcasts}
        bordered
      />
    </>
  );
}

function ResourceSection({
  id,
  eyebrow,
  title,
  intro,
  items,
  bordered,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  items: Resource[];
  bordered?: boolean;
}) {
  return (
    <section className={`py-16 ${bordered ? "border-line border-t" : ""}`} aria-labelledby={id}>
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <span className="label text-accent-ink">{eyebrow}</span>
          <h2 id={id} className="h2">
            {title}
          </h2>
          <p className="text-ink-2 m-0 max-w-[640px] text-[17px] leading-[1.6]">{intro}</p>
        </div>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-3 p-0">
          {items.map((r) => (
            <li key={r.url} className="flex">
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="card hover:border-ink flex w-full flex-col gap-1.5 p-5"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="font-display text-lg leading-[1.25] font-bold">
                    {r.name} <span aria-hidden="true">↗</span>
                  </span>
                  <span className="label text-muted shrink-0 pt-1 text-[10.5px]">{LANGUAGE_LABEL[r.language]}</span>
                </span>
                <span className="text-muted text-[14.5px] leading-[1.5]">{r.description}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
