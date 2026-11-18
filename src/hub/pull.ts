import type { RosterEntry } from './roster'

export const PULL_SIZE = 10

export function shuffle<T>(xs: readonly T[], rand: () => number = Math.random): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Uma tiragem de 10, como nos gachas: quase tudo 4★ (rank A), com um ou dois 5★ (rank S, 35% de chance de vir o
 * segundo), e o mesmo número de personagens de cada jogo. Os 5★ vêm primeiro, como na tela de resultado.
 */
export function drawPull(roster: readonly RosterEntry[], games: readonly string[], rand: () => number = Math.random): RosterEntry[] {
  const order = shuffle(games, rand)
  // divide as 10 vagas igualmente entre os jogos; a sobra vai para os primeiros da ordem sorteada
  const slots = order.map((_, i) => Math.floor(PULL_SIZE / order.length) + (i < PULL_SIZE % order.length ? 1 : 0))
  // cada 5★ cai num jogo sorteado entre os que têm 5★
  const gold = new Map<string, number>()
  const goldCount = rand() < 0.35 ? 2 : 1
  for (let k = 0; k < goldCount; k++) {
    const g = shuffle(
      order.filter((id) => roster.some((r) => r.game === id && r.rarity === 5)),
      rand,
    )[0]
    if (g) gold.set(g, (gold.get(g) ?? 0) + 1)
  }
  const picked = order.flatMap((g, i) => {
    const pool = roster.filter((r) => r.game === g)
    const fives = shuffle(
      pool.filter((r) => r.rarity === 5),
      rand,
    ).slice(0, Math.min(gold.get(g) ?? 0, slots[i]))
    const fours = shuffle(
      pool.filter((r) => r.rarity === 4),
      rand,
    ).slice(0, slots[i] - fives.length)
    // se o jogo não tiver 4★ suficientes, completa com 5★
    const extra = shuffle(
      pool.filter((r) => r.rarity === 5 && !fives.includes(r)),
      rand,
    ).slice(0, slots[i] - fives.length - fours.length)
    return [...fives, ...fours, ...extra]
  })
  return shuffle(picked, rand).sort((a, b) => b.rarity - a.rarity)
}
