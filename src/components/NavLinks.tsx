"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { RecallBadge } from "./progress/RecallBadge";

// min-h-11: alvo de toque de 44px sem mudar o visual
const item = "min-h-11 items-center gap-1.5 aria-[current=page]:text-accent-ink";
const always = `inline-flex ${item}`;
// No celular ficam só no rodapé, para o menu caber em uma linha
const wide = `hidden sm:inline-flex ${item}`;

/** Links principais do header, com a seção atual marcada (aria-current). */
export function NavLinks() {
  const pathname = usePathname();
  const current = (prefix: string) => (pathname.startsWith(prefix) ? "page" : undefined);

  return (
    <div className="order-3 -my-2 flex w-full flex-wrap gap-x-7 text-[15px] md:order-none md:my-0 md:w-auto">
      <Link href="/library/" className={always} aria-current={current("/library")}>
        BitLibrary
      </Link>
      <Link href="/recall/" className={always} aria-current={current("/recall")}>
        BitRecall <RecallBadge />
      </Link>
      <Link href="/tips/" className={always} aria-current={current("/tips")}>
        Dicas
      </Link>
      <Link href="/#anatomia" className={wide}>
        Como funciona
      </Link>
      <a href={SITE.repo} className={wide} target="_blank" rel="noreferrer">
        BitHub
      </a>
    </div>
  );
}
