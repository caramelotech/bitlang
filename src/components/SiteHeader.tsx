import Link from "next/link";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <header className="border-line bg-bg border-b">
      <nav
        className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-3 md:py-[18px]"
        aria-label="Principal"
      >
        <Logo />
        <NavLinks />
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link href="/bitcheck/" className="btn-secondary gap-1">
            <span className="max-sm:sr-only">Fazer o </span>BitCheck
          </Link>
        </div>
      </nav>
    </header>
  );
}
