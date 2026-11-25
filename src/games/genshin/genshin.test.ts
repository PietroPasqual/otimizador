import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { parseRichTokens, walkRichTokens } from '../../hub/text'
import { CHARACTER_BY_SLUG, CHARACTERS } from './characters'
import { CUTOUT_SLUGS } from './cutouts'
import { ARTIFACTS, WEAPONS } from './equipment'
import { GUIDES } from './guides'
import { ELEMENTS, WEAPON_TYPE_ICONS } from './meta'
import { analyzeGenshinTeam } from './teamAnalyzer'

const PUBLIC = resolve(__dirname, '../../../public')

describe('dados de Genshin Impact', () => {
  it('tem 122 personagens e 7 guias com slugs únicos', () => {
    expect(CHARACTERS).toHaveLength(122)
    expect(new Set(CHARACTERS.map((c) => c.slug)).size).toBe(CHARACTERS.length)
    expect(GUIDES).toHaveLength(7)
    expect(new Set(GUIDES.map((g) => g.slug)).size).toBe(GUIDES.length)
  })

  it('referencia apenas armas e conjuntos de artefatos cadastrados, sem itens sobrando', () => {
    const usedArtifacts = new Set<string>()
    const usedWeapons = new Set<string>()

    for (const c of CHARACTERS) {
      expect(c.artifactPicks.filter((p) => p.best)).toHaveLength(1)
      expect(c.weaponPicks.filter((p) => p.best)).toHaveLength(1)
      for (const p of c.artifactPicks) {
        expect(ARTIFACTS).toHaveProperty([p.name])
        usedArtifacts.add(p.name)
      }
      for (const p of c.weaponPicks) {
        expect(WEAPONS).toHaveProperty([p.name])
        expect(WEAPONS[p.name].type, `${c.slug} -> ${p.name}`).toBe(c.weapon)
        usedWeapons.add(p.name)
      }
    }

    for (const name of Object.keys(ARTIFACTS)) expect(usedArtifacts.has(name), `artefato sem uso: ${name}`).toBe(true)
    for (const name of Object.keys(WEAPONS)) expect(usedWeapons.has(name), `arma sem uso: ${name}`).toBe(true)
  })

  it('a lista de recortes oficiais bate com os arquivos de public/genshin/cutouts', () => {
    const onDisk = readdirSync(resolve(PUBLIC, 'genshin/cutouts'))
      .filter((f) => f.endsWith('.webp'))
      .map((f) => f.replace(/\.webp$/, ''))
      .sort()
    expect([...CUTOUT_SLUGS].sort()).toEqual(onDisk)
  })

  it('tem 5 habilidades, 6 constelações, parceiros válidos e todos os .webp oficiais em disco', () => {
    expect(existsSync(resolve(PUBLIC, 'home/banner-genshin.webp'))).toBe(true)
    for (const ui of ['emblem', 'wing-l', 'wing-r', 'primogem', 'fate', 'resin', 'paimon']) {
      expect(existsSync(resolve(PUBLIC, `genshin/ui/${ui}.webp`)), `ui ${ui}`).toBe(true)
    }
    for (const el of Object.values(ELEMENTS)) {
      expect(existsSync(resolve(PUBLIC, `genshin/elements/${el.icon}.webp`)), `elemento ${el.icon}`).toBe(true)
    }
    for (const icon of Object.values(WEAPON_TYPE_ICONS)) {
      expect(existsSync(resolve(PUBLIC, `genshin/weapon-types/${icon}.webp`)), `classe ${icon}`).toBe(true)
    }
    for (const [name, info] of Object.entries(ARTIFACTS)) {
      expect(existsSync(resolve(PUBLIC, `genshin/artifacts/${info.icon}.webp`)), `artefato ${name}`).toBe(true)
    }
    for (const [name, info] of Object.entries(WEAPONS)) {
      expect(existsSync(resolve(PUBLIC, `genshin/weapons/${info.icon}.webp`)), `arma ${name}`).toBe(true)
    }
    for (const c of CHARACTERS) {
      expect(c.skills).toHaveLength(5)
      expect(c.constellations).toHaveLength(6)
      expect(existsSync(resolve(PUBLIC, `genshin/art/${c.slug}.webp`))).toBe(true)
      // palco e ficha: o recorte do site oficial (quando existe; senão a ilustração de art/) e a paisagem da nação
      expect(
        CUTOUT_SLUGS.has(c.slug) ? existsSync(resolve(PUBLIC, `genshin/cutouts/${c.slug}.webp`)) : existsSync(resolve(PUBLIC, `genshin/art/${c.slug}.webp`)),
        `retrato ${c.slug}`,
      ).toBe(true)
      expect(existsSync(resolve(PUBLIC, `genshin/ui/nations/${c.region.toLowerCase()}.webp`)), `paisagem ${c.region}`).toBe(true)
      expect(existsSync(resolve(PUBLIC, `genshin/cards/${c.slug}.webp`))).toBe(true)
      expect(existsSync(resolve(PUBLIC, `genshin/avatars/${c.slug}.webp`))).toBe(true)
      for (const p of c.partners) {
        expect(p.slug).not.toBe(c.slug)
        expect(CHARACTER_BY_SLUG).toHaveProperty([p.slug])
      }
      for (const av of c.avoid ?? []) {
        expect(av.slug).not.toBe(c.slug)
        expect(CHARACTER_BY_SLUG).toHaveProperty([av.slug])
      }
    }
  })

  it('valida todos os 7 guias, vitrines visuais e links inline com zero marcação vazada', () => {
    const slugSet = new Set(GUIDES.map((g) => g.slug))
    const staticRoutes = new Set(['#/genshin', '#/genshin/personagens', '#/genshin/equipamentos', '#/genshin/times', '#/genshin/guias'])
    const checkHref = (href: string, label: string) => {
      expect(href.startsWith('#/'), `${label} -> ${href}`).toBe(true)
      if (staticRoutes.has(href)) return
      const gm = href.match(/^#\/genshin\/guias\/([^/]+)$/)
      if (gm) {
        expect(slugSet.has(gm[1]), `${label} -> ${href}`).toBe(true)
        return
      }
      const cm = href.match(/^#\/genshin\/personagens\/([^/]+)$/)
      if (cm) {
        expect(CHARACTER_BY_SLUG[cm[1]], `${label} -> ${href}`).toBeDefined()
        return
      }
      throw new Error(`Rota inline Genshin não reconhecida em ${label}: ${href}`)
    }
    const checkInline = (text: string, label: string) => {
      expect((text.match(/\*\*/g) ?? []).length % 2, `${label} ** desbalanceado`).toBe(0)
      expect((text.match(/`/g) ?? []).length % 2, `${label} \` desbalanceado`).toBe(0)
      const stripped = text.replace(/\[\[[^\]|]+\|#\/[^\]\s]+\]\]/g, '')
      expect(stripped.includes('[[') || stripped.includes(']]'), `${label} [[...]] malformado: ${text}`).toBe(false)
      walkRichTokens(parseRichTokens(text), (tok) => {
        if (tok.kind === 'link') {
          expect(tok.href, `${label} link sem href`).toBeTruthy()
          expect(tok.value.startsWith('#/'), `${label} rótulo cru de rota: ${tok.value}`).toBe(false)
          expect(/[*`[\]]/.test(tok.value), `${label} marcação vazada em link: ${tok.value}`).toBe(false)
          checkHref(tok.href!, label)
        } else if (!tok.children && tok.kind !== 'code') {
          expect(
            tok.value.includes('**') || tok.value.includes('`') || tok.value.includes('[[') || tok.value.includes(']]'),
            `${label} marcação vazada: ${tok.value}`,
          ).toBe(false)
        }
      })
    }

    for (const g of GUIDES) {
      expect(g.highlights.length).toBeGreaterThanOrEqual(4)
      let compares = 0
      let qas = 0
      for (const b of g.blocks) {
        for (const p of b.p ?? []) checkInline(p, g.slug)
        for (const li of b.list ?? []) checkInline(li, g.slug)
        for (const st of b.steps ?? []) checkInline(st.text, g.slug)
        if (b.table) {
          for (const r of b.table.rows) {
            expect(r).toHaveLength(b.table.head.length)
            for (const c of r) checkInline(c, g.slug)
          }
          if (b.table.caption) checkInline(b.table.caption, g.slug)
        }
        if (b.compare) {
          compares++
          for (const side of [b.compare.left, b.compare.right]) {
            for (const pt of side.points) checkInline(pt, g.slug)
          }
          if (b.compare.verdict) checkInline(b.compare.verdict, g.slug)
        }
        for (const c of b.callouts ?? []) {
          for (const cp of c.p) checkInline(cp, g.slug)
          for (const cl of c.list ?? []) checkInline(cl, g.slug)
        }
        for (const q of b.qa ?? []) {
          qas++
          checkInline(q.a, g.slug)
        }
        for (const lk of b.links ?? []) checkHref(lk.to, g.slug)
        for (const aName of b.artifacts ?? []) expect(ARTIFACTS).toHaveProperty([aName])
        for (const wName of b.weapons ?? []) expect(WEAPONS).toHaveProperty([wName])
        for (const tm of b.teams ?? []) {
          expect(tm.slots).toHaveLength(4)
          for (const slug of tm.slots) expect(CHARACTER_BY_SLUG[slug], `${g.slug} team ${tm.name} -> ${slug}`).toBeDefined()
        }
      }
      expect(compares, `compare em ${g.slug}`).toBeGreaterThanOrEqual(1)
      expect(qas, `qa em ${g.slug}`).toBeGreaterThanOrEqual(2)
    }

    for (const c of CHARACTERS) {
      checkInline(c.verdict, `${c.slug}.verdict`)
      checkInline(c.howTo, `${c.slug}.howTo`)
      for (const [, why] of c.rotation) checkInline(why, `${c.slug}.rotation`)
      for (const s of c.skills) checkInline(s.text, `${c.slug}.skills.${s.name}`)
      for (const p of c.weaponPicks) checkInline(p.why, `${c.slug}.weapon.${p.name}`)
      for (const p of c.artifactPicks) checkInline(p.why, `${c.slug}.artifact.${p.name}`)
      for (const s of c.strengths) checkInline(s, `${c.slug}.strengths`)
      for (const s of c.weaknesses) checkInline(s, `${c.slug}.weaknesses`)
      for (const p of c.partners) checkInline(p.why, `${c.slug}.partners.${p.slug}`)
      for (const p of c.avoid ?? []) checkInline(p.why, `${c.slug}.avoid.${p.slug}`)
      for (const [name, text] of c.constellations) checkInline(text, `${c.slug}.${name}`)
      checkInline(c.about, `${c.slug}.about`)
    }
  })

  it('analisa ressonâncias, Reações Lunares, Escoffier/Skirk e rotação sugerida corretamente', () => {
    const mavuikaMelt = analyzeGenshinTeam(['mavuika', 'citlali', 'xilonen', 'bennett'])
    expect(mavuikaMelt.resonances.some((r) => r.element === 'Pyro')).toBe(true)
    expect(mavuikaMelt.activeReactions.some((r) => r.id === 'fusao')).toBe(true)
    expect(mavuikaMelt.checks.some((c) => c.kind === 'ok' && c.title.includes('Espírito de Luta'))).toBe(true)
    expect(mavuikaMelt.suggestedRotation).toHaveLength(4)
    expect(mavuikaMelt.suggestedRotation[3].who.slug).toBe('mavuika')

    const skirkFreeze = analyzeGenshinTeam(['skirk', 'escoffier', 'furina', 'yelan'])
    expect(skirkFreeze.checks.some((c) => c.kind === 'ok' && c.title.includes('-55% RES'))).toBe(true)

    const skirkBroken = analyzeGenshinTeam(['skirk', 'escoffier', 'furina', 'kazuha'])
    expect(skirkBroken.checks.some((c) => c.kind === 'warn' && c.title.includes('Restrição Hydro + Cryo'))).toBe(true)

    const lunarTeam = analyzeGenshinTeam(['flins', 'ineffa', 'columbina', 'kazuha'])
    expect(lunarTeam.activeReactions.some((r) => r.id === 'carga-lunar')).toBe(true)
    expect(lunarTeam.activeReactions.some((r) => r.id === 'eletricamente-carregado')).toBe(false)
    expect(lunarTeam.checks.some((c) => c.kind === 'ok' && c.title.includes('Reluzir Cheio'))).toBe(true)

    const brokenChev = analyzeGenshinTeam(['arlecchino', 'fischl', 'chevreuse', 'kazuha'])
    expect(brokenChev.checks.some((c) => c.kind === 'warn' && c.title.includes('Chevreuse'))).toBe(true)

    const conflictArleFurina = analyzeGenshinTeam(['arlecchino', 'furina', 'xilonen', 'bennett'])
    expect(conflictArleFurina.conflicts.length).toBeGreaterThan(0)
  })
})
