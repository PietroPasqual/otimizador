/**
 * Genshin Impact (HoYoverse): elementos, ressonâncias, tipos de arma, papéis, regiões e matriz de reações elementais.
 */

export type GiElement = 'Pyro' | 'Hydro' | 'Anemo' | 'Electro' | 'Dendro' | 'Cryo' | 'Geo'
export type GiWeaponType = 'Espada' | 'Espadão' | 'Lança' | 'Arco' | 'Catalisador'
export type GiRole = 'DPS em Campo' | 'Sub-DPS Fora de Campo' | 'Suporte / Buffer' | 'Sustentação (Cura / Escudo)' | 'Híbrido / Habilitador'
export type GiRegion = 'Mondstadt' | 'Liyue' | 'Inazuma' | 'Sumeru' | 'Fontaine' | 'Natlan' | 'Snezhnaya'
export type GiSkillKind = 'normal' | 'skill' | 'burst' | 'a1' | 'a4'

export interface ElementInfo {
  icon: string
  label: string
  archonTitle: string
  color: string
  soft: string
  resonanceName: string
  resonanceEffect: string
  summary: string
}

export const WEAPON_TYPE_ICONS: Record<GiWeaponType, string> = {
  Espada: 'espada',
  Espadão: 'espadao',
  Lança: 'lanca',
  Arco: 'arco',
  Catalisador: 'catalisador',
}

export const ELEMENTS: Record<GiElement, ElementInfo> = {
  Pyro: {
    icon: 'pyro',
    label: 'Fogo',
    archonTitle: 'Nação da Guerra · Natlan',
    color: '#ff6b4a',
    soft: 'rgb(255 107 74 / 0.16)',
    resonanceName: 'Chamas Ferventes (2× Pyro)',
    resonanceEffect: 'Aumenta o ATQ de toda a equipe em +25% e reduz a duração de Cryo recebido em 40%.',
    summary: 'Foco ofensivo bruto: habilita Vaporizar (1,5×), Fusão (2,0×), Sobrecarga com Chevreuse, Germinação e Queimadura.',
  },
  Hydro: {
    icon: 'hydro',
    label: 'Água',
    archonTitle: 'Nação da Justiça · Fontaine',
    color: '#38b6ff',
    soft: 'rgb(56 182 255 / 0.16)',
    resonanceName: 'Água Calmante (2× Hydro)',
    resonanceEffect: 'Aumenta a Vida Máxima de toda a equipe em +25% e reduz a duração de Pyro recebido em 40%.',
    summary: 'O pivô universal de Teyvat: alimenta Vaporizar, Superflorescimento, Congelamento com Escoffier e as Reações Lunares com Columbina.',
  },
  Anemo: {
    icon: 'anemo',
    label: 'Vento',
    archonTitle: 'Nação da Liberdade · Mondstadt',
    color: '#4de2c2',
    soft: 'rgb(77 226 194 / 0.16)',
    resonanceName: 'Ventos Impetuosos (2× Anemo)',
    resonanceEffect: 'Reduz o consumo de Stamina em 15%, aumenta a Vel. de Movimento em 10% e encurta Recargas em 5%.',
    summary: 'Controle de grupo, espalhamento de auras via Redemoinho e corte de -40% de RES elemental com o conjunto Sombra Verde (4p).',
  },
  Electro: {
    icon: 'electro',
    label: 'Raio',
    archonTitle: 'Nação da Eternidade · Inazuma',
    color: '#c474ff',
    soft: 'rgb(196 116 255 / 0.16)',
    resonanceName: 'Alta Voltagem (2× Electro)',
    resonanceEffect: 'Supercondutor, Sobrecarga, Eletricamente Carregado, Carga Lunar, Aceleração, Intensificar e Superflorescimento geram 1 partícula Electro (recarga de 5 s).',
    summary: 'Reações rápidas e alto teto moderno: brilha em Carga Lunar (Flins/Ineffa), Imersivo/Sobrecarga (Varesa/Clorinde), Intensificar e Superflorescimento.',
  },
  Dendro: {
    icon: 'dendro',
    label: 'Natureza',
    archonTitle: 'Nação da Sabedoria · Sumeru',
    color: '#8ce348',
    soft: 'rgb(140 227 72 / 0.16)',
    resonanceName: 'Verdura Esparramada (2× Dendro)',
    resonanceEffect: '+50 de Proficiência Elemental para o time; causar Queimadura, Aceleração ou Florescimento dá +30 PE, e Intensificar/Propagação/Superflorescimento/Germinação dão +20 PE por 6 s (até +100 PE).',
    summary: 'Escalamento por Proficiência Elemental e Nível 90: cria Núcleos Dendro com Hydro (incluindo Florescimento Lunar) e estado Acelerado com Electro.',
  },
  Cryo: {
    icon: 'cryo',
    label: 'Gelo',
    archonTitle: 'Nação de Sua Majestade · Snezhnaya',
    color: '#7fe5ff',
    soft: 'rgb(127 229 255 / 0.16)',
    resonanceName: 'Gelo Fragmentado (2× Cryo)',
    resonanceEffect: 'Aumenta a Taxa Crítica em +15% contra inimigos afetados por Cryo ou Congelados e reduz a duração de Electro em 40%.',
    summary: 'Fusão Direta 2,0× para Pyro (Citlali) e o novo teto de Congelamento puro Hydro+Cryo com Escoffier (-55% RES) e Skirk.',
  },
  Geo: {
    icon: 'geo',
    label: 'Terra / Rocha',
    archonTitle: 'Nação dos Contratos · Liyue',
    color: '#f5b93a',
    soft: 'rgb(245 185 58 / 0.16)',
    resonanceName: 'Rocha Resistente (2× Geo)',
    resonanceEffect: 'Aumenta a Força do Escudo em +15%; sob escudo, o personagem causa +15% de Dano e ataques Geo reduzem a RES Geo do alvo em 20% por 15 s.',
    summary: 'Estabilidade, escudos elementais por Cristalização (e Cristalização Lunar) e buffs universais com Pergaminho do Herói da Cidade de Cinzas.',
  },
}

