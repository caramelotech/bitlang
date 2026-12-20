"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { RecallBadge } from "./progress/RecallBadge";

// min-h-11: alvo de toque de 44px sem mudar o visual
const item = "inline-flex min-h-11 items-center gap-1.5 aria-[current=page]:text-accent-ink";

/** Links principais do header, com a seção atual marcada (aria-current). */
export function NavLinks() {
  const pathname = usePathname();
  const current = (prefix: string) => (pathname.startsWith(prefix) ? "page" : undefined);

  return (
    <div className="order-3 -my-2 flex w-full flex-wrap gap-x-7 text-[15px] font-medium md:order-none md:my-0 md:w-auto">
      <Link href="/library/" className={item} aria-current={current("/library")}>
        BitLibrary
      </Link>
      <Link href="/recall/" className={item} aria-current={current("/recall")}>
        BitRecall <RecallBadge />
      </Link>
      <Link href="/tips/" className={item} aria-current={current("/tips")}>
        Dicas
      </Link>
      <Link href="/#anatomia" className={item}>
        Como funciona
      </Link>
      <a href={SITE.repo} className={item} target="_blank" rel="noreferrer">
        BitHub
      </a>
    </div>
  );
}
