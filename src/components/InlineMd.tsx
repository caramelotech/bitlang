import { Fragment } from "react";
import { isEnglishItalic, splitLang } from "@/lib/lang";

/**
 * Renderiza só *itálico* e **negrito** em textos curtos (perguntas, flashcards, títulos)
 * e marca o inglês com lang="en". `likelyEnglish`: ver isEnglish em lib/lang.ts.
 */
export function InlineMd({ text, likelyEnglish = false }: { text: string; likelyEnglish?: boolean }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  const plain = (t: string) =>
    splitLang(t, likelyEnglish).map((p, i) =>
      p.en ? (
        <span key={i} lang="en">
          {p.text}
        </span>
      ) : (
        <Fragment key={i}>{p.text}</Fragment>
      ),
    );
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{plain(p.slice(2, -2))}</strong>;
        if (p.startsWith("*") && p.endsWith("*") && p.length > 2) {
          const t = p.slice(1, -1);
          return (
            <em key={i} lang={isEnglishItalic(t) ? "en" : undefined}>
              {t}
            </em>
          );
        }
        return <Fragment key={i}>{plain(p)}</Fragment>;
      })}
    </>
  );
}
