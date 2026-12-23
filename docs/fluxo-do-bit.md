# Fluxo do Bit

Como uma pessoa conclui um Bit e passa para o próximo. Decidido em 01/12/2026 depois de um teste de uso em que o fluxo anterior confundiu.

## Problema

O fluxo anterior tinha dois botões no fim do Bit, **"Concluir Bit"** e **"Próximo: Bit 0X"**, visíveis ao mesmo tempo:

- Responder o Teste rápido não concluía o Bit. Era preciso clicar também em "Concluir Bit".
- Era possível avançar pelo "Próximo" sem concluir, e a barra de progresso continuava vazia, o que parecia um erro.
- A barra de Bits não era clicável e não dizia quantos Bits estavam concluídos.
- Os FlashBits tinham botões "Anterior/Próximo", competindo com o "Próximo" do Bit.

## Decisões

### 1. Concluir = terminar o Teste rápido

O Bit é concluído automaticamente quando a última pergunta do Teste rápido é respondida, **com qualquer nota**.

- O Teste rápido é prática (Active Recall), não avaliação. Errar e ver a explicação já cumpre o objetivo do Bit. A avaliação com nota é o BitTest do tópico.
- Exigir nota mínima travaria quem está aprendendo e incentivaria chutar até acertar.
- Ao concluir, os FlashBits do Bit entram no BitRecall e o dia conta no BitStreak, como antes.
- Refazer o teste é sempre possível e mantém o melhor resultado.
- Um Bit **sem** quiz (o formato permite) tem um único botão "Concluir e seguir: Bit 0X", que conclui e avança no mesmo clique.

### 2. Uma ação por estado, no fim do exercício

A área logo abaixo do Teste rápido mostra só uma coisa por vez:

| Estado | O que aparece |
| --- | --- |
| Teste em andamento | Texto: "Termine o teste rápido para liberar o próximo Bit." |
| Bit concluído (agora ou antes) | Confirmação "Bit concluído" + botão principal **"Próximo: Bit 0X →"** (ou **"Fazer o BitTest →"** no último Bit) |
| Bit sem quiz | Botão **"Concluir e seguir: Bit 0X →"** |

Não existe mais o "Desfazer": como a conclusão vem do teste, ele não é necessário no fluxo normal.

### 3. Barra de Bits navegável e com texto

- Cada traço da barra é um link para o Bit correspondente. Liberdade de navegação continua garantida: dá para pular ou voltar sem concluir.
- Abaixo da barra: **"N de M Bits concluídos"**, em texto (o estado não depende só de cor).
- Estados do traço: caramelo = concluído; tracejado = Bit aberto ainda não concluído; caramelo com anel = Bit aberto e concluído; borda cinza = pendente.
- Cada traço tem nome acessível com número, título e status (ex.: "Bit 03: Negativa: I am not, isn't (pendente)"), `aria-current="step"` no Bit aberto e o mesmo texto como dica ao passar o mouse.
- A barra também é clicável na página do tópico e no card da Home. Na lista de tópicos da área ela continua só visual, porque o card inteiro já é um link.

### 4. Nomes sem ambiguidade

"Próximo" passa a significar só "próximo Bit". A navegação dos FlashBits virou **"Card anterior"** e **"Próximo card"**.

## Princípios aplicados

Referência: skill `design:ux-motion-principles` (Caramelo Skills) e os padrões de apps de microlearning, em que o exercício termina com uma única ação para continuar.

| Princípio | Como aparece no fluxo |
| --- | --- |
| Staging / Hick's law | Uma ação principal por vez; antes eram duas concorrentes |
| Fitts's law | O botão de avançar aparece logo abaixo da última pergunta, onde o olhar e o cursor já estão |
| Secondary action / feedback | Ao concluir, o traço da barra fica caramelo e aparece "Bit concluído"; a área é `aria-live`, então leitores de tela anunciam |
| Bigger hit areas | Cada traço tem 24px de altura clicável, mesmo com 10px de altura visual; botões continuam com 44px |
| Erro não só por cor | Contagem em texto e status no nome acessível de cada traço |
| Jakob's law | Barra segmentada clicável, como steppers e stories, já é um padrão conhecido |
| Squash & stretch / Anticipation | Botões ganharam `:active` (escala 0.97 em 150ms) e foco visível |
| Orçamento de movimento | Entrada do "Bit concluído" + botão em 200ms com ease-out; troca de cor da barra em 150ms; tudo desligado com `prefers-reduced-motion` |
| Desempenho | Só `opacity`, `transform` e cores são animados |

## Onde está no código

- `src/components/bit/BitPractice.tsx`: Teste rápido + área de ação, conclui o Bit no fim do teste.
- `src/components/bit/BitQuiz.tsx`: callback `onFinish`, chamado ao responder a última pergunta.
- `src/components/progress/BitBar.tsx`: barra com `linked` (traços clicáveis) e `BitCount`.
- `src/app/globals.css`: estados `:active` e foco do `btn` e a utilidade `appear`.
