import { readFileSync, writeFileSync } from 'node:fs'
import { it } from 'vitest'
import { evaluateAgent } from '../src/app/evaluate'
import { MAX_PROGRESS } from '../src/games/zzz/level'
import { useStore } from '../src/state/store'
import type { Disc, DiscMainKey, DiscSubKey } from '../src/games/zzz/types'

const FILE = process.env.REAL12 ?? 'real12.json'
const AG: Record<string, string> = { 'Ye Shunguang': 'YeShunguang', 'Jane Doe': 'Jane', 'Hoshimi Miyabi': 'Miyabi', 'Remielle Dan': 'Remielle', 'Velina Airgid': 'Velina', 'Phoenix Reffaella': 'Phoenix', Yixuan: 'Yixuan', Trigger: 'Trigger', 'Nangong Yu': 'NangongYu', Roxy: 'Roxy', Sunna: 'Sunna', 'Caesar King': 'Caesar', Zhao: 'Zhao', 'Evelyn Chevalier': 'Evelyn', 'Alice Thymefield': 'Alice', 'Astra Yao': 'AstraYao' }
const WE: Record<string, string> = { 'The Brimstone': 'TheBrimstone', 'Sharpened Stinger': 'SharpenedStinger', 'Hailstorm Shrine': 'HailstormShrine', 'Ode of Resurrected Wings': 'OdeOfResurrectedWings', 'Boisterous Echoes': 'BoisterousEchoes', 'Electro-Lip Gloss': 'ElectroLipGloss', 'Qingming Birdcage': 'QingmingBirdcage', 'Heartstring Nocturne': 'HeartstringNocturne', 'Bashful Demon': 'BashfulDemon', 'Spectral Gaze': 'SpectralGaze', 'Neon Fantasies': 'NeonFantasies', 'Hellfire Gears': 'HellfireGears', Thoughtbop: 'Thoughtbop', 'Tusks of Fury': 'TusksOfFury', 'Original Transmorpher': 'OriginalTransmorpher' }
const SET: Record<string, string> = { 'Canção das Ondas': 'BranchBladeSong', 'Branch & Blade Song': 'BranchBladeSong', 'Fanged Metal': 'FangedMetal', 'Freedom Blues': 'FreedomBlues', 'Woodpecker Electro': 'WoodpeckerElectro', 'Feathered Fate': 'FeatheredFate', 'Swing Jazz': 'SwingJazz', 'Wuthering Salon': 'WutheringSalon', "Phaethon's Melody": 'PhaethonsMelody', 'Yunkui Tales': 'YunkuiTales', 'Astral Voice': 'AstralVoice', 'King of the Summit': 'KingOfTheSummit', 'Moonlight Lullaby': 'MoonlightLullaby', 'Proto Punk': 'ProtoPunk', 'Shockstar Disco': 'ShockstarDisco', 'Bunny in Wonderland': 'BunnyInWonderland' }
const SUB: Record<string, DiscSubKey> = { 'CRIT Rate': 'crit_', 'CRIT DMG': 'crit_dmg_', 'ATK%': 'atk_', ATK: 'atk', 'HP%': 'hp_', HP: 'hp', PEN: 'pen', 'Anomaly Proficiency': 'anomProf' }
function mainKey(slot: number, m: string): DiscMainKey {
  if (slot === 1) return 'hp'
  if (slot === 2) return 'atk'
  if (slot === 3) return 'def'
  if (m.startsWith('CRIT Rate')) return 'crit_'
  if (m.startsWith('CRIT DMG')) return 'crit_dmg_'
  if (m.startsWith('Anomaly Proficiency')) return 'anomProf'
  if (m.startsWith('Anomaly Mastery')) return 'anomMas_'
  if (m.startsWith('Energy Regen')) return 'enerRegen_'
  if (m.startsWith('Impact')) return 'impact_'
  if (m.startsWith('PEN Ratio')) return 'pen_'
  if (m.startsWith('ATK')) return 'atk_'
  if (m.startsWith('HP')) return 'hp_'
  for (const [p, k] of [['Physical', 'physical_dmg_'], ['Fire', 'fire_dmg_'], ['Ice', 'ice_dmg_'], ['Wind', 'wind_dmg_'], ['Ether', 'ether_dmg_'], ['Electric', 'electric_dmg_']] as const) if (m.startsWith(p)) return k
  throw new Error('main ' + m)
}

