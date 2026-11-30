import Link from "next/link";

export function AreaGrid({
  areas,
  tone = "bg",
}: {
  areas: { slug: string; title: string; description: string; featured?: boolean; topicCount: number }[];
  tone?: "bg" | "surface";
}) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-3">
      {areas.map((a) => {
        const soon = a.topicCount === 0;
        const base = a.featured
          ? "bg-ink border-ink text-bg hover:text-bg"
          : tone === "bg"
            ? "bg-bg"
            : "bg-surface";
        return (
          <Link
            key={a.slug}
            href={`/library/${a.slug}/`}
            className={`card flex flex-col gap-1.5 p-5 ${base} ${a.featured ? "hover:bg-ink-2" : "hover:border-ink"}`}
          >
            <span className="flex items-center justify-between gap-2">
              <span className="font-display text-xl font-bold">{a.title}</span>
              {a.featured ? (
                <span className="label bg-accent text-ink rounded-[5px] px-1.5 py-1 text-[10.5px]">Destaque</span>
              ) : soon ? (
                <span className="label text-muted text-[10.5px]">Em breve</span>
              ) : (
                <span className="label text-accent-ink text-[10.5px]">
                  {a.topicCount} {a.topicCount === 1 ? "tópico" : "tópicos"}
                </span>
              )}
            </span>
            <span className={`text-[14.5px] ${a.featured ? "text-on-dark" : "text-muted"}`}>{a.description}</span>
          </Link>
        );
      })}
    </div>
  );
}
