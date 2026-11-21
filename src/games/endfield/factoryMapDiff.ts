/**
 * Mapa completo de "Antes e Depois" por região e área de Arknights: Endfield (v1.0 a v1.6).
 * Cobre todas as 12 áreas industriais / agrícolas divididas nas 3 partes do mapa:
 * Valley IV (4 áreas), Wuling (7 áreas) e Wuling: Si's Painting (1 área).
 */

import { FACTORY_VERSION_IDS, type FactoryVersionId } from './factories'

export type MapRegionId = 'valley-iv' | 'wuling' | 'sis-painting'

export type MapAreaKind = 'Core AIC' | 'Sub-PAC' | 'Minas' | 'Setor Externo' | 'Fazenda'

export type MapChangeKind = 'novo' | 'reforma' | 'ajuste' | 'reaproveitada' | 'intacta' | 'bloqueada' | 'desativar' | 'recuar'

export interface MapRegionMeta {
  id: MapRegionId
  label: string
  subtitle: string
  unlocksIn: FactoryVersionId
}

export interface MapAreaSnapshot {
  active: boolean
  headline: string
  setup: string
  output: string
  /** tipo de mudança em relação à versão imediatamente anterior */
  changeFromPrev: Exclude<MapChangeKind, 'desativar' | 'recuar'>
  /** ação prática nessa área específica ao vir da versão imediatamente anterior */
  actionFromPrev: string
}

export interface FactoryMapArea {
  id: string
  region: MapRegionId
  name: string
  kind: MapAreaKind
  unlocksIn: FactoryVersionId
  states: Record<FactoryVersionId, MapAreaSnapshot>
}

export interface MapAreaDiff {
  area: FactoryMapArea
  fromVersion: FactoryVersionId | null
  toVersion: FactoryVersionId
  status: MapChangeKind
  statusLabel: string
  changed: boolean
  before: {
    active: boolean
    headline: string
    setup: string
    output: string
  }
  after: {
    active: boolean
    headline: string
    setup: string
    output: string
  }
  action: string
}

export const MAP_REGIONS: MapRegionMeta[] = [
  {
    id: 'valley-iv',
    label: 'Valley IV',
    subtitle: '4 áreas · Setup 18/18 permanente desde a v1.0 + Metastorage para Wuling',
    unlocksIn: '1.0',
  },
  {
    id: 'wuling',
    label: 'Wuling',
    subtitle: '7 áreas · Onde acontecem as grandes reformas (Cuprium → AIC III → Gás → Nv. 4 → Pousada)',
    unlocksIn: '1.0',
  },
  {
    id: 'sis-painting',
    label: 'Wuling: Si\'s Painting',
    subtitle: '1 área · Nova na v1.6 com Auto-Farmer Nv. 4 (24 slots) para Yuanyuan Manor',
    unlocksIn: '1.6',
  },
]

export const MAP_CHANGE_LABELS: Record<MapChangeKind, string> = {
  novo: 'Novo na versão',
  reforma: 'Reforma de layout',
  ajuste: 'Ajuste / upgrade',
  reaproveitada: 'Área reaproveitada',
  intacta: 'Intacta (sem mexer)',
  bloqueada: 'Ainda bloqueada',
  desativar: 'Desativar no recuo',
  recuar: 'Simplificar / recuar',
}

const locked = (when: FactoryVersionId, why: string): MapAreaSnapshot => ({
  active: false,
  headline: `Área ainda indisponível (libera na v${when})`,
  setup: why,
  output: 'Bloqueada',
  changeFromPrev: 'bloqueada',
  actionFromPrev: `Nenhuma ação ainda — esta área só abre a partir da v${when}.`,
})

const valleyPassive = (headline: string, setup: string, output: string, action10: string): Record<FactoryVersionId, MapAreaSnapshot> => {
  const intact: MapAreaSnapshot = {
    active: true,
    headline,
    setup,
    output,
    changeFromPrev: 'intacta',
    actionFromPrev: 'Manter 100% intacta — continua rodando passivamente desde a v1.0 sem precisar desmontar.',
  }
  return {
    '1.0': {
      active: true,
      headline,
      setup,
      output,
      changeFromPrev: 'novo',
      actionFromPrev: action10,
    },
    '1.1': intact,
    '1.2': intact,
    '1.3': intact,
    '1.4': intact,
    '1.5': intact,
    '1.6': intact,
  }
}

