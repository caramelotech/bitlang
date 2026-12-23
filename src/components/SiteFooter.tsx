import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="night mt-auto border-t py-14">
      <div className="wrap flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="text-[22px] font-bold">BitLang</span>
          <span lang="en" className="text-on-dark">{SITE.tagline}</span>
        </div>
        <div className="flex flex-wrap gap-x-6 text-[15px] [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:text-on-night [&_a:hover]:text-accent-on-dark">
          <Link href="/library/">BitLibrary</Link>
          <Link href="/tips/">Dicas</Link>
          <Link href="/#anatomia">Como funciona</Link>
          <a href={SITE.repo} target="_blank" rel="noreferrer">
            BitHub
          </a>
        </div>
        <span className="text-on-dark text-sm">
          Um projeto{" "}
          <a
            href={SITE.org}
            className="text-on-night hover:text-accent-on-dark inline-flex min-h-11 items-center font-semibold underline"
            target="_blank"
            rel="noreferrer"
          >
            Caramelo Tech
          </a>
        </span>
      </div>
    </footer>
  );
}
