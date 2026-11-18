/**
 * Elenco compacto de todos os jogos, para a tiragem da página inicial. Fica aqui (e não nos dados de cada jogo) para
 * a página inicial não baixar os dados completos do ZZZ nem as fichas do Silver Palace. O teste `roster.test.ts`
 * confere que a lista bate com os dados de cada jogo.
 */

export type RosterGame = 'zzz' | 'silver-palace'

export interface RosterEntry {
  game: RosterGame
  /** chave do agente (ZZZ) ou slug da ficha (Silver Palace) */
  id: string
  name: string
  /** 5 = 5★ / rank S, 4 = 4★ / rank A */
  rarity: 4 | 5
  /** como o jogo mostra a raridade: rank S/A no ZZZ, estrelas no Silver Palace */
  mark: 'S' | 'A' | '5★' | '4★'
  href: string
  img: string
}

const BASE = import.meta.env?.BASE_URL ?? '/'

/** [chave, nome, rank] dos agentes de Zenless Zone Zero */
const ZZZ: [string, string, 'S' | 'A'][] = [
  ['Alice', "Alice", 'S'],
  ['Anby', "Anby", 'A'],
  ['Anton', "Anton", 'A'],
  ['Aria', "Aria", 'S'],
  ['AstraYao', "Astra Yao", 'S'],
  ['Banyue', "Banyue", 'S'],
  ['Ben', "Ben", 'A'],
  ['Billy', "Billy", 'A'],
  ['Burnice', "Burnice", 'S'],
  ['Caesar', "Caesar", 'S'],
  ['Cissia', "Cissia", 'S'],
  ['Claret', "Claret", 'S'],
  ['Corin', "Corin", 'A'],
  ['Dialyn', "Dialyn", 'S'],
  ['Ellen', "Ellen", 'S'],
  ['Evelyn', "Evelyn", 'S'],
  ['Grace', "Grace", 'S'],
  ['Harumasa', "Harumasa", 'S'],
  ['Hugo', "Hugo", 'S'],
  ['Jane', "Jane", 'S'],
  ['JuFufu', "Ju Fufu", 'S'],
  ['Koleda', "Koleda", 'S'],
  ['Lighter', "Lighter", 'S'],
  ['Lucia', "Lucia", 'S'],
  ['Lucy', "Lucy", 'A'],
  ['Lycaon', "Lycaon", 'S'],
  ['Manato', "Manato", 'A'],
  ['Miyabi', "Miyabi", 'S'],
  ['NangongYu', "Nangong Yu", 'S'],
  ['Nekomata', "Nekomata", 'S'],
  ['Nicole', "Nicole", 'A'],
  ['Norma', "Norma", 'S'],
  ['OrphieMagus', "Orphie & Magus", 'S'],
  ['PanYinhu', "Pan Yinhu", 'A'],
  ['Phoenix', "Phoenix", 'S'],
  ['Piper', "Piper", 'A'],
  ['Promeia', "Promeia", 'S'],
  ['Pulchra', "Pulchra", 'A'],
  ['Pyrois', "Pyrois", 'S'],
  ['Qingyi', "Qingyi", 'S'],
  ['Remielle', "Remielle", 'S'],
  ['Rina', "Rina", 'S'],
  ['Roxy', "Roxy", 'S'],
  ['Seed', "Seed", 'S'],
  ['Seth', "Seth", 'A'],
  ['Severian', "Severian", 'S'],
  ['Sigrid', "Sigrid", 'S'],
  ['Soldier0Anby', "Soldier 0 - Anby", 'S'],
  ['Soldier11', "Soldier 11", 'S'],
  ['Soukaku', "Soukaku", 'A'],
  ['StarlightBilly', "Starlight - Billy", 'S'],
  ['Sunna', "Sunna", 'S'],
  ['Trigger', "Trigger", 'S'],
  ['Velina', "Velina", 'S'],
  ['Vivian', "Vivian", 'S'],
  ['Yanagi', "Yanagi", 'S'],
  ['YeShunguang', "Ye Shunguang", 'S'],
  ['Yidhari', "Yidhari", 'S'],
  ['Yixuan', "Yixuan", 'S'],
  ['Yuzuha', "Yuzuha", 'S'],
  ['Zhao', "Zhao", 'S'],
  ['ZhuYuan', "Zhu Yuan", 'S'],
]

/** [slug, nome, estrelas] dos personagens do beta de Silver Palace */
const SILVER_PALACE: [string, string, 4 | 5][] = [
  ['hugin', 'Hugin', 5],
  ['munin', 'Munin', 5],
  ['cinderella', '"Cinderella"', 5],
  ['red-rose', 'Red Rose', 5],
  ['rex', 'Rex', 5],
  ['cynthia-ii', 'Cynthia II', 5],
  ['gratia', 'Gratia', 5],
  ['argos', 'Argos', 4],
  ['bentham', 'Bentham', 4],
  ['lorin', 'Lorin', 4],
  ['firtho', 'Firtho', 4],
  ['captain-kaboom', 'Captain Kaboom', 4],
  ['gucia', 'Gucia', 4],
  ['alf', 'Alf', 4],
  ['grimm', 'Grimm', 4],
]

export const ROSTER: RosterEntry[] = [
  ...ZZZ.map(([key, name, rank]): RosterEntry => ({
    game: 'zzz',
    id: key,
    name,
    rarity: rank === 'S' ? 5 : 4,
    mark: rank,
    href: `#/zzz/agentes/${key.toLowerCase()}`,
    img: `${BASE}zzz/agents/${key}.webp`,
  })),
  ...SILVER_PALACE.map(([slug, name, stars]): RosterEntry => ({
    game: 'silver-palace',
    id: slug,
    name,
    rarity: stars,
    mark: stars === 5 ? '5★' : '4★',
    href: `#/silver-palace/personagens/${slug}`,
    img: `${BASE}silverpalace/art/${slug}.webp`,
  })),
]
