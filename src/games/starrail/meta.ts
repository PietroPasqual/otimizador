/**
 * Honkai: Star Rail (HoYoverse): Tipos de Combate, Caminhos, Arquétipos, Breakpoints de Velocidade e Rótulos em PT-BR.
 */

export type HsrElement = 'Físico' | 'Fogo' | 'Gelo' | 'Raio' | 'Vento' | 'Quântico' | 'Imaginário'
export type HsrPath =
  | 'Destruição'
  | 'Caça'
  | 'Erudição'
  | 'Harmonia'
  | 'Inexistência'
  | 'Preservação'
  | 'Abundância'
  | 'Recordação'
  | 'Euforia'
export type HsrArchetype =
  | 'Ataque Extra (FuA)'
  | 'Super Quebra'
  | 'Debuff / Acheron'
  | 'Hypercarry / Invocação'
  | 'Dano Contínuo (DoT)'
  | 'Euforia / Território'
  | 'Suporte / Sustentação'
export type HsrSpRole = 'Gerador (+SP)' | 'Neutro (0 SP)' | 'Consumidor (-SP)'
export type HsrSkillKind = 'basic' | 'skill' | 'ultimate' | 'talent' | 'technique'

export interface HsrElementInfo {
  icon: string
  color: string
  soft: string
  breakEffect: string
  breakText: string
}

export const ELEMENTS: Record<HsrElement, HsrElementInfo> = {
  Físico: {
    icon: 'physical',
    color: '#d9dfe8',
    soft: 'rgb(217 223 232 / 0.16)',
    breakEffect: 'Sangramento (Bleed)',
    breakText: 'Causa o maior multiplicador base de Quebra (2,0×) e aplica Sangramento que drena uma porcentagem da Vida Máxima do chefe por turno.',
  },
  Fogo: {
    icon: 'fire',
    color: '#ff6448',
    soft: 'rgb(255 100 72 / 0.16)',
    breakEffect: 'Queimadura (Burn)',
    breakText: 'Multiplicador base de Quebra máximo (2,0×) aliado a dano contínuo de Queimadura por 2 turnos — excelente em Super Quebra (Vaga-lume, Fugue, Lingsha, Gallagher).',
  },
  Gelo: {
    icon: 'ice',
    color: '#5ecbff',
    soft: 'rgb(94 203 255 / 0.16)',
    breakEffect: 'Congelamento (Freeze)',
    breakText: 'Congela o alvo pulando seu turno, causa dano Gelo adicional ao descongelar e antecipa o próximo turno dele em 50% (útil para detonar DoTs mais cedo!).',
  },
  Raio: {
    icon: 'thunder',
    color: '#c47cff',
    soft: 'rgb(196 124 255 / 0.16)',
    breakEffect: 'Choque (Shock)',
    breakText: 'Causa dano de Quebra Raio (1,0×) e aplica Choque contínuo de multiplicador elevado por 2 turnos.',
  },
  Vento: {
    icon: 'wind',
    color: '#4de4a8',
    soft: 'rgb(77 228 168 / 0.16)',
    breakEffect: 'Cisalhamento de Vento (Wind Shear)',
    breakText: 'Aplica até 3 acúmulos (em chefes/elites) de Cisalhamento de Vento contínuo, escalando muito bem junto a Cisne Negro, Anaxa e Kafka.',
  },
  Quântico: {
    icon: 'quantum',
    color: '#8f82ff',
    soft: 'rgb(143 130 255 / 0.16)',
    breakEffect: 'Emaranhamento (Entanglement)',
    breakText: 'Atrasa a ação do inimigo em 20% × (1 + Efeito de Quebra) e acumula até 5 cargas conforme o alvo é golpeado, explodindo em alto dano Quântico no turno dele.',
  },
  Imaginário: {
    icon: 'imaginary',
    color: '#f5cc58',
    soft: 'rgb(245 204 88 / 0.16)',
    breakEffect: 'Aprisionamento (Imprisonment)',
    breakText: 'Atrasa pesadamente a ação do alvo (30% × (1 + Efeito de Quebra)) e reduz sua Velocidade em -10%, prolongando a janela de vulnerabilidade de Super Quebra.',
  },
}

export interface HsrPathInfo {
  icon: string
  aeon: string
  role: string
  desc: string
}

