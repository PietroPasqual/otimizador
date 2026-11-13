import { AGENT_BY_KEY, defaultWengineFor } from './data'
import type { TeammateConfig } from './team'
import { emptyManualStats } from './team'
import type { Specialty } from './types'

/**
 * Regras do time de referência: cada agente é avaliado com uma composição por função (ex.: Remielle usa 3 agentes de
 * Anomalia). A função vira um agente representante da lista abaixo, que não seja o próprio avaliado nem se repita.
 * Para mudar uma regra, edite as tabelas; o usuário também pode trocar os colegas na tela (fica salvo por agente).
 */
export type TeamRole = 'anomaly' | 'stun' | 'support' | 'attack' | 'rupture' | 'defense'

/** Agentes que representam cada função, na ordem de preferência. */
export const ROLE_POOL: Record<TeamRole, string[]> = {
  stun: ['Lycaon', 'Qingyi', 'Dialyn', 'JuFufu', 'Trigger'],
  support: ['AstraYao', 'Soukaku', 'Yuzuha', 'Sunna', 'Rina'],
  anomaly: ['Vivian', 'Burnice', 'Alice', 'Yanagi', 'Jane'],
  attack: ['Ellen', 'ZhuYuan', 'Soldier0Anby', 'Harumasa'],
  rupture: ['Yixuan', 'Yidhari', 'Banyue'],
  defense: ['Caesar', 'Zhao', 'Ben'],
}

/** Composição padrão (os 2 colegas) pela especialidade do agente avaliado. */
export const DEFAULT_ROLES: Record<Specialty, TeamRole[]> = {
  attack: ['stun', 'support'],
  rupture: ['stun', 'support'],
  anomaly: ['stun', 'support'],
  stun: ['attack', 'support'],
  support: ['attack', 'stun'],
  defense: ['attack', 'support'],
  armorer: ['stun', 'support'],
}

/**
 * Regras próprias de um agente: funções (TeamRole) ou agentes específicos.
 *
 * Os times vêm da aba "Teams & Synergy" de cada agente no Prydwen (https://www.prydwen.gg/zenless/characters/<agente>,
 * lida em 12/11/2026): entre os parceiros recomendados, os dois que cumprem mais condições de composição do kit
 * (especialidade, atributo ou facção, as de `teamCount` em kits.json), usando a ordem do Prydwen para desempatar e
 * preferindo especialidades diferentes. A aba da Jane abriu numa segunda leitura (Remielle, Velina, Alice, Burnice, Vivian, Yuzuha, Nangong Yu).
 */
