import type { HsrLightConeName, HsrRelicName } from './equipment'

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

export interface HsrGuideTeamCard {
  name: string
  badge: string
  slots: string[]
  note: string
}

export type HsrGuideWidget = 'av-timeline'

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
  /** Cartões visuais de Relíquias/Planares renderizados direto do Banco de Dados. */
  relics?: HsrRelicName[]
  /** Cartões visuais de Cones de Luz renderizados direto do Banco de Dados. */
  cones?: HsrLightConeName[]
  /** Cartões clicáveis de esquadrões que carregam direto no Simulador (#/star-rail/times). */
  teams?: HsrGuideTeamCard[]
  /** Simulador interativo embutido no guia. */
  widget?: HsrGuideWidget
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
    slug: 'primeiros-passos-e-rotina',
    title: 'Primeiros Passos, Nível de Equilíbrio, Universo Divergente e Rotina Diária',
    summary: 'Como evoluir do Nível de Desbravamento 1 ao 65+ sem desperdiçar Combustível, extrair Ornamentos Planares em 30 segundos com Arquivos de Salvamento e quais personagens gratuitos/4★ valem ouro.',
    tag: 'Iniciantes e Rotina',
    minutes: 8,
    source: 'guides/new-player-and-routine',
    highlights: [
      { value: 'NV 60 (EQ 5)', label: '2 Relíquias 5★ Garantidas', note: 'Guarde seus tubos de Combustível até liberar 2 drops dourados por corrida!' },
      { value: '2.400 Reserva', label: 'Poder Acumulado', note: 'Se o Poder de Desbravamento encher (300/300), o excedente guarda sozinho!' },
      { value: '30 Segundos', label: 'Extração Planar', note: 'Salve 1 corrida semanal no Universo Divergente para farmar chefes direto' },
      { value: '100% Grátis', label: '7 de Março Caça & Herta', note: 'Eidolons gratuitos que brilham até na Memória do Caos 12 e Pura Ficção 4' },
    ],
    blocks: [
      {
        h: 'A escada do Nível de Desbravamento (TB 1 ao TB 65+)',
        p: [
          'Honkai: Star Rail é extremamente generoso com o seu tempo, mas respeitar os marcos do **Nível de Equilíbrio (EQ)** economiza semanas inteiras de Poder de Desbravamento:',
        ],
        table: {
          head: ['Nível de Desbravamento', 'Onde investir Poder de Desbravamento', 'Relíquias recomendadas', 'Regra de Ouro'],
          rows: [
            [
              '**TB 1 – 39** (EQ 0–2)',
              'Cálices Dourados (EXP e Créditos), Sombras Estagnadas (Ascensão) e Cálices Carmesim (Traços básicos)',
              'Peças grátis de baús e missões (`Mosqueteira do Trigo Selvagem` e `Ladrão`)',
              '**Guarde 100% dos tubos de Combustível!** Não farme Cavernas da Corrosão ainda.',
            ],
            [
              '**TB 40 – 59** (EQ 3–4)',
              'Cones de Luz Nv. 70, Traços Maiores (`A2`/`A4`) e materiais da sua equipe titular',
              'Pegue apenas o atributo principal certo (Bota de VEL, Corda de Energia) sem caçar substats',
              'Use as fichas de Imersor gratuitas da semana no Universo Divergente.',
            ],
            [
              '**TB 60 – 64** (EQ 5)',
              'Personagens e Cones **80/80** → **Traços `A6`** → Cavernas da Corrosão (`2 relíquias 5★ garantidas` por 40 de Poder!)',
              'Transição para sets 5★ de fim de jogo (`Sacerdos`, `Erudita`, `Poetisa`, `Deusa Guerreira`, `Cavalaria`)',
              'Aqui já é 100% seguro gastar **Combustível** para fechar suas 2 primeiras equipes.',
            ],
            [
              '**TB 65+** (EQ 6 · Teto)',
              'Talentos Nv. 8–10 + chance extra de **3ª relíquia 5★** por corrida nas Cavernas e Extração Planar',
              'Refino de breakpoints (`133,4` / `160` / `180` VEL) com Resina Automodeladora e Dados Variáveis',
              'Construa um 3º esquadrão gradualmente para a **Arbitragem de Anomalia**!',
            ],
          ],
        },
      },
      {
        h: 'Rotina Diária de 4 minutos e o segredo do Universo Divergente',
        steps: [
          {
            title: '1. Treinamento Diário sem missões manuais (500 Pontos em 3 min)',
            text: 'Apenas entrar no jogo com **Suporte de Amigo** selecionado em um Cálice ou Caverna no modo automático (`240 de Poder de Desbravamento`) e reenviar as Atribuições já completa os **500 pontos do Treinamento Diário** (`60 Jades Estelares`) sem nenhuma tarefa extra! E se você viajar ou ficar sem jogar alguns dias, o **Poder de Desbravamento Reserva** acumula automaticamente até **2.400 pontos** (1 a cada 18 min após bater o teto de 300).',
          },
          {
            title: '2. Universo Divergente → Arquivo de Salvamento → Extração Planar Instantânea',
            text: 'Você **nunca mais** precisa percorrer 13 salas do Universo Simulado toda vez que quiser farmar Ornamentos Planares! Faça **1 única corrida semanal** no **Universo Divergente** (que já nivela seus personagens automaticamente caso ainda estejam baixos!), salve suas Equações/Bênçãos em um **Arquivo de Salvamento** no fim e depois use **Extração de Ornamentos** para pular direto para o chefe final (podendo até emprestar um DPS E6 de amigo!).',
          },
          {
            title: '3. Checklist Semanal (Toda segunda-feira)',
            text: 'Faça os **3 Ecos da Guerra** semanais (`30 de Poder` cada para materiais de Traços Superiores e Cones 4★ gratuitos), complete a pontuação semanal do **Universo Divergente** (`225 Jades + 1 Título da Herta`) e cheque o modo endgame que rotacionou na quinzena.',
          },
        ],
      },
      {
        h: 'Os melhores 4★ e unidades acessíveis para investir sem arrependimento',
        p: [
          'Enquanto você monta seu elenco 5★ limitado, estes **seis personagens 4★** entregam desempenho de elite no endgame sem custar um único Salto Limitado obrigatório:',
        ],
        table: {
          head: ['Personagem 4★', 'Função no Esquadrão', 'Por que continua relevante no Endgame', 'Parceiros Ideais'],
          rows: [
            ['[[Gallagher|#/star-rail/personagens/gallagher]]', 'Abundância · `+SP` Hipersônico', 'Gera oceanos de SP e Energia (`Troca Equivalente`), quebra Tenacidade Fogo e cura em área para [[Castorice|#/star-rail/personagens/castorice]]', '[[Vaga-lume|#/star-rail/personagens/firefly]], [[Castorice|#/star-rail/personagens/castorice]], [[A Herta|#/star-rail/personagens/the-herta]], [[Acheron|#/star-rail/personagens/acheron]]'],
            ['[[Pela|#/star-rail/personagens/pela]]', 'Inexistência · `-42% DEF` em Área', 'Suprema de 2 turnos com `-42% DEF` para todos os inimigos consumindo zero SP', '[[Acheron|#/star-rail/personagens/acheron]], [[Castorice|#/star-rail/personagens/castorice]], [[A Herta|#/star-rail/personagens/the-herta]]'],
            ['[[Herta|#/star-rail/personagens/herta]]', 'Erudição · Sub-DPS AoE (E6 Grátis)', 'Giros automáticos fora de turno que limpam Pura Ficção e carregam 42 marcas de [[A Herta|#/star-rail/personagens/the-herta]]', '[[A Herta|#/star-rail/personagens/the-herta]], [[Tribbie|#/star-rail/personagens/tribbie]], [[Robin|#/star-rail/personagens/robin]]'],
            ['[[7 de Março · Caça|#/star-rail/personagens/march-7th-hunt]]', 'Caça · Sub-DPS `+SP` (E6 Grátis)', '100% gratuita pela história! Dá `+10,8% VEL`, `+60% Dano Crít.` e Ataques Extras constantes', '[[Feixiao|#/star-rail/personagens/feixiao]], [[Robin|#/star-rail/personagens/robin]], [[Aventurine|#/star-rail/personagens/aventurine]]'],
            ['[[Tingyun|#/star-rail/personagens/tingyun]]', 'Harmonia · `+50–60 Energia`', 'Injeta Energia plana direto no Hypercarry e acumula **Chama Divina** para [[Phainon|#/star-rail/personagens/phainon]]!', '[[Phainon|#/star-rail/personagens/phainon]], [[A Herta|#/star-rail/personagens/the-herta]], [[Yao Guang|#/star-rail/personagens/yao-guang]]'],
            ['[[Moze|#/star-rail/personagens/moze]]', 'Caça · Sub-DPS Alvo Único', 'Sai da linha de tempo (imune a golpes!) disparando Ataques Extras e `+25%` Vulnerabilidade de FuA', '[[Feixiao|#/star-rail/personagens/feixiao]], [[Robin|#/star-rail/personagens/robin]], [[Aventurine|#/star-rail/personagens/aventurine]]'],
          ],
        },
        teams: [
          {
            name: 'Dupla Herta Acessível',
            badge: 'Rei de Pura Ficção · Baixo Custo',
            slots: ['the-herta', 'herta', 'pela', 'gallagher'],
            note: 'Apenas 1 limitado 5★ (A Herta) acompanhada de 3 unidades 4★ gratuitas/acessíveis que geram SP e Energia infinitos!',
          },
          {
            name: 'Caça Veloz com 7 de Março',
            badge: '+SP Positivo · E6 Grátis',
            slots: ['feixiao', 'march-7th-hunt', 'robin', 'gallagher'],
            note: '7 de Março (Caça) e Gallagher imprimem Pontos de Perícia e dezenas de ataques para Feixiao e Robin.',
          },
        ],
        compare: {
          title: 'Gastar Combustível cedo (TB < 60) vs Guardar para o Nível de Equilíbrio 5 (TB 60+)',
          left: {
            label: 'Antes do TB 60 (EQ 0–4)',
            badge: '0 a 1 Relíquia 5★ por corrida',
            points: [
              'Cavernas da Corrosão abaixo do EQ 5 entregam apenas 1 peça dourada (ou só roxas nos níveis iniciais).',
              'Você gasta o dobro de energia para vestir metade de um personagem.',
            ],
          },
          right: {
            label: 'No TB 60+ (EQ 5 e EQ 6)',
            badge: '2 a 3 Relíquias 5★ por corrida!',
            points: [
              'Cada `40 de Poder` garante **2 relíquias 5★ douradas** (com chance de **3ª peça** no TB 65!).',
              'Enquanto estiver abaixo do TB 60, o próprio **Universo Divergente nivela sua equipe automaticamente**, permitindo curtir o conteúdo sem pressa!',
            ],
          },
          verdict:
            'Invista seu Poder diário em **Níveis, Cones e Traços garantidos** até o TB 60, guardando os tubos de **Combustível** para os domínios duplos de fim de jogo!',
        },
        qa: [
          {
            q: 'Qual caminho do Desbravador (Protagonista) devo usar hoje?',
            a: 'Você pode alternar livremente a qualquer momento! Os dois caminhos de nível T0 são **Desbravador da Recordação (Gelo)** — que invoca Mem para conceder **Avanço de 100% + Dano Verdadeiro** gratuito para [[Castorice|#/star-rail/personagens/castorice]], [[A Herta|#/star-rail/personagens/the-herta]] ou [[Phainon|#/star-rail/personagens/phainon]] — e **Desbravador da Harmonia (Imaginário)** para equipes acessíveis de **Super Quebra** caso ainda não tenha [[Fugue|#/star-rail/personagens/fugue]].',
          },
          {
            q: 'Vale ativar as Técnicas dos 4 personagens antes de atacar o chefe no Salão Esquecido?',
            a: '**Sempre!** Você começa com **5 Pontos de Técnica**: use primeiro todas as **Técnicas de Buff/Campo que não iniciam luta** (como [[Ruan Mei|#/star-rail/personagens/ruan-mei]], [[Robin|#/star-rail/personagens/robin]], [[Sunday|#/star-rail/personagens/sunday]], [[Tribbie|#/star-rail/personagens/tribbie]], [[Hyacine|#/star-rail/personagens/hyacine]], [[Jiaoqiu|#/star-rail/personagens/jiaoqiu]]) e finalize batendo no chefe com a **Técnica de Ataque** do seu carregador ([[Castorice|#/star-rail/personagens/castorice]], [[Phainon|#/star-rail/personagens/phainon]], [[Vaga-lume|#/star-rail/personagens/firefly]], [[Acheron|#/star-rail/personagens/acheron]])!',
          },
        ],
        links: [
          { label: 'Dominar Velocidade (VEL), Action Value e Simulador do Ciclo 0', to: '#/star-rail/guias/combate-e-velocidade', note: 'Próximo passo essencial para multiplicar seus turnos' },
          { label: 'Testar Equipe no Simulador de Times e VEL', to: '#/star-rail/times', note: 'Verifique SP, sinergias e ordem de ação' },
        ],
      },
    ],
  },
  {
    slug: 'combate-e-velocidade',
    title: 'Velocidade (VEL), Valor de Ação (AV), Sincronia "-1 VEL" e Simulador do Ciclo 0',
    summary: 'A fórmula real do Valor de Ação (10.000 / VEL), todos os breakpoints modernos (133,4, 160, 180 para Hyacine/Cyrene e 200 VEL), Águia 4p + DDD S5 e um simulador interativo da fila do Ciclo 0.',
    tag: 'Combate',
    minutes: 11,
    source: 'guides/speed-and-action-value',
    highlights: [
      { value: '10.000 / VEL', label: 'Fórmula de Action Value', note: 'Menor AV significa agir mais vezes dentro do mesmo ciclo' },
      { value: '133,4 VEL', label: 'Padrão Ouro MoC', note: 'Garante 2 ações dentro do Ciclo 0 (150 AV) e 6 ações em 4 ciclos' },
      { value: '180 / 200 VEL', label: 'Era Amphoreus', note: '180 VEL ativa Árvore Gigante/Cyrene; 200 VEL garante 3 ações no Ciclo 0!' },
      { value: '150 / 100 AV', label: 'Relógio da Memória do Caos', note: 'Ciclo 0 dura 150 AV; cada ciclo seguinte dura exatamente 100 AV' },
    ],
    blocks: [
      {
        h: 'Como funciona o Valor de Ação (Action Value — AV) e os Breakpoints até 200 VEL',
        p: [
          'Em Honkai: Star Rail, a fila à esquerda da tela funciona como uma pista de corrida de **10.000 metros**: o tempo que cada unidade leva para agir é o seu **Valor de Ação (`AV = 10.000 / Velocidade`)**. Ative imediatamente nas configurações a opção **"Exibir Valor de Ação do Personagem em Batalha"**!',
          'Na Memória do Caos, o **Ciclo 0** dura **`150 AV`**, enquanto todos os ciclos seguintes duram **`100 AV`**. Com a chegada de Amphoreus e da Euforia, além dos clássicos `133,4` e `160`, os patamares de **`180,0`** e **`200,0 VEL`** tornaram-se metas reais de build:',
        ],
        table: {
          head: ['Breakpoint de Velocidade', 'AV por Turno', 'Ações no Ciclo 0 (150 AV)', 'Ações em 2 / 4 Ciclos', 'Quem mira nesse patamar'],
          rows: [
            ['**`< 95,0 VEL`** (antes da luta!)', '`> 105 AV`', 'Puxado por suporte / Memoespírito', 'Variável', '**Obrigatório** para `Poetisa do Colapso` (`+32% Taxa Crít.`) em [[Castorice|#/star-rail/personagens/castorice]] e [[Tribbie|#/star-rail/personagens/tribbie]]!'],
            ['**`133,4 VEL`** (mostra `134`)', '`75,0 AV`', '**2 ações**', '3 / **6 ações**', 'Padrão ouro para [[Phainon|#/star-rail/personagens/phainon]] + [[Sunday|#/star-rail/personagens/sunday]] (`135 / 134`), [[Feixiao|#/star-rail/personagens/feixiao]], [[Anaxa|#/star-rail/personagens/anaxa]] e [[Aventurine|#/star-rail/personagens/aventurine]]'],
            ['**`160,0 VEL`**', '`62,5 AV`', '2 ações', '**4** / 7 ações', 'Suportes hipersônicos + `Profeta 4p` (`+18% Taxa`): [[Sunday|#/star-rail/personagens/sunday]] (com DPS base), [[Jiaoqiu|#/star-rail/personagens/jiaoqiu]], [[Fugue|#/star-rail/personagens/fugue]], [[Gallagher|#/star-rail/personagens/gallagher]], [[Yao Guang|#/star-rail/personagens/yao-guang]]'],
            ['**`180,0 VEL`**', '`55,6 AV`', '2 ações', '4 / **8 ações**', 'Ativa o teto máximo do planar **`Árvore Gigante`** (`+20% Cura`) e os Traços de **[[Cyrene|#/star-rail/personagens/cyrene]] (`+20% Dano` time + Pen. RES!)** e [[Hyacine|#/star-rail/personagens/hyacine]]!'],
            ['**`200,0+ VEL`** (em combate)', '`50,0 AV`', '**3 ações naturais!**', '**5** / 9 ações', '[[Hyacine|#/star-rail/personagens/hyacine]] (Traço converte cada `1 VEL > 200` em Vida e Cura!), [[Yao Guang|#/star-rail/personagens/yao-guang]] e [[Vaga-lume|#/star-rail/personagens/firefly]] em Combustão (`210+ VEL`)'],
          ],
          caption: 'Como o jogo esconde casas decimais na tela de atributos, 133 exibido pode ser 133,1 (falhando 133,4!). Mire sempre em 134 na tela.',
        },
        widget: 'av-timeline',
        compare: {
          title: 'Sincronia "-1 VEL" (135 DPS / 134 Sunday) vs Suporte Hipersônico (160–180+ VEL)',
          left: {
            label: 'Sincronia "-1 VEL" (DPS 135 · Sunday 134)',
            badge: '4 turnos do DPS no Ciclo 0!',
            points: [
              'O DPS age primeiro (`74,07 AV`) → [[Sunday|#/star-rail/personagens/sunday]] age milissegundos depois (`74,63 AV`) e puxa o DPS em `100%` → o DPS age de novo imediatamente!',
              'Dentro dos `150 AV` do Ciclo 0, essa sequência repete **duas vezes inteiras** = **4 ações completas do seu carregador** (dobrando também as **Chamas Divinas** de [[Phainon|#/star-rail/personagens/phainon]]!).',
            ],
          },
          right: {
            label: 'Suporte Hipersônico (160+ VEL) + DPS Base',
            badge: 'Bota de Vida% ou ATQ% no DPS',
            points: [
              'O DPS ignora 100% de Velocidade nos substats (usando Bota de **Vida%** ou **ATQ%**) e herda na prática a Velocidade de `160+` do suporte que o puxa!',
              '**Indispensável para [[Castorice|#/star-rail/personagens/castorice]]** (`< 95 VEL` com `Poetisa`) e excelente para [[Acheron|#/star-rail/personagens/acheron]] E0.',
            ],
          },
          verdict:
            'Use o simulador interativo acima para testar na prática a diferença entre `135 / 134` (4 ações do DPS no Ciclo 0!) e `95 / 160` (2 ações super concentradas com Bota de ATQ%/Vida%).',
        },
      },
      {
        h: 'O motor secreto dos 0-Ciclos: Águia 4p (+25%) e Dança! Dança! Dança! (+24%)',
        steps: [
          {
            title: '1. Como funcionam os Avanços de Ação em porcentagem',
            text: 'Efeitos como `Águia da Linha do Crepúsculo 4p (+25%)` e `Dança! Dança! Dança! S5 (+24%)` descontam diretamente uma fatia do **AV Base (`10.000 / VEL`)**. Se você precisa de 3 ações dentro dos `150 AV` do Ciclo 0, normalmente exigiria `200,0 VEL` — mas com **1 ativação de `DDD S5` (`+24%`)**, a Velocidade necessária cai para **`184,0 VEL`**; e com **`Águia 4p` + 1 Suprema**, cai para **`183,4 VEL`** (ou apenas **`157,4 VEL`** somando `Águia 4p + DDD S5`!).',
          },
          {
            title: '2. Por que Tribbie com Dança! Dança! Dança! é uma máquina de turnos',
            text: '[[Tribbie|#/star-rail/personagens/tribbie]] tem Suprema de apenas `120 de Energia` e regenera Energia toda vez que aliados acertam múltiplos inimigos; equipada com `Dança! Dança! Dança! S5`, ela puxa o esquadrão inteiro em `+24%` repetidas vezes na mesma luta!',
          },
          {
            title: '3. Nunca desperdice avanço com aliado próximo de 0 AV',
            text: 'Se um aliado já está em `4 AV` na fila e você aperta `Dança! Dança! Dança!` ou a Suprema de [[Robin|#/star-rail/personagens/robin]], o avanço trava em `0 AV` e o resto é jogado fora. **Espere sempre o aliado terminar o turno dele** (voltando para `70+ AV`) antes de apertar a Suprema de avanço!',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre Velocidade e SP',
        qa: [
          {
            q: 'Como funciona o relógio enquanto o Território de Phainon (Khaslana) está ativo?',
            a: 'Quando [[Phainon|#/star-rail/personagens/phainon]] consome `12 Chamas Divinas` e abre seu **Território**, todos os outros 3 aliados **saem temporariamente do campo** (preservando os buffs ativos nele!) e `8 turnos extras` de Khaslana são distribuídos em velocidade fixa baseada na **Velocidade Base** dele (por isso a assinatura **`Assim Arde a Alvorada`** dá **`+12 de Velocidade Base`**, reduzindo o AV gasto entre cada um dos 8 golpes colossais!).',
          },
          {
            q: 'Por que 154 de Velocidade (ou 140 com Ruan Mei) é o número mágico de Vaga-lume?',
            a: 'O cronômetro da Combustão Completa tem `70 VEL` (`142,86 AV`). Para caberem **4 ações completas** antes de a Combustão acabar, [[Vaga-lume|#/star-rail/personagens/firefly]] precisa atingir **`210,0+ VEL` dentro da luta** (`+60 VEL` da Suprema + `10,4 VEL` de [[Ruan Mei|#/star-rail/personagens/ruan-mei]] = basta `140 VEL` na tela, ou `150–154` sem Ruan Mei!).',
          },
        ],
        links: [
          { label: 'Abrir Simulador Completo de Times, SP e VEL', to: '#/star-rail/times', note: 'Monte seu quarteto e veja alertas automáticos e fila de AV' },
          { label: 'Super Quebra, Exo-Tenacidade e Dano Verdadeiro', to: '#/star-rail/guias/quebra-e-super-quebra', note: 'Os multiplicadores mais fortes do jogo explicados' },
        ],
      },
    ],
  },
  {
    slug: 'quebra-e-super-quebra',
    title: 'Super Quebra, Exo-Tenacidade (Fugue), Redução de DEF e Dano Verdadeiro (True DMG)',
    summary: 'A matemática real da Super Quebra, como a Exo-Tenacidade de Fugue permite quebrar chefes 2× seguidas, a curva exponencial de 100% de Redução de DEF e por que o Dano Verdadeiro (Cyrene & Tribbie E1) não dilui com nada!',
    tag: 'Mecânicas',
    minutes: 9,
    source: 'guides/break-and-super-break',
    highlights: [
      { value: 'Exo-Tenacidade', label: 'Mecânica de Fugue', note: 'Cria uma 2ª barra de Tenacidade (40%) para quebrar o mesmo chefe 2× seguidas!' },
      { value: 'Dano Verdadeiro', label: 'Cyrene & Desbravador', note: 'Multiplicador final independente que ignora DEF, RES e nunca dilui!' },
      { value: '+50% Eficiência', label: 'Ruan Mei + Vaga-lume', note: 'Multiplica diretamente a velocidade da quebra e o número final da Super Quebra' },
      { value: '100% DEF Shred', label: 'Dobro de Dano (2,15×)', note: 'Ignorar/Reduzir DEF escala de forma exponencial até o teto rígido de 100%' },
    ],
    blocks: [
      {
        h: 'Super Quebra (Super Break) e a revolução da Exo-Tenacidade (Fugue)',
        p: [
          'Enquanto a barra branca de **Tenacidade** estiver intacta, todo chefe sofre **10% menos dano (`0,9×`)**. Ao zerá-la, unidades como **[[Vaga-lume|#/star-rail/personagens/firefly]]** e **[[Fugue|#/star-rail/personagens/fugue]]** convertem **todos os golpes seguintes** em explosões de **Super Quebra**!',
          'Com **[[Fugue|#/star-rail/personagens/fugue]]**, o arquétipo ganhou a **Exo-Tenacidade (Nuvem Flamejante)**: assim que a Tenacidade original zera, todo inimigo recebe uma **segunda barra de Tenacidade fantasma (`40%` da original)** — permitindo causar um **2º Dano de Quebra Inicial + 2º atraso de ação** enquanto já recebe **100% de Super Quebra** ao mesmo tempo!',
        ],
        table: {
          head: ['Atributo / Buff', 'Afeta Super Quebra?', 'Explicação Prática'],
          rows: [
            ['**Nível `80/80` do Personagem**', '**SIM (`+41,7%` do 70→80!)**', 'Base sobe para `3.767,55` no nível 80 — nunca deixe personagem de Quebra no 70!'],
            ['**Redução de Tenacidade × Eficiência de Quebra%**', '**SIM (Multiplicador direto)**', 'Os `+50%` de [[Ruan Mei|#/star-rail/personagens/ruan-mei]] aumentam a barra quebrada e multiplicam a Super Quebra em `1,5×`!'],
            ['**Múltiplas instâncias de Super Quebra**', '**SIM (Somam juntas!)**', 'A Super Quebra nativa de [[Vaga-lume|#/star-rail/personagens/firefly]] + os `100%` da Nuvem Flamejante de [[Fugue|#/star-rail/personagens/fugue]] disparam **juntas no mesmo golpe**!'],
            ['**Redução de DEF%, Penetração de RES% e Vulnerabilidade**', '**SIM**', '`Cavalaria 4p` (`25% DEF`), [[Fugue|#/star-rail/personagens/fugue]] (`-18% DEF`), [[Ruan Mei|#/star-rail/personagens/ruan-mei]] (`+25% Pen. RES`) e [[Lingsha|#/star-rail/personagens/lingsha]] (`+25% Dano Quebra`)'],
            ['**Dano Elemental%, Taxa Crítica e Dano Crítico**', '**NÃO (`0%`!)**', 'Por isso [[Vaga-lume|#/star-rail/personagens/firefly]] usa Corpo e Esfera de **ATQ%** (convertidos em Quebra pelo Traço!)'],
          ],
        },
      },
      {
        h: 'Os 3 Multiplicadores Nobres: Redução de DEF vs Penetração de RES vs Dano Verdadeiro',
        p: [
          'Em equipes críticas e de Memoespíritos ([[Castorice|#/star-rail/personagens/castorice]], [[Phainon|#/star-rail/personagens/phainon]], [[A Herta|#/star-rail/personagens/the-herta]]), acumular `300%` de ATQ ou Dano% sofre forte diluição. Por isso os suportes mais disputados de Amphoreus entregam os **três multiplicadores raros do fim da equação**:',
        ],
        compare: {
          title: 'Redução / Ignorar DEF (até 100%) vs Dano Verdadeiro (True DMG — Cyrene & Tribbie E1)',
          left: {
            label: 'Redução / Ignorar DEF% (Curva Crescente)',
            badge: 'Pela · Anaxa · Fugue · Cavalaria · Assinaturas',
            points: [
              'É o **único atributo do jogo com retorno crescente**: sair de `0% → 20%` dá `+12,4%` de dano; mas sair de **`80% → 100%` salta de `+77%` para `+115%` (`2,15×` de dano total!)**.',
              '**Teto rígido em `100%`:** qualquer ponto acima de `100%` vale zero.',
            ],
          },
          right: {
            label: 'Dano Verdadeiro (True DMG · Multiplicador Puro)',
            badge: 'Cyrene (+24% Zona!) · Desbravador Recordação · Tribbie E1',
            points: [
              'Após o jogo calcular todo o seu dano final (já com Crítico, DEF, RES e Vulnerabilidade!), o **Dano Verdadeiro replica uma porcentagem exata desse resultado** como um número branco/cristalino adicional que **ignora 100% de qualquer defesa ou mitigação**!',
              'Na Zona de **[[Cyrene|#/star-rail/personagens/cyrene]] (`+24% Dano Verdadeiro` para a equipe inteira!)**, todo golpe de `500.000` gera instantaneamente mais `120.000` reais — inclusive em **Super Quebra e DoT**!',
            ],
          },
          verdict:
            'Combine **Penetração de RES** ([[Tribbie|#/star-rail/personagens/tribbie]] `+24%`, [[Ruan Mei|#/star-rail/personagens/ruan-mei]] `+25%`) + **Vulnerabilidade** ([[Jiaoqiu|#/star-rail/personagens/jiaoqiu]], [[Hyacine|#/star-rail/personagens/hyacine]] S1, [[Tribbie|#/star-rail/personagens/tribbie]]) + **Dano Verdadeiro** ([[Cyrene|#/star-rail/personagens/cyrene]]) para multiplicar diferentes baldes da fórmula ao mesmo tempo!',
        },
      },
      {
        h: 'Dúvidas frequentes sobre Quebra, DEF e Dano Verdadeiro',
        qa: [
          {
            q: 'Em quem devo colocar a Perícia (Oração da Raposa) de Fugue: em Vaga-lume ou em Lingsha?',
            a: 'Depende dos alvos! Contra **chefes sem Fraqueza a Fogo**, colocar a Oração da Raposa em **[[Lingsha|#/star-rail/personagens/lingsha]]** permite que os ataques em área constantes dela e do coelho Fuyuan ignorem `50%` do tipo de Fraqueza de **todos os 5 inimigos** (enquanto [[Vaga-lume|#/star-rail/personagens/firefly]] já implanta Fogo nos alvos principais sozinha!). Contra 1–3 chefes já fracos a Fogo, colocar em [[Vaga-lume|#/star-rail/personagens/firefly]] maximiza os `+30%` de Efeito de Quebra nela.',
          },
          {
            q: 'Como funciona a implantação das 7 Fraquezas de Anaxa?',
            a: '[[Anaxa|#/star-rail/personagens/anaxa]] implanta aleatoriamente as Fraquezas que faltam no inimigo a cada acerto; quando um inimigo atinge **5 ou mais Tipos de Fraqueza**, [[Anaxa|#/star-rail/personagens/anaxa]] dispara uma **Perícia inteira extra de graça (0 SP!)** e ganha `+30% Dano` + `28% DEF ignorada`! Nota importante: implantar uma Fraqueza permite quebrar a Tenacidade com aquele elemento, mas só reduz os `20%` naturais de RES elemental se o kit também tiver redução explícita de RES.',
          },
        ],
        links: [
          { label: 'Ficha completa de Fugue e Vaga-lume', to: '#/star-rail/personagens/fugue', note: 'Veja a rotação completa de Exo-Tenacidade' },
          { label: 'Relíquias, Ornamentos de Amphoreus e Dados Variáveis', to: '#/star-rail/guias/reliquias-e-ornamentos', note: 'Onde farmar cada conjunto com eficiência máxima' },
        ],
      },
    ],
  },
  {
    slug: 'reliquias-e-ornamentos',
    title: 'Relíquias de Caverna, Ornamentos Planares de Amphoreus e Síntese',
    summary: 'Atributos principais dos 6 espaços, vitrine visual dos novos conjuntos de Amphoreus e da Euforia (Deusa Guerreira, Capitão, Portador, Profeta, Árvore Gigante, Arcádia) e como usar Dados Variáveis e Resina dos Desejos.',
    tag: 'Builds',
    minutes: 9,
    source: 'guides/relics-and-planars',
    highlights: [
      { value: '4p + 2p', label: 'Sem Off-Piece', note: 'Os 6 espaços formam exatamente 1 set de Caverna (4) + 1 Planar (2)' },
      { value: '+19,4%', label: 'Corda de Regeneração', note: 'O atributo principal mais raro do jogo (~5,4% de chance no drop!)' },
      { value: 'Arcádia 2p', label: 'Solo ou 5+ Unidades', note: 'Até +36% Dano para Phainon solo no Território ou esquadrões de Memoespíritos!' },
      { value: '180+ VEL', label: 'Árvore Gigante & Deusa', note: 'O combo que transforma Hyacine em curandeira, buffer crítica e Sub-DPS' },
    ],
    blocks: [
      {
        h: 'Os 6 espaços de equipamento por arquétipo (incluindo Território e Euforia)',
        p: [
          'Como Honkai: Star Rail divide seus 6 espaços em **4 Relíquias de Caverna** (`Cabeça`, `Mãos`, `Corpo`, `Pés`) + **2 Ornamentos Planares** (`Esfera`, `Corda`), **não existe espaço livre fora do conjunto (off-piece)**. Confira os atributos principais ideais de cada papel:',
        ],
        table: {
          head: ['Arquétipo', 'Corpo', 'Pés', 'Esfera Planar', 'Corda de Conexão'],
          rows: [
            ['**DPS Crítico / Território** ([[Phainon|#/star-rail/personagens/phainon]], [[Feixiao|#/star-rail/personagens/feixiao]], [[A Herta|#/star-rail/personagens/the-herta]], [[Anaxa|#/star-rail/personagens/anaxa]], [[Acheron|#/star-rail/personagens/acheron]])', 'Taxa Crítica ou Dano Crítico', 'Velocidade (`134+`) ou ATQ%', 'Dano Elemental% ou ATQ%', '**ATQ%** (Phainon usa ATQ%, nunca Energia!)'],
            ['**Recordação / Aura de PV** ([[Castorice|#/star-rail/personagens/castorice]], [[Tribbie|#/star-rail/personagens/tribbie]])', 'Dano Crítico ou Taxa Crítica', '**Vida%** (`< 95 VEL` na Poetisa!)', '**Vida%** ou Dano Quântico%', 'Vida% (Castorice) / **Regen. Energia%** (Tribbie)'],
            ['**Curandeira / Buffer Recordação** ([[Hyacine|#/star-rail/personagens/hyacine]], [[Cyrene|#/star-rail/personagens/cyrene]])', 'Bônus de Cura% (Hyacine) / Dano Crít. ou PV% (Cyrene)', '**Velocidade (`180–200+`)**', 'Vida%', 'Regen. Energia% ou Vida%'],
            ['**Euforia Hipersônica** ([[Yao Guang|#/star-rail/personagens/yao-guang]])', 'Taxa Crítica ou Dano Crítico', '**Velocidade (`160+` para Profeta!)**', 'ATQ% ou Dano Físico%', '**Taxa de Regeneração de Energia%**'],
            ['**Super Quebra / Debuff** ([[Vaga-lume|#/star-rail/personagens/firefly]], [[Fugue|#/star-rail/personagens/fugue]], [[Jiaoqiu|#/star-rail/personagens/jiaoqiu]])', 'ATQ% (Vaga-lume) / **TAE%** (Jiaoqiu/Fugue)', 'Velocidade (`154–160+`)', 'ATQ% / Vida% / Fogo%', 'Efeito de Quebra% ou **Regen. Energia%**'],
          ],
        },
        relics: [
          'Poetisa do Colapso do Luto',
          'Deusa Guerreira do Sol e do Trovão',
          'Capitão Navegante de Ondas',
          'Portador da Reconstrução do Mundo',
          'Profeta de Alcance Distante',
          'Revivendo o Sofrimento de Sacerdos',
          'Árvore Gigante da Reflexão Arrebatadora',
          'Arcádia dos Sonhos Tecidos',
        ],
      },
      {
        h: 'Onde investir Resina Automodeladora, Resina dos Desejos e Dados Variáveis',
        compare: {
          title: 'Síntese Sob Medida (Automodeladora + Desejos) vs Dado Variável (Reroll +15)',
          left: {
            label: 'Resina Automodeladora + Resina dos Desejos',
            badge: 'Destrava peças raras na hora',
            points: [
              '**Resina Automodeladora pura (1 custo):** crie **Cordas de Regeneração de Energia%** em `Lushaka`, `Árvore Gigante`, `Domínio dos Ossos` ou `Amphoreus` (apenas ~5,4% de drop natural!).',
              '**Com Resina dos Desejos (fixando 2 substats):** use em **Esferas de Dano Elemental%/Vida%** ou **Botas de Velocidade** do seu Hypercarry principal.',
            ],
          },
          right: {
            label: 'Dado Variável (Reroll de Substats no +15)',
            badge: 'Salva relíquias naturais de 4 linhas!',
            points: [
              'Use **exclusivamente** em peças de Corpo, Pés, Esfera ou Corda que **nasceram com 4 substats no `+0`** (5 upgrades totais!) e possuem `Taxa Crítica + Dano Crítico + ATQ%/PV%/VEL`, mas rolaram mal.',
              'Você também pode usar itens de bloqueio de substat junto ao Dado para impedir que caia em DEF Plana!',
            ],
          },
          verdict:
            'Feche primeiro os **domínios duplamente eficientes**: `Sacerdos + Erudita`, `Deusa Guerreira + Capitão Navegante` (veste [[Hyacine|#/star-rail/personagens/hyacine]] + [[Phainon|#/star-rail/personagens/phainon]] no mesmo lugar!) e `Cavalaria + O Valente`.',
        },
      },
      {
        h: 'Dúvidas frequentes sobre relíquias e planares',
        qa: [
          {
            q: 'Por que Arcádia dos Sonhos Tecidos funciona ao mesmo tempo para Phainon E para Castorice?',
            a: 'Porque `Arcádia dos Sonhos Tecidos` concede bônus sempre que o número de unidades aliadas em campo **for diferente de 4**! Quando **[[Phainon|#/star-rail/personagens/phainon]]** abre seu Território, os 3 colegas saem do campo e ele fica **sozinho (`1 aliado` = 3 ausentes → `+36% Dano`!)**. Inversamente, numa equipe de Recordação com **[[Castorice|#/star-rail/personagens/castorice]] + [[Hyacine|#/star-rail/personagens/hyacine]] + [[Cyrene|#/star-rail/personagens/cyrene]]**, os Memoespíritos entram como **5ª, 6ª e 7ª unidades em campo**, ativando o mesmo planar pelo lado oposto!',
          },
          {
            q: 'Qual é a meta real de Taxa de Acerto de Efeito (TAE) para Jiaoqiu (140%) e Fugue (67%)?',
            a: '[[Fugue|#/star-rail/personagens/fugue]] tem `100%` de chance base na redução de DEF, então **`67% de TAE`** já garante `100%` de acerto contra chefes de `40% RES` na MoC 12. Já **[[Jiaoqiu|#/star-rail/personagens/jiaoqiu]]** possui um Traço colossal que converte cada `15%` de TAE acima de `80%` em **`+60%` até `+240% de ATQ`** quando atinge **`140% de TAE`** (e garante que Assado Cinzento nunca falhe quando os inimigos agem no turno deles para carregar [[Acheron|#/star-rail/personagens/acheron]]!).',
          },
        ],
        links: [
          { label: 'Catálogo Completo (28 Relíquias/Planares e 35 Cones)', to: '#/star-rail/equipamentos', note: 'Filtre por Caverna, Planar, Caminho e Raridade' },
          { label: 'Os 9 Caminhos (Recordação & Euforia) e Cones de Luz', to: '#/star-rail/guias/cones-de-luz-e-caminhos', note: 'Entenda Memoespíritos, Territórios e Instante Aha' },
        ],
      },
    ],
  },
  {
    slug: 'cones-de-luz-e-caminhos',
    title: 'Cones de Luz, Os 9 Caminhos (Recordação & Euforia), Territórios e Loja da Herta',
    summary: 'Domine todos os 9 Caminhos de Honkai: Star Rail — incluindo Memoespíritos da Recordação, Territórios não sobreponíveis e o novo 9º Caminho A Euforia (Piada, Instante Aha e Mandou Bem) — mais todos os 5 Cones 5★ gratuitos da Loja da Herta.',
    tag: 'Equipamentos',
    minutes: 9,
    source: 'guides/light-cones-and-paths',
    highlights: [
      { value: '9 Caminhos', label: 'Recordação & Euforia', note: 'Os dois novos Caminhos que redefiniram a barra de ação e as Zonas' },
      { value: '1 Território', label: 'Regra de Conflito', note: 'Apenas 1 Território pode existir por vez (nunca junte Castorice + Phainon!)' },
      { value: '5 Cones 5★', label: 'Loja da Herta (S5 Grátis)', note: 'Agora inclui Recordação (Cortinas da Memória) e Euforia (Euforia Repleta)!' },
      { value: '75% / 25%', label: 'Salto de Cone de Luz', note: 'Soft Pity 65 e ~78% de chance real de vir o Cone em destaque!' },
    ],
    blocks: [
      {
        h: 'Os 9 Caminhos: Recordação (Memoespíritos), Territórios e A Euforia (Aha)',
        p: [
          'O **Caminho** define qual Cone de Luz ativa sua passiva no personagem (um Cone de outro Caminho entrega zero passiva!). Nas versões 3.x e 4.x, o Expresso Astral expandiu os 7 Caminhos originais para **9 Caminhos jogáveis**, introduzindo três mecânicas que você precisa conhecer antes de montar equipes:',
        ],
        compare: {
          title: '8º Caminho: A Recordação (Memoespíritos) vs 9º Caminho: A Euforia (Instante Aha)',
          left: {
            label: 'A Recordação (Fuli · Memoespíritos)',
            badge: 'Castorice · Hyacine · Cyrene',
            points: [
              'Invoca um **Memoespírito vivo em campo** (5ª/6ª unidade com PV, Velocidade e Perícias próprias): Pólux ([[Castorice|#/star-rail/personagens/castorice]]), Ica ([[Hyacine|#/star-rail/personagens/hyacine]]) e Demiurgo ([[Cyrene|#/star-rail/personagens/cyrene]]).',
              'Cobre papéis variados: [[Castorice|#/star-rail/personagens/castorice]] é Hypercarry de PV, [[Hyacine|#/star-rail/personagens/hyacine]] é a **melhor curandeira do jogo** e [[Cyrene|#/star-rail/personagens/cyrene]] é amplificadora de **Dano Verdadeiro**!',
            ],
          },
          right: {
            label: 'A Euforia (Aha · Piada & Mandou Bem)',
            badge: 'Yao Guang · 9º Caminho',
            points: [
              'Acumula pontos compartilhados de **Piada (Punchline)** para toda a equipe.',
              'Dispara o **Instante Aha** na barra de ação: uma rodada extra espetacular em que os personagens executam **Perícias da Euforia** sob o estado **Mandou Bem (Certified Banger)**, causando **Dano de Euforia** que escala diretamente com o atributo **Euforia%** e ignora DEF com [[Yao Guang|#/star-rail/personagens/yao-guang]]!',
            ],
          },
          verdict:
            'Atenção à diferença entre **Zonas** e **Territórios**: Zonas (como [[Tribbie|#/star-rail/personagens/tribbie]], [[Ruan Mei|#/star-rail/personagens/ruan-mei]], [[Jiaoqiu|#/star-rail/personagens/jiaoqiu]], [[Cyrene|#/star-rail/personagens/cyrene]] e [[Yao Guang|#/star-rail/personagens/yao-guang]]) **coexistem livremente**; já **Territórios** ([[Castorice|#/star-rail/personagens/castorice]] e [[Phainon|#/star-rail/personagens/phainon]]) são **mutuamente exclusivos (apenas 1 ativo por vez!)**.',
        },
        cones: [
          'Na Queda de um Aeon',
          'Percorrendo o Mar Estelar',
          'Cálculo Incessante',
          'As Cortinas da Memória Nunca Caem',
          'Euforia Repleta de Bênçãos',
          'Dança! Dança! Dança!',
          'Que o Arco-Íris Permaneça no Céu',
          'Assim Arde a Alvorada',
        ],
      },
      {
        h: 'Os 5 Cones 5★ S5 gratuitos da Loja da Herta (e os melhores 4★ do Salão)',
        steps: [
          {
            title: '1. As Cortinas da Memória Nunca Caem (Recordação 5★ · Loja da Herta)',
            text: '`+12% Velocidade` e `+16% Dano` para toda a equipe por 3 turnos após usar a Perícia! É o melhor Cone gratuito para fechar os `180–200 VEL` de **[[Hyacine|#/star-rail/personagens/hyacine]]** e **[[Cyrene|#/star-rail/personagens/cyrene]]**.',
          },
          {
            title: '2. Na Queda de um Aeon & Percorrendo o Mar Estelar (Destruição e Caça 5★)',
            text: '**Na Queda de um Aeon (`+64% ATQ` + `+24% Dano`)** veste [[Phainon|#/star-rail/personagens/phainon]] e [[Vaga-lume|#/star-rail/personagens/firefly]] F2P com excelência; **Mar Estelar (`+16–32% Taxa Crítica`)** veste [[Feixiao|#/star-rail/personagens/feixiao]], [[7 de Março · Caça|#/star-rail/personagens/march-7th-hunt]] e [[Moze|#/star-rail/personagens/moze]].',
          },
          {
            title: '3. Cálculo Incessante & Euforia Repleta de Bênçãos (Erudição e Euforia 5★)',
            text: '**Cálculo Incessante** dá `+52% ATQ` e `+16% VEL` para [[A Herta|#/star-rail/personagens/the-herta]] e [[Anaxa|#/star-rail/personagens/anaxa]]; **Euforia Repleta de Bênçãos** é a opção 5★ S5 gratuita imediata da Loja da Herta para o 9º Caminho (**[[Yao Guang|#/star-rail/personagens/yao-guang]]**)!',
          },
          {
            title: '4. Troca Equivalente, Vitória em um Piscar de Olhos & Dança! Dança! Dança!',
            text: 'No Salão Esquecido, compre **Troca Equivalente S5** (`+16 Energia` por turno de [[Gallagher|#/star-rail/personagens/gallagher]]) e **Vitória em um Piscar de Olhos S5** (`+24% Dano Crítico` + `+16% Dano` na Recordação). E tranque toda cópia de **`Dança! Dança! Dança!`** para [[Tribbie|#/star-rail/personagens/tribbie]]!',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre Cones de Luz',
        qa: [
          {
            q: 'Quais Cones de Luz 5★ de assinatura mudam mecanicamente o personagem (além de números)?',
            a: 'Cinco assinaturas mudam o funcionamento prático da equipe: **1. `Que o Arco-Íris Permaneça no Céu` ([[Hyacine|#/star-rail/personagens/hyacine]])** drena `1% PV` da equipe toda ação (turbina [[Castorice|#/star-rail/personagens/castorice]]!) e aplica `+18% Vulnerabilidade`; **2. `Assim Arde a Alvorada` ([[Phainon|#/star-rail/personagens/phainon]])** concede **`+12 Velocidade Base`**, encurtando o AV do Território; **3. `Ao Longo da Margem Transitória` ([[Acheron|#/star-rail/personagens/acheron]])** dá `+2` cargas por Perícia; **4. `Uma Ascensão Aterrada` ([[Sunday|#/star-rail/personagens/sunday]])** torna Sunday positivo em SP; e **5. `Em Direção ao Inalcançável` ([[A Herta|#/star-rail/personagens/the-herta]])** reembolsa `+1 SP` na Suprema.',
          },
          {
            q: 'Castorice tem boa opção gratuita de Cone de Luz se eu não tiver a assinatura?',
            a: 'Como [[Castorice|#/star-rail/personagens/castorice]] escala `100%` com **Vida Máxima** (ignorando ATQ!), `Vitória em um Piscar de Olhos (S5)` funciona como quebra-galho gratuito pelo Dano Crítico, ou você pode até equipar um Cone 5★ de outro Caminho que tenha **altíssimo PV Base (`1.270 PV`)** caso os stats brutos de PV superem um 4★ de PV baixo — razão pela qual a assinatura dela (`+30% PV`, `30% DEF ignorada` e `+12% avanço`) é um dos saltos verticais mais fortes do jogo!',
          },
        ],
        links: [
          { label: 'Explorar Catálogo de 35 Cones e 28 Relíquias', to: '#/star-rail/equipamentos', note: 'Filtre todos os 9 Caminhos, incluindo Recordação e Euforia' },
          { label: 'Os 6 Grandes Arquétipos de Equipe', to: '#/star-rail/guias/arquetipos-de-equipe', note: 'Esquadrões prontos para abrir no Simulador' },
        ],
      },
    ],
  },
  {
    slug: 'arquetipos-de-equipe',
    title: 'Os 6 Grandes Arquétipos de Equipe de Honkai: Star Rail',
    summary: 'Como construir e pilotar os seis pilares do meta atual: Recordação (Castorice + Hyacine + Cyrene/Tribbie), Território Solo (Phainon), Dupla Erudição (A Herta + Anaxa), Super Quebra (Exo-Tenacidade), Ataque Extra e Debuff/Euforia.',
    tag: 'Equipes',
    minutes: 10,
    source: 'guides/team-archetypes',
    highlights: [
      { value: '6 Pilares', label: 'Meta Amphoreus & Euforia', note: 'Recordação, Território, Dupla Erudição, Super Quebra, FuA e Debuff/Euforia' },
      { value: '1 Sustain', label: 'Regra do Endgame', note: 'Hyacine (Recordação), Aventurine, Lingsha ou Gallagher cobrem o time sozinhos!' },
      { value: 'Slot 1 / 2-3', label: 'Posicionamento Tático', note: 'DPS de ATQ no Slot 1 (Lushaka); Tanque/Robin nos Slots 2–3 para Energia de Blast' },
      { value: '1 Clique', label: 'Carregar no Simulador', note: 'Clique em qualquer esquadrão abaixo para testar SP e AV ao vivo!' },
    ],
    blocks: [
      {
        h: 'Os 6 arquétipos dominantes (clique para abrir no Simulador)',
        p: [
          'Com o **Modo de 3 Esquadrões (Arbitragem de Anomalia)** se juntando à Memória do Caos, Pura Ficção e Sombra Apocalíptica, dominar arquétipos que **não roubam os mesmos suportes uns dos outros** é o segredo de uma conta imbatível:',
        ],
        table: {
          head: ['Arquétipo', 'Quarteto de Referência', 'Modos Onde Domina', 'Motor Principal'],
          rows: [
            [
              '**1. Recordação PV & Memoespíritos**',
              '[[Castorice|#/star-rail/personagens/castorice]] + [[Hyacine|#/star-rail/personagens/hyacine]] + [[Tribbie|#/star-rail/personagens/tribbie]] + [[Cyrene|#/star-rail/personagens/cyrene]] (ou [[Sunday|#/star-rail/personagens/sunday]])',
              'MoC 12, Pura Ficção 4, Sombra Apocalíptica & Arbitragem',
              'Dreno/cura hipersônica de Ica (`200 VEL`) invoca Pólux sem parar sob `+24% Pen. RES` (Tribbie) e `+24% Dano Verdadeiro` (Cyrene)!',
            ],
            [
              '**2. Território Khaslana (Chama Divina)**',
              '[[Phainon|#/star-rail/personagens/phainon]] + [[Sunday|#/star-rail/personagens/sunday]] + [[Cyrene|#/star-rail/personagens/cyrene]] (ou [[Robin|#/star-rail/personagens/robin]] / [[Tingyun|#/star-rail/personagens/tingyun]]) + [[Hyacine|#/star-rail/personagens/hyacine]] (ou Sustainless!)',
              'Memória do Caos, Sombra Apocalíptica & Arbitragem',
              'Suportes alvejam Phainon para encher `12 Chamas Divinas`; ele abre o Território (implantando Físico!) e executa 8 turnos devastadores solo!',
            ],
            [
              '**3. Dupla Erudição & 7 Fraquezas**',
              '[[A Herta|#/star-rail/personagens/the-herta]] + [[Anaxa|#/star-rail/personagens/anaxa]] (ou [[Herta|#/star-rail/personagens/herta]]) + [[Tribbie|#/star-rail/personagens/tribbie]] + [[Lingsha|#/star-rail/personagens/lingsha]] (ou [[Hyacine|#/star-rail/personagens/hyacine]])',
              'Pura Ficção (`40.000 pts` automáticos!) & todos os chefes',
              'Anaxa dá `+50% Dano` para toda a equipe, implanta 7 Fraquezas para Sombra Apocalíptica e carrega 42 marcas de Interpretação!',
            ],
            [
              '**4. Super Quebra + Exo-Tenacidade**',
              '[[Vaga-lume|#/star-rail/personagens/firefly]] + [[Fugue|#/star-rail/personagens/fugue]] + [[Ruan Mei|#/star-rail/personagens/ruan-mei]] + [[Lingsha|#/star-rail/personagens/lingsha]] (ou [[Gallagher|#/star-rail/personagens/gallagher]])',
              'Sombra Apocalíptica & Memória do Caos',
              'Dupla barra de quebra (Exo-Tenacidade), dupla instância de Super Quebra e zero disputa por Sunday/Tribbie/Robin!',
            ],
            [
              '**5. Ataque Extra (FuA) & Euforia**',
              '[[Feixiao|#/star-rail/personagens/feixiao]] + [[7 de Março · Caça|#/star-rail/personagens/march-7th-hunt]] (ou [[Moze|#/star-rail/personagens/moze]] / [[Yao Guang|#/star-rail/personagens/yao-guang]]) + [[Robin|#/star-rail/personagens/robin]] + [[Aventurine|#/star-rail/personagens/aventurine]]',
              'Memória do Caos & Sombra Apocalíptica',
              'Metralhadora de ações fora de turno — ou motor de **Instante Aha** com [[Yao Guang|#/star-rail/personagens/yao-guang]] (`+20% Pen. RES` + Mandou Bem)!',
            ],
            [
              '**6. Debuff (Acheron + Jiaoqiu) & DoT**',
              '[[Acheron|#/star-rail/personagens/acheron]] + [[Jiaoqiu|#/star-rail/personagens/jiaoqiu]] + [[Pela|#/star-rail/personagens/pela]] (ou [[Sunday|#/star-rail/personagens/sunday]] em E2) + [[Aventurine|#/star-rail/personagens/aventurine]]',
              'Memória do Caos & Pura Ficção',
              'O campo Assado Cinzento de Jiaoqiu gera cargas de Sonho Retalhado **toda vez que um inimigo age**, transformando Acheron até em Pura Ficção!',
            ],
          ],
        },
        teams: [
          {
            name: 'Corte dos Herdeiros de Chrysos',
            badge: 'Recordação · PV & True DMG',
            slots: ['castorice', 'hyacine', 'tribbie', 'cyrene'],
            note: 'Quarteto de sinergia máxima de PV: Hyacine e Ica drenam/curam a 200 VEL enquanto Tribbie e Cyrene multiplicam cada sopro do Dragão.',
          },
          {
            name: 'Território de Khaslana',
            badge: '12 Chamas Divinas · -1 VEL',
            slots: ['phainon', 'sunday', 'tingyun', 'gallagher'],
            note: 'Sunday (134 VEL) e Tingyun alvejam Phainon (135 VEL) sem parar para disparar a transformação instantânea de Khaslana no Ciclo 0!',
          },
          {
            name: 'Sociedade de Gênios & Anaxa',
            badge: 'Dupla Erudição · 7 Fraquezas',
            slots: ['the-herta', 'anaxa', 'tribbie', 'lingsha'],
            note: 'Destrói tanto ondas de 5 inimigos em Pura Ficção quanto chefes de alvo único com implante das 7 Fraquezas.',
          },
          {
            name: 'Super Quebra Exo-Tenacidade',
            badge: 'Quebra Dupla · Zero Crítico',
            slots: ['firefly', 'fugue', 'ruan-mei', 'lingsha'],
            note: 'Fugue cria uma segunda barra de Tenacidade para Vaga-lume e Lingsha explodirem duas vezes seguidas!',
          },
        ],
      },
      {
        h: 'A geometria invisível da formação (Slots 1, 2, 3 e 4)',
        compare: {
          title: 'Slots das Pontas (Slot 1 e Slot 4) vs Slots Centrais (Slot 2 e Slot 3)',
          left: {
            label: 'Slot 1 (Esquerda) e Slot 4 (Direita)',
            badge: 'Lushaka & Proteção contra Explosão',
            points: [
              '**Slot 1:** coloque sempre seu **Hypercarry que escala com ATQ** ([[Phainon|#/star-rail/personagens/phainon]], [[A Herta|#/star-rail/personagens/the-herta]], [[Feixiao|#/star-rail/personagens/feixiao]], [[Acheron|#/star-rail/personagens/acheron]]) quando houver um suporte usando `Lushaka, os Mares Submersos` (`+12% ATQ` exclusivo para o Slot 1!).',
              '**Slot 4:** proteja suportes de papel ([[Tingyun|#/star-rail/personagens/tingyun]], [[Pela|#/star-rail/personagens/pela]]) longe dos golpes de 3 alvos.',
            ],
          },
          right: {
            label: 'Slots 2 e 3 (Centro da Formação)',
            badge: 'Fazenda gratuita de Energia e Cargas!',
            points: [
              'Coloque **[[Aventurine|#/star-rail/personagens/aventurine]]** ou **[[Hyacine|#/star-rail/personagens/hyacine]]** no centro: golpes inimigos de Explosão (Blast) acertam 3 unidades (o centro + os 2 vizinhos), gerando `+2` cargas de Aposta Cega para Aventurine, mais Energia para [[Robin|#/star-rail/personagens/robin]] / [[Tribbie|#/star-rail/personagens/tribbie]] e mais perda de PV para [[Castorice|#/star-rail/personagens/castorice]]!',
            ],
          },
          verdict:
            'Pequenos ajustes de slot geram facilmente **1 Suprema extra por luta** sem mudar uma única relíquia!',
        },
      },
      {
        h: 'Dúvidas frequentes sobre montagem de equipes',
        qa: [
          {
            q: 'Por que Phainon às vezes é jogado "sem curandeiro" (Sustainless com 3 suportes)?',
            a: 'Porque no instante em que [[Phainon|#/star-rail/personagens/phainon]] entra no estado **Khaslana**, **os outros 3 aliados são removidos do campo (ficando 100% imunes a qualquer dano inimigo!)**, enquanto o próprio Khaslana ganha Vida colossal, redução de dano e se cura a cada ataque! Se seus 3 suportes (ex.: [[Sunday|#/star-rail/personagens/sunday]] + [[Tingyun|#/star-rail/personagens/tingyun]] + [[Robin|#/star-rail/personagens/robin]] / [[Cyrene|#/star-rail/personagens/cyrene]]) encherem as `12 Chamas Divinas` logo nos primeiros segundos, o chefe morre antes mesmo de tocar nos suportes! Para jogo confortável e automático, [[Hyacine|#/star-rail/personagens/hyacine]], [[Aventurine|#/star-rail/personagens/aventurine]] ou [[Gallagher|#/star-rail/personagens/gallagher]] garantem segurança total.',
          },
          {
            q: 'Por que Hyacine é considerada um personagem de Sustentação mesmo sendo da Recordação (e não da Abundância)?',
            a: 'Na arquitetura moderna de Amphoreus, [[Hyacine|#/star-rail/personagens/hyacine]] pertence ao Caminho da **Recordação** para invocar o Memoespírito **Pequena Ica** e equipar Cones de Recordação — mas o kit inteiro dela entrega **cura contínua reativa, purificação de debuffs em área e `+30% + 600` de Vida Máxima para toda a equipe**, exercendo 100% o papel de única curandeira do esquadrão!',
          },
        ],
        links: [
          { label: 'Testar composições no Simulador de Times e VEL', to: '#/star-rail/times', note: 'Cheque conflitos de Território, SP e sincronia de AV' },
          { label: 'Endgame (MoC, PF, AS e Arbitragem de Anomalia) e Saltos', to: '#/star-rail/guias/endgame-e-saltos', note: 'Como vencer todos os 4 modos de fim de jogo' },
        ],
      },
    ],
  },
  {
    slug: 'endgame-e-saltos',
    title: 'Memória do Caos, Pura Ficção, Sombra Apocalíptica, Arbitragem de Anomalia e Saltos',
    summary: 'Estratégias para os 3 modos rotativos (2.400 Jades por ciclo!) + o novo desafio supremo de 3 esquadrões (Arbitragem de Anomalia), além da matemática dos Saltos, Novaflare e Espíritos Companheiros Dourados.',
    tag: 'Endgame e Gacha',
    minutes: 9,
    source: 'guides/endgame-and-warp',
    highlights: [
      { value: '2.400 Jades', label: 'Trio Rotativo (6 sem.)', note: '800 na Memória do Caos + 800 em Pura Ficção + 800 na Sombra Apocalíptica' },
      { value: '3 Esquadrões', label: 'Arbitragem de Anomalia', note: '3 Cavaleiros sem repetir unidades + Rei em Xeque final para Dados Variáveis!' },
      { value: 'Novaflare', label: 'Buff Oficial de Veteranos', note: 'Sistema oficial que modernizou kits clássicos (como Kafka!) gratuitamente' },
      { value: '75% / 25%', label: 'Salto de Cones de Luz', note: 'Soft Pity 65, Hard Pity 80 e ~78% de chance real no Cone em destaque!' },
    ],
    blocks: [
      {
        h: 'Os 4 desafios endgame: o Trio de Jades + Arbitragem de Anomalia',
        p: [
          'A cada duas semanas, um dos três modos rotativos de Jades Estelares atualiza (**800 Jades** cada = **2.400 Jades** no ciclo completo!). E para contas veteranas que já têm 12 estrelas em todos os três, abre-se o modo pináculo da versão: a **Arbitragem de Anomalia (Anomaly Arbitration)**!',
        ],
        table: {
          head: ['Modo Endgame', 'Equipes Exigidas', 'Meta Principal', 'Segredo de Execução'],
          rows: [
            [
              '**Memória do Caos (MoC · Piso 12)**',
              '**2 esquadrões** (8 unidades)',
              '`>= 20` ciclos restantes (máx. 10 ciclos somados)',
              'Mate o último inimigo da Onda 1 antes de virar o ciclo para ganhar **um Ciclo 0 inteiro novo de `150 AV` na Onda 2**!',
            ],
            [
              '**Pura Ficção (PF · Fase 4)**',
              '**2 esquadrões** (8 unidades)',
              '`60.000` pontos somados (teto `80.000`)',
              'Use dano em área contínuo ([[A Herta|#/star-rail/personagens/the-herta]], [[Tribbie|#/star-rail/personagens/tribbie]], [[Castorice|#/star-rail/personagens/castorice]]); matar os lacaios drena diretamente o PV do Chefe central!',
            ],
            [
              '**Sombra Apocalíptica (AS · Dif. 4)**',
              '**2 esquadrões** (8 unidades)',
              '`6.600` pontos somados de AV restante',
              '**Zere a Tenacidade primeiro!** Quebrar o chefe dobra o dano recebido, limpa debuffs e **enche 100% da Energia e SP da equipe** ([[Anaxa|#/star-rail/personagens/anaxa]], [[Vaga-lume|#/star-rail/personagens/firefly]], [[Phainon|#/star-rail/personagens/phainon]]).',
            ],
            [
              '**Arbitragem de Anomalia (Pináculo)**',
              '**3 esquadrões** nos 3 Cavaleiros → **1 esquadrão** no Rei em Xeque',
              'Vencer os 3 Cavaleiros destrava/enfraquece o Rei em Xeque',
              '**Zero Jades trancadas** (sem FOMO!): premia **Dados Variáveis**, Resina Automodeladora, Poeira Solitária e Molduras de Avatar!',
            ],
          ],
        },
        callouts: [
          {
            kind: 'tip',
            title: 'Como dividir 3 esquadrões para os 3 Cavaleiros da Arbitragem de Anomalia',
            p: [
              'Assim como no Confronto Estígio de Genshin, o segredo é escolher **3 motores que não disputam as mesmas peças**:',
              '**Cavaleiro 1 (PV Recordação):** [[Castorice|#/star-rail/personagens/castorice]] + [[Hyacine|#/star-rail/personagens/hyacine]] + [[Tribbie|#/star-rail/personagens/tribbie]] + [[Cyrene|#/star-rail/personagens/cyrene]] · **Cavaleiro 2 (ATQ / Território):** [[Phainon|#/star-rail/personagens/phainon]] + [[Sunday|#/star-rail/personagens/sunday]] + [[Robin|#/star-rail/personagens/robin]] + [[Aventurine|#/star-rail/personagens/aventurine]] · **Cavaleiro 3 (Super Quebra ou Debuff):** [[Vaga-lume|#/star-rail/personagens/firefly]] + [[Fugue|#/star-rail/personagens/fugue]] + [[Ruan Mei|#/star-rail/personagens/ruan-mei]] + [[Lingsha|#/star-rail/personagens/lingsha]] (ou [[Acheron|#/star-rail/personagens/acheron]] + [[Jiaoqiu|#/star-rail/personagens/jiaoqiu]] + [[Pela|#/star-rail/personagens/pela]] + [[Gallagher|#/star-rail/personagens/gallagher]])!',
            ],
          },
        ],
      },
      {
        h: 'Sistema de Saltos (Warp), Lista Personalizada de 50/50 e Novaflare',
        compare: {
          title: 'Salto de Evento de Personagem (Lista Customizável) vs Salto de Cone de Luz (75/25)',
          left: {
            label: 'Salto de Personagem (5★ Limitado)',
            badge: 'Soft Pity 74 · Hard 90 · ~56,25% Real',
            points: [
              'Taxa base `0,6%`, subindo a partir do **salto 74** (média real de ~77 saltos).',
              'Você pode **personalizar sua lista de 7 personagens do pool de derrota do 50/50** (incluindo veteranos selecionados!).',
              'Cópias `E7+` de qualquer 5★ rendem **Espíritos Companheiros Prateados/Dourados**, trocáveis na loja permanente por 5★ selecionados (como [[Ruan Mei|#/star-rail/personagens/ruan-mei]] ou Luocha!) e Dados Variáveis.',
            ],
          },
          right: {
            label: 'Salto de Cone de Luz + Sistema Novaflare',
            badge: 'Soft Pity 65 · Hard 80 · ~78% Real!',
            points: [
              'O Banner de Cone de Luz tem **pity individual** (sem dividir caminho com outro Cone!) e quase `78%` de chance real de vitória logo no primeiro 5★.',
              '**Aprimoramento de Personagem (Novaflare):** personagens veteranos (como [[Kafka|#/star-rail/personagens/kafka]], Loba Prateada, Blade e Jingliu) receberam **kits remasterizados gratuitos** que você alterna com 1 clique na tela do personagem!',
            ],
          },
          verdict:
            'Garanta primeiro os **amplificadores universais** ([[Tribbie|#/star-rail/personagens/tribbie]], [[Sunday|#/star-rail/personagens/sunday]], [[Robin|#/star-rail/personagens/robin]], [[Cyrene|#/star-rail/personagens/cyrene]], [[Ruan Mei|#/star-rail/personagens/ruan-mei]]) e **sustentadores modernos** ([[Hyacine|#/star-rail/personagens/hyacine]], [[Aventurine|#/star-rail/personagens/aventurine]], [[Lingsha|#/star-rail/personagens/lingsha]]) antes de perseguir Eidolons altos!',
        },
      },
      {
        h: 'Dúvidas frequentes sobre o endgame e Saltos',
        qa: [
          {
            q: 'Preciso vencer os 3 Cavaleiros antes de enfrentar o Rei em Xeque na Arbitragem de Anomalia?',
            a: 'Você tecnicamente pode desafiar o Rei direto no modo extremo, mas **derrotar cada um dos 3 Cavaleiros remove camadas brutais de proteção/buffs do Rei em Xeque** — tornando a vitória sobre os 3 Cavaleiros o caminho padrão para conquistar os Dados Variáveis e a moldura da temporada.',
          },
          {
            q: 'O que comprar todo mês na Loja de Brasas (Troca de Brasas)?',
            a: 'Reserve sempre **`900 Brasas Indelével`** na virada do mês para comprar os **5 Passes Especiais de Star Rail + 5 Passes de Star Rail** com desconto! Nunca deixe zerar seu estoque de Brasas no fim do mês.',
          },
        ],
        links: [
          { label: 'Voltar para o Terminal do Expresso Astral', to: '#/star-rail', note: 'Explore os 9 Caminhos, 7 Elementos e os 26 personagens' },
          { label: 'Abrir Simulador de Times, SP e Velocidade', to: '#/star-rail/times', note: 'Planeje seus 3 esquadrões para o endgame' },
        ],
      },
    ],
  },
]

export const GUIDE_BY_SLUG: Record<string, HsrGuide> = Object.fromEntries(GUIDES.map((g) => [g.slug, g]))
