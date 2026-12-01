# Produto

## O que é

O BitLang é uma plataforma web de aprendizado de idiomas, inicialmente voltada ao inglês, que reúne conhecimento estruturado, recursos visuais e ferramentas interativas para promover o aprendizado autônomo, progressivo e colaborativo. É um projeto open source da Caramelo Tech e funciona como os labs da organização: o conteúdo vive no repositório, em Markdown, e qualquer pessoa pode contribuir via pull request. A diferença é que o Next.js dá liberdade para recursos interativos (flashcards, quiz, testes).

**Slogan:** Small bits. Big knowledge.

## Filosofia

Assim como informações complexas são representadas por combinações de bits, conhecimentos complexos podem ser construídos a partir de pequenos aprendizados.

| Código | Princípio | Como aparece no produto |
| --- | --- | --- |
| 0001 | Microlearning | Cada Bit tem um objetivo só e leva cerca de 5 minutos |
| 0010 | Active Recall | FlashBits e BitQuiz ao final de cada Bit; terminar o Teste rápido conclui o Bit ([fluxo-do-bit.md](fluxo-do-bit.md)) |
| 0011 | Spaced Repetition | BitRecall agenda revisões de FlashBits já vistos |
| 0100 | Visual Learning | VisualBits: imagens, tabelas e exemplos no corpo do Bit |
| 0101 | Self-paced Learning | Sem login, sem prazos; o progresso fica no navegador |
| 0110 | Collaborative Learning | Conteúdo aberto em Markdown, editável por PR |

## Hierarquia do conhecimento

O design propõe quatro níveis (Bit, BitPack, Módulo, BitPath). Para o MVP a proposta é mais enxuta, com três níveis reais e a trilha como recurso futuro:

```
Área (ex.: Grammar)            -> categoria da BitLibrary, também chamada de Módulo
└── Tópico / BitPack (ex.: Verb to be)
    └── Bit (ex.: Negativa: I am not)
```

- **Bit**: menor unidade, um objetivo claro, estudável de forma independente.
- **Tópico (BitPack)**: conjunto ordenado de Bits sobre o mesmo assunto. É a unidade de progresso exibida ("3 de 5 Bits concluídos").
- **Área (Módulo)**: agrupa tópicos de um mesmo tema. No design aparece como "Module 01 - Grammar". Na interface usamos "Module" no rótulo e "área" no código, para não criar um nível extra.
- **BitPath** (futuro): sequência curada de tópicos de várias áreas, por nível (ex.: "Inglês do zero ao B1"). Não precisa de estrutura nova: é uma lista de referências a tópicos.

Por que não quatro níveis já no início: com pouco conteúdo, Módulo e Área seriam a mesma coisa. Separar só depois que existir uma trilha que cruze áreas.

## Vocabulário enxuto do MVP

A lista completa de nomes (25 termos) é boa como identidade, mas muitos nomes ao mesmo tempo prejudicam a navegação. Proposta: usar no MVP só os termos que correspondem a algo que já existe na tela, e manter o restante como reserva.

| Termo | Significado | Status |
| --- | --- | --- |
| Bit | Unidade de conhecimento | MVP |
| BitPack | Tópico (conjunto de Bits) | MVP |
| BitLibrary | Biblioteca de áreas e tópicos | MVP |
| FlashBits | Flashcards de recuperação ativa | MVP |
| BitQuiz | Quiz de múltipla escolha | MVP |
| BitCheck | Teste de nivelamento | MVP |
| BitTest | Avaliação de um tópico/área | MVP (por tópico) |
| BitRecall | Revisão espaçada dos FlashBits vistos | MVP |
| BitStreak | Dias seguidos de estudo | MVP |
| VisualBits | Imagens de referência dentro do Bit | MVP (conteúdo) |
| BitPath | Trilha de aprendizado | Futuro |
| DailyBits | Sessão diária de revisão | Futuro (pode nascer do BitRecall) |
| AudioBits / SpeakBits | Listening e pronúncia | Futuro, ver [audio.md](audio.md) |
| BitBox, BitNotes, BitStack | Favoritos, anotações, histórico | Futuro (cabem no localStorage) |
| BitHub | Espaço colaborativo | Futuro (no MVP é o próprio GitHub) |
| QuickBits, FunBits, BitLab, BitChallenge, BitBadges, BitTracker, BitMap | Diversos | Reserva |

Regra prática: um termo só aparece na interface quando há uma tela ou componente que o justifique.

## Áreas de conhecimento

O design mostra 12 áreas. Speaking aparece no design mas não na lista original; foi mantido porque cobre a produção oral, distinta de Pronunciation.

| Área | Descrição | Status |
| --- | --- | --- |
| Grammar | Gramática e estruturas | MVP com conteúdo |
| Vocabulary | Vocabulário contextualizado | MVP com conteúdo |
| Tech English | Documentações, entrevistas técnicas, code reviews, reuniões e times internacionais | MVP com conteúdo (destaque) |
| Reading | Compreensão textual | Estrutura pronta |
| Writing | Produção textual | MVP com conteúdo |
| Expressions | Expressões e idiomatismos | MVP com conteúdo |
| Culture | Aspectos culturais | Estrutura pronta |
| Business English | Inglês profissional | Estrutura pronta |
| Travel English | Inglês para viagens | MVP com conteúdo |
| Pronunciation | Pronúncia e fonética | Conteúdo sem áudio (IPA, tônica, padrões); prática com áudio depende de [audio.md](audio.md) |
| Listening | Compreensão auditiva | Depende de [audio.md](audio.md) |
| Speaking | Comunicação oral | Depende de [audio.md](audio.md) |

O Tech English é o diferencial da Caramelo Tech e deve receber conteúdo cedo: leitura de documentação, entrevistas técnicas, code review, reuniões, apresentações e comunicação em times internacionais.
