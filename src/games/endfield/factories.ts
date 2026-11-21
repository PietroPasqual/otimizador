/**
 * Planejador de Fábricas AIC (Automated Industry Complex) de Arknights: Endfield, da versão 1.0 à 1.6.
 * Cobre recomendações por versão, por momento do jogo (Início / Transição / Pico da Versão),
 * migração vai-e-volta entre versões e o Plano Mestre geral de Endgame (Valley IV + Wuling + Yuanyuan Manor).
 *
 * Dados conferidos sobre as notas oficiais da GRYPHLINE (v1.0 a v1.6), Endfield Hub e guias de AIC de Talos-II.
 */

export type FactoryVersionId = '1.0' | '1.1' | '1.2' | '1.3' | '1.4' | '1.5' | '1.6'

export type FactoryStageId = 'inicio' | 'transicao' | 'pico'

export type RebuildImpact = 'base' | 'expansao' | 'reforma' | 'opcional' | 'addon'

export interface FactoryBaseSlot {
  base: string
  region: 'Valley IV' | 'Wuling' | 'Si\'s Painting'
  role: string
  produces: string
  note?: string
}

export interface FactoryStagePlan {
  id: FactoryStageId
  label: string
  when: string
  goal: string
  summary: string
  bases: FactoryBaseSlot[]
  steps: { title: string; text: string }[]
  checklist: string[]
  avoid: string[]
}

export interface FactoryMetrics {
  regDev: string
  regDevNum: number
  originium: number
  ferrium: number
  cuprium: number
  xiragen: number
  forges: number
  billsPerHour: string
  keyPower: string
  metastorage: string
}

export interface FactoryEventNote {
  title: string
  goods: string
  where: string
  backAndForth: string
}

export interface FactoryVersion {
  id: FactoryVersionId
  patchName: string
  shortBadge: string
  releaseDate: string
  regionFocus: string
  aicTier: string
  rebuildImpact: RebuildImpact
  rebuildLabel: string
  headline: string
  summary: string
  metrics: FactoryMetrics
  newSystems: string[]
  keepFromPrevious: string[]
  rebuildOrAdjust: string[]
  eventNote?: FactoryEventNote
  stages: Record<FactoryStageId, FactoryStagePlan>
}

export interface FactoryVersionComparison {
  from: FactoryVersion
  to: FactoryVersion
  direction: 'upgrade' | 'downgrade' | 'same'
  verdictTitle: string
  verdictTag: 'manter' | 'incremental' | 'reforma' | 'atalho' | 'recuo'
  verdictText: string
  crossedVersions: FactoryVersion[]
  mandatoryStops: FactoryVersion[]
  skippableStops: FactoryVersion[]
  deltas: {
    label: string
    from: string
    to: string
    changed: boolean
  }[]
  keepList: string[]
  actionSteps: { title: string; text: string }[]
  preStock: string[]
}

export const FACTORY_STAGE_ORDER: { id: FactoryStageId; short: string; label: string }[] = [
  { id: 'inicio', short: '01 · Início', label: 'Início / Chegada no patch' },
  { id: 'transicao', short: '02 · Transição', label: 'Meio de jogo / Sub-bases' },
  { id: 'pico', short: '03 · Pico do patch', label: 'Meta AIC da versão' },
]