export const ROLE_OVERRIDES: Record<string, (TeamRole | string)[]> = {
  // Adicional dela: ATK do time cresce com agentes de Anomalia (12% com 2, 40% com 3).
  Remielle: ['anomaly', 'anomaly'],
  Alice: ['Burnice', 'Yuzuha'],
  Anton: ['Trigger', 'Grace'],
  Banyue: ['Dialyn', 'Lucia'],
  Ben: ['OrphieMagus', 'Trigger'],
  Billy: ['Dialyn', 'Nicole'],
  Burnice: ['Velina', 'Yuzuha'],
  Caesar: ['Soldier0Anby', 'Lucy'],
  Claret: ['Norma', 'Rina'],
  Corin: ['Dialyn', 'Seed'],
  Dialyn: ['YeShunguang', 'Yixuan'],
  Ellen: ['Lycaon', 'Yuzuha'],
  Evelyn: ['Dialyn', 'Yuzuha'],
  Grace: ['Remielle', 'NangongYu'],
  Harumasa: ['Dialyn', 'Nicole'],
  Hugo: ['Qingyi', 'Soukaku'],
  Jane: ['Remielle', 'Yuzuha'],
  Koleda: ['Evelyn', 'Yixuan'],
  Lighter: ['Ellen', 'Lucy'],
  Lucia: ['Manato', 'Banyue'],
  Lucy: ['Evelyn', 'Lighter'],
  Lycaon: ['Rina', 'Miyabi'],
  Miyabi: ['Burnice', 'Soukaku'],
  Nekomata: ['Dialyn', 'Nicole'],
  Nicole: ['ZhuYuan', 'Harumasa'],
  OrphieMagus: ['Trigger', 'Yuzuha'],
  PanYinhu: ['Yidhari', 'Lucia'],
  Phoenix: ['Velina', 'Yuzuha'],
  Piper: ['Yuzuha', 'Burnice'],
  Pulchra: ['Manato', 'Soldier0Anby'],
  Qingyi: ['Harumasa', 'Yuzuha'],
  Rina: ['Yanagi', 'Harumasa'],
  Roxy: ['Sigrid', 'Claret'],
  Seed: ['OrphieMagus', 'Trigger'],
  Seth: ['Jane', 'Yanagi'],
  Severian: ['Roxy', 'Rina'],
  Soldier0Anby: ['JuFufu', 'Nicole'],
  Soldier11: ['Lighter', 'OrphieMagus'],
  Soukaku: ['Miyabi', 'Ellen'],
  Trigger: ['Soldier0Anby', 'Lucy'],
  Vivian: ['Piper', 'Nicole'],
  Yanagi: ['Rina', 'Remielle'],
  Yidhari: ['Lucia', 'Dialyn'],
  Yixuan: ['Lucia', 'PanYinhu'],
  Yuzuha: ['Velina', 'NangongYu'],
  Zhao: ['YeShunguang', 'Yanagi'],
  ZhuYuan: ['Qingyi', 'Yuzuha'],
}

const ROLE_LABEL: Record<TeamRole, string> = {
  anomaly: 'Anomalia',
  stun: 'Atordoamento',
  support: 'Suporte',
  attack: 'Ataque',
  rupture: 'Ruptura',
  defense: 'Defesa',
}

const isRole = (x: string): x is TeamRole => x in ROLE_POOL

export function teamRolesFor(agentKey: string): (TeamRole | string)[] {
  const agent = AGENT_BY_KEY[agentKey]
  return ROLE_OVERRIDES[agentKey] ?? DEFAULT_ROLES[agent?.specialty ?? 'attack']
}

/** Colegas do time de referência pela regra do agente. */
export function ruleTeammates(agentKey: string): string[] {
  const used = new Set([agentKey])
  const out: string[] = []
  for (const r of teamRolesFor(agentKey)) {
    const pool = isRole(r) ? ROLE_POOL[r] : [r]
    const pick = pool.find((k) => AGENT_BY_KEY[k] && !used.has(k))
    if (pick) {
      used.add(pick)
      out.push(pick)
    }
  }
  return out
}

/** Texto da regra, ex.: "3 agentes de Anomalia (ela + 2)" ou "Atordoamento + Suporte". */
export function teamRuleText(agentKey: string): string {
  const agent = AGENT_BY_KEY[agentKey]
  const roles = teamRolesFor(agentKey)
  if (agent && roles.length > 0 && roles.every((r) => r === agent.specialty)) return `${roles.length + 1} agentes de ${ROLE_LABEL[agent.specialty as TeamRole]} (o agente + ${roles.length})`
  return roles.map((r) => (isRole(r) ? ROLE_LABEL[r] : (AGENT_BY_KEY[r]?.name ?? r))).join(' + ')
}

export const benchTeammate = (agentKey: string | null): TeammateConfig => ({
  agentKey,
  wengineKey: agentKey && AGENT_BY_KEY[agentKey] ? defaultWengineFor(AGENT_BY_KEY[agentKey]) : null,
  source: 'benchmark',
  manual: emptyManualStats(),
  manualFourSet: null,
  mindscape: 0,
  refine: 1,
})

/** Time de referência de um agente pela regra dele. */
export const ruleTeam = (agentKey: string): TeammateConfig[] => ruleTeammates(agentKey).map((k) => benchTeammate(k))
