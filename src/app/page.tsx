import Link from "next/link";
import { AreaGrid } from "@/components/AreaGrid";
import { FlashCard } from "@/components/bit/FlashBits";
import { HeroProgressCard } from "@/components/progress/HeroProgressCard";
import { getAllTopics, getAreas, getTopics } from "@/lib/content";
import { SITE } from "@/lib/site";

const PRINCIPLES = [
  ["0001", "Microlearning", "Conhecimentos divididos em pequenas unidades assimiláveis."],
  ["0010", "Active Recall", "Recuperação ativa do conhecimento através de exercícios."],
  ["0011", "Spaced Repetition", "Revisões espaçadas para retenção de longo prazo."],
  ["0100", "Visual Learning", "Assimilação através de imagens, diagramas e exemplos contextualizados."],
  ["0101", "Self-paced Learning", "Autonomia para estudar no próprio ritmo."],
  ["0110", "Collaborative Learning", "Construção coletiva e evolução contínua do conhecimento."],
] as const;

type Tool = { name: string; desc: string; href?: string; soon?: boolean };

const TOOLS: { group: string; items: Tool[] }[] = [
  {
    group: "Aprender",
    items: [
      { name: "BitLibrary", desc: "Acervo de conteúdos", href: "/library/" },
      { name: "BitPack", desc: "Conjunto de Bits (tópico)" },
      { name: "VisualBits", desc: "Referências visuais" },
      { name: "BitPath", desc: "Trilha de aprendizado", soon: true },
    ],
  },
  {
    group: "Praticar e avaliar",
    items: [
      { name: "FlashBits", desc: "Flashcards" },
      { name: "BitQuiz", desc: "Exercícios interativos" },
      { name: "BitCheck", desc: "Teste de nivelamento", href: "/bitcheck/" },
      { name: "BitTest", desc: "Avaliação por tópico" },
    ],
  },
  {
    group: "Revisar e acompanhar",
    items: [
      { name: "BitRecall", desc: "Revisão espaçada", href: "/recall/" },
      { name: "BitStreak", desc: "Sequência de estudos" },
      { name: "DailyBits", desc: "Sessões diárias", soon: true },
      { name: "AudioBits", desc: "Prática auditiva", soon: true },
    ],
  },
];

const ANATOMY = [
  "Objetivo - o que você saberá fazer",
  "Explicação curta e estrutura",
  "Exemplos e VisualBits",
  "FlashBits e BitQuiz para fixar",
  "Entra no BitRecall para revisão espaçada",
];

