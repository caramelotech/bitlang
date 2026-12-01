# Pronunciation, Listening e Speaking

Pesquisa sobre como oferecer prática de áudio sem custo e sem backend.

## Opções avaliadas

| Opção | Custo | Prós | Contras |
| --- | --- | --- | --- |
| Web Speech API - `speechSynthesis` (TTS) | Grátis, nativo do navegador | Funciona em Chrome, Edge, Safari e Firefox; vozes en-US/en-GB; zero infraestrutura | Qualidade e vozes variam por sistema operacional; não serve para avaliar pronúncia |
| Web Speech API - `SpeechRecognition` (STT) | Grátis | Permite "fale a frase" e comparar o texto reconhecido | Só Chrome/Edge/Safari; no Chrome o áudio vai para servidores do Google (aviso de privacidade); sem suporte no Firefox |
| Áudios gravados (MP3/OGG em `public/`) | Grátis (hospedagem estática) | Qualidade e sotaque controlados; ideal para Listening | Alguém precisa gravar; aumenta o repositório |
| Áudio com licença livre (Wikimedia Commons, Forvo não) | Grátis | Pronúncia de palavras isoladas por falantes nativos | Cobertura irregular; atribuição obrigatória; Forvo exige licença comercial |
| TTS gerado no build (ex.: Piper, modelo local open source) | Grátis | Voz consistente, arquivos estáticos | Pipeline extra; voz sintética |
| APIs pagas (Azure Pronunciation Assessment, Google TTS) | Pago após cota gratuita | Avaliação de pronúncia real | Exige backend e chave; fora do escopo do MVP |

## Recomendação

1. **Curto prazo (pode entrar logo após o MVP):** botão "ouvir" com `speechSynthesis` em exemplos e FlashBits. Detecção de suporte e fallback silencioso (o botão some se o navegador não tiver voz em inglês).
2. **Listening:** começar com áudios curtos gravados pela comunidade ou gerados com TTS local no build, com transcrição sempre disponível.
3. **Speaking/Pronunciation:** exercício "repita a frase" com `SpeechRecognition` como recurso experimental, só onde houver suporte, com aviso de que o áudio é processado pelo navegador/serviço do fabricante. Avaliação fonética real (pontuação por fonema) fica como proposta futura, pois depende de serviço pago ou modelo pesado.
4. **Conteúdo de pronúncia sem áudio já é viável:** IPA, pares mínimos (ship/sheep), sílaba tônica e padrões de -ed/-s podem ser Bits normais com tabelas.

Por isso Listening e Speaking aparecem na BitLibrary como "em breve" no MVP. Pronunciation já tem conteúdo sem áudio (item 4): tônica, TH, schwa, -ed, fala encadeada e reduções, com transcrição fonética. Quando o botão "ouvir" existir, esses Bits são os primeiros candidatos a recebê-lo.
