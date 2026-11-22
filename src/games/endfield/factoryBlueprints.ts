/**
 * Plantas visuais (Vista Superior / Top-Down CAD) das bases AIC e Fazendas de Arknights: Endfield
 * + Validação comparativa das principais Schematics da comunidade (Endfield Hub, KyoStinV e Mobalytics)
 * + Códigos de Blueprint prontos para copiar (ASIA e NA/EU).
 */

import type { FactoryVersionId } from './factories'
import type { MapRegionId } from './factoryMapDiff'

export type BlueprintNodeTone = 'pac' | 'power' | 'forge' | 'prod' | 'fluid' | 'gas' | 'farm' | 'guard' | 'free'

export interface BlueprintSlotBlock {
  code: string
  name: string
  summary: string
  col: [number, number]
  row: [number, number]
  tone: BlueprintNodeTone
  out?: string
}

export interface BlueprintEdgeItem {
  side: 'north' | 'south' | 'east' | 'west'
  label: string
  tone: 'water' | 'acid' | 'gas' | 'bus' | 'power'
}

export interface BlueprintCodePair {
  slot: string
  module: string
  purpose: string
  asia: string
  naEu: string
}

export interface BlueprintPreviewImage {
  src: string
  label: string
  caption: string
}

export interface AreaVisualBlueprint {
  areaId: string
  areaName: string
  region: MapRegionId
  regionLabel: string
  cameraRule: string
  gridNotice: string
  /** Imagem(ns) de preview em vista superior no estilo // Blueprint Preview */
  previewImages?: BlueprintPreviewImage[]
  /** Grade 12 colunas × 8 linhas em vista superior */
  blocks: BlueprintSlotBlock[]
  edges: BlueprintEdgeItem[]
  codes?: BlueprintCodePair[]
}

export interface CommunitySchematicComparison {
  id: string
  category: string
  versionBadge: string
  winnerTitle: string
  winnerAuthor: string
  verdictBadge: string
  alternatives: {
    name: string
    pros: string
    cons: string
    verdict: 'recomendado' | 'alternativa' | 'evitar'
  }[]
  whyWinnerIsBetter: string
}

/**
 * Plantas visuais em Vista Superior (12×8) para cada área principal de cada versão (v1.0 a v1.6).
 * As posições seguem exatamente a orientação de câmera e encaixe dos guias de blueprint (ex.: Rio embaixo ou à direita,
 * PAC no canto inferior esquerdo, Depot Bus nas bordas, 18 Fluid Pumps, etc.).
 */
