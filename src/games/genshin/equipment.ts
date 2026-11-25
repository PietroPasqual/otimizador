import type { GiWeaponType } from './meta'

/**
 * Conjuntos de Artefatos (4 peças) e Armas recomendados nas fichas de Genshin Impact, em português.
 */

export interface GiArtifactInfo {
  icon: string
  twoPiece: string
  fourPiece: string
  domain: string
}

export interface GiWeaponInfo {
  icon: string
  type: GiWeaponType
  rarity: 4 | 5
  baseAtk: number
  substat: string
  passive: string
}

export const ARTIFACTS = {
  'Caçador das Sombras': {
    icon: 'cacador-das-sombras',
    twoPiece: 'Dano de Ataque Normal e Carregado +15%',
    fourPiece: 'Quando a Vida atual aumenta ou diminui, a Taxa Crítica aumenta em +12% por 5 s (máx. 3 acúmulos = +36% Taxa Crít.).',
    domain: 'Fim do Pecado (Fontaine) / Relicário',
  },
  'Trupe Dourada': {
    icon: 'trupe-dourada',
    twoPiece: 'Dano da Habilidade Elemental +20%',
    fourPiece: 'Aumenta o Dano da Habilidade Elemental em +25%. Quando o portador está fora de campo, o Dano da Habilidade Elemental aumenta em mais +25% (total +70%).',
    domain: 'Fim do Pecado (Fontaine) / Relicário',
  },
  'Códice de Obsidiana': {
    icon: 'codice-de-obsidiana',
    twoPiece: 'Enquanto estiver em Bênção do Espírito da Noite e em campo, o Dano causado aumenta em +15%',
    fourPiece: 'Após consumir 1 ponto de Espírito da Noite em campo, a Taxa Crítica aumenta em +40% por 6 s.',
    domain: 'Santuário dos Espíritos Arco-Íris (Natlan)',
  },
  'Pergaminho do Herói da Cidade de Cinzas': {
    icon: 'pergaminho-do-heroi',
    twoPiece: 'Quando um membro próximo desencadeia uma Explosão do Espírito da Noite, o portador recupera 6 de Energia Elemental',
    fourPiece: 'Ao desencadear uma reação com seu elemento, todos os membros ganham +12% de Bônus de Dano dos elementos envolvidos por 15 s; se o portador estiver em Bênção do Espírito da Noite, ganha mais +28% por 20 s (total +40% de Dano Elemental).',
    domain: 'Santuário dos Espíritos Arco-Íris (Natlan)',
  },
  'Fragmento da Harmonia Fantasiosa': {
    icon: 'harmonia-fantasiosa',
    twoPiece: 'ATQ +18%',
    fourPiece: 'Quando o valor de um Contrato de Vida aumenta ou diminui, o portador causa +18% de Dano por 6 s (máx. 3 acúmulos = +54% de Dano).',
    domain: 'Teatro Desbotado (Fontaine)',
  },
  'Sombra Verde': {
    icon: 'sombra-verde',
    twoPiece: 'Bônus de Dano Anemo +15%',
    fourPiece: 'Aumenta o Dano de Redemoinho em +60% e reduz a Resistência Elemental do inimigo ao elemento absorvido no Redemoinho em -40% por 10 s.',
    domain: 'Vale das Lembranças (Mondstadt) / Relicário',
  },
  'Selo da Insulação': {
    icon: 'selo-da-insulacao',
    twoPiece: 'Recarga de Energia +20%',
    fourPiece: 'Aumenta o Dano do Supremo em 25% da Recarga de Energia total, até o limite de +75% de Bônus de Dano do Supremo (com 300% de Recarga).',
    domain: 'Jardim do Outono (Inazuma) / Relicário',
  },
  'Memórias da Floresta': {
    icon: 'memorias-da-floresta',
    twoPiece: 'Bônus de Dano Dendro +15%',
    fourPiece: 'Após a Habilidade Elemental ou o Supremo atingir inimigos, a Resistência Dendro dos alvos cai em -30% por 8 s (funciona mesmo fora de campo).',
    domain: 'Torre do Esclarecimento Solitário (Sumeru) / Relicário',
  },
  'Sonhos Dourados': {
    icon: 'sonhos-dourados',
    twoPiece: 'Proficiência Elemental +80',
    fourPiece: 'Ao desencadear reação elemental, ganha por 8 s: +14% de ATQ para cada aliado do mesmo elemento e +50 de Proficiência Elemental para cada aliado de elemento diferente (até 3 aliados).',
    domain: 'Torre do Esclarecimento Solitário (Sumeru) / Relicário',
  },
  'Flor do Paraíso Perdido': {
    icon: 'paraiso-perdido',
    twoPiece: 'Proficiência Elemental +80',
    fourPiece: 'Aumenta o dano de Florescimento, Superflorescimento e Germinação do portador em +40%, mais até +40% adicional ao acumular 4 ativações (total +80% de dano nas sementes).',
    domain: 'Domínio da Cidade de Ouro (Sumeru) / Relicário',
  },
  'Antigo Ritual Real': {
    icon: 'antigo-ritual-real',
    twoPiece: 'Dano do Supremo +20%',
    fourPiece: 'Usar o Supremo aumenta o ATQ de todos os membros da equipe em +20% por 12 s (não acumula).',
    domain: 'Lago Claro e Caverna da Montanha / Relicário',
  },
  'Millelith Firmes': {
    icon: 'millelith-firmes',
    twoPiece: 'Vida +20%',
    fourPiece: 'Quando a Habilidade Elemental atinge um inimigo, o ATQ de todos os membros da equipe aumenta em +20% e a Força do Escudo aumenta em +30% por 3 s (ativa fora de campo a cada 0,5 s).',
    domain: 'Guardião da Montanha / Relicário',
  },
  'Sussurro Noturno na Floresta Ecoante': {
    icon: 'sussurro-noturno',
    twoPiece: 'ATQ +18%',
    fourPiece: 'Após usar a Habilidade Elemental, ganha +20% de Bônus de Dano Geo por 10 s; sob um escudo criado por Cristalização, esse efeito aumenta em 150% (total +50% Dano Geo).',
    domain: 'Cachoeira Próxima à Cidade (Fontaine)',
  },
  'Epílogo do Corredor': {
    icon: 'epilogo-do-corredor',
    twoPiece: 'Bônus de Dano Cryo +15%',
    fourPiece: 'Enquanto o portador estiver com 0 de Energia Elemental, o Dano de Ataque Normal aumenta em +60% e o Dano do Supremo aumenta em +60% (alternando janelas de 6 s entre Normal e Supremo).',
    domain: 'Galeria Abandonada (Natlan)',
  },
  'Juramento da Noite Eterna': {
    icon: 'juramento-da-noite-eterna',
    twoPiece: 'Dano de Ataque Imersivo +25%',
    fourPiece: 'Atingir Ataque Imersivo, Carregado ou Habilidade Elemental concede 1/2/2 acúmulos de Brilho Eterno (+15% Dano de Ataque Imersivo por acúmulo, máx. 5 acúmulos = +75%, totalizando +100% com 2p!).',
    domain: 'Galeria Abandonada (Natlan)',
  },
  'Noite da Revelação do Céu': {
    icon: 'noite-da-revelacao',
    twoPiece: 'Proficiência Elemental +80',
    fourPiece: 'Quando aliados desencadeiam Reações Lunares com o portador ativo, ganha +15% / +30% de Taxa Crítica (Presságio Lunar Inicial / Cheio) e +10% de Dano de Reações Lunares para o time por efeito distinto.',
    domain: 'Santuário da Geada Lunar (Nod-Krai)',
  },
  'Serenata da Lua de Seda': {
    icon: 'serenata-da-lua',
    twoPiece: 'Recarga de Energia +20%',
    fourPiece: 'Ao causar Dano Elemental (mesmo fora de campo!), concede +60 / +120 de Proficiência Elemental a toda a equipe conforme o Presságio Lunar (Inicial / Cheio) e +10% de Dano de Reações Lunares por efeito distinto.',
    domain: 'Santuário da Geada Lunar (Nod-Krai)',
  },
} satisfies Record<string, GiArtifactInfo>

