---
title: "Sugestões educadas em comentários"
objective: "Escrever sugestões de mudança em um code review sem soar rude."
minutes: 5
flashcards:
  - front: "Que tal extrair isso para uma função?"
    back: "What do you think about extracting this into a function?"
  - front: "Poderíamos renomear essa variável?"
    back: "Could we rename this variable?"
  - front: "O que significa o prefixo *nit:*?"
    back: "Detalhe pequeno, não bloqueia a aprovação (de nitpick)."
  - front: "Opcional, mas..."
    back: "Optional, but... / Non-blocking: ..."
quiz:
  - question: "Qual comentário soa mais colaborativo?"
    options:
      ["This is wrong.", "Change this.", "Could we handle the null case here?"]
    answer: 2
  - question: "*nit: missing trailing comma* indica:"
    options:
      ["Um bug crítico", "Um detalhe que não bloqueia", "Um pedido de reunião"]
    answer: 1
---

Comentários diretos demais soam agressivos em inglês. A saída é transformar ordens em **perguntas** ou **sugestões**.

| Em vez de            | Prefira                                   |
| -------------------- | ----------------------------------------- |
| Change this.         | Could we change this to...?               |
| This is wrong.       | I think this might break when...          |
| Use a map.           | What do you think about using a map here? |
| Why did you do this? | Could you help me understand why...?      |

## Prefixos comuns

- **nit:** detalhe pequeno (_nit: typo in the comment_).
- **suggestion:** sugestão, a pessoa decide.
- **question:** dúvida genuína, não um pedido de mudança.
- **blocking:** precisa ser resolvido antes do merge.

## Expressões úteis

- _Nice catch!_ - Boa observação!
- _LGTM_ (looks good to me) - Aprovado.
- _Good call._ - Boa decisão.
