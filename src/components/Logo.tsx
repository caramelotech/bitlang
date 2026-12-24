import Link from "next/link";

function LogoMark() {
  const cells = ["bg-accent", "bg-ink", "bg-ink", "bg-accent"];
  return (
    <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
      {cells.map((c, i) => (
        <i key={i} className={`${c} block size-[10px] rounded-[2px]`} />
      ))}
    </span>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex min-h-11 items-center gap-2.5 hover:text-ink">
      <LogoMark />
      <span className="text-[22px] font-bold tracking-[-0.02em]">BitLang</span>
    </Link>
  );
}
