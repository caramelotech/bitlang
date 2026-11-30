export const SITE = {
  name: "BitLang",
  tagline: "Small bits. Big knowledge.",
  description:
    "Plataforma open source de aprendizado de inglês em pequenas unidades: Bits, FlashBits, BitQuiz e revisão espaçada.",
  repo: "https://github.com/caramelotech/bitlang",
  org: "https://caramelotech.com.br",
} as const;

/** Subcaminho do deploy (ex.: "/bitlang" no GitHub Pages). Vazio no dev local. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixa caminhos absolutos de arquivos em public/ com o BASE_PATH.
 * Necessário para <img> e links escritos no Markdown; <Link> do Next já faz isso sozinho.
 */
export function withBasePath(src: string): string {
  return src.startsWith("/") && !src.startsWith("//") ? `${BASE_PATH}${src}` : src;
}

export function bitHref(bitId: string): string {
  return `/library/${bitId}/`;
}

export function topicHref(area: string, topic: string): string {
  return `/library/${area}/${topic}/`;
}