export const ROLES: Record<GiRole, { short: string; desc: string }> = {
  'DPS em Campo': {
    short: 'DPS em campo',
    desc: 'Consome a maior parte da janela de buffs ativa em campo para converter reações e multiplicadores em dano.',
  },
  'Sub-DPS Fora de Campo': {
    short: 'Sub-DPS off-field',
    desc: 'Aplica elemento e causa dano contínuo mesmo fora de campo via Habilidade Elemental ou Supremo.',
  },
  'Suporte / Buffer': {
    short: 'Buffer / Debuffer',
    desc: 'Amplifica ATQ, Dano Elemental, Proficiência ou reduz a Resistência Elemental dos inimigos.',
  },
  'Sustentação (Cura / Escudo)': {
    short: 'Cura / Escudo',
    desc: 'Mantém a equipe viva, garante resistência a interrupção ou carrega Fanfarra para Furina.',
  },
  'Híbrido / Habilitador': {
    short: 'Híbrido / Driver',
    desc: 'Atua tanto como aplicador fora de campo quanto como carregador principal dependendo da rotação.',
  },
}

export const SKILL_KINDS: Record<GiSkillKind, string> = {
  normal: 'Ataque Normal / Carregado',
  skill: 'Habilidade Elemental (E)',
  burst: 'Supremo Elemental (Q)',
  a1: 'Passiva de Ascensão 1 (A1)',
  a4: 'Passiva de Ascensão 4 (A4)',
}

export interface GiReactionInfo {
  id: string
  name: string
  category: 'Amplificadora' | 'Catalisadora' | 'Transformativa' | 'Lunar' | 'Utilitária'
  elements: [GiElement, GiElement] | [GiElement, GiElement, GiElement]
  formula: string
  canCrit: string
  effect: string
}