export const PATHS: Record<HsrPath, HsrPathInfo> = {
  Destruição: {
    icon: 'destruction',
    aeon: 'Nanook',
    role: 'DPS Explosão & Território',
    desc: 'Alto dano concentrado em 1–3 alvos ou em Território dimensional próprio (Phainon), manipulando PV ou a barra de Tenacidade (Vaga-lume).',
  },
  Caça: {
    icon: 'hunt',
    aeon: 'Lan',
    role: 'DPS Alvo Único & Veloz',
    desc: 'Velocidade elevada, ações extras e o maior foco em derreter chefes individuais e disparar sequências de Ataques Extras (Feixiao).',
  },
  Erudição: {
    icon: 'erudition',
    aeon: 'Nous',
    role: 'DPS em Área (AoE)',
    desc: 'Atinge todos os 5 inimigos simultaneamente e implanta múltiplas fraquezas: domina Pura Ficção e encontros com lacaios (A Herta, Anaxa, Herta).',
  },
  Harmonia: {
    icon: 'harmony',
    aeon: 'Xipe',
    role: 'Suporte / Buffer de Equipe',
    desc: 'Concede Avanço de Ação de 100%, Penetração de RES em Zona, Energia, Dano Crítico e Eficiência de Quebra (Tribbie, Sunday, Robin, Ruan Mei).',
  },
  Inexistência: {
    icon: 'nihility',
    aeon: 'IX',
    role: 'Debuffer / Exo-Tenacidade / DoT',
    desc: 'Aplica Vulnerabilidade, Exo-Tenacidade para dupla quebra (Fugue), Dano Contínuo (Kafka, Cisne Negro) ou cargas para Acheron (Jiaoqiu, Pela).',
  },
  Preservação: {
    icon: 'preservation',
    aeon: 'Qlipoth',
    role: 'Escudos e Mitigação',
    desc: 'Protege o esquadrão com escudos empilháveis e alta Resistência a Efeitos para impedir dano letal e controle de grupo (Aventurine).',
  },
  Abundância: {
    icon: 'abundance',
    aeon: 'Yaoshi',
    role: 'Cura e Limpeza (Cleanse)',
    desc: 'Restaura Vida, limpa penalidades dos aliados e atua também como motor de Super Quebra e gerador de Pontos de Perícia (Lingsha, Gallagher).',
  },
  Recordação: {
    icon: 'remembrance',
    aeon: 'Fuli',
    role: 'Invocação de Memoespíritos',
    desc: 'Caminho de Amphoreus: invoca um Memoespírito independente em campo que ataca, cura, expande PV ou concede Dano Verdadeiro (Castorice, Hyacine, Cyrene).',
  },
  Euforia: {
    icon: 'elation',
    aeon: 'Aha',
    role: 'Perícia da Euforia & Piada',
    desc: 'O 9º Caminho (Planarcadia): acumula pontos de Piada e Mandou Bem para disparar Perícias da Euforia que ignoram DEF e turbinam o esquadrão (Yao Guang).',
  },
}

export const SKILL_KINDS: Record<HsrSkillKind, string> = {
  basic: 'Ataque Básico',
  skill: 'Perícia (Skill)',
  ultimate: 'Perícia Suprema (Ultimate)',
  talent: 'Talento',
  technique: 'Técnica',
}

export const SPEED_BREAKPOINTS = [
  { spd: 120.0, av: 83.3, cycles: 'Ativa Ornamentos Planares de 120 VEL (Vonwacq, Lushaka) e Profeta (1º patamar)' },
  { spd: 133.4, av: 75.0, cycles: '2 ações no Ciclo 0 (150 AV) · 6 ações em 4 ciclos (padrão ouro da Memória do Caos!)' },
  { spd: 142.9, av: 70.0, cycles: '5 ações nos 3 primeiros ciclos (Ciclos 0, 1 e 2)' },
  { spd: 160.0, av: 62.5, cycles: '4 ações nos 2 primeiros ciclos · ativa Glamoth e Profeta no máximo (18% Taxa Crít.)' },
  { spd: 180.0, av: 55.6, cycles: 'Destrava o teto de Árvore Gigante (+20% Cura Realizada) para Hyacine e curandeiros velozes' },
  { spd: 200.0, av: 50.0, cycles: '3 ações inteiras já no Ciclo 0 (150 AV)! Meta de Hyacine e Vaga-lume em Combustão' },
]

export const SOURCE = {
  name: 'Prydwen Institute & StarRailRes',
  url: 'https://www.prydwen.gg/star-rail/',
  checked: '24/11/2026',
}