export function getVisualBlueprintsForVersion(version: FactoryVersionId): AreaVisualBlueprint[] {
  const valleyHub: AreaVisualBlueprint = {
    areaId: 'v4-hub',
    areaName: 'Valley IV — The Hub (Mega Base 18/18 Permanente)',
    region: 'valley-iv',
    regionLabel: 'Valley IV',
    cameraRule: 'Vista Superior padrão · PAC centralizado na base · 6 setores (Top/Bot × Left/Mid/Right) + 3 Sub-PACs iguais',
    gridNotice:
      version === '1.0'
        ? 'Monte 1 vez na v1.0 e nunca mais desmonte (teto 256 instalações na região)'
        : 'Base 18/18 intacta desde a v1.0 + Metastorage Transfer enviando Dense Originium Powder → Wuling',
    previewImages: [
      {
        src: 'endfield/blueprints/valley-hub-18-18.webp',
        label: 'The Hub (Mega Base 18/18)',
        caption: 'Planta completa dos 6 módulos (TL..BR) ao redor do PAC no The Hub + Depot Bus Norte e Metastorage.',
      },
      {
        src: 'endfield/blueprints/valley-subpac.webp',
        label: '3 Sub-PACs (Side Base)',
        caption: 'Blueprint Side Base idêntico para Refugee Camp, Infra-Station e Reconstruction HQ (4/min Canned Citrome [C] cada).',
      },
    ],
    edges: [
      { side: 'north', label: 'Depot Bus Norte (11.000+ cap c/ Depot Nodes)', tone: 'bus' },
      { side: 'west', label: 'Entrada Minérios (Electric Rig 5W Ori/Ame · Mk II 10W Ferrium)', tone: 'power' },
      { side: 'east', label: 'Metastorage Transfer → Wuling (~25/min Dense Ori. Powder)', tone: 'bus' },
      { side: 'south', label: 'Saída p/ 3 Sub-PACs (12 Citrome C · 6 Explosives · 18 Buck A)', tone: 'power' },
    ],
    blocks: [
      {
        code: 'TL · MOD 01',
        name: 'Top-Left · Buck Capsule [A] #1–2',
        summary: '2 linhas completas de Buck Capsule [A] (Sandleaf loop + Ferrium + Buckflower)',
        col: [1, 4],
        row: [1, 4],
        tone: 'prod',
        out: '12/min Buck A',
      },
      {
        code: 'TM · MOD 02',
        name: 'Top-Mid · Buck Capsule [A] #3 + Pós',
        summary: 'Fecha os 18/min Buck Capsule [A] (420 bills/min cada) + moagem de Originium/Sandleaf',
        col: [5, 8],
        row: [1, 4],
        tone: 'prod',
        out: '+6/min Buck A (18 total)',
      },
      {
        code: 'TR · MOD 03',
        name: 'Top-Right · HC Valley Battery (18/min)',
        summary: '3 linhas de HC Valley Battery (1.100 W cada) + Thermal Banks c/ Splitter 50/50',
        col: [9, 12],
        row: [1, 4],
        tone: 'power',
        out: '18/min HC Battery',
      },
      {
        code: 'BL · MOD 04',
        name: 'Bottom-Left · Garrafas & Cryston/Ferrium Parts',
        summary: 'Amethyst/Ferrium Bottles + peças p/ construção e equipamentos T2/T3',
        col: [1, 4],
        row: [5, 8],
        tone: 'forge',
        out: 'Peças + Garrafas',
      },
      {
        code: 'BM · PAC',
        name: 'Bottom-Mid · Main PAC + Thermal Banks',
        summary: 'Automation Core + Protocol Stash mandando sobra de baterias ao Depot para venda',
        col: [5, 8],
        row: [5, 8],
        tone: 'pac',
        out: 'Core + Energia 100%',
      },
      {
        code: 'BR · MOD 06',
        name: 'Bottom-Right · Explosives + Espaço Livre',
        summary: '6/min Industrial Explosives + folga para não estourar 256 estruturas em Valley IV',
        col: [9, 12],
        row: [5, 8],
        tone: 'free',
        out: '6/min Explosives',
      },
    ],
    codes: [
      {
        slot: 'TL (1)',
        module: 'Valley IV 18+18 — Top Left',
        purpose: 'Linhas Buck Capsule [A] + loop Sandleaf',
        asia: 'EFO01194o23o9uUoU34O7',
        naEu: 'EFO01iOe7u5E0O2472U4',
      },
      {
        slot: 'BL (2)',
        module: 'Valley IV 18+18 — Bottom Left',
        purpose: 'Garrafas e peças metálicas',
        asia: 'EFO01a6584u86IA4Eoe5e',
        naEu: 'EFO01Iao8U10Oa905o08',
      },
      {
        slot: 'TM (3)',
        module: 'Valley IV 18+18 — Top Mid',
        purpose: 'Fechamento 18/min Buck Capsule [A]',
        asia: 'EFO01521e6Ue2Au95eIoe',
        naEu: 'EFO01a7094eU37A7oe5e',
      },
      {
        slot: 'BM (4)',
        module: 'Valley IV 18+18 — Bottom Mid',
        purpose: 'Conexão central ao PAC + pós',
        asia: 'EFO017i89o19ia5uUO0Ai',
        naEu: 'EFO01893ui06291oUi73',
      },
      {
        slot: 'TR (5)',
        module: 'Valley IV 18+18 — Top Right',
        purpose: '18/min HC Valley Battery + Thermal Banks',
        asia: 'EFO019aEuOoua8eIA5uI2',
        naEu: 'EFO010U9657AuUiiE179',
      },
      {
        slot: 'BR (6)',
        module: 'Valley IV 18+18 — Bottom Right',
        purpose: '6/min Industrial Explosives + saída Depot',
        asia: 'EFO01a6584u86IAU4oe5e',
        naEu: 'EFO011ea02i78eU134O7',
      },
      {
        slot: 'SUB ×3',
        module: 'Valley IV Side Base (Refugee / Infra / Recon HQ)',
        purpose: 'Mesmo blueprint repetido nos 3 Sub-PACs (Outpost Nv. 2+)',
        asia: 'EFO01602IE8I037AAO83e',
        naEu: 'EFO019A61OUiIAeI5uI2',
      },
    ],
  }

  /* ============================================================================ v1.0 & v1.1 */
  if (version === '1.0' || version === '1.1') {
    const is11 = version === '1.1'
    return [
      valleyHub,
      {
        areaId: 'wl-city-core',
        areaName: is11
          ? 'Wuling City — Core AIC v1.1 (4 Módulos · 4 Forges · SC Battery)'
          : 'Wuling City — Core AIC v1.0 (Base Inicial · 2 Forges · LC Battery)',
        region: 'wuling',
        regionLabel: 'Wuling',
        cameraRule: 'Gire a câmera até o CANAL DE ÁGUA ficar EMBAIXO (ou rio à direita na base inicial 1.0)',
        gridNotice: is11
          ? 'Ordem de colagem: Bottom-Right → Bottom-Left → Top-Left → Top-Right (8 Water Pumps no canal)'
          : '16 blocos do rio · 12 blocos da borda inferior · Encha todas as Seed-Picking Units com Sandleaf',
        edges: [
          { side: 'north', label: 'Depot Bus Wuling (Expansão I + Depot Access)', tone: 'bus' },
          { side: 'south', label: is11 ? 'Canal de Água · 8× Fluid Pumps' : 'Rio / Canal · 4× Fluid Pumps', tone: 'water' },
          {
            side: 'east',
            label: is11 ? 'Conduits 200 m ← 180/min Cuprium (Qingbo Hydro Rigs)' : 'Saídas Direita → Dense Originium Powder',
            tone: 'water',
          },
          { side: 'west', label: 'Saídas Esquerda → Originium + Alimentação Thermal Banks', tone: 'power' },
        ],
        blocks: is11
          ? [
              {
                code: 'TL · MOD 03',
                name: 'Top-Left · Sandleaf Loop + Stabilized Carbon',
                summary: 'Plantters/Seed-Picking de Sandleaf → Sandleaf Powder → Stabilized Carbon contínuo',
                col: [1, 6],
                row: [1, 4],
                tone: 'farm',
                out: 'Stabilized Carbon',
              },
              {
                code: 'TR · MOD 04',
                name: 'Top-Right · SC Wuling Battery + Cuprium Components',
                summary: 'Montagem de SC Wuling Battery (3.200 W / 250 bills) + Cuprium Components T4',
                col: [7, 12],
                row: [1, 4],
                tone: 'power',
                out: 'SC Bat + Cuprium Comp.',
              },
              {
                code: 'BL · MOD 02',
                name: 'Bottom-Left · PAC + Protocol Stash (Storage Mode)',
                summary: 'PAC + 2 pilhas de bateria no Protocol Stash em Storage Mode p/ partida sem apagão',
                col: [1, 5],
                row: [5, 8],
                tone: 'pac',
                out: 'PAC + Partida Segura',
              },
              {
                code: 'BR · MOD 01',
                name: 'Bottom-Right · 4 Forges of the Sky + Water Treatment',
                summary: '4 Forges (120 Xiranite/min) + refino de Cuprium com tratamento de Sewage',
                col: [6, 12],
                row: [5, 8],
                tone: 'forge',
                out: '120/min Xiranite',
              },
            ]
          : [
              {
                code: 'UPPER · 01',
                name: 'Metade Superior · Loop de Sandleaf + Dense Originium Powder',
                summary: 'Seed-Picking Units c/ Sandleaf + Grinding Units gerando Dense Originium Powder',
                col: [1, 12],
                row: [1, 4],
                tone: 'farm',
                out: 'Sandleaf + DOP',
              },
              {
                code: 'BL · PAC',
                name: 'Bottom-Left · PAC + Thermal Banks',
                summary: 'Saídas esq. meio/topo = Originium · Esq. baixo = Dense Originium Powder',
                col: [1, 5],
                row: [5, 8],
                tone: 'pac',
                out: 'LC Wuling Battery',
              },
              {
                code: 'BR · FORGES',
                name: 'Bottom-Right · 2 Forges of the Sky + Jincao/Yazhen',
                summary: '2 Forges (60 Xiranite/min) + Xiranite Components + Ferrium Bottles (cap 50/50)',
                col: [6, 12],
                row: [5, 8],
                tone: 'forge',
                out: '60/min Xiranite',
              },
            ],
        codes: [
          {
            slot: 'MAIN 1.0',
            module: 'Wuling Early Game Main Base (Upper+Lower)',
            purpose: 'Base Tudo-em-Um v1.0 (LC Wuling Battery + Xiranite + Sandleaf)',
            asia: 'EFO01Ue3683Iu7Oe7Oa8',
            naEu: 'EFO010U96u0OA1i13E179',
          },
          {
            slot: 'SUB 1.0',
            module: 'Jingyu Valley 2nd Base (Early Game)',
            purpose: 'Todas as saídas = Originium + Thermal Banks de kickstart',
            asia: 'EFO013o72e7AU8a40579',
            naEu: 'EFO0172UA6784i558O0Ai',
          },
          {
            slot: 'SUB 1.1 TOP',
            module: 'Jingyu Valley v1.1 Sub-Base (Top)',
            purpose: 'Processamento de pós + Metastorage Originium Powder',
            asia: 'EFO01I3AuO85iO9745o08',
            naEu: 'EFO01o083Aeei460iIieO',
          },
          {
            slot: 'SUB 1.1 BOT',
            module: 'Jingyu Valley v1.1 Sub-Base (Bottom)',
            purpose: 'Apoio SC Wuling Battery (Sky King Flats Nv. 3)',
            asia: 'EFO01194680o58U2434O7',
            naEu: 'EFO014o5O9116U30eE71A',
          },
        ],
      },
    ]
  }

  /* ============================================================================ v1.2 & v1.3 */
  if (version === '1.2' || version === '1.3') {
    const is13 = version === '1.3'
    return [
      valleyHub,
      {
        areaId: 'wl-city-core',
        areaName: is13
          ? 'Wuling City — Core AIC v1.3 (4 Módulos A–D · ~68.000 bills/h)'
          : 'Wuling City — Core AIC v1.2.2 (5 Módulos · 12 SC Batteries/min · ~59.880 bills/h)',
        region: 'wuling',
        regionLabel: 'Wuling',
        cameraRule: 'Gire a câmera até a ÁGUA ficar EMBAIXO · Encoste o PAC no CANTO INFERIOR ESQUERDO',
        gridNotice: is13
          ? 'Upgrade opcional da 1.2.2: A (top-left) → B → C (topo) e D encostado abaixo do C na borda direita'
          : '1 → 2 → 3 preenchem o topo da esq. p/ dir. · 4 vai no canto inferior direito · 5 à esquerda do 4',
        edges: [
          { side: 'north', label: '2× Depot Bus Upgrades (Topo inteiro sem frestas)', tone: 'bus' },
          { side: 'south', label: 'Rio / Canal Inferior · Bombas de Água Limpa + PAC no canto esq.', tone: 'water' },
          { side: 'east', label: 'Dutos p/ Test Area (Sewage → Water Treatment Sector → Xiranite Solution)', tone: 'acid' },
          { side: 'west', label: 'Metastorage Transfer ← Dense Originium Powder (Valley IV)', tone: 'bus' },
        ],
        blocks: is13
          ? [
              {
                code: 'MOD A',
                name: 'Blueprint (A) · Top-Left',
                summary: 'Refino primário + alimentação dos 12 SC Wuling Batteries/min',
                col: [1, 4],
                row: [1, 4],
                tone: 'power',
                out: 'SC Battery Core',
              },
              {
                code: 'MOD B',
                name: 'Blueprint (B) · Top-Mid',
                summary: 'Malha central de Xiranite + Expanded Crucibles c/ Multi-Clog Auto-Fix',
                col: [5, 8],
                row: [1, 4],
                tone: 'forge',
                out: 'Xiranite + Auto-Fix',
              },
              {
                code: 'MOD C',
                name: 'Blueprint (C) · Top-Right',
                summary: '3 Gear Assemblies (Xiranite / Cuprium / Hetonite Components)',
                col: [9, 12],
                row: [1, 4],
                tone: 'prod',
                out: '3 Gear Types T4',
              },
              {
                code: 'PAC',
                name: 'Bottom-Left · PAC + Xiranite Pylons',
                summary: 'PAC no canto inferior esquerdo + Xiranite Pylons atravessando a borda da AIC',
                col: [1, 6],
                row: [5, 8],
                tone: 'pac',
                out: 'PAC + Rede Externa',
              },
              {
                code: 'MOD D',
                name: 'Blueprint (D) · Bottom-Right',
                summary: 'Fechamento de ~68.000 Stock Bills/h (supera os 63.900/h de demanda total)',
                col: [7, 12],
                row: [5, 8],
                tone: 'prod',
                out: '~68.000 bills/h',
              },
            ]
          : [
              {
                code: 'BP 01',
                name: 'Blueprint (1) · Top-Left',
                summary: 'Entrada do Depot Bus + linha base de SC Wuling Batteries',
                col: [1, 4],
                row: [1, 4],
                tone: 'power',
                out: '12/min SC Battery',
              },
              {
                code: 'BP 02',
                name: 'Blueprint (2) · Top-Mid',
                summary: 'Processamento de Cuprium + retorno de Xiranite Solution da Test Area',
                col: [5, 8],
                row: [1, 4],
                tone: 'fluid',
                out: 'Xiranite Solution',
              },
              {
                code: 'BP 03',
                name: 'Blueprint (3) · Top-Right',
                summary: 'Montagem simultânea dos 3 componentes Gold nv. 70',
                col: [9, 12],
                row: [1, 4],
                tone: 'prod',
                out: '3 Gear Components',
              },
              {
                code: 'PAC',
                name: 'Bottom-Left · Protocol Core',
                summary: 'PAC colado no canto inferior esquerdo + Thermal Banks',
                col: [1, 4],
                row: [5, 8],
                tone: 'pac',
                out: 'PAC Principal',
              },
              {
                code: 'BP 05',
                name: 'Blueprint (5) · Bottom-Mid',
                summary: 'Colado à esquerda do Blueprint (4) fechando os fornos e pós',
                col: [5, 8],
                row: [5, 8],
                tone: 'forge',
                out: 'Fornos + Pós',
              },
              {
                code: 'BP 04',
                name: 'Blueprint (4) · Bottom-Right',
                summary: 'Colado no canto inferior direito · fecha ~59.880 bills/h',
                col: [9, 12],
                row: [5, 8],
                tone: 'prod',
                out: '~59.880 bills/h',
              },
            ],
        codes: is13
          ? [
              {
                slot: 'WL (A)',
                module: 'Wuling City v1.3 — Blueprint (A)',
                purpose: 'Topo esquerdo (12 SC Batteries/min)',
                asia: 'EFO017i89a627O5aoO0Ai',
                naEu: 'EFO01iOe7E1uIA29o72U4',
              },
              {
                slot: 'WL (B)',
                module: 'Wuling City v1.3 — Blueprint (B)',
                purpose: 'Topo central (Xiranite + Multi-Clog Auto-Fix)',
                asia: 'EFO014E6iUeo4u394E71A',
                naEu: 'EFO01eE7U2aIoi49IoAi8',
              },
              {
                slot: 'WL (C)',
                module: 'Wuling City v1.3 — Blueprint (C)',
                purpose: 'Topo direito (3 Gear Components ativos)',
                asia: 'EFO01602I3oi6U70aO83e',
                naEu: 'EFO01o08395AiI610IieO',
              },
              {
                slot: 'WL (D)',
                module: 'Wuling City v1.3 — Blueprint (D)',
                purpose: 'Inferior direito (~68.000 Stock Bills/h)',
                asia: 'EFO01iUIa60Oi423u72U4',
                naEu: 'EFO01Eu24I7a0OoiO3uIa',
              },
            ]
          : [
              {
                slot: 'WL (1)',
                module: 'Wuling City v1.2.2 — Blueprint (1)',
                purpose: 'Topo esquerdo',
                asia: 'EFO01ouiO4E0o1623IieO',
                naEu: 'EFO01iOe7E1uIA2IO72U4',
              },
              {
                slot: 'WL (2)',
                module: 'Wuling City v1.2.2 — Blueprint (2)',
                purpose: 'Topo central',
                asia: 'EFO01eAo019Ee54u0oAi8',
                naEu: 'EFO0158OE3i614u2EeIoe',
              },
              {
                slot: 'WL (3)',
                module: 'Wuling City v1.2.2 — Blueprint (3)',
                purpose: 'Topo direito',
                asia: 'EFO01ouiO4E0o1629IieO',
                naEu: 'EFO01eE7U2aIoi461oAi8',
              },
              {
                slot: 'WL (4)',
                module: 'Wuling City v1.2.2 — Blueprint (4)',
                purpose: 'Inferior direito',
                asia: 'EFO01E50UeAuE8ooI3uIa',
                naEu: 'EFO01A5ieO63uUEa39ieO',
              },
              {
                slot: 'WL (5)',
                module: 'Wuling City v1.2.2 — Blueprint (5)',
                purpose: 'Inferior central (à esquerda do 4)',
                asia: 'EFO01Ue36014UEO3u7Oa8',
                naEu: 'EFO0136uI1Ee78aI80579',
              },
            ],
      },
      {
        areaId: 'wl-marker-stone',
        areaName: 'Marker Stone & Jingyu Valley — Sub-AICs v1.2.2 / v1.3 (Heavy Xiranite + Hetonite + Yazhen)',
        region: 'wuling',
        regionLabel: 'Wuling (2 Sub-PACs)',
        cameraRule: 'Marker Stone: Piscina de Ácido no TOPO (1.3) ou DIREITA (1.2.2) · Jingyu Valley: Água EMBAIXO e PAC no TOPO DIREITO',
        gridNotice: 'Os 2 blueprints de Jingyu Valley (Left/Right) são 100% idênticos na v1.2.2 e na v1.3!',
        edges: [
          { side: 'north', label: 'Piscina de Precipitation Acid (Acid-Resistant Fluid Pumps)', tone: 'acid' },
          { side: 'south', label: 'Jingyu Valley: Canal de Água embaixo + Depot Bus', tone: 'water' },
          { side: 'east', label: 'Jingyu PAC no Canto Superior Direito', tone: 'power' },
          { side: 'west', label: 'Marker Stone PAC no Canto Inferior Esquerdo', tone: 'power' },
        ],
        blocks: [
          {
            code: 'MS · LEFT',
            name: 'Marker Stone (Left) · Expanded Crucibles + Heavy Xiranite',
            summary: '6/min Heavy Xiranite + 100% do Precipitation Acid local (Multi-Clog Auto-Fix ON)',
            col: [1, 6],
            row: [1, 4],
            tone: 'forge',
            out: '6/min Heavy Xiranite',
          },
          {
            code: 'MS · RIGHT',
            name: 'Marker Stone (Right) · Hetonite Parts (3–5,7/min)',
            summary: 'Refino de Hetonite Parts + alimentação do set T4 Qingbo / Type 50 Yinglung',
            col: [7, 12],
            row: [1, 4],
            tone: 'prod',
            out: '5,7/min Hetonite',
          },
          {
            code: 'JV · LEFT',
            name: 'Jingyu Valley (Left) · Loop de Sandleaf & Carbono',
            summary: 'Alimenta Stabilized Carbon para os 12 Forges of the Sky da região',
            col: [1, 6],
            row: [5, 8],
            tone: 'farm',
            out: 'Carbono Contínuo',
          },
          {
            code: 'JV · RIGHT',
            name: 'Jingyu Valley (Right) · Yazhen Syringe [C]/[A] + PAC Top-Right',
            summary: 'PAC no canto superior direito + ~4,5/min Yazhen Syringe para drenar Sky King Flats',
            col: [7, 12],
            row: [5, 8],
            tone: 'prod',
            out: '~4,5/min Syringe',
          },
        ],
        codes: [
          {
            slot: 'MS 1.2.2',
            module: 'Marker Stone v1.2.2 (Single Full Sub-AIC)',
            purpose: 'Ácido à direita · PAC no canto inferior esquerdo · Loader p/ cima',
            asia: 'EFO01eAo019Ee546Ioui8',
            naEu: 'EFO01o08395AiI6A8I2eO',
          },
          {
            slot: 'MS 1.3 L',
            module: 'Marker Stone v1.3 — Left',
            purpose: 'Ácido no topo · PAC no canto inferior esquerdo (metade esquerda)',
            asia: 'EFO01521eA785IuOueIoe',
            naEu: 'EFO01o08395AiI618IieO',
          },
          {
            slot: 'MS 1.3 R',
            module: 'Marker Stone v1.3 — Right',
            purpose: 'Ácido no topo · metade direita (Hetonite + Heavy Xiranite)',
            asia: 'EFO01eAo019Ee54EeoAi8',
            naEu: 'EFO0172UA40o8e5A5O0Ai',
          },
          {
            slot: 'JV L (1.2/1.3)',
            module: 'Jingyu Valley v1.2.2 & v1.3 — Left',
            purpose: 'Água embaixo · metade esquerda (mesmo código na 1.2.2 e 1.3)',
            asia: 'EFO01eAo019Ee54u9oAi8',
            naEu: 'EFO01eE7U2aIoi46AoAi8',
          },
          {
            slot: 'JV R (1.2/1.3)',
            module: 'Jingyu Valley v1.2.2 & v1.3 — Right',
            purpose: 'Água embaixo · PAC no canto superior direito',
            asia: 'EFO01A7u19a5A2EUU9ieO',
            naEu: 'EFO01eE7U2aIoi46Ioui8',
          },
        ],
      },
    ]
  }

  /* ============================================================================ v1.4, v1.5 & v1.6 (ERA DO GÁS + POUSADA) */
  const is15Plus = version === '1.5' || version === '1.6'
  const is16 = version === '1.6'

  const wulingGasCore: AreaVisualBlueprint = {
    areaId: 'wl-city-core',
    areaName: `Wuling City — Core AIC v${version} (Mega Base de Gás · 14,75 SC Bat/min + Pyrrolite + Anti-Apagão)`,
    region: 'wuling',
    regionLabel: 'Wuling',
    cameraRule: 'Gire a câmera com o RIO À DIREITA · PAC no CANTO INFERIOR ESQUERDO · 9 Fluid Pumps espaçadas de 2 em 2 blocos à direita',
    gridNotice:
      'REGRA CRÍTICA NO CENTRO: remova os 2 Protocol Stashes das linhas de Cuprium e ligue a esteira DIRETO no PAC (nunca entope!) · Escolha Opção A (Alt 1+2 p/ deixar Jingyu livre!) ou Opção B',
    previewImages: [
      {
        src: 'endfield/blueprints/wuling-core-gas.webp',
        label: 'Wuling Core AIC (Opção A)',
        caption: 'Planta completa v1.6 (Opção A): Rio à direita com 9+3 Fluid Pumps, Inergen no topo, Cuprium direto no PAC e 3 dutos Sewage ao sul.',
      },
    ],
    edges: [
      { side: 'north', label: 'Topo: 4 minas de Inergen → 3 Gas Extractors combinados em 1 saída (60/min Inergen)', tone: 'gas' },
      { side: 'east', label: 'Rio à Direita: 9× Fluid Pumps (5ª bomba no meio) + 1 Fluid Supply Unit embaixo da 9ª', tone: 'water' },
      { side: 'south', label: 'Purification Node (3 dutos Sewage → Test Area, poupa 600 W) + 2× Depot Bus (20 seções)', tone: 'acid' },
      { side: 'west', label: 'PAC no Canto Inferior Esquerdo + 2 chaves seletoras (3/min ou 6/min Pyrrolite Components)', tone: 'power' },
    ],
    blocks: [
      {
        code: 'WL 02',
        name: 'Wuling 2 · Top-Left (Alinhado ao Depot Bus)',
        summary: 'Linha de 14,75 SC Wuling Batteries/min (~25/min DOP do Metastorage) + Expanded Crucibles (Auto-Fix ON)',
        col: [1, 5],
        row: [1, 4],
        tone: 'power',
        out: '14,75/min SC Battery',
      },
      {
        code: 'WL 01',
        name: 'Wuling 1 · Top-Right (1 linha abaixo da faixa amarela)',
        summary: 'Recebe as 9 Fluid Pumps da margem direita + 60/min Inergen do topo + refino de Cuprium',
        col: [6, 12],
        row: [1, 4],
        tone: 'fluid',
        out: '9 Pumps + 60 Inergen',
      },
      {
        code: 'WL 04 + PAC',
        name: 'Wuling 4 + PAC · Bottom-Left (Switches 3 ou 6/min)',
        summary: 'PAC + 3 Thermal Banks + 2 chaves de Pyrrolite Components (3/min padrão = 125k bills/h · 6/min = 103k/h)',
        col: [1, 4],
        row: [5, 8],
        tone: 'pac',
        out: '3–6/min Pyrrolite Comp.',
      },
      {
        code: 'WL 03 + PURIF',
        name: 'Wuling 3 + Purif. Node · Bottom-Mid (Anti-Apagão)',
        summary: 'Esteira de Cuprium ligada DIRETO no PAC + Overflow Protector 2.0 (Protocol Stash) + 3 dutos Sewage → Test Area',
        col: [5, 8],
        row: [5, 8],
        tone: 'guard',
        out: '0 Apagões · -600 W',
      },
      {
        code: 'ALT 1 + ALT 2',
        name: 'Wuling Alt 1 & Alt 2 · Bottom-Right (Libera Jingyu Valley!)',
        summary: '3 Seed Machines c/ Sandleaf + 6 c/ Yazhen + 3 Fluid Pumps à dir. → deixa Jingyu Valley 100% LIVRE p/ Pousada 1.6!',
        col: [9, 12],
        row: [5, 8],
        tone: 'farm',
        out: 'Jingyu 100% Livre!',
      },
    ],
    codes: [
      {
        slot: 'WL 1',
        module: 'Wuling 1 (Top-Right · 1 linha abaixo da borda)',
        purpose: 'Entrada das 9 Fluid Pumps + 60/min Inergen (também usado p/ destravar apagão offline)',
        asia: 'EFO013o72e7e49a450579',
        naEu: 'EFO01iOe7oIEEU2I67aU4',
      },
      {
        slot: 'WL 2',
        module: 'Wuling 2 (Top-Left · alinhado ao Depot Bus)',
        purpose: '14,75 SC Wuling Batteries/min + Expanded Crucibles (ligue Multi-Clog Auto-Fix!)',
        asia: 'EFO01ouiOAiAEa6A5IieO',
        naEu: 'EFO01U4Aiu355eOu971a8',
      },
      {
        slot: 'WL 3',
        module: 'Wuling 3 (Bottom-Mid · alinhado à esteira)',
        purpose: 'Centro de Cuprium (ligue as 2 saídas de Cuprium direto no PAC!)',
        asia: 'EFO018IeEiei201IeUI73',
        naEu: 'EFO01o083ei99u6A5IieO',
      },
      {
        slot: 'WL 4',
        module: 'Wuling 4 (Bottom-Left · à esq. do Wuling 3)',
        purpose: 'Gear Assembly de Pyrrolite Components (chaves 3/min ou 6/min)',
        asia: 'EFO017i89o8o6E5I7O0Ai',
        naEu: 'EFO01o083ei99u6OOIieO',
      },
      {
        slot: 'PURIF',
        module: 'Purification Node (Opcional · substitui 12 Water Treatments)',
        purpose: 'Envia 3 dutos de Sewage p/ Test Area e economiza 600 W de energia',
        asia: 'EFO017i89o8o6E5I8O0Ai',
        naEu: 'EFO019A612EiiaeU15UI2',
      },
      {
        slot: 'ALT 1',
        module: 'Wuling Alt 1 (Opção A — recomendada p/ v1.6!)',
        purpose: 'Compacta sementes no Core AIC para deixar Jingyu Valley vazia p/ a Pousada 1.6',
        asia: 'EFO018IeEiei201o2UI73',
        naEu: 'EFO01eE7U8o22A469oAi8',
      },
      {
        slot: 'ALT 2',
        module: 'Wuling Alt 2 (Opção A — canto inferior direito)',
        purpose: '3 Sandleaf + 6 Yazhen + 3 Fluid Pumps (1 bloco acima da linha amarela)',
        asia: 'EFO01I3A5UAUO19625o08',
        naEu: 'EFO01u1IoAUaa80i6AoOU',
      },
      {
        slot: 'RESTORE 1.5',
        module: '1.5 Restore: Core AIC (Pós-Evento Chubby Lung)',
        purpose: 'Restaura o Core AIC caso tenha desmontado durante o evento da v1.5',
        asia: 'EFO013o72e7e49aA80579',
        naEu: 'EFO01eE7U8o22A4u2o9i8',
      },
    ],
  }

  const markerAndYinglung: AreaVisualBlueprint = {
    areaId: 'wl-yinglung',
    areaName: is15Plus
      ? `Marker Stone & Yinglung Pass — Upgrade v${version} (12 Forges + 18 Pyrrolite Parts/min · 125k–147k bills/h)`
      : 'Marker Stone & Yinglung Pass — Era do Gás v1.4 (12 Forges + 12 Pyrrolite Parts/min)',
    region: 'wuling',
    regionLabel: 'Wuling (Marker Stone + Yinglung Pass)',
    cameraRule: 'Marker Stone: Lago de Ácido à DIREITA e PAC no TOPO ESQUERDO · Yinglung Pass: PAC no CANTO INFERIOR ESQUERDO (ou topo no 1.5)',
    gridNotice: is15Plus
      ? 'Na v1.5/1.6 você escolhe: Lazy Version (só 2 BPs em Yinglung Pass) OU Full Profit (1.5 MS Top + 1.5 YP Bottom/Top = 18 Pyrrolite/min!)'
      : 'Em Yinglung Pass: junte os 3 pontos da Exclusion Zone em 1 duto único de 100/min Xiragen + 20/min Inergen + Água + Ácido',
    previewImages: [
      {
        src: 'endfield/blueprints/wuling-marker-stone.webp',
        label: 'Marker Stone (12 Forges + 1.5 Top)',
        caption: 'Metade inferior fixa com 12 Forges of the Sky (24/min Heavy Xiranite) + metade superior 1.5 MS Top (+6/min Pyrrolite) e Lago de Ácido à direita.',
      },
      {
        src: 'endfield/blueprints/wuling-yinglung-pass.webp',
        label: 'Yinglung Pass (18 Pyrrolite/min)',
        caption: '100/min Xiragen da Exclusion Zone à esquerda + nova fonte 50/min embaixo fechando 15–18 Pyrrolite Parts/min (103k–147k bills/h).',
      },
    ],
    edges: [
      {
        side: 'north',
        label: is15Plus
          ? 'Novo na 1.5+: +90/min Cuprium (2 minas na neve) + nova fonte 50/min Xiragen (3 hops de 300 m) + 2º extrator de Inergen'
          : 'Marker Stone: 2× Gas Extractors de Inergen acima da base (20/min cada)',
        tone: 'gas',
      },
      { side: 'east', label: 'Marker Stone Lago à Direita: 6–8× Fluid Pumps (nunca divida 1 cano em 2; use Double Inlet → Double Outlet)', tone: 'water' },
      { side: 'west', label: 'Exclusion Zone → Yinglung Pass: 100/min Xiragen (3 pontos unidos c/ Converter) + Ácido + Água Limpa', tone: 'gas' },
      { side: 'south', label: 'Yinglung Pass: Área Expansão 2 + Depot Bus limite 6 (~2M bills) · Outpost Nv. 4 (102.960 bills/h)', tone: 'bus' },
    ],
    blocks: [
      {
        code: is15Plus ? '1.5 MS TOP' : 'MS EXTRA 1/2',
        name: is15Plus
          ? 'Marker Stone Topo · 1.5 MS Top (+6 Pyrrolite/min)'
          : 'Marker Stone Topo · Extra 1 (Syringe/Tea) ou Extra 2 (Hetonite)',
        summary: is15Plus
          ? 'Substitui o topo da 1.4: recebe 2 canos de água (30/min cada) + 1 saída Inergen (ou BPs Extra c/ limite 500–2000)'
          : 'Metade superior livre para Extra 1 (3/min Syringe/Tea) ou Extra 2 (1,5/min Hetonite + 200 canisters + 500 Liq. Heavy Xir)',
        col: [1, 6],
        row: [1, 4],
        tone: is15Plus ? 'gas' : 'free',
        out: is15Plus ? '+6/min Pyrrolite' : 'Slot Modular / Extra',
      },
      {
        code: 'MS SUB AIC',
        name: 'Marker Stone Base Inferior · 12 Forges of the Sky',
        summary: 'PAC no topo esq. + 6 canos de água + 1 saída Inergen embaixo → 360 Xiranite/min → 24 Heavy Xiranite/min!',
        col: [1, 6],
        row: [5, 8],
        tone: 'forge',
        out: '24/min Heavy Xiranite',
      },
      {
        code: is15Plus ? '1.5 YP TOP' : '1.4 YP TOP',
        name: is15Plus
          ? 'Yinglung Pass Topo/Dir. · 1.5 YP Top (ou 1.5 Lazy Top)'
          : 'Yinglung Pass Topo · 1.4 YP Top (Alinhado ao Depot Bus)',
        summary: is15Plus
          ? 'Recebe Ácido + Água Limpa à esq. + 100/min Xiragen → fecha 18 Pyrrolite Parts/min (147.690 bills/h no teto!)'
          : 'Recebe Ácido no topo esq. + Água Limpa + 100/min Xiragen da Exclusion Zone',
        col: [7, 12],
        row: [1, 4],
        tone: 'gas',
        out: is15Plus ? '18/min Pyrrolite Total' : '12/min Pyrrolite Parts',
      },
      {
        code: is15Plus ? '1.5 YP BOT' : '1.4 YP BOT',
        name: is15Plus
          ? 'Yinglung Pass Base · 1.5 YP Bottom + PAC (Saída = Pyrrolite)'
          : 'Yinglung Pass Base · 1.4 YP Bottom + PAC no Canto Inf. Esq.',
        summary: is15Plus
          ? 'PAC encaixado c/ saída top-right = Pyrrolite · Recebe Inergen (2 extratores) + nova linha 50/min Xiragen embaixo à dir.'
          : 'PAC no canto inferior esquerdo · Recebe 20/min Inergen e 100/min Xiragen na esquerda',
        col: [7, 12],
        row: [5, 8],
        tone: 'pac',
        out: is15Plus ? '150/min Xiragen Total' : '100/min Xiragen',
      },
    ],
    codes: is15Plus
      ? [
          {
            slot: 'MS BOT (1.4)',
            module: 'MS Sub AIC (Metade Inferior — 12 Forges, mantida da 1.4)',
            purpose: '24 Heavy Xiranite/min (base obrigatória embaixo do 1.5 MS Top)',
            asia: 'EFO01ouiOAiAEa6AAIieO',
            naEu: 'EFO01U4Aiu355eOu271a8',
          },
          {
            slot: '1.5 MS TOP',
            module: '1.5 MS Top (Full Profit — Metade Superior de Marker Stone)',
            purpose: 'Sobe a produção para 18 Pyrrolite Parts/min (2 canos de água 30/min + Inergen)',
            asia: 'EFO01I3A5UAUO19u65o08',
            naEu: 'EFO01a709O5UU6A5aoe5e',
          },
          {
            slot: '1.5 YP BOT',
            module: '1.5 YP Bottom (Full Profit — Yinglung Pass Inferior)',
            purpose: 'Encaixe o PAC e configure a saída superior direita em Pyrrolite',
            asia: 'EFO013o72e7e49a1U0579',
            naEu: 'EFO0172UA3844i5AaO2Ai',
          },
          {
            slot: '1.5 YP TOP',
            module: '1.5 YP Top (Full Profit — Yinglung Pass Direita/Topo)',
            purpose: 'Fecha 18 Pyrrolite Parts/min (103k–147k Stock Bills/h)',
            asia: 'EFO017i89o8o6E5A3O0Ai',
            naEu: 'EFO01eE7U8o22A49Oo9i8',
          },
          {
            slot: '1.5 LAZY BOT',
            module: '1.5 Lazy Bottom (Alternativa Rápida — só mexe em Yinglung)',
            purpose: '+3 Pyrrolite/min sem tocar em Marker Stone (já cobre os 102.960 bills/h)',
            asia: 'EFO01ouiOAiAEa6OeIieO',
            naEu: 'EFO01eE7U8o22A499oui8',
          },
          {
            slot: '1.5 LAZY TOP',
            module: '1.5 Lazy Top (Alternativa Rápida — par do Lazy Bottom)',
            purpose: 'Metade superior do modo Lazy em Yinglung Pass',
            asia: 'EFO01A7u13u3a4Eai9ieO',
            naEu: 'EFO01eE7U8o22A49uoAi8',
          },
          {
            slot: 'EXTRA HETO',
            module: '1.5 Extra Heto (Temporário c/ Item Control Port = 500)',
            purpose: 'Fabrica 500 Hetonite Parts p/ torretas em Marker Stone e para sozinho',
            asia: 'EFO01E50Ua0aA3ouE3uIa',
            naEu: 'EFO01A5ieIuOO7Eai9ieO',
          },
          {
            slot: 'EXTRA CUP.P',
            module: '1.5 Extra Cup.P (Temporário c/ Item Control Port = 2.000)',
            purpose: 'Fabrica 2.000 Cuprium Parts p/ instalações sem travar o lucro de Pyrrolite',
            asia: 'EFO017i89o8o6E5A8O2Ai',
            naEu: 'EFO01893u7e66I1iAUI73',
          },
        ]
      : [
          {
            slot: 'MS BOT 1.4',
            module: 'MS Sub AIC (Marker Stone Inferior — 12 Forges)',
            purpose: '24 Heavy Xiranite/min (6 canos de água + 1 saída Inergen)',
            asia: 'EFO01ouiOAiAEa6AAIieO',
            naEu: 'EFO01U4Aiu355eOu271a8',
          },
          {
            slot: 'YP BOT 1.4',
            module: 'YP Bottom (Yinglung Pass Inferior)',
            purpose: 'PAC no canto inferior esquerdo + entrada Inergen/Xiragen',
            asia: 'EFO01eAo0IoI9O4i6oAi8',
            naEu: 'EFO0172UA3844i5iuO0Ai',
          },
          {
            slot: 'YP TOP 1.4',
            module: 'YP Top (Yinglung Pass Superior)',
            purpose: '12 Pyrrolite Parts/min (100/min Xiragen + Ácido + Água)',
            asia: 'EFO018IeEiei201IiUI73',
            naEu: 'EFO016i1a42ee0779O83e',
          },
          {
            slot: 'EXTRA 1',
            module: 'Marker Stone Extra 1 (Syringe ou Tea + 200 Canisters)',
            purpose: '3/min Syringe ou Tea + 500 Liquid Heavy Xiranite no topo de Marker Stone',
            asia: 'EFO01E50Ua0aA3oI43uIa',
            naEu: 'EFO01u1IoAUaa80iUAoOU',
          },
          {
            slot: 'EXTRA 2',
            module: 'Marker Stone Extra 2 (Hetonite Parts + 200 Canisters)',
            purpose: '1,5/min Hetonite Parts p/ torretas no topo de Marker Stone',
            asia: 'EFO01a6584543eA71oe5e',
            naEu: 'EFO01u1IoAUaa8080AoOU',
          },
          {
            slot: 'JV 1.4 (OPT B)',
            module: 'JV Sub AIC (Opção B — só se NÃO usar Wuling Alt 1 & 2)',
            purpose: 'Alternativa AFK em Jingyu Valley (ocupa Jingyu Valley)',
            asia: 'EFO01u8U47U7560i6AoOU',
            naEu: 'EFO01893u7e66I1oaUI73',
          },
        ],
  }

  if (!is16) {
    return [valleyHub, wulingGasCore, markerAndYinglung]
  }

  /* ============================================================================ v1.6: ADICIONA SI'S PAINTING + JINGYU VALLEY INN ITEMS */
  const yuanyuanAndJingyu16: AreaVisualBlueprint = {
    areaId: 'sp-yuanyuan',
    areaName: 'Si\'s Painting (Auto-Farmer Nv. 4 · 24 Slots) + Jingyu Valley (1.6 Inn Items) + Wuling Agri Site',
    region: 'sis-painting',
    regionLabel: 'Si\'s Painting + Jingyu Valley (v1.6)',
    cameraRule:
      'Si\'s Painting (Vista Superior manual — blueprints não entram na fazenda): Saída Xiragen no TOPO DIREITO · Saída Dupla de Água emBAIXO ESQUERDA',
    gridNotice:
      'REGRA DOS 24 SLOTS (50/slot = ~8 h): NUNCA encoste 2 canteiros iguais de Cabbage/Relishroom/Sourberry (bloqueia Green Touch!) e plante Tartpepper/Rye/Rice na fazenda antiga de Wuling!',
    previewImages: [
      {
        src: 'endfield/blueprints/wuling-yuanyuan-farm.webp',
        label: "Si's Painting (24 Slots) + Jingyu 1.6",
        caption: 'Faixa Xiragen com 9 canteiros alternados (C-R-S / R-S-C / S-C-R, zero Green Touch) + 18 canteiros de Sprinkler + 2º Auto-Farmer + Jingyu 1.6 Inn Items.',
      },
    ],
    edges: [
      { side: 'north', label: 'Vent Norte de Si\'s Painting: 2× Gas Extractors em High Purity = 40/min Xiragen → 1 Conduit Inlet + 3 Xiranite Pylons', tone: 'gas' },
      { side: 'east', label: 'Rio a Leste da Cerca: 2× Fluid Pumps → Double Conduit Inlet → Double Conduit Outlet na fazenda', tone: 'water' },
      { side: 'west', label: 'Baixo-Esquerda: Double Water Outlet (1 linha sobe p/ os 6 Sprinklers do Xiragen · 1 linha alimenta os 8 Sprinklers de baixo)', tone: 'water' },
      { side: 'south', label: 'Mapa a cada ~8 h: clique em Remote Crop Storage nos DOIS Auto-Farmers (Si\'s Painting + Wuling Agri Site)', tone: 'bus' },
    ],
    blocks: [
      {
        code: 'XIRAGEN STRIP (TOPO)',
        name: 'Faixa Xiragen (Topo): 3 Clusters · 9 Canteiros Refináveis ALTERNADOS',
        summary:
          '3× Gas Dispersing Units no meio c/ 2 Sprinklers cada (6 Sprinklers). Plante 3 Cabbage · 3 Relishroom · 3 Sourberry ALTERNADOS (C–R–S / R–S–C / S–C–R) sem encostar iguais (~90 itens/8h = 2 slots cada)',
        col: [1, 8],
        row: [1, 4],
        tone: 'gas',
        out: '9 Canteiros · 0 Green Touch',
      },
      {
        code: 'WULING AGRI SITE',
        name: '2º Auto-Farmer · Wuling City Agricultural Test Site',
        summary: 'Depósito separado (evolui c/ Wuling Stock Bills): plante 4+ Tartpepper · 2 Reed Rye · 2 Amber Rice fora de Si\'s Painting!',
        col: [9, 12],
        row: [1, 4],
        tone: 'farm',
        out: '4+ Tart · 2 Rye · 2 Rice',
      },
      {
        code: 'SPRINKLER BLOCK (BASE)',
        name: 'Bloco Sprinklers (Base): 1 Cano Central c/ 4 Splitters → 8 Sprinklers + 18 Canteiros (3×6)',
        summary:
          '4 Sprinklers acima + 4 abaixo do cano. 18 canteiros à dir. (3 de cada): Topo = Oilseed Bloom + Whitemelon · Meio = Crunchcane + Ballpea · Base = Matoberry + Pingtuber',
        col: [1, 8],
        row: [5, 8],
        tone: 'fluid',
        out: '18 Canteiros (3×6 Comuns)',
      },
      {
        code: 'JINGYU · 1.6 INN ITEMS',
        name: 'Jingyu Valley Sub-AIC · Blueprint 1.6 Inn Items (Ração + Bebidas)',
        summary: 'Aproveita Jingyu Valley (livre pela Opção A da 1.4!): fabrica Double-Yummy Feed (Rancho), Bottled Duskberry Juice e Bottled Milk!',
        col: [9, 12],
        row: [5, 8],
        tone: 'prod',
        out: 'Feed + Drinks 24/7',
      },
    ],
    codes: [
      {
        slot: '1.6 INN ITEMS',
        module: 'Yuanyuan Inn Items Blueprint (Part 17 — Jingyu Valley Sub-AIC)',
        purpose: 'Converte a colheita em Double-Yummy Feed, Bottled Duskberry Juice, Bottled Milk e ingredientes',
        asia: 'EFO013o7843iuuauA0579',
        naEu: 'EFO01U4Aiu355eO3171a8',
      },
      {
        slot: 'WL FARM 1.4+',
        module: 'Wuling Auto Plant Farm (Mobalytics — Apoio Opcional)',
        purpose: 'Loop auxiliar de sementes em Wuling (Asia)',
        asia: 'EFO01u8U47O48E09UAoOU',
        naEu: 'EFO0172UA40A7I55O0Ai',
      },
    ],
  }

  return [valleyHub, wulingGasCore, markerAndYinglung, yuanyuanAndJingyu16]
}

