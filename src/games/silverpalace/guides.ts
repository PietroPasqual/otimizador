/**
 * Guias completos de sistemas de Silver Palace, em português.
 * Baseados nos guias e fichas do Silver Palace Meta (https://www.silverpalacemeta.com/guides),
 * conferidos em novembro de 2026 sobre a build do beta fechado "Dichotomy".
 */

export interface GuideHighlight {
  value: string
  label: string
  note?: string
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

export interface GuideQa {
  q: string
  a: string
}

export interface GuideCallout {
  kind: 'tip' | 'warn' | 'example'
  title: string
  p: string[]
  list?: string[]
}

export interface GuideStep {
  title: string
  text: string
}

export interface GuideLink {
  label: string
  to: string
  note?: string
}

export interface GuideBlock {
  h?: string
  p?: string[]
  list?: string[]
  steps?: GuideStep[]
  table?: { head: string[]; rows: string[][]; caption?: string }
  compare?: GuideCompare
  callouts?: GuideCallout[]
  qa?: GuideQa[]
  links?: GuideLink[]
}

export interface Guide {
  slug: string
  title: string
  summary: string
  /** categoria curta, para o selo */
  tag: string
  minutes: number
  /** página de origem no Silver Palace Meta */
  source: string
  highlights: GuideHighlight[]
  blocks: GuideBlock[]
}

export const GUIDES: Guide[] = [
  {
    slug: 'visao-geral',
    title: 'Silver Palace: o que é, ciclo de combate e primeiros passos',
    summary: 'Lançamento, comparativo real Hugin vs Munin, ciclo de combate em 6 passos, quem carrega recurso fora de campo e por onde começar no dia 1.',
    tag: 'Básico',
    minutes: 10,
    source: '/guides/combat',
    highlights: [
      { value: '14/12/2026', label: 'Lançamento global', note: 'PC, PS5, iOS e Android (dados do beta "Dichotomy")' },
      { value: '15', label: 'Personagens no beta', note: '7 cinco estrelas + 8 quatro estrelas jogáveis' },
      { value: 'III barras', label: 'Energia do Reator', note: '1 barra dispara Assalto Tático + Catalisadores na troca' },
      { value: '40 s', label: 'Janela padrão de buffs', note: '22 dos 31 efeitos de equipe compartilham 40 s' },
    ],
    blocks: [
      {
        p: [
          'Silver Palace é um RPG de ação gacha da Elementa, ambientado em **Silvernia**, uma cidade vitoriana movida a **Silverium**. Você joga como o **Detetive** ([[Hugin|#/silver-palace/personagens/hugin]] ou [[Munin|#/silver-palace/personagens/munin]], à sua escolha no início da história), que retorna à cidade depois de três anos para investigar a morte de alguém próximo em meio a conspirações políticas e justiça frágil.',
          'O lançamento global está marcado para **14 de dezembro de 2026**, simultaneamente no **PC, PlayStation 5, iOS e Android**. Todas as análises, números e builds deste site vêm do segundo beta fechado, **"Dichotomy"** (julho a agosto de 2026): habilidades, multiplicadores, sets e regras de banner ainda podem ser ajustados até o lançamento.',
        ],
        compare: {
          title: 'Hugin vs Munin — qual Detetive escolher no início?',
          left: {
            label: 'Hugin',
            badge: '4º golpe + Carregado',
            points: [
              'Mesmos stats base no nv. 80 (`5.292 HP · 529 ATK · 529 DEF`), mesmo elemento **Gravitas** e mesmo kit de habilidades.',
              'Bate mais forte no **4º golpe básico (`288%` no nv. 20)** e no **ataque carregado**.',
              'Recompensa jogadores que fecham a sequência completa de básicos antes de disparar o tiro carregado (`+20%` dano de Ult).',
              'Ultimate praticamente empatada com a da Munin (diferença de apenas `0,3%`).',
            ],
          },
          right: {
            label: 'Munin',
            badge: 'Esquiva + Combo +6%',
            points: [
              'Mesmos stats base (`5.292 HP · 529 ATK · 529 DEF`), mesmo Campo de Gravidade com Dilatação Temporal e mesmos equipamentos.',
              '**14 dos 15 multiplicadores mudam:** o combo básico total é **`+6%` mais forte** no beta.',
              '**Contra-ataque de Esquiva Perfeita dispara para `670%` contra `412%` do Hugin** — enorme vantagem contra chefes agressivos!',
              'Premia estilo reativo focado em Esquivas Perfeitas contra golpes de brilho vermelho.',
            ],
          },
          verdict:
            '[[Hugin|#/silver-palace/personagens/hugin]] e [[Munin|#/silver-palace/personagens/munin]] **não são apenas skins**: se você gosta de caçar Esquiva Perfeita e punir chefes, [[Munin|#/silver-palace/personagens/munin]] tem números superiores no beta (`670%` vs `412%`); se prefere combos estáveis e tiros carregados, [[Hugin|#/silver-palace/personagens/hugin]] entrega a troca com sobra.',
        },
      },
      {
        h: 'O ciclo do combate em seis passos',
        p: [
          'Diferente de jogos focados apenas em apertar habilidades em recarga, Silver Palace recompensa ritmo defensivo e encadeamento de trocas. Toda luta gira em torno de uma única corrente contínua: **aparar → quebrar → Executar → Silverdrip → Energia do Reator → Assalto Tático → recomeçar**.',
        ],
        steps: [
          {
            title: 'Aparar (Parry) com toque curto',
            text: 'Aperte o botão no timing exato do golpe (**um toque seco, nunca segurar**) para desviar o ataque sem tomar dano e drenar uma fatia pesada da **barra de atordoamento** do inimigo. Em vários kits (como [[Hugin|#/silver-palace/personagens/hugin]]/[[Munin|#/silver-palace/personagens/munin]] e [[Bentham|#/silver-palace/personagens/bentham]]), aparar **não interrompe seu combo** e ainda gera recurso!',
          },
          {
            title: 'Esquiva Perfeita contra brilhos vermelhos',
            text: 'Agarrões, golpes em área larga e ataques com **brilho vermelho** não podem ser aparados. Desviar no instante certo ativa a **Esquiva Perfeita**, desacelera o tempo e abre um contra-ataque grátis de multiplicador altíssimo (em [[Munin|#/silver-palace/personagens/munin]], `670%`!).',
          },
          {
            title: 'Quebra de postura e Execução',
            text: 'Quando a barra de atordoamento do inimigo chega a zero, abre-se a **Execução**: o maior golpe da rotação, que aplica o estado **Enfraquecido**, buffa o esquadrão e gera **Silverdrip**.',
          },
          {
            title: 'Silverdrip acelera a Energia do Reator',
            text: 'O **Silverdrip** acumulado pelas Execuções e pelo combate enche rapidamente a barra compartilhada de **Energia do Reator**, dividida em até **III barras**.',
          },
          {
            title: 'Troca de personagem → Assalto Tático',
            text: 'Sempre que houver pelo menos **I barra de Energia do Reator**, trocar para um aliado dispara automaticamente o **Assalto Tático** de quem entra — golpe de entrada que já ativa recursos-chave (ex.: `+100` *Gravity Overdrive* no Detetive, `+40% Multiplicador de Amplitude` na [[Bentham|#/silver-palace/personagens/bentham]], ou `1 Carga Volt` na P1 de [[Rex|#/silver-palace/personagens/rex]]).',
          },
          {
            title: 'Catalisadores disparam junto do Assalto Tático',
            text: 'Os **Catalisadores** equipados no Reator de quem entrou disparam exatamente nesse Assalto Tático, entregando dano extra, cortes de defesa ou buffs coletivos — reiniciando o ciclo para a próxima janela de 40 segundos.',
          },
        ],
        callouts: [
          {
            kind: 'warn',
            title: 'Erro clássico de quem chega do beta: segurar o botão de aparar',
            p: [
              'O aparar de Silver Palace é um **toque curto no frame do impacto**, não uma postura de guarda contínua. Segurar o botão atrasa a janela de reação e faz você engolir golpes que deveriam rasgar a barra de atordoamento do chefe. Contra **brilhos vermelhos**, nem tente aparar: vá direto na Esquiva Perfeita.',
            ],
          },
        ],
      },
      {
        h: 'Quem carrega recurso no banco vs quem exige atenção em campo',
        p: [
          'Seu esquadrão tem **quatro personagens**, mas apenas **um fica em campo por vez**. A diferença entre rotações travadas e rotações fluidas está em saber **quais recursos enchem sozinhos no banco** e quais exigem gatilhos específicos:',
        ],
        table: {
          head: ['Personagem', 'Recurso próprio', 'Como carrega (banco vs campo)', 'Truque prático na rotação'],
          rows: [
            ['[[Cynthia II|#/silver-palace/personagens/cynthia-ii]]', '**Doçura**', '**`+6/s` passivo fora de campo**', 'Entre com Doçura cheia, solte o bumerangue + Ult para aplicar *Sweetness Overload* (`+10%` dano sofrido por `40 s`) e saia.'],
            ['[[Gratia|#/silver-palace/personagens/gratia]]', '**Memória Muscular**', '**`+5/s` passivo fora de campo**', 'Já entra pronta para levantar o escudo de `40% HP` (`20 s`, ou `30 s` na P1) e acionar `+12% ATK` em ressonância Glacies.'],
            ['[[Argos|#/silver-palace/personagens/argos]]', '**Confissão → Olhar Penetrante**', '**Enche sozinha fora de campo**', 'Troque para ele, solte o Carregado nv. 2 (na P1 já dá `+20%` dano ao time!) + Ultimate (`+1.000` a `+1.150 ATK` por `40 s`).'],
            ['[[Lorin|#/silver-palace/personagens/lorin]]', '**Malícia** *(Street Smarts)*', 'Em campo: `1º/2º` básicos dão só **`5`**, mas **`3º` e `5º` dão `20`**!', 'Use **cancelamento de esquiva** para chegar rápido ao `3º` e `5º` golpes — ela também tem `37,5%` de Bônus de Atordoamento nos nós (`50%` a mais que Alf).'],
            ['[[Alf|#/silver-palace/personagens/alf]]', '**Munição de Reserva**', 'Apenas **`0,2/s` fora de campo** (muito lenta!)', 'Não espere a munição regenerar no banco: a **Ultimate recarrega todas as `6` munições instantaneamente** (e a P1 enche `6` na Cabeçada).'],
            ['[[Bentham|#/silver-palace/personagens/bentham]]', '**Fundos → Ativos Líquidos**', 'Em campo + entrada de Assalto Tático', 'Entre via **Assalto Tático** para ativar `+40% Mult. de Amplitude` (e na P1 já recebe **`4 Ativos Líquidos`** na hora para chutes carregados).'],
          ],
          caption: 'Além dos recursos próprios, 22 dos 31 efeitos de equipe duram exatamente 40 segundos — descarregue os suportes que já carregaram no banco antes de chamar seu DPS.',
        },
      },
      {
        h: 'Glossário essencial das fichas',
        p: [
          'Quase todo termo em Silver Palace cumpre um papel mecânico distinto e não deve ser misturado com sistemas de outros gachas:',
        ],
        table: {
          head: ['Termo', 'O que é e por que importa'],
          rows: [
            ['**Atributo de Reator**', 'O tipo de dano (**Ignis, Glacies, Fulmen, Gravitas, Radiatio, Alba, Ferrugo**) e o Efeito de Ressonância cujo medidor o personagem enche no alvo.'],
            ['**Estilo de Combate**', 'A função real na luta: **DPS de habilidade**, **DPS de ressonância**, **Quebrador**, **Suporte** ou **Sobrevivência**.'],
            ['**Identidade**', 'Arquétipo de personalidade (**Herói, Guardião, Fora da lei, Vítima, Salvador, Testemunha**) que controla **compatibilidade de Motives** e **materiais de evolução** — nunca a vaga no time.'],
            ['**Silverdrip / Reator**', 'Silverdrip enche até **III barras de Energia do Reator**; gastar I barra na troca dispara **Assalto Tático + Catalisadores**.'],
            ['**Motive**', 'Equivalente às armas, puxado em banners próprios (garantia em **80 Revelações**) e ligado à Identidade.'],
            ['**Epifania**', '1 peça por personagem (nv. 20/40/60/70) com efeito fixo; **única peça do jogo com substats variáveis** (cópias sobem os substats).'],
            ['**Implementos**', '4 peças (cabeça, pescoço, secundária, acessório) com **stats 100% fixos** — já vêm no máximo e dão bônus de 4 peças.'],
            ['**Catalisadores**', 'Até 3 por Reator; disparam no Assalto Tático e consomem o teto compartilhado de **14 pontos de Poder do Reator**.'],
            ['**Psyches**', 'As 6 melhorias desbloqueadas com cópias do personagem (**I a VI**).'],
          ],
        },
      },
      {
        h: 'Roteiro sugerido para os primeiros dias',
        steps: [
          {
            title: 'Escolha Hugin ou Munin e domine o timing do aparar',
            text: 'O Detetive é um 5★ gratuito forte desde o minuto 1, dono do único Campo de Gravidade com Dilatação Temporal do elenco — perfeito para treinar aparar e Esquiva Perfeita.',
          },
          {
            title: 'Espere seu 1º cinco estrelas do banner padrão antes de fechar o núcleo',
            text: 'Os três 5★ do padrão ([[Gratia|#/silver-palace/personagens/gratia]], [[Rex|#/silver-palace/personagens/rex]] e [[Cynthia II|#/silver-palace/personagens/cynthia-ii]]) definem rotas completamente diferentes: [[Gratia|#/silver-palace/personagens/gratia]] fecha o núcleo Glacies com [[Bentham|#/silver-palace/personagens/bentham]] + [[Argos|#/silver-palace/personagens/argos]]; [[Rex|#/silver-palace/personagens/rex]] abre Fulmen; [[Cynthia II|#/silver-palace/personagens/cynthia-ii]] entra em qualquer quarteto.',
          },
          {
            title: 'Monte em volta de 1 atributo principal e 1–2 buffers de kit base',
            text: 'Priorize [[Argos|#/silver-palace/personagens/argos]], [[Gratia|#/silver-palace/personagens/gratia]], [[Firtho|#/silver-palace/personagens/firtho]], [[Red Rose|#/silver-palace/personagens/red-rose]] ou [[Gucia|#/silver-palace/personagens/gucia]] para empilhar buffs de `40 s` sem depender de Psyches, e concentre os `14 pts` de Poder em **dois Reatores completos**.',
          },
        ],
        qa: [
          {
            q: 'Se eu escolher Hugin no começo, fico travado nele ou dá para trocar para Munin depois?',
            a: 'No beta fechado "Dichotomy", a escolha entre [[Hugin|#/silver-palace/personagens/hugin]] e [[Munin|#/silver-palace/personagens/munin]] é feita na abertura da história e define qual versão do Detetive você pilota. Como **14 dos 15 multiplicadores variam** (principalmente o contra-ataque de Esquiva Perfeita: `670%` na Munin vs `412%` no Hugin), vale testar o estilo defensivo de ambos antes de confirmar — embora os dois limpem todo o conteúdo do beta sem dificuldade.',
          },
          {
            q: 'Por que Silver Palace parece mais punitivo se eu só apertar habilidades em recarga?',
            a: 'Porque **aparar e quebrar a barra de atordoamento alimentam o Silverdrip**, que gera a **Energia do Reator** para disparar **Assaltos Táticos + Catalisadores** nas trocas. Ignorar parries e Execuções seca suas barras do Reator e faz você perder metade dos buffs de entrada do time.',
          },
          {
            q: 'Os números deste guia valem para o lançamento final em 14/12/2026?',
            a: 'Todos os valores (`670%`, `1.561%`, `14 pontos`, `36.000 Cristais`, conjuntos de Implementos e Epifanias) foram conferidos no **beta fechado "Dichotomy"** (jul–ago/2026). A Elementa ainda pode ajustar multiplicadores, sets e regras de banner (como carryover de pity) no patch de lançamento — use estes guias para dominar os sistemas estruturais e confira novamente após 14/12/2026.',
          },
        ],
        links: [
          { label: 'Estilos, Identidades e Atributos', to: '#/silver-palace/guias/estilos-e-identidades', note: 'Veja o mapa completo com stats nv. 80 dos 15 personagens' },
          { label: 'Ressonância: os sete efeitos', to: '#/silver-palace/guias/ressonancia', note: 'Como encher medidores e escalar Amplitude' },
          { label: 'Planejador interativo de Times e Reator', to: '#/silver-palace/times', note: 'Simule quartetos e o orçamento de 14 pontos' },
        ],
      },
    ],
  },

  {
    slug: 'estilos-e-identidades',
    title: 'Estilos de Combate, Identidades e Atributos',
    summary: 'Os três eixos independentes de cada personagem, Striker DPS vs Resonance DPS lado a lado e a tabela completa com stats nv. 80 dos 15 personagens.',
    tag: 'Sistemas',
    minutes: 10,
    source: '/guides/combat-styles',
    highlights: [
      { value: '5', label: 'Estilos de Combate', note: 'Definem o papel real e os stats prioritários na luta' },
      { value: '6', label: 'Identidades', note: 'Valem só para passivas de Motives e materiais' },
      { value: '7', label: 'Atributos de Reator', note: '6 jogáveis no beta · Ferrugo ainda sem personagem' },
      { value: '698 ATK', label: 'Maior ATK base (nv. 80)', note: '"Cinderella" · Maior HP: Red Rose (6.791)' },
    ],
    blocks: [
      {
        p: [
          'Todo personagem em Silver Palace carrega **três rótulos independentes ao mesmo tempo**, e nenhum determina os outros dois: o **Estilo de Combate** define o papel em luta; o **Atributo de Reator** define o elemento e o medidor de Ressonância; a **Identidade** é um arquétipo de personalidade usado apenas por passivas de **Motives** e pelo **farm de materiais de evolução**.',
        ],
        callouts: [
          {
            kind: 'warn',
            title: 'O erro nº 1 ao ler fichas: achar que Identidade define papel',
            p: [
              'Existem **Salvadores** que são Quebradores ([[Captain Kaboom|#/silver-palace/personagens/captain-kaboom]]) e Suportes ([[Red Rose|#/silver-palace/personagens/red-rose]], [[Gucia|#/silver-palace/personagens/gucia]]), assim como **Guardiões** que são Quebradores ([[Lorin|#/silver-palace/personagens/lorin]]) ou Sobrevivência ([[Gratia|#/silver-palace/personagens/gratia]], [[Firtho|#/silver-palace/personagens/firtho]]). Para montar o quarteto, olhe **1º Estilo**, **2º Atributo** — e deixe a Identidade só para Motives e materiais.',
            ],
          },
        ],
      },
      {
        h: 'Os cinco Estilos de Combate',
        table: {
          head: ['Estilo', 'Função no quarteto', 'Stats principais', 'Personagens no beta (15)'],
          rows: [
            ['**DPS de habilidade** *(Striker DPS)*', 'Dano direto das próprias habilidades, independente da ressonância do time.', 'ATK, Taxa Crít., Dano Crít., Bônus de Dano', '[[Hugin|#/silver-palace/personagens/hugin]], [[Munin|#/silver-palace/personagens/munin]], [["Cinderella"|#/silver-palace/personagens/cinderella]] (3)'],
            ['**DPS de ressonância** *(Resonance DPS)*', 'Enche o medidor do atributo e faz o Efeito de Ressonância disparar **`+2` vezes extras**.', 'Coeficiente de Amplitude, Multiplicador de Amplitude, Exploração de Quebra', '[[Rex|#/silver-palace/personagens/rex]], [[Bentham|#/silver-palace/personagens/bentham]] (2)'],
            ['**Quebrador** *(Break Suppressor)*', 'Esvazia a barra de atordoamento para abrir Execuções e gerar Silverdrip + dano real na quebra.', 'Bônus de Atordoamento, Exploração de Quebra, ATK / Crít.', '[[Lorin|#/silver-palace/personagens/lorin]], [[Captain Kaboom|#/silver-palace/personagens/captain-kaboom]], [[Alf|#/silver-palace/personagens/alf]] (3)'],
            ['**Suporte** *(Combat Support)*', 'Tempo curto em campo; empilha buffs de `40 s` no time e debuffs no inimigo.', 'Eficiência de Ultimate (`150%+`), stat do buff (HP em [[Argos|#/silver-palace/personagens/argos]], Dano Crít. em [[Red Rose|#/silver-palace/personagens/red-rose]])', '[[Red Rose|#/silver-palace/personagens/red-rose]], [[Argos|#/silver-palace/personagens/argos]], [[Cynthia II|#/silver-palace/personagens/cynthia-ii]], [[Gucia|#/silver-palace/personagens/gucia]], [[Grimm|#/silver-palace/personagens/grimm]] (5)'],
            ['**Sobrevivência** *(Survival & Healing)*', 'Mantém o esquadrão vivo com escudo ou cura — e ambos entregam `+12% ATK` no kit base!', 'HP%, Bônus de Cura, Eficiência de Ultimate (`140%–150%+`)', '[[Gratia|#/silver-palace/personagens/gratia]], [[Firtho|#/silver-palace/personagens/firtho]] (2)'],
          ],
        },
      },
      {
        h: 'Striker DPS vs Resonance DPS: duas formas opostas de escalar dano',
        p: [
          'A bifurcação mais crítica de todo o sistema de builds está entre os dois arquétipos de DPS. Misturar buffers ou sets de um no outro desperdiça metade dos stats:',
        ],
        compare: {
          title: 'DPS de habilidade (Striker) vs DPS de ressonância (Resonance)',
          left: {
            label: 'DPS de habilidade (Striker)',
            badge: 'Taxa Crít. + Dano Crít.',
            points: [
              '**Quem são:** [["Cinderella"|#/silver-palace/personagens/cinderella]] (Ignis), [[Hugin|#/silver-palace/personagens/hugin]] e [[Munin|#/silver-palace/personagens/munin]] (Gravitas).',
              '**Motor de dano:** multiplicadores diretos de Básico, Carregado, Habilidade e Ultimate.',
              '**Melhores buffers:** [[Argos|#/silver-palace/personagens/argos]] (`+1.000` a `+1.150 ATK`), [[Cynthia II|#/silver-palace/personagens/cynthia-ii]] (`+10%` dano sofrido), [[Red Rose|#/silver-palace/personagens/red-rose]] (Ignis) e suportes com *The Red Shoes* (`+42%` Dano Crít.).',
              '**Sets-chave:** *Embers and Flame* (`>70%` Taxa Crít.), *Cinderella* (`+80%` básico), *The Morgue Street Murder* e *The Sword in Silvernia*.',
            ],
          },
          right: {
            label: 'DPS de ressonância (Resonance)',
            badge: 'Coeficiente + Mult. de Amplitude',
            points: [
              '**Quem são:** [[Rex|#/silver-palace/personagens/rex]] (Fulmen) e [[Bentham|#/silver-palace/personagens/bentham]] (Glacies — única DPS 4★ do beta!).',
              '**Motor de dano:** Passiva que faz o Efeito de Ressonância acertar **`+2` vezes extras** (3× rendimento por barra cheia).',
              '**Melhores buffers:** [[Gucia|#/silver-palace/personagens/gucia]] (`+10%+10%` Coeficiente; P1 `+42%` Mult.), aliados do **mesmo atributo** para encher o medidor rápido e suportes com *The Metamorphosis* (`+50%` Mult. de Amplitude).',
              '**Sets-chave:** *To Serve and Protect* (`+84%` Mult. acima de `50%` Coef.), *Bloodline Feud* (até `+125%` Mult.) e *Killing That Which You Love* (`100` de ressonância Glacies na Ult).',
            ],
          },
          verdict:
            'Regra de ouro: **nunca coloque [[Gucia|#/silver-palace/personagens/gucia]] ou *To Serve and Protect* em Striker DPS**, e **não sacrifique `50%` de Coeficiente de Amplitude para caçar Dano Crítico em [[Rex|#/silver-palace/personagens/rex]] ou [[Bentham|#/silver-palace/personagens/bentham]]**.',
        },
      },
      {
        h: 'As seis Identidades (para Motives e materiais)',
        table: {
          head: ['Identidade', 'Arquétipo', 'Personagens jogáveis no beta'],
          rows: [
            ['**Herói** *(Hero)*', 'Lidera pelo exemplo e carrega decisões difíceis.', '[[Hugin|#/silver-palace/personagens/hugin]], [[Munin|#/silver-palace/personagens/munin]], [[Rex|#/silver-palace/personagens/rex]], [[Alf|#/silver-palace/personagens/alf]] (4)'],
            ['**Guardião** *(Guardian)*', 'Defende um ideal com devoção feroz.', '[[Lorin|#/silver-palace/personagens/lorin]], [[Firtho|#/silver-palace/personagens/firtho]], [[Gratia|#/silver-palace/personagens/gratia]] (3)'],
            ['**Salvador** *(Saviour)*', 'Desafia a morte e o destino, e paga o preço.', '[[Red Rose|#/silver-palace/personagens/red-rose]], [[Captain Kaboom|#/silver-palace/personagens/captain-kaboom]], [[Gucia|#/silver-palace/personagens/gucia]] (3)'],
            ['**Testemunha** *(Witness)*', 'Observa, registra e passa a história adiante.', '[[Argos|#/silver-palace/personagens/argos]], [[Cynthia II|#/silver-palace/personagens/cynthia-ii]], [[Grimm|#/silver-palace/personagens/grimm]] (3)'],
            ['**Fora da lei** *(Outlaw)*', 'Movido por ambição ou vingança, faz o que for preciso.', '[["Cinderella"|#/silver-palace/personagens/cinderella]], [[Bentham|#/silver-palace/personagens/bentham]] (2)'],
            ['**Vítima** *(Victim)*', 'Preso às memórias do passado.', 'Ainda sem personagem jogável (já possui Motives e materiais no beta)'],
          ],
        },
      },
      {
        h: 'Mapa completo dos 15 personagens do beta (com stats nv. 80)',
        p: [
          'Clique em qualquer nome para abrir a ficha completa com rotação, build e Psyches I–VI:',
        ],
        table: {
          head: ['Personagem', 'Raridade / Atributo', 'Estilo / Identidade', 'Stats nv. 80 (HP / ATK / DEF)', 'Destaque real do kit'],
          rows: [
            ['[[Hugin|#/silver-palace/personagens/hugin]] / [[Munin|#/silver-palace/personagens/munin]]', '5★ grátis · Gravitas', 'Striker · Herói', '`5.292 / 529 / 529`', 'Únicos Gravitas; Campo de Gravidade com Dilatação Temporal (Munin `670%` esquiva; Hugin `288%` 4º golpe).'],
            ['[["Cinderella"|#/silver-palace/personagens/cinderella]]', '5★ limitado · Ignis', 'Striker · Fora da lei', '`5.433 / 698 / 485`', 'Maior ATK base do beta; `+55%` Taxa Crít. grátis no *Quenched* (`12 s`); melhor limpeza em área.'],
            ['[[Red Rose|#/silver-palace/personagens/red-rose]]', '5★ · Ignis', 'Suporte · Salvador', '`6.791 / 582 / 460`', 'Maior HP base do beta; até `+15%` dano Ignis (`40 s`) via *Rose Blooms* + buff de Dano Crít.'],
            ['[[Rex|#/silver-palace/personagens/rex]]', '5★ padrão · Fulmen', 'Resonance · Herói', '`6.015 / 523 / 630`', 'Maior DEF base e maior multiplicador de Ult (`1.561%`, devolve `120` Fúria); Fulmen acerta `+2×`.'],
            ['[[Gratia|#/silver-palace/personagens/gratia]]', '5★ padrão · Glacies', 'Sobrevivência · Guardião', '`6.209 / 523 / 606`', 'Escudo `40% HP` (`20 s`, `30 s` P1) + `+12% ATK` (`40 s`) em ressonância Glacies; P2 corta `8%–12%` DEF.'],
            ['[[Cynthia II|#/silver-palace/personagens/cynthia-ii]]', '5★ padrão · Alba', 'Suporte · Testemunha', '`6.209 / 523 / 606`', 'Única agrupadora contínua + debuff universal `+10%` dano sofrido (`40 s`; `+17,5%` na P1).'],
            ['[[Bentham|#/silver-palace/personagens/bentham]]', '4★ · Glacies', 'Resonance · Fora da lei', '`4.586 / 582 / 551`', 'Única DPS 4★; Glacies acerta `+2×` extras + `+40%` Mult. de Amplitude no Assalto Tático.'],
            ['[[Argos|#/silver-palace/personagens/argos]]', '4★ · Glacies', 'Suporte · Testemunha', '`5.115 / 493 / 595`', 'Maior ATK plano do jogo: **`+1.000` a `+1.150 ATK`** por `40 s` após Ult (escala em HP); P1 dá `+20%` dano.'],
            ['[[Gucia|#/silver-palace/personagens/gucia]]', '4★ · Alba', 'Suporte · Salvador', '`5.292 / 493 / 573`', '`+10%` Coeficiente na Ult (`40 s`) + `+10%` no Assalto Tático + corte de RES Alba (`5%–10%`); P1 dá `+42%` Mult.!'],
            ['[[Firtho|#/silver-palace/personagens/firtho]]', '4★ · Radiatio', 'Sobrevivência · Guardião', '`5.997 / 441 / 551`', 'Única curandeira direta + até `+12% ATK` (`40 s`) + `−20%` dano sofrido; P2 dá `+16%` Coeficiente!'],
            ['[[Lorin|#/silver-palace/personagens/lorin]]', '4★ · Fulmen', 'Quebrador · Guardião', '`5.468 / 564 / 463`', 'Maior Bônus de Atordoamento nos nós (`37,5%`); esquivas cancelam para o `3º/5º` golpe (`20` Malícia).'],
            ['[[Captain Kaboom|#/silver-palace/personagens/captain-kaboom]]', '4★ · Radiatio', 'Quebrador · Salvador', '`5.115 / 546 / 529`', 'Maior Exploração de Quebra; giros de Pressão + *Death of a Clerk* (`+125%` Dano Crít.) permitem carry híbrida.'],
            ['[[Alf|#/silver-palace/personagens/alf]]', '4★ · Ignis', 'Quebrador · Herói', '`4.762 / 546 / 573`', 'Única quebradora Ignis (`25%` Atordoamento nos nós); Ultimate recarrega as `6` munições de uma vez.'],
            ['[[Grimm|#/silver-palace/personagens/grimm]]', '4★ · Fulmen', 'Suporte · Testemunha', '`5.468 / 511 / 529`', '`−15%` RES Fulmen (`−20%` P1) + `+5%` dano Fulmen por `40 s`; especialista dedicado a [[Rex|#/silver-palace/personagens/rex]].'],
          ],
          caption: 'Stats base no nível 80 medidos no beta fechado "Dichotomy" (sem Motive, Implementos ou Epifania).',
        },
        qa: [
          {
            q: 'Por que a Identidade "Vítima" (Victim) aparece em Motives e materiais se não há nenhum personagem dela?',
            a: 'Porque o beta fechado "Dichotomy" liberou apenas 15 personagens jogáveis de um elenco maior previsto para o lançamento e os primeiros patches. Os materiais de evolução e Motives da Identidade **Vítima** já estão no cliente indicando que futuros banners trarão personagens dessa Identidade — **não farme materiais de Vítima no dia 1** até anunciar quem a usa.',
          },
          {
            q: 'Captain Kaboom é Quebradora mesmo ou dá para usar como DPS principal?',
            a: 'Ela consegue atuar perfeitamente como **carry híbrida**: com *Cogs of the City* (`+60` Exploração de Quebra + `+25%` Atordoamento nos carregados) e *Death of a Clerk* (até `5` acúmulos de `+25%` = **`+125% Dano Crítico`**), seus giros de Pressão derretem tanto a barra de postura quanto a barra de HP. Na **P1 (*Spinotrode Mender*)**, ela ainda **apara automaticamente** golpes durante os giros carregados!',
          },
          {
            q: 'Por que Lorin quebra postura mais rápido do que Alf mesmo ambas sendo Quebradoras 4★?',
            a: 'Dois motivos concretos de kit: (1) os nós de progressão da [[Lorin|#/silver-palace/personagens/lorin]] somam **`37,5%` de Bônus de Atordoamento** (`50%` a mais que os `25%` da [[Alf|#/silver-palace/personagens/alf]]); (2) [[Lorin|#/silver-palace/personagens/lorin]] não sofre com a recarga lenta de munição (`0,2/s` da [[Alf|#/silver-palace/personagens/alf]]) e ainda chega ao `3º` e `5º` golpes com cancelamentos de esquiva.',
          },
        ],
        links: [
          { label: 'Explorar fichas dos 15 personagens', to: '#/silver-palace/personagens', note: 'Filtre por Atributo, Estilo, Identidade e Raridade' },
          { label: 'Ressonância: os sete efeitos', to: '#/silver-palace/guias/ressonancia', note: 'Entenda como cada atributo escala no inimigo' },
        ],
      },
    ],
  },

  {
    slug: 'ressonancia',
    title: 'Ressonância: os sete efeitos e como explorá-los',
    summary: 'Por que não existem reações cruzadas, como funcionam os medidores por alvo, a tabela dos 7 efeitos, Salas AoE vs Chefes e a matemática da Amplitude.',
    tag: 'Sistemas',
    minutes: 10,
    source: '/guides/resonance',
    highlights: [
      { value: '7', label: 'Efeitos de Ressonância', note: '1 medidor independente por atributo em cada alvo' },
      { value: '0', label: 'Reações cruzadas', note: 'Ignis + Glacies NÃO cria derretimento nem combo' },
      { value: '+2×', label: 'Acertos extras (Rex/Bentham)', note: 'Triplicam o retorno de cada barra completada' },
      { value: '50%', label: 'Corte de Coef. de Amplitude', note: 'Gatilho de To Serve and Protect e Bloodline Feud' },
    ],
    blocks: [
      {
        p: [
          'Ao contrário de outros RPGs de ação, **Silver Palace não tem reações elementais entre atributos diferentes** (jogar Ignis sobre Glacies não gera derretimento nem multiplicador extra). Em vez disso, cada atributo que o seu time aplica cria um **medidor independente no inimigo**, exibido logo abaixo das barras de vida e de atordoamento.',
          'Causar dano **Ignis** enche apenas o medidor Ignis daquele alvo específico; quando a barra chega a `100%`, dispara o **Efeito de Ressonância** do atributo e o medidor zera. Duas regras práticas governam a montagem de times:',
        ],
        list: [
          '**O medidor é por alvo e por atributo:** o progresso acumulado em um inimigo não transfere para outro, e espalhar o quarteto em 3 ou 4 atributos faz cada medidor subir pela metade ou um terço da velocidade.',
          '**Um medidor em `90%` causa ZERO dano:** até fechar `100%`, a barra não entrega nada. Concentrar o time em **1 atributo principal** (2 a 3 membros iguais) gera muito mais explosões completas dentro da mesma janela de `40 s`.',
        ],
      },
      {
        h: 'Os sete Efeitos de Ressonância e onde cada um brilha',
        table: {
          head: ['Atributo', 'Efeito', 'O que faz ao completar 100%', 'Melhor cenário', 'Quem dispara no beta'],
          rows: [
            ['**Ignis** *(fogo)*', '**Extreme Heat**', 'Explosão de dano Ignis pesada no alvo; **`50%` do dano espalha** para inimigos próximos.', 'Salas cheias / ondas', '[["Cinderella"|#/silver-palace/personagens/cinderella]], [[Red Rose|#/silver-palace/personagens/red-rose]], [[Alf|#/silver-palace/personagens/alf]]'],
            ['**Glacies** *(gelo)*', '**Zero Degrees**', 'O alvo sofre dano Glacies contínuo por **`5 s`** ([[Bentham|#/silver-palace/personagens/bentham]] faz acertar **`+2×`** extras).', 'Alvo único / chefes', '[[Bentham|#/silver-palace/personagens/bentham]], [[Argos|#/silver-palace/personagens/argos]], [[Gratia|#/silver-palace/personagens/gratia]]'],
            ['**Fulmen** *(eletricidade)*', '**Superconductor**', 'Deixa o alvo *Sobrecarregado*: sofre dano Fulmen extra **a cada golpe recebido** ([[Rex|#/silver-palace/personagens/rex]] faz acertar **`+2×`** extras).', 'Chefes + golpes rápidos', '[[Rex|#/silver-palace/personagens/rex]], [[Lorin|#/silver-palace/personagens/lorin]], [[Grimm|#/silver-palace/personagens/grimm]]'],
            ['**Gravitas** *(gravidade)*', '**Dark Star**', 'Cria um Campo de Gravidade que **puxa inimigos em volta** e causa dano leve por **`5 s`**.', 'Salas cheias / controle', '[[Hugin|#/silver-palace/personagens/hugin]], [[Munin|#/silver-palace/personagens/munin]]'],
            ['**Radiatio** *(radiação)*', '**Decay**', 'Cria uma Zona de Decaimento no chão que causa dano leve a todos dentro por **`5 s`**.', 'Grupos agrupados', '[[Captain Kaboom|#/silver-palace/personagens/captain-kaboom]], [[Firtho|#/silver-palace/personagens/firtho]]'],
            ['**Alba** *(matéria pura)*', '**Disintegration**', 'Durante **`5 s`**, cada golpe aplica Infecção; **a cada `3` Infecções**, sai uma explosão pesada de dano Alba.', 'Alvo único / cadência alta', '[[Cynthia II|#/silver-palace/personagens/cynthia-ii]], [[Gucia|#/silver-palace/personagens/gucia]]'],
            ['**Ferrugo** *(ferrugem)*', '**Purification**', 'Desfere dois golpes de dano moderado com **`2 s` de intervalo**.', 'Alvo único', 'Ainda sem personagem jogável'],
          ],
          caption: 'Nota do beta: nos textos internos do cliente Dichotomy, os nomes de Alba e Ferrugo aparecem invertidos entre Disintegration e Purification; seguimos os ícones oficiais (ponto sujeito a correção no lançamento).',
        },
      },
      {
        h: 'Salas em área vs Chefes de alvo único',
        compare: {
          title: 'Qual Efeito de Ressonância escolher por tipo de conteúdo',
          left: {
            label: 'Salas cheias e ondas (AoE)',
            badge: 'Ignis · Gravitas · Radiatio',
            points: [
              '**Extreme Heat (Ignis):** espalha **`50%` da explosão** para todos ao redor — perfeito com [["Cinderella"|#/silver-palace/personagens/cinderella]] + [[Red Rose|#/silver-palace/personagens/red-rose]].',
              '**Dark Star (Gravitas):** puxa inimigos por `5 s`, somando controle ao Campo de Gravidade com Dilatação Temporal de [[Hugin|#/silver-palace/personagens/hugin]]/[[Munin|#/silver-palace/personagens/munin]].',
              '**Decay (Radiatio):** cria poça de dano no chão por `5 s` que pune grupos presos pelo bumerangue de [[Cynthia II|#/silver-palace/personagens/cynthia-ii]].',
            ],
          },
          right: {
            label: 'Chefes de alvo único (ST)',
            badge: 'Fulmen · Glacies · Alba',
            points: [
              '**Superconductor (Fulmen):** paga dano extra **por golpe recebido** — a cadência alta de [[Rex|#/silver-palace/personagens/rex]] (e seu `+2×` da Passiva) faz a barra de vida derreter.',
              '**Zero Degrees (Glacies):** [[Bentham|#/silver-palace/personagens/bentham]] triplica os acertos e, com *Killing That Which You Love*, aplica **`100` de ressonância Glacies instantânea** na Ultimate!',
              '**Disintegration (Alba):** estoura a cada `3` hits durante `5 s`, premiando atacantes rápidos quando [[Cynthia II|#/silver-palace/personagens/cynthia-ii]] e [[Gucia|#/silver-palace/personagens/gucia]] estão no time.',
            ],
          },
          verdict:
            'Se você quer um núcleo pronto para **chefes de alvo único** gastando o mínimo de 5★, **Glacies** ([[Bentham|#/silver-palace/personagens/bentham]] + [[Argos|#/silver-palace/personagens/argos]] + [[Gratia|#/silver-palace/personagens/gratia]]) e **Fulmen** ([[Rex|#/silver-palace/personagens/rex]] + [[Grimm|#/silver-palace/personagens/grimm]] + [[Lorin|#/silver-palace/personagens/lorin]]) dominam o beta; para **ondas**, **Ignis** com [["Cinderella"|#/silver-palace/personagens/cinderella]] não tem concorrência.',
        },
      },
      {
        h: 'A matemática da Ressonância: Coeficiente, Multiplicador e Quebra',
        p: [
          'Enquanto **Striker DPS** escalam com Taxa Crítica e Dano Crítico, **Resonance DPS** ([[Rex|#/silver-palace/personagens/rex]] e [[Bentham|#/silver-palace/personagens/bentham]]) usam três atributos exclusivos para transformar o Efeito de Ressonância na principal fatia do dano:',
        ],
        list: [
          '**Coeficiente de Amplitude:** é a **"Taxa Crítica"** dos Efeitos de Ressonância — a chance percentual de o disparo amplificar. Também funciona como **corte de `50%`** para dobrar os melhores sets do jogo!',
          '**Multiplicador de Amplitude:** é o **"Dano Crítico"** da Ressonância — quanto o disparo multiplica ao ativar.',
          '**Exploração de Quebra:** acelera simultaneamente a **redução de defesa** e o **enchimento dos medidores de Ressonância**, entregando mais barras completas dentro da mesma janela de `40 s`.',
        ],
        callouts: [
          {
            kind: 'example',
            title: 'Conta fechada: como Rex e Bentham explodem o Multiplicador de Amplitude',
            p: [
              'Tanto [[Rex|#/silver-palace/personagens/rex]] quanto [[Bentham|#/silver-palace/personagens/bentham]] têm Passiva que faz o Efeito de Ressonância acertar **`+2` vezes extras**. Veja o empilhamento real acima do corte de **`50%` de Coeficiente**:',
            ],
            list: [
              '**[[Gucia|#/silver-palace/personagens/gucia]] (kit base + P1):** `+10%` Coeficiente na Ult (`40 s`) + `+10%` no Assalto Tático do banco — e na **P1** soma **`+42%` Multiplicador de Amplitude** por `40 s`!',
              '**Implemento *To Serve and Protect*:** `+42%` base + outros **`+42%` acima de `50%` Coeficiente = `+84%` Multiplicador de Amplitude**.',
              '**Epifania *Bloodline Feud* (nv. 70):** `+15%` Coeficiente + cada `1%` acima de `50%` vira `2,5%` de Multiplicador (teto de **`+125%`!**).',
              '**Suporte do mesmo atributo com *The Metamorphosis* (nv. 40):** soma mais **`+50%` de Multiplicador de Amplitude** para todos do mesmo atributo!',
            ],
          },
          {
            kind: 'warn',
            title: 'Não desperdice Amplitude em Striker DPS',
            p: [
              'Em [["Cinderella"|#/silver-palace/personagens/cinderella]], [[Hugin|#/silver-palace/personagens/hugin]] ou [[Munin|#/silver-palace/personagens/munin]], a fração de dano vinda do Efeito de Ressonância é pequena perto das habilidades diretas. Colocar [[Gucia|#/silver-palace/personagens/gucia]] ou *To Serve and Protect* neles quase não move o DPS — troque por ATK, Crítico e Dano Elemental/Básico.',
            ],
          },
        ],
        qa: [
          {
            q: 'Por que os textos de Alba e Ferrugo aparecem trocados em alguns prints do beta?',
            a: 'Na build "Dichotomy", as strings de descrição de **Disintegration** e **Purification** apareceram trocadas frente aos ícones oficiais de **Alba** e **Ferrugo**. Como não há personagem jogável de Ferrugo no beta e [[Cynthia II|#/silver-palace/personagens/cynthia-ii]] + [[Gucia|#/silver-palace/personagens/gucia]] disparam a mecânica de Infecção/explosão a cada 3 acertos, seguimos a correspondência dos ícones até o patch final.',
          },
          {
            q: 'Exploração de Quebra vale a pena em Resonance DPS ou só em Quebradores?',
            a: 'Vale nos dois! Além de acelerar a queda da defesa inimiga, **Exploração de Quebra aumenta diretamente a velocidade com que você enche o medidor de Ressonância**. Como um medidor em `90%` vale zero, encurtar o tempo até `100%` adiciona disparos extras de *Superconductor* ou *Zero Degrees* dentro da janela de `40 s`.',
          },
          {
            q: 'Dá certo usar dois DPS de atributos diferentes (ex.: "Cinderella" + Rex) para estourar dois medidores?',
            a: 'Na prática, perde muito rendimento: cada DPS compete pelo mesmo tempo em campo, os dois medidores enchem pela metade da velocidade e você ainda perde os **6 equipamentos exclusivos de mesmo atributo** (*City Grime Alliance*, *The Metamorphosis*, *Frustrations of Youth* etc.). O formato vencedor é **1 DPS + 2 a 3 aliados alinhados**.',
          },
        ],
        links: [
          { label: 'Montagem de time, Psyches e Reator', to: '#/silver-palace/guias/montagem-de-time', note: 'Veja as rotações passo a passo dos 4 núcleos do beta' },
          { label: 'Equipamentos, BiS e tabela de metas', to: '#/silver-palace/guias/equipamentos', note: 'Como cruzar 50% de Coeficiente e 150% de Multiplicador' },
        ],
      },
    ],
  },

  {
    slug: 'montagem-de-time',
    title: 'Montagem de time, janela de 40 segundos e Reator',
    summary: 'Os 5 buffers de kit base, tabela de Psyches P1/P2 que mudam times, rotações dos 4 núcleos, 7+7 vs 7+3+3+1 no Reator e os 6 itens de mesmo atributo.',
    tag: 'Times',
    minutes: 12,
    source: '/guides/team-building',
    highlights: [
      { value: '40 s', label: 'Janela sincronizada', note: '22 dos 31 efeitos de equipe duram exatamente 40 s' },
      { value: '5 + 2', label: 'Buffers e debuffers P0', note: '5 buffers de kit base + Cynthia II e Grimm' },
      { value: '14 pts', label: 'Teto de Poder do Reator', note: '1º slot = 1 · 2º = +2 · 3º = +4 (total 7 por char)' },
      { value: '6 itens', label: 'Bônus de mesmo atributo', note: '1 Motive + 1 Implemento + 4 Epifanias' },
    ],
    blocks: [
      {
        p: [
          'Montar um quarteto forte em Silver Palace obedece a **quatro decisões claras**: (1) escolha **um DPS principal** (Striker ou Resonance); (2) inclua **pelo menos um dos cinco buffers de kit base** que funcionam sem cópias; (3) **alinhe o Atributo de Reator** do maior número possível de aliados; e (4) respeite o limite de **14 pontos de Poder**, que comporta no máximo **dois Reatores completos**.',
        ],
      },
      {
        h: 'Os 5 buffers de kit base (P0) + 2 debuffers universais',
        p: [
          'Todos os 15 personagens do beta exibem algum efeito de equipe na ficha, mas boa parte fica trancada em Psyches. Apenas **cinco personagens** entregam buffs ofensivos ao time já na cópia zero (**P0**) — somados a [[Cynthia II|#/silver-palace/personagens/cynthia-ii]] e [[Grimm|#/silver-palace/personagens/grimm]] nos debuffs:',
        ],
        table: {
          head: ['Personagem', 'Atributo', 'Efeito para o time no kit base (P0)', 'Gatilho e duração'],
          rows: [
            ['[[Argos|#/silver-palace/personagens/argos]] *(4★)*', 'Glacies', '**`+1.000` de ATK** (`+10` por ponto de HP escalado, até **`+150`** = **`+1.150 ATK`**). Universal!', 'Ultimate · **`40 s`**'],
            ['[[Gratia|#/silver-palace/personagens/gratia]] *(5★)*', 'Glacies', 'Escudo de **`40%` do HP** (`20 s`) + **`+12%` de ATK** ao time.', 'Ressonância Glacies · **`40 s`**'],
            ['[[Firtho|#/silver-palace/personagens/firtho]] *(4★)*', 'Radiatio', '**`+1,5%` de ATK por acúmulo** (até `8` = **`+12%`**) + cura contínua + **`−20%` dano sofrido**.', 'Habilidade *Second Heart* · **`40 s`**'],
            ['[[Red Rose|#/silver-palace/personagens/red-rose]] *(5★)*', 'Ignis', '**`+3%` de dano Ignis** por *Rose Bloom* detonado (até `5` = **`+15%`**) + buff de Dano Crít.', 'Explodir *Rose Blooms* · **`40 s`**'],
            ['[[Gucia|#/silver-palace/personagens/gucia]] *(4★)*', 'Alba', '**`+10%` Coeficiente de Amplitude** ao time + **`+10%`** a quem entra de Assalto Tático + corte de RES Alba (`5%–10%`).', 'Ultimate · **`40 s`**'],
            ['[[Cynthia II|#/silver-palace/personagens/cynthia-ii]] *(debuff, 5★)*', 'Alba', '*Sweetness Overload*: inimigos sofrem **`+10%` de dano** (universal) + agrupamento contínuo.', 'Habilidade / Ult · **`40 s`**'],
            ['[[Grimm|#/silver-palace/personagens/grimm]] *(debuff, 4★)*', 'Fulmen', '*Full Exposé*: **`−15%` RES Fulmen** no alvo + **`+5%` dano Fulmen** ao time.', 'Foto + Ultimate · **`40 s`**'],
          ],
        },
      },
      {
        h: 'Psyches I e II que realmente mudam times (atenção aos 4★!)',
        p: [
          'Nem toda cópia é apenas número pequeno: vários **4★ do beta ganham saltos gigantescos já na Psyche I ou II**, transformando suportes acessíveis em peças de teto de meta:',
        ],
        table: {
          head: ['Personagem', 'Psyche-chave', 'O que destrava (verificado no beta)', 'Impacto no quarteto'],
          rows: [
            ['[[Argos|#/silver-palace/personagens/argos]] *(4★)*', '**P1** *(City Wanderer)*', 'Com *Olhar Penetrante*, o Carregado nv. 2 dá **`+20%` de dano ao time**.', 'Soma `+20%` dano ao seu `+1.150 ATK` — vira o melhor suporte 4★ universal do jogo!'],
            ['[[Gucia|#/silver-palace/personagens/gucia]] *(4★)*', '**P1** *(Supernatural Enthusiast)*', 'Após a Ultimate, o time ganha **`+42%` de Multiplicador de Amplitude por `40 s`**.', 'Salto monstruoso para [[Rex|#/silver-palace/personagens/rex]] e [[Bentham|#/silver-palace/personagens/bentham]] (praticamente um Implemento extra!).'],
            ['[[Firtho|#/silver-palace/personagens/firtho]] *(4★)*', '**P2** *(Fate-Defying Lancet)*', 'O buff de *Second Heart* também dá **`+16%` de Coeficiente de Amplitude** ao time.', 'Transforma a curandeira em bateria de Amplitude para cruzar o corte de `50%`!'],
            ['[[Bentham|#/silver-palace/personagens/bentham]] *(4★)*', '**P1** *(Orchestrator)*', 'O **Assalto Tático já dá `4` Ativos Líquidos** + 4º básico gera `1` (ou `2` gastando Fundo).', 'Elimina o aquecimento lento de rotação da única DPS 4★ do beta.'],
            ['[[Grimm|#/silver-palace/personagens/grimm]] *(4★)*', '**P1** *(Mouthpiece or Propagandist?)*', '*Full Exposé* reduz mais **`−5%` RES Fulmen** (`−20%` no total).', 'Multiplica diretamente [[Rex|#/silver-palace/personagens/rex]] contra chefes resistentes.'],
            ['[[Captain Kaboom|#/silver-palace/personagens/captain-kaboom]] *(4★)*', '**P1** *(Spinotrode Mender)*', '**Apara sozinha** ataques recebidos durante os giros carregados.', 'Conforto absurdo em salas lotadas; deixa girar sem medo de interrupção.'],
            ['[[Cynthia II|#/silver-palace/personagens/cynthia-ii]] *(5★)*', '**P1 / P2**', 'P1: **`+7,5%` dano sofrido** (`+17,5%` total). P2: `+30%` Eficiência de Ult e Ult de **`8 s`** aplicando debuff em área.', 'Escala de debuff universal difícil de substituir.'],
            ['[[Gratia|#/silver-palace/personagens/gratia]] *(5★)*', '**P1 / P2**', 'P1: escudo `+10%` mais forte por **`30 s`**. P2: Assalto Tático reduz **`8%` a `12%` DEF por `40 s`**!', 'Na P2, vira tanque + buffer de ATK + redutora de DEF numa única vaga!'],
            ['[["Cinderella"|#/silver-palace/personagens/cinderella]] *(5★)*', '**P2** *(The Stolen Silver Allegory)*', 'Tiros rápidos de *Re-Smelt* custam **`−50%`**, carregado aprimorado causa **`+145%`** e **pausa o tempo do *Quenched***!', 'Estende na prática a janela de `+55%` Taxa Crít. grátis.'],
          ],
          caption: 'Para contas F2P: nunca persiga P1/P2 de 5★ antes de fechar o elenco, mas celebre qualquer P1 de Argos, Gucia ou Bentham e P2 de Firtho que vier nos banners!',
        },
      },
      {
        h: 'A janela de 40 segundos e as rotações dos 4 núcleos',
        p: [
          'Dos 31 efeitos de equipe do elenco inteiro, **22 duram exatamente 40 segundos** — quase sempre ligados à **Ultimate**. Toda rotação de alto dano descarrega as Ultimates dos suportes em sequência para que todos os relógios de `40 s` corram juntos enquanto o DPS assume o campo:',
        ],
        callouts: [
          {
            kind: 'example',
            title: 'Núcleo Glacies (Resonance): Bentham + Argos + Gratia + Gucia',
            p: ['O quarteto mais acessível e completo do beta (exige apenas um 5★ padrão, [[Gratia|#/silver-palace/personagens/gratia]]):'],
            list: [
              '1. Entre com [[Gratia|#/silver-palace/personagens/gratia]] (Memória Muscular cheia no banco) → escudo de `40% HP` e ressonância Glacies (`+12% ATK` por `40 s`).',
              '2. Troque para [[Argos|#/silver-palace/personagens/argos]] (Confissão pronta) → Carregado nv. 2 (P1 `+20%` dano) + **Ultimate** (`+1.000` a `+1.150 ATK` por `40 s`).',
              '3. Troque para [[Gucia|#/silver-palace/personagens/gucia]] → Habilidade carregada + **Ultimate** (`+10%` Coeficiente; P1 `+42%` Mult. de Amplitude por `40 s`).',
              '4. Entre com [[Bentham|#/silver-palace/personagens/bentham]] via **Assalto Tático** (`+40%` Mult. de Amplitude + `+10%` Coeficiente do banco da [[Gucia|#/silver-palace/personagens/gucia]] + `4 Ativos Líquidos` na P1) e encadeie *Spot Check* + chutes carregados + Ult (*Killing That Which You Love* injeta `100` de ressonância Glacies)!',
            ],
          },
          {
            kind: 'example',
            title: 'Núcleo Ignis (Striker Crítico): "Cinderella" + Red Rose + Alf + Firtho (ou Argos)',
            p: ['Explosão de área centrada nos `12 s` do *Quenched*:'],
            list: [
              '1. [[Firtho|#/silver-palace/personagens/firtho]] usa *Second Heart* (cura + `+12% ATK` + `−20%` dano + até `+42%` Dano Crít. com *The Priest and the Bread Thief*) — ou [[Argos|#/silver-palace/personagens/argos]] na Ult (`+1.150 ATK`).',
              '2. [[Alf|#/silver-palace/personagens/alf]] derruba a barra de postura (usando a Ult para recarregar as `6` munições) e [[Red Rose|#/silver-palace/personagens/red-rose]] planta *Rose Blooms* no chão.',
              '3. [["Cinderella"|#/silver-palace/personagens/cinderella]] entra detonando os *Rose Blooms* (`+15%` Ignis), dispara *Carriage of Conflagration* abrindo `12 s` de *Quenched* (`+55%` Taxa Crít. grátis → excesso vira ATK na Epifania *Cinderella*!) e fecha com a segunda carruagem.',
            ],
          },
          {
            kind: 'example',
            title: 'Núcleo Fulmen (Resonance): Rex + Grimm + Lorin + Gucia',
            p: ['Pressão máxima contra chefes de alvo único:'],
            list: [
              '1. [[Grimm|#/silver-palace/personagens/grimm]] marca *Alvo da Notícia*, dispara *Full Exposé* (`−15%` RES Fulmen; `−20%` na P1) e liga a **Ultimate** (`40 s` + `+50%` Mult. de Amplitude se usar *The Metamorphosis*).',
              '2. [[Lorin|#/silver-palace/personagens/lorin]] usa cancelamentos de esquiva (`3º/5º` golpe = `20` Malícia) para abrir a Execução; [[Gucia|#/silver-palace/personagens/gucia]] solta a Ultimate (`+10%` Coeficiente; P1 `+42%` Mult.).',
              '3. [[Rex|#/silver-palace/personagens/rex]] entra acumulando *Cargas Volt* em *Adaptive Rule* + Golpes de Assinatura (`+28% ATK`) e descarrega a **Ultimate (`1.561%` — maior multiplicador do beta)** devolvendo `120` de Fúria para manter *Superconductor* estourando sem parar.',
            ],
          },
          {
            kind: 'example',
            title: 'Núcleo Gravitas (Striker Crítico): Hugin ou Munin + Captain Kaboom + Argos + Gratia',
            p: ['Como não existe suporte Gravitas dedicado, o time empilha buffers universais + controle de grupo:'],
            list: [
              '1. [[Gratia|#/silver-palace/personagens/gratia]] sobe o escudo (`40% HP`) e [[Argos|#/silver-palace/personagens/argos]] entrega **`+1.000` a `+1.150 ATK`** por `40 s` (+ *The Red Shoes* `+42%` Dano Crít.).',
              '2. [[Hugin|#/silver-palace/personagens/hugin]] / [[Munin|#/silver-palace/personagens/munin]] entra de Assalto Tático (`+100` *Gravity Overdrive* + `+13%` Gravitas de *The Morgue Street Murder*), dispara Tiro Carregado (`+20%` dano de Ult) e abre o **Campo de Gravidade** com Dilatação Temporal.',
              '3. Com os inimigos presos e lentos, [[Captain Kaboom|#/silver-palace/personagens/captain-kaboom]] entra girando com Pressão e *Death of a Clerk* (`+125%` Dano Crít.) para quebrar e finalizar.',
            ],
          },
        ],
      },
      {
        h: 'O orçamento de 14 pontos de Poder do Reator',
        p: [
          'Cada personagem equipa até **3 Catalisadores**, mas o custo dobra a cada espaço no mesmo Reator: **`1º` encaixe = `1 pt` · `2º` encaixe = `+2 pts` (`3` total) · `3º` encaixe = `+4 pts` (`7` total)**. O quarteto divide um limite único que sobe com o **Nível de Crise**: **`3 → 7 → 14 pontos`**.',
        ],
        compare: {
          title: 'Reator 7+7+0+0 vs 7+3+3+1 (ambos usam 14/14 pts)',
          left: {
            label: '7 + 7 + 0 + 0 (2 Reatores completos)',
            badge: 'Padrão de fim de jogo',
            points: [
              'Fecha os **3 encaixes (`7 pts`)** no **DPS principal** e no **buffer/sub-DPS que mais entra por Assalto Tático**.',
              'Deixa os outros dois aliados vazios (`0` e `0`), concentrando todos os Catalisadores raros onde eles disparam com maior frequência.',
              'Exemplos clássicos: [[Bentham|#/silver-palace/personagens/bentham]] (`7`) + [[Argos|#/silver-palace/personagens/argos]] (`7`); [[Rex|#/silver-palace/personagens/rex]] (`7`) + [[Gucia|#/silver-palace/personagens/gucia]] (`7`); [["Cinderella"|#/silver-palace/personagens/cinderella]] (`7`) + [[Red Rose|#/silver-palace/personagens/red-rose]] (`7`).',
            ],
          },
          right: {
            label: '7 + 3 + 3 + 1 (1 completo + 2 médios + 1 leve)',
            badge: 'Transição / múltiplos suportes',
            points: [
              'Mantém o **DPS em 3 encaixes (`7 pts`)** e coloca **2 encaixes (`3 pts`)** em dois suportes + **1 encaixe (`1 pt`)** no quarto membro.',
              'Brilha quando você ainda não farmou 6 Catalisadores de elite para justificar dois 3ºs espaços (custo `4` cada).',
              'Excelente se dois suportes precisam disparar Catalisadores de redução/suporte em trocas alternadas.',
            ],
          },
          verdict:
            'Use **`7+3+3+1`** enquanto estiver farmando *Testes de Avanço (Mental Breakthrough)* e migre para **`7+7+0+0`** assim que tiver 3 Catalisadores de alto impacto para o DPS e para o suporte central. Desequipar devolve o Poder na hora — teste tudo no [[Planejador de Times e Reator|#/silver-palace/times]]!',
        },
      },
      {
        h: 'Os seis bônus que premiam compartilhar o Atributo de Reator',
        p: [
          'Como não há reações cruzadas, concentrar membros no **mesmo Atributo de Reator** acelera o medidor de Ressonância e libera **seis equipamentos exclusivos de mesmo atributo**:',
        ],
        table: {
          head: ['Tipo', 'Nome do item', 'Bônus exclusivo para aliados do MESMO atributo'],
          rows: [
            ['**Motive**', '**The Resurrection Mystery**', '**`+7%` de dano** no refino 1 até **`+14%`** no refino 5.'],
            ['**Implemento (4p)**', '**City Grime Alliance**', '**`+8%` de dano** para todos do mesmo atributo do portador.'],
            ['**Epifania (nv. 20)**', '**Frustrations of Youth**', '`+50%` Eficiência de Ult (`25%+25%`) e **`+50%` de Dano Crítico** (ouro para suportes de Striker DPS).'],
            ['**Epifania (nv. 40)**', '**The Metamorphosis**', '`+50%` Eficiência de Ult (`25%+25%`) e **`+50%` de Multiplicador de Amplitude** (BiS de [[Grimm|#/silver-palace/personagens/grimm]]!).'],
            ['**Epifania (nv. 60)**', "**The Hero's Shoulder**", '`+55%` Eficiência de Ult (`30%+25%`) e até **`+10%` de dano do atributo** (`25%` do bônus do portador + `5%`).'],
            ['**Epifania (nv. 70)**', '**The Price of Safe Passage**', '`+57,5%` Eficiência de Ult (`32,5%+25%`) e até **`+30%` de ATK** (`1%` por `100 ATK` do portador).'],
          ],
        },
        callouts: [
          {
            kind: 'warn',
            title: 'Atritos reais de kit para evitar',
            p: [
              '[[Red Rose|#/silver-palace/personagens/red-rose]] perde a metade Ignis com [[Hugin|#/silver-palace/personagens/hugin]]/[[Munin|#/silver-palace/personagens/munin]] (Gravitas); [[Grimm|#/silver-palace/personagens/grimm]] não entrega nada fora de times **Fulmen** ([[Rex|#/silver-palace/personagens/rex]]); [[Gucia|#/silver-palace/personagens/gucia]] quase não ajuda Striker DPS; e juntar **3 ou mais personagens famintos por tempo de campo** desperdiça a janela sincronizada de `40 s`.',
            ],
          },
        ],
        qa: [
          {
            q: 'Posso usar Red Rose num time com Hugin ou Munin só pelo buff de Dano Crítico?',
            a: 'Funciona como quebra-galho no começo, mas desperdiça metade do kit dela (`+15%` dano **Ignis** dos *Rose Blooms* e o alinhamento para *Frustrations of Youth*). Em times do Detetive, [[Argos|#/silver-palace/personagens/argos]] (`+1.150 ATK` + *The Red Shoes* `+42%` Dano Crít.) ou [[Cynthia II|#/silver-palace/personagens/cynthia-ii]] (`+10%` dano sofrido + agrupamento) entregam bem mais.',
          },
          {
            q: 'Por que quase ninguém usa 3+3+3+3 (12/14 pontos) no fim de jogo?',
            a: 'Dois motivos: você joga **`2` pontos de Poder no lixo (`12/14`)** e ainda obriga suportes que mal entram por Assalto Tático a ocupar Catalisadores que fariam muito mais diferença no 3º encaixe do seu DPS principal.',
          },
          {
            q: 'Colocar Cynthia II (Alba) num time Ignis ou Glacies quebra os equipamentos de mesmo atributo?',
            a: 'Não! Os seis itens de mesmo atributo checam apenas o **atributo de quem equipa aquele item**. Se [[Red Rose|#/silver-palace/personagens/red-rose]] (Ignis) usa *City Grime Alliance*, ela ainda buffa [["Cinderella"|#/silver-palace/personagens/cinderella]] e [[Alf|#/silver-palace/personagens/alf]] normalmente — apenas [[Cynthia II|#/silver-palace/personagens/cynthia-ii]] (Alba) fica de fora daquele bônus específico e paga sua vaga com *Sweetness Overload* (`+10%` universal) + *The Barber of Meadow* (`+10%` dano ao time).',
          },
        ],
        links: [
          { label: 'Abrir o Planejador interativo de Times e Reator', to: '#/silver-palace/times', note: 'Carregue os 4 núcleos prontos e simule os 14 pontos de Poder' },
          { label: 'Equipamentos, BiS dos 15 personagens e metas', to: '#/silver-palace/guias/equipamentos', note: 'Confira o Melhor Implemento + Epifania de cada personagem' },
        ],
      },
    ],
  },

  {
    slug: 'equipamentos',
    title: 'Equipamentos: Implementos, Epifanias, metas e Catalisadores',
    summary: 'Sistema sem RNG nos conjuntos, tabela completa de BiS (Implemento + Epifania) dos 15 personagens, tabela de metas (thresholds) e catálogo pesquisável.',
    tag: 'Sistemas',
    minutes: 12,
    source: '/guides/equipment',
    highlights: [
      { value: '0%', label: 'RNG nos Implementos', note: 'Stats 100% fixos e já chegam no nível máximo' },
      { value: '12', label: 'Conjuntos de Implementos', note: '4 peças por personagem · 2º efeito pede meta' },
      { value: '30', label: 'Epifanias catalogadas', note: 'Níveis 20/40/60/70 · única peça com substats' },
      { value: '1+2+4=7', label: 'Custo de 1 Reator', note: '3 Catalisadores = 7 dos 14 pontos do time' },
    ],
    blocks: [
      {
        p: [
          'A maior diferença estrutural de Silver Palace frente à maioria dos gachas é que **ele eliminou o farm infinito de substat aleatório nos conjuntos de 4 peças**. Além do **Motive** (arma), cada personagem equipa **4 Implementos**, **1 Epifania** e até **3 Catalisadores** no Reator.',
          'Toda peça de **Implemento** do mesmo conjunto, slot e raridade nasce **exatamente igual e já no nível máximo** — ou seja, existe uma **build matemática fechada por personagem**, e seu foco vai para **combinar Implemento + Epifania que cruzem as metas (thresholds)** em vez de rolar substats no escuro.',
        ],
        compare: {
          title: 'Implementos (4 peças) vs Epifania (1 peça) — onde está a progressão?',
          left: {
            label: 'Implementos (4 peças)',
            badge: '0% RNG · Nível máximo',
            points: [
              '**4 slots:** cabeça, pescoço, arma secundária e acessório.',
              '**Stats 100% fixos:** duas peças iguais têm números idênticos e já nascem evoluídas.',
              '**Função:** definir o bônus de conjunto de 4 peças — quase todos trazem uma **meta (threshold)** que libera a segunda metade do efeito.',
              '**Farm:** pegou a raridade roxa do conjunto certo uma vez, acabou o farm daquele conjunto!',
            ],
          },
          right: {
            label: 'Epifania (1 peça)',
            badge: 'Única peça com substats',
            points: [
              '**1 slot por personagem** entre **30 Epifanias** (níveis `20`, `40`, `60` ou `70`).',
              'O **efeito principal é fixo**, mas os **substats são variáveis** — cópias repetidas evoluem os substats (não mudam o efeito).',
              '**Função:** atuar como **alavanca de meta**, entregando `+50%` Eficiência de Ult (*The Red Shoes*), `+15%` Coeficiente (*Bloodline Feud*) ou conversões de excesso em até `+125%` Dano Crít./Amplitude!',
              '**Farm:** é aqui que você investe refinamentos depois que os Implementos estão fechados.',
            ],
          },
          verdict:
            'Feche primeiro o **Implemento 4p certo** de cada membro do time (rápido e sem RNG); depois use a **Epifania** para bater a meta exata (`150%` Eficiência de Ult, `70%` Taxa Crít. ou `50%` Coeficiente de Amplitude) que liga a segunda metade do conjunto.',
        },
      },
      {
        h: 'Tabela BiS completa: Melhor Implemento + Melhor Epifania dos 15 personagens',
        p: [
          'Consulta direta conferida nas 15 fichas do beta fechado "Dichotomy" (clique no nome para ver alternativas e explicação completa):',
        ],
        table: {
          head: ['Personagem', 'Melhor Implemento (4p)', 'Melhor Epifania', 'Por que a dupla fecha o kit'],
          rows: [
            ['[[Hugin|#/silver-palace/personagens/hugin]] / [[Munin|#/silver-palace/personagens/munin]]', '**Embers and Flame**', '**The Morgue Street Murder** *(nv. 60)*', '`+15%` Taxa Crít. + `+15%` básico após Ult; Epifania dá `+15%` Gravitas + `+13%` no Assalto Tático + até `+24%` na Ult.'],
            ['[["Cinderella"|#/silver-palace/personagens/cinderella]]', '**Embers and Flame**', '**Cinderella** *(nv. 60)*', '`+80%` dano básico + **cada `1%` de Taxa Crít. acima de `100%` vira `0,8%` ATK** (converte os `+55%` grátis do *Quenched*!).'],
            ['[[Red Rose|#/silver-palace/personagens/red-rose]]', '**The Pre-Argent Light**', '**The Red Shoes** *(nv. 60)*', 'Time ganha `+18%` Dano Crít. (`>150%` Dano Crít.) + até **`+42%` Dano Crít.** por `40 s` + `+50%` Eficiência de Ult!'],
            ['[[Rex|#/silver-palace/personagens/rex]]', '**To Serve and Protect**', '**Bloodline Feud** *(nv. 70)*', 'Acima de `50%` Coeficiente: **`+84%` Mult.** do Implemento + até **`+125%` Mult.** da Epifania!'],
            ['[[Bentham|#/silver-palace/personagens/bentham]]', '**To Serve and Protect**', '**Killing That Which You Love** *(nv. 60)*', '`+84%` Mult. de Amplitude + `10` acúmulos fazem a Ult aplicar **`100` de ressonância Glacies instantânea**!'],
            ['[[Argos|#/silver-palace/personagens/argos]]', "**Retainer's Code**", '**The Red Shoes** *(nv. 60)*', '`+12% HP` escala seu buff de ATK; *Red Shoes* dá `+50%` Eficiência p/ cruzar `150%` (`+6%` dano) + `+42%` Dano Crít.!'],
            ['[[Gratia|#/silver-palace/personagens/gratia]]', "**Retainer's Code**", '**Song of the Paladin** *(nv. 60)*', '`+12% HP` + `+24%+20% HP` fortalecem o escudo de `40% HP`; dar escudo buffa a próxima Ult em `+20%`.'],
            ['[[Cynthia II|#/silver-palace/personagens/cynthia-ii]]', "**Queen's Divine Right**", '**The Barber of Meadow** *(nv. 60)*', 'Dano fora de campo acumula *Aria* (**`+10%` dano ao time por `40 s`**) + `+35%` Eficiência de Ult combinada.'],
            ['[[Gucia|#/silver-palace/personagens/gucia]]', '**Illusion of Life**', '**Flattery and Honesty** *(nv. 60)*', '`+15%` Coeficiente + `+50%` Eficiência de Ult; ao disparar Ressonância, converte Coeficiente em até **`+10%` dano ao time (`40 s`)**.'],
            ['[[Firtho|#/silver-palace/personagens/firtho]]', '**Hippocratic Oath**', '**The Priest and the Bread Thief** *(nv. 60)*', '`+28%` Cura + `+8% ATK` ao time (`>150%` Ult) + até **`+42%` Dano Crít.** após curar (ou *The Castaway\'s Tale* `+42%` Mult. em times Resonance!).'],
            ['[[Grimm|#/silver-palace/personagens/grimm]]', '**City Grime Alliance**', '**The Metamorphosis** *(nv. 40)*', 'Ouro para [[Rex|#/silver-palace/personagens/rex]]: **`+8%` dano Fulmen** + **`+50%` Mult. de Amplitude** + `+50%` Eficiência de Ult!'],
            ['[[Lorin|#/silver-palace/personagens/lorin]]', '**Hey, Jack**', '**Farewell, Chivalrous Age** *(nv. 60)*', '`+25%` Atordoamento + `+100` Quebra + esquiva/parry já liga **`+50%` Atordoamento** (*Fearless Blade*) de uma vez!'],
            ['[[Alf|#/silver-palace/personagens/alf]]', '**Elitism**', '**Farewell, Chivalrous Age** *(nv. 60)*', '`+25%` Atordoamento em Habilidades (`>30%` Dano) + `+50%` Atordoamento via *Fearless Blade* compensam os nós de `25%`.'],
            ['[[Captain Kaboom|#/silver-palace/personagens/captain-kaboom]]', '**Cogs of the City**', '**Death of a Clerk** *(nv. 60)*', '`+60` Exploração de Quebra (`+25%` Atordoamento nos giros `>200`) + até `5×25%` = **`+125%` Dano Crít.** para carry híbrida!'],
          ],
          caption: 'Em times de Ressonância (Rex/Bentham), suportes como Argos e Firtho podem trocar The Red Shoes / The Priest por Resurrected Monstrosity (+41,5% Mult.) ou The Castaway\'s Tale (+42% Mult.).',
        },
      },
      {
        h: 'Os stats exclusivos de Silver Palace',
        table: {
          head: ['Atributo', 'O que faz na prática', 'Para quem importa'],
          rows: [
            ['**Eficiência de Ultimate**', 'Acelera o carregamento da Ultimate (a "Recarga de Energia" do jogo).', 'Essencial em **todos os Suportes e Sobrevivência** para encurtar o intervalo entre janelas de `40 s`.'],
            ['**Coeficiente de Amplitude**', 'Chance de amplificar um Efeito de Ressonância ("Taxa Crít." da ressonância).', '[[Rex|#/silver-palace/personagens/rex]], [[Bentham|#/silver-palace/personagens/bentham]] e [[Gucia|#/silver-palace/personagens/gucia]].'],
            ['**Multiplicador de Amplitude**', 'Multiplicador aplicado quando o Coeficiente ativa ("Dano Crít." da ressonância).', '[[Rex|#/silver-palace/personagens/rex]], [[Bentham|#/silver-palace/personagens/bentham]] e suportes de *Queen\'s Divine Right*.'],
            ['**Bônus de Atordoamento**', 'Multiplica o dano causado à barra de atordoamento → Execuções mais cedo.', '[[Lorin|#/silver-palace/personagens/lorin]], [[Alf|#/silver-palace/personagens/alf]], [[Captain Kaboom|#/silver-palace/personagens/captain-kaboom]].'],
            ['**Exploração de Quebra**', 'Acelera a redução de defesa **e** o enchimento dos medidores de Ressonância.', '**Quebradores** e times focados em mais explosões de Ressonância por janela.'],
            ['**Bônus de Dano**', 'Existe em três tipos: **universal**, de **atributo** (ex.: Ignis) e de **golpe** (ex.: Básico).', 'Carries e sub-DPS; ativa *Elitism* acima de `30%`.'],
          ],
        },
      },
      {
        h: 'Tabela de metas (thresholds) de Implementos e Epifanias',
        p: [
          'Quase todo conjunto de Implementos e toda Epifania de conversão pede uma **meta numérica exata**: abaixo dela você perde a segunda metade do efeito; acima dela o bônus liga inteiro:',
        ],
        table: {
          head: ['Meta (Threshold)', 'Implementos / Epifanias que pedem essa meta', 'O que destrava ao bater a meta'],
          rows: [
            ['**Eficiência de Ult `> 140% / 150%`**', "*Retainer's Code*, *Hippocratic Oath*, *The Hunter and the Hunted*, *Diamond Necklace*, *The Last Leaf*", 'Time ganha **`+6%` dano** (*Retainer*), **`+8%` ATK** (*Hippocratic*) ou **`+25%` Dano Crít. / Amplitude** após cura; portador ganha **`+12%` ATK** (*Hunter*).'],
            ['**Taxa Crít. `> 50% / 70% / 100%`**', '*The Sword in Silvernia* (`>50%`), *The Destined Death* (`>50%`), *Embers and Flame* (`>70%`), *Cinderella* (`>100%`)', 'Converte excesso em até **`+125%` Dano Crít.** ou **`+40%` ATK**; *Embers* libera **`+15%` dano básico** após Ult.'],
            ['**Dano Crít. `> 150%`**', '*The Pre-Argent Light*', 'Os outros membros do time ganham **`+18%` de Dano Crítico**.'],
            ['**Coef. de Amplitude `> 50%`**', '*To Serve and Protect*, *Illusion of Life*, *Bloodline Feud*, *The Fall of the House of Rot*', '*To Serve* dobra para **`+84%` Mult. de Amplitude**; *Bloodline Feud* converte excesso em até **`+125%` Mult. de Amplitude**!'],
            ['**Mult. de Amplitude `> 150%`**', "*Queen's Divine Right*", 'Os outros membros do time ganham **`+18%` de Multiplicador de Amplitude**.'],
            ['**Exploração de Quebra `> 180 / 200`**', '*The Count of the Cavern*, *The Cursed Hound*, *White Beast of the Deep* (`>180`), *Cogs of the City* (`>200`)', 'Converte excesso em até **`+60%` Atordoamento**, **`+40%` ATK** ou **`+30%` Dano**; *Cogs* dá **`+25%` Atordoamento** nos carregados.'],
            ['**Bônus de Atordoamento `> 100%`**', '*Hey, Jack*, *Villainous Crown*', '*Hey, Jack* soma até `+9%` dano carregado; *Villainous Crown* converte excesso em até **`+36%` ATK**.'],
            ['**Bônus de Dano `> 30%`**', '*Elitism*', 'Cada Habilidade soma `+12,5%` Bônus de Atordoamento (até **`+25%`** por `14 s`).'],
          ],
        },
        callouts: [
          {
            kind: 'tip',
            title: 'Como cruzar 150% de Eficiência de Ultimate sem sofrimento',
            p: [
              'As Epifanias *The Red Shoes*, *Resurrected Monstrosity*, *The Tragedy of Man*, *Flattery and Honesty*, *The Metamorphosis* e *Frustrations of Youth* entregam **`+50%` de Eficiência de Ultimate sozinhas** (`+30%` ou `+25%` principal + `+20%` ou `+25%` do efeito), e *The Price of Safe Passage* chega a **`+57,5%`**. Como todo personagem começa em `100%`, basta uma dessas Epifanias (ou um substat pequeno) para cruzar **`150%`** e ligar *Retainer\'s Code* ou *Hippocratic Oath*!',
            ],
          },
        ],
      },
      {
        h: 'Catalisadores: tipos, fontes e gestão de Poder',
        list: [
          '**Ofensivos:** aumentam diretamente o dano de quem entra no Assalto Tático (prioridade no DPS).',
          '**De suporte:** ativam buffs ou cura coletiva no instante do Assalto Tático (ideais no buffer da janela de `40 s`).',
          '**De redução:** cortam DEF ou resistência do alvo logo antes da janela do carregador.',
          '**De atributo:** causam dano extra de um Atributo de Reator específico — precisam casar exatamente com o atributo de quem equipa.',
        ],
        p: [
          'A maior parte dos Catalisadores sai dos **Testes de Avanço ("Mental Breakthrough")**, com o restante vindo de missões, exploração e elites. Como o 3º espaço custa **`4` de Poder** (`1+2+4=7`), concentre-o nos dois personagens centrais do quarteto.',
        ],
        qa: [
          {
            q: 'Por que este site não tem um otimizador de rolagens para Silver Palace como tem para ZZZ?',
            a: 'Porque nos **Implementos (4 peças)** não há rolagens aleatórias — toda peça roxa do mesmo slot tem exatamente os mesmos números. O trabalho de build em Silver Palace é **escolher a dupla certa de Implemento + Epifania** para bater as metas da tabela acima e encaixar os **14 pontos do Reator**, o que você faz diretamente no catálogo pesquisável abaixo e no [[Planejador de Times|#/silver-palace/times]].',
          },
          {
            q: 'Na Firtho, quando escolher The Priest and the Bread Thief vs The Castaway\'s Tale?',
            a: 'Ambas dão `HP% + 16% Bônus de Cura` e convertem o stat dela em até **`+42%`** para o time por `30 s` após curar, mas para alvos opostos: use ***The Priest and the Bread Thief*** (`+42%` **Dano Crítico**) em times de **Striker DPS** ([["Cinderella"|#/silver-palace/personagens/cinderella]], [[Hugin|#/silver-palace/personagens/hugin]]/[[Munin|#/silver-palace/personagens/munin]]) e troque para ***The Castaway\'s Tale*** (`+42%` **Multiplicador de Amplitude**) em times de **Resonance DPS** ([[Rex|#/silver-palace/personagens/rex]], [[Bentham|#/silver-palace/personagens/bentham]])!',
          },
          {
            q: 'Se eu ainda estiver abaixo de 50% de Coeficiente de Amplitude no Rex ou Bentham, vale usar To Serve and Protect mesmo assim?',
            a: 'Ainda dá `+42%` base, mas você perde metade do conjunto (`+42%` extras). Enquanto estiver montando a conta, combine **Illusion of Life** (`+15%` Coeficiente) + **Bloodline Feud** (`+15%` Coeficiente) + [[Gucia|#/silver-palace/personagens/gucia]] (`+10%` na Ult + `+10%` no Assalto Tático = `+20%` em combate!) — só essas três fontes já entregam os **`50%`** inteiros sem depender de sorte nos substats da Epifania!',
          },
        ],
      },
    ],
  },

  {
    slug: 'gacha',
    title: 'Gacha: Revelações, taxas, orçamento de Cristais e estratégia',
    summary: 'Taxas oficiais, Character (100) vs Motive (80), orçamento em Cristais de Reator, prioridade real de Psyches 4★/5★ e estratégia para o dia 1.',
    tag: 'Contas',
    minutes: 10,
    source: '/guides/gacha',
    highlights: [
      { value: '0,8%', label: 'Taxa base de 5★', note: '1,8% consolidada já embutindo a garantia' },
      { value: '36.000', label: 'Cristais p/ destaque', note: '100 Judgement Shots × 360 Cristais' },
      { value: '28.800', label: 'Cristais p/ Motive', note: '80 Deduction Shots · 50% destaque no 5★' },
      { value: '12', label: 'Fragmentos = 1 tiro', note: '90 Fragmentos = 1 "Mystery" (= 7,5 tiros)' },
    ],
    blocks: [
      {
        p: [
          'Em Silver Palace, cada tiragem se chama **Revelação**. **Personagens** e **Motives** ficam em banners separados, cada um com sua própria moeda e sua própria contagem de garantia — gastar Revelações em Motives não avança a garantia de Personagens, nem vice-versa.',
        ],
      },
      {
        h: 'Taxas oficiais e Banner de Personagem vs Banner de Motive',
        table: {
          head: ['Raridade', 'Taxa base', 'Taxa consolidada (com garantia)', 'Regra da garantia'],
          rows: [
            ['**Personagem 5★**', '**`0,8%`**', '`1,8%`', '**Destaque garantido em até `100` Revelações** (padrão garante em `80`).'],
            ['**Motive 5★**', '`0,8%`', '`1,8%`', '**Garantia em até `80` Revelações** (`50%` de chance de destaque no 5★).'],
            ['**Conteúdo 4★**', '**`6,0%`**', '`13,0%`', 'Pelo menos `1` a cada **`10` Revelações** (`50%` destaque; destaque garantido em **`20`**).'],
            ['**Motive 3★**', '`93,2%`', 'Iguais no grupo', 'Demais tiragens.'],
          ],
        },
        compare: {
          title: 'Banner de Personagem Limitado vs Banner de Motive',
          left: {
            label: 'Personagem Limitado (Judgement Shot)',
            badge: 'Destaque garantido em 100',
            points: [
              '**Teto fechado:** **`100` tiros = `36.000` Cristais** entregam o personagem destaque com certeza.',
              '**Regra generosa do beta:** qualquer 5★ que cair cedo é 50/50 entre o destaque e um padrão — **e perder esse 50/50 NÃO zera a contagem até o destaque garantido no tiro `100`!**',
              'Devolve **`20` Fragmentos Mentais** já na 1ª cópia (`+1,6` tiro de volta) e abre acesso a novos núcleos e sinergias.',
            ],
          },
          right: {
            label: 'Motive Limitado (Deduction Shot)',
            badge: '5★ em 80 (50% destaque)',
            points: [
              '**Teto por 5★:** **`80` tiros = `28.800` Cristais**, mas com **`50%` de chance de destaque** no 5★ no beta.',
              '**Trava de Identidade:** a passiva do Motive só liga em personagens daquela **Identidade** (Herói, Guardião, Fora da lei etc.).',
              'Entrega ganho numérico puro em um único personagem, mas **não libera novos times nem buffers de `40 s`**.',
            ],
          },
          verdict:
            'No início de conta, **Personagem Limitado vence de lavada**: você tem teto certo de `100` tiros sem punição por 50/50 perdido cedo, enquanto Motives competem pelos mesmos Cristais e ficam presos à Identidade. Só olhe para Motives quando já tiver dois quartetos fechados.',
        },
        callouts: [
          {
            kind: 'warn',
            title: 'Ponto em aberto do beta: transferência de contagem (carryover)',
            p: [
              'Durante o beta "Dichotomy", ainda não foi confirmado oficialmente se a contagem acumulada de garantia **passa de um banner limitado para o próximo** após o banner encerrar. Até a Elementa confirmar isso no lançamento (`14/12/2026`), a regra segura é **nunca "construir pity"**: só puxe quando tiver recursos (ou intenção real) de ir até a garantia daquele banner.',
            ],
          },
        ],
      },
      {
        h: 'Moedas e tabela de orçamento em Cristais de Reator',
        p: [
          'Todas as quatro moedas de tiro custam **`360` Cristais de Reator** cada no *Argent Docks*:',
        ],
        table: {
          head: ['Moeda', 'Banner onde é usada', 'Meta de tiros', 'Custo em Cristais de Reator'],
          rows: [
            ['**Judgement Shot**', 'Personagens limitados', '`1` tiro / `10` tiros', '**`360`** / **`3.600`**'],
            ['**Judgement Shot**', 'Personagens limitados', 'Destaque garantido (**`100` tiros**)', '**`36.000` Cristais**'],
            ['**Deduction Shot**', 'Motives limitados', 'Garantia de 5★ (**`80` tiros**)', '**`28.800` Cristais**'],
            ['**Standard Shot**', 'Personagens padrão ([[Cynthia II|#/silver-palace/personagens/cynthia-ii]], [[Rex|#/silver-palace/personagens/rex]], [[Gratia|#/silver-palace/personagens/gratia]])', 'Garantia de 5★ (**`80` tiros**)', '**`28.800` Cristais**'],
            ['**Bullet of Insight**', 'Motives padrão', 'Garantia de 5★ (**`80` tiros**)', '**`28.800` Cristais**'],
          ],
          caption: 'Regra clássica de economia: **nunca converta Cristais de Reator em Standard Shot ou Bullet of Insight** — use apenas os ingressos gratuitos no padrão e guarde Cristais para **Judgement Shots**.',
        },
      },
      {
        h: 'Cópias, Psyches e economia de Fragmentos Mentais (Mind Shards)',
        p: [
          'Além de liberar **Psyches**, todo personagem 5★ obtido devolve **Fragmentos Mentais** na loja de troca:',
        ],
        table: {
          head: ['Cópia de 5★ obtida', 'Recompensa', 'Uso na loja de Fragmentos'],
          rows: [
            ['**1ª cópia** *(desbloqueio)*', '**`20` Fragmentos Mentais**', '`12` Fragmentos = **`1` tiro** de qualquer banner'],
            ['**2ª a 7ª cópias** *(Psyche I a VI)*', 'Psyche correspondente + **`20` Fragmentos** cada', '`90` Fragmentos = **`1` item "Mystery"** do personagem'],
            ['**8ª cópia em diante**', '**`50` Fragmentos Mentais** cada', 'Equivale a `~4,1` tiros de reembolso por cópia extra'],
          ],
        },
      },
      {
        h: 'Prioridade de Psyches: quando cópias valem a pena (e quando parar em P0)',
        p: [
          'Se você está avaliando perseguir uma cópia ou comemorar um 4★ repetido que caiu no caminho, este é o ranking real de impacto de Psyches no beta:',
        ],
        table: {
          head: ['Nível de prioridade', 'Psyches de maior impacto', 'Por que importa'],
          rows: [
            ['**Ouro (4★ que mudam times)**', '[[Argos|#/silver-palace/personagens/argos]] **P1** · [[Gucia|#/silver-palace/personagens/gucia]] **P1** · [[Firtho|#/silver-palace/personagens/firtho]] **P2** · [[Bentham|#/silver-palace/personagens/bentham]] **P1** · [[Grimm|#/silver-palace/personagens/grimm]] **P1**', '`+20%` dano ao time (Argos), `+42%` Mult. de Amplitude (Gucia), `+16%` Coeficiente (Firtho), `4` Ativos na entrada (Bentham) e `−20%` RES Fulmen (Grimm).'],
            ['**Alto (5★ padrão ao perder 50/50)**', '[[Cynthia II|#/silver-palace/personagens/cynthia-ii]] **P1/P2** · [[Gratia|#/silver-palace/personagens/gratia]] **P1/P2** · [[Rex|#/silver-palace/personagens/rex]] **P1/P2**', 'Perder um 50/50 cedo para cópia de [[Cynthia II|#/silver-palace/personagens/cynthia-ii]] (`+17,5%` debuff) ou [[Gratia|#/silver-palace/personagens/gratia]] (`30 s` escudo; P2 `−8–12%` DEF) é um upgrade excelente!'],
            ['**Luxo (5★ limitado — só gastadores)**', '[["Cinderella"|#/silver-palace/personagens/cinderella]] **P2** *(custo `−50%`, `+145%` carregado, pausa Quenched)*', 'Forte demais, mas custa até **`72.000`–`108.000` Cristais** adicionais — para F2P, um novo 5★ limitado em P0 quase sempre vale mais.'],
          ],
        },
      },
      {
        h: 'Estratégia de conta no lançamento: em quem gastar primeiro',
        p: [
          'Toda conta começa com [[Hugin|#/silver-palace/personagens/hugin]] ou [[Munin|#/silver-palace/personagens/munin]] (5★ Striker DPS Gravitas) de graça. Seu plano no dia 1 depende do **primeiro 5★ que sair do banner padrão** (entre [[Cynthia II|#/silver-palace/personagens/cynthia-ii]], [[Rex|#/silver-palace/personagens/rex]] e [[Gratia|#/silver-palace/personagens/gratia]], sem seletor no beta) e do destaque do 1º banner limitado ([["Cinderella"|#/silver-palace/personagens/cinderella]]):',
        ],
        steps: [
          {
            title: 'Se tirar Gratia no padrão → núcleo Glacies quase grátis',
            text: 'Junte [[Gratia|#/silver-palace/personagens/gratia]] com os 4★ [[Bentham|#/silver-palace/personagens/bentham]] (Resonance DPS), [[Argos|#/silver-palace/personagens/argos]] (`+1.150 ATK`) e [[Gucia|#/silver-palace/personagens/gucia]]: você fecha um dos quartetos mais redondos do beta inteiro sem gastar um único Cristal limitado!',
          },
          {
            title: 'Se tirar Rex no padrão → construa o núcleo Fulmen de chefes',
            text: 'Pareie [[Rex|#/silver-palace/personagens/rex]] com os 4★ [[Grimm|#/silver-palace/personagens/grimm]] (`−15%` RES Fulmen), [[Lorin|#/silver-palace/personagens/lorin]] (`37,5%` Atordoamento) e [[Gucia|#/silver-palace/personagens/gucia]] (Amplitude) — um dos maiores tetos de alvo único do jogo.',
          },
          {
            title: 'Se tirar Cynthia II no padrão → coringa universal + liberdade para "Cinderella"',
            text: '[[Cynthia II|#/silver-palace/personagens/cynthia-ii]] (`+10%` dano sofrido + agrupamento contínuo) encaixa tanto com o seu **Detetive** quanto com [["Cinderella"|#/silver-palace/personagens/cinderella]] se você tiver os `36.000` Cristais para o 1º banner limitado.',
          },
          {
            title: 'Personagens primeiro, Motives depois',
            text: 'Fechar um quarteto coeso com 1–2 buffers de kit base e sinergia de atributo gera muito mais poder do que gastar `28.800` Cristais num Motive limitado antes de ter o elenco montado.',
          },
        ],
        qa: [
          {
            q: 'Se eu tirar um 5★ padrão (perder 50/50) no tiro 35 do banner da "Cinderella", a garantia de 100 zera?',
            a: '**Não!** Essa é a regra mais amigável observada no beta fechado "Dichotomy": perder um 50/50 antes do tiro `100` entrega o 5★ padrão **sem resetar o contador até o destaque garantido na 100ª Revelação**. Apenas fique de olho nas notas finais de lançamento (`14/12/2026`) para confirmar se a regra será mantida.',
          },
          {
            q: 'A contagem de garantia (pity) passa para o próximo banner limitado?',
            a: 'Ainda **não confirmado oficialmente** no beta. Por segurança, trate cada banner limitado como isolado até o lançamento: **não dê 40–60 tiros "só para testar a sorte ou pegar 4★"** se você não puder fechar os `100` tiros naquele banner.',
          },
          {
            q: 'Vale trocar 90 Fragmentos Mentais por 1 item "Mystery" ou pegar 7,5 Judgement Shots?',
            a: 'Cada `90` Fragmentos equivalem a **`7,5` tiros** (`90 ÷ 12`). Para contas F2P, converter Fragmentos em **Judgement Shots** encurta a distância até a próxima garantia de `100` (`36.000` Cristais) — só segure para o item "Mystery" de um personagem favorito se ele trouxer um salto decisivo após os testes do lançamento.',
          },
        ],
        links: [
          { label: 'Ver fichas dos 15 personagens do beta', to: '#/silver-palace/personagens', note: 'Compare kits, stats nv. 80 e Psyches antes de puxar' },
          { label: 'Planejar seu primeiro quarteto no Simulador', to: '#/silver-palace/times', note: 'Teste combinações com Gratia, Rex, Cynthia II e "Cinderella"' },
        ],
      },
    ],
  },
]

export const GUIDE_BY_SLUG: Record<string, Guide> = Object.fromEntries(GUIDES.map((g) => [g.slug, g]))
