import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { AGENT_BY_KEY, AGENTS, defaultWengineFor } from '../games/zzz/data'
import { defaultRows } from '../games/zzz/defaults'
import type { EnkaImport } from '../games/zzz/enka'
import type { StatKey } from '../games/zzz/layout'
import { type AgentProgress, accountProgress } from '../games/zzz/level'
import { AGENT_PRESETS } from '../games/zzz/kit'
import { defaultSetControls } from '../games/zzz/sets'
import { emptyManualStats, type TeammateConfig } from '../games/zzz/team'
import { ruleTeam } from '../games/zzz/teamRules'
import { ROTATION_SECONDS } from '../games/zzz/rotation'
import { STUN_BAR_DEFAULT, STUN_WINDOW_DEFAULT } from '../games/zzz/stun'

/** Duração padrão da rotação do cenário de referência (s): suposição do projeto, ajustável no painel de anomalia. */
export const DEFAULT_ANOMALY_ROTATION = ROTATION_SECONDS
import type { ComboRow, CritMode, Disc, DiscMainKey, EnemyConfig, MinConstraint } from '../games/zzz/types'

export interface ManualBuff {
  id: string
  label: string
  stat: StatKey
  value: number
}

export interface FilterState {
  setFour: string | null
  setTwo: string[]
  mains: Partial<Record<'4' | '5' | '6', DiscMainKey[]>>
  minLevel: number
  onlyS: boolean
  allowEquippedByOthers: boolean
  /** Agentes protegidos: mesmo permitindo discos de outros agentes, os discos equipados nestes agentes ficam fora da busca. */
  lockedAgents: string[]
  includeNoFour: boolean
  constraints: MinConstraint[]
  topK: number
  fast: boolean
  /** O que a busca maximiza: automático (Valor no time para suporte, atordoamento e defesa; dano próprio para os outros), sempre o dano do agente ou sempre o Valor no time. */
  objective: 'auto' | 'self' | 'team'
}

export type View = 'builds' | 'optimizer' | 'discs'

export interface ImportedProfile {
  uid: string
  nickname: string
  /** Foto de perfil e nível do Inter-Knot (vêm do UID). */
  profileId?: string | null
  level?: number | null
  fetchedAt: number
  agents: string[]
  /** Progresso real da conta por agente (aviso na tela; não entra na nota). */
  real?: Record<string, { level: number; core: number; wengineLevel: number | null }>
}

/** Time do cenário de referência de um agente: colegas com stats fixos e o Bangboo (bônus digitados, sem dados no Zenless Optimizer). */
export interface BenchSetup {
  team: TeammateConfig[]
  bangboo: { name: string; buffs: ManualBuff[] }
}

/** O que o usuário ajustou num colega do time de referência (vale em todos os times em que ele aparece, salvo edição própria do time). */
export type TeammatePreset = Partial<Pick<TeammateConfig, 'wengineKey' | 'mindscape' | 'refine' | 'fourSet' | 'twoSet'>>
const PRESET_KEYS = ['wengineKey', 'mindscape', 'refine', 'fourSet', 'twoSet'] as const

