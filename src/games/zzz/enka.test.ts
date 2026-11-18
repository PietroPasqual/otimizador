import { describe, expect, it } from 'vitest'
import { AGENT_BY_KEY, WENGINE_BY_KEY } from './data'
import { parseEnka } from './enka'
import { IDX } from './layout'
import { agentStatsAt, MAX_PROGRESS, wengineStatsAt } from './level'
import { agentBase } from './problem'

// Resposta sintética no formato da API do Enka (docs/zzz/api.md): Ellen (1191) com Deep Sea Visitor (14119)
// e dois discos de Polar Metal (suit 32500), um S e um A.
const fixture = {
  uid: '1300000000',
  ttl: 60,
  PlayerInfo: {
    SocialDetail: { ProfileDetail: { Nickname: 'Proxy', Uid: 1300000000, Level: 60, ProfileId: 3200005 } },
    ShowcaseDetail: {
      AvatarList: [
        {
          Id: 1191,
          Level: 50,
          PromotionLevel: 5,
          CoreSkillEnhancement: 4,
          TalentLevel: 2,
          Weapon: { Id: 14119, Level: 50, BreakLevel: 4, UpgradeLevel: 1, Uid: 9 },
          EquippedList: [
            {
              Slot: 1,
              Equipment: {
                Id: 32541,
                Uid: 609,
                Level: 15,
                IsLocked: true,
                MainPropertyList: [{ PropertyId: 11103, PropertyLevel: 1, PropertyValue: 550 }],
                RandomPropertyList: [
                  { PropertyId: 12102, PropertyLevel: 1, PropertyValue: 300 },
                  { PropertyId: 20103, PropertyLevel: 3, PropertyValue: 240 },
                  { PropertyId: 21103, PropertyLevel: 2, PropertyValue: 480 },
                  { PropertyId: 23203, PropertyLevel: 2, PropertyValue: 9 },
                ],
              },
            },
            {
              Slot: 5,
              Equipment: {
                Id: 32535,
                Uid: 610,
                Level: 12,
                MainPropertyList: [{ PropertyId: 31703, PropertyLevel: 1, PropertyValue: 600 }],
                RandomPropertyList: [
                  { PropertyId: 11103, PropertyLevel: 2, PropertyValue: 75 },
                  { PropertyId: 12103, PropertyLevel: 1, PropertyValue: 13 },
                ],
              },
            },
          ],
        },
        { Id: 1131, Level: 60, PromotionLevel: 6, CoreSkillEnhancement: 6, TalentLevel: 0, EquippedList: [] },
        { Id: 999999, Level: 60 },
      ],
    },
  },
}

