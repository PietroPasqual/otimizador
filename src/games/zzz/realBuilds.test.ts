import { describe, expect, it } from 'vitest'
import { teamValue } from '../../app/teamValue'
import { useStore } from '../../state/store'
import { F } from './calc'
import real12 from './fixtures/real12.json'
import ref6 from './fixtures/ref6.json'
import { AGENT_KEYS, discsOf, evaluateReal, WENGINE_KEYS, type RealBuild } from './realBuilds'

const REAL = real12.builds as unknown as RealBuild[]
const REF = ref6.builds as unknown as RealBuild[]
const find = (list: RealBuild[], agent: string, uid?: string, m?: number) => list.find((b) => b.agent === agent && (!uid || b.uid === uid) && (m === undefined || b.mindscape === m))!
const nota = (b: RealBuild, over?: Parameters<typeof evaluateReal>[1]) => 100 * evaluateReal(b, over).composite!.overall

describe('builds reais dos UIDs (calibração Anomalia vs. Atacante)', () => {
  it('a importação reproduz o painel do Enka (Taxa e Dano Crítico)', () => {
    for (const b of REAL as any[]) {
      // a Miyabi M1 tem outra Taxa Crít. no painel (bônus de set que o JSON não traz)
      if (b.agent === 'Hoshimi Miyabi' && b.mindscape === 1) continue
      const ev = evaluateReal(b)
      expect(ev.error, b.agent).toBeNull()
      expect(ev.initial!.crit_ * 100, b.agent).toBeCloseTo(b.stats.critRate, 0)
      expect(ev.initial!.crit_dmg_ * 100, b.agent).toBeCloseTo(b.stats.critDmg, 0)
    }
  })

  it('par-âncora Alice x Evelyn (29 rolls): mesma faixa, com a diferença explicada pelas mains', () => {
    const alice = nota(find(REAL, 'Alice Thymefield'))
    const evelyn = nota(find(REAL, 'Evelyn Chevalier'))
    // medido em 14/11/2026: 125,1 x 112,3 (12,8 pontos), com o 4p Astral Voice de dois colegas do time de referência somado em dobro. Sem a dupla contagem
    // (efeitos de mesmo nome não acumulam): 125,1 x 116,5 (8,6 pontos), e a main PEN Ratio (116,0) deixa de render mais que Dano de Fogo na main 5.
    expect(Math.abs(alice - evelyn)).toBeLessThanOrEqual(15)
    const evelynBenchMain = nota(find(REAL, 'Evelyn Chevalier'), { main: { 5: 'PEN Ratio 24.0%' } })
    expect(Math.abs(evelynBenchMain - evelyn)).toBeLessThan(1.5)
    expect(Math.abs(alice - evelynBenchMain)).toBeLessThanOrEqual(10)
  })

  it('a Miyabi M6 (41 rolls) fica no topo da amostra', () => {
    const top = nota(find(REAL, 'Hoshimi Miyabi', undefined, 6))
    for (const b of REAL) if (!(b.agent === 'Hoshimi Miyabi' && b.mindscape === 6)) expect(nota(b), b.agent).toBeLessThan(top)
  })

  it('as mains fora do benchmark explicam a Ye Shunguang abaixo da Jane: com as mains do benchmark ela sobe', () => {
    for (const uid of ['1000072827', '1000125532']) {
      const ye = find(REAL, 'Ye Shunguang', uid)
      const mains = { 4: 'CRIT DMG 48.0%', 5: 'PEN Ratio 24.0%', 6: 'ATK 30.0%' }
      expect(nota(ye, { main: mains }), uid).toBeGreaterThan(nota(ye) + 3)
    }
  })
})

describe('builds de referência de Stunner, Suporte e Defesa', () => {
  it('Trigger, Roxy, Sunna e Nangong Yu ficam perto do benchmark (95 a 105)', () => {
    for (const a of ['Trigger', 'Roxy', 'Sunna', 'Nangong Yu']) {
      const n = nota(find(REF, a))
      expect(n, a).toBeGreaterThan(95)
      expect(n, a).toBeLessThan(105)
    }
  })

  it('Trigger (Aftershock fora de campo no Valor no time): a build de referência segue em ~100% e o Aftershock entra dos dois lados', () => {
    const ev = evaluateReal(find(REF, 'Trigger'))
    const tv = ev.teamValue!
    expect(tv.offField).toBeTruthy()
    expect(tv.offField!.player / tv.offField!.bench).toBeGreaterThan(0.95)
    expect(tv.offField!.player / tv.offField!.bench).toBeLessThan(1.05)
    expect(tv.ofBench).toBeGreaterThan(0.97)
    expect(tv.ofBench).toBeLessThan(1.03)
    expect(100 * ev.composite!.overall).toBeGreaterThan(99)
    expect(100 * ev.composite!.overall).toBeLessThan(103)
  })

  it('Caesar com 4p Proto Punk (buff de time) fica perto da mesma build com Astral Voice', () => {
    const st = useStore.getState()
    const b = find(REF, 'Caesar King')
    const state = { ...st, wengineByAgent: { ...st.wengineByAgent, Caesar: WENGINE_KEYS[b.wEngine.name] } }
    const pp = teamValue(state, 'Caesar', discsOf(b))!
    const av = teamValue(state, 'Caesar', discsOf({ ...b, sets: { fourPiece: 'Astral Voice', twoPiece: b.sets.twoPiece } }))!
    expect(pp.ofBench).toBeGreaterThan(0.9)
    expect(av.ofBench).toBeGreaterThan(0.9)
    // o time de referência já tem Astral Voice (Astra Yao) e o efeito de mesmo nome não acumula: com Astral Voice o 4p da Caesar não rende e o do benchmark
    // também não (1,00); com Proto Punk o bônus soma, então ela passa do benchmark (medido 1,156; antes da correção, com o Astral Voice em dobro, 0,925)
    expect(pp.ofBench).toBeGreaterThan(av.ofBench)
    expect(pp.ofBench).toBeLessThan(1.3)
  })

  it('Nangong Yu: cada ponto de Maestria inicial acima de 110 dá +1 de Impacto', () => {
    const ev = evaluateReal(find(REF, 'Nangong Yu'))
    const extra = Math.max(0, ev.initial!.anomMas - 110)
    expect(extra).toBeGreaterThan(0)
    const impactGain = ev.detail!.finals[F.impact] - ev.initial!.impact
    expect(impactGain).toBeGreaterThanOrEqual(extra - 1)
  })
})

it('as chaves dos agentes das fixtures existem', () => {
  for (const b of [...REAL, ...REF]) expect(AGENT_KEYS[b.agent], b.agent).toBeTruthy()
})
