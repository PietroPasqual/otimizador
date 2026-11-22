/**
 * Guias completos de Arknights: Endfield, escritos em português a partir do site oficial, da Endfield Talos Wiki
 * e dos dados do Endfield Hub, Prydwen e Icy Veins (versão 1.6 — 34 operadores, 16 sets T4 e 72 armas).
 */

import { STARTER_TEAMS, TEAM_PER_ELEMENT } from './teams'

export type GuideShowcase = 'gear-sets' | 'weapon-types'

export interface GuideHighlight {
  value: string
  label: string
  note?: string
}

export interface GuideTable {
  head: string[]
  rows: string[][]
  caption?: string
}

export interface GuideCallout {
  kind: 'tip' | 'warn' | 'example'
  title: string
  body: string[]
  list?: string[]
}

export interface GuideCompareSide {
  label: string
  badge?: string
  points: string[]
}

export interface GuideCompare {
  title?: string
  left: GuideCompareSide
  right: GuideCompareSide
  verdict?: string
}

export interface GuideStep {
  title: string
  text: string
}

export interface GuideQa {
  q: string
  a: string
}

export interface GuideLink {
  label: string
  to: string
  note?: string
}

export interface GuideSection {
  title: string
  body: string[]
  list?: string[]
  table?: GuideTable
  compare?: GuideCompare
  steps?: GuideStep[]
  callouts?: GuideCallout[]
  /** vitrine visual renderizada no fim da seção (sets T4 com peças ou categorias de arma) */
  showcase?: GuideShowcase
  /** times (pelo nome) mostrados no fim da seção */
  teams?: string[]
  qa?: GuideQa[]
  links?: GuideLink[]
}

export interface Guide {
  slug: string
  title: string
  lead: string
  /** categoria curta exibida no selo do guia */
  tag: string
  /** tempo estimado de leitura em minutos */
  minutes: number
  /** números-chave destacados no topo do guia */
  highlights: GuideHighlight[]
  sections: GuideSection[]
}

