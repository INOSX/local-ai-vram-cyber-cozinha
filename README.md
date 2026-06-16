# VRAM é a Bancada da Cozinha

Aula narrada em português sobre IA local, explicando VRAM com a metáfora de uma cyber-cozinha.

## Vídeo

- Arquivo principal: `video/vram-bancada-cozinha-ptbr-1280x720.mp4`
- Legendas externas: `video/vram-bancada-cozinha-ptbr.srt`
- Resolução: 1280x720
- Narração: português brasileiro, voz TTS local `Microsoft Maria Desktop`
- Duração aproximada: 8min55s

## Deck Mira

O deck HTML original está em `deck/index.html`.

Ele contém a aula visual em 31 slides, com capa, 30 cards, estética cyber-cozinha, assets locais e relatório de validação.

## Conteúdo

A metáfora principal:

- GPU é o chef.
- VRAM é a bancada.
- RAM é o depósito.
- SSD é a despensa.
- Modelo é a receita.
- Contexto é a louça acumulando.

Os exemplos de hardware e modelos são didáticos, não uma cotação atualizada de compra.

## Reprodução

Os scripts usados para gerar o material estão em `scripts/`.

Fluxo resumido:

```powershell
node scripts/build_mira_vram_deck.mjs
powershell -ExecutionPolicy Bypass -File scripts/create_tts_segments.ps1
powershell -ExecutionPolicy Bypass -File scripts/assemble_narrated_video.ps1
```

Para reproduzir os frames do deck, use Playwright/Chromium para capturar as 31 seções do HTML em 1280x720.

## Arquivos

- `video/`: MP4 final, SRT e metadata de produção.
- `deck/`: deck HTML animado do Mira e materiais textuais do deck.
- `source/`: transcrição-base estruturada.
- `scripts/`: scripts de geração do deck, narração e montagem.