export const FACTORY_VERSIONS: FactoryVersion[] = [
  {
    id: '1.0',
    patchName: 'Lançamento Global',
    shortBadge: 'Base',
    releaseDate: '22/01/2026',
    regionFocus: 'Valley IV + Wuling (AIC I)',
    aicTier: 'Basic AIC I–III · Wuling AIC I',
    rebuildImpact: 'base',
    rebuildLabel: 'Fundação da conta',
    headline: 'A espinha dorsal de Valley IV (que dura até a 1.6) + entrada em Xiranite',
    summary:
      'É aqui que você aprende energia estável, monta a mega base definitiva de Valley IV (18/min Buck Capsule [A] + 18/min HC Valley Battery) e abre os primeiros Forges of the Sky em Wuling para equipamentos Gold nv. 70.',
    metrics: {
      regDev: 'Valley IV Nv. 12 · Wuling Nv. 5',
      regDevNum: 5,
      originium: 300,
      ferrium: 120,
      cuprium: 0,
      xiragen: 0,
      forges: 2,
      billsPerHour: 'Valley: ~2.700/min · Wuling inicial',
      keyPower: 'HC Valley Battery · LC Wuling Battery',
      metastorage: 'Desbloqueado no fim de Valley IV',
    },
    newSystems: [
      'Abertura do Core AIC Area no Hub (missão **Valley Reboot**), Modo Vista Superior e Blueprints (**Paving the Way**).',
      'Três outposts em Valley IV: **Refugee Camp** (Valley Pass), **Infra-Station** (Originium Science Park) e **Reconstruction HQ** (Power Plateau).',
      'Primeira entrada em **Wuling (WULING AIC I)**: **Forge of the Sky** (Xiranite), **Sandleaf Powder**, **Dense Originium Powder** e **LC Wuling Battery**.',
      'Equipamentos **AIC Fieldwork (nv. 60)** e primeiros **Xiranite Components (Gold nv. 70)**.',
    ],
    keepFromPrevious: [
      'É o ponto de partida da conta — priorize deixar **Valley IV modular e definitiva**, porque ela quase não muda nas versões seguintes!',
    ],
    rebuildOrAdjust: [
      'Troque **LC Valley Battery → SC → HC Valley Battery** conforme libera Ferrium e Sandleaf.',
      'No início de Wuling, não tente automatizar tudo de uma vez: primeiro feche **Sandleaf → Dense Originium Powder → LC Wuling Battery** para a energia nunca ficar vermelha.',
    ],
    stages: {
      inicio: {
        id: 'inicio',
        label: 'Início em Valley IV (Cap. 1, Processos I–II)',
        when: 'Logo após Valley Reboot, Rally and Unite e Paving the Way.',
        goal: 'Energia estável acima dos 200 W iniciais + Stock Bills básicos para expandir o Hub.',
        summary:
          'Monte apenas linhas pequenas e limpas: **Amethyst Part** (peças nv. 20–28), **Buck Capsule [C]** ou **Canned Citrome [C]** para trocar no Refugee Camp e **LC Valley Battery** alimentando 1 Thermal Bank.',
        bases: [
          {
            base: 'The Hub (Core AIC)',
            region: 'Valley IV',
            role: 'Base inicial + Energia',
            produces: 'LC Valley Battery, Amethyst Parts/Components e Buck Capsule [C] (ou Canned Citrome [C])',
            note: 'Deixe 1 Thermal Bank recebendo LC Battery e envie o excedente para o Depot.',
          },
          {
            base: 'Refugee Camp (Sub-PAC)',
            region: 'Valley IV',
            role: '1º Outpost de Stock Bills',
            produces: 'Troca Buck Capsule [C] / Canned Citrome [C] para subir Prosperidade e pagar expansões',
          },
        ],
        steps: [
          {
            title: 'Coloque Electric Mining Rig (5 W) em Originium e Amethyst',
            text: 'Os rigs elétricos enviam minério automaticamente ao Depot. **Não use Mk II em Originium/Amethyst** — o Mk II gasta o dobro de energia (10 W) sem minerar mais rápido!',
          },
          {
            title: 'Suba 1 linha de LC Valley Battery antes de expandir máquinas',
            text: 'Cada região começa com apenas **200 W**. Alimente 1 Thermal Bank com LC Valley Battery (Amethyst Part + Originium Powder) para parar de sofrer apagão.',
          },
          {
            title: 'Priorize Canned Citrome [C] sobre Buck Capsule [C]',
            text: 'Os dois têm a mesma taxa, mas **Canned Citrome [C]** pode ser vendido em mais outposts do que Buck Capsule [C] (restrito ao primeiro).',
          },
        ],
        checklist: [
          'Completar **Paving the Way** para liberar Vista Superior e Blueprints',
          'Coletar AIC Index nos Protocol Dataloggers e pesquisar **Basic AIC II**',
          'Conectar o primeiro Thermal Bank na rede de Electric Pylons',
          'Colocar Protocol Stash no fim das esteiras para teletransportar itens ao Depot',
        ],
        avoid: [
          'Colocar **Electric Mining Rig Mk II** em depósitos de Originium ou Amethyst (desperdiça 5 W por máquina sem ganho de produção).',
          'Construir fábricas gigantes antes de destravar **Depot Nodes** e expansões do AIC Steward.',
        ],
      },
      transicao: {
        id: 'transicao',
        label: 'Transição (Basic AIC III → Chegada em Wuling)',
        when: 'Após Mystery in the Building, Ferrium desbloqueado e Cap. 2 Processo II (A Breeze Away).',
        goal: 'Migrar Valley IV para Ferrium/Sandleaf + estabilizar a dupla Base Principal / 2ª Base em Wuling.',
        summary:
          'Em Valley IV, suba **Electric Mining Rig Mk II** nos veios de **Ferrium Ore**, passe para **SC/HC Valley Battery** e **Buck Capsule [A]**. Em Wuling, ligue a cadeia **Sandleaf → Stabilized Carbon + Dense Originium Powder → Xiranite → LC Wuling Battery**.',
        bases: [
          {
            base: 'Valley IV (Hub + 3 Sub-PACs)',
            region: 'Valley IV',
            role: 'Transição p/ Aço e Sandleaf',
            produces: 'HC Valley Battery + Buck Capsule [A] + reserva de Dense Originium Powder',
            note: 'Abra Infra-Station (Depot Nodes) e Reconstruction HQ (Power Plateau).',
          },
          {
            base: 'Wuling City (Core AIC)',
            region: 'Wuling',
            role: 'Espinha dorsal de Xiranite',
            produces: 'Sandleaf Powder, Stabilized Carbon, Dense Originium Powder, Xiranite e LC Wuling Battery',
            note: 'Coloque Seed Picking Units cheias de Sandleaf e 4× Fluid Pumps no rio.',
          },
          {
            base: '2ª Base de Wuling',
            region: 'Wuling',
            role: 'Apoio de Originium e partida',
            produces: 'Saídas em Originium + Thermal Banks temporários para dar partida (kickstart) na rede',
          },
        ],
        steps: [
          {
            title: 'Dê partida em Wuling trazendo baterias na mão',
            text: 'A energia inicial de Wuling é apertada: coloque algumas **LC Wuling Batteries** (ou baterias da base principal) manualmente no Thermal Bank por 40 s até a linha de bateria rodar sozinha.',
          },
          {
            title: 'Trave primeiro o loop de Sandleaf',
            text: '**Sandleaf Powder** alimenta tanto **Stabilized Carbon** (para Xiranite) quanto **Dense Originium Powder** (para baterias). Se o Sandleaf parar, Wuling inteira apaga.',
          },
          {
            title: 'Só produza Xiranite Components depois da energia verde',
            text: 'Use o excedente de Xiranite dos **Forges of the Sky** para começar seus sets Gold nv. 70 (comece por **Eternal Xiranite** e **Frontiers**!).',
          },
        ],
        checklist: [
          'Destravar **Infra-Station** (Originium Science Park) e **Reconstruction HQ** (Power Plateau)',
          'Instalar **Electric Mining Rig Mk II** em todos os nós de Ferrium Ore',
          'Expandir a Core AIC Area de Wuling City (Nível I) e liberar acesso ao Depot',
          'Configurar 4× **Fluid Pumps** na margem do rio em Wuling City',
        ],
        avoid: [
          'Tentar produzir remédios, componentes e baterias ao mesmo tempo antes de estabilizar **Sandleaf Powder**.',
          'Usar **Dismantle** em vez de **Stash Mode** ao reorganizar — Stash devolve máquina e itens sem perda.',
        ],
      },
      pico: {
        id: 'pico',
        label: 'Pico da v1.0 (Endgame Valley IV + Wuling Tudo-em-Um)',
        when: 'Todas as minas de Valley IV ativas e Wuling AIC I completo.',
        goal: 'Esvaziar 100% do limite de Stock Bills de Valley IV e manter Wuling autossuficiente.',
        summary:
          'Valley IV fecha no clássico **18/min Buck Capsule [A] + 18/min HC Valley Battery + 6/min Industrial Explosives + 12/min Canned Citrome [C]** (setup permanente!). Em Wuling, 1 base tudo-em-um consome ~90 Ferrium/min e ~260–360 Originium/min gerando **LC Wuling Battery, Xiranite Components, Jincao Drink e Yazhen Syringe [C]**.',
        bases: [
          {
            base: 'Valley IV (Hub + 3 Outposts)',
            region: 'Valley IV',
            role: 'Fábrica definitiva de Valley IV',
            produces: '18/min Buck Capsule [A], 18/min HC Valley Battery, 6/min Industrial Explosives, 12/min Citrome [C]',
            note: 'Respeite o limite total de **256 instalações** em Valley IV (remova tirolesas sobrando se travar).',
          },
          {
            base: 'Wuling City (Core AIC)',
            region: 'Wuling',
            role: 'Base v1.0 Tudo-em-Um',
            produces: 'LC Wuling Battery, Xiranite Components, Jincao + Yazhen Syringe [C] e garrafas de Água/Xiranite',
            note: 'Configure a linha de garrafas para parar em 50 unidades de Água + 50 de Xiranite.',
          },
        ],
        steps: [
          {
            title: 'Trave Valley IV no setup 18/18 (nunca mais precisa refazer)',
            text: '3 linhas de **Buck Capsule [A]** (420 bills/min cada) + 3 linhas de **HC Valley Battery** (420 bills/min cada) esvaziam todos os outposts com sobra e ainda deixam espaço livre no Hub.',
          },
          {
            title: 'Ligue a checagem de segurança dos Thermal Banks',
            text: 'Mantenha o consumo abaixo da entrega contínua (ex.: < 5.250 W no truque de ciclos ou 100% coberto por Thermal Banks) para nunca acordar com a fábrica vermelha.',
          },
          {
            title: 'Estocar Xiranite e plantas para a v1.1',
            text: 'Deixe o Depot acumulando **Sandleaf**, **Yazhen** e **LC Wuling Battery** — você vai precisar deles para dar partida nas linhas de Cuprium na v1.1.',
          },
        ],
        checklist: [
          'Valley IV produzindo **18/min Buck Capsule [A]** e **18/min HC Valley Battery**',
          'Outposts de Valley IV no nível máximo (Reconstruction HQ Nv. 2+ para liberar espaço dos pylons)',
          'Consumo total abaixo de **256 instalações** em Valley IV',
          'Estoque mínimo de 50+ LC Wuling Batteries e Sandleaf/Yazhen no Depot de Wuling',
        ],
        avoid: [
          'Vender **Canned Citrome [A]** antes de maximizar todos os outposts — **Buck Capsule [A]** tem aceitação melhor nos níveis iniciais.',
          'Deixar a linha de garrafas de Água/Xiranite sem teto (entope esteira à toa).',
        ],
      },
    },
  },

  {
    id: '1.1',
    patchName: 'Old Deep Water Dies, by Rising Tide It Is Denied',
    shortBadge: 'Hidro',
    releaseDate: '12/03/2026',
    regionFocus: 'Wuling (Qingbo Stockade + Jingyu Valley)',
    aicTier: 'WULING AIC II (Hidro & Dutos 200 m)',
    rebuildImpact: 'expansao',
    rebuildLabel: 'Expansão grande (Cuprium)',
    headline: 'Mineração hidráulica, Cuprium Ore, dutos subterrâneos e SC Wuling Battery',
    summary:
      'A versão 1.1 revoluciona a logística de água em Wuling: entram o **Hydro Mining Rig** (minera **Cuprium Ore** usando água limpa sem gastar eletricidade), **Conduit Inlet/Outlet** (dutos subterrâneos de até 200 m), **Water Treatment Unit**, limite de **4 Forges of the Sky (120 Xiranite/min)** e as novas **SC Wuling Batteries**.',
    metrics: {
      regDev: 'Wuling Nv. 7–9',
      regDevNum: 9,
      originium: 360,
      ferrium: 120,
      cuprium: 180,
      xiragen: 0,
      forges: 4,
      billsPerHour: 'SC Battery + Yazhen Syringe [C]',
      keyPower: 'SC Wuling Battery (+1,6 kW extra)',
      metastorage: 'Valley IV → Wuling: Originium Powder',
    },
    newSystems: [
      '**[WULING AIC II]**: **Hydro Mining Rig** (movido a Água Limpa), **Conduit Inlet / Outlet** (dutos subterrâneos até 200 m), **Water Treatment Unit** e **Liquid Refining**.',
      'Novo minério **Cuprium Ore** em **Qingbo Stockade** → **Liquid Cuprium** e **Cuprium Components**.',
      '**SC Wuling Battery** (bateria intermediária de Wuling) e teto de **4 Forges of the Sky** (120 Xiranite/min).',
      'Construir em qualquer ponto do mapa e remover instalações compartilhadas de outros jogadores direto pelo mapa.',
    ],
    keepFromPrevious: [
      '**Valley IV inteira** permanece intacta (apenas ative o **Metastorage Transfer** enviando Originium Powder para Wuling!).',
      'Suas reservas de **Sandleaf**, **Yazhen** e **LC Wuling Batteries** servem para dar partida imediata.',
    ],
    rebuildOrAdjust: [
      'Troque a base de Wuling v1.0 para o arranjo **Main Base (Wuling City) + Sub-Base (Jingyu Valley / Sky King Flats)**.',
      'Instale **Hydro Mining Rigs** em todos os nós de Cuprium de **Qingbo Stockade** e conecte **8 Water Pumps** (4 dutos cheios).',
      'Passe a tratar **Sewage** (esgoto gerado ao refinar Cuprium) nas **Water Treatment Units** — primeiro ponto onde entupimento de Cuprium pode parar a fábrica!',
    ],
    stages: {
      inicio: {
        id: 'inicio',
        label: 'Chegada na v1.1 (Destravando Cuprium)',
        when: 'Assim que liberar a história da v1.1 e Qingbo Stockade.',
        goal: 'Subir Desenvolvimento Regional para Nv. 7 (Pureza de Cuprium) e ligar os Hydro Mining Rigs.',
        summary:
          'Antes de mexer na sua base v1.0 que já está rodando, pesquise **[WULING AIC II]**, leve água por Conduits aos nós de **Cuprium Ore** em Qingbo Stockade e suba o Desenvolvimento Regional de Wuling até o nível 7–9.',
        bases: [
          {
            base: 'Qingbo Stockade (Minas)',
            region: 'Wuling',
            role: 'Extração de Cuprium',
            produces: 'Cuprium Ore via Hydro Mining Rigs (0 W de eletricidade, só Água Limpa)',
          },
          {
            base: 'Wuling City (v1.0 mantida)',
            region: 'Wuling',
            role: 'Ponte de energia e estoque',
            produces: 'Mantém LC Wuling Battery e Xiranite enquanto você acumula Stock Bills',
          },
        ],
        steps: [
          {
            title: 'Pesquise Hydro Mining e Conduits antes de desmontar qualquer coisa',
            text: 'Os **Conduit Inlet/Outlet** funcionam como os relays de energia, mas para líquidos (alcance de 200 m na v1.1) — use-os para puxar água do rio sem atravessar o mapa inteiro de canos.',
          },
          {
            title: 'Suba Wuling para Regional Development Nv. 7 (depois Nv. 9)',
            text: 'No Nv. 7 você libera a pureza cheia de Cuprium; no Nv. 9 e com **Sky King Flats Nv. 3**, abre o comércio de **SC Wuling Batteries**.',
          },
          {
            title: 'Ligue o Metastorage Transfer de Valley IV → Wuling',
            text: 'Configure a transferência horária enviando **Originium Powder** (ou Dense Originium Powder) de Valley IV para desafogar as poucas minas de Wuling.',
          },
        ],
        checklist: [
          'Pesquisar todo o ramo **[WULING AIC II]**',
          'Colocar **Hydro Mining Rig** em todos os nós de Cuprium de Qingbo Stockade',
          'Alcançar **Wuling Regional Development Nv. 7–9**',
          'Subir **Sky King Flats Construction Site** para Prosperidade Nv. 3',
        ],
        avoid: [
          'Desmontar a fábrica v1.0 antes de ter 30–50 **LC Wuling Batteries** guardadas para dar partida na nova linha.',
          'Esquecer de ligar uma **Water Treatment Unit** na saída de Sewage do refino de Cuprium.',
        ],
      },
      transicao: {
        id: 'transicao',
        label: 'Transição (4 Forges of the Sky + Sub-Base Jingyu Valley)',
        when: 'Com Cuprium fluindo e Sky King Flats no Nv. 3.',
        goal: 'Alcançar 120 Xiranite/min (4 Forges) e montar a linha dedicada de SC Wuling Battery.',
        summary:
          'Expanda a área do Core AIC em Wuling City e a Sub-Base em Jingyu Valley. Separe a produção: **Sub-Base** processa apoio/pós com canal de água no topo-direito, enquanto **Wuling City** sobe os 4 Forges of the Sky e converte em **SC Wuling Battery** e **Cuprium Components**.',
        bases: [
          {
            base: 'Jingyu Valley (Sub-Base)',
            region: 'Wuling',
            role: 'Apoio de Pós / Sandleaf',
            produces: 'Processamento auxiliar + recebimento do Metastorage de Originium Powder',
            note: 'Deixe o canal de água bombeada no canto superior direito ao alinhar os módulos.',
          },
          {
            base: 'Wuling City (Core AIC)',
            region: 'Wuling',
            role: '4 Forges + SC Battery',
            produces: '120 Xiranite/min, SC Wuling Battery, Cuprium Components e Xiranite Components',
          },
        ],
        steps: [
          {
            title: 'Instale 8 Water Pumps (4 dutos cheios) e 4 Forges of the Sky',
            text: 'Os 4 Forges em 100% geram **120 Xiranite/min**, sustentados por ~90 Sandleaf/min (3 esteiras).',
          },
          {
            title: 'Carregue 2 pilhas de bateria no Protocol Stash do canto inferior esquerdo',
            text: 'Mude o stash para **Storage Mode** após o kickstart para garantir reserva automática de energia (+1,6 kW folga).',
          },
        ],
        checklist: [
          '4 Forges of the Sky rodando a 100% (120 Xiranite/min)',
          '~90 Sandleaf/min (3 esteiras) + Yazhen nos Seed-Picking Units',
          '8 Water Pumps (4 canos cheios) + Water Treatment ativo',
          '+1,6 kW de margem de energia livre na rede',
        ],
        avoid: [
          'Ignorar a folga de energia ao adicionar refino líquido — o pico de consumo derruba a rede antes da primeira SC Battery sair.',
        ],
      },
      pico: {
        id: 'pico',
        label: 'Pico da v1.1 (Mega Base SC Battery + Cuprium)',
        when: 'Wuling Nv. 9, expansões completas em Wuling City e Jingyu Valley.',
        goal: 'Produção contínua de SC Wuling Battery, Yazhen Syringes, Cuprium Components e Xiranite Components.',
        summary:
          'Com os 4 módulos no Core AIC e 2 módulos na Sub-Base, você fecha todo o ciclo da v1.1: **SC Wuling Batteries** pagam muito mais Stock Bills em Sky King Flats e alimentam a rede inteira, enquanto **Cuprium** e **Xiranite Components** cobrem todos os sets T4 da versão.',
        bases: [
          {
            base: 'Wuling City (Core AIC · 4 módulos)',
            region: 'Wuling',
            role: 'Produção completa v1.1',
            produces: 'SC Wuling Battery, Cuprium Components, Xiranite Components e Yazhen Syringe [C]',
          },
          {
            base: 'Jingyu Valley (Sub-Base · 2 módulos)',
            region: 'Wuling',
            role: 'Alimentação de Pós e Água',
            produces: 'Dense Originium Powder + Sandleaf + tratamento hídrico auxiliar',
          },
        ],
        steps: [
          {
            title: 'Troque SC Wuling Batteries e Yazhen Syringes nos outposts todo dia',
            text: 'Acumule Stock Bills de Wuling para pagar imediatamente as expansões de Marker Stone quando avançar para a v1.2.',
          },
          {
            title: 'Guarde 50 SC Battery, 200 Cuprium Parts, 100 Sandleaf e 100 Yazhen',
            text: 'Esse é exatamente o kit de sobrevivência exigido para migrar sem soluços para a v1.2!',
          },
        ],
        checklist: [
          'SC Wuling Battery, Yazhen Syringe [C], Cuprium Components e Xiranite Components todos ativos',
          'Estoque de reserva: **50 SC Battery · 200 Cuprium Parts · 100 Sandleaf · 100 Yazhen**',
          'Valley IV rodando intacta em paralelo (18/18 Buck A + HC Battery)',
        ],
        avoid: [
          'Deixar **Cuprium Components** lotar o Depot sem escoamento — quando Cuprium para de sair, a linha de Sewage seca e ameaça a produção ligada à água.',
        ],
      },
    },
  },

  {
    id: '1.2',
    patchName: 'At the Wake of Spring',
    shortBadge: 'AIC III',
    releaseDate: '17/04/2026',
    regionFocus: 'Marker Stone + Cardiac Remediation + Test Area',
    aicTier: 'WULING AIC III (Hetonite & Heavy Xiranite)',
    rebuildImpact: 'reforma',
    rebuildLabel: 'Reforma grande (3 bases)',
    headline: '12 Forges of the Sky, Heavy Xiranite, Hetonite Parts e Estação de Tratamento Externa',
    summary:
      'Dividida em Fase 1 (Marker Stone / Cardiac Remediation Station) e Fase 2 (Test Area), a v1.2 expande Wuling para **3 bases simultâneas**, sobe o teto para **12 Forges of the Sky**, introduz **Expanded Crucible**, **Heavy Xiranite**, **Hetonite Parts**, **12 SC Wuling Battery/min** e o **Water Treatment Sector** externo que devolve Xircon/Xiranite Solution.',
    metrics: {
      regDev: 'Wuling Nv. 10 → 14',
      regDevNum: 14,
      originium: 540,
      ferrium: 120,
      cuprium: 360,
      xiragen: 0,
      forges: 12,
      billsPerHour: '47.640 (1.2.1) → 59.880/h (1.2.2)',
      keyPower: '12 SC Wuling Battery/min',
      metastorage: 'Valley IV → Wuling: Dense Originium Powder',
    },
    newSystems: [
      '**[WULING AIC III]**: **Expanded Crucible**, **Purification Unit** e **Conduit Manifold**.',
      'Nova área **Marker Stone** + outpost **Cardiac Remediation Station** (Fase 1) e **Test Area** + **Water Treatment Sector** (Fase 2).',
      'Novas cadeias: **Heavy Xiranite** (e *Heavy Liquid Xiranite* em *Ferrium Bottle* para limpar o *Heavy Blight* da Test Area!) e **Hetonite Parts / Components**.',
      'Teto de **Forges of the Sky** sobe para **8 (Fase 1)** e **12 (Fase 2)**; lucro de Wuling salta para **~59.880 Stock Bills/h**.',
    ],
    keepFromPrevious: [
      '**Valley IV inteira** (apenas ajuste o Metastorage Transfer para **Dense Originium Powder**!).',
      'Todos os nós de mineração já montados em Wuling City, Jingyu Valley e Qingbo Stockade.',
    ],
    rebuildOrAdjust: [
      'Adicione a 3ª base em **Marker Stone (Cardiac Remediation Station)** aproveitando a piscina de **Precipitation Acid**.',
      'Na Fase 2, ligue dutos de esgoto da base até o **Water Treatment Sector** na Test Area (até 4 unidades externas) para liberar espaço dentro do Core AIC e puxar de volta **Xiranite Solution**.',
      'Reforme os módulos para fechar **12 SC Batteries/min** (que consomem 100% dos 540 Originium/min de Wuling) + **Heavy Xiranite** + **Hetonite Parts**.',
    ],
    eventNote: {
      title: 'Evento AIC da v1.2: Palm-Top Savior (Xiranite Gourd)',
      goods: 'Fase 1: Xiranite Gourd · Fase 2: itens avançados do evento',
      where: 'Monte em uma sub-base temporária (ou metade livre de Marker Stone) sem tocar na linha de 12 SC Batteries.',
      backAndForth: 'Ao terminar o evento, use **Stash Mode** no bloco temporário e devolva a produção normal de Hetonite/Heavy Xiranite.',
    },
    stages: {
      inicio: {
        id: 'inicio',
        label: 'Fase 1 (Marker Stone + Desbloqueio da Test Area)',
        when: 'Ao liberar Marker Stone, Cardiac Remediation Station e WULING AIC III.',
        goal: 'Produzir ~50 garrafas de Heavy Liquid Xiranite para abrir a Test Area e atingir 540/120/360 de minérios.',
        summary:
          'Não pule para a mega base antes de concluir a história da Fase 1/2: você precisa fabricar **Heavy Xiranite** (8+ Forges of the Sky) e envasar ~**50 Ferrium Bottles de Heavy Liquid Xiranite** para dissolver o *Heavy Blight* que bloqueia a entrada da **Test Area**.',
        bases: [
          {
            base: 'Marker Stone (Sub-PAC)',
            region: 'Wuling',
            role: 'Ácido + Heavy Xiranite inicial',
            produces: 'Extração de Precipitation Acid + primeira linha de Heavy Xiranite / Hetonite',
          },
          {
            base: 'Wuling City + Jingyu Valley',
            region: 'Wuling',
            role: 'Base v1.1 estendida',
            produces: 'SC Wuling Battery + 50 garrafas de Heavy Liquid Xiranite para a quest',
          },
        ],
        steps: [
          {
            title: 'Pesquise WULING AIC III (pule torres de combate por enquanto)',
            text: 'Concentre o AIC Index em **Expanded Crucible**, **Purification Unit** e **Conduit Manifold** — deixe torres para depois.',
          },
          {
            title: 'Minere todos os novos nós de Marker Stone e suba para Nv. 10',
            text: 'Confirme que sua produção global chegou em **540 Originium/min**, **120 Ferrium/min** e **360 Cuprium/min**.',
          },
          {
            title: 'Envase ~50 Heavy Liquid Xiranite em Ferrium Bottles',
            text: 'Com 8 Forges of the Sky ativos, produza as garrafas para abrir o *Heavy Blight* e desbloquear o **Water Treatment Sector** na Test Area.',
          },
        ],
        checklist: [
          'Destravar **Cardiac Remediation Station** e o **Depot Bus** em Marker Stone',
          'Alcançar **Wuling Regional Development Nv. 10**',
          'Produzir **~50 garrafas de Heavy Liquid Xiranite** para entrar na Test Area',
          'Ter **50 SC Battery, 200 Cuprium Parts, 100 Sandleaf e 100 Yazhen** no Depot',
        ],
        avoid: [
          'Tentar montar o layout da Fase 2 (1.2.2) antes de liberar os **12 Forges of the Sky** e o Water Treatment Sector.',
        ],
      },
      transicao: {
        id: 'transicao',
        label: 'Transição (Fase 2 · Water Treatment Sector + 12 Forges)',
        when: 'Test Area aberta e Wuling subindo do Nv. 10 ao Nv. 14.',
        goal: 'Mover o tratamento de esgoto para fora da base e ligar os 12 Forges of the Sky.',
        summary:
          'Evolua o **Water Treatment Sector** na Test Area até o nível máximo (4 unidades externas + duto de retorno de **Xiranite Solution**). Isso remove Water Treatment Units de dentro da sua base principal e libera espaço para os 12 Forges e os 3 tipos de equipamento simultâneos.',
        bases: [
          {
            base: 'Test Area (Water Treatment Sector)',
            region: 'Wuling',
            role: 'Esgoto externo → Xiranite Solution',
            produces: 'Trata Sewage via dutos externos e devolve Xiranite Solution / Xircon Effluent para o AIC',
          },
          {
            base: 'Wuling City + Marker Stone + Jingyu Valley',
            region: 'Wuling',
            role: 'Expansões máximas das 3 bases',
            produces: '2 upgrades de Depot Bus no Core AIC + Depot Bus básico nas 2 sub-bases',
          },
        ],
        steps: [
          {
            title: 'Ajuste o Metastorage Transfer para Dense Originium Powder',
            text: 'Mandar **Dense Originium Powder** de Valley IV → Wuling economiza tempo de processamento e Sandleaf dentro de Wuling.',
          },
          {
            title: 'Pré-estoque 500 Xiranite, 500 Cuprium Parts, 200 Sandleaf e 200 Yazhen',
            text: 'Sem esse colchão no Depot, as 12 Forges sugam tudo nos primeiros minutos e a linha de baterias engasga.',
          },
        ],
        checklist: [
          'Desbloquear todos os **12 Forges of the Sky** e alcançar **Regional Development Nv. 14**',
          'Maximizar expansões de área nas 3 bases (Wuling City, Jingyu Valley e Marker Stone)',
          'Fazer **2 upgrades de Depot Bus** no Core AIC + desbloquear Depot Bus nas 2 sub-bases',
          'Ligar os dutos de Sewage → Water Treatment Sector → retorno de Xiranite Solution',
        ],
        avoid: [
          'Gastar upgrades caros de Depot Bus nas sub-bases além do desbloqueio inicial antes de fechar o Core AIC.',
        ],
      },
      pico: {
        id: 'pico',
        label: 'Pico da v1.2 (Mega Base 1.2.2 · ~59.880 Stock Bills/h)',
        when: 'Wuling Nv. 14, 12 Forges ativos e Water Treatment Sector no máximo.',
        goal: '12 SC Batteries/min + 6 Heavy Xiranite/min + 5,7 Hetonite Parts/min + todos os 3 componentes de gear ativos.',
        summary:
          'A mega base 1.2.2 divide o trabalho com folga: **Wuling City** (5 módulos) comanda baterias e linhas centrais, **Marker Stone** processa ácido/forjas/Hetonite e **Jingyu Valley** (2 módulos) fecha apoio hídrico e pós — entregando **~59.880 Stock Bills/h** sem faltar energia.',
        bases: [
          {
            base: 'Wuling City (Core AIC · 5 módulos)',
            region: 'Wuling',
            role: '12 SC Wuling Battery/min + linhas centrais',
            produces: '12 SC Battery/min + Xiranite/Cuprium/Hetonite Components',
          },
          {
            base: 'Marker Stone (Cardiac Remediation)',
            region: 'Wuling',
            role: 'Ácido + Heavy Xiranite + Hetonite',
            produces: '6 Heavy Xiranite/min + 3–5,7 Hetonite Parts/min',
            note: 'Deixe o Depot Loader voltado para cima ao encaixar o PAC no canto inferior esquerdo.',
          },
          {
            base: 'Jingyu Valley (Sky King Flats · 2 módulos)',
            region: 'Wuling',
            role: 'Carbono + Pós + Medicamentos',
            produces: 'Apoio de Sandleaf/Carbono + Yazhen Syringe [C] (~4,5/min)',
          },
        ],
        steps: [
          {
            title: 'Mantenha 12 SC Wuling Batteries/min como prioridade absoluta',
            text: '12/min usam praticamente 100% dos 540 Originium/min de Wuling, garantem energia sobrando e financiam os outposts.',
          },
          {
            title: 'Deixe Heavy Xiranite escoar para o Depot após encher a Gear Factory',
            text: 'Use esse estoque excedente para acelerar a v1.3 e a v1.4.',
          },
        ],
        checklist: [
          'Saída estável: **12 SC Batteries/min**, **Heavy Xiranite**, **Hetonite Parts** e **Yazhen Syringes**',
          'Todos os 3 tipos de componentes Gold nv. 70 produzindo ao mesmo tempo',
          'Lucro ~**59.880 Stock Bills/h** cobrindo todos os outposts da v1.2',
        ],
        avoid: [
          'Esquecer de monitorar o teto do Depot de Hetonite/Cuprium antes da v1.3 (onde chega o Multi-Clog Auto-Fix).',
        ],
      },
    },
  },

  {
    id: '1.3',
    patchName: 'Sketches of Lost Heirlooms',
    shortBadge: 'QoL',
    releaseDate: '05/06/2026',
    regionFocus: 'Sword Vault Dale + Sky King Flats Cap',
    aicTier: 'WULING AIC III + QoL Anti-Apagão',
    rebuildImpact: 'opcional',
    rebuildLabel: 'Reforma opcional (pode manter 1.2!)',
    headline: 'Backup Power, Multi-Clog Auto-Fix e Xiranite Pylons sem barreira — sem obrigar rebuild!',
    summary:
      'A versão 1.3 é o melhor patch de respiro para sua fábrica: os minérios (**540 Originium / 120 Ferrium / 360 Cuprium**) não mudam e **você pode manter 100% dos blueprints da v1.2**! O foco aqui é ligar o **Multi-Clog Auto-Fix**, aproveitar o **Backup Power** (30 min de energia de emergência) e só fazer ajuste fino em Sky King Flats se quiser bater **~68.000 bills/h**.',
    metrics: {
      regDev: 'Wuling Nv. 14+ (Sky King Flats ↑)',
      regDevNum: 15,
      originium: 540,
      ferrium: 120,
      cuprium: 360,
      xiragen: 0,
      forges: 12,
      billsPerHour: '~68.000/h (vs 63.900 demanda)',
      keyPower: '12 SC Battery + Backup Power (30 min)',
      metastorage: 'Valley IV → Wuling: Dense Originium Powder',
    },
    newSystems: [
      '**Backup Power:** ao faltar energia enquanto você joga, fornece energia ilimitada temporária (~30 min, recarga 12 h) e pode ser acionado livremente!',
      '**Multi-Clog Auto-Fix** no **Expanded Crucible**: limpa automaticamente travamentos quando todas as fórmulas entopem ao mesmo tempo.',
      '**Xiranite Pylons e Relays** dentro do Core AIC agora conectam direto aos que estão fora da área.',
      '**Bulk Artificing** de equipamentos, **`[AIC Report]`** e **`[Regional Overview]`** direto na tela principal + teto maior em **Sky King Flats**.',
    ],
    keepFromPrevious: [
      '**Toda a base da v1.2.2 pode continuar rodando sem desmontar uma única peça!**',
      'Mesma meta exata de minérios: **540 Originium/min · 120 Ferrium/min · 360 Cuprium/min**.',
    ],
    rebuildOrAdjust: [
      'Apenas ative/verifique o **Multi-Clog Auto-Fix** nos Expanded Crucibles e use **Xiranite Relays** para limpar a fiação externa.',
      'Se quiser min-max para o novo teto de **Sky King Flats** (~63.900 bills/h de demanda), aplique o upgrade incremental da v1.3 (Core AIC 4 módulos + novo par em Marker Stone) chegando a **~68.000 bills/h**.',
    ],
    stages: {
      inicio: {
        id: 'inicio',
        label: 'Início na v1.3 (Ativar QoL sem mexer na base)',
        when: 'Dia 1 da v1.3 para quem veio da v1.2 (ou está alcançando a história).',
        goal: 'Ligar as travas de segurança (Multi-Clog + Backup Power) e conferir a fábrica pelo novo [AIC Report].',
        summary:
          'Se você já tem a fábrica 1.2 rodando, **não reconstrua nada ainda**: apenas abra o novo botão **[Regional Overview]** / **[AIC Report]**, confirme que o **Multi-Clog Auto-Fix** está ligado nos Expanded Crucibles e aproveite o **Bulk Artificing** para evoluir os sets dos seus operadores.',
        bases: [
          {
            base: 'Base v1.2 mantida (3 bases)',
            region: 'Wuling',
            role: 'Zero rebuild obrigatório',
            produces: 'Mantém 12 SC Battery/min + Heavy Xiranite + Hetonite Parts (~59.880/h)',
          },
        ],
        steps: [
          {
            title: 'Confira o [AIC Report] na tela principal',
            text: 'Agora você enxerga gargalos e queda de energia de todas as regiões sem teleportar base por base.',
          },
          {
            title: 'Ligue a conexão cruzada dos Xiranite Pylons',
            text: 'Limpe gambiarras de energia nas bordas do Core AIC: Xiranite Pylons internos agora alimentam diretamente relays externos.',
          },
        ],
        checklist: [
          'Verificar **Multi-Clog Auto-Fix** ativado nos Expanded Crucibles',
          'Subir o novo teto do outpost **Sky King Flats Construction Site**',
          'Aproveitar **Bulk Artificing** para maximizar seus sets T4 nível 70',
        ],
        avoid: [
          'Demolir a fábrica 1.2 inteira só porque mudou a versão — na v1.3 a reforma grande está a apenas 1 patch de distância (Gás na v1.4)!',
        ],
      },
      transicao: {
        id: 'transicao',
        label: 'Transição (Preparando terreno para o Gás da v1.4)',
        when: 'Com Sword Vault Dale explorado e outposts subindo.',
        goal: 'Acumular Stock Bills e estocar peças enquanto decide se pula direto para a v1.4.',
        summary:
          'Use a calma da v1.3 para encher o Depot de **Cuprium Parts**, **SC Wuling Batteries**, **Sandleaf**, **Yazhen** e **Jincao**. Se você já está jogando na v1.4+, **pule totalmente o rebuild da v1.3** e guarde energia para o salto de Gás da v1.4.',
        bases: [
          {
            base: 'Wuling City + Marker Stone + Jingyu Valley',
            region: 'Wuling',
            role: 'Acúmulo de estoque p/ v1.4',
            produces: 'Reserva cheia de Cuprium Parts, SC Batteries, Sandleaf, Yazhen e Jincao',
          },
        ],
        steps: [
          {
            title: 'Use Backup Power ao fazer ajustes na rede',
            text: 'Precisa religar cabos ou trocar módulos sem apagar a região? Ative o **Backup Power** (30 min ilimitados) durante a manutenção!',
          },
          {
            title: 'Reserve Stock Bills de Wuling para Yinglung Pass',
            text: 'A v1.4 vai pedir expansões em Wuling City, Marker Stone e no novo outpost de Yinglung Pass.',
          },
        ],
        checklist: [
          'Estoque robusto de Cuprium Parts, SC Batteries, Sandleaf, Yazhen e Jincao',
          'Minas em 540 Originium / 120 Ferrium / 360 Cuprium',
          'WULING AIC III 100% pesquisado',
        ],
        avoid: [
          'Torrar horas reotimizando a v1.3 se você já liberou Yinglung Pass da v1.4.',
        ],
      },
      pico: {
        id: 'pico',
        label: 'Pico da v1.3 (Upgrade Opcional · ~68.000 Stock Bills/h)',
        when: 'Para quem quer espremer 100% dos outposts da v1.3 (demanda de 63.900/h).',
        goal: 'Superar os 63.900 bills/h de demanda com ~68.000 bills/h usando o upgrade direto da 1.2.2.',
        summary:
          'Upgrade cirúrgico sobre a 1.2.2: 4 módulos compactos no Core AIC + novo par em Marker Stone + Jingyu Valley inalterada (2 módulos). Mantém os mesmos minérios da v1.2 e entrega **~68.000 Stock Bills/h**.',
        bases: [
          {
            base: 'Wuling City (Core AIC · 4 módulos)',
            region: 'Wuling',
            role: 'Core otimizado v1.3',
            produces: '12+ SC Wuling Battery/min + linhas sincronizadas de peças',
          },
          {
            base: 'Marker Stone (2 módulos)',
            region: 'Wuling',
            role: 'Hetonite + Heavy Xiranite',
            produces: 'Par atualizado com piscina de ácido no topo e PAC no canto inferior esquerdo',
          },
          {
            base: 'Jingyu Valley (2 módulos)',
            region: 'Wuling',
            role: 'Mantida da 1.2.2',
            produces: 'Suporte de carbono/pós e fornecimento do Sky King Flats',
          },
        ],
        steps: [
          {
            title: 'Mantenha Jingyu Valley intacta se veio da 1.2.2',
            text: 'Os dois blueprints de Jingyu Valley da 1.2.2 são idênticos aos da 1.3 — você só atualiza Wuling City e Marker Stone.',
          },
        ],
        checklist: [
          'Lucro ~**68.000 Stock Bills/h** acima da demanda de **63.900/h**',
          'Sky King Flats Construction Site no novo nível máximo',
          'Multi-Clog Auto-Fix ligado em todos os Expanded Crucibles',
        ],
        avoid: [
          'Ignorar a v1.4 se já estiver disponível na sua conta — o salto de **Pyrrolite + Gás** substitui esse layout por algo ainda mais limpo.',
        ],
      },
    },
  },

  {
    id: '1.4',
    patchName: 'Homecoming',
    shortBadge: 'Gás',
    releaseDate: '16/07/2026',
    regionFocus: 'Yinglung Pass + North Wuling Exclusion Zone',
    aicTier: 'Wuling Gas Production (Inergen / Xiragen / Pyrrolite)',
    rebuildImpact: 'reforma',
    rebuildLabel: 'Reforma obrigatória (Era do Gás)',
    headline: 'Produção de Gás, Pyrrolite Parts, Conduits de 300 m, 99% desconto em Gear e Jingyu Valley livre!',
    summary:
      'A **maior virada industrial de Endfield**: chegam os gases **Inergen** e **Xiragen**, o novo outpost **Xiranflow Cloudseeder Station** (Yinglung Pass), **Pyrrolite Parts/Components** (com **99% de desconto em Stock Bills** ao usar a técnica mais recente de gear Gold!), Conduits subindo de 200 m para **300 m** (salvos em blueprints!) e o **Overflow Protector (1.4.1)** para acabar com apagões.',
    metrics: {
      regDev: 'Wuling Nv. 21',
      regDevNum: 21,
      originium: 540,
      ferrium: 120,
      cuprium: 420,
      xiragen: 100,
      forges: 12,
      billsPerHour: '~138.500/h líquido (vs ~88k demanda)',
      keyPower: '14,75 SC Battery/min + Overflow Protector',
      metastorage: 'Valley IV → Wuling: Dense Originium Powder (~25/min)',
    },
    newSystems: [
      '**Wuling Gas Production:** novos recursos **Inergen** e **Xiragen** (+ *Acidgen* / *Pyrrolite Gas*) e 10 novos planos (*Gas Extraction*, *Gas Reactor Globe*, *Gas Purification*, *Fluid-Gas* e *Solid-Gas Transmutation*, *Flow Rate Adjustment*).',
      'Novo outpost **Xiranflow Cloudseeder Station** em **Yinglung Pass** + novas minas elevando **Cuprium para 420/min** e **Regional Development Nv. 21**.',
      '**Pyrrolite Components/Parts** + **desconto de 99% em Stock Bills** ao trocar todos os equipamentos Gold para a técnica mais recente em *Gear Assembly - Switch All Techniques*!',
      '**Conduits até 300 m** em linha reta (salvos em blueprints!) + **Remote Stashing** de instalações fora da base direto pelo mapa + **Overflow Protector (1.4.1)**.',
    ],
    keepFromPrevious: [
      '**Valley IV inteira** (continua no 18/18 Buck A + HC Battery enviando **Dense Originium Powder** pelo Metastorage Transfer!).',
      'Os **12 Forges of the Sky** e o retorno de **12/min Xircon Effluent** do Water Treatment Sector na Test Area (economiza ~10 Xiranite/min!).',
    ],
    rebuildOrAdjust: [
      'Antes da mega reforma, monte a **Sub-Base Temporária de Pyrrolite (~2 Pyrrolite/min)** para começar a fabricar gear novo já no dia 1.',
      'Reconstrua **Wuling City (5 módulos)**, **Marker Stone (2 módulos)** e **Yinglung Pass (2 módulos)** conectando dutos de Inergen (6 vents em Yinglung) e Xiragen (Exclusion Zone → Yinglung → Wuling).',
      '**Jingyu Valley fica praticamente livre/opcional** porque o Gás compactou a produção de carbono dentro do Core AIC — guarde-a limpa para eventos ou para a Pousada da v1.6!',
      'Instale o **Add-on Overflow Protector (1.4.1)** com **Protocol Stash** + **Expanded Crucible Multi-Clog Auto-Fix** para que Pyrrolite/Cuprium lotados nunca derrubem a luz!',
    ],
    stages: {
      inicio: {
        id: 'inicio',
        label: 'Dia 1 na v1.4 (Sub-Base Temporária de Pyrrolite)',
        when: 'Enquanto conclui Cap. II Processo VII e desbloqueia as tecnologias de Gás.',
        goal: 'Fabricar ~2 Pyrrolite Components/min numa sub-base temporária sem destruir sua base v1.2/1.3 ainda.',
        summary:
          'Conclua a história em **Yinglung Pass** e **North Wuling Exclusion Zone**, coloque **Gas Extractors** em todos os vents de **Inergen** e **Xiragen**, suba o **Cuprium para 420/min** e monte um módulo temporário de **~2 Pyrrolite/min** enquanto sobe o Desenvolvimento Regional ao **Nv. 21**.',
        bases: [
          {
            base: 'Yinglung Pass (Xiranflow Cloudseeder)',
            region: 'Wuling',
            role: 'Módulo temporário de Pyrrolite',
            produces: '~2 Pyrrolite Components/min + coleta de Inergen (6 vents) e Xiragen',
          },
          {
            base: 'Base v1.2/v1.3 (temporariamente mantida)',
            region: 'Wuling',
            role: 'Sustenta energia e Stock Bills',
            produces: 'Continua gerando SC Batteries e Bills para pagar as expansões do Nv. 21',
          },
        ],
        steps: [
          {
            title: 'Troque a técnica de Gear Assembly para economizar 99% em Stock Bills',
            text: 'Abra *Gear Assembly → Switch All Techniques* assim que destravar as técnicas avançadas da v1.4 — o custo em Stock Bills cai 99%!',
          },
          {
            title: 'Use Remote Stashing para limpar relays antigos de 200 m',
            text: 'Agora você recolhe torres e dutos fora da base direto pelo mapa e reconecta com o novo limite de **300 m em linha reta**.',
          },
          {
            title: 'Empurre Wuling até Regional Development Nv. 21',
            text: 'Sem o Nv. 21, suas minas não atingem **540 Originium / 120 Ferrium / 420 Cuprium** exigidos pela mega base.',
          },
        ],
        checklist: [
          'Concluir Cap. II Processo VII e pesquisar todas as tecnologias de **Wuling Gas Production**',
          'Atingir **Wuling Regional Development Nv. 21**',
          'Conectar Gas Extractors nos vents de **Xiragen** (100/min) e **Inergen** (6 vents em Yinglung)',
          'Subir mineração para **540 Originium · 120 Ferrium · 420 Cuprium/min**',
        ],
        avoid: [
          'Demolir a base v1.2/v1.3 antes de atingir **Regional Development Nv. 21** e expandir os Depot Bus de Wuling City, Marker Stone e Yinglung Pass.',
        ],
      },
      transicao: {
        id: 'transicao',
        label: 'Transição (Rede de Dutos de Gás + Expansões)',
        when: 'No Nv. 21, pronto para migrar para a Mega Base de Gás.',
        goal: 'Puxar todos os dutos externos de Gás/Esgoto e maximizar expansões nas 3 bases principais.',
        summary:
          'Antes de colar os blueprints da 1.4, faça a infraestrutura de dutos (agora salvos em blueprints e com 300 m!): **Xiragen** da Exclusion Zone → Yinglung → Wuling Hub, **Inergen** (6 vents) → Wuling Hub, **3 dutos de Sewage (360/min)** → Test Area e **1 duto de volta (12/min Xircon Effluent)**.',
        bases: [
          {
            base: 'Wuling City + Marker Stone',
            region: 'Wuling',
            role: 'Expansão 2× Área + 2× Depot Bus',
            produces: 'Prontas para receber 5 módulos (Wuling City) + 2 módulos (Marker Stone)',
          },
          {
            base: 'Yinglung Pass',
            region: 'Wuling',
            role: 'Expansão 1× Área + Depot Bus',
            produces: 'Pronta para 2 módulos (Upper/Lower) de gás e Pyrrolite',
          },
          {
            base: 'Test Area (Purification Node)',
            region: 'Wuling',
            role: 'Ciclo fechado de Sewage ↔ Xircon',
            produces: '3 dutos de ida (360/min sewage) + 1 duto de volta (12/min Xircon Effluent)',
          },
        ],
        steps: [
          {
            title: 'Puxe 18 Water Pumps em Wuling Hub (9 em cada margem)',
            text: 'Os módulos de Gás + 12 Forges pedem fluxo firme de água na margem inferior do Core AIC.',
          },
          {
            title: 'Ligue o Metastorage Transfer em Dense Originium Powder (~25/min)',
            text: 'O Metastorage vindo de Valley IV fecha a conta dos 14,75 SC Batteries/min sem faltar Originium.',
          },
        ],
        checklist: [
          'Wuling City e Marker Stone: **2× Expansão de Área + 2× limite de Depot Bus**',
          'Yinglung Pass: **1× Expansão de Área + Depot Bus liberado**',
          'Dutos ligados: Xiragen, Inergen (6 vents), Acid, 3× Sewage ida e 1× Xircon Effluent volta',
          'Estoque pronto de Cuprium Parts, SC Batteries, Sandleaf, Yazhen e Jincao',
        ],
        avoid: [
          'Esquecer de devolver os **12/min de Xircon Effluent** da Test Area — sem esse rebate (~10 Xiranite/min economizados), os 12 Forges (360/min) ficam no limite!',
        ],
      },
      pico: {
        id: 'pico',
        label: 'Pico da v1.4 (Mega Base de Gás + Overflow Protector 1.4.1)',
        when: 'Todas as 3 bases de Gás ligadas + Test Area em ciclo fechado.',
        goal: 'Até 6–14 Pyrrolite/min, 24 Heavy Xiranite/min, 14,75 SC Battery/min e proteção 100% anti-apagão.',
        summary:
          'A Mega Base da v1.4 usa Gás para purificar Xiranite com muito menos máquinas, libera **Jingyu Valley** inteira, gera **~138.500 Stock Bills/h líquidos** (folga enorme sobre os ~88k/h de demanda) e, combinada ao **Overflow Protector (1.4.1)**, roda 24/7 sem jamais apagar por Depot cheio!',
        bases: [
          {
            base: 'Wuling City (Core AIC · 5 módulos)',
            region: 'Wuling',
            role: 'Baterias SC + Carbono/Gás + Pyrrolite',
            produces: '14,75 SC Battery/min + Pyrrolite (6–14/min) + 2,25 Yazhen [C]/min + 10 Cuprium Parts/min',
          },
          {
            base: 'Marker Stone (2 módulos)',
            region: 'Wuling',
            role: '12 Forges of the Sky + Heavy Xiranite',
            produces: '360 Xiranite/min + 24 Heavy Xiranite/min (metade superior modular/reserva)',
          },
          {
            base: 'Yinglung Pass (2 módulos)',
            region: 'Wuling',
            role: 'Processamento de Gás + Acidgen',
            produces: 'Inergen/Xiragen/Acidgen + linha dedicada de Pyrrolite',
          },
          {
            base: 'Jingyu Valley (Sky King Flats)',
            region: 'Wuling',
            role: 'Livre / Opcional na 1.4!',
            produces: 'Mantida vazia/limpa para eventos ou para o add-on da Pousada na v1.6',
          },
        ],
        steps: [
          {
            title: 'Instale o Add-on 1.4.1 Overflow Protector ("Lixeira Automática")',
            text: 'Coloque o módulo de descarte com **Protocol Stash (prioridade)** + **Expanded Crucible (3+ fórmulas + Multi-Clog Auto-Fix ligado)** nos produtos de Cuprium/Pyrrolite — assim a linha nunca para de gerar Sewage!',
          },
          {
            title: 'Deixe Jingyu Valley reservada',
            text: 'Como o Gás absorveu o carbono no Core AIC, você não precisa lotar Jingyu Valley na v1.4 — na v1.6 ela recebe a linha de Yuanyuan Manor sem mexer na mega base.',
          },
        ],
        checklist: [
          'Mega base gerando **SC Battery + Heavy Xiranite + Pyrrolite** com lucro > 130k bills/h',
          '**Overflow Protector (1.4.1)** instalado com **Protocol Stash** (não Depot Loader!) e Multi-Clog ON',
          '**Jingyu Valley** livre e pronta para o futuro add-on da v1.6',
        ],
        avoid: [
          'Usar **Depot Loaders** no retorno do Overflow Protector (causa entupimento — use sempre **Protocol Stashes**).',
          'Rodar apenas 1 ou 2 fórmulas no Expanded Crucible do Overflow Protector — o Multi-Clog Auto-Fix só dispara com **mais de 2 fórmulas** entupidas juntas!',
        ],
      },
    },
  },

  {
    id: '1.5',
    patchName: 'Dreamscape of Wind and Snow',
    shortBadge: 'Nv.4',
    releaseDate: '02/09/2026',
    regionFocus: 'Snowy Forest + Suiming + Cloudseeder Nv. 4',
    aicTier: 'Upgrade de 18 Pyrrolite/min + Continue Placing',
    rebuildImpact: 'expansao',
    rebuildLabel: 'Upgrade modular (18 Pyrrolite/min)',
    headline: 'Outpost Nv. 4 em Yinglung Pass, 18 Pyrrolite Parts/min e o evento Chubby Lung (ida e volta)',
    summary:
      'A versão 1.5 eleva o teto do **Xiranflow Cloudseeder Station** para o **Nível 4** (abrindo Defesa de Área Nv. 4 e aumentando a demanda de Stock Bills). Você faz um upgrade limpo sobre a mega base 1.4 — escolhendo entre uma **edição rápida em Yinglung Pass** ou o **rebuild de lucro máximo (18 Pyrrolite Parts/min)** trocando a metade superior de Marker Stone.',
    metrics: {
      regDev: 'Wuling Nv. 21+ (Cloudseeder Nv. 4)',
      regDevNum: 23,
      originium: 540,
      ferrium: 120,
      cuprium: 420,
      xiragen: 120,
      forges: 12,
      billsPerHour: '18 Pyrrolite/min (cobre Outpost Nv. 4)',
      keyPower: 'SC Wuling Battery + Overflow Protector',
      metastorage: 'Valley IV → Wuling: Dense Originium Powder',
    },
    newSystems: [
      'Aumento do teto de Desenvolvimento Regional de Wuling e do outpost **Xiranflow Cloudseeder Station** (Yinglung Pass) até **Nv. 4**.',
      '**[Continue Placing]:** construa instalações em sequência sem sair do modo construção enquanto tiver estoque na mochila.',
      'Contador em tempo real ao selecionar em caixa para blueprint quando o número de máquinas passa do limite.',
      'Novo set T4 **Deep Rampart** + novas peças em *AIC Fieldwork*, *Tide Surge* e *Eternal Xiranite*.',
    ],
    keepFromPrevious: [
      '**Valley IV inteira** e o **Core AIC (Wuling City)** da v1.4 permanecem quase 100% intactos!',
      'A metade inferior de **Marker Stone** (12 Forges of the Sky) e todos os dutos de Gás/Sewage continuam iguais.',
    ],
    rebuildOrAdjust: [
      '**Caminho preguiçoso (rápido):** faça apenas a edição cirúrgica em **Yinglung Pass** para subir Pyrrolite.',
      '**Caminho lucro máximo (18 Pyrrolite/min):** atualize **Yinglung Pass** + substitua a **metade superior de Marker Stone** (que estava reservada na 1.4!) e reaponte o **Overflow Protector**.',
      'Se jogar o evento **Chubby Lung Attacks**, desloque temporariamente os dutos de Yinglung Pass para o evento e depois restaure para a base 1.5 normal!',
    ],
    eventNote: {
      title: 'Evento AIC da v1.5: Chubby Lung Attacks (Vai e Volta)',
      goods: 'Semana 1: Xiranite Chubby Lung (Cuprium + Xiranite, até 25,5/min) · Semana 2: Heavy Xiranite Chubby Lung (Cuprium Gas + Xiragen + Heavy Xiranite + Inergen, até 12/min = ~345k Certs/dia)',
      where: 'Use o Sub-AIC de **Yinglung Pass** (ou a metade superior de Marker Stone). Apenas 1 linha já fecha a loja; para a medalha precisa vender manualmente antes do fim!',
      backAndForth: 'Ao acabar o evento: (1) mova os dutos para fora, (2) limpe Yinglung Pass com Stash, (3) recoloque Yinglung Pass Top/Bot 1.5 e (4) reative o Overflow Protector.',
    },
    stages: {
      inicio: {
        id: 'inicio',
        label: 'Início na v1.5 (Subindo Cloudseeder ao Nv. 4)',
        when: 'Ao liberar Snowy Forest, Suiming e o novo nível do outpost em Yinglung Pass.',
        goal: 'Manter a base 1.4 rodando enquanto sobe o Xiranflow Cloudseeder Station ao Nv. 4.',
        summary:
          'Sua base 1.4 já entrega recursos de sobra para desbloquear as novas áreas (**Snowy Forest** e **Suiming**) e forjar o novo set **Deep Rampart** (BiS de [[Typhoeus|#/endfield/operadores/typhoeus]]!). Só mexa na planta depois que o outpost de Yinglung Pass atingir o **Nv. 4**.',
        bases: [
          {
            base: 'Mega Base v1.4 mantida',
            region: 'Wuling',
            role: 'Base estável de abertura',
            produces: 'Continua imprimindo SC Batteries, Pyrrolite e Stock Bills durante a história 1.5',
          },
        ],
        steps: [
          {
            title: 'Ligue o novo [Continue Placing] ao estender dutos e pisos',
            text: 'Agiliza muito colocar múltiplos Gas Extractors, Pylons e lotes sem reabrir o menu toda vez.',
          },
          {
            title: 'Suba Xiranflow Cloudseeder Station até Nv. 4',
            text: 'Abre Defesa de Área Nv. 4 e aumenta o teto diário de Stock Bills do outpost.',
          },
        ],
        checklist: [
          'Explorar **Snowy Forest** e **Suiming** e subir o novo teto de Desenvolvimento Regional',
          'Levar **Xiranflow Cloudseeder Station** (Yinglung Pass) ao **Nv. 4**',
          'Forjar o novo set **Deep Rampart** usando a técnica de 99% de desconto',
        ],
        avoid: [
          'Desmontar a base 1.4 no primeiro dia — o upgrade da 1.5 reaproveita quase tudo dela!',
        ],
      },
      transicao: {
        id: 'transicao',
        label: 'Transição (Edição Preguiçosa vs Upgrade Completo)',
        when: 'Com Cloudseeder Nv. 4 ativo e decidindo o tamanho da reforma.',
        goal: 'Escolher entre ajustar só Yinglung Pass (10 min) ou subir para 18 Pyrrolite/min usando Marker Stone.',
        summary:
          'Se você joga casualmente e não quer perder tempo, a **edição rápida em Yinglung Pass** já cobre confortavelmente seus gastos. Se quer maximizar cada Stock Bill do Outpost Nv. 4, ocupe a **metade superior de Marker Stone** (que ficou vazia na 1.4) para escalar Pyrrolite até **18/min**.',
        bases: [
          {
            base: 'Yinglung Pass (Edição Rápida ou Completa)',
            region: 'Wuling',
            role: 'Expansão de Pyrrolite Gas / Parts',
            produces: 'Aumenta a conversão de Pyrrolite sem tocar no Core AIC',
          },
          {
            base: 'Marker Stone (Metade Superior)',
            region: 'Wuling',
            role: 'Opcional p/ Lucro Máximo (18/min)',
            produces: 'Linhas extras de Pyrrolite Parts mantendo as 12 Forges na metade inferior',
          },
        ],
        steps: [
          {
            title: 'Reaponte o Overflow Protector após acelerar Pyrrolite',
            text: 'Sempre que muda a velocidade com que você consome Cuprium, outro item passa a lotar primeiro — confira no Depot qual item enche antes e direcione o Overflow Protector para ele.',
          },
        ],
        checklist: [
          'Escolher rota: **Edição Rápida (só Yinglung)** ou **Lucro Máximo (Yinglung + Marker Stone Top)**',
          'Reapontar o **Overflow Protector** para o novo gargalo de Cuprium/Pyrrolite',
          'Manter **Jingyu Valley** livre (ela será usada pela Pousada na v1.6!)',
        ],
        avoid: [
          'Esquecer de reajustar o Overflow Protector depois de mexer nas linhas de Pyrrolite — é a causa nº 1 de apagão pós-upgrade!',
        ],
      },
      pico: {
        id: 'pico',
        label: 'Pico da v1.5 (Mega Base 18 Pyrrolite/min)',
        when: 'Cloudseeder Nv. 4, Marker Stone Top + Yinglung Pass atualizados e pós-evento restaurado.',
        goal: '18 Pyrrolite Parts/min cobrindo 100% da conta do Outpost Nv. 4 + reserva intacta para a v1.6.',
        summary:
          'Esta é a **base industrial definitiva que carrega intacta para a v1.6**: produz **18 Pyrrolite Parts/min**, **SC Wuling Batteries** sem apagão (Overflow Protector ativo), **Heavy Xiranite** e **Hetonite**, deixando **Jingyu Valley** completamente pronta para o add-on da Pousada Yuanyuan!',
        bases: [
          {
            base: 'Wuling City (Core AIC)',
            region: 'Wuling',
            role: 'Coração SC Battery + Refino',
            produces: 'SC Wuling Battery + distribuição principal de Gás e Água',
          },
          {
            base: 'Marker Stone (Base Completa)',
            region: 'Wuling',
            role: '12 Forges + Pyrrolite Extra',
            produces: '360 Xiranite/min + Heavy Xiranite + expansão de Pyrrolite Parts',
          },
          {
            base: 'Yinglung Pass (Top + Bot)',
            region: 'Wuling',
            role: 'Gás + 18 Pyrrolite Parts/min',
            produces: 'Fecha os 18 Pyrrolite Parts/min que pagam o Cloudseeder Nv. 4',
          },
          {
            base: 'Jingyu Valley',
            region: 'Wuling',
            role: 'Livre (pronta para v1.6)',
            produces: 'Espaço reservado para o Add-on da Pousada Yuanyuan na v1.6',
          },
        ],
        steps: [
          {
            title: 'Se saiu de um evento AIC, faça o "Restore" completo',
            text: 'Recoloque Yinglung Pass Bottom/Top, reconecte os dutos externos de Xiragen/Inergen e confirme o Overflow Protector ligado.',
          },
        ],
        checklist: [
          '18 Pyrrolite Parts/min estáveis sem travar o Depot',
          'Overflow Protector testado após o último ajuste',
          'Jingyu Valley limpa para receber o add-on da v1.6',
        ],
        avoid: [
          'Deixar a linha de evento rodando depois do encerramento — o item do evento deixa de render certificados e ocupa o melhor slot de Yinglung Pass.',
        ],
      },
    },
  },

  {
    id: '1.6',
    patchName: 'Sanctuary of Ink',
    shortBadge: 'Atual',
    releaseDate: '15/10/2026',
    regionFocus: 'Wuling: Si\'s Painting + Yuanyuan Manor',
    aicTier: 'Mega Base 1.5 + Auto-Farmer + Add-on Pousada',
    rebuildImpact: 'addon',
    rebuildLabel: 'Add-on (mantém Mega Base 1.5!)',
    headline: 'Sua Mega Base 1.5 continua valendo — adicione o Auto-Farmer em Si\'s Painting e a linha da Pousada em Jingyu Valley',
    summary:
      'A versão atual (1.6, lançamento Steam) **não invalida a Mega Base da v1.4/v1.5**! Em vez de derrubar Wuling, você pluga **duas novidades limpas**: (1) o **Auto-Farmer Nv. 4** na fazenda de **Yuanyuan Manor** (*Si\'s Painting*) + o segundo **Auto-Farmer** no *Wuling City Agricultural Test Site*, e (2) o **Add-on da Pousada em Jingyu Valley** (usando o terreno que ficou livre desde a 1.4!) para fabricar ração e bebidas.',
    metrics: {
      regDev: 'Wuling Máx. · Inn Rating Nv. 4',
      regDevNum: 24,
      originium: 540,
      ferrium: 120,
      cuprium: 420,
      xiragen: 150,
      forges: 12,
      billsPerHour: 'Mega Base 1.5 + Spirit Money (Pousada)',
      keyPower: 'SC Battery + 2× Auto-Farmer (8 h)',
      metastorage: 'Valley IV → Wuling: Dense Originium Powder',
    },
    newSystems: [
      'Nova região **Wuling: Si\'s Painting** e modo permanente **Yuanyuan Manor (Yuanyuan\'s Blazing Stoves)** com agricultura, rancho e cozinha.',
      '**Auto-Farmer (Nv. 1 → 4: 6 / 12 / 18 / 24 slots × 50 itens)** em *Si\'s Painting* (evolui com *Spirit Money* / *Inn Rating*) + segundo **Auto-Farmer separado** no *Wuling City Agricultural Test Site* (evolui com *Wuling Stock Bills*)!',
      '**Construção direta no campo usando instalações e materiais do Depot** + **20 Gear Loadouts** por operador + **Batch Artificing / Auto-Fill**.',
      '**Add-on da Pousada em Jingyu Valley:** automatiza *Double-Yummy Feed*, ingredientes processados, *Bottled Duskberry Juice* e *Bottled Milk*.',
    ],
    keepFromPrevious: [
      '**100% de Valley IV** (18/18 Buck A + HC Battery + Metastorage de Dense Originium Powder).',
      '**100% da Mega Base de Wuling (v1.5)** — Wuling City, Marker Stone, Yinglung Pass e Test Area continuam intactas!',
    ],
    rebuildOrAdjust: [
      'Ative o terreno livre de **Jingyu Valley** com o **Add-on de Itens da Pousada Yuanyuan**.',
      'Monte à mão (blueprints não entram dentro da fazenda!) o **layout de 2 zonas sem entupimento** em *Si\'s Painting*: **Faixa de Xiragen** (3× Cabbage, 3× Relishroom, 3× Sourberry **alternados**) + **Bloco de Sprinklers** (3× cada das 6 culturas comuns).',
      'Mova **Tartpepper (4+), Reed Rye (2) e Amber Rice (2)** para o **Wuling City Agricultural Test Site** para não roubarem os 24 slots do Auto-Farmer de Si!',
      '*(Opcional min-max)* Quem quiser compactar o centro de Wuling City pode unir **Pyrrolite + Hetonite** puxando **150/min Xiragen** e **6/min Precipitation Acid**.',
    ],
    stages: {
      inicio: {
        id: 'inicio',
        label: 'Dia 1 na v1.6 (Montando a Fazenda de Yuanyuan Manor)',
        when: 'Após Cap. II Processo VIII (Paint with Fresh Ink) e a side quest A Painting Open for Business.',
        goal: 'Montar a grade definitiva da fazenda de Si já no dia 1 (mesmo no Inn Rating 1) sem entupir o Auto-Farmer.',
        summary:
          'Mesmo antes de liberar **Refined Farming (Auto-Farmer Nv. 3)**, já construa a grade definitiva em *Si\'s Painting* usando **Sandleaf Plots** como marcadores e troque pelas sementes certas (compre faltantes no *Pantry Keep Job Rusher*).',
        bases: [
          {
            base: 'Si\'s Painting (Fazenda Yuanyuan)',
            region: 'Si\'s Painting',
            role: 'Faixa Xiragen + Bloco Sprinklers',
            produces: '3× Cabbage, Relishroom, Sourberry (alternados!) + 3× cada das 6 culturas comuns',
            note: '2 Gas Extractors no vent norte (40 Xiragen/min) + 2 Fluid Pumps no rio leste.',
          },
          {
            base: 'Wuling City Agricultural Test Site',
            region: 'Wuling',
            role: '2º Auto-Farmer (armazenamento separado)',
            produces: '4+ Tartpepper, 2 Reed Rye e 2 Amber Rice (nunca competem pelos 24 slots de Si!)',
          },
        ],
        steps: [
          {
            title: 'Leve 40/min de Xiragen e 2 Fluid Pumps para a fazenda',
            text: 'No topo norte de *Si\'s Painting* há 2 nós High Purity (40 Xiragen/min) — una ambos num Conduit Inlet. No rio a leste, coloque 2 Fluid Pumps num Conduit duplo.',
          },
          {
            title: 'Alterne Cabbage, Relishroom e Sourberry na Faixa de Xiragen',
            text: '**Nunca encoste dois canteiros iguais** dessas 3 culturas refináveis: isso dispara *Green Touch*, gera excesso que você não cozinha (sessão da pousada só recupera a cada 6 h) e entope os 24 slots do Auto-Farmer!',
          },
          {
            title: 'Limite o bloco de Sprinklers a 18 canteiros (3 de cada)',
            text: 'Plante 3× **Oilseed Bloom, Whitemelon, Crunchcane, Ballpea, Matoberry e Pingtuber**. Mais canteiros apenas travam o Auto-Harvest antes das 8 horas.',
          },
        ],
        checklist: [
          'Concluir *Paint with Fresh Ink* e *A Painting Open for Business*',
          'Instalar 2 Gas Extractors (40 Xiragen/min) + 3 Gas Dispersing Units na faixa superior',
          'Plantar 3× Cabbage, Relishroom e Sourberry **sem encostar iguais**',
          'Plantar 4+ Tartpepper, 2 Reed Rye e 2 Amber Rice no **Wuling City Agricultural Test Site**',
        ],
        avoid: [
          'Tentar colar blueprint dentro da fazenda de Si (o jogo bloqueia blueprints lá — monte em Vista Superior com Sandleaf Plots como gabarito).',
          'Ativar *Green Touch* em massa achando que mais colheita é melhor — quando os 24 slots enchem, o Auto-Harvest para e mistura culturas normais com refinadas!',
        ],
      },
      transicao: {
        id: 'transicao',
        label: 'Transição (Auto-Farmer Nv. 3–4 + Add-on em Jingyu Valley)',
        when: 'Inn Rating chegando ao Nv. 3 e Nv. 4.',
        goal: 'Destravar Refined Farming (Nv. 3), 24 slots (Nv. 4) e plugar a fábrica da Pousada em Jingyu Valley.',
        summary:
          'Assim que o Auto-Farmer atinge o **Nv. 3**, a faixa de Xiragen começa automaticamente a entregar **Refined Crops** (receitas de alto lucro). Use o terreno livre de **Jingyu Valley** para processar as colheitas em **Double-Yummy Feed** (Rancho), **Bottled Duskberry Juice** e **Bottled Milk**.',
        bases: [
          {
            base: 'Jingyu Valley (Add-on Pousada 1.6)',
            region: 'Wuling',
            role: 'Processamento da Pousada e Rancho',
            produces: 'Double-Yummy Feed, ingredientes processados, Bottled Duskberry Juice e Bottled Milk',
            note: 'Usa o espaço que ficou vago desde a reforma de Gás na v1.4 — zero conflito com a Mega Base!',
          },
          {
            base: 'Si\'s Painting + Wuling Farm',
            region: 'Si\'s Painting',
            role: 'Rotina remota a cada 8 h',
            produces: 'Coleta sem teleportar via **Remote Crop Storage** no ícone do Auto-Farmer no mapa',
          },
        ],
        steps: [
          {
            title: 'Esvazie os dois Auto-Farmers pelo mapa a cada ~8 horas',
            text: 'Os dois Auto-Farmers (*Si\'s Painting* e *Wuling City*) têm depósitos separados: clique em cada ícone no mapa e use **Remote Crop Storage** (e esvazie também o Rancho).',
          },
          {
            title: 'Aproveite a construção direta do Depot (QoL 1.6)',
            text: 'Não precisa mais carregar máquinas na mochila ao ajustar Jingyu Valley — a v1.6 puxa estruturas e materiais direto do Depot.',
          },
        ],
        checklist: [
          'Subir Auto-Farmer de Si para **Nv. 3 (Refined)** e **Nv. 4 (24 slots × 50)** com Spirit Money',
          'Subir Auto-Farmer de Wuling City com Wuling Stock Bills',
          'Implantar o **Add-on da Pousada** em Jingyu Valley',
        ],
        avoid: [
          'Esquecer de coletar o Auto-Farmer da cidade de Wuling — coletar o de *Si\'s Painting* não esvazia o de Wuling!',
        ],
      },
      pico: {
        id: 'pico',
        label: 'Pico da v1.6 (Setup Geral Completo — 3 Frentes)',
        when: 'Todas as regiões no máximo + Inn Rating 4 + 20 Loadouts.',
        goal: 'Operar Valley IV + Mega Base Wuling + Yuanyuan Manor com zero manutenção manual e zero apagão.',
        summary:
          'No topo da v1.6, sua conta roda as **3 engrenagens em perfeita harmonia**: Valley IV imprime Stock Bills e Dense Originium Powder; Wuling entrega **18 Pyrrolite/min + SC Batteries + Heavy Xiranite/Hetonite** com Overflow Protector; Jingyu Valley + 2 Auto-Farmers alimentam 3–4 sessões diárias de pousada com apenas 2 cliques remotos no mapa!',
        bases: [
          {
            base: 'Valley IV (Hub + 3 Outposts)',
            region: 'Valley IV',
            role: '100% passivo · Metastorage',
            produces: '18/min Buck A + 18/min HC Battery + Dense Originium Powder → Wuling',
          },
          {
            base: 'Wuling City + Marker Stone + Yinglung + Test Area',
            region: 'Wuling',
            role: 'Mega Base Industrial v1.5/1.6',
            produces: 'SC Batteries + 18 Pyrrolite/min + Heavy Xiranite + Hetonite (Overflow Protector ON)',
          },
          {
            base: 'Jingyu Valley + Si\'s Painting + Wuling Farm',
            region: 'Si\'s Painting',
            role: 'Ecossistema Yuanyuan Manor',
            produces: '24 slots (8 h) sem entupimento + Double-Yummy Feed + bebidas e ingredientes [A]',
          },
        ],
        steps: [
          {
            title: 'Rotina diária em 2 minutos',
            text: '(1) Clique em **Remote Crop Storage** nos 2 Auto-Farmers e no Rancho; (2) faça as trocas de Stock Bills nos outposts; (3) rode suas sessões de pousada (1 a cada 6 h) e confira **[AIC Report]** verde.',
          },
          {
            title: '(Opcional) Compactação 1.6 de Pyrrolite + Hetonite',
            text: 'Com **150/min Xiragen** e **6/min Precipitation Acid** chegando em Wuling City, é possível unificar Pyrrolite e Hetonite no centro da base principal deixando ainda mais espaço sobrando.',
          },
        ],
        checklist: [
          'Valley IV 18/18 ativa + Metastorage Transfer para Wuling',
          'Mega Base Wuling estável com **Overflow Protector (Protocol Stash)**',
          'Auto-Farmer Nv. 4 (24 slots) + Add-on de Jingyu Valley rodando sem travar',
          'OMV Dijiang em órbita paralelo gerando Combat Records, Arms Inspector, Fungi, Vitros e Rare Minerals',
        ],
        avoid: [
          'Procurar Protodisks, Armas EXP ou Rare Minerals dentro do AIC — esses itens vêm de **Protocol Spaces** e das cabines da **OMV Dijiang** (a fábrica só ajuda comprando *Staple Goods* com Stock Bills).',
        ],
      },
    },
  },
]

