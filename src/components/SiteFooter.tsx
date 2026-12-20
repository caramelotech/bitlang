import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-on-dark mt-auto py-14">
      <div className="wrap flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-display text-bg text-[22px] font-bold">BitLang</span>
          <span>{SITE.tagline}</span>
        </div>
        <div className="flex flex-wrap gap-x-6 text-[15px] [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:text-bg [&_a:hover]:text-accent-on-dark">
          <Link href="/library/">BitLibrary</Link>
          <Link href="/tips/">Dicas</Link>
          <a href={SITE.repo} target="_blank" rel="noreferrer">
            BitHub
          </a>
          <a href={SITE.org} target="_blank" rel="noreferrer">
            caramelotech.com.br
          </a>
        </div>
        <span className="text-sm">Um projeto open source da Caramelo Tech</span>
      </div>
    </footer>
  );
}
