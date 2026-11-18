/**
 * Silver Palace (Elementa): termos do jogo e os rótulos em português usados nas páginas.
 * Os nomes próprios do jogo (atributos, habilidades, sets) ficam em inglês, como aparecem na versão global; o texto
 * explicativo é nosso, em português.
 */

export type Attribute = 'Ignis' | 'Glacies' | 'Fulmen' | 'Gravitas' | 'Radiatio' | 'Alba' | 'Ferrugo'
export type CombatStyle = 'Striker DPS' | 'Resonance DPS' | 'Break Suppressor' | 'Combat Support' | 'Survival & Healing'
export type Identity = 'Hero' | 'Guardian' | 'Outlaw' | 'Victim' | 'Saviour' | 'Witness'
export type Tier = 'S' | 'A' | 'B' | 'C'
export type SkillKind = 'basic' | 'skill' | 'ultimate' | 'assault' | 'passive'

export const ATTRIBUTES: Record<Attribute, { label: string; color: string; effect: string; effectText: string }> = {
  Ignis: {
    label: 'fogo',
    color: '#ff7a45',
    effect: 'Extreme Heat',
    effectText: 'Explosão de dano Ignis no alvo, e metade desse dano espalha para os inimigos em volta.',
  },
  Glacies: {
    label: 'gelo',
    color: '#7fd6ff',
    effect: 'Zero Degrees',
    effectText: 'O alvo fica 5 s no estado Zero Degrees, tomando dano Glacies leve e contínuo.',
  },
  Fulmen: {
    label: 'eletricidade',
    color: '#ffd447',
    effect: 'Superconductor',
    effectText: 'O alvo fica Sobrecarregado (Overloaded) e toma dano Fulmen extra a cada golpe que recebe.',
  },
  Gravitas: {
    label: 'gravidade',
    color: '#b096ff',
    effect: 'Dark Star',
    effectText: 'Um Campo de Gravidade embaixo do alvo puxa os inimigos em volta e causa dano Gravitas leve por 5 s.',
  },
  Radiatio: {
    label: 'radiação',
    color: '#94e35d',
    effect: 'Decay',
    effectText: 'Uma Zona de Decaimento embaixo do alvo causa dano Radiatio leve a todos dentro dela por 5 s.',
  },
  Alba: {
    label: 'matéria pura',
    color: '#f3e3b8',
    effect: 'Disintegration',
    effectText: 'O alvo fica 5 s Desintegrando: cada golpe gera Infecção, e a cada 3 Infecções sai uma explosão grande de dano Alba.',
  },
  Ferrugo: {
    label: 'ferrugem',
    color: '#d0814a',
    effect: 'Purification',
    effectText: 'Dois golpes de dano Ferrugo no alvo, com 2 s de intervalo. Ainda não há personagem jogável Ferrugo.',
  },
}

export const STYLES: Record<CombatStyle, { label: string; text: string }> = {
  'Striker DPS': { label: 'DPS de habilidade', text: 'Dano vindo das próprias habilidades, quase sempre por crítico, sem depender da ressonância do time.' },
  'Resonance DPS': { label: 'DPS de ressonância', text: 'Enche o medidor de ressonância do atributo e amplifica o efeito que dispara quando ele enche.' },
  'Break Suppressor': { label: 'Quebrador', text: 'Esvazia a barra de atordoamento do inimigo para abrir a Execução, o maior golpe da rotação.' },
  'Combat Support': { label: 'Suporte', text: 'Pouco dano próprio em troca de buffs para o time e debuffs no inimigo.' },
  'Survival & Healing': { label: 'Sobrevivência', text: 'Pouco dano próprio; mantém o time de pé com escudos ou cura.' },
}

export const IDENTITIES: Record<Identity, { label: string; text: string }> = {
  Hero: { label: 'Herói', text: 'Lidera pelo exemplo e carrega as decisões difíceis.' },
  Guardian: { label: 'Guardião', text: 'Defende um ideal com devoção feroz.' },
  Outlaw: { label: 'Fora da lei', text: 'Movido por ambição, faz o que for preciso para chegar ao objetivo.' },
  Victim: { label: 'Vítima', text: 'Preso às memórias, não consegue largar o passado. Ainda sem personagem jogável.' },
  Saviour: { label: 'Salvador', text: 'Desafia a morte e o destino, e paga o preço por isso.' },
  Witness: { label: 'Testemunha', text: 'Observa, registra e conta a história adiante.' },
}

export const TIERS: Record<Tier, { label: string; text: string }> = {
  S: { label: 'Monte o time em volta', text: 'Mudam o que um time consegue fazer. Com um deles, os outros três lugares se organizam sozinhos.' },
  A: { label: 'Sempre bem-vindos', text: 'Entram bem em quase qualquer time, com pouca exigência de atributo ou de tempo em campo.' },
  B: { label: 'Bons com um plano', text: 'Fortes no time certo; fora dele perdem boa parte do valor.' },
  C: { label: 'Nicho', text: 'Fazem uma coisa só, ou só funcionam num atributo específico.' },
}

export const SKILL_KINDS: Record<SkillKind, string> = {
  basic: 'Ataque básico',
  skill: 'Habilidade',
  ultimate: 'Ultimate',
  assault: 'Assalto Tático',
  passive: 'Passiva',
}

export const TIER_ORDER: Tier[] = ['S', 'A', 'B', 'C']

export const SOURCE = {
  name: 'Silver Palace Meta',
  url: 'https://www.silverpalacemeta.com',
  /** quando os dados das fichas foram conferidos na fonte (perfis atualizados em 25/08/2026, build do beta Dichotomy) */
  checked: '18/11/2026',
}