export interface AppState {
  view: View
  discs: Disc[]
  wengineByAgent: Record<string, string>
  /** Nível, núcleo e W-Engine reais (vindos do UID). Agente sem entrada usa nível 60, núcleo F e W-Engine 60/60. */
  progressByAgent: Record<string, AgentProgress>
  profile: ImportedProfile | null
  /** Agentes cujo mindscape/refino e W-Engine o usuário alterou na tela: a reimportação do UID não sobrescreve esses valores. */
  userEdits: { progress: Record<string, boolean>; wengine: Record<string, boolean> }
  /** Esquece as edições (a próxima importação do UID volta a valer para todos os agentes). */
  clearUserEdits: () => void
  /** Efeitos de kit/W-Engine desligados pelo usuário (chave de KitLine). */
  kitDisabled: Record<string, boolean>
  /** Valor escolhido para cada condicional de kit/W-Engine (chave `${dono}|${ficha}|${condicional}`). */
  condValues: Record<string, number | string>
  agentKey: string
  wengineKey: string | null
  rowsByAgent: Record<string, ComboRow[]>
  mode: 'solo' | 'team'
  teammates: TeammateConfig[]
  /** Time de referência editado, por agente avaliado. Sem entrada: vale a regra do agente (teamRules.ts). */
  benchByAgent: Record<string, BenchSetup>
  /** Ajustes salvos por colega (W-Engine, mindscape, refino e sets), aplicados nos times de referência que não foram editados. */
  teammatePresets: Record<string, TeammatePreset>
  /** Duração da rotação (s) do cenário de referência para a frequência de gatilhos de anomalia entrar no dano; 0 desliga. */
  anomalyRotation: number
  /** Limita os EX Specials pela energia da rotação (energy.ts); desligado, o Regen. de Energia não entra no dano. */
  energyLimit: boolean
  /** Atordoamento pelo Daze (stun.ts): o multiplicador de atordoamento vale só na fração do tempo atordoado. */
  stunModel: boolean
  stunBar: number
  stunWindow: number
  manualBuffs: ManualBuff[]
  enemy: EnemyConfig
  critMode: CritMode
  filters: FilterState
  /** Filtros salvos por agente para não perder a configuração ao trocar quem otimizar. */
  filtersByAgent: Record<string, FilterState>
  setControls: Record<string, number>
  kitControls: Record<string, number>
  setView: (view: View) => void
  setDiscs: (discs: Disc[], wengineByAgent?: Record<string, string>, progressByAgent?: Record<string, AgentProgress>) => void
  /** Adiciona um disco manualmente ao inventário (desequipa o slot anterior do mesmo agente, se houver). */
  addDisc: (disc: Disc) => void
  /** Atualiza um disco existente mantendo a unicidade de slot por agente. */
  updateDisc: (id: string, patch: Partial<Omit<Disc, 'id'>>) => void
  /** Remove um disco do inventário. */
  deleteDisc: (id: string) => void
  /** Desequipa um disco (deixa livre no inventário). */
  unequipDisc: (id: string) => void
  /** Alterna o cadeado (lock) de um disco. */
  toggleLockDisc: (id: string) => void
  /**
   * Equipa estes discos no agente, como no jogo: se o disco estava em outro agente, esse agente recebe o disco que o
   * agente tinha naquele slot (troca); se estava livre, o disco antigo fica livre.
   */
  equipDiscs: (agentKey: string, discIds: string[]) => void
  importProfile: (data: EnkaImport) => void
  setProgress: (agentKey: string, progress: AgentProgress | null) => void
  toggleKit: (key: string) => void
  setCond: (key: string, value: number | string | null) => void
  setAgent: (key: string) => void
  setWengine: (key: string | null) => void
  setRows: (rows: ComboRow[]) => void
  setMode: (mode: 'solo' | 'team') => void
  setTeammates: (teammates: TeammateConfig[], mode?: 'solo' | 'team') => void
  updateTeammate: (i: number, patch: Partial<TeammateConfig>) => void
  updateBenchTeammate: (agentKey: string, i: number, patch: Partial<TeammateConfig>) => void
  resetBenchTeam: (agentKey: string) => void
  /** Esquece os ajustes salvos dos colegas (W-Engine, M, R e sets); os times voltam ao padrão da regra. */
  clearTeammatePresets: () => void
  setAnomalyRotation: (seconds: number) => void
  setEnergyLimit: (on: boolean) => void
  setStunModel: (on: boolean) => void
  setStunBar: (bar: number) => void
  setStunWindow: (seconds: number) => void
  setBenchBangboo: (agentKey: string, patch: Partial<BenchSetup['bangboo']>) => void
  setManualBuffs: (buffs: ManualBuff[]) => void
  setEnemy: (patch: Partial<EnemyConfig>) => void
  setCritMode: (mode: CritMode) => void
  setFilters: (patch: Partial<FilterState>) => void
  resetFilters: () => void
  setSetControl: (id: string, value: number) => void
  setKitControl: (id: string, value: number) => void
}

