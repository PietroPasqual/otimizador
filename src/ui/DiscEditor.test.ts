import { describe, expect, it } from 'vitest'
import { validateDiscDraft } from './DiscEditor'

describe('validação do editor de discos (validateDiscDraft)', () => {
  it('limita rolls por substat conforme o nível do disco', () => {
    // Nível +0: máximo 1 roll por substat
    expect(
      validateDiscDraft({
        rarity: 'S',
        level: 0,
        mainStatKey: 'crit_',
        substats: [
          { key: 'crit_dmg_', upgrades: 2 },
          { key: 'atk_', upgrades: 1 },
        ],
      }),
    ).toMatch(/acima do limite de 1 roll para nível \+0/)

    // Nível +6: máximo 3 rolls por substat (1 base + 2 upgrades em +3/+6)
    expect(
      validateDiscDraft({
        rarity: 'S',
        level: 6,
        mainStatKey: 'crit_',
        substats: [
          { key: 'crit_dmg_', upgrades: 4 },
          { key: 'atk_', upgrades: 1 },
        ],
      }),
    ).toMatch(/acima do limite de 3 rolls para nível \+6/)

    // Nível +6 com 3 rolls em um substat e 1 nos demais (total 6 <= 4 + 2) é válido
    expect(
      validateDiscDraft({
        rarity: 'S',
        level: 6,
        mainStatKey: 'crit_',
        substats: [
          { key: 'crit_dmg_', upgrades: 3 },
          { key: 'atk_', upgrades: 1 },
          { key: 'pen', upgrades: 1 },
          { key: 'anomProf', upgrades: 1 },
        ],
      }),
    ).toBeNull()
  })

  it('rejeita substat igual à main stat e substat duplicado', () => {
    expect(
      validateDiscDraft({
        rarity: 'S',
        level: 15,
        mainStatKey: 'crit_',
        substats: [{ key: 'crit_', upgrades: 1 }],
      }),
    ).toMatch(/não pode repetir a main stat/)

    expect(
      validateDiscDraft({
        rarity: 'S',
        level: 15,
        mainStatKey: 'crit_',
        substats: [
          { key: 'atk_', upgrades: 1 },
          { key: 'atk_', upgrades: 2 },
        ],
      }),
    ).toMatch(/duplicado/)
  })
})
