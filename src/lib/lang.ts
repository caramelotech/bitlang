/** Trecho de texto com o idioma: `en` recebe lang="en"; o resto herda o pt-BR da página. */
export type LangPart = { text: string; en: boolean };

// Palavras que existem nas duas línguas (a, as, do, no, me, for, come, era...) ficam fora das duas listas.
const PT_WORD =
  /(?<![\p{L}')-])(o|os|um|uma|uns|umas|de|da|das|dos|que|com|em|na|nas|nos|num|numa|para|por|se|sem|e|ou|eu|ele|ela|eles|elas|dele|dela|meu|meus|minha|minhas|seu|sua|mais|mas|isso|isto|esse|essa|este|esta|ao|aos|pelo|pela|quando|como|onde|qual|quem|foi|ser|ter|sim|bem|fim|sempre|posso|verbo|sujeito|diga|peça|pergunte|não|é|já|está|\p{L}{2,}(ado|ados|ada|adas|ido|idos|ida|idas))(?![\p{L}'-])/iu;
const PT_ACCENT = /[ãõçáéíóúâêôà]/i;
const EN =
  /(?<![\p{L}'])(the|an|i|you|he|she|it|we|they|him|her|us|them|my|your|his|its|our|their|is|are|am|was|were|be|been|being|have|has|had|does|did|will|would|can|could|should|must|might|may|not|and|or|but|if|of|to|in|on|at|from|by|up|out|off|than|this|that|these|those|there|here|what|who|which|where|when|why|how|some|any|much|many|very|too|let|go|goes|get|got|make|take|please|sorry|yes)(?![\p{L}'])|\p{L}'(s|t|m|d|re|ll|ve)(?!\p{L})|\p{L}{2}(ing|ck|tion)(?!\p{L})/iu;
// Fonética e fórmulas ("make + ing") não são frases em inglês
const NOT_PROSE = /[ɐ-ʯˈˌθðæŋʃ+]/;

/** Itálico no conteúdo marca inglês (docs/conteudo.md), a não ser que tenha palavras do português. */
export function isEnglishItalic(text: string): boolean {
  return !PT_WORD.test(text);
}

/**
 * Sem prova, o texto fica em português. Com `likely` (verso de FlashBit, opções de quiz),
 * basta não ter sinal de português.
 */
export function isEnglish(text: string, likely = false): boolean {
  if (PT_WORD.test(text) || PT_ACCENT.test(text) || NOT_PROSE.test(text)) return false;
  return likely ? /\p{L}{2}/u.test(text) : EN.test(text);
}

/** Separa rótulo, tradução entre parênteses e exemplo ("Negativa: I am not") e marca cada parte. */
export function splitLang(text: string, likely = false): LangPart[] {
  const parts: LangPart[] = [];
  for (const piece of text.split(/(\([^)]*\)|: | = | - )/)) {
    if (!piece) continue;
    const en = isEnglish(piece, likely);
    const last = parts.at(-1);
    if (last && last.en === en) last.text += piece;
    else parts.push({ text: piece, en });
  }
  return parts;
}
