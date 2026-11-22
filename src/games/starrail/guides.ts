/**
 * Guias completos de sistemas de Honkai: Star Rail, em português.
 */

export interface HsrGuideHighlight {
  value: string
  label: string
  note?: string
}

export interface HsrGuideCompareSide {
  label: string
  badge?: string
  points: string[]
}

export interface HsrGuideCompare {
  title?: string
  left: HsrGuideCompareSide
  right: HsrGuideCompareSide
  verdict?: string
}

export interface HsrGuideQa {
  q: string
  a: string
}

export interface HsrGuideCallout {
  kind: 'tip' | 'warn' | 'example'
  title: string
  p: string[]
  list?: string[]
}

export interface HsrGuideStep {
  title: string
  text: string
}

export interface HsrGuideLink {
  label: string
  to: string
  note?: string
}

export interface HsrGuideBlock {
  h?: string
  p?: string[]
  list?: string[]
  steps?: HsrGuideStep[]
  table?: { head: string[]; rows: string[][]; caption?: string }
  compare?: HsrGuideCompare
  callouts?: HsrGuideCallout[]
  qa?: HsrGuideQa[]
  links?: HsrGuideLink[]
}

export interface HsrGuide {
  slug: string
  title: string
  summary: string
  tag: string
  minutes: number
  source: string
  highlights: HsrGuideHighlight[]
  blocks: HsrGuideBlock[]
}