export const FACTORY_MAP_AREAS: FactoryMapArea[] = [
  /* ================================================================== VALLEY IV (4 ÁREAS) */
  {
    id: 'v4-hub',
    region: 'valley-iv',
    name: 'The Hub (Core AIC Area)',
    kind: 'Core AIC',
    unlocksIn: '1.0',
    states: {
      '1.0': {
        active: true,
        headline: 'Mega Base 18/18 definitiva de Valley IV',
        setup:
          '3 linhas de **Buck Capsule [A]** (420 bills/min cada) + 3 linhas de **HC Valley Battery** + peças/garrafas. **Electric Mining Rig (5 W)** em Originium/Amethyst e **Mk II (10 W)** só em Ferrium.',
        output: '18/min Buck A · 18/min HC Bat',
        changeFromPrev: 'novo',
        actionFromPrev: 'Construa aqui o layout definitivo 18/18 (deixando espaço livre no Hub e respeitando o limite de 256 instalações na região).',
      },
      '1.1': {
        active: true,
        headline: 'Base 18/18 mantida + Metastorage (Originium Powder)',
        setup:
          'Nenhuma mudança nas esteiras do Hub! Apenas configure o **Metastorage Transfer (Valley IV → Wuling)** enviando **Originium Powder** toda hora para desafogar Wuling.',
        output: '18/18 + Metastorage Ori. Powder',
        changeFromPrev: 'ajuste',
        actionFromPrev: 'Mantenha o Hub intacto e apenas ligue o **Metastorage Transfer → Wuling** em **Originium Powder**.',
      },
      '1.2': {
        active: true,
        headline: 'Base 18/18 mantida + Metastorage (Dense Originium Powder)',
        setup:
          'Troque o item do **Metastorage Transfer** para **Dense Originium Powder**, poupando Sandleaf e tempo de moagem na mega base de 3 bases em Wuling.',
        output: '18/18 + Metastorage Dense Ori.',
        changeFromPrev: 'ajuste',
        actionFromPrev: 'Configure ou troque o **Metastorage Transfer** para enviar **Dense Originium Powder** — zero reforma nas máquinas.',
      },
      '1.3': {
        active: true,
        headline: 'Base 18/18 intacta + monitoramento [AIC Report]',
        setup: 'Mesma base 18/18 e mesmo Metastorage de Dense Originium Powder, agora monitorada direto pela tela principal com **Backup Power** (30 min).',
        output: '18/18 · Backup Power',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter intacta; use o novo **[AIC Report]** para conferir a saúde da rede sem precisar teleportar.',
      },
      '1.4': {
        active: true,
        headline: 'Base 18/18 intacta + Metastorage ~25/min DOP + Remote Stash',
        setup:
          'Mantém ~**25/min Dense Originium Powder** via Metastorage alimentando os 14,75 SC Batteries/min de Wuling. Use **Remote Stashing** no mapa para recolher tirolesas extras se bater 256 instalações.',
        output: '18/18 · ~25/min DOP → Wuling',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter intacta; se encostar no limite de 256 estruturas, limpe tirolesas sobrando direto pelo mapa com **Remote Stashing**.',
      },
      '1.5': {
        active: true,
        headline: 'Base 18/18 intacta (Stock Bills + Metastorage)',
        setup: 'Continua imprimindo Stock Bills de Valley IV e alimentando Wuling com Dense Originium Powder em piloto automático.',
        output: '18/18 · 100% passivo',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Nenhuma mudança necessária em Valley IV na v1.5.',
      },
      '1.6': {
        active: true,
        headline: 'Base 18/18 permanente (Frente 01 do Endgame)',
        setup: 'Mesma base desde a v1.0 rodando em piloto automático + Metastorage de **Dense Originium Powder** → Wuling.',
        output: '18/18 · Permanente',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Nenhuma mudança necessária — se já montou na v1.0, ela continua valendo no endgame da v1.6!',
      },
    },
  },
  {
    id: 'v4-refugee-camp',
    region: 'valley-iv',
    name: 'Valley Pass — Refugee Camp',
    kind: 'Sub-PAC',
    unlocksIn: '1.0',
    states: valleyPassive(
      '1º Outpost passivo · Canned Citrome [C] + Stock Bills',
      'No início troca Buck Capsule [C] / **Canned Citrome [C]** para pagar expansões; no endgame roda passivo drenando Stock Bills com **12/min Canned Citrome [C]** (se travar ao teleportar, gire o Sub-PAC 180°).',
      '12/min Citrome [C] · Passivo',
      'Abra pela missão **Building an Outpost**, priorize **Canned Citrome [C]** e suba a Prosperidade para drenar Stock Bills sem manutenção.',
    ),
  },
  {
    id: 'v4-infra-station',
    region: 'valley-iv',
    name: 'Originium Science Park — Infra-Station',
    kind: 'Sub-PAC',
    unlocksIn: '1.0',
    states: valleyPassive(
      '2º Outpost · Depot Nodes + Industrial Explosives',
      'Libera **Depot Nodes** (sobe teto por item de 8.000 → 11.000+) e **Pack and Deliver** (Nv. 2). Roda passivo produzindo **6/min Industrial Explosives** e peças auxiliares.',
      '6/min Explosives · Depot ↑',
      'Complete **Outpost: Infra-Station** cedo para destravar **Depot Nodes** (evita entupimento de esteira por Depot cheio) e automatize 6/min Explosives.',
    ),
  },
  {
    id: 'v4-reconstruction-hq',
    region: 'valley-iv',
    name: 'Power Plateau — Reconstruction HQ',
    kind: 'Sub-PAC',
    unlocksIn: '1.0',
    states: valleyPassive(
      '3º Outpost · Fechamento dos 18/min Buck Capsule [A]',
      'Precisa de **Outpost Nv. 2** para liberar o espaço do Electric Pylon no canto superior esquerdo (antes disso roda a 17,25/min; no Nv. 2 fecha **18/min Buck Capsule [A]**).',
      '18/min Buck A · Outpost Nv. 2+',
      'Complete **Outpost: Reconstruction HQ** e suba ao **Nv. 2** imediatamente para liberar o pylon do canto superior esquerdo e fechar 18/min Buck A.',
    ),
  },

  /* ================================================================== WULING (7 ÁREAS) */
  {
    id: 'wl-city-core',
    region: 'wuling',
    name: 'Wuling City — Core AIC Area',
    kind: 'Core AIC',
    unlocksIn: '1.0',
    states: {
      '1.0': {
        active: true,
        headline: 'Base v1.0 Tudo-em-Um (2 Forges · LC Wuling Battery)',
        setup:
          'Expansão I + acesso ao Depot + **4× Fluid Pumps** no rio: **Sandleaf → Stabilized Carbon + Dense Originium Powder → Xiranite → LC Wuling Battery**, Xiranite Components, Jincao/Yazhen e garrafas (teto 50/50).',
        output: '2 Forges · LC Battery',
        changeFromPrev: 'novo',
        actionFromPrev: 'Estabilize primeiro **Sandleaf Powder** e **LC Wuling Battery** com kickstart manual no Thermal Bank antes de ligar componentes.',
      },
      '1.1': {
        active: true,
        headline: 'Expansão Hidro (4 Forges · 8 Water Pumps · SC Battery)',
        setup:
          'Reforma em 4 módulos (Bottom-Right → Bottom-Left → Top-Left → Top-Right) com canal de água embaixo, **8 Water Pumps**, **4 Forges of the Sky (120 Xiranite/min)**, **Water Treatment Unit**, **SC Wuling Battery** e **Cuprium Components**.',
        output: '4 Forges · SC Battery + Cuprium',
        changeFromPrev: 'reforma',
        actionFromPrev: 'Reconstrua os 4 módulos do Core AIC sobre a base v1.0, adicione 4 Water Pumps (total 8) e carregue 2 pilhas de bateria no Protocol Stash em Storage Mode.',
      },
      '1.2': {
        active: true,
        headline: 'Mega Base 5 módulos (12 SC Batteries/min · 2× Depot Bus)',
        setup:
          'PAC no canto inferior esquerdo + 5 módulos + **2 upgrades de Depot Bus**: concentra **12 SC Wuling Batteries/min** (100% dos 540 Originium/min), recebe **Xiranite Solution** da Test Area e fabrica todos os 3 componentes Gold nv. 70.',
        output: '12 SC Bat/min · 5 módulos',
        changeFromPrev: 'reforma',
        actionFromPrev: 'Maximize a área + 2× Depot Bus do Core AIC, remova Water Treatment Units internas (vão p/ Test Area) e suba para 5 módulos fechando 12 SC Batteries/min.',
      },
      '1.3': {
        active: true,
        headline: 'Opcional: compactação 4 módulos (~68k bills/h) + Xiranite Pylons',
        setup:
          'Você **pode manter os 5 módulos da v1.2.2 sem tocar em nada**! Se quiser bater ~68.000 bills/h, aplique o upgrade direto de 4 módulos (A–D) e ligue **Xiranite Pylons** direto à rede externa.',
        output: '12+ SC Bat/min · ~68k/h',
        changeFromPrev: 'ajuste',
        actionFromPrev: 'Opcional: mantenha os 5 módulos da v1.2 ou aplique os 4 módulos da v1.3; ative **Multi-Clog Auto-Fix** nos Expanded Crucibles.',
      },
      '1.4': {
        active: true,
        headline: 'Reforma da Era do Gás (5 módulos · 18 Water Pumps · Overflow Protector)',
        setup:
          '2× Expansão de Área + 2× Depot Bus + **18 Water Pumps** (9 por margem): absorve o Carbono (liberando Jingyu Valley!), recebe dutos de **Inergen + Xiragen (300 m)** e **12/min Xircon Effluent**, entrega **14,75 SC Battery/min + Pyrrolite** e instala o **Overflow Protector (1.4.1)**.',
        output: '14,75 SC Bat/min · 18 Pumps',
        changeFromPrev: 'reforma',
        actionFromPrev: 'Reconstrua Wuling City para a linha de Gás (5 módulos, PAC no canto inferior esquerdo), conecte 18 Water Pumps + dutos 300 m e instale o **Overflow Protector com Protocol Stash**.',
      },
      '1.5': {
        active: true,
        headline: 'Core AIC 1.4 mantido + Overflow Protector reapontado',
        setup:
          'Mantém toda a estrutura da v1.4 funcionando (SC Batteries + distribuição de Gás/Água) — apenas reaponte o **Overflow Protector** após acelerar Pyrrolite para 18/min em Yinglung/Marker Stone.',
        output: '14,75 SC Bat/min · Anti-Apagão',
        changeFromPrev: 'ajuste',
        actionFromPrev: 'Não desmonte Wuling City! Apenas confira qual produto de Cuprium enche o Depot primeiro após o upgrade de 18 Pyrrolite/min e aponte o **Overflow Protector** para ele.',
      },
      '1.6': {
        active: true,
        headline: 'Core AIC 1.5 mantido (opcional: centro unificado Pyrrolite + Hetonite)',
        setup:
          'A base v1.5 continua 100% válida! Quem quiser min-max de espaço na v1.6 pode compactar **Pyrrolite + Hetonite** juntos no centro puxando **150/min Xiragen** e **6/min Precipitation Acid**.',
        output: 'Mega Base 1.5/1.6 · 150 Xiragen',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter 100% intacta da v1.5 (reforma central unindo Pyrrolite + Hetonite é puramente opcional).',
      },
    },
  },
  {
    id: 'wl-agri-site',
    region: 'wuling',
    name: 'Wuling City — Agricultural Test Site',
    kind: 'Fazenda',
    unlocksIn: '1.0',
    states: {
      '1.0': {
        active: true,
        headline: 'Canteiros manuais de apoio (Sandleaf / Jincao / Yazhen)',
        setup: 'Lotes simples com sprinklers para gerar sementes iniciais de Sandleaf, Jincao e Yazhen antes das Seed-Picking Units rodarem em loop fechado.',
        output: 'Plantio manual auxiliar',
        changeFromPrev: 'novo',
        actionFromPrev: 'Use apenas para conseguir sementes iniciais de Sandleaf/Jincao/Yazhen para alimentar as Seed-Picking Units da fábrica.',
      },
      '1.1': {
        active: true,
        headline: 'Reserva de sementes para Yazhen Syringes',
        setup: 'Sem mudança estrutural; garante reserva de Yazhen quando você expande as linhas de remédio da v1.1.',
        output: 'Apoio de sementes',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter como reserva de sementes; a produção em massa já roda nas Seed-Picking Units.',
      },
      '1.2': {
        active: true,
        headline: 'Apoio opcional de plantas de Wuling',
        setup: 'Sem mudança obrigatória na v1.2.',
        output: 'Apoio opcional',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter intacta.',
      },
      '1.3': {
        active: true,
        headline: 'Apoio opcional de plantas de Wuling',
        setup: 'Sem mudança obrigatória na v1.3.',
        output: 'Apoio opcional',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter intacta.',
      },
      '1.4': {
        active: true,
        headline: 'Apoio opcional + novo ponto de coleta de plantas raras em Wuling City',
        setup: 'A v1.4 adiciona um novo ponto de coleta de plantas raras na cidade; a fazenda agrícola segue como apoio leve.',
        output: 'Coleta auxiliar',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Sem reforma necessária ainda.',
      },
      '1.5': {
        active: true,
        headline: 'Apoio opcional (aguardando Auto-Farmer da v1.6)',
        setup: 'Continua igual na v1.5.',
        output: 'Apoio opcional',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter intacta até a chegada do Auto-Farmer na v1.6.',
      },
      '1.6': {
        active: true,
        headline: '2º Auto-Farmer dedicado aos 3 grãos básicos de Yuanyuan!',
        setup:
          'Na v1.6 ganha um **Auto-Farmer próprio** (evoluído com **Wuling Stock Bills** e depósito separado do de Si\'s Painting!): plante **4+ Tartpepper · 2 Reed Rye · 2 Amber Rice** para nunca roubarem os 24 slots da fazenda de Si!',
        output: '4+ Tart · 2 Rye · 2 Rice',
        changeFromPrev: 'reaproveitada',
        actionFromPrev: 'Evolua o novo Auto-Farmer daqui com Wuling Stock Bills, plante **4+ Tartpepper, 2 Reed Rye e 2 Amber Rice** e colete via **Remote Crop Storage** a cada 8 h!',
      },
    },
  },
  {
    id: 'wl-qingbo',
    region: 'wuling',
    name: 'Qingbo Stockade (Minas de Cuprium)',
    kind: 'Minas',
    unlocksIn: '1.1',
    states: {
      '1.0': locked('1.1', 'Cuprium Ore e Hydro Mining Rigs ainda não existem na v1.0.'),
      '1.1': {
        active: true,
        headline: 'Estreia dos Hydro Mining Rigs (Cuprium Ore)',
        setup:
          'Instale **Hydro Mining Rigs** (usam Água Limpa por Conduit em vez de eletricidade!) em todos os depósitos de **Cuprium Ore**. Suba Wuling ao **Nv. 7+** para pureza cheia.',
        output: '180/min Cuprium (0 W)',
        changeFromPrev: 'novo',
        actionFromPrev: 'Puxe água por Conduit (até 200 m) e cubra 100% dos nós de Cuprium de Qingbo Stockade com **Hydro Mining Rigs**.',
      },
      '1.2': {
        active: true,
        headline: 'Rede regional de Cuprium sobe para 360/min (Nv. 10–14)',
        setup: 'Somando Qingbo Stockade aos novos nós de Marker Stone e pureza do Nv. 10–14, a extração atinge **360/min Cuprium** exigidos pelos 12 Forges + Hetonite.',
        output: '360/min Cuprium (Wuling)',
        changeFromPrev: 'ajuste',
        actionFromPrev: 'Mantenha todos os Hydro Mining Rigs de Qingbo ativos e complete os novos nós de Marker Stone + Nv. 10–14 para bater 360/min.',
      },
      '1.3': {
        active: true,
        headline: 'Mesmos 360/min Cuprium mantidos',
        setup: 'Nenhuma mudança nas minas de Qingbo na v1.3.',
        output: '360/min Cuprium',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter intacta.',
      },
      '1.4': {
        active: true,
        headline: 'Pureza Nv. 21 + Conduits 300 m → 420/min Cuprium',
        setup:
          'No **Regional Development Nv. 21** + novas jazidas, a produção regional chega a **420/min Cuprium**. Dutos sobem para **300 m** simplificando o abastecimento de água nos rigs.',
        output: '420/min Cuprium (Nv. 21)',
        changeFromPrev: 'ajuste',
        actionFromPrev: 'Suba Wuling ao **Nv. 21** para destravar pureza máxima (420/min Cuprium) e simplifique os conduits de água usando o novo alcance de 300 m.',
      },
      '1.5': {
        active: true,
        headline: '420/min Cuprium contínuos (base dos 18 Pyrrolite/min)',
        setup: 'Mesma malha de Hydro Mining Rigs alimentando 18 Pyrrolite Parts/min.',
        output: '420/min Cuprium',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter intacta (garanta que Cuprium/Pyrrolite nunca trave o Depot!).',
      },
      '1.6': {
        active: true,
        headline: '420/min Cuprium permanentes (Endgame)',
        setup: 'Roda 100% passiva sustentando a Mega Base de Wuling sem gastar eletricidade.',
        output: '420/min Cuprium',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter intacta.',
      },
    },
  },
  {
    id: 'wl-jingyu',
    region: 'wuling',
    name: 'Jingyu Valley — Sky King Flats',
    kind: 'Sub-PAC',
    unlocksIn: '1.0',
    states: {
      '1.0': {
        active: true,
        headline: '2ª Base simples de apoio (Originium + Kickstart)',
        setup: 'Todas as saídas configuradas em **Originium** + Thermal Banks temporários para dar partida na energia de Wuling (depois podem ser recolhidos).',
        output: 'Apoio de Originium + Partida',
        changeFromPrev: 'novo',
        actionFromPrev: 'Configure todas as saídas em Originium e use baterias trazidas na mão para ligar a rede de Wuling.',
      },
      '1.1': {
        active: true,
        headline: 'Sub-Base v1.1 (2 módulos · Sky King Flats Nv. 3)',
        setup:
          'Expansão máxima + canal de água no canto superior direito + 2 módulos (Top/Bottom) processando pós e recebendo **Originium Powder** via Metastorage. Outpost no **Nv. 3** libera comércio de SC Batteries!',
        output: 'Pós + Comércio SC Battery',
        changeFromPrev: 'reforma',
        actionFromPrev: 'Suba **Sky King Flats** ao Nv. 3, expanda a área e substitua o arranjo simples v1.0 pelos 2 módulos de apoio (Top/Bottom).',
      },
      '1.2': {
        active: true,
        headline: 'Sub-Base de Carbono, Sandleaf e Yazhen Syringe (2 módulos Left/Right)',
        setup:
          'Água embaixo + PAC no canto superior direito + 2 módulos (Left/Right): sustenta o fluxo de Carbono/Sandleaf e fabrica **Yazhen Syringe [C] (~4,5/min)** para a mega base de 3 bases.',
        output: 'Carbono + ~4,5 Yazhen/min',
        changeFromPrev: 'reforma',
        actionFromPrev: 'Desbloqueie o Depot Bus, maximize a área e troque para o par Left/Right da v1.2.2 com o PAC no canto superior direito.',
      },
      '1.3': {
        active: true,
        headline: 'Mesmos 2 módulos da 1.2.2 + novo teto do Outpost Sky King Flats!',
        setup:
          'Os **2 blueprints de Jingyu Valley da v1.2.2 são 100% idênticos aos da v1.3**! A única novidade aqui é subir o novo teto de nível do outpost *Sky King Flats Construction Site*.',
        output: 'Outpost ↑ · Mesmo layout 1.2',
        changeFromPrev: 'ajuste',
        actionFromPrev: 'Não desmonte os 2 módulos da v1.2.2! Apenas suba o novo teto de nível do outpost Sky King Flats.',
      },
      '1.4': {
        active: true,
        headline: 'BASE LIBERADA / VAZIA! (Gás absorveu o Carbono no Core AIC)',
        setup:
          'A grande surpresa da v1.4: como as novas fórmulas de Gás compactaram todo o Carbono dentro de Wuling City, **Jingyu Valley fica propositalmente vazia/opcional** — perfeita como área reserva!',
        output: 'Livre / Reserva (0 uso obrigatório)',
        changeFromPrev: 'reaproveitada',
        actionFromPrev: 'Recolha os módulos antigos de Carbono com **Stash Mode** e deixe **Jingyu Valley vazia** — ela vira sua área coringa (e na v1.6 recebe a Pousada!).',
      },
      '1.5': {
        active: true,
        headline: 'Mantida livre (ou área extra p/ evento Chubby Lung)',
        setup: 'Segue desocupada na Mega Base 1.5; excelente espaço extra caso prefira não tocar em Yinglung Pass durante eventos temporários.',
        output: 'Livre / Slot de Evento',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Mantenha limpa para o add-on da Pousada que chega na v1.6!',
      },
      '1.6': {
        active: true,
        headline: 'REAPROVEITADA: Add-on da Pousada Yuanyuan (Ração + Bebidas)!',
        setup:
          'O terreno livre desde a v1.4 vira a fábrica dedicada do modo **Yuanyuan Manor**: processa colheitas em **Double-Yummy Feed** (Rancho), ingredientes processados, **Bottled Duskberry Juice** e **Bottled Milk**!',
        output: 'Feed + Drinks (Yuanyuan)',
        changeFromPrev: 'reaproveitada',
        actionFromPrev: 'Implante o **Add-on da Pousada Yuanyuan** no terreno livre de Jingyu Valley — zero conflito com sua Mega Base industrial!',
      },
    },
  },
  {
    id: 'wl-marker-stone',
    region: 'wuling',
    name: 'Marker Stone — Cardiac Remediation Station',
    kind: 'Sub-PAC',
    unlocksIn: '1.2',
    states: {
      '1.0': locked('1.2', 'Marker Stone ainda não existe no mapa na v1.0.'),
      '1.1': locked('1.2', 'Marker Stone chega na atualização v1.2 (At the Wake of Spring).'),
      '1.2': {
        active: true,
        headline: 'Estreia: Ácido + Heavy Xiranite (6/min) + Hetonite Parts (3–5,7/min)',
        setup:
          'Piscina de **Precipitation Acid** à direita, PAC no canto inferior esquerdo e Depot Loader para cima: estreia **WULING AIC III**, **Expanded Crucible**, **Heavy Xiranite** e **Hetonite Components**.',
        output: '6 Heavy Xir · 5,7 Hetonite/min',
        changeFromPrev: 'novo',
        actionFromPrev: 'Abra o outpost **Cardiac Remediation Station**, destrave o Depot Bus e suba a linha de Ácido + Heavy Xiranite + Hetonite.',
      },
      '1.3': {
        active: true,
        headline: 'Opcional: novo par Left/Right + Multi-Clog Auto-Fix',
        setup: 'Pode manter a planta 1.2.2 ou atualizar para o par Left/Right da v1.3 (piscina de ácido no topo, PAC no canto inferior esquerdo) com **Multi-Clog Auto-Fix** ligado.',
        output: 'Heavy Xir + Hetonite · Auto-Fix',
        changeFromPrev: 'ajuste',
        actionFromPrev: 'Opcional — mantenha da v1.2 ou troque pelo par da v1.3; apenas confirme **Multi-Clog Auto-Fix** ativado nos Expanded Crucibles.',
      },
      '1.4': {
        active: true,
        headline: 'Reforma: 12 Forges na metade inferior · Metade superior LIVRE!',
        setup:
          '2× Expansão de Área + 2× Depot Bus + piscina de ácido no topo + PAC no canto superior esquerdo: a metade inferior concentra os **12 Forges of the Sky (360 Xiranite/min → 24 Heavy Xiranite/min)** e a metade superior fica reservada!',
        output: '12 Forges (360 Xir/min) · 50% livre',
        changeFromPrev: 'reforma',
        actionFromPrev: 'Expanda 2× Área e 2× Depot Bus, centralize os **12 Forges of the Sky** na metade inferior e deixe a metade superior livre para a v1.5/eventos.',
      },
      '1.5': {
        active: true,
        headline: 'Upgrade Modular: metade superior ocupada para bater 18 Pyrrolite/min!',
        setup:
          'Mantém os **12 Forges of the Sky** intactos na metade inferior e preenche a metade superior (que estava livre na 1.4!) com linhas extras de **Pyrrolite Parts** para alcançar **18/min** (ou usa a metade superior para o evento *Chubby Lung*).',
        output: '12 Forges + Boost 18 Pyrrolite/min',
        changeFromPrev: 'ajuste',
        actionFromPrev: 'Mantenha a metade inferior (12 Forges) intacta e preencha a **metade superior** se escolher o rebuild de lucro máximo (18 Pyrrolite/min).',
      },
      '1.6': {
        active: true,
        headline: 'Base v1.5 mantida intacta (12 Forges + Pyrrolite)',
        setup: 'Continua rodando 360 Xiranite/min + Heavy Xiranite + expansão de Pyrrolite sem nenhuma reforma obrigatória.',
        output: '12 Forges · Permanente 1.5/1.6',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter 100% intacta da v1.5.',
      },
    },
  },
  {
    id: 'wl-test-area',
    region: 'wuling',
    name: 'Wuling — Test Area (Water Treatment Sector)',
    kind: 'Setor Externo',
    unlocksIn: '1.2',
    states: {
      '1.0': locked('1.2', 'Test Area ainda não existe na v1.0.'),
      '1.1': locked('1.2', 'Test Area chega na Fase 2 da v1.2 (precisa de ~50 garrafas de Heavy Liquid Xiranite).'),
      '1.2': {
        active: true,
        headline: 'Estreia: limpa Heavy Blight + até 4 Water Treatment Units externas',
        setup:
          'Entregue ~**50 Ferrium Bottles de Heavy Liquid Xiranite** para abrir a área; ligue dutos de Sewage da base até o **Water Treatment Sector** e puxe de volta a linha de **Xiranite Solution** (tira purificadores de dentro do Core AIC!).',
        output: '4 Unidades Externas → Xiranite Sol.',
        changeFromPrev: 'novo',
        actionFromPrev: 'Fabrique ~50 garrafas de Heavy Liquid Xiranite para entrar, evolua o setor ao máximo e ligue ida de Sewage + retorno de Xiranite Solution.',
      },
      '1.3': {
        active: true,
        headline: 'Reciclagem externa mantida',
        setup: 'Continua tratando Sewage fora do Core AIC sem mudanças.',
        output: 'Sewage → Xiranite Sol.',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter os dutos ligados intactos.',
      },
      '1.4': {
        active: true,
        headline: 'Ciclo Fechado 300 m: 3 dutos Sewage (360/min) → 12/min Xircon Effluent',
        setup:
          'Com dutos de **300 m**, conecte **3 dutos de Sewage (360/min)** saindo de Wuling Hub para cá e **1 duto de volta com 12/min Xircon Effluent** — economiza ~10 Xiranite/min e fecha a matemática exata abaixo dos 360/min dos 12 Forges!',
        output: '360 Sewage → 12/min Xircon',
        changeFromPrev: 'ajuste',
        actionFromPrev: 'Aumente para **3 dutos de ida (360/min Sewage)** e confira o retorno de **12/min Xircon Effluent** até Wuling Hub (indispensável na 1.4!).',
      },
      '1.5': {
        active: true,
        headline: 'Ciclo fechado 360/min → 12/min Xircon mantido',
        setup: 'Mantém exatamente a mesma ligação de 3 dutos ida + 1 duto volta.',
        output: '360 Sewage → 12/min Xircon',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter intacta.',
      },
      '1.6': {
        active: true,
        headline: 'Ciclo fechado permanente (Endgame)',
        setup: 'Continua poupando ~10 Xiranite/min e mantendo o espaço livre dentro de Wuling City.',
        output: '360 Sewage → 12/min Xircon',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter intacta.',
      },
    },
  },
  {
    id: 'wl-yinglung',
    region: 'wuling',
    name: 'Yinglung Pass & Exclusion Zone — Xiranflow Cloudseeder',
    kind: 'Sub-PAC',
    unlocksIn: '1.4',
    states: {
      '1.0': locked('1.4', 'Yinglung Pass e North Wuling Exclusion Zone chegam na v1.4 (Homecoming).'),
      '1.1': locked('1.4', 'Área ainda bloqueada antes da v1.4.'),
      '1.2': locked('1.4', 'Área ainda bloqueada antes da v1.4.'),
      '1.3': locked('1.4', 'Área chega no próximo patch (v1.4 Homecoming) trazendo a produção de Gás.'),
      '1.4': {
        active: true,
        headline: 'Estreia da Era do Gás: Inergen (6 vents), Xiragen (100/min) e Pyrrolite!',
        setup:
          '1× Expansão de Área + Depot Bus + PAC no canto inferior esquerdo + 2 módulos (Upper/Lower). Coleta **Xiragen** da Exclusion Zone → Yinglung → Wuling, **6 vents de Inergen** e converte **Acidgen + Pyrrolite Components (2/min temp → 6–14/min final)**.',
        output: '100 Xiragen · 6–14 Pyrrolite/min',
        changeFromPrev: 'novo',
        actionFromPrev: 'Instale Gas Extractors em todos os vents de Inergen/Xiragen, comece pelo módulo temporário (2 Pyrrolite/min) e depois feche Upper/Lower da v1.4.',
      },
      '1.5': {
        active: true,
        headline: 'Outpost Nv. 4 + Upgrade para 18 Pyrrolite/min (e palco de eventos!)',
        setup:
          'Sobe o **Xiranflow Cloudseeder Station ao Nv. 4** (Defesa Nv. 4). Permite **edição rápida** só aqui ou **lucro máximo (18 Pyrrolite/min)** com Marker Stone Top. Durante *Chubby Lung Attacks*, troca temporariamente para os blueprints do evento (25,5/min S1 · 12/min S2) e depois faz **Restore**!',
        output: 'Outpost Nv. 4 · 18 Pyrrolite/min',
        changeFromPrev: 'reforma',
        actionFromPrev: 'Suba o outpost ao Nv. 4 e atualize os módulos Upper/Lower de Yinglung Pass (e se rodou o evento Chubby Lung, faça o Restore dos dutos + Top/Bot 1.5).',
      },
      '1.6': {
        active: true,
        headline: 'Base v1.5 mantida (até 150/min Xiragen p/ compactação opcional)',
        setup: 'Continua fechando Gás + **18 Pyrrolite Parts/min** com Outpost Nv. 4; dutos de Xiragen podem entregar até **150/min** se quiser o layout compacto da 1.6 em Wuling City.',
        output: '18 Pyrrolite/min · até 150 Xiragen',
        changeFromPrev: 'intacta',
        actionFromPrev: 'Manter intacta da v1.5 (nenhuma reforma obrigatória em Yinglung Pass na v1.6).',
      },
    },
  },

  /* ================================================================== SI'S PAINTING (1 ÁREA — v1.6) */
  {
    id: 'sp-yuanyuan',
    region: 'sis-painting',
    name: 'Yuanyuan Manor — Fazenda & Rancho (Auto-Farmer)',
    kind: 'Fazenda',
    unlocksIn: '1.6',
    states: {
      '1.0': locked('1.6', 'Si\'s Painting e a Pousada Yuanyuan chegam na v1.6 (Sanctuary of Ink).'),
      '1.1': locked('1.6', 'Área ainda não existe antes da v1.6.'),
      '1.2': locked('1.6', 'Área ainda não existe antes da v1.6.'),
      '1.3': locked('1.6', 'Área ainda não existe antes da v1.6.'),
      '1.4': locked('1.6', 'Área ainda não existe antes da v1.6.'),
      '1.5': locked('1.6', 'Área chega na v1.6 (Sanctuary of Ink) trazendo o Auto-Farmer e o modo Pousada.'),
      '1.6': {
        active: true,
        headline: 'Estreia: Auto-Farmer Nv. 4 (24 slots / 8 h) — Faixa Xiragen + Bloco Sprinklers',
        setup:
          '2 Gas Extractors no vent norte (**40/min Xiragen**) + 2 Fluid Pumps no rio leste. **Topo (Xiragen):** 3× *Cabbage, Relishroom, Sourberry* **alternados** (sem encostar iguais p/ bloquear Green Touch!). **Base (Sprinklers):** 18 canteiros (3× cada das 6 culturas comuns). Coleta por **Remote Crop Storage** no mapa!',
        output: '24 slots (50/slot) · 8 h sem travar',
        changeFromPrev: 'novo',
        actionFromPrev: 'Monte à mão em Vista Superior (blueprints não entram na fazenda), alterne as 3 culturas refináveis e esvazie pelo mapa a cada ~8 h.',
      },
    },
  },
]

