import type { Attribute, CombatStyle, Identity, SkillKind, Tier } from './meta'

/**
 * Fichas dos 15 personagens do beta "Dichotomy" de Silver Palace, em português.
 *
 * Fonte dos dados (kits, stats no nível 80, tier, sets e parceiros): os perfis do Silver Palace Meta
 * (https://www.silverpalacemeta.com/characters), atualizados em 25/08/2026. O texto aqui é resumo e tradução nossa;
 * os nomes próprios do jogo ficam em inglês. O jogo ainda não saiu: números e kits podem mudar até o lançamento.
 */

export interface Skill {
  kind: SkillKind
  name: string
  text: string
}

export interface GearPick {
  name: string
  best?: boolean
  why: string
}

export interface Pairing {
  slug: string
  why: string
}

export interface SpCharacter {
  slug: string
  name: string
  epithet: string
  /** ocupação/papel na história */
  role: string
  rarity: 4 | 5
  faction: string
  attribute: Attribute
  style: CombatStyle
  identity: Identity
  weapon: string
  tier: Tier
  /** por que está nesse tier, em 2 ou 3 frases */
  verdict: string
  about: string
  /** HP, ATK e DEF no nível 80 */
  stats: { hp: number; atk: number; def: number }
  difficulty: 'baixa' | 'moderada'
  fieldTime: string
  resource: string
  /** resumo do jeito de jogar */
  howTo: string
  skills: Skill[]
  /** passos da rotação: [o que fazer, por quê] */
  rotation: [string, string][]
  implementsPicks: GearPick[]
  epiphanyPicks: GearPick[]
  /** Psyches (constelações): [nome, efeito] */
  psyches: [string, string][]
  strengths: string[]
  weaknesses: string[]
  partners: Pairing[]
  avoid?: Pairing[]
  /** personagem cujo kit é idêntico (os dois Detetives) */
  sameKitAs?: string
}

/** Kit do Detetive: Hugin e Munin têm os mesmos nomes de habilidade e stats base; só os multiplicadores mudam. */
const DETECTIVE = {
  rarity: 5,
  faction: "The Raven's Claws",
  attribute: 'Gravitas',
  style: 'Striker DPS',
  identity: 'Hero',
  weapon: 'Espada e pistola',
  tier: 'S',
  stats: { hp: 5292, atk: 529, def: 529 },
  difficulty: 'moderada',
  fieldTime: 'DPS em campo',
  resource: 'Munição → Gravity Overdrive',
  howTo:
    'O protagonista e o único personagem Gravitas. A rotação alterna combos de espada e tiros, juntando Munição e Gravity Overdrive para um Tiro Carregado que também fortalece a Ultimate.',
  skills: [
    {
      kind: 'basic',
      name: 'Double-Edged Sword: Truth & Deceit',
      text: 'Combo de até 5 golpes de dano Gravitas; o 3º dá 1 Munição e o 5º dá 2. O 5º golpe emenda direto no 3º tiro de Raven Slayer. Aparar não quebra o combo, e depois de uma esquiva perfeita o básico solta o 5º golpe na hora, interrompendo o inimigo. O ataque carregado nível 2 também dá Munição e 15 de Gravity Overdrive.',
    },
    {
      kind: 'skill',
      name: 'Raven Slayer',
      text: 'Gasta 1 Munição por tiro, até 3 seguidos, dando 10/20/30 de Gravity Overdrive. O 2º tiro emenda no 5º golpe do básico. Com a barra cheia (100), segurar a Habilidade solta um Tiro Carregado que atravessa todos os inimigos na linha. Munição máxima: 6.',
    },
    {
      kind: 'ultimate',
      name: 'Thus Spake the Raven',
      text: 'Salta e golpeia, criando um Campo de Gravidade por 3 s que aplica Dilatação Temporal (os inimigos ficam lentos) e causa dano Gravitas a quem estiver dentro.',
    },
    { kind: 'assault', name: 'Half Retaliation', text: 'Entra em campo com uma sequência de golpes Gravitas que dá até 100 de Gravity Overdrive.' },
    {
      kind: 'passive',
      name: "Occam's Razor",
      text: 'Acertar o Tiro Carregado de Raven Slayer dá +10% de dano de Ultimate por 6 s (até 2 acúmulos). Aparar um ataque dá 5 de Gravity Overdrive.',
    },
  ],
  rotation: [
    ['Faça o combo básico de 5 golpes', 'O 3º e o 5º golpes dão Munição, e aparar não quebra a sequência'],
    ['Emende o 5º golpe em Raven Slayer', 'Gasta Munição em tiros e enche o Gravity Overdrive'],
    ['Alterne os tiros com o combo básico', 'O 2º tiro volta para o 5º golpe; é isso que mantém o ciclo sem pausa'],
    ['Solte o Tiro Carregado com a barra cheia', 'A Passiva acumula dano de Ultimate a partir dele'],
    ['Use a Ultimate para o Campo de Gravidade', 'A Dilatação Temporal segura os inimigos enquanto os combos longos acertam'],
  ],
  implementsPicks: [
    {
      name: 'Embers and Flame',
      best: true,
      why: 'Boa parte do dano vem do combo de espada. Passando de 70% de Taxa Crít., cada Ultimate soma 15% ao dano básico por 16 s, a mesma janela do Campo de Gravidade.',
    },
    { name: 'The Hunter and the Hunted', why: 'ATK puro escala o kit inteiro, inclusive o Tiro Carregado, se o crítico já vier do Motive e da Epifania.' },
  ],
  epiphanyPicks: [
    {
      name: 'The Morgue Street Murder',
      best: true,
      why: 'O único título Gravitas do jogo, para o único personagem Gravitas. Black Cat vem do Assalto Tático, Crimson Mask das Habilidades, e os dois reforçam a Ultimate.',
    },
    { name: 'The Sword in Silvernia', why: 'Se a Taxa Crít. já passa de 50% pelo Motive e pelos Implementos, o excedente vira até 125% de Dano Crít.' },
    { name: 'The Destined Death', why: 'A versão de nível 20 da mesma ideia, pagando ATK em vez de Dano Crít. Funciona desde o começo da conta.' },
  ],
  psyches: [
    ["Detectives' Golden Age", 'Ao usar o Assalto Tático, ganha 3 Munições e as próximas 2 Habilidades carregadas causam +10%.'],
    ['Crow Flies the Nest', 'Habilidades que acertam dão +13% de ATK por 16 s (até 2).'],
    ['Falling From the Heights', 'Assalto Tático e Habilidades marcam o alvo; a Habilidade carregada consome a marca para um golpe extra de 16,4%.'],
    ['Defying Gravity', '+30% de dano de Ultimate, e o Campo de Gravidade dura 5 s.'],
    ['True Reflections', 'Depois do Assalto Tático, o time inteiro ganha +20% de ATK por 40 s.'],
    ['Thought and Memory', 'O primeiro inimigo atingido pela Habilidade carregada toma +45% de dano.'],
  ],
  strengths: [
    'A Ultimate tem controle de grupo próprio, coisa que nenhum outro DPS tem',
    'A alternância entre espada e tiro deixa a rotação fluida e variada',
    'Garantido em toda conta: é o protagonista',
  ],
  weaknesses: [
    'Nenhum suporte foi feito para Gravitas, então parte de todo buff se perde',
    'Único Gravitas do elenco: não divide ressonância com ninguém',
  ],
  partners: [
    { slug: 'captain-kaboom', why: 'O Campo de Gravidade segura os alvos para os giros dela, e os dois escalam com crítico: os mesmos buffs servem aos dois.' },
  ],
  avoid: [{ slug: 'red-rose', why: 'O buff de Dano Crít. dela funciona, mas toda a metade Ignis do kit é desperdiçada num DPS Gravitas. Quebra-galho, não parceira.' }],
} satisfies Partial<SpCharacter>