export const REACTIONS: GiReactionInfo[] = [
  {
    id: 'vaporizar',
    name: 'Vaporizar (Vaporize)',
    category: 'Amplificadora',
    elements: ['Hydro', 'Pyro'],
    formula: '2,0× (Hydro em Pyro) · 1,5× (Pyro em Hydro) × bônus de Proficiência Elemental',
    canCrit: 'Sim (multiplica o golpe original)',
    effect: 'Multiplica diretamente o dano do golpe que desencadeia a reação. Pyro sobre aura Hydro (1,5×, "Reverse Vape") é o padrão de Arlecchino e Xiangling porque consome apenas metade da aura Hydro.',
  },
  {
    id: 'fusao',
    name: 'Fusão (Melt)',
    category: 'Amplificadora',
    elements: ['Pyro', 'Cryo'],
    formula: '2,0× (Pyro em Cryo) · 1,5× (Cryo em Pyro) × bônus de Proficiência Elemental',
    canCrit: 'Sim (multiplica o golpe original)',
    effect: 'O maior multiplicador direto de Teyvat: Mavuika ou Arlecchino acertando Pyro sobre aura Cryo (sustentada por Citlali) dobram o dano base do golpe antes do bônus de PE.',
  },
  {
    id: 'carga-lunar',
    name: 'Carga Lunar (Lunar-Charged)',
    category: 'Lunar',
    elements: ['Hydro', 'Electro'],
    formula: 'Converte Eletricamente Carregado em nuvem de Carga Lunar que ignora DEF e escala com PE + Taxa/Dano Crítico dos participantes',
    canCrit: 'Sim! (usa a Taxa/Dano Crítico dos colaboradores)',
    effect: 'Mecânica de Nod-Krai (habilitada por Columbina, Flins ou Ineffa): substitui Eletricamente Carregado por raios lunares que causam Acerto Crítico real, somam contribuições dos membros Hydro/Electro e escalam com Presságio Lunar (Reluzir Cheio).',
  },
  {
    id: 'intensificar',
    name: 'Aceleração → Intensificar (Aggravate)',
    category: 'Catalisadora',
    elements: ['Dendro', 'Electro'],
    formula: '+1,15 × Multiplicador de Nível (1.446,85 no nv. 90) × (1 + bônus de PE) somado à base do golpe Electro',
    canCrit: 'Sim (usa Dano Electro% e Crítico do atacante)',
    effect: 'Dendro + Electro cria a aura Acelerado (Quicken). Golpes Electro com aplicação elemental no alvo Acelerado somam dano plano que passa pelos multiplicadores de Dano Electro% e Dano Crítico (Clorinde, Fischl, Varesa, Raiden).',
  },
  {
    id: 'propagacao',
    name: 'Aceleração → Propagação (Spread)',
    category: 'Catalisadora',
    elements: ['Dendro', 'Electro'],
    formula: '+1,25 × Multiplicador de Nível (1.446,85 no nv. 90) × (1 + bônus de PE) somado à base do golpe Dendro',
    canCrit: 'Sim (usa Dano Dendro% e Crítico do atacante)',
    effect: 'Sobre a mesma aura Acelerado (Quicken), golpes Dendro que aplicam elemento recebem um bônus de dano base ainda maior (1,25×), fazendo Nahida e Alhaitham escalarem simultaneamente com PE e Crítico.',
  },
  {
    id: 'superflorescimento',
    name: 'Florescimento → Superflorescimento (Hyperbloom)',
    category: 'Transformativa',
    elements: ['Dendro', 'Hydro', 'Electro'],
    formula: '3,0 × Multiplicador de Nível do gatilho Electro (4.340 base no nv. 90) × (1 + bônus de PE do Electro)',
    canCrit: 'Não (exceto com Nahida C2: 20% Taxa / 100% Dano Crít.)',
    effect: 'Dendro + Hydro gera um Núcleo Dendro no chão. Quando um ataque Electro (Kuki Shinobu ou Shogun Raiden full PE) toca o núcleo, ele vira um projétil teleguiado de dano Dendro altíssimo que depende apenas do nível 90 e da PE do personagem Electro.',
  },
  {
    id: 'germinacao',
    name: 'Florescimento → Germinação (Burgeon)',
    category: 'Transformativa',
    elements: ['Dendro', 'Hydro', 'Pyro'],
    formula: '3,0 × Multiplicador de Nível do gatilho Pyro (4.340 base no nv. 90) × (1 + bônus de PE do Pyro)',
    canCrit: 'Não (exceto com Nahida C2)',
    effect: 'Quando Pyro atinge um Núcleo Dendro no chão, provoca uma explosão Dendro em área larga com o mesmo multiplicador 3,0× do Superflorescimento.',
  },
  {
    id: 'sobrecarga',
    name: 'Sobrecarga (Overloaded)',
    category: 'Transformativa',
    elements: ['Pyro', 'Electro'],
    formula: '2,75 × Multiplicador de Nível × (1 + bônus de PE) em dano Pyro de área',
    canCrit: 'Não',
    effect: 'Explosão Pyro que quebra escudos Geo/rochosos. Com Chevreuse na equipe (apenas Pyro + Electro), disparar uma Sobrecarga reduz a RES Pyro e Electro do inimigo em -40% e concede até +40% de ATQ para Varesa, Arlecchino, Clorinde e Mavuika!',
  },
  {
    id: 'eletricamente-carregado',
    name: 'Eletricamente Carregado (Electro-Charged)',
    category: 'Transformativa',
    elements: ['Hydro', 'Electro'],
    formula: '2,0 × Multiplicador de Nível × (1 + bônus de PE) por pulso Electro',
    canCrit: 'Não (vira Carga Lunar crítica com Columbina/Flins/Ineffa)',
    effect: 'Mantém as auras Hydro e Electro coexistindo no alvo simultaneamente! Isso permite Overvape (Vaporizar + Sobrecarga juntos) ou conversão direta para Carga Lunar com aliados de Nod-Krai.',
  },
  {
    id: 'redemoinho',
    name: 'Redemoinho (Swirl)',
    category: 'Transformativa',
    elements: ['Anemo', 'Pyro'],
    formula: '0,6 × Multiplicador de Nível × (1 + bônus de PE) + espalha aura elemental em área',
    canCrit: 'Não',
    effect: 'Reage com Pyro, Hydro, Electro ou Cryo: espalha o elemento para inimigos vizinhos e, com 4 peças de Sombra Verde, corta -40% da Resistência do elemento espalhado por 10 s (e ativa até +40% de Bônus de Dano Elemental de Kazuha com 1.000 de PE).',
  },
  {
    id: 'congelamento',
    name: 'Congelamento (Freeze)',
    category: 'Utilitária',
    elements: ['Hydro', 'Cryo'],
    formula: 'Imobiliza alvos congeláveis + ativa Fendas do Vazio de Skirk e os -55% RES de Escoffier (em time Hydro+Cryo)',
    canCrit: 'Utilitária (habilita Ressonância Cryo +15% Taxa Crít.)',
    effect: 'Com Escoffier + Furina + Skirk, mesmo chefes imunes à imobilização sofrem -55% de corte de RES Hydro/Cryo e geram Fendas do Vazio para alimentar Skirk sem depender de congelar fisicamente o chefe!',
  },
  {
    id: 'cristalizacao',
    name: 'Cristalização (Crystallize)',
    category: 'Utilitária',
    elements: ['Geo', 'Pyro'],
    formula: 'Gera fragmento de escudo elemental + munição de Metralha Cristalina para Navia (ou Cristalização Lunar com Columbina)',
    canCrit: 'Utilitária (Cristalização Lunar pode critar!)',
    effect: 'Geo sobre Pyro/Hydro/Electro/Cryo derruba um cristal elemental. Além do escudo, cada cristal coletado alimenta até 6 cargas do disparo de Navia (+105% de dano) e ativa os +40% de Dano Elemental do Pergaminho do Herói em Xilonen.',
  },
]

export const SOURCE = {
  name: 'KQM (KeqingMains), Project Amber & Enka.Network',
  url: 'https://keqingmains.com',
  checked: '24/11/2026',
}
