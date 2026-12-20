# Arquitetura

## Premissas do MVP

- Páginas estáticas de conteúdo, sem backend e sem login.
- Conteúdo versionado no repositório, como nos labs da Caramelo Tech.
- Progresso, revisões e resultados salvos no navegador.
- Hospedagem estática (GitHub Pages ou Vercel).

## Stack

| Item | Escolha | Motivo |
| --- | --- | --- |
| Framework | Next.js (App Router) com `output: "export"` | Gera HTML estático por rota; permite componentes interativos onde precisa |
| Linguagem | TypeScript estrito | Padrão dos projetos Caramelo Tech |
| Estilo | Tailwind CSS v4 com tokens em `@theme` | Tokens do design viram classes (`bg-accent`, `text-ink`) |
| Fontes | `next/font/google` | Space Grotesk, Inter e JetBrains Mono self-hosted |
| Conteúdo | Markdown + frontmatter YAML (`gray-matter`) | Fácil de contribuir, mesmo formato dos labs |
| Render de Markdown | `react-markdown` + `remark-gfm` | Tabelas e listas do GFM, sem MDX (sem código executável no conteúdo) |
| Persistência | `localStorage` | Ver abaixo |

## Estrutura de pastas

```
bitlang/
├── content/                  # todo o conteúdo didático
│   ├── areas.json            # lista e ordem das áreas
│   ├── bitcheck.json         # perguntas do teste de nivelamento
│   ├── tips.json             # página de dicas (rotina, hábitos, canais, podcasts)
│   └── <area>/<topico>/
│       ├── topic.json        # título, nível, descrição, ordem dos Bits
│       └── NN-<bit>.md       # um arquivo por Bit
├── docs/                     # esta documentação
├── public/visualbits/        # imagens de referência
└── src/
    ├── app/                  # rotas (App Router)
    ├── components/           # UI (server e client)
    └── lib/
        ├── content.ts        # leitura do conteúdo no build (server only)
        └── progress.ts       # leitura/escrita no localStorage (client only)
```

## Rotas

| Rota | Tela |
| --- | --- |
| `/` | Home (design do Claude Design) |
| `/library` | BitLibrary: todas as áreas |
| `/library/[area]` | Tópicos de uma área |
| `/library/[area]/[topic]` | Tópico (BitPack): lista de Bits e progresso |
| `/library/[area]/[topic]/[bit]` | Bit: conteúdo, FlashBits e BitQuiz |
| `/library/[area]/[topic]/test` | BitTest do tópico (reúne os quizzes dos Bits) |
| `/bitcheck` | Teste de nivelamento |
| `/recall` | BitRecall: revisão espaçada |
| `/tips` | Dicas: rotina diária, hábitos de estudo, canais do YouTube e podcasts |

Todas as rotas dinâmicas usam `generateStaticParams`, então o build gera um HTML por Bit. Rotas em inglês curto para combinar com o vocabulário do produto.

## Server x client

- Páginas e leitura de conteúdo são **Server Components** executados no build (`fs` + `gray-matter`).
- Só o que depende do navegador é **Client Component** (`"use client"`): flashcards, quiz, botões de "concluir Bit", indicadores de progresso, BitCheck e BitRecall.
- Os dados do conteúdo passam do servidor para o cliente como props serializáveis.

## Persistência no navegador

Cookies foram descartados: são enviados em toda requisição, têm limite de ~4 KB e não fazem sentido sem servidor. Cache Storage é para respostas HTTP. O `localStorage` resolve o MVP com uma chave única versionada:

```ts
// chave: "bitlang:v1"
type ProgressState = {
  version: 1;
  completedBits: Record<string, string>;         // bitId -> ISO da conclusão
  quizScores: Record<string, number>;            // bitId ou "test:<topicId>" -> % acertos
  recall: Record<string, RecallCard>;            // cardId -> agendamento
  bitcheck?: { level: string; score: number; at: string };
  streak: { last: string; count: number };       // BitStreak
};
```

- `bitId` = `<area>/<topico>/<bit>`; `cardId` = `<bitId>#<indice>`.
- Leitura protegida com `try/catch` (modo privado pode bloquear) e fallback para estado vazio.
- Um hook `useProgress` usa `useSyncExternalStore` para sincronizar componentes e abas (evento `storage`).
- Exportar/importar o progresso como JSON fica para depois, mas a chave única facilita.

## Deploy (GitHub Pages)

O workflow [.github/workflows/deploy.yml](../.github/workflows/deploy.yml) roda em todo push na `main` (e manualmente via *Run workflow*):

1. `npm ci`, `npm run lint` e `npm run typecheck`.
2. `actions/configure-pages` descobre o subcaminho do site (`/bitlang`).
3. `npm run build` com `NEXT_PUBLIC_BASE_PATH=/bitlang` gera `out/`.
4. `upload-pages-artifact` + `deploy-pages` publicam `out/`.

Em pull requests o workflow só valida (lint, typecheck e build), sem publicar.

Como a organização usa domínio próprio no `caramelotech.github.io`, o site fica em `https://caramelotech.com.br/bitlang/`.

**Configuração única no repositório:** *Settings › Pages › Build and deployment › Source* = **GitHub Actions**.

### basePath

- `<Link>` e os assets do Next recebem o prefixo automaticamente.
- Imagens e links escritos no Markdown dos Bits passam por `withBasePath` (`src/lib/site.ts`), então o conteúdo continua usando caminhos absolutos como `/visualbits/...`.
- Para simular o Pages localmente: build com `NEXT_PUBLIC_BASE_PATH=/bitlang` e servir `out/` dentro de uma pasta `bitlang/`. No Git Bash do Windows use `MSYS_NO_PATHCONV=1`, senão o `/bitlang` vira caminho do disco.
- No Windows o export do Next 16 grava os arquivos de prefetch de segmento (`__next.*.txt`) em subpastas, e o navegador recebe 404 nesses prefetches (a navegação continua funcionando). No Linux, onde roda o CI, os nomes saem corretos.

## Revisão espaçada (BitRecall)

Algoritmo Leitner simples, suficiente para o MVP: caixas 1 a 5 com intervalos de 1, 2, 4, 8 e 16 dias. Acertou, sobe uma caixa; errou, volta para a 1. Um FlashBit entra no BitRecall quando o Bit é concluído. Pode ser trocado por SM-2 sem mudar o formato do conteúdo.

## BitCheck

Perguntas de múltipla escolha marcadas com nível CEFR (A1 a B2). A pontuação por nível define o nível sugerido (o maior nível com pelo menos 60% de acertos, desde que os anteriores também passem). O resultado sugere tópicos daquele nível.
