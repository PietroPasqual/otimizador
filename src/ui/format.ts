import { PERCENT_KEYS, type StatKey } from '../games/zzz/layout'
import { DISC_SETS } from '../games/zzz/sets'

const int = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })
const one = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export const fmtInt = (x: number) => (Number.isFinite(x) ? int.format(x) : '—')
export const fmtPct = (x: number) => (Number.isFinite(x) ? `${one.format(x * 100)}%` : '—')
export const fmtOne = (x: number) => (Number.isFinite(x) ? one.format(x) : '—')

/** Dano em milhares, como no benchmark do Fribbels (ex.: 6.592,3K). */
export const fmtDmg = (x: number) => (Number.isFinite(x) ? (x >= 1000 ? `${one.format(x / 1000)}K` : fmtInt(x)) : '—')

export function fmtStat(key: StatKey, value: number): string {
  return PERCENT_KEYS.has(key) ? fmtPct(value) : fmtOne(value)
}

export function fmtCompact(x: number): string {
  if (!Number.isFinite(x)) return '—'
  if (x >= 1e12) return `${one.format(x / 1e12)} tri`
  if (x >= 1e9) return `${one.format(x / 1e9)} bi`
  if (x >= 1e6) return `${one.format(x / 1e6)} mi`
  if (x >= 1e3) return `${one.format(x / 1e3)} mil`
  return int.format(x)
}

export function fmtDuration(ms: number): string {
  if (ms < 1000) return `${Math.round(ms)} ms`
  return `${one.format(ms / 1000)} s`
}

const PALETTE = [
  '#FFD447',
  '#FF7A59',
  '#5FD3F3',
  '#B892FF',
  '#7BE495',
  '#FF5FA2',
  '#F2A541',
  '#4FB0FF',
  '#E8E37A',
  '#9EE6D0',
  '#FF9EC4',
  '#C6A0F6',
  '#86C5FF',
  '#F7B27A',
  '#A9E34B',
]

export const SET_COLOR: Record<string, string> = Object.fromEntries(DISC_SETS.map((s, i) => [s.key, PALETTE[i % PALETTE.length]]))

function makeAbbrevs(): Record<string, string> {
  const out: Record<string, string> = {}
  const used = new Set<string>()
  for (const s of DISC_SETS) {
    const words = s.name.replace(/[^A-Za-z ]/g, ' ').split(/\s+/).filter((w) => w && w.toLowerCase() !== 'of' && w.toLowerCase() !== 'the' && w.toLowerCase() !== 'from' && w.toLowerCase() !== 'in')
    const candidates = [
      (words[0]?.[0] ?? '') + (words[1]?.[0] ?? words[0]?.[1] ?? ''),
      (words[0]?.slice(0, 2) ?? '') + (words[1]?.[0] ?? ''),
      words[0]?.slice(0, 3) ?? s.key.slice(0, 3),
    ]
    const pick = candidates.find((c) => c && !used.has(c.toUpperCase())) ?? s.key.slice(0, 3)
    used.add(pick.toUpperCase())
    out[s.key] = pick.charAt(0).toUpperCase() + pick.slice(1)
  }
  return out
}

export const SET_ABBR = makeAbbrevs()

export const ATTRIBUTE_COLOR: Record<string, string> = {
  physical: '#F4C542',
  fire: '#FF6B4A',
  ice: '#8FDDF5',
  electric: '#5C9DFF',
  ether: '#FF5FA2',
  wind: '#6FE0A0',
  lumiflux: '#F5E6A8',
}
