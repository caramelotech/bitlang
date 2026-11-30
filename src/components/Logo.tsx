import Link from "next/link";

export function LogoMark({ size = 10 }: { size?: number }) {
  const cells = ["bg-accent", "bg-ink", "bg-ink", "bg-accent"];
  return (
    <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
      {cells.map((c, i) => (
        <i key={i} className={`${c} block rounded-[2px]`} style={{ width: size, height: size }} />
      ))}
    </span>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 hover:text-ink">
      <LogoMark />
      <span className="font-display text-[22px] font-bold tracking-[-0.02em]">BitLang</span>
    </Link>
  );
}
