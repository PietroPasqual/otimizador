/**
 * Elenco compacto de todos os jogos, para a tiragem da página inicial. Fica aqui (e não nos dados de cada jogo) para
 * a página inicial não baixar os dados completos do ZZZ nem as fichas do Silver Palace. O teste `roster.test.ts`
 * confere que a lista bate com os dados de cada jogo.
 */

export type RosterGame = 'zzz' | 'silver-palace' | 'endfield'

export interface RosterEntry {
  game: RosterGame
  /** chave do agente (ZZZ) ou slug da ficha (Silver Palace, Endfield) */
  id: string
  name: string
  /** a faixa na tiragem: 5 = dourada (rank S, 5★ no Silver Palace, 6★ no Endfield), 4 = roxa (o resto) */
  rarity: 4 | 5
  /** como o jogo mostra a raridade: rank S/A no ZZZ, estrelas nos outros */
  mark: 'S' | 'A' | '6★' | '5★' | '4★'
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

/** [slug, nome, estrelas] dos operadores de Arknights: Endfield (o 6★ é o dourado da tiragem) */
const ENDFIELD: [string, string, 4 | 5 | 6][] = [
  ['arcane', 'Arcane', 6],
  ['ardelia', 'Ardelia', 6],
  ['argent-flow', 'Argent Flow', 6],
  ['camille', 'Camille', 6],
  ['ember', 'Ember', 6],
  ['endministrator', 'Endministrator', 6],
  ['gilberta', 'Gilberta', 6],
  ['laevatain', 'Laevatain', 6],
  ['last-rite', 'Last Rite', 6],
  ['lifeng', 'Lifeng', 6],
  ['liino', 'Liino', 6],
  ['mi-fu', 'Mi Fu', 6],
  ['pogranichnik', 'Pogranichnik', 6],
  ['rossi', 'Rossi', 6],
  ['si', 'Si', 6],
  ['tangtang', 'Tangtang', 6],
  ['typhoeus', 'Typhoeus', 6],
  ['yvonne', 'Yvonne', 6],
  ['zhuang-fangyi', 'Zhuang Fangyi', 6],
  ['alesh', 'Alesh', 5],
  ['arclight', 'Arclight', 5],
  ['avywenna', 'Avywenna', 5],
  ['chen-qianyu', 'Chen Qianyu', 5],
  ['da-pan', 'Da Pan', 5],
  ['perlica', 'Perlica', 5],
  ['purrchena', 'Purrchena', 5],
  ['snowshine', 'Snowshine', 5],
  ['wulfgard', 'Wulfgard', 5],
  ['xaihi', 'Xaihi', 5],
  ['akekuri', 'Akekuri', 4],
  ['antal', 'Antal', 4],
  ['catcher', 'Catcher', 4],
  ['estella', 'Estella', 4],
  ['fluorite', 'Fluorite', 4],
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
  ...ENDFIELD.map(([slug, name, stars]): RosterEntry => ({
    game: 'endfield',
    id: slug,
    name,
    rarity: stars === 6 ? 5 : 4,
    mark: `${stars}★` as RosterEntry['mark'],
    href: `#/endfield/operadores/${slug}`,
    // o personagem recortado da splash art, sem o fundo (scripts/build-endfield-cutouts.py): como as cartas do ZZZ e
    // do Silver Palace, só o personagem sobre o fundo escuro da carta
    img: `${BASE}endfield/cutout/${slug}.webp`,
  })),
]
