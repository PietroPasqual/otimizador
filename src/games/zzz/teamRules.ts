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
 * Caesar, Dialyn, Koleda, Lucia, Nekomata, Nicole, Zhao e Zhu Yuan seguem o guia 3.3 (confirmado em 14/11/2026: os times antigos eram do lançamento; a Lucia
 * precisa de 1 carry de Ruptura e 1 atordoador, não de dois de Ruptura).
 * Os 32 agentes que aparecem em "Best Team Comps" do Game8 (capturas de 13/11/2026) usam o time recomendado de lá: os dois colegas do trio
 * (a seção própria do agente, quando há). Os outros seguem a aba "Teams & Synergy" de cada agente no Prydwen (https://www.prydwen.gg/zenless/characters/<agente>,
 * lida em 12/11/2026): entre os parceiros recomendados, os dois que cumprem mais condições de composição do kit
 * (especialidade, atributo ou facção, as de `teamCount` em kits.json), usando a ordem do Prydwen para desempatar e
 * preferindo especialidades diferentes. A aba da Jane abriu numa segunda leitura (Remielle, Velina, Alice, Burnice, Vivian, Yuzuha, Nangong Yu).
 * Os 15 agentes sem condição de composição em kits.json (11 com ficha provisória) seguem o mesmo critério, sem condições (só a ordem do Prydwen e especialidades diferentes); Norma (Ataque ou Ruptura, ou mesma facção) e Sunna (Ataque, ou mesma facção) usam as condições lidas nas páginas. A Astra Yao é o "suporte de Atacante" do Prydwen: Evelyn mais um atordoador.
 */
export const ROLE_OVERRIDES: Record<string, (TeamRole | string)[]> = {
  // Adicional dela: ATK do time cresce com agentes de Anomalia (12% com 2, 40% com 3).
  Remielle: ['Promeia', 'Velina'],
  Alice: ['Yuzuha', 'Vivian'],
  Anby: ['Anton', 'Nicole'],
  Anton: ['Grace', 'Rina'],
  Aria: ['Sunna', 'NangongYu'],
  AstraYao: ['Evelyn', 'stun'],
  Banyue: ['Dialyn', 'Lucia'],
  Ben: ['Anton', 'Koleda'],
  Billy: ['Dialyn', 'Nicole'],
  Burnice: ['Velina', 'Yuzuha'],
  Caesar: ['YeShunguang', 'Zhao'],
  Cissia: ['Sunna', 'Seed'],
  Claret: ['Roxy', 'Rina'],
  Corin: ['Dialyn', 'Seed'],
  Dialyn: ['YeShunguang', 'Sunna'],
  Ellen: ['Lighter', 'AstraYao'],
  Evelyn: ['Norma', 'AstraYao'],
  Grace: ['Remielle', 'NangongYu'],
  Harumasa: ['Qingyi', 'AstraYao'],
  Hugo: ['Lycaon', 'Lighter'],
  Jane: ['Yuzuha', 'Velina'],
  JuFufu: ['Yixuan', 'Soldier11'],
  Koleda: ['Claret', 'Rina'],
  Lighter: ['Ellen', 'Lucy'],
  Lucia: ['Yixuan', 'Dialyn'],
  Lucy: ['Evelyn', 'Lighter'],
  Lycaon: ['Rina', 'Miyabi'],
  Manato: ['PanYinhu', 'Lucia'],
  Miyabi: ['Yanagi', 'Yuzuha'],
  NangongYu: ['Miyabi', 'Yuzuha'],
  Nekomata: ['Dialyn', 'Sunna'],
  Nicole: ['Miyabi', 'AstraYao'],
  Norma: ['Sunna', 'Pyrois'],
  OrphieMagus: ['Trigger', 'Yuzuha'],
  PanYinhu: ['Yidhari', 'Lucia'],
  Phoenix: ['Velina', 'Remielle'],
  Piper: ['Yuzuha', 'Velina'],
  Promeia: ['NangongYu', 'Yuzuha'],
  Pulchra: ['Manato', 'Soldier0Anby'],
  Pyrois: ['Nicole', 'Dialyn'],
  Qingyi: ['Harumasa', 'Yuzuha'],
  Rina: ['Yanagi', 'Harumasa'],
  Robin: ['Sunbringer', 'Roxy'],
  Roxy: ['Sigrid', 'Claret'],
  Seed: ['Cissia', 'Trigger'],
  Seth: ['Jane', 'Yanagi'],
  Severian: ['Norma', 'AstraYao'],
  Sigrid: ['Norma', 'AstraYao'],
  Soldier0Anby: ['Trigger', 'OrphieMagus'],
  Soldier11: ['Norma', 'Lucy'],
  Soukaku: ['Miyabi', 'Ellen'],
  StarlightBilly: ['Norma', 'Lucia'],
  Sunbringer: ['Robin', 'Roxy'],
  Sunna: ['Zhao', 'Ellen'],
  Trigger: ['Soldier0Anby', 'Lucy'],
  Velina: ['Promeia', 'Yuzuha'],
  Vivian: ['Alice', 'Yuzuha'],
  Yanagi: ['Rina', 'Remielle'],
  YeShunguang: ['Dialyn', 'Sunna'],
  Yidhari: ['Lycaon', 'Lucia'],
  Yixuan: ['Dialyn', 'Lucia'],
  Yuzuha: ['Velina', 'NangongYu'],
  Zhao: ['YeShunguang', 'Sunna'],
  ZhuYuan: ['Dialyn', 'Sunna'],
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
