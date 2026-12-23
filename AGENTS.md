# AGENTS.md

Guidance for AI coding agents (Codex, Claude Code and others) working in this repository.

## Project overview

**BitLang** is an open source web platform from [Caramelo Tech](https://caramelotech.com.br) for learning English through small units of knowledge called **Bits**. Slogan: *Small bits. Big knowledge.*

It works like the Caramelo Labs repositories (content lives in the repo as Markdown, anyone contributes by PR), but is built with Next.js to support interactive features: flashcards, quizzes, placement test and spaced repetition.

- Live site: https://caramelotech.com.br/bitlang/
- Design reference: [BitLang - Home (Claude Design)](https://claude.ai/artifact/6q1ZuPCfXb6pvo3cZ3WWBB)
- Product, design and architecture decisions: [docs/](docs/README.md). Read the relevant doc before changing behavior, and update it in the same change.

### MVP constraints (do not break)

- **Fully static site**: `output: "export"`. No server, no API routes, no `cookies()`/`headers()`, no ISR, no middleware.
- **No login**. All user state lives in the browser `localStorage` (see [src/lib/progress.ts](src/lib/progress.ts)).
- Every dynamic route must export `generateStaticParams` and `dynamicParams = false`.

## Commands

```bash
npm run dev         # dev server at http://localhost:3000
npm run build       # static export to out/
npm run lint        # ESLint
npm run typecheck   # next typegen + tsc (route types must be generated first)
```

Run `npm run lint`, `npm run typecheck` and `npm run build` before considering a change done. `npm test` covers only the English detection in [src/lib/lang.ts](src/lib/lang.ts); there is no other test suite yet.

To reproduce the GitHub Pages build locally, set `NEXT_PUBLIC_BASE_PATH=/bitlang`. In Git Bash on Windows also set `MSYS_NO_PATHCONV=1`, otherwise `/bitlang` is rewritten into a disk path.

## Stack

- Next.js 16 (App Router), React 19, TypeScript strict
- Tailwind CSS v4 with design tokens in [src/app/globals.css](src/app/globals.css) (`@theme`), mapped from the Caramelo Tech brand tokens in [src/app/tokens.css](src/app/tokens.css) and [src/app/familia.css](src/app/familia.css) (copies, do not edit)
- Content: Markdown + YAML frontmatter via `gray-matter`, rendered with `react-markdown` + `remark-gfm` (no MDX)
- Fonts via `next/font/google`: IBM Plex Sans (text and headings), IBM Plex Mono (labels)
- npm (keep `package-lock.json` in sync)

This Next.js version may differ from what you know. When in doubt, check the bundled docs in `node_modules/next/dist/docs/` (for example `PageProps<"/route">` and `LayoutProps` are generated global types, and `params` is a `Promise`).

## Project structure

```
content/                    # all learning content (no code needed to add content)
  areas.json                # areas shown in the BitLibrary, in order
  bitcheck.json             # placement test questions (CEFR level per question)
  tips.json                 # tips page: routine, habits, YouTube channels, podcasts
  <area>/<topic>/topic.json # topic (BitPack) metadata
  <area>/<topic>/NN-<slug>.md  # one Bit per file, ordered by numeric prefix
docs/                       # product, design and architecture docs (pt-BR)
public/visualbits/          # images referenced by Bits
src/app/                    # routes
src/components/             # UI (bit/, progress/ and shared components)
src/lib/content.ts          # server-only content loading (fs, build time)
src/lib/progress.ts         # client-only localStorage store
src/lib/site.ts             # site constants, href helpers, withBasePath
.github/workflows/deploy.yml  # GitHub Pages CI/CD
```

### Routes

| Route | Screen |
| --- | --- |
| `/` | Home (follows the Claude Design artboard) |
| `/library/` | BitLibrary: all areas |
| `/library/[area]/` | Topics of an area |
| `/library/[area]/[topic]/` | Topic (BitPack) with Bit list and progress |
| `/library/[area]/[topic]/[bit]/` | Bit: content, FlashBits and BitQuiz |
| `/library/[area]/[topic]/test/` | BitTest of the topic |
| `/bitcheck/` | Placement test |
| `/recall/` | BitRecall: spaced repetition (Leitner) |
| `/tips/` | Study tips, daily routine, YouTube channels and podcasts (from `content/tips.json`) |

## Conventions

### Server and client components

- Pages and content loading are Server Components running at build time. `src/lib/content.ts` imports `server-only`; never import it from a client component.
- Only browser-dependent UI is `"use client"` (progress, flashcards, quizzes, BitCheck, BitRecall). Pass content to it as serializable props.
- Read progress only through `useProgress()` (`useSyncExternalStore`). Server snapshot is the empty state, so the server-rendered HTML must make sense with no progress.
- Change state only through the exported functions in `progress.ts` (`completeBit`, `saveQuizScore`, `reviewCard`, ...). If the `ProgressState` shape changes incompatibly, bump the storage key version (`bitlang:v1`) and handle migration.

### Styling

- Use the design tokens (`bg-bg`, `bg-surface`, `text-ink`, `text-muted`, `bg-accent`, `text-accent-ink`, `border-line`, ...). Do not hardcode hex colors in components.
- BitLang's caramelo always comes first for actions, progress and links. Content pages such as Tips may also use other brand colors, starting with `support` (mar). See [docs/design.md](docs/design.md).
- `accent` (caramelo) is for the main action, at most one button per screen. Text on it is always `on-accent`. Accent text uses `accent-ink` (contrast).
- Light and dark themes follow the system until the visitor picks one in `ThemeToggle` (`data-tema` on `<html>`). Theme-dependent tokens use `light-dark()`. `ink` flips with the theme, so dark blocks use the `night` utility, never `bg-ink`.
- Shared styles are Tailwind v4 `@utility` classes (`wrap`, `label`, `h2`, `card`, `btn-accent`, `btn-secondary`, `btn-outline`, `tag`, `night`, `bit`). In v4, `@apply` only works with `@utility`, not with classes in `@layer components`.
- Layouts must work at phone width (375px) without horizontal scroll. Touch targets at least 44px.

### Accessibility

- Target is WCAG 2.2 AA (see [PRODUCT.md](PRODUCT.md)).
- Render content strings (titles, questions, flashcards) with `InlineMd`: it marks English with `lang="en"`. Pass `likelyEnglish` for flashcard backs and English quiz options. Bit bodies get the same through `rehypeEnglish`.
- When an action removes the clicked button, move focus to the new content with `useMoveFocus`.

### Links and base path

- The site is served under `/bitlang` on GitHub Pages. Internal navigation uses `next/link`, which adds the base path automatically.
- Plain `<a>`/`<img>` pointing to local paths (for example inside rendered Markdown) must go through `withBasePath()` from `src/lib/site.ts`.
- Keep trailing slashes in internal hrefs (`trailingSlash: true`).

### Bit completion flow

A Bit is completed automatically when its Teste rápido is fully answered (any score); there is a single action below the quiz, and the Bit bar segments are links. Read [docs/fluxo-do-bit.md](docs/fluxo-do-bit.md) before changing this flow.

### Product vocabulary

The product terms are part of the identity: Bit, BitPack, BitLibrary, FlashBits, BitQuiz, BitCheck, BitTest, BitRecall, BitStreak, VisualBits. Only introduce a new term in the UI when there is a screen or component behind it. See [docs/produto.md](docs/produto.md) for the full list and status.

### Writing

- UI copy, docs and content are in **Brazilian Portuguese**; English examples inside Bits are, of course, in English. Code, identifiers and commit messages are in English.
- Voice follows the Caramelo Tech brand manual: direct, concrete, "você" and "a gente". No jargon without an explanation, no promises without proof.
- Use a hyphen (-) instead of an em dash (U+2014) in all texts.
- Do not use `---` as a section separator in Markdown files (frontmatter delimiters are fine).

## Writing content

Full format in [docs/conteudo.md](docs/conteudo.md). Summary of a Bit:

```markdown
---
title: "Negativa: I am not, isn't"
objective: "Negar frases com am / is / are usando not."
minutes: 5
flashcards:
  - front: "Eu não estou cansado."
    back: "I'm not tired."
quiz:
  - question: "He ___ at home now."
    options: ["aren't", "isn't", "am not"]
    answer: 1            # zero-based index
    explanation: "He usa is; a negativa contraída é isn't."
---

Short explanation in pt-BR, tables and examples.
```

- One objective per Bit, readable in about 5 minutes; 3 to 5 flashcards and 2 to 4 quiz questions.
- The Bit slug comes from the file name without the numeric prefix (`03-negativa.md` -> `negativa`). Renaming a file changes its URL and orphans stored progress for that Bit.
- `title` and `objective` are required; the build fails without them.
- Flashcard and quiz strings support only `*italic*` and `**bold**`. Italic means English, everywhere in content.
- Images go in `public/visualbits/<area>/<topic>/`, always with alt text, only own or freely licensed images.
- An area with no topic folder appears as "Em breve". Listening and Speaking depend on the audio research in [docs/audio.md](docs/audio.md). Pronunciation Bits are text-only (IPA in `/.../`, stressed syllables in bold) until audio exists.

## Deploy

[.github/workflows/deploy.yml](.github/workflows/deploy.yml) runs on every push to `main`: `npm ci`, lint, typecheck, build with the Pages base path, then deploys `out/`. Pull requests only run the checks. Repository setting required once: *Settings › Pages › Source* = **GitHub Actions**.

Known issue: on Windows the Next 16 static export writes segment prefetch files (`__next.*.txt`) into subfolders, so local Windows builds show 404s for prefetches. Linux builds (CI) are correct.

## Git

- Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`, `refactor:`), messages in English.
- Branch prefixes: `feature/`, `fix/`, `docs/`, `refactor/`.
- Do not commit `.env*`, build output (`.next/`, `out/`) or `next-env.d.ts` (generated).
- Do not commit or push unless explicitly asked.