const initialAgent = AGENT_BY_KEY.Ellen ?? AGENTS[0]

/** Equipa os discos no agente com a troca do jogo (ver AppState.equipDiscs); devolve uma lista nova. */
export function equipDiscs(discs: Disc[], agentKey: string, discIds: string[]): Disc[] {
  const byId = new Map(discs.map((d) => [d.id, d]))
  const loc = new Map(discs.map((d) => [d.id, d.location]))
  for (const id of discIds) {
    const d = byId.get(id)
    if (!d || loc.get(id) === agentKey) continue
    const from = loc.get(id) ?? ''
    // o disco que o agente tinha nesse slot vai para quem cedeu o novo (ou fica livre)
    for (const o of discs) if (o.slotKey === d.slotKey && loc.get(o.id) === agentKey) loc.set(o.id, from)
    loc.set(id, agentKey)
  }
  return discs.map((d) => (loc.get(d.id) === d.location ? d : { ...d, location: loc.get(d.id)! }))
}

/** Disco do inventário de exemplo (o antigo botão "Usar exemplo" ou a amostra dos testes), não de uma conta. */
export const isSampleDisc = (d: Disc) => d.id.startsWith('exemplo_') || d.id.startsWith('amostra_')

/**
 * O UID buscado é de outra conta que a dos dados atuais? Também conta como conta nova quando só há o exemplo (ou nada):
 * nesses casos a importação substitui tudo, em vez de juntar com o que estava salvo.
 */
export function isNewAccount(s: Pick<AppState, 'profile' | 'discs'>, uid: string): boolean {
  if (s.profile) return s.profile.uid !== uid
  return s.discs.every(isSampleDisc)
}

const emptyTeammate = (agentKey: string | null): TeammateConfig => ({
  agentKey,
  wengineKey: agentKey && AGENT_BY_KEY[agentKey] ? defaultWengineFor(AGENT_BY_KEY[agentKey]) : null,
  source: 'manual',
  manual: emptyManualStats(),
  manualFourSet: null,
})

export const applyPresets = (team: TeammateConfig[], presets: Record<string, TeammatePreset>): TeammateConfig[] =>
  team.map((t) => (t.agentKey && presets[t.agentKey] ? { ...t, ...presets[t.agentKey] } : t))

/**
 * Time de referência de um agente: o editado ou, sem edição, o da regra dele com os ajustes salvos de cada colega.
 * Em cache enquanto os ajustes não mudam: o seletor do estado precisa devolver sempre o mesmo objeto.
 */
const ruleSetups = new Map<string, { presets: Record<string, TeammatePreset>; setup: BenchSetup }>()
const NO_PRESETS: Record<string, TeammatePreset> = {}
export const benchFor = (benchByAgent: Record<string, BenchSetup>, agentKey: string, presets: Record<string, TeammatePreset> = NO_PRESETS): BenchSetup => {
  const own = benchByAgent[agentKey]
  if (own) return own
  const hit = ruleSetups.get(agentKey)
  if (hit && hit.presets === presets) return hit.setup
  const setup = { team: applyPresets(ruleTeam(agentKey), presets), bangboo: { name: '', buffs: [] } }
  ruleSetups.set(agentKey, { presets, setup })
  return setup
}

function patchTeammate(list: TeammateConfig[], i: number, patch: Partial<TeammateConfig>, wengineByAgent: Record<string, string>): TeammateConfig[] {
  return list.map((t, j) => {
    if (j !== i) return t
    const next = { ...t, ...patch }
    if (patch.agentKey !== undefined && patch.agentKey !== t.agentKey && patch.wengineKey === undefined) {
      const agent = patch.agentKey ? AGENT_BY_KEY[patch.agentKey] : null
      next.wengineKey = agent ? (wengineByAgent[agent.key] ?? defaultWengineFor(agent)) : null
    }
    return next
  })
}