export const WEAPONS = {
  'Esplendor das Águas Silenciosas': {
    icon: 'esplendor-das-aguas',
    type: 'Espada',
    rarity: 5,
    baseAtk: 542,
    substat: '+88,2% Dano Crítico',
    passive: 'Quando a Vida do portador varia, o Dano da Habilidade Elemental sobe até +24%; quando a Vida de aliados varia, a Vida Máxima do portador sobe até +28%.',
  },
  'Rito do Fluxo Eterno': {
    icon: 'rito-do-fluxo-eterno',
    type: 'Catalisador',
    rarity: 5,
    baseAtk: 542,
    substat: '+88,2% Dano Crítico',
    passive: 'Vida +16%. Quando a Vida aumenta ou diminui, o Dano de Ataque Carregado aumenta em +14% por 4 s (até 3 acúmulos = +42%) e restaura 8 de Energia a cada 12 s.',
  },
  'Mil Sóis Ardentes': {
    icon: 'mil-sois-ardentes',
    type: 'Espadão',
    rarity: 5,
    baseAtk: 741,
    substat: '+11,0% Taxa Crítica',
    passive: 'Ao usar Habilidade ou Supremo, ganha Brilho Escaldante (+20% Dano Crít. e +28% ATQ); sob Bênção do Espírito da Noite, os efeitos aumentam em +75% (total +35% Dano Crít. e +49% ATQ).',
  },
  'Semblante da Lua Carmesim': {
    icon: 'semblante-da-lua-carmesim',
    type: 'Lança',
    rarity: 5,
    baseAtk: 674,
    substat: '+22,1% Taxa Crítica',
    passive: 'Ataque Carregado concede Contrato de Vida de 25% da Vida Máx. Enquanto possuir Contrato de Vida, ganha +12% de Dano (e mais +24% se o Contrato for >= 30% da Vida Máx., total +36% de Dano).',
  },
  'Canção da Patrulha do Pico': {
    icon: 'cancao-da-patrulha',
    type: 'Espada',
    rarity: 5,
    baseAtk: 542,
    substat: '+82,7% DEF',
    passive: 'Ataques Normais concedem +16% DEF e +20% Dano Elemental próprio; com 2 acúmulos, todos os aliados próximos ganham +8% de Bônus de Dano Elemental por cada 1.000 de DEF do portador (até +25,6% para a equipe com 3.200 DEF).',
  },
  'Vigília do Chamador de Estrelas': {
    icon: 'vigilia-do-chamador',
    type: 'Catalisador',
    rarity: 5,
    baseAtk: 542,
    substat: '+265 Proficiência Elemental',
    passive: 'Aumenta a Proficiência Elemental em mais +100. Após o portador criar um escudo, o personagem ativo em campo causa +28% de Dano aos inimigos próximos por 15 s.',
  },
  'Sonhos Flutuantes das Mil Noites': {
    icon: 'sonhos-flutuantes',
    type: 'Catalisador',
    rarity: 5,
    baseAtk: 542,
    substat: '+265 Proficiência Elemental',
    passive: 'Concede +32 PE ou +10% Dano Elemental ao portador por aliado, além de dar +40 de Proficiência Elemental a todos os outros membros da equipe.',
  },
  'Juramento pela Liberdade': {
    icon: 'juramento-pela-liberdade',
    type: 'Espada',
    rarity: 5,
    baseAtk: 608,
    substat: '+198 Proficiência Elemental',
    passive: '+10% de Dano. Desencadear 2 reações elementais concede à equipe +20% de ATQ e +16% de Dano de Ataque Normal, Carregado e Imersivo por 12 s.',
  },
  'Luz do Cortador de Grama': {
    icon: 'luz-do-cortador-de-grama',
    type: 'Lança',
    rarity: 5,
    baseAtk: 608,
    substat: '+55,1% Recarga de Energia',
    passive: 'Converte 28% da Recarga de Energia acima de 100% em ATQ (até +80% ATQ) e concede +30% de Recarga de Energia por 12 s após usar o Supremo.',
  },
  'Aqua Simulacra': {
    icon: 'aqua-simulacra',
    type: 'Arco',
    rarity: 5,
    baseAtk: 542,
    substat: '+88,2% Dano Crítico',
    passive: 'Vida +16%. Quando há inimigos por perto, o Dano causado pelo portador aumenta em +20%, esteja ele em campo ou fora de campo.',
  },
  'Veredito': {
    icon: 'veredito',
    type: 'Espadão',
    rarity: 5,
    baseAtk: 674,
    substat: '+22,1% Taxa Crítica',
    passive: 'ATQ +20%. Quando aliados coletam fragmentos de Cristalização, o portador ganha até 2 Selos que aumentam o Dano da Habilidade Elemental em +18% cada (+36% total).',
  },
  'Falcão': {
    icon: 'falcao',
    type: 'Espada',
    rarity: 5,
    baseAtk: 674,
    substat: '+41,3% Bônus de Dano Físico',
    passive: 'O maior ATQ Base entre as espadas do jogo (674 no nv. 90): maximiza ao limite o buff de ATQ Plano do Supremo de Bennett.',
  },
  'Azul Brilhante': {
    icon: 'azul-brilhante',
    type: 'Espada',
    rarity: 5,
    baseAtk: 674,
    substat: '+22,1% Taxa Crítica',
    passive: 'Assinatura de Skirk: por 12 s após usar a Habilidade Elemental, ganha +24% de ATQ; enquanto o portador possui 0 de Energia Elemental, ganha mais +24% de ATQ (+48% total!) e +40% de Dano Crítico.',
  },
  'Absolvição': {
    icon: 'absolvicao',
    type: 'Espada',
    rarity: 5,
    baseAtk: 674,
    substat: '+44,1% Dano Crítico',
    passive: 'Assinatura de Clorinde: concede mais +20% de Dano Crítico passivo e, sempre que o valor de um Contrato de Vida aumenta, soma +16% de Dano causado por 6 s (até 3 acúmulos = +48% de Dano!).',
  },
  'Sinfonista de Aromas': {
    icon: 'sinfonista-de-aromas',
    type: 'Lança',
    rarity: 5,
    baseAtk: 608,
    substat: '+66,2% Dano Crítico',
    passive: 'Assinatura de Escoffier (e BiS de Iansan!): +12% ATQ (+24% fora de campo). Ao curar um aliado, concede +32% de ATQ por 3 s tanto ao portador quanto ao personagem curado!',
  },
  'Resplendor Fragmentado': {
    icon: 'resplendor-fragmentado',
    type: 'Lança',
    rarity: 5,
    baseAtk: 608,
    substat: '+66,2% Dano Crítico',
    passive: 'Assinatura de Ineffa: após usar Habilidade ou Supremo, ganha +24% de ATQ por 20 s; ao criar um escudo nesse período, aumenta o Dano de Carga Lunar de toda a equipe em +40%!',
  },
  'Ruínas Ensanguentadas': {
    icon: 'ruinas-ensanguentadas',
    type: 'Lança',
    rarity: 5,
    baseAtk: 674,
    substat: '+22,1% Taxa Crítica',
    passive: 'Assinatura de Flins: aumenta o Dano de Carga Lunar em +36% após o Supremo; ao desencadear Carga Lunar, concede +28% de Dano Crítico por 6 s e regenera 12 de Energia.',
  },
  'Coração Resplandecente': {
    icon: 'coracao-resplandecente',
    type: 'Catalisador',
    rarity: 5,
    baseAtk: 674,
    substat: '+44,1% Dano Crítico',
    passive: 'Assinatura de Varesa: +28% de ATQ permanente e acumula até +68% de Dano Crítico nos Ataques Imersivos após usar Ataque Imersivo e Habilidade/Supremo.',
  },
  'Cortinas Noturnas': {
    icon: 'cortinas-noturnas',
    type: 'Catalisador',
    rarity: 5,
    baseAtk: 542,
    substat: '+88,2% Dano Crítico',
    passive: 'Assinatura de Columbina: +10% Vida Máx. Ao desencadear ou causar dano de Reações Lunares (mesmo fora de campo!), regenera 14 de Energia e concede mais +14% Vida Máx. e +60% Dano Crítico de Reações Lunares.',
  },
  'Espada de Favonius': {
    icon: 'espada-de-favonius',
    type: 'Espada',
    rarity: 4,
    baseAtk: 454,
    substat: '+61,3% Recarga de Energia',
    passive: 'Acertos Críticos têm até 100% de chance (R5) de gerar 3 partículas elementais neutras (6 de Energia clara) a cada 6 s para toda a equipe.',
  },
  'Lança de Favonius': {
    icon: 'lanca-de-favonius',
    type: 'Lança',
    rarity: 4,
    baseAtk: 565,
    substat: '+30,6% Recarga de Energia',
    passive: 'Acertos Críticos têm até 100% de chance (R5) de gerar 3 partículas elementais neutras a cada 6 s, reduzindo em 15–25% a necessidade de Recarga da equipe.',
  },
  'A Fisgada': {
    icon: 'a-fisgada',
    type: 'Lança',
    rarity: 4,
    baseAtk: 510,
    substat: '+45,9% Recarga de Energia',
    passive: 'Arma 100% gratuita de pesca em Inazuma (R5): aumenta o Dano do Supremo em +32% e a Taxa Crítica do Supremo em +12%.',
  },
  'Cruzamento de Fleuve Cendre': {
    icon: 'fleuve-cendre',
    type: 'Espada',
    rarity: 4,
    baseAtk: 510,
    substat: '+45,9% Recarga de Energia',
    passive: 'Arma gratuita de pesca em Fontaine (R5): aumenta a Taxa Crítica da Habilidade Elemental em +16% e concede +32% de Recarga de Energia por 5 s após usar a Habilidade.',
  },
  'Espada do Sacrifício': {
    icon: 'espada-do-sacrificio',
    type: 'Espada',
    rarity: 4,
    baseAtk: 454,
    substat: '+61,3% Recarga de Energia',
    passive: 'Ao causar dano com a Habilidade Elemental, tem até 80% de chance (R5) de redefinir sua recarga imediatamente (essencial para o chute duplo de Xingqiu).',
  },
  'Último Acorde': {
    icon: 'ultimo-acorde',
    type: 'Arco',
    rarity: 4,
    baseAtk: 510,
    substat: '+165 Proficiência Elemental',
    passive: 'Aumenta o Dano da Habilidade Elemental e do Supremo em até +48% (R5), perfeito para Oz de Fischl em Intensificar.',
  },
  'Espinho de Ferro': {
    icon: 'espinho-de-ferro',
    type: 'Espada',
    rarity: 4,
    baseAtk: 510,
    substat: '+165 Proficiência Elemental',
    passive: 'Forjável gratuita: concede +165 de Proficiência Elemental e até +24% de Dano Elemental (R5), ideal para Kazuha, Clorinde F2P e Kuki Shinobu.',
  },
  'Sinfonia dos Indolentes': {
    icon: 'sinfonia-dos-indolentes',
    type: 'Catalisador',
    rarity: 4,
    baseAtk: 510,
    substat: '+55,1% Dano Crítico',
    passive: 'Ao entrar em campo, toca uma ária aleatória por 10 s (a cada 30 s) que concede +120% de ATQ, +96% de Bônus de Dano Elemental ou +480 de Proficiência Elemental no R5!',
  },
  'Histórias Extraordinárias de Caçadores de Dragões': {
    icon: 'historias-de-dragoes',
    type: 'Catalisador',
    rarity: 4,
    baseAtk: 401,
    substat: '+35,2% Vida',
    passive: 'Ao trocar de personagem, o novo membro que entra em campo ganha +48% de ATQ (R5) por 10 s (recarga de 20 s).',
  },
  'Espinha Dorsal da Serpente': {
    icon: 'espinha-dorsal-da-serpente',
    type: 'Espadão',
    rarity: 4,
    baseAtk: 510,
    substat: '+27,6% Taxa Crítica',
    passive: 'Em campo, acumula até +30% (R1) a +50% (R5) de Dano causado; excelente em equipes com escudo de Citlali ou Zhongli.',
  },
  'Borla Branca': {
    icon: 'borla-branca',
    type: 'Lança',
    rarity: 4,
    baseAtk: 401,
    substat: '+23,4% Taxa Crítica',
    passive: 'Encontrada em baús de Liyue (R5): aumenta o Dano de Ataque Normal em +48%, excelente opção acessível para Arlecchino junto a Bennett.',
  },
  'Protótipo Âmbar': {
    icon: 'prototipo-ambar',
    type: 'Catalisador',
    rarity: 4,
    baseAtk: 510,
    substat: '+41,3% Vida',
    passive: 'Forjável gratuita (R5): usar o Supremo regenera 18 de Energia para o portador e cura 18% da Vida de todos os membros da equipe ao longo de 6 s.',
  },
} satisfies Record<string, GiWeaponInfo>

export type GiArtifactName = keyof typeof ARTIFACTS
export type GiWeaponName = keyof typeof WEAPONS
