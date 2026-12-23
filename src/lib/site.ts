export const SITE = {
  name: "BitLang",
  tagline: "Small bits. Big knowledge.",
  description:
    "Aprenda inglês em partes curtas, com flashcards, testes rápidos e revisão espaçada. Open source e sem login.",
  repo: "https://github.com/caramelotech/bitlang",
  org: "https://caramelotech.com.br",
} as const;

/** Chave do localStorage com o tema escolhido: "claro" ou "escuro". Sem valor, segue o sistema. */
export const THEME_KEY = "bitlang:tema";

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
