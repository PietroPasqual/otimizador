import { describe, expect, it } from 'vitest'
import { aftershockRowsOf } from '../games/zzz/aftershock'
import { AGENT_BY_KEY } from '../games/zzz/data'
import { sampleDiscs } from '../games/zzz/sample'
import { useStore } from '../state/store'
import { evaluateAgent } from './evaluate'
import { teamValue } from './teamValue'

const base = () => useStore.getState()
const discsOf = (agent: string, mutate?: (d: ReturnType<typeof sampleDiscs>[number]) => ReturnType<typeof sampleDiscs>[number]) =>
  sampleDiscs(60, 7)
    .slice(0, 6)
    .map((d) => ({ ...d, location: agent }))
    .map((d) => (mutate ? mutate(d) : d))

describe('valor no time (suporte, atordoamento e defesa)', () => {
  it('Astra Yao: o atacante de referência ganha dano com ela, e a build de benchmark dá mais que a da amostra', () => {
    const discs = discsOf('AstraYao')
    const tv = teamValue({ ...base(), discs }, 'AstraYao', discs)!
    expect(tv).toBeTruthy()
    expect(['attack', 'anomaly', 'rupture']).toContain(AGENT_BY_KEY[tv.carryKey].specialty)
    expect(tv.none).toBeGreaterThan(0)
    expect(tv.player).toBeGreaterThan(tv.none)
    expect(tv.bench).toBeGreaterThan(tv.player)
    expect(tv.gainPlayer).toBeCloseTo(tv.player / tv.none - 1, 9)
    expect(tv.ofBench).toBeCloseTo((tv.player - tv.none) / (tv.bench - tv.none), 9)
    expect(tv.buffs.length).toBeGreaterThan(0)
  })

  it('a build do suporte muda o ganho: sem ATK a Astra Yao dá menos ATK de time (o buff é 35% do ATK inicial dela, até 1.200)', () => {
    const build = (main: 'atk_' | 'hp_') =>
      discsOf('AstraYao', (d) =>
        d.slotKey === '4' || d.slotKey === '5' || d.slotKey === '6'
          ? { ...d, mainStatKey: main, substats: d.substats.filter((s) => s.key !== (main as string) && (main === 'atk_' || (s.key !== 'atk_' && s.key !== 'atk'))) }
          : { ...d, substats: d.substats.filter((s) => main === 'atk_' || (s.key !== 'atk_' && s.key !== 'atk')) },
      )
    const a = build('atk_')
    const h = build('hp_')
    const tvAtk = teamValue({ ...base(), discs: a }, 'AstraYao', a)!
    const tvHp = teamValue({ ...base(), discs: h }, 'AstraYao', h)!
    expect(tvAtk.playerStats.atkInitial).toBeGreaterThan(tvHp.playerStats.atkInitial)
    expect(tvAtk.player).toBeGreaterThan(tvHp.player)
  })

  it('buffs fixos (Lycaon): a build não muda o valor no time', () => {
    // mesma peça de set, com e sem substats: os buffs fixos do kit dão o mesmo valor (o 4p de time do benchmark, como o Astral Voice, é outra coisa)
    const discs = discsOf('Lycaon')
    const bare = discsOf('Lycaon', (d) => ({ ...d, substats: [] }))
    const tv = teamValue({ ...base(), discs }, 'Lycaon', discs)!
    const tvBare = teamValue({ ...base(), discs: bare }, 'Lycaon', bare)!
    expect(tv).toBeTruthy()
    expect(Math.abs(tv.player - tvBare.player) / tvBare.player).toBeLessThan(0.005)
  })

  it('só agentes de suporte, atordoamento e defesa, e só com discos equipados', () => {
    const ellen = discsOf('Ellen')
    expect(teamValue({ ...base(), discs: ellen }, 'Ellen', ellen)).toBeNull() // atacante
    expect(teamValue({ ...base(), discs: [] }, 'AstraYao', [])).toBeNull()
  })

  it('entra na avaliação do agente (evaluateAgent) e não nos agentes de dano', () => {
    const discs = discsOf('Soukaku')
    expect(evaluateAgent({ ...base(), discs }, 'Soukaku').teamValue).toBeTruthy()
    const jane = discsOf('Jane')
    expect(evaluateAgent({ ...base(), discs: jane }, 'Jane').teamValue).toBeNull()
  })

  describe('Aftershock fora de campo (Trigger, Pulchra, Ju Fufu)', () => {
    const subs = (agent: string, withSubs: boolean) =>
      discsOf(agent, (d) => ({ ...d, substats: withSubs ? [{ key: 'atk_', upgrades: 4 }, { key: 'crit_', upgrades: 3 }, { key: 'crit_dmg_', upgrades: 3 }] : [] }))
    const tvOf = (agent: string, withSubs: boolean) => {
      const discs = subs(agent, withSubs)
      return teamValue({ ...base(), discs }, agent, discs)!
    }

    it('só as linhas de Aftershock do aftershock.json entram (o combo on-field não se repete)', () => {
      for (const a of ['Trigger', 'Pulchra', 'JuFufu']) {
        const rows = aftershockRowsOf(a, () => 'x')
        expect(rows.length, a).toBeGreaterThan(0)
        expect(rows.every((r) => r.aftershock && r.label.startsWith('Aftershock:')), a).toBe(true)
      }
      expect(aftershockRowsOf('AstraYao', () => 'x')).toEqual([])
    })

    it('soma o dano de Aftershock do agente nas duas pontas: player e bench incluem o offField', () => {
      for (const a of ['Trigger', 'Pulchra', 'JuFufu']) {
        const t = tvOf(a, true)
        expect(t.offField, a).toBeTruthy()
        expect(t.player, a).toBeGreaterThan(t.none + t.offField!.player)
        expect(t.bench, a).toBeGreaterThan(t.none + t.offField!.bench)
        expect(t.ofBench, a).toBeCloseTo((t.player - t.none) / (t.bench - t.none), 9)
      }
    })

    it('a build muda o Aftershock do agente (ATK e Crít. contam) e o benchmark é o mesmo para qualquer build', () => {
      for (const a of ['Trigger', 'Pulchra', 'JuFufu']) {
        const strong = tvOf(a, true)
        const bare = tvOf(a, false)
        expect(strong.offField!.player, a).toBeGreaterThan(bare.offField!.player * 1.5)
        expect(strong.offField!.bench, a).toBeCloseTo(bare.offField!.bench, 6)
        expect(strong.ofBench, a).toBeGreaterThan(bare.ofBench)
      }
    })

    it('suporte puro e agente sem Aftershock ficam como antes: offField nulo', () => {
      for (const a of ['AstraYao', 'Soukaku', 'NangongYu']) expect(tvOf(a, true).offField, a).toBeNull()
    })
  })
})
