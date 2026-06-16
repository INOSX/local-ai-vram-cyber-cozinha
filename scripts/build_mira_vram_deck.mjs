import { mkdirSync, writeFileSync } from 'fs';
import path from 'path';

const root = process.cwd();
const deckSlug = 'local-ai-vram-cyber-cozinha';
const deckDir = path.join(root, 'decks', deckSlug);
mkdirSync(deckDir, { recursive: true });

const slides = [
  {
    eyebrow: 'A especificação esquecida',
    title: 'VRAM é bancada',
    subtitle: 'Para IA local, espaço importa antes de velocidade.',
    kind: 'kitchen',
    label: 'Mapa mental',
    bullets: ['GPU é o chef', 'VRAM é a bancada', 'RAM é o depósito', 'SSD é a despensa'],
    notes: 'Comece quebrando a expectativa. Em vez de falar primeiro de velocidade, diga que a experiência com IA local é definida pelo espaço disponível na placa de vídeo.'
  },
  {
    eyebrow: 'A cozinha inteira',
    title: 'Cada peça tem função',
    subtitle: 'O setup local vira uma cozinha de restaurante.',
    kind: 'map',
    label: 'Cyber-cozinha',
    bullets: ['Chef: GPU', 'Bancada: VRAM', 'Depósito: RAM', 'Despensa: SSD'],
    notes: 'Estabeleça a metáfora que vai sustentar a aula. O chef faz o trabalho pesado, mas sem bancada suficiente ele perde tempo se deslocando.'
  },
  {
    eyebrow: 'O erro comum',
    title: 'Mãos rápidas não bastam',
    subtitle: 'Um chef veloz fica lento se não tiver onde trabalhar.',
    kind: 'comparison',
    label: 'Velocidade contra espaço',
    leftTitle: 'Só hand speed',
    rightTitle: 'Bancada grande',
    left: ['GPU forte', 'VRAM curta', 'Troca constante'],
    right: ['VRAM ampla', 'Modelo inteiro à mão', 'Fluxo contínuo'],
    notes: 'Mostre que comprar uma placa pelo nome ou pela velocidade bruta pode ser enganoso. Para agente local, a bancada decide o conforto.'
  },
  {
    eyebrow: 'Modelo é receita',
    title: 'Receitas ficam enormes',
    subtitle: '7B significa bilhões de instruções na bancada.',
    kind: 'recipe',
    label: 'Receita digital',
    bullets: ['7B: receita grande', '14B: fichário maior', '32B: bancada séria', '70B: quase industrial'],
    notes: 'Explique parâmetros como instruções microscópicas. Quanto mais instruções, maior a receita e maior a pressão sobre a VRAM.'
  },
  {
    eyebrow: 'Quando cabe',
    title: 'Tudo flui na bancada',
    subtitle: 'Chef, receita e ingredientes ficam no mesmo espaço rápido.',
    kind: 'flow',
    label: 'VRAM cheia, mas saudável',
    steps: ['Modelo', 'Contexto', 'Cálculo', 'Resposta'],
    notes: 'Quando o modelo cabe na VRAM com espaço para contexto, a GPU trabalha em velocidade plena. O usuário sente respostas contínuas.'
  },
  {
    eyebrow: 'Quando não cabe',
    title: 'O chef corre ao depósito',
    subtitle: 'A RAM salva o trabalho, mas cobra caro em tempo.',
    kind: 'overflow',
    label: 'Transbordo para RAM',
    bullets: ['VRAM lotada', 'RAM muito mais lenta', 'Idas e voltas', 'Resposta engasgada'],
    notes: 'Visualize o momento do gargalo. O sistema não necessariamente falha, mas começa a buscar memória fora da placa, e isso destrói o ritmo.'
  },
  {
    eyebrow: 'Sensação prática',
    title: 'Tokens despencam',
    subtitle: 'A experiência pode sair de fluida para quase inutilizável.',
    kind: 'metrics',
    label: 'Queda de velocidade',
    metrics: [
      ['40', 'tokens/s quando cabe'],
      ['3', 'tokens/s quando transborda'],
      ['13x', 'diferença percebida']
    ],
    notes: 'Use os números como ilustração, não como benchmark universal. A mensagem é que a queda pode ser brutal quando o setup passa a depender da memória comum.'
  },
  {
    eyebrow: 'A solução parcial',
    title: '4-bit é taquigrafia',
    subtitle: 'A mesma receita ocupa menos bancada com abreviações.',
    kind: 'compression',
    label: 'Caderno comprimido',
    bullets: ['Menos espaço', 'Pequena perda de detalhe', 'Mais modelos cabem', 'Mais conversa sobra'],
    notes: 'Traduza quantização sem jargão. É como escrever a mesma receita em um caderno menor. Você economiza espaço e aceita algum trade-off.'
  },
  {
    eyebrow: 'Cheat sheet',
    title: 'Quanto ocupa?',
    subtitle: 'Tamanhos aproximados em 4-bit para raciocínio rápido.',
    kind: 'table',
    label: 'Tamanho da receita',
    rows: [
      ['7B', '5 GB', 'entrada confortável'],
      ['14B', '10 GB', 'meio-termo útil'],
      ['32B', '20 GB', 'nível sério'],
      ['70B', '40 GB', 'industrial']
    ],
    notes: 'Deixe claro que são aproximações. O objetivo é dar intuição de bancada, não uma calculadora perfeita.'
  },
  {
    eyebrow: 'Contexto pesa',
    title: 'Conversa vira louça',
    subtitle: 'Quanto mais tempo de chat, menos espaço livre sobra.',
    kind: 'dishes',
    label: 'Contexto acumulando',
    bullets: ['Histórico cresce', 'Pratos ocupam bancada', 'Receita perde folga', 'A lentidão aparece depois'],
    notes: 'Explique por que um modelo pode começar bem e piorar depois. O contexto da conversa vira louça acumulada ao lado da receita.'
  },
  {
    eyebrow: 'A pergunta certa',
    title: 'Qual o tamanho da bancada?',
    subtitle: 'VRAM dita o que cabe, por quanto tempo e com que folga.',
    kind: 'question',
    label: 'Pergunta de compra',
    bullets: ['Não comece pela CPU', 'Não comece pelo RGB', 'Não olhe só benchmarks de jogos', 'Comece pela VRAM'],
    notes: 'Reforce a virada conceitual. Para IA local, a pergunta principal é o tamanho da bancada.'
  },
  {
    eyebrow: 'Orçamento real',
    title: 'Compre a cozinha inteira',
    subtitle: 'A bancada manda, mas o resto evita tropeços.',
    kind: 'map',
    label: 'Sistema equilibrado',
    bullets: ['CPU decente', '64 GB RAM como depósito', 'SSD grande como despensa', 'Fonte e airflow confiáveis'],
    notes: 'Agora que a VRAM está no centro, evite a interpretação errada. O resto continua importante para estabilidade e expansão.'
  },
  {
    eyebrow: 'Tier 1',
    title: 'Bancada honesta',
    subtitle: 'O começo útil é 12 a 16 GB de VRAM.',
    kind: 'tier',
    label: 'Cozinha iniciante',
    bullets: ['7B e 8B rodam confortáveis', '14B já exige cuidado', 'Bom para chat, resumo e coding leve', 'Exemplos não são cotação atual'],
    notes: 'Apresente o tier inicial como capaz de trabalho real, não brinquedo. Mas retire o peso de recomendação exata de compra.'
  },
  {
    eyebrow: 'Armadilha comum',
    title: '8 GB enche rápido',
    subtitle: 'Modelo mais conversa pode ocupar a bancada inteira.',
    kind: 'warning',
    label: 'Bancada apertada',
    bullets: ['Modelo carrega no limite', 'Contexto derruba a folga', 'Dishes aparecem cedo', 'Upgrade vira desejo rápido'],
    notes: 'Explique a armadilha das versões com pouca VRAM. Elas podem parecer boas no papel, mas ficam estreitas para IA local moderna.'
  },
  {
    eyebrow: 'RAM do sistema',
    title: 'Depósito precisa existir',
    subtitle: 'Ele não substitui VRAM, mas evita que tudo desmorone.',
    kind: 'storage',
    label: 'Back room',
    bullets: ['RAM recebe overflow', 'É maior, porém lenta', '64 GB dá margem', 'Não resolve bancada pequena'],
    notes: 'Diferencie RAM e VRAM. RAM ajuda como área de apoio, mas não deve ser confundida com espaço rápido de trabalho da GPU.'
  },
  {
    eyebrow: 'SSD',
    title: 'Despensa guarda receitas',
    subtitle: 'Modelos moram no SSD antes de subir para a bancada.',
    kind: 'pantry',
    label: 'Pantry digital',
    bullets: ['Modelos ocupam dezenas de GB', '2 TB dá conforto', 'Carregamento depende do disco', 'Depois o trabalho é na VRAM'],
    notes: 'Use a despensa para explicar armazenamento. O SSD guarda os modelos, mas não é onde a inferência rápida acontece.'
  },
  {
    eyebrow: 'Mac',
    title: 'Uma bancada compartilhada',
    subtitle: 'Memória unificada muda a divisão entre GPU e sistema.',
    kind: 'mac',
    label: 'Unified memory',
    bullets: ['CPU e GPU compartilham', 'Menos separação mental', 'Mais simples para começar', 'Velocidade bruta pode ser menor'],
    notes: 'Explique por que Mac parece diferente. Em vez de VRAM dedicada e RAM separada, existe um pool compartilhado.'
  },
  {
    eyebrow: 'Trade-off',
    title: 'Simplicidade também vale',
    subtitle: 'Mac pode perder em velocidade, mas ganha em atrito baixo.',
    kind: 'comparison',
    label: 'PC dedicado contra Mac',
    leftTitle: 'PC Nvidia',
    rightTitle: 'Mac unificado',
    left: ['Chef mais rápido', 'VRAM dedicada', 'Mais montagem'],
    right: ['Bancada única', 'Menos configuração', 'Silêncio e eficiência'],
    notes: 'Não transforme em guerra de plataforma. Mostre que há trade-offs reais: velocidade, simplicidade, ruído, energia e custo.'
  },
  {
    eyebrow: 'Tier 2',
    title: 'Cozinha séria',
    subtitle: '24 GB de VRAM abre outro tipo de trabalho.',
    kind: 'tier',
    label: 'Serious local work',
    bullets: ['Agentes com loops', 'Documentos maiores', 'Modelos 32B quantizados', 'Mais conversa sem engasgo'],
    notes: 'Mostre o tier intermediário como sweet spot para quem trabalha de verdade com local AI, especialmente agentes e documentos.'
  },
  {
    eyebrow: 'O salto',
    title: '24 GB muda tudo',
    subtitle: 'A bancada deixa de ser só suficiente e vira confortável.',
    kind: 'metrics',
    label: 'Folga percebida',
    metrics: [
      ['16', 'GB, entrada útil'],
      ['24', 'GB, zona séria'],
      ['32B', 'começa a fazer sentido']
    ],
    notes: 'O ponto não é venerar um modelo específico de GPU. É mostrar que mais VRAM muda a categoria de uso.'
  },
  {
    eyebrow: 'Modelos maiores',
    title: '32B entra no jogo',
    subtitle: 'Mais instruções começam a rivalizar com cloud em tarefas comuns.',
    kind: 'recipe',
    label: 'Receita 32B',
    bullets: ['Mais raciocínio', 'Mais espaço exigido', 'Mais contexto preservado', 'Mais cuidado com formato'],
    notes: 'Explique que 32B não é mágica, mas já muda a sensação de qualidade em tarefas de programação, análise e automação.'
  },
  {
    eyebrow: 'Tier 3',
    title: 'Cozinha industrial',
    subtitle: 'O topo só faz sentido quando o workflow exige.',
    kind: 'tier',
    label: 'Beast mode',
    bullets: ['32B com folga', 'Cadeias de agentes longas', 'RAM de apoio grande', 'Energia e calor contam'],
    notes: 'Traga responsabilidade. Comprar o topo porque parece legal é diferente de precisar de uma cozinha industrial todo dia.'
  },
  {
    eyebrow: '70B',
    title: 'Receita cobre tudo',
    subtitle: 'Modelos enormes deixam pouco espaço para louça.',
    kind: 'overflow',
    label: 'Bancada no limite',
    bullets: ['Compressão pesada', 'Pouca folga para contexto', 'Trade-off de velocidade', 'Uso experimental'],
    notes: 'Mostre 70B como uma operação apertada, mesmo em máquinas boas. A receita quase cobre toda a bancada.'
  },
  {
    eyebrow: 'Raspberry Pi',
    title: 'Oficina de garagem',
    subtitle: 'Ótimo para experimentos, fraco como cozinha principal.',
    kind: 'garage',
    label: 'Pequenos projetos',
    bullets: ['Edge e automação leve', 'Visão computacional simples', 'Sandbox e testes', 'Não é daily driver para LLM grande'],
    notes: 'Mantenha o carinho pelo Pi, mas posicione corretamente. Ele é oficina, não restaurante cheio no horário de pico.'
  },
  {
    eyebrow: 'Software',
    title: 'Como chamar o chef',
    subtitle: 'Ollama e LM Studio carregam modelos sem drama.',
    kind: 'tools',
    label: 'Servir modelos',
    bullets: ['Ollama: linha de comando', 'LM Studio: interface visual', 'Ambos baixam e servem modelos', 'Outras ferramentas podem conectar'],
    notes: 'Depois do hardware, mostre o lado operacional. O usuário precisa de uma forma simples de baixar, carregar e servir modelos locais.'
  },
  {
    eyebrow: 'Formato importa',
    title: 'Mesma receita, outra embalagem',
    subtitle: 'GGUF, AWQ e MLX são formatos para players diferentes.',
    kind: 'formats',
    label: 'Packaging',
    bullets: ['Mac: GGUF ou MLX', 'Nvidia: AWQ pode ajudar', 'Formato errado desperdiça velocidade', 'Popular não é sempre ideal'],
    notes: 'Traduza formatos como embalagem de mídia. O conteúdo pode ser parecido, mas cada player se dá melhor com um pacote.'
  },
  {
    eyebrow: 'Honestidade',
    title: 'Local não vence tudo',
    subtitle: 'Cloud ainda domina raciocínio pesado de fronteira.',
    kind: 'comparison',
    label: 'Local contra cloud',
    leftTitle: 'Local AI',
    rightTitle: 'Cloud AI',
    left: ['Privado', 'Sem custo por token', 'Offline'],
    right: ['Modelos maiores', 'Raciocínio pesado', 'Atualizações constantes'],
    notes: 'Evite vender fantasia. O setup local é poderoso, mas modelos de fronteira ainda têm vantagem em problemas difíceis.'
  },
  {
    eyebrow: 'Onde local brilha',
    title: 'Privado, previsível, presente',
    subtitle: 'O valor aparece no trabalho diário.',
    kind: 'benefits',
    label: 'Três forças',
    bullets: ['Dados não saem da máquina', 'Sem surpresa na fatura', 'Funciona sem internet', 'Baixou, fica seu'],
    notes: 'Aqui a metáfora sai um pouco da cozinha e prepara a comparação final. Local AI brilha por privacidade, custo e disponibilidade.'
  },
  {
    eyebrow: 'Modelo mental final',
    title: 'Use os dois',
    subtitle: 'Local é academia em casa, cloud é academia completa.',
    kind: 'hybrid',
    label: 'Setup híbrido',
    bullets: ['Local para 80% do dia', 'Cloud para peso máximo', 'Privacidade quando importa', 'Fronteira quando precisa'],
    notes: 'A recomendação madura é híbrida. Use local para tarefas diárias e cloud quando o peso exigir equipamentos maiores.'
  },
  {
    eyebrow: 'Resumo',
    title: 'Compre bancada',
    subtitle: 'VRAM primeiro, resto da cozinha depois.',
    kind: 'closing',
    label: 'Fechamento',
    bullets: ['VRAM define o que cabe', 'Contexto também ocupa espaço', '4-bit compra folga', 'Hardware é exemplo, não cotação'],
    notes: 'Feche com a frase memorável. Comprar só velocidade é comprar mãos rápidas sem bancada. A aula deve deixar o usuário com essa imagem.'
  }
];

