# Design

Extraído do artboard "BitLang - Home" no [Claude Design](https://claude.ai/artifact/6q1ZuPCfXb6pvo3cZ3WWBB). O design cobre só a Home (página fluida, desenhada em 1440px); as demais telas seguem a mesma linguagem.

## Direção visual

Neutro claro, quase papel, com um único acento âmbar e blocos escuros para contraste. Referências à computação aparecem em detalhes: rótulos em fonte mono, numeração binária (0001, 0010...) e o "bit" como quadradinho colorido.

## Cores

| Token | Hex | Uso |
| --- | --- | --- |
| `bg` | `#F5F5F2` | Fundo da página |
| `surface` | `#FFFFFF` | Cards e seções alternadas |
| `ink` | `#121417` | Texto principal, botões escuros, seções escuras |
| `ink-2` | `#3B4047` | Texto de parágrafo |
| `muted` | `#555B63` | Texto secundário, rótulos |
| `line` | `#E2E2DC` | Bordas de cards e seções |
| `line-soft` | `#EEEEE8` | Divisórias de listas |
| `line-strong` | `#CFCFC8` | Bordas de botões neutros e bits vazios |
| `accent` | `#D98A3D` | Acento: bits concluídos, CTA principal, destaques |
| `accent-ink` | `#9A5512` | Acento em texto sobre fundo claro (contraste AA) |
| `accent-on-dark` | `#E39A4F` | Acento em texto sobre fundo escuro |
| `on-dark` | `#C9CCD1` | Texto secundário sobre fundo escuro |
| `dark-line` | `#2A2E34` | Divisórias sobre fundo escuro |

O design expõe o acento como propriedade ajustável, com alternativas `#E0A94A`, `#5BB0A2` e `#8FA8F0`. No código ele é uma variável CSS, então trocar o tema é trocar um valor.

Texto sobre `accent` usa sempre `ink` (nunca branco), porque o âmbar é claro.

## Tipografia

| Papel | Fonte | Detalhes |
| --- | --- | --- |
| Display e títulos | Space Grotesk 500-700 | H1 76px/1, tracking -0.035em; H2 44px/1.08, tracking -0.02em |
| Corpo | Inter 400-600 | 15-19px, line-height 1.5-1.6 |
| Rótulos | JetBrains Mono 500-600 | 12px, uppercase, tracking 0.08em |

As três fontes vêm do Google Fonts; no Next.js são carregadas com `next/font/google` (self-hosted no build).

## Componentes

- **Card**: fundo `surface`, borda 1px `line`, raio 14px, padding 24px.
- **Chip de ferramenta**: mono 13px, fundo `bg`, borda `line`, raio 8px, nome + descrição em Inter.
- **Bit (quadradinho)**: 22px, raio 5px. Preenchido com `accent` = concluído; tracejado `ink` = em curso; borda `line-strong` = pendente.
- **Barra de progresso do tópico**: uma fileira de bits com `flex:1`, altura 36px.
- **Rótulo mono**: `.mono`, uppercase, cor `accent-ink` para seções e `muted` para metadados.
- **Botões**: primário escuro (`ink` com texto branco), primário acento (`accent` com texto `ink`), secundário com borda `ink`. Raio 10-12px, altura mínima 44px.
- **Logo**: grade 2x2 de quadradinhos alternando `accent` e `ink` + "BitLang" em Space Grotesk 700.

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

- "Entrar" foi removido: o MVP não tem login.
- O card de progresso do hero mostra o progresso real do navegador; sem progresso, mostra o primeiro tópico de Grammar como convite.
- A seção Ferramentas mostra só os termos do MVP com status, em vez da lista completa (ver [produto.md](produto.md)).
- Telas novas (BitLibrary, área, tópico, Bit, BitCheck, BitRecall) reutilizam os mesmos tokens e componentes.
