# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primário:** brasileiros que trabalham com tecnologia ou estudam a área e precisam de inglês para ler documentação, fazer entrevistas técnicas, participar de code reviews e reuniões e se comunicar em times internacionais. Estudam por conta própria, em sessões curtas.

**Secundário:** quem quer aprender inglês em geral, e quem contribui com conteúdo pelo GitHub.

## Product Purpose

Ensinar inglês em pequenas unidades, os Bits. Cada Bit tem um objetivo só, leva cerca de 5 minutos e termina com um teste rápido. O que foi estudado volta em revisões espaçadas.

O BitLang deu certo quando:

- a pessoa volta a estudar: mantém o BitStreak e faz as revisões do BitRecall;
- a pessoa termina tópicos: conclui os Bits e faz o BitTest;
- mais gente contribui: pessoas de fora mandam Bits e correções por PR.

Sem login nem servidor, a plataforma não mede os dois primeiros. O progresso fica só no navegador de cada pessoa.

## Positioning

Inglês em partes curtas, com prática e revisão espaçada, sem login e com o conteúdo aberto: cada Bit é um arquivo Markdown que qualquer pessoa pode corrigir ou ampliar por PR. O Tech English é o diferencial da Caramelo Tech.

## Operating Context

- Site: https://caramelotech.com.br/bitlang/. Código e conteúdo: https://github.com/caramelotech/bitlang.
- Caminho de estudo: BitCheck (nivelamento, opcional) ou BitLibrary, depois área, tópico e Bit. O BitTest fecha o tópico e o BitRecall agenda as revisões.
- Dá para pular ou voltar Bits livremente. O Bit é concluído ao terminar o Teste rápido, com qualquer nota (ver `docs/fluxo-do-bit.md`).
- Contribuição: um arquivo Markdown por Bit, enviado por PR (ver `docs/conteudo.md`).

## Capabilities and Constraints

- Site totalmente estático no GitHub Pages: sem servidor, API ou login. O estado fica no `localStorage`, então não acompanha a pessoa em outro navegador ou aparelho.
- Existe hoje: BitLibrary, FlashBits, BitQuiz, BitTest por tópico, BitCheck, BitRecall, BitStreak e página de dicas.
- Ainda não existe: áudio, busca, exportar ou importar progresso, BitPath e DailyBits. Listening e Speaking dependem da pesquisa em `docs/audio.md`.
- Um termo do vocabulário Bit só aparece na interface quando há uma tela ou componente por trás. Lista e status em `docs/produto.md`.
- Interface em português do Brasil; exemplos em inglês. Outros idiomas são uma possibilidade futura.

## Brand Commitments

- Nome: BitLang. Slogan: "Small bits. Big knowledge."
- Faz parte da família de projetos da Caramelo Tech, segue o manual de marca (https://github.com/caramelotech/.github/tree/main/brand) e leva a assinatura "Um projeto Caramelo Tech".
- Voz: direta e concreta, com "você" e "a gente". Sem jargão sem explicação e sem promessa sem prova.
- As decisões visuais ficam em `docs/design.md`.

## Evidence on Hand

- Conteúdo real em `content/`: 153 Bits em 44 tópicos, de A1 a B1 (dezembro de 2026). Os números mudam: confira a pasta antes de citar.
- Tópicos por área: Grammar 18, Vocabulary 10, Expressions 7, Pronunciation 6, Tech English 1, Travel English 1, Writing 1.
- O Tech English, área do público primário, tem só um tópico. Não o apresente como um acervo amplo.
- Ilustrações próprias em `public/visualbits/`.
- Não há depoimentos, números de uso, parcerias nem resultados de aprendizado registrados. Não invente.

## Product Principles

1. Um objetivo por vez: cada Bit ensina uma coisa e cada etapa tem uma ação principal.
2. Lembrar antes de ver a resposta: a prática faz parte do Bit, e errar não trava ninguém.
3. A pessoa decide o ritmo e a ordem: sem prazo e sem cadastro.
4. Contribuir precisa ser simples: conteúdo novo não exige mexer no código.
5. Só prometer o que já existe.

## Accessibility & Inclusion

O padrão é WCAG 2.2 AA em todas as telas, nos dois temas. O projeto ainda não passou por uma auditoria completa contra essa norma.

Práticas já adotadas, que continuam valendo: área de toque de 44px nos botões, foco visível, estado que não depende só de cor, respeito a `prefers-reduced-motion` e uso em 375px de largura sem rolagem horizontal.
