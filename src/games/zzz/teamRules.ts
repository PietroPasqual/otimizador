import { AGENT_BY_KEY, defaultWengineFor } from './data'
import { hasGeneratedKit } from './kit/generated'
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
 * Os 15 agentes sem condição de composição em kits.json (11 com ficha provisória) seguem o mesmo critério, sem condições (só a ordem do Prydwen e especialidades diferentes); Norma (Ataque ou Ruptura, ou mesma facção) e Sunna (Ataque, ou mesma facção) usam as condições lidas nas páginas. A Astra Yao é o "suporte de Atacante" do Prydwen: Evelyn mais um atordoador.
 */
export const ROLE_OVERRIDES: Record<string, (TeamRole | string)[]> = {
  // Adicional dela: ATK do time cresce com agentes de Anomalia (12% com 2, 40% com 3).
  Remielle: ['anomaly', 'anomaly'],
  Alice: ['Burnice', 'Yuzuha'],
  Anby: ['Harumasa', 'Nicole'],
  Anton: ['Trigger', 'Grace'],
  Aria: ['Yuzuha', 'Lycaon'],
  AstraYao: ['Evelyn', 'stun'],
  Banyue: ['Dialyn', 'Lucia'],
  Ben: ['OrphieMagus', 'Trigger'],
  Billy: ['Dialyn', 'Nicole'],
  Burnice: ['Velina', 'Yuzuha'],
  Caesar: ['Soldier0Anby', 'Lucy'],
  Cissia: ['Sunna', 'Seed'],
  Claret: ['Norma', 'Rina'],
  Corin: ['Dialyn', 'Seed'],
  Dialyn: ['YeShunguang', 'Yixuan'],
  Ellen: ['Lycaon', 'Yuzuha'],
  Evelyn: ['Dialyn', 'Yuzuha'],
  Grace: ['Remielle', 'NangongYu'],
  Harumasa: ['Dialyn', 'Nicole'],
  Hugo: ['Qingyi', 'Soukaku'],
  Jane: ['Remielle', 'Yuzuha'],
  JuFufu: ['Yixuan', 'Soldier11'],
  Koleda: ['Evelyn', 'Yixuan'],
  Lighter: ['Ellen', 'Lucy'],
  Lucia: ['Manato', 'Banyue'],
  Lucy: ['Evelyn', 'Lighter'],
  Lycaon: ['Rina', 'Miyabi'],
  Manato: ['PanYinhu', 'Lucia'],
  Miyabi: ['Burnice', 'Soukaku'],
  NangongYu: ['Miyabi', 'Yuzuha'],
  Nekomata: ['Dialyn', 'Nicole'],
  Nicole: ['ZhuYuan', 'Harumasa'],
  Norma: ['Sunna', 'Pyrois'],
  OrphieMagus: ['Trigger', 'Yuzuha'],
  PanYinhu: ['Yidhari', 'Lucia'],
  Phoenix: ['Velina', 'Yuzuha'],
  Piper: ['Yuzuha', 'Burnice'],
  Promeia: ['NangongYu', 'Vivian'],
  Pulchra: ['Manato', 'Soldier0Anby'],
  Pyrois: ['Nicole', 'Dialyn'],
  Qingyi: ['Harumasa', 'Yuzuha'],
  Rina: ['Yanagi', 'Harumasa'],
  Roxy: ['Sigrid', 'Claret'],
  Seed: ['OrphieMagus', 'Trigger'],
  Seth: ['Jane', 'Yanagi'],
  Severian: ['Roxy', 'Rina'],
  Sigrid: ['Dialyn', 'Rina'],
  Soldier0Anby: ['JuFufu', 'Nicole'],
  Soldier11: ['Lighter', 'OrphieMagus'],
  Soukaku: ['Miyabi', 'Ellen'],
  StarlightBilly: ['Dialyn', 'Lucia'],
  Sunna: ['Zhao', 'Ellen'],
  Trigger: ['Soldier0Anby', 'Lucy'],
  Velina: ['Phoenix', 'NangongYu'],
  Vivian: ['Piper', 'Nicole'],
  Yanagi: ['Rina', 'Remielle'],
  YeShunguang: ['Dialyn', 'Zhao'],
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

/** Função de time de um agente pela especialidade (para trocar um colega sem kit por outro da mesma função). */
const ROLE_OF_SPEC: Record<Specialty, TeamRole> = { attack: 'attack', anomaly: 'anomaly', stun: 'stun', support: 'support', defense: 'defense', rupture: 'rupture', armorer: 'attack' }

/**
 * Colegas do time de referência pela regra do agente. Agente com ficha provisória (sem buffs no kit, como Velina e
 * Nangong Yu) não ajuda o dono do time: a regra o troca pelo primeiro agente com kit completo da mesma função, e ele só
 * fica se não houver substituto.
 */
export function ruleTeammates(agentKey: string): string[] {
  const used = new Set([agentKey])
  const out: string[] = []
  for (const r of teamRolesFor(agentKey)) {
    const pool = isRole(r) ? ROLE_POOL[r] : [r]
    let pick = pool.find((k) => AGENT_BY_KEY[k] && !used.has(k) && hasGeneratedKit(k))
    if (!pick && !isRole(r) && AGENT_BY_KEY[r] && !used.has(r)) {
      const spec = AGENT_BY_KEY[r].specialty
      const sub = ROLE_POOL[ROLE_OF_SPEC[spec]].find((k) => AGENT_BY_KEY[k] && !used.has(k) && hasGeneratedKit(k))
      pick = sub ?? r
    }
    if (!pick) pick = pool.find((k) => AGENT_BY_KEY[k] && !used.has(k))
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
