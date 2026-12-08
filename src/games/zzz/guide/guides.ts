/**
 * Guias práticos e completos do sistema e das ferramentas de Zenless Zone Zero.
 * Todas as chaves em `sets` referenciam `SET_BY_KEY` em `../sets.ts`.
 * Valores numéricos de discos, custos de EX, barras de Daze, metas de stat, comparativos de W-Engines,
 * fórmulas de dano/Disorder e faixas de nota foram conferidos com `discs.ts`, `calc.ts`, `data.ts`,
 * `anomalyMath.ts`, `energy.json`, `energyExtra.json`, `stun.ts`, `score.ts`, `prydwenBuilds.json` e `wengines.json`.
 */

export interface ZzzGuideHighlight {
  value: string
  label: string
  note?: string
}

export interface ZzzGuideTable {
  head: string[]
  rows: string[][]
  caption?: string
}

export interface ZzzGuideCallout {
  kind: 'tip' | 'warn' | 'example'
  title: string
  body: string[]
  list?: string[]
}

export interface ZzzGuideCompareSide {
  label: string
  badge?: string
  points: string[]
}

export interface ZzzGuideCompare {
  title?: string
  left: ZzzGuideCompareSide
  right: ZzzGuideCompareSide
  verdict?: string
}

export interface ZzzGuideStep {
  title: string
  text: string
}

export interface ZzzGuideQa {
  q: string
  a: string
}

export interface ZzzGuideLink {
  label: string
  to: string
  note?: string
}

export interface ZzzGuideSection {
  title: string
  body: string[]
  list?: string[]
  table?: ZzzGuideTable
  compare?: ZzzGuideCompare
  steps?: ZzzGuideStep[]
  callouts?: ZzzGuideCallout[]
  /** Chaves de sets de discos (`SET_BY_KEY`) exibidos em cartões com ícone + efeito 2p e 4p. */
  sets?: string[]
  qa?: ZzzGuideQa[]
  links?: ZzzGuideLink[]
}

export interface ZzzGuide {
  slug: string
  title: string
  lead: string
  /** Categoria curta exibida no selo do guia. */
  tag: string
  /** Tempo estimado de leitura em minutos. */
  minutes: number
  /** Cartões rápidos de números-chave no topo do guia. */
  highlights: ZzzGuideHighlight[]
  sections: ZzzGuideSection[]
}