export const FACTORY_VERSION_BY_ID: Record<FactoryVersionId, FactoryVersion> = Object.fromEntries(
  FACTORY_VERSIONS.map((v) => [v.id, v]),
) as Record<FactoryVersionId, FactoryVersion>

export const FACTORY_VERSION_IDS: FactoryVersionId[] = FACTORY_VERSIONS.map((v) => v.id)

/**
 * Motor de Migração "Vai e Volta": calcula o plano exato de qualquer versão X para qualquer versão Y
 * (avançando 1 ou vários patches, ou recuando para uma arquitetura mais simples/estável).
 */
export function compareFactoryVersions(fromId: FactoryVersionId, toId: FactoryVersionId): FactoryVersionComparison {
  const from = FACTORY_VERSION_BY_ID[fromId]
  const to = FACTORY_VERSION_BY_ID[toId]
  const fromIdx = FACTORY_VERSIONS.indexOf(from)
  const toIdx = FACTORY_VERSIONS.indexOf(to)

  const deltas = [
    {
      label: 'Desenv. Regional',
      from: from.metrics.regDev,
      to: to.metrics.regDev,
      changed: from.metrics.regDev !== to.metrics.regDev,
    },
    {
      label: 'Originium / min',
      from: `${from.metrics.originium}/min`,
      to: `${to.metrics.originium}/min`,
      changed: from.metrics.originium !== to.metrics.originium,
    },
    {
      label: 'Cuprium / min',
      from: `${from.metrics.cuprium}/min`,
      to: `${to.metrics.cuprium}/min`,
      changed: from.metrics.cuprium !== to.metrics.cuprium,
    },
    {
      label: 'Xiragen / min',
      from: `${from.metrics.xiragen}/min`,
      to: `${to.metrics.xiragen}/min`,
      changed: from.metrics.xiragen !== to.metrics.xiragen,
    },
    {
      label: 'Forges of the Sky',
      from: `${from.metrics.forges} forjas`,
      to: `${to.metrics.forges} forjas`,
      changed: from.metrics.forges !== to.metrics.forges,
    },
  ]

  if (fromIdx === toIdx) {
    return {
      from,
      to,
      direction: 'same',
      verdictTitle: `Você já está na v${to.id} (${to.patchName})`,
      verdictTag: 'manter',
      verdictText: `Escolha outra versão de destino acima para simular um avanço (ex.: v${to.id} → v1.6) ou um recuo/simplificação.`,
      crossedVersions: [],
      mandatoryStops: [],
      skippableStops: [],
      deltas,
      keepList: ['Toda a sua estrutura atual permanece válida; use a aba **Por versão** para conferir os 3 momentos desta versão.'],
      actionSteps: [
        {
          title: 'Escolha uma versão diferente para ver a rota',
          text: 'Selecione onde sua fábrica parou em **De** e onde você quer chegar em **Para**, ou clique em um dos atalhos rápidos.',
        },
      ],
      preStock: ['Mantenha sempre uma reserva de baterias no Depot antes de testar novos layouts.'],
    }
  }

  if (fromIdx < toIdx) {
    const crossed = FACTORY_VERSIONS.slice(fromIdx + 1, toIdx + 1)
    const mandatoryStops = crossed.filter((v) => v.rebuildImpact === 'reforma')
    const skippableStops = crossed.filter((v) => v.rebuildImpact !== 'reforma' && v.id !== to.id)
    const jumpSpan = toIdx - fromIdx

    let verdictTag: FactoryVersionComparison['verdictTag'] = 'incremental'
    let verdictTitle = `Upgrade direto: v${from.id} → v${to.id}`
    let verdictText = ''

    if (jumpSpan === 1 && to.rebuildImpact === 'opcional') {
      verdictTag = 'manter'
      verdictTitle = `Pode manter sua base da v${from.id} sem reconstruir!`
      verdictText = `Da v${from.id} para a v${to.id} os minérios não mudam (${to.metrics.originium}/${to.metrics.ferrium}/${to.metrics.cuprium}). Apenas ligue os recursos de QoL (Backup Power, Multi-Clog Auto-Fix) e economize o rebuild para a era do Gás (v1.4).`
    } else if (jumpSpan === 1 && to.rebuildImpact === 'addon') {
      verdictTag = 'manter'
      verdictTitle = `Mantenha a Mega Base v${from.id} e só plugue o Add-on da v${to.id}!`
      verdictText = `A v${to.id} não quebra nada da sua base industrial de Wuling. Basta montar a fazenda com Auto-Farmer em Si's Painting (e Wuling City) e instalar o add-on da Pousada no terreno livre de Jingyu Valley.`
    } else if (jumpSpan >= 2 && toIdx >= 4) {
      verdictTag = 'atalho'
      verdictTitle = `Atalho inteligente: PULE layouts intermediários e vá direto à arquitetura de Gás (v${to.id})!`
      verdictText = `Como você está pulando ${jumpSpan} versões (v${from.id} → v${to.id}), **não perca horas montando mega bases completas da ${skippableStops.map((s) => `v${s.id}`).join(', ') || 'fase intermediária'}** que seriam demolidas logo depois! Faça apenas o mínimo da história (ex.: 50 garrafas de Heavy Liquid Xiranite na 1.2) para destravar Gás/Nv. 21 e já construa direto o layout final da v${to.id}.`
    } else if (mandatoryStops.length > 0) {
      verdictTag = 'reforma'
      verdictTitle = `Reforma estrutural necessária (v${from.id} → v${to.id})`
      verdictText = `Esta transição atravessa ${mandatoryStops.map((v) => `v${v.id} (${v.shortBadge})`).join(' e ')}, introduzindo novas máquinas e bases. Prepare o estoque no Depot e suba as minas antes de desmontar sua planta atual.`
    } else {
      verdictTag = 'incremental'
      verdictTitle = `Expansão incremental recomendada (v${from.id} → v${to.id})`
      verdictText = `Você reaproveita Valley IV e grande parte da base principal de Wuling, adicionando apenas os módulos novos da v${to.id}.`
    }

    const keepList: string[] = [
      '**Valley IV inteira:** se já está no 18/18 Buck A + HC Battery, nunca precisa ser reconstruída — apenas garanta o **Metastorage Transfer** em **Dense Originium Powder**.',
    ]
    if (fromIdx >= 4) {
      keepList.push('**Core AIC (Wuling City) e dutos de Gás da v1.4:** continuam sendo o coração da sua fábrica na v1.5 e v1.6.')
      keepList.push('**Metade inferior de Marker Stone (12 Forges of the Sky)** e o retorno de **12/min Xircon Effluent** da Test Area.')
    } else if (fromIdx >= 2 && toIdx === 3) {
      keepList.push('**Todas as 3 bases da v1.2.2** continuam 100% funcionais na v1.3.')
    } else {
      keepList.push('Todos os **Mining Rigs** já posicionados (só complemente com Hydro Rigs de Cuprium e Gas Extractors novos).')
    }

    const actionSteps: { title: string; text: string }[] = []
    if (fromIdx < 2 && toIdx >= 2) {
      actionSteps.push({
        title: 'Gate obrigatório da v1.2: 50 garrafas de Heavy Liquid Xiranite',
        text: 'Antes de alcançar a Test Area e o Water Treatment Sector, fabrique ~50 Ferrium Bottles de Heavy Liquid Xiranite para dissolver o Heavy Blight da entrada (não precisa montar a mega base 1.2 inteira se estiver indo direto para a 1.4+!).',
      })
    }
    if (fromIdx < 4 && toIdx >= 4) {
      actionSteps.push({
        title: 'Avance a história até Yinglung Pass + atinja Nv. 21',
        text: `Destrave as tecnologias de **Gás (Inergen/Xiragen)**, leve as minas a **${to.metrics.originium} Originium / ${to.metrics.ferrium} Ferrium / ${to.metrics.cuprium} Cuprium/min** e ligue a técnica de **99% de desconto em Gear Gold**.`,
      })
      actionSteps.push({
        title: 'Ligue os dutos de 300 m + Overflow Protector',
        text: 'Conecte Xiragen, Inergen (6 vents), 3 dutos de Sewage → Test Area (e retorno de 12/min Xircon Effluent) e instale o **Overflow Protector (Protocol Stash + Multi-Clog Auto-Fix)**.',
      })
    } else if (fromIdx === 0 && toIdx === 1) {
      actionSteps.push({
        title: 'Instale Hydro Mining Rigs em Qingbo Stockade',
        text: 'Suba Wuling para Nv. 7–9, ligue os 4 Forges of the Sky (120 Xiranite/min) e migre para SC Wuling Batteries.',
      })
    } else if (fromIdx === 1 && toIdx === 2) {
      actionSteps.push({
        title: 'Abra Marker Stone + Test Area (12 Forges of the Sky)',
        text: 'Suba Wuling ao Nv. 14, expanda as 3 bases e migre o tratamento de Sewage para o Water Treatment Sector externo.',
      })
    }
    if (fromIdx < 5 && toIdx >= 5) {
      actionSteps.push({
        title: 'Upgrade v1.5 para Cloudseeder Nv. 4 (18 Pyrrolite/min)',
        text: 'Atualize Yinglung Pass (e opcionalmente a metade superior de Marker Stone para 18 Pyrrolite/min) e reaponte o Overflow Protector.',
      })
    }
    if (toIdx === 6) {
      actionSteps.push({
        title: 'Plugar v1.6: Auto-Farmer (Si\'s Painting) + Add-on em Jingyu Valley',
        text: 'Monte à mão a grade de 24 slots (Faixa Xiragen alternada + 18 canteiros de Sprinkler), separe Tartpepper/Reed Rye/Amber Rice no Wuling Farm e instale o add-on da Pousada em Jingyu Valley.',
      })
    }
    if (actionSteps.length === 0) {
      actionSteps.push({
        title: 'Aplique os ajustes de QoL sem desmontar a base',
        text: to.rebuildOrAdjust[0],
      })
    }

    const preStock: string[] = [
      'Sempre use **Stash Mode** (nunca Dismantle) ao trocar módulos — suas máquinas e itens voltam intactos.',
      toIdx >= 4
        ? 'Reserve no Depot antes de demolir: **500+ Xiranite · 300+ Cuprium Parts · 50+ SC Batteries · 200 Sandleaf · 200 Yazhen**.'
        : 'Reserve no Depot antes de trocar: **50+ Baterias de Wuling · 200 Cuprium Parts · 100 Sandleaf · 100 Yazhen**.',
      toIdx >= 3
        ? 'Se precisar religar fios sem desligar a região, ative o **Backup Power** (30 min ilimitados) durante a troca.'
        : 'Traga algumas baterias manuais para o Thermal Bank de partida (kickstart de 40 s).',
    ]

    return {
      from,
      to,
      direction: 'upgrade',
      verdictTitle,
      verdictTag,
      verdictText,
      crossedVersions: crossed,
      mandatoryStops,
      skippableStops,
      deltas,
      keepList,
      actionSteps,
      preStock,
    }
  }

  // direction === 'downgrade' (recuar / consultar versão anterior / simplificar fábrica!)
  const crossedBack = FACTORY_VERSIONS.slice(toIdx, fromIdx).reverse()
  return {
    from,
    to,
    direction: 'downgrade',
    verdictTitle: `Modo recuo / simplificação: v${from.id} → arquitetura v${to.id}`,
    verdictTag: 'recuo',
    verdictText:
      toIdx < 4 && fromIdx >= 4
        ? `Quer fugir da complexidade de Gás (Inergen/Xiragen) ou de apagões por entupimento de Cuprium? **Os métodos pré-Gás (v${to.id}) continuam 100% funcionais**, e você pode rodar **LC Wuling Batteries** como energia à prova de falhas (sem Sewage/Cuprium na cadeia) — só abrirá mão dos **Pyrrolite Components** até ligar um módulo pequeno de Gás.`
        : `Você está consultando uma versão anterior (v${to.id}). Todas as receitas antigas continuam funcionando no jogo, então dá para voltar a layouts mais leves (ou manter só os módulos que sua conta já destravou) sem quebrar o progresso.`,
    crossedVersions: crossedBack,
    mandatoryStops: [],
    skippableStops: crossedBack,
    deltas,
    keepList: [
      '**Nenhuma receita antiga é deletada pelos patches:** voltar a um layout mais simples (ex.: LC Wuling Battery sem acoplamento de Cuprium) funciona perfeitamente.',
      '**Valley IV** continua operando no mesmo setup 18/18 independentemente da versão que você escolha para Wuling.',
    ],
    actionSteps: [
      {
        title: 'Use Stash Mode para guardar módulos avançados sem perder nada',
        text: 'Antes de simplificar Wuling, salve sua planta atual num slot de **Blueprint próprio** para poder voltar para a v' + from.id + ' em 1 clique depois!',
      },
      {
        title: toIdx < 4 ? 'Mantenha 1 módulo mínimo de Pyrrolite se já estiver na v1.4+' : 'Mantenha os Auto-Farmers da v1.6 ligados em paralelo',
        text:
          toIdx < 4
            ? 'Mesmo simplificando a base principal para a arquitetura v' + to.id + ', deixe uma sub-base pequena em Yinglung Pass fabricando **~2 Pyrrolite/min** para não travar gear Gold.'
            : 'Os Auto-Farmers da pousada rodam fora das bases industriais principais e não competem com sua fábrica de Wuling.',
      },
    ],
    preStock: [
      'Salve seu layout atual da v' + from.id + ' como Blueprint pessoal antes de recuar.',
      'Se o motivo do recuo for **apagão constante**, primeiro teste o **Overflow Protector (1.4.1)** ou troque Thermal Banks para **LC Wuling Battery**!',
    ],
  }
}

