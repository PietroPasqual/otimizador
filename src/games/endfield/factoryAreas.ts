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
    categoryLabel: 'Energia (1.600 W)',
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
  blueprints: BlueprintCodePair[]
  blueprintNote: string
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
            useTag: 'Energia 1.600 W',
            purpose: 'Mantém **100% da rede elétrica de Wuling** acesa nos Thermal Banks (**1.600 W** cada) com sobra para Stock Bills.',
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
        blueprints: [
          {
            slot: 'PAR JINGYU',
            module: '1.6 Inn Items (Instale em Jingyu Valley p/ processar a colheita)',
            purpose: 'Transforma o excedente das fazendas em Ração + Bebidas da Pousada',
            asia: 'EFO013o7843iuuauA0579',
            naEu: 'EFO01U4Aiu355eO3171a8',
          },
        ],
        blueprintNote: 'A fazenda de Si\'s Painting é montada à mão seguindo a planta visual CAD 12×8 abaixo (não aceita importação F1).',
        cadBlueprintId: 'sp-yuanyuan',
      },
    ],
  },
]
