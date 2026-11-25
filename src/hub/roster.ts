/**
 * Elenco compacto de todos os jogos, para a tiragem da página inicial. Fica aqui (e não nos dados de cada jogo) para
 * a página inicial não baixar os dados completos do ZZZ nem as fichas do Silver Palace. O teste `roster.test.ts`
 * confere que a lista bate com os dados de cada jogo.
 */

export type RosterGame = 'zzz' | 'silver-palace' | 'endfield' | 'genshin' | 'star-rail'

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
  /** ponto focal opcional (`object-position`) nas cartas estreitas da tiragem ×10 quando o rosto sai do centro */
  pos?: string
}

const BASE = import.meta.env?.BASE_URL ?? '/'

/** Ponto focal de personagens deslocados no recorte estreito da tiragem ×10 (padrão: 50% 10%). */
const PULL_POS: Record<string, string> = {
  // Silver Palace
  'silver-palace:captain-kaboom': '76% 44%',
  'silver-palace:alf': '64% 18%',
  'silver-palace:bentham': '58% 12%',
  'silver-palace:lorin': '58% 10%',
  'silver-palace:red-rose': '54% 14%',
  // Zenless Zone Zero
  'zzz:Claret': '70% 10%',
  'zzz:Ellen': '62% 8%',
  'zzz:Corin': '64% 8%',
  'zzz:Lucy': '62% 8%',
  'zzz:Yanagi': '30% 8%',
  'zzz:Sigrid': '30% 10%',
  'zzz:Lucia': '36% 8%',
  'zzz:Rina': '36% 8%',
  'zzz:Velina': '38% 10%',
  'zzz:Phoenix': '34% 10%',
  'zzz:NangongYu': '72% 12%',
  'zzz:Yuzuha': '54% 26%',
  'zzz:Vivian': '52% 26%',
  'zzz:Pyrois': '56% 12%',
  'zzz:Anby': '60% 8%',
  'zzz:Ben': '60% 10%',
  'zzz:Caesar': '62% 8%',
  'zzz:Cissia': '60% 8%',
  'zzz:Hugo': '60% 8%',
  'zzz:Nicole': '60% 8%',
  'zzz:Seed': '62% 8%',
  'zzz:Lycaon': '62% 8%',
  'zzz:Harumasa': '42% 8%',
  'zzz:Trigger': '38% 8%',
  'zzz:Manato': '42% 8%',
  'zzz:Pulchra': '44% 8%',
  // Arknights: Endfield
  'endfield:catcher': '64% 8%',
  // Genshin Impact (retratos 3:4 recortados de busto em public/genshin/cards/)
  'genshin:arlecchino': '48% 10%',
  'genshin:bennett': '52% 10%',
  'genshin:kazuha': '48% 10%',
  'genshin:raiden': '48% 8%',
  // Honkai: Star Rail (retratos verticais oficiais em public/starrail/cards/)
  'star-rail:acheron': '46% 10%',
  'star-rail:black-swan': '44% 10%',
  'star-rail:castorice': '52% 10%',
  'star-rail:cyrene': '50% 10%',
  'star-rail:gallagher': '44% 10%',
  'star-rail:hyacine': '50% 10%',
  'star-rail:kafka': '46% 10%',
  'star-rail:phainon': '50% 10%',
  'star-rail:robin': '52% 8%',
  'star-rail:the-herta': '56% 12%',
  'star-rail:tingyun': '52% 10%',
  'star-rail:tribbie': '50% 12%',
}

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

/** [slug, nome, estrelas] dos personagens de Genshin Impact */
const GENSHIN: [string, string, 4 | 5][] = [
  ['furina', 'Furina', 5],
  ['neuvillette', 'Neuvillette', 5],
  ['mavuika', 'Mavuika', 5],
  ['arlecchino', 'Arlecchino', 5],
  ['xilonen', 'Xilonen', 5],
  ['citlali', 'Citlali', 5],
  ['nahida', 'Nahida', 5],
  ['kazuha', 'Kaedehara Kazuha', 5],
  ['raiden', 'Shogun Raiden', 5],
  ['yelan', 'Yelan', 5],
  ['zhongli', 'Zhongli', 5],
  ['navia', 'Navia', 5],
  ['columbina', 'Columbina', 5],
  ['skirk', 'Skirk', 5],
  ['escoffier', 'Escoffier', 5],
  ['flins', 'Flins', 5],
  ['ineffa', 'Ineffa', 5],
  ['varesa', 'Varesa', 5],
  ['clorinde', 'Clorinde', 5],
  ['bennett', 'Bennett', 4],
  ['xiangling', 'Xiangling', 4],
  ['xingqiu', 'Xingqiu', 4],
  ['fischl', 'Fischl', 4],
  ['kuki-shinobu', 'Kuki Shinobu', 4],
  ['chevreuse', 'Chevreuse', 4],
  ['iansan', 'Iansan', 4],
]

/** [slug, nome, estrelas] dos personagens de Honkai: Star Rail */
const STAR_RAIL: [string, string, 4 | 5][] = [
  ['acheron', 'Acheron', 5],
  ['firefly', 'Vaga-lume', 5],
  ['feixiao', 'Feixiao', 5],
  ['castorice', 'Castorice', 5],
  ['the-herta', 'A Herta', 5],
  ['sunday', 'Sunday', 5],
  ['robin', 'Robin', 5],
  ['ruan-mei', 'Ruan Mei', 5],
  ['aventurine', 'Aventurine', 5],
  ['lingsha', 'Lingsha', 5],
  ['kafka', 'Kafka', 5],
  ['black-swan', 'Cisne Negro', 5],
  ['tribbie', 'Tribbie', 5],
  ['hyacine', 'Hyacine', 5],
  ['phainon', 'Phainon', 5],
  ['anaxa', 'Anaxa', 5],
  ['fugue', 'Fugue', 5],
  ['jiaoqiu', 'Jiaoqiu', 5],
  ['cyrene', 'Cyrene', 5],
  ['yao-guang', 'Yao Guang', 5],
  ['gallagher', 'Gallagher', 4],
  ['pela', 'Pela', 4],
  ['tingyun', 'Tingyun', 4],
  ['herta', 'Herta', 4],
  ['march-7th-hunt', '7 de Março · Caça', 4],
  ['moze', 'Moze', 4],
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
    pos: PULL_POS[`zzz:${key}`],
  })),
  ...SILVER_PALACE.map(([slug, name, stars]): RosterEntry => ({
    game: 'silver-palace',
    id: slug,
    name,
    rarity: stars,
    mark: stars === 5 ? '5★' : '4★',
    href: `#/silver-palace/personagens/${slug}`,
    img: `${BASE}silverpalace/art/${slug}.webp`,
    pos: PULL_POS[`silver-palace:${slug}`],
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
    pos: PULL_POS[`endfield:${slug}`],
  })),
  ...GENSHIN.map(([slug, name, stars]): RosterEntry => ({
    game: 'genshin',
    id: slug,
    name,
    rarity: stars,
    mark: stars === 5 ? '5★' : '4★',
    href: `#/genshin/personagens/${slug}`,
    img: `${BASE}genshin/cards/${slug}.webp`,
    pos: PULL_POS[`genshin:${slug}`],
  })),
  ...STAR_RAIL.map(([slug, name, stars]): RosterEntry => ({
    game: 'star-rail',
    id: slug,
    name,
    rarity: stars,
    mark: stars === 5 ? '5★' : '4★',
    href: `#/star-rail/personagens/${slug}`,
    img: `${BASE}starrail/cards/${slug}.webp`,
    pos: PULL_POS[`star-rail:${slug}`],
  })),
]