/* ------------------------------------------------------------------ Plano Mestre Geral do Endgame (v1.6) */

export interface EndgameFront {
  id: string
  tag: string
  title: string
  summary: string
  metrics: { value: string; label: string }[]
  bases: FactoryBaseSlot[]
}

export interface TroubleshootingRow {
  symptom: string
  cause: string
  fix: string
}

export const ENDGAME_MASTER = {
  version: '1.6',
  title: 'Plano Mestre Geral de Endgame (v1.6)',
  lead: 'A arquitetura definitiva em 3 frentes que roda 24/7 na versão atual sem precisar reconstruir Valley IV, sem apagões por entupimento de Cuprium e alimentando todas as sessões de Yuanyuan Manor.',
  highlights: [
    { value: '18 / 18', label: 'Valley IV (min)', note: '18 Buck A + 18 HC Battery · permanente desde a 1.0' },
    { value: '18/min', label: 'Pyrrolite Parts', note: 'Cobre Cloudseeder Nv. 4 + 99% desc. em Gear Gold' },
    { value: '24 slots', label: 'Auto-Farmer Nv. 4', note: '~8 h sem entupir em Si\'s Painting (50/slot)' },
    { value: '0 apagões', label: 'Overflow Protector', note: 'Protocol Stash + Expanded Crucible Multi-Clog' },
  ],
  fronts: [
    {
      id: 'valley-iv',
      tag: 'FRENTE 01 · PERMANENTE',
      title: 'Valley IV — Setup 18/18 (Construa 1 vez e nunca mais refaça)',
      summary:
        'Valley IV gera Stock Bills regionais suficientes para esvaziar todos os outposts e ainda alimenta Wuling com **Dense Originium Powder** pelo Metastorage Transfer. Seus 3 outposts rodam de forma passiva e o Hub ainda guarda espaço livre.',
      metrics: [
        { value: '18/min', label: 'Buck Capsule [A]' },
        { value: '18/min', label: 'HC Valley Battery' },
        { value: '6/min', label: 'Industrial Explosives' },
        { value: '256 máx.', label: 'Limite de instalações' },
      ],
      bases: [
        {
          base: 'The Hub (Core AIC)',
          region: 'Valley IV',
          role: 'Centro produtivo principal',
          produces: '3 linhas Buck Capsule [A] (420 bills/min cada) + 3 linhas HC Valley Battery + sobra p/ peças e garrafas',
          note: 'Ligue o **Metastorage Transfer → Wuling** em **Dense Originium Powder (~25/min)**.',
        },
        {
          base: 'Refugee Camp · Infra-Station · Reconstruction HQ',
          region: 'Valley IV',
          role: '3 Sub-PACs passivos',
          produces: '12/min Canned Citrome [C] + 6/min Industrial Explosives + escoamento automático de Stock Bills',
          note: 'Electric Mining Rig (5 W) em Originium/Amethyst; Mk II (10 W) só em Ferrium!',
        },
      ],
    },
    {
      id: 'wuling-mega',
      tag: 'FRENTE 02 · MEGA BASE v1.5/1.6',
      title: 'Wuling — Alocação das 5 Bases / Setores',
      summary:
        'Com a chegada do Gás na 1.4 e o Cloudseeder Nv. 4 na 1.5, a Mega Base de Wuling atinge **540 Originium / 120 Ferrium / 420 Cuprium / 100–150 Xiragen por minuto**, liberando **Jingyu Valley** para a Pousada da v1.6!',
      metrics: [
        { value: '540 / 420', label: 'Originium / Cuprium' },
        { value: '12 forjas', label: '360 Xiranite / min' },
        { value: '14,75/min', label: 'SC Wuling Battery' },
        { value: '18/min', label: 'Pyrrolite Parts (1.5+)' },
      ],
      bases: [
        {
          base: 'Wuling City (Core AIC)',
          region: 'Wuling',
          role: 'Energia SC + Refino Central + 18 Water Pumps',
          produces: '12–14,75 SC Wuling Battery/min + distribuição de Gás/Água + Overflow Protector',
          note: '2× Expansão de Área + 2× Depot Bus; opcionalmente une Pyrrolite + Hetonite no centro na v1.6.',
        },
        {
          base: 'Marker Stone (Cardiac Remediation)',
          region: 'Wuling',
          role: '12 Forges of the Sky + Metade Superior Modular',
          produces: '360 Xiranite/min + 24 Heavy Xiranite/min + Hetonite/Pyrrolite extra (metade superior)',
          note: 'Também é o melhor slot para trocar temporariamente em eventos AIC sem derrubar energia.',
        },
        {
          base: 'Yinglung Pass (Xiranflow Cloudseeder Nv. 4)',
          region: 'Wuling',
          role: 'Hub de Gás (Inergen/Xiragen/Acidgen) + Pyrrolite',
          produces: 'Converte gases + fecha os **18 Pyrrolite Parts/min** que pagam o Outpost Nv. 4',
          note: 'Recebe os 6 vents de Inergen e o duto de Xiragen vindo da Exclusion Zone.',
        },
        {
          base: 'Test Area (Water Treatment Sector)',
          region: 'Wuling',
          role: 'Purificação externa de Sewage',
          produces: 'Recebe 3 dutos (360/min Sewage) → devolve **12/min Xircon Effluent** (~10 Xiranite/min economizados)',
        },
        {
          base: 'Jingyu Valley (Sky King Flats)',
          region: 'Wuling',
          role: 'Add-on da Pousada Yuanyuan (v1.6)',
          produces: 'Double-Yummy Feed (Rancho), ingredientes processados, Bottled Duskberry Juice e Bottled Milk',
          note: 'Ficou livre após a compactação de Gás na 1.4 — encaixe perfeito para a v1.6!',
        },
      ],
    },
    {
      id: 'yuanyuan-16',
      tag: 'FRENTE 03 · FAZENDAS v1.6',
      title: 'Yuanyuan Manor (Si\'s Painting) + Wuling Agricultural Test Site',
      summary:
        'Uma sessão de pousada só recupera a cada **6 horas** (3–4 sessões/dia). Em vez de forçar *Green Touch* e entupir os **24 slots** do Auto-Farmer Nv. 4, espalhe **3 canteiros por cultura** e separe os 3 grãos básicos na fazenda antiga de Wuling!',
      metrics: [
        { value: '24 slots', label: 'Auto-Farmer Nv. 4 (50/slot)' },
        { value: '~8 horas', label: 'Autonomia sem travar' },
        { value: '40/min', label: 'Xiragen (2 nós norte)' },
        { value: '2 cliques', label: 'Remote Crop Storage' },
      ],
      bases: [
        {
          base: 'Si\'s Painting — Faixa de Xiragen (Topo)',
          region: 'Si\'s Painting',
          role: 'Culturas Refináveis (Auto-Farmer Nv. 3+)',
          produces: '3× Cabbage · 3× Relishroom · 3× Sourberry (**alternados**, sem encostar iguais p/ evitar Green Touch!)',
          note: '3 Gas Dispersing Units + 6 Sprinklers + 3 Xiranite Pylons; ~90 itens/8 h = 2 slots cada.',
        },
        {
          base: 'Si\'s Painting — Bloco de Sprinklers (Base)',
          region: 'Si\'s Painting',
          role: '6 Culturas Não-Refináveis (18 canteiros)',
          produces: '3× Oilseed Bloom · 3× Whitemelon · 3× Crunchcane · 3× Ballpea · 3× Matoberry · 3× Pingtuber',
          note: '1 cano central com 4 splitters alimentando 8 Sprinklers (4 acima, 4 abaixo).',
        },
        {
          base: 'Wuling City Agricultural Test Site',
          region: 'Wuling',
          role: '2º Auto-Farmer (armazenamento separado!)',
          produces: '4+ Tartpepper · 2 Reed Rye · 2 Amber Rice (evolui com Wuling Stock Bills)',
          note: 'Lembre-se de usar **Remote Crop Storage** nos DOIS Auto-Farmers pelo mapa!',
        },
      ],
    },
  ] as EndgameFront[],
  autoFarmerLevels: [
    ['**Nv. 1**', 'Inn Rating 1', '**6 slots** (300 itens)', 'Auto-Germination e Auto-Harvest'],
    ['**Nv. 2**', 'Inn Rating 2', '**12 slots** (600 itens)', 'Dobro de capacidade de depósito'],
    ['**Nv. 3**', 'Inn Rating 3', '**18 slots** (900 itens)', '**Refined Farming** (Cabbage, Relishroom, Sourberry em Xiragen) e Green Touch'],
    ['**Nv. 4**', 'Inn Rating 4', '**24 slots** (1.200 itens)', 'Capacidade máxima (~8 h de autonomia no layout balanceado)'],
  ],
  aicVsDijiang: [
    ['**Onde fica**', 'No chão de cada região (ao redor do PAC e Sub-PACs)', 'Em órbita sobre Talos-II (libera Authority Nv. 15 + Cap. 1 Proc. II)'],
    ['**O que produz**', 'Minérios refinados, peças, componentes T4 Gold, baterias, remédios, explosivos e bens de Stock Bills', '**Combat Records** e **Arms Inspector** (Manufacturing Cabin) · **Fungi, Vitros e Rare Minerals** (Growth Chamber)'],
    ['**O que NÃO faz**', 'Não fabrica Protodisks, Rare Minerals nem XP de arma direto (só compra *Staple Goods* com Stock Bills!)', 'Não gera energia, peças de equipamento T4 nem Stock Bills'],
  ],
  troubleshooting: [
    {
      symptom: 'Região inteira apagou (vermelha), mas as esteiras e proporções parecem perfeitas',
      cause: 'Um produto derivado de **Cuprium** (quase sempre **Pyrrolite Parts**) bateu o limite do Depot → Refining Unit de Cuprium para → acaba o **Sewage** → acaba o **Xircon** → para a linha de **SC Wuling Battery** → Thermal Banks secam!',
      fix: 'Olhe o **Depot**, não os cabos! Esvazie/venda o item de Cuprium cheio ou instale o **Overflow Protector (1.4.1)**.',
    },
    {
      symptom: 'Continua entupindo mesmo com o Overflow Protector instalado',
      cause: 'O caminho de retorno ainda está usando **Depot Loaders** em vez de **Protocol Stashes**.',
      fix: 'Troque os Depot Loaders do retorno por **Protocol Stashes** (saída prioritária) para escoar o excesso antes de travar.',
    },
    {
      symptom: 'A "lixeira automática" (Multi-Clog Auto-Fix) nunca apaga nada',
      cause: 'O **Multi-Clog Auto-Fix** do Expanded Crucible só dispara quando há **mais de 2 fórmulas simultâneas** e **TODAS** estão entupidas (e alguns códigos antigos da Ásia não salvam o botão ligado).',
      fix: 'Garanta 3+ fórmulas configuradas no Expanded Crucible e confira se o toggle **Multi-Clog Auto-Fix** está ativado.',
    },
    {
      symptom: 'Quero uma rede elétrica em Wuling que NUNCA apague por entupimento de Cuprium',
      cause: '**SC Wuling Battery** depende da cadeia acoplada de Cuprium/Sewage/Xircon.',
      fix: 'Use **LC Wuling Battery** nos Thermal Banks de emergência: ela só precisa de **Xiranite + Dense Originium Powder** (metade dos watts por bateria, mas **zero dependência de Cuprium ou Sewage**!).',
    },
    {
      symptom: 'Erro "Facility and logistics limit exceeded" em Valley IV',
      cause: 'Valley IV tem limite rígido de **256 instalações** contando tirolesas e portas fora da fábrica.',
      fix: 'Use **Remote Stashing** no mapa para remover tirolesas desnecessárias e retire **Item Control Ports** sobrando das esteiras.',
    },
  ] as TroubleshootingRow[],
}