export const GUIDES: HsrGuide[] = [
  {
    slug: 'combate-e-velocidade',
    title: 'Velocidade (VEL), Valor de Ação (AV) e Economia de Pontos de Perícia',
    summary: 'A fórmula real do Valor de Ação (10.000 / VEL), os breakpoints exatos da Memória do Caos (133,4 e 160), a técnica "-1 VEL" com Sunday e como manter Pontos de Perícia positivos.',
    tag: 'Combate',
    minutes: 10,
    source: 'guides/speed-and-action-value',
    highlights: [
      { value: '10.000 / VEL', label: 'Fórmula de Action Value', note: 'Menor AV significa agir mais vezes no mesmo ciclo' },
      { value: '133,4 VEL', label: 'Padrão Ouro MoC', note: 'Garante 2 ações dentro do Ciclo 0 (150 AV) e 6 ações em 4 ciclos' },
      { value: '160,0 VEL', label: 'Meta Hipersônica', note: '4 ações nos 2 primeiros ciclos (Gallagher, Pela, Kafka, Tingyun)' },
      { value: '150 / 100 AV', label: 'Relógio da Memória do Caos', note: 'Ciclo 0 dura 150 AV; cada ciclo seguinte dura exatamente 100 AV' },
    ],
    blocks: [
      {
        h: 'Como funciona o Valor de Ação (Action Value — AV)',
        p: [
          'Em Honkai: Star Rail, não existem "rodadas fixas" onde todos agem 1 vez: a fila à esquerda da tela funciona como uma corrida de **10.000 metros**. O tempo que cada personagem leva para dar uma volta completa é o seu **Valor de Ação (AV)**, calculado como `AV = 10.000 / Velocidade`.',
          'Ative imediatamente nas configurações do jogo a opção **"Exibir Valor de Ação do Personagem em Batalha"**! Na Memória do Caos, o **Ciclo 0** tem duração especial de **`150 AV`**, enquanto todos os ciclos seguintes (Ciclo 1, 2, 3...) duram exatamente **`100 AV`** cada.',
        ],
        table: {
          head: ['Breakpoint de Velocidade', 'AV por Turno', 'Ações no Ciclo 0 (150 AV)', 'Ações em 2 / 4 Ciclos', 'Para quem usar'],
          rows: [
            ['**`120,0 VEL`**', '`83,3 AV`', '1 ação', '3 / 5 ações', 'Ativa Ornamentos Planares como `Vonwacq Vivaz` e `Lushaka` (ex.: [[Robin|#/star-rail/personagens/robin]])'],
            ['**`133,4 VEL`** (mostra `134`)', '`75,0 AV`', '**2 ações**', '3 / **6 ações**', 'O padrão ouro da Memória do Caos para [[Feixiao|#/star-rail/personagens/feixiao]], [[A Herta|#/star-rail/personagens/the-herta]], [[Sunday|#/star-rail/personagens/sunday]] e [[Aventurine|#/star-rail/personagens/aventurine]]'],
            ['**`142,9 VEL`** (mostra `143`)', '`70,0 AV`', '2 ações', '3 / 6 ações (5 em 3 ciclos!)', 'Ótimo patamar intermediário para [[7 de Março · Caça|#/star-rail/personagens/march-7th-hunt]] e [[Ruan Mei|#/star-rail/personagens/ruan-mei]]'],
            ['**`160,0 VEL`**', '`62,5 AV`', '2 ações', '**4** / 7 ações', 'Suportes e geradores de SP hipersônicos: [[Gallagher|#/star-rail/personagens/gallagher]], [[Pela|#/star-rail/personagens/pela]], [[Tingyun|#/star-rail/personagens/tingyun]], [[Kafka|#/star-rail/personagens/kafka]]'],
            ['**`200,0+ VEL`** (em combate)', '`50,0 AV`', '**3 ações!**', '**5** / 9 ações', '[[Vaga-lume|#/star-rail/personagens/firefly]] em Combustão Completa (`154 VEL` fora → `214 VEL` em combate = 4 ações dentro da Suprema!)'],
          ],
          caption: 'Atenção às casas decimais ocultas: o jogo esconde decimais na tela de status, então 133 exibido pode ser 133,1 (falhando o breakpoint de 133,4!). Sempre mire em 134 exibidos na tela para garantir!',
        },
        compare: {
          title: 'Setup "-1 VEL" (135 DPS / 134 Sunday) vs Suporte Hipersônico (160+ VEL / DPS Lento)',
          left: {
            label: 'Sincronia "-1 VEL" (DPS 135 · Sunday 134)',
            badge: 'Dobro de turnos no Ciclo 0!',
            points: [
              'O seu DPS age primeiro (1º turno) → imediatamente depois [[Sunday|#/star-rail/personagens/sunday]] puxa o DPS em `100%` → o DPS age de novo (2º turno)!',
              'No Ciclo 0 (`150 AV`), o seu carregador age **4 vezes completas** (`DPS → Sunday → DPS` duas vezes seguidas!).',
              'É o formato ideal para carregadores de `134+ VEL` como [[A Herta|#/star-rail/personagens/the-herta]] e [[Acheron|#/star-rail/personagens/acheron]] E2.',
            ],
          },
          right: {
            label: 'Suporte Hipersônico (160+ VEL) + DPS Base',
            badge: 'Zero VEL no DPS · Bota de ATQ%/Vida%',
            points: [
              'O DPS fica na velocidade base (usando Bota de **Vida%** ou **ATQ%**) e age exatamente na velocidade do suporte (`160+ VEL`), toda vez que [[Sunday|#/star-rail/personagens/sunday]] o puxar.',
              '**Obrigatório para [[Castorice|#/star-rail/personagens/castorice]]**, pois o conjunto `Poetisa do Colapso do Luto` exige velocidade abaixo de `95` antes da luta para dar `+32% de Taxa Crítica`!',
              'Também facilita muito a montagem de relíquias do DPS (zero substats de Velocidade necessários).',
            ],
          },
          verdict:
            'Use **"-1 VEL" (`135 / 134`)** quando o DPS pode usar Bota de Velocidade para dobrar seus turnos; use **Suporte Hipersônico (`160+ VEL`)** quando o DPS precisa ficar lento ([[Castorice|#/star-rail/personagens/castorice]] com `Poetisa`) ou usa Bota de ATQ% ([[Acheron|#/star-rail/personagens/acheron]]).',
        },
      },
      {
        h: 'Economia de Pontos de Perícia (SP) e Avanço de Ação',
        p: [
          'A equipe inteira compartilha um banco de até **5 Pontos de Perícia (SP)** (começando a batalha com `3 SP`). Usar uma **Perícia (E)** consome `-1 SP`; usar um **Ataque Básico** gera `+1 SP`. Se o seu DPS principal ficar sem SP no turno dele e for obrigado a dar um Ataque Básico fraco, você perde de `30% a 45%` do DPS daquela rodada!',
        ],
        steps: [
          {
            title: 'Classifique os 4 espaços do seu quarteto',
            text: 'Equilibre sempre **Consumidores (`-1 SP/turno`)** como [[Vaga-lume|#/star-rail/personagens/firefly]] E0, [[Acheron|#/star-rail/personagens/acheron]], [[A Herta|#/star-rail/personagens/the-herta]] e [[Kafka|#/star-rail/personagens/kafka]] com **Geradores (`+1 SP/turno`)** como [[Gallagher|#/star-rail/personagens/gallagher]], [[Aventurine|#/star-rail/personagens/aventurine]], [[Pela|#/star-rail/personagens/pela]], [[Ruan Mei|#/star-rail/personagens/ruan-mei]] e [[7 de Março · Caça|#/star-rail/personagens/march-7th-hunt]].',
          },
          {
            title: 'Entenda a matemática do Avanço de Ação',
            text: 'Efeitos como `Dança! Dança! Dança! S5 (+24%)` ou `Águia da Linha do Crepúsculo (+25%)` subtraem `24%` ou `25%` do **AV base completo** do personagem (`AV_restante - 0,25 × (10.000 / VEL)`). Por isso, **nunca** ative `Dança! Dança! Dança!` quando um aliado já está em `5 AV` (você desperdiçaria `20 AV` de avanço!): espere ele agir e ir para o fim da fila antes de apertar a Suprema!',
          },
          {
            title: 'A regra de ouro da Perícia Suprema de Robin',
            text: 'O Concerto de [[Robin|#/star-rail/personagens/robin]] puxa os outros 3 aliados em `100%` (colocando todos instantaneamente em `0 AV`). Sempre espere o último dos seus 3 colegas terminar o turno antes de apertar a Suprema de [[Robin|#/star-rail/personagens/robin]] para ganhar 3 turnos inteiros gratuitos no mesmo Ciclo 0!',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre Velocidade e SP',
        qa: [
          {
            q: 'Se dois personagens chegam em 0 AV no mesmo instante (ex.: após a Suprema de Robin), quem age primeiro?',
            a: 'Quando vários aliados são puxados para `0 AV` ao mesmo tempo, o jogo desempata pela **ordem de formação da equipe (da esquerda para a direita: Slot 1 → Slot 2 → Slot 3 → Slot 4)** — ou pela maior Velocidade caso tenham chegado naturalmente no mesmo décimo. Por isso, em equipes com `Lushaka, os Mares Submersos` (`+12% ATQ` para o Slot 1), coloque sempre o seu **DPS Principal no Slot 1** e o **Escudeiro/Curandeiro ([[Aventurine|#/star-rail/personagens/aventurine]]) no Slot 2 ou 3** para absorver golpes de Explosão (Blast) e gerar mais cargas de Aposta Cega!',
          },
          {
            q: 'Por que 154 de Velocidade fora de combate é o número mágico de Vaga-lume?',
            a: 'A Combustão Completa de [[Vaga-lume|#/star-rail/personagens/firefly]] cria um cronômetro na barra de ação com **`70 VEL`** (`10.000 / 70 = 142,86 AV` de duração). Para que [[Vaga-lume|#/star-rail/personagens/firefly]] consiga agir **4 vezes inteiras** antes desse cronômetro expirar (além do turno instantâneo ao transformar), ela precisa de **`210+ VEL` em combate** (`3 × (10.000 / 210) = 142,85 AV`). Como a Suprema já dá `+60 VEL`, basta ter **`150 a 154 VEL`** fora de combate — ou apenas **`140 VEL`** fora de combate quando acompanhada dos `+10% VEL` passivos de [[Ruan Mei|#/star-rail/personagens/ruan-mei]]!',
          },
        ],
        links: [
          { label: 'Calculadora de Velocidade, AV e Times', to: '#/star-rail/times', note: 'Simule seu quarteto, balanço de SP e breakpoints de Velocidade' },
          { label: 'Quebra de Fraqueza e Super Quebra', to: '#/star-rail/guias/quebra-e-super-quebra', note: 'Como funciona a barra branca de Tenacidade' },
        ],
      },
    ],
  },
  {
    slug: 'quebra-e-super-quebra',
    title: 'Quebra de Fraqueza, Eficiência de Quebra e Super Quebra',
    summary: 'O que realmente entra na fórmula de Super Quebra (Nível 80, Tenacidade, Eficiência de Quebra, DEF e RES), por que Dano% e Crítico valem zero em Vaga-lume e como multiplicar o dano de Quebra.',
    tag: 'Mecânicas',
    minutes: 8,
    source: 'guides/break-and-super-break',
    highlights: [
      { value: '3.767,55', label: 'Base do Nível 80', note: 'Multiplicador de nível da Quebra e Super Quebra (Nv. 80 obrigatório!)' },
      { value: '+50% Eficiência', label: 'Ruan Mei + Vaga-lume', note: 'Cada +50% de Eficiência aumenta diretamente a Super Quebra em +50%!' },
      { value: '0% Crít / Dano%', label: 'Ignorados na Fórmula', note: 'Bônus de Dano Elemental%, ATQ direto e Crítico NÃO entram na Super Quebra' },
      { value: 'DEF e RES', label: 'Multiplicadores Reais', note: 'Redução de DEF (Cavalaria, Pela) e Penetração de RES (Ruan Mei) multiplicam tudo' },
    ],
    blocks: [
      {
        h: 'A matemática real da Quebra e da Super Quebra (Super Break)',
        p: [
          'Todo inimigo possui uma barra branca de **Tenacidade** acima da barra vermelha de Vida. Enquanto a barra branca estiver intacta, o inimigo sofre **10% menos dano global (`0,9×`)**. Ao zerá-la, você dispara o **Dano de Quebra de Fraqueza**, atrasa a ação do inimigo em `25%` e remove a redução de `10%` de dano.',
          'Porém, o grande salto do meta moderno é a **Super Quebra (Super Break)** — ativada por [[Vaga-lume|#/star-rail/personagens/firefly]], Desbravador da Harmonia ou Fugue sempre que **qualquer ataque atinge um inimigo cuja Tenacidade já está zerada**:',
        ],
        table: {
          head: ['Atributo / Buff', 'Entra no Dano de Super Quebra?', 'Por quê?'],
          rows: [
            ['**Nível do Personagem (`80/80`)**', '**SIM (Essencial)**', 'A base sobe de `2.659` (nv. 70) para `3.767,55` (nv. 80) — um ganho imediato de **`+41,7%`**!'],
            ['**Redução de Tenacidade do Golpe**', '**SIM (Multiplicador direto)**', 'Golpes que quebram mais Tenacidade (ex.: Perícia de [[Vaga-lume|#/star-rail/personagens/firefly]], Básico Aprimorado de [[Gallagher|#/star-rail/personagens/gallagher]]) dão mais Super Quebra'],
            ['**Eficiência de Quebra de Fraqueza%**', '**SIM (Multiplicador direto)**', 'Os `+50%` de [[Ruan Mei|#/star-rail/personagens/ruan-mei]] e os `+50%` da Suprema de [[Vaga-lume|#/star-rail/personagens/firefly]] aumentam a Tenacidade reduzida e multiplicam diretamente a Super Quebra!'],
            ['**Efeito de Quebra% (Break Effect)**', '**SIM (`1 + Efeito de Quebra`)**', 'Atributo principal das relíquias e da Corda de Quebra'],
            ['**Redução / Ignorar DEF% e Penetração de RES%**', '**SIM (Multiplicam no fim)**', '`Cavalaria de Ferro` (`25% DEF`), [[Ruan Mei|#/star-rail/personagens/ruan-mei]] (`+25% Pen. RES`), [[Pela|#/star-rail/personagens/pela]] (`-42% DEF`) e Vulnerabilidade de Quebra ([[Lingsha|#/star-rail/personagens/lingsha]], [[Gallagher|#/star-rail/personagens/gallagher]])'],
            ['**Bônus de Dano Elemental%, Taxa Crítica e Dano Crítico**', '**NÃO (`0%` de efeito!)**', 'Por isso [[Vaga-lume|#/star-rail/personagens/firefly]] usa Esfera de **ATQ%** (para converter no Traço em Efeito de Quebra) e nunca Esfera de Dano Fogo% ou Crítico!'],
          ],
        },
        compare: {
          title: 'Dano de Quebra Inicial vs Dano de Super Quebra',
          left: {
            label: 'Quebra Inicial (ao zerar a barra branca)',
            badge: 'Escala com Tenacidade Máxima do Chefe',
            points: [
              'Dispara apenas **1 vez** no golpe exato que zera a barra de Tenacidade do chefe.',
              'Escala com o tamanho da barra branca do chefe e com o multiplicador do elemento (**Físico e Fogo = `2,0×`**, Vento `1,5×`, Gelo/Raio `1,0×`, Imaginário/Quântico `0,5×`).',
            ],
          },
          right: {
            label: 'Super Quebra (golpes sobre o chefe já quebrado)',
            badge: 'Dispara em TODO golpe · Independe do Elemento',
            points: [
              'Dispara **em absolutamente todo ataque** (inclusive Básicos, Ataques Extras de [[Lingsha|#/star-rail/personagens/lingsha]] e Supremas) enquanto o chefe estiver quebrado no chão!',
              'Tem o **mesmo multiplicador para todos os 7 elementos**, dependendo apenas da Redução de Tenacidade daquele golpe × Eficiência de Quebra × Efeito de Quebra!',
              'Duas fontes diferentes de Super Quebra (ex.: Traço nativo de [[Vaga-lume|#/star-rail/personagens/firefly]] + Desbravador da Harmonia) **somam e disparam juntas no mesmo golpe**!',
            ],
          },
          verdict:
            'Em equipes de Super Quebra, concentre **100% do investimento em Velocidade, Efeito de Quebra, Eficiência de Quebra ([[Ruan Mei|#/star-rail/personagens/ruan-mei]]) e Vulnerabilidade de Quebra ([[Lingsha|#/star-rail/personagens/lingsha]] / [[Gallagher|#/star-rail/personagens/gallagher]])**, pois até os suportes causam 80.000–150.000 de dano por ataque!',
        },
      },
      {
        h: 'Por que Redução de DEF empilha de forma crescente (e nunca tem retorno decrescente até 100%)',
        p: [
          'Diferentemente de ATQ% ou Dano% (que diluem quando você acumula demais), **Redução de DEF e Ignorar DEF ficam matematicamente MAIS fortes quanto mais perto de 100% você chega!**',
        ],
        callouts: [
          {
            kind: 'example',
            title: 'A curva explosiva de Ignorar/Reduzir DEF (até o teto de 100%)',
            p: [
              'Contra um chefe nível 95 na Memória do Caos: `20%` de redução de DEF aumenta seu dano em `+12,4%`; `50%` aumenta em `+37,8%`; `80%` aumenta em `+77,4%`; e **`100%` de Redução de DEF (teto máximo) dobra o seu dano para `+115%` (2,15×)!**',
              'É exatamente por isso que combinar `Cavalaria de Ferro` (`25%`) + [[Vaga-lume|#/star-rail/personagens/firefly]] E1 (`15%`) + [[Ruan Mei|#/star-rail/personagens/ruan-mei]] E1 (`20%`) + [[Lingsha|#/star-rail/personagens/lingsha]] E1 (`20%`) — ou [[Pela|#/star-rail/personagens/pela]] (`-42%`) + `Gotas de Suor` (`-16%`) + `Prisioneiro` (`18%`) — multiplica o dano muito acima do que os números isolados sugerem.',
            ],
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre Quebra',
        qa: [
          {
            q: 'O bônus de +68% de Dano da Perícia de Ruan Mei funciona na Super Quebra de Vaga-lume?',
            a: 'Não! Os `+68% de Dano` da Perícia de [[Ruan Mei|#/star-rail/personagens/ruan-mei]] não entram na fórmula de Super Quebra. O que torna [[Ruan Mei|#/star-rail/personagens/ruan-mei]] **insubstituível** para [[Vaga-lume|#/star-rail/personagens/firefly]] são os outros quatro efeitos do kit dela: **`+50% de Eficiência de Quebra de Fraqueza`** (que aumenta diretamente a Super Quebra e quebra os chefes 50% mais rápido!), **`+25% de Penetração de RES`** (que multiplica a Super Quebra!), **`+10% de Velocidade`** e o **atraso duplo** da Suprema que impede o chefe de levantar!',
          },
          {
            q: 'Dano de Quebra pode passar do teto de 100% de redução de DEF?',
            a: 'Não — em Honkai: Star Rail, toda redução/ignorar DEF somada tem **teto rígido de `100%`**. Se você já soma `100%`, qualquer porcentagem extra é desperdiçada (por isso vale sempre somar as fontes do seu quarteto antes de escolher um Eidolon ou Cone de DEF!).',
          },
        ],
        links: [
          { label: 'Ficha completa da Vaga-lume', to: '#/star-rail/personagens/firefly', note: 'Build de 154 VEL e 360% Efeito de Quebra' },
          { label: 'Relíquias, Ornamentos e Dados Variáveis', to: '#/star-rail/guias/reliquias-e-ornamentos', note: 'Como farmar Cavalaria de Ferro e Forja Kalpagni' },
        ],
      },
    ],
  },
  {
    slug: 'reliquias-e-ornamentos',
    title: 'Relíquias de Caverna, Ornamentos Planares e Síntese',
    summary: 'Atributos principais dos 6 espaços (4 Caverna + 2 Planares), por que NÃO existe "peça fora do conjunto" (off-piece) em Star Rail, e como otimizar Resina Automodeladora, Resina dos Desejos e Dados Variáveis.',
    tag: 'Builds',
    minutes: 8,
    source: 'guides/relics-and-planars',
    highlights: [
      { value: '4p + 2p', label: 'Sem Off-Piece', note: 'Os 6 espaços formam exatamente 1 set de Caverna (4) + 1 Planar (2)' },
      { value: '+19,4%', label: 'Corda de Regeneração', note: 'O atributo principal mais raro do jogo (~5% de chance no drop!)' },
      { value: '30% RES Efeito', label: 'Meta Quilha Quebrada', note: 'Concede +10% de Dano Crítico cumulativo para toda a equipe' },
      { value: '240 / dia', label: 'Poder de Desbravamento', note: 'Regenera 1 a cada 6 min (240/dia) + reserva automática até 2.400!' },
    ],
    blocks: [
      {
        h: 'Os 6 espaços de equipamento e os atributos principais raros',
        p: [
          'Diferentemente de Genshin Impact (onde você tem 5 peças para fechar 4, sobrando 1 espaço livre de off-piece), Honkai: Star Rail possui **4 espaços de Relíquias de Caverna** (`Cabeça` = Vida fixa, `Mãos` = ATQ fixo, `Corpo` e `Pés`) e **2 espaços de Ornamentos Planares** (`Esfera Planar` e `Corda de Conexão`) — exigindo o conjunto fechado sem espaço livre!',
        ],
        table: {
          head: ['Arquétipo', 'Corpo', 'Pés', 'Esfera Planar', 'Corda de Conexão'],
          rows: [
            ['**DPS Crítico Padrão** ([[Feixiao|#/star-rail/personagens/feixiao]], [[A Herta|#/star-rail/personagens/the-herta]], [[Acheron|#/star-rail/personagens/acheron]])', 'Taxa Crítica ou Dano Crítico', 'Velocidade (134) ou ATQ%', 'Dano Elemental% ou ATQ%', 'ATQ%'],
            ['**Recordação / Vida** ([[Castorice|#/star-rail/personagens/castorice]])', 'Dano Crítico ou Taxa Crítica', '**Vida%** (`< 95 VEL` para Poetisa!)', 'Vida% ou Dano Quântico%', 'Vida%'],
            ['**Super Quebra** ([[Vaga-lume|#/star-rail/personagens/firefly]])', 'ATQ%', 'Velocidade (`154+`)', '**ATQ%** (nunca Dano Fogo%!)', '**Efeito de Quebra%**'],
            ['**Dano Contínuo (DoT)** ([[Kafka|#/star-rail/personagens/kafka]], [[Cisne Negro|#/star-rail/personagens/black-swan]])', 'ATQ% (Kafka) / **TAE%** (Cisne Negro)', 'Velocidade', 'Dano Elemental% ou ATQ%', 'ATQ%'],
            ['**Suportes / Sustentação** ([[Sunday|#/star-rail/personagens/sunday]], [[Robin|#/star-rail/personagens/robin]], [[Ruan Mei|#/star-rail/personagens/ruan-mei]], [[Gallagher|#/star-rail/personagens/gallagher]])', 'Dano Crít. / ATQ% / Cura% / TAE% / DEF%', 'Velocidade (`134–160+`)', 'Vida% / DEF% / ATQ%', '**Taxa de Regeneração de Energia%**'],
          ],
          caption: 'Atenção: uma Corda de Taxa de Regeneração de Energia% tem apenas ~5,4% de chance de cair no farm! Use Resina Automodeladora nela sem hesitar.',
        },
        compare: {
          title: 'Onde investir Resina Automodeladora + Resina dos Desejos vs Dados Variáveis',
          left: {
            label: 'Resina Automodeladora + Resina dos Desejos',
            badge: 'Criar peça nova sob medida',
            points: [
              '**Resina Automodeladora sozinha (sem escolher substats):** ideal para criar **Cordas de Regeneração de Energia%** em `Lushaka` / `Vonwacq` ou **Botas de Velocidade** para suportes!',
              '**Com Resina dos Desejos (fixando 2 substats):** invista em **Esferas de Dano Elemental% / Vida%** ou **Corpos Críticos** com `Taxa Crít. + Dano Crít.` (ou `Velocidade + Efeito de Quebra`).',
            ],
          },
          right: {
            label: 'Dado Variável (Reroll de Substats no Nv. +15)',
            badge: 'Re-rolar peças naturais de 4 linhas!',
            points: [
              'Só vale a pena usar um **Dado Variável** em uma peça de **Corpo, Pés, Esfera ou Corda** que já **nasceu com 4 substats no nível 0** (ganhando 5 upgrades em vez de 4!) e possui pelo menos **3 substats úteis** (ex.: `Taxa Crít. + Dano Crít. + VEL/ATQ%`) mas caiu 3–4 vezes no único substat ruim.',
              'Nunca gaste Dado Variável em Cabeça ou Mãos (muito mais fáceis de farmar naturalmente!).',
            ],
          },
          verdict:
            'Use **Resina Automodeladora** para destravar Cordas de Regeneração (`+19,4%`) nos suportes imediatamente, e guarde **Resina dos Desejos e Dados Variáveis** exclusivamente para peças difíceis de 4 linhas iniciais dos seus Hypercarries!',
        },
      },
      {
        h: 'Os melhores domínios de Caverna e Extração Planar para farmar',
        steps: [
          {
            title: '1. Caminho da Incerteza (Sacerdos + Erudita)',
            text: 'O domínio de Caverna mais eficiente de todo o jogo! Um lado veste **[[Sunday|#/star-rail/personagens/sunday]]**, **[[Tingyun|#/star-rail/personagens/tingyun]]** e qualquer suporte de `+6% VEL` (`Sacerdos`); o outro lado veste **[[A Herta|#/star-rail/personagens/the-herta]]** e vários DPS de Perícia/Suprema (`Erudita Perdida na Erudição`).',
          },
          {
            title: '2. Caminho da Cavalaria (Cavalaria de Ferro + O Valente)',
            text: 'Veste simultaneamente os dois maiores arquétipos do jogo: **Super Quebra** ([[Vaga-lume|#/star-rail/personagens/firefly]], [[Lingsha|#/star-rail/personagens/lingsha]], [[Gallagher|#/star-rail/personagens/gallagher]]) e **Ataque Extra** ([[Feixiao|#/star-rail/personagens/feixiao]], [[Moze|#/star-rail/personagens/moze]], [[7 de Março · Caça|#/star-rail/personagens/march-7th-hunt]]).',
          },
          {
            title: '3. Extração Planar no Universo Divergente (Duran + Forja Kalpagni / Lushaka)',
            text: 'Salve um arquivo de salvamento rápido no Universo Divergente toda semana para extrair **Ornamentos Planares em 30 segundos**! A dupla `Duran + Forja Kalpagni` atende FuA + Super Quebra no mesmo chefe, e `Lushaka` é o melhor suporte de Energia/ATQ do jogo.',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre relíquias',
        qa: [
          {
            q: 'O bônus de +10% de Dano Crítico de Quilha Quebrada ou +12% de ATQ de Lushaka acumula se 2 suportes usarem?',
            a: '**SIM!** Tanto **`Quilha Quebrada`** (`+10% Dano Crítico` para o time) quanto **`Lushaka, os Mares Submersos`** (`+12% ATQ` para o Slot 1) **acumulam livremente** quando equipados em 2 ou 3 suportes ao mesmo tempo! Se [[Sunday|#/star-rail/personagens/sunday]], [[Pela|#/star-rail/personagens/pela]] e [[Gallagher|#/star-rail/personagens/gallagher]] equiparem `Lushaka`, o seu DPS no Slot 1 ganha **`+36% de ATQ`** passivo o tempo todo!',
          },
          {
            q: 'Por que a Taxa de Acerto de Efeito (TAE) tem metas diferentes entre Pela (67%) e Cisne Negro (120%)?',
            a: 'Chefes de nível 95 na Memória do Caos possuem até **`40%` de Resistência a Efeitos**. A fórmula de acerto é `Chance Base × (1 + TAE) × (1 - RES Inimiga)`. Como a Suprema de [[Pela|#/star-rail/personagens/pela]] tem `100%` de chance base, basta `67%` de TAE (`1,0 × 1,67 × 0,60 = 100,2%`) — sendo que o próprio Traço de Pela já dá `+10%` em combate (então `57%` na tela bastam!). Já [[Cisne Negro|#/star-rail/personagens/black-swan]] tem chance base de `65%` nas aplicações secundárias de Arcana **e** um Traço que converte até **`120%` de TAE em `+72% de Bônus de Dano`**!',
          },
        ],
        links: [
          { label: 'Catálogo de Relíquias, Ornamentos e Cones', to: '#/star-rail/equipamentos', note: 'Filtre todos os sets de 4p, 2p e quem usa cada um' },
          { label: 'Cones de Luz, Caminhos e Loja da Herta', to: '#/star-rail/guias/cones-de-luz-e-caminhos', note: 'Quais Cones gratuitos pegar primeiro' },
        ],
      },
    ],
  },
  {
    slug: 'cones-de-luz-e-caminhos',
    title: 'Cones de Luz, Os 8 Caminhos (incluindo Recordação) e Loja da Herta',
    summary: 'Como funcionam os 8 Caminhos e os Memosprites da Recordação, a diferença de passiva de Cones de Luz fora do Caminho e a ordem ideal de compra na Loja da Herta e no Salão Esquecido.',
    tag: 'Equipamentos',
    minutes: 7,
    source: 'guides/light-cones-and-paths',
    highlights: [
      { value: '8 Caminhos', label: 'Incluindo Recordação', note: 'Recordação introduziu os Memosprites independentes na barra de ação' },
      { value: '75% / 25%', label: 'Salto de Cone de Luz', note: 'Banner de Cone tem Soft Pity 65 e 75% de chance de vir o destaque!' },
      { value: 'Loja da Herta', label: 'Cones 5★ S5 Grátis', note: 'Na Queda de um Aeon, Mar Estelar e Cálculo Incessante sem gastar Jades' },
      { value: 'S5 Salão', label: 'Troca Equivalente', note: 'Cones 4★ gratuitos de nível endgame para Abundância e Recordação' },
    ],
    blocks: [
      {
        h: 'Os 8 Caminhos e a mecânica de Recordação (Memosprites)',
        p: [
          'Em Honkai: Star Rail, o **Caminho** de um personagem determina **qual Cone de Luz tem sua passiva ativada** nele (equipar um Cone de outro Caminho entrega apenas os stats base de HP/ATQ/DEF e **desliga 100% da passiva**!).',
          'Com a chegada de Amphoreus, o 8º Caminho — **A Recordação (Remembrance)** — trouxe os **Memosprites** (como o Dragão Infernal de [[Castorice|#/star-rail/personagens/castorice]]): diferentemente de invocações antigas presas à barra de ação (como o coelho Fuyuan de [[Lingsha|#/star-rail/personagens/lingsha]]), um **Memosprite é uma 5ª unidade viva em campo**, com barra de Vida própria, Velocidade própria, habilidades próprias e capaz de receber buffs individuais ou absorver golpes inimigos!',
        ],
        compare: {
          title: 'Invocação Clássica (Fuyuan / Lightning Lord) vs Memosprite da Recordação (Dragão Infernal)',
          left: {
            label: 'Invocação Clássica',
            badge: 'Lingsha · Jing Yuan · Topaz',
            points: [
              'Fica apenas na barra de ação à esquerda (não tem barra de Vida própria nem pode ser alvejada pelos inimigos).',
              'Herda 100% dos stats do invocador e conta normalmente como **Ataque Extra**.',
              '[[Sunday|#/star-rail/personagens/sunday]] adianta tanto o invocador quanto a invocação em `100%` com `+80%` de Dano!',
            ],
          },
          right: {
            label: 'Memosprite (Caminho da Recordação)',
            badge: 'Castorice · Aglaea · Desbravador Recordação',
            points: [
              'Entra fisicamente como o **5º membro do campo** com Vida própria, Velocidade própria e talentos independentes.',
              'Buffs de alvo único comuns aplicados no mestre **nem sempre copiam** para o Memosprite se ele for invocado depois — por isso buffs de **aura/zona** ([[Ruan Mei|#/star-rail/personagens/ruan-mei]], [[Pela|#/star-rail/personagens/pela]]) e o kit especial de **[[Sunday|#/star-rail/personagens/sunday]]** (que explicitamente inclui Memosprites!) são tão valiosos!',
            ],
          },
          verdict:
            'Se você joga com personagens da **Recordação** (como [[Castorice|#/star-rail/personagens/castorice]]), priorize suportes cujos buffs afetam toda a equipe ou especificamente invocações/Memosprites ([[Sunday|#/star-rail/personagens/sunday]], [[Ruan Mei|#/star-rail/personagens/ruan-mei]], [[Pela|#/star-rail/personagens/pela]]) e relíquias que mencionem explicitamente o Memosprite (`Poetisa`, `Domínio dos Ossos`).',
        },
      },
      {
        h: 'Prioridade de compras gratuitas (Loja da Herta e Salão Esquecido)',
        p: [
          'Antes de gastar um único Passe Especial em Saltos de Cones de Luz, garanta estes 5 Cones S5 gratuitos que resolvem quase todas as contas:',
        ],
        steps: [
          {
            title: '1. Na Queda de um Aeon (Destruição 5★ · Loja da Herta)',
            text: 'S5 gratuito com `+64% ATQ` (que se transforma em `~60% Efeito de Quebra` em [[Vaga-lume|#/star-rail/personagens/firefly]]!) e `+24% Dano` após quebra. É o melhor cone gratuito da Loja da Herta.',
          },
          {
            title: '2. Percorrendo o Mar Estelar (Caça 5★ · Loja da Herta)',
            text: '`+16%` a `+32% Taxa Crítica` e `+40% ATQ` em S5. Veste perfeitamente [[Feixiao|#/star-rail/personagens/feixiao]], [[7 de Março · Caça|#/star-rail/personagens/march-7th-hunt]] e [[Moze|#/star-rail/personagens/moze]].',
          },
          {
            title: '3. Cálculo Incessante (Erudição 5★ · Loja da Herta)',
            text: 'Até `+52% ATQ` e `+16% Velocidade` contra 5 inimigos — perfeito para [[A Herta|#/star-rail/personagens/the-herta]] e [[Herta|#/star-rail/personagens/herta]] em Pura Ficção.',
          },
          {
            title: '4. Troca Equivalente & O Que É Real? (Abundância 4★ · Salão Esquecido)',
            text: '**Troca Equivalente (S5)** em [[Gallagher|#/star-rail/personagens/gallagher]] (`160 VEL`) injeta `+16` de Energia para abastecer [[Robin|#/star-rail/personagens/robin]] e [[A Herta|#/star-rail/personagens/the-herta]]; **O Que É Real? (S5)** entrega `+48%` de Efeito de Quebra fácil para [[Lingsha|#/star-rail/personagens/lingsha]] e [[Gallagher|#/star-rail/personagens/gallagher]].',
          },
          {
            title: '5. Para a Jornada do Amanhã & Vitória em um Piscar de Olhos',
            text: '**Para a Jornada do Amanhã (S5)** veste [[Robin|#/star-rail/personagens/robin]] com `+32% ATQ` e `+30% Dano`; **Vitória em um Piscar de Olhos (S5)** no Salão Esquecido é a melhor opção gratuita para Recordação ([[Castorice|#/star-rail/personagens/castorice]]).',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre Cones de Luz',
        qa: [
          {
            q: 'Quais Cones de Luz 5★ limitados trazem a maior diferença mecânica (não apenas dano bruto)?',
            a: 'Três assinaturas mudam literalmente a rotação da equipe: **1. Ao Longo da Margem Transitória ([[Acheron|#/star-rail/personagens/acheron]])**, pois dobra a geração de cargas na Perícia dela; **2. Uma Ascensão Aterrada ([[Sunday|#/star-rail/personagens/sunday]])**, pois transforma [[Sunday|#/star-rail/personagens/sunday]] em gerador líquido de `+1 SP` e garante Suprema de 3 turnos fixa; e **3. Em Direção ao Inalcançável ([[A Herta|#/star-rail/personagens/the-herta]])**, pois devolve `+1 SP` toda vez que ela ativa a Suprema de `220` de Energia!',
          },
          {
            q: 'Vale a pena superpor (juntar cópias) do cone 4★ Dança! Dança! Dança! logo de cara?',
            a: 'Se você só tem 2 cópias de **`Dança! Dança! Dança!`**, vale frequentemente **manter 2 cópias separadas** (uma para cada lado da Memória do Caos ou para setups de dupla Harmonia!) até tirar mais exemplares para fechar um `S5 (+24% avanço)` sem ficar sem nenhum para a segunda equipe.',
          },
        ],
        links: [
          { label: 'Explorar Catálogo de Cones e Relíquias', to: '#/star-rail/equipamentos', note: 'Filtre todos os 25 Cones de Luz por Caminho e raridade' },
          { label: 'Os 5 Arquétipos de Equipe do Meta', to: '#/star-rail/guias/arquetipos-de-equipe', note: 'Como montar times coesos para cada modo' },
        ],
      },
    ],
  },
  {
    slug: 'arquetipos-de-equipe',
    title: 'Os 5 Grandes Arquétipos de Equipe de Honkai: Star Rail',
    summary: 'Como construir e pilotar os cinco pilares do endgame: Ataque Extra (FuA), Super Quebra, Recordação / Invocação, Dupla Erudição (A Herta) e Debuff / DoT (Acheron & Kafka).',
    tag: 'Equipes',
    minutes: 9,
    source: 'guides/team-archetypes',
    highlights: [
      { value: '1 Sustain', label: 'Regra do Endgame', note: 'Apenas 1 Preservação ou Abundância por quarteto (nunca 2!)' },
      { value: 'Slot 1 / 2-3', label: 'Posicionamento Tático', note: 'DPS no Slot 1 (Lushaka); Aventurine no Slot 2/3 para golpes Blast' },
      { value: '5 Pilares', label: 'Diversidade do Meta', note: 'Ter 2 arquétipos distintos cobre qualquer buff de temporada' },
      { value: '0-Ciclo', label: 'Robin + Sunday', note: 'A dupla de avanço de ação de 100% que domina a barra de AV' },
    ],
    blocks: [
      {
        h: 'Visão geral dos 5 arquétipos do meta',
        p: [
          'Os modos endgame de Honkai: Star Rail alternam bênçãos de temporada (Turbulência da Memória, Capricho de Pura Ficção e Bênçãos da Sombra Apocalíptica) que favorecem arquétipos específicos. Ter **2 equipes de arquétipos diferentes** garante 100% das recompensas em qualquer rotação!',
        ],
        table: {
          head: ['Arquétipo', 'Quarteto de Referência', 'Melhor Modo Endgame', 'Segredo de Operação'],
          rows: [
            [
              '**1. Ataque Extra (FuA)**',
              '[[Feixiao|#/star-rail/personagens/feixiao]] + [[7 de Março · Caça|#/star-rail/personagens/march-7th-hunt]] (ou [[Moze|#/star-rail/personagens/moze]]) + [[Robin|#/star-rail/personagens/robin]] + [[Aventurine|#/star-rail/personagens/aventurine]]',
              'Memória do Caos & Sombra Apocalíptica',
              'Sinergia circular: ataques rápidos carregam [[Feixiao|#/star-rail/personagens/feixiao]], [[Robin|#/star-rail/personagens/robin]] e as fichas de [[Aventurine|#/star-rail/personagens/aventurine]] ao mesmo tempo!',
            ],
            [
              '**2. Super Quebra**',
              '[[Vaga-lume|#/star-rail/personagens/firefly]] + [[Ruan Mei|#/star-rail/personagens/ruan-mei]] + [[Lingsha|#/star-rail/personagens/lingsha]] (ou [[Gallagher|#/star-rail/personagens/gallagher]]) + Suporte de Super Quebra',
              'Sombra Apocalíptica & Memória do Caos',
              'Implanta Fraqueza a Fogo, derrete a Tenacidade e mantém o chefe quebrado com o atraso duplo de [[Ruan Mei|#/star-rail/personagens/ruan-mei]].',
            ],
            [
              '**3. Recordação (Vida & Memosprite)**',
              '[[Castorice|#/star-rail/personagens/castorice]] + [[Sunday|#/star-rail/personagens/sunday]] + [[Ruan Mei|#/star-rail/personagens/ruan-mei]] (ou [[Pela|#/star-rail/personagens/pela]]) + [[Gallagher|#/star-rail/personagens/gallagher]] (ou [[Lingsha|#/star-rail/personagens/lingsha]])',
              'Todos os 3 modos!',
              '0 SP em [[Castorice|#/star-rail/personagens/castorice]]; cura em área explosiva para invocar o Dragão Infernal sem parar.',
            ],
            [
              '**4. Dupla Erudição (AoE)**',
              '[[A Herta|#/star-rail/personagens/the-herta]] + [[Herta|#/star-rail/personagens/herta]] + [[Robin|#/star-rail/personagens/robin]] (ou [[Sunday|#/star-rail/personagens/sunday]]) + [[Lingsha|#/star-rail/personagens/lingsha]] (ou [[Aventurine|#/star-rail/personagens/aventurine]])',
              'Pura Ficção (40.000 pts!) & Memória do Caos',
              'Os giros de [[Herta|#/star-rail/personagens/herta]] e [[Lingsha|#/star-rail/personagens/lingsha]] enchem 42 marcas de Interpretação e 220 de Energia de [[A Herta|#/star-rail/personagens/the-herta]] em 1 turno.',
            ],
            [
              '**5. Debuff (Acheron) & DoT (Kafka)**',
              '[[Acheron|#/star-rail/personagens/acheron]] + [[Pela|#/star-rail/personagens/pela]] + [[Cisne Negro|#/star-rail/personagens/black-swan]] (ou [[Kafka|#/star-rail/personagens/kafka]]) + [[Aventurine|#/star-rail/personagens/aventurine]] / [[Gallagher|#/star-rail/personagens/gallagher]]',
              'Memória do Caos & Pura Ficção',
              'Em E0 de [[Acheron|#/star-rail/personagens/acheron]], mantenha 2 aliados de Inexistência (`160%` de O Abismo); em DoT puro, [[Kafka|#/star-rail/personagens/kafka]] + [[Cisne Negro|#/star-rail/personagens/black-swan]] + [[Ruan Mei|#/star-rail/personagens/ruan-mei]]/[[Robin|#/star-rail/personagens/robin]].',
            ],
          ],
        },
        compare: {
          title: 'Por que a ordem dos 4 espaços da equipe (Slot 1 a 4) muda o resultado da luta?',
          left: {
            label: 'Slot 1 (Esquerda) e Slot 4 (Direita)',
            badge: 'Menos chance de levar Splash/Blast',
            points: [
              '**Slot 1:** obrigatório para o seu **DPS Principal** sempre que algum suporte estiver equipando `Lushaka, os Mares Submersos` (`+12% ATQ` exclusivamente para o Slot 1!).',
              '**Slot 4:** ideal para suportes frágeis (como [[Tingyun|#/star-rail/personagens/tingyun]] ou [[Pela|#/star-rail/personagens/pela]]), pois ataques de Explosão (3 alvos) raramente alcançam a ponta.',
            ],
          },
          right: {
            label: 'Slots 2 e 3 (Centro da Formação)',
            badge: 'Alvos favoritos de ataques em Explosão',
            points: [
              '**Coloque [[Aventurine|#/star-rail/personagens/aventurine]] no Slot 2 ou 3!** Ele tem maior valor de provocação natural (`Preservação = 150` vs `Caça = 75`) e, ao ser atingido por golpes de 3 alvos no centro, ganha **`+2` cargas de Aposta Cega** em vez de `+1` (e ativa `Tendência do Mercado Universal` mais vezes!).',
              'Coloque também suportes sedentos por Energia (como [[Robin|#/star-rail/personagens/robin]]) ao lado de [[Aventurine|#/star-rail/personagens/aventurine]] para receberem `+5` a `+15` de Energia grátis ao absorverem respingos no escudo!',
            ],
          },
          verdict:
            'Regra prática de formação: **Slot 1 = Hypercarry (`Lushaka`) · Slot 2 = [[Robin|#/star-rail/personagens/robin]] / [[Sunday|#/star-rail/personagens/sunday]] (Energia de respingo) · Slot 3 = [[Aventurine|#/star-rail/personagens/aventurine]] / Tanque · Slot 4 = Sub-DPS ou Suporte Frágil**.',
        },
      },
      {
        h: 'Dúvidas frequentes sobre montagem de equipes',
        qa: [
          {
            q: 'Por que devo usar apenas 1 personagem de Sustentação (Abundância ou Preservação) no quarteto?',
            a: 'Porque todos os modos endgame de Honkai: Star Rail são corridas contra o relógio (10 ciclos na Memória do Caos, 4 ciclos em Pura Ficção e 6.600 pontos na Sombra Apocalíptica). Um único sustentador bem montado ([[Aventurine|#/star-rail/personagens/aventurine]], [[Lingsha|#/star-rail/personagens/lingsha]] ou [[Gallagher|#/star-rail/personagens/gallagher]]) segura 100% do dano dos chefes sozinho; colocar 2 sustentadores corta entre `35% e 50%` do DPS total da equipe!',
          },
          {
            q: 'Qual é a diferença prática entre usar 7 de Março Caça ou Moze ao lado de Feixiao?',
            a: '**[[7 de Março · Caça|#/star-rail/personagens/march-7th-hunt]]** é 100% gratuita até E6, gera muito mais Pontos de Perícia (`+SP`), dá `+10,8% VEL` para [[Feixiao|#/star-rail/personagens/feixiao]] e muda de alvo sem custo quando um inimigo morre (melhor em lutas com múltiplas ondas ou alvos que trocam). Já **[[Moze|#/star-rail/personagens/moze]] E2+** entrega teto maior contra um único chefe gigante (`+25%` Vulnerabilidade de Ataque Extra + `+40%` Dano Crítico na Presa) e ainda ajuda contra inimigos com Fraqueza a Raio.',
          },
        ],
        links: [
          { label: 'Testar composições no Simulador de Times', to: '#/star-rail/times', note: 'Verifique balanço de SP, sinergias e alertas automáticos' },
          { label: 'Guia de Memória do Caos, Pura Ficção e Sombra Apocalíptica', to: '#/star-rail/guias/endgame-e-saltos', note: 'Regras e estratégias dos 3 modos endgame' },
        ],
      },
    ],
  },
  {
    slug: 'endgame-e-saltos',
    title: 'Memória do Caos, Pura Ficção, Sombra Apocalíptica e Saltos (Warp)',
    summary: 'As metas de pontuação dos 3 modos endgame (2.400 Jades por ciclo!), como economizar ciclos no reset de ondas e a matemática real dos Saltos de Personagem (56/44 efetivo) e Cones de Luz (75/25).',
    tag: 'Endgame e Gacha',
    minutes: 8,
    source: 'guides/endgame-and-warp',
    highlights: [
      { value: '2.400 Jades', label: 'Por Rotação Completa', note: '800 na Memória do Caos + 800 em Pura Ficção + 800 na Sombra Apocalíptica' },
      { value: '20 Ciclos', label: 'Meta 3★ na MoC 12', note: 'Máximo de 10 ciclos somando Lado 1 e Lado 2 (reset de ciclo por onda!)' },
      { value: '60k / 6.600', label: 'Metas PF e AS', note: '60.000 pontos em Pura Ficção · 6.600 pontos na Sombra Apocalíptica' },
      { value: '75% / 25%', label: 'Salto de Cones de Luz', note: 'Pity separado de 80 (Soft Pity 65) e 75% de chance no destaque!' },
    ],
    blocks: [
      {
        h: 'Os 3 modos endgame rotativos e o que cada um exige',
        p: [
          'A cada duas semanas, um dos três modos endgame rotaciona (cada um fica ativo por 6 semanas pagando **800 Jades Estelares** por fechamento total — ou **2.400 Jades** somando o trio!). Cada modo premia uma habilidade diferente do seu elenco:',
        ],
        table: {
          head: ['Modo Endgame', 'Meta para 100% das Jades', 'O que mais importa', 'Destaques do Elenco'],
          rows: [
            [
              '**Memória do Caos (MoC · Piso 12)**',
              'Terminar ambos os lados com **`>= 20` ciclos restantes** (10 ciclos no total)',
              'Dano equilibrado em 1–3 alvos, sincronia de Velocidade (`133,4 VEL`) e aproveitar o **reset do Ciclo 0 ao matar a Onda 1**!',
              '[[Castorice|#/star-rail/personagens/castorice]], [[A Herta|#/star-rail/personagens/the-herta]], [[Feixiao|#/star-rail/personagens/feixiao]], [[Vaga-lume|#/star-rail/personagens/firefly]], [[Acheron|#/star-rail/personagens/acheron]]',
            ],
            [
              '**Pura Ficção (PF · Fase 4)**',
              'Somar **`60.000` pontos** entre Lado 1 e Lado 2 (teto `80.000`)',
              'Dano em área constante (5 alvos) e ataques fora de turno para limpar ondas infinitas em apenas 4 ciclos; o Chefe toma dano extra ao matar seus lacaios!',
              '[[A Herta|#/star-rail/personagens/the-herta]] + [[Herta|#/star-rail/personagens/herta]], [[Castorice|#/star-rail/personagens/castorice]], [[Lingsha|#/star-rail/personagens/lingsha]], [[Acheron|#/star-rail/personagens/acheron]]',
            ],
            [
              '**Sombra Apocalíptica (AS · Dif. 4)**',
              'Somar **`6.600` pontos** (escala direta do AV restante, teto `8.000`)',
              '**Quebrar a barra de Tenacidade do Chefe o mais rápido possível!** Enquanto intacto, o Chefe reduz 50% do dano; ao quebrar, ele sofre **`+100%` de dano**, limpa seus debuffs e **restaura 100% da Energia e dos SP da sua equipe**!',
              '[[Vaga-lume|#/star-rail/personagens/firefly]] + [[Ruan Mei|#/star-rail/personagens/ruan-mei]], [[Feixiao|#/star-rail/personagens/feixiao]], [[A Herta|#/star-rail/personagens/the-herta]], [[Castorice|#/star-rail/personagens/castorice]]',
            ],
          ],
        },
        callouts: [
          {
            kind: 'tip',
            title: 'O truque do "Reset de Ciclo" na Memória do Caos',
            p: [
              'Na Memória do Caos, cada metade tem **2 ondas** (Onda 1 de Elites → Onda 2 do Chefe). Sempre que você derrota o último inimigo da Onda 1 **antes do relógio virar para o próximo ciclo**, o relógio da Onda 2 **reinicia do zero com um Ciclo 0 inteiro novo de `150 AV`** — e todas as suas habilidades ativas (como o Concerto de [[Robin|#/star-rail/personagens/robin]] ou Combustão de [[Vaga-lume|#/star-rail/personagens/firefly]]) continuam ativas!',
              'Por isso, economizar 10 AV para fechar a Onda 1 ainda dentro do Ciclo 0 economiza na prática **1 ciclo inteiro** no relógio final!',
            ],
          },
        ],
      },
      {
        h: 'Sistema de Saltos (Warp): Personagens vs Cones de Luz',
        compare: {
          title: 'Salto de Evento de Personagem vs Salto de Cone de Luz',
          left: {
            label: 'Salto de Personagem (5★ Limitado)',
            badge: 'Soft Pity 74 · Hard 90',
            points: [
              'Taxa base `0,6%`, subindo `+6%` por tiro a partir do **salto 74** (média real de ~77 saltos por 5★).',
              'Regra oficial `50/50`, mas como o personagem limitado também entra no pool de desempate da "derrota", a chance real estatística de vitória é de aproximadamente **`56,25%`**, com **100% de garantia** no próximo 5★ caso perca!',
              'Pity é 100% compartilhado entre banners simultâneos e nunca expira.',
            ],
          },
          right: {
            label: 'Salto de Cone de Luz (5★ Assinatura)',
            badge: 'Soft Pity 65 · Hard 80 · 75/25!',
            points: [
              'Taxa base maior (`0,8%`), Soft Pity mais cedo (**salto 65**) e Hard Pity em `80`.',
              '**`75%` de chance (quase `78%` real!)** de vir o Cone em destaque logo na 1ª tentativa — e se perder os `25%`, a garantia passa para qualquer banner futuro de Cone de Luz!',
              'Muito mais seguro do que armas em outros gachas; vale muito a pena para Cones que mudam a mecânica ([[Acheron|#/star-rail/personagens/acheron]], [[Sunday|#/star-rail/personagens/sunday]], [[A Herta|#/star-rail/personagens/the-herta]]).',
            ],
          },
          verdict:
            'Priorize primeiro os **suportes da Harmonia ([[Sunday|#/star-rail/personagens/sunday]], [[Robin|#/star-rail/personagens/robin]], [[Ruan Mei|#/star-rail/personagens/ruan-mei]])** e **2 sustentadores de elite** ([[Aventurine|#/star-rail/personagens/aventurine]] / [[Lingsha|#/star-rail/personagens/lingsha]] / [[Gallagher|#/star-rail/personagens/gallagher]]) antes de investir em Eidolons ou Cones de Luz!',
        },
      },
      {
        h: 'Dúvidas frequentes sobre o endgame e Saltos',
        qa: [
          {
            q: 'O que priorizar nos 2.400 pontos de Poder de Desbravamento Reserva?',
            a: 'Assim como em Genshin, siga sempre os upgrades **100% garantidos sem RNG** primeiro: **1.** Nível `80/80` do personagem e do Cone de Luz; **2.** Desbloquear todos os **3 Traços Maiores (`A2`, `A4`, `A6`)** e os nós menores de Crítico/Velocidade/Quebra; **3.** Subir os Talentos-chave até o **Nível 8–10** (deixando Ataque Básico no nv. 1 em quem só usa Perícia!); **4.** Só então farmar Relíquias de Caverna e Ornamentos Planares.',
          },
          {
            q: 'Na Sombra Apocalíptica, devo focar os lacaios do chefe ou bater direto no chefe?',
            a: 'Sempre leia a descrição dos traços do chefe antes de começar! Em quase todos os encontros da Sombra Apocalíptica, **derrotar ou quebrar os lacaios drena diretamente uma fatia enorme da barra de Tenacidade do Chefe** (e remove escudos de redução de dano!). Assim que o chefe quebrar, toda a sua equipe recebe **100% de Energia e SP de volta** para descarregar todas as Supremas juntas na janela de `+100%` de dano!',
          },
        ],
        links: [
          { label: 'Voltar para a Visão Geral de Honkai: Star Rail', to: '#/star-rail', note: 'Explore os 8 Caminhos, 7 Tipos e elenco principal' },
          { label: 'Abrir Simulador de Times e Velocidade', to: '#/star-rail/times', note: 'Calcule seu Action Value e balanço de SP' },
        ],
      },
    ],
  },
]

export const GUIDE_BY_SLUG: Record<string, HsrGuide> = Object.fromEntries(GUIDES.map((g) => [g.slug, g]))
