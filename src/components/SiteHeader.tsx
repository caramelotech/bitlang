import Link from "next/link";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header className="border-line bg-bg border-b">
      <nav
        className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-[18px]"
        aria-label="Principal"
      >
        <Logo />
        <NavLinks />
        <Link href="/bitcheck/" className="btn-dark">
          Fazer o BitCheck
        </Link>
      </nav>
    </header>
  );
}
