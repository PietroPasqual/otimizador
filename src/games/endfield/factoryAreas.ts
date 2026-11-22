/**
 * Guia por Área e Fábrica de Arknights: Endfield (Área do Vale — Valley IV · Área de Wuling + Si's Painting v1.6).
 * Separa cada área entre Fábrica Principal (Core AIC) e Fábricas Menores (Sub-PACs / Sub-Bases / Setores / Fazendas),
 * listando o melhor setup recomendado, blueprints pré-prontos (EFO01 ASIA e NA/EU), recursos essenciais com imagem
 * e itens produzidos com imagem + para que servem.
 */

import type { BlueprintCodePair } from './factoryBlueprints'

export type WorldAreaId = 'valley-iv' | 'wuling'

export type AicItemSlug =
  | 'originium-ore'
  | 'ferrium-ore'
  | 'amethyst-ore'
  | 'cuprium-ore'
  | 'clean-water'
  | 'sewage'
  | 'inergen-gas'
  | 'xiragen-gas'
  | 'dense-originium-powder'
  | 'sandleaf'
  | 'buckflower'
  | 'citrome'
  | 'yazhen'
  | 'buck-capsule-a'
  | 'hc-valley-battery'
  | 'canned-citrome'
  | 'industrial-explosives'
  | 'ferrium-parts'
  | 'xiranite'
  | 'heavy-xiranite'
  | 'sc-wuling-battery'
  | 'pyrrolite-parts'
  | 'pyrrolite-component'
  | 'xircon-effluent'
  | 'valley-stock-bill'
  | 'wuling-stock-bill'
  | 'double-yummy-feed'
  | 'inn-beverages'
  | 'refined-crops'

export type AicItemCategory =
  | 'minerio'
  | 'fluido'
  | 'gas'
  | 'botanica'
  | 'energia'
  | 'moeda'
  | 'gear'
  | 'consumivel'
  | 'pousada'

export interface AicItemMeta {
  slug: AicItemSlug
  name: string
  ptHint: string
  category: AicItemCategory
  categoryLabel: string
  image: string
}

export const AIC_ITEMS: Record<AicItemSlug, AicItemMeta> = {
  'originium-ore': {
    slug: 'originium-ore',
    name: 'Originium Ore',
    ptHint: 'Minério âmbar/dourado',
    category: 'minerio',
    categoryLabel: 'Minério',
    image: 'endfield/aic/originium-ore.webp',
  },
  'ferrium-ore': {
    slug: 'ferrium-ore',
    name: 'Ferrium Ore',
    ptHint: 'Minério metálico azul',
    category: 'minerio',
    categoryLabel: 'Minério',
    image: 'endfield/aic/ferrium-ore.webp',
  },
  'amethyst-ore': {
    slug: 'amethyst-ore',
    name: 'Amethyst Ore',
    ptHint: 'Cristal roxo translúcido',
    category: 'minerio',
    categoryLabel: 'Minério',
    image: 'endfield/aic/amethyst-ore.webp',
  },
  'cuprium-ore': {
    slug: 'cuprium-ore',
    name: 'Cuprium Ore',
    ptHint: 'Cristal cobre-avermelhado',
    category: 'minerio',
    categoryLabel: 'Minério (Wuling)',
    image: 'endfield/aic/cuprium-ore.webp',
  },
  'clean-water': {
    slug: 'clean-water',
    name: 'Clean Water',
    ptHint: 'Gota azul (Fluid Pumps)',
    category: 'fluido',
    categoryLabel: 'Fluido',
    image: 'endfield/aic/clean-water.webp',
  },
  sewage: {
    slug: 'sewage',
    name: 'Sewage (Efluente)',
    ptHint: 'Gota cinza-escura do Cuprium',
    category: 'fluido',
    categoryLabel: 'Subproduto',
    image: 'endfield/aic/sewage.webp',
  },
  'inergen-gas': {
    slug: 'inergen-gas',
    name: 'Inergen',
    ptHint: 'Nuvem de gás azul-celeste',
    category: 'gas',
    categoryLabel: 'Gás (v1.4+)',
    image: 'endfield/aic/inergen-gas.webp',
  },
  'xiragen-gas': {
    slug: 'xiragen-gas',
    name: 'Xiragen',
    ptHint: 'Nuvem de gás verde-clara',
    category: 'gas',
    categoryLabel: 'Gás (v1.4+)',
    image: 'endfield/aic/xiragen-gas.webp',
  },
  'dense-originium-powder': {
    slug: 'dense-originium-powder',
    name: 'Dense Originium Powder',
    ptHint: 'Cubo âmbar (Metastorage)',
    category: 'minerio',
    categoryLabel: 'Insumo Refinado',
    image: 'endfield/aic/dense-originium-powder.webp',
  },
  sandleaf: {
    slug: 'sandleaf',
    name: 'Sandleaf',
    ptHint: 'Flor amarela do deserto',
    category: 'botanica',
    categoryLabel: 'Botânica',
    image: 'endfield/aic/sandleaf.webp',
  },
  buckflower: {
    slug: 'buckflower',
    name: 'Buckflower',
    ptHint: 'Arbusto verde c/ frutos laranja',
    category: 'botanica',
    categoryLabel: 'Botânica',
    image: 'endfield/aic/buckflower.webp',
  },
  citrome: {
    slug: 'citrome',
    name: 'Citrome',
    ptHint: 'Ramo c/ frutas cítricas amarelas',
    category: 'botanica',
    categoryLabel: 'Botânica',
    image: 'endfield/aic/citrome.webp',
  },
  yazhen: {
    slug: 'yazhen',
    name: 'Yazhen',
    ptHint: 'Planta verde c/ brotos rosados',
    category: 'botanica',
    categoryLabel: 'Botânica (Wuling)',
    image: 'endfield/aic/yazhen.webp',
  },
  'buck-capsule-a': {
    slug: 'buck-capsule-a',
    name: 'Buck Capsule [A]',
    ptHint: 'Pack branco e vermelho [A]',
    category: 'consumivel',
    categoryLabel: 'Stock Bills & Cura',
    image: 'endfield/aic/buck-capsule-a.webp',
  },
  'hc-valley-battery': {
    slug: 'hc-valley-battery',
    name: 'HC Valley Battery',
    ptHint: 'Cilindro branco [03] faixa roxa',
    category: 'energia',
    categoryLabel: 'Energia (1.100 W)',
    image: 'endfield/aic/hc-valley-battery.webp',
  },
  'canned-citrome': {
    slug: 'canned-citrome',
    name: 'Canned Citrome [C]',
    ptHint: 'Lata metálica c/ rótulo amarelo',
    category: 'consumivel',
    categoryLabel: 'Outpost & Cura',
    image: 'endfield/aic/canned-citrome.webp',
  },
  'industrial-explosives': {
    slug: 'industrial-explosives',
    name: 'Industrial Explosive',
    ptHint: 'Cilindros metálicos núcleo laranja',
    category: 'consumivel',
    categoryLabel: 'Exploração & Combate',
    image: 'endfield/aic/industrial-explosives.webp',
  },
  'ferrium-parts': {
    slug: 'ferrium-parts',
    name: 'Ferrium Part',
    ptHint: 'Placa/módulo azul metálico',
    category: 'gear',
    categoryLabel: 'Construção & Peças',
    image: 'endfield/aic/ferrium-parts.webp',
  },
  xiranite: {
    slug: 'xiranite',
    name: 'Xiranite',
    ptHint: 'Malha cristalina verde-escura',
    category: 'gear',
    categoryLabel: 'Liga Base (Wuling)',
    image: 'endfield/aic/xiranite.webp',
  },
  'heavy-xiranite': {
    slug: 'heavy-xiranite',
    name: 'Heavy Xiranite',
    ptHint: 'Estrutura verde luminosa densa',
    category: 'gear',
    categoryLabel: 'Gear Gold T4',
    image: 'endfield/aic/heavy-xiranite.webp',
  },
  'sc-wuling-battery': {
    slug: 'sc-wuling-battery',
    name: 'SC Wuling Battery',
    ptHint: 'Célula preta e verde [02]',
    category: 'energia',
    categoryLabel: 'Energia (3.200 W)',
    image: 'endfield/aic/sc-wuling-battery.webp',
  },
  'pyrrolite-parts': {
    slug: 'pyrrolite-parts',
    name: 'Pyrrolite Part',
    ptHint: 'Módulo vermelho-laranja brilhante',
    category: 'gear',
    categoryLabel: 'Outpost Nv. 4 & Lucro',
    image: 'endfield/aic/pyrrolite-parts.webp',
  },
  'pyrrolite-component': {
    slug: 'pyrrolite-component',
    name: 'Pyrrolite Component',
    ptHint: 'Disco/turbina laranja e ouro',
    category: 'gear',
    categoryLabel: 'Gear Gold T4',
    image: 'endfield/aic/pyrrolite-component.webp',
  },
  'xircon-effluent': {
    slug: 'xircon-effluent',
    name: 'Xircon Effluent',
    ptHint: 'Gota verde brilhante purificada',
    category: 'fluido',
    categoryLabel: 'Reciclagem (-600 W)',
    image: 'endfield/aic/xircon-effluent.webp',
  },
  'valley-stock-bill': {
    slug: 'valley-stock-bill',
    name: 'Valley Stock Bill',
    ptHint: 'Cédulas verde-amarelo de Valley IV',
    category: 'moeda',
    categoryLabel: 'Moeda (Valley IV)',
    image: 'endfield/aic/valley-stock-bill.webp',
  },
  'wuling-stock-bill': {
    slug: 'wuling-stock-bill',
    name: 'Wuling Stock Bill',
    ptHint: 'Cédulas azul-turquesa de Wuling',
    category: 'moeda',
    categoryLabel: 'Moeda (Wuling)',
    image: 'endfield/aic/wuling-stock-bill.webp',
  },
  'double-yummy-feed': {
    slug: 'double-yummy-feed',
    name: 'Double-Yummy Feed',
    ptHint: 'Saco branco e laranja do Rancho',
    category: 'pousada',
    categoryLabel: 'Rancho (v1.6)',
    image: 'endfield/aic/double-yummy-feed.webp',
  },
  'inn-beverages': {
    slug: 'inn-beverages',
    name: 'Bottled Duskberry Juice & Milk',
    ptHint: 'Garrafa rosa / bebidas da Pousada',
    category: 'pousada',
    categoryLabel: 'Pousada (v1.6)',
    image: 'endfield/aic/inn-beverages.webp',
  },
  'refined-crops': {
    slug: 'refined-crops',
    name: 'Cabbage [A] & Culturas (24 Slots)',
    ptHint: 'Culturas refinadas + 6 comuns',
    category: 'pousada',
    categoryLabel: 'Fazenda 24 Slots',
    image: 'endfield/aic/refined-crops.webp',
  },
}

export type AicFacilitySlug =
  | 'pac'
  | 'sub-pac'
  | 'thermal-bank'
  | 'refining-unit'
  | 'shredding-unit'
  | 'grinding-unit'
  | 'moulding-unit'
  | 'fitting-unit'
  | 'filling-unit'
  | 'packaging-unit'
  | 'gearing-unit'
  | 'seed-picking-unit'
  | 'planting-unit'
  | 'protocol-stash'
  | 'forge-of-the-sky'
  | 'expanded-crucible'
  | 'water-treatment-unit'
  | 'fluid-pump'
  | 'gas-extractor'
  | 'gas-reactor-globe'
  | 'solid-gas-transmuting-unit'
  | 'sprinkler'

export interface AicFacilityMeta {
  slug: AicFacilitySlug
  name: string
  role: string
  image: string
}

