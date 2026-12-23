# Como escrever conteúdo

Todo o conteúdo fica em `content/`. Não é preciso mexer em código para adicionar uma área, um tópico ou um Bit.

## Área

As áreas ficam em `content/areas.json`, na ordem em que aparecem na BitLibrary:

```json
{ "slug": "grammar", "title": "Grammar", "description": "Gramática e estruturas", "featured": false }
```

Uma área sem pasta em `content/` aparece como "em breve".

## Tópico (BitPack)

Cada tópico é uma pasta `content/<area>/<topico>/` com um `topic.json`:

```json
{
  "title": "Verb to be",
  "level": "A1",
  "description": "O verbo mais usado do inglês: ser e estar.",
  "order": 1
}
```

- `level`: nível CEFR (A1, A2, B1, B2, C1, C2).
- `order`: posição do tópico dentro da área.
- A ordem dos Bits vem do prefixo numérico do nome do arquivo.

## Bit

Um arquivo Markdown por Bit, com prefixo de ordem: `01-afirmativa.md`, `02-contracoes.md`.

```markdown
---
title: "Negativa: I am not"
objective: "Negar frases com am / is / are usando not."
minutes: 5
flashcards:
  - front: "Eu não estou cansado."
    back: "I'm not tired."
quiz:
  - question: "He ___ at home now."
    options: ["aren't", "isn't", "am not"]
    answer: 1
    explanation: "He usa is; a negativa contraída é isn't."
---

Explicação curta, exemplos e tabelas em Markdown.
```

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `title` | sim | Título do Bit |
| `objective` | sim | O que a pessoa saberá fazer ao final, em uma frase |
| `minutes` | não | Tempo estimado (padrão 5) |
| `flashcards` | não | FlashBits: `front` (pergunta) e `back` (resposta) |
| `quiz` | não | BitQuiz: `options` e `answer` (índice começando em 0), `explanation` opcional |

## Boas práticas

- **Um objetivo por Bit.** Se o objetivo precisa de "e", provavelmente são dois Bits.
- **Explicação curta**: o corpo deve ser lido em poucos minutos. Prefira tabelas e exemplos a parágrafos longos.
- **Explique em português, exemplifique em inglês.** Exemplos em inglês sempre com tradução quando ajudar.
- **3 a 5 FlashBits e 2 a 4 perguntas de quiz** por Bit.
- **VisualBits**: imagens em `public/visualbits/<area>/` referenciadas com caminho absoluto (`![descrição](/visualbits/grammar/verb-to-be.png)`). Sempre com texto alternativo. Use apenas imagens próprias ou com licença livre e cite a fonte.
- **Tabelas**: dê um título a todas as colunas, inclusive a de imagens (`Imagem`). Seções do corpo começam em `##`.
- Texto em pt-BR, use hífen (-) em vez de travessão.

## Marcar o inglês

O site marca o inglês com `lang="en"`, para que leitores de tela usem a pronúncia certa. Quem escreve só precisa seguir isto:

- **Itálico é para inglês**: `*I can swim*` vira inglês em qualquer lugar. Em português, use negrito para dar ênfase.
- Frases inteiras em inglês são reconhecidas sozinhas, no corpo, nos títulos, nos FlashBits e no quiz. Na dúvida, o texto fica como português.
- Inglês no meio de uma frase em português só é marcado com itálico: `Em *Well, we can go*, o que *well* faz?`.

A regra está em `src/lib/lang.ts`. Ao mudá-la, rode `npm test`.

## Página de dicas

A página `/tips/` lê tudo de `content/tips.json`:

- `routine`: a rotina de "1 hora de inglês", em etapas com `minutes`, `title` e `text`. O relógio é desenhado na proporção dos minutos, então basta editar os números. Mantenha o crédito (`credit`) quando a rotina vier de outra pessoa.
- `tips`: hábitos de estudo. `cta` é opcional e aponta para uma rota interna (com barra no fim).
- `youtube` e `podcasts`: indicações com `name`, `url`, `language` (`en` ou `pt`, idioma em que o conteúdo é apresentado) e uma `description` curta.

Critérios para indicar um canal ou podcast: gratuito, ativo, focado em quem aprende inglês e com link conferido. `text` e `description` aceitam só `*itálico*` e `**negrito**`.
