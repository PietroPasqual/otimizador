import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { parseRichTokens, walkRichTokens } from '../../hub/text'
import {
  compareFactoryVersions,
  ENDGAME_MASTER,
  FACTORY_STAGE_ORDER,
  FACTORY_VERSION_BY_ID,
  FACTORY_VERSION_IDS,
  FACTORY_VERSIONS,
} from './factories'
import { AIC_FACILITIES, AIC_ITEMS, FACTORY_WORLD_AREAS } from './factoryAreas'
import { COMMUNITY_SCHEMATIC_COMPARISONS, getVisualBlueprintsForVersion } from './factoryBlueprints'
import { diffMapAreas, FACTORY_MAP_AREAS, MAP_REGIONS } from './factoryMapDiff'
import { OPERATOR_BY_SLUG } from './operators'

function assertRichValid(text: string, label: string) {
  expect((text.match(/\*\*/g) ?? []).length % 2, `${label} ** desbalanceado`).toBe(0)
  expect((text.match(/`/g) ?? []).length % 2, `${label} \` desbalanceado`).toBe(0)
  const stripped = text.replace(/\[\[[^\]|]+\|#\/[^\]\s]+\]\]/g, '')
  expect(stripped.includes('[[') || stripped.includes(']]'), `${label} [[...]] malformado: ${text}`).toBe(false)
  walkRichTokens(parseRichTokens(text), (tok) => {
    if (tok.kind === 'link') {
      expect(tok.value.startsWith('#/'), `${label} rótulo cru de rota em link: ${tok.value}`).toBe(false)
      const m = tok.href?.match(/^#\/endfield\/operadores\/([^/]+)$/)
      if (m) expect(OPERATOR_BY_SLUG[m[1]], `${label} -> ${tok.href}`).toBeDefined()
    } else if (!tok.children && tok.kind !== 'code') {
      expect(tok.value.includes('`'), `${label} backtick literal em token ${tok.kind}: ${tok.value}`).toBe(false)
      expect(tok.value.includes('**') || tok.value.includes('[[') || tok.value.includes(']]'), `${label} marcação vazada em ${tok.kind}: ${tok.value}`).toBe(false)
    }
  })
}

describe('planejador de fábricas AIC de Endfield (v1.0 a v1.6)', () => {
  it('cobre todas as 7 versões em ordem (1.0 a 1.6) com os 3 momentos do jogo e textos balanceados', () => {
    expect(FACTORY_VERSION_IDS).toEqual(['1.0', '1.1', '1.2', '1.3', '1.4', '1.5', '1.6'])
    expect(FACTORY_VERSIONS).toHaveLength(7)

    for (const v of FACTORY_VERSIONS) {
      expect(FACTORY_VERSION_BY_ID[v.id]).toBe(v)
      expect(v.patchName.trim().length).toBeGreaterThan(3)
      expect(v.newSystems.length).toBeGreaterThanOrEqual(3)
      expect(v.keepFromPrevious.length).toBeGreaterThanOrEqual(1)
      expect(v.rebuildOrAdjust.length).toBeGreaterThanOrEqual(1)

      for (const s of [v.summary, ...v.newSystems, ...v.keepFromPrevious, ...v.rebuildOrAdjust]) {
        assertRichValid(s, `v${v.id}`)
      }
      if (v.eventNote) {
        assertRichValid(v.eventNote.goods, `v${v.id} event goods`)
        assertRichValid(v.eventNote.where, `v${v.id} event where`)
        assertRichValid(v.eventNote.backAndForth, `v${v.id} event back`)
      }

      for (const stMeta of FACTORY_STAGE_ORDER) {
        const st = v.stages[stMeta.id]
        expect(st, `v${v.id}/${stMeta.id}`).toBeDefined()
        expect(st.bases.length, `v${v.id}/${stMeta.id} bases`).toBeGreaterThanOrEqual(1)
        expect(st.steps.length, `v${v.id}/${stMeta.id} steps`).toBeGreaterThanOrEqual(1)
        expect(st.checklist.length, `v${v.id}/${stMeta.id} checklist`).toBeGreaterThanOrEqual(3)
        expect(st.avoid.length, `v${v.id}/${stMeta.id} avoid`).toBeGreaterThanOrEqual(1)

        assertRichValid(st.summary, `v${v.id}/${stMeta.id} summary`)
        for (const b of st.bases) {
          assertRichValid(b.produces, `v${v.id}/${stMeta.id}/${b.base}`)
          if (b.note) assertRichValid(b.note, `v${v.id}/${stMeta.id}/${b.base} note`)
        }
        for (const step of st.steps) assertRichValid(step.text, `v${v.id}/${stMeta.id}/${step.title}`)
        for (const chk of st.checklist) assertRichValid(chk, `v${v.id}/${stMeta.id} check`)
        for (const av of st.avoid) assertRichValid(av, `v${v.id}/${stMeta.id} avoid`)
      }
    }
  })

  it('compareFactoryVersions calcula atalhos, upgrades incrementais, zero-rebuild e recuos (vai e volta)', () => {
    const same = compareFactoryVersions('1.4', '1.4')
    expect(same.direction).toBe('same')
    expect(same.crossedVersions).toHaveLength(0)

    // 1.2 -> 1.3 é opcional (pode manter 1.2!)
    const opt = compareFactoryVersions('1.2', '1.3')
    expect(opt.direction).toBe('upgrade')
    expect(opt.verdictTag).toBe('manter')

    // 1.5 -> 1.6 é add-on (mantém Mega Base 1.5!)
    const addon = compareFactoryVersions('1.5', '1.6')
    expect(addon.direction).toBe('upgrade')
    expect(addon.verdictTag).toBe('manter')
    expect(addon.actionSteps.some((s) => s.title.includes('1.6'))).toBe(true)

    // 1.0 -> 1.6 recomenda atalho pulando layouts intermediários
    const jump = compareFactoryVersions('1.0', '1.6')
    expect(jump.direction).toBe('upgrade')
    expect(jump.verdictTag).toBe('atalho')
    expect(jump.crossedVersions.map((v) => v.id)).toEqual(['1.1', '1.2', '1.3', '1.4', '1.5', '1.6'])
    expect(jump.mandatoryStops.map((v) => v.id)).toEqual(['1.2', '1.4'])
    expect(jump.deltas.find((d) => d.label === 'Cuprium / min')).toMatchObject({ from: '0/min', to: '420/min', changed: true })
    expect(jump.deltas.find((d) => d.label === 'Xiragen / min')).toMatchObject({ from: '0/min', to: '150/min', changed: true })

    // 1.6 -> 1.2 funciona no modo recuo/simplificação (vai e volta)
    const back = compareFactoryVersions('1.6', '1.2')
    expect(back.direction).toBe('downgrade')
    expect(back.verdictTag).toBe('recuo')
    expect(back.crossedVersions.length).toBeGreaterThan(0)
    expect(back.verdictText).toContain('LC Wuling Batteries')
  })

  it('Plano Mestre Geral de Endgame cobre as 3 frentes, Auto-Farmer, Dijiang e troubleshooting anti-apagão', () => {
    expect(ENDGAME_MASTER.highlights).toHaveLength(4)
    expect(ENDGAME_MASTER.fronts).toHaveLength(3)
    expect(ENDGAME_MASTER.autoFarmerLevels).toHaveLength(4)
    expect(ENDGAME_MASTER.aicVsDijiang).toHaveLength(3)
    expect(ENDGAME_MASTER.troubleshooting.length).toBeGreaterThanOrEqual(5)

    assertRichValid(ENDGAME_MASTER.lead, 'endgame lead')
    for (const f of ENDGAME_MASTER.fronts) {
      assertRichValid(f.summary, `endgame/${f.id}`)
      for (const b of f.bases) {
        assertRichValid(b.produces, `endgame/${f.id}/${b.base}`)
        if (b.note) assertRichValid(b.note, `endgame/${f.id}/${b.base} note`)
      }
    }
    for (const t of ENDGAME_MASTER.troubleshooting) {
      assertRichValid(t.cause, `trouble/${t.symptom}`)
      assertRichValid(t.fix, `trouble/${t.symptom}`)
    }
  })

  it('cobre todas as 3 partes do mapa e 12 áreas com snapshots válidos em todas as 7 versões', () => {
    expect(MAP_REGIONS.map((r) => r.id)).toEqual(['valley-iv', 'wuling', 'sis-painting'])
    expect(FACTORY_MAP_AREAS).toHaveLength(12)

    const ids = new Set(FACTORY_MAP_AREAS.map((a) => a.id))
    expect(ids.size).toBe(12)

    expect(FACTORY_MAP_AREAS.filter((a) => a.region === 'valley-iv')).toHaveLength(4)
    expect(FACTORY_MAP_AREAS.filter((a) => a.region === 'wuling')).toHaveLength(7)
    expect(FACTORY_MAP_AREAS.filter((a) => a.region === 'sis-painting')).toHaveLength(1)

    for (const area of FACTORY_MAP_AREAS) {
      for (const vid of FACTORY_VERSION_IDS) {
        const snap = area.states[vid]
        expect(snap, `${area.id}@${vid}`).toBeDefined()
        expect(snap.headline.trim().length).toBeGreaterThan(3)
        expect(snap.output.trim().length).toBeGreaterThan(2)
        assertRichValid(snap.setup, `${area.id}@${vid} setup`)
        assertRichValid(snap.actionFromPrev, `${area.id}@${vid} action`)
      }
    }
  })

  it('diffMapAreas calcula Antes e Depois para início da conta, patches consecutivos, saltos longos e recuos', () => {
    const byId = (list: ReturnType<typeof diffMapAreas>) => Object.fromEntries(list.map((d) => [d.area.id, d]))

    // Início da conta -> v1.0
    const start10 = byId(diffMapAreas(null, '1.0'))
    expect(start10['v4-hub']).toMatchObject({ status: 'novo', changed: true })
    expect(start10['wl-city-core']).toMatchObject({ status: 'novo', changed: true })
    expect(start10['wl-qingbo']).toMatchObject({ status: 'bloqueada', changed: false })
    expect(start10['wl-marker-stone']).toMatchObject({ status: 'bloqueada', changed: false })
    expect(start10['wl-test-area']).toMatchObject({ status: 'bloqueada', changed: false })
    expect(start10['wl-yinglung']).toMatchObject({ status: 'bloqueada', changed: false })
    expect(start10['sp-yuanyuan']).toMatchObject({ status: 'bloqueada', changed: false })

    // Mesma versão (1.4 -> 1.4)
    const same14 = byId(diffMapAreas('1.4', '1.4'))
    expect(same14['wl-yinglung']).toMatchObject({ status: 'intacta', changed: false })
    expect(same14['sp-yuanyuan']).toMatchObject({ status: 'bloqueada', changed: false })

    // Patch consecutivo 1.3 -> 1.4 (Era do Gás)
    const d1314 = byId(diffMapAreas('1.3', '1.4'))
    expect(d1314['wl-yinglung']).toMatchObject({ status: 'novo', changed: true })
    expect(d1314['wl-jingyu']).toMatchObject({ status: 'reaproveitada', changed: true })
    expect(d1314['wl-city-core']).toMatchObject({ status: 'reforma', changed: true })
    expect(d1314['wl-marker-stone']).toMatchObject({ status: 'reforma', changed: true })
    expect(d1314['v4-refugee-camp']).toMatchObject({ status: 'intacta', changed: false })
    expect(d1314['sp-yuanyuan']).toMatchObject({ status: 'bloqueada', changed: false })

    // Patch consecutivo 1.5 -> 1.6 (Si's Painting + Pousada Yuanyuan, Mega Base mantida)
    const d1516 = byId(diffMapAreas('1.5', '1.6'))
    expect(d1516['sp-yuanyuan']).toMatchObject({ status: 'novo', changed: true })
    expect(d1516['wl-jingyu']).toMatchObject({ status: 'reaproveitada', changed: true })
    expect(d1516['wl-agri-site']).toMatchObject({ status: 'reaproveitada', changed: true })
    expect(d1516['wl-city-core']).toMatchObject({ status: 'intacta', changed: false })
    expect(d1516['wl-marker-stone']).toMatchObject({ status: 'intacta', changed: false })
    expect(d1516['wl-yinglung']).toMatchObject({ status: 'intacta', changed: false })
    expect(d1516['v4-hub']).toMatchObject({ status: 'intacta', changed: false })

    // Salto multi-versão 1.0 -> 1.6
    const jump1016 = diffMapAreas('1.0', '1.6')
    for (const d of jump1016) assertRichValid(d.action, `jump 1.0->1.6 ${d.area.id}`)
    const j = byId(jump1016)
    expect(j['v4-hub']).toMatchObject({ status: 'ajuste', changed: true })
    expect(j['v4-hub'].action).toContain('Dense Originium Powder')
    expect(j['v4-refugee-camp']).toMatchObject({ status: 'intacta', changed: false })
    expect(j['wl-city-core']).toMatchObject({ status: 'reforma', changed: true })
    expect(j['wl-jingyu']).toMatchObject({ status: 'reaproveitada', changed: true })
    expect(j['wl-yinglung']).toMatchObject({ status: 'novo', changed: true })
    expect(j['sp-yuanyuan']).toMatchObject({ status: 'novo', changed: true })

    // Recuo / vai e volta 1.6 -> 1.2
    const back1612 = diffMapAreas('1.6', '1.2')
    for (const d of back1612) assertRichValid(d.action, `back 1.6->1.2 ${d.area.id}`)
    const b = byId(back1612)
    expect(b['sp-yuanyuan']).toMatchObject({ status: 'desativar', changed: true })
    expect(b['wl-yinglung']).toMatchObject({ status: 'desativar', changed: true })
    expect(b['wl-city-core']).toMatchObject({ status: 'recuar', changed: true })
    expect(b['wl-marker-stone']).toMatchObject({ status: 'recuar', changed: true })
    expect(b['wl-jingyu']).toMatchObject({ status: 'recuar', changed: true })
    expect(b['v4-hub']).toMatchObject({ status: 'intacta', changed: false })
    expect(b['v4-refugee-camp']).toMatchObject({ status: 'intacta', changed: false })
  })

  it('plantas visuais (12x8) cobrem todas as versões sem sobreposição de blocos e com códigos EFO01 válidos', () => {
    for (const vid of FACTORY_VERSION_IDS) {
      const bps = getVisualBlueprintsForVersion(vid)
      expect(bps.length, `v${vid} blueprints count`).toBeGreaterThanOrEqual(2)

      for (const bp of bps) {
        expect(bp.cameraRule.trim().length).toBeGreaterThan(10)
        expect(bp.gridNotice.trim().length).toBeGreaterThan(10)
        expect(bp.edges.length).toBe(4)

        // Garante que todos os blocos estão dentro da grade 12x8 e não se sobrepõem
        const cells = new Set<string>()
        for (const blk of bp.blocks) {
          expect(blk.col[0]).toBeGreaterThanOrEqual(1)
          expect(blk.col[1]).toBeLessThanOrEqual(12)
          expect(blk.col[0]).toBeLessThanOrEqual(blk.col[1])
          expect(blk.row[0]).toBeGreaterThanOrEqual(1)
          expect(blk.row[1]).toBeLessThanOrEqual(8)
          expect(blk.row[0]).toBeLessThanOrEqual(blk.row[1])

          for (let c = blk.col[0]; c <= blk.col[1]; c++) {
            for (let r = blk.row[0]; r <= blk.row[1]; r++) {
              const key = `${c}:${r}`
              expect(cells.has(key), `sobreposição em ${bp.areaId}@v${vid} célula ${key}`).toBe(false)
              cells.add(key)
            }
          }
        }
        // A planta preenche 100% da grade 12x8 (96 células)
        expect(cells.size, `${bp.areaId}@v${vid} preenche 96 células`).toBe(96)

        expect(bp.codes?.length ?? 0, `${bp.areaId}@v${vid} codes`).toBeGreaterThanOrEqual(2)
        for (const code of bp.codes ?? []) {
          expect(code.asia).toMatch(/^EFO01[A-Za-z0-9]+$/)
          expect(code.naEu).toMatch(/^EFO01[A-Za-z0-9]+$/)
        }
        for (const img of bp.previewImages ?? []) {
          const previewPath = path.join(path.resolve(process.cwd(), 'public'), img.src)
          expect(fs.existsSync(previewPath), `imagem de preview ausente em ${bp.areaId}@v${vid}: ${img.src}`).toBe(true)
        }
      }
    }

    expect(COMMUNITY_SCHEMATIC_COMPARISONS.length).toBeGreaterThanOrEqual(4)
    for (const comp of COMMUNITY_SCHEMATIC_COMPARISONS) {
      assertRichValid(comp.whyWinnerIsBetter, `schem/${comp.id}`)
      expect(comp.alternatives.some((a) => a.verdict === 'recomendado')).toBe(true)
    }
  })

  it('guia por área (Valley IV e Wuling) separa Principal + Menores com ícones originais, sprites 3D de máquinas, cadeias produtivas e previews em disco', () => {
    expect(FACTORY_WORLD_AREAS.map((a) => a.id)).toEqual(['valley-iv', 'wuling'])
    expect(AIC_ITEMS['sc-wuling-battery'].categoryLabel).toContain('3.200 W')

    const publicDir = path.resolve(process.cwd(), 'public')
    for (const item of Object.values(AIC_ITEMS)) {
      const filePath = path.join(publicDir, item.image)
      expect(fs.existsSync(filePath), `ícone ausente em disco: ${item.image}`).toBe(true)
    }
    expect(Object.keys(AIC_FACILITIES).length).toBe(22)
    for (const fac of Object.values(AIC_FACILITIES)) {
      const filePath = path.join(publicDir, fac.image)
      expect(fs.existsSync(filePath), `sprite de máquina ausente em disco: ${fac.image}`).toBe(true)
    }

    const v16CadIds = new Set(getVisualBlueprintsForVersion('1.6').map((b) => b.areaId))

    for (const area of FACTORY_WORLD_AREAS) {
      assertRichValid(area.summary, `area/${area.id} summary`)
      const principals = area.sites.filter((s) => s.tier === 'principal')
      const minors = area.sites.filter((s) => s.tier === 'menor')
      expect(principals, `area/${area.id} principal`).toHaveLength(1)
      expect(minors.length, `area/${area.id} minors`).toBeGreaterThanOrEqual(3)

      for (const site of area.sites) {
        assertRichValid(site.bestSetup, `site/${site.id} bestSetup`)
        for (const tip of site.quickTips) assertRichValid(tip, `site/${site.id} tip`)
        expect(site.essentialResources.length, `site/${site.id} resources`).toBeGreaterThanOrEqual(2)
        expect(site.producedOutputs.length, `site/${site.id} outputs`).toBeGreaterThanOrEqual(2)
        expect(site.productionChains.length, `site/${site.id} productionChains`).toBeGreaterThanOrEqual(1)
        expect(site.blueprints.length, `site/${site.id} blueprints`).toBeGreaterThanOrEqual(1)
        expect(v16CadIds.has(site.cadBlueprintId), `site/${site.id} cadBlueprintId=${site.cadBlueprintId}`).toBe(true)
        const previewPath = path.join(publicDir, site.previewImage)
        expect(fs.existsSync(previewPath), `preview de blueprint ausente em disco: ${site.previewImage}`).toBe(true)
        expect(site.previewCaption.trim().length, `site/${site.id} previewCaption`).toBeGreaterThan(15)

        for (const r of site.essentialResources) {
          expect(AIC_ITEMS[r.item], `resource ${r.item}`).toBeDefined()
          assertRichValid(r.source, `site/${site.id} res ${r.item}`)
        }
        for (const o of site.producedOutputs) {
          expect(AIC_ITEMS[o.item], `output ${o.item}`).toBeDefined()
          assertRichValid(o.purpose, `site/${site.id} out ${o.item}`)
        }
        for (const ch of site.productionChains) {
          expect(AIC_ITEMS[ch.finalItem], `chain ${ch.id} finalItem`).toBeDefined()
          assertRichValid(ch.finalUse, `site/${site.id} chain ${ch.id} finalUse`)
          expect(ch.steps.length, `site/${site.id} chain ${ch.id} steps`).toBeGreaterThanOrEqual(4)
          for (const st of ch.steps) {
            expect(AIC_FACILITIES[st.facility], `chain ${ch.id} facility ${st.facility}`).toBeDefined()
            expect(AIC_ITEMS[st.item], `chain ${ch.id} item ${st.item}`).toBeDefined()
            expect(st.recipe.trim().length, `chain ${ch.id} recipe`).toBeGreaterThan(5)
            assertRichValid(st.whatItDoes, `site/${site.id} chain ${ch.id} whatItDoes`)
            assertRichValid(st.goesTo, `site/${site.id} chain ${ch.id} goesTo`)
          }
        }
        for (const bp of site.blueprints) {
          expect(bp.asia).toMatch(/^EFO01[A-Za-z0-9]+$/)
          expect(bp.naEu).toMatch(/^EFO01[A-Za-z0-9]+$/)
        }
      }
    }
  })
})