export const defaultFilters = (): FilterState => ({
  setFour: null,
  setTwo: [],
  mains: {},
  minLevel: 15,
  onlyS: true,
  allowEquippedByOthers: true,
  lockedAgents: [],
  includeNoFour: false,
  constraints: [],
  topK: 10,
  fast: false,
  objective: 'auto',
})

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      view: 'builds',
      discs: [],
      wengineByAgent: {},
      progressByAgent: {},
      profile: null,
      userEdits: { progress: {}, wengine: {} },
      kitDisabled: {},
      condValues: {},
      agentKey: initialAgent.key,
      wengineKey: defaultWengineFor(initialAgent),
      rowsByAgent: { [initialAgent.key]: defaultRows(initialAgent) },
      mode: 'solo',
      teammates: [emptyTeammate('Lycaon'), emptyTeammate('AstraYao')],
      benchByAgent: {},
      teammatePresets: {},
      anomalyRotation: DEFAULT_ANOMALY_ROTATION,
      energyLimit: true,
      stunModel: true,
      stunBar: STUN_BAR_DEFAULT,
      stunWindow: STUN_WINDOW_DEFAULT,
      manualBuffs: [],
      enemy: { def: 953, res: 0, stunned: true, stunMultiplier: 150 },
      critMode: 'avg',
      filters: defaultFilters(),
      filtersByAgent: {},
      setControls: defaultSetControls(),
      kitControls: {},
      setView: (view) => set({ view }),
      addDisc: (disc) =>
        set((s) => {
          const base = disc.location
            ? s.discs.map((d) => (d.location === disc.location && d.slotKey === disc.slotKey ? { ...d, location: '' } : d))
            : s.discs
          return { discs: [...base, disc] }
        }),
      updateDisc: (id, patch) =>
        set((s) => {
          const cur = s.discs.find((d) => d.id === id)
          if (!cur) return {}
          const updated: Disc = { ...cur, ...patch, id }
          return {
            discs: s.discs.map((d) => {
              if (d.id === id) return updated
              if (updated.location && d.location === updated.location && d.slotKey === updated.slotKey) return { ...d, location: '' }
              return d
            }),
          }
        }),
      deleteDisc: (id) => set((s) => ({ discs: s.discs.filter((d) => d.id !== id) })),
      unequipDisc: (id) => set((s) => ({ discs: s.discs.map((d) => (d.id === id ? { ...d, location: '' } : d)) })),
      toggleLockDisc: (id) => set((s) => ({ discs: s.discs.map((d) => (d.id === id ? { ...d, lock: !d.lock } : d)) })),
      equipDiscs: (agentKey, discIds) =>
        set((s) => ({ discs: equipDiscs(s.discs, agentKey, discIds) })),
      setDiscs: (discs, wengineByAgent, progressByAgent) =>
        set((s) => {
          const map = wengineByAgent ?? s.wengineByAgent
          return {
            discs,
            wengineByAgent: map,
            wengineKey: map[s.agentKey] ?? s.wengineKey,
            ...(progressByAgent ? { progressByAgent, profile: null, userEdits: { progress: {}, wengine: {} } } : {}),
          }
        }),
      clearUserEdits: () => set({ userEdits: { progress: {}, wengine: {} } }),
      importProfile: (data) =>
        set((s) => {
          const ids = new Set(data.discs.map((d) => d.id))
          const owners = new Set(data.discs.map((d) => d.location).filter(Boolean))
          const showcase = new Set([...owners, ...data.agents])
          const fresh = isNewAccount(s, data.uid)
          let discs: Disc[]
          let wengineByAgent: Record<string, string>
          let progressByAgent: Record<string, AgentProgress>
          let userEdits = s.userEdits
          if (fresh) {
            // Outra conta (ou o UID depois do exemplo): começa do zero. Nada da conta anterior fica equipado, nem
            // W-Engine, mindscape e refino dela, nem as edições feitas nela.
            discs = data.discs
            wengineByAgent = { ...data.wengineByAgent }
            progressByAgent = { ...data.progressByAgent }
            userEdits = { progress: {}, wengine: {} }
          } else {
            // Mesma conta (ou inventário importado por arquivo, sem UID): os discos do UID substituem os que estavam
            // equipados nos agentes da vitrine (inclusive quem veio sem discos); os outros discos ficam. Discos de exemplo saem.
            const kept = s.discs
              .filter((d) => !ids.has(d.id) && !isSampleDisc(d))
              .map((d) => (d.location && showcase.has(d.location) ? { ...d, location: '' } : d))
            discs = [...kept, ...data.discs]
            // o que o usuário alterou na tela (W-Engine, mindscape/refino) vale mais que o que vem do UID
            const incomingWengine = Object.fromEntries(Object.entries(data.wengineByAgent).filter(([k]) => !s.userEdits.wengine[k]))
            const incomingProgress = Object.fromEntries(Object.entries(data.progressByAgent).filter(([k]) => !s.userEdits.progress[k]))
            wengineByAgent = { ...s.wengineByAgent, ...incomingWengine }
            progressByAgent = { ...s.progressByAgent, ...incomingProgress }
          }
          const first = data.agents.find((k) => owners.has(k)) ?? data.agents[0]
          const agentKey = (fresh || !s.discs.length) && first && AGENT_BY_KEY[first] ? first : s.agentKey
          const agent = AGENT_BY_KEY[agentKey]
          const filtersByAgent = fresh ? {} : { ...s.filtersByAgent, [s.agentKey]: s.filters }
          const filters = agentKey === s.agentKey && !fresh ? s.filters : filtersByAgent[agentKey] ? { ...defaultFilters(), ...filtersByAgent[agentKey] } : defaultFilters()
          return {
            discs,
            wengineByAgent,
            progressByAgent,
            userEdits,
            profile: { uid: data.uid, nickname: data.nickname, profileId: data.profileId, level: data.level, fetchedAt: Date.now(), agents: data.agents, real: { ...(fresh ? {} : s.profile?.real), ...data.realByAgent } },
            agentKey,
            filters,
            filtersByAgent,
            wengineKey: wengineByAgent[agentKey] ?? defaultWengineFor(agent),
            rowsByAgent: s.rowsByAgent[agentKey] ? s.rowsByAgent : { ...s.rowsByAgent, [agentKey]: defaultRows(agent) },
            view: fresh || !s.discs.length ? 'builds' : s.view,
          }
        }),
      setCond: (key, value) =>
        set((s) => {
          const condValues = { ...s.condValues }
          if (value === null) delete condValues[key]
          else condValues[key] = value
          return { condValues }
        }),
      toggleKit: (key) =>
        set((s) => {
          const kitDisabled = { ...s.kitDisabled }
          if (kitDisabled[key]) delete kitDisabled[key]
          else kitDisabled[key] = true
          return { kitDisabled }
        }),
      setProgress: (agentKey, progress) =>
        set((s) => {
          const progressByAgent = { ...s.progressByAgent }
          if (progress) progressByAgent[agentKey] = progress
          else delete progressByAgent[agentKey]
          return { progressByAgent, userEdits: { ...s.userEdits, progress: { ...s.userEdits.progress, [agentKey]: true } } }
        }),
      setAgent: (key) =>
        set((s) => {
          const agent = AGENT_BY_KEY[key]
          if (!agent) return {}
          const filtersByAgent = { ...s.filtersByAgent, [s.agentKey]: s.filters }
          const filters = key === s.agentKey ? s.filters : filtersByAgent[key] ? { ...defaultFilters(), ...filtersByAgent[key] } : defaultFilters()
          return {
            agentKey: key,
            filters,
            filtersByAgent,
            wengineKey: s.wengineByAgent[key] ?? defaultWengineFor(agent),
            rowsByAgent: s.rowsByAgent[key] ? s.rowsByAgent : { ...s.rowsByAgent, [key]: defaultRows(agent) },
          }
        }),
      setWengine: (key) =>
        set((s) => {
          const wengineByAgent = { ...s.wengineByAgent }
          if (key) wengineByAgent[s.agentKey] = key
          else delete wengineByAgent[s.agentKey]
          return { wengineKey: key, wengineByAgent, userEdits: { ...s.userEdits, wengine: { ...s.userEdits.wengine, [s.agentKey]: true } } }
        }),
      setRows: (rows) => set((s) => ({ rowsByAgent: { ...s.rowsByAgent, [s.agentKey]: rows } })),
      setMode: (mode) => set({ mode }),
      setTeammates: (teammates, mode) => set((s) => ({ teammates, mode: mode ?? s.mode })),
      updateTeammate: (i, patch) => set((s) => ({ teammates: patchTeammate(s.teammates, i, patch, s.wengineByAgent) })),
      updateBenchTeammate: (agentKey, i, patch) =>
        set((s) => {
          const cur = benchFor(s.benchByAgent, agentKey, s.teammatePresets)
          let team = patchTeammate(cur.team, i, patch, s.wengineByAgent)
          const before = cur.team[i]
          const after = team[i]
          let teammatePresets = s.teammatePresets
          if (after?.agentKey) {
            if (before?.agentKey !== after.agentKey) {
              // colega trocado: já entra com o que foi salvo dele
              const saved = s.teammatePresets[after.agentKey]
              if (saved) team = team.map((t, j) => (j === i ? { ...t, ...saved, ...Object.fromEntries(Object.entries(patch).filter(([k]) => k !== 'agentKey')) } : t))
            }
            // o que o usuário mexeu neste colega vira o padrão dele nos outros times
            const edited = PRESET_KEYS.filter((k) => k in patch && !(k === 'wengineKey' && patch.agentKey !== undefined && patch.agentKey !== before?.agentKey && patch.wengineKey === undefined))
            if (edited.length) {
              const add = Object.fromEntries(edited.map((k) => [k, patch[k]]))
              teammatePresets = { ...s.teammatePresets, [after.agentKey]: { ...(s.teammatePresets[after.agentKey] ?? {}), ...add } }
            }
          }
          // ajuste só de W-Engine, M, R ou sets de um colega que já está no time: basta o padrão dele; o time continua seguindo a regra
          const onlyPreset = Object.keys(patch).every((k) => (PRESET_KEYS as readonly string[]).includes(k))
          if (onlyPreset && !s.benchByAgent[agentKey] && after?.agentKey) return { teammatePresets }
          return { teammatePresets, benchByAgent: { ...s.benchByAgent, [agentKey]: { ...cur, team } } }
        }),
      clearTeammatePresets: () => set({ teammatePresets: {} }),
      resetBenchTeam: (agentKey) =>
        set((s) => {
          const { [agentKey]: _drop, ...rest } = s.benchByAgent
          void _drop
          return { benchByAgent: rest }
        }),
      setEnergyLimit: (energyLimit) => set({ energyLimit }),
      setStunModel: (stunModel) => set({ stunModel }),
      setStunBar: (stunBar) => set({ stunBar: Math.max(100, Math.min(30000, stunBar || STUN_BAR_DEFAULT)) }),
      setStunWindow: (stunWindow) => set({ stunWindow: Math.max(1, Math.min(30, stunWindow || STUN_WINDOW_DEFAULT)) }),
      setAnomalyRotation: (anomalyRotation) => set({ anomalyRotation: Math.max(0, Math.min(60, anomalyRotation || 0)) }),
      setBenchBangboo: (agentKey, patch) =>
        set((s) => {
          const cur = benchFor(s.benchByAgent, agentKey, s.teammatePresets)
          return { benchByAgent: { ...s.benchByAgent, [agentKey]: { ...cur, bangboo: { ...cur.bangboo, ...patch } } } }
        }),
      setManualBuffs: (manualBuffs) => set({ manualBuffs }),
      setEnemy: (patch) => set((s) => ({ enemy: { ...s.enemy, ...patch } })),
      setCritMode: (critMode) => set({ critMode }),
      setFilters: (patch) =>
        set((s) => {
          const filters = { ...s.filters, ...patch }
          return { filters, filtersByAgent: { ...s.filtersByAgent, [s.agentKey]: filters } }
        }),
      resetFilters: () =>
        set((s) => {
          const filters = defaultFilters()
          return { filters, filtersByAgent: { ...s.filtersByAgent, [s.agentKey]: filters } }
        }),
      setSetControl: (id, value) => set((s) => ({ setControls: { ...s.setControls, [id]: value } })),
      setKitControl: (id, value) => set((s) => ({ kitControls: { ...s.kitControls, [id]: value } })),
    }),
    {
      name: 'otimizador-zzz',
      version: 7,
      // v2: agentes com preset de kit trocam o combo genérico salvo pelo do preset.
      migrate: (persisted, version) => {
        const p = (persisted ?? {}) as Partial<AppState>
        if (version < 3 && p.rowsByAgent) {
          // v3: todo agente ganhou combo com multiplicadores reais; o combo genérico salvo é trocado.
          void AGENT_PRESETS
          const agent = p.agentKey ? AGENT_BY_KEY[p.agentKey] : undefined
          p.rowsByAgent = agent ? { [agent.key]: defaultRows(agent) } : {}
        }
        // v4: da conta só valem mindscape e refino; nível, núcleo e nível do W-Engine passam a ser o máximo.
        if (version < 4 && p.progressByAgent) {
          p.progressByAgent = Object.fromEntries(
            Object.entries(p.progressByAgent).map(([k, v]) => [k, accountProgress(v.mindscape ?? 0, v.wenginePhase ?? 1)]),
          )
        }
        // v5: energia e atordoamento entram no dano por padrão, com a rotação de 30 s e o chefe de Shiyu/Deadly Assault.
        if (version < 5) {
          p.energyLimit = true
          p.stunModel = true
          p.stunBar = STUN_BAR_DEFAULT
          p.stunWindow = STUN_WINDOW_DEFAULT
        }
        // v6: rotação única de 30 s por agente: os combos padrão salvos (contagens antigas) e a duração da rotação de anomalia (20 s) são refeitos.
        if (version < 6) {
          const cur = p.agentKey ? AGENT_BY_KEY[p.agentKey] : undefined
          p.rowsByAgent = cur ? { [cur.key]: defaultRows(cur) } : {}
          p.anomalyRotation = ROTATION_SECONDS
        }
        // v7: filtros salvos por agente (filtersByAgent), preservando o filtro atual do agente selecionado.
        if (version < 7) {
          p.filtersByAgent = p.filtersByAgent ?? (p.agentKey && p.filters ? { [p.agentKey]: { ...defaultFilters(), ...p.filters } } : {})
        }
        return p as AppState
      },
      storage: createJSONStorage(() => localStorage),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<AppState>
        // o inventário de exemplo saiu do site (só a busca por UID traz discos): o que ficou salvo dele é descartado
        const discs = (p.discs ?? current.discs).filter((d) => !isSampleDisc(d))
        // o agente selecionado sempre tem combo (um estado salvo sem combo dele deixava a avaliação sem golpes)
        const agentKey = p.agentKey ?? current.agentKey
        const rows = p.rowsByAgent ?? current.rowsByAgent
        const sel = AGENT_BY_KEY[agentKey]
        const rowsByAgent = rows[agentKey]?.length || !sel ? rows : { ...rows, [agentKey]: defaultRows(sel) }
        return {
          ...current,
          ...p,
          discs,
          rowsByAgent,
          userEdits: { progress: {}, wengine: {}, ...(p.userEdits ?? {}) },
          teammatePresets: p.teammatePresets ?? {},
          filters: { ...defaultFilters(), ...(p.filters ?? {}) },
          filtersByAgent: p.filtersByAgent ?? {},
          setControls: { ...defaultSetControls(), ...(p.setControls ?? {}) },
        }
      },
    },
  ),
)

export function useRows(): ComboRow[] {
  return useStore((s) => s.rowsByAgent[s.agentKey] ?? [])
}
