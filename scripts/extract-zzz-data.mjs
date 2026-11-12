import { execSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const zoPath = resolve(process.argv[2] ?? process.env.ZO_PATH ?? '../genshin-optimizer')
const statsFile = join(zoPath, 'libs/zzz/stats/src/allStat_gen.json')
const localeDir = join(zoPath, 'libs/zzz/dm-localization/assets/locales/en')

if (!existsSync(statsFile)) {
  console.error(`allStat_gen.json não encontrado em ${zoPath}. Passe o caminho de um clone de frzyc/genshin-optimizer.`)
  process.exit(1)
}

const all = JSON.parse(readFileSync(statsFile, 'utf8'))
const outDir = resolve('src/games/zzz/data')
mkdirSync(outDir, { recursive: true })

const readName = (prefix, key) => {
  const file = join(localeDir, `${prefix}_${key}_gen.json`)
  if (!existsSync(file)) return key.replace(/([a-z])([A-Z0-9])/g, '$1 $2')
  return JSON.parse(readFileSync(file, 'utf8')).name ?? key
}

const LEVEL = 60
const PROMOTION = 5
const WENGINE_ATK_MULT_60 = 9.409
const WENGINE_MOD = 5

const round = (x, d = 6) => Math.round(x * 10 ** d) / 10 ** d

const agents = Object.entries(all.char).map(([key, c]) => {
  const promo = c.promotionStats[PROMOTION]
  const lvl = (stat) => c.stats[`${stat}_base`] + promo[stat] + c.stats[`${stat}_growth`] * (LEVEL - 1)
  const core = c.coreStats[c.coreStats.length - 1] ?? {}
  return {
    key,
    id: c.id,
    name: readName('char', key),
    rarity: c.rarity,
    attribute: c.attribute,
    specialty: c.specialty,
    faction: c.faction,
    base: {
      hp: round(lvl('hp')),
      atk: round(lvl('atk')),
      def: round(lvl('def')),
      impact: c.stats.impact,
      anomMas: c.stats.anomMas,
      anomProf: c.stats.anomProf,
      enerRegen: c.stats.enerRegen,
    },
    core,
  }
}).sort((a, b) => a.name.localeCompare(b.name))

const wengines = Object.entries(all.wengine).map(([key, w]) => ({
  key,
  name: readName('wengine', key),
  rarity: w.rarity,
  type: w.type,
  baseStat: w.base_statkey,
  baseValue: round(w.base_statvalue * (1 + WENGINE_ATK_MULT_60 + 0.8922 * WENGINE_MOD), 4),
  secondStat: w.second_statkey,
  secondValue: round(w.second_statvalue * (1 + 0.3 * WENGINE_MOD)),
})).sort((a, b) => a.name.localeCompare(b.name))

const discSetNames = Object.fromEntries(
  Object.keys(all.disc).map((key) => [key, readName('disc', key)]),
)

let commit = 'desconhecido'
try {
  commit = execSync('git rev-parse HEAD', { cwd: zoPath }).toString().trim()
} catch {}

writeFileSync(join(outDir, 'agents.json'), JSON.stringify(agents, null, 1) + '\n')
writeFileSync(join(outDir, 'wengines.json'), JSON.stringify(wengines, null, 1) + '\n')
writeFileSync(join(outDir, 'discSetNames.json'), JSON.stringify(discSetNames, null, 1) + '\n')
writeFileSync(
  join(outDir, 'meta.json'),
  JSON.stringify({ source: 'https://github.com/frzyc/genshin-optimizer', license: 'MIT', commit, level: LEVEL, wengineModification: WENGINE_MOD }, null, 1) + '\n',
)

console.log(`agentes: ${agents.length}, w-engines: ${wengines.length}, sets: ${Object.keys(discSetNames).length}, commit ${commit.slice(0, 8)}`)