export default function Home() {
  const areas = getAreas();
  const topics = getAllTopics().map((t) => {
    const n = areas.findIndex((a) => a.slug === t.area) + 1;
    const area = areas[n - 1];
    return { ...t, moduleLabel: `Module ${String(n).padStart(2, "0")} - ${area.title}` };
  });

  return (
    <>
      {/* HERO */}
      <section className="wrap flex flex-wrap items-center gap-14 pt-16 pb-20 sm:pt-[88px] sm:pb-24">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
          <span className="label text-accent-ink">Inglês · Microlearning · Open source</span>
          <h1 className="font-display m-0 text-[52px] leading-none font-bold tracking-[-0.035em] sm:text-[76px]">
            Small bits.
            <br />
            Big knowledge.
          </h1>
          <p className="text-ink-2 m-0 max-w-[560px] text-[19px] leading-[1.55]">
            O BitLang é uma plataforma web de aprendizado de idiomas que reúne conhecimento estruturado, recursos
            visuais e ferramentas interativas para um aprendizado autônomo, progressivo e colaborativo - um pequeno Bit
            de cada vez.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/bitcheck/" className="btn-accent rounded-xl px-[22px] py-[15px] text-base">
              Começar pelo BitCheck
            </Link>
            <Link href="/library/" className="btn-outline rounded-xl px-[22px] py-[15px] text-base">
              Explorar a BitLibrary
            </Link>
          </div>
          <p className="text-muted m-0 text-sm">
            Um projeto da{" "}
            <a href={SITE.org} className="font-semibold underline" target="_blank" rel="noreferrer">
              Caramelo Tech
            </a>
          </p>
        </div>
        <HeroProgressCard topics={topics} />
      </section>

      {/* FILOSOFIA */}
      <section id="filosofia" className="bg-ink text-bg py-24">
        <div className="wrap flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex max-w-[640px] flex-col gap-4">
              <span className="label text-accent-on-dark">Filosofia do produto</span>
              <h2 className="h2">Conhecimento complexo se constrói como dados: bit a bit.</h2>
            </div>
            <p className="text-on-dark m-0 max-w-[440px] text-[17px] leading-[1.6]">
              Assim como informações complexas são representadas por combinações de bits, conhecimentos complexos podem
              ser construídos a partir de pequenos aprendizados. Uma biblioteca, um ambiente de estudos e um laboratório
              de experimentação.
            </p>
          </div>
          <div className="bg-dark-line border-dark-line grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-px overflow-hidden rounded-[14px] border">
            {PRINCIPLES.map(([code, title, desc]) => (
              <div key={code} className="bg-ink flex flex-col gap-2.5 p-7">
                <span className="label text-accent-on-dark">{code}</span>
                <h3 className="font-display m-0 text-[22px] font-bold">{title}</h3>
                <p className="text-on-dark m-0 leading-normal">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ARQUITETURA */}
      <section id="arquitetura" className="wrap flex flex-col gap-10 py-24">
        <div className="flex max-w-[720px] flex-col gap-4">
          <span className="label text-accent-ink">Arquitetura do conhecimento</span>
          <h2 className="h2">Do menor Bit à trilha completa.</h2>
          <p className="text-ink-2 m-0 text-[17px] leading-[1.6]">
            Uma estrutura hierárquica que permite tanto o aprendizado guiado quanto a consulta livre de conteúdos
            específicos.
          </p>
        </div>
        <div className="flex flex-wrap items-stretch gap-4">
          <LevelCard level="Nível 1" title="Bit" example="ex.: Negativa - I am not" bits={1}>
            A menor unidade de aprendizado, com um objetivo claro e estudável de forma independente.
          </LevelCard>
          <LevelCard level="Nível 2" title="BitPack · Tópico" example="ex.: Verb to be" bits={3}>
            Um conjunto temático de Bits relacionados forma um tópico.
          </LevelCard>
          <LevelCard level="Nível 3" title="Módulo" example="ex.: Module 01 - Grammar" bits={10}>
            Um conjunto de tópicos forma um módulo, uma das áreas da BitLibrary.
          </LevelCard>
          <div className="card bg-ink text-bg border-ink flex flex-[1_1_220px] flex-col gap-3.5">
            <svg width="120" height="22" viewBox="0 0 120 22" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-on-dark" aria-hidden="true">
              <rect x="1" y="1" width="20" height="20" rx="4" />
              <path d="M21 11h28" />
              <rect x="49" y="1" width="20" height="20" rx="4" />
              <path d="M69 11h28" />
              <rect x="97" y="1" width="20" height="20" rx="4" />
            </svg>
            <span className="label text-on-dark">Nível 4 · em breve</span>
            <h3 className="font-display m-0 text-[26px] font-bold">BitPath</h3>
            <p className="text-on-dark m-0 leading-normal">
              Uma sequência estruturada de módulos: a trilha de aprendizado guiada.
            </p>
            <span className="text-on-dark text-sm">ex.: Inglês do zero ao B1</span>
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section id="areas" className="bg-surface border-line border-y py-24">
        <div className="wrap flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex max-w-[640px] flex-col gap-4">
              <span className="label text-accent-ink">BitLibrary · Áreas de conhecimento</span>
              <h2 className="h2">{areas.length} áreas para começar em inglês.</h2>
            </div>
            <Link href="/library/" className="inline-flex min-h-11 items-center font-semibold underline">
              Ver toda a BitLibrary
            </Link>
          </div>
          <AreaGrid areas={areas.map((a) => ({ ...a, topicCount: getTopics(a.slug).length }))} />
        </div>
      </section>

      {/* FERRAMENTAS */}
      <section id="ferramentas" className="wrap flex flex-col gap-10 py-24">
        <div className="flex max-w-[720px] flex-col gap-4">
          <span className="label text-accent-ink">Vocabulário do produto</span>
          <h2 className="h2">Cada ferramenta é um tipo de Bit.</h2>
          <p className="text-ink-2 m-0 text-[17px] leading-[1.6]">
            Referências à tecnologia que fazem parte da identidade, sem comprometer a intuitividade da navegação.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-4">
          {TOOLS.map(({ group, items }) => (
            <div key={group} className="card flex flex-col gap-3.5">
              <span className="label text-accent-ink">{group}</span>
              <div className="grid grid-cols-2 gap-2">
                {items.map((t) => {
                  const inner = (
                    <>
                      <span className="flex items-center justify-between gap-1">
                        {t.name}
                        {t.soon && <span className="text-muted text-[10px] tracking-wider uppercase">breve</span>}
                      </span>
                      <span className="text-muted font-sans text-[12.5px] font-normal">{t.desc}</span>
                    </>
                  );
                  const cls =
                    "bg-bg border-line flex flex-col gap-0.5 rounded-lg border px-2.5 py-2 font-mono text-[13px] font-semibold";
                  return t.href ? (
                    <Link key={t.name} href={t.href} className={`${cls} hover:border-ink`}>
                      {inner}
                    </Link>
                  ) : (
                    <div key={t.name} className={cls}>
                      {inner}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ANATOMIA */}
      <section id="anatomia" className="bg-surface border-line border-t py-24">
        <div className="wrap flex flex-wrap items-start gap-14">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4">
            <span className="label text-accent-ink">Anatomia de um Bit</span>
            <h2 className="h2">Pequeno o bastante para estudar sozinho.</h2>
            <p className="text-ink-2 m-0 text-[17px] leading-[1.6]">
              Cada unidade de conhecimento tem um objetivo claro e pode ser estudada de maneira independente - ou como
              parte de um BitPack.
            </p>
            <ol className="mt-2 flex list-none flex-col gap-2.5 p-0 text-[15.5px]">
              {ANATOMY.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="label text-accent-ink min-w-7">{String(i + 1).padStart(2, "0")}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <article className="card bg-bg min-w-0 flex-[1_1_560px] overflow-hidden p-0">
            <div className="bg-surface border-line flex flex-wrap justify-between gap-2 border-b px-6 py-[18px]">
              <span className="label text-muted">Grammar › Verb to be › Bit 03</span>
              <span className="label text-muted">≈ 5 min</span>
            </div>
            <div className="flex flex-col gap-5 px-6 py-7">
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display m-0 text-[30px] font-bold tracking-[-0.02em]">Negativa do verb to be</h3>
                <p className="text-ink-2 m-0">
                  <strong>Objetivo:</strong> negar frases com <em>am / is / are</em> usando <em>not</em>.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2 font-mono text-[14.5px] sm:grid-cols-3">
                {[
                  ["I am", "I'm not"],
                  ["She is", "She isn't"],
                  ["They are", "They aren't"],
                ].map(([full, short]) => (
                  <div key={full} className="bg-surface border-line rounded-[10px] border p-3.5">
                    {full} <b className="text-accent-ink">not</b>
                    <br />
                    <span className="text-muted">{short}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="border-line-strong text-muted flex min-h-[168px] flex-[1_1_200px] items-center justify-center rounded-[10px] border-2 border-dashed p-4 text-center text-sm">
                  VisualBit - imagem de referência
                </div>
                <div className="flex-[1_1_200px]">
                  <FlashCard card={{ front: "\"Eu não estou cansado.\"", back: "I'm not tired." }} />
                </div>
              </div>
              <Link href="/library/grammar/verb-to-be/negativa/" className="btn-dark self-start">
                Abrir este Bit
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

function LevelCard({
  level,
  title,
  example,
  bits,
  children,
}: {
  level: string;
  title: string;
  example: string;
  bits: number;
  children: React.ReactNode;
}) {
  const pattern = [1, 1, 1, 0, 0, 0, 1, 1, 0, 1];
  return (
    <div className="card flex flex-[1_1_220px] flex-col gap-3.5">
      <div className="grid w-fit grid-cols-[repeat(5,22px)] gap-1" aria-hidden="true">
        {Array.from({ length: bits }, (_, i) => (
          <i key={i} className={`bit ${pattern[i] ? "bg-accent" : "bg-ink"}`} />
        ))}
      </div>
      <span className="label text-muted">{level}</span>
      <h3 className="font-display m-0 text-[26px] font-bold">{title}</h3>
      <p className="text-ink-2 m-0 leading-normal">{children}</p>
      <span className="text-muted text-sm">{example}</span>
    </div>
  );
}