it('avalia as 12 builds reais', () => {
  const data = JSON.parse(readFileSync(FILE, 'utf8'))
  const out: unknown[] = []
  for (const b of data.builds) {
    const key = AG[b.agent]
    const sets: string[] = [SET[b.sets.fourPiece], SET[b.sets.twoPiece]]
    // 4 peças do set de 4; as 2 restantes do de 2 (se for o mesmo set, tudo nele)
    const four = sets[0]
    const two = sets[1] === four ? four : sets[1]
    const discs: Disc[] = b.discs.map((d: any, i: number) => ({
      id: `${b.uid ?? b.tag}_${key}_${d.slot}`,
      setKey: i < 4 ? four : two,
      slotKey: String(d.slot) as Disc['slotKey'],
      level: 15,
      rarity: 'S',
      mainStatKey: mainKey(d.slot, d.main),
      substats: d.substats.map((s: any) => ({ key: SUB[s.stat], upgrades: s.rolls })),
      location: key,
    }))
    const st = useStore.getState()
    const state = {
      ...st,
      discs,
      wengineByAgent: { ...st.wengineByAgent, [key]: WE[b.wEngine.name] },
      progressByAgent: { ...st.progressByAgent, [key]: { ...MAX_PROGRESS, mindscape: b.mindscape, wenginePhase: b.wEngine.phase } },
      energyLimit: true,
      stunModel: true,
    }
    const ev = evaluateAgent(state, key)
    if (ev.error || !ev.score) { out.push({ build: `${b.agent} M${b.mindscape} ${b.uid}`, error: ev.error }); continue }
    const sc = ev.score
    out.push({
      build: `${b.agent} M${b.mindscape} (${(b.uid ?? b.tag).slice(-4)})`,
      spec: b.specialty,
      rolls: b.usefulRollsSummary.primaryTotal,
      team: ev.teamValue && { carry: ev.teamValue.carryName, ofBench: +(100 * ev.teamValue.ofBench).toFixed(1), gain: +(100 * ev.teamValue.gainPlayer).toFixed(1) },
      erPainel: ev.initial && +ev.initial.enerRegen.toFixed(2), impactoPainel: ev.initial && Math.round(ev.initial.impact),
      nota: +(100 * (ev.composite?.overall ?? 0)).toFixed(1),
      grade: ev.composite?.grade,
      dano: +(100 * sc.normalized).toFixed(1),
      ofBench: +(100 * sc.ofBenchmark).toFixed(1),
      ofPerfect: +(100 * sc.ofPerfect).toFixed(1),
      axes: Object.fromEntries((ev.composite?.axes ?? []).map((a) => [a.key, +(100 * a.value).toFixed(1)])),
      usefulRolls: sc.usefulRolls,
      finalCrit: ev.detail ? +(ev.detail.finals[6] * 100).toFixed(1) : null,
      benchRolls: Object.fromEntries(Object.entries(sc.benchmark.rolls).map(([k, v]) => [k, +(v as number).toFixed(1)])),
      perfRolls: Object.fromEntries(Object.entries(sc.perfect.rolls).map(([k, v]) => [k, +(v as number).toFixed(1)])),
      benchMains: sc.benchmark.mains, benchSets: sc.benchmark.sets,
      w: Object.fromEntries(Object.entries(sc.weights).map(([k, v]) => [k, +(v as number).toFixed(3)])),
      painel: ev.initial && { atk: Math.round(ev.initial.atk), crit: +(ev.initial.crit_ * 100).toFixed(1), critDmg: +(ev.initial.crit_dmg_ * 100).toFixed(1), ap: Math.round(ev.initial.anomProf) },
      real: b.stats && { atk: b.stats.atk, crit: b.stats.critRate, critDmg: b.stats.critDmg, ap: b.stats.anomalyProficiency },
      valor: { build: Math.round(sc.value), bench: Math.round(sc.benchmark.value), perfect: Math.round(sc.perfect.value), base: Math.round(sc.baseline) },
    })
  }
  writeFileSync(process.env.REAL12_OUT ?? 'real12-out.json', JSON.stringify(out, null, 1))
  for (const o of out as any[]) console.log(JSON.stringify(o))
}, 3600000)