const totalSlides = slides.length + 1;

function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function slug(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function iconFor(kind) {
  return {
    kitchen: 'chef-hat',
    map: 'network',
    comparison: 'scale',
    recipe: 'scroll-text',
    flow: 'workflow',
    overflow: 'circle-alert',
    metrics: 'gauge',
    compression: 'file-down',
    table: 'table-2',
    dishes: 'layers',
    question: 'search',
    tier: 'blocks',
    warning: 'triangle-alert',
    storage: 'warehouse',
    pantry: 'database',
    mac: 'monitor',
    garage: 'wrench',
    tools: 'terminal',
    formats: 'package',
    benefits: 'shield-check',
    hybrid: 'dumbbell',
    closing: 'badge-check'
  }[kind] ?? 'sparkles';
}

function bulletPills(items = []) {
  return items.map((item, index) => `
    <div class="data-pill" style="--delay:${index * 0.14}s">
      <i data-lucide="${['cpu', 'memory-stick', 'database', 'zap'][index % 4]}" class="w-4 h-4 primary-color"></i>
      <span>${esc(item)}</span>
    </div>
  `).join('');
}

function visual(slide, index) {
  const kind = slide.kind;
  if (kind === 'metrics') {
    return `
      <div class="metric-grid">
        ${slide.metrics.map(([value, label], i) => `
          <div class="metric-panel" style="--delay:${i * 0.18}s">
            <svg viewBox="0 0 100 100" class="metric-ring">
              <circle cx="50" cy="50" r="39"></circle>
            </svg>
            <strong class="metric-value" data-count="${esc(value)}">${esc(value)}</strong>
            <span>${esc(label)}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  if (kind === 'comparison') {
    return `
      <div class="comparison-grid">
        <div class="compare-panel compare-left">
          <small>${esc(slide.leftTitle)}</small>
          ${slide.left.map(item => `<p><i data-lucide="minus" class="w-4 h-4"></i>${esc(item)}</p>`).join('')}
        </div>
        <div class="versus-badge">VS</div>
        <div class="compare-panel compare-right">
          <small>${esc(slide.rightTitle)}</small>
          ${slide.right.map(item => `<p><i data-lucide="check" class="w-4 h-4"></i>${esc(item)}</p>`).join('')}
        </div>
      </div>
    `;
  }

  if (kind === 'table') {
    return `
      <div class="table-shell">
        <table>
          <thead><tr><th>Modelo</th><th>Bancada</th><th>Leitura rápida</th></tr></thead>
          <tbody>
            ${slide.rows.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (kind === 'flow') {
    return `
      <div class="flow-line">
        ${slide.steps.map((step, i) => `
          <div class="flow-node" style="--delay:${i * 0.18}s">
            <span>${i + 1}</span>
            <strong>${esc(step)}</strong>
          </div>
        `).join('')}
      </div>
    `;
  }

  if (kind === 'tier') {
    return `
      <div class="tier-kitchen">
        <div class="tier-counter small"><span>12 a 16 GB</span></div>
        <div class="tier-counter medium"><span>24 GB</span></div>
        <div class="tier-counter large"><span>96 GB+</span></div>
      </div>
    `;
  }

  return `
    <div class="cyber-stage cyber-${esc(kind)}" data-kind="${esc(kind)}">
      <div class="chef-core"><i data-lucide="${iconFor(kind)}" class="w-9 h-9"></i></div>
      <div class="holo-counter">
        <span>${esc(slide.label)}</span>
        <div class="counter-scan"></div>
      </div>
      <div class="recipe-stack">
        <b></b><b></b><b></b>
      </div>
      <div class="dish-stack">
        <i></i><i></i><i></i><i></i>
      </div>
      <div class="memory-route route-fast"></div>
      <div class="memory-route route-slow"></div>
    </div>
  `;
}

function section(slide, index) {
  const n = index + 2;
  const stageId = `stage-${n}-${slug(slide.title)}`;
  return `
    <section class="slide-section min-h-screen flex flex-col items-center justify-center px-6 py-12" data-slide="${n}" data-duration="30">
      <div class="w-full max-w-5xl" data-aos="fade-up" data-aos-delay="${100 + (index % 5) * 80}">
        <div class="slide-heading">
          <p class="slide-eyebrow">${esc(slide.eyebrow)}</p>
          <h2 class="text-4xl md:text-4xl font-black">${esc(slide.title)}</h2>
          <p class="slide-subtitle">${esc(slide.subtitle)}</p>
        </div>
        <article class="glass-card p-8 md:p-10 relative overflow-hidden" data-template="${esc(slide.kind)}">
          <div class="card-toolbar">
            <div class="toolbar-title">
              <span class="toolbar-icon"><i data-lucide="${iconFor(slide.kind)}" class="w-5 h-5"></i></span>
              <div>
                <strong>${esc(slide.label)}</strong>
                <small>Slide ${n.toString().padStart(2, '0')} de ${totalSlides}</small>
              </div>
            </div>
            <button class="replay-btn" type="button" data-replay="${stageId}">
              <i data-lucide="rotate-cw" class="w-4 h-4"></i>
              Replay
            </button>
          </div>
          <!-- @MIRA:SIZE 3/10 -->
          <div class="visual-wrap anim-stage" id="${stageId}">
            ${visual(slide, index)}
          </div>
          <div class="pill-grid">
            ${bulletPills(slide.bullets ?? [])}
          </div>
        </article>
        <aside class="speaker-notes">${esc(slide.notes)}</aside>
      </div>
    </section>
  `;
}

const sections = slides.map(section).join('\n');

const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VRAM é a Bancada da Cozinha | Mira</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
  <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <script src="https://d3js.org/d3.v7.min.js"></script>
  <link rel="icon" href="data:,">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    :root {
      --mira-primary: #FF904D;
      --mira-bg: #000000;
      --mira-text: #ffffff;
      --mira-text-soft: rgba(255, 255, 255, 0.70);
      --mira-text-softer: rgba(255, 255, 255, 0.50);
      --mira-card-bg: rgba(255, 255, 255, 0.055);
      --mira-card-border: rgba(255, 255, 255, 0.12);
      --mira-glow-soft: rgba(255, 144, 77, 0.15);
      --mira-glow-strong: rgba(255, 144, 77, 0.28);
      --mira-cyan: #5FE7FF;
      --mira-lime: #9CFFB1;
      --mira-purple: #B58CFF;
      --mira-accent-2: #FFC766;
    }

    * { box-sizing: border-box; }

    html { scroll-behavior: smooth; }

    body {
      background: #000000;
      color: var(--mira-text);
      font-family: 'Inter', sans-serif;
      min-height: 100vh;
      overflow-x: hidden;
    }

    body::before {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      background:
        linear-gradient(rgba(95, 231, 255, 0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 144, 77, 0.045) 1px, transparent 1px),
        radial-gradient(circle at 20% 20%, rgba(255, 144, 77, 0.12), transparent 24%),
        radial-gradient(circle at 80% 70%, rgba(95, 231, 255, 0.10), transparent 28%);
      background-size: 58px 58px, 58px 58px, 100% 100%, 100% 100%;
      opacity: 0.85;
      z-index: -2;
    }

    .primary-color { color: var(--mira-primary); }

    .glass-card {
      background: linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.035));
      border: 1px solid var(--mira-card-border);
      box-shadow: 0 18px 54px rgba(0, 0, 0, 0.55), 0 10px 30px var(--mira-glow-soft);
      backdrop-filter: blur(10px);
      border-radius: 8px;
    }

    #reading-progress,
    #mira-progress {
      position: fixed;
      top: 0;
      left: 0;
      height: 3px;
      width: 0%;
      z-index: 9999;
      background: linear-gradient(90deg, var(--mira-primary), var(--mira-cyan), var(--mira-primary));
      background-size: 220% 100%;
      animation: scanGradient 3s linear infinite;
      box-shadow: 0 0 14px var(--mira-glow-strong);
    }

    #mira-progress { opacity: 0; pointer-events: none; }

    #next-card,
    #mira-next {
      position: fixed;
      right: 28px;
      bottom: 28px;
      z-index: 9998;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 0;
      background: var(--mira-primary);
      color: #000000;
      display: grid;
      place-items: center;
      box-shadow: 0 10px 30px var(--mira-glow-strong);
      cursor: pointer;
      opacity: 0;
      transform: translateY(18px);
      transition: 0.25s ease;
    }

    #mira-next { display: none; }
    #next-card.visible { opacity: 1; transform: translateY(0); }
    #next-card:hover { transform: translateY(-4px) scale(1.06); }

    header {
      min-height: 100vh;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 48px 24px;
    }

    .hero-video {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.5;
      filter: saturate(1.2) contrast(1.1);
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0,0,0,0.62), rgba(0,0,0,0.82) 58%, #000000);
      z-index: 1;
    }

    .hero-content {
      position: relative;
      z-index: 2;
      width: min(980px, 100%);
      text-align: center;
    }

    .deck-logo {
      width: 148px;
      height: auto;
      margin: 0 auto 28px;
      filter: drop-shadow(0 0 22px rgba(255, 144, 77, 0.45));
    }

    .hero-kicker,
    .slide-eyebrow {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 7px 13px;
      border: 1px solid rgba(255, 144, 77, 0.34);
      background: rgba(255, 144, 77, 0.10);
      color: rgba(255,255,255,0.78);
      border-radius: 9999px;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      font-size: 11px;
      font-weight: 800;
    }

    h1 {
      font-size: clamp(46px, 8vw, 94px);
      line-height: 0.92;
      font-weight: 900;
      letter-spacing: 0;
      margin: 28px 0 24px;
    }

    .hero-copy {
      max-width: 760px;
      margin: 0 auto;
      color: var(--mira-text-soft);
      font-size: clamp(18px, 2.2vw, 24px);
      line-height: 1.45;
    }

    .hero-actions {
      margin-top: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      flex-wrap: wrap;
    }

    .hero-actions button,
    .hero-actions span {
      border: 1px solid rgba(255,255,255,0.14);
      border-radius: 9999px;
      padding: 12px 18px;
      color: #ffffff;
      background: rgba(255,255,255,0.06);
      display: inline-flex;
      gap: 8px;
      align-items: center;
      font-weight: 800;
    }

    .hero-actions button {
      background: var(--mira-primary);
      color: #000000;
      border-color: transparent;
      cursor: pointer;
    }

    .deck-main { padding-bottom: 24vh; }

    .slide-heading {
      text-align: center;
      margin-bottom: 18px;
    }

    .slide-heading h2 {
      margin: 12px 0 8px;
      letter-spacing: 0;
    }

    .slide-subtitle {
      color: var(--mira-text-soft);
      font-size: 18px;
      line-height: 1.45;
      max-width: 760px;
      margin: 0 auto;
    }

    .card-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      margin-bottom: 18px;
    }

    .toolbar-title {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .toolbar-icon {
      width: 42px;
      height: 42px;
      border-radius: 8px;
      display: grid;
      place-items: center;
      color: var(--mira-primary);
      background: rgba(255, 144, 77, 0.12);
      border: 1px solid rgba(255, 144, 77, 0.28);
    }

    .toolbar-title strong {
      display: block;
      font-size: 15px;
      color: #ffffff;
    }

    .toolbar-title small {
      color: var(--mira-text-softer);
      font-size: 12px;
    }

    .replay-btn {
      border: 1px solid rgba(255,255,255,0.12);
      background: rgba(255,255,255,0.055);
      color: var(--mira-text-soft);
      border-radius: 9999px;
      padding: 8px 13px;
      display: inline-flex;
      gap: 7px;
      align-items: center;
      font-size: 12px;
      cursor: pointer;
    }

    .anim-stage {
      width: 100%;
      min-height: clamp(350px, 50vh, 520px);
      height: clamp(350px, 50vh, 520px);
      border-radius: 8px;
      background:
        radial-gradient(circle at 50% 50%, rgba(255, 144, 77, 0.08), transparent 60%),
        linear-gradient(135deg, rgba(95,231,255,0.06), rgba(255,255,255,0.02));
      border: 1px solid rgba(255,255,255,0.08);
      overflow: hidden;
      position: relative;
    }

    .pill-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
      margin-top: 18px;
      padding-top: 16px;
      border-top: 1px solid rgba(255,255,255,0.10);
    }

    .data-pill {
      min-height: 54px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 10px;
      background: rgba(255,255,255,0.045);
      border: 1px solid rgba(255,255,255,0.08);
      color: rgba(255,255,255,0.82);
      font-size: 13px;
      font-weight: 800;
      animation: pillPulse 3.4s ease-in-out infinite;
      animation-delay: var(--delay);
    }

    .cyber-stage {
      isolation: isolate;
    }

    .cyber-stage::before {
      content: "";
      position: absolute;
      inset: 0;
      background:
        linear-gradient(90deg, transparent 0 48%, rgba(95,231,255,0.10) 50%, transparent 52%),
        linear-gradient(0deg, transparent 0 48%, rgba(255,144,77,0.12) 50%, transparent 52%);
      background-size: 120px 120px;
      animation: gridDrift 12s linear infinite;
      opacity: 0.45;
    }

    .chef-core {
      position: absolute;
      left: 50%;
      top: 28%;
      transform: translate(-50%, -50%);
      width: 86px;
      height: 86px;
      border-radius: 24px;
      display: grid;
      place-items: center;
      color: var(--mira-primary);
      background: rgba(0,0,0,0.55);
      border: 1px solid rgba(255, 144, 77, 0.42);
      box-shadow: 0 0 38px rgba(255, 144, 77, 0.30);
      animation: chefBreathe 2.6s ease-in-out infinite;
      z-index: 3;
    }

    .holo-counter {
      position: absolute;
      left: 50%;
      bottom: 24%;
      transform: translateX(-50%) perspective(500px) rotateX(58deg);
      width: min(680px, 84%);
      height: 150px;
      border-radius: 12px;
      border: 2px solid rgba(95, 231, 255, 0.45);
      background: linear-gradient(90deg, rgba(95,231,255,0.10), rgba(255,144,77,0.16), rgba(95,231,255,0.10));
      box-shadow: 0 0 42px rgba(95,231,255,0.22), inset 0 0 28px rgba(255,144,77,0.10);
      z-index: 2;
    }

    .holo-counter span {
      position: absolute;
      left: 50%;
      top: 45%;
      transform: translate(-50%, -50%) rotateX(-58deg);
      color: #ffffff;
      font-weight: 900;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      font-size: clamp(16px, 2.3vw, 28px);
      white-space: nowrap;
      text-shadow: 0 0 18px rgba(255, 144, 77, 0.55);
    }

    .counter-scan {
      position: absolute;
      inset: 8px;
      border-radius: 10px;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent);
      transform: translateX(-80%);
      animation: counterScan 2.7s ease-in-out infinite;
    }

    .recipe-stack {
      position: absolute;
      left: 13%;
      bottom: 29%;
      width: 120px;
      height: 150px;
      z-index: 4;
      animation: recipeFloat 3.2s ease-in-out infinite;
    }

    .recipe-stack b {
      position: absolute;
      inset: 0;
      border-radius: 8px;
      border: 1px solid rgba(255,255,255,0.18);
      background: linear-gradient(145deg, rgba(255,255,255,0.18), rgba(255,144,77,0.12));
      transform: rotate(var(--r)) translate(var(--x), var(--y));
    }

    .recipe-stack b:nth-child(1) { --r: -10deg; --x: 0; --y: 0; }
    .recipe-stack b:nth-child(2) { --r: 4deg; --x: 18px; --y: 14px; }
    .recipe-stack b:nth-child(3) { --r: 14deg; --x: 36px; --y: 28px; }

    .dish-stack {
      position: absolute;
      right: 14%;
      bottom: 30%;
      width: 136px;
      height: 130px;
      z-index: 4;
    }

    .dish-stack i {
      position: absolute;
      left: 0;
      right: 0;
      height: 20px;
      border-radius: 50%;
      border: 2px solid rgba(255,255,255,0.22);
      background: rgba(95,231,255,0.10);
      animation: dishWobble 2.4s ease-in-out infinite;
    }

    .dish-stack i:nth-child(1) { bottom: 0; animation-delay: 0s; }
    .dish-stack i:nth-child(2) { bottom: 24px; animation-delay: 0.14s; }
    .dish-stack i:nth-child(3) { bottom: 48px; animation-delay: 0.28s; }
    .dish-stack i:nth-child(4) { bottom: 72px; animation-delay: 0.42s; }

    .memory-route {
      position: absolute;
      height: 3px;
      background: linear-gradient(90deg, transparent, var(--mira-primary), transparent);
      border-radius: 999px;
      z-index: 1;
      animation: flowPulse 1.9s linear infinite;
    }

    .route-fast {
      left: 24%;
      right: 24%;
      top: 53%;
    }

    .route-slow {
      left: 7%;
      right: 7%;
      bottom: 12%;
      background: linear-gradient(90deg, transparent, var(--mira-cyan), transparent);
      animation-duration: 4.8s;
      opacity: 0.55;
    }

    .cyber-overflow .dish-stack i,
    .cyber-dishes .dish-stack i,
    .cyber-warning .dish-stack i {
      border-color: rgba(255, 100, 100, 0.45);
      background: rgba(255, 100, 100, 0.12);
    }

    .cyber-compression .recipe-stack {
      transform: scale(0.72);
    }

    .cyber-garage .holo-counter {
      width: min(420px, 70%);
      border-color: rgba(156,255,177,0.36);
    }

    .metric-grid,
    .comparison-grid,
    .flow-line,
    .tier-kitchen,
    .table-shell {
      height: 100%;
      min-height: 350px;
      display: grid;
      align-items: center;
      position: relative;
      z-index: 2;
      padding: 24px;
    }

    .metric-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
    }

    .metric-panel {
      min-height: 230px;
      display: grid;
      place-items: center;
      text-align: center;
      border-radius: 8px;
      border: 1px solid rgba(255,255,255,0.10);
      background: rgba(0,0,0,0.30);
      position: relative;
      overflow: hidden;
      animation: panelLift 3.8s ease-in-out infinite;
      animation-delay: var(--delay);
    }

    .metric-ring {
      position: absolute;
      width: 170px;
      height: 170px;
      opacity: 0.32;
      animation: ringSpin 6s linear infinite;
    }

    .metric-ring circle {
      fill: none;
      stroke: var(--mira-primary);
      stroke-width: 3;
      stroke-dasharray: 80 180;
      stroke-linecap: round;
    }

    .metric-value {
      display: block;
      color: var(--mira-primary);
      font-size: clamp(44px, 7vw, 76px);
      font-weight: 900;
      z-index: 1;
    }

    .metric-panel span {
      color: var(--mira-text-soft);
      font-weight: 800;
      z-index: 1;
      padding: 0 14px;
    }

    .comparison-grid {
      grid-template-columns: 1fr auto 1fr;
      gap: 18px;
    }

    .compare-panel {
      min-height: 270px;
      border-radius: 8px;
      border: 1px solid rgba(255,255,255,0.10);
      padding: 26px;
      background: rgba(0,0,0,0.30);
      animation: panelLift 4s ease-in-out infinite;
    }

    .compare-right { animation-delay: 1.5s; }

    .compare-panel small {
      display: block;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--mira-primary);
      font-weight: 900;
      margin-bottom: 18px;
    }

    .compare-panel p {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--mira-text-soft);
      margin: 12px 0;
      font-weight: 750;
    }

    .versus-badge {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      align-self: center;
      background: var(--mira-primary);
      color: #000000;
      font-weight: 900;
      box-shadow: 0 0 34px var(--mira-glow-strong);
      animation: chefBreathe 2.5s ease-in-out infinite;
    }

    .table-shell {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    table {
      width: min(840px, 100%);
      border-collapse: collapse;
      overflow: hidden;
      border-radius: 8px;
      background: rgba(0,0,0,0.34);
    }

    th,
    td {
      padding: 17px 18px;
      border-bottom: 1px solid rgba(255,255,255,0.10);
      text-align: left;
    }

    th {
      color: #000000;
      background: var(--mira-primary);
      font-weight: 900;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      font-size: 12px;
    }

    td {
      color: rgba(255,255,255,0.82);
      font-weight: 750;
    }

    .flow-line {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 18px;
    }

    .flow-line::before {
      content: "";
      position: absolute;
      left: 10%;
      right: 10%;
      top: 50%;
      height: 3px;
      background: linear-gradient(90deg, transparent, var(--mira-primary), var(--mira-cyan), transparent);
      animation: flowPulse 2.2s linear infinite;
    }

    .flow-node {
      position: relative;
      z-index: 2;
      min-height: 190px;
      border-radius: 8px;
      border: 1px solid rgba(255,255,255,0.10);
      background: rgba(0,0,0,0.55);
      display: grid;
      place-items: center;
      text-align: center;
      padding: 18px;
      animation: panelLift 4s ease-in-out infinite;
      animation-delay: var(--delay);
    }

    .flow-node span {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: var(--mira-primary);
      color: #000000;
      font-weight: 900;
      margin-bottom: 10px;
    }

    .flow-node strong {
      color: #ffffff;
      font-size: 18px;
    }

    .tier-kitchen {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
    }

    .tier-counter {
      min-height: 260px;
      border: 1px solid rgba(255,255,255,0.10);
      border-radius: 8px;
      background:
        linear-gradient(180deg, rgba(255,255,255,0.05), rgba(0,0,0,0.18)),
        radial-gradient(circle at 50% 78%, rgba(255,144,77,0.16), transparent 46%);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding: 22px;
      position: relative;
      overflow: hidden;
      animation: panelLift 4.2s ease-in-out infinite;
    }

    .tier-counter::before {
      content: "";
      position: absolute;
      left: 50%;
      bottom: 74px;
      transform: translateX(-50%) perspective(400px) rotateX(58deg);
      height: var(--h);
      width: var(--w);
      border: 2px solid rgba(95,231,255,0.48);
      background: rgba(95,231,255,0.08);
      border-radius: 8px;
      box-shadow: 0 0 24px rgba(95,231,255,0.22);
    }

    .tier-counter.small { --w: 44%; --h: 58px; }
    .tier-counter.medium { --w: 66%; --h: 82px; animation-delay: 0.2s; }
    .tier-counter.large { --w: 88%; --h: 108px; animation-delay: 0.4s; }

    .tier-counter span {
      position: relative;
      z-index: 2;
      color: #ffffff;
      font-weight: 900;
      text-shadow: 0 0 14px rgba(255,144,77,0.55);
    }

    .speaker-notes {
      display: none;
    }

    footer {
      min-height: 80vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 56px 24px;
      text-align: center;
    }

    footer p {
      color: var(--mira-text-soft);
      max-width: 680px;
      margin: 18px auto 0;
      line-height: 1.55;
    }

    @keyframes scanGradient {
      from { background-position: 0% 50%; }
      to { background-position: 220% 50%; }
    }

    @keyframes gridDrift {
      from { background-position: 0 0; }
      to { background-position: 120px 120px; }
    }

    @keyframes chefBreathe {
      0%, 100% { transform: translate(-50%, -50%) scale(1); box-shadow: 0 0 30px rgba(255,144,77,0.24); }
      50% { transform: translate(-50%, -52%) scale(1.06); box-shadow: 0 0 54px rgba(255,144,77,0.42); }
    }

    @keyframes counterScan {
      0% { transform: translateX(-95%); opacity: 0; }
      18% { opacity: 1; }
      76% { opacity: 1; }
      100% { transform: translateX(95%); opacity: 0; }
    }

    @keyframes recipeFloat {
      0%, 100% { transform: translateY(0) rotate(-2deg); }
      50% { transform: translateY(-12px) rotate(3deg); }
    }

    @keyframes dishWobble {
      0%, 100% { transform: translateX(0); }
      50% { transform: translateX(10px); }
    }

    @keyframes flowPulse {
      from { background-position: -240px 0; }
      to { background-position: 240px 0; }
    }

    @keyframes pillPulse {
      0%, 100% { border-color: rgba(255,255,255,0.08); transform: translateY(0); }
      50% { border-color: rgba(255,144,77,0.36); transform: translateY(-3px); }
    }

    @keyframes panelLift {
      0%, 100% { transform: translateY(0); border-color: rgba(255,255,255,0.10); }
      50% { transform: translateY(-8px); border-color: rgba(255,144,77,0.30); }
    }

    @keyframes ringSpin {
      to { transform: rotate(360deg); }
    }

    @media (max-width: 820px) {
      .pill-grid,
      .metric-grid,
      .flow-line,
      .tier-kitchen,
      .comparison-grid {
        grid-template-columns: 1fr;
      }

      .comparison-grid .versus-badge {
        margin: 0 auto;
      }

      .anim-stage {
        height: auto;
        min-height: 620px;
      }

      .card-toolbar {
        align-items: flex-start;
        flex-direction: column;
      }
    }
  </style>
</head>
<body>
  <div id="reading-progress"></div>
  <div id="mira-progress"></div>
  <button id="next-card" aria-label="Próximo slide"><i data-lucide="chevron-down" class="w-6 h-6"></i></button>
  <button id="mira-next" aria-label="Próximo slide Mira"><i data-lucide="chevron-down" class="w-6 h-6"></i></button>

  <header class="slide-section" data-slide="1" data-duration="30">
    <video autoplay loop muted playsinline class="hero-video opacity-50" style="opacity: 0.5;">
      <source src="header-bg.mp4" type="video/mp4">
    </video>
    <div class="hero-overlay"></div>
    <div class="hero-content" data-aos="fade-up">
      <img src="canal_sandeco_logo.png" alt="Canal Sandeco" class="deck-logo">
      <span class="hero-kicker">Aula completa, local AI sem mistério</span>
      <h1>VRAM é a <span class="primary-color">bancada</span> da cozinha</h1>
      <p class="hero-copy">Uma cyber-cozinha para entender GPU, VRAM, RAM, SSD, quantização, tiers de hardware e quando usar local ou cloud.</p>
      <div class="hero-actions">
        <button id="header-next-btn" type="button"><i data-lucide="play" class="w-4 h-4"></i>Começar</button>
        <span><i data-lucide="timer" class="w-4 h-4 primary-color"></i>${totalSlides} slides, cerca de 15 min</span>
      </div>
    </div>
  </header>

  <main class="deck-main flex flex-col gap-[60vh]">
    ${sections}
  </main>

  <footer>
    <div class="w-full max-w-5xl">
      <img src="canal_sandeco_logo.png" alt="Canal Sandeco" class="deck-logo">
      <h2 class="text-4xl md:text-4xl font-black">Feito com Mira</h2>
      <p>Hardware, preços e modelos citados são exemplos conceituais do roteiro. Antes de comprar, confira disponibilidade, preço local e requisitos dos modelos que você pretende rodar.</p>
    </div>
  </footer>

  <script>
    function setupFullScreenWrappers() {
      document.querySelectorAll('.slide-section').forEach(function(section) {
        section.style.minHeight = '100vh';
      });
    }

    AOS.init({ duration: 720, once: false, mirror: true });
    lucide.createIcons();
    setupFullScreenWrappers();

    document.querySelectorAll('.replay-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var target = document.getElementById(btn.dataset.replay);
        if (!target) return;
        target.classList.remove('replay-pulse');
        void target.offsetWidth;
        target.classList.add('replay-pulse');
        setTimeout(function() { target.classList.remove('replay-pulse'); }, 900);
      });
    });

    var style = document.createElement('style');
    style.textContent = '.replay-pulse{outline:2px solid rgba(255,144,77,.7);box-shadow:0 0 38px rgba(255,144,77,.38) inset}';
    document.head.appendChild(style);

    var sections = Array.prototype.slice.call(document.querySelectorAll('header.slide-section, main > section.slide-section'));
    var progress = document.getElementById('reading-progress');
    var miraProgress = document.getElementById('mira-progress');
    var nextBtn = document.getElementById('next-card');
    var headerBtn = document.getElementById('header-next-btn');

    function currentIndex() {
      var y = window.scrollY + window.innerHeight * 0.36;
      var idx = 0;
      sections.forEach(function(section, i) {
        if (section.offsetTop <= y) idx = i;
      });
      return idx;
    }

    function goTo(index) {
      var clamped = Math.max(0, Math.min(sections.length - 1, index));
      sections[clamped].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function atBottom() {
      return window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 90;
    }

    function updateNav() {
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      var pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
      progress.style.width = pct + '%';
      miraProgress.style.width = pct + '%';
      nextBtn.classList.toggle('visible', window.scrollY > 260);
      nextBtn.innerHTML = atBottom() ? '<i data-lucide="chevron-up" class="w-6 h-6"></i>' : '<i data-lucide="chevron-down" class="w-6 h-6"></i>';
      lucide.createIcons();
    }

    window.addEventListener('scroll', updateNav, { passive: true });
    window.addEventListener('resize', updateNav);
    nextBtn.addEventListener('click', function() {
      if (atBottom()) window.scrollTo({ top: 0, behavior: 'smooth' });
      else goTo(currentIndex() + 1);
    });
    headerBtn.addEventListener('click', function() { goTo(1); });

    document.addEventListener('keydown', function(e) {
      if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key)) {
        e.preventDefault();
        goTo(currentIndex() + 1);
      }
      if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        goTo(currentIndex() - 1);
      }
      if (e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (e.key === 'End') {
        e.preventDefault();
        goTo(sections.length - 1);
      }
      if (e.key.toLowerCase() === 'f') {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen();
        else document.exitFullscreen();
      }
    });

    if (window.d3) {
      d3.selectAll('.cyber-stage').each(function(_, i) {
        var stage = d3.select(this);
        var width = 1280;
        var height = 720;
        var svg = stage.append('svg')
          .attr('viewBox', '0 0 ' + width + ' ' + height)
          .attr('preserveAspectRatio', 'xMidYMid slice')
          .style('position', 'absolute')
          .style('inset', '0')
          .style('z-index', '0')
          .style('opacity', '0.54');

        var points = d3.range(22).map(function(d) {
          return {
            x: 80 + Math.random() * (width - 160),
            y: 80 + Math.random() * (height - 160),
            r: 1.8 + Math.random() * 3.5,
            speed: 0.004 + Math.random() * 0.008,
            phase: Math.random() * Math.PI * 2
          };
        });

        svg.selectAll('line').data(points.slice(0, 12)).join('line')
          .attr('x1', function(d) { return d.x; })
          .attr('y1', function(d) { return d.y; })
          .attr('x2', function(d, idx) { return points[(idx + 5) % points.length].x; })
          .attr('y2', function(d, idx) { return points[(idx + 5) % points.length].y; })
          .attr('stroke', idx => idx % 2 ? 'rgba(95,231,255,0.24)' : 'rgba(255,144,77,0.24)')
          .attr('stroke-width', 1)
          .attr('stroke-dasharray', '5 10');

        var dots = svg.selectAll('circle').data(points).join('circle')
          .attr('r', function(d) { return d.r; })
          .attr('fill', function(_, idx) { return idx % 3 === 0 ? '#FF904D' : '#5FE7FF'; });

        d3.timer(function(t) {
          dots
            .attr('cx', function(d) { return d.x + Math.cos(t * d.speed + d.phase) * 16; })
            .attr('cy', function(d) { return d.y + Math.sin(t * d.speed + d.phase) * 12; })
            .attr('opacity', function(_, idx) { return 0.34 + 0.22 * Math.sin(t * 0.002 + idx); });
        });
      });
    }

    updateNav();
  </script>
</body>
</html>
`;

writeFileSync(path.join(deckDir, 'index.html'), html, 'utf8');

const briefing = `# Briefing: VRAM é a Bancada da Cozinha

**Fonte:** transcricao-vram-cozinha (texto), work/local-ai-vram-transcricao-base.md
**Data da extração:** 2026-06-16

## Essência em uma frase

Explicar IA local usando uma metáfora de cyber-cozinha: GPU é o chef, VRAM é a bancada, RAM é o depósito, SSD é a despensa, modelos são receitas e contexto é louça acumulando.

## Narrativa sugerida

Problema: pessoas compram IA local como se montassem PC gamer.
Virada: velocidade importa, mas VRAM define o que cabe.
Desenvolvimento: modelo, contexto, quantização, tiers e formatos.
Fechamento: local e cloud convivem, compre bancada antes de comprar mãos rápidas.

## Tratamento factual

Os modelos, preços e placas citados são exemplos conceituais vindos do roteiro original. O deck não deve ser usado como cotação atualizada de compra.
`;

writeFileSync(path.join(deckDir, 'briefing.md'), briefing, 'utf8');

const storyboard = `# Storyboard: VRAM é a Bancada da Cozinha

Formato: 16:9, ${totalSlides} slides, cerca de 15 minutos.
Estilo: cyber-cozinha noturna, bancada holográfica, chef robótico, receitas digitais, medidores de VRAM, louça de contexto e fluxos de memória.

${slides.map((slide, index) => `${index + 2}. ${slide.title}: ${slide.subtitle}`).join('\n')}
`;

writeFileSync(path.join(deckDir, 'storyboard.md'), storyboard, 'utf8');

const narration = `# Narração Adaptada

${slides.map((slide, index) => `## Slide ${index + 2}: ${slide.title}\n${slide.notes}`).join('\n\n')}
`;

writeFileSync(path.join(deckDir, 'narration.md'), narration, 'utf8');

console.log(`Deck written to ${path.join(deckDir, 'index.html')}`);
