# Design

Extraído do artboard "BitLang - Home" no [Claude Design](https://claude.ai/artifact/6q1ZuPCfXb6pvo3cZ3WWBB). As cores, as fontes e os textos atuais seguem a marca Caramelo Tech, não o artboard. O design cobre só a Home (página fluida, desenhada em 1440px); as demais telas seguem a mesma linguagem.

## Direção visual

O BitLang é parte da família [Caramelo Tech](https://caramelotech.com.br) e segue o [manual de marca](https://github.com/caramelotech/.github/tree/main/brand): IBM Plex, componentes, voz e a paleta da [família de projetos](https://github.com/caramelotech/.github/blob/main/brand/familia.css): base neutra comum e **caramelo** como destaque. São próprios do projeto o símbolo de quadradinhos e as referências à computação: rótulos em fonte mono, numeração binária (0001, 0010...) e o "bit" como quadradinho colorido.

## Cores

`src/app/tokens.css` e `src/app/familia.css` são cópias dos arquivos do manual: atualize copiando de novo, sem editar. O `data-projeto="bitlang"` no `<html>` ativa as cores da família. Os papéis abaixo ficam em `src/app/globals.css`.

| Token | Claro | Escuro | Uso |
| --- | --- | --- | --- |
| `bg` | Offwhite `#F5F4F0` | Carvão `#181817` | Fundo da página |
| `surface` | `#FEFDFB` | `#232322` | Cards e seções alternadas |
| `ink` | `#1E1D1B` | `#EFEEEB` | Texto principal e botão secundário |
| `ink-2` | `#393836` | `#EFEEEB` | Texto de parágrafo |
| `ink-hover` | `#393836` | `#E2E0DA` | Hover do botão secundário |
| `muted` | `#5F5C57` | `#B0ADA7` | Texto secundário, rótulos |
| `line` | `#E2E0DA` | `#393836` | Divisórias e borda dos cards |
| `line-strong` | `#85817A` | `#8B8882` | Bordas de botões, opções e bits vazios |
| `accent` | Caramelo `#F2A71B` | Caramelo `#F2A71B` | Ação principal, bits concluídos, selo e resposta certa |
| `accent-hover` | `#FFBC3D` | `#FFBC3D` | Hover do botão principal |
| `accent-soft` | `#FDF3E0` | `#443821` | Fundo da etiqueta |
| `accent-ink`, `link` | Tostado `#8F4E00` | Caramelo `#F2A71B` | Destaque em texto, links e foco |
| `support` | Mar `#0F5C6E` | Mar claro `#6FC3D4` | Cor de apoio: gráficos, numeração e destaque dentro de `support-soft` |
| `support-soft` | `#E1EAEA` | `#2F3D3E` | Fundo de aviso ou bloco de apoio |
| `night` | `#1E1D1B` | `#232322` | Blocos escuros (filosofia, FlashBit, rodapé) |
| `on-night`, `on-dark`, `accent-on-dark` | `#FEFDFB`, `#B0ADA7`, `#F2A71B` | iguais | Texto, apoio e destaque sobre `night` |

Texto sobre `accent` usa sempre `on-accent` (`#1E1D1B`). O caramelo não serve para texto nem para traço fino sobre fundo claro.

O caramelo tem sempre prioridade: ação principal, progresso, seção atual e links. Páginas de conteúdo, como Dicas, podem usar também as outras cores do [manual](https://github.com/caramelotech/.github/tree/main/brand) para separar categorias ou dar ritmo, começando pelo mar (`support`). Se precisar de outra (goiaba, telha, anil, ameixa), crie o token em `globals.css` com o par claro e escuro de `familia.css`. A informação nunca depende só da cor.

O tema segue o sistema até a pessoa usar o botão do cabeçalho (`ThemeToggle`), que grava `claro` ou `escuro` em `localStorage` (`bitlang:tema`) e em `data-tema` no `<html>`. Um script no `layout.tsx` aplica a escolha antes da primeira pintura.

Ao mudar uma cor, confira também os hovers: 4,5:1 para texto nos dois temas.

Os VisualBits têm fundo offwhite (`#F5F4F0`) próprio nos dois temas.

## Tipografia

| Papel | Fonte | Detalhes |
| --- | --- | --- |
| Títulos | IBM Plex Sans 700 | H1 40 a 56px, tracking -0.02em; H2 28 a 32px |
| Corpo | IBM Plex Sans 400 e 600 | 16px ou mais, line-height 1.6 |
| Rótulos | IBM Plex Mono 500 | 13px, sem caixa alta, para manter a grafia de BitCheck e BitQuiz |

As duas fontes são carregadas com `next/font/google` (self-hosted no build).

## Componentes

- **Card**: fundo `surface`, borda de 1px `line` (o card fica muito perto do fundo), sem sombra, raio 12px, padding 24px.
- **Chip de ferramenta**: mono 13px, fundo `bg`, borda `line`, raio 8px, nome + descrição em Plex Sans.
- **Bit (quadradinho)**: 22px, raio 4px. Preenchido com `accent` = concluído; tracejado `ink` = em curso; borda `line-strong` = pendente.
- **Barra de progresso do tópico**: uma fileira de bits com `flex:1`, altura 36px.
- **Rótulo mono**: classe `label`, cor `accent-ink` para seções e `muted` para metadados.
- **Botões**: `btn-accent` (caramelo, um por tela, na ação principal), `btn-secondary` (`ink`: escuro no tema claro, claro no tema escuro) e `btn-outline` (só borda). Raio 8px, altura mínima 44px.
- **Etiqueta** (`tag`): mono 13px em `accent-ink` sobre `accent-soft`, raio 4px. Usada no nível (A1, A2...).
- **Logo**: grade 2x2 de quadradinhos alternando `accent` e `ink` + "BitLang" em Plex Sans 700. O favicon (`src/app/icon.svg`) usa a mesma grade sobre `night`.

## Movimento

Tokens em `src/app/globals.css` (`:root`); componentes usam só estes valores. Revisado com a skill `design:ux-motion-principles`.

| Token | Valor | Uso |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(0.2, 0, 0, 1)` | Entradas e respostas (também é o `ease-out` do Tailwind) |
| `--ease-in` | `cubic-bezier(0.3, 0, 1, 1)` | Saídas |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Movimento dentro da tela |
| `--duration-fast` | 150ms | Hover, press, troca de cor |
| `--duration-base` | 200ms | Algo que aparece (`appear`) |
| `--duration-slow` | 300ms | Virar o FlashBit |

- Botões (`btn-*`) e opções de quiz e BitCheck (`pressable`) respondem ao clique com escala (0.97 e 0.98) em 150ms.
- Todo link e botão tem foco visível (contorno de 3px na cor de destaque).
- Quando o botão clicado some (BitCheck, BitRecall, Refazer), o foco vai para o conteúdo novo com `useMoveFocus`. Um botão que só fica indisponível usa `aria-disabled`, para não perder o foco.
- O primeiro Tab de cada página mostra "Pular para o conteúdo".
- O FlashBit vira em 300ms com o mouse ou toque; pelo teclado (Enter/Espaço) vira na hora.
- Com `prefers-reduced-motion`, somem a entrada `appear`, a virada do FlashBit e a escala do clique; trocas de cor continuam.
- Só `transform`/`scale`, `opacity` e cores são animados.

## Seções da Home (ordem do design)

1. **Nav**: logo, links (BitPath, BitLibrary, Ferramentas, Anatomia de um Bit, BitHub), "Entrar" e "Fazer o BitCheck".
2. **Hero**: rótulo "Inglês · Microlearning · Open source", H1 "Small bits. Big knowledge.", CTAs "Começar pelo BitCheck" e "Explorar a BitLibrary"; à direita o card de progresso do tópico (Module 01 - Grammar / Verb to be / 3 de 5 Bits concluídos) e mini-cards BitStreak e DailyBits.
3. **Filosofia** (fundo escuro): seis princípios numerados em binário.
4. **Arquitetura do conhecimento**: Bit, BitPack, Módulo, BitPath.
5. **Áreas** (BitLibrary): grade de 12 áreas, Tech English em destaque escuro.
6. **Ferramentas**: vocabulário do produto em quatro grupos (Aprender; Praticar e avaliar; Revisar e acompanhar; Seu espaço e comunidade).
7. **Anatomia de um Bit**: passos 01-05 e um Bit de exemplo com exemplos, VisualBit, FlashBit e BitQuiz.
8. **Footer** escuro.

## Adaptações feitas na implementação

- Links do header e do footer têm 44px de altura de toque; os da trilha (breadcrumbs), 24px. O header marca a seção atual (`aria-current`, cor `accent-ink`).
- No celular (menos de 640px), o header tem duas linhas: logo, tema e "BitCheck"; depois BitLibrary, BitRecall e Dicas. "Como funciona" e "BitHub" ficam no rodapé.
- Tabelas dos Bits usam `ScrollTable`: quando não cabem na tela, rolam para o lado e recebem foco do teclado.
- Imagens dos Bits usam contorno interno translúcido (`rgb(0 0 0 / .1)`) em vez de borda cinza sólida.

- "Entrar" foi removido: o MVP não tem login.
- O card de progresso do hero mostra o progresso real do navegador; sem progresso, mostra o primeiro tópico de Grammar como convite.
- A seção Ferramentas mostra só os termos do MVP com status, em vez da lista completa (ver [produto.md](produto.md)).
- Telas novas (BitLibrary, área, tópico, Bit, BitCheck, BitRecall) reutilizam os mesmos tokens e componentes.