export const GUIDES: Guide[] = [
  {
    slug: 'primeiros-passos',
    title: 'Primeiros passos em Talos-II',
    lead: 'O ciclo das 4 habilidades, SP compartilhado, as 6 classes, posturas de atributo, qual skill priorizar em cada perfil de operador e quais gratuitos/4★ seguem no topo da versão 1.6.',
    tag: 'Básico',
    minutes: 11,
    highlights: [
      { value: '4 ops', label: 'Esquadrão em campo', note: '1 controlado na Posição 01 + 3 aliados ativos' },
      { value: '100 SP', label: 'Custo padrão de skill', note: 'Barra única dividida pelos 4 operadores' },
      { value: '3 + 1', label: 'Regra de equipamento', note: 'Bônus fecha com 3 peças + 1 peça avulsa' },
      { value: 'v1.6', label: 'Elenco catalogado', note: '34 operadores, 16 sets T4 e 72 armas' },
    ],
    sections: [
      {
        title: 'O jogo e o ciclo das quatro habilidades',
        body: [
          'Arknights: Endfield (lançado em **22/01/2026** para PC, PS5, iOS e Android; atualizado aqui para a **versão 1.6**) une **combate de ação em esquadrão de 4** com a **fábrica AIC**, onde você forja equipamentos T4 de stats fixos sem depender de sorte cega em substats.',
          'Em luta, todo operador tem o mesmo esqueleto de **4 habilidades** — mas a engrenagem só gira liso quando você conecta o **Final Strike** aos combos gratuitos:',
        ],
        steps: [
          {
            title: 'Ataque Básico → Final Strike (gera SP e liga combos)',
            text: 'Fechar a sequência básica dispara o **Final Strike**, que devolve SP e é o gatilho direto dos combos de [[Laevatain|#/endfield/operadores/laevatain]], [[Perlica|#/endfield/operadores/perlica]], [[Ardelia|#/endfield/operadores/ardelia]], [[Avywenna|#/endfield/operadores/avywenna]], [[Yvonne|#/endfield/operadores/yvonne]] e [[Zhuang Fangyi|#/endfield/operadores/zhuang-fangyi]].',
          },
          {
            title: 'Habilidade de Batalha (consome a barra compartilhada de SP)',
            text: 'Quase todas custam **100 SP** (com exceções preciosas como [[Mi Fu|#/endfield/operadores/mi-fu]] alternando 100→50 SP e [[Si|#/endfield/operadores/si]] caindo para 15 SP). Aplica Infusões, Vulnerável, curas e carrega a Ultimate.',
          },
          {
            title: 'Habilidade Combo (0 SP · depende de gatilho real)',
            text: 'Não gasta SP: acende na tela quando o gatilho do operador acontece (Final Strike, reação Arts, Vulnerável, Crush/Breach ou dano sofrido) e entra em recarga depois de usada.',
          },
          {
            title: 'Ultimate (carregada por Energia)',
            text: 'Alimenta picos de burst ([[Laevatain|#/endfield/operadores/laevatain]], [[Last Rite|#/endfield/operadores/last-rite]], [[Yvonne|#/endfield/operadores/yvonne]]) ou mantém buffs de equipe e SP ([[Si|#/endfield/operadores/si]], [[Liino|#/endfield/operadores/liino]], [[Pogranichnik|#/endfield/operadores/pogranichnik]], [[Xaihi|#/endfield/operadores/xaihi]]).',
          },
        ],
      },
      {
        title: 'SP compartilhado, classes e ordem real para subir habilidades',
        body: [
          'Porque **os 4 operadores dividem a mesma barra de SP**, quase todo time forte leva uma **Vanguarda** ([[Pogranichnik|#/endfield/operadores/pogranichnik]], [[Camille|#/endfield/operadores/camille]], [[Akekuri|#/endfield/operadores/akekuri]], [[Alesh|#/endfield/operadores/alesh]], [[Arclight|#/endfield/operadores/arclight]]) vestindo **Frontiers 3p (+16% de dano ao esquadrão ao recuperar SP)** — ou [[Liino|#/endfield/operadores/liino]], que devolve SP quando colegas usam habilidades.',
          'Outro erro frequente no começo é subir as 4 habilidades por igual. Nos dados da versão 1.6, **a prioridade nº 1 muda radicalmente de operador para operador**:',
        ],
        table: {
          head: ['Habilidade nº 1 a maximizar', 'Operadores que priorizam essa skill primeiro', 'Por quê'],
          rows: [
            ['**Ultimate primeiro**', '[[Laevatain|#/endfield/operadores/laevatain]], [[Yvonne|#/endfield/operadores/yvonne]], [[Rossi|#/endfield/operadores/rossi]], [[Si|#/endfield/operadores/si]], [[Arcane|#/endfield/operadores/arcane]], [[Gilberta|#/endfield/operadores/gilberta]], [[Pogranichnik|#/endfield/operadores/pogranichnik]], [[Liino|#/endfield/operadores/liino]], [[Xaihi|#/endfield/operadores/xaihi]], [[Akekuri|#/endfield/operadores/akekuri]]', 'A janela principal de dano, Amp, Corrosão, SP ou redução de recarga mora dentro da Ultimate.'],
            ['**Habilidade de Batalha primeiro**', '[[Argent Flow|#/endfield/operadores/argent-flow]], [[Zhuang Fangyi|#/endfield/operadores/zhuang-fangyi]], [[Typhoeus|#/endfield/operadores/typhoeus]], [[Tangtang|#/endfield/operadores/tangtang]], [[Avywenna|#/endfield/operadores/avywenna]], [[Ardelia|#/endfield/operadores/ardelia]], [[Lifeng|#/endfield/operadores/lifeng]], [[Antal|#/endfield/operadores/antal]]', 'O coração do kit (ex.: *Bolt Rush* 700% do Argent Flow, *Dolly Rush* da Ardelia, consumo de Eletrificação/Natureza) vem da Habilidade de Batalha.'],
            ['**Ataque Básico primeiro**', '[[Last Rite|#/endfield/operadores/last-rite]], [[Mi Fu|#/endfield/operadores/mi-fu]], [[Da Pan|#/endfield/operadores/da-pan]], [[Wulfgard|#/endfield/operadores/wulfgard]], [[Perlica|#/endfield/operadores/perlica]], [[Alesh|#/endfield/operadores/alesh]], [[Arclight|#/endfield/operadores/arclight]], [[Snowshine|#/endfield/operadores/snowshine]]', 'Grande parcela do dano contínuo ou do fluxo de golpes em campo sai da cadência básica e Final Strikes.'],
            ['**Habilidade Combo primeiro**', '[[Endministrator|#/endfield/operadores/endministrator]], [[Camille|#/endfield/operadores/camille]], [[Estella|#/endfield/operadores/estella]], [[Fluorite|#/endfield/operadores/fluorite]]', 'O maior multiplicador de explosão, SP ou preparo elemental dispara de graça no gatilho de combo!'],
          ],
        },
        compare: {
          title: 'Caso emblemático de atributos: Arcane (postura INT vs postura WILL)',
          left: {
            label: 'Intelecto ≥ Vontade (DPS de Corrosão)',
            badge: 'Hot Work 3 + Tide Surge 1',
            points: [
              'Na ficha base da [[Arcane|#/endfield/operadores/arcane]], INT (176) já supera VON (121).',
              '*Jadecrushing Grid* aplica Natureza e *Weapon Honing* prolonga a **Corrosão**, ligando **Hot Work (+50% Natureza)** sozinha.',
              'Brilha em **Corrosion Arcana** e **Dawnstar Corrosion**.',
            ],
          },
          right: {
            label: 'Vontade > Intelecto (Suporte de Controle)',
            badge: 'Eternal Xiranite 4p',
            points: [
              'Troque a 4ª peça e a arma/foco para empurrar **Vontade acima de Intelecto**.',
              '*Yinglung Stance IV* passa a **agrupar, prender, espalhar infusões** e aplicar **Suscetibilidade Arts**.',
              'Postura obrigatória no time **Winter Hunt** ao lado de [[Typhoeus|#/endfield/operadores/typhoeus]]!',
            ],
          },
          verdict: 'Nunca divida Intelecto e Vontade meio a meio na [[Arcane|#/endfield/operadores/arcane]]: decida a postura antes de forjar o set T4.',
        },
      },
      {
        title: 'As 6 classes e os operadores gratuitos/4★/5★ de maior retorno',
        body: [
          'A classe resume o papel, mas quem decide a sinergia são **elemento + gatilho de combo + multiplicador**. Vários operadores gratuitos, 4★ e 5★ são titulares até nos times mais caros da versão 1.6:',
        ],
        table: {
          head: ['Operador', 'Raridade / Classe', 'Por que investir desde o dia 1 sem desperdício'],
          rows: [
            ['[[Endministrator|#/endfield/operadores/endministrator]]', '6★ gratuito · Guarda (Físico)', 'Titular em **Physical Steamroller**, **Ice Crusher** (Shatter) e até no time 6★ **Sundered Crush** (detona *Sunderization* de [[Argent Flow|#/endfield/operadores/argent-flow]]!).'],
            ['[[Ardelia|#/endfield/operadores/ardelia]]', '6★ acessível · Suporte (Natureza)', 'Cura em movimento + Corrosão + **Suscetibilidade Física e Arts juntas** + ativa **Eternal Xiranite (+16% dano)**.'],
            ['[[Perlica|#/endfield/operadores/perlica]]', '5★ · Conjurador (Elétrico)', 'Principal aplicadora de Infusão Elétrica do jogo — presente em **Standard Electric**, **Starry Flow Electric** e **Dawnstar Authority**!'],
            ['[[Antal|#/endfield/operadores/antal]]', '4★ · Suporte (Elétrico)', 'Aplica **Suscetibilidade Elétrica**, **Amp de Calor** e **copia Infusão Elétrica** para turbinar *Bolt Rush* do [[Argent Flow|#/endfield/operadores/argent-flow]].'],
            ['[[Akekuri|#/endfield/operadores/akekuri]]', '4★ · Vanguarda (Calor)', 'Bateria de SP barata com **Frontiers 3p** que segura times de [[Laevatain|#/endfield/operadores/laevatain]] e [[Avywenna|#/endfield/operadores/avywenna]] até você puxar [[Camille|#/endfield/operadores/camille]].'],
            ['[[Chen Qianyu|#/endfield/operadores/chen-qianyu]]', '5★ · Guarda (Físico)', 'Aplica Lift/Vulnerável e Stagger rápido com **Swordmancer 3 + Æthertech 1**; entra em quase todo time Físico.'],
            ['[[Xaihi|#/endfield/operadores/xaihi]] / [[Wulfgard|#/endfield/operadores/wulfgard]]', '5★ · Suporte / Conjurador', '[[Xaihi|#/endfield/operadores/xaihi]] entrega cura + **Amp Crio/Natureza** (titular em **Winter Hunt** e **Ink Lung Cryo**); [[Wulfgard|#/endfield/operadores/wulfgard]] é o melhor aplicador de Calor para [[Laevatain|#/endfield/operadores/laevatain]].'],
            ['[[Purrchena|#/endfield/operadores/purrchena]] / [[Alesh|#/endfield/operadores/alesh]] / [[Estella|#/endfield/operadores/estella]]', '5★ / 4★ · Defesa / Vang. / Guarda', '[[Purrchena|#/endfield/operadores/purrchena]] (gratuita v1.5) dá *Protection* + Infusão de Natureza; [[Alesh|#/endfield/operadores/alesh]] + [[Estella|#/endfield/operadores/estella]] fecham o núcleo gratuito de **Ice Crusher**.'],
          ],
        },
      },
      {
        title: 'Roteiro de progressão: o que subir primeiro sem queimar recursos',
        body: [
          'Em vez de tentar evoluir 12 operadores e 6 fábricas ao mesmo tempo, siga esta ordem exata — ela corta semanas de farm desperdiçado na versão 1.6:',
        ],
        steps: [
          {
            title: '1º · Feche 1 quarteto coeso (1 Carry + 1 Aplicador + 1 Vanguarda/SP + 1 Suporte/Defesa)',
            text: 'Use um dos trios gratuitos/acessíveis (**Physical Steamroller**, **Ice Crusher** ou **Standard Electric**) antes de espalhar XP para reservas. O carry na **Posição 01** recebe prioridade absoluta de nível e promoção.',
          },
          {
            title: '2º · Suba apenas a habilidade nº 1 e nº 2 de cada operador antes de tocar nas demais',
            text: 'Consulte a tabela acima: em [[Laevatain|#/endfield/operadores/laevatain]], [[Rossi|#/endfield/operadores/rossi]] e [[Pogranichnik|#/endfield/operadores/pogranichnik]] maximize a **Ultimate** primeiro; em [[Argent Flow|#/endfield/operadores/argent-flow]] e [[Ardelia|#/endfield/operadores/ardelia]], a **Habilidade de Batalha**; em [[Endministrator|#/endfield/operadores/endministrator]] e [[Camille|#/endfield/operadores/camille]], a **Habilidade Combo**.',
          },
          {
            title: '3º · Na AIC, forje primeiro Eternal Xiranite e Frontiers (cobrem 18 operadores!)',
            text: 'Antes de perseguir sets nichados, produza **Eternal Xiranite 3p** (suportes) e **Frontiers 3p** (vanguardas): esses dois conjuntos sozinhos vestem 13 operadores como set principal (18 somando peças avulsas) e podem rodar entre times.',
          },
          {
            title: '4º · Deixe o Artificing e o farm pesado de Essências por último',
            text: 'Só invista **Artificing** em peças T4 que não serão trocadas e só grave **Essências** de nível alto em armas 6★ ou 5★ compartilháveis (*Never Rest*, *Thunderberge*, *Thermite Cutter*, *JET*, *Clannibal*).',
          },
        ],
        qa: [
          {
            q: 'Vale subir 4★ como Akekuri, Antal, Estella e Fluorite mesmo tendo alguns 6★?',
            a: '**Sim!** Endfield premia cobertura de função (SP, cópia de infusão, Suscetibilidade, gatilho de combo). [[Antal|#/endfield/operadores/antal]] e [[Perlica|#/endfield/operadores/perlica]] seguem titulares ao lado de 6★ limitados como [[Argent Flow|#/endfield/operadores/argent-flow]] e [[Zhuang Fangyi|#/endfield/operadores/zhuang-fangyi]]; [[Fluorite|#/endfield/operadores/fluorite]] entrega 3 acúmulos de Natureza por rotação para [[Typhoeus|#/endfield/operadores/typhoeus]] quando falta [[Arcane|#/endfield/operadores/arcane]].',
          },
          {
            q: 'Posso jogar só com um elemento (ex.: time inteiro de Calor ou Físico) o jogo todo?',
            a: 'Para a história principal e o começo do endgame, um time só já resolve — mas os desafios rotativos pedem cobertura contra resistências e mecânicas de Stagger/Arts. O caminho mais econômico é manter **1 núcleo Físico** (em volta do [[Endministrator|#/endfield/operadores/endministrator]] gratuito) e **1 núcleo Arts** (Elétrico, Calor, Crio ou Natureza conforme seus primeiros 6★).',
          },
        ],
        links: [
          { label: 'Elementos, reações Arts e sistema Físico', to: '#/endfield/guias/elementos-e-reacoes', note: 'Arts Burst, Lv. 1–4, Crush/Breach/Shatter e multiplicadores' },
          { label: 'Explorar fichas dos 34 operadores', to: '#/endfield/operadores', note: 'Builds 3+1, armas, prioridade de skills e rotação de cada um' },
          { label: 'Equipamentos T4, regra 3+1 e AIC', to: '#/endfield/guias/equipamentos-e-artificing', note: 'Por que Eternal Xiranite e Frontiers são prioridade na fábrica' },
        ],
      },
    ],
  },

  {
    slug: 'elementos-e-reacoes',
    title: 'Elementos, infusões, reações Arts e sistema Físico',
    lead: 'Arts Burst vs Reação Arts (Lv. 1–4), por que a ordem de entrada decide a reação, toda a cadeia Física (Lift, Knock Down, Crush, Breach, Shatter) e as 6 famílias independentes de multiplicadores.',
    tag: 'Combate',
    minutes: 12,
    highlights: [
      { value: 'Até 4', label: 'Pilhas de Infusão / Vuln.', note: 'Mais pilhas consumidas = reação Lv. 1 a Lv. 4' },
      { value: 'Último', label: 'Define a reação Arts', note: 'A + B gera SEMPRE a reação do elemento B' },
      { value: '+50%', label: 'Bônus Hot Work / Pulser', note: 'Ativa por 10 s ao disparar a reação certa' },
      { value: '6 eixos', label: 'Multiplicadores distintos', note: 'Suscetibilidade, Amp, Breach, Corrosão, Link, AI' },
    ],
    sections: [
      {
        title: 'Arts Burst (mesmo elemento) vs Reação Arts (elemento diferente)',
        body: [
          'Os quatro elementos Arts (**Calor, Crio, Elétrico e Natureza**) operam sobre o mesmo sistema de **pilhas de Infusão (0 a 4)** no inimigo — e misturar elementos sem intenção é o jeito mais fácil de sabotar o próprio DPS:',
        ],
        compare: {
          title: 'Mesmo elemento vs Elemento diferente sobre uma Infusão',
          left: {
            label: 'Mesmo elemento → Arts Burst',
            badge: 'Mantém e empilha (até 4)',
            points: [
              '1º acerto deixa 1 Infusão; 2º acerto em diante do **mesmo elemento** detona **Arts Burst** imediato e sobe a pilha até 4.',
              'Alimenta sets como **Deep Rampart** (Nature/Cryo Burst → +48 Arts Intensity) e **Tide Surge** (2+ Infusões → +35% Dano Arts).',
              'Essencial para carries que **consomem pilhas puras**: [[Last Rite|#/endfield/operadores/last-rite]] (3 Crio), [[Laevatain|#/endfield/operadores/laevatain]] (Calor → *Melting Flame*), [[Typhoeus|#/endfield/operadores/typhoeus]] (Natureza → *Sign*).',
            ],
          },
          right: {
            label: 'Outro elemento Arts → Reação (Lv. 1–4)',
            badge: 'Consome TODAS as pilhas',
            points: [
              'Zera todas as Infusões presentes e aplica a reação do **elemento que entrou por último**.',
              'O nível da reação (**Lv. 1 a Lv. 4**) cresce com o total de pilhas consumidas.',
              'Essencial para **Hot Work** (+50% Calor/Natureza), **Pulser Labs** (+50% Elétrico/Crio), **Xiranflow** (até +45%) e carries como [[Zhuang Fangyi|#/endfield/operadores/zhuang-fangyi]], [[Argent Flow|#/endfield/operadores/argent-flow]] e [[Arcane|#/endfield/operadores/arcane]] INT.',
            ],
          },
          verdict: 'Nunca coloque um aplicador aleatório de outro elemento Arts batendo antes de [[Last Rite|#/endfield/operadores/last-rite]] ou [[Typhoeus|#/endfield/operadores/typhoeus]] gastarem suas pilhas — você apaga o recurso deles numa reação errada!',
        },
      },
      {
        title: 'As quatro reações Arts: matriz de ativação e sets ligados',
        body: [
          'Regra absoluta: **o elemento que acerta POR ÚLTIMO escolhe a reação**. Empilhar 3–4 Infusões antes do detonador produz uma reação de nível 3–4 muito mais lucrativa (como *Bolt Rush* do [[Argent Flow|#/endfield/operadores/argent-flow]] consumindo as Infusões de [[Perlica|#/endfield/operadores/perlica]] + [[Antal|#/endfield/operadores/antal]]):',
        ],
        table: {
          head: ['Detonador (entra por último)', 'Reação gerada', 'Efeito no inimigo', 'Sets T4 ligados', 'Carries & preparadores'],
          rows: [
            ['**Calor** sobre outro Arts', '**Combustão**', 'Dano contínuo de Calor ao longo do tempo.', '**Hot Work** (+50% Calor / 10 s)', '[[Laevatain|#/endfield/operadores/laevatain]] (*Seethe*), [[Wulfgard|#/endfield/operadores/wulfgard]], [[Si|#/endfield/operadores/si]] (Pos. 01 Calor)'],
            ['**Crio** sobre outro Arts', '**Solidificação**', 'Imobiliza alvos comuns; abre janela para **Shatter** com golpe Físico.', '**Pulser Labs** (+50% Crio / 10 s)', '[[Yvonne|#/endfield/operadores/yvonne]], [[Snowshine|#/endfield/operadores/snowshine]], [[Alesh|#/endfield/operadores/alesh]], [[Estella|#/endfield/operadores/estella]], [[Last Rite|#/endfield/operadores/last-rite]]'],
            ['**Elétrico** sobre outro Arts', '**Eletrificação**', 'Aumenta dano Arts sofrido (e **todo dano**, inclusive Físico, via talento de [[Argent Flow|#/endfield/operadores/argent-flow]]!).', '**Pulser Labs** (+50% Elétrico) · **Xiranflow**', '[[Zhuang Fangyi|#/endfield/operadores/zhuang-fangyi]], [[Argent Flow|#/endfield/operadores/argent-flow]], [[Perlica|#/endfield/operadores/perlica]], [[Arclight|#/endfield/operadores/arclight]], [[Avywenna|#/endfield/operadores/avywenna]]'],
            ['**Natureza** sobre outro Arts', '**Corrosão**', 'Reduz progressivamente a **resistência elemental** do alvo para todo o time.', '**Hot Work** (+50% Natureza) · **Xiranflow**', '[[Arcane|#/endfield/operadores/arcane]] (INT), [[Ardelia|#/endfield/operadores/ardelia]] (*Dolly Rush*), [[Typhoeus|#/endfield/operadores/typhoeus]]'],
          ],
        },
        callouts: [
          {
            kind: 'example',
            title: 'Na prática: por que a ordem Xaihi → Arcane gera Corrosão (e o inverso falha)',
            body: [
              'No time **Corrosion Arcana** ([[Arcane|#/endfield/operadores/arcane]] + [[Tangtang|#/endfield/operadores/tangtang]] + [[Gilberta|#/endfield/operadores/gilberta]] + [[Xaihi|#/endfield/operadores/xaihi]]): [[Xaihi|#/endfield/operadores/xaihi]] aplica **Crio primeiro**, e só depois [[Arcane|#/endfield/operadores/arcane]] (postura INT) solta *Jadecrushing Grid* (**Natureza por último**) → nasce **Corrosão**, ligando **Hot Work (+50% Natureza)**! Se Xaihi bater depois da Arcane, nasce *Solidificação* e o Hot Work nem ativa.',
            ],
          },
        ],
      },
      {
        title: 'O sistema Físico: Vulnerável (1–4), Status Físicos e Shatter',
        body: [
          'Operadores **Físicos** não criam Infusões Arts — eles constroem até **4 acúmulos de Vulnerável** com golpes preparadores e detonam todas as marcas de uma vez com finalizadores (**Crush** ou **Breach**), ou quebram gelo com **Shatter**:',
        ],
        table: {
          head: ['Status Físico', 'Ação sobre Vulnerável', 'Efeito prático', 'Operadores-chave'],
          rows: [
            ['**Lift**', '**+1 acúmulo** (até 4)', 'Ergue alvos leves no ar e enche pilhas rápido.', '[[Chen Qianyu|#/endfield/operadores/chen-qianyu]], [[Mi Fu|#/endfield/operadores/mi-fu]], [[Estella|#/endfield/operadores/estella]], [[Gilberta|#/endfield/operadores/gilberta]] (combo), [[Argent Flow|#/endfield/operadores/argent-flow]] (básico)'],
            ['**Knock Down**', '**+1 acúmulo** (até 4)', 'Derruba e quebra a barra branca de **Stagger**.', '[[Ember|#/endfield/operadores/ember]], [[Lifeng|#/endfield/operadores/lifeng]], [[Da Pan|#/endfield/operadores/da-pan]]'],
            ['**Crush**', '**Consome todos**', 'Golpe explosivo escalando com o nº de pilhas gastas — e **detona Sunderization** do [[Argent Flow|#/endfield/operadores/argent-flow]]!', '[[Endministrator|#/endfield/operadores/endministrator]], [[Da Pan|#/endfield/operadores/da-pan]], [[Mi Fu|#/endfield/operadores/mi-fu]]'],
            ['**Breach**', '**Consome todos**', 'Aplica o debuff **Breach** (multiplicador próprio de dano Físico sofrido).', '[[Pogranichnik|#/endfield/operadores/pogranichnik]]'],
            ['**Shatter**', 'Status Físico em alvo **Solidificado**', 'Estilhaça o gelo com dano massivo — motor do time gratuito **Ice Crusher**.', '[[Endministrator|#/endfield/operadores/endministrator]] / [[Chen Qianyu|#/endfield/operadores/chen-qianyu]] + [[Alesh|#/endfield/operadores/alesh]] / [[Estella|#/endfield/operadores/estella]]'],
          ],
          caption: 'Exceção híbrida da v1.1+: [[Rossi|#/endfield/operadores/rossi]] converte Infusões Arts em acúmulos de Vulnerável Físico, criando times híbridos como **Sin & Crush** e **Rossi Hybrid**.',
        },
      },
      {
        title: 'As 6 famílias independentes de multiplicadores',
        body: [
          'Os maiores saltos de DPS em Endfield vêm de **cruzar famílias distintas** em vez de empilhar dois buffs do mesmo tipo:',
        ],
        table: {
          head: ['Família', 'Como multiplica o dano', 'Principais fontes na versão 1.6'],
          rows: [
            ['**Suscetibilidade**', 'Debuff no alvo (+dano recebido do tipo indicado).', '[[Ardelia|#/endfield/operadores/ardelia]] (Físico + Arts), [[Antal|#/endfield/operadores/antal]] (Elétrico), [[Camille|#/endfield/operadores/camille]] (Calor), [[Lifeng|#/endfield/operadores/lifeng]] (Físico), [[Gilberta|#/endfield/operadores/gilberta]] (Arts), [[Estella|#/endfield/operadores/estella]], [[Avywenna|#/endfield/operadores/avywenna]]'],
            ['**Amp**', 'Buff nos aliados (+dano elemental causado).', '[[Xaihi|#/endfield/operadores/xaihi]] (Crio/Natureza), [[Antal|#/endfield/operadores/antal]] (Calor), [[Liino|#/endfield/operadores/liino]] (Ult), [[Si|#/endfield/operadores/si]] (Ult de Calor/Crio)'],
            ['**Breach / Corrosão**', 'Eixo separado de queda de defesa Física (**Breach**) ou resistência elemental (**Corrosão**).', '[[Pogranichnik|#/endfield/operadores/pogranichnik]] (Breach) · [[Ardelia|#/endfield/operadores/ardelia]] / [[Arcane|#/endfield/operadores/arcane]] (Corrosão)'],
            ['**Link**', 'Amplifica diretamente a próxima Habilidade de Batalha ou Ultimate.', '[[Camille|#/endfield/operadores/camille]] e habilidades específicas de combo'],
            ['**Arts Intensity**', 'Multiplica dano de Arts Burst, reações Arts e explosões como *Sunderization*.', 'Sets **Hot Work** (+30), **Pulser Labs** (+30), **Deep Rampart** (+48), [[Argent Flow|#/endfield/operadores/argent-flow]] (+45 ao time) e armas de AI (+62 / +78)'],
            ['**Weaken / Protection**', 'Camada defensiva (corta dano do chefe / reduz dano recebido pelo time).', '[[Camille|#/endfield/operadores/camille]] (Weaken), [[Purrchena|#/endfield/operadores/purrchena]] (Protection), **LYNX 3p** (−15% a −30% após cura)'],
          ],
        },
        qa: [
          {
            q: 'Por que Argent Flow (Elétrico) lidera times Físicos como Sundered Crush e Gravity Sunder?',
            a: 'Por duas sinergias únicas do kit dele: (1) os ataques básicos dele aplicam **Lift (Vulnerável Físico)**, ativando o combo *Stars Shifted*; e (2) o talento *Zenith of Voltmancy* faz a **Eletrificação aplicada por Bolt Rush aumentar TODO o dano que o alvo sofre — inclusive Físico!** — enquanto qualquer **Crush** de [[Endministrator|#/endfield/operadores/endministrator]], [[Mi Fu|#/endfield/operadores/mi-fu]] ou [[Da Pan|#/endfield/operadores/da-pan]] detona os acúmulos de *Sunderization* dele em explosão Elétrica!',
          },
        ],
        links: [
          { label: 'Combate, combos e 4 rotações passo a passo', to: '#/endfield/guias/combate-e-rotacao', note: 'Veja essas reações encadeadas em lutas reais' },
          { label: 'Testar reações no Simulador de Times', to: '#/endfield/times', note: 'O simulador calcula automaticamente as reações do seu quarteto' },
        ],
      },
    ],
  },

  {
    slug: 'combate-e-rotacao',
    title: 'Combate, combos, Stagger e execução de rotações',
    lead: 'Como proteger o Final Strike, explorar Stagger Nodes, alinhar a Posição 01 (especialmente com Si), aproveitar descontos de SP e executar 4 rotações reais passo a passo.',
    tag: 'Combate',
    minutes: 11,
    highlights: [
      { value: 'Final Strike', label: 'Chave da rotação', note: 'Devolve SP e acende a maioria dos combos' },
      { value: 'Pos. 01', label: 'Líder em campo', note: 'Define o elemento de Si e quem fecha básicos' },
      { value: '15 / 50 SP', label: 'Exceções de custo', note: 'Si (15 SP) e Mi Fu (50 SP) quebram o teto de 100' },
      { value: '0 SP', label: 'Habilidade Combo', note: 'CDR (+15% Frontiers/Qingbo) dobra frequência' },
    ],
    sections: [
      {
        title: 'Final Strike, Stagger Nodes e janela de Finisher',
        body: [
          'Duas barras governam o ritmo contra chefes: a **barra de SP** e a **barra branca de Stagger**. Deixar o **Final Strike** conectar no fim do combo básico é obrigatório — cancelar um décimo de segundo antes para esquivar ou apertar skill corta seu retorno de SP e impede o combo dos colegas de acender.',
          'Ao encher a barra branca de Stagger, o chefe cai paralisado na janela de **Finisher** com dano ampliado — guarde Ultimates caras ([[Laevatain|#/endfield/operadores/laevatain]], [[Yvonne|#/endfield/operadores/yvonne]], [[Last Rite|#/endfield/operadores/last-rite]], [[Mi Fu|#/endfield/operadores/mi-fu]], [[Endministrator|#/endfield/operadores/endministrator]]) para esse momento. Chefes de elite também exibem **Stagger Nodes** intermediários que já interrompem ataques e acionam passivas como *Flash and Dash* da [[Akekuri|#/endfield/operadores/akekuri]].',
        ],
      },
      {
        title: 'Os quatro tipos de gatilho de combo e quem os dispara',
        body: [
          'Sempre cheque na ficha do operador qual é o **gatilho exato** do combo dele — um operador cujo gatilho nunca acontece na composição joga com 1 habilidade a menos:',
        ],
        table: {
          head: ['Gatilho de combo', 'O que precisa acontecer em campo', 'Operadores que dependem dele'],
          rows: [
            ['**Final Strike ou Combo aliado**', 'O líder fecha o básico (ou outro membro acerta um combo).', '[[Ardelia|#/endfield/operadores/ardelia]] *(alvo sem outra infusão!)*, [[Laevatain|#/endfield/operadores/laevatain]], [[Perlica|#/endfield/operadores/perlica]], [[Avywenna|#/endfield/operadores/avywenna]], [[Yvonne|#/endfield/operadores/yvonne]], [[Endministrator|#/endfield/operadores/endministrator]] (*Sealing Sequence*)'],
            ['**Infusão ou Reação Arts**', 'Aplicar elemento específico, acumular 2+ pilhas ou consumir reação/infusão.', '[[Zhuang Fangyi|#/endfield/operadores/zhuang-fangyi]] (Electric), [[Wulfgard|#/endfield/operadores/wulfgard]] (qualquer Arts), [[Alesh|#/endfield/operadores/alesh]] (consumo reação), [[Fluorite|#/endfield/operadores/fluorite]] (2+ Crio/Nat.), [[Si|#/endfield/operadores/si]] (consumo de Infusão)'],
            ['**Vulnerável / Crush / Breach**', 'Alvo recebe Vulnerável, chega a 3+ marcas ou sofre Crush/Breach.', '[[Argent Flow|#/endfield/operadores/argent-flow]] (Vulnerável), [[Rossi|#/endfield/operadores/rossi]] (Vuln. + Arts), [[Mi Fu|#/endfield/operadores/mi-fu]] (3+ Vuln.), [[Pogranichnik|#/endfield/operadores/pogranichnik]] (Crush/Breach)'],
            ['**Golpe sofrido / Carga inimiga**', 'O líder toma dano, HP cai abaixo de 40% ou inimigo carrega ataque.', '[[Ember|#/endfield/operadores/ember]], [[Snowshine|#/endfield/operadores/snowshine]], [[Purrchena|#/endfield/operadores/purrchena]] (dano sofrido), [[Catcher|#/endfield/operadores/catcher]] (carga inimiga ou HP < 40%)'],
          ],
          caption: 'Atenção ao gatilho da [[Ardelia|#/endfield/operadores/ardelia]]: *Eruption Column* acende no Final Strike contra **alvo sem outra infusão** — por isso quase sempre ela abre a rotação antes dos outros aplicadores!',
        },
      },
      {
        title: 'Posição 01 e ritmo de SP em luta real',
        body: [
          'A **Posição 01** é quem entra sob seu controle direto conduzindo Final Strikes — e na versão 1.6 é lida diretamente pela [[Si|#/endfield/operadores/si]]:',
        ],
        compare: {
          title: 'Como a Posição 01 muda completamente a Si (v1.6)',
          left: {
            label: 'Calor na Posição 01 (ex.: Laevatain)',
            badge: 'Time Ink Melt',
            points: [
              '*Brushwork Realm* muda o elemento de [[Si|#/endfield/operadores/si]] para **Calor**.',
              '*Proxy\'s Patronage* e a Ultimate reduzem a recarga de combo da [[Laevatain|#/endfield/operadores/laevatain]] e entregam **Amp de Calor** ao time.',
              'Quando Laevatain absorve o Calor, acende automaticamente o combo da Si!',
            ],
          },
          right: {
            label: 'Crio ou a própria Si na Posição 01',
            badge: 'Time Ink Lung Cryo',
            points: [
              '[[Si|#/endfield/operadores/si]] mantém aplicação **Crio** e reduz a recarga do **próprio combo**, alinhando **dois Ink Lung seguidos**.',
              '[[Last Rite|#/endfield/operadores/last-rite]] consome as Infusões Crio acumuladas para explodir *Winter\'s Devourer*.',
            ],
          },
          verdict: 'Sempre confira o selo **"Posição 01 · Líder"** no [[Simulador de Times|#/endfield/times]] antes de entrar num chefe.',
        },
        list: [
          '**Exceções que aliviam o SP:** [[Mi Fu|#/endfield/operadores/mi-fu]] alterna 100 SP → **50 SP** com reembolso em *Trail and Mangle*; [[Si|#/endfield/operadores/si]] gasta só **15 SP** em *Initial Stroke / Inksoul*; [[Liino|#/endfield/operadores/liino]] devolve SP toda vez que colegas usam habilidades de batalha.',
          '**Ordem de abertura de SP:** se sua bateria exige uma reação prévia para ligar o combo (ex.: [[Alesh|#/endfield/operadores/alesh]] em *Auger Angling* ou [[Camille|#/endfield/operadores/camille]] em *Heartstake Thorn*), execute o aplicador barato **antes** de torrar 200 SP no carry.',
        ],
      },
      {
        title: 'Quatro rotações completas passo a passo (Calor, Elétrico, Físico e Crio)',
        body: [
          'Use estas quatro sequências como molde prático para entender como todos os gatilhos se encaixam sem engasgar o SP:',
        ],
        callouts: [
          {
            kind: 'example',
            title: '1. Ink Melt (Calor) · Laevatain [Pos. 01] + Si + Wulfgard + Ardelia',
            body: ['Sequência para alinhar Suscetibilidade + Amp de Calor + **Hot Work (+50%)** antes da Ultimate:'],
            list: [
              '1. Feche o **Final Strike** inicial (alvo limpo) → acende *Eruption Column* da [[Ardelia|#/endfield/operadores/ardelia]] (aplica Corrosão).',
              '2. Dispare *Dolly Rush* da [[Ardelia|#/endfield/operadores/ardelia]] → consome Corrosão, aplica **Suscetibilidade Arts** e liga **Eternal Xiranite (+16% dano)**.',
              '3. [[Wulfgard|#/endfield/operadores/wulfgard]] + [[Si|#/endfield/operadores/si]] (em modo Calor pela Pos. 01) enchem Infusões de Calor; [[Si|#/endfield/operadores/si]] solta a Ultimate entregando **Amp de Calor** e reduzindo a recarga do combo da Laevatain.',
              '4. [[Laevatain|#/endfield/operadores/laevatain]] absorve as pilhas (*Melting Flame*), acende o combo da Si e descarrega sua **Ultimate** na janela de Stagger com todos os multiplicadores sobrepostos!',
            ],
          },
          {
            kind: 'example',
            title: '2. Dawnstar Authority (Elétrico) · Zhuang Fangyi [Pos. 01] + Liino + Perlica + Arclight',
            body: ['Fluxo de SP quase infinito com dupla devolução (Arclight + Liino):'],
            list: [
              '1. Feche o **Final Strike** → dispara o combo da [[Perlica|#/endfield/operadores/perlica]] preparando Infusão Elétrica / Eletrificação.',
              '2. Use as habilidades de [[Perlica|#/endfield/operadores/perlica]] e [[Arclight|#/endfield/operadores/arclight]] → [[Liino|#/endfield/operadores/liino]] reembolsa SP a cada cast enquanto [[Arclight|#/endfield/operadores/arclight]] liga **Frontiers (+16% dano do time)**.',
              '3. Ultimate da [[Liino|#/endfield/operadores/liino]] (**Amp** + cura) → [[Zhuang Fangyi|#/endfield/operadores/zhuang-fangyi]] consome a Eletrificação empilhada ligando **Xiranflow (+45% Elétrico)** e frita o chefe!',
            ],
          },
          {
            kind: 'example',
            title: '3. Sundered Crush (Físico) · Argent Flow [Pos. 01] + Endministrator + Pogranichnik + Ardelia',
            body: ['Cruza Eletrificação global do Argent Flow + Suscetibilidade + Breach + detonação de Sunderization:'],
            list: [
              '1. Básico do [[Argent Flow|#/endfield/operadores/argent-flow]] aplica Lift (Vulnerável) → acende *Stars Shifted* (aplica Infusão Elétrica e libera *Bolt Rush*).',
              '2. Dispare *Bolt Rush* → força **Eletrificação** (talento eleva todo dano, Físico inclusive!) e empilha **Sunderization**.',
              '3. [[Ardelia|#/endfield/operadores/ardelia]] cola Suscetibilidade Física/Arts e [[Pogranichnik|#/endfield/operadores/pogranichnik]] entrega SP (**Frontiers**) + **Breach**.',
              '4. [[Endministrator|#/endfield/operadores/endministrator]] dispara **Crush** detonando toda a *Sunderization* acumulada, e a Vulnerabilidade deixada pelo próprio *Bolt Rush* reinicia o ciclo!',
            ],
          },
          {
            kind: 'example',
            title: '4. Ink Lung Cryo (Crio) · Si [Pos. 01] + Xaihi + Arcane + Last Rite',
            body: ['Alinha dois *Ink Lung* seguidos e entrega 3 acúmulos Crio limpos para Last Rite:'],
            list: [
              '1. Com [[Si|#/endfield/operadores/si]] na **Posição 01**, ela gera Infusões Crio e usa a Ultimate para cortar a recarga do próprio combo (permitindo **2 Ink Lung** na mesma janela).',
              '2. [[Xaihi|#/endfield/operadores/xaihi]] mantém cura e **Amp Crio** + **Eternal Xiranite**, enquanto [[Arcane|#/endfield/operadores/arcane]] apoia controle/infusões.',
              '3. Assim que o alvo atinge **3 acúmulos Crio**, [[Last Rite|#/endfield/operadores/last-rite]] dispara *Winter\'s Devourer* e a Ultimate sob Stagger!',
            ],
          },
        ],
        qa: [
          {
            q: 'Por que cancelar o combo básico antes do Final Strike derruba tanto o DPS em times como Ink Melt e Dawnstar?',
            a: 'Porque o **Final Strike** faz duas coisas essenciais ao mesmo tempo: **devolve SP** para a barra compartilhada e **dispara os gatilhos de Habilidade Combo** de [[Laevatain|#/endfield/operadores/laevatain]], [[Perlica|#/endfield/operadores/perlica]], [[Ardelia|#/endfield/operadores/ardelia]], [[Avywenna|#/endfield/operadores/avywenna]], [[Yvonne|#/endfield/operadores/yvonne]] e [[Zhuang Fangyi|#/endfield/operadores/zhuang-fangyi]]. Esquivar no meio do combo toda hora seca seu SP e deixa os combos gratuitos dormindo fora de recarga.',
          },
          {
            q: 'Devo guardar todas as Ultimates para o Stagger ou gastar algumas assim que enchem?',
            a: 'Separe por função: **Ultimates de janela de dano** ([[Laevatain|#/endfield/operadores/laevatain]], [[Last Rite|#/endfield/operadores/last-rite]], [[Yvonne|#/endfield/operadores/yvonne]], [[Zhuang Fangyi|#/endfield/operadores/zhuang-fangyi]]) rendem muito mais alinhadas com Stagger + Amp + Suscetibilidade; já **Ultimates de motor/SP/CDR** ([[Si|#/endfield/operadores/si]], [[Liino|#/endfield/operadores/liino]], [[Pogranichnik|#/endfield/operadores/pogranichnik]], [[Xaihi|#/endfield/operadores/xaihi]]) devem girar cedo para acelerar combos, reembolsar SP e preparar a própria janela de burst.',
          },
        ],
      },
    ],
  },

  {
    slug: 'equipamentos-e-artificing',
    title: 'Equipamentos, sets T4 e sistema AIC / Artificing',
    lead: 'Por que Frontiers e Eternal Xiranite vestem quase metade do elenco, quais 4 operadores preferem 4 peças inteiras, quais peças avulsas (off-piece) mais rendem no 3+1 e o catálogo completo dos 16 sets T4.',
    tag: 'Equipamentos',
    minutes: 12,
    highlights: [
      { value: '3 + 1', label: 'Fórmula de build', note: 'Bônus liga com 3 peças; 4ª peça fecha atributo' },
      { value: 'Lv. 60 → 70', label: 'Dois degraus T4', note: 'AIC Fieldwork (60) → 15 sets especializados (70)' },
      { value: '0% RNG', label: 'Stats fixos no AIC', note: 'Evolução determinística fundindo duplicatas' },
      { value: '16 sets', label: '48 peças catalogadas', note: 'Corpo, Luvas e Kit pesquisáveis abaixo' },
    ],
    sections: [
      {
        title: 'Regra do 3 + 1 e as 4 exceções de set completo (4 peças)',
        body: [
          'Cada operador equipa **Corpo, Luvas e dois Kits** — mas todo bônus de conjunto T4 acende já com **3 peças**. Por isso, **30 dos 34 operadores** da versão 1.6 rodam em **3 pç do set principal + 1 pç avulsa** de outro fabricante escolhida só pelo **Atributo Principal + substat secundário** que fecha a ficha.',
          'Apenas **4 operadores** têm a build principal fechada em **4 peças do mesmo set** porque todas as peças do molde já batem perfeitamente seus stats: [[Rossi|#/endfield/operadores/rossi]] (**MI Security 4**), [[Yvonne|#/endfield/operadores/yvonne]] (**MI Security 4**), [[Avywenna|#/endfield/operadores/avywenna]] (**Bonekrusha 4**) e [[Antal|#/endfield/operadores/antal]] (**Eternal Xiranite 4** — além da postura WILL da [[Arcane|#/endfield/operadores/arcane]]).',
        ],
        table: {
          head: ['Peça avulsa (+1) mais usada', 'Operadores que usam esse +1 na build principal', 'O que essa 4ª peça resolve'],
          rows: [
            ['**+1 Hot Work**', '[[Ardelia|#/endfield/operadores/ardelia]], [[Gilberta|#/endfield/operadores/gilberta]], [[Xaihi|#/endfield/operadores/xaihi]], [[Estella|#/endfield/operadores/estella]], [[Perlica|#/endfield/operadores/perlica]]', 'Completa Intelecto / Arts Intensity em suportes e conjuradores de **Eternal Xiranite 3** ou **Pulser Labs 3**.'],
            ['**+1 Æthertech**', '[[Endministrator|#/endfield/operadores/endministrator]], [[Ember|#/endfield/operadores/ember]], [[Lifeng|#/endfield/operadores/lifeng]], [[Chen Qianyu|#/endfield/operadores/chen-qianyu]], [[Wulfgard|#/endfield/operadores/wulfgard]], [[Tangtang|#/endfield/operadores/tangtang]]', 'Entrega Força/Agilidade e dano Físico/Habilidade sobre **Bonekrusha 3**, **Swordmancer 3** ou **Deep Rampart 3**.'],
            ['**+1 Eternal Xiranite**', '[[Pogranichnik|#/endfield/operadores/pogranichnik]], [[Liino|#/endfield/operadores/liino]], [[Si|#/endfield/operadores/si]], [[Alesh|#/endfield/operadores/alesh]], [[Snowshine|#/endfield/operadores/snowshine]], [[Catcher|#/endfield/operadores/catcher]]', 'Soma Vontade / Eficiência de Ultimate / HP em baterias de **Frontiers 3**, curandeiros de **LYNX 3** e **Type 50 Yinglung 3**.'],
            ['**+1 Bonekrusha / Frontiers / MI Security**', '[[Zhuang Fangyi|#/endfield/operadores/zhuang-fangyi]], [[Typhoeus|#/endfield/operadores/typhoeus]] (*Bonekrusha 1*) · [[Argent Flow|#/endfield/operadores/argent-flow]], [[Last Rite|#/endfield/operadores/last-rite]] (*Frontiers 1*) · [[Camille|#/endfield/operadores/camille]], [[Arclight|#/endfield/operadores/arclight]] (*MI 1*)', 'Ajuste cirúrgico de Dano de Habilidade, recarga ou Crítico no 4º espaço.'],
          ],
        },
        compare: {
          title: 'Build 3 + 1 (30 de 34 operadores) vs 4 peças completas (4 exceções)',
          left: {
            label: '3 peças do set + 1 peça avulsa',
            badge: 'Padrão em 88% do elenco',
            points: [
              'Todo bônus de conjunto T4 já liga completo com **3 peças** — a 4ª peça do mesmo set não ativa nenhum efeito extra.',
              'Usar 1 peça de outro fabricante permite puxar exatamente o **Atributo Principal + substat** que falta na ficha (ex.: **+1 Hot Work** para INT/AI ou **+1 Eternal Xiranite** para Ult Gain).',
              'Também facilita a postura certa da [[Arcane|#/endfield/operadores/arcane]] (INT vs VON).',
            ],
          },
          right: {
            label: '4 peças do mesmo conjunto',
            badge: 'Apenas 4 exceções na v1.6',
            points: [
              'Só vence o 3+1 quando o próprio molde do fabricante já oferece a melhor peça nos 4 slots sem stat morto.',
              'Na versão 1.6, isso vale na build principal de apenas 4 nomes: [[Rossi|#/endfield/operadores/rossi]] (**MI Security 4**), [[Yvonne|#/endfield/operadores/yvonne]] (**MI Security 4**), [[Avywenna|#/endfield/operadores/avywenna]] (**Bonekrusha 4**) e [[Antal|#/endfield/operadores/antal]] (**Eternal Xiranite 4**) — mais a postura WILL da [[Arcane|#/endfield/operadores/arcane]].',
            ],
          },
          verdict: 'Sempre trate **3 + 1** como ponto de partida ao forjar na AIC — só feche **4 peças do mesmo set** nos casos exatos acima.',
        },
      },
      {
        title: 'Ordem inteligente de forja no AIC e Artificing (Lv. 60 → Lv. 70)',
        body: [
          'Como os equipamentos T4 nascem com stats fixos e são evoluídos por **Artificing** fundindo duplicatas no AIC, seguir a ordem certa de fabricação economiza semanas de produção industrial:',
        ],
        steps: [
          {
            title: '1º · Nível 60: forje AIC Fieldwork sem fazer Artificing pesado',
            text: '**AIC Fieldwork** (nível 60: +20% dano geral, −10% dano sofrido, +10% Ult Gain) veste qualquer operador recém-chegado com custo baixo — mas não torre duplicatas demais em Artificing nele, porque todo operador migra para sets nível 70 logo depois.',
          },
          {
            title: '2º · Nível 70: priorize Eternal Xiranite e Frontiers (vestem 18 operadores!)',
            text: 'Os dois sets mais universais da versão 1.6 são **Eternal Xiranite** (7 operadores como principal + 6 como peça avulsa!) e **Frontiers** (6 Vanguardas/baterias + 2 como peça avulsa — 18 operadores únicos no total). Forjar esses dois conjuntos primeiro já equipa todos os seus suportes e baterias de qualquer elemento.',
          },
          {
            title: '3º · Nível 70: feche o set especializado e o Artificing do seu DPS principal',
            text: 'Só depois foque a linha de Artificing (fundir cópias para maximizar os stats das peças) no seu carregador central — **Hot Work** ([[Laevatain|#/endfield/operadores/laevatain]]/[[Arcane|#/endfield/operadores/arcane]]), **Pulser Labs** ([[Argent Flow|#/endfield/operadores/argent-flow]]), **Xiranflow** ([[Zhuang Fangyi|#/endfield/operadores/zhuang-fangyi]]), **Deep Rampart** ([[Typhoeus|#/endfield/operadores/typhoeus]]), **MI Security** ([[Yvonne|#/endfield/operadores/yvonne]]/[[Rossi|#/endfield/operadores/rossi]]) ou **Grizzled Edge** ([[Mi Fu|#/endfield/operadores/mi-fu]]).',
          },
        ],
        qa: [
          {
            q: 'Vale a pena fazer Artificing até o máximo no set AIC Fieldwork de nível 60?',
            a: 'Não! Use o **AIC Fieldwork** só como ponte limpa até liberar a forja nível 70 (ou como alternativa barata de Eficiência de Ultimate em sub-DPS). Guarde materiais de produção para o Artificing definitivo dos sets nível 70.',
          },
        ],
      },
      {
        title: 'Tabela de decisão rápida: os 16 sets T4 por papel',
        body: [
          'Use a tabela para escolher o conjunto em 5 segundos — e depois filtre as 48 peças reais no catálogo logo abaixo:',
        ],
        table: {
          head: ['Papel / Estilo', 'Sets T4', 'Gatilho do bônus de 3 peças'],
          rows: [
            ['**Universal inicial (Lv. 60)**', '**AIC Fieldwork**', 'Sempre ativo (+20% dano, −10% dano sofrido, +10% Ult Gain).'],
            ['**Reação Arts (Calor / Nat. / Elét. / Crio)**', '**Hot Work** · **Pulser Labs** · **Xiranflow**', 'Aplicar Combustão/Corrosão (**Hot Work** +50%), Eletrificação/Solidificação (**Pulser** +50%) ou consumir reação (**Xiranflow** até +45%).'],
            ['**Infusão & Arts Burst**', '**Tide Surge** · **Deep Rampart**', '2+ Infusões Arts (**Tide Surge** +35% Arts) ou Nature/Cryo Burst (**Deep Rampart** até +48 AI).'],
            ['**Crítico, Habilidade & Combo**', '**MI Security** · **Bonekrusha** · **Qingbo** · **Type 50 Yinglung**', 'Crits (**MI** até +25% ATK/+10% CR), combo→skill (**Bonekrusha** +30% / **Qingbo** +40%) ou skills aliadas (**Yinglung** até +60% combo).'],
            ['**Físico (Vulnerável / Crush / Stagger)**', '**Æthertech** · **Grizzled Edge** · **Swordmancer**', 'Aplicar Vulnerável (**Æthertech** até +48% Físico), Crush/Breach (**Grizzled Edge** até +36%) ou golpe extra + Stagger (**Swordmancer**).'],
            ['**Suporte, Bateria SP & Cura**', '**Frontiers** · **Eternal Xiranite** · **LYNX**', 'Recuperar SP (**Frontiers** +16% time), Amp/Suscetibilidade/Weaken/Protection (**Eternal Xiranite** +16% time) ou curar (**LYNX** +20% cura e até 30% DR).'],
          ],
        },
      },
      {
        title: 'Catálogo interativo dos 16 sets T4 (Armadura, Luvas e Kit)',
        body: [
          'Busque por nome do set, fabricante, efeito ou pelo **nome de qualquer um dos 34 operadores**:',
        ],
        showcase: 'gear-sets',
        links: [
          { label: 'Planejador de Fábricas AIC (v1.0 ↔ v1.6 e Endgame)', to: '#/endfield/fabricas', note: 'Setup por versão, momento do jogo, migração vai-e-volta e anti-apagão' },
          { label: 'Armas, escalonamento 4★–6★ e Essências', to: '#/endfield/guias/armas-e-essencias', note: 'Veja a diferença exata de ATK/Atributo e armas compartilháveis' },
        ],
      },
    ],
  },

  {
    slug: 'armas-e-essencias',
    title: 'Armas, escalonamento, refinos e Essências',
    lead: 'Números reais de ATK Base e Atributo (4★ vs 5★ vs 6★ universal vs 6★ dedicada), armas compartilháveis que servem vários operadores, os 3 traços de Essência e o catálogo das 72 armas.',
    tag: 'Equipamentos',
    minutes: 10,
    highlights: [
      { value: '485–510', label: 'ATK Base 6★', note: 'Contra 411 nas 5★ e 341 nas 4★' },
      { value: '+156 / +132', label: 'Atributo em 6★', note: '+156 dedicado vs +132 em Atributo Principal' },
      { value: '3 / 3', label: 'Traços de Essência', note: 'Atributo + Secundário + Família da Passiva' },
      { value: '72 armas', label: 'Catálogo v1.6', note: 'Espada, Espadão, Lança, Canhão e Arts/Funil' },
    ],
    sections: [
      {
        title: 'Escalonamento real de stats por raridade (4★, 5★ e 6★)',
        body: [
          'Cada operador equipa exclusivamente 1 das 5 categorias (**Espada, Espadão, Lança, Canhão de Mão ou Unidade Arts** — lembrando que o **Funil** da [[Arcane|#/endfield/operadores/arcane]] usa os encaixes e armas de **Unidade Arts**). Veja a diferença numérica exata entre os degraus de raridade no catálogo da versão 1.6:',
        ],
        table: {
          head: ['Degrau da arma', 'ATK Base máx.', 'Atributo de Personagem', 'Substat Secundário (exemplos reais)', 'Onde encaixa melhor'],
          rows: [
            ['**6★ Dedicada / Assinatura**', '**485 – 510**', '**+156** *(FOR, AGI, INT ou VON)*', 'ATK **+39%** · Dano Elem./Físico **+43,33%** · Arts Intensity **+78**', 'Maior teto no **carregador principal** (ex.: *Forgeborn Scathe*, *Lunar Calling*, *Khravengger*, *Jade Vessel*).'],
            ['**6★ Universal ("Atributo Principal +")**', '**485 – 510**', '**+132** *(adapta-se ao dono!)*', 'Mesma faixa 6★ (**+39% ATK**, **+43,33% Dano**, etc.)', 'Troca apenas 24 pts de atributo por **versatilidade total** (*Exemplar, JET, White Night Nova, Wedge, Detonation Unit*).'],
            ['**5★ (Passe / Padrão / Evento)**', '**411**', '**+124**', 'ATK **+31,2%** · Dano **+34,67%** · AI **+62** · Ult/Cura **+37,14%** · HP **+62,4%**', 'Custo-benefício excelente para suportes, baterias e sub-DPS (ex.: *Dessert Moment* gratuita da [[Purrchena|#/endfield/operadores/purrchena]]).'],
            ['**4★ (Início de conta)**', '**341**', '**+93**', 'ATK **+23,4%** · Dano Arts **+26%** · HP **+46,8%**', 'Ponte inicial enquanto você coleta 5★ e 6★; não gaste Essências raras aqui.'],
          ],
        },
      },
      {
        title: 'Assinaturas 6★ vs armas compartilháveis (onde economizar tiros)',
        body: [
          'Antes de sair puxando assinatura para os 4 membros do esquadrão, veja quais armas 6★ e 5★ atendem **múltiplos titulares de uma vez** e onde a assinatura dedicada realmente faz diferença:',
        ],
        table: {
          head: ['Arma compartilhável', 'Categoria / Raridade', 'Operadores que aproveitam bem', 'Condição para a passiva ligar'],
          rows: [
            ['**Never Rest**', 'Espada · 6★', '[[Pogranichnik|#/endfield/operadores/pogranichnik]], [[Rossi|#/endfield/operadores/rossi]]', 'Exige recuperação de SP — nunca equipe em quem não gera SP!'],
            ['**Thunderberge**', 'Espadão · 6★', '[[Ember|#/endfield/operadores/ember]], [[Snowshine|#/endfield/operadores/snowshine]], [[Catcher|#/endfield/operadores/catcher]]', 'Escala HP/Força e defesa para todos os Defensores de Espadão.'],
            ['**Thermite Cutter**', 'Espada · 6★', '[[Alesh|#/endfield/operadores/alesh]], [[Akekuri|#/endfield/operadores/akekuri]]', 'Bateria ofensiva de Vanguardas que devolvem SP na rotação.'],
            ['**JET**', 'Lança · 6★', '[[Avywenna|#/endfield/operadores/avywenna]], [[Estella|#/endfield/operadores/estella]]', 'Universal de **Atributo Principal (+132)** — adapta-se ao dono.'],
            ['**Clannibal**', 'Canhão de Mão · 6★', '[[Wulfgard|#/endfield/operadores/wulfgard]], [[Fluorite|#/endfield/operadores/fluorite]]', 'Alto dano de Habilidade/Arts para sub-DPS de Canhão.'],
            ['**Dessert Moment** *(grátis)*', 'Unidade Arts · 5★', '[[Purrchena|#/endfield/operadores/purrchena]] e suportes Arts', 'Excelente 5★ gratuita de transição com 411 ATK base e suporte.'],
          ],
        },
        compare: {
          title: 'Assinatura 6★ dedicada (+156) vs 6★ Universal (+132) vs 5★ (+124)',
          left: {
            label: 'Assinatura 6★ dedicada',
            badge: '+156 atributo · passiva sob medida',
            points: [
              'Passiva desenhada para o gatilho exato do dono (ex.: *Forgeborn Scathe* na [[Laevatain|#/endfield/operadores/laevatain]], *Type 42: Solemn Phalanx* na [[Arcane|#/endfield/operadores/arcane]]).',
              'Entrega +18% a +24% de ATK base sobre uma 5★ (485–510 vs 411).',
            ],
          },
          right: {
            label: '6★ compartilhável ou 5★ bem casada',
            badge: 'Máxima economia de conta',
            points: [
              'Uma única cópia de **Never Rest**, **Thunderberge**, **Thermite Cutter**, **JET** ou **Clannibal** resolve 2–3 titulares diferentes.',
              'Só confira se a **passiva liga**: nunca equipe *Never Rest* em quem não gera SP nem *Stanza of Memorials* em mono-elemento!',
            ],
          },
          verdict: 'Reserve tiros de assinatura para seus **1–2 carries principais** e cubra baterias/suportes com **5★ R1–R5** e **6★ compartilháveis**.',
        },
      },
      {
        title: 'Essências: como casar os 3 traços sem desperdiçar recursos',
        body: [
          'Cada arma traz **três linhas passivas** potencializadas ao encaixar uma **Essência**. Uma Essência **3/3 perfeita** precisa espelhar exatamente os três traços da arma:',
        ],
        steps: [
          {
            title: 'Traço 1 · Atributo da arma',
            text: 'Força, Agilidade, Intelecto, Vontade ou Atributo Principal — precisa bater exatamente com a 1ª linha da arma.',
          },
          {
            title: 'Traço 2 · Substat secundário',
            text: 'ATK%, Taxa Crít., Dano Elemental/Físico/Arts, Arts Intensity, Eficiência de Ultimate ou de Cura.',
          },
          {
            title: 'Traço 3 · Família da Passiva',
            text: 'Família interna da passiva da arma (**Flow, Suppression, Infliction, Detonate, Twilight, Efficacy, Medicant** etc.). Só quando os 3 coincidem você maximiza todas as linhas.',
          },
        ],
        callouts: [
          {
            kind: 'warn',
            title: 'Não grave Essências definitivas numa arma temporária',
            body: [
              'Como a combinação dos 3 traços varia de arma para arma, trocar a 5★ pela 6★ assinatura depois exige **outra Essência inteira**. Use Essências 2/3 baratas durante a transição e só gaste gravação pesada quando a arma final estiver travada no operador.',
            ],
          },
        ],
        qa: [
          {
            q: 'Se eu tirar uma cópia repetida de uma 6★ compartilhável (Never Rest, Thunderberge, JET, Thermite Cutter), refino ou guardo duas?',
            a: '**Guarde duas separadas** até cobrir todos os seus times! Como *Never Rest* serve [[Pogranichnik|#/endfield/operadores/pogranichnik]] e [[Rossi|#/endfield/operadores/rossi]], *Thunderberge* veste [[Ember|#/endfield/operadores/ember]]/[[Snowshine|#/endfield/operadores/snowshine]]/[[Catcher|#/endfield/operadores/catcher]] e *Thermite Cutter* veste [[Alesh|#/endfield/operadores/alesh]]/[[Akekuri|#/endfield/operadores/akekuri]], equipar um segundo titular com uma 6★ (`485–510 ATK`) gera muito mais valor de conta do que o ganho pequeno de um refino.',
          },
          {
            q: 'Uma Essência 2/3 já serve ou preciso farmar 3/3 em todo mundo?',
            a: 'Para suportes, curandeiros e baterias de SP ([[Ardelia|#/endfield/operadores/ardelia]], [[Akekuri|#/endfield/operadores/akekuri]], [[Xaihi|#/endfield/operadores/xaihi]], [[Antal|#/endfield/operadores/antal]]), uma Essência **2/3** que acerte o atributo + a família da passiva (ou Ult Gain) já entrega quase tudo o que importa. Concentre o farm pesado de **3/3 perfeitas** primeiro nas armas 6★ dos seus carregadores da Posição 01.',
          },
        ],
      },
      {
        title: 'As 5 categorias e o catálogo completo das 72 armas (v1.6)',
        body: [
          'Filtre por raridade, categoria, atributo, passiva ou pelo **nome de qualquer operador** para conferir quem usa cada arma:',
        ],
        showcase: 'weapon-types',
      },
    ],
  },

  {
    slug: 'times',
    title: 'Times, sinergias e caminhos de evolução',
    lead: 'Anatomia das 4 vagas, checklist dos 4 erros que travam rotações, tabela de upgrades passo a passo (do F2P ao time de ponta), 7 times econômicos e os 5 quartetos referência da v1.6.',
    tag: 'Times',
    minutes: 10,
    highlights: [
      { value: '32 times', label: 'Catálogo testado', note: 'Filtráveis por elemento, custo e operador' },
      { value: '7 F2P', label: 'Times iniciais fortes', note: '4★/5★ + Endministrator gratuito' },
      { value: '1 por vez', label: 'Troca inteligente', note: 'Evolua seu time econômico sem jogar XP fora' },
      { value: 'Simulador', label: 'Diagnóstico ao vivo', note: 'Checa SP, sustento, Posição 01 e reações' },
    ],
    sections: [
      {
        title: 'Anatomia do quarteto ideal e os 4 erros fatais',
        body: [
          'Quase todo esquadrão funcional preenche **quatro papéis** (operadores completos como [[Ardelia|#/endfield/operadores/ardelia]], [[Liino|#/endfield/operadores/liino]], [[Camille|#/endfield/operadores/camille]] e [[Si|#/endfield/operadores/si]] cobrem dois papéis de uma vez, abrindo vaga para controle ou sub-DPS extra):',
        ],
        table: {
          head: ['Vaga', 'Responsabilidade em luta', 'Nomes de referência'],
          rows: [
            ['**1. Carregador (Pos. 01)**', 'Conduz Final Strikes e consome Infusões, Reações ou Vulnerável.', '[[Laevatain|#/endfield/operadores/laevatain]], [[Argent Flow|#/endfield/operadores/argent-flow]], [[Zhuang Fangyi|#/endfield/operadores/zhuang-fangyi]], [[Last Rite|#/endfield/operadores/last-rite]], [[Yvonne|#/endfield/operadores/yvonne]], [[Typhoeus|#/endfield/operadores/typhoeus]], [[Mi Fu|#/endfield/operadores/mi-fu]], [[Endministrator|#/endfield/operadores/endministrator]]'],
            ['**2. Aplicador / Sub-DPS**', 'Alimenta pilhas elementais, prepara reações ou empilha Vulnerável.', '[[Wulfgard|#/endfield/operadores/wulfgard]], [[Perlica|#/endfield/operadores/perlica]], [[Chen Qianyu|#/endfield/operadores/chen-qianyu]], [[Arcane|#/endfield/operadores/arcane]], [[Si|#/endfield/operadores/si]], [[Fluorite|#/endfield/operadores/fluorite]], [[Avywenna|#/endfield/operadores/avywenna]], [[Rossi|#/endfield/operadores/rossi]]'],
            ['**3. Bateria SP / 2º Multiplicador**', 'Sustenta SP (**Frontiers +16%**) e adiciona Amp, Suscetibilidade ou Breach.', '[[Pogranichnik|#/endfield/operadores/pogranichnik]], [[Camille|#/endfield/operadores/camille]], [[Akekuri|#/endfield/operadores/akekuri]], [[Arclight|#/endfield/operadores/arclight]], [[Alesh|#/endfield/operadores/alesh]], [[Antal|#/endfield/operadores/antal]], [[Lifeng|#/endfield/operadores/lifeng]], [[Xaihi|#/endfield/operadores/xaihi]]'],
            ['**4. Sobrevivência / Controle**', 'Cura, escudo, *Protection*, agrupamento ou parada de tempo.', '[[Ardelia|#/endfield/operadores/ardelia]], [[Liino|#/endfield/operadores/liino]], [[Gilberta|#/endfield/operadores/gilberta]], [[Tangtang|#/endfield/operadores/tangtang]], [[Ember|#/endfield/operadores/ember]], [[Snowshine|#/endfield/operadores/snowshine]], [[Purrchena|#/endfield/operadores/purrchena]], [[Catcher|#/endfield/operadores/catcher]]'],
          ],
        },
        callouts: [
          {
            kind: 'warn',
            title: 'Os 4 erros que mais derrubam o DPS de times improvisados',
            body: ['Se o seu quarteto parece travado mesmo com nível alto, quase sempre é um destes quatro pontos:'],
            list: [
              '**1. Roubo de pilhas:** um 3º elemento Arts batendo fora de hora consome as 3 Infusões Crio da [[Last Rite|#/endfield/operadores/last-rite]] ou a Natureza do [[Typhoeus|#/endfield/operadores/typhoeus]].',
              '**2. Falta de SP:** 2–3 gastadores de 100 SP sem Vanguarda nem [[Liino|#/endfield/operadores/liino]] congelam a rotação em 10 segundos.',
              '**3. Zero cura/escudo em chefes longos:** composições sem sustento (*Gravity Overload*) rendem em speedrun, mas punem qualquer erro em conteúdo resistente — tenha sempre [[Ardelia|#/endfield/operadores/ardelia]], [[Liino|#/endfield/operadores/liino]], [[Xaihi|#/endfield/operadores/xaihi]] ou [[Purrchena|#/endfield/operadores/purrchena]] pronta.',
              '**4. Posição 01 errada:** deixar um suporte passivo na Posição 01 ou errar o elemento da Posição 01 com [[Si|#/endfield/operadores/si]].',
            ],
          },
        ],
        compare: {
          title: 'Núcleo Físico (Vulnerável → Crush/Breach) vs Núcleo Arts (Infusões → Reação)',
          left: {
            label: 'Esquadrão Físico',
            badge: 'Zero risco de roubar Infusão',
            points: [
              'Não sofre com interferência elemental: **Lift, Knock Down, Crush e Breach** operam sobre pilhas de **Vulnerável (0–4)**.',
              'Base gratuita fortíssima com [[Endministrator|#/endfield/operadores/endministrator]] + [[Chen Qianyu|#/endfield/operadores/chen-qianyu]] + [[Pogranichnik|#/endfield/operadores/pogranichnik]] — e escala ao topo com [[Argent Flow|#/endfield/operadores/argent-flow]] e [[Mi Fu|#/endfield/operadores/mi-fu]].',
              'Derrete barras de **Stagger** mais rápido (excelente contra chefes blindados).',
            ],
          },
          right: {
            label: 'Esquadrão Arts (Calor / Crio / Elét. / Nat.)',
            badge: 'Teto massivo em janelas de reação',
            points: [
              'Empilha multiplicadores exclusivos: **Hot Work (+50%)**, **Pulser Labs (+50%)**, **Xiranflow (+45%)**, **Corrosão (−RES)** e **Amp elemental**.',
              'Exige disciplina rígida de elementos (no máximo 2 Arts compatíveis) para não roubar Infusões antes do consumo.',
              'Domina chefes sensíveis a burst elemental e controle (**Ink Melt**, **Dawnstar Authority**, **Ink Lung Cryo**, **Winter Hunt**).',
            ],
          },
          verdict: 'O plano mais sólido para qualquer conta é montar **1 núcleo Físico** (usando [[Endministrator|#/endfield/operadores/endministrator]] gratuito) + **1 núcleo Arts** moldado ao seu primeiro carry 6★ limitado.',
        },
      },
      {
        title: 'Mapa de evolução: do time gratuito ao time de ponta (1 troca por vez)',
        body: [
          'Monte primeiro um núcleo econômico do elemento que você gosta e faça **uma substituição de cada vez** conforme os 6★ chegam — seus 4★/5★ continuam úteis em outros times:',
        ],
        table: {
          head: ['Elemento', 'Base econômica', 'Destino de ponta (v1.6)', 'Upgrade de maior retorno'],
          rows: [
            ['**Calor**', '**Melt Queen** ([[Laevatain|#/endfield/operadores/laevatain]], [[Wulfgard|#/endfield/operadores/wulfgard]], [[Akekuri|#/endfield/operadores/akekuri]], [[Ardelia|#/endfield/operadores/ardelia]])', '**Sanguine Pyre** ou **Ink Melt**', 'Trocar Akekuri por [[Camille|#/endfield/operadores/camille]] (Suscetibilidade + SP + Link) ou [[Si|#/endfield/operadores/si]] (Amp + CDR de combo na Pos. 01).'],
            ['**Elétrico**', '**Standard Electric** ou **Budget Electric**', '**Dawnstar Authority** ou **Starry Flow Electric**', '[[Liino|#/endfield/operadores/liino]] (reembolso SP + cura + Amp) + [[Zhuang Fangyi|#/endfield/operadores/zhuang-fangyi]] ou [[Argent Flow|#/endfield/operadores/argent-flow]].'],
            ['**Físico**', '**Physical Steamroller** ou **Budget Crush**', '**Sundered Crush** ou **Pure Physical Gold**', '[[Pogranichnik|#/endfield/operadores/pogranichnik]] (SP + Breach) + [[Argent Flow|#/endfield/operadores/argent-flow]] ou [[Mi Fu|#/endfield/operadores/mi-fu]].'],
            ['**Crio**', '**Cryo Core Starter** ou **Ice Crusher**', '**Ink Lung Cryo** ou **Cryo Burst Control**', '[[Si|#/endfield/operadores/si]] + [[Last Rite|#/endfield/operadores/last-rite]] / [[Yvonne|#/endfield/operadores/yvonne]] + [[Xaihi|#/endfield/operadores/xaihi]] + [[Tangtang|#/endfield/operadores/tangtang]].'],
            ['**Natureza**', '**Free Frontline Hunt** ([[Typhoeus|#/endfield/operadores/typhoeus]], [[Fluorite|#/endfield/operadores/fluorite]], [[Xaihi|#/endfield/operadores/xaihi]], [[Purrchena|#/endfield/operadores/purrchena]])', '**Winter Hunt** ou **Corrosion Arcana**', '[[Arcane|#/endfield/operadores/arcane]] (postura WILL com Typhoeus; INT para Corrosão) + [[Gilberta|#/endfield/operadores/gilberta]].'],
          ],
        },
      },
      {
        title: 'Para quem não gasta (4★, 5★ e gratuitos)',
        body: [
          'Estes sete times usam quase só 4★, 5★ e o [[Endministrator|#/endfield/operadores/endministrator]] gratuito — excelentes para começar e limpar conteúdo difícil sem travar:',
        ],
        teams: STARTER_TEAMS,
      },
      {
        title: 'Um time referência por elemento (versão 1.6)',
        body: [
          'As cinco composições referência do Endfield Hub na versão 1.6 — uma para cada elemento:',
        ],
        teams: Object.values(TEAM_PER_ELEMENT),
        qa: [
          {
            q: 'Falta um 6★ específico de um time de ponta (ex.: Camille, Liino ou Arcane). Como substituir sem quebrar a rotação?',
            a: 'Troque **sempre pela função e pelo elemento**, nunca só pela raridade: falta [[Camille|#/endfield/operadores/camille]] em Calor → entra [[Akekuri|#/endfield/operadores/akekuri]] (mesmo SP + Calor + Frontiers); falta [[Liino|#/endfield/operadores/liino]] em Elétrico → entra [[Ardelia|#/endfield/operadores/ardelia]] ou [[Antal|#/endfield/operadores/antal]] + [[Arclight|#/endfield/operadores/arclight]]; falta [[Arcane|#/endfield/operadores/arcane]] com [[Typhoeus|#/endfield/operadores/typhoeus]] → entra [[Fluorite|#/endfield/operadores/fluorite]] (3 acúmulos de Natureza por ciclo).',
          },
          {
            q: 'O Simulador de Times testa sobreposição de buffs e economia de SP de verdade?',
            a: '**Sim!** No [[Simulador de Times|#/endfield/times]] você monta qualquer quarteto com os 34 operadores e o simulador verifica automaticamente cobertura de **SP/Vanguarda**, **sustento**, **Posição 01**, **reações Arts possíveis** e compara sua escalação contra os **32 times catalogados**.',
          },
        ],
        links: [
          { label: 'Abrir o Simulador de Times e Catálogo completo (32 times)', to: '#/endfield/times', note: 'Monte seu quarteto e cheque SP, reações e sobreposição com times testados' },
          { label: 'Revisar rotações passo a passo', to: '#/endfield/guias/combate-e-rotacao', note: 'Sequência real de botões em Ink Melt, Dawnstar, Sundered Crush e Ink Lung' },
        ],
      },
    ],
  },
]

export const GUIDE_BY_SLUG: Record<string, Guide> = Object.fromEntries(GUIDES.map((g) => [g.slug, g]))
