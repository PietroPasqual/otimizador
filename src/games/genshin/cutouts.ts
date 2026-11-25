/**
 * Quem tem o recorte oficial da página de Personagens (public/genshin/cutouts, baixado por
 * scripts/fetch-hoyo-site-backgrounds.py). O restante do elenco usa a ilustração de public/genshin/art.
 * Ao incluir um recorte novo, acrescente o slug aqui (o teste confere a lista com a pasta).
 */
export const CUTOUT_SLUGS: ReadonlySet<string> = new Set([
  'arlecchino',
  'bennett',
  'chevreuse',
  'citlali',
  'fischl',
  'furina',
  'kazuha',
  'kuki-shinobu',
  'mavuika',
  'nahida',
  'navia',
  'neuvillette',
  'raiden',
  'xiangling',
  'xilonen',
  'xingqiu',
  'yelan',
  'zhongli',
])