/**
 * Compara o estado de TODAS as 12 áreas do mapa entre `fromId` (ou `null` para início da conta antes da v1.0)
 * e `toId`. Suporta patch consecutivo (`1.3 → 1.4`), saltos múltiplos (`1.0 → 1.6`) e recuos (`1.6 → 1.2`)!
 */
export function diffMapAreas(fromId: FactoryVersionId | null, toId: FactoryVersionId): MapAreaDiff[] {
  const toIdx = FACTORY_VERSION_IDS.indexOf(toId)
  const fromIdx = fromId ? FACTORY_VERSION_IDS.indexOf(fromId) : -1

  return FACTORY_MAP_AREAS.map((area) => {
    const after = area.states[toId]

    // Caso 1: v1.0 (sem versão anterior -> início da conta)
    if (fromId === null) {
      const status: MapChangeKind = after.active ? 'novo' : 'bloqueada'
      return {
        area,
        fromVersion: null,
        toVersion: toId,
        status,
        statusLabel: MAP_CHANGE_LABELS[status],
        changed: after.active,
        before: {
          active: false,
          headline: 'Início da conta (antes do AIC)',
          setup: 'Terreno sem instalações automatizadas — energia base de 200 W por região.',
          output: 'Sem produção',
        },
        after: {
          active: after.active,
          headline: after.headline,
          setup: after.setup,
          output: after.output,
        },
        action: after.actionFromPrev,
      }
    }

    const before = area.states[fromId]

    // Caso 2: mesma versão
    if (fromIdx === toIdx) {
      const status: MapChangeKind = after.active ? 'intacta' : 'bloqueada'
      return {
        area,
        fromVersion: fromId,
        toVersion: toId,
        status,
        statusLabel: MAP_CHANGE_LABELS[status],
        changed: false,
        before: { active: before.active, headline: before.headline, setup: before.setup, output: before.output },
        after: { active: after.active, headline: after.headline, setup: after.setup, output: after.output },
        action: after.active ? 'Mesma versão selecionada — manter exatamente como está.' : after.actionFromPrev,
      }
    }

    // Caso 3: avanço consecutivo de exatamente 1 patch (usa metadata exata de cada patch)
    if (toIdx === fromIdx + 1) {
      const status = after.changeFromPrev
      return {
        area,
        fromVersion: fromId,
        toVersion: toId,
        status,
        statusLabel: MAP_CHANGE_LABELS[status],
        changed: status !== 'intacta' && status !== 'bloqueada',
        before: { active: before.active, headline: before.headline, setup: before.setup, output: before.output },
        after: { active: after.active, headline: after.headline, setup: after.setup, output: after.output },
        action: after.actionFromPrev,
      }
    }

    // Caso 4: salto multi-versão para frente (ex.: 1.0 → 1.6 ou 1.2 → 1.6)
    if (toIdx > fromIdx) {
      const crossedIds = FACTORY_VERSION_IDS.slice(fromIdx + 1, toIdx + 1)
      const crossedChanges = crossedIds.map((id) => area.states[id].changeFromPrev)

      let status: MapChangeKind
      if (!before.active && !after.active) status = 'bloqueada'
      else if (!before.active && after.active) status = 'novo'
      else if (crossedChanges.includes('reaproveitada')) status = 'reaproveitada'
      else if (crossedChanges.includes('reforma')) status = 'reforma'
      else if (crossedChanges.includes('ajuste')) status = 'ajuste'
      else status = 'intacta'

      let action: string
      if (status === 'bloqueada') {
        action = after.actionFromPrev
      } else if (status === 'intacta') {
        action = `Nenhuma reforma entre v${fromId} e v${toId} — mantenha esta área exatamente como está.`
      } else if (status === 'novo') {
        action = `Área desbloqueada na v${area.unlocksIn}: pule versões intermediárias e já monte direto o setup da v${toId} (${after.output}).`
      } else if (status === 'reaproveitada') {
        action = `Função desta área mudou completamente entre v${fromId} e v${toId}: recolha o layout antigo com **Stash Mode** e aplique direto o papel da v${toId} (${after.headline}).`
      } else if (status === 'reforma') {
        action = `Pule layouts intermediários entre v${fromId} e v${toId}: recolha com **Stash Mode** e monte direto a configuração da v${toId} (${after.output}).`
      } else {
        const lastChangedId = [...crossedIds].reverse().find((id) => area.states[id].changeFromPrev !== 'intacta') ?? toId
        const lastSnap = area.states[lastChangedId]
        action = `Base mantida sem demolir — aplique o ajuste da v${lastChangedId}: ${lastSnap.actionFromPrev}`
      }

      return {
        area,
        fromVersion: fromId,
        toVersion: toId,
        status,
        statusLabel: MAP_CHANGE_LABELS[status],
        changed: status !== 'intacta' && status !== 'bloqueada',
        before: { active: before.active, headline: before.headline, setup: before.setup, output: before.output },
        after: { active: after.active, headline: after.headline, setup: after.setup, output: after.output },
        action,
      }
    }

    // Caso 5: recuo / vai-e-volta para versão anterior (ex.: 1.6 → 1.2)
    const crossedBack = FACTORY_VERSION_IDS.slice(toIdx + 1, fromIdx + 1).map((id) => area.states[id].changeFromPrev)
    let status: MapChangeKind
    let action: string
    if (!before.active && !after.active) {
      status = 'bloqueada'
      action = `Área inativa tanto na v${fromId} quanto na v${toId}.`
    } else if (before.active && !after.active) {
      status = 'desativar'
      action = `Esta área só entrou na v${area.unlocksIn}: salve seu Blueprint atual e use **Stash Mode** se quiser recuar completamente para a arquitetura v${toId}.`
    } else if (crossedBack.every((c) => c === 'intacta')) {
      status = 'intacta'
      action = `Mesma configuração tanto na v${fromId} quanto na v${toId} — não precisa mexer nesta área.`
    } else {
      status = 'recuar'
      action = `Salve o layout da v${fromId} em um slot de Blueprint antes de recolher com **Stash Mode** e voltar ao arranjo da v${toId} (${after.output}).`
    }

    return {
      area,
      fromVersion: fromId,
      toVersion: toId,
      status,
      statusLabel: MAP_CHANGE_LABELS[status],
      changed: status !== 'intacta' && status !== 'bloqueada',
      before: { active: before.active, headline: before.headline, setup: before.setup, output: before.output },
      after: { active: after.active, headline: after.headline, setup: after.setup, output: after.output },
      action,
    }
  })
}
