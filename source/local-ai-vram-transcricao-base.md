# Transcrição-base: VRAM e a metáfora da cozinha

Fonte textual fornecida pelo usuário para criação de aula animada no Mira.

## Tese central

Existe uma especificação da placa de vídeo que importa mais do que quase todo o resto para agentes de IA locais: VRAM. Para IA local, a pergunta principal não é "quão rápido é o chef?", mas "qual é o tamanho da bancada?".

## Metáfora principal

O setup de IA local é uma cozinha de restaurante.

- A GPU é o chef: executa a matemática pesada e define a velocidade das mãos.
- A VRAM é a bancada da cozinha: onde o modelo precisa ficar enquanto trabalha.
- A RAM do computador é o depósito nos fundos: maior, mas muito mais lento.
- O SSD é a despensa: onde as receitas/modelos ficam guardados antes de serem carregados.
- A fonte de energia é o painel elétrico.
- O gabinete com airflow é a ventilação da cozinha.

## O que acontece ao rodar IA local

Um modelo de IA é como uma receita gigante. Quando um modelo é chamado de 7B, significa 7 bilhões de parâmetros ou instruções. Mais instruções podem tornar o modelo mais capaz, mas também aumentam o tamanho da receita.

A receita inteira precisa caber na bancada enquanto o chef trabalha. Se couber, o chef trabalha em velocidade plena. Se não couber, ele precisa correr para o depósito nos fundos para pegar partes da receita ou ingredientes. Essa ida para a RAM comum derruba a velocidade drasticamente.

Exemplo conceitual do vídeo: um sistema pode cair de algo como 40 tokens por segundo para 2 ou 3 tokens por segundo quando começa a usar memória lenta.

## Compressão 4-bit

Modelos grandes cabem em bancadas normais usando "taquigrafia". Em vez de escrever cada instrução em detalhes, a receita é comprimida. A compressão 4-bit é como trocar um fichário enorme por um caderno menor com abreviações.

Perde-se um pouco de detalhe, mas o modelo ocupa muito menos VRAM.

## Cheat sheet conceitual

Valores aproximados em 4-bit, usados como exemplos didáticos:

- 7B: cerca de 5 GB de VRAM.
- 14B: cerca de 10 GB.
- 32B: cerca de 20 GB.
- 70B: cerca de 40 GB.

Isso é só a receita parada na bancada. Quando a conversa começa, o contexto também ocupa espaço.

## Contexto como louça acumulando

A conversa em andamento é como louça suja acumulando na bancada. Quanto mais longa a conversa, mais pratos ocupam espaço. Por isso um modelo pode carregar bem no começo e ficar lento depois de 20 minutos: a bancada ficou sem espaço livre.

## Tiers de hardware como cozinhas

### Tier 1: cozinha iniciante

Exemplo do vídeo: uma build com RTX 4060 Ti 16 GB, Ryzen 5, 64 GB de RAM, SSD de 2 TB, fonte decente e gabinete com bom airflow. A ideia é que 16 GB de VRAM já permite rodar modelos 7B/8B confortavelmente e empurrar 14B com limites.

Importante: evitar versões de 8 GB quando a intenção é IA local, porque a bancada enche rápido com modelo + conversa.

### Mac e memória unificada

No PC, a GPU tem uma bancada própria e o computador tem um depósito separado. No Mac com memória unificada, há uma bancada compartilhada. CPU e GPU usam o mesmo pool de memória.

Isso simplifica o uso e aumenta a memória disponível para modelos, mas pode ser mais lento em velocidade bruta do que uma GPU Nvidia dedicada.

### Tier 2: cozinha séria

Exemplos do vídeo: RTX 4070 Ti Super 16 GB ou RTX 3090 usada com 24 GB de VRAM. A 3090 é destacada porque, mesmo mais antiga, oferece uma bancada muito maior.

Com 24 GB, modelos 32B em 4-bit começam a ficar possíveis com espaço para conversa. No Mac, um Mac mini M4 Pro com 64 GB de memória unificada aparece como opção equivalente de bancada compartilhada, com velocidade mais calma, porém confortável.

### Tier 3: cozinha beast mode

Exemplos do vídeo: RTX 4090 com 24 GB, Ryzen 9, 128 GB de RAM e fonte forte; ou Mac Studio com M3 Ultra e 96 GB de memória unificada. A aula deve tratar esses exemplos como ilustração, não como recomendação de compra atualizada.

Essa faixa serve para 32B com folga, conversas longas, cadeias de agentes e experimentos maiores. Modelos 70B entram como experimento comprimido, com trade-offs de contexto.

### Builds extremas

O vídeo menciona RTX 5090, 32 GB de VRAM e setups dual GPU com 64 GB como patamar muito caro, mais próximo de quem treina modelos ou faz trabalho pesado de pesquisa.

## Raspberry Pi

O Raspberry Pi é descrito como oficina de garagem: ótimo para experimentos de borda, visão computacional ou pequenos projetos, mas não como cozinha principal para chat/coding com LLMs grandes.

## Software

Ollama é apresentado como ferramenta de linha de comando simples: um comando baixa e roda o modelo. LM Studio oferece interface visual parecida com chat, melhor para quem não gosta de terminal.

Ambos cuidam de download de modelos, detecção de GPU e servidor local para outras ferramentas conversarem com o modelo.

## Formatos de modelo

GGUF, AWQ e MLX são como embalagens diferentes da mesma receita.

- Mac: usar GGUF ou MLX.
- Windows/Linux com Nvidia: considerar AWQ quando fizer sentido, pois pode trazer melhor velocidade em alguns cenários.

Mensagem principal: não baixe só o arquivo mais popular; escolha o formato certo para a sua máquina.

## Local vs cloud

IA local não substitui modelos de fronteira na nuvem para tudo. Cloud AI ainda vence em raciocínio pesado e modelos maiores.

IA local vence em privacidade, controle de custo e disponibilidade offline:

- Dados não saem da máquina.
- Sem logs de API.
- Sem surpresa de cobrança por tokens.
- Funciona mesmo sem internet depois do download.

Metáfora final: IA local é academia em casa; cloud AI é academia comercial com equipamentos pesados. O setup inteligente é híbrido: local para o trabalho diário, nuvem para o peso máximo.

## Fechamento

Compre espaço de bancada, não só mãos rápidas. VRAM é a especificação que guia a experiência com IA local. O resto da cozinha importa, mas a bancada define o que realmente cabe.

## Direção de adaptação para o Mira

- Idioma final: português brasileiro.
- Tom: professor direto, claro e levemente informal.
- Formato: aula completa 16:9, cerca de 14 a 16 minutos.
- Estética: cyber-cozinha, com bancada holográfica, chef robótico, cartões de receita digitais, medidores de VRAM, louça/contexto acumulando e fluxos de memória.
- Tratamento factual: hardware, preços e modelos são exemplos conceituais do roteiro, não recomendações atualizadas de compra.