describe('importação pelo UID (Enka)', () => {
  it('converte agentes, W-Engine, nível e discos', () => {
    const r = parseEnka(fixture)
    expect(r.nickname).toBe('Proxy')
    expect(r.profileId).toBe('3200005')
    expect(r.level).toBe(60)
    expect(r.agents).toEqual(['Ellen', 'Soukaku'])
    expect(r.wengineByAgent).toEqual({ Ellen: 'DeepSeaVisitor' })
    // nível, núcleo e nível do W-Engine da conta são ignorados (tratados como no máximo); mindscape e refino ficam
    expect(r.progressByAgent.Ellen).toEqual({ level: 60, promotion: 6, core: 6, mindscape: 2, wengineLevel: 60, wengineBreak: 5, wenginePhase: 1 })
    expect(r.discs).toEqual([
      {
        id: 'enka_609',
        setKey: 'PolarMetal',
        slotKey: '1',
        level: 15,
        rarity: 'S',
        mainStatKey: 'hp',
        substats: [
          { key: 'atk_', upgrades: 1 },
          { key: 'crit_', upgrades: 3 },
          { key: 'crit_dmg_', upgrades: 2 },
          { key: 'pen', upgrades: 2 },
        ],
        location: 'Ellen',
        lock: true,
      },
      {
        id: 'enka_610',
        setKey: 'PolarMetal',
        slotKey: '5',
        level: 12,
        rarity: 'A',
        mainStatKey: 'ice_dmg_',
        substats: [
          { key: 'hp', upgrades: 2 },
          { key: 'atk', upgrades: 1 },
        ],
        location: 'Ellen',
        lock: false,
      },
    ])
    // o agente de id desconhecido vira aviso; os valores de roll batem com a tabela, então não há aviso de roll
    expect(r.warnings).toEqual(['agente desconhecido (id 999999), talvez de uma versão nova do jogo'])
  })

  it('rejeita resposta sem PlayerInfo', () => {
    expect(() => parseEnka({ message: 'x' })).toThrow()
  })

  it('evita colisão de id quando Uid do disco vem zerado e limita nível ao teto da raridade', () => {
    const zeroUidFixture = {
      uid: '1300000000',
      ttl: 60,
      PlayerInfo: {
        SocialDetail: { ProfileDetail: { Nickname: 'Proxy', Uid: 1300000000, Level: 60 } },
        ShowcaseDetail: {
          AvatarList: [
            {
              Id: 1191,
              Level: 60,
              EquippedList: [
                {
                  Slot: 1,
                  Equipment: {
                    Id: 32541,
                    Uid: 0,
                    Level: 15,
                    MainPropertyList: [{ PropertyId: 11103, PropertyLevel: 1, PropertyValue: 550 }],
                    RandomPropertyList: [{ PropertyId: 20103, PropertyLevel: 2, PropertyValue: 160 }],
                  },
                },
                {
                  Slot: 5,
                  Equipment: {
                    Id: 32535,
                    Uid: 0,
                    Level: 15, // rank A no máximo vai até +12
                    MainPropertyList: [{ PropertyId: 31703, PropertyLevel: 1, PropertyValue: 600 }],
                    RandomPropertyList: [{ PropertyId: 11103, PropertyLevel: 1, PropertyValue: 38 }],
                  },
                },
              ],
            },
            {
              Id: 1131,
              Level: 60,
              EquippedList: [
                {
                  Slot: 1,
                  Equipment: {
                    Id: 32541,
                    Uid: 0,
                    Level: 15,
                    MainPropertyList: [{ PropertyId: 11103, PropertyLevel: 1, PropertyValue: 550 }],
                    RandomPropertyList: [{ PropertyId: 12102, PropertyLevel: 1, PropertyValue: 300 }],
                  },
                },
              ],
            },
          ],
        },
      },
    }
    const r = parseEnka(zeroUidFixture)
    expect(r.discs.map((d) => d.id)).toEqual(['enka_Ellen_1_32541', 'enka_Ellen_5_32535', 'enka_Soukaku_1_32541'])
    expect(r.discs[1].rarity).toBe('A')
    expect(r.discs[1].level).toBe(12)
  })
})

describe('nível real do agente', () => {
  it('nível 60, núcleo F e W-Engine 60/60 dão os mesmos números de antes', () => {
    for (const key of ['Ellen', 'Miyabi', 'Anby', 'Yixuan', 'AstraYao']) {
      const agent = AGENT_BY_KEY[key]
      const w = WENGINE_BY_KEY.DeepSeaVisitor
      const a = agentBase(agent, w)
      const b = agentBase(agent, w, MAX_PROGRESS)
      expect(b.base.hp).toBeCloseTo(a.base.hp, 3)
      expect(b.base.atk).toBeCloseTo(a.base.atk, 3)
      expect(b.base.def).toBeCloseTo(a.base.def, 3)
      for (let k = 0; k < a.constants.length; k++) expect(b.constants[k]).toBeCloseTo(a.constants[k], 6)
    }
  })

  it('nível 50 com núcleo D tem menos ATK e menos bônus de núcleo', () => {
    const ellen = AGENT_BY_KEY.Ellen
    const at60 = agentStatsAt(ellen, MAX_PROGRESS)!
    const at50 = agentStatsAt(ellen, { ...MAX_PROGRESS, level: 50, promotion: 5, core: 4 })!
    expect(at50.atk).toBeLessThan(at60.atk)
    expect(at50.core.crit_).toBeLessThan(at60.core.crit_)
    const w = WENGINE_BY_KEY.DeepSeaVisitor
    const w60 = wengineStatsAt(w, MAX_PROGRESS)
    expect(w60.base).toBeCloseTo(w.baseValue, 6)
    expect(w60.second).toBeCloseTo(w.secondValue, 6)
    expect(wengineStatsAt(w, { ...MAX_PROGRESS, wengineLevel: 50, wengineBreak: 4 }).base).toBeLessThan(w.baseValue)
    const b = agentBase(ellen, w, { ...MAX_PROGRESS, level: 50, promotion: 5, core: 4 })
    expect(b.constants[IDX.crit_]).toBeLessThan(agentBase(ellen, w).constants[IDX.crit_])
  })
})

describe('foto de perfil do UID', () => {
  it('sem ProfileId não há foto; com um id que o site guarda, o caminho da imagem', async () => {
    const { profilePicture } = await import('./assets')
    expect(profilePicture(null)).toBeNull()
    expect(profilePicture('999')).toBeNull()
    expect(profilePicture('3200005')).toMatch(/zzz\/pfps\/3200005\.webp$/)
  })
})
