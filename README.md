# BitLang

**Small bits. Big knowledge.**

Aprenda inglês em partes curtas, os **Bits**. Cada um ensina uma coisa só e termina com um teste rápido. O código e o conteúdo são abertos.

Um projeto [Caramelo Tech](https://caramelotech.com.br).

- **BitLibrary**: áreas, tópicos (BitPacks) e Bits escritos em Markdown
- **FlashBits** e **BitQuiz** em cada Bit
- **BitTest** por tópico e **BitCheck** para nivelamento
- **BitRecall**: revisão espaçada (Leitner) dos FlashBits
- **BitStreak**: sequência de dias de estudo

Sem login: o progresso fica salvo no `localStorage` do navegador.

## Rodando localmente

Requer Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # gera o site estático em out/
npm run lint
npm run typecheck
```

## Deploy

Todo push na `main` publica o site em **https://caramelotech.com.br/bitlang/** via GitHub Actions ([deploy.yml](.github/workflows/deploy.yml)). Pull requests passam por lint, typecheck e build, sem publicar. Detalhes em [docs/arquitetura.md](docs/arquitetura.md#deploy-github-pages).

## Estrutura

```
content/   conteúdo didático (áreas, tópicos, Bits, BitCheck)
docs/      decisões de produto, design e arquitetura
src/app/   rotas (Next.js App Router, export estático)
src/lib/   leitura do conteúdo e progresso no navegador
```

## Contribuindo com conteúdo

Cada Bit é um arquivo Markdown com frontmatter. Veja [docs/conteudo.md](docs/conteudo.md) para o formato completo e as boas práticas.

## Documentação

Comece por [docs/README.md](docs/README.md).
