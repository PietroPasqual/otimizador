import { writeFileSync } from 'node:fs'
import { it } from 'vitest'
import { AGENTS, WENGINE_BY_KEY, defaultWengineFor } from '../src/games/zzz/data'
import { defaultRows } from '../src/games/zzz/defaults'
import { EXTRA, energyProfile } from '../src/games/zzz/energy'
import { AGENT_PRESETS, GENERATED_AGENTS, guiaFor, guideTeams, hasGeneratedKit, recommendedFor } from '../src/games/zzz/kit'
import { prydwenEntry } from '../src/games/zzz/prydwenScore'
import { roleOf, rotationFor } from '../src/games/zzz/rotation'
import { dazeProfile } from '../src/games/zzz/stun'
import { ROLE_OVERRIDES, ruleTeammates } from '../src/games/zzz/teamRules'
import best from '../src/games/zzz/data/bestDiscs.json'
import calib from '../docs/calibracao.json'
import recommendedOld from '../src/games/zzz/data/recommended.json'

/** Dossiê por agente para a reforma do avaliador: `npm run dossier` grava docs/dossie-agentes.json; scripts/build-dossier.py gera o .md. */
type Buff = { scope?: string; path?: string[]; name?: string }
it('monta o dossiê dos 62 agentes', () => {
  const out: Record<string, unknown> = {}
  const bestMap = best as unknown as Record<string, any>
  const calMap = calib as unknown as Record<string, any>
  const old = recommendedOld as unknown as Record<string, any>
  for (const a of AGENTS) {
    const preset = AGENT_PRESETS[a.key]
    const gen = GENERATED_AGENTS[a.key] as { buffs?: Buff[]; combo?: unknown[]; conds?: Record<string, unknown>; placeholder?: boolean } | undefined
    const w = defaultWengineFor(a)
    const p = prydwenEntry(a.key)
    const rec = recommendedFor(a.key)
    const g = guiaFor(a.key)
    const buffs = gen?.buffs ?? []
    const teamScopes = new Set(['teamBuff', 'notOwnBuff', 'enemyDebuff'])
    const teamEffects = [...new Set(buffs.filter((b) => b.scope && teamScopes.has(b.scope)).map((b) => `${b.scope}:${(b.path ?? []).join('.')}`))]
    const ep = energyProfile(a.key)
    const dz = dazeProfile(a.key)
    out[a.key] = {
      name: a.name,
      rarity: a.rarity,
      attribute: a.attribute,
      specialty: a.specialty,
      faction: a.faction,
      base: a.base,
      core: a.core,
      kit: {
        generated: hasGeneratedKit(a.key),
        placeholder: !!gen?.placeholder,
        preset: preset ? { confidence: preset.confidence, summary: preset.summary, hasRows: !!preset.rows, hasTeam: !!preset.team, hasExtraRows: !!preset.extraRows, hasTeamRows: !!preset.teamRows } : null,
        generatedBuffs: buffs.length,
        conds: Object.keys(gen?.conds ?? {}),
        teamEffects,
      },
      combo: defaultRows(a).map((r) => ({ label: r.label, kind: r.kind, type: r.damageType, mult: Math.round(r.multiplier), count: r.count, trigger: !!r.trigger })),
      wengine: w ? { key: w, name: WENGINE_BY_KEY[w]?.name ?? w, type: WENGINE_BY_KEY[w]?.type, secondStat: WENGINE_BY_KEY[w]?.secondStat } : null,
      prydwenEngines: (p?.engines ?? []).slice(0, 6).map((e) => ({ name: e.name, refine: e.refine, perf: e.perf })),
      team: { rule: ruleTeammates(a.key), override: a.key in ROLE_OVERRIDES, guide: guideTeams(a.key).map((t) => t.mates) },
      build: {
        prydwenFour: (p?.sets ?? []).filter((s) => s.pcs === 4).map((s) => ({ key: s.key, perf: s.perf })),
        prydwenTwo: (p?.twoPc ?? []).map((s) => s.key),
        guideFour: g?.four ?? [],
        guideTwo: g?.two ?? [],
        oldFour: old[a.key]?.four ?? [],
        oldTwo: old[a.key]?.two ?? [],
        referenceFourOverride: (rec as { referenceFour?: string[] } | null)?.referenceFour ?? null,
        mainsRecommended: rec?.mains ?? null,
        mainsPrydwen: (p?.builds ?? []).map((b) => b.mains),
        mainsGuide: g?.mains ?? null,
        subsPrydwen: (p?.builds ?? []).map((b) => b.subs),
        subsOld: old[a.key]?.subs ?? [],
        targets: (p?.targets ?? []).map((t) => t.text),
      },
      measured: bestMap[a.key]
        ? { sets: bestMap[a.key].free.sets.slice(0, 3), mains: Object.fromEntries(Object.entries(bestMap[a.key].free.mains).map(([s, v]: [string, any]) => [s, v.slice(0, 3)])), subs: bestMap[a.key].free.subs.slice(0, 5), guideVsFree: bestMap[a.key].guideVsFree }
        : null,
      energy: { profile: ep, resource: EXTRA[a.key]?.resource ?? (ep ? 'energy' : 'sem dados'), flags: (EXTRA[a.key] as { flags?: string[] } | undefined)?.flags ?? [] },
      daze: dz,
      rotation: { role: roleOf(a.key), ...rotationFor(a.key) },
      calibration: calMap[a.key]
        ? { grade: calMap[a.key].after.grade, norm: calMap[a.key].after.norm, er: calMap[a.key].after.er, impact: calMap[a.key].after.impact, energy: calMap[a.key].after.energy, stun: calMap[a.key].after.stun, m4: calMap[a.key].after.m4, m6: calMap[a.key].after.m6 }
        : null,
    }
  }
  writeFileSync('docs/dossie-agentes.json', JSON.stringify(out, null, 1))
}, 600000)
