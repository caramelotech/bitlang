import Link from "next/link";
import { SITE } from "@/lib/site";
import { Logo } from "./Logo";
import { RecallBadge } from "./progress/RecallBadge";

export function SiteHeader() {
  return (
    <header className="border-line bg-bg border-b">
      <nav
        className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-[18px]"
        aria-label="Principal"
      >
        <Logo />
        <div className="order-3 flex w-full flex-wrap gap-x-7 gap-y-2 text-[15px] font-medium md:order-none md:w-auto">
          <Link href="/library/">BitLibrary</Link>
          <Link href="/recall/" className="inline-flex items-center gap-1.5">
            BitRecall <RecallBadge />
          </Link>
          <Link href="/#anatomia">Como funciona</Link>
          <a href={SITE.repo} target="_blank" rel="noreferrer">
            BitHub
          </a>
        </div>
        <Link href="/bitcheck/" className="btn-dark">
          Fazer o BitCheck
        </Link>
      </nav>
    </header>
  );
}
