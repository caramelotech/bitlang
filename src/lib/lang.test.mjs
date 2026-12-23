// Rode com: npm test
import assert from "node:assert/strict";
import test from "node:test";
import { isEnglish, isEnglishItalic, splitLang } from "./lang.ts";

test("na dúvida, fica em português", () => {
  for (const t of ["Lavar roupa", "Você sabe nadar?", "Num aviso, Visitors may not enter this area significa...", "make + ing"])
    assert.equal(isEnglish(t), false, t);
  for (const t of ["I can swim.", "She's ___ an e-mail."]) assert.equal(isEnglish(t), true, t);
});

test("verso e opções: inglês, a não ser que haja sinal de português", () => {
  assert.equal(isEnglish("Hoodie", true), true);
  assert.equal(isEnglish("uma | duas | três", true), false);
  assert.equal(isEnglish("/kən/", true), false);
});

test("itálico aceita nomes com acento", () => {
  assert.equal(isEnglishItalic("There's a café nearby"), true);
  assert.equal(isEnglishItalic("Marcadores da fala"), false);
});

test("separa rótulo e tradução sem perder texto", () => {
  assert.deepEqual(splitLang("Negativa: I am not"), [
    { text: "Negativa: ", en: false },
    { text: "I am not", en: true },
  ]);
  const t = "I'll carry them. (Eu vou carregá-las.)";
  assert.equal(splitLang(t).map((p) => p.text).join(""), t);
});
