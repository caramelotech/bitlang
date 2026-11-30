import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex flex-col items-start gap-5 py-24">
      <span className="label text-accent-ink">404 · bit not found</span>
      <h1 className="h2">Este Bit não existe (ainda).</h1>
      <Link href="/library/" className="btn-dark">
        Ir para a BitLibrary
      </Link>
    </section>
  );
}