export const AIC_FACILITIES: Record<AicFacilitySlug, AicFacilityMeta> = {
  pac: {
    slug: 'pac',
    name: 'Protocol Automation-Core (PAC)',
    role: 'Núcleo central da base + Depot Bus + energia inicial',
    image: 'endfield/facilities/pac.webp',
  },
  'sub-pac': {
    slug: 'sub-pac',
    name: 'Sub-PAC',
    role: 'Núcleo das fábricas menores / sub-bases e Outposts',
    image: 'endfield/facilities/sub-pac.webp',
  },
  'thermal-bank': {
    slug: 'thermal-bank',
    name: 'Thermal Bank',
    role: 'Queima baterias (40 s): HC 1.100 W · LC 1.600 W · SC 3.200 W',
    image: 'endfield/facilities/thermal-bank.webp',
  },
  'refining-unit': {
    slug: 'refining-unit',
    name: 'Refining Unit',
    role: 'Funde minérios em lingotes, Steel, Carbon e Cuprium (+ Sewage)',
    image: 'endfield/facilities/refining-unit.webp',
  },
  'shredding-unit': {
    slug: 'shredding-unit',
    name: 'Shredding Unit',
    role: 'Tritura minérios e plantas em pós base (Originium, Ferrium, Citrome, Sandleaf)',
    image: 'endfield/facilities/shredding-unit.webp',
  },
  'grinding-unit': {
    slug: 'grinding-unit',
    name: 'Grinding Unit',
    role: 'Mistura 2 pós + 1 Sandleaf Powder → pós densos/moídos (DOP, Dense Ferrium, Ground Buckflower)',
    image: 'endfield/facilities/grinding-unit.webp',
  },
  'moulding-unit': {
    slug: 'moulding-unit',
    name: 'Moulding Unit',
    role: 'Molda garrafas/frascos (Steel Bottle, Amethyst Bottle) p/ Filling Unit',
    image: 'endfield/facilities/moulding-unit.webp',
  },
  'fitting-unit': {
    slug: 'fitting-unit',
    name: 'Fitting Unit',
    role: 'Usina peças industriais (Steel Part, Amethyst Part, Pyrrolite Part)',
    image: 'endfield/facilities/fitting-unit.webp',
  },
  'filling-unit': {
    slug: 'filling-unit',
    name: 'Filling Unit',
    role: 'Envasa cápsulas, latas e bebidas (Buck Capsule [A], Canned Citrome [C], sucos)',
    image: 'endfield/facilities/filling-unit.webp',
  },
  'packaging-unit': {
    slug: 'packaging-unit',
    name: 'Packaging Unit',
    role: 'Monta baterias, explosivos e ração (HC Battery, SC Battery, Explosives, Feed)',
    image: 'endfield/facilities/packaging-unit.webp',
  },
  'gearing-unit': {
    slug: 'gearing-unit',
    name: 'Gearing Unit',
    role: 'Forja componentes de equipamento Gold T4 (Pyrrolite Component, Hetonite Component)',
    image: 'endfield/facilities/gearing-unit.webp',
  },
  'seed-picking-unit': {
    slug: 'seed-picking-unit',
    name: 'Seed-Picking Unit',
    role: 'Extrai sementes de plantas (loop fechado 1→2 sementes c/ Planting Unit)',
    image: 'endfield/facilities/seed-picking-unit.webp',
  },
  'planting-unit': {
    slug: 'planting-unit',
    name: 'Planting Unit',
    role: 'Cultiva Sandleaf, Buckflower, Citrome e Yazhen em ciclo contínuo automático',
    image: 'endfield/facilities/planting-unit.webp',
  },
  'protocol-stash': {
    slug: 'protocol-stash',
    name: 'Protocol Stash',
    role: 'Envia itens ao Depot / Metastorage (em WL 3, remova p/ evitar apagão de Cuprium!)',
    image: 'endfield/facilities/protocol-stash.webp',
  },
  'forge-of-the-sky': {
    slug: 'forge-of-the-sky',
    name: 'Forge of the Sky',
    role: 'Forja Xiranite (30/min; 1× Carbon + Água c/ Inergen) e Heavy Xiranite (6/min)',
    image: 'endfield/facilities/forge-of-the-sky.webp',
  },
  'expanded-crucible': {
    slug: 'expanded-crucible',
    name: 'Expanded Crucible',
    role: 'Reator líquido de Wuling: converte Liquid Xiranite + Sewage → Xircon Effluent → Xircon',
    image: 'endfield/facilities/expanded-crucible.webp',
  },
  'water-treatment-unit': {
    slug: 'water-treatment-unit',
    name: 'Water Treatment Unit',
    role: 'Purifica Sewage (esgoto do Cuprium) — delegar à Test Area economiza 600 W!',
    image: 'endfield/facilities/water-treatment-unit.webp',
  },
  'fluid-pump': {
    slug: 'fluid-pump',
    name: 'Fluid Pump',
    role: 'Bombeia Clean Water de rios/canais ou líquido de lagos para canos e Sprinklers',
    image: 'endfield/facilities/fluid-pump.webp',
  },
  'gas-extractor': {
    slug: 'gas-extractor',
    name: 'Gas Extractor',
    role: 'Extrai Inergen (Stable ENV) e Xiragen (Acrid ENV / Culturas Refinadas [A])',
    image: 'endfield/facilities/gas-extractor.webp',
  },
  'gas-reactor-globe': {
    slug: 'gas-reactor-globe',
    name: 'Gas Reactor Globe',
    role: 'Reage gases em Acrid ENV: 2× Hetonite Gas + 1× Xiragen → Pyrrolite Gas (30/min)',
    image: 'endfield/facilities/gas-reactor-globe.webp',
  },
  'solid-gas-transmuting-unit': {
    slug: 'solid-gas-transmuting-unit',
    name: 'Solid-Gas Transmuting Unit',
    role: 'Solidifica Pyrrolite Gas → Pyrrolite sólido (1→1 em 2 s) para entrar na Fitting Unit',
    image: 'endfield/facilities/solid-gas-transmuting-unit.webp',
  },
  sprinkler: {
    slug: 'sprinkler',
    name: 'Sprinkler',
    role: 'Irriga automaticamente os canteiros de Si\'s Painting e Wuling Agri Site (ciclo 8 h)',
    image: 'endfield/facilities/sprinkler.webp',
  },
}

export type ChainStageTone = 'input' | 'process' | 'assemble' | 'use'

export interface ProductionStep {
  stage: string
  tone: ChainStageTone
  facility: AicFacilitySlug
  item: AicItemSlug
  recipe: string
  whatItDoes: string
  goesTo: string
}

export interface FactoryProductionChain {
  id: string
  label: string
  finalItem: AicItemSlug
  finalRate: string
  finalUse: string
  steps: ProductionStep[]
}

export interface FactoryResourceEntry {
  item: AicItemSlug
  amount: string
  source: string
}

export interface FactoryOutputEntry {
  item: AicItemSlug
  rate: string
  useTag: string
  purpose: string
}

export interface FactorySiteGuide {
  id: string
  areaId: WorldAreaId
  tier: 'principal' | 'menor'
  tierLabel: string
  name: string
  location: string
  versionSpan: string
  headline: string
  bestSetup: string
  quickTips: string[]
  essentialResources: FactoryResourceEntry[]
  producedOutputs: FactoryOutputEntry[]
  /** Cadeias produtivas validadas in-game (da entrada até o produto final e onde ele é usado) */
  productionChains: FactoryProductionChain[]
  blueprints: BlueprintCodePair[]
  blueprintNote: string
  /** Caminho relativo em public/ da imagem de preview da blueprint (1440×860 WebP) */
  previewImage: string
  /** Legenda curta explicando o que aparece na imagem da blueprint */
  previewCaption: string
  /** ID da planta visual CAD 12×8 correspondente em factoryBlueprints.ts (para v1.6) */
  cadBlueprintId: string
}

export interface FactoryWorldArea {
  id: WorldAreaId
  code: string
  name: string
  subtitle: string
  summary: string
  metrics: { value: string; label: string }[]
  sites: FactorySiteGuide[]
}

