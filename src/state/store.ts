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

/** Duração padrão da rotação do cenário de referência (s): suposição do projeto, ajustável no painel de anomalia. */
export const DEFAULT_ANOMALY_ROTATION = 20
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
  includeNoFour: boolean
  constraints: MinConstraint[]
  topK: number
  fast: boolean
}

export type View = 'builds' | 'optimizer'

export interface ImportedProfile {
  uid: string
  nickname: string
  fetchedAt: number
  agents: string[]
}

/** Time do cenário de referência de um agente: colegas com stats fixos e o Bangboo (bônus digitados, sem dados no Zenless Optimizer). */
export interface BenchSetup {
  team: TeammateConfig[]
  bangboo: { name: string; buffs: ManualBuff[] }
}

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
  /** Duração da rotação (s) do cenário de referência para a frequência de gatilhos de anomalia entrar no dano; 0 desliga. */
  anomalyRotation: number
  manualBuffs: ManualBuff[]
  enemy: EnemyConfig
  critMode: CritMode
  filters: FilterState
  setControls: Record<string, number>
  kitControls: Record<string, number>
  setView: (view: View) => void
  setDiscs: (discs: Disc[], wengineByAgent?: Record<string, string>, progressByAgent?: Record<string, AgentProgress>) => void
  importProfile: (data: EnkaImport) => void
  setProgress: (agentKey: string, progress: AgentProgress | null) => void
  toggleKit: (key: string) => void
  setCond: (key: string, value: number | string | null) => void
  setAgent: (key: string) => void
  setWengine: (key: string | null) => void
  setRows: (rows: ComboRow[]) => void
  setMode: (mode: 'solo' | 'team') => void
  updateTeammate: (i: number, patch: Partial<TeammateConfig>) => void
  updateBenchTeammate: (agentKey: string, i: number, patch: Partial<TeammateConfig>) => void
  resetBenchTeam: (agentKey: string) => void
  setAnomalyRotation: (seconds: number) => void
  setBenchBangboo: (agentKey: string, patch: Partial<BenchSetup['bangboo']>) => void
  setManualBuffs: (buffs: ManualBuff[]) => void
  setEnemy: (patch: Partial<EnemyConfig>) => void
  setCritMode: (mode: CritMode) => void
  setFilters: (patch: Partial<FilterState>) => void
  setSetControl: (id: string, value: number) => void
  setKitControl: (id: string, value: number) => void
}

const initialAgent = AGENT_BY_KEY.Ellen ?? AGENTS[0]

const emptyTeammate = (agentKey: string | null): TeammateConfig => ({
  agentKey,
  wengineKey: agentKey && AGENT_BY_KEY[agentKey] ? defaultWengineFor(AGENT_BY_KEY[agentKey]) : null,
  source: 'manual',
  manual: emptyManualStats(),
  manualFourSet: null,
})

