import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex flex-col items-start gap-5 py-24">
      <span className="label text-accent-ink">404</span>
      <h1 className="h2">Esta página fugiu de casa.</h1>
      <p className="m-0">O endereço não existe ou mudou.</p>
      <Link href="/library/" className="btn-secondary">
        Ir para a BitLibrary
      </Link>
    </section>
  );
}
