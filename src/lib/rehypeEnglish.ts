import type { Element, ElementContent, Root } from "hast";
import { isEnglishItalic, splitLang } from "./lang";

function textOf(node: ElementContent): string {
  if (node.type === "text") return node.value;
  return node.type === "element" ? node.children.map(textOf).join("") : "";
}

function mark(children: ElementContent[]): ElementContent[] {
  return children.flatMap((node): ElementContent[] => {
    if (node.type === "text") {
      return splitLang(node.value).map(({ text, en }) => {
        const value = { type: "text" as const, value: text };
        return en ? { type: "element", tagName: "span", properties: { lang: "en" }, children: [value] } : value;
      });
    }
    if (node.type !== "element" || node.tagName === "code") return [node];
    if (node.tagName === "em" && isEnglishItalic(textOf(node))) {
      return [{ ...node, properties: { ...node.properties, lang: "en" } }];
    }
    return [{ ...node, children: mark(node.children) }];
  });
}

/** Marca com lang="en" o inglês do corpo dos Bits, para leitores de tela trocarem a pronúncia. */
export function rehypeEnglish() {
  return (tree: Root): Root => ({ ...tree, children: mark(tree.children as Element[]) });
}