/** Time de referência de um agente: o editado ou, sem edição, o da regra dele. */
const ruleSetups = new Map<string, BenchSetup>()
export const benchFor = (benchByAgent: Record<string, BenchSetup>, agentKey: string): BenchSetup => {
  const own = benchByAgent[agentKey]
  if (own) return own
  // em cache: o seletor do estado precisa devolver sempre o mesmo objeto enquanto nada muda
  let rule = ruleSetups.get(agentKey)
  if (!rule) {
    rule = { team: ruleTeam(agentKey), bangboo: { name: '', buffs: [] } }
    ruleSetups.set(agentKey, rule)
  }
  return rule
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
  includeNoFour: false,
  constraints: [],
  topK: 10,
  fast: false,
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
      anomalyRotation: DEFAULT_ANOMALY_ROTATION,
      manualBuffs: [],
      enemy: { def: 953, res: 0, stunned: false, stunMultiplier: 150 },
      critMode: 'avg',
      filters: defaultFilters(),
      setControls: defaultSetControls(),
      kitControls: {},
      setView: (view) => set({ view }),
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
          // Os discos do UID substituem os que já estavam equipados nesses agentes; os outros discos ficam.
          const ids = new Set(data.discs.map((d) => d.id))
          const owners = new Set(data.discs.map((d) => d.location))
          const kept = s.discs.filter((d) => !ids.has(d.id)).map((d) => (owners.has(d.location) ? { ...d, location: '' } : d))
          // o que o usuário alterou na tela (W-Engine, mindscape/refino) vale mais que o que vem do UID
          const incomingWengine = Object.fromEntries(Object.entries(data.wengineByAgent).filter(([k]) => !s.userEdits.wengine[k]))
          const incomingProgress = Object.fromEntries(Object.entries(data.progressByAgent).filter(([k]) => !s.userEdits.progress[k]))
          const wengineByAgent = { ...s.wengineByAgent, ...incomingWengine }
          const first = data.agents.find((k) => owners.has(k)) ?? data.agents[0]
          const agentKey = first && AGENT_BY_KEY[first] ? first : s.agentKey
          const agent = AGENT_BY_KEY[agentKey]
          return {
            discs: [...kept, ...data.discs],
            wengineByAgent,
            progressByAgent: { ...s.progressByAgent, ...incomingProgress },
            profile: { uid: data.uid, nickname: data.nickname, fetchedAt: Date.now(), agents: data.agents },
            agentKey,
            wengineKey: wengineByAgent[agentKey] ?? defaultWengineFor(agent),
            rowsByAgent: s.rowsByAgent[agentKey] ? s.rowsByAgent : { ...s.rowsByAgent, [agentKey]: defaultRows(agent) },
            view: 'builds',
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
          return {
            agentKey: key,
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
      updateTeammate: (i, patch) => set((s) => ({ teammates: patchTeammate(s.teammates, i, patch, s.wengineByAgent) })),
      updateBenchTeammate: (agentKey, i, patch) =>
        set((s) => {
          const cur = benchFor(s.benchByAgent, agentKey)
          return { benchByAgent: { ...s.benchByAgent, [agentKey]: { ...cur, team: patchTeammate(cur.team, i, patch, s.wengineByAgent) } } }
        }),
      resetBenchTeam: (agentKey) =>
        set((s) => {
          const { [agentKey]: _drop, ...rest } = s.benchByAgent
          void _drop
          return { benchByAgent: rest }
        }),
      setAnomalyRotation: (anomalyRotation) => set({ anomalyRotation: Math.max(0, Math.min(60, anomalyRotation || 0)) }),
      setBenchBangboo: (agentKey, patch) =>
        set((s) => {
          const cur = benchFor(s.benchByAgent, agentKey)
          return { benchByAgent: { ...s.benchByAgent, [agentKey]: { ...cur, bangboo: { ...cur.bangboo, ...patch } } } }
        }),
      setManualBuffs: (manualBuffs) => set({ manualBuffs }),
      setEnemy: (patch) => set((s) => ({ enemy: { ...s.enemy, ...patch } })),
      setCritMode: (critMode) => set({ critMode }),
      setFilters: (patch) => set((s) => ({ filters: { ...s.filters, ...patch } })),
      setSetControl: (id, value) => set((s) => ({ setControls: { ...s.setControls, [id]: value } })),
      setKitControl: (id, value) => set((s) => ({ kitControls: { ...s.kitControls, [id]: value } })),
    }),
    {
      name: 'otimizador-zzz',
      version: 4,
      // v2: agentes com preset de kit trocam o combo genérico salvo pelo do preset.
      migrate: (persisted, version) => {
        const p = (persisted ?? {}) as Partial<AppState>
        // v4: da conta só valem mindscape e refino; nível, núcleo e nível do W-Engine passam a ser o máximo.
        if (version < 4 && p.progressByAgent) {
          p.progressByAgent = Object.fromEntries(
            Object.entries(p.progressByAgent).map(([k, v]) => [k, accountProgress(v.mindscape ?? 0, v.wenginePhase ?? 1)]),
          )
        }
        if (version < 3 && p.rowsByAgent) {
          // v3: todo agente ganhou combo com multiplicadores reais; o combo genérico salvo é trocado.
          const rowsByAgent: AppState['rowsByAgent'] = {}
          void AGENT_PRESETS
          const agent = p.agentKey ? AGENT_BY_KEY[p.agentKey] : undefined
          if (agent && !rowsByAgent[agent.key]) rowsByAgent[agent.key] = defaultRows(agent)
          return { ...p, rowsByAgent } as AppState
        }
        return p as AppState
      },
      storage: createJSONStorage(() => localStorage),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<AppState>
        return {
          ...current,
          ...p,
          userEdits: { progress: {}, wengine: {}, ...(p.userEdits ?? {}) },
          filters: { ...defaultFilters(), ...(p.filters ?? {}) },
          setControls: { ...defaultSetControls(), ...(p.setControls ?? {}) },
        }
      },
    },
  ),
)

export function useRows(): ComboRow[] {
  return useStore((s) => s.rowsByAgent[s.agentKey] ?? [])
}
