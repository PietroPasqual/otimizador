/**
 * Outras páginas sobre cada personagem, em sites de guias (todas em inglês). Só entram endereços conferidos em
 * 18/11/2026: o índice de personagens do Kaiden e do ZeroLuck, e as páginas do Prydwen e do Icy Veins que aparecem
 * nas buscas. Todos esses sites usam dados dos betas fechados.
 */
export interface ExternalLink {
  site: string
  url: string
  /** o que a página tem, em poucas palavras */
  what: string
}

const kaiden = (slug: string): ExternalLink => ({
  site: 'Kaiden',
  url: `https://www.kaiden.gg/silver-palace/characters/${slug}/`,
  what: 'Habilidades, stats e times',
})
const zeroluck = (slug: string): ExternalLink => ({
  site: 'ZeroLuck',
  url: `https://zeroluck.gg/silver-palace/characters/${slug}/`,
  what: 'Perfil e arte oficial',
})
const prydwen = (slug: string): ExternalLink => ({
  site: 'Prydwen',
  url: `https://www.prydwen.gg/silver-palace/characters/${slug}`,
  what: 'Kit completo (dados do beta 2)',
})
const spm = (slug: string): ExternalLink => ({
  site: 'Silver Palace Meta',
  url: `https://www.silverpalacemeta.com/characters/${slug}`,
  what: 'Ficha completa: custos, falas e presentes',
})

export const CHARACTER_LINKS: Record<string, ExternalLink[]> = {
  hugin: [spm('hugin'), kaiden('hugin-1002'), zeroluck('the-detective')],
  munin: [spm('munin'), kaiden('munin-1001'), zeroluck('the-detective')],
  cinderella: [
    spm('cinderella'),
    kaiden('ashley-1501'),
    prydwen('ashley'),
    zeroluck('ashley'),
    { site: 'Icy Veins', url: 'https://www.icy-veins.com/silver-palace/cinderella-profile-skills', what: 'Habilidades e Psyches' },
  ],
  'red-rose': [spm('red-rose'), kaiden('red-rose-1504'), zeroluck('red-rose')],
  rex: [
    spm('rex'),
    kaiden('rex-1503'),
    prydwen('rex'),
    { site: 'Icy Veins', url: 'https://www.icy-veins.com/silver-palace/rex-profile-skills', what: 'Habilidades e Psyches' },
  ],
  argos: [spm('argos'), kaiden('argos-1007'), prydwen('argos'), zeroluck('argos')],
  'cynthia-ii': [spm('cynthia-ii'), kaiden('cynthia-ii-1505'), zeroluck('cynthia-ii')],
  bentham: [spm('bentham'), kaiden('bentham-1008'), prydwen('bentham')],
  lorin: [spm('lorin'), kaiden('lorin-1006'), zeroluck('lorin')],
  firtho: [spm('firtho'), kaiden('firtho-1003'), zeroluck('firtho')],
  'captain-kaboom': [spm('captain-kaboom'), kaiden('captain-kaboom-1009')],
  gratia: [spm('gratia'), kaiden('gratia-1502'), prydwen('gratia')],
  gucia: [spm('gucia'), kaiden('gucia-1016')],
  alf: [spm('alf'), kaiden('alf-1004'), zeroluck('alf')],
  grimm: [spm('grimm'), kaiden('grimm-1005')],
}

/** Páginas gerais sobre o elenco. */
export const ROSTER_LINKS: ExternalLink[] = [
  { site: 'Silver Palace (site oficial)', url: 'https://silverpalace.elementagames.com/en-us', what: 'Elementa: notícias e pré-registro' },
  { site: 'Silver Palace Meta', url: 'https://www.silverpalacemeta.com/characters', what: 'Os 15 personagens com kit e custos' },
  { site: 'Kaiden', url: 'https://www.kaiden.gg/silver-palace/characters/', what: 'Fichas de habilidades e stats' },
  { site: 'ZeroLuck', url: 'https://zeroluck.gg/silver-palace/characters/', what: 'Perfis e arte oficial' },
  { site: 'Mobalytics', url: 'https://mobalytics.gg/gamebase/previews/silver-palace-characters', what: 'Resumo do elenco do beta 2' },
]