export const ZZZ_GUIDES: ZzzGuide[] = [
  {
    slug: 'primeiros-passos',
    title: 'Primeiros passos em Zenless Zone Zero',
    lead: 'As 7 especialidades, custos reais de energia no EX, técnicas de combate (Double Chain e Swap Cancel), barras de Daze de chefes, progressão de Bateria por Inter-Knot e metas do endgame.',
    tag: 'Básico',
    minutes: 12,
    highlights: [
      { value: '3 + 1', label: 'Trio + Bangboo', note: 'Trocas ativas por Assistência e Quick Assist' },
      { value: '6 pts', label: 'Pontos de Assistência', note: 'Parry gasta 1–2; Chain +1, Ultimate +3' },
      { value: '3.000', label: 'Decibéis individuais', note: 'Cada agente tem sua própria Ultimate' },
      { value: 'IK 45+', label: 'Farm de Discos S', note: '2 discos Rank S garantidos por Limpeza' },
    ],
    sections: [
      {
        title: 'As sete especialidades e o recurso de cada uma',
        body: [
          'Em Zenless Zone Zero, cada equipe leva **3 agentes** e **1 Bangboo**. Embora você controle apenas um agente por vez, o combate foi construído para trocas constantes — aparar ataques para encher Daze, cancelar animações longas trocando de personagem (*Swap Cancel*) e passar buffs via Quick Assist.',
          'Antes de investir em qualquer personagem, confira em qual das **7 especialidades** ele entra e qual recurso paga o EX Special — porque **Ruptura** e **Armeiro** não usam a barra comum de energia:',
        ],
        table: {
          head: ['Especialidade', 'Papel no trio', 'Atributos-chave', 'Recurso do EX', 'Exemplos clicáveis'],
          rows: [
            ['**Ataque**', 'DPS direto em campo ou em janela de Stun.', 'ATK, Taxa/Dano Crít., Elemental ou PEN', 'Energia (0–120)', '[[Ellen|#/zzz/agentes/ellen]], [[Evelyn|#/zzz/agentes/evelyn]], [[Zhu Yuan|#/zzz/agentes/zhuyuan]], [[Ye Shunguang|#/zzz/agentes/yeshunguang]]'],
            ['**Anomalia**', 'Enche a barra elemental do chefe para detonar Anomalias, Disorder e Abloom.', 'Proficiência, Maestria, ATK, PEN/Elemental', 'Energia (0–120)', '[[Jane|#/zzz/agentes/jane]], [[Yanagi|#/zzz/agentes/yanagi]], [[Burnice|#/zzz/agentes/burnice]], [[Vivian|#/zzz/agentes/vivian]], [[Miyabi|#/zzz/agentes/miyabi]]*'],
            ['**Ruptura**', 'Causa **Dano Sheer**, ignorando **100% da DEF** do inimigo.', 'HP Máx. (vira Sheer Force), Taxa/Dano Crít., Elemental', '**Adrenalina** *(ignora Regen. Energia)*', '[[Yixuan|#/zzz/agentes/yixuan]], [[Yidhari|#/zzz/agentes/yidhari]], [[Banyue|#/zzz/agentes/banyue]], [[Manato|#/zzz/agentes/manato]], [[Starlight - Billy|#/zzz/agentes/starlightbilly]]'],
            ['**Armeiro**', 'Especialidade exclusiva da Claret: escala em DEF e Dano Afiado (Laceração).', 'DEF% (2.300–2.600), Taxa Crít. (até 200%!), PEN', '**Sharpness** *(ignora energia comum)*', '[[Claret|#/zzz/agentes/claret]]'],
            ['**Atordoamento**', 'Enche a barra de Daze do chefe e amplia o multiplicador de Stun.', 'Impacto%, Taxa Crít. (50%+ p/ King of the Summit), ER%', 'Energia (0–120)', '[[Lycaon|#/zzz/agentes/lycaon]], [[Qingyi|#/zzz/agentes/qingyi]], [[Lighter|#/zzz/agentes/lighter]], [[Trigger|#/zzz/agentes/trigger]], [[Dialyn|#/zzz/agentes/dialyn]]'],
            ['**Suporte**', 'Entrega ATK plano, Sheer Force, Dano Crít., PEN ou corte de DEF ao trio.', 'Meta exata do kit (ATK, HP, PEN ou Maestria) + ER%', 'Energia (0–120)', '[[Astra Yao|#/zzz/agentes/astrayao]], [[Nicole|#/zzz/agentes/nicole]], [[Yuzuha|#/zzz/agentes/yuzuha]], [[Lucia|#/zzz/agentes/lucia]], [[Rina|#/zzz/agentes/rina]], [[Sunna|#/zzz/agentes/sunna]]'],
            ['**Defesa**', 'Escudos, aparos pesados e buffs híbridos (ATK, Sheer, Prof., Ether Veil).', 'Impacto (Caesar), ATK (Pan/Seth), HP (Zhao), DEF (Ben)', 'Energia (0–120)', '[[Caesar|#/zzz/agentes/caesar]], [[Pan Yinhu|#/zzz/agentes/panyinhu]], [[Zhao|#/zzz/agentes/zhao]], [[Seth|#/zzz/agentes/seth]], [[Ben|#/zzz/agentes/ben]]'],
          ],
          caption: '*[[Miyabi|#/zzz/agentes/miyabi]] é listada como Anomalia, mas escala como um hypercarry Crítico tradicional usando Frostburn e cortes Shimotsuki.',
        },
      },
      {
        title: 'Energia na prática: custos reais de EX Special (10 a 80)',
        body: [
          'A barra de energia vai de **0 a 120** e enche de três formas simultâneas: **Regen. de Energia passiva** (funciona até fora de campo!), **energia fixa devolvida por golpes** (Básico, Dodge Counter e Assistência — que *não* é multiplicada por ER%) e **fontes de time/arma** (como a Ultimate da [[Yuzuha|#/zzz/agentes/yuzuha]] devolvendo **+25 de energia** para cada colega ou *Elegant Vanity* devolvendo 5–7 a cada 5 s).',
          'Nem todo EX Special custa igual — conhecer o custo real do EX explica por que alguns agentes exigem **Regen. de Energia% no Disco 6** enquanto outros rodam lisos de ATK%:',
        ],
        table: {
          head: ['Faixa de custo do EX', 'Agentes típicos', 'Implicação prática na build e rotação'],
          rows: [
            ['**Muito baixo (10 – 30)**', '[[Seed|#/zzz/agentes/seed]] (10), [[Yanagi|#/zzz/agentes/yanagi]] (10 entrada), [[Piper|#/zzz/agentes/piper]] (20), [[Miyabi|#/zzz/agentes/miyabi]] (20), [[Dialyn|#/zzz/agentes/dialyn]] / [[Roxy|#/zzz/agentes/roxy]] / [[Astra Yao|#/zzz/agentes/astrayao]] (25), [[Orphie & Magus|#/zzz/agentes/orphiemagus]] / [[Soukaku|#/zzz/agentes/soukaku]] / [[Ben|#/zzz/agentes/ben]] (30)', 'Giram com altíssima frequência; [[Dialyn|#/zzz/agentes/dialyn]], [[Roxy|#/zzz/agentes/roxy]] e [[Orphie & Magus|#/zzz/agentes/orphiemagus]] ainda assim amam ER% no Disco 6 porque spamam EX para buffs/Aftershocks.'],
            ['**Padrão (40 – 60)**', '[[Ellen|#/zzz/agentes/ellen]], [[Lighter|#/zzz/agentes/lighter]], [[Lycaon|#/zzz/agentes/lycaon]], [[Alice|#/zzz/agentes/alice]] (40) · [[Nicole|#/zzz/agentes/nicole]], [[Lucy|#/zzz/agentes/lucy]], [[Rina|#/zzz/agentes/rina]], [[Yuzuha|#/zzz/agentes/yuzuha]], [[Zhu Yuan|#/zzz/agentes/zhuyuan]], [[Jane|#/zzz/agentes/jane]] (60)', 'Carries usam ATK%/Maestria no 6 e enchem energia batendo em campo; suportes off-field de 60 energia (**Nicole, Rina, Lucy**) quase sempre usam **ER% no Disco 6**.'],
            ['**Pesado (65 – 80)**', '[[Cissia|#/zzz/agentes/cissia]] (65), [[Sunna|#/zzz/agentes/sunna]] (70), [[Zhao|#/zzz/agentes/zhao]] (80), [[Soldier 11|#/zzz/agentes/soldier11]] (80)', 'Exige planejamento de energia: [[Cissia|#/zzz/agentes/cissia]], [[Sunna|#/zzz/agentes/sunna]] e [[Zhao|#/zzz/agentes/zhao]] dependem fortemente de **Disco 6 em ER%** para manter o buff/EX sem janelas mortas.'],
            ['**Recurso próprio**', '[[Banyue|#/zzz/agentes/banyue]] (20 Adren.), [[Yidhari|#/zzz/agentes/yidhari]] / [[Starlight - Billy|#/zzz/agentes/starlightbilly]] (60 Adren.), [[Manato|#/zzz/agentes/manato]] (80 Adren.), [[Claret|#/zzz/agentes/claret]] (60 Sharpness)', 'Ignoram completamente Regen. de Energia% — use **HP%** (Ruptura) ou **DEF%** (Claret) no Disco 6.'],
          ],
        },
      },
      {
        title: 'Assistências, Swap Cancel e controle da janela de Stun',
        body: [
          'O que separa um clear sofrido em B de um S confortável em Shiyu Defense raramente é apenas substat: são três hábitos de combate que você aprende em 10 minutos de treino:',
        ],
        list: [
          '**Brilho Dourado vs Brilho Vermelho:** no **dourado**, aperte troca para **Assistência Defensiva** (custa **1 Ponto de Assistência**, ou **2** em golpes pesados; gera muito Daze e liga **Proto Punk**). Agentes à distância (**Billy, Zhu Yuan, Grace, Rina, Astra Yao**) fazem **Assistência Evasiva** (Vital View em câmera lenta). No **vermelho**, o golpe não é aparável — faça **Esquiva Perfeita** e responda com **Dodge Counter**.',
          '**Swap Cancel (Troca de Animação):** enquanto uma animação longa de EX continua acertando o chefe no campo, você pode **trocar de agente imediatamente** — o primeiro agente termina o golpe sozinho enquanto o segundo já bate junto! Funciona muito bem no EX da [[Nicole|#/zzz/agentes/nicole]], no lança-chamas duplo da [[Burnice|#/zzz/agentes/burnice]], no *Fly the Flag* da [[Soukaku|#/zzz/agentes/soukaku]], no fim do giro da [[Piper|#/zzz/agentes/piper]] e no EX da [[Yanagi|#/zzz/agentes/yanagi]].',
          '**Decibéis individuais (3.000 por agente):** desde a versão 1.4, usar a Ultimate de um suporte ([[Yuzuha|#/zzz/agentes/yuzuha]], [[Nicole|#/zzz/agentes/nicole]], [[Astra Yao|#/zzz/agentes/astrayao]], [[Lucia|#/zzz/agentes/lucia]]) ou atordoador **não consome os Decibéis do DPS** — e ainda devolve **+3 Pontos de Assistência**!',
        ],
        table: {
          head: ['Categoria do inimigo', 'Barra de Daze (referência)', 'Duração do Stun', 'Chain Attacks abertos'],
          rows: [
            ['**Inimigo comum**', 'Baixa', '~6 s', '**1** Chain'],
            ['**Elite**', '**3.502**', '**10 s**', '**2** Chains'],
            ['**Chefe de janela curta**', '**5.253**', '**7 s**', '**3** Chains *(pule Bangboo!)*'],
            ['**Chefe comum / pesado**', '**5.543** – **7.189**', '**12 s**', '**3** Chains'],
            ['**Chefe de Shiyu / Deadly Assault**', '**11.031**', '**12 s**', '**3** Chains *(Double Chain brilha aqui)*'],
          ],
          caption: 'Os números acima são os presets reais usados no modelo de Atordoamento do otimizador. Kits como [[Lighter|#/zzz/agentes/lighter]] (+3 s) estendem a duração, enquanto [[Lycaon|#/zzz/agentes/lycaon]] (+35%), [[Qingyi|#/zzz/agentes/qingyi]] (+80%), [[Dialyn|#/zzz/agentes/dialyn]] (+30%), [[Norma|#/zzz/agentes/norma]] (+30%) e [[Sunna|#/zzz/agentes/sunna]] (+30%) ampliam o multiplicador de 150% base.',
        },
        compare: {
          title: 'Chain Attack: Automático vs Modo Manual',
          left: {
            label: 'Modo Automático (padrão)',
            badge: 'Simples, mas limitado',
            points: [
              'Qualquer golpe pesado com a barra em 100% abre o menu de Chain na hora.',
              'Pode interromper um combo do DPS antes de aplicar debuffs do suporte.',
              'Só permite 1 Chain Attack por agente na mesma quebra.',
            ],
          },
          right: {
            label: 'Modo Manual (nas configurações)',
            badge: 'Recomendado para endgame',
            points: [
              'Segurar o botão de ataque **suprime** o Chain até o instante exato que você escolher.',
              'Destrava o **Double Chain**: o DPS principal acerta **2 Chain Attacks** no mesmo Stun!',
              'Indispensável para [[Evelyn|#/zzz/agentes/evelyn]], [[Billy|#/zzz/agentes/billy]] (2 stacks = +100% Ult) e [[Hugo|#/zzz/agentes/hugo]].',
            ],
          },
          verdict: 'Ative o **Modo Manual** assim que pegar jeito nas trocas: em chefes de 3 Chains, fazer **Double Chain no DPS** aumenta drasticamente o dano por Stun sem mudar um único disco.',
        },
        callouts: [
          {
            kind: 'example',
            title: 'Passo a passo do Double Chain (2 Chains do mesmo DPS num único Stun)',
            body: [
              'Com o **Modo Manual** ligado e o chefe com a barra de Daze quase cheia (99%):',
            ],
            list: [
              '1. Quebre a barra usando o **Atordoador** (ou golpe pesado do **Suporte**) para abrir o 1º Chain.',
              '2. Escolha o **DPS** → ele entra descarregando o **1º Chain Attack**.',
              '3. **Cancele** o próximo prompt de Chain (botão de cancelar no meio) em vez de puxar o Bangboo.',
              '4. Troque rapidamente para o **Suporte** (ex.: [[Nicole|#/zzz/agentes/nicole]] / [[Soukaku|#/zzz/agentes/soukaku]]) e acerte 1 **EX Special** (golpe pesado) → o chefe ainda está atordoado e reabre o prompt de Chain!',
              '5. Escolha o **DPS de novo** → **2º Chain Attack** já sob o buff completo do suporte, seguido direto pela **Ultimate**!',
            ],
          },
        ],
      },
      {
        title: 'Ordem certa para investir (e Bateria por nível Inter-Knot)',
        body: [
          'Antes de gastar semanas atrás de substats em Drive Discs, feche primeiro os **ganhos 100% fixos** que não dependem de sorte:',
        ],
        steps: [
          {
            title: 'Agente 60/60 e W-Engine 60/60',
            text: 'Nível 60 eleva o fator de DEF para `794` e o multiplicador de Anomalia para `2,0×`. Subir a W-Engine entrega o ATK Base inteiro antes de todos os ATK%.',
          },
          {
            title: 'Passiva Central até o Núcleo F (mínimo E)',
            text: 'Os núcleos B, D e F somam bônus fixos permanentes (Taxa Crítica, Proficiência, Impacto, Regen. ou ATK base) e multiplicam o efeito principal do kit.',
          },
          {
            title: 'Apenas as habilidades usadas na rotação (nv. 11–12)',
            text: 'Em Anomalia pura o estouro da anomalia não escala com nível de talento; em Suportes, só a habilidade do buff importa. Veja a tabela detalhada em [[W-Engines e Progressão|#/zzz/guias/w-engines-e-progressao]].',
          },
          {
            title: 'Conjunto certo (4p + 2p) e mains certas nos Discos 4, 5 e 6',
            text: 'Bater o set correto + mains certas já entrega ~80% do teto prático da build.',
          },
          {
            title: 'Refino de substats e metas específicas do kit',
            text: 'Feche os breakpoints dos suportes (ex.: 3.430 ATK na [[Astra Yao|#/zzz/agentes/astrayao]], 255 Maestria na [[Phoenix|#/zzz/agentes/phoenix]]) antes de perseguir peças perfeitas no carry.',
          },
        ],
        table: {
          head: ['Inter-Knot (IK)', 'Onde gastar Bateria', 'Drive Discs & Baterias de Éter'],
          rows: [
            ['**IK 1 – 34**', 'História, promoção do 1º trio e materiais de W-Engine / Núcleo.', 'Use discos A/B gratuitos. **Guarde todas as Baterias de Éter**.'],
            ['**IK 35 – 44**', 'Trio principal nv. 50, Núcleos C–D e início do 2º DPS.', 'Máximo 1 main provisória por slot; ainda não torre Baterias de Éter.'],
            ['**IK 45 – 49**', 'Limpeza de Rotina passa a garantir **2 discos Rank S por rodada**.', 'Hora segura de fechar 4p+2p com mains corretas nos 2 times de Shiyu.'],
            ['**IK 50+**', 'Nível 60/60, Núcleo F, talentos 11–12 e farm focado para 3 times.', 'Limpeza de Rotina máxima (2–3 discos S) + afinação na Bardic Needle.'],
          ],
        },
        qa: [
          {
            q: 'Preciso ativar a Habilidade Adicional de TODOS os 3 agentes do trio?',
            a: 'Nem sempre! Nos **carries** ([[Zhu Yuan|#/zzz/agentes/zhuyuan]] +30% Taxa, [[Harumasa|#/zzz/agentes/harumasa]] +40% Dano, [[Miyabi|#/zzz/agentes/miyabi]] Fallen Frost) e em **suportes-chave** ([[Yuzuha|#/zzz/agentes/yuzuha]], [[Lycaon|#/zzz/agentes/lycaon]] +35% Stun, [[Remielle|#/zzz/agentes/remielle]] até +40% ATK), a Habilidade Adicional é obrigatória. Já em suportes cuja adicional só aumenta dano pessoal baixo (ex.: dano extra da [[Nicole|#/zzz/agentes/nicole]] ou [[Lucy|#/zzz/agentes/lucy]] fora de fogo), pode abrir mão dela sem medo se o 3º colega entregar um buff maior.',
          },
          {
            q: 'Quantos times diferentes eu preciso ter prontos para pegar todos os Policromos do endgame?',
            a: '**2 times completos (6 agentes)** para fechar os 7 nós da **Defesa Shiyu** e **3 times distintos (9 agentes)** para **Assalto Mortal (Deadly Assault)** — lembrando que no Assalto Mortal **6 estrelas totais** (média de 2 estrelas = 14.000 pts por chefe, ou 3+3+0 em dois chefes!) já resgatam **100% dos Policromos**; as 9 estrelas (20.000 pts em cada) são desafio extra de prestígio e materiais.',
          },
        ],
        links: [
          { label: 'Drive Discs, breakpoints e os 30 sets', to: '#/zzz/guias/discos-e-sets', note: 'Tabela completa de +15, 54 rolls e metas exatas de cada suporte' },
          { label: 'Montagem de times e 3 trios para Deadly Assault', to: '#/zzz/guias/times-e-bangboos', note: 'Arquétipos, ordem de slots e Blueprint de 3 times sem conflito' },
        ],
      },
    ],
  },

  {
    slug: 'discos-e-sets',
    title: 'Drive Discs, breakpoints e catálogo dos 32 sets',
    lead: 'Valores exatos no +15, a matemática dos 54 rolls, a cola completa de metas de suportes/kits, como escolher o Disco 5, estratégia de domínios + Bardic Needle (incluindo direcionamento de substats da 3.4) e os 32 conjuntos.',
    tag: 'Equipamentos',
    minutes: 14,
    highlights: [
      { value: '54', label: 'Rolls teóricos (6 × 9)', note: '4 linhas iniciais + 5 upgrades por disco S' },
      { value: '~32', label: 'Rolls do benchmark SS', note: '~60% dos rolls em stats úteis (100% na nota)' },
      { value: '10', label: 'Mains no Disco 5', note: 'Pior RNG do jogo — guarde o Calibrador aqui' },
      { value: '80%', label: 'Retorno ao reciclar', note: 'Teste peças no +3/+6 antes de subir ao +15' },
    ],
    sections: [
      {
        title: 'Anatomia dos 6 slots no +15 (Rank S)',
        body: [
          'Os **slots 1, 2 e 3** têm sempre o mesmo stat principal — você escolhe essas três peças **100% pelos substats** e usa os slots 1–3 como base para fechar o seu set de 4 peças com rolls altos. Os **slots 4, 5 e 6** definem a arquitetura da build:',
        ],
        table: {
          head: ['Slot', 'Main stats possíveis', 'Valor no +15 (S)', 'Quem procura cada main'],
          rows: [
            ['**Disco 1**', 'HP plano (fixo)', '**2.200**', 'Fixo. Só suba se nascer com 2–3 substats úteis (ou 4 linhas).'],
            ['**Disco 2**', 'ATK plano (fixo)', '**316**', 'Fixo. Entra no ATK Inicial e é multiplicado por buffs de ATK em combate.'],
            ['**Disco 3**', 'DEF plana (fixa)', '**184**', 'Fixo. Excelente slot para guardar peças "perfeitas" de 2p universais.'],
            ['**Disco 4**', 'Taxa Crít. / Dano Crít. / Prof. Anom. / ATK% / HP% / DEF%', '**24%** / **48%** / **92** / **30%** / **30%** / **48%**', 'Taxa/Dano Crít. em DPS e Stunners (KotS 50%); Prof. em Anomalia; ATK% em suportes de ATK; HP% em [[Lucia|#/zzz/agentes/lucia]]/[[Zhao|#/zzz/agentes/zhao]].'],
            ['**Disco 5**', 'Elemental (6) / PEN Ratio / ATK% / HP% / DEF%', '**30%** / **24%** / **30%** / **30%** / **48%**', 'Elemental ou PEN na maioria; ATK% com excesso de Dano%; HP% em Ruptura/Lucia/Zhao; **PEN obrigatório na [[Rina|#/zzz/agentes/rina]]**.'],
            ['**Disco 6**', 'ATK% / HP% / DEF% / Maestria / Impacto / Regen. Energia', '**30%** / **30%** / **48%** / **30%** / **18%** / **60%**', 'ATK% em Atacantes; HP% em Ruptura; DEF% em [[Claret|#/zzz/agentes/claret]]; Maestria em Anomalia/[[Nangong Yu|#/zzz/agentes/nangongyu]]; Impacto em Stunners/[[Caesar|#/zzz/agentes/caesar]]; ER% em Suportes/[[Velina|#/zzz/agentes/velina]]/[[Roxy|#/zzz/agentes/roxy]].'],
          ],
        },
      },
      {
        title: 'Substats, rolagens fixas e a matemática dos 54 rolls',
        body: [
          'Em ZZZ **não existe rolagem baixa ou alta** dentro da mesma raridade: cada upgrade de Taxa Crítica num disco Rank S soma **exatamente +2,4%**, e cada upgrade de Proficiência soma **exatamente +9**. Isso permite calcular com precisão o potencial de qualquer peça já no +0:',
        ],
        table: {
          head: ['Substat', '1 roll (S)', '3 rolls (+2)', '5 rolls (+4)', 'Equivalência prática'],
          rows: [
            ['**Taxa Crítica**', '+2,4%', '+7,2%', '+12,0%', 'Prioridade nº 1 em DPS Crítico, Ruptura, [[Claret|#/zzz/agentes/claret]] e Stunners de KotS (até 100%).'],
            ['**Dano Crítico**', '+4,8%', '+14,4%', '+24,0%', 'Mantém proporção 1:2 com a Taxa Crítica em combate.'],
            ['**ATK%**', '+3,0%', '+9,0%', '+15,0%', 'Vale ~75%–90% de um roll Crítico em Atacantes e é o stat nº 1 em suportes de ATK.'],
            ['**Prof. de Anomalia**', '+9', '+27', '+45', 'Stat principal de dano em Anomalia, Disorder e Abloom (+9% no multiplicador por roll).'],
            ['**HP%**', '+3,0%', '+9,0%', '+15,0%', 'Vira Sheer Force em Ruptura (`0,1 × HP`) e escala buff/escudo em [[Lucia|#/zzz/agentes/lucia]] e [[Zhao|#/zzz/agentes/zhao]].'],
            ['**DEF%**', '+4,8%', '+14,4%', '+24,0%', 'Chave em [[Claret|#/zzz/agentes/claret]] e [[Ben|#/zzz/agentes/ben]]; morto nos outros 60 agentes.'],
            ['**PEN plano**', '+9', '+27', '+45', 'Bônus menor (~35% de um roll de ATK%); **0% de ganho em Ruptura**.'],
            ['**ATK / HP / DEF planos**', '+19 / +112 / +15', '+57 / +336 / +45', '+95 / +560 / +75', 'Vale ~35%–45% do roll percentual equivalente — bom desempate, nunca meta principal.'],
          ],
          caption: 'Regra de exclusividade: o main stat **nunca** pode aparecer como substat no mesmo disco. Por isso Discos 4/5/6 têm menos substats úteis disponíveis que Discos 1/2/3.',
        },
        callouts: [
          {
            kind: 'tip',
            title: 'Protocolo de +3 / +6 / +9 para nunca faltar XP de disco',
            body: [
              'Um disco de 3 linhas gasta o **+3** revelando a 4ª linha (fica com 8 rolls totais); um de 4 linhas já vai direto para o 1º upgrade (9 rolls totais). **Checkpoint:** suba discos promissores só até o **+6** (custo irrisório). Nos slots 1–3, se no +6 ele não tiver ao menos **2–3 rolls úteis**, recicle imediatamente — você recupera **80% da XP** e gera Master Copies novas.',
            ],
          },
        ],
      },
      {
        title: 'Cola definitiva: metas exatas (breakpoints) de suportes e conversões',
        body: [
          'Antes de gastar semanas lapidando +2% de Dano Crítico no seu DPS, garanta que os **suportes e agentes com conversão de stat** batam o teto exato da ficha — esses cortes entregam os maiores saltos de dano por Bateria gasta no jogo:',
        ],
        table: {
          head: ['Agente / Set', 'Meta exata na ficha', 'Por que esse número exato importa'],
          rows: [
            ['[[Astra Yao|#/zzz/agentes/astrayao]]', '**3.430 ATK**', 'Fecha o teto máximo do buff de ATK entregue ao time na postura *Idyllic Cadenza*.'],
            ['[[Sunna|#/zzz/agentes/sunna]]', '**3.500 ATK** + Disco 6 ER%', 'Converte 30% do ATK inicial em **+1.050 ATK** plano ao trio (EX custa 70!).'],
            ['[[Remielle|#/zzz/agentes/remielle]]', '**4.000 ATK** + 370–460 AP', 'Em trio 3-Anomalia, converte 40% do ATK inicial em até **+1.600 ATK** plano (Discos 5 e 6 em ATK%!).'],
            ['[[Ju Fufu|#/zzz/agentes/jufufu]]', '**3.400 ATK** + **≥ 50% Taxa Crít.**', '3.400 ATK fecha **+50% Dano Crít.** do *Tiger\'s Roar*; 50% Taxa dobra **King of the Summit** (+30%).'],
            ['[[Yuzuha|#/zzz/agentes/yuzuha]]', '**3.000 ATK** + **171 Maestria**', '3.000 ATK fecha o teto (+1.200 ATK); 171 Maestria fecha o adicional de acúmulo e Disorder!'],
            ['[[Pan Yinhu|#/zzz/agentes/panyinhu]]', '**3.000 ATK**', 'Fecha o teto de transferência direta de **Sheer Force** no Quick Assist para Ruptura.'],
            ['[[Soukaku|#/zzz/agentes/soukaku]]', '**2.777 ATK**', 'Fecha os **+1.000 ATK** planos do *Fly the Flag* com 3 stacks de Vortex.'],
            ['[[Lucia|#/zzz/agentes/lucia]] / [[Zhao|#/zzz/agentes/zhao]]', '**22.000–24.000 HP** (Lucia) · **25.000 HP** (Zhao)', 'Lucia usa **HP% nos 3 slots (4/5/6)**; Zhao usa HP% no 4/5 e **ER% no 6** (EX custa 80!).'],
            ['[[Phoenix|#/zzz/agentes/phoenix]]', '**255 Maestria inicial** (exato!)', 'Sob *Sear*, 30% + 0,7% por Maestria acima de 155 fecha **100% de Crítico em Queimadura e Abloom exatamente em 255**!'],
            ['[[Jane|#/zzz/agentes/jane]]', '**375 – 420 Proficiência**', '375 AP fecha **100% de Crítico no Assalto**; 420 AP fecha os **+600 ATK** no estado Paixão.'],
            ['[[Roxy|#/zzz/agentes/roxy]] / [[Velina|#/zzz/agentes/velina]]', '**2,88 – 3,12 Regen. Energia**', 'Meta funcional do guia 3.3: Velina converte ER inicial > 1,2 em **+35% Dano e +84 Maestria**; Roxy fecha o teto de Impacto em 3,12!'],
            ['[[Claret|#/zzz/agentes/claret]]', '**≥ 1.800 DEF** (meta 2.300–2.600) + **~129% Taxa Crít.**', '1.800 DEF ativa **+16% Taxa Crít.** no **Thorned Rose 4p**; acima de 100% Taxa faz dupla checagem de Laceração!'],
            ['[[Rina|#/zzz/agentes/rina]]', '**38% – 72% PEN Ratio**', 'Transfere PEN Ratio próprio ao time: **Disco 5 PEN + Puffer 2p + Slice of Time / Weeping Cradle**.'],
            ['**King of the Summit (4p)**', '**≥ 50% Taxa Crítica** (no Atordoador)', 'Abaixo de 50% dá +15% Dano Crít. ao time; em **≥ 50%** dobra para **+30% Dano Crít.**!'],
          ],
        },
      },
      {
        title: 'Disco 5, regra 4p+2p vs 2+2+2 e estratégia de farm (Bardic Needle)',
        body: [
          'No **Disco 5**, **Dano Elemental (30%)**, **PEN Ratio (24%)** e **ATK% (30%)** ficam quase sempre a apenas **2%–5% de distância** entre si — quem decide é o seu time:',
        ],
        table: {
          head: ['Cenário do trio', 'Melhor Disco 5', 'Por quê'],
          rows: [
            ['Time padrão sem excesso de Dano% nem Rina', '**Dano Elemental (30%)**', 'Opção mais equilibrada quando o balde de Dano% ainda está moderado.'],
            ['Time com [[Rina|#/zzz/agentes/rina]], *Fusion Compiler* ou *Puffer 2p*', '**PEN Ratio (24%)**', 'PEN Ratio tem **retorno crescente**: somar 24% sobre 30% rende **+18,6%** reais!'],
            ['Time saturado de Dano% ([[Lighter|#/zzz/agentes/lighter]] +75%, [[Astra Yao|#/zzz/agentes/astrayao]], [[Zhu Yuan|#/zzz/agentes/zhuyuan]] +80%)', '**PEN Ratio (24%)** ou **ATK% (30%)**', 'Quando Dano% já passa de +120%, outro +30% dilui muito mais que PEN ou ATK%.'],
            ['Time com [[Nicole|#/zzz/agentes/nicole]] (−40% DEF) ou muita Redução de DEF', '**Dano Elemental** ou **ATK%** *(evite PEN)*', 'Redução de DEF encolhe o alvo antes do PEN agir (PEN cai de +15,1% para +11,2%).'],
            ['Agentes de **Ruptura** ([[Yixuan|#/zzz/agentes/yixuan]], [[Yidhari|#/zzz/agentes/yidhari]], [[Banyue|#/zzz/agentes/banyue]], [[Manato|#/zzz/agentes/manato]])', '**Dano Elemental (30%)** ou **HP% (30%)**', 'Dano Sheer já ignora 100% da DEF — **PEN Ratio faz literalmente 0% efeito**!'],
          ],
        },
        compare: {
          title: '4 peças + 2 peças vs 2p + 2p + 2p',
          left: {
            label: '4p + 2p (padrão)',
            badge: 'Vence em ~90% dos agentes',
            points: [
              'Um 4p forte vale **6 a 12 rolls grátis** (ex.: +35% Dano no Fanged Metal, +30% CD / +12% CR no Branch & Blade, +24% ao time no Astral Voice).',
              'Obrigatório em suportes/stunners de buff coletivo (**Astral Voice, Moonlight Lullaby, King of the Summit, Proto Punk**).',
            ],
          },
          right: {
            label: '2p + 2p + 2p (híbrido)',
            badge: 'Viável em casos específicos',
            points: [
              'Forte quando o 4p tem uptime ruim ou o agente joga só no burst (ex.: [[Hugo|#/zzz/agentes/hugo]] em Totalize ou [[Yanagi|#/zzz/agentes/yanagi]] flexível).',
              'Só bate um bom 4p quando suas peças avulsas somam **~6+ rolls úteis a mais** no total.',
            ],
          },
          verdict: 'Não adivinhe: na aba [[Otimizar|#/otimizar]] você pode liberar 4p+2p e 2+2+2 na mesma busca e deixar o solver provar qual rende mais no seu inventário.',
        },
        steps: [
          {
            title: 'Farme apenas domínios duplos eficientes na Limpeza de Rotina',
            text: 'Priorize estágios onde os **dois** conjuntos servem à conta — exemplos de altíssimo valor: **Branch & Blade Song + Astral Voice** (carries Críticos + suportes de Quick Assist), **Yunkui Tales + King of the Summit** (toda a linha de Ruptura + todos os Stunners!) e **Phaethon\'s Melody + Shadow Harmony** (Anomalia + Aftershock).',
          },
          {
            title: 'Crafte conjuntos "presos em domínios ruins" na Bardic Needle',
            text: 'Recicle o lixo dos domínios bons em Master Copies douradas e fabrique sets isolados (como **Woodpecker Electro**, **Fanged Metal**, **Puffer Electro** ou **Freedom Blues**) direto com a Elfy — nunca queime Bateria num estágio cujo segundo set é **Soul Rock** sem uso.',
          },
          {
            title: 'Reserve o Calibrador de Afinação para Disco 5 (Elemental/PEN) ou Disco 6 (AM/ER/Impacto)',
            text: 'O Disco 5 tem **10 mains** (10% de chance na sorte!) e o Disco 6 tem 6. Nunca gaste Calibrador nos slots 1, 2 ou 3 — ele garante só o main stat, não os substats.',
          },
        ],
      },
      {
        title: 'Sets para DPS Crítico e Ataque (12 conjuntos)',
        body: [
          'Use o filtro no topo da página para pesquisar qualquer conjunto por efeito, atributo ou **nome de agente**:',
        ],
        sets: [
          'WoodpeckerElectro',
          'BranchBladeSong',
          'DawnsBloom',
          'WhiteWaterBallad',
          'HormonePunk',
          'PufferElectro',
          'ShadowHarmony',
          'TheSkyAblaze',
          'PolarMetal',
          'InfernoMetal',
          'ThunderMetal',
          'ChaoticMetal',
        ],
      },
      {
        title: 'Sets para Anomalia, Abloom e Desordem (8 conjuntos)',
        body: [
          'Conjuntos que escalam **Proficiência, Maestria, redução de resistência ao acúmulo, Windswept, Luminize, Abloom e Disorder**:',
        ],
        sets: ['FreedomBlues', 'ChaosJazz', 'FangedMetal', 'PhaethonsMelody', 'FeatheredFate', 'NotesFromTheChained', 'ShiningAria', 'WutheringSalon'],
      },
      {
        title: 'Sets para Suporte, Atordoamento, Ruptura, Defesa e Armeiro (12 conjuntos)',
        body: [
          'Conjuntos de **buff coletivo** (efeitos de mesmo nome não acumulam entre aliados), **Daze/Impacto**, **HP/Sheer** e **DEF/Armeiro** (incluindo **Monument of the Star** e **Bloodwing Nocturne** da 3.4, além do direcionamento de até 2 substats na Bardic Needle com **Resonating Cores** e **One-Tap Sweep** com Ether Batteries):',
        ],
        sets: [
          'AstralVoice',
          'MoonlightLullaby',
          'SwingJazz',
          'ProtoPunk',
          'KingOfTheSummit',
          'BloodwingNocturne',
          'ShockstarDisco',
          'YunkuiTales',
          'BunnyInWonderland',
          'MonumentOfTheStar',
          'ThornedRose',
          'SoulRock',
        ],
        qa: [
          {
            q: 'Um Disco 5 de ATK% com 4 rolls em Crítico vence um Disco 5 de Dano Elemental ruim?',
            a: 'Quase sempre **sim!** A distância média entre Dano Elemental, PEN Ratio e ATK% costuma ser de apenas 2% a 4%, enquanto 3–4 rolls de Crítico valem **6% a 10%** de dano real. Confirme em 5 segundos na aba [[Otimizar|#/otimizar]].',
          },
          {
            q: 'Por que Branch & Blade Song 4p pede 115 de Maestria se é um set de Dano Crítico?',
            a: 'Foi desenhado sob medida para a [[Miyabi|#/zzz/agentes/miyabi]], que já nasce com **116 de Maestria base** no nível 60 (ligando os **+30% de Dano Crít.** permanentemente!). Outros atacantes de Gelo só ligam esse bônus se usarem Maestria externa ou 2p Phaethon — por isso em [[Ellen|#/zzz/agentes/ellen]] e [[Hugo|#/zzz/agentes/hugo]] ele entra quase sempre como **2p (+16% Dano Crít.)**.',
          },
        ],
        links: [
          { label: 'Fórmula de Dano, PEN, Ruptura e Disorder', to: '#/zzz/guias/anomalia-e-dano', note: 'Veja a conta exata de ATK combate, PEN vs DEF e ticks de Disorder' },
          { label: 'Abrir o Otimizador de Discos', to: '#/otimizar', note: 'Compare combinações reais com o seu inventário' },
        ],
      },
    ],
  },

  {
    slug: 'anomalia-e-dano',
    title: 'Fórmula de Dano, Crítico, PEN, Anomalia, Ruptura e Disorder',
    lead: 'Por que ATK% em combate vale até 75% mais que na ficha, os tetos reais de Taxa Crítica, contas reais de PEN vs Nicole, Ruptura/Armeiro e a tabela de timing do Disorder.',
    tag: 'Cálculo',
    minutes: 13,
    highlights: [
      { value: '794', label: 'Fator de DEF (nv. 60)', note: 'Base da curva 794 / (794 + DEF efetiva)' },
      { value: '2,0×', label: 'Fator Anomalia (nv. 60)', note: 'Escala forte só por subir do nv. 50 ao 60' },
      { value: '450%+', label: 'Base do Disorder', note: 'Soma todos os ticks restantes de DoT na hora' },
      { value: '200%', label: 'Teto do Armeiro', note: 'Claret faz dupla checagem de Laceração' },
    ],
    sections: [
      {
        title: 'ATK da Ficha vs ATK em Combate (e os blocos multiplicativos)',
        body: [
          'Todo golpe direto em ZZZ multiplica seis blocos independentes: `Base × Multiplicador × Crítico × Bônus de Dano × Fator de DEF × Fator de RES × Stun`. O ponto mais subestimado pelos jogadores é que **ATK% Inicial (da ficha)** e **ATK% em Combate** ficam em **camadas multiplicativas diferentes**:',
        ],
        compare: {
          title: 'Por que +25% de ATK em combate esmaga +25% de ATK na ficha',
          left: {
            label: 'ATK% na Ficha (Discos, 2p, Secundário)',
            badge: 'Multiplica só o ATK Base',
            points: [
              'Fórmula: `ATK_Base × (1 + ATK%_ficha) + ATK_plano` (Disco 2 +316 + substats).',
              'Com ATK Base 1.600 (Agente + W-Engine), **+25% na ficha** soma `1.600 × 0,25` = **+400 ATK**.',
              'Alimenta conversões de ficha ([[Astra Yao|#/zzz/agentes/astrayao]], [[Soukaku|#/zzz/agentes/soukaku]], [[Yuzuha|#/zzz/agentes/yuzuha]], [[Remielle|#/zzz/agentes/remielle]]).',
            ],
          },
          right: {
            label: 'ATK% em Combate (Hormone, Woodpecker, Brimstone)',
            badge: 'Multiplica o ATK da FICHA inteira!',
            points: [
              'Fórmula: `ATK_Ficha × (1 + ATK%_combate) + Buffs_planos`.',
              'Num carry com **2.800 ATK na ficha**, **+25% em combate** soma `2.800 × 0,25` = **+700 ATK** (**+75% mais ATK** que os mesmos 25% na ficha!).',
              'É por isso que **Woodpecker (até +27%)**, **Hormone Punk (+25%)**, **Thunder Metal (+28%)** e *The Brimstone* são tão fortes.',
            ],
          },
          verdict: 'Em carries jogando ao lado de grandes buffers planos (+1.000 a +1.200 ATK de [[Astra Yao|#/zzz/agentes/astrayao]] / [[Caesar|#/zzz/agentes/caesar]] / [[Soukaku|#/zzz/agentes/soukaku]]), ATK% de disco dilui mais rápido — priorize **Crítico, Dano Elemental e PEN Ratio**.',
        },
        table: {
          head: ['Bloco da fórmula', 'O que soma aditivamente DENTRO do bloco', 'Regra de ouro'],
          rows: [
            ['**Base de escala**', 'ATK final (Ataque/Anomalia), **Sheer Force** (`0,3×ATK + 0,1×HP` + buffs em Ruptura) ou **DEF** ([[Claret|#/zzz/agentes/claret]]).', 'Ruptura troca ATK por Sheer Force e pula totalmente a DEF.'],
            ['**Bônus de Dano%**', 'Dano Geral + Elemental + Tipo (Básico/EX/Ult/Aftershock) + Astral Voice / Moonlight / Swing / Proto.', 'Tudo soma no mesmo balde! Acima de +120%, outro +30% entrega só +13,6% real.'],
            ['**Crítico médio**', '`1 + min(Taxa, 100%) × Dano Crít.` (Armeiro faz dupla checagem até 200%).', 'Busque **1:2 em combate** (ex.: 85% / 170%), nunca na ficha parada.'],
            ['**Fator de DEF**', '`794 / (794 + DEF_efetiva)` no nv. 60.', 'Ignorado 100% pelo **Dano Sheer** da Ruptura.'],
            ['**Fator de RES**', '`1 − RES_alvo + Redução_RES + Ignorar_RES`.', 'Fraqueza = −20% RES (+20% dano); Resistência = +20% RES.'],
            ['**Stun Multiplier**', '**150%** base + bônus de kits ([[Lycaon|#/zzz/agentes/lycaon]] +35%, [[Qingyi|#/zzz/agentes/qingyi]] +80%, [[Dialyn|#/zzz/agentes/dialyn]]/[[Norma|#/zzz/agentes/norma]]/[[Sunna|#/zzz/agentes/sunna]] +30%).', 'Multiplicador separado — não dilui com Bônus de Dano%!'],
          ],
        },
      },
      {
        title: 'Tetos reais de Taxa Crítica (onde parar na ficha)',
        body: [
          'Passar de **100% de Taxa Crítica em combate** joga fora 100% de cada roll excedente (exceto na [[Claret|#/zzz/agentes/claret]]). Confira o teto **na ficha fora de combate** dos agentes que mais ganham Taxa Crítica gratuita em luta:',
        ],
        table: {
          head: ['Agente', 'Taxa Crít. grátis em combate', 'Meta segura na ficha', 'O que fazer com o espaço livre'],
          rows: [
            ['[[Sigrid|#/zzz/agentes/sigrid]]', '**+66%** (núcleo *Aerial Patrol Spear*)', '**~34% (TETO)**', 'Disco 4 obrigatório em **Dano Crítico** ou **ATK%**; zero necessidade de rolls em Taxa!'],
            ['[[Ye Shunguang|#/zzz/agentes/yeshunguang]]', '**+30%** (núcleo) + até **+20%** (*White Water Ballad 4p*)', '**~50% (TETO)**', 'Empilhe **180%–200% Dano Crít.** e **3.000 ATK**.'],
            ['[[Zhu Yuan|#/zzz/agentes/zhuyuan]]', '**+30%** (adicional pós-EX/Cadeia/Ult)', '**60% – 70%**', 'Disco 4 em Dano Crít. e Disco 5 frequentemente em ATK% (já tem +80% Dano no Stun!).'],
            ['[[Evelyn|#/zzz/agentes/evelyn]] / [[Harumasa|#/zzz/agentes/harumasa]]', '**+25%** (núcleo da Evelyn; Dash Attacks do Harumasa)', '**70% – 75%**', 'Foque Dano Crít. (160%–200%) e ATK%.'],
            ['[[Miyabi|#/zzz/agentes/miyabi]]', '**+12%** (*Branch & Blade*) + **+15%** no M2', '**75% – 88%** *(~73% no M2)*', 'Mire 80%+ para fechar o bônus do núcleo de Frostburn sem desperdiçar rolls.'],
            ['[[Yixuan|#/zzz/agentes/yixuan]] / [[Yidhari|#/zzz/agentes/yidhari]] / [[Starlight - Billy|#/zzz/agentes/starlightbilly]]', '**+12%** (*Yunkui Tales 4p*) + bônus de arma', '**58% – 88%** conforme W-Engine', 'Como *Starlight - Billy* ganha +90% Dano Crít. no núcleo, encoste o mais perto possível de 100% em luta.'],
            ['[[Claret|#/zzz/agentes/claret]] *(exceção!)*', '**+16%** (*Thorned Rose* ≥1.800 DEF) + núcleo', '**~129% na ficha** (escala até **200%**!)', 'Dano Afiado aplica **Laceração (150% base)** de 0–100% e **de novo multiplicando** de 100–200%!'],
          ],
        },
      },
      {
        title: 'DEF, PEN Ratio vs Redução de DEF: contas reais contra chefe',
        body: [
          'A defesa efetiva do chefe obedece a uma ordem estrita: `DEF_efetiva = DEF_chefe × (1 − Redução/Ignorar_DEF) × (1 − PEN_Ratio) − PEN_plano`, e o multiplicador no nível 60 é `794 / (794 + DEF_efetiva)`.',
        ],
        compare: {
          title: 'PEN Ratio (Rina / Puffer) vs Redução de DEF (Nicole / Trigger Assinatura)',
          left: {
            label: 'Empilhar PEN Ratio (retorno crescente)',
            badge: 'Combina com mais PEN Ratio',
            points: [
              'Num chefe de **DEF 953**: 0% PEN deixa passar `45,45%` do dano.',
              'Disco 5 **24% PEN** sozinho sobe para `52,30%` → **+15,1% de dano real**.',
              'Por cima da [[Rina|#/zzz/agentes/rina]] (**30% PEN** → `54,34%`), o mesmo Disco 5 de 24% sobe para `64,43%` → **+18,6% de dano real**!',
            ],
          },
          right: {
            label: 'Misturar PEN com Redução de DEF (conflito)',
            badge: 'Use Elemental ou ATK% no 5',
            points: [
              '[[Nicole|#/zzz/agentes/nicole]] (−40% DEF) derruba a DEF de 953 para 572 (`58,13%` do dano passa).',
              'Somar Disco 5 **24% PEN** por cima só reduz de 572 para 435 (`64,63%`) → apenas **+11,2% de dano real**.',
              'Redução de DEF + Ignorar DEF somam entre si (ótimo!), mas **enfraquecem** o ganho de PEN Ratio.',
            ],
          },
          verdict: 'Regra de bolso: **com Rina ou Fusion Compiler → Disco 5 PEN Ratio**; **com Nicole ou W-Engine que ignora DEF → Dano Elemental ou ATK%**; **em Ruptura → NUNCA use PEN nem Nicole**.',
        },
      },
      {
        title: 'Ruptura (Sheer Force) e Armeiro (Sharpness & Laceração)',
        body: [
          'As duas especialidades mais recentes quebram regras clássicas de build:',
        ],
        list: [
          '**Ruptura (Dano Sheer):** `Sheer Force = 0,3 × ATK + 0,1 × HP` + transferências diretas ([[Lucia|#/zzz/agentes/lucia]], [[Pan Yinhu|#/zzz/agentes/panyinhu]]). Como ignora **100% da DEF**, **PEN Ratio, PEN plano e −40% DEF da Nicole dão 0% de ganho** — mas **Redução de RES**, **Bônus de Dano Elemental/Comum**, **Dano Sheer%** (*Yunkui Tales 4p*), **Crítico** e **Multiplicador de Stun** multiplicam integralmente!',
          '**Armeiro ([[Claret|#/zzz/agentes/claret]]):** usa **Sharpness** no lugar de energia, escala em **DEF** e substitui Dano Crítico comum por **Dano de Laceração** (base **150%** + bônus de kit/[[Roxy|#/zzz/agentes/roxy]]). A fórmula média de Dano Afiado é `(1 + min(Taxa, 1) × Laceração) × (1 + max(0, Taxa − 1) × Laceração)` — portanto **cada ponto de Taxa Crítica entre 100% e 200% continua rendendo enorme ganho multiplicativo**!',
        ],
      },
      {
        title: 'Anomalia Elemental, timing do Disorder, Abloom e Aftershock',
        body: [
          'Anomalias comuns **não escalam com nível de habilidade** e **não critam** (salvo [[Jane|#/zzz/agentes/jane]], [[Phoenix|#/zzz/agentes/phoenix]] sob *Sear* e [[Aria|#/zzz/agentes/aria]] M1). O acúmulo segue `base × (Maestria / 100) × (1 + bônus) × (1 − RES)`, com o limiar da barra subindo **+2% a cada repetição** do mesmo atributo. Já o dano escala com `ATK × (Proficiência / 100) × 2,0 × Dano% × DEF × RES`:',
        ],
        table: {
          head: ['Atributo', 'Anomalia', 'MV base (ATK)', 'Tipo / Duração', 'Efeito extra'],
          rows: [
            ['**Físico**', 'Assalto', '**713%**', 'Instantâneo (soma em todo gatilho)', '**Flinch** (+7,5% Daze sofrido por 10 s) + interrupção pesada.'],
            ['**Fogo**', 'Queimadura', '**50% / 0,5 s** (1.000% em 10 s)', 'DoT 10 s *(reaplicar só renova)*', 'Interrompe inimigos orgânicos continuamente.'],
            ['**Elétrico**', 'Choque', '**125% / 1 s** (1.250% em 10 s)', 'DoT 10 s *(Rina estende +3 s)*', 'Interrompe máquinas e dispara dano a cada golpe recebido.'],
            ['**Gelo**', 'Congelamento / Estilhaço', '**500%**', 'Instantâneo ao estilhaçar', '**Frostbite** (+10% Dano Crít. sofrido por 10 s).'],
            ['**Etéreo**', 'Corrupção', '**62,5% / 0,5 s** (1.250% em 10 s)', 'DoT 10 s *(dispara ao levar golpe)*', 'Interrompe Etéreos e alimenta **Chaotic Metal 4p**.'],
            ['**Vento**', 'Windswept', '**1.250%**', 'Instantâneo', 'Ativa **Wuthering Salon 4p** e os ciclones da [[Velina|#/zzz/agentes/velina]].'],
            ['**Frost / Lumiflux**', 'Frostburn / Luminize', 'Especiais de kit', 'Fazem Disorder até com o elemento irmão', '[[Miyabi|#/zzz/agentes/miyabi]] (Frost) dispara Disorder junto de Gelo comum!'],
          ],
        },
        callouts: [
          {
            kind: 'example',
            title: 'Timing do Disorder: por que trocar RÁPIDO dobra o dano da explosão',
            body: [
              'Quando um segundo elemento sobrescreve uma anomalia ativa dentro dos **10 s**, o Disorder calcula `450% + ⌊segundos_restantes ÷ passo⌋ × MV_tick` usando o **ATK e a Proficiência do dono da 1ª anomalia**. Veja a diferença brutal entre estourar cedo (8 s restantes) e atrasar a troca (2 s restantes):',
            ],
            list: [
              '**Choque (Elétrico, 125%/1 s):** com 8 s restantes = **1.450% ATK** · com 5 s = **1.075%** · com 2 s = apenas **700%** *(menos da metade!)*',
              '**Corrupção (Etéreo, 62,5%/0,5 s):** com 8 s restantes = **1.450% ATK** · com 5 s = **1.075%** · com 2 s = **700%**.',
              '**Queimadura (Fogo, 50%/0,5 s):** com 8 s restantes = **1.250% ATK** · com 5 s = **950%** · com 2 s = **650%**.',
              '**Assalto / Estilhaço (7,5%/1 s):** com 8 s restantes = **510% ATK** · com 2 s = **465%** *(por isso o ideal é deixar o DoT — Queimadura, Choque ou Corrupção — como 1ª anomalia e detoná-lo imediatamente com Assalto ou Frostburn!)*.',
            ],
          },
        ],
        list: [
          '**Polarity Disorder ([[Yanagi|#/zzz/agentes/yanagi]]):** força um Disorder parcial via EX/Ultimate **sem apagar a anomalia no alvo**, permitindo jogar sem trocar de elemento ou acelerar cargas da [[Miyabi|#/zzz/agentes/miyabi]].',
          '**Abloom:** explosão extra de anomalia disparada por habilidades de [[Vivian|#/zzz/agentes/vivian]] (*Featherbloom*: 6,15% da anomalia original a cada 10 de Proficiência!), [[Grace|#/zzz/agentes/grace]], [[Burnice|#/zzz/agentes/burnice]], [[Phoenix|#/zzz/agentes/phoenix]], [[Promeia|#/zzz/agentes/promeia]] (faz **todos os Abloom do time ignorarem 40% de DEF!**), [[Velina|#/zzz/agentes/velina]] e [[Aria|#/zzz/agentes/aria]] — sem apagar a anomalia ativa.',
          '**Aftershock:** ataques coordenados fora de campo ([[Soldier 0 - Anby|#/zzz/agentes/soldier0anby]], [[Trigger|#/zzz/agentes/trigger]], [[Pulchra|#/zzz/agentes/pulchra]], [[Orphie & Magus|#/zzz/agentes/orphiemagus]], [[Ju Fufu|#/zzz/agentes/jufufu]]), escalados por **Shadow Harmony** e pelos passivos de time da Soldier 0 - Anby e Orphie.',
        ],
        qa: [
          {
            q: 'Se um suporte com 90 de Proficiência encostar na barra do inimigo, ele "suja" e derruba o dano da minha Anomalia?',
            a: '**Sim, proporcionalmente ao quanto ele encheu da barra!** O dano final da anomalia é uma média ponderada pelo percentual de acúmulo que cada agente colocou na barra (com exceção de **Bangboos**, que não entram na média). Por isso em times de Anomalia você quer o suporte do **mesmo atributo** com Proficiência decente ou de um atributo diferente que não roube metade da barra do carry.',
          },
          {
            q: 'Por que a ordem "Queimadura/Choque → Assalto" dá mais Disorder do que "Assalto → Queimadura"?',
            a: 'Porque o Disorder converte os **ticks restantes** da anomalia que foi **sobrescrita**: Assalto quase não tem tick (7,5%/s → Disorder de ~510%), enquanto Queimadura/Choque/Corrupção rendem **1.250% a 1.450%** quando você aplica o Assalto logo em seguida!',
          },
        ],
        links: [
          { label: 'Testar PEN, Disorder e Ruptura no Avaliador', to: '#/avaliar', note: 'Veja o ganho real de cada substat no seu time' },
        ],
      },
    ],
  },

  {
    slug: 'times-e-bangboos',
    title: 'Montagem de times, arquétipos, ordem dos slots e Bangboos',
    lead: 'Os 6 arquétipos do meta, regra de posição dos slots (Quick Assist normal vs reverso), combinação de sets 4p sem conflito e um plano pronto de 3 times para Deadly Assault sem repetir suportes.',
    tag: 'Times',
    minutes: 11,
    highlights: [
      { value: '6', label: 'Arquétipos principais', note: 'Hypercarry, Disorder, Ruptura, Aftershock, Vanguard, Abloom' },
      { value: '1 → 2 → 3', label: 'Fluxo de Quick Assist', note: 'Puxa à direita (Seth, Pulchra e Pan Yinhu puxam à esquerda!)' },
      { value: 'Não soma', label: 'Sets 4p repetidos', note: 'Divida Astral / Moonlight / KotS / Proto no trio' },
      { value: '3 times', label: 'Meta Deadly Assault', note: '9 agentes sem disputar a mesma Astra/Lucia/Yuzuha' },
    ],
    sections: [
      {
        title: 'Os seis arquétipos principais de trio',
        body: [
          'Montar um time competitivo em ZZZ significa escolher um **arquétipo coerente** onde os três kits multiplicam o mesmo eixo de dano sem disputar tempo de campo:',
        ],
        table: {
          head: ['Arquétipo', 'Esqueleto do trio', 'Motor de dano', 'Trios referência'],
          rows: [
            ['**Hypercarry + Stun + Suporte**', '1 Ataque + 1 Atordoamento + 1 Suporte/Defesa', 'Quebra Daze rápido e despeja Double Chain + Ult na janela de Stun.', '[[Ellen|#/zzz/agentes/ellen]] + [[Lycaon|#/zzz/agentes/lycaon]] + [[Soukaku|#/zzz/agentes/soukaku]] · [[Evelyn|#/zzz/agentes/evelyn]] + [[Lighter|#/zzz/agentes/lighter]] + [[Astra Yao|#/zzz/agentes/astrayao]] · [[Hugo|#/zzz/agentes/hugo]] + [[Lycaon|#/zzz/agentes/lycaon]] + [[Lighter|#/zzz/agentes/lighter]]'],
            ['**Dupla Anomalia / Disorder**', '2 Anomalias (atributos diferentes) + 1 Suporte', 'Alterna duas barras elementais detonando **Disorder** a cada poucos segundos.', '[[Miyabi|#/zzz/agentes/miyabi]] + [[Yanagi|#/zzz/agentes/yanagi]] + [[Yuzuha|#/zzz/agentes/yuzuha]] · [[Jane|#/zzz/agentes/jane]] + [[Burnice|#/zzz/agentes/burnice]] + [[Astra Yao|#/zzz/agentes/astrayao]] · [[Alice|#/zzz/agentes/alice]] + [[Vivian|#/zzz/agentes/vivian]] + [[Yuzuha|#/zzz/agentes/yuzuha]]'],
            ['**Núcleo de Ruptura (Sheer)**', '1 Ruptura + [[Lucia|#/zzz/agentes/lucia]] ou [[Pan Yinhu|#/zzz/agentes/panyinhu]] + Stun/Suporte', 'Empilha HP Máx., Ether Veil e **Sheer Force** (ignora 100% DEF).', '[[Yixuan|#/zzz/agentes/yixuan]] + [[Dialyn|#/zzz/agentes/dialyn]] + [[Lucia|#/zzz/agentes/lucia]] · [[Yidhari|#/zzz/agentes/yidhari]] + [[Lycaon|#/zzz/agentes/lycaon]] + [[Lucia|#/zzz/agentes/lucia]] · [[Manato|#/zzz/agentes/manato]] + [[Pan Yinhu|#/zzz/agentes/panyinhu]] + [[Lucia|#/zzz/agentes/lucia]]'],
            ['**Time de Aftershock**', 'Carry Aftershock + Stun off-field + Sub-DPS', 'Múltiplos agentes atacam simultaneamente fora de campo sem pausa.', '[[Soldier 0 - Anby|#/zzz/agentes/soldier0anby]] + [[Trigger|#/zzz/agentes/trigger]] + [[Orphie & Magus|#/zzz/agentes/orphiemagus]]'],
            ['**Dupla Ataque (Vanguard)**', '[[Seed|#/zzz/agentes/seed]] + 2º Atacante + Stun/Suporte', 'Passiva exclusiva de Seed troca buffs mútuos de ATK e Crítico com outro Atacante.', '[[Seed|#/zzz/agentes/seed]] + [[Cissia|#/zzz/agentes/cissia]] + [[Trigger|#/zzz/agentes/trigger]] · [[Seed|#/zzz/agentes/seed]] + [[Orphie & Magus|#/zzz/agentes/orphiemagus]] + [[Astra Yao|#/zzz/agentes/astrayao]]'],
            ['**Núcleo Abloom / Tri-Anomalia / Armeiro**', 'Sinergias fechadas de alta escala', '[[Promeia|#/zzz/agentes/promeia]] (−40% DEF em Abloom), [[Remielle|#/zzz/agentes/remielle]] (+1.600 ATK em 3-Anomalia) e [[Claret|#/zzz/agentes/claret]] (DEF + Laceração).', '[[Promeia|#/zzz/agentes/promeia]] + [[Velina|#/zzz/agentes/velina]] + [[Remielle|#/zzz/agentes/remielle]] · [[Aria|#/zzz/agentes/aria]] + [[Sunna|#/zzz/agentes/sunna]] + [[Nangong Yu|#/zzz/agentes/nangongyu]] · [[Claret|#/zzz/agentes/claret]] + [[Roxy|#/zzz/agentes/roxy]] + [[Rina|#/zzz/agentes/rina]]'],
          ],
        },
      },
      {
        title: 'Ordem dos 3 slots no menu: Quick Assist normal vs reverso',
        body: [
          'A ordem em que você posiciona os 3 agentes decide automaticamente **quem recebe o buff de entrada no Quick Assist** — trocar o slot 2 pelo 3 pode entregar o buff para o Stunner em vez do DPS!',
        ],
        compare: {
          title: 'Como o jogo decide quem entra no Quick Assist',
          left: {
            label: 'Quick Assist Padrão → Próximo à DIREITA',
            badge: 'Nicole, Soukaku, Lucy, Rina, Yuzuha, Astra',
            points: [
              'Fluxo circular: `Slot 1 → Slot 2 → Slot 3 → Slot 1`.',
              'Coloque sempre o **Suporte imediatamente ANTES do DPS**.',
              'Exemplos certos: `[1] Lycaon → [2] Soukaku → [3] Ellen` ou `[1] Yixuan → [2] Dialyn → [3] Lucia` (Slot 3 volta para o Slot 1!).',
            ],
          },
          right: {
            label: 'Quick Assist Reverso ← Anterior à ESQUERDA',
            badge: 'Seth, Pulchra e Pan Yinhu',
            points: [
              'Fluxo invertido: `Slot 3 → Slot 2 → Slot 1 → Slot 3`.',
              'Coloque o **DPS imediatamente à ESQUERDA** de [[Seth|#/zzz/agentes/seth]], [[Pulchra|#/zzz/agentes/pulchra]] ou [[Pan Yinhu|#/zzz/agentes/panyinhu]].',
              'Exemplos certos: `[1] Jane → [2] Seth → [3] Burnice` (puxa **Jane** com escudo + **+100 Proficiência**) e `[1] Yixuan → [2] Pan Yinhu → [3] Dialyn` (puxa **Yixuan** com **Sheer Force**!).',
            ],
          },
          verdict: 'Sempre teste o 1º Quick Assist na sala de treino: se o botão piscando trouxer o agente errado, basta inverter os slots 2 e 3 na tela de equipe.',
        },
      },
      {
        title: 'Combinando sets 4p de suporte sem desperdiçar bônus',
        body: [
          'Dois agentes equipando o mesmo 4p de buff de time **não acumulam** — o segundo apenas reseta o temporizador. Combine pares complementares entre seu Suporte e seu Atordoador/Defesa:',
        ],
        table: {
          head: ['Set 4p no Suporte / Defesa', 'Bônus ao trio', 'Melhor 4p complementar no Atordoador / 2º apoio'],
          rows: [
            ['**Astral Voice**', 'Até **+24% Dano** (3 stacks via Quick Assist)', '**King of the Summit** (+30% Dano Crít. com ≥ 50% CR) ou **Proto Punk** (+15% Dano)'],
            ['**Moonlight Lullaby** *(Suporte)*', '**+18% Dano** estável após EX ou Ultimate', '**King of the Summit** (+30% Dano Crít.) ou **Swing Jazz** (+15% Dano)'],
            ['**Swing Jazz**', '**+15% Dano** por 12 s após Cadeia ou Ultimate', '**Proto Punk** (+15% Dano no Parry) ou **Astral Voice**'],
            ['**Proto Punk** *(Caesar/Ben/Seth)*', '**+15% Dano** por 10 s após Assistência Defensiva/Evasiva', '**Astral Voice** ou **Moonlight Lullaby**'],
            ['**Freedom Blues** *(mesmo atributo)*', '**−20% RES a acúmulo de anomalia** por 8 s pós-EX', '**Astral Voice** ou **Moonlight Lullaby** no 3º slot (ótimo em times de Anomalia!)'],
            ['**Bunny in Wonderland** *(Defesa)*', 'Até **+18% Dano** (3 stacks)', '**King of the Summit** ou **Moonlight Lullaby**'],
          ],
        },
      },
      {
        title: 'Blueprint real: 3 times completos para Deadly Assault sem repetir suportes',
        body: [
          'O maior gargalo do endgame é montar 3 times fortes sem que todos dependam da mesma [[Astra Yao|#/zzz/agentes/astrayao]] ou [[Yuzuha|#/zzz/agentes/yuzuha]]. Veja um modelo real com **zero sobreposição de agentes nem de sets 4p**:',
        ],
        table: {
          head: ['Sala / Eixo', 'Trio sugerido (ordem de slots)', 'Sets 4p nos apoios', 'Trocas acessíveis (A-Rank / Padrão)'],
          rows: [
            ['**Time 1 · Crítico / Stun**', `[1] [[Evelyn|#/zzz/agentes/evelyn]] → [2] [[Lighter|#/zzz/agentes/lighter]] → [3] [[Astra Yao|#/zzz/agentes/astrayao]]`, 'Lighter: **King of the Summit** · Astra: **Astral Voice**', 'Sem Lighter/Astra: [[Koleda|#/zzz/agentes/koleda]] / [[Lycaon|#/zzz/agentes/lycaon]] + [[Lucy|#/zzz/agentes/lucy]] / [[Nicole|#/zzz/agentes/nicole]]'],
            ['**Time 2 · Anomalia / Disorder**', `[1] [[Miyabi|#/zzz/agentes/miyabi]] → [2] [[Yanagi|#/zzz/agentes/yanagi]] → [3] [[Yuzuha|#/zzz/agentes/yuzuha]]`, 'Yuzuha: **Moonlight Lullaby** ou **Swing Jazz**', 'Sem Yuzuha/Yanagi: [[Soukaku|#/zzz/agentes/soukaku]] / [[Seth|#/zzz/agentes/seth]] + [[Piper|#/zzz/agentes/piper]] / [[Grace|#/zzz/agentes/grace]]'],
            ['**Time 3 · Ruptura (Sheer)**', `[1] [[Yixuan|#/zzz/agentes/yixuan]] → [2] [[Dialyn|#/zzz/agentes/dialyn]] → [3] [[Lucia|#/zzz/agentes/lucia]]`, 'Dialyn: **King of the Summit** · Lucia: **Moonlight Lullaby**', 'Sem Lucia/Dialyn: [[Pan Yinhu|#/zzz/agentes/panyinhu]] (3.000 ATK!) + [[Pulchra|#/zzz/agentes/pulchra]] / [[Lycaon|#/zzz/agentes/lycaon]]'],
          ],
          caption: 'Repare que os três eixos usam suportes de prateleiras distintas (**Astra/Nicole/Lucy** no Crítico, **Yuzuha/Soukaku/Seth** em Anomalia e **Lucia/Pan Yinhu** em Ruptura) — eliminando conflitos de escalação.',
        },
        callouts: [
          {
            kind: 'tip',
            title: 'Bangboos: quando usar e quando cancelar a Cadeia do Bangboo',
            body: [
              'No canal de Bangboo você **escolhe 100% o Rank S** com Boopons gratuitos — garanta sempre ativar a **Habilidade B** (2 agentes do mesmo atributo/facção). Em times de **Anomalia**, Bangboos elementais (*Sharkboo, Plugboo, Rocketboo, Resonaboo, Bangvolver*) ajudam a encher a barra **sem diluir a Proficiência** do estouro! Porém, em chefes de **janela curta (7 s)** ou times de burst apertado ([[Zhu Yuan|#/zzz/agentes/zhuyuan]], [[Hugo|#/zzz/agentes/hugo]], [[Corin|#/zzz/agentes/corin]]), **cancele o Chain Attack do Bangboo** para não gastar 2,5 s preciosos do Stun numa animação de dano baixo.',
            ],
          },
        ],
        qa: [
          {
            q: 'Como lembrar rápido quais agentes usam Quick Assist REVERSO (slot anterior)?',
            a: 'A regra prática: quase todos os Suportes ([[Astra Yao|#/zzz/agentes/astrayao]], [[Nicole|#/zzz/agentes/nicole]], [[Lucy|#/zzz/agentes/lucy]], [[Soukaku|#/zzz/agentes/soukaku]], [[Rina|#/zzz/agentes/rina]], [[Yuzuha|#/zzz/agentes/yuzuha]]) chamam o **próximo slot** (`[Suporte] → [Carry]`). Os casos famosos de **Quick Assist reverso** são [[Seth|#/zzz/agentes/seth]], [[Pulchra|#/zzz/agentes/pulchra]] e [[Pan Yinhu|#/zzz/agentes/panyinhu]] — coloque o **Carry imediatamente ANTES deles** (`[Carry] → [Seth/Pulchra/Pan]`) para o buff cair na pessoa certa!',
          },
          {
            q: 'Posso usar dois suportes com Astral Voice 4p (ou dois com Moonlight Lullaby 4p) no mesmo trio?',
            a: '**Não!** Dois conjuntos 4p idênticos **não empilham** o mesmo buff no time (apenas renovam o relógio). Sempre divida prateleiras diferentes: por exemplo, **King of the Summit 4p** no Stunner (`+30%` Dano Crít.) + **Astral Voice 4p** (`+24%` Dano) ou **Moonlight Lullaby 4p** (`+18%` Dano) no Suporte, e **Proto Punk 4p** / **Swing Jazz 4p** num terceiro apoio se houver.',
          },
          {
            q: 'Com Boopons gratuitos, vale buscar R5 de um Bangboo Rank S ou ter vários R1 diferentes?',
            a: '**Diversifique primeiro!** Ter 3 Bangboos Rank S diferentes em R1 que ativem a **Habilidade B** nos seus 3 times de Deadly Assault (ex.: *Snap* ou *Butler* + um elemental de Anomalia + um de facção como *Belion* / *Miss Esme* / *Robin*) gera muito mais valor de conta do que refinar um único Bangboo antes de cobrir os outros dois times.',
          },
        ],
        links: [
          { label: 'W-Engines, Mindscapes e decisões de conta', to: '#/zzz/guias/w-engines-e-progressao', note: 'Veja onde a Assinatura dá +30% e onde F2P R5 já basta' },
          { label: 'Fichas e times dos 62 agentes', to: '#/zzz/agentes', note: 'Confira os trios exatos de cada personagem' },
        ],
      },
    ],
  },

  {
    slug: 'w-engines-e-progressao',
    title: 'W-Engines, Mindscapes e decisões de conta',
    lead: 'Os degraus de ATK Base, a tabela real de desempenho Assinatura S R1 vs melhor Rank A R5 (dados do Prydwen), melhores F2P por especialidade e quando priorizar Assinatura vs M1/M2.',
    tag: 'Sistemas',
    minutes: 10,
    highlights: [
      { value: '595 / 625', label: 'ATK Base Rank A', note: 'Forjáveis (595) e A-Rank assinatura (625)' },
      { value: '684', label: 'ATK Base S Padrão', note: 'Brimstone, Fusion Compiler, Hellfire, Cradle' },
      { value: '714 / 743', label: 'ATK Base S Limitada', note: '743 nas assinaturas de patamar especial' },
      { value: '75 / 25', label: 'Canal de W-Engine', note: 'Garantia em 80 tiros (mais barata que agente)' },
    ],
    sections: [
      {
        title: 'Anatomia de uma W-Engine e por que o Stat Base pesa tanto',
        body: [
          'No nível 60, o **Stat Base** da W-Engine (ATK base em todas as especialidades, exceto **DEF base** no Armeiro: 357 no Rank A e **431** em *Crimson Thirst*) soma diretamente ao stat base do agente **antes** de cada percentual de ATK%/DEF% nos discos e buffs.',
          'Além disso, a **passiva só liga se a especialidade coincidir**: colocar uma arma de Ataque num agente de Anomalia mantém o ATK Base e o Secundário, mas apaga 100% do efeito passivo (recurso válido apenas como quebra-galho extremo — por exemplo, uma arma de Impacto de Stun na [[Caesar|#/zzz/agentes/caesar]] se você não tiver *Tusks of Fury* nem *Reel Projector*).',
        ],
      },
      {
        title: 'Dados reais: onde a Assinatura S dá salto enorme vs onde F2P R5 já encosta',
        body: [
          'Em vez de responder "toda assinatura é boa", confira os números reais comparados nos cálculos do **Prydwen** (presentes neste site) entre a **melhor Rank S R1** e a **melhor opção Rank A R5**:',
        ],
        table: {
          head: ['Agente', 'Melhor Rank S (R1)', 'Melhor Rank A (R5)', 'Leitura prática para seus Policromos'],
          rows: [
            ['[[Ye Shunguang|#/zzz/agentes/yeshunguang]]', '*Cloudcleave Radiance* (**100%**)', '*Starlight Engine* (**71,5%**)', '**Salto massivo (~+40% relativo):** uma das assinaturas de maior impacto do jogo.'],
            ['[[Trigger|#/zzz/agentes/trigger]]', '*Spectral Gaze* (**100%**)', '*Precious Fossilized Core* (**70,1%**)', '**Salto enorme:** além de Taxa Crít., a assinatura entrega **−25% DEF** para o time todo!'],
            ['[[Miyabi|#/zzz/agentes/miyabi]]', '*Hailstorm Shrine* (**100%**)', '*Electro-Lip Gloss* (**76,8%**)', '**Salto alto (~+30% relativo):** 743 ATK base + 24% Taxa Crít. rara em Anomalia.'],
            ['[[Claret|#/zzz/agentes/claret]]', '*Crimson Thirst* (**115,4%**)', '*Bloodmarrow Coffer* (**82,5%**)', '**Salto alto:** Armeiro tem poucas opções e *Crimson Thirst* traz 431 DEF base + 48% DEF%.'],
            ['[[Ellen|#/zzz/agentes/ellen]] / [[Evelyn|#/zzz/agentes/evelyn]]', '*Deep Sea* / *Heartstring* (**100%**)', '*Starlight Engine* (**77,1%** / **80,1%**)', '**Salto forte (~+25–30%):** ótimo ganho de conforto de Taxa Crít. + multiplicador.'],
            ['[[Yixuan|#/zzz/agentes/yixuan]] / [[Banyue|#/zzz/agentes/banyue]]', '*Qingming Birdcage* / *Wrathful Vajra* (**100%**)', '*Cauldron of Clarity* (**85,8%** / **83,6%**)', '**Diferença moderada (~16–20%):** Rank A de HP% R5 já segura muito bem o endgame.'],
            ['[[Vivian|#/zzz/agentes/vivian]] / [[Zhu Yuan|#/zzz/agentes/zhuyuan]]', '*Flight of Fancy* / *Cordis Germina* (**100%** / **97,8%**)', '*Weeping Gemini* (**87,7%**) / *Marcato* (**86,5%**)', '**F2P super competente:** *Weeping Gemini* R5 e *Marcato Desire* R5 entregam ~87%.'],
            ['[[Yanagi|#/zzz/agentes/yanagi]] / [[Lighter|#/zzz/agentes/lighter]] / [[Yuzuha|#/zzz/agentes/yuzuha]]', '*Timeweaver* / *Blazing Laurel* / *Weeping Cradle*', '*Weeping Gemini* (**99,2%** vs 118,4%) · *Fossilized* (**92,4%**) · *Kaboom* (**93,3%**)', '**Pode pular sem culpa:** as opções Rank A R5 já entregam **84% a 93%+** da melhor arma!'],
          ],
          caption: 'Valores lidos diretamente da base Prydwen do site. Em agentes com referência alternativa (ex.: Jane, Claret, Yanagi), a base 100% é a arma de referência e a assinatura passa de 100%.',
        },
      },
      {
        title: 'Melhores W-Engines F2P (Box Galaxy) e Rank S padrão por especialidade',
        body: [
          'Se você economiza seus tiros para novos agentes, suba estas armas **Rank A até R5 na Box Galaxy** e aproveite as **Rank S do banner padrão** que caírem na conta:',
        ],
        table: {
          head: ['Especialidade', 'Melhores Rank A (F2P / Passe / Evento)', 'Rank S Padrão de destaque', 'Observação'],
          rows: [
            ['**Ataque**', '**Starlight Engine** *(forjável)*, **Marcato Desire** *(evento, CR)*, **Cannon Rotor** *(passe)*', '**The Brimstone** (684 ATK + ATK% combate enorme), **Steel Cushion**', '*Starlight Engine* R5 é o coringa F2P; *The Brimstone* rivaliza com assinaturas!'],
            ['**Anomalia**', '**Weeping Gemini** *(forjável)*, **Rainforest Gourmet** *(forjável)*, **Electro-Lip Gloss** *(passe)*', '**Fusion Compiler** (684 ATK, 24% PEN Ratio + Prof.)', '*Weeping Gemini* R5 brilha em chefes longos; *Fusion Compiler* casa com [[Rina|#/zzz/agentes/rina]].'],
            ['**Ruptura**', '**Puzzle Sphere** *(forjável)*, **Grill O\'Wisp** (HP%), **Cauldron of Clarity** / **Radiowave Journey** (HP%)', 'Sem Rank S padrão de Ruptura', 'Priorize **HP%**; nunca use armas de PEN ou Redução de DEF.'],
            ['**Armeiro**', '**Bloodmarrow Coffer** (20% CR), **Candlelit Scheme** / **Catty Luck** (40% DEF%)', 'Assinatura **Crimson Thirst** (431 DEF base)', 'Escolha CR ou DEF% conforme o que falta para fechar 1.800 DEF + ~129% Taxa.'],
            ['**Atordoamento**', '**Steam Oven** *(forjável, ER + Impacto)*, **Precious Fossilized Core** *(forjável)*, **Demara Battery Mark II**', '**Hellfire Gears** (Impacto + ER fora de campo!), **The Restrained**', '*Steam Oven* R5 é ouro em stuns de EX frequente; *Hellfire Gears* é o melhor S padrão.'],
            ['**Suporte**', '**Kaboom the Cannon** (ER + ATK time!), **The Vault** (ER + Dano), **Bashful Demon** (ATK%), **Slice of Time** *(forjável, PEN%)*', '**Weeping Cradle** (24% PEN + ER fora de campo + Dano time)', '*Kaboom* R5 serve em quase todo suporte; *Slice of Time / Weeping Cradle* são da [[Rina|#/zzz/agentes/rina]].'],
            ['**Defesa**', '**Original Transmorpher** *(forjável, HP%)*, **Peacekeeper - Specialized** (ATK%), **Tremor Trigram Vessel** (ATK%), **Reel Projector** (Impacto)', 'Sem Rank S padrão de Defesa', 'Case com o stat do buff: HP% ([[Zhao|#/zzz/agentes/zhao]]), ATK% ([[Pan Yinhu|#/zzz/agentes/panyinhu]]/[[Seth|#/zzz/agentes/seth]]), Impacto ([[Caesar|#/zzz/agentes/caesar]]).'],
          ],
        },
        compare: {
          title: 'Investimento vertical: W-Engine Assinatura (R1) vs Mindscape (M1/M2)',
          left: {
            label: 'W-Engine Assinatura (R1)',
            badge: '80 tiros · 75/25',
            points: [
              'Custo médio **menor** que um personagem limitado (garantia 80 vs 90; chance 75% vs 50%).',
              'Pode ser **emprestada** para futuros agentes da mesma especialidade.',
              'Melhor escolha quando o salto sobre Rank A passa de **+25%** ([[Ye Shunguang|#/zzz/agentes/yeshunguang]], [[Miyabi|#/zzz/agentes/miyabi]], [[Trigger|#/zzz/agentes/trigger]], [[Claret|#/zzz/agentes/claret]]).',
            ],
          },
          right: {
            label: 'Mindscapes (M1 / M2)',
            badge: '90 tiros · 50/50',
            points: [
              'Mais caro em média, porém alguns M1/M2 **mudam a mecânica** (energia inicial, duração de buff, -DEF/RES ou geração de cargas como M2 da [[Miyabi|#/zzz/agentes/miyabi]]).',
              'Em suportes com excelentes armas A-Rank R5 ([[Yuzuha|#/zzz/agentes/yuzuha]], [[Astra Yao|#/zzz/agentes/astrayao]]), M1 costuma render muito mais para a conta do que a arma!',
            ],
          },
          verdict: 'Antes de puxar, abra os **Comparadores de W-Engine e Mindscape (M0–M6)** na aba [[Avaliar|#/avaliar]] e veja o ganho percentual exato calculado sobre os **seus discos reais**.',
        },
      },
      {
        title: 'Checklist de talentos (economize Dennies e Gaiolas de Hamster)',
        body: [
          'Nem toda habilidade merece ir até o nível 12. Invista seus **Passes de Gaiola de Hamster** apenas onde o multiplicador realmente muda a luta:',
        ],
        table: {
          head: ['Perfil do agente', 'Subir ao 11–12 (coroa)', 'Deixar no 7–9', 'Pode ficar no 1–6'],
          rows: [
            ['**Atacante Crítico / Ruptura / Armeiro**', 'Núcleo F + as 2–3 fontes centrais (ex.: Básico + EX + Cadeia/Ult).', 'Dodge Counter / Assistência (se joga muito em campo).', 'Golpes fora da rotação.'],
            ['**Anomalia pura** ([[Jane|#/zzz/agentes/jane]], [[Burnice|#/zzz/agentes/burnice]], [[Vivian|#/zzz/agentes/vivian]], [[Piper|#/zzz/agentes/piper]])', '**Núcleo F** *(escala passivas, acúmulo e Abloom!)*.', 'EX Special e Ultimate (se tiverem Abloom ou dano direto).', 'Básico/Esquiva de sub-DPS off-field — o estouro de Anomalia **não** escala com nível de talento!'],
            ['**Atordoador**', 'Núcleo F + as skills com maior multiplicador de **Daze**.', 'Cadeia e Ultimate.', 'Ataques que nunca entram no combo.'],
            ['**Suporte / Defesa**', 'Núcleo F + **só a habilidade que escala o buff** (ex.: EX de [[Soukaku|#/zzz/agentes/soukaku]], [[Lucy|#/zzz/agentes/lucy]], [[Nicole|#/zzz/agentes/nicole]], [[Pan Yinhu|#/zzz/agentes/panyinhu]]).', 'Ultimate / Assistência se escalar escudo/debuff.', 'Básico e Esquiva.'],
          ],
        },
        qa: [
          {
            q: 'Quando faz sentido usar uma W-Engine fora da especialidade (sem passiva)?',
            a: 'Apenas em emergências onde o **Stat Secundário raro** supera qualquer passiva Rank A disponível. O exemplo clássico é [[Caesar|#/zzz/agentes/caesar]] (Defesa): seu escudo escala em **Impacto**, então se você não tem *Tusks of Fury* nem *Reel Projector*, equipar uma W-Engine de **Atordoamento com Impacto%** (*Precious Fossilized Core*, *Steam Oven* ou *Hellfire Gears*) entrega mais escudo do que armas de Defesa sem Impacto, mesmo com a passiva desligada.',
          },
          {
            q: 'Se eu tirar uma cópia repetida de uma W-Engine Rank S padrão (Brimstone, Weeping Cradle, Hellfire), devo refinar para R2 ou guardar separada?',
            a: '**Guarde separada** na esmagadora maioria das contas! No **Deadly Assault** você precisa de **3 times simultâneos** sem compartilhar equipamentos: ter duas *The Brimstone* R1 (para dois Atacantes em salas diferentes) ou duas *Weeping Cradle* / *Hellfire Gears* R1 entrega muito mais poder de conta do que o ganho pequeno de subir uma delas de R1 para R2.',
          },
          {
            q: 'Quais W-Engines forjáveis da Box Galaxy merecem ir direto para R5 sem medo?',
            a: 'As quatro rainhas de custo-benefício da Box Galaxy são **Starlight Engine** (Ataque — coringa de ATK% em combate), **Weeping Gemini** (Anomalia — encosta em 87%–99% das assinaturas!), **Precious Fossilized Core** / **Steam Oven** (Atordoamento) e **Original Transmorpher** / **Slice of Time** quando faltar arma de evento/gacha. Priorize fechar **R5** nas que seus carries principais usam antes de espalhar chips.',
          },
        ],
        links: [
          { label: 'Abrir Catálogo completo das W-Engines', to: '#/zzz/w-engines', note: 'Filtre por Rank, Especialidade, stat secundário ou agente' },
          { label: 'Como usar o Otimizador e Comparadores', to: '#/zzz/guias/como-usar-o-otimizador', note: 'Compare armas e Mindscapes na sua conta real' },
        ],
      },
    ],
  },

  {
    slug: 'como-usar-o-otimizador',
    title: 'Como usar o otimizador e ler sua nota',
    lead: 'Tour completo pelas abas Avaliar, Otimizar e Discos: UID Enka vs JSON ZOOD, pesos da nota composta (45/25/20/10), tabela completa de PHAETHON a F, modelos de Energia/Stun/Disorder e potencial de peças.',
    tag: 'Ferramentas',
    minutes: 10,
    highlights: [
      { value: '45 / 25 / 20 / 10', label: 'Pesos da nota', note: 'Dano (ou Valor no time), Metas, Build e Discos' },
      { value: '150%+', label: 'Faixa PHAETHON', note: 'Exclusiva para builds verificadas pelo UID' },
      { value: '5.000', label: 'Discos no JSON', note: 'Aceita backup do site e formato ZOOD/ZOD' },
      { value: '3 modelos', label: 'Simulação real', note: 'Energia (30 s), Stun (Daze) e Anomalia/Disorder' },
    ],
    sections: [
      {
        title: '1. Importar sua conta: UID (Enka.Network) vs Inventário JSON',
        body: [
          'Você pode começar em 10 segundos digitando seu UID — e depois somar um JSON do inventário completo para destravar todo o poder do otimizador:',
        ],
        compare: {
          title: 'Qual método de importação usar?',
          left: {
            label: 'UID na aba Avaliar',
            badge: 'Mais rápido · libera PHAETHON',
            points: [
              'Coloque até **6 agentes** na **Vitrine do Perfil Inter-Knot** dentro do jogo.',
              'Puxa agentes, W-Engines, Mindscapes, níveis e os 6 discos equipados via **Enka.Network**.',
              'Marca os discos como **verificados do jogo**, única forma de desbloquear a faixa **PHAETHON (150%+)**.',
            ],
          },
          right: {
            label: 'Arquivo JSON na aba Discos',
            badge: 'Inventário inteiro · até 5.000 peças',
            points: [
              'Aceita o backup nativo do site e arquivos **ZOOD / ZOD** (scanners e Zenless Optimizer).',
              'Traz **todos os discos soltos da mochila**, W-Engines e Mindscapes de toda a conta de uma vez.',
              'Pode ser combinado com o UID sem perder seus agentes verificados.',
            ],
          },
          verdict: 'Para **avaliar sua vitrine e gerar Cartão PNG**, basta o **UID**. Para **reorganizar a conta inteira no Otimizador e achar peças escondidas**, importe o **JSON** na aba [[Discos|#/discos]].',
        },
      },
      {
        title: '2. Os 4 eixos da nota composta e todas as faixas (PHAETHON a F)',
        body: [
          'A nota final na aba [[Avaliar|#/avaliar]] equilibra quatro dimensões claras — e muda automaticamente o eixo principal quando o agente é **Suporte, Atordoamento ou Defesa**:',
        ],
        table: {
          head: ['Eixo', 'Peso', 'Como é calculado'],
          rows: [
            ['**Dano** *(Carries)* ou **Valor no time** *(Suporte/Stun/Defesa)*', '**45%**', 'Em carries, compara o combo real contra o benchmark realista (**100%**) e a build perfeita (**200%**). Em apoios, mede **quanto a SUA build eleva o dano do atacante de referência** comparado ao benchmark (ex.: ATK da [[Astra Yao|#/zzz/agentes/astrayao]], PEN da [[Rina|#/zzz/agentes/rina]], Taxa da [[Trigger|#/zzz/agentes/trigger]])!'],
            ['**Metas de stat (Prydwen + funcionais)**', '**25%**', 'Confere metas de nível 60 na ficha — incluindo metas funcionais de ER em [[Roxy|#/zzz/agentes/roxy]] (2,88–3,12) e [[Velina|#/zzz/agentes/velina]] (2,88) — e penaliza suavemente passar além de +10% de um teto de Crítico.'],
            ['**Build recomendada**', '**20%**', 'Avalia sets (40%), mains 4/5/6 (40%) e W-Engine (20%). Mains fora da lista que o cálculo de dano confirma como melhores/equivalentes não são punidas como erro.'],
            ['**Discos**', '**10%**', 'Qualidade média individual das 6 peças em relação a uma peça de benchmark (~60% de rolls úteis).'],
          ],
        },
        callouts: [
          {
            kind: 'example',
            title: 'Escala completa das faixas de nota (0% a 200%)',
            body: [
              '**0%** = mesmas mains com zero substat útil · **100% (SS)** = benchmark realista forte (~32 de 54 rolls úteis) · **200%** = teto teórico perfeito (54/54 rolls no melhor stat):',
            ],
            list: [
              '**PHAETHON (≥ 150%)**: topo lendário *(exclusivo para discos verificados via UID; sem UID fecha em WTF+)*.',
              '**WTF+ (140%–149%)** e **WTF (130%–139%)**: nível de meses de farm concentrado.',
              '**SSS+ (121%–129%)** e **SSS (113%–120%)**: endgame de altíssimo nível.',
              '**SS+ (106%–112%)** e **SS (100%–105%)**: benchmark forte — pronto para qualquer Shiyu e Deadly Assault.',
              '**S+ (95%–99%)** e **S (90%–94%)**: build muito sólida; upgrades já ficam mais caros.',
              '**A+ / A (80%–89%)**: boa base, normalmente com 1–2 peças fracas fáceis de trocar.',
              '**B+ a F (< 80%)**: ganhos grandes e rápidos ajustando main stat, set 4p ou peças com poucos rolls.',
            ],
          },
        ],
      },
      {
        title: '3. Os 3 modelos de simulação, Comparadores e Cartão PNG',
        body: [
          'Por padrão, o avaliador monta o trio recomendado pelas regras do agente (colegas no benchmark 100%). Clique em qualquer colega ou no Bangboo para personalizar agentes, Mindscapes, W-Engines, sets 4p ou valores manuais — e use os três painéis de simulação:',
        ],
        list: [
          '**Energia (rotação de 30 s):** verifica se `ER × 30 + energia de golpes + colegas/armas` paga todos os EX do combo. Se faltar energia, os EX que não saem são cortados do dano — dando o peso real de **Regen. de Energia** na nota e na busca!',
          '**Atordoamento (Daze / Stun):** calcula o tempo real em que o chefe fica atordoado usando os presets de barra (padrão: **Chefe Shiyu/Deadly Assault 11.031 · 12 s**), valorizando Impacto% e **Shockstar Disco 4p** nos Atordoadores.',
          '**Anomalia & Disorder:** calcula gatilhos reais (com +2% de limiar por repetição) e explosões de Disorder com o colega de outro atributo — fazendo **Maestria de Anomalia** no Disco 6 valer dano mensurável.',
          '**Desperdício de rolls, Comparadores e Cartão PNG:** inspecione exatamente quantos rolls estão acima do teto de 100% Crítico ou em stats mortos, compare **W-Engines** e **Mindscapes (M0–M6)** sobre seus discos reais e exporte o **Cartão PNG em 2×** com a nota de cada disco.',
        ],
      },
      {
        title: '4. Otimizador exato e caça a upgrades no inventário de Discos',
        body: [
          'Siga este fluxo rápido para transformar discos soltos em ganho imediato de DPS:',
        ],
        steps: [
          {
            title: 'Otimize sempre em modo Time (não Solo)',
            text: 'Na aba [[Otimizar|#/otimizar]], o modo Time sincroniza os colegas reais do avaliador — evitando supervalorizar ATK% ao lado da [[Astra Yao|#/zzz/agentes/astrayao]] ou PEN Ratio ao lado da [[Nicole|#/zzz/agentes/nicole]].',
          },
          {
            title: 'Proteja os discos dos agentes já prontos',
            text: 'Marque para reservar peças equipadas em colegas para o solver não desmontar sua [[Miyabi|#/zzz/agentes/miyabi]] enquanto otimiza a [[Ellen|#/zzz/agentes/ellen]].',
          },
          {
            title: 'Use pisos mínimos só quando o kit exige um corte real',
            text: 'Ótimos pisos: **≥ 50% Taxa Crít.** (King of the Summit), **≥ 255 Maestria** ([[Phoenix|#/zzz/agentes/phoenix]]), **≥ 375 Proficiência** ([[Jane|#/zzz/agentes/jane]]) ou **≥ 1.800 DEF** ([[Claret|#/zzz/agentes/claret]]). Pisos exagerados podem podar todas as builds.',
          },
          {
            title: 'Rode o solver exato, compare lado a lado e equipe em 1 clique',
            text: 'O algoritmo Branch-and-Bound em Web Workers encontra o ótimo exato, mostra o ganho percentual em tabela e permite equipar com **Desfazer** imediato.',
          },
          {
            title: 'Use Potencial Atual vs Teto e "Achar substituto" em Discos',
            text: 'Na aba [[Discos|#/discos]], ordene por **Teto** para descobrir peças +0/+3 que podem virar monstros ao upar, clique em qualquer disco para ver **quais outros agentes da conta** aproveitam melhor aquela peça e use as ações em lote para trancar ou marcar reciclagem.',
          },
        ],
        qa: [
          {
            q: 'Por que a nota do meu Suporte (ex.: Astra Yao ou Rina) quase não subiu quando coloquei discos de Crítico?',
            a: 'Porque Suportes, Atordoadores e Defesas são avaliados por **Valor no time** (45% da nota), e não por dano pessoal! O cálculo mede quanto a sua build eleva o dano do **atacante do trio** — na [[Astra Yao|#/zzz/agentes/astrayao]], bater 3.430 ATK + **Astral Voice 4p** explode a nota; na [[Rina|#/zzz/agentes/rina]], empilhar **PEN Ratio** faz o mesmo.',
          },
          {
            q: 'Por que minha build marcou 158% mas apareceu como WTF+ em vez de PHAETHON?',
            a: 'A faixa **PHAETHON (≥ 150%)** exige que **todos os 6 discos equipados** tenham vindo diretamente do jogo via **UID (Enka.Network)** — discos cadastrados à mão ou importados de JSON ficam limitados a **WTF+** para manter a integridade do selo.',
          },
        ],
        links: [
          { label: 'Abrir aba Avaliar', to: '#/avaliar', note: 'Importe seu UID e veja a nota completa + comparadores' },
          { label: 'Abrir aba Otimizar', to: '#/otimizar', note: 'Solver exato em Web Workers para seus 6 discos' },
          { label: 'Abrir Inventário de Discos', to: '#/discos', note: 'Potencial por agente, importação JSON e limpeza em lote' },
        ],
      },
    ],
  },
]

export const ZZZ_GUIDE_BY_SLUG: Record<string, ZzzGuide> = Object.fromEntries(ZZZ_GUIDES.map((g) => [g.slug, g]))
