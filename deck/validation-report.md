# Relatório de Validação: VRAM é a Bancada da Cozinha

**Arquivo:** `decks/local-ai-vram-cyber-cozinha/index.html`
**Data:** 2026-06-16

## Resultado

- PASS: `npx mira-animator status` reconhece o workspace, a fonte `transcricao-vram-cozinha` e o deck `local-ai-vram-cyber-cozinha`.
- PASS: fonte textual salva em `work/local-ai-vram-transcricao-base.md` e vinculada como `texto`.
- PASS: `index.html`, `briefing.md`, `storyboard.md`, `narration.md`, `canal_sandeco_logo.png` e `header-bg.mp4` existem.
- PASS: 31 seções no total, capa + 30 cards, último rótulo `Slide 31 de 31`.
- PASS: 30 cards `glass-card`, sem placeholders residuais.
- PASS: cores antigas proibidas não aparecem: `#FFA203`, `#222222`, `#1a1a2e`, `rgba(255, 162, 3`.
- PASS: IDs de navegação presentes: `reading-progress`, `next-card`, `header-next-btn`, `setupFullScreenWrappers`.
- PASS: Playwright carregou o deck em `127.0.0.1:4177`, vídeo pronto (`readyState 4`) e sem overflow horizontal.
- PASS: PageDown avançou da capa para o primeiro card, com botão flutuante visível.
- PASS: console sem erros após favicon inline.

## Avisos

- WARN: o console mostra o aviso padrão do Tailwind CDN para produção. O deck segue o padrão do template Mira com CDN e renderizou corretamente.

## Observação

Hardware, preços e modelos citados no conteúdo são tratados como exemplos conceituais do roteiro, não como cotação ou recomendação atualizada de compra.