export const FACTORY_WORLD_AREAS: FactoryWorldArea[] = [
  /* ========================================================================== ÁREA 01: VALLEY IV */
  {
    id: 'valley-iv',
    code: 'ÁREA 01 · VALE',
    name: 'Área do Vale (Valley IV)',
    subtitle: '1 Fábrica Principal (The Hub) + 3 Fábricas Menores (Sub-PACs)',
    summary:
      'Região inicial e **100% permanente (v1.0 → v1.6)**: construa o setup **18/18** uma única vez no **The Hub** e padronize os **3 Sub-PACs menores** com o mesmo blueprint *Side Base*. Depois disso, Valley IV gera Stock Bills sozinha e envia **Dense Originium Powder** para Wuling via Metastorage sem nunca precisar ser desmontada.',
    metrics: [
      { value: '1 + 3', label: '1 Principal + 3 Menores' },
      { value: '18 / 18', label: 'Buck A + HC Battery / min' },
      { value: '~2.700/min', label: 'Valley Stock Bills' },
      { value: '256 máx.', label: 'Limite de instalações' },
    ],
    sites: [
      {
        id: 'v4-hub',
        areaId: 'valley-iv',
        tier: 'principal',
        tierLabel: 'Fábrica Principal · Core AIC',
        name: 'The Hub (Core AIC)',
        location: 'Centro de Valley IV',
        versionSpan: 'Permanente v1.0 → v1.6',
        headline: 'Mega Base 18/18 Unificada (Energia, Lucro e Exportação p/ Wuling)',
        bestSetup:
          'Monte a **Mega Base 18/18 em 6 módulos** (`TL`, `BL`, `TM`, `BM`, `TR`, `BR`): fecha **18/min Buck Capsule [A]** + **18/min HC Valley Battery** + **6/min Industrial Explosives** + peças/garrafas, deixando espaço livre para nunca estourar o limite de 256 estruturas da região.',
        quickTips: [
          'Use **Electric Mining Rig (5 W)** em Originium/Amethyst e **Mk II (10 W)** somente em Ferrium para economizar energia.',
          'Ative o **Metastorage Transfer → Wuling** enviando **~25/min Dense Originium Powder** assim que abrir Wuling!',
          'Deixe o Thermal Bank com Splitter 50/50 enviando o excedente de **HC Valley Battery** ao Depot para venda.',
        ],
        essentialResources: [
          {
            item: 'originium-ore',
            amount: '300+/min (Minas do Vale)',
            source: 'Electric Mining Rig (5 W) nos nós de The Hub e Valley Pass',
          },
          {
            item: 'ferrium-ore',
            amount: '120+/min (Minas Nv. 2)',
            source: 'Electric Mining Rig Mk II (10 W) em Science Park e Power Plateau',
          },
          {
            item: 'amethyst-ore',
            amount: 'Contínuo (Garrafas)',
            source: 'Electric Mining Rig (5 W) — abastece garrafas e peças T2/T3',
          },
          {
            item: 'sandleaf',
            amount: 'Loop fechado (Seed-Picking)',
            source: 'Sementes iniciais nas Seed-Picking Units dos módulos TL e TM',
          },
          {
            item: 'buckflower',
            amount: 'Loop fechado (Seed-Picking)',
            source: 'Plante nas Seed-Picking Units das 3 linhas de Buck Capsule [A]',
          },
        ],
        producedOutputs: [
          {
            item: 'buck-capsule-a',
            rate: '18 / min',
            useTag: 'Lucro + Cura',
            purpose: 'Item mais rentável de Valley IV (**420 Stock Bills/min** por linha) para drenar os 3 Outposts + cura de combate.',
          },
          {
            item: 'hc-valley-battery',
            rate: '18 / min',
            useTag: 'Energia 1.100 W',
            purpose: 'Alimenta os Thermal Banks do Vale (**1.100 W** cada) e o excedente vende direto por **Valley Stock Bills**.',
          },
          {
            item: 'dense-originium-powder',
            rate: '~25 / min',
            useTag: 'Metastorage → Wuling',
            purpose: 'Transferido automaticamente para Wuling, poupando espaço e minérios na fábrica de **SC Wuling Battery**!',
          },
          {
            item: 'industrial-explosives',
            rate: '6 / min',
            useTag: 'Exploração',
            purpose: 'Abre barreiras destrutíveis nos mapas, destrava segredos e auxilia em chefes/ondas.',
          },
          {
            item: 'ferrium-parts',
            rate: 'Contínuo (Depot)',
            useTag: 'Construção',
            purpose: 'Constrói novas máquinas AIC, garrafas metálicas e equipamentos T2/T3 de progressão.',
          },
        ],
        productionChains: [
          {
            id: 'hub-buck-a',
            label: 'Buck Capsule [A] · 18/min',
            finalItem: 'buck-capsule-a',
            finalRate: '18 / min (3× Filling Unit)',
            finalUse: 'Troca principal nos **3 Outposts de Valley IV** (420 Stock Bills/min por linha) + cura rápida em combate.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'planting-unit',
                item: 'buckflower',
                recipe: 'Loop Seed-Picking ↔ Planting (Buckflower + Sandleaf)',
                whatItDoes: 'Cultiva **Buckflower** e **Sandleaf** em loop fechado infinito e tritura na **Shredding Unit** em pós base.',
                goesTo: 'Segue pelas esteiras dos módulos `TL` e `TM` para a **Grinding Unit**.',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'grinding-unit',
                item: 'sandleaf',
                recipe: '2× Buckflower Powder + 1× Sandleaf Powder (2 s → 30/min)',
                whatItDoes: 'Mistura os dois pós para criar **Ground Buckflower Powder**; em paralelo no `BL`, **Ferrium → Dense Ferrium → Steel → Moulding Unit** molda **Steel Bottle** (`2× Steel → 30/min`).',
                goesTo: 'Alimenta as **3 Filling Units** dos módulos `TL` (#1 e #2) e `TM` (#3).',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'filling-unit',
                item: 'buck-capsule-a',
                recipe: '10× Steel Bottle + 10× Ground Buckflower (10 s → 6/min cada)',
                whatItDoes: 'Envasa o pó concentrado nas garrafas de aço produzindo **Buck Capsule [A]** (3 máquinas = **18/min** cravados).',
                goesTo: 'Sobe para o **Depot Bus Norte** / **Protocol Stash** do Hub.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'pac',
                item: 'valley-stock-bill',
                recipe: 'Escoamento automático → 3 Outposts de Valley IV',
                whatItDoes: 'Converte cada cápsula no maior retorno de **Valley Stock Bills** do mapa e abastece o inventário de cura do time.',
                goesTo: 'Paga **Desenvolvimento Regional Nv. 12**, expansões do Hub e lojas de Valley IV.',
              },
            ],
          },
          {
            id: 'hub-hc-battery',
            label: 'HC Valley Battery · 18/min (1.100 W)',
            finalItem: 'hc-valley-battery',
            finalRate: '18 / min + ~25/min DOP → Wuling',
            finalUse: 'Alimenta os **Thermal Banks (1.100 W)** do Vale, gera **Valley Stock Bills** com o excedente e exporta **Dense Originium Powder** para Wuling.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'shredding-unit',
                item: 'originium-ore',
                recipe: 'Originium Ore + Ferrium Ore (Depot Bus) → Pós base',
                whatItDoes: 'Recebe **Originium Ore** (Rigs 5 W) e **Ferrium Ore** (Rigs Mk II 10 W) do Depot Bus e tritura em **Originium Powder** e **Ferrium Powder**.',
                goesTo: 'Os pós seguem para as **Grinding Units** em `TM` e `BL`.',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'grinding-unit',
                item: 'dense-originium-powder',
                recipe: '2× Originium Powder + 1× Sandleaf Powder (2 s → 30/min DOP)',
                whatItDoes: 'Gera **Dense Originium Powder (DOP)**; ao lado em `BL`, **Dense Ferrium → Refining Unit (Steel) → Fitting Unit** corta **Steel Part** (`1× Steel → 30/min`).',
                goesTo: 'Parte do **DOP** vai p/ `TR` e **~25/min** vai pelo **Metastorage** direto p/ **Wuling**!',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'packaging-unit',
                item: 'hc-valley-battery',
                recipe: '10× Steel Part + 15× Dense Originium Powder (10 s → 6/min)',
                whatItDoes: 'Empacota as peças de aço com o pó denso em **HC Valley Battery** (3 Packaging Units = **18/min**).',
                goesTo: 'Passa por Splitter 50/50 em `TR`: metade abastece os **Thermal Banks**, metade sobe ao Depot.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'thermal-bank',
                item: 'hc-valley-battery',
                recipe: '1× HC Valley Battery / 40 s = 1.100 W contínuos',
                whatItDoes: 'Mantém toda a rede elétrica de Valley IV (Hub + 3 Sub-PACs + Rigs) acesa com sobra para vender o excedente.',
                goesTo: 'Rede elétrica 100% estável no Vale + **Valley Stock Bills** extras.',
              },
            ],
          },
          {
            id: 'hub-explosive',
            label: 'Industrial Explosive · 6/min',
            finalItem: 'industrial-explosives',
            finalRate: '6 / min (Módulo BR)',
            finalUse: 'Exploração (quebrar barreiras e abrir passagens secretas) e dano tático em combate.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'refining-unit',
                item: 'amethyst-ore',
                recipe: 'Amethyst Ore → Refining Unit → Amethyst Fiber',
                whatItDoes: 'Funde **Amethyst Ore** (extraído por Rigs de 5 W) em **Amethyst Fiber** no bloco esquerdo (`BL`).',
                goesTo: 'Vai direto para a **Fitting Unit** de peças roxas em `BR`.',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'fitting-unit',
                item: 'amethyst-ore',
                recipe: '1× Amethyst Fiber → 1× Amethyst Part (2 s)',
                whatItDoes: 'Usina **Amethyst Part** enquanto uma linha auxiliar de **Shredding Unit** prepara **Aketine Powder**.',
                goesTo: 'Entra na **Packaging Unit** dedicada do módulo `BR (6)`.',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'packaging-unit',
                item: 'industrial-explosives',
                recipe: '5× Amethyst Part + 1× Aketine Powder (10 s → 6/min)',
                whatItDoes: 'Monta cargas de **Industrial Explosive** sem gastar Ferrium nem roubar espaço das linhas 18/18.',
                goesTo: 'Segue para o **Protocol Stash / Depot** deixando espaço livre em `BR`.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'protocol-stash',
                item: 'industrial-explosives',
                recipe: 'Estoque automático no Depot (Uso livre em exploração)',
                whatItDoes: 'Mantém sempre explosivos cheios para detonar rochas, paredes trincadas e chefes no mapa.',
                goesTo: 'Inventário de exploração do Endministrator em Valley IV e Wuling.',
              },
            ],
          },
        ],
        blueprints: [
          {
            slot: 'TL (1)',
            module: 'Valley IV 18+18 — Top Left',
            purpose: '2 linhas Buck Capsule [A] + loop de Sandleaf',
            asia: 'EFO01194o23o9uUoU34O7',
            naEu: 'EFO01iOe7u5E0O2472U4',
          },
          {
            slot: 'BL (2)',
            module: 'Valley IV 18+18 — Bottom Left',
            purpose: 'Garrafas e peças metálicas (Ferrium/Cryston)',
            asia: 'EFO01a6584u86IA4Eoe5e',
            naEu: 'EFO01Iao8U10Oa905o08',
          },
          {
            slot: 'TM (3)',
            module: 'Valley IV 18+18 — Top Mid',
            purpose: 'Fecha 18/min Buck Capsule [A] + moagem de pós',
            asia: 'EFO01521e6Ue2Au95eIoe',
            naEu: 'EFO01a7094eU37A7oe5e',
          },
          {
            slot: 'BM (4)',
            module: 'Valley IV 18+18 — Bottom Mid',
            purpose: 'Conexão central ao PAC + saída de Dense Originium Powder',
            asia: 'EFO017i89o19ia5uUO0Ai',
            naEu: 'EFO01893ui06291oUi73',
          },
          {
            slot: 'TR (5)',
            module: 'Valley IV 18+18 — Top Right',
            purpose: '18/min HC Valley Battery + Thermal Banks (1.100 W)',
            asia: 'EFO019aEuOoua8eIA5uI2',
            naEu: 'EFO010U9657AuUiiE179',
          },
          {
            slot: 'BR (6)',
            module: 'Valley IV 18+18 — Bottom Right',
            purpose: '6/min Industrial Explosives + saída limpa ao Depot',
            asia: 'EFO01a6584u86IAU4oe5e',
            naEu: 'EFO011ea02i78eU134O7',
          },
        ],
        blueprintNote: 'Cole os 6 módulos em volta do PAC do Hub (Vista Superior padrão). Nunca mais precisa demolir!',
        previewImage: 'endfield/blueprints/valley-hub-18-18.webp',
        previewCaption: 'Planta montada dos 6 módulos (TL..BR) ao redor do PAC no The Hub + Depot Bus Norte e Metastorage para Wuling.',
        cadBlueprintId: 'v4-hub',
      },
      {
        id: 'v4-refugee',
        areaId: 'valley-iv',
        tier: 'menor',
        tierLabel: 'Fábrica Menor 01 · Sub-PAC',
        name: 'Refugee Camp (Sub-PAC #1)',
        location: 'Valley Pass',
        versionSpan: 'Permanente v1.0 → v1.6',
        headline: '1º Outpost de Stock Bills + Linha Passiva de Canned Citrome [C]',
        bestSetup:
          'Cole o blueprint **Valley IV Side Base** (o mesmo módulo serve nos 3 Sub-PACs!). Ele roda de forma 100% passiva produzindo **Canned Citrome [C]** e escoa os **Buck Capsule [A]** do Hub para maximizar a Prosperidade de Valley Pass.',
        quickTips: [
          'Primeiro Outpost a desbloquear: priorize subir para **Nv. 2+** usando trocas de Buck Capsule [C]/[A] e Canned Citrome [C].',
          'Use **Electric Mining Rig (5 W)** nos nós de Originium e Amethyst em volta de Valley Pass.',
          'Não coloque tirolesas extras desnecessárias aqui para manter a conta abaixo das **256 estruturas** de Valley IV.',
        ],
        essentialResources: [
          {
            item: 'citrome',
            amount: 'Loop fechado (Seed-Picking)',
            source: 'Sementes iniciais de Citrome nas Seed-Picking Units do Side Base',
          },
          {
            item: 'amethyst-ore',
            amount: 'Nós locais (5 W)',
            source: 'Electric Mining Rig (5 W) para fabricar as latas/garrafas',
          },
          {
            item: 'originium-ore',
            amount: 'Nós locais (5 W)',
            source: 'Electric Mining Rig (5 W) ligado à rede elétrica do Vale',
          },
        ],
        producedOutputs: [
          {
            item: 'canned-citrome',
            rate: '4 / min (12/min nos 3 Sub-PACs)',
            useTag: 'Outpost + Cura',
            purpose: 'Alimenta o escoamento passivo do Outpost de Valley Pass e garante estoque infinito de cura rápida.',
          },
          {
            item: 'valley-stock-bill',
            rate: 'Escoamento Diário',
            useTag: 'Moeda do Vale',
            purpose: 'Paga expansões do Hub, níveis de Desenvolvimento Regional (Nv. 12) e compras de *Staple Goods* na loja.',
          },
        ],
        productionChains: [
          {
            id: 'refugee-citrome',
            label: 'Canned Citrome [C] · Side Base Passiva',
            finalItem: 'canned-citrome',
            finalRate: '4 / min (12/min somando os 3 Sub-PACs)',
            finalUse: 'Troca diária no **Outpost de Valley Pass (Refugee Camp)** por **Valley Stock Bills** + cura portátil.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'seed-picking-unit',
                item: 'citrome',
                recipe: '2× Seed-Picking ↔ 4× Planting Unit (Loop fechado Citrome)',
                whatItDoes: 'Multiplica sementes de **Citrome** em ciclo infinito sem gastar nada do Depot enquanto **Amethyst Ore** entra pelo Bus.',
                goesTo: 'O excedente de Citrome vai para a **Shredding Unit**; o Amethyst vai para **Refining → Moulding**.',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'moulding-unit',
                item: 'amethyst-ore',
                recipe: 'Shredding (Citrome Powder) + Moulding (2× Amethyst Fiber → Bottle)',
                whatItDoes: 'Prepara ao mesmo tempo **Citrome Powder** (triturado) e **Amethyst Bottle** (frasco moldado a 30/min).',
                goesTo: 'As duas esteiras convergem diretamente na **Filling Unit** do setor central.',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'filling-unit',
                item: 'canned-citrome',
                recipe: '5× Amethyst Bottle + 5× Citrome Powder (10 s → 6/min cap)',
                whatItDoes: 'Envasa o pó cítrico nas garrafas roxas criando **Canned Citrome [C]** de forma 100% passiva.',
                goesTo: 'Descarrega direto nas entradas do **Sub-PAC** de Refugee Camp.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'sub-pac',
                item: 'valley-stock-bill',
                recipe: 'Venda diária no Outpost de Valley Pass (Nv. 2+)',
                whatItDoes: 'Escoa **Canned Citrome [C]** (e **Buck Capsule [A]** do Hub) para drenar 100% da cota de **Valley Stock Bills**.',
                goesTo: 'Financia expansões do The Hub e upgrades regionais de Valley IV.',
              },
            ],
          },
        ],
        blueprints: [
          {
            slot: 'SUB #1',
            module: 'Valley IV Side Base (Refugee Camp · Sub-PAC)',
            purpose: 'Blueprint padronizado (Outpost Nv. 2+) — 100% passivo',
            asia: 'EFO01602IE8I037AAO83e',
            naEu: 'EFO019A61OUiIAeI5uI2',
          },
        ],
        blueprintNote: 'Mesmo código Side Base usado nos 3 Sub-PACs menores de Valley IV. Exige Outpost Nv. 2+.',
        previewImage: 'endfield/blueprints/valley-subpac.webp',
        previewCaption: 'Layout padronizado da Side Base de Valley IV: Loop de Citrome → Envasadora Canned Citrome [C] → Sub-PAC (Refugee Camp).',
        cadBlueprintId: 'v4-hub',
      },
      {
        id: 'v4-infra',
        areaId: 'valley-iv',
        tier: 'menor',
        tierLabel: 'Fábrica Menor 02 · Sub-PAC',
        name: 'Infra-Station (Sub-PAC #2)',
        location: 'Originium Science Park',
        versionSpan: 'Permanente v1.0 → v1.6',
        headline: '2º Outpost de Stock Bills + Polo de Extração de Ferrium (Mk II)',
        bestSetup:
          'Conecte todas as jazidas de **Ferrium Ore** do Originium Science Park com **Electric Mining Rigs Mk II (10 W)** e cole o blueprint **Valley IV Side Base** para gerar **Canned Citrome [C]** e escoar Stock Bills do 2º Outpost.',
        quickTips: [
          'É a área onde **Ferrium Ore** realmente destrava a produção de **HC Valley Battery** e **Buck Capsule [A]** no Hub!',
          'Só gaste **Mining Rig Mk II (10 W)** nas veias de Ferrium — Originium continua no Rig simples de 5 W.',
          'Remova **Item Control Ports** sobrando nas esteiras se chegar perto do teto de 256 instalações.',
        ],
        essentialResources: [
          {
            item: 'ferrium-ore',
            amount: 'Prioridade Máxima (Mk II)',
            source: 'Electric Mining Rig Mk II (10 W) nos nós do Science Park',
          },
          {
            item: 'citrome',
            amount: 'Loop fechado (Seed-Picking)',
            source: 'Abastece o módulo Side Base local de Canned Citrome [C]',
          },
          {
            item: 'originium-ore',
            amount: 'Nós locais (5 W)',
            source: 'Complementa o suprimento total do Depot de Valley IV',
          },
        ],
        producedOutputs: [
          {
            item: 'canned-citrome',
            rate: '4 / min (12/min nos 3 Sub-PACs)',
            useTag: 'Outpost + Cura',
            purpose: 'Soma com os outros 2 Sub-PACs para manter 12/min contínuos sem ocupar espaço no The Hub.',
          },
          {
            item: 'ferrium-parts',
            rate: 'Suprimento ao Hub',
            useTag: 'Matéria-Prima',
            purpose: 'O Ferrium extraído aqui vai pelo Depot direto para as linhas de **HC Valley Battery** e peças no Hub.',
          },
          {
            item: 'valley-stock-bill',
            rate: 'Escoamento Diário',
            useTag: 'Moeda do Vale',
            purpose: 'Drena a loja do 2º Outpost (Science Park) para comprar materiais de upgrade e receitas.',
          },
        ],
        productionChains: [
          {
            id: 'infra-ferrium-citrome',
            label: 'Ferrium (Mk II) + Side Base Canned Citrome [C]',
            finalItem: 'canned-citrome',
            finalRate: '4/min Citrome [C] + Polo Ferrium → Hub',
            finalUse: 'Abastece o **The Hub (Steel Bottles/Parts)** com Ferrium e drena o **2º Outpost (Science Park)**.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'planting-unit',
                item: 'ferrium-ore',
                recipe: 'Mining Rigs Mk II (10 W) em Ferrium + Loop de Citrome',
                whatItDoes: 'Extrai **Ferrium Ore** em alta vazão (enviando direto ao Depot compartilhado) enquanto mantém o loop de **Citrome**.',
                goesTo: 'O **Ferrium** abastece o **The Hub**; o **Citrome** segue para a **Shredding Unit** local.',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'shredding-unit',
                item: 'citrome',
                recipe: 'Shredding (Citrome Powder) + Moulding (Amethyst Bottle)',
                whatItDoes: 'Tritura o Citrome em pó e molda garrafas de **Amethyst** no bloco central do Side Base.',
                goesTo: 'Alimenta as **Filling Units** locais sem depender de transporte manual.',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'filling-unit',
                item: 'canned-citrome',
                recipe: '5× Amethyst Bottle + 5× Citrome Powder (10 s → 6/min cap)',
                whatItDoes: 'Produz **Canned Citrome [C]** (4/min passivos neste Sub-PAC) somando com Refugee Camp.',
                goesTo: 'Armazena direto no **Sub-PAC** de Infra-Station.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'sub-pac',
                item: 'valley-stock-bill',
                recipe: '2º Outpost (Science Park) + Suprimento de Steel p/ Hub 18/18',
                whatItDoes: 'Libera a loja do 2º Outpost e garante o **Ferrium** que faz o Hub fechar **18/18 Buck A + HC Battery**.',
                goesTo: 'Moeda **Valley Stock Bills** + aço contínuo no The Hub.',
              },
            ],
          },
        ],
        blueprints: [
          {
            slot: 'SUB #2',
            module: 'Valley IV Side Base (Infra-Station · Sub-PAC)',
            purpose: 'Blueprint padronizado (Outpost Nv. 2+) — idêntico ao Refugee Camp',
            asia: 'EFO01602IE8I037AAO83e',
            naEu: 'EFO019A61OUiIAeI5uI2',
          },
        ],
        blueprintNote: 'Reaproveita o mesmo blueprint Side Base. Lembre-se de ligar os Mining Rigs Mk II de Ferrium ao redor!',
        previewImage: 'endfield/blueprints/valley-subpac.webp',
        previewCaption: 'Layout padronizado da Side Base em Infra-Station (Science Park) integrado aos Mining Rigs Mk II (10 W) de Ferrium.',
        cadBlueprintId: 'v4-hub',
      },
      {
        id: 'v4-recon',
        areaId: 'valley-iv',
        tier: 'menor',
        tierLabel: 'Fábrica Menor 03 · Sub-PAC',
        name: 'Reconstruction HQ (Sub-PAC #3)',
        location: 'Power Plateau',
        versionSpan: 'Permanente v1.0 → v1.6',
        headline: '3º Outpost (Maior Teto de Lucro) + Explosives & Desbloqueio 18/18',
        bestSetup:
          'Suba **Reconstruction HQ para Nv. 2+** o quanto antes (isso libera o último canto do Hub para fechar **18/min Buck Capsule [A]**) e instale o blueprint **Valley IV Side Base** para drenar o maior estoque de **Valley Stock Bills** da região.',
        quickTips: [
          'Power Plateau tem o **maior volume de troca de Stock Bills** de Valley IV — nunca deixe esse Outpost parado.',
          'Conecte os nós ricos de **Ferrium** e **Originium** do platô na rede elétrica de 1.100 W vinda do Hub.',
          'Use **Remote Stashing** pelo mapa para remover tirolesas antigas do Power Plateau e ganhar folga de estruturas.',
        ],
        essentialResources: [
          {
            item: 'ferrium-ore',
            amount: 'Nós do Platô (Mk II 10 W)',
            source: 'Garante o fechamento total de 120+/min Ferrium da região',
          },
          {
            item: 'originium-ore',
            amount: 'Nós do Platô (5 W)',
            source: 'Mantém o excedente para exportar Dense Originium Powder → Wuling',
          },
          {
            item: 'citrome',
            amount: 'Loop fechado (Seed-Picking)',
            source: 'Abastece o 3º módulo Side Base',
          },
          {
            item: 'amethyst-ore',
            amount: 'Nós locais (5 W)',
            source: 'Apoia explosivos e garrafas regionais',
          },
        ],
        producedOutputs: [
          {
            item: 'valley-stock-bill',
            rate: 'Maior teto de Valley IV',
            useTag: 'Moeda Principal',
            purpose: 'Limpa a loja de Power Plateau e financia a evolução completa de Valley IV até Nv. 12.',
          },
          {
            item: 'canned-citrome',
            rate: '4 / min (fecha 12/min)',
            useTag: 'Outpost + Cura',
            purpose: 'Completa a produção passiva dos 3 Sub-PACs.',
          },
          {
            item: 'industrial-explosives',
            rate: 'Apoio / 6/min c/ Hub',
            useTag: 'Exploração',
            purpose: 'Garante cargas explosivas sempre cheias no Depot para exploração e combate.',
          },
        ],
        productionChains: [
          {
            id: 'recon-outpost-max',
            label: 'Side Base #3 + Desbloqueio do Teto 18/18',
            finalItem: 'valley-stock-bill',
            finalRate: 'Fecha 12/min Citrome [C] + Maior teto de Bills',
            finalUse: 'Drena o maior **Outpost de Valley IV (Power Plateau)** e destrava a grade completa **18/18** no The Hub.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'seed-picking-unit',
                item: 'citrome',
                recipe: 'Loop de Citrome + Nós ricos de Originium & Ferrium (Platô)',
                whatItDoes: 'Fecha os **120+/min de Ferrium** e **300+/min de Originium** do Vale (mantendo a exportação de **DOP** para Wuling).',
                goesTo: 'Minérios vão ao Depot do Hub; Citrome e Amethyst abastecem a linha Side Base local.',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'moulding-unit',
                item: 'amethyst-ore',
                recipe: 'Shredding (Citrome Powder) + Moulding (Amethyst Bottle)',
                whatItDoes: 'Processa o 3º conjunto idêntico de pós cítricos e frascos de Ametista sem exigir manutenção.',
                goesTo: 'Alimenta as **Filling Units** do módulo Side Base #3.',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'filling-unit',
                item: 'canned-citrome',
                recipe: '5× Amethyst Bottle + 5× Citrome Powder (10 s → 4/min passivo)',
                whatItDoes: 'Fecha **12/min totais de Canned Citrome [C]** somados entre os 3 Sub-PACs de Valley IV.',
                goesTo: 'Entrega direto no **Sub-PAC** de Reconstruction HQ.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'sub-pac',
                item: 'valley-stock-bill',
                recipe: 'Outpost Nv. 2+ (Power Plateau) · Maior teto de Stock Bills',
                whatItDoes: 'Subir para Nv. 2+ libera o último slot do The Hub (fechando 18/18) e drena a maior cota diária de **Valley Stock Bills**.',
                goesTo: 'Desenvolvimento Regional Nv. 12 + loja completa de Valley IV.',
              },
            ],
          },
        ],
        blueprints: [
          {
            slot: 'SUB #3',
            module: 'Valley IV Side Base (Reconstruction HQ · Sub-PAC)',
            purpose: 'Blueprint padronizado (Outpost Nv. 2+) — fecha o trio de Sub-PACs',
            asia: 'EFO01602IE8I037AAO83e',
            naEu: 'EFO019A61OUiIAeI5uI2',
          },
        ],
        blueprintNote: 'Evolua Reconstruction HQ ao Nv. 2+ para destravar 100% da grade 18/18 do Hub.',
        previewImage: 'endfield/blueprints/valley-subpac.webp',
        previewCaption: 'Layout padronizado da Side Base em Reconstruction HQ (Power Plateau) — maior teto de Stock Bills de Valley IV.',
        cadBlueprintId: 'v4-hub',
      },
    ],
  },

  /* ========================================================================== ÁREA 02: WULING (+ SI'S PAINTING) */
  {
    id: 'wuling',
    code: 'ÁREA 02 · WULING',
    name: 'Área de Wuling (& Pousada Si\'s Painting)',
    subtitle: '1 Fábrica Principal (Wuling City) + 5 Fábricas Menores / Setores',
    summary:
      'Motor de endgame de **Arknights: Endfield (v1.4 → v1.6)**: gera **14,75 SC Wuling Batteries/min**, **360 Xiranite/min (12 Forges)**, **18 Pyrrolite Parts/min (103k–147k Stock Bills/h)** para **Gear Gold T4 & Artificing**, além do ecossistema da **Pousada Yuanyuan** em Jingyu Valley e Si\'s Painting.',
    metrics: [
      { value: '1 + 5', label: '1 Principal + 5 Menores' },
      { value: '14,75/min', label: 'SC Wuling Battery' },
      { value: '18/min', label: 'Pyrrolite Parts (147k/h)' },
      { value: '24 slots', label: 'Auto-Farmer Nv. 4 (8 h)' },
    ],
    sites: [
      {
        id: 'wl-core',
        areaId: 'wuling',
        tier: 'principal',
        tierLabel: 'Fábrica Principal · Core AIC',
        name: 'Wuling City (Core AIC)',
        location: 'Centro de Wuling',
        versionSpan: 'Mega Base v1.4 → v1.6 (Opção A)',
        headline: 'Mega Base de Gás & Energia SC (Opção A · Zero Apagões · Libera Jingyu!)',
        bestSetup:
          'Use a **Opção A Validada** (`Wuling 1–4` + `Wuling Alt 1 & Alt 2` + `Purification Node`): concentra **14,75 SC Wuling Batteries/min**, refino central de Cuprium com **Anti-Apagão (Overflow Protector 2.0)** e todas as 9 Seed Machines no canto inferior direito — deixando **Jingyu Valley 100% vazia** para a Pousada da v1.6!',
        quickTips: [
          '**1º gire a câmera com o RIO À DIREITA** e o PAC no canto inferior esquerdo (9 Fluid Pumps espaçadas de 2 em 2 blocos).',
          '**Regra anti-apagão:** remova os 2 Protocol Stashes das linhas de Cuprium no `WL 3` e ligue a esteira **DIRETO no PAC** + ative **Multi-Clog Auto-Fix** nos Expanded Crucibles!',
          'Use as 2 chaves do `WL 4`: **3/min Pyrrolite Components** (padrão = 125k bills/h) ou **6/min** (acelera gear Gold T4).',
        ],
        essentialResources: [
          {
            item: 'originium-ore',
            amount: '540 / min (Região)',
            source: 'Minas de Wuling — base para Xiranite e baterias',
          },
          {
            item: 'dense-originium-powder',
            amount: '~25 / min (Importado)',
            source: 'Vem de **Valley IV via Metastorage Transfer** direto para o WL 2!',
          },
          {
            item: 'cuprium-ore',
            amount: '420 / min (Hydro Rigs)',
            source: 'Hydro Mining Rigs em Qingbo + 2 minas na neve (v1.5+)',
          },
          {
            item: 'clean-water',
            amount: '9+3 Fluid Pumps',
            source: 'Rio na margem direita (9 bombas no WL 1 + 3 bombas no Alt 2)',
          },
          {
            item: 'inergen-gas',
            amount: '60 / min (Topo)',
            source: '4 minas de Inergen acima da base → 3 Gas Extractors combinados',
          },
          {
            item: 'sandleaf',
            amount: '3 Seed Machines (Alt 2)',
            source: 'Compactado no canto inferior direito (Opção A)',
          },
          {
            item: 'yazhen',
            amount: '6 Seed Machines (Alt 2)',
            source: 'Compactado no canto inferior direito para liberar Jingyu Valley!',
          },
        ],
        producedOutputs: [
          {
            item: 'sc-wuling-battery',
            rate: '14,75 / min',
            useTag: 'Energia 3.200 W',
            purpose: 'Mantém **100% da rede elétrica de Wuling** acesa nos Thermal Banks (**3.200 W** cada!) com sobra para Stock Bills.',
          },
          {
            item: 'pyrrolite-component',
            rate: '3 ou 6 Comp./min',
            useTag: 'Gear Gold T4',
            purpose: 'Forja **Equipamentos Gold Nv. 70 (T4)** e abastece a técnica de **99% de desconto em Gear Gold** no Artificing!',
          },
          {
            item: 'wuling-stock-bill',
            rate: '103k – 147k / h',
            useTag: 'Moeda Wuling',
            purpose: 'Combinado com Yinglung Pass, banca Outposts Nv. 4, evolução do 2º Auto-Farmer e lojas de Wuling.',
          },
          {
            item: 'sewage',
            rate: '360 / min → Test Area',
            useTag: '3 Dutos Externos',
            purpose: 'Enviado pelo `Purification Node` para a **Test Area** virar **Xircon Effluent** e poupar **600 W** no Core AIC.',
          },
        ],
        productionChains: [
          {
            id: 'wl-sc-battery',
            label: 'SC Wuling Battery · 14,75/min (3.200 W)',
            finalItem: 'sc-wuling-battery',
            finalRate: '14,75 / min (3× Packaging Unit)',
            finalUse: 'Queima nos **Thermal Banks de Wuling (3.200 W cada!)** — o dobro da LC Battery (1.600 W) — mantendo toda a rede endgame sem apagão.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'fluid-pump',
                item: 'cuprium-ore',
                recipe: 'Cuprium Ore + Clean Water (9 Pumps) + ~25/m DOP (Metastorage)',
                whatItDoes: 'No `WL 1`, a **Refining Unit** funde `1× Cuprium Ore + 1× Clean Water` (2 s → **30/min Cuprium + 30/min Sewage**) enquanto o **DOP** chega pronto de Valley IV.',
                goesTo: 'O **Sewage** entra no ciclo de **Xircon** (e o excedente desce p/ Test Area); o **Cuprium** entra direto no PAC (`WL 3`).',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'expanded-crucible',
                item: 'xircon-effluent',
                recipe: 'Liquid Xiranite + Sewage → Xircon Effluent; 2× Effluent + 1× Ferrium Powder → Xircon',
                whatItDoes: 'Os **Expanded Crucibles** em `WL 2` (com **Multi-Clog Auto-Fix** ligado!) transformam **Liquid Xiranite** e **Sewage** em **Xircon Effluent** e depois em **Xircon** sólido.',
                goesTo: 'O **Xircon** segue pelas esteiras internas de `WL 2` para as **Packaging Units** de bateria.',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'packaging-unit',
                item: 'sc-wuling-battery',
                recipe: '5× Xircon + 20× Dense Originium Powder (10 s → 6/min cada)',
                whatItDoes: 'Combina **Xircon** com o **Dense Originium Powder** importado de Valley IV, fechando **14,75/min SC Wuling Battery**.',
                goesTo: 'Alimenta primeiro os **Thermal Banks** no `WL 4` (ao lado do PAC) e envia a sobra ao Depot.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'thermal-bank',
                item: 'sc-wuling-battery',
                recipe: '1× SC Wuling Battery / 40 s = 3.200 W contínuos!',
                whatItDoes: 'Garante energia de sobra para todas as 5 sub-bases de Wuling, Gas Extractors e Forges, além de vender excedente por **Wuling Stock Bills**.',
                goesTo: 'Rede elétrica 100% blindada em Wuling + lucro extra em Outposts.',
              },
            ],
          },
          {
            id: 'wl-cuprium-antiapagao',
            label: 'Cuprium + Sewage (Regra Anti-Apagão)',
            finalItem: 'sewage',
            finalRate: '360/min Sewage → Test Area (-600 W)',
            finalUse: 'Impede que o travamento de **Cuprium** ou **Sewage** paralise a cadeia de **Xircon** e derrube os **Thermal Banks** offline.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'refining-unit',
                item: 'cuprium-ore',
                recipe: '1× Cuprium Ore + 1× Clean Water (2 s → 30/m Cuprium + 30/m Sewage)',
                whatItDoes: 'Refina os **420/min de Cuprium Ore** vindos dos Hydro Rigs de Qingbo e das 2 minas da neve.',
                goesTo: 'Divide em duas saídas acopladas: **Cuprium sólido** vai p/ `WL 3`; **Sewage líquido** vai p/ `Purification Node`.',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'pac',
                item: 'cuprium-ore',
                recipe: 'Regra WL 3: REMOVA Protocol Stash → ligue esteira DIRETO no PAC',
                whatItDoes: 'Evita o bug do Depot cheio: se o Cuprium travar na esteira, o refino para e seca o **Sewage** que gera **Xircon** para as baterias!',
                goesTo: 'O Cuprium entra no **PAC** com prioridade máxima; o excedente de **Sewage** vai aos 3 dutos sul.',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'water-treatment-unit',
                item: 'xircon-effluent',
                recipe: 'Purification Node → 3 Dutos (360/min Sewage) → Test Area',
                whatItDoes: 'Substitui **12 Water Treatment Units** internas no Core AIC, poupando **600 W** e devolvendo **12/min Xircon Effluent** purificado.',
                goesTo: 'Devolve **Xircon Effluent** para a malha de **Marker Stone** e mantém os **Expanded Crucibles** limpos.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'thermal-bank',
                item: 'sc-wuling-battery',
                recipe: 'Overflow Protector 2.0 + Multi-Clog Auto-Fix',
                whatItDoes: 'Mesmo se o Depot lotar de Pyrrolite Parts, o ciclo de **SC Wuling Battery (3.200 W)** nunca mais para nem apaga sua conta offline.',
                goesTo: 'Estabilidade 24/7 para toda a conta de Wuling até a v1.6+.',
              },
            ],
          },
          {
            id: 'wl-gear-t4',
            label: 'Pyrrolite Component · Gear Gold T4',
            finalItem: 'pyrrolite-component',
            finalRate: '3 ou 6 Comp./min (Chave no WL 4)',
            finalUse: 'Forja **Equipamentos Gold Nv. 70 (T4)** e financia o método de **99% de desconto em Gear Gold** no Artificing!',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'pac',
                item: 'pyrrolite-parts',
                recipe: 'Depot Wuling: Pyrrolite Part (Yinglung) + Heavy Xiranite (Marker Stone)',
                whatItDoes: 'Puxa pelo Depot Bus do `WL 4` os dois insumos nobres fabricados nas sub-bases especializadas de Wuling.',
                goesTo: 'Passa pelas **2 chaves seletoras** do `WL 4` (escolha **3/min** p/ mais lucro ou **6/min** p/ rush de Gear).',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'forge-of-the-sky',
                item: 'heavy-xiranite',
                recipe: '2× Heavy Xiranite (vinda das 12 Forges de Marker Stone)',
                whatItDoes: 'Fornece a estrutura metálica pesada necessária para suportar a fusão de peças Gold de nível 70.',
                goesTo: 'Entra diretamente na **Gearing Unit** posicionada junto ao PAC no `WL 4`.',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'gearing-unit',
                item: 'pyrrolite-component',
                recipe: '1× Pyrrolite Part + 2× Heavy Xiranite (10 s → 6/min cap)',
                whatItDoes: 'Forja **Pyrrolite Component** (e **Hetonite Component** quando alternado) com altíssimo rendimento por minuto.',
                goesTo: 'Descarrega direto no **PAC / Depot** pronto para a bancada de equipamentos.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'gearing-unit',
                item: 'pyrrolite-component',
                recipe: 'Sets Endgame Gold Nv. 70 (T4) + Artificing (99% Desconto)',
                whatItDoes: 'Equipa todos os seus Operadores 6★ com peças Gold T4 e maximiza atributos secundários no Artificing sem faltar material.',
                goesTo: 'Build endgame completa de todos os times de Arknights: Endfield.',
              },
            ],
          },
        ],
        blueprints: [
          {
            slot: 'WL 1',
            module: 'Wuling 1 (Top-Right · 1 linha abaixo da borda)',
            purpose: 'Entrada das 9 Fluid Pumps + 60/min Inergen',
            asia: 'EFO013o72e7e49a450579',
            naEu: 'EFO01iOe7oIEEU2I67aU4',
          },
          {
            slot: 'WL 2',
            module: 'Wuling 2 (Top-Left · alinhado ao Depot Bus)',
            purpose: '14,75 SC Wuling Batteries/min + Expanded Crucibles',
            asia: 'EFO01ouiOAiAEa6A5IieO',
            naEu: 'EFO01U4Aiu355eOu971a8',
          },
          {
            slot: 'WL 3',
            module: 'Wuling 3 (Bottom-Mid · Anti-Apagão)',
            purpose: 'Centro de Cuprium (ligue as 2 saídas direto no PAC!)',
            asia: 'EFO018IeEiei201IeUI73',
            naEu: 'EFO01o083ei99u6A5IieO',
          },
          {
            slot: 'WL 4',
            module: 'Wuling 4 (Bottom-Left · PAC + Chaves)',
            purpose: 'Pyrrolite Components (chaves 3/min ou 6/min)',
            asia: 'EFO017i89o8o6E5I7O0Ai',
            naEu: 'EFO01o083ei99u6OOIieO',
          },
          {
            slot: 'PURIF',
            module: 'Purification Node (Envia Sewage → Test Area)',
            purpose: 'Substitui 12 Water Treatments e economiza 600 W',
            asia: 'EFO017i89o8o6E5I8O0Ai',
            naEu: 'EFO019A612EiiaeU15UI2',
          },
          {
            slot: 'ALT 1',
            module: 'Wuling Alt 1 (Opção A — recomendada p/ v1.6)',
            purpose: 'Compacta sementes no Core AIC e libera Jingyu Valley',
            asia: 'EFO018IeEiei201o2UI73',
            naEu: 'EFO01eE7U8o22A469oAi8',
          },
          {
            slot: 'ALT 2',
            module: 'Wuling Alt 2 (Opção A — canto inferior direito)',
            purpose: '3 Sandleaf + 6 Yazhen + 3 Fluid Pumps',
            asia: 'EFO01I3A5UAUO19625o08',
            naEu: 'EFO01u1IoAUaa80i6AoOU',
          },
        ],
        blueprintNote: 'Escolha sempre a Opção A (WL 1–4 + Alt 1 & Alt 2) para manter Jingyu Valley 100% livre para a v1.6.',
        previewImage: 'endfield/blueprints/wuling-core-gas.webp',
        previewCaption: 'Planta da Mega Base v1.6 (Opção A): Rio à direita com 9+3 Fluid Pumps, Inergen no topo, Cuprium direto no PAC e Alt 1 & 2 liberando Jingyu Valley.',
        cadBlueprintId: 'wl-city-core',
      },
      {
        id: 'wl-marker',
        areaId: 'wuling',
        tier: 'menor',
        tierLabel: 'Fábrica Menor 01 · Sub-Base',
        name: 'Marker Stone (Sub-Base #1)',
        location: 'Cardiac Remediation',
        versionSpan: 'v1.2 → v1.6 (Full Profit)',
        headline: '12 Forges of the Sky (Xiranite) + Metade Superior Modular (+6 Pyrrolite)',
        bestSetup:
          'Divida Marker Stone em **2 metades**: deixe a **Metade Inferior fixa** (`MS Sub AIC`) com **12 Forges of the Sky** (`360 Xiranite/min` → `24 Heavy Xiranite/min`) e coloque `1.5 MS Top` na **Metade Superior** para subir a produção total para **18 Pyrrolite Parts/min** (ou use o topo para eventos AIC / Hetonite sem desligar a energia!).',
        quickTips: [
          'Gire a câmera com o **Lago de Ácido à DIREITA** e o PAC no topo esquerdo.',
          'Use **Double Inlet → Double Outlet** nas bombas do lago (nunca divida 1 cano em 2, pois cai a vazão pela metade).',
          'A metade superior é o **melhor lugar para colar blueprints temporários** (`Extra Heto` 500 un. ou `Extra Cup.P` 2.000 un. com Item Control Port).',
        ],
        essentialResources: [
          {
            item: 'originium-ore',
            amount: 'Depot Wuling',
            source: 'Alimenta os 12 Forges of the Sky junto com Ferrium e Água',
          },
          {
            item: 'ferrium-ore',
            amount: '120 / min (Região)',
            source: 'Minas de Ferrium de Wuling para ligas de Xiranite',
          },
          {
            item: 'clean-water',
            amount: '6–8 Fluid Pumps',
            source: 'Lago à direita (6 bombas na base inferior + 2 no 1.5 MS Top)',
          },
          {
            item: 'inergen-gas',
            amount: '2× Gas Extractors',
            source: '2 pontos de Inergen logo acima de Marker Stone (20/min cada)',
          },
          {
            item: 'xircon-effluent',
            amount: '12 / min (Retorno)',
            source: 'Devolvido da **Test Area** — poupa ~10 Xiranite/min!',
          },
        ],
        producedOutputs: [
          {
            item: 'xiranite',
            rate: '360 / min (12 Forges)',
            useTag: 'Liga Essencial',
            purpose: 'Base obrigatória de **SC Wuling Batteries**, peças avançadas e sets T4 como **Eternal Xiranite**.',
          },
          {
            item: 'heavy-xiranite',
            rate: '24 / min',
            useTag: 'Gear Gold T4',
            purpose: 'Forja de equipamentos Gold avançados, estruturas de alta tier e dissolução de Heavy Blight.',
          },
          {
            item: 'pyrrolite-parts',
            rate: '+6 / min (1.5 MS Top)',
            useTag: 'Lucro Máximo',
            purpose: 'Soma com Yinglung Pass para fechar **18 Pyrrolite Parts/min** (até **147.690 Stock Bills/h**).',
          },
        ],
        productionChains: [
          {
            id: 'ms-12-forges',
            label: '12 Forges (Stable ENV) → 24/min Heavy Xiranite',
            finalItem: 'heavy-xiranite',
            finalRate: '360/min Xiranite → 24/min Heavy Xiranite',
            finalUse: 'Alimenta **Gearing Units** de Gear Gold T4 (Wuling Core), **SC Batteries** e estruturas avançadas de Wuling.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'gas-extractor',
                item: 'inergen-gas',
                recipe: '2× Gas Extractors (Inergen · Stable ENV) + 6 Fluid Pumps (Lago Dir.)',
                whatItDoes: 'Cria a atmosfera **Stable ENV** sobre as Forges e bombeia água em **Double Inlet → Double Outlet** sem perder vazão.',
                goesTo: 'Alimenta as **12 Forges of the Sky** da metade inferior fixa (`MS Sub AIC`).',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'forge-of-the-sky',
                item: 'xiranite',
                recipe: '1× Carbon + 1× Clean Water [Stable ENV] (2 s → 30/min por Forge)',
                whatItDoes: 'Com **Inergen**, pula 3 etapas antigas de Stabilized Carbon e funde **Carbon + Água** direto em **360/min Xiranite**!',
                goesTo: 'Parte sobe ao Depot para **Liquid Xiranite / SC Batteries**; o restante entra na 2ª fileira de Forges.',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'forge-of-the-sky',
                item: 'heavy-xiranite',
                recipe: '10× Xiranite + 5× Xircon Effluent (10 s → 6/min cada · 24/min total)',
                whatItDoes: 'Combina **Xiranite** com o **Xircon Effluent** (incluindo os **12/min reciclados** da Test Area!) gerando **24/min Heavy Xiranite**.',
                goesTo: 'Sai pela esteira de retorno para o **Sub-PAC** de Marker Stone.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'gearing-unit',
                item: 'pyrrolite-component',
                recipe: 'Core AIC (WL 4) → 2× Heavy Xiranite + 1× Pyrrolite Part',
                whatItDoes: 'Abastece continuamente as **Gearing Units** do Core AIC para forjar **Gear Gold Nv. 70 (T4)** e dissolver Heavy Blight.',
                goesTo: 'Equipamentos T4 definitivos + manutenção das baterias de Wuling.',
              },
            ],
          },
          {
            id: 'ms-top-pyrrolite',
            label: '1.5 MS Top · +6/min Pyrrolite Part (Full Profit)',
            finalItem: 'pyrrolite-parts',
            finalRate: '+6 / min (Soma 18/min com Yinglung Pass)',
            finalUse: 'Completa o modo **Full Profit** atingindo **147.690 Wuling Stock Bills/h** ou permite trocar por `Extra Heto` / `Extra Cup.P`.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'fluid-pump',
                item: 'inergen-gas',
                recipe: '2 Fluid Pumps (Lago Ácido) + Inergen + Hetonite/Xiragen',
                whatItDoes: 'Prepara a reação gasosa em ambiente ácido na **Metade Superior modular** sem tocar nas 12 Forges de baixo.',
                goesTo: 'Entra direto nos **Gas Reactor Globes** do módulo `1.5 MS Top`.',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'gas-reactor-globe',
                item: 'pyrrolite-parts',
                recipe: 'Gas Reactor Globe → Pyrrolite Gas → Solid-Gas Transmuting (1→1)',
                whatItDoes: 'Sintetiza **Pyrrolite Gas** em `Acrid ENV` e solidifica na **Solid-Gas Transmuting Unit** (`2 s → 30/min Pyrrolite`).',
                goesTo: 'O **Pyrrolite sólido** sai direto para as **Fitting Units** da metade superior.',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'fitting-unit',
                item: 'pyrrolite-parts',
                recipe: '5× Pyrrolite (10 s → +6/min Pyrrolite Part)',
                whatItDoes: 'Usina **+6/min Pyrrolite Parts** adicionais (ou pode ser trocado por `Extra Heto` 500 un. / `Extra Cup.P` 2.000 un.).',
                goesTo: 'Descarrega no **Depot Bus** de Marker Stone compartilhado com toda Wuling.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'sub-pac',
                item: 'wuling-stock-bill',
                recipe: 'Soma com Yinglung Pass → 18/min (até 147.690 Stock Bills/h)',
                whatItDoes: 'Eleva sua conta ao teto absoluto de faturamento da v1.5/v1.6 enquanto mantém folga para forjar **Pyrrolite Components**.',
                goesTo: 'Outpost **Cloudseeder Nv. 4** + **Gearing Units** de Wuling City.',
              },
            ],
          },
        ],
        blueprints: [
          {
            slot: 'MS BOT (FIXO)',
            module: 'MS Sub AIC — Metade Inferior (12 Forges of the Sky)',
            purpose: '24 Heavy Xiranite/min (mantida da v1.4 à v1.6)',
            asia: 'EFO01ouiOAiAEa6AAIieO',
            naEu: 'EFO01U4Aiu355eOu271a8',
          },
          {
            slot: '1.5 MS TOP',
            module: '1.5 MS Top — Metade Superior (Full Profit)',
            purpose: 'Adiciona +6 Pyrrolite Parts/min (total 18/min)',
            asia: 'EFO01I3A5UAUO19u65o08',
            naEu: 'EFO01a709O5UU6A5aoe5e',
          },
          {
            slot: 'EXTRA HETO',
            module: '1.5 Extra Heto (Temporário · trava em 500 un.)',
            purpose: 'Fabrica 500 Hetonite Parts para torretas e para sozinho',
            asia: 'EFO01E50Ua0aA3ouE3uIa',
            naEu: 'EFO01A5ieIuOO7Eai9ieO',
          },
          {
            slot: 'EXTRA CUP.P',
            module: '1.5 Extra Cup.P (Temporário · trava em 2.000 un.)',
            purpose: 'Fabrica 2.000 Cuprium Parts p/ instalações sem travar o lucro',
            asia: 'EFO017i89o8o6E5A8O2Ai',
            naEu: 'EFO01893u7e66I1iAUI73',
          },
        ],
        blueprintNote: 'Mantenha o MS Sub AIC embaixo sempre fixo; troque só o topo se precisar de Hetonite/Cuprium Parts.',
        previewImage: 'endfield/blueprints/wuling-marker-stone.webp',
        previewCaption: 'Marker Stone em 2 metades: 12 Forges of the Sky fixas embaixo (24/min Heavy Xiranite) + 1.5 MS Top modular em cima (+6 Pyrrolite/min) e Lago de Ácido à direita.',
        cadBlueprintId: 'wl-yinglung',
      },
      {
        id: 'wl-yinglung',
        areaId: 'wuling',
        tier: 'menor',
        tierLabel: 'Fábrica Menor 02 · Sub-Base',
        name: 'Yinglung Pass (Sub-Base #2)',
        location: 'Xiranflow Cloudseeder (Nv. 4)',
        versionSpan: 'v1.4 → v1.6 (Hub de Gás)',
        headline: 'Hub de Gás (Xiragen + Inergen) & Faturamento de 103k–147k Stock Bills/h',
        bestSetup:
          'Converte **150/min Xiragen** (100 da Exclusion Zone + 50 da nova fonte v1.5) e **Inergen** em **Pyrrolite Parts** para o Outpost **Cloudseeder Nv. 4**. Escolha **Full Profit** (`1.5 YP Bottom + Top` = 18/min com Marker Stone) ou **Lazy Version** (`1.5 Lazy Bottom + Top` = 15/min sem mexer em Marker Stone).',
        quickTips: [
          'Junte os 3 pontos de Xiragen da Exclusion Zone em **1 duto único de 100/min** com Converter + conecte a nova linha de **50/min** (3 hops de 300 m).',
          'No `1.5 YP Bottom`, lembre de configurar a **saída superior direita do PAC em Pyrrolite**.',
          'Mesmo a **Lazy Version (15/min)** já supera o teto de **102.960 Stock Bills/h** do Outpost Nv. 4!',
        ],
        essentialResources: [
          {
            item: 'xiragen-gas',
            amount: '150 / min (100 + 50)',
            source: 'Dutos de 300 m vindos da Exclusion Zone e da nova fonte v1.5',
          },
          {
            item: 'inergen-gas',
            amount: '2× Gas Extractors',
            source: 'Extratores de Inergen conectados à base de Yinglung Pass',
          },
          {
            item: 'cuprium-ore',
            amount: '+90 / min (2 minas neve)',
            source: 'Fecha os 420/min de Cuprium da região na v1.5+',
          },
          {
            item: 'clean-water',
            amount: 'Água + Ácido à esq.',
            source: 'Alimentam os conversores de gás no módulo superior',
          },
        ],
        producedOutputs: [
          {
            item: 'pyrrolite-parts',
            rate: '15 a 18 / min',
            useTag: 'Principal Produto v1.5+',
            purpose: 'Item de maior valor do jogo: alimenta as trocas do **Cloudseeder Nv. 4** e as linhas de Gear Gold no Core AIC.',
          },
          {
            item: 'wuling-stock-bill',
            rate: '103.050 – 147.690 / h',
            useTag: 'Teto Endgame',
            purpose: 'Esvazia 100% dos Outposts Nv. 4 de Wuling e sobra folga para Artificing T4 e evoluções de fazenda.',
          },
        ],
        productionChains: [
          {
            id: 'yp-pyrrolite-parts',
            label: 'Xiragen (150/min) → 15–18/min Pyrrolite Parts',
            finalItem: 'pyrrolite-parts',
            finalRate: '15/min (Lazy) ou 18/min (Full Profit)',
            finalUse: 'Item nº 1 de lucro do jogo: drena o **Cloudseeder Outpost Nv. 4 (103k–147k Stock Bills/h)** e forja **Gear Gold T4**.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'gas-extractor',
                item: 'xiragen-gas',
                recipe: '100/m Xiragen (Exclusion Zone) + 50/m (Fonte v1.5) + Inergen + Ácido',
                whatItDoes: 'Combina 3 extratores em 1 duto único de **100/min** à esquerda + **50/min** vindo de baixo (3 hops de 300 m) e **Ácido** para criar `Acrid ENV`.',
                goesTo: 'Os gases pressurizados entram nos **Gas Reactor Globes** de `1.5 YP Top` e `Bottom`.',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'gas-reactor-globe',
                item: 'inergen-gas',
                recipe: '2× Hetonite Gas + 1× Xiragen [Acrid ENV] (2 s → 30/m Pyrrolite Gas)',
                whatItDoes: 'Os **Gas Reactor Globes** sintetizam **Pyrrolite Gas**; logo ao lado, cada **Solid-Gas Transmuting Unit** solidifica `1→1` em **Pyrrolite** sólido (2 s).',
                goesTo: 'O **Pyrrolite** sai (lembre de setar a porta superior direita do Sub-PAC em Pyrrolite!) para as **Fitting Units**.',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'fitting-unit',
                item: 'pyrrolite-parts',
                recipe: '5× Pyrrolite (10 s → 6/min por unidade · 15–18/min totais)',
                whatItDoes: 'Usina **Pyrrolite Parts** em ritmo constante (**15/min** no modo Lazy ou **18/min** somando com `1.5 MS Top`).',
                goesTo: 'Sobe direto para o **Depot Bus** de Yinglung Pass (Limite 6 · ~2M Bills).',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'sub-pac',
                item: 'wuling-stock-bill',
                recipe: 'Cloudseeder Outpost Nv. 4 (102.960+ bills/h) + Core Gearing Unit',
                whatItDoes: 'Esvazia 100% do teto de **Wuling Stock Bills** e fornece a peça-base para **Pyrrolite Components** (Gear T4) em Wuling City.',
                goesTo: 'Financia **Artificing T4**, upgrades da Pousada Yuanyuan e todas as lojas de Wuling.',
              },
            ],
          },
        ],
        blueprints: [
          {
            slot: 'FULL PROFIT 1',
            module: '1.5 YP Bottom (Full Profit — Par do 1.5 MS Top)',
            purpose: 'Encaixe o PAC com saída superior direita = Pyrrolite',
            asia: 'EFO013o72e7e49a1U0579',
            naEu: 'EFO0172UA3844i5AaO2Ai',
          },
          {
            slot: 'FULL PROFIT 2',
            module: '1.5 YP Top (Full Profit — Fecha 18 Pyrrolite/min)',
            purpose: 'Rende 103k–147k Stock Bills/h (lucro máximo)',
            asia: 'EFO017i89o8o6E5A3O0Ai',
            naEu: 'EFO01eE7U8o22A49Oo9i8',
          },
          {
            slot: 'LAZY 1 (ALT)',
            module: '1.5 Lazy Bottom (Sem mexer em Marker Stone)',
            purpose: 'Alternativa rápida: 15 Pyrrolite/min já paga o Outpost Nv. 4',
            asia: 'EFO01ouiOAiAEa6OeIieO',
            naEu: 'EFO01eE7U8o22A499oui8',
          },
          {
            slot: 'LAZY 2 (ALT)',
            module: '1.5 Lazy Top (Par do Lazy Bottom)',
            purpose: 'Metade superior do modo Lazy em Yinglung Pass',
            asia: 'EFO01A7u13u3a4Eai9ieO',
            naEu: 'EFO01eE7U8o22A49uoAi8',
          },
        ],
        blueprintNote: 'Use Full Profit (2 BPs aqui + 1.5 MS Top) para lucro máximo, ou Lazy (só 2 BPs aqui) para praticidade.',
        previewImage: 'endfield/blueprints/wuling-yinglung-pass.webp',
        previewCaption: 'Hub de Gás de Yinglung Pass: 100/min Xiragen da Exclusion Zone à esquerda + nova fonte 50/min embaixo fechando 15–18 Pyrrolite Parts/min.',
        cadBlueprintId: 'wl-yinglung',
      },
      {
        id: 'wl-testarea',
        areaId: 'wuling',
        tier: 'menor',
        tierLabel: 'Fábrica Menor 03 · Setor Externo',
        name: 'Test Area (Water Treatment Sector)',
        location: 'Setor Externo de Purificação',
        versionSpan: 'v1.2 → v1.6 (Anti-Apagão)',
        headline: 'Purificação Externa de Sewage (-600 W de Economia + Retorno Xircon)',
        bestSetup:
          'Desloque o tratamento de **Sewage (esgoto do Cuprium)** para fora do Core AIC! Instale o **Purification Node** enviando **3 dutos de 300 m** (`360/min Sewage`) até o Water Treatment Sector e traga de volta **12/min Xircon Effluent** purificado.',
        quickTips: [
          'Substitui **12 Water Treatment Units** dentro da base principal de Wuling City — economizando **600 W** e muito espaço!',
          'É uma das peças-chave para evitar o apagão por entupimento de Sewage na cadeia de **SC Wuling Battery**.',
          'O retorno de **12/min Xircon Effluent** economiza cerca de **10 Xiranite/min** continuamente.',
        ],
        essentialResources: [
          {
            item: 'sewage',
            amount: '360 / min (3 Dutos 300 m)',
            source: 'Enviado pelo módulo Purification Node na borda sul de Wuling City',
          },
          {
            item: 'clean-water',
            amount: 'Circuito de lavagem',
            source: 'Usado nos purificadores externos do Water Treatment Sector',
          },
        ],
        producedOutputs: [
          {
            item: 'xircon-effluent',
            rate: '12 / min (Retorno)',
            useTag: 'Economia + Estabilidade',
            purpose: 'Retorna limpo para a cadeia de **Xiranite / SC Batteries**, economizando ~10 Xiranite/min e **600 W** no Core AIC.',
          },
          {
            item: 'sc-wuling-battery',
            rate: 'Blindagem da linha',
            useTag: 'Zero Apagão',
            purpose: 'Impede que o excesso de Sewage trave as Refining Units de Cuprium e derrube os Thermal Banks offline.',
          },
        ],
        productionChains: [
          {
            id: 'testarea-sewage-recycle',
            label: '360/min Sewage → 12/min Xircon Effluent (-600 W)',
            finalItem: 'xircon-effluent',
            finalRate: '12/min Xircon Effluent + Economia de 600 W',
            finalUse: 'Blindagem anti-apagão do **Wuling Core** + economia permanente de **~10 Xiranite/min** nas Forges de Marker Stone.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'refining-unit',
                item: 'sewage',
                recipe: 'Subproduto do Cuprium (360/min Sewage · 3 Dutos de 300 m)',
                whatItDoes: 'Coleta todo o **Sewage** gerado pelas Refining Units de Cuprium em `WL 1 / WL 3` através do **Purification Node** sul.',
                goesTo: 'Viaja por **3 dutos externos de 300 m** até o Water Treatment Sector da Test Area.',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'water-treatment-unit',
                item: 'clean-water',
                recipe: 'Tratamento externo (Substitui 12× Water Treatment no Core = -600 W)',
                whatItDoes: 'Purifica o esgoto fora da grade elétrica do Core AIC, eliminando 12 máquinas barulhentas e liberando **600 W** + espaço interno.',
                goesTo: 'Separa água limpa e concentra o efluente recuperado no setor externo.',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'expanded-crucible',
                item: 'xircon-effluent',
                recipe: 'Recuperação contínua → 12/min Xircon Effluent purificado',
                whatItDoes: 'Converte o rejeito que antes travaria a fábrica em **12/min Xircon Effluent** utilizável sem gastar Xiranite virgem.',
                goesTo: 'Retorna pelo circuito de volta para **Marker Stone** e para os **Expanded Crucibles** do Core AIC.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'thermal-bank',
                item: 'sc-wuling-battery',
                recipe: 'Poupa ~10 Xiranite/min + 600 W + Zero Apagão de SC Battery',
                whatItDoes: 'Garante que as linhas de Cuprium nunca parem de escoar Sewage, mantendo **14,75/min SC Wuling Battery (3.200 W)** 100% blindadas.',
                goesTo: 'Estabilidade perpétua das Forges de Marker Stone e Thermal Banks de Wuling.',
              },
            ],
          },
        ],
        blueprints: [
          {
            slot: 'PURIF NODE',
            module: 'Purification Node (Conexão Core AIC → Test Area)',
            purpose: 'Envia 3 dutos de Sewage (360/min) e poupa 600 W de energia',
            asia: 'EFO017i89o8o6E5I8O0Ai',
            naEu: 'EFO019A612EiiaeU15UI2',
          },
        ],
        blueprintNote: 'Cole o Purification Node na borda sul do Core AIC e puxe os 3 dutos de 300 m até a Test Area.',
        previewImage: 'endfield/blueprints/wuling-core-gas.webp',
        previewCaption: 'Conexão do Purification Node na borda sul de Wuling City enviando 3 dutos de Sewage (360/min) para a Test Area (poupa 600 W e devolve 12/min Xircon Effluent).',
        cadBlueprintId: 'wl-city-core',
      },
      {
        id: 'wl-jingyu',
        areaId: 'wuling',
        tier: 'menor',
        tierLabel: 'Fábrica Menor 04 · Sub-Base v1.6',
        name: 'Jingyu Valley (Sub-Base #4)',
        location: 'Sky King Flats',
        versionSpan: 'Add-on da Pousada (v1.6)',
        headline: 'Add-on da Pousada Yuanyuan (Ração do Rancho + Bebidas Engarrafadas)',
        bestSetup:
          'Graças à **Opção A** em Wuling City (que manteve Jingyu Valley vazia!), basta colar o blueprint `1.6 Inn Items` aqui para automatizar **100% dos insumos industriais da Pousada Yuanyuan e do Rancho** sem demolir nada da sua fábrica principal!',
        quickTips: [
          'Se você usou a Opção B antiga (`JV Sub AIC`), troque para **Wuling Alt 1 & Alt 2** no Core AIC para liberar este terreno!',
          'Abastece continuamente as **3–4 sessões diárias da Pousada** (1 sessão a cada 6 h) e a ração premium do Rancho.',
          'Não usa Cuprium nem interfere nos Thermal Banks de Wuling City — zero risco de apagão.',
        ],
        essentialResources: [
          {
            item: 'refined-crops',
            amount: 'Colheita de Si\'s Painting',
            source: 'Frutas e vegetais colhidos via Remote Crop Storage',
          },
          {
            item: 'clean-water',
            amount: 'Canal de água embaixo',
            source: 'Fluid Pumps na borda inferior de Jingyu Valley',
          },
          {
            item: 'sandleaf',
            amount: 'Depot Wuling',
            source: 'Apoio para ingredientes processados da Pousada',
          },
          {
            item: 'ferrium-parts',
            amount: 'Garrafas vazias',
            source: 'Usadas no engarrafamento automático de sucos e leite',
          },
        ],
        producedOutputs: [
          {
            item: 'double-yummy-feed',
            rate: 'Contínuo 24/7',
            useTag: 'Rancho (v1.6)',
            purpose: 'Ração de alto rendimento para os animais do **Rancho de Yuanyuan Manor**, gerando leite e insumos raros.',
          },
          {
            item: 'inn-beverages',
            rate: 'Contínuo 24/7',
            useTag: 'Pousada (Inn Rating)',
            purpose: 'Fabrica **Bottled Duskberry Juice**, **Bottled Milk** e ingredientes `[A]` que sobem rapidamente seu **Inn Rating**.',
          },
        ],
        productionChains: [
          {
            id: 'jingyu-inn-items',
            label: '1.6 Inn Items · Ração do Rancho + Bebidas da Pousada',
            finalItem: 'inn-beverages',
            finalRate: 'Produção 24/7 (0 Cuprium · 0 Risco de Apagão)',
            finalUse: 'Alimenta os animais do **Rancho (Double-Yummy Feed)** e as **44 receitas / 11 bebidas** da **Pousada Yuanyuan (Inn Rating Nv. 4)**.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'fluid-pump',
                item: 'refined-crops',
                recipe: 'Colheitas de Si\'s Painting (Depot) + Água + Garrafas + Sandleaf',
                whatItDoes: 'Recebe automaticamente as colheitas enviadas pelo **Remote Crop Storage** das fazendas + água limpa do canal inferior de Jingyu.',
                goesTo: 'Separa os ingredientes entre a linha de **Ração** e a linha de **Bebidas Engarrafadas**.',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'packaging-unit',
                item: 'double-yummy-feed',
                recipe: 'Packaging Unit (Colheitas + Grãos → Double-Yummy Feed)',
                whatItDoes: 'Empacota ração premium **Double-Yummy Feed** continuamente sem usar nenhuma unidade de Cuprium ou gás de Wuling.',
                goesTo: 'Abastece o **Rancho de Yuanyuan Manor**, que por sua vez devolve leite fresco para a linha de bebidas!',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'filling-unit',
                item: 'inn-beverages',
                recipe: 'Filling Unit (Frutas + Leite + Garrafas → Duskberry Juice & Milk)',
                whatItDoes: 'Envasa **Bottled Duskberry Juice**, **Bottled Milk** e preparos `[A]` 24 horas por dia no blueprint `1.6 Inn Items`.',
                goesTo: 'Armazena direto no **Sub-PAC** de Jingyu Valley / Depot compartilhado.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'sub-pac',
                item: 'inn-beverages',
                recipe: '3–4 Sessões Diárias da Pousada (a cada 6 h) · Inn Rating Nv. 4',
                whatItDoes: 'Mantém pratos e bebidas de alto valor sempre prontos na **Pousada Yuanyuan**, acelerando reputação e recompensas semanais da v1.6.',
                goesTo: 'Progressão completa de **Yuanyuan Manor** + buffs de comida para combate.',
              },
            ],
          },
        ],
        blueprints: [
          {
            slot: '1.6 INN ITEMS',
            module: 'Yuanyuan Inn Items Blueprint (Jingyu Valley · v1.6)',
            purpose: 'Fabrica Double-Yummy Feed, Bottled Duskberry Juice e Bottled Milk',
            asia: 'EFO013o7843iuuauA0579',
            naEu: 'EFO01U4Aiu355eO3171a8',
          },
          {
            slot: 'APOIO FARM',
            module: 'Wuling Auto Plant Farm (Apoio Opcional)',
            purpose: 'Loop auxiliar de sementes caso queira reforçar o estoque',
            asia: 'EFO01u8U47O48E09UAoOU',
            naEu: 'EFO0172UA40A7I55O0Ai',
          },
        ],
        blueprintNote: 'Um único blueprint resolve todo o processamento industrial da Pousada Yuanyuan na v1.6!',
        previewImage: 'endfield/blueprints/wuling-yuanyuan-farm.webp',
        previewCaption: 'Bloco inferior direito da planta: Jingyu Valley (livre pela Opção A) rodando 1.6 Inn Items (Ração + Bebidas 24/7) integrado à fazenda de Si\'s Painting.',
        cadBlueprintId: 'sp-yuanyuan',
      },
      {
        id: 'wl-sispainting',
        areaId: 'wuling',
        tier: 'menor',
        tierLabel: 'Fábrica Menor 05 · Fazendas v1.6',
        name: 'Si\'s Painting + Wuling Agri Site',
        location: 'Yuanyuan Manor + Wuling City',
        versionSpan: 'Auto-Farmer Nv. 4 (v1.6)',
        headline: 'Fazenda Balanceada de 8 Horas (24 Slots · Zero Entupimento · Sem Green Touch)',
        bestSetup:
          'Como blueprints não entram na fazenda de Si\'s Painting, monte manualmente em **2 blocos** (Topo = **Faixa Xiragen** com 3× Cabbage, 3× Relishroom, 3× Sourberry **ALTERNADOS**; Base = **18 canteiros de Sprinkler** com 3× cada das 6 culturas comuns) e deixe os 3 grãos (`Tartpepper`, `Reed Rye`, `Amber Rice`) no **2º Auto-Farmer do Wuling City Agricultural Test Site**!',
        quickTips: [
          '**NUNCA encoste 2 canteiros iguais** na Faixa de Xiragen (`C–R–S / R–S–C / S–C–R`) — ativar *Green Touch* lota os **24 slots** rápido demais e trava o Auto-Harvest!',
          'Abra o mapa a cada **~8 horas** e clique em **Remote Crop Storage** nos **DOIS Auto-Farmers** (Si\'s Painting e Wuling Agri Site).',
          'Conecte os **2 nós norte de Xiragen (High Purity = 40/min)** e **2 Fluid Pumps no rio a leste** via Double Conduit Inlet/Outlet.',
        ],
        essentialResources: [
          {
            item: 'xiragen-gas',
            amount: '40 / min (2 Nós Norte)',
            source: '2 Gas Extractors (High Purity) → 3 Gas Dispersing Units no topo',
          },
          {
            item: 'clean-water',
            amount: '2 Fluid Pumps (Rio Leste)',
            source: 'Double Conduit Outlet → 6 Sprinklers (topo) + 8 Sprinklers (base)',
          },
          {
            item: 'yazhen',
            amount: 'Sementes iniciais',
            source: 'Sementes da Pousada (Auto-Germination do Auto-Farmer replanta sozinho!)',
          },
        ],
        producedOutputs: [
          {
            item: 'refined-crops',
            rate: '~1.200 itens / 8 h (24 slots)',
            useTag: '44 Receitas (v1.6)',
            purpose: 'Fornece **todas as 9 culturas** (3 refinadas + 6 comuns) em Si\'s Painting + **3 grãos** no Wuling Agri Site sem entupir.',
          },
          {
            item: 'inn-beverages',
            rate: '11 Bebidas + Pratos [A]',
            useTag: 'Inn Rating Nv. 4',
            purpose: 'Abastece 100% das sessões de 6 h da Pousada Yuanyuan e o add-on de bebidas em Jingyu Valley.',
          },
          {
            item: 'wuling-stock-bill',
            rate: 'Recompensas Diárias',
            useTag: 'Progresso v1.6',
            purpose: 'Maximiza a renda e recompensas semanais de **Yuanyuan Manor** e pratos de buff de combate.',
          },
        ],
        productionChains: [
          {
            id: 'sispainting-8h-cycle',
            label: 'Ciclo 8 h · 9 Alternados + 18 Comuns + 2º Auto-Farmer',
            finalItem: 'refined-crops',
            finalRate: '~1.200 culturas / 8 h (24 Slots sem entupir)',
            finalUse: 'Abastece **Jingyu Valley** (`1.6 Inn Items`), o **Rancho** e todas as **44 receitas** da **Pousada Yuanyuan**.',
            steps: [
              {
                stage: 'ENTRA',
                tone: 'input',
                facility: 'gas-extractor',
                item: 'xiragen-gas',
                recipe: '40/min Xiragen (2 Nós Norte) + 2 Fluid Pumps (Rio Leste)',
                whatItDoes: 'Alimenta **3 Gas Dispersing Units** na faixa superior (mutação de culturas `[A]`) e **14 Sprinklers** via Double Conduit Outlet.',
                goesTo: 'Irriga e gaseifica os 27 canteiros de Si\'s Painting + o **2º Auto-Farmer** no Agri Site.',
              },
              {
                stage: 'PROCESSA',
                tone: 'process',
                facility: 'sprinkler',
                item: 'refined-crops',
                recipe: '9 Alternados (C-R-S / R-S-C / S-C-R · 0 Green Touch!) + 18 Comuns (3×6)',
                whatItDoes: 'Cultiva **Cabbage/Relishroom/Sourberry [A]** alternados (evitando travar os 24 slots!), 6 culturas comuns e **3 grãos** no 2º Auto-Farmer.',
                goesTo: 'O Auto-Farmer Nv. 4 replanta sozinho (**Auto-Germination**) e acumula colheita por ~8 horas.',
              },
              {
                stage: 'MONTA',
                tone: 'assemble',
                facility: 'protocol-stash',
                item: 'double-yummy-feed',
                recipe: 'Remote Crop Storage (a cada ~8 h) → Jingyu Valley (1.6 Inn Items)',
                whatItDoes: 'Com 1 clique no mapa você esvazia os **2 Auto-Farmers** direto no Depot, onde **Jingyu Valley** processa ração e bebidas automaticamente.',
                goesTo: 'Entra nas **Packaging Units (Feed)** e **Filling Units (Drinks)** de Jingyu Valley.',
              },
              {
                stage: 'USADO EM',
                tone: 'use',
                facility: 'filling-unit',
                item: 'inn-beverages',
                recipe: '44 Receitas + 11 Bebidas · Pousada Yuanyuan (Inn Rating Nv. 4)',
                whatItDoes: 'Cobre 100% dos ingredientes raros e comuns exigidos pelos hóspedes da Pousada, pelo Rancho e por pratos de buff de combate.',
                goesTo: 'Recompensas semanais máximas da v1.6 + estoque eterno de comida de combate.',
              },
            ],
          },
        ],
        blueprints: [
          {
            slot: 'PAR JINGYU',
            module: '1.6 Inn Items (Instale em Jingyu Valley p/ processar a colheita)',
            purpose: 'Transforma o excedente das fazendas em Ração + Bebidas da Pousada',
            asia: 'EFO013o7843iuuauA0579',
            naEu: 'EFO01U4Aiu355eO3171a8',
          },
        ],
        blueprintNote: 'A fazenda de Si\'s Painting é montada à mão seguindo a planta visual acima (não aceita importação F1).',
        previewImage: 'endfield/blueprints/wuling-yuanyuan-farm.webp',
        previewCaption: 'Fazenda balanceada de 24 slots (ciclo 8 h): Faixa Xiragen com 9 canteiros alternados (C-R-S / R-S-C / S-C-R, zero Green Touch) + 18 canteiros de Sprinkler + 2º Auto-Farmer.',
        cadBlueprintId: 'sp-yuanyuan',
      },
    ],
  },
]
