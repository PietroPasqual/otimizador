import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { AGENT_BY_KEY, AGENTS, defaultWengineFor } from '../games/zzz/data'
import { defaultRows } from '../games/zzz/defaults'
import type { StatKey } from '../games/zzz/layout'
import { defaultSetControls } from '../games/zzz/sets'
import { emptyManualStats, type TeammateConfig } from '../games/zzz/team'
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

export interface AppState {
  view: View
  discs: Disc[]
  wengineByAgent: Record<string, string>
  agentKey: string
  wengineKey: string | null
  rowsByAgent: Record<string, ComboRow[]>
  mode: 'solo' | 'team'
  teammates: TeammateConfig[]
  manualBuffs: ManualBuff[]
  enemy: EnemyConfig
  critMode: CritMode
  filters: FilterState
  setControls: Record<string, number>
  kitControls: Record<string, number>
  setView: (view: View) => void
  setDiscs: (discs: Disc[], wengineByAgent?: Record<string, string>) => void
  setAgent: (key: string) => void
  setWengine: (key: string | null) => void
  setRows: (rows: ComboRow[]) => void
  setMode: (mode: 'solo' | 'team') => void
  updateTeammate: (i: number, patch: Partial<TeammateConfig>) => void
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
      agentKey: initialAgent.key,
      wengineKey: defaultWengineFor(initialAgent),
      rowsByAgent: { [initialAgent.key]: defaultRows(initialAgent) },
      mode: 'solo',
      teammates: [emptyTeammate('Lycaon'), emptyTeammate('AstraYao')],
      manualBuffs: [],
      enemy: { def: 953, res: 0, stunned: false, stunMultiplier: 150 },
      critMode: 'avg',
      filters: defaultFilters(),
      setControls: defaultSetControls(),
      kitControls: {},
      setView: (view) => set({ view }),
      setDiscs: (discs, wengineByAgent) =>
        set((s) => {
          const map = wengineByAgent ?? s.wengineByAgent
          return { discs, wengineByAgent: map, wengineKey: map[s.agentKey] ?? s.wengineKey }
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
          return { wengineKey: key, wengineByAgent }
        }),
      setRows: (rows) => set((s) => ({ rowsByAgent: { ...s.rowsByAgent, [s.agentKey]: rows } })),
      setMode: (mode) => set({ mode }),
      updateTeammate: (i, patch) =>
        set((s) => {
          const teammates = s.teammates.map((t, j) => {
            if (j !== i) return t
            const next = { ...t, ...patch }
            if (patch.agentKey !== undefined && patch.agentKey !== t.agentKey && patch.wengineKey === undefined) {
              const agent = patch.agentKey ? AGENT_BY_KEY[patch.agentKey] : null
              next.wengineKey = agent ? s.wengineByAgent[agent.key] ?? defaultWengineFor(agent) : null
            }
            return next
          })
          return { teammates }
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
      version: 1,
      storage: createJSONStorage(() => localStorage),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<AppState>
        return {
          ...current,
          ...p,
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