/**
 * Avaliação técnica das principais Schematics da comunidade para ajudar o jogador a escolher a melhor sem cair em armadilhas.
 */
export const COMMUNITY_SCHEMATIC_COMPARISONS: CommunitySchematicComparison[] = [
  {
    id: 'wuling-14-16-arch',
    category: 'Arquitetura da Mega Base de Wuling (v1.4 → v1.6)',
    versionBadge: 'v1.4 · v1.5 · v1.6',
    winnerTitle: 'Endfield Hub / KyoStinV "Opção A" (Wuling 1–4 + Wuling Alt 1 & Alt 2 + 1.5 Full Profit)',
    winnerAuthor: 'Endfield Hub (Partes 11, 12, 13 e 17) / KyoStinV',
    verdictBadge: 'MELHOR ESCOLHA p/ v1.6',
    alternatives: [
      {
        name: 'Opção A: Wuling 1–4 + Alt 1/Alt 2 no Core AIC (Deixa Jingyu Valley livre)',
        pros: 'Compacta Sandleaf/Yazhen dentro do Core AIC, libera 100% de Jingyu Valley para o blueprint 1.6 Inn Items e gera 103.050 a 147.690 Stock Bills/h com 18 Pyrrolite Parts/min.',
        cons: 'Exige puxar as 2 esteiras centrais de Cuprium direto para o PAC no Core AIC (edição de 10 segundos).',
        verdict: 'recomendado',
      },
      {
        name: 'Opção B: Wuling 1–4 + JV Sub AIC em Jingyu Valley (LDShop / Opção B)',
        pros: 'Plantio 100% AFK em Jingyu Valley sem precisar colocar sementes nas 9 máquinas do Core AIC.',
        cons: 'Ocupa Jingyu Valley com Carbono/Yazhen — quando você chega na v1.6, falta espaço para instalar o blueprint 1.6 Inn Items da Pousada Yuanyuan!',
        verdict: 'alternativa',
      },
      {
        name: 'Layouts em 7 micro-blocos sem Overflow Protector 2.0 (Importações antigas de viewers)',
        pros: 'Fáceis de encaixar em bases ainda sem Area Expansion 2.',
        cons: 'Usam Depot Loaders antigos no retorno de Cuprium ou vêm com Multi-Clog Auto-Fix desligado (no servidor Asia), causando apagão total dos Thermal Banks offline.',
        verdict: 'evitar',
      },
    ],
    whyWinnerIsBetter:
      'A **Opção A (com Wuling Alt 1 e Alt 2 dentro do Core AIC)** venceu no meta da v1.6 porque foi a única que **antecipou a chegada da Pousada Yuanyuan**: como ela guarda **Jingyu Valley 100% vazia**, você cola o blueprint `1.6 Inn Items` em Jingyu Valley sem demolir um único parafuso da sua Mega Base de 147.690 Stock Bills/h!',
  },
  {
    id: 'wuling-15-lazy-vs-profit',
    category: 'Upgrade da v1.5: Lazy Version (2 BPs) vs Full Profit (3 BPs)',
    versionBadge: 'v1.5 · v1.6',
    winnerTitle: 'Full Profit (1.5 MS Top + 1.5 YP Bottom + 1.5 YP Top = 18 Pyrrolite Parts/min)',
    winnerAuthor: 'Endfield Hub (Parte 13)',
    verdictBadge: 'LUCRO MÁXIMO (147k/h)',
    alternatives: [
      {
        name: 'Full Profit (Reforma o topo de Marker Stone + Yinglung Pass)',
        pros: 'Sobe a produção de 12 para 18 Pyrrolite Parts/min (103.050 bills/h mesmo fabricando 6 Gear Components/min, e 147.690 bills/h quando os componentes batem o teto em ~10 dias).',
        cons: 'Exige adicionar +2 Fluid Pumps no lago de Marker Stone (total 8 bombas) e colar 1.5 MS Top.',
        verdict: 'recomendado',
      },
      {
        name: 'Lazy Version (1.5 Lazy Bottom + 1.5 Lazy Top — só mexe em Yinglung Pass)',
        pros: 'Zero mudança em Marker Stone; adiciona +3 Pyrrolite Parts/min (15/min total), já superando os 102.960 Stock Bills/h do Outpost Nv. 4.',
        cons: 'Deixa a metade superior de Marker Stone ociosa e produz ~25.000 Stock Bills/h a menos no teto.',
        verdict: 'alternativa',
      },
    ],
    whyWinnerIsBetter:
      'Se você quer fechar o jogo com folga para todos os outposts Nv. 4 e Artificing T4, o **Full Profit (18 Pyrrolite/min)** usa exatamente a metade superior de **Marker Stone** que já havia ficado vazia na v1.4. Mas se estiver sem tempo, a **Lazy Version** já paga os `102.960 bills/h` mexendo em uma única sub-base.',
  },
  {
    id: 'yuanyuan-farm-16',
    category: 'Fazenda de Si\'s Painting (v1.6): Balanceada 8h vs "Full Green Touch"',
    versionBadge: 'v1.6',
    winnerTitle: 'Layout Balanceado de 8 Horas (9 Refináveis Alternados + 18 Comuns + Grãos em Wuling)',
    winnerAuthor: 'Endfield Hub (Yuanyuan Auto-Farm Guide)',
    verdictBadge: 'ZERO ENTUPIMENTO (8 H)',
    alternatives: [
      {
        name: 'Layout Balanceado (3× cada cultura · Refináveis alternados SEM Green Touch + Grãos no Agri Site)',
        pros: 'Enche os 24 slots (1.200 itens) em ~8 horas exatas sem travar o Auto-Harvest e fornece todos os 12 ingredientes para todas as 44 receitas e 11 bebidas da pousada.',
        cons: 'Requer lembrar de clicar em Remote Crop Storage nos 2 Auto-Farmers pelo mapa 2 a 3 vezes por dia.',
        verdict: 'recomendado',
      },
      {
        name: 'Fazenda lotada com Green Touch (Canteiros iguais colados em toda a área)',
        pros: 'Gera centenas de Cabbage/Relishroom/Sourberry refinados nas primeiras 2 horas.',
        cons: 'Estoura os 24 slots do Auto-Farmer Nv. 4 rápido demais! Como a pousada só recupera 1 sessão a cada 6 horas, o Auto-Harvest trava, plantas refinadas voltam a misturar com normais e faltam os outros 9 ingredientes!',
        verdict: 'evitar',
      },
    ],
    whyWinnerIsBetter:
      'O maior erro na v1.6 é achar que "mais canteiros + Green Touch = melhor". Como o depósito do Auto-Farmer Nv. 4 trava em **24 slots (50 itens/slot)** e cada sessão de pousada leva **6 horas**, separar os 3 grãos básicos no **Wuling Agricultural Test Site** e **alternar Cabbage / Relishroom / Sourberry sem encostar iguais** é o único jeito de dormir 8 horas sem a fazenda parar!',
  },
  {
    id: 'valley-iv-18-18',
    category: 'Valley IV: Mega Base 18/18 (6 Módulos) vs Bases Modulares Soltas',
    versionBadge: 'v1.0 → v1.6',
    winnerTitle: 'Mega Base 18/18 Unificada (18/min Buck A + 18/min HC Battery + 6/min Explosives)',
    winnerAuthor: 'Endfield Hub (Parte 1) / Mattjestic',
    verdictBadge: 'PERMANENTE DESDE A 1.0',
    alternatives: [
      {
        name: 'Mega Base 18/18 Completa (6 módulos no Hub + 3 Sub-PACs padronizados)',
        pros: 'Fecha 100% da capacidade de minério de Valley IV, respeita o teto de 256 estruturas e nunca mais precisa ser refeita até a v1.6.',
        cons: 'Exige Reconstruction HQ no Nv. 2 para liberar o canto superior esquerdo e fechar os últimos 0,75/min de Buck A.',
        verdict: 'recomendado',
      },
      {
        name: 'Micro-blueprints avulsas (30×30 Buck A + 30×25 HC Battery separadas)',
        pros: 'Boas durante a campanha (Nível de Autoridade 25–39) quando você ainda não abriu todos os 3 outposts.',
        cons: 'Desperdiçam espaço e instalações com loops duplicados de Sandleaf, batendo no limite de 256 estruturas da região antes de fechar 18/18.',
        verdict: 'alternativa',
      },
    ],
    whyWinnerIsBetter:
      'Em Valley IV as receitas nunca mudam depois da v1.0. Montar a **Mega Base 18/18 de 6 módulos** logo que abrir os 3 Sub-PACs resolve a região para sempre e libera o **Metastorage Transfer de Dense Originium Powder** para sustentar Wuling de graça.',
  },
]