export const CHARACTERS: SpCharacter[] = [
  {
    ...DETECTIVE,
    slug: 'hugin',
    name: 'Hugin',
    epithet: "The Raven's Beak",
    role: 'Detetive',
    verdict:
      'A Ultimate deixa um Campo de Gravidade com Dilatação Temporal: nenhum outro DPS traz o próprio controle de grupo. Aparar alimenta o Gravity Overdrive, então defender faz parte do ciclo. Hugin é a versão de ataque carregado e de troca de personagem dos dois Detetives (o 4º golpe dele chega a 288% no nível 20), e vem garantido em toda conta.',
    about:
      'A versão masculina do Detetive, o protagonista. Racional, confiável e eficiente, voltou a Silvernia depois de três anos longe, atrás da verdade sobre a morte de alguém próximo, numa cidade de conspirações, justiça frágil e política nobre opaca.',
  },
  {
    ...DETECTIVE,
    slug: 'munin',
    name: 'Munin',
    epithet: "The Raven's Claws",
    role: 'Detetive',
    sameKitAs: 'hugin',
    verdict:
      'Não é uma skin: mesmos stats base e nomes de habilidade de Hugin, mas 14 dos 15 multiplicadores são diferentes. O combo completo de Munin é 6% mais forte e o contra-ataque da esquiva perfeita chega a 670% contra 412% dele; Hugin, por outro lado, ganha no 4º golpe e no ataque carregado. As Ultimates ficam a 0,3% uma da outra: a escolha é de estilo, não de dano.',
    about:
      'A versão feminina do Detetive, a protagonista. Racional, confiável e eficiente, busca a verdade sobre a morte de alguém próximo. Rende mais para quem fecha combos e contra-ataca depois de esquivas perfeitas.',
  },
  {
    slug: 'cinderella',
    name: '"Cinderella"',
    epithet: 'The Vengeful Ant',
    role: 'Cinderella',
    rarity: 5,
    faction: 'Fableborne',
    attribute: 'Ignis',
    style: 'Striker DPS',
    identity: 'Outlaw',
    weapon: 'Espada flamejante e metralhadora',
    tier: 'S',
    verdict:
      'A Passiva dá +35% de Taxa Crít. durante todo o estado Quenched, e o nó dela soma mais 20%: boa parte de uma build de crítico vem de graça, e os Implementos ficam livres para buscar dano. O Quenched troca o kit inteiro por 12 s de ataques largos que puxam os inimigos, então ninguém limpa grupos melhor. O preço: o dano está concentrado nesses 12 s, e uma Ultimate fora de hora custa a rotação.',
    about:
      'Ashley, a identidade civil por trás de "Cinderella". Sobrevivente da extração de Silverium na fábrica United Vermentum Works, ela se fez contratar pelo Detetive (pedindo um enigma em vez de salário) para que ele descobrisse a verdade que ela não conseguia perseguir sozinha. Discreta, econômica e meticulosa, agora queima o que resta de si numa vingança.',
    stats: { hp: 5433, atk: 698, def: 485 },
    difficulty: 'moderada',
    fieldTime: 'DPS em campo',
    resource: 'Chama Vingativa → Superaquecimento, gasto no Quenched',
    howTo:
      'DPS corpo a corpo agressivo, com a melhor limpeza de grupos do elenco. Os básicos guardam Chama Vingativa para Re-Smelt, e a Ultimate abre 12 s de Quenched, que troca todo o kit por ataques em corrente que juntam os inimigos.',
    skills: [
      {
        kind: 'basic',
        name: 'Double-Quenched Blade',
        text: 'Combo de até 5 golpes de dano Ignis que dá Chama Vingativa (2/3/5/5/5). Depois de aparar, emenda no 3º golpe; depois do 4º, solta um Tiro Carregado; depois de uma esquiva perfeita, uma rajada de longe. Durante o Quenched vira um combo de 4 golpes que enche o Superaquecimento (o 4º anula o dano recebido). Com Superaquecimento cheio (120), segurar o básico gasta tudo num Ataque Carregado aprimorado.',
      },
      {
        kind: 'skill',
        name: 'Re-Smelt',
        text: 'Com 20+ de Chama Vingativa, dispara uma rajada em área à frente; cada tiro gasta 4 de Chama e dá 4,5 de Superaquecimento. Pouco depois, a cadência sobe e o dano recebido é anulado, terminando num Tiro Carregado. No Quenched vira um salto para trás atirando, também sem tomar dano. Chama máxima: 80.',
      },
      {
        kind: 'ultimate',
        name: 'Carriage of Conflagration',
        text: 'Ativa o Quenched por 12 s, fortalecendo todas as habilidades (todos os inimigos tomam dano Ignis contínuo). Apertar de novo durante o Quenched invoca uma carruagem que varre a frente e explode num dano Ignis enorme, encerrando o estado; se não usar, ela dispara sozinha no fim.',
      },
      { kind: 'assault', name: 'Thermal Contact', text: 'Entra com um salto e uma voadora de dano Ignis, ganhando 30 de Superaquecimento.' },
      { kind: 'passive', name: 'Thermal Rampage', text: 'Durante o Quenched, +35% de Taxa Crít.' },
    ],
    rotation: [
      ['Faça o combo básico para guardar Chama Vingativa', 'Re-Smelt só dispara com um mínimo de reserva'],
      ['Segure a Habilidade para Re-Smelt', 'Gasta Chama em tiros, enche o Superaquecimento e anula o dano quando a cadência sobe'],
      ['Gaste o Superaquecimento no Ataque Carregado', 'O golpe largo é a principal resposta dela a um grupo junto'],
      ['Use a Ultimate para entrar no Quenched', 'Troca o kit por 12 s e liga a Taxa Crít. da Passiva'],
      ['Encadeie ataques no Quenched e aperte a Ultimate de novo', 'A segunda ativação traz a carruagem que fecha a rotação'],
    ],
    implementsPicks: [
      {
        name: 'Embers and Flame',
        best: true,
        why: 'O Quenched já leva a Taxa Crít. acima de 70% sem esforço, então a segunda parte liga de graça: cada Ultimate dá dano básico por 16 s, cobrindo os 12 s do Quenched.',
      },
      { name: 'The Hunter and the Hunted', why: 'Se a Taxa Crít. já está confortável, ATK escala o kit do Quenched mais direto do que mais crítico.' },
    ],
    epiphanyPicks: [
      {
        name: 'Cinderella',
        best: true,
        why: 'O Quenched inteiro é ataque básico, e isto dá +80% de dano básico. A marca Miracle Fade ainda soma 40% ao Ataque Carregado aprimorado que o Superaquecimento paga.',
      },
      { name: 'Until Death Do Us Part', why: 'A rotação alterna tipo de ataque o tempo todo (espada, Re-Smelt, carregado, Ultimate), e Lovelark paga justamente essa troca.' },
      { name: 'The Sword in Silvernia', why: 'A Passiva e os nós já dão 55% de Taxa Crít., então todo ponto acima de 50% vira Dano Crít. desde o início.' },
    ],
    psyches: [
      ['Riddle-Sealed Heart', 'Cada tiro de Re-Smelt dá +1,5% de ATK por 25 s; no Quenched, cada golpe básico causa +15% de dano Ignis extra.'],
      ['The Stolen Silver Allegory', 'Na cadência rápida de Re-Smelt, os tiros custam 50% menos, o Ataque Carregado aprimorado causa +145% e o tempo do Quenched pausa durante ele.'],
      ['Forgotten Ant', 'Começa a luta com Superaquecimento cheio; cada Ataque Carregado aprimorado soma +60% à carruagem (até 3).'],
      ['Fleeting Arcane', '+50% de ATK no Quenched; quando ele acaba, +40% de dano de Habilidade por 5 s.'],
      ['Desperate Will', 'No Quenched, o time inteiro ganha +20% de ATK por 60 s.'],
      ['Forged in Tears and Flame', 'Chama Vingativa enche 100% mais rápido; no Quenched ignora 30% da DEF e puxa mais forte os inimigos.'],
    ],
    strengths: [
      'A limpeza de grupos mais forte do elenco, com o agrupamento embutido no Quenched',
      'O dano em alvo único se sustenta apesar do foco em área',
      'O Quenched dá muita Taxa Crít. sem precisar dela no equipamento',
    ],
    weaknesses: ['O dano mora nos 12 s do Quenched: errar a Ultimate custa a rotação inteira', 'Corpo a corpo, fica exposta entre uma aparada e outra'],
    partners: [
      { slug: 'red-rose', why: 'Cobre as duas metades do escalonamento dela de uma vez: Dano Crít. para o time e dano Ignis a cada Rose Bloom que explode.' },
      { slug: 'alf', why: 'Quebra o inimigo com dano Ignis, então os buffs de atributo também servem, e entrega o alvo atordoado quando o Quenched começa.' },
      { slug: 'cynthia-ii', why: 'A melhor DPS de área com a melhor agrupadora: os inimigos ficam juntos exatamente durante o Quenched.' },
    ],
    avoid: [
      { slug: 'grimm', why: 'Nada no kit dele funciona fora de um time Fulmen.' },
      { slug: 'gucia', why: 'Amplitude escala Efeitos de Ressonância, não habilidades; numa DPS de habilidade quase todo o kit dela some.' },
    ],
  },
  {
    slug: 'red-rose',
    name: 'Red Rose',
    epithet: 'The Rose as an Engine of War',
    role: 'Dançarina',
    rarity: 5,
    faction: 'Royalty and Aristocracy',
    attribute: 'Ignis',
    style: 'Combat Support',
    identity: 'Saviour',
    weapon: 'Manopla com chicote de vinhas',
    tier: 'S',
    verdict:
      'Distribui mais que qualquer outro suporte: segurando o básico durante o Bright Rhythm, o time inteiro ganha +50% de Dano Crít. por 40 s. A Passiva soma +3% de dano Ignis a cada Rose Bloom que explode (até 15%), e o nó da Passiva vale outros 50% de Dano Crít., o maior nó do jogo. Precisa de 8 s em campo para montar tudo; metade do valor é só para Ignis, a outra metade serve a qualquer time.',
    about:
      'Uma rosa carmesim que floresce em solo encharcado de sangue: dançarina da aristocracia, entre o glamour e a violência, contratada por Ashley para proteger o Detetive nas sombras.',
    stats: { hp: 6791, atk: 582, def: 460 },
    difficulty: 'baixa',
    fieldTime: 'Troca rápida (aguenta ficar mais)',
    resource: 'Pétalas → Bright Rhythm → Rose Blooms',
    howTo:
      'Buffer de troca rápida para qualquer DPS de crítico, e a melhor parceira que um DPS Ignis pode ter. Junta Pétalas, gasta tudo em War of the Roses e deixa Rose Blooms no chão para outros ataques Ignis detonarem.',
    skills: [
      {
        kind: 'basic',
        name: 'Akimbo Overture',
        text: 'Combo de até 5 golpes de dano Ignis; o 3º e o 5º dão 1 e 2 Pétalas. O ataque carregado nível 2 é um giro que dá 1 Pétala, e sai na hora depois de uma esquiva perfeita.',
      },
      {
        kind: 'skill',
        name: 'War of the Roses',
        text: 'Com as 6 Pétalas, gasta tudo numa rajada de golpes Ignis e ganha Bright Rhythm por 8 s. Segurando o básico nesse estado, solta um golpe forte que cria 3 Rose Blooms e dá +50% de Dano Crít. ao time inteiro por 40 s (encerra o Bright Rhythm). Rose Blooms explodem depois de 5 s ou ao tomar um ataque Ignis.',
      },
      { kind: 'ultimate', name: 'Grand Finale', text: 'Espinhos em volta dela causam dano Ignis enorme; quando somem, brotam 8 Rose Blooms do chão.' },
      { kind: 'assault', name: 'Epic Debut', text: 'Entra pendurada numa vinha atirando sem parar, com dano Ignis, e ganha as 6 Pétalas.' },
      { kind: 'passive', name: 'Onstage Preparation', text: 'Cada Rose Bloom que explode dá ao time +3% de dano Ignis por 40 s (até 5 acúmulos).' },
    ],
    rotation: [
      ['Ataque até encher as Pétalas', 'War of the Roses gasta a barra inteira e não dispara antes'],
      ['Use a Habilidade (War of the Roses)', 'Abre o Bright Rhythm, a janela do buff'],
      ['Segure o básico durante o Bright Rhythm', 'Cria Rose Blooms e dá o Dano Crít. ao time'],
      ['Use a Ultimate (Grand Finale)', 'Planta um campo bem maior de Rose Blooms para o DPS detonar'],
      ['Troque para o DPS', 'A Passiva segue pagando dano Ignis enquanto as flores explodem'],
    ],
    implementsPicks: [
      {
        name: 'The Pre-Argent Light',
        best: true,
        why: 'Ela é a buffer de Dano Crít. do elenco, e o set transforma o Dano Crít. dela em +18% para os outros, somando ao War of the Roses em vez de repetir.',
      },
      { name: "Queen's Divine Right", why: 'Se o Dano Crít. dela não passa de 150%, o bônus de Multiplicador de Amplitude é o buff de time mais fácil de ligar.' },
    ],
    epiphanyPicks: [
      { name: 'The Red Shoes', best: true, why: '+42% de Dano Crít. para o time sem condição de atributo, somado ao do Bright Rhythm. A Ultimate é o botão de saída, então os acúmulos sobem na saída.' },
      { name: 'Frustrations of Youth', why: '+50% de Dano Crít., mas só para aliados Ignis (Cinderella e Alf). Num time Ignis fechado, vale mais.' },
      { name: "The Hero's Shoulder", why: 'Mesma escada Ignis, pagando dano de atributo (máx. 10%): para quando o time Ignis já está saturado de crítico.' },
    ],
    psyches: [
      ['A Prelude in Scarlet', 'A Passiva acumula até 8 vezes a mais.'],
      ['Sanguine Mark', 'Rose Blooms causam +100% de dano Ignis; esquiva perfeita deixa 1 Rose Bloom no chão.'],
      ['Floral Shadow', 'Depois da Ultimate, o time ignora 20% da DEF inimiga por 40 s.'],
      ["Love's Affliction", 'Dobra as Pétalas do 3º e 5º golpes e das Habilidades; no Bright Rhythm, os tiros aprimorados causam +100%.'],
      ["Death's Malediction", 'Depois da Habilidade, o time ganha +63% de Dano Crít. por 40 s.'],
      ['A Blooming Finale', 'No Bright Rhythm deixa 3 Rose Blooms extras; todos os ataques dela ignoram 50% da DEF.'],
    ],
    strengths: [
      'Quase todos os ataques dão invulnerabilidade: raramente toma dano enquanto buffa',
      'Muito mais ágil que o resto dos suportes',
      'Buffa dois eixos: um universal (Dano Crít.) e um de atributo (Ignis)',
    ],
    weaknesses: ['Metade do valor fica presa a times Ignis', 'Precisa da barra de Pétalas cheia antes de começar'],
    partners: [
      { slug: 'cinderella', why: 'As duas metades funcionam: o Dano Crít. alimenta o crítico do Quenched, e os ataques Ignis dela detonam as Rose Blooms.' },
      { slug: 'captain-kaboom', why: 'O dano dela depende de crítico, então o Dano Crít. aproveita mesmo sem a parte Ignis.' },
      { slug: 'alf', why: 'Alf aguenta uma build de crítico de verdade, então o buff de Dano Crít. não se perde nela.' },
    ],
    avoid: [{ slug: 'hugin', why: 'O Dano Crít. passa, mas todo bônus Ignis se perde num DPS Gravitas. Quebra-galho para o Detetive.' }],
  },
  {
    slug: 'rex',
    name: 'Rex',
    epithet: 'The Scales of Black and White',
    role: 'Superintendente',
    rarity: 5,
    faction: 'River Constabulary',
    attribute: 'Fulmen',
    style: 'Resonance DPS',
    identity: 'Hero',
    weapon: 'Cassetetes e nunchaku',
    tier: 'S',
    verdict:
      'A Passiva acumula +7% de ATK quatro vezes com os Golpes de Assinatura e faz cada Efeito de Ressonância Fulmen acertar duas vezes a mais. Ele ataca rápido o bastante para manter as duas coisas ligadas. A Ultimate tem o maior multiplicador do jogo (1561% no nível 20) e devolve 120 de Fúria, reiniciando o ciclo, e ele não toma dano durante as Habilidades. A conta: fora de um time Fulmen, a melhor metade da Passiva não faz nada.',
    about:
      'Jovem superintendente da Polícia Fluvial, com uma fé na ordem que beira o fanatismo. Gosta de palavras cruzadas, animais pequenos e de tudo no lugar; detesta planos frustrados e colegas que fazem corpo mole.',
    stats: { hp: 6015, atk: 523, def: 630 },
    difficulty: 'moderada',
    fieldTime: 'DPS em campo',
    resource: 'Fúria → Carga Volt, gasta nos Golpes de Assinatura',
    howTo:
      'DPS de ressonância Fulmen implacável. Os básicos guardam Fúria para Adaptive Rule, que escala com Cargas Volt até o Golpe de Assinatura, e a Passiva faz cada Efeito de Ressonância Fulmen acertar mais duas vezes.',
    skills: [
      {
        kind: 'basic',
        name: 'Composite Club',
        text: 'Combo de até 4 golpes Fulmen que dá 4/12/14/20 de Fúria. Aparar mantém o ponto do combo; depois de uma esquiva perfeita, o cassetete gira rápido (+10 de Fúria). Depois de Dual Truncheons, o básico solta um Golpe de Assinatura de 2 golpes (+15/15 de Fúria, −20% de dano recebido).',
      },
      {
        kind: 'skill',
        name: 'Adaptive Rule',
        text: 'Dual Truncheons: gasta 60 de Fúria num ataque em cambalhota (1 Carga Volt, sem tomar dano). Logo depois, Extended Truncheon gasta mais 60 numa sequência de golpes (+1 Carga Volt). Com as Cargas Volt cheias, Nunchucks Law solta uma tempestade de golpes de nunchaku e um raio forte. Fúria máxima: 120.',
      },
      { kind: 'ultimate', name: 'Thunderous Judgement', text: 'Dois cães policiais atacam juntos e um raio enorme cai no alvo, com dano Fulmen massivo; devolve 120 de Fúria.' },
      { kind: 'assault', name: 'Exemplar Enforcer', text: 'Entra chamando raios de cassetete e os cães policiais, com dano Fulmen.' },
      {
        kind: 'passive',
        name: 'Righteous Spirit',
        text: 'Dano de Golpe de Assinatura dá +7% de ATK por 16 s (até 4). Efeitos de Ressonância Fulmen causam 2 instâncias extras de dano Fulmen.',
      },
    ],
    rotation: [
      ['Faça o combo básico para guardar Fúria', 'Cada golpe dá mais que o anterior: vale terminar o combo'],
      ['Use a Habilidade (Adaptive Rule)', 'Gasta Fúria, ganha Carga Volt e anula o dano durante o ataque'],
      ['Volte ao básico e repita', 'É o ciclo que acumula Cargas Volt sem parar de atacar'],
      ['Com as Cargas cheias, solte a Habilidade escalada', 'O Golpe de Assinatura é o pagamento, e a Passiva acumula ATK nele'],
      ['Use a Ultimate (Thunderous Judgement)', 'Dano massivo e Fúria de volta: o ciclo recomeça na hora'],
    ],
    implementsPicks: [
      {
        name: 'To Serve and Protect',
        best: true,
        why: 'Multiplicador de Amplitude é o "dano crítico" dos Efeitos de Ressonância, e a Passiva dele multiplica esses efeitos. Como ele ataca muito rápido, o stat rende em mais disparos que em qualquer outro.',
      },
      { name: 'Illusion of Life', why: 'O Coeficiente de Amplitude é o que liga a segunda parte do To Serve and Protect, e cada Golpe de Assinatura ainda soma ATK.' },
      { name: 'City Grime Alliance', why: 'Fúria e Carga Volt só pagam num núcleo Fulmen, e o set dá dano a cada aliado Fulmen.' },
    ],
    epiphanyPicks: [
      { name: 'Bloodline Feud', best: true, why: 'Converte Coeficiente de Amplitude acima de 50% em até 125% de Multiplicador de Amplitude, e cada ponto rende três vezes graças à Passiva.' },
      { name: 'The Fall of the House of Rot', why: 'A versão de nível 40 da mesma ideia, pagando ATK. Boa enquanto Bloodline Feud (nível 70) está longe.' },
      { name: 'Vengeance From the Void', why: 'Só vale com o To Serve and Protect completo: com Thunderous Fury, dá 24% de ATK e 22% de dano fixos. Bloodline Feud ainda rende mais.' },
    ],
    psyches: [
      ['Iron Superintendent', 'Assalto Tático dá 1 Carga Volt; causar dano dá +2% de dano Fulmen por 8 s (até 4).'],
      ['Naval Governance', '+4% de Dano Final; depois de Dual e Extended Truncheon, recupera a Fúria gasta (a cada 10 s).'],
      ['Darkened White', 'Ganhar Fúria dá +2,5% de ATK por 8 s (até 4).'],
      ['Righteous Clause', 'Dual/Extended Truncheon e Assalto Tático dão +10% de Multiplicador de Amplitude por 20 s (até 2).'],
      ['Model Enforcer', 'Nunchucks Law dá ao time +25% de Coeficiente de Amplitude por 60 s.'],
      ['Evil Eradicator', '+6% de Dano Final; Nunchucks Law causa +100% de dano Fulmen e +100 de ressonância Fulmen.'],
    ],
    strengths: [
      'Ataca extremamente rápido, o que multiplica um Efeito de Ressonância que paga por golpe',
      'Aparar está embutido nas habilidades: defender não interrompe o ciclo',
      'A Ultimate devolve Fúria suficiente para emendar direto na rotação',
    ],
    weaknesses: ['Preso a times Fulmen para receber o pagamento da ressonância', 'Precisa completar o ciclo de Cargas Volt antes do melhor golpe'],
    partners: [
      { slug: 'grimm', why: 'O corte de resistência Fulmen dele aumenta o dano direto e cada instância extra de ressonância da Passiva.' },
      { slug: 'lorin', why: 'Os golpes rápidos e múltiplos de Lorin enchem o medidor Fulmen e aproveitam o efeito, que paga por golpe.' },
      { slug: 'gucia', why: 'Coeficiente de Amplitude é o crítico dos Efeitos de Ressonância: ela escala a parte do kit que buffs de crítico comuns não tocam.' },
    ],
  },
  {
    slug: 'argos',
    name: 'Argos',
    epithet: 'The Eye of Argos',
    role: 'Barman',
    rarity: 4,
    faction: 'MISS',
    attribute: 'Glacies',
    style: 'Combat Support',
    identity: 'Witness',
    weapon: 'Bengala-espingarda',
    tier: 'A',
    verdict:
      'Depois da Ultimate, todos do time ganham +1000 de ATK, mais 10 por ponto do HP máximo dele (até +150 extra), por 40 s. Ninguém mais dá um número fixo desse tamanho, e ele vale para qualquer DPS, de qualquer atributo. A Confissão enche sozinha fora de campo, então o turno dele é: entra, um ataque carregado, Ultimate e sai. Monte HP, não ATK: o buff escala com o HP máximo.',
    about:
      'Barman de língua afiada da MISS, que trabalha num bar onde todo tipo de gente se encontra. Anda sempre com a bengala-espingarda para conter bêbados, mas prefere conversar com a coqueteleira, e prepara drinques com efeito terapêutico para os aliados.',
    stats: { hp: 5115, atk: 493, def: 595 },
    difficulty: 'baixa',
    fieldTime: 'Troca rápida',
    resource: 'Confissão → Olhar Penetrante',
    howTo:
      'O suporte mais flexível do elenco. A Confissão enche sozinha: ele entra, dispara a bengala, acerta um ataque carregado e a Ultimate, e sai. Os buffs são grandes e servem a quase qualquer DPS.',
    skills: [
      {
        kind: 'basic',
        name: 'Cane and Spirits',
        text: 'Combo de até 4 golpes Glacies. Com Olhar Penetrante (Piercing Gaze), o 4º golpe vira um saque da lâmina, e aparar emenda direto nele. O carregado nível 1 dá invencibilidade; esquivar nele libera o nível 2, um saque triplo que, com Olhar Penetrante, dá +10% de dano ao time inteiro por 40 s.',
      },
      {
        kind: 'skill',
        name: 'Celebratory Champagne',
        text: 'Com Confissão suficiente, gasta tudo num tiro da bengala (dano Glacies) e ganha Olhar Penetrante por 10 s. Confissão máxima: 12, enche 1 por segundo.',
      },
      { kind: 'ultimate', name: 'The Eye of Argos', text: 'Prepara um drinque especial e o estoura no ar com um tiro, deixando um Domínio que causa dano Glacies contínuo por 6 s.' },
      { kind: 'assault', name: 'Screwdriver', text: 'Entra correndo de longe e saca a lâmina da bengala, com dano Glacies.' },
      {
        kind: 'passive',
        name: 'Bartending Insight',
        text: 'Depois da Ultimate, todo o time ganha +1000 de ATK, mais 10 de ATK por ponto do HP máximo de Argos (até +150), por 40 s.',
      },
    ],
    rotation: [
      ['Entre quando a Confissão estiver cheia', 'Ela enche sozinha, sem precisar de tempo em campo'],
      ['Use a Habilidade (Celebratory Champagne)', 'Gasta a barra e dá o Olhar Penetrante, que fortalece o próximo carregado'],
      ['Acerte o ataque carregado fortalecido', 'É ele que aplica o buff de dano para o time'],
      ['Use a Ultimate (The Eye of Argos)', 'Deixa o domínio e dá o grande buff de ATK, que escala com o HP dele'],
      ['Troque para o DPS', 'O buff dura o suficiente para ele não precisar ficar'],
    ],
    implementsPicks: [
      { name: "Retainer's Code", best: true, why: 'Os buffs dele são universais, e o do set também: com Eficiência de Ultimate acima de 150%, o time todo ganha dano.' },
      { name: "Queen's Divine Right", why: 'A rotação é um carregado e uma Ultimate, então Eficiência de Ultimate encurta o intervalo entre as entradas.' },
    ],
    epiphanyPicks: [
      { name: 'The Red Shoes', best: true, why: '+42% de Dano Crít. para o time sem condição de atributo, como os próprios buffs dele. A Ultimate que aplica sai numa troca curta.' },
      { name: 'Resurrected Monstrosity', why: 'A versão para times de DPS de ressonância (Rex, Bentham), onde Dano Crít. não serve: entrega +41,5% de Multiplicador de Amplitude.' },
    ],
    psyches: [
      ['City Wanderer', 'Com Olhar Penetrante, o carregado nível 2 dá +20% de dano ao time.'],
      ['Non-Violent Communication', '+20% de dano do Assalto Tático.'],
      ['Self-Fulfilling Prophecy', 'As Habilidades reduzem a DEF do inimigo em 15% por 40 s.'],
      ['Perceptual Blindness', '+10% de dano de Ultimate.'],
      ['Old Reserves', 'Depois da Ultimate, o time ganha +15% de dano Glacies por 40 s.'],
      ['All-Seeing Eye', 'Com Olhar Penetrante, +10% de Dano Final.'],
    ],
    strengths: ['Buffs grandes, universais e com pouquíssimo tempo em campo', 'Uma Psyche corta a DEF inimiga, o que ajuda qualquer DPS', 'O suporte mais fácil de jogar certo'],
    weaknesses: ['Dano próprio baixo', 'O buff de ATK escala com o HP máximo, então equipamento de HP é obrigatório'],
    partners: [
      { slug: 'bentham', why: 'Uma Psyche soma dano Glacies ao time; os buffs são universais, mas no time dela ele rende ainda mais.' },
      { slug: 'gratia', why: 'Os dois montam HP e buffam o time a partir dele, preenchendo os lugares de suporte e de sobrevivência do núcleo Glacies.' },
    ],
  },
  {
    slug: 'cynthia-ii',
    name: 'Cynthia II',
    epithet: 'The Goldbud',
    role: 'Herdeira de Luna',
    rarity: 5,
    faction: 'House Luna',
    attribute: 'Alba',
    style: 'Combat Support',
    identity: 'Witness',
    weapon: 'Estilingue-bumerangue dos Kitty Knights',
    tier: 'A',
    verdict:
      'Sweetness Overload faz os alvos tomarem +10% de dano por 40 s sem condição de atributo: ela melhora literalmente qualquer time. A Ultimate deixa um bumerangue que continua puxando os inimigos depois que ela sai, e ninguém mais agrupa. A Doçura enche 6 por segundo sozinha. Contra um chefe só, o agrupamento não vale nada e ela vira um debuff de 10%, que ainda merece a vaga.',
    about:
      'Herdeira serena e travessa da Casa Luna, que luta com controle de grupo em vez de dano bruto, acompanhada dos seus cavaleiros de pelúcia. Ama gatos, doces e contos de fada; detesta coisas amargas e corredores à noite.',
    stats: { hp: 6209, atk: 523, def: 606 },
    difficulty: 'baixa',
    fieldTime: 'Troca rápida',
    resource: 'Doçura → Sweetness Overload',
    howTo:
      'A principal agrupadora do elenco, a melhor resposta para conteúdo cheio de inimigos. A Doçura enche sozinha, e a Ultimate deixa um bumerangue que segue juntando os inimigos depois que ela sai.',
    skills: [
      {
        kind: 'basic',
        name: 'Plushie Vassals',
        text: 'Combo de até 3 golpes Alba. O carregado é um avanço rolando que acelera a Doçura; soltar durante a corrida, ou atacar depois de uma esquiva perfeita, faz um salto que interrompe alvos com Sweetness Overload e causa dano Alba extra neles.',
      },
      {
        kind: 'skill',
        name: 'Sweet Slingshot',
        text: 'Segure para gastar Doçura e lançar uma bomba de doce. Nível 1: dano Alba numa área pequena. Nível 2: dano contínuo numa área maior e aplica Sweetness Overload (+10% de dano recebido por 40 s). Doçura máxima: 100, enche 6 por segundo.',
      },
      {
        kind: 'ultimate',
        name: 'Crescent Compassion',
        text: 'Lança um bumerangue em forma de lua crescente com os cavaleiros de pelúcia; ele gira no campo puxando os inimigos e causando dano Alba, e continua lá mesmo depois que Cynthia sai.',
      },
      { kind: 'assault', name: "Cakeball's Present", text: 'Entra em campo com um golpe de dano Alba.' },
      { kind: 'passive', name: "Toast's Lament", text: 'Quando ela vai tomar dano, o cavaleiro Sir Toast entra na frente; depois descansa (no máximo uma vez a cada 10 s).' },
    ],
    rotation: [
      ['Entre quando a Doçura estiver cheia', 'Ela enche sozinha'],
      ['Segure a Habilidade até o nível 2', 'Só a carga cheia aplica o Sweetness Overload'],
      ['Use a Ultimate (Crescent Compassion)', 'O bumerangue puxa os inimigos e fica em campo depois que ela sai'],
      ['Troque para o DPS na hora', 'O agrupamento continua rodando, e o DPS acerta o grupo todo de uma vez'],
    ],
    implementsPicks: [
      { name: "Queen's Divine Right", best: true, why: 'Toda a contribuição dela é a Ultimate do bumerangue, então Eficiência de Ultimate é o stat mais valioso; o bônus de Amplitude ainda alimenta a ressonância Alba.' },
      { name: "Retainer's Code", why: 'O debuff dela é universal, e o dano extra do set também, somando em qualquer composição.' },
    ],
    epiphanyPicks: [
      { name: 'The Barber of Meadow', best: true, why: 'Paga por dano causado fora de campo, e o bumerangue segue acertando depois da troca: até +10% de dano para o time, vindo do banco.' },
      { name: 'The Red Shoes', why: 'A alternativa direta: +42% de Dano Crít. para o time, quando o DPS é de crítico e o agrupamento é o único motivo de ela estar ali.' },
    ],
    psyches: [
      ['Rising Crescent', 'Sweetness Overload aumenta o dano recebido em mais 7,5%.'],
      ['To the Moonlit Court', '+30% de Eficiência de Ultimate; depois do carregado nível 2, a Ultimate dura 8 s e aplica Sweetness Overload em tudo que acerta.'],
      ['The Captured Moon', 'Depois da Ultimate, o time ganha +20% de ATK por 40 s.'],
      ['Lone Lunar Shadow', '+50% de dano de Ultimate.'],
      ['Moon Freed From Mortal Dust', 'Depois do Assalto Tático, o time causa +15% de dano de todos os atributos por 40 s.'],
      ['Moonbound Howl', 'Nos carregados toma 50% menos dano e não é interrompida; eles causam +100% de dano Alba em alvos com Sweetness Overload e juntam os inimigos.'],
    ],
    strengths: [
      'A única ferramenta real de agrupamento do elenco',
      'O debuff de dano recebido é universal: cabe em qualquer time',
      'A Passiva bloqueia golpes por ela com recarga curta',
      'Gera ressonância Alba sozinha enquanto faz o papel de suporte',
    ],
    weaknesses: ['O agrupamento vale bem menos em lutas de alvo único', 'Não existe DPS Alba para aproveitar a contribuição de atributo'],
    partners: [
      { slug: 'cinderella', why: 'A melhor DPS de área com a melhor agrupadora: os inimigos ficam juntos exatamente durante o Quenched.' },
      { slug: 'gucia', why: 'As duas Alba juntas enchem a ressonância Alba sem que nenhuma seja DPS dedicada.' },
    ],
  },
  {
    slug: 'bentham',
    name: 'Bentham',
    epithet: 'The Quartz Net',
    role: 'Secretária',
    rarity: 4,
    faction: 'United Mining Industry',
    attribute: 'Glacies',
    style: 'Resonance DPS',
    identity: 'Outlaw',
    weapon: 'Chicote e botas com lâminas',
    tier: 'A',
    verdict:
      'A Passiva dá +40% de Multiplicador de Amplitude no Assalto Tático e faz os Efeitos de Ressonância Glacies acertarem duas vezes a mais: é a Passiva principal de Rex num orçamento de 4 estrelas. Dois Spot Check guardam quatro Ativos Líquidos para uma sequência de chutes que enche ressonância e Ultimate ao mesmo tempo, e ela pode aparar no meio sem perder o ciclo. Precisa de um núcleo Glacies, e ele já existe: Argos e Gratia.',
    about:
      'Profissional gentil e educada que puxa as cordas em silêncio, movida pela ambição, a serviço da United Mining Industry. Gosta de café, de cuidar de relógios e de trabalhos manuais; detesta álcool, rejeição e situações fora do controle.',
    stats: { hp: 4586, atk: 582, def: 551 },
    difficulty: 'moderada',
    fieldTime: 'DPS em campo',
    resource: 'Fundos → Ativos Líquidos',
    howTo:
      'A única DPS 4 estrelas do elenco, especialista em ressonância Glacies. Duas Habilidades guardam Ativos Líquidos para um ataque carregado de chutes rápidos que enche ressonância e Ultimate juntos, então o ciclo quase não volta ao básico.',
    skills: [
      {
        kind: 'basic',
        name: 'Hidden Blade',
        text: 'Combo de até 4 golpes Glacies que dá Fundos (1,5/3,2/6/10); aparar emenda no 2º golpe. Segurar o básico ou a esquiva desenha um Círculo Contratual: dentro dele, segurar o básico solta uma sequência de golpes que gasta Ativos Líquidos para causar mais dano (gastar 6 seguidos dá um golpe extra), e o botão de aparar solta até 3 golpes sem tomar dano.',
      },
      {
        kind: 'skill',
        name: 'Spot Check',
        text: 'Gasta 40 Fundos e desliza em alta velocidade causando dano Glacies no caminho, ganhando 2 Ativos Líquidos; com Fundos sobrando, apertar de novo faz um ataque de sequência que dá mais 2. Fundos máximos: 80; Ativos Líquidos máximos: 6.',
      },
      { kind: 'ultimate', name: 'Unflinching Order', text: 'Chama a equipe de segurança para uma barragem de tiros, com dano Glacies massivo.' },
      { kind: 'assault', name: 'Emergency Meeting', text: 'Entra com uma série de golpes de lâmina, com dano Glacies.' },
      {
        kind: 'passive',
        name: 'Set Schedule',
        text: 'Assalto Tático dá +40% de Multiplicador de Amplitude, e cada Habilidade +10% (máx. 40%, por 6 s). Efeitos de Ressonância Glacies causam 2 instâncias extras de dano.',
      },
    ],
    rotation: [
      ['Faça o combo básico para juntar Fundos', 'Uma barra cheia paga dois Spot Check'],
      ['Use a Habilidade duas vezes (Spot Check)', 'Cada uma dá Ativos Líquidos, e a segunda emenda direto na primeira'],
      ['Gaste os Ativos no ataque carregado', 'Os chutes rápidos enchem a ressonância Glacies e geram muita carga de Ultimate'],
      ['Apare no meio da sequência se for atacada', 'Ela fica vulnerável nos chutes; aparar bloqueia sem encerrar a sequência'],
      ['Use a Ultimate e volte ao carregado', 'A Ultimate repõe os recursos, sem reconstruir pelo básico'],
    ],
    implementsPicks: [
      { name: 'To Serve and Protect', best: true, why: 'Multiplicador de Amplitude é o crítico dos Efeitos de Ressonância, exatamente o stat de que o dano dela vive.' },
      { name: 'Illusion of Life', why: 'Coeficiente de Amplitude é a outra metade do crítico de ressonância, e passar de 50% liga a segunda parte do To Serve and Protect.' },
      { name: 'City Grime Alliance', why: 'O kit só paga num núcleo Glacies, e o set recompensa justamente isso.' },
    ],
    epiphanyPicks: [
      { name: 'Killing That Which You Love', best: true, why: 'Os acúmulos vêm de básico e Habilidade, que ela já usa o tempo todo: +15% de dano Glacies, e a Ultimate ainda aplica 100 de ressonância.' },
      { name: 'Bloodline Feud', why: 'Escalonamento de Amplitude sem acúmulos a manter: mais seguro se a sequência de chutes for interrompida com frequência.' },
    ],
    psyches: [
      ['Orchestrator', 'O 4º golpe básico dá 1 Ativo Líquido (e pode gastar 1 Fundo num golpe extra que dá 2); o Assalto Tático dá 4.'],
      ['Meshing Gears', '+10% de dano do Golpe de Assinatura carregado aprimorado.'],
      ['Curse of Knowledge', 'A Ultimate dá 6 Ativos Líquidos; o ataque de sequência da Habilidade dá 1 a mais.'],
      ['Price of Ascension', 'Básicos que acertam dão +20% de dano carregado por 6 s (até 2).'],
      ['The Invisible Hand', 'Depois de disparar Zero Degrees, o time ganha +15% de dano Glacies por 40 s.'],
      ['Aloof Balance', '+22% de dano da Ultimate e do Golpe de Assinatura carregado aprimorado.'],
    ],
    strengths: [
      'A única DPS 4 estrelas: segura uma conta sem precisar de um 5 estrelas',
      'Pode aparar no meio dos chutes e continuar agressiva',
      'A Ultimate repõe os recursos, fácil de manter o ritmo',
    ],
    weaknesses: ['Vulnerável durante o ataque carregado se não aparar', 'Presa a times Glacies para receber a ressonância'],
    partners: [
      { slug: 'argos', why: 'Buffs universais de ATK e dano com pouquíssimo tempo em campo, e uma Psyche ainda soma dano Glacies.' },
      { slug: 'gratia', why: 'Gratia dispara a ressonância Glacies com a Ultimate, e a Passiva dela transforma cada disparo em ATK para o time.' },
      { slug: 'gucia', why: 'Coeficiente de Amplitude escala o dano dos Efeitos de Ressonância, onde está a maior parte do dano de Bentham.' },
    ],
  },
  {
    slug: 'lorin',
    name: 'Lorin',
    epithet: 'The Indispensable',
    role: 'Inspetor-chefe',
    rarity: 4,
    faction: 'River Constabulary',
    attribute: 'Fulmen',
    style: 'Break Suppressor',
    identity: 'Guardian',
    weapon: 'Luvas de boxe elétricas',
    tier: 'B',
    verdict:
      'Os nós da Ultimate e do Assalto Tático somam 37,5% de Bônus de Atordoamento, metade a mais que qualquer outro quebrador, e a Passiva dá +40% de dano básico por 5 s depois do gancho. O combo paga 20 de Malícia no 3º e no 5º golpes contra 5 nos primeiros, então cancelar com esquiva direto para eles é o personagem inteiro. Não traz nada específico de Fulmen: flexível e esquecível na mesma medida.',
    about:
      'Inspetor-chefe cansado e cumpridor do dever, que mantém a ordem no distrito do rio. Prefere imobilizar criminosos a machucá-los, por isso as luvas têm voltagem não letal. Gosta de um trago depois do expediente; odeia hora extra e relatório pela metade.',
    stats: { hp: 5468, atk: 564, def: 463 },
    difficulty: 'moderada',
    fieldTime: 'Rotativo',
    resource: 'Malícia (Street Smarts)',
    howTo:
      'Quebrador Fulmen rápido e ágil, de socos e cancelamentos com esquiva. Encurtar o combo com esquivas leva aos golpes mais fortes mais cedo, o que enche a Malícia rápido para o gancho.',
    skills: [
      {
        kind: 'basic',
        name: 'Reflex Fist',
        text: 'Combo de até 5 socos Fulmen que dá 5/5/20/10/20 de Malícia. Apertar esquiva antes do golpe acabar faz um Balanço (Sway), que emenda de volta no combo: do 1º, 2º ou 5º golpe para o 3º; de Habilidades, Ultimate e do 3º/4º golpe para o 5º. Esquiva perfeita com Balanço dá 20 de Malícia.',
      },
      { kind: 'skill', name: 'Strategic Retreat', text: 'Com a Malícia cheia (80), gasta tudo num gancho poderoso de dano Fulmen.' },
      { kind: 'ultimate', name: 'Non-Lethal Current', text: 'Ativa os reatores das luvas e golpeia o chão, com dano Fulmen massivo.' },
      { kind: 'assault', name: 'Conflict Interception', text: 'Entra com um soco carregado de dano Fulmen e enche a Malícia.' },
      { kind: 'passive', name: 'Judgemental Intuition', text: 'Usar Strategic Retreat dá +40% de dano de ataque básico por 5 s (renova ao usar de novo).' },
    ],
    rotation: [
      ['Faça o combo básico', 'O 3º e o 5º golpes são os que mais dão Malícia'],
      ['Cancele com Balanço e esquivas', 'Chega aos golpes valiosos mais cedo, sem repetir o começo'],
      ['Use a Habilidade com a Malícia cheia', 'Strategic Retreat é o gancho, e ele volta para o combo'],
      ['Continue atacando na janela da Passiva', 'O gancho dá um bônus grande de dano básico, que renova'],
      ['Use a Ultimate (Non-Lethal Current)', 'A maior contribuição de atordoamento do kit'],
    ],
    implementsPicks: [
      {
        name: 'Hey, Jack',
        best: true,
        why: 'O kit é feito de cancelamento com esquiva, e esquiva perfeita dá 3 acúmulos de All In contra 1 do básico. Ninguém ativa esse set com mais frequência.',
      },
      { name: 'Cogs of the City', why: 'Exploração de Quebra é o stat de quebra mais direto, se a ideia é atordoar mais rápido em vez de bater mais forte.' },
    ],
    epiphanyPicks: [
      { name: 'Farewell, Chivalrous Age', best: true, why: 'Esquivar ou aparar dá os 5 acúmulos de uma vez, e cancelar com esquiva é o ciclo dele: chega ao Fearless Blade defendendo.' },
      { name: 'The Count of the Cavern', why: 'Exploração de Quebra virando Bônus de Atordoamento, sem acúmulos para manter. Disponível no nível 20.' },
      { name: 'The Cursed Hound', why: 'O degrau de nível 40, que converte a Exploração de Quebra acima de 180 em até 40% de ATK.' },
    ],
    psyches: [
      ['Model Chief Inspector', 'Esquivar com Balanço devolve 50% da Stamina; depois do Balanço, +10% de ATK por 5 s.'],
      ['Bar Regular', 'O 5º golpe causa +40% de dano Fulmen; esquivar com Balanço sempre conta como Balanço Perfeito.'],
      ['Unresolved Sin', 'O 5º golpe dá +5% de Bônus de Atordoamento por 5 s.'],
      ['Unerring Justice', 'Cada Balanço dá +15% de dano de Habilidade (até 2).'],
      ['Fist of the Rising Dawn', 'Depois de Executar um inimigo, o time ganha +20% de ATK por 40 s.'],
      ['Sound Sleeper', '+65% de dano de Ultimate; depois dela recupera 60 de Malícia e 6 de Stamina por segundo.'],
    ],
    strengths: [
      'Cancelar com esquiva dá uma das taxas de atordoamento mais rápidas do elenco',
      'Funciona em quase qualquer time, porque não traz suporte de atributo',
      'Muitos golpes: enche ressonância naturalmente',
    ],
    weaknesses: ['Não traz nada específico de Fulmen: é passageiro, não habilitador', 'Precisa de timing preciso de esquiva para atordoar de verdade'],
    partners: [
      { slug: 'rex', why: 'Os golpes rápidos e múltiplos enchem o medidor Fulmen e aproveitam um efeito que paga por golpe.' },
      { slug: 'grimm', why: 'Um corte de resistência aplicado cedo rende em toda a sequência de muitos golpes dele.' },
    ],
  },
  {
    slug: 'firtho',
    name: 'Firtho',
    epithet: 'The Medical Lancet',
    role: 'Médica',
    rarity: 4,
    faction: 'The Corner Clinic',
    attribute: 'Radiatio',
    style: 'Survival & Healing',
    identity: 'Guardian',
    weapon: 'Serra de amputação e seringas',
    tier: 'B',
    verdict:
      'Second Heart é a única cura direta do jogo, mas o motivo para levá-la é o que vem junto: +1,5% de ATK por acúmulo para o time (até 8) por 40 s, enquanto a Passiva corta 20% do dano recebido pelo time na mesma janela. Um botão, três efeitos. Está no B porque ainda não existe DPS Radiatio, então os bônus de atributo dela não caem em ninguém.',
    about:
      'Médica fria e exigente de uma clínica de esquina, que remenda as pessoas e, quando precisa, vai ela mesma para a briga. As ferramentas médicas viram armas. Gosta de pesquisa médica, bisturis e dias de chuva.',
    stats: { hp: 5997, atk: 441, def: 551 },
    difficulty: 'baixa',
    fieldTime: 'Troca rápida',
    resource: 'Soro Especial',
    howTo:
      'A única personagem que cura diretamente. Second Heart troca o HP dela por cura contínua para o time, e a cura vem com um buff de ATK: sustento e dano chegam juntos.',
    skills: [
      {
        kind: 'basic',
        name: 'Amputation Saw',
        text: 'Combo de até 4 golpes Radiatio; depois de uma esquiva perfeita, solta na hora o carregado nível 2, que interrompe o inimigo.',
      },
      {
        kind: 'skill',
        name: 'Second Heart',
        text: 'Apertar gasta 2,5 de Soro num golpe Radiatio. Segurar gasta 10 de Soro drenando o próprio HP; ao soltar, causa dano e dá ao time +1,5% de ATK (até 8 acúmulos, 40 s), com cura contínua para todos e cura instantânea para os outros. Aparar enquanto segura dispara a versão carregada na hora. Soro máximo: 10, enche 1 por segundo.',
      },
      { kind: 'ultimate', name: 'Visage of Death', text: 'Golpe poderoso com a serra de amputação, com dano Radiatio.' },
      { kind: 'assault', name: 'Law of Exchange', text: 'Entra em campo com um golpe de dano Radiatio.' },
      { kind: 'passive', name: 'Pain Management', text: 'Enquanto o buff de Second Heart dura, o time toma 20% menos dano.' },
    ],
    rotation: [
      ['Entre e segure a Habilidade (Second Heart)', 'Drena o HP dela primeiro, depois devolve e começa a cura do time'],
      ['Deixe o buff acumular', 'Cada acúmulo dá ATK ao time, e a Passiva reduz o dano recebido'],
      ['Use a Ultimate (Visage of Death)', 'Dano Radiatio respeitável e contribuição de atordoamento'],
      ['Troque', 'A cura e os buffs correm sozinhos'],
    ],
    implementsPicks: [
      { name: 'Hippocratic Oath', best: true, why: 'O único set de cura, para a única curandeira: Bônus de Cura aumenta direto a cura do time, e o ATK extra chega no mesmo botão.' },
      { name: "Retainer's Code", why: 'Second Heart troca o HP dela por cura, então 12% de HP é cura maior e mais margem para pagar o custo.' },
    ],
    epiphanyPicks: [
      { name: 'The Priest and the Bread Thief', best: true, why: '16% de Bônus de Cura deixa a troca de HP mais barata, e cada cura dá ao time até 42% de Dano Crít., além do ATK que ela já dá.' },
      { name: "The Castaway's Tale", why: 'O mesmo formato pagando Multiplicador de Amplitude: use atrás de um DPS de ressonância (Rex, Bentham).' },
      { name: 'Diamond Necklace', why: 'Versão de nível 20, com 25% fixos de Dano Crít. Só ativa com Eficiência de Ultimate acima de 140%.' },
      { name: 'The Last Leaf', why: 'O degrau de nível 40, pagando Multiplicador de Amplitude; os 20% de HP ajudam muito no começo.' },
      { name: 'Return From the Underworld', why: 'A única que paga ao alvo curado, não ao time: até 12% de ATK em quem ela curar.' },
    ],
    psyches: [
      ['Pathologist', 'O Second Heart carregado cura 10% mais e o time toma 10% menos dano enquanto o buff dura.'],
      ['Fate-Defying Lancet', 'O buff do Second Heart também dá +16% de Coeficiente de Amplitude ao time.'],
      ['Shadow of the Heart', 'Depois do Second Heart carregado, +24% de dano básico por 6 s.'],
      ['Early Cooperation', 'O Assalto Tático recupera 20% de Silverdrip, e cada acúmulo do buff mais 2%.'],
      ['Detective and Doctor', 'Depois da Ultimate, o time ganha +15% de dano Radiatio por 40 s.'],
      ['Shared Days', '+15% de dano do Second Heart carregado; cada inimigo atingido soma +9% à próxima Ultimate (máx. 27%).'],
    ],
    strengths: ['A única cura direta do elenco', 'Cura e buff de ATK do time saem do mesmo botão', 'A Passiva soma uma grande redução de dano à cura'],
    weaknesses: ['Ainda não há DPS Radiatio, então os buffs de atributo costumam sobrar', 'A Habilidade cobra HP dela antes de pagar'],
    partners: [
      { slug: 'captain-kaboom', why: 'A única outra Radiatio: o bônus de dano Radiatio cai em quem usa, e as Psyches somam buffs de ressonância.' },
    ],
  },
  {
    slug: 'captain-kaboom',
    name: 'Captain Kaboom',
    epithet: 'Of Tinkers and Tunes',
    role: 'Técnica',
    rarity: 4,
    faction: 'United Mining Industry',
    attribute: 'Radiatio',
    style: 'Break Suppressor',
    identity: 'Saviour',
    weapon: 'Chave inglesa',
    tier: 'B',
    verdict:
      'A Passiva acumula +15% de ATK duas vezes enquanto a Pressão é gasta, então o giro se buffa sozinho, e o dano recebido cai 50% durante ele. Os nós da Ultimate e do Assalto Tático têm a maior Exploração de Quebra do elenco, o dobro de Lorin. Atordoar e causar dano com o mesmo recurso significa que um time em volta dela dispensa um segundo quebrador. Depende muito de crítico: precisa de equipamento de verdade.',
    about:
      'Técnica de conserto e resgate, animada, que valoriza os companheiros da Equipe Kaboom acima de tudo. Gosta de tampinhas de garrafa de leite, escorregadores de girafa e de ver a paisagem do alto; odeia ser tratada como criança e café puro.',
    stats: { hp: 5115, atk: 546, def: 529 },
    difficulty: 'moderada',
    fieldTime: 'DPS em campo',
    resource: 'Corrente Máxima → Pressão',
    howTo:
      'Uma quebradora feita para carregar o time. O kit aumenta o próprio dano além do atordoamento, então ela pode ser a estrela em vez de apoio. A Pressão alimenta ataques carregados giratórios que atordoam, causam dano e enchem a ressonância Radiatio de uma vez.',
    skills: [
      {
        kind: 'basic',
        name: 'Maintenance Calliper',
        text: 'Combo de até 4 golpes Radiatio que dá 5/10/10/40 de Pressão; aparar emenda no 3º golpe. Com mais de 30 de Pressão, segurar o básico gasta Pressão num giro carregado (nível 1 a 3, um nível a cada 30 gastos, com áreas cada vez maiores) durante o qual ela toma 50% menos dano. Pressão máxima: 90.',
      },
      {
        kind: 'skill',
        name: "Captain's Ambush",
        text: 'Com a Corrente Máxima cheia (60, enche 10 por segundo), gasta tudo num ataque de balão de dano Radiatio que dá 45 de Pressão.',
      },
      { kind: 'ultimate', name: 'Explosive Bear', text: 'Dá corda num urso mecânico e o arremessa; ele explode ao cair, com dano Radiatio massivo.' },
      { kind: 'assault', name: 'Maintenance Support', text: 'Entra de balão, que explode com dano Radiatio.' },
      { kind: 'passive', name: 'Repair Toolbox', text: 'Cada gasto de Pressão dá +15% de ATK por 4 s (até 2 acúmulos).' },
    ],
    rotation: [
      ['Faça o combo básico para juntar Pressão', 'O 4º golpe dá de longe a maior parte'],
      ["Use a Habilidade (Captain's Ambush) com a Corrente cheia", 'O balão soma um bom bloco de Pressão'],
      ['Gaste a Pressão no ataque carregado', 'Os giros atordoam, causam dano e enchem a ressonância; a Passiva dá ATK a cada gasto'],
      ['Apare no meio do giro se for atacada', 'Bloqueia sem encerrar a sequência'],
      ['Use a Ultimate (Explosive Bear)', 'Um golpe grande de dano e atordoamento'],
    ],
    implementsPicks: [
      { name: 'Cogs of the City', best: true, why: 'Os giros carregados são exatamente o gatilho: acima de 200 de Exploração de Quebra, cada carregado dá Bônus de Atordoamento por 14 s.' },
      { name: 'Hey, Jack', why: 'Esquivas perfeitas saem com frequência no giro, e cada uma dá 3 acúmulos de All In para o dano carregado.' },
    ],
    epiphanyPicks: [
      { name: 'Death of a Clerk', best: true, why: 'Exclusiva de Radiatio, acumula com qualquer dano: 5 acúmulos são +125% de Dano Crít., ótimo para quem atordoa e bate no mesmo golpe.' },
      { name: 'White Beast of the Deep', why: 'A linha de Exploração de Quebra que paga Bônus de Dano: para quando o time já atordoa bastante e ela precisa carregar.' },
    ],
    psyches: [
      ['Spinotrode Mender', 'Durante os carregados, apara sozinha os ataques recebidos; cada acerto soma +0,6% ao Coup de Grâce.'],
      ['City Worker Bee', 'O Assalto Tático enche a Pressão; os carregados causam +1% de dano Radiatio extra.'],
      ['Beyond City Lights', '+20% de dano de Ultimate.'],
      ['Small Stature, Big Spirit', 'Depois da Habilidade, +15% de dano Radiatio por 10 s.'],
      ['Root Cause of the Fault', 'Depois de Executar um inimigo, o time ganha +20% de ATK por 40 s.'],
      ['Home Is Where the Kaboom Is', 'Carregados com mais alcance, ignorando 10% da DEF e puxando os inimigos; o Coup de Grâce causa +10% de dano Radiatio.'],
    ],
    strengths: [
      'Atordoa e aumenta o próprio dano com o mesmo recurso: pode ser a estrela do time',
      'Aparar está embutido no ataque carregado',
      'Libera a quarta vaga, já que o time dispensa outro quebrador',
    ],
    weaknesses: ['Depende de crítico: precisa de equipamento e buffs para chegar ao teto', 'Fora Firtho, não há suporte Radiatio'],
    partners: [
      { slug: 'firtho', why: 'A única dupla Radiatio: o bônus de dano Radiatio de Firtho não se perde, e a cura cobre o tempo em campo de Kaboom.' },
      { slug: 'red-rose', why: 'O dano dela depende muito de crítico, então uma buffer de Dano Crít. serve melhor que outro quebrador.' },
      { slug: 'hugin', why: 'Os dois escalam com crítico, e o Campo de Gravidade segura os alvos para os giros dela.' },
    ],
  },
  {
    slug: 'gratia',
    name: 'Gratia',
    epithet: "Her Majesty's Protégé",
    role: 'Cavaleira',
    rarity: 5,
    faction: 'Royalty and Aristocracy',
    attribute: 'Glacies',
    style: 'Survival & Healing',
    identity: 'Guardian',
    weapon: 'Espada e escudo',
    tier: 'B',
    verdict:
      'Flowing Shield dá a todos um escudo de 40% do HP máximo dela por 20 s, e a Passiva dá +12% de ATK ao time por 40 s sempre que um Efeito de Ressonância Glacies dispara, coisa que ela mesma consegue fazer. A Memória Muscular enche 5 por segundo fora de campo, então o custo é uma troca. O nó da Passiva é +16% de HP, que vira escudo direto. O dano próprio é esquecível, apesar da espada enorme.',
    about:
      'Cavaleira leal, corajosa e um pouco atrapalhada, devota da Rainha e da honra cavaleiresca. Gosta de cuidar da armadura, de histórias de justiça, de gatos e de cenouras; detesta xadrez e poesia e todos os erros que já cometeu.',
    stats: { hp: 6209, atk: 523, def: 606 },
    difficulty: 'baixa',
    fieldTime: 'Troca rápida',
    resource: 'Memória Muscular',
    howTo:
      'Escudeira cuja proteção escala com o próprio HP máximo, com buffs ofensivos presos à aplicação do escudo. A Memória Muscular enche sozinha: ela entra, protege o time e sai.',
    skills: [
      {
        kind: 'basic',
        name: 'Blunted Blade',
        text: 'Combo de até 5 golpes Glacies; o 4º e o 5º enchem rápido a Memória Muscular. Esquiva perfeita leva ao 4º golpe e aparar ao 3º. Segurar o botão de aparar ergue o escudo (−50% de dano recebido) e enche a Fúria Firme; cheia, solta uma Investida de Escudo que interrompe os inimigos.',
      },
      {
        kind: 'skill',
        name: 'Flowing Shield',
        text: 'Gasta toda a Memória Muscular e bate o escudo no chão: dano Glacies e um escudo de 40% do HP máximo dela para todo o time por 20 s. Memória máxima: 100, enche 5 por segundo.',
      },
      {
        kind: 'ultimate',
        name: 'Spear of Glory',
        text: 'Molda Silverium numa lança espiral e a arremessa: dano Glacies contínuo no acerto e uma explosão de dano massivo depois de um tempo.',
      },
      { kind: 'assault', name: 'Severe Deterrent', text: 'Entra com um golpe Glacies; quem atacar durante ele toma contra-ataque e é interrompido.' },
      { kind: 'passive', name: 'Silverium Blessing', text: 'Ao disparar um Efeito de Ressonância Glacies, os outros membros do time ganham +12% de ATK por 40 s.' },
    ],
    rotation: [
      ['Entre quando a Memória Muscular estiver cheia', 'Ela enche sozinha, sem precisar de tempo em campo'],
      ['Use a Habilidade (Flowing Shield)', 'Escuda todo o time com uma parte do HP máximo dela'],
      ['Use a Ultimate (Spear of Glory) quando quiser ressonância', 'Ela dispara a ressonância Glacies sozinha, o que liga a Passiva'],
      ['Troque para o DPS', 'A Passiva dá ATK a cada ressonância Glacies, em campo ou não'],
    ],
    implementsPicks: [
      { name: "Retainer's Code", best: true, why: 'O escudo é uma fração do HP máximo dela, então +12% de HP aumenta cada escudo; o dano extra do set combina com o entra-e-sai.' },
      { name: "Queen's Divine Right", why: 'Ultimate mais rápida é mais Spear of Glory, e mais da ressonância Glacies que a Passiva usa.' },
    ],
    epiphanyPicks: [
      { name: 'Song of the Paladin', best: true, why: '20% de HP vira 20% de escudo maior, e o Kite Shield dá +20% à próxima Ultimate a cada escudo aplicado.' },
      { name: 'The Metamorphosis', why: '+50% de Multiplicador de Amplitude para os aliados Glacies (na prática, Bentham): para quando ela é a quarta vaga de um time de ressonância Glacies.' },
    ],
    psyches: [
      ['Bewildered Bunny Knight', 'O escudo do time fica 10% mais forte e dura 30 s.'],
      ['The Foolish and the Brave', 'O Assalto Tático reduz a DEF dos alvos em 8% por 40 s (mais 4% se aparar um ataque).'],
      ['Failed Hopes', 'O Assalto Tático causa +50% de dano de contra-ataque e enche a Fúria Firme.'],
      ['The Eight Virtues', 'Depois de aparar, causa +24% de dano a quem atacou por 10 s.'],
      ['Under Your Guidance', '+25% de Eficiência de Ultimate; depois da Ultimate, o time ganha +20% de ATK por 40 s.'],
      ['Throneside Honour', '+20% de dano da Investida de Escudo, e +24% de dano da Ultimate por 6 s ao acertar.'],
    ],
    strengths: [
      'Escudos grandes e duradouros, cobrindo o time inteiro de uma vez',
      'Funciona em qualquer time, porque ela mesma dispara a ressonância Glacies para o próprio buff',
      'Carregados e aparadas encurtam o combo até o escudo',
    ],
    weaknesses: ['Dano próprio fraco, apesar da espada grande', 'Os básicos quase não são usados: boa parte do kit fica sem uso'],
    partners: [
      { slug: 'bentham', why: 'Bentham dispara ressonância Glacies o tempo todo, então o ATK da Passiva fica sempre ligado, e o escudo cobre a sequência vulnerável de chutes.' },
      { slug: 'argos', why: 'Os dois escalam com HP e buffam o time a partir dele, preenchendo as duas vagas que não causam dano no núcleo Glacies.' },
    ],
  },
  {
    slug: 'gucia',
    name: 'Gucia',
    epithet: 'From the Ivory Tower',
    role: 'Aprendiz',
    rarity: 4,
    faction: "Hunters' Guild",
    attribute: 'Alba',
    style: 'Combat Support',
    identity: 'Saviour',
    weapon: 'Lanterna',
    tier: 'B',
    verdict:
      'A Ultimate dá +10% de Coeficiente de Amplitude ao time por 40 s, e a Passiva entrega outros 10% a quem usar Assalto Tático enquanto ela espera no banco. Coeficiente de Amplitude é a taxa crítica dos Efeitos de Ressonância: um buff grande para Rex e Bentham, e quase nada para Cinderella ou o Detetive. A Habilidade ainda corta a resistência Alba (5% abaixo de 200 de Erudição, 10% com 300). Especialista, com preço de especialista.',
    about:
      'Pesquisadora tímida e estudiosa da Guilda dos Caçadores, que se ilumina com qualquer coisa misteriosa ou sobrenatural e vê o próprio reflexo no desconhecido. Gosta de histórias paranormais, bibliotecas e cemitérios; detesta etiqueta social e a United Mining Industry.',
    stats: { hp: 5292, atk: 493, def: 573 },
    difficulty: 'baixa',
    fieldTime: 'Troca rápida',
    resource: 'Erudição → Iluminação',
    howTo:
      'Buffer feita para DPS de ressonância. A Erudição enche rápido, e uma Habilidade carregada seguida da Ultimate aumenta o Coeficiente de Amplitude do time, que é o crítico dos Efeitos de Ressonância, não das habilidades.',
    skills: [
      {
        kind: 'basic',
        name: 'Specimen Extraction Light',
        text: 'Combo de até 4 golpes Alba que dá Erudição (10/20/10/20); apertar Habilidade, aparar ou esquiva antes do fim do 4º dá mais 40. O carregado nível 2 dá 60 de Erudição.',
      },
      {
        kind: 'skill',
        name: 'Seek the Supernatural',
        text: 'Segure para girar a lanterna por até 2 s, ganhando até 120 de Erudição; ao soltar, gasta tudo. Menos de 100: golpe Alba. Menos de 200: também solta um vaga-lume que reduz a resistência Alba em 5% por 40 s. Com 300: um vaga-lume grande que reduz 10%. Erudição máxima: 300.',
      },
      {
        kind: 'ultimate',
        name: 'Unknown Species Detected',
        text: 'Ergue a lanterna e solta raios brilhantes com dano Alba massivo, dando ao time +10% de Coeficiente de Amplitude por 40 s.',
      },
      { kind: 'assault', name: 'Inter-Disciplinary', text: 'Entra com uma série de golpes de lanterna (dano Alba) e ganha 140 de Erudição.' },
      {
        kind: 'passive',
        name: 'Academite',
        text: 'Assalto Tático e Habilidade dão 1 Iluminação (máx. 2). No banco, quando outro aliado usa Assalto Tático, ele gasta uma e ganha +10% de Coeficiente de Amplitude por 16 s, enquanto estiver em campo.',
      },
    ],
    rotation: [
      ['Entre e segure a Habilidade (Seek the Supernatural)', 'Carregar junta Erudição, e o quanto se gasta define a força do efeito'],
      ['Use a Ultimate (Unknown Species Detected)', 'Aumenta o Coeficiente de Amplitude do time por uma janela longa'],
      ['Troque para o DPS de ressonância', 'A Passiva segue dando Coeficiente a quem entrar com Assalto Tático'],
    ],
    implementsPicks: [
      { name: 'Illusion of Life', best: true, why: 'O trabalho dela é aumentar o Coeficiente de Amplitude do time, e este é o set que o escala; acima de 50%, cada Habilidade ainda dá ATK.' },
      { name: "Queen's Divine Right", why: 'Multiplicador de Amplitude é o outro stat de crítico da ressonância, e o set ainda acelera a Ultimate.' },
    ],
    epiphanyPicks: [
      { name: 'Flattery and Honesty', best: true, why: 'Converte o Coeficiente de Amplitude que ela já dá em dano para o time a cada Efeito de Ressonância.' },
      { name: 'Resurrected Monstrosity', why: 'Guarda acúmulos no ciclo de Erudição e entrega +41,5% de Multiplicador de Amplitude quando o DPS entra com Assalto Tático.' },
    ],
    psyches: [
      ['Supernatural Enthusiast', 'Depois da Ultimate, o time ganha +42% de Multiplicador de Amplitude por 40 s.'],
      ['Protégé', 'Cada 10 de Erudição gastos nas Habilidades dá +0,5% de dano de Habilidade.'],
      ['Nothing Hidden Under the Sun', 'Depois do Assalto Tático, o time causa +10% de dano por 40 s.'],
      ['Apprentice From Afar', 'Cada 100 de Erudição gastos soma +4% ao dano da próxima Ultimate.'],
      ['Leaving the Ivory Tower', 'Depois da Ultimate, o time ganha +20% de ATK por 40 s.'],
      ['To Life Unknown', 'Habilidades e Ultimate ignoram 10% da resistência Alba.'],
    ],
    strengths: [
      'O único suporte que escala especificamente o dano dos Efeitos de Ressonância',
      'A rotação é de dois botões, apesar de o kit parecer complicado',
      'Preenche a quarta vaga que falta nos núcleos Fulmen e Glacies',
    ],
    weaknesses: ['Quase inútil para DPS de habilidade, que não escalam com Amplitude', 'Vários dos melhores efeitos estão atrás de Psyches'],
    partners: [
      { slug: 'rex', why: 'Coeficiente de Amplitude escala o dano dos Efeitos de Ressonância, onde está o dano de um DPS de ressonância.' },
      { slug: 'bentham', why: 'O mesmo motivo, e o núcleo Glacies ainda não tem quarta vaga dedicada para ela desalojar.' },
      { slug: 'cynthia-ii', why: 'As duas Alba juntas enchem a ressonância Alba, mesmo sem DPS do atributo.' },
    ],
    avoid: [{ slug: 'cinderella', why: 'Amplitude escala Efeitos de Ressonância, não habilidades: numa DPS de habilidade quase todo o kit dela some.' }],
  },
  {
    slug: 'alf',
    name: 'Alf',
    epithet: 'A Story Truly Yours',
    role: 'Empregada',
    rarity: 4,
    faction: 'MISS',
    attribute: 'Ignis',
    style: 'Break Suppressor',
    identity: 'Hero',
    weapon: 'Espingarda / lança-chamas',
    tier: 'C',
    verdict:
      'Atordoa e causa um dano respeitável enquanto isso, e a Ultimate recarrega as 6 Munições de Reserva para uma segunda sequência de espingarda na hora. O problema é Lorin, que tem 37,5% de Bônus de Atordoamento nos nós contra 25% dela e não precisa parar para recarregar: a Munição de Alf volta a 0,2 por segundo, e o combo vive parando para repor. É a melhor quebradora Ignis porque é a única, um bom motivo para montá-la se a vaga estiver vazia.',
    about:
      'A Empregada nº 49 da MISS: desastrada em qualquer tarefa doméstica, mas surpreendentemente confiável em combate. Ativar o reator nas costas transforma a espingarda num lança-chamas. Recusada como assistente do Detetive, simplesmente não foi embora e se nomeou guardiã do escritório.',
    stats: { hp: 4762, atk: 546, def: 573 },
    difficulty: 'baixa',
    fieldTime: 'Rotativo',
    resource: 'Munição de Reserva',
    howTo:
      'Quebradora Ignis que encadeia ataques de espingarda para gastar Munição de Reserva e acumular o próprio Bônus de Atordoamento. A parede de fogo da Ultimate atordoa muito e recarrega a munição para uma segunda sequência.',
    skills: [
      {
        kind: 'basic',
        name: 'Novice Shotgun',
        text: 'Combo de até 3 golpes Ignis; o 3º gasta 1 Munição de Reserva, ou, sem munição, vira uma investida que dá 3. O carregado gasta toda a munição num salto atirando (+40% de dano por munição); sem munição, também vira investida.',
      },
      { kind: 'skill', name: 'Zeroth Shell', text: 'Disparo de espingarda que gasta Munição de Reserva, com dano Ignis. Munição máxima: 6, volta 0,2 por segundo.' },
      { kind: 'ultimate', name: 'Flare of Enlightenment', text: 'Aponta o lança-chamas e solta uma parede de fogo com dano Ignis em área, ganhando 6 Munições de Reserva.' },
      { kind: 'assault', name: 'Dustproof Magazine', text: 'Entra com dano Ignis e ganha 3 Munições de Reserva.' },
      {
        kind: 'passive',
        name: 'Maid in Training',
        text: 'Esquivar ou aparar logo depois de um tiro gasta 1 munição num tiro de sequência. Acertar com golpes, tiros ou fogo dá 14 de Bônus de Atordoamento por 16 s.',
      },
    ],
    rotation: [
      ['Faça o combo básico', 'O 3º golpe gasta munição, ou faz a investida que recarrega quando ela acaba'],
      ['Misture Zeroth Shell e o carregado', 'Variar os ataques de espingarda é o que acumula o Bônus de Atordoamento'],
      ['Esquive ou apare logo depois de um tiro', 'A Passiva transforma a defesa num tiro extra'],
      ['Use a Ultimate para a parede de fogo', 'Muito atordoamento e as 6 munições de volta'],
      ['Faça uma segunda sequência e troque para o DPS', 'O alvo deve estar atordoado ou quase, pronto para a Execução'],
    ],
    implementsPicks: [
      { name: 'Elitism', best: true, why: 'Paga os dois papéis: o Bônus de Dano alimenta o dano, e acima de 30% cada Habilidade soma Bônus de Atordoamento.' },
      { name: 'Hey, Jack', why: 'Ela encadeia ataques básicos o tempo todo, então o gatilho dispara sempre e o Bônus de Atordoamento vai direto para a quebra.' },
      { name: 'Cogs of the City', why: 'Exploração de Quebra pura, para atordoar mais rápido em vez de bater mais forte.' },
    ],
    epiphanyPicks: [
      { name: 'Farewell, Chivalrous Age', best: true, why: '100 de Exploração de Quebra, e a sequência de espingarda chega rápido aos 5 acúmulos; a Ultimate recarrega a munição dentro dos 8 s de Fearless Blade.' },
      { name: 'Villainous Crown', why: 'Converte Bônus de Atordoamento acima de 100% em até 36% de ATK, mas precisa do bônus já alto.' },
      { name: 'The Count of the Cavern', why: 'A entrada de nível 20 que faz o mesmo trabalho, por uma fração do nível de conta.' },
    ],
    psyches: [
      ['Maid No. 49', 'Ganha 6 Munições de Reserva ao dar uma Cabeçada.'],
      ['Boundless Curiosity', '+20% de dano de Ultimate.'],
      ['Abandoned Cat Effect', 'Golpes, tiros e fogo dão +2% de ATK por 16 s ao acertar, acumulando separado por tipo.'],
      ['Blank Page', 'Assalto Tático dá +7% de Bônus de Atordoamento por 16 s.'],
      ['A Story Truly Yours', 'Depois da Ultimate, o time ganha +15% de dano Ignis por 40 s.'],
      ['Sacrificial Sincerity', '+10% de Dano Final.'],
    ],
    strengths: [
      'Dano respeitável para uma quebradora, e aceita build de crítico',
      'Esquivar e aparar viram tiros extras em vez de interromper a sequência',
      'A única Ignis que dá bônus de dano Ignis ao time por Psyche',
    ],
    weaknesses: ['A munição volta devagar, e o combo precisa parar para repor', 'Fora o atordoamento e o bônus de atributo, contribui pouco'],
    partners: [
      { slug: 'cinderella', why: 'Dano Ignis: os buffs de atributo e crítico do time não se perdem nela, e uma Psyche ainda soma dano Ignis ao time.' },
      { slug: 'red-rose', why: 'Aguenta equipamento de crítico de verdade, então o Dano Crít. do time não se perde.' },
    ],
  },
  {
    slug: 'grimm',
    name: 'Grimm',
    epithet: 'Silver-tongued Headliner',
    role: 'Jornalista',
    rarity: 4,
    faction: 'S.T.A.T.S.',
    attribute: 'Fulmen',
    style: 'Combat Support',
    identity: 'Witness',
    weapon: 'Câmera e pistola',
    tier: 'C',
    verdict:
      'Full Exposé corta 15% da resistência Fulmen do alvo, a Passiva dá +5% de dano Fulmen ao time por 40 s, e a Ultimate estica o debuff para 40 s. Num time Fulmen é dano real por pouquíssimo tempo em campo. Fora dele não vale nada, porque Grimm não tem nenhuma parte universal, e o debuff precisa de um golpe de preparação, então ele nem consegue entrar e sair na hora. Monte se você joga com Rex.',
    about:
      'Jornalista jovem e ambicioso, de raciocínio tão afiado quanto a língua, convencido de que a verdade é todo-poderosa e precisa ser ouvida.',
    stats: { hp: 5468, atk: 511, def: 529 },
    difficulty: 'baixa',
    fieldTime: 'Troca rápida',
    resource: 'Bateria da Câmera → Alvo da Notícia → Prova Fotográfica ou Full Exposé',
    howTo:
      'Buffer Fulmen dedicado, com pouco tempo em campo. Marca o alvo com Alvo da Notícia, fotografa para cortar a resistência Fulmen e estende o debuff com a Ultimate antes de sair.',
    skills: [
      {
        kind: 'basic',
        name: 'Compact Handgun',
        text: 'Combo de até 5 tiros Fulmen que dá Bateria da Câmera (2/2/2/5/5); o 5º aplica Alvo da Notícia (News Target). Esquiva perfeita leva direto ao 5º, e aparar ao 3º. O carregado nível 2 também aplica Alvo da Notícia.',
      },
      {
        kind: 'skill',
        name: 'Photographic Proof',
        text: 'Com a Bateria cheia (40), apertar gasta 20 numa sequência de fotos com dano Fulmen. Segurar mira e gasta tudo: os atingidos ganham Prova Fotográfica (−5% de resistência Fulmen) por 15 s, ou Full Exposé (−15%) se estavam com Alvo da Notícia.',
      },
      { kind: 'ultimate', name: 'Airborne Scoop', text: 'Salta e tira uma sequência de fotos difíceis, com dano Fulmen massivo; renova a Prova Fotográfica ou o Full Exposé para 40 s.' },
      { kind: 'assault', name: 'Undercover Inquiry', text: 'Entra com dano Fulmen; se for atacado durante, contra-ataca, interrompe e ganha 40 de Bateria.' },
      { kind: 'passive', name: 'Live Recording', text: 'Aplicar Full Exposé com Habilidades dá ao time +5% de dano Fulmen por 40 s.' },
    ],
    rotation: [
      ['Termine o combo básico ou acerte o carregado', 'O 5º golpe aplica Alvo da Notícia, que torna o alvo "fotografável"'],
      ['Segure a Habilidade para a foto mirada', 'Gasta a Bateria e transforma o Alvo da Notícia no debuff de resistência'],
      ['Use a Ultimate com o debuff ativo', 'Estica a duração para 40 s, o motivo de levar Grimm'],
      ['Troque para o DPS Fulmen', 'O debuff e o dano Fulmen da Passiva seguem sem ele'],
    ],
    implementsPicks: [
      { name: 'City Grime Alliance', best: true, why: 'Ele só joga num núcleo Fulmen, a única condição do set: todo aliado do mesmo atributo ganha dano, somado ao corte de resistência.' },
      { name: "Queen's Divine Right", why: 'A Ultimate é o que estica o debuff, então Eficiência de Ultimate aumenta direto a janela que ele cria.' },
    ],
    epiphanyPicks: [
      { name: 'The Metamorphosis', best: true, why: '+50% de Multiplicador de Amplitude para os aliados Fulmen, e o DPS Fulmen é Rex, cujo dano vem da ressonância.' },
      { name: 'The Tragedy of Man', why: '+10% de dano Fulmen para o time depois da Ultimate, que já é o botão de saída. Funciona mesmo que o DPS não escale com Amplitude.' },
      { name: 'The Price of Safe Passage', why: 'Até +30% de ATK para os aliados Fulmen. A restrição de atributo não custa nada a quem já só joga em time Fulmen.' },
    ],
    psyches: [
      ['Mouthpiece or Propagandist?', 'Full Exposé reduz mais 5% da resistência Fulmen.'],
      ['The Spotlight Effect', 'Habilidades em alvos com Full Exposé causam +10% de dano Fulmen.'],
      ['Spiral of Silence', 'No início da luta, o resto do time ganha +45% de Multiplicador de Amplitude.'],
      ['The Three Languages', 'Assalto Tático dá +10% de ATK por 10 s.'],
      ['The Singing Bone', 'Depois da Ultimate, o time ganha +15% de dano Fulmen por 40 s.'],
      ['True Accounts', 'Aparar deixa uma granada (30% de dano Fulmen); básicos causam +75% em alvos com Full Exposé.'],
    ],
    strengths: [
      'A janela de debuff mais longa do jogo, depois de esticada pela Ultimate',
      'Muito pouco tempo em campo pelo valor que entrega',
      'Aumenta o dano direto e o de ressonância ao mesmo tempo',
    ],
    weaknesses: ['A trava de atributo mais dura do elenco, sem nada universal', 'O debuff tem um passo de preparação: não sai na hora da troca'],
    partners: [
      { slug: 'rex', why: 'A redução de resistência aumenta o dano direto e cada instância extra de ressonância da Passiva de Rex.' },
      { slug: 'lorin', why: 'Lorin acerta muitas vezes, então um corte de resistência aplicado uma vez rende na sequência inteira.' },
    ],
    avoid: [{ slug: 'cinderella', why: 'Nada no kit dele funciona num DPS que não seja Fulmen.' }],
  },
]

export const CHARACTER_BY_SLUG: Record<string, SpCharacter> = Object.fromEntries(CHARACTERS.map((c) => [c.slug, c]))
