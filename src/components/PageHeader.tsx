import Link from "next/link";
import { InlineMd } from "./InlineMd";

type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Trilha" className="label text-muted flex flex-wrap gap-x-2 gap-y-1">
      {items.map((c, i) => (
        <span key={i} className="flex min-h-6 items-center gap-2">
          {i > 0 && <span aria-hidden="true">›</span>}
          {c.href ? (
            <Link href={c.href} className="inline-flex min-h-6 items-center">
              {c.label}
            </Link>
          ) : (
            <span aria-current="page">{c.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHeader({
  crumbs,
  eyebrow,
  title,
  children,
}: {
  crumbs?: Crumb[];
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-line border-b">
      <div className="wrap flex flex-col gap-4 pt-12 pb-10 sm:pt-16">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <span className="label text-accent-ink">{eyebrow}</span>}
        <h1 className="m-0 text-[40px] leading-[1.05] font-bold tracking-[-0.02em] sm:text-[56px]">
          <InlineMd text={title} />
        </h1>
        {children}
      </div>
    </section>
  );
}
