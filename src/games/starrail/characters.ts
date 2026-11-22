import type { HsrLightConeName, HsrRelicName } from './equipment'
import type { HsrArchetype, HsrElement, HsrPath, HsrSkillKind, HsrSpRole } from './meta'

/**
 * Fichas completas dos 18 personagens centrais do meta de Honkai: Star Rail, em português.
 */

export interface HsrSkill {
  kind: HsrSkillKind
  name: string
  text: string
}

export interface HsrGearPick<K extends string = string> {
  name: K
  best?: boolean
  why: string
}

export interface HsrPairing {
  slug: string
  why: string
}

export interface HsrCharacter {
  slug: string
  name: string
  epithet: string
  rarity: 4 | 5
  element: HsrElement
  path: HsrPath
  archetype: HsrArchetype
  spRole: HsrSpRole
  faction: string
  stats: { hp: number; atk: number; def: number; spd: number }
  energyCost: number
  spdTarget: string
  mainStats: {
    body: string
    feet: string
    sphere: string
    rope: string
    substats: string
  }
  verdict: string
  about: string
  howTo: string
  skills: HsrSkill[]
  rotation: [string, string][]
  conePicks: HsrGearPick<HsrLightConeName>[]
  cavernPicks: HsrGearPick<HsrRelicName>[]
  planarPicks: HsrGearPick<HsrRelicName>[]
  eidolons: [string, string][]
  strengths: string[]
  weaknesses: string[]
  partners: HsrPairing[]
  avoid?: HsrPairing[]
}

export const CHARACTERS: HsrCharacter[] = [
  {
    slug: 'acheron',
    name: 'Acheron',
    epithet: 'Emissária da Inexistência',
    rarity: 5,
    element: 'Raio',
    path: 'Inexistência',
    archetype: 'Debuff / Acheron',
    spRole: 'Consumidor (-SP)',
    faction: 'Vigilantes da Galáxia / Emissária',
    stats: { hp: 1125, atk: 698, def: 436, spd: 101 },
    energyCost: 0,
    spdTarget: '101 (Bota de ATQ% com suportes de 160+ VEL) ou 134 VEL',
    mainStats: {
      body: 'Taxa Crítica ou Dano Crítico',
      feet: 'ATQ% (padrão) ou Velocidade (com Sunday -1 VEL)',
      sphere: 'Bônus de Dano Raio% ou ATQ%',
      rope: 'ATQ% (nunca Regeneração de Energia!)',
      substats: 'Taxa Crít. (buscar 80–95% em combate) > Dano Crít. > ATQ%',
    },
    verdict:
      'Uma força da natureza em área que ignora completamente Energia comum: sua Perícia Suprema é carregada por 9 acúmulos de Sonho Retalhado gerados toda vez que qualquer aliado aplica uma penalidade (debuff) nos inimigos — e ignora o Tipo de Fraqueza de qualquer chefe!',
    about:
      'Uma andarilha silenciosa que carrega uma longa lâmina embainhada e trilha a sombra da Inexistência. Sua Técnica elimina inimigos comuns do mapa instantaneamente sem nem iniciar combate.',
    howTo:
      'Em E0, leve obrigatoriamente **2 outros personagens de Inexistência** (como Pela + Cisne Negro/Kafka) para ativar o multiplicador independente de `160%` do Traço "O Abismo". Deixe os suportes ultrarrápidos (160+ VEL) aplicando penalidades para empilhar 9 cargas de Sonho Retalhado e solte a Perícia Suprema com `-20%` de RES em todos os alvos.',
    skills: [
      { kind: 'basic', name: 'Murchar Trilateral', text: 'Golpe simples de Dano Raio em alvo único.' },
      { kind: 'skill', name: 'Octoflash', text: 'Causa Dano Raio em explosão (3 alvos), ganha 1 carga de Sonho Retalhado (2 cargas com seu Cone de Luz assinatura!) e aplica 1 marca de Nó Carmesim no alvo principal.' },
      { kind: 'ultimate', name: 'Sonho Retalhado Chora em Vermelho', text: 'Consome 9 cargas de Sonho Retalhado (zero Energia!). Desfere 3 cortes de Lâmina da Chuva (consumindo até 3 Nós Carmesim por corte) + 1 golpe final em todos os inimigos, ignorando Tipos de Fraqueza para drenar Tenacidade e reduzindo em -20% todas as RES Elementais dos inimigos durante a Suprema!' },
      { kind: 'talent', name: 'Folhas de Outono, Chamas do Vazio', text: 'Sempre que qualquer unidade aplica uma penalidade a um inimigo durante uma ação, Acheron ganha 1 carga de Sonho Retalhado e marca o inimigo com 1 Nó Carmesim (até 9 cargas + 3 reservas em espera). Seu Traço A4 multiplica todo o dano em 115% / 160% com 1 / 2 outros aliados de Inexistência!' },
      { kind: 'technique', name: 'Ascensão Quadrivalente', text: 'Elimina instantaneamente inimigos comuns fora de chefes no mapa sem entrar em combate (poupando minutos no Universo Simulado!).' },
    ],
    rotation: [
      ['Monte 2 aliados de Inexistência em E0 (ex.: Pela + Cisne Negro) ou 1 aliado em E2 (Sunday/Robin)', 'Destrava o multiplicador independente de 1,60× do Traço O Abismo'],
      ['Aplique penalidades a cada turno dos suportes (Pela com Gotas de Suor, Aventurine com Tendência/Assinatura)', 'Cada ação que inflige debuff adiciona +1 carga de Sonho Retalhado'],
      ['Use sempre a Perícia (E) de Acheron no turno dela', 'Gera 1 carga base + 1 carga extra com Ao Longo da Margem Transitória'],
      ['Espere a Redução de DEF de Pela estar ativa antes de apertar a Suprema', 'Como Acheron acumula até 3 cargas reservas (9 + 3), você nunca perde cargas por aguardar o debuff certo'],
      ['Mire os 3 cortes da Suprema no chefe com mais marcas de Nó Carmesim', 'Maximiza a explosão em área de cada corte antes do golpe final'],
    ],
    conePicks: [
      { name: 'Ao Longo da Margem Transitória', best: true, why: 'Um dos maiores saltos de assinatura do jogo: dobra a geração de cargas na Perícia de Acheron (de 1 para 2 por turno) + 36% Dano Crítico e +48% Dano na Suprema.' },
      { name: 'Boa Noite e Durma Bem', why: 'Melhor opção 4★ (S5): como o time de Acheron mantém 3+ penalidades permanentes, entrega +72% de Bônus de Dano constante.' },
    ],
    cavernPicks: [
      { name: 'Mergulhadora Pioneira de Águas Mortas', best: true, why: '+12% Dano, +8% Taxa Crítica e +24% Dano Crítico constantes sobre alvos cheios de penalidades.' },
    ],
    planarPicks: [
      { name: 'Izumo Gensei e Reino Divino de Takama', best: true, why: '+12% ATQ e +12% Taxa Crítica permanentes, já que Acheron sempre leva pelo menos 1 aliado de Inexistência.' },
      { name: 'Salsotto Inerte', why: 'Alternativa sólida (+8% Taxa Crítica e +15% Dano na Suprema) se tiver substats muito superiores.' },
    ],
    eidolons: [
      ['E1 · Verdade do Céu Silencioso', '+18% de Taxa Crítica contra inimigos sob penalidades (facilita atingir 100% de Taxa Crítica com Corpo de Dano Crítico!).'],
      ['E2 · Trovão Mudo em Tempestade Calma', 'Reduz a exigência de Inexistência do Traço O Abismo de 2 para apenas 1 aliado (liberando Sunday ou Robin!) e ganha +1 carga de Sonho Retalhado no início do turno de Acheron.'],
      ['E3 · Mordida do Frio Imortal', 'Nível da Perícia Suprema +2 e Ataque Básico +1.'],
      ['E4 · Chama Espelhada na Alma', 'Inimigos entram em combate marcados com Vulnerabilidade de Perícia Suprema (+8% de dano recebido por Supremas).'],
      ['E5 · Almas Destroçadas em Terras Dispersas', 'Nível da Perícia +2 e Talento +2.'],
      ['E6 · Dia do Juízo, Libertação', '+20% de Penetração de RES na Suprema; Ataque Básico e Perícia também passam a contar como Dano de Perícia Suprema e ignoram Fraqueza!'],
    ],
    strengths: [
      'A Suprema ignora o Tipo de Fraqueza de qualquer chefe e corta -20% de todas as Resistências durante a animação',
      'Corda de ATQ% (nunca precisa de Regeneração de Energia) e Técnica que pula lutas comuns instantaneamente',
    ],
    weaknesses: [
      'Em E0, exige rigorosamente 2 outros aliados de Inexistência no quarteto para não perder o multiplicador de 160%',
    ],
    partners: [
      { slug: 'pela', why: 'A melhor parceira 4★ de Acheron: aplica -40% DEF em área na Suprema e gera debuff até no Ataque Básico com Gotas de Suor.' },
      { slug: 'aventurine', why: 'Aplica debuff na Suprema, no Ataque Extra (com assinatura) ou ao ser golpeado (com Tendência do Mercado Universal).' },
      { slug: 'gallagher', why: 'Sua Suprema + Básico Aprimorado aplicam 2 debuffs em sequência enquanto gera montanhas de SP.' },
      { slug: 'black-swan', why: 'Preenche o 2º espaço de Inexistência aplicando Arcana automaticamente quando novos inimigos nascem e reduzindo DEF na Perícia.' },
    ],
  },
  {
    slug: 'firefly',
    name: 'Vaga-lume',
    epithet: 'Caçadora de Stellaron · SAM',
    rarity: 5,
    element: 'Fogo',
    path: 'Destruição',
    archetype: 'Super Quebra',
    spRole: 'Consumidor (-SP)',
    faction: 'Caçadores de Stellaron',
    stats: { hp: 815, atk: 524, def: 776, spd: 104 },
    energyCost: 240,
    spdTarget: '154+ VEL fora de combate (140+ com Ruan Mei) para agir 4× dentro da Combustão Completa!',
    mainStats: {
      body: 'ATQ%',
      feet: 'Velocidade',
      sphere: 'ATQ% (Dano Fogo% NÃO aumenta Super Quebra!)',
      rope: 'Efeito de Quebra%',
      substats: 'Efeito de Quebra (meta 360%+ em combate) > Velocidade > ATQ% (0% Crítico!)',
    },
    verdict:
      'A rainha absoluta da Super Quebra: implanta Fraqueza a Fogo em qualquer inimigo do jogo com sua Perícia Aprimorada, converte excesso de ATQ em Efeito de Quebra e age a mais de 210 de Velocidade dentro da armadura SAM.',
    about:
      'Nascida como arma da Cavalaria de Ferro de Glamoth e membro dos Caçadores de Stellaron. Em combate, ativa o modo Combustão Completa de SAM para derreter barras de Tenacidade e disparar explosões massivas de Super Quebra.',
    howTo:
      'Use a Perícia (E) no 1º turno (recupera 60% dos 240 de Energia e adianta a ação!), ative imediatamente a Perícia Suprema para entrar em Combustão Completa (+60 VEL, +50% Eficiência de Quebra e +20% Dano de Quebra recebido pelos inimigos) e dispare 4 Perícias Aprimoradas seguidas que implantam Fraqueza a Fogo e ativam Super Quebra em 3 alvos!',
    skills: [
      { kind: 'basic', name: 'Ordem: Propulsão Fulgurante', text: 'Na Combustão Completa, o Básico Aprimorado recupera 20% de Vida e causa dano Fogo de alvo único (use apenas se ficar sem Pontos de Perícia).' },
      { kind: 'skill', name: 'Ordem: Bombardeio Aéreo / Supernova Sobrecarga', text: 'Fora da Suprema: consome 40% de Vida para regenerar 60% de Energia (144!) e adiantar a próxima ação em 25%. Em Combustão Completa: cura 25% de Vida, **implanta Fraqueza a Fogo por 2 turnos no alvo principal**, quebra 30/15 de Tenacidade em 3 alvos e escala diretamente com Efeito de Quebra!' },
      { kind: 'ultimate', name: 'Vaga-lume Tipo-IV: Combustão Completa', text: 'Adianta a ação de Vaga-lume em 100%, ganha +60 de Velocidade, +50% de Eficiência de Quebra de Fraqueza e faz os inimigos sofrerem +20% de Dano de Quebra por todo o cronômetro de 70 VEL na barra de ação!' },
      { kind: 'talent', name: 'Núcleo Flamejante da Crisálida', text: 'Reduz o dano recebido em até -40% conforme a Vida cai e dá +30% de Resistência a Efeitos. Seus Traços convertem cada 10 de ATQ acima de 1.800 em +0,8% de Efeito de Quebra e ativam **Super Quebra nativa de 35% / 50%** ao atingir 200% / 360% de Efeito de Quebra!' },
      { kind: 'technique', name: 'Δ-Ordem: Incineração Meteórica', text: 'Salta no ar e despenca no início da batalha implantando **Fraqueza a Fogo em TODOS os inimigos por 2 turnos** em cada onda!' },
    ],
    rotation: [
      ['Abra a luta com a Técnica de Vaga-lume', 'Implanta Fraqueza a Fogo em todos os inimigos desde o segundo zero'],
      ['No 1º turno, use a Perícia (E) para encher os 240 de Energia imediatamente', 'O Traço garante 50% de Energia no início, e 1 Perícia completa os 100%'],
      ['Ative a Perícia Suprema (Q) para entrar em Combustão Completa (+60 VEL)', 'Sua ação é adiantada em 100% na hora!'],
      ['Com 154 VEL fora de combate (ou 140 + Ruan Mei), execute 4 Perícias Aprimoradas dentro da mesma Suprema', 'Atinge 210+ VEL efetivos, garantindo 4 ações antes do cronômetro de 70 VEL expirar'],
      ['Combine com Ruan Mei (+50% Eficiência de Quebra) e Gallagher/Lingsha para quebrar chefes em 1 turno', 'Todo golpe sobre o inimigo quebrado dispara Super Quebra tripla!'],
    ],
    conePicks: [
      { name: 'Onde os Sonhos Devem Repousar', best: true, why: '+60% Efeito de Quebra, +24% Vulnerabilidade de Quebra e -20% Velocidade no inimigo (mantém o chefe quebrado por mais tempo!).' },
      { name: 'Na Queda de um Aeon', why: 'Cone 5★ 100% gratuito da Loja da Herta (S5): os +64% de ATQ se convertem automaticamente em ~60% de Efeito de Quebra pelo Traço de Vaga-lume!' },
    ],
    cavernPicks: [
      { name: 'Cavalaria de Ferro Contra a Praga', best: true, why: 'Feito sob medida: +16% Efeito de Quebra e faz a Super Quebra ignorar 25% da DEF dos inimigos (acima de 250% de Efeito de Quebra).' },
    ],
    planarPicks: [
      { name: 'Forja da Lanterna Kalpagni', best: true, why: '+6% Velocidade e +40% Efeito de Quebra garantido em 100% das lutas porque Vaga-lume implanta Fraqueza a Fogo!' },
    ],
    eidolons: [
      ['E1 · Em Pousada Carmesim Eu Repouso', 'A Perícia Aprimorada ignora 15% da DEF e **não consome Pontos de Perícia** (transformando Vaga-lume em 100% SP-Neutra!).'],
      ['E2 · Do Céu Destroçado Eu Caio', 'Quando a Perícia/Básico Aprimorado quebra ou derrota um inimigo, Vaga-lume ganha imediatamente **1 Turno Extra gratuito** (recarga de 1 turno)!'],
      ['E3 · Entre Estrelas Silenciosas Eu Adormeço', 'Nível da Perícia +2 e Ataque Básico +1.'],
      ['E4 · Sobre a Chama Iluminada Eu Contemplo', 'Durante a Combustão Completa, ganha +50% de Resistência a Efeitos (quase imune a controle de grupo).'],
      ['E5 · Da Noite Sem Sonhos Eu Brilho', 'Nível da Perícia Suprema +2 e Talento +2.'],
      ['E6 · No Amanhã Florescido Eu Desperto', '+20% de Penetração de RES Fogo e mais +50% de Eficiência de Quebra de Fraqueza durante a Combustão Completa!'],
    ],
    strengths: [
      'Implanta Fraqueza a Fogo em qualquer inimigo: funciona contra chefes de todos os elementos',
      'Ignora completamente Taxa Crítica e Dano Crítico — muito mais fácil e rápido de montar relíquias!',
      'Na Queda de um Aeon (S5 gratuito) entrega quase 90% do desempenho da assinatura',
    ],
    weaknesses: [
      'Em E0 consome bastante SP (exige Gallagher ou Lingsha bem gerenciados) e sofre contra chefes que trancam a própria barra de Tenacidade',
    ],
    partners: [
      { slug: 'ruan-mei', why: 'Insubstituível: +50% Eficiência de Quebra (somando 100% com a Suprema de Vaga-lume!), +25% Penetração de RES, +10% VEL e atraso extra na recuperação do chefe.' },
      { slug: 'lingsha', why: 'Cura em área, limpa debuffs e derrete a Tenacidade Fogo de todos os 5 inimigos junto a Vaga-lume.' },
      { slug: 'gallagher', why: 'O melhor 4★ parceiro: gera toneladas de SP, quebra Tenacidade Fogo pesado e aplica +13% de Dano de Quebra recebido.' },
    ],
  },
  {
    slug: 'feixiao',
    name: 'Feixiao',
    epithet: 'General da Garra de Merlin',
    rarity: 5,
    element: 'Vento',
    path: 'Caça',
    archetype: 'Ataque Extra (FuA)',
    spRole: 'Consumidor (-SP)',
    faction: 'Xianzhou Yaoqing',
    stats: { hp: 1048, atk: 602, def: 388, spd: 112 },
    energyCost: 0,
    spdTarget: '134+ VEL (base altíssima de 112 VEL!)',
    mainStats: {
      body: 'Taxa Crítica (priorize 90–100% Taxa porque ela já ganha +36% a +100% Dano Crítico de buffs!)',
      feet: 'Velocidade (ou ATQ% se já passar de 134 VEL)',
      sphere: 'Bônus de Dano Vento%',
      rope: 'ATQ%',
      substats: 'Taxa Crít. (até 95–100%) > Dano Crít. > Velocidade > ATQ%',
    },
    verdict:
      'A apex predator de alvo único e motor dos times de Ataque Extra (FuA): sua Perícia Suprema não usa Energia — cada 2 ataques de qualquer aliado carregam 1 Aureus Voador (até 12 guardados!), permitindo encadear rajadas nucleares que ignoram o Tipo de Fraqueza do chefe!',
    about:
      'General Árbitra do Xianzhou Yaoqing, conhecida como a General Despreocupada. Luta em sincronia frenética com colegas de Ataque Extra para inundar a barra de ação com contra-ataques e golpes coordenados.',
    howTo:
      'Monte um quarteto de Ataques Extras rápidos (Robin + Aventurine + 7 de Março Caça ou Moze). A cada turno de Feixiao use a Perícia (E) para disparar seu próprio Ataque Extra + buff de +48% ATQ, e acumule de 6 a 12 cargas de Aureus Voador para descarregar a Perícia Suprema dentro do Concerto de Robin!',
    skills: [
      { kind: 'basic', name: 'Boltsunder', text: 'Golpe simples de Dano Vento.' },
      { kind: 'skill', name: 'Machado de Guerra', text: 'Causa Dano Vento em alvo único e dispara imediatamente o Ataque Extra do Talento (gerando 1 carga inteira de Aureus Voador + buff de +48% de ATQ por 3 turnos!).' },
      { kind: 'ultimate', name: 'Terras Rasgadas', text: 'Consome 6 cargas de Aureus Voador (pode guardar até 12!). Desfere 6 golpes velozes + 1 golpe final de multiplicador colossal em alvo único, **ignorando o Tipo de Fraqueza** com +100% de Eficiência de Quebra contra inimigos não quebrados (conta como Dano de Ataque Extra!).' },
      { kind: 'talent', name: 'Caça Relâmpago', text: 'A cada 2 ataques realizados por qualquer aliado, Feixiao ganha 1 carga de Aureus Voador. Além disso, 1 vez por turno de Feixiao, quando outro aliado ataca um inimigo, Feixiao desfere imediatamente um Ataque Extra no alvo e ganha +60% de Dano causado por 2 turnos!' },
      { kind: 'technique', name: 'Nascida na Tempestade', text: 'Corre em um redemoinho atraindo todos os inimigos do mapa por 20 s; ao iniciar combate, causa dano garantido de Crítico em todas as ondas!' },
    ],
    rotation: [
      ['Ative a Perícia e o Concerto (Suprema) de Robin assim que disponível', 'O Concerto soma +1.200 ATQ e dano adicional de Robin em cada um dos múltiplos ataques do quarteto'],
      ['Marque o chefe com Moze (Presa) ou escolha Feixiao como Mestra de 7 de Março Caça', 'Gera dezenas de ataques extras gratuitos que alimentam Aureus Voador a cada 2 acertos'],
      ['No turno de Feixiao, use sempre a Perícia (E)', 'Dispara o Ataque Extra imediato e renova o Traço de +48% ATQ'],
      ['Descarregue a Suprema (6 cargas) sempre durante o Concerto de Robin e após o 1º Ataque Extra de Feixiao', 'Ativa o bônus de +36% Dano de Suprema do conjunto O Valente de Voo Rasante e os +25% Dano Crít. de Duran'],
      ['Como Feixiao guarda até 12 cargas, espere o momento certo para não desperdiçar dano em um inimigo com 5% de Vida', 'Zero desperdício de energia entre ondas da Memória do Caos'],
    ],
    conePicks: [
      { name: 'Eu Me Aventuro para Caçar', best: true, why: '+15% Taxa Crítica e faz a Perícia Suprema ignorar 54% da DEF do chefe!' },
      { name: 'Percorrendo o Mar Estelar', why: 'Cone 5★ 100% gratuito da Loja da Herta (S5): +16% a +32% de Taxa Crítica e +40% ATQ.' },
    ],
    cavernPicks: [
      { name: 'O Valente de Voo Rasante', best: true, why: '+12% ATQ, +6% Taxa Crítica e +36% de Dano na Perícia Suprema (100% ativo porque Feixiao usa Ataque Extra todo turno!).' },
      { name: 'Águia da Linha do Crepúsculo', why: 'Opção avançada de speedrun (0-ciclos): o avanço de 25% de ação após cada Suprema permite encaixar uma ação extra dentro do Concerto de Robin.' },
    ],
    planarPicks: [
      { name: 'Duran, Dinastia dos Lobos Errantes', best: true, why: 'No time de Ataque Extra, alcança 5 acúmulos no 1º turno para +25% Dano de Ataque Extra (incluindo a Suprema!) e +25% Dano Crítico.' },
      { name: 'Izumo Gensei e Reino Divino de Takama', why: '+12% ATQ e +12% Taxa Crítica quando pareada com 7 de Março Caça ou Moze (outro personagem de Caça!).' },
    ],
    eidolons: [
      ['E1 · Acalmar os Céus', 'Cada golpe da Perícia Suprema ganha +10% de multiplicador cumulativo (até +50% no 6º golpe, ~31% de aumento médio na Suprema!).'],
      ['E2 · Almejar a Lua', 'Ataques Extras dos aliados passam a gerar 1 carga inteira de Aureus Voador a cada 1 ataque (em vez de 2!), quase dobrando a frequência de Supremas!'],
      ['E3 · Pressagiar a Estrela', 'Nível da Perícia Suprema +2 e Ataque Básico +1.'],
      ['E4 · Ouvir a Tempestade', 'O Ataque Extra do Talento dobra a redução de Tenacidade (+100%) e aumenta a Velocidade de Feixiao em +8% por 2 turnos.'],
      ['E5 · Ascender aos Céus', 'Nível da Perícia +2 e Talento +2.'],
      ['E6 · Voltar para Casa', '+20% de Penetração de RES na Suprema, e o Ataque Extra do Talento também conta como Dano de Perícia Suprema com +140% de multiplicador!'],
    ],
    strengths: [
      'A maior pressão de alvo único do jogo; ignora Fraqueza na Suprema e pode guardar até 2 Supremas inteiras (12 cargas)',
      'Excelente com parceiros 100% gratuitos (7 de Março Caça E6 + Moze + Percorrendo o Mar Estelar S5)',
    ],
    weaknesses: [
      'Foco estritamente de alvo único (em Pura Ficção, depende de parceiros de área como Herta ou Aventurine)',
    ],
    partners: [
      { slug: 'robin', why: 'A dupla mais sinérgica do arquétipo FuA: Feixiao enche a Energia de Robin com ataques constantes e Robin multiplica todos os golpes de Feixiao.' },
      { slug: 'aventurine', why: 'Seus Ataques Extras de 7 fichas geram cargas de Aureus Voador sem gastar SP e protegem o time com escudos impenetráveis.' },
      { slug: 'march-7th-hunt', why: 'Parceira 100% gratuita (E6): dá +10% VEL e +60% Dano Crítico para Feixiao e dispara ataques extras de graça!' },
      { slug: 'moze', why: 'Aplica +25% de Vulnerabilidade a Ataques Extras no chefe e dispara golpes fora de campo a cada 3 ataques do time.' },
    ],
  },
  {
    slug: 'castorice',
    name: 'Castorice',
    epithet: 'Serva da Morte de Amphoreus',
    rarity: 5,
    element: 'Quântico',
    path: 'Recordação',
    archetype: 'Hypercarry / Invocação',
    spRole: 'Neutro (0 SP)',
    faction: 'Herdeiros de Chrysos · Amphoreus',
    stats: { hp: 1630, atk: 524, def: 485, spd: 95 },
    energyCost: 0,
    spdTarget: 'ABAIXO de 95 VEL fora de combate (exatamente 95 base → cai para 87 com Poetisa = +32% Taxa Crítica!)',
    mainStats: {
      body: 'Dano Crítico (ou Taxa Crítica se abaixo de 58% fora de combate)',
      feet: 'Vida% (nunca Bota de Velocidade com Poetisa do Colapso do Luto!)',
      sphere: 'Vida% ou Bônus de Dano Quântico%',
      rope: 'Vida%',
      substats: 'Dano Crít. > Taxa Crít. (teto 58% fora de combate com Poetisa + Sunday!) > Vida% (EVITE substats de Velocidade!)',
    },
    verdict:
      'O emblema do Caminho da Recordação: converte toda Vida perdida e curada pelo esquadrão em carga para invocar seu Memosprite Dragão Infernal (Pollux), que varre o campo inteiro com baforadas Quânticas de escala 100% em Vida Máxima — sem gastar 1 único Ponto de Perícia!',
    about:
      'Herdeira de Chrysos em busca da Chama Central da Morte em Amphoreus. Seu kit de Vida Máxima manipula o HP de todo o time para alimentar o Dragão Infernal e ainda traz uma passiva global que salva um aliado de dano letal uma vez por batalha.',
    howTo:
      'Monte Castorice **lenta (< 95 VEL antes da luta)** com 4 peças de `Poetisa do Colapso do Luto` (+32% Taxa Crítica grátis!) e 2 peças de `Coleção Serena do Domínio dos Ossos` (+28% Dano Crítico). Use sua Perícia (drena Vida da equipe sem gastar SP!) + curandeiros de alto volume (Gallagher ou Lingsha) para encher 100% de Novo Broto, invocar o Dragão Infernal e alternar baforadas Quânticas e detonações explosivas.',
    skills: [
      { kind: 'basic', name: 'Lamento da Ondulação do Mar Morto', text: 'Golpe simples de Dano Quântico escalado pela Vida Máxima de Castorice.' },
      { kind: 'skill', name: 'Silêncio, a Carícia da Borboleta', text: 'Não consome Pontos de Perícia! Drena 30% da Vida atual de todos os aliados para causar dano Quântico em explosão (3 alvos) baseado na Vida Máxima e acelerar a carga de Novo Broto. Quando o Dragão está em campo, vira Ataque Conjunto com o Memosprite!' },
      { kind: 'ultimate', name: 'Rugido da Perdição, Sino do Renascimento', text: 'Carregada por Novo Broto (100% via perda de Vida e cura de toda a equipe). Invoca o Memosprite **Dragão Infernal (Pollux)** na barra de ação com 165 VEL, cria um Território que reduz em -20% todas as RES Elementais dos inimigos e avança o Dragão imediatamente!' },
      { kind: 'talent', name: 'Desolação Através das Palmas', text: 'Cada ponto de Vida perdida ou curada na equipe carrega Novo Broto e aumenta o Dano de Castorice e do Dragão em até +60%. O Dragão absorve dano fatal pelos aliados enquanto estiver em campo e explode em 6 projéteis Quânticos em área ao drenar sua própria barra de Vida!' },
      { kind: 'technique', name: 'Lamento, Precursor da Morte', text: 'Entra em batalha invocando o Dragão Infernal diretamente com dano Quântico em área e drenando Vida para já iniciar a rotação aquecida.' },
    ],
    rotation: [
      ['Não coloque nenhum substat ou Bota de Velocidade em Castorice!', 'Sua base de 95 VEL cai para ~87 VEL com Poetisa, garantindo +32% de Taxa Crítica para ela e para o Dragão'],
      ['Use a Perícia (E) de Castorice (custo 0 SP!) para drenar Vida de todos os aliados', 'Carrega massivamente Novo Broto e ativa os +60% de Dano do Talento'],
      ['Restaure a Vida de todo o esquadrão com Gallagher (Besotted!) ou Lingsha', 'Toda cura sobre os aliados também enche Novo Broto para o próximo Dragão!'],
      ['Ative a Perícia Suprema para invocar o Dragão Infernal e abrir o Território (-20% RES)', 'No turno do Dragão, consuma a barra dele em baforadas Quânticas em área até a detonação final'],
      ['Se usar Sunday, avance Castorice E o Dragão juntos (+20% Taxa Crít. e +80% Dano para Invocações!)', 'Com Poetisa (+32%) + Sunday (+20%), apenas 48% de Taxa Crítica na tela = 100% em batalha!'],
    ],
    conePicks: [
      { name: 'Tornar as Despedidas Mais Belas', best: true, why: '+30% Vida Máxima, ignora 30% da DEF para Castorice e para o Dragão e adianta a ação dela em +12% quando o Dragão explode.' },
      { name: 'Vitória em um Piscar de Olhos', why: 'Opção 4★ gratuita do Salão Esquecido (S5): +24% Dano Crítico e bônus de dano para a equipe.' },
    ],
    cavernPicks: [
      { name: 'Poetisa do Colapso do Luto', best: true, why: 'Entrega +10% Dano Quântico e +32% de Taxa Crítica simultâneos para Castorice e seu Memosprite desde o primeiro turno.' },
    ],
    planarPicks: [
      { name: 'Coleção Serena do Domínio dos Ossos', best: true, why: 'Castorice ultrapassa facilmente 8.000+ de Vida Máxima, ativando +12% Vida e +28% Dano Crítico para ela e o Dragão.' },
    ],
    eidolons: [
      ['E1 · Donzela da Neve Envolta na Memória', 'Quando a Vida do alvo está <= 80% / <= 50%, o dano das baforadas do Dragão Infernal sobe para 120% / 140% do valor original!'],
      ['E2 · Coroada em Asas e Flores', 'Ao invocar o Dragão, Castorice ganha 2 cargas que avançam sua ação em 100%, fortalecem o próximo Ataque Conjunto e geram +30% de Novo Broto grátis!'],
      ['E3 · Dança Piedosa do Peregrino', 'Nível da Perícia Suprema +2 e Ataque Básico +1.'],
      ['E4 · Descanso no Lamento do Pranto', 'Toda cura recebida por qualquer aliado em campo aumenta em +20%, acelerando ainda mais a recarga do Dragão.'],
      ['E5 · Profecia Adornada em Pergaminho Prateado', 'Nível da Perícia +2 e Talento +2.'],
      ['E6 · Esperando o Casulo Romper', '+20% de Penetração de RES Quântica, os golpes do Dragão passam a ignorar Tipos de Fraqueza e a explosão final ganha +3 projéteis extras!'],
    ],
    strengths: [
      'Custo ZERO de Pontos de Perícia: libera os suportes e o curandeiro para gastarem Perícias livremente',
      'Altíssima sobrevivência (8.000–10.000+ de Vida Máxima + o Dragão protege o esquadrão de golpes fatais)',
      'Domina os 3 modos endgame (Memória do Caos, Pura Ficção e Sombra Apocalíptica)',
    ],
    weaknesses: [
      'Não combina com escudeiros (como Aventurine), pois precisa drenar e curar Vida real para carregar o Dragão',
    ],
    partners: [
      { slug: 'gallagher', why: 'Cura absurda em área toda vez que o time e o Dragão atacam inimigos marcados por Besotted, carregando Novo Broto em velocidade recorde!' },
      { slug: 'lingsha', why: 'Cura em área contínua fora de turno via Fuyuan, mantendo toda a equipe cheia para a próxima drenagem.' },
      { slug: 'sunday', why: 'Avança Castorice e seu Memosprite juntos em 100%, concedendo +20% Taxa Crítica e +80% de Dano de Invocação.' },
      { slug: 'ruan-mei', why: 'Buff universal de +68% Dano e +25% Penetração de RES que beneficia Castorice e o Dragão mesmo fora de turno (sem desperdiçar ATQ!).' },
    ],
    avoid: [
      { slug: 'aventurine', why: 'Escudos impedem variações de Vida externa e Aventurine não tem cura para abastecer a barra de Novo Broto de Castorice.' },
    ],
  },
  {
    slug: 'the-herta',
    name: 'A Herta',
    epithet: 'Gênio nº 83 · Forma Verdadeira',
    rarity: 5,
    element: 'Gelo',
    path: 'Erudição',
    archetype: 'Hypercarry / Invocação',
    spRole: 'Consumidor (-SP)',
    faction: 'Sociedade de Gênios / Estação Espacial',
    stats: { hp: 1164, atk: 679, def: 485, spd: 99 },
    energyCost: 220,
    spdTarget: '134 VEL (ou 99 VEL com Bota de ATQ% se pareada com Sunday/Robin)',
    mainStats: {
      body: 'Taxa Crítica (busca 85–95% Taxa porque ela dá +80% Dano Crítico grátis para o time todo!)',
      feet: 'Velocidade ou ATQ%',
      sphere: 'Bônus de Dano Gelo%',
      rope: 'ATQ%',
      substats: 'Taxa Crít. > Dano Crít. > ATQ% > Velocidade',
    },
    verdict:
      'A soberana absoluta de dano em área (AoE) e explosão: quando acompanhada de apenas 1 outro personagem da Erudição (inclusive a Herta 4★ gratuita!), concede +80% de Dano Crítico ao time inteiro e acumula até 42 marcas de Interpretação para disparar Perícias Aprimoradas devastadoras!',
    about:
      'A verdadeira forma da Emissária da Erudição, membro nº 83 da Sociedade de Gênios e proprietária da Estação Espacial Herta.',
    howTo:
      'Leve obrigatoriamente **1 parceiro da Erudição** (Herta 4★ gratuita ou Serval com Set do Vento) para gerar Energia e marcas de Interpretação a cada golpe em área. Quando a Suprema de A Herta encher, ela **transfere os maiores acúmulos de Interpretação para o chefe central**, avança a própria ação em **100%** e libera a Perícia Aprimorada de 42 acúmulos!',
    skills: [
      { kind: 'basic', name: 'Você Entendeu?', text: 'Ataque simples de Dano Gelo.' },
      { kind: 'skill', name: 'Mente Aberta / Eu Tive Uma Ideia', text: 'Perícia normal: atinge em explosão expansiva (3 → 5 alvos) aplicando Interpretação. Perícia Aprimorada (após a Suprema): consome até 42 acúmulos de Interpretação no alvo principal para multiplicar o dano em mais de 670% no chefe + explosão em todos os 5 inimigos!' },
      { kind: 'ultimate', name: 'Eu Disse Que Era Magia', text: 'Reorganiza todas as marcas de Interpretação concentrando o maior número no Chefe/Elite, causa dano Gelo em todos os inimigos, ganha +80% de ATQ por 3 turnos, ganha 1 carga de Inspiração (Perícia Aprimorada) e **adianta a ação de A Herta em 100%**!' },
      { kind: 'talent', name: 'Passe Para Cá', text: 'Cada inimigo atingido por qualquer ataque de aliado gera 3 de Energia fixa para A Herta (mínimo 9 de Energia por ataque!) e acumula Interpretação. Se houver outro aliado da Erudição na equipe, **todos os aliados ganham +80% de Dano Crítico** e o multiplicador de Interpretação dobra!' },
      { kind: 'technique', name: 'Que Bela Visão', text: 'No início da luta dá +60% ATQ por 2 turnos; no Universo Simulado/Divergente, drena 99% da Vida de inimigos comuns e 30% da Vida de Chefes no começo do combate!' },
    ],
    rotation: [
      ['Sempre inclua 1 segundo personagem da Erudição (ex.: Herta 4★ gratuita)', 'Ativa os +80% de Dano Crítico para toda a equipe e multiplica a geração de Energia e Interpretação'],
      ['Atire em área com a bateria de Erudição e Lingsha/Aventurine', 'Cada ataque em 5 inimigos gera 15 de Energia fixa + 5 marcas de Interpretação para A Herta!'],
      ['No turno de A Herta, use a Perícia (E) para empilhar ainda mais marcas', 'A cada golpe o chefe sobe rapidamente para perto de 42 acúmulos'],
      ['Solte a Perícia Suprema (Q) para concentrar os 42 acúmulos no chefe e avançar A Herta em 100%', 'Zero perda de marcas mesmo quando os lacaios morrem'],
      ['Dispare imediatamente a Perícia Aprimorada sobre o alvo com 42 marcas!', 'Derrete tanto ondas de Pura Ficção quanto chefes da Memória do Caos'],
    ],
    conePicks: [
      { name: 'Em Direção ao Inalcançável', best: true, why: '+12% Taxa Crítica, +60% Dano na Perícia/Suprema e devolve +1 Ponto de Perícia a cada Suprema (resolvendo o consumo de SP da sequência Q → E Aprimorada!).' },
      { name: 'Cálculo Incessante', why: 'Cone 5★ 100% gratuito da Loja da Herta (S5): até +52% de ATQ e +16% de Velocidade em lutas com 3+ inimigos.' },
    ],
    cavernPicks: [
      { name: 'Erudita Perdida na Erudição', best: true, why: '+8% Taxa Crítica, +20% Dano na Perícia/Suprema e +45% de Dano total na Perícia Aprimorada logo após a Suprema!' },
    ],
    planarPicks: [
      { name: 'Izumo Gensei e Reino Divino de Takama', best: true, why: '+12% ATQ e +12% Taxa Crítica permanentes, já que A Herta sempre traz um 2º aliado da Erudição.' },
    ],
    eidolons: [
      ['E1 · Noite das Estrelas Cadentes', 'Ao calcular a Perícia Aprimorada, soma +50% das marcas dos inimigos adjacentes e, após disparar, mantém 15 marcas de Interpretação no alvo (em vez de resetar para 1!).'],
      ['E2 · Vento Através do Buraco da Fechadura', 'Ganha +1 carga extra de Perícia Aprimorada no início da luta e a cada Suprema (2 Perícias Aprimoradas seguidas!), e usar Perícia Aprimorada adianta a ação em +35%!'],
      ['E3 · Porta Para o Verão', 'Nível da Perícia +2 e Talento +2.'],
      ['E4 · A Décima Sexta Chave', '+12% de Velocidade para todos os personagens da Erudição na equipe.'],
      ['E5 · A Verdade Como Remédio Amargo', 'Nível da Perícia Suprema +2 e Ataque Básico +1.'],
      ['E6 · A Doce Tentação da Resposta', '+20% Penetração de RES Gelo e o multiplicador da Suprema aumenta em até +400% contra alvos únicos!'],
    ],
    strengths: [
      'Concede +80% de Dano Crítico grátis para toda a equipe (bufando inclusive sua parceira Herta 4★!)',
      'A melhor personagem do jogo em Pura Ficção e dominante também em Memória do Caos',
    ],
    weaknesses: [
      'Exige 1 segundo aliado da Erudição no quarteto e gosta de encontros com 3+ inimigos para carregar sua Suprema de 220 de Energia rapidamente',
    ],
    partners: [
      { slug: 'herta', why: 'A dupla das Hertas! Os giros "Kuru-kuru" da Herta 4★ gratuita enchem a Energia e as marcas de Interpretação de A Herta instantaneamente.' },
      { slug: 'sunday', why: 'Devolve 44 de Energia (20% de 220!) na Suprema, dá +20% Taxa Crítica e dobra os turnos de A Herta.' },
      { slug: 'robin', why: 'Buffa simultaneamente A Herta e a segunda Erudição com +1.200 ATQ e avanço de 100% do time todo.' },
      { slug: 'lingsha', why: 'A melhor sustentação para A Herta: o coelho Fuyuan atinge todos os 5 inimigos várias vezes por ciclo, gerando dezenas de pontos de Energia fixa!' },
    ],
  },
  {
    slug: 'sunday',
    name: 'Sunday',
    epithet: 'Peregrino das Asas Partidas',
    rarity: 5,
    element: 'Imaginário',
    path: 'Harmonia',
    archetype: 'Suporte / Sustentação',
    spRole: 'Gerador (+SP)',
    faction: 'Expresso Astral (Passageiro)',
    stats: { hp: 1242, atk: 640, def: 533, spd: 96 },
    energyCost: 130,
    spdTarget: '133,4 VEL (-1 VEL atrás do seu DPS de 135+ VEL) OU 160+ VEL (com DPS lento)',
    mainStats: {
      body: 'Dano Crítico',
      feet: 'Velocidade',
      sphere: 'Vida% ou DEF%',
      rope: 'Taxa de Regeneração de Energia%',
      substats: 'Velocidade (alinhada ao DPS!) > Dano Crítico (200%+) > Resistência a Efeitos (30% para Quilha)',
    },
    verdict:
      'O melhor suporte de alvo único e de Invocações/Memosprites de Honkai: Star Rail: adianta o DPS **e** sua Invocação em 100% simultaneamente, limpa penalidades, devolve 20% de Energia Máxima, entrega +20% de Taxa Crítica e +70–100% de Dano Crítico — sendo SP-Neutro (ou SP-Positivo com assinatura)!',
    about:
      'Antigo líder da Família Carvalho em Penacony, agora em jornada solitária de redenção pelo cosmos. Elevou todos os carregadores de Invocação e Recordação a outro patamar.',
    howTo:
      'Ajuste a Velocidade de Sunday para **1 ponto abaixo do seu DPS** (ex.: DPS a `135 VEL`, Sunday a `134 VEL`): assim seu DPS age → Sunday avança o DPS em 100% → DPS age de novo no mesmo instante! Sempre use a Perícia (E) no DPS (se o DPS tiver a aura Beatificado da Suprema, usar E devolve 1 SP, custando 0 SP!).',
    skills: [
      { kind: 'basic', name: 'Admoestação Brilhante', text: 'Golpe Imaginário simples (raramente usado; Sunday usa Perícia em 100% dos turnos!).' },
      { kind: 'skill', name: 'Bênção do Papel e Ritos', text: 'Limpa 1 penalidade do aliado escolhido, **adianta a ação dele E de sua Invocação/Memosprite em 100%**, e aumenta o Dano causado por eles em +30% (+80% total se o aliado tiver uma Invocação/Memosprite!) por 2 turnos. Se o aliado estiver sob Beatificado (Suprema), usar a Perícia **recupera +1 Ponto de Perícia**!' },
      { kind: 'ultimate', name: 'Ode da Carícia e Cicatriz', text: 'Regenera **20% da Energia Máxima (mínimo 40 de Energia!)** para 1 aliado e o marca com **Beatificado** por 3 turnos de Sunday, concedendo Dano Crítico igual a `30% do Dano Crítico de Sunday + 12%` (cerca de +75% a +90% de Dano Crítico!).' },
      { kind: 'talent', name: 'O Corpo Confessional', text: 'Ao usar a Perícia em um aliado, concede **+20% de Taxa Crítica por 3 turnos** para ele e sua Invocação!' },
      { kind: 'technique', name: 'Mistérios Gloriosos', text: 'Na primeira vez que Sunday usa uma habilidade em um aliado na batalha, o Dano desse aliado aumenta em mais +50% por 2 turnos!' },
    ],
    rotation: [
      ['Alinhe a Velocidade: DPS em 135+ VEL e Sunday em 134 VEL (ou Sunday a 160+ VEL para DPS lento como Castorice)', 'A sincronia "-1 VEL" dobra literalmente o número de turnos do seu Hypercarry!'],
      ['No 1º turno, Sunday já entra com +25 de Energia (Traço A4) → use E no DPS e ative imediatamente a Suprema (Q)', 'O DPS ganha Beatificado, +40+ Energia, +20% Taxa Crítica e +80% Dano Crítico logo no Ciclo 0'],
      ['Use a Perícia (E) de Sunday no DPS em TODOS os turnos seguintes', 'Enquanto Beatificado durar (3 turnos), a Perícia de Sunday devolve 1 SP (custo líquido 0 SP, ou +1 SP com o Cone assinatura!)'],
      ['Empilhe 2 cargas do conjunto Sacerdos (+36% Dano Crítico adicional!)', 'Com Sacerdos + Suprema, Sunday entrega mais de +110% de Dano Crítico para o carregador'],
      ['Renove a Suprema a cada 3 turnos (Corda de Regeneração + Lushaka fecham o ciclo perfeitamente)', 'Mantém 100% de cobertura de Beatificado na batalha inteira'],
    ],
    conePicks: [
      { name: 'Uma Ascensão Aterrada', best: true, why: 'Transforma Sunday em gerador líquido de SP (+1 SP a cada 2 turnos), garante Suprema de 3 turnos fixa e soma +45% de Bônus de Dano!' },
      { name: 'Dança! Dança! Dança!', why: 'Opção 4★ tática para adiantar a equipe inteira em +24% a cada Suprema.' },
    ],
    cavernPicks: [
      { name: 'Revivendo o Sofrimento de Sacerdos', best: true, why: '+6% Velocidade e +36% de Dano Crítico extras no DPS com 100% de presença.' },
    ],
    planarPicks: [
      { name: 'Lushaka, os Mares Submersos', best: true, why: '+5% Regeneração de Energia (para Suprema de 3 turnos garantida) e +12% ATQ para o DPS no slot 1!' },
      { name: 'Quilha Quebrada', why: 'Alternativa universal (+10% Dano Crítico para o time todo, incluindo DPS de Vida como Castorice!).' },
    ],
    eidolons: [
      ['E1 · Fim do Milênio Silencioso', 'Quando Sunday usa a Perícia, o aliado ignora **16% da DEF** e sua Invocação/Memosprite ignora **40% da DEF** por 2 turnos!'],
      ['E2 · Fé Que Supera a Degradação', 'Após o 1º uso da Suprema, regenera +2 SP imediatamente; o aliado sob Beatificado causa mais +30% de Dano!'],
      ['E3 · Ermida dos Espinhos', 'Nível da Perícia Suprema +2 e Ataque Básico +1.'],
      ['E4 · Prelúdio da Escultura', 'No início de cada turno, Sunday regenera +8 de Energia.'],
      ['E5 · Barco de Papel na Baía de Prata', 'Nível da Perícia +2 e Talento +2.'],
      ['E6 · Alvorada do Tumulto Estelar', 'Os +20% de Taxa Crítica do Talento passam a acumular até 3 vezes (+60% Taxa Crítica!), e qualquer Taxa Crítica acima de 100% vira **2% de Dano Crítico por 1% excedente**!'],
    ],
    strengths: [
      'A combinação de +20% Taxa Crít., +110% Dano Crít. (com Sacerdos), +20% Energia, Limpeza de debuff e Avanço de 100% do DPS + Invocação é incomparável',
      'Diferentemente de Bronya, não drena seus Pontos de Perícia e mantém buffs por 2–3 turnos (cobrindo Ataques Extras fora de turno!)',
    ],
    weaknesses: [
      'Buffa apenas 1 carregador por vez (em times de 2 DPS simultâneos, Robin ou Ruan Mei cobrem o quarteto inteiro)',
    ],
    partners: [
      { slug: 'castorice', why: 'Avança Castorice e o Dragão Infernal juntos com +80% Dano de Invocação e +20% Taxa Crítica.' },
      { slug: 'the-herta', why: 'Restaura 44 de Energia na Suprema de 220 de A Herta e dobra os disparos de Perícia.' },
      { slug: 'acheron', why: 'Em Acheron E2, a configuração "-1 VEL" dobra a geração de cargas de Sonho Retalhado.' },
    ],
  },
  {
    slug: 'robin',
    name: 'Robin',
    epithet: 'Cantora Haloviana de Penacony',
    rarity: 5,
    element: 'Físico',
    path: 'Harmonia',
    archetype: 'Suporte / Sustentação',
    spRole: 'Gerador (+SP)',
    faction: 'A Família · Penacony',
    stats: { hp: 1281, atk: 640, def: 485, spd: 102 },
    energyCost: 160,
    spdTarget: '120+ VEL (para ativar Vonwacq Vivaz e agir 1º na luta!)',
    mainStats: {
      body: 'ATQ%',
      feet: 'ATQ% (com ~120–125 VEL nos substats)',
      sphere: 'ATQ% (ou Bônus de Dano Físico%)',
      rope: 'Taxa de Regeneração de Energia% (obrigatória!)',
      substats: 'ATQ% (meta 4.000+ ATQ!) > Velocidade (até 121+) > Vida%/DEF%',
    },
    verdict:
      'A suporte que redefine o relógio da Memória do Caos: sua Perícia Suprema avança **todos os outros 3 aliados em 100% ao mesmo tempo** (um turno grátis para o time inteiro!), concede `+1.000 a +1.300 de ATQ` para todos e ainda dispara um golpe Físico Crítico garantido de Robin em **cada ataque** de qualquer aliado!',
    about:
      'Famosa cantora haloviana nascida em Penacony e irmã de Sunday. Sua melodia do estado Concerto transforma times de Ataque Extra e de alta frequência em máquinas de 0-ciclos.',
    howTo:
      'No 1º turno (agindo primeiro graças a `Vonwacq Vivaz` + Traço de +25% avanço inicial), use a Perícia (E) para dar +50% de Dano a todos por 3 turnos; espere os 3 colegas atacarem para encher os 160 de Energia e ative a Suprema (Q) **logo depois de os aliados agirem** para puxar os 3 instantaneamente para uma 2ª rodada completa dentro do mesmo Ciclo 0!',
    skills: [
      { kind: 'basic', name: 'Ruído Branco de Asas', text: 'Gera +1 SP e 20 de Energia enquanto a Perícia já está ativa.' },
      { kind: 'skill', name: 'Ária das Penas', text: 'Aumenta o Dano causado por TODOS os aliados em +50% por 3 turnos de Robin (como Robin não consome turnos enquanto canta o Concerto, 1 único E cobre quase a batalha inteira!).' },
      { kind: 'ultimate', name: 'Fuga de Mil Sons, Sinfonia Cósmica', text: 'Entra no estado **Concerto** (fixado a 90 VEL na barra de ação): **adianta em 100% a ação de todos os outros aliados imediatamente**, concede a todos um bônus de ATQ igual a `22,8% do ATQ de Robin + 200` (+1.150 a +1.350 ATQ!) e, **após cada ataque de aliado**, Robin dispara um Dano Físico Adicional com `100% Taxa Crítica` e `150% Dano Crítico` fixos!' },
      { kind: 'talent', name: 'Ressonância Tonal', text: 'Aumenta o Dano Crítico de todos os aliados em +20% (mais +25% extras para Ataques Extras via Traço A4 = **+45% Dano Crítico em FuA!**). Além disso, cada vez que um aliado ataca um inimigo, Robin regenera **+2 de Energia**!' },
      { kind: 'technique', name: 'Prelúdio da Embriaguez', text: 'Cria uma dimensão musical por 15 s; ao iniciar a luta, Robin recupera +5 de Energia no começo de cada onda.' },
    ],
    rotation: [
      ['Comece com 121+ VEL + Vonwacq Vivaz para Robin abrir o combate no 1º instante', 'Usa a Perícia (E) dando +50% de Dano para todo o time antes de qualquer aliado atacar'],
      ['Deixe os 3 colegas agirem e dispararem Ataques Extras (Feixiao, Aventurine, 7 de Março, Herta)', 'Cada acerto devolve +2 de Energia para Robin (e +16 de Energia via Troca Equivalente de Gallagher!)'],
      ['Ative o Concerto (Suprema) SOMENTE depois que seus aliados terminarem o turno atual', 'Puxar todos os 3 colegas de volta de 100 AV para 0 AV literalmente dobra as ações do Ciclo 0'],
      ['Enquanto Robin canta (cronômetro 90 VEL), todos os aliados atacam com +1.200 ATQ e dano extra Físico em todo golpe', 'Não se preocupe com a Perícia expirar: o tempo dela fica congelado durante a música'],
      ['Ao sair do Concerto, use Ataque Básico (+1 SP) ou Perícia se o buff acabou e recomece', 'Gera SP de sobra porque fica cantando sem gastar turnos'],
    ],
    conePicks: [
      { name: 'Noite Iluminada', best: true, why: 'Resolve os 160 de Energia com +15% de Regeneração extra, soma +48% ATQ para o Concerto e +24% de Dano para o time.' },
      { name: 'Para a Jornada do Amanhã', why: 'Cone 4★ gratuito (S5): +32% ATQ e +30% de Dano para os golpes adicionais do Concerto.' },
    ],
    cavernPicks: [
      { name: 'Mosqueteira do Trigo Selvagem', best: true, why: 'Use 2 peças de Mosqueteira (+12% ATQ) + 2 peças de Prisioneiro (+12% ATQ) para maximizar os 4.000+ de ATQ convertidos no Concerto!' },
      { name: 'Prisioneiro em Confinamento Profundo', why: 'Par de 2 peças (+12% ATQ) combinado com Mosqueteira.' },
    ],
    planarPicks: [
      { name: 'Vonwacq Vivaz', best: true, why: '+5% Regeneração de Energia e garante que Robin aja primeiro no turno 0 para ativar +50% de Dano antes do time inteiro.' },
      { name: 'Lushaka, os Mares Submersos', why: '+5% Regeneração de Energia e +12% ATQ extra para o Hypercarry no slot 1 (Feixiao, A Herta).' },
    ],
    eidolons: [
      ['E1 · Terra dos Sorrisos', 'Um dos melhores E1 de todo o jogo: enquanto o Concerto estiver ativo, **todos os aliados ganham +24% de Penetração de RES de Todos os Tipos**!'],
      ['E2 · Chá da Tarde para Dois', 'Durante o Concerto, a Velocidade de todos os aliados aumenta em +16% e o ganho de Energia do Talento sobe de +2 para +3 por ataque de aliado!'],
      ['E3 · Cordas Invertidas', 'Nível da Perícia +2 e Perícia Suprema +2.'],
      ['E4 · Chave da Gota de Chuva', 'Ao usar a Suprema, limpa todas as penalidades de controle de grupo do time e concede +50% de Resistência a Efeitos durante o Concerto.'],
      ['E5 · Lamento da Estrela Solitária', 'Nível do Ataque Básico +1 e Talento +2.'],
      ['E6 · Meia-Noite Sem Lua', 'O Dano Crítico dos golpes Físicos adicionais de Robin durante o Concerto dispara de 150% para **600% de Dano Crítico** (8 ativações por Suprema!).'],
    ],
    strengths: [
      'Avanço de 100% para TODOS os 3 colegas simultaneamente (nenhum outro personagem faz isso)',
      'Buffa 2 ou 3 atacantes ao mesmo tempo (perfeita para times de Ataque Extra, Dupla Erudição e DoT)',
    ],
    weaknesses: [
      'Custo alto de 160 de Energia exige aliados com alta frequência de ataques (FuA) ou Gallagher com Troca Equivalente para recarregar sem pausas',
    ],
    partners: [
      { slug: 'feixiao', why: 'A melhor combinação do jogo: cada ataque de Feixiao/Moze/7 de Março/Aventurine alimenta a Energia de Robin e dispara o golpe Físico do Concerto.' },
      { slug: 'aventurine', why: 'Gera Energia e dano extra de Robin com cada chuva de fichas em área.' },
      { slug: 'the-herta', why: 'Buffa simultaneamente A Herta e Herta 4★ e dobra os turnos da dupla.' },
      { slug: 'gallagher', why: 'Com o cone gratuito Troca Equivalente (S5) a 160 VEL, injeta +16 a +32 de Energia direto em Robin!' },
    ],
  },
  {
    slug: 'ruan-mei',
    name: 'Ruan Mei',
    epithet: 'Gênio nº 81 · Cultivo da Vida',
    rarity: 5,
    element: 'Gelo',
    path: 'Harmonia',
    archetype: 'Super Quebra',
    spRole: 'Gerador (+SP)',
    faction: 'Sociedade de Gênios',
    stats: { hp: 1087, atk: 660, def: 485, spd: 104 },
    energyCost: 130,
    spdTarget: '145–160 VEL (ou 121+ VEL lenta com Vonwacq para estender a Suprema)',
    mainStats: {
      body: 'Vida% ou DEF%',
      feet: 'Velocidade',
      sphere: 'Vida% ou DEF%',
      rope: 'Taxa de Regeneração de Energia%',
      substats: 'Efeito de Quebra (meta 160% fora de combate → 180% em batalha!) > Velocidade > Vida%/DEF%',
    },
    verdict:
      'O pilar universal de Super Quebra e o suporte mais versátil e SP-positivo do jogo: concede +50% de Eficiência de Quebra de Fraqueza, +68% de Dano, +25% de Penetração de RES de Todos os Tipos, +10% de Velocidade passiva para os aliados e impede que chefes quebrados se levantem no 1º turno!',
    about:
      'Membro nº 81 da Sociedade de Gênios e especialista em ciências biológicas. Com apenas 1 Perícia a cada 3 turnos (E → Básico → Básico), abastece toda a equipe com buffs permanentes.',
    howTo:
      'Alcance exatamente **160% de Efeito de Quebra fora de combate** (seu Traço soma +20% ao entrar em luta, batendo o teto de `180%` para o bônus completo de `+68% de Dano`!). Siga sempre a rotação `Perícia → Básico → Básico` para gerar `+1 SP líquido` a cada 3 turnos e manter o campo de Flores de Ameixa (+25% Penetração de RES) ativo.',
    skills: [
      { kind: 'basic', name: 'Agulha de Orquídea', text: 'Gera +1 SP e, com Memórias do Passado S5, regenera +28 de Energia para fechar a Suprema de 3 turnos!' },
      { kind: 'skill', name: 'Cordas Cantam em Giros Lentos', text: 'Por 3 turnos de Ruan Mei, TODOS os aliados ganham **+32% de Dano** (+36% extras pelo Traço = **+68% Dano!**) e **+50% de Eficiência de Quebra de Fraqueza** (quebra chefes 50% mais rápido e multiplica em +50% o dano de Super Quebra!).' },
      { kind: 'ultimate', name: 'Pétalas ao Vento, Repouso na Água', text: 'Abre uma zona por 2 turnos de Ruan Mei: todos os aliados ganham **+25% de Penetração de RES de Todos os Tipos** e aplicam Thanatoplum Rebloom nos inimigos — quando um inimigo quebrado tenta se recuperar, a flor explode atrasando sua ação novamente e causando Dano de Quebra Gelo extra!' },
      { kind: 'talent', name: 'Hélice Somatotípica', text: 'Aumenta passivamente a **Velocidade dos outros 3 aliados em +10%** (ajudando Vaga-lume a bater 154+ VEL sem esforço!) e, sempre que qualquer aliado quebra um inimigo, Ruan Mei causa 120% do próprio Dano de Quebra Gelo!' },
      { kind: 'technique', name: 'Serenata de Seda', text: 'Ativa automaticamente a Perícia de Ruan Mei no segundo 0 da batalha sem gastar Ponto de Perícia! No Universo Simulado, derrete instantaneamente a barra de Tenacidade dos chefes.' },
    ],
    rotation: [
      ['Use a Técnica antes de iniciar a luta', 'Começa a batalha com +68% Dano, +50% Eficiência de Quebra e +30 de Energia grátis!'],
      ['Com 160% de Efeito de Quebra fora de combate, o Traço eleva para 180% no turno 0', 'Atinge o limite máximo de +68% de Bônus de Dano'],
      ['Alterne rigorosamente: Perícia (1 turno) → Básico → Básico', 'Gera +1 SP líquido a cada 3 turnos e fecha a Suprema de 3 turnos com Corda de Regeneração + Memórias do Passado S5'],
      ['Ative a Perícia Suprema (Q) no turno de Ruan Mei (não antes!) para durar 2 turnos completos', 'Os +25% de Penetração de RES e o atraso duplo de quebra ficam ativos para toda a janela do DPS'],
      ['Aproveite os +10% de Velocidade passiva para reduzir a exigência de substats de Velocidade de todo o quarteto', 'Funciona em Super Quebra, DoT, Castorice e Hypercarry duplo!'],
    ],
    conePicks: [
      { name: 'Meu Passado no Espelho', best: true, why: '+60% Efeito de Quebra, +24% Dano para o time, +1 Ponto de Perícia na Suprema e +10 de Energia para todos a cada onda!' },
      { name: 'Memórias do Passado', why: 'No S5 (+56% Efeito de Quebra e +8 Energia por ataque), permite fechar a Suprema em 3 turnos exatos com 100% de consistência!' },
    ],
    cavernPicks: [
      { name: 'Mensageira Atravessando o Hackerspace', best: true, why: '+6% Velocidade (ou 2p Mensageira + 2p Cavalaria de Ferro para fechar 160% de Efeito de Quebra fácil).' },
      { name: 'Cavalaria de Ferro Contra a Praga', why: 'Peças de 2p (+16% Efeito de Quebra) caso falte Efeito de Quebra para atingir 160%.' },
    ],
    planarPicks: [
      { name: 'Vonwacq Vivaz', best: true, why: '+5% Regeneração de Energia (obrigatório para o ciclo de 3 turnos) e garante que Ruan Mei abra a luta primeiro.' },
      { name: 'Quilha Quebrada', why: 'Alternativa de +10% Dano Crítico para o time em equipes de Castorice ou Hypercarry.' },
    ],
    eidolons: [
      ['E1 · Bordado Neuronal', 'Enquanto o campo da Suprema estiver ativo, **todo o dano causado pelos aliados ignora 20% da DEF** dos inimigos!'],
      ['E2 · Passeio de Junco', 'Todos os aliados ganham +40% de ATQ contra inimigos com Fraqueza Quebrada.'],
      ['E3 · Pirueta de Esmeralda', 'Nível da Perícia Suprema +2 e Talento +2.'],
      ['E4 · Brilho no Espelho de Bronze', 'Quando um inimigo tem a Fraqueza Quebrada, Ruan Mei ganha +100% de Efeito de Quebra por 3 turnos.'],
      ['E5 · Grampo de Cabelo Preguiçoso', 'Nível da Perícia +2 e Ataque Básico +1.'],
      ['E6 · Leque de Seda Desdobrado', 'Estende o campo da Suprema em +1 turno (3 turnos = 100% de cobertura!) e soma +200% ao multiplicador de Quebra do Talento!'],
    ],
    strengths: [
      'Aumenta diretamente a Eficiência de Quebra em +50% (insubstituível em Super Quebra) e estende o tempo em que o chefe fica quebrado no chão',
      'Altamente SP-Positiva (+1 SP a cada 3 turnos) e cabe em literalmente qualquer arquétipo (Super Quebra, DoT, Castorice, Duplo DPS)',
    ],
    weaknesses: [
      'Sem Memórias do Passado S5 ou Meu Passado no Espelho, o campo da Suprema tem 1 turno de intervalo fora de cobertura',
    ],
    partners: [
      { slug: 'firefly', why: 'Pilar insubstituível: +50% Eficiência de Quebra, +10% VEL e atraso duplo para multiplicar a janela de Super Quebra.' },
      { slug: 'lingsha', why: 'Multiplica a quebra em área do coelho Fuyuan e da Suprema de Lingsha.' },
      { slug: 'kafka', why: 'Com Kafka + Cisne Negro, os +68% Dano, +25% Penetração de RES e +10% VEL buffam ambos os causadores de DoT simultaneamente.' },
      { slug: 'castorice', why: 'Diferentemente de buffers de ATQ, os buffs de Dano% e Penetração de RES de Ruan Mei valem 100% para Castorice e o Dragão Infernal.' },
    ],
  },
  {
    slug: 'aventurine',
    name: 'Aventurine',
    epithet: 'Um dos Dez Corações de Pedra',
    rarity: 5,
    element: 'Imaginário',
    path: 'Preservação',
    archetype: 'Ataque Extra (FuA)',
    spRole: 'Gerador (+SP)',
    faction: 'Corporação da Paz Interastral (IPC)',
    stats: { hp: 1203, atk: 446, def: 655, spd: 106 },
    energyCost: 110,
    spdTarget: '134+ VEL e 4.000+ DEF (teto do Traço de +48% Taxa Crítica!)',
    mainStats: {
      body: 'DEF% (ou Dano Crítico se já bater 4.000 DEF)',
      feet: 'Velocidade (ou DEF%)',
      sphere: 'DEF%',
      rope: 'DEF%',
      substats: 'DEF% (meta 4.000 DEF!) > Velocidade (134+) > Dano Crít. / Resistência a Efeitos',
    },
    verdict:
      'A muralha mais confortável e ofensiva de Honkai: Star Rail: empilha escudos impenetráveis que se renovam sozinhos toda vez que ele dispara sua chuva de fichas (Ataque Extra), concede +50% de Resistência a Efeitos para todo o esquadrão e gera Pontos de Perícia sem parar!',
    about:
      'Executivo sênior do Departamento de Investimento Estratégico da CPI e portador da Pedra Angular "Aventurina dos Estratagemas".',
    howTo:
      'Alcance **4.000 de DEF** (seu Traço converte isso em **`+48% de Taxa Crítica gratuita`**!). Em lutas normais, Aventurine quase nunca precisa gastar a Perícia (E): sua Técnica já inicia o combate com escudo completo, e cada 7 acúmulos de Aposta Cega (ganhos quando aliados protegidos sofrem dano ou lançam Ataques Extras!) disparam a chuva de 7 fichas que **renova o escudo de todo o time automaticamente**!',
    skills: [
      { kind: 'basic', name: 'Aposta Direta', text: 'Causa dano Imaginário escalado com DEF e gera +1 Ponto de Perícia (usado em 90%+ dos turnos!).' },
      { kind: 'skill', name: 'Pedra Angular da Prosperidade', text: 'Concede a todos os aliados um Escudo empilhável (até 200% do valor base!) baseado na DEF de Aventurine por 3 turnos.' },
      { kind: 'ultimate', name: 'Tubarão da Roleta', text: 'Ganha de 1 a 7 cargas de Aposta Cega, causa alto dano Imaginário em alvo único (escala com DEF) e aplica **Nervoso** por 3 turnos: o inimigo sofre **+15% de Dano Crítico** de todos os aliados (e conta como penalidade para Acheron!).' },
      { kind: 'talent', name: 'Acertar no Alvo Certo', text: 'Aliados sob escudo ganham **+50% de Resistência a Efeitos**! Sempre que um aliado protegido é atingido (ou usa Ataque Extra, até 3× por turno de Aventurine), ganha cargas de Aposta Cega. Com 7 cargas, Aventurine lança 7 fichas de Ataque Extra aleatórias (escalam com DEF) e **renova o Escudo de toda a equipe + escudo extra no aliado mais fraco**!' },
      { kind: 'technique', name: 'Vermelho ou Preto', text: 'Gira a roleta para conceder +24% / +36% / +60% de DEF para toda a equipe por 3 turnos; junto ao Traço A4, o time já começa a luta com Escudo completo!' },
    ],
    rotation: [
      ['Alcance 4.000 de DEF na tela de atributos', 'Garante escudos gigantescos e o teto de +48% de Taxa Crítica gratuita do Traço'],
      ['Posicione Aventurine no centro da equipe (slot 2 ou 3)', 'Quando inimigos usam ataques de Explosão (Blast) no meio, Aventurine ganha +2 cargas de Aposta Cega por golpe recebido!'],
      ['Use Ataque Básico na maioria dos turnos para gerar +1 SP constante', 'Os Ataques Extras de Feixiao/Robin/Herta e os ataques inimigos renovam o escudo sozinhos a cada 7 cargas'],
      ['Use a Perícia Suprema no chefe principal para aplicar Nervoso (+15% Dano Crítico recebido)', 'Também gera 1 a 7 cargas instantâneas de Aposta Cega para disparar a chuva de fichas'],
      ['Use a Perícia (E) apenas em emergências extremas contra chefes de dano explosivo fora de turno', 'Em times de Ataque Extra, o escudo nunca cai mesmo sem usar E uma única vez'],
    ],
    conePicks: [
      { name: 'Destino Inerentemente Injusto', best: true, why: '+40% DEF (bate 4.000 DEF com sobra!), +40% Dano Crítico e aplica +10% Vulnerabilidade em todo Ataque Extra (debuff constante para Acheron!).' },
      { name: 'Tendência do Mercado Universal', why: 'Em equipes de Acheron (quando não tem a assinatura), aplica Queimadura toda vez que um inimigo acerta Aventurine, gerando cargas extras de Suprema!' },
    ],
    cavernPicks: [
      { name: 'Cavaleiro do Palácio da Pureza', best: true, why: '+15% DEF e +20% de absorção em todos os escudos empilháveis.' },
      { name: 'Mergulhadora Pioneira de Águas Mortas', why: 'Opção híbrida de Sub-DPS caso já bata 4.000 DEF com facilidade.' },
    ],
    planarPicks: [
      { name: 'Quilha Quebrada', best: true, why: 'Com os +50% de Resistência a Efeitos do escudo, ativa automaticamente +10% de Dano Crítico para o time todo!' },
      { name: 'Duran, Dinastia dos Lobos Errantes', why: 'Em times de Feixiao + Robin, aumenta em +25% o dano da chuva de fichas e soma +25% Dano Crítico para Aventurine.' },
    ],
    eidolons: [
      ['E1 · Dilema do Prisioneiro', '+20% de Dano Crítico para todos os aliados sob escudo, e usar a Perícia Suprema também renova o Escudo completo da Perícia!'],
      ['E2 · Racionalidade Limitada', 'O Ataque Básico de Aventurine reduz todas as RES Elementais do alvo em -12% por 3 turnos (gera debuff para Acheron em todo turno!).'],
      ['E3 · Taxa Máxima', 'Nível da Perícia Suprema +2 e Ataque Básico +1.'],
      ['E4 · Paradoxo Inesperado', 'Antes do Ataque Extra, ganha +40% DEF por 2 turnos e a chuva de fichas sobe de 7 para 10 golpes!'],
      ['E5 · Aversão à Ambiguidade', 'Nível da Perícia +2 e Talento +2.'],
      ['E6 · Caça ao Cervo', '+50% de Dano para Aventurine por cada aliado protegido por escudo (até +150% de Dano próprio!).'],
    ],
    strengths: [
      'Totalmente SP-Positivo: renova o escudo do time inteiro fora de turno sem gastar Pontos de Perícia',
      '+50% de Resistência a Efeitos para toda a equipe (impede Congelamento, Prisão e Controle de Grupo)',
      'Sinergia perfeita com Feixiao, Robin, Acheron e A Herta',
    ],
    weaknesses: [
      'Não tem cura (incompatível com Castorice e contra mecânicas raras que drenam Vida ignorando escudos)',
    ],
    partners: [
      { slug: 'feixiao', why: 'As chuvas de fichas geram Aureus Voador de graça enquanto Feixiao e aliados carregam as 7 cargas de Aposta Cega de Aventurine.' },
      { slug: 'robin', why: 'Gera Energia contínua e dispara o dano adicional do Concerto de Robin com cada Ataque Extra.' },
      { slug: 'acheron', why: 'Aplica penalidade na Suprema + no Ataque Extra (assinatura) ou ao ser atingido (Tendência do Mercado Universal).' },
    ],
    avoid: [
      { slug: 'castorice', why: 'Castorice precisa drenar e curar Vida real para carregar o Dragão Infernal; escudos não abastecem Novo Broto.' },
    ],
  },
  {
    slug: 'lingsha',
    name: 'Lingsha',
    epithet: 'Mestra dos Caldeirões · Xianzhou Luofu',
    rarity: 5,
    element: 'Fogo',
    path: 'Abundância',
    archetype: 'Super Quebra',
    spRole: 'Neutro (0 SP)',
    faction: 'Comissão de Alquimia · Xianzhou Luofu',
    stats: { hp: 1358, atk: 679, def: 436, spd: 98 },
    energyCost: 110,
    spdTarget: '151–160 VEL (para agir rápido e adiantar Fuyuan)',
    mainStats: {
      body: 'Bônus de Cura Realizada%',
      feet: 'Velocidade',
      sphere: 'ATQ% (sua cura escala com ATQ!)',
      rope: 'Taxa de Regeneração de Energia% (para Suprema de 3 turnos) ou Efeito de Quebra%',
      substats: 'Velocidade (151+) > Efeito de Quebra (meta 200%+) > ATQ%',
    },
    verdict:
      'Muito mais do que uma curandeira: seu coelho de incenso Fuyuan age na barra de ação causando dano Fogo em **todos os 5 inimigos**, limpando 1 penalidade de **todo o esquadrão** e curando todos simultaneamente — sendo a melhor sustentação do jogo para Super Quebra (Vaga-lume), A Herta e Castorice!',
    about:
      'Mestra dos Caldeirões da Comissão de Alquimia do Xianzhou Luofu. Sua cura escala com ATQ e seu Traço converte até 200% de Efeito de Quebra em +50% ATQ e +20% Bônus de Cura.',
    howTo:
      'Invoque Fuyuan com a Perícia (E, +3 ações para Fuyuan e avanço de +20%) e alterne Básico → Perícia (ou Básico puro quando precisar economizar SP). Sempre que usar a Perícia Suprema (Q), ela cura todos, aplica **+25% de Dano de Quebra recebido** em todos os inimigos e **adianta Fuyuan em 100%** para uma dupla explosão Fogo em área!',
    skills: [
      { kind: 'basic', name: 'Incenso Votivo', text: 'Gera +1 SP e, graças ao Traço A2, regenera **+30 de Energia** (igual a uma Perícia!), fechando a Suprema em 3 turnos!' },
      { kind: 'skill', name: 'Fumaça e Esplendor', text: 'Causa dano Fogo em todos os inimigos, cura todos os aliados (escala com ATQ), dá +3 cargas para Fuyuan e adianta Fuyuan em +20%.' },
      { kind: 'ultimate', name: 'Névoa Gotejante', text: 'Aplica **Envolto em Névoa** em todos os inimigos por 2 turnos (**+25% de Dano de Quebra recebido!**), causa dano Fogo em área, cura todos os aliados e **adianta a ação de Fuyuan em 100%** imediatamente!' },
      { kind: 'talent', name: 'Dança da Fumaça, Retorno da Neblina', text: 'Invoca Fuyuan (90 VEL): no turno de Fuyuan, dispara um **Ataque Extra Fogo em TODOS os inimigos**, limpa 1 penalidade de **todos os 4 aliados** e cura o time inteiro! Se algum aliado cair abaixo de 60% de Vida, Fuyuan age fora de turno de graça para salvá-lo!' },
      { kind: 'technique', name: 'Brilho da Névoa', text: 'Inicia a batalha com Fuyuan já em campo e todos os inimigos marcados com +25% de Dano de Quebra recebido por 2 turnos!' },
    ],
    rotation: [
      ['Abra a luta com a Técnica de Lingsha', 'Fuyuan já nasce em campo e todos os inimigos começam com +25% Vulnerabilidade de Quebra'],
      ['Use Ataque Básico (+30 de Energia pelo Traço!) sempre que Fuyuan tiver 2+ cargas', 'Gera SP e fecha a Suprema em 3 turnos com Corda de Regeneração'],
      ['Use a Perícia (E) quando Fuyuan estiver com 1 carga ou quando precisar limpar debuffs rápido', 'Mantém Fuyuan sempre vivo em campo com 3 a 5 cargas'],
      ['Solte a Suprema (Q) logo APÓS Fuyuan agir para aproveitar o avanço de 100% ao máximo', 'Cria uma sequência tripla: Fuyuan → Suprema → Fuyuan (derrubando barras de Tenacidade Fogo inteiras!)'],
      ['Em times de Castorice ou A Herta, a cura e os ataques em 5 alvos de Fuyuan abastecem ambas as Supremas sem parar', 'Excelente em 3 arquétipos de topo ao mesmo tempo'],
    ],
    conePicks: [
      { name: 'Perfume Que Permanece Verdadeiro', best: true, why: '+60% Efeito de Quebra e aplica +18% de Vulnerabilidade de Dano universal em todos os inimigos após a Suprema!' },
      { name: 'O Que É Real?', why: 'Cone 4★ gratuito (S5): +48% de Efeito de Quebra (facilita atingir os 200% do Traço de conversão em ATQ/Cura!).' },
      { name: 'Troca Equivalente', why: 'Opção 4★ gratuita (S5) em equipes de A Herta ou Robin para injetar +16 de Energia no aliado com menos de 50% de Energia.' },
    ],
    cavernPicks: [
      { name: 'Cavalaria de Ferro Contra a Praga', best: true, why: 'Em times de Super Quebra (Vaga-lume + Ruan Mei), faz os ataques em área de Lingsha e Fuyuan ignorarem 25% da DEF!' },
      { name: 'Mensageira Atravessando o Hackerspace', why: 'Alternativa de pura Velocidade (2p Mensageira + 2p Sacerdos = +12% VEL) em times de A Herta ou Castorice.' },
    ],
    planarPicks: [
      { name: 'Forja da Lanterna Kalpagni', best: true, why: '+6% Velocidade e +40% Efeito de Quebra permanente ao lado de Vaga-lume.' },
      { name: 'Lushaka, os Mares Submersos', why: '+5% Regeneração de Energia e +12% ATQ para A Herta ou Feixiao no slot 1.' },
    ],
    eidolons: [
      ['E1 · Fragrância Que Expulsa o Mal', '+50% de Eficiência de Quebra de Fraqueza para Lingsha e, quando um inimigo tem a Fraqueza Quebrada, sua DEF cai em **-20%**!'],
      ['E2 · Lazer Sobre a Fumaça Vermelha', 'Usar a Perícia Suprema concede +40% de Efeito de Quebra para TODOS os aliados por 3 turnos.'],
      ['E3 · Pavio de Brotos Brilhantes', 'Nível da Perícia Suprema +2 e Talento +2.'],
      ['E4 · Cortina de Névoa Perfumada', 'Quando Fuyuan age, cura ainda mais o aliado com a menor porcentagem de Vida.'],
      ['E5 · Equilíbrio Interno Inabalável', 'Nível da Perícia +2 e Ataque Básico +1.'],
      ['E6 · Repouso Profundo na Oração', 'Enquanto Fuyuan estiver em campo, reduz todas as RES Elementais dos inimigos em **-20%**, e Fuyuan ganha +4 golpes extras de Fogo!'],
    ],
    strengths: [
      'Limpeza de penalidades (Cleanse) em ÁREA para todo o esquadrão fora de turno + cura de emergência automática',
      'Ataca todos os 5 inimigos constantemente (ótimo dano de Super Quebra e bateria de Energia de A Herta)',
    ],
    weaknesses: [
      'Menos geradora de SP do que Gallagher caso precise usar Perícia todo turno (em Vaga-lume E0, intercale Básicos com atenção)',
    ],
    partners: [
      { slug: 'firefly', why: 'Aproveita a Fraqueza a Fogo implantada por Vaga-lume para derreter a Tenacidade de todos os inimigos em área.' },
      { slug: 'the-herta', why: 'Cada ação de Fuyuan em 5 alvos gera 15 de Energia fixa e marcas de Interpretação para A Herta!' },
      { slug: 'castorice', why: 'Cura em área frequente tanto no turno quanto fora de turno, recarregando Novo Broto rapidamente.' },
      { slug: 'ruan-mei', why: 'Multiplica a eficiência de quebra de Fuyuan em +50%.' },
    ],
  },
  {
    slug: 'kafka',
    name: 'Kafka',
    epithet: 'Teia do Medo · Caçadora de Stellaron',
    rarity: 5,
    element: 'Raio',
    path: 'Inexistência',
    archetype: 'Dano Contínuo (DoT)',
    spRole: 'Consumidor (-SP)',
    faction: 'Caçadores de Stellaron',
    stats: { hp: 1087, atk: 679, def: 485, spd: 100 },
    energyCost: 120,
    spdTarget: '146+ VEL fora de combate (136+ com Ruan Mei e Cone assinatura → 160 VEL em combate!)',
    mainStats: {
      body: 'ATQ%',
      feet: 'Velocidade',
      sphere: 'Bônus de Dano Raio%',
      rope: 'ATQ%',
      substats: 'Velocidade (até 160 em batalha) > ATQ% (4.000+) > Taxa de Acerto de Efeito (até 29%)',
    },
    verdict:
      'O detonador insubstituível de todo o arquétipo de Dano Contínuo (DoT): sua Perícia e Perícia Suprema disparam imediatamente todos os Choques, Queimaduras, Sangramentos e Arcanas nos inimigos sem esperar o turno deles — multiplicando o dano da equipe inteira!',
    about:
      'Membro dos Caçadores de Stellaron e mestra da manipulação de fios elétricos. Ignora Crítico por completo, focando 100% em Velocidade e ATQ bruto.',
    howTo:
      'Use a Perícia (E) de Kafka em 100% dos turnos sobre o chefe marcado por Arcana de Cisne Negro para detonar 75% de TODOS os DoTs presentes nele na hora! A Perícia Suprema (Q) detona 100% de todos os DoTs em **todos os inimigos da tela** simultaneamente.',
    skills: [
      { kind: 'basic', name: 'Tumulto à Meia-Noite', text: 'Ataque simples de Dano Raio (evite usar; Kafka quer usar Perícia todo turno!).' },
      { kind: 'skill', name: 'Luar Carinhoso', text: 'Causa Dano Raio em explosão (3 alvos) e **detona imediatamente 75% do dano de TODOS os DoTs** (Choque, Cisalhamento, Arcana, Sangramento, Queimadura) no alvo principal!' },
      { kind: 'ultimate', name: 'Trinado do Crepúsculo', text: 'Aplica Choque de alto multiplicador (290% ATQ!) em TODOS os inimigos por 2 turnos e, com o Traço A2, **detona imediatamente 100% de TODOS os tipos de DoT** em todos os inimigos da sala!' },
      { kind: 'talent', name: 'Gentil, Mas Cruel', text: '1 vez por turno de Kafka, quando um aliado usa um Ataque Básico, Kafka desfere um Ataque Extra no alvo aplicando seu Choque de 290% de ATQ (mantendo Choque ativo sem custo e empilhando Arcana para Cisne Negro!).' },
      { kind: 'technique', name: 'Misericórdia Não É Perdão', text: 'Inicia a batalha aplicando Choque de 290% ATQ em todos os inimigos por 2 turnos.' },
    ],
    rotation: [
      ['Comece a luta com a Técnica de Kafka + Cisne Negro', 'Todos os inimigos já nascem com Choque e múltiplos acúmulos de Arcana'],
      ['Faça um aliado rápido (Ruan Mei/Gallagher/Aventurine) usar Ataque Básico antes do turno de Kafka', 'Dispara o Ataque Extra do Talento de Kafka, empilhando mais Arcana e carregando Energia'],
      ['Use a Perícia (E) de Kafka no chefe em todos os turnos', 'Detona imediatamente o Choque de Kafka + toda a pilha de Arcana de Cisne Negro'],
      ['Solte a Perícia Suprema (Q) sempre após Cisne Negro aplicar Epifania', 'Detona 100% de todos os DoTs em área e regenera 5 de Energia por inimigo morto'],
      ['Bata 160 VEL em combate para ativar os +18% de Dano do Ornamento Glamoth e 4 ações nos 2 primeiros ciclos', 'Mais turnos de Kafka = mais detonações de Arcana!'],
    ],
    conePicks: [
      { name: 'Você Só Precisa de Paciência', best: true, why: '+24% Dano, +14,4% Velocidade (facilita 160 VEL!) e aplica Erosão (3º DoT para ativar os 18% de DEF ignorada do conjunto Prisioneiro!).' },
      { name: 'Boa Noite e Durma Bem', why: 'Excelente opção 4★ (S5): +72% de Dano permanente sobre alvos com 3 penalidades/DoTs.' },
    ],
    cavernPicks: [
      { name: 'Prisioneiro em Confinamento Profundo', best: true, why: '+12% ATQ e ignora 18% da DEF com 3 DoTs no alvo.' },
    ],
    planarPicks: [
      { name: 'Linha de Frente: Glamoth', best: true, why: '+12% ATQ e +18% de Bônus de Dano ao atingir 160 de Velocidade em combate.' },
    ],
    eidolons: [
      ['E1 · Da Capo', 'Quando o Talento dispara o Ataque Extra, aplica +30% de Vulnerabilidade de Dano Contínuo (DoT) no alvo por 2 turnos!'],
      ['E2 · Fortississimo', 'Enquanto Kafka está em campo, o Dano Contínuo (DoT) de TODOS os aliados aumenta em +25%.'],
      ['E3 · Capriccio', 'Nível da Perícia +2 e Ataque Básico +1.'],
      ['E4 · Recitativo', 'Sempre que um inimigo sofre dano do Choque de Kafka, ela recupera +2 de Energia (acelera muito a Suprema!).'],
      ['E5 · Doloroso', 'Nível da Perícia Suprema +2 e Talento +2.'],
      ['E6 · Leggiero', 'Aumenta o multiplicador do Choque de Kafka em +156% (sobe para 446% ATQ!) e estende sua duração em +1 turno.'],
    ],
    strengths: [
      'A única detonadora completa de todos os DoTs da equipe, sem depender de Crítico em nenhuma peça de relíquia',
      'Alta consistência em cenários de múltiplos alvos e com Ruan Mei / Robin',
    ],
    weaknesses: [
      'Depende de pelo menos 1 parceiro de DoT forte (Cisne Negro) para entregar dano de nível endgame',
    ],
    partners: [
      { slug: 'black-swan', why: 'A dupla inseparável de DoT: cada detonação de Kafka acumula mais pilhas de Arcana de Cisne Negro e explode a pilha várias vezes antes de resetar!' },
      { slug: 'ruan-mei', why: 'Buffa simultaneamente Kafka e Cisne Negro com +68% Dano, +25% Penetração de RES e +10% VEL.' },
      { slug: 'robin', why: '+1.200 de ATQ para as duas e avanço de 100% do time para dobrar as detonações de Arcana.' },
    ],
  },
  {
    slug: 'black-swan',
    name: 'Cisne Negro',
    epithet: 'Guardiã das Memórias do Jardim',
    rarity: 5,
    element: 'Vento',
    path: 'Inexistência',
    archetype: 'Dano Contínuo (DoT)',
    spRole: 'Neutro (0 SP)',
    faction: 'Jardim da Recordação',
    stats: { hp: 1087, atk: 660, def: 485, spd: 102 },
    energyCost: 120,
    spdTarget: '135–160 VEL (de preferência 1 ponto mais rápida que Kafka!)',
    mainStats: {
      body: 'Taxa de Acerto de Efeito% (obrigatório para atingir 120% TAE!)',
      feet: 'Velocidade (ou ATQ% em build lenta)',
      sphere: 'Bônus de Dano Vento% ou ATQ%',
      rope: 'ATQ%',
      substats: 'Taxa de Acerto de Efeito (até 120%!) > Velocidade > ATQ%',
    },
    verdict:
      'A maior fonte de multiplicador de Dano Contínuo do jogo: sua marca exclusiva **Arcana** acumula até 50 pilhas, ignora 20% da DEF a partir de 7 acúmulos, espalha em área e ainda aplica -20,8% de redução de DEF na Perícia!',
    about:
      'Guardiã das Memórias do Jardim da Recordação que registra destinos através de cartas divinatórias. Converte 60% da sua Taxa de Acerto de Efeito em até +72% de Bônus de Dano (com 120% TAE).',
    howTo:
      'Alcance **120% de Taxa de Acerto de Efeito** (garante a aplicação de Arcana e entrega os +72% de Dano do Traço A6!). Use a Perícia (E) para reduzir em `-20,8%` a DEF de 3 inimigos por 3 turnos, depois use Ataques Básicos (+1 SP) para empilhar Arcana e ative a Suprema (Q) para aplicar **Epifania** (+25% de dano recebido no turno do inimigo e impede que Arcana resete!).',
    skills: [
      { kind: 'basic', name: 'Percepção, Alvorada Silenciosa', text: 'Aplica Arcana (e +1 Arcana extra por cada Choque/Queimadura/Sangramento/Cisalhamento no alvo!), gerando +1 SP.' },
      { kind: 'skill', name: 'Decadência, Falso Crepúsculo', text: 'Causa Dano Vento em explosão (3 alvos), aplica Arcana e reduz a **DEF dos 3 alvos em -20,8% por 3 turnos**!' },
      { kind: 'ultimate', name: 'Bênção do Abraço do Outro Mundo', text: 'Causa Dano Vento em área e aplica **Epifania** por 2 turnos: inimigos sofrem +25% de Dano durante o turno deles, Arcana conta como **todos os 4 DoTs ao mesmo tempo** (ativando 18% de DEF ignorada do conjunto Prisioneiro!) e Arcana não reseta para 1 após explodir!' },
      { kind: 'talent', name: 'Capricho do Destino em Tear', text: 'Sempre que um inimigo sofre dano de qualquer DoT, ganha 1 acúmulo de **Arcana** (até 50): no turno do inimigo, Arcana explode em `240% ATQ + 12% por acúmulo`; com 3+ acúmulos espalha nos vizinhos e com **7+ acúmulos ignora 20% da DEF**!' },
      { kind: 'technique', name: 'Da Fachada à Verdade', text: 'No início da luta, tenta aplicar múltiplas pilhas de Arcana em todos os inimigos até a primeira falha!' },
    ],
    rotation: [
      ['Atinja 120% de Taxa de Acerto de Efeito (TAE)', 'Maximiza os +72% de Bônus de Dano do Traço e garante as marcas de Arcana'],
      ['Aja antes de Kafka no 1º turno e use a Perícia (E) para reduzir -20,8% da DEF do chefe', 'Multiplica imediatamente as detonações de Kafka (ou a Suprema de Acheron!)'],
      ['Nos 2 turnos seguintes, use Ataque Básico (+1 SP) para gerar Pontos de Perícia e empilhar Arcana', 'Mantém Cisne Negro SP-positiva (E → Básico → Básico)'],
      ['Ative a Perícia Suprema (Q) antes de o chefe agir (ou antes da Suprema de Kafka)', 'Ativa Epifania (+25% dano no turno do inimigo + 4 tipos de DoT simultâneos)'],
      ['Em times de Acheron, o Traço de Cisne Negro aplica Arcana sozinho quando novos inimigos nascem', 'Gera cargas grátis de Sonho Retalhado a cada onda nova!'],
    ],
    conePicks: [
      { name: 'Recordação Reforjada', best: true, why: '+40% TAE, +20% ATQ e até 28,8% de DEF ignorada em DoTs!' },
      { name: 'Olhos da Presa', why: 'Melhor opção 4★ (S5): +40% de Taxa de Acerto de Efeito (resolve os 120% TAE!) e +48% de Dano Contínuo.' },
    ],
    cavernPicks: [
      { name: 'Prisioneiro em Confinamento Profundo', best: true, why: '+12% ATQ e ignora 18% da DEF (que soma com os 20% de Arcana 7+ e os -20,8% da Perícia!).' },
    ],
    planarPicks: [
      { name: 'Linha de Frente: Glamoth', best: true, why: '+12% ATQ e +12% a +18% de Dano a 135/160 VEL.' },
    ],
    eidolons: [
      ['E1 · Sete Pilares da Sabedoria', 'Um dos melhores E1 do jogo: enquanto Cisne Negro está viva, inimigos sob Choque, Queimadura, Sangramento ou Cisalhamento (Arcana!) sofrem **-25% de RES Elemental correspondente**!'],
      ['E2 · Não Chores Por Mim, Cordeiro', 'Quando um inimigo marcado por Arcana morre, aplica imediatamente **6 acúmulos de Arcana** nos inimigos adjacentes (explosivo em Pura Ficção!).'],
      ['E3 · Como Acima, Assim Abaixo', 'Nível da Perícia +2 e Talento +2.'],
      ['E4 · Em Lágrimas Também Damos Presentes', 'Inimigos sob Epifania têm -10% de Resistência a Efeitos e devolvem +8 de Energia para Cisne Negro no turno deles ou ao morrer.'],
      ['E5 · Rumo à Migração', 'Nível da Perícia Suprema +2 e Ataque Básico +1.'],
      ['E6 · Panteão Benevolente, Massas Lamentáveis', 'Qualquer ataque de aliado aplica +1 pilha de Arcana, e sempre que Arcana é aplicada há 50% de chance de aplicar +1 pilha extra!'],
    ],
    strengths: [
      'Aplica -20,8% DEF em explosão e empilha redução/ignorar DEF massiva com Prisioneiro e Arcana',
      'Brilha tanto com Kafka (DoT) quanto como 2ª Inexistência de Acheron',
    ],
    weaknesses: [
      'Precisa atingir 120% de Taxa de Acerto de Efeito nos artefatos/cone para extrair 100% do Traço',
    ],
    partners: [
      { slug: 'kafka', why: 'Kafka detona a pilha de Arcana várias vezes antes do turno do inimigo, elevando os acúmulos para 20–50!' },
      { slug: 'ruan-mei', why: 'Atraso duplo de quebra faz o inimigo tomar a explosão de Arcana duas vezes seguidas!' },
      { slug: 'acheron', why: 'Aplica Arcana automaticamente quando novas ondas nascem e reduz -20,8% de DEF.' },
    ],
  },
  {
    slug: 'gallagher',
    name: 'Gallagher',
    epithet: 'Oficial de Segurança da Família Cão de Caça',
    rarity: 4,
    element: 'Fogo',
    path: 'Abundância',
    archetype: 'Super Quebra',
    spRole: 'Gerador (+SP)',
    faction: 'Família Cão de Caça · Penacony',
    stats: { hp: 1305, atk: 529, def: 441, spd: 98 },
    energyCost: 110,
    spdTarget: '160+ VEL (o rei absoluto da geração de Pontos de Perícia!)',
    mainStats: {
      body: 'Bônus de Cura Realizada%',
      feet: 'Velocidade',
      sphere: 'Vida% ou DEF%',
      rope: 'Taxa de Regeneração de Energia% (para Suprema rápida + combo Q → Básico Aprimorado!)',
      substats: 'Velocidade (160+) > Efeito de Quebra (até 150% → +75% Cura!) > Resistência a Efeitos',
    },
    verdict:
      'O melhor personagem 4★ de Honkai: Star Rail: age a 160+ de Velocidade usando apenas Ataques Básicos, gera mais Pontos de Perícia do que qualquer 5★ (graças ao avanço de 100% após a Suprema!), quebra barras de Tenacidade Fogo como um DPS, aplica 2 debuffs para Acheron, carrega Castorice e abastece Robin com Troca Equivalente!',
    about:
      'Barman misterioso e oficial da Família Cão de Caça em Penacony. Sua cura não depende de Vida nem de ATQ — é um valor plano altíssimo multiplicado pelo seu Bônus de Cura (que recebe até +75% de graça ao atingir 150% de Efeito de Quebra!).',
    howTo:
      'Alcance **160+ de Velocidade** (com 2p Mensageira + 2p Sacerdos ou 2p Cavalaria) e **Corda de Regeneração de Energia**. Use apenas Ataque Básico (gerando +1 SP por turno!). Quando a Suprema (Q) encher, ative-a no final do seu turno: ela marca todos os inimigos com **Embriagado** (todos os aliados que atacarem curam a si mesmos!), **adianta a ação de Gallagher em 100%** e libera o Básico Aprimorado (+1 SP extra, -15% ATQ inimigo e cura de área na E2/Traço)!',
    skills: [
      { kind: 'basic', name: 'Taxa de Rolha / Blitz de Néctar', text: 'Básico normal gera +1 SP. Básico Aprimorado (após a Suprema): gera +1 SP, reduz o ATQ do alvo em -15% (debuff!), quebra pesada Tenacidade Fogo e cura todos os aliados (via Traço A6)!' },
      { kind: 'skill', name: 'Mistura Especial', text: 'Cura plana massiva em 1 aliado e, a partir da E2, **limpa 1 penalidade** e dá +30% de Resistência a Efeitos por 2 turnos.' },
      { kind: 'ultimate', name: 'Etiqueta de Champanhe', text: 'Aplica **Embriagado** em todos os inimigos por 2 turnos (3 turnos na E4!): inimigos sofrem **+12% de Dano de Quebra recebido** (debuff!) e **adianta a ação de Gallagher em 100%**!' },
      { kind: 'talent', name: 'Festa Alcoólica', text: 'Sempre que qualquer aliado (ou Memosprite!) ataca um inimigo marcado por Embriagado, o atacante **cura a si mesmo** instantaneamente (curando vários milhares de Vida por ataque em área em times de Castorice e A Herta!).' },
      { kind: 'technique', name: 'Gole Artesanal', text: 'Inicia a batalha aplicando Embriagado em todos os inimigos por 2 turnos.' },
    ],
    rotation: [
      ['Monte 160+ de Velocidade + Corda de Regeneração de Energia', 'Gera 4 a 5 Pontos de Perícia líquidos nos 2 primeiros ciclos!'],
      ['Use Ataque Básico em quase todos os turnos', 'Nunca drene SP desnecessariamente — Embriagado cura o time inteiro quando eles atacam'],
      ['Ative a Perícia Suprema (Q) → dê imediatamente o Básico Aprimorado', 'Combina 2 ações em 0 AV, gera +1 SP extra, aplica 2 debuffs para Acheron e derrete 50+ de Tenacidade Fogo!'],
      ['Com o cone gratuito Troca Equivalente (S5), cada turno extra do combo Q → Básico Aprimorado injeta +16 de Energia em Robin!', 'Motor secreto de 0-ciclos com custo zero de gacha'],
      ['Em Castorice, o Dragão e Castorice atacando 5 inimigos marcados por Embriagado curam o time de 20% a 100% em 1 ataque', 'Carrega Novo Broto na velocidade máxima'],
    ],
    conePicks: [
      { name: 'Troca Equivalente', best: true, why: '100% gratuito (S5): graças aos 160+ VEL e ao turno extra da Suprema, dispara várias vezes injetando +16 de Energia em Robin, Sunday ou A Herta!' },
      { name: 'O Que É Real?', why: '100% gratuito (S5): +48% de Efeito de Quebra (facilita atingir 150% para os +75% de Bônus de Cura!) em times de Super Quebra.' },
    ],
    cavernPicks: [
      { name: 'Mensageira Atravessando o Hackerspace', best: true, why: 'Combine 2p Mensageira (+6% VEL) + 2p Sacerdos (+6% VEL) para atingir 160+ VEL com extrema facilidade!' },
      { name: 'Cavalaria de Ferro Contra a Praga', why: 'Use 4p em Super Quebra (com Vaga-lume) se já tiver 150+ VEL nos substats para ignorar 25% da DEF.' },
    ],
    planarPicks: [
      { name: 'Forja da Lanterna Kalpagni', best: true, why: '+6% Velocidade e +40% Efeito de Quebra ao lado de Vaga-lume.' },
      { name: 'Lushaka, os Mares Submersos', why: '+5% Regeneração de Energia e +12% ATQ para o DPS no slot 1 (Acheron, Feixiao, A Herta).' },
    ],
    eidolons: [
      ['E1 · Cão Salgado', 'Começa a batalha com +20 de Energia e ganha +50% de Resistência a Efeitos (praticamente imune a controle de grupo!).'],
      ['E2 · Cauda de Leão', 'A Perícia (E) passa a **limpar 1 penalidade** do aliado e concede +30% de Resistência a Efeitos (eidolon essencial!).'],
      ['E3 · Reanimador de Cadáveres', 'Nível da Perícia +2 e Ataque Básico +1.'],
      ['E4 · Última Palavra', 'Estende a duração de **Embriagado** de 2 para **3 turnos** (100% de cobertura permanente nos chefes!).'],
      ['E5 · Morte à Tarde', 'Nível da Perícia Suprema +2 e Talento +2.'],
      ['E6 · Sangue e Areia', '+20% Efeito de Quebra e **+20% de Eficiência de Quebra de Fraqueza** (derrete barras Fogo junto a Vaga-lume!).'],
    ],
    strengths: [
      'A maior geração de Pontos de Perícia do jogo inteiro (+1 SP por turno + turno extra gratuito na Suprema)',
      'Cabe em 4 dos melhores times do meta: Vaga-lume, Castorice, Acheron e times de Robin com Troca Equivalente',
    ],
    weaknesses: [
      'Não tem limpeza de penalidade (Cleanse) em área como Lingsha — apenas limpeza em alvo único na Perícia (E2)',
    ],
    partners: [
      { slug: 'castorice', why: 'Cada ataque em área de Castorice e do Dragão sobre alvos Embriagados gera uma avalanche de cura que enche Novo Broto na hora.' },
      { slug: 'firefly', why: 'Abaixo do custo de Lingsha, gera os SP que Vaga-lume E0 precisa e quebra Tenacidade Fogo com +20% de Eficiência (E6).' },
      { slug: 'acheron', why: 'Gera 2 cargas de Sonho Retalhado em 0 AV no combo Suprema → Básico Aprimorado.' },
      { slug: 'robin', why: 'Motor de Troca Equivalente (S5) a 160 VEL para encher a Suprema de 160 de Energia de Robin.' },
    ],
  },
  {
    slug: 'pela',
    name: 'Pela',
    epithet: 'Oficial de Inteligência da Guarda Crinargenta',
    rarity: 4,
    element: 'Gelo',
    path: 'Inexistência',
    archetype: 'Debuff / Acheron',
    spRole: 'Gerador (+SP)',
    faction: 'Belobog · Jarilo-VI',
    stats: { hp: 988, atk: 547, def: 463, spd: 105 },
    energyCost: 110,
    spdTarget: '160+ VEL (com Set do Vento 4p para agir 3× no Ciclo 0!)',
    mainStats: {
      body: 'Taxa de Acerto de Efeito% (meta 67% TAE para 100% garantido contra chefes!)',
      feet: 'Velocidade',
      sphere: 'Vida% ou DEF%',
      rope: 'Taxa de Regeneração de Energia%',
      substats: 'Velocidade (160+) > Taxa de Acerto de Efeito (até 67%) > Vida%/DEF%',
    },
    verdict:
      'A debuffer 4★ mais atemporal de Honkai: Star Rail: mantém `-40%` a `-42%` de Redução de DEF em **todos os inimigos da tela** com 100% de cobertura usando apenas Ataques Básicos — gerando Pontos de Perícia e 1 carga de Acheron em todo único turno!',
    about:
      'Oficial de Inteligência de Belobog. Sua Suprema em área escala de forma exponencial quando empilhada com outras fontes de redução/ignorar DEF (como Cavaleiro/Cavalaria, Sunday E1 ou Acheron).',
    howTo:
      'Equipe o cone 4★ **Determinação Brilha Como Gotas de Suor** (`-16% DEF` no Básico!), alcance **67% de Taxa de Acerto de Efeito** e **160+ VEL** com `Águia da Linha do Crepúsculo` (Set do Vento) + Corda de Regeneração. Use apenas Ataques Básicos (+1 SP e debuff em todo turno!) e solte a Suprema (Q) a cada 2 turnos para manter `-56% a -58%` de DEF combinados!',
    skills: [
      { kind: 'basic', name: 'Tiro Congelante', text: 'Gera +1 SP, regenera +11 de Energia extra pelo Talento (total +31!) e aplica -16% DEF com Gotas de Suor!' },
      { kind: 'skill', name: 'Congelamento', text: 'Remove 1 buff irritante de um inimigo (como reviver de soldados Mara ou contra-ataques!) e aplica -12% RES Gelo na E4.' },
      { kind: 'ultimate', name: 'Supressão de Zona', text: 'Causa Dano Gelo em todos os inimigos e aplica **Exposto** por 2 turnos: reduz a **DEF de todos os inimigos em -40% (-42% nv. 12!)**.' },
      { kind: 'talent', name: 'Coleta de Dados', text: 'Sempre que Pela atinge um inimigo que possui alguma penalidade, regenera +10 a +11 de Energia extra (permitindo Suprema a cada 2 Ataques Básicos!). Seu Traço ainda dá +10% TAE para toda a equipe!' },
      { kind: 'technique', name: 'Ataque Preventivo', text: 'Inicia a batalha reduzindo a DEF de todos os inimigos em -20% por 2 turnos!' },
    ],
    rotation: [
      ['Abra com a Técnica de Pela para -20% DEF desde o segundo zero', 'Já conta como penalidade para o Talento de Energia e para o conjunto Pioneira de Acheron'],
      ['Equipada com Gotas de Suor, use Ataque Básico em 100% dos turnos', 'Gera +1 SP, +31 de Energia e 1 carga de Sonho Retalhado para Acheron a cada turno!'],
      ['Solte a Suprema (Q) assim que estiver pronta (a cada 2 turnos!)', 'Mantém -42% DEF em área + avança a própria ação em +25% com Águia da Linha do Crepúsculo'],
      ['Use a Perícia (E) apenas quando precisar dissipar um buff específico de chefe (ou para -12% RES Gelo na E4 para A Herta)', 'Caso contrário, preserve os SP para o DPS'],
      ['Empilhe -42% DEF (Suprema) + -16% DEF (Gotas de Suor) = -58% DEF total!', 'A Redução de DEF fica matematicamente mais forte quanto mais perto de 100% você chega'],
    ],
    conePicks: [
      { name: 'Determinação Brilha Como Gotas de Suor', best: true, why: 'Transforma o Ataque Básico de Pela em um debuff de -16% DEF (acumula com a Suprema para -58% DEF e gera carga de Acheron todo turno!).' },
      { name: 'Boa Noite e Durma Bem', why: 'Alternativa de dano próprio caso Gotas de Suor esteja em outro personagem.' },
    ],
    cavernPicks: [
      { name: 'Águia da Linha do Crepúsculo', best: true, why: 'Como Pela solta Suprema a cada 2 turnos, o avanço de +25% de ação do Set do Vento dá turnos extras e mais SP/cargas de Acheron!' },
      { name: 'Mensageira Atravessando o Hackerspace', why: 'Opção fácil (2p Mensageira + 2p Sacerdos) para atingir 160+ VEL sem farmar o Set do Vento.' },
    ],
    planarPicks: [
      { name: 'Lushaka, os Mares Submersos', best: true, why: '+5% Regeneração de Energia (para Suprema de 2 turnos!) e +12% ATQ para Acheron no slot 1.' },
      { name: 'Quilha Quebrada', why: '+10% Dano Crítico universal para o esquadrão.' },
    ],
    eidolons: [
      ['E1 · Relatório de Vitória', 'Quando um inimigo é derrotado, Pela recupera +5 de Energia.'],
      ['E2 · Avanço Inflexível', 'Usar a Perícia para remover um buff aumenta a Velocidade de Pela em +10% por 2 turnos.'],
      ['E3 · Força Supressora', 'Nível da Perícia +2 e Ataque Básico +1.'],
      ['E4 · Análise Completa', 'Usar a Perícia reduz a **RES Gelo do inimigo em -12% por 2 turnos** (e gera debuff adicional para Acheron sem depender de Gotas de Suor!).'],
      ['E5 · Risco Absoluto', 'Nível da Perícia Suprema +2 e Talento +2 (Redução de DEF sobe para -42%!).'],
      ['E6 · Perseguição Fraca', 'Ao atacar um inimigo com penalidade, causa 40% do ATQ de Pela em Dano Gelo adicional.'],
    ],
    strengths: [
      'Mantém -42% a -58% de Redução de DEF em TODOS os inimigos usando apenas Ataques Básicos (+SP infinito)',
      'Parceira obrigatória acessível para Acheron E0 e ótima opção universal em qualquer equipe',
    ],
    weaknesses: [
      'A redução de DEF precisa ser reaplicada quando nasce uma onda totalmente nova (guarde a Suprema para o começo da onda 2!)',
    ],
    partners: [
      { slug: 'acheron', why: 'Gera 1 carga de Sonho Retalhado em cada Básico (Gotas de Suor) e na Suprema a cada 2 turnos enquanto corta -58% DEF.' },
      { slug: 'the-herta', why: 'Na E4, reduz -42% DEF em área e -12% RES Gelo no chefe gerando SP para A Herta.' },
      { slug: 'castorice', why: 'Redução de DEF multiplica 100% o dano de Vida Máxima de Castorice e do Dragão Infernal!' },
    ],
  },
  {
    slug: 'tingyun',
    name: 'Tingyun',
    epithet: 'Emissária da Comissão de Exploração Celestial',
    rarity: 4,
    element: 'Raio',
    path: 'Harmonia',
    archetype: 'Suporte / Sustentação',
    spRole: 'Gerador (+SP)',
    faction: 'Xianzhou Luofu',
    stats: { hp: 847, atk: 529, def: 397, spd: 112 },
    energyCost: 130,
    spdTarget: '160+ VEL (base excelente de 112 VEL!)',
    mainStats: {
      body: 'ATQ% (até ~2.400–2.600 ATQ para maximizar o teto da Bênção) ou Vida%',
      feet: 'Velocidade',
      sphere: 'ATQ% ou Vida%/DEF% (para não morrer fácil!)',
      rope: 'Taxa de Regeneração de Energia%',
      substats: 'Velocidade (160+) > ATQ% (até ~2.500) > Vida%/DEF%',
    },
    verdict:
      'A bateria 4★ lendária de Honkai: Star Rail: injeta `+50` a `+60` de Energia direta na Suprema de qualquer DPS, dá `+50%` de Dano, `+50%` de ATQ, gera Pontos de Perícia com facilidade e é a melhor portadora do cone `Dança! Dança! Dança!` do jogo!',
    about:
      'Raposa emissária da Guilda de Comércio Whistling Flames no Xianzhou Luofu. Sua altíssima velocidade base (112 VEL) permite rodar em 160+ VEL gerando SP e Supremas sem parar.',
    howTo:
      'Use a Perícia (E) no seu DPS principal uma vez a cada **3 turnos do DPS** (lembrando que a Bênção expira nos turnos do DPS, não nos de Tingyun!), use Ataques Básicos nos outros turnos para gerar SP e solte a Perícia Suprema (Q) no DPS para injetar `+50` (`+60` na E6!) de Energia direta + `+50%` de Dano + `+24%` de avanço de ação do time todo com `Dança! Dança! Dança!`!',
    skills: [
      { kind: 'basic', name: 'Expulsão', text: 'Gera +1 SP e causa dano Raio extra no inimigo.' },
      { kind: 'skill', name: 'Melodia Calmante', text: 'Concede **Bênção** a 1 aliado por 3 turnos dele: aumenta o ATQ em até +50% (limitado a 25–27% do ATQ atual de Tingyun) e faz o aliado causar Dano Raio Adicional em cada ataque!' },
      { kind: 'ultimate', name: 'Entre Nuvens e Neblina', text: 'Regenera imediatamente **+50 de Energia (+60 na E6!)** para 1 aliado e aumenta o Dano causado por ele em **+50% (+56% nv. 12!)** por 2 turnos!' },
      { kind: 'talent', name: 'Faísca Violeta', text: 'Quando um inimigo é atingido pelo aliado sob Bênção, sofre Dano Raio Adicional baseado no ATQ do aliado.' },
      { kind: 'technique', name: 'Brisa Gentil', text: 'Regenera +50 de Energia para a própria Tingyun antes da luta (pode usar 2× fora de combate para começar o turno 0 com 100% da Suprema pronta!).' },
    ],
    rotation: [
      ['Use a Técnica 2 vezes antes de entrar na luta', 'Tingyun começa a batalha com 100% de Energia para dar +60 de Energia ao DPS já no turno 0!'],
      ['Aplique a Perícia (E) no DPS no 1º turno e só renove quando os 3 turnos do DPS terminarem', 'Gera +1 SP líquido na rotação E → Básico → Básico'],
      ['Equipada com Dança! Dança! Dança! (S5), solte a Suprema logo após o time agir', 'Injeta +60 de Energia no DPS E puxa todos os 4 aliados em +24% na barra de ação!'],
      ['Mantenha ~2.500 de ATQ e invista o resto em Vida/DEF', 'Como Tingyun tem apenas 847 de Vida base, uma Esfera de Vida% ou DEF% evita mortes inesperadas'],
      ['Combine 4p de Sacerdos para somar +18% a +36% de Dano Crítico na Perícia/Suprema de Tingyun', 'Eleva uma suporte 4★ ao nível de 5★ de luxo!'],
    ],
    conePicks: [
      { name: 'Dança! Dança! Dança!', best: true, why: 'Combinação lendária: Tingyun solta Supremas a cada 3 turnos (com Traço de +5 Energia por turno), puxando toda a equipe em +24% sem parar!' },
      { name: 'Memórias do Passado', why: 'Alternativa 4★ para garantir rotação de 3 turnos estável se Dança! Dança! Dança! estiver em outro suporte.' },
    ],
    cavernPicks: [
      { name: 'Revivendo o Sofrimento de Sacerdos', best: true, why: '+6% Velocidade e +18% a +36% de Dano Crítico extras no DPS ao usar E e Q nele!' },
      { name: 'Mensageira Atravessando o Hackerspace', why: 'Opção clássica de Velocidade para toda a equipe (+12% VEL na Suprema).' },
    ],
    planarPicks: [
      { name: 'Lushaka, os Mares Submersos', best: true, why: '+5% Regeneração de Energia e +12% ATQ para o Hypercarry no slot 1.' },
      { name: 'Vonwacq Vivaz', why: 'Garante que Tingyun aja no 1º instante da batalha para aplicar Bênção antes do DPS.' },
    ],
    eidolons: [
      ['E1 · Vento da Fortuna', 'Após o aliado sob Bênção usar a Perícia Suprema, sua Velocidade aumenta em +20% por 1 turno.'],
      ['E2 · Oportunidade de Benefício', 'O aliado sob Bênção recupera +5 de Energia ao abater um inimigo (1× por turno).'],
      ['E3 · Legado da Alvorada', 'Nível da Perícia Suprema +2 e Ataque Básico +1.'],
      ['E4 · Versatilidade Jovem', 'Aumenta o multiplicador do Dano Adicional da Bênção em +20%.'],
      ['E5 · Raposa Astuta', 'Nível da Perícia +2 e Talento +2.'],
      ['E6 · Paz Abundante', 'A Perícia Suprema passa a restaurar **+60 de Energia** em vez de +50!'],
    ],
    strengths: [
      'Injeção direta de +50/+60 de Energia + +56% Dano + +36% Dano Crítico (Sacerdos) + avanço de 24% com Dança! Dança! Dança!',
      'Base de 112 VEL torna facílimo atingir 160+ VEL e gerar Pontos de Perícia',
    ],
    weaknesses: [
      'Vida e DEF base muito baixas (exige 1 peça defensiva de Vida% ou DEF% na Esfera)',
    ],
    partners: [
      { slug: 'the-herta', why: 'Excelente opção 4★ para carregar os 220 de Energia de A Herta com +60 de Energia direta + +56% Dano.' },
      { slug: 'robin', why: 'A técnica secreta: Tingyun pode jogar sua Suprema na própria Robin para manter o Concerto ativo 100% do tempo!' },
    ],
  },
  {
    slug: 'herta',
    name: 'Herta',
    epithet: 'Marionete nº 83 · Estação Espacial',
    rarity: 4,
    element: 'Gelo',
    path: 'Erudição',
    archetype: 'Ataque Extra (FuA)',
    spRole: 'Neutro (0 SP)',
    faction: 'Sociedade de Gênios / Estação Espacial',
    stats: { hp: 953, atk: 582, def: 397, spd: 100 },
    energyCost: 110,
    spdTarget: '134+ VEL (bateria para A Herta) ou 100 VEL Bota ATQ% (Pura Ficção com Robin)',
    mainStats: {
      body: 'Taxa Crítica ou Dano Crítico',
      feet: 'Velocidade (com A Herta) ou ATQ% (com Robin)',
      sphere: 'Bônus de Dano Gelo%',
      rope: 'ATQ% (ou Regeneração de Energia como bateria pura de A Herta)',
      substats: 'Taxa Crít. > Dano Crít. > ATQ% > Velocidade',
    },
    verdict:
      '100% gratuita (você recebe todas as cópias até E5 no Universo Simulado!) e a rainha lendária de Pura Ficção: toda vez que qualquer inimigo cai abaixo de 50% de Vida, ela gira em área ("Kuru-kuru!") gratuitamente — sendo também a parceira 4★ dos sonhos de A Herta!',
    about:
      'Uma das marionetes remotas controladas pela Gênio nº 83 na Estação Espacial Herta. Sua mecânica de Ataque Extra em cadeia limpa ondas inteiras de Pura Ficção em segundos.',
    howTo:
      'Combine com **A Herta** (recebendo +80% de Dano Crítico grátis!) ou **Robin**. Sempre que qualquer aliado derrubar um inimigo abaixo de 50% de Vida, o Talento de Herta dispara um giro Gelo em todos os 5 inimigos (se 4 inimigos caírem abaixo de 50% de uma vez, ela gira 4 vezes seguidas em uma única animação!), carregando a Energia e as 42 marcas de Interpretação de A Herta instantaneamente!',
    skills: [
      { kind: 'basic', name: 'O Que Você Está Olhando?', text: 'Ataque simples Gelo que ganha +20% Dano contra alvos <= 50% de Vida.' },
      { kind: 'skill', name: 'Oferta Única', text: 'Causa Dano Gelo em todos os 5 inimigos (+20% a +45% de Dano contra inimigos com >= 50% de Vida para derrubá-los logo no gatilho do Talento!).' },
      { kind: 'ultimate', name: 'É Mágica, Eu Adicionei Mágica', text: 'Causa alto Dano Gelo em todos os 5 inimigos com baixo custo (110 de Energia), ativando o Traço de +25% ATQ (E6).' },
      { kind: 'talent', name: 'Beleza, Eu Faço', text: 'Sempre que o ataque de qualquer aliado reduz a Vida de um inimigo para <= 50%, Herta dispara imediatamente um **Ataque Extra em TODOS os inimigos** (1 giro por inimigo que cruzou a linha de 50%, empilhando vários giros seguidos!).' },
      { kind: 'technique', name: 'Pode Melhorar', text: 'Ganha +40% de ATQ por 3 turnos no início da batalha.' },
    ],
    rotation: [
      ['Pareie com A Herta (+80% Dano Crítico para ambas!) ou Robin', 'Multiplica exponencialmente o dano de cada giro "Kuru-kuru"'],
      ['Em Pura Ficção, use a Perícia (E) e a Suprema (Q) para derrubar os lacaios abaixo de 50% de Vida', 'Desencadeia uma reação em cadeia de 3 a 5 giros gratuitos em área'],
      ['Como bateria de A Herta, cada giro em 5 inimigos gera 15 de Energia fixa + 5 marcas de Interpretação!', 'Carrega a Suprema de 220 de Energia de A Herta em tempo recorde'],
      ['Com o conjunto Grão-Duque, 1 único giro em 5 inimigos já acumula 8/8 cargas (+48% ATQ) no ato!', 'Aproveite o bônus completo logo em seguida na Perícia Suprema'],
      ['Equipe Salsotto Inerte ou Duran para multiplicar tanto os giros quanto a Suprema', 'Entrega 40.000 pontos em Pura Ficção com investimento totalmente gratuito!'],
    ],
    conePicks: [
      { name: 'Cálculo Incessante', best: true, why: '5★ gratuito da Loja da Herta (S5): até +52% de ATQ e +16% de Velocidade em ondas de 5 inimigos.' },
      { name: 'Em Direção ao Inalcançável', why: 'Caso possua uma cópia extra do cone assinatura de A Herta (+12% Taxa Crít. e +60% Dano).' },
    ],
    cavernPicks: [
      { name: 'Grão-Duque das Chamas Incinerantes', best: true, why: '+20% Dano de Ataque Extra e até +48% de ATQ atingidos instantaneamente em 1 giro sobre 5 inimigos!' },
      { name: 'Águia da Linha do Crepúsculo', why: 'Alternativa de pura bateria de A Herta (com Corda de Regeneração): age sem parar para empilhar Interpretação.' },
    ],
    planarPicks: [
      { name: 'Izumo Gensei e Reino Divino de Takama', best: true, why: 'Ao lado de A Herta, garante +12% ATQ e +12% Taxa Crítica permanentes.' },
      { name: 'Duran, Dinastia dos Lobos Errantes', why: 'Excelente com Robin/Aventurine em Pura Ficção (+25% Dano de Ataque Extra e +25% Dano Crítico).' },
    ],
    eidolons: [
      ['E1 · Chutar Quem Está no Chão', 'Ataques Básicos causam +40% ATQ extra contra inimigos <= 50% Vida.'],
      ['E2 · Mantenha a Bola Rolando', 'Cada ativação do Talento dá +3% de Taxa Crítica (até +15% de Taxa Crítica permanente na luta!).'],
      ['E3 · Eu Sou Assim Mesmo', 'Nível da Perícia +2 e Ataque Básico +1.'],
      ['E4 · Acerte Onde Dói', 'O Dano do Ataque Extra do Talento aumenta em +10%.'],
      ['E5 · Xingue Pesado ou Nem Xingue', 'Nível da Perícia Suprema +2 e Talento +2.'],
      ['E6 · Ninguém Me Trai', 'Após usar a Perícia Suprema, o ATQ de Herta aumenta em +25% por 1 turno.'],
    ],
    strengths: [
      'Praticamente E5/E6 gratuita pelo Universo Simulado e a rainha indiscutível de Pura Ficção',
      'Parceira 4★ perfeita para alimentar A Herta com dezenas de pontos de Energia e Interpretação',
    ],
    weaknesses: [
      'Em lutas contra apenas 1 chefe solitário sem invocações, o Talento só dispara 1 vez por barra de Vida do chefe',
    ],
    partners: [
      { slug: 'the-herta', why: 'Recebe +80% de Dano Crítico grátis e enche a Suprema de A Herta a cada giro em área.' },
      { slug: 'robin', why: 'Cada giro de Herta dispara o golpe Físico de Robin e recarrega o Concerto.' },
      { slug: 'lingsha', why: 'Ajuda a derrubar ondas abaixo de 50% de Vida para ativar a cascata de giros.' },
    ],
  },
  {
    slug: 'march-7th-hunt',
    name: '7 de Março · Caça',
    epithet: 'Espadachim Aprendiz do Xianzhou',
    rarity: 4,
    element: 'Imaginário',
    path: 'Caça',
    archetype: 'Ataque Extra (FuA)',
    spRole: 'Gerador (+SP)',
    faction: 'Expresso Astral',
    stats: { hp: 1058, atk: 564, def: 441, spd: 102 },
    energyCost: 110,
    spdTarget: '134–145+ VEL (age muito rápido gerando SP e cargas para Feixiao!)',
    mainStats: {
      body: 'Taxa Crítica ou Dano Crítico',
      feet: 'Velocidade',
      sphere: 'Bônus de Dano Imaginário%',
      rope: 'ATQ%',
      substats: 'Taxa Crít. > Dano Crít. > Velocidade > ATQ%',
    },
    verdict:
      'Entregue **100% gratuita até E6** em eventos permanentes do Xianzhou: escolhe seu DPS como "Mestre" (gastando apenas 1 SP na luta inteira!), concede `+10% VEL` e `+60% Dano Crítico` a ele, gera SP em todos os outros turnos e dispara Ataques Extras e Básicos Aprimorados que quebram Tenacidade no elemento do Mestre!',
    about:
      'A versão espadachim de 7 de Março treinada por Yunli e Yanqing no Xianzhou Luofu. Adapta seu estilo ao Caminho do aliado escolhido como Mestre.',
    howTo:
      'No 1º turno, use a Perícia (E) 1 única vez para nomear seu DPS (como **Feixiao**) como **Mestre**! A partir daí, **nunca mais gaste SP**: use apenas Ataque Básico (+1 SP por turno!). Toda vez que o Mestre ataca, 7 de Março ganha cargas (e dispara 1 Ataque Extra grátis por turno dela!), e ao atingir 7 cargas **avança sua própria ação em 100%** para desferir um Básico Aprimorado explosivo de até 6 golpes!',
    skills: [
      { kind: 'basic', name: 'Espada Que Corta Nuvens / Sobrancelhas Como Lâminas', text: 'Básico normal gera +1 SP e 1 carga. Básico Aprimorado (em 7 cargas): desfere 3 a 6 cortes seguidos que **também reduzem a Tenacidade do elemento do Mestre** (ex.: quebra Fraqueza a Vento se Feixiao for a Mestra!)!' },
      { kind: 'skill', name: 'Mestre, Hora do Chá!', text: 'Designa 1 aliado como **Mestre** permanentemente (+10,8% de Velocidade para o Mestre!). Se o Mestre for Caça/Destruição/Erudição/Recordação, 7 de Março causa Dano Adicional do elemento do Mestre em todo golpe!' },
      { kind: 'ultimate', name: '7 de Março, a Heroína Suprema!', text: 'Causa Dano Imaginário em alvo único e aumenta em +2 o número de golpes do próximo Básico Aprimorado (+20% chance de golpes extras!).' },
      { kind: 'talent', name: 'Mestre, Eu Consegui!', text: 'Sempre que o Mestre ataca ou usa Suprema, 7 de Março ganha 1 carga (e dispara 1 Ataque Extra por turno via E2!). Ao chegar a 7 cargas, **age imediatamente (+100% avanço)** com +80% de Dano no Básico Aprimorado — e depois concede **+60% de Dano Crítico e +36% de Efeito de Quebra ao Mestre** por 2 turnos (Traço A6)!' },
      { kind: 'technique', name: 'Festa em Três Refeições', text: 'Ganha até 3 cargas de Carga no início do combate e +30 de Energia no turno 0.' },
    ],
    rotation: [
      ['No turno 0, use a Perícia (E) 1 única vez no seu DPS principal (Feixiao)', 'A marca de Mestre dura a batalha inteira (+10,8% VEL para Feixiao)!'],
      ['Em TODOS os turnos seguintes, use apenas Ataque Básico (+1 SP!)', 'Abastece os Pontos de Perícia da equipe inteira sem nunca ficar no vermelho'],
      ['Deixe o Mestre e o Ataque Extra da E2 empilharem 7 cargas rapidamente', 'Cada ataque do Mestre dispara o golpe coordenado de 7 de Março (carregando Feixiao e Robin!)'],
      ['Em 7 cargas, 7 de Março avança em 100% — ative a Suprema (Q) antes do Básico Aprimorado se estiver cheia', 'Garante 5 a 8 cortes seguidos com +50% Dano Crítico (E6) e ativa +60% Dano Crítico no Mestre!'],
      ['Aproveite a redução de Tenacidade no elemento do Mestre para quebrar chefes sem Fraqueza Imaginária', 'Funciona em qualquer chefe com Fraqueza a Vento (Feixiao) ou Fogo (Lingsha/Vaga-lume)!'],
    ],
    conePicks: [
      { name: 'Percorrendo o Mar Estelar', best: true, why: '5★ gratuito da Loja da Herta (S5): +16% a +32% de Taxa Crítica e +40% de ATQ.' },
      { name: 'Eu Me Aventuro para Caçar', why: 'Alternativa 5★ de luxo (+15% Taxa Crítica) se Feixiao já tiver outra cópia.' },
    ],
    cavernPicks: [
      { name: 'Mosqueteira do Trigo Selvagem', best: true, why: '+12% ATQ, +6% Velocidade e +10% de Dano no Ataque Básico (sua principal fonte de dano!).' },
      { name: 'O Valente de Voo Rasante', why: 'Alternativa ótima (+12% ATQ, +6% Taxa Crít. e +36% Dano na Suprema) se já estiver farmando o domínio de Feixiao.' },
    ],
    planarPicks: [
      { name: 'Duran, Dinastia dos Lobos Errantes', best: true, why: 'No time de Feixiao + Robin, acumula +25% Dano Crítico e +25% Dano de Ataque Extra no 1º turno!' },
      { name: 'Izumo Gensei e Reino Divino de Takama', why: '+12% ATQ e +12% Taxa Crítica imediatos ao lado de Feixiao (ambas são de Caça!).' },
    ],
    eidolons: [
      ['E1 · Minha Espada Agita a Luz Estelar', 'Enquanto houver um Mestre em campo, a Velocidade de 7 de Março aumenta em +10%.'],
      ['E2 · Dança da Lâmina Sobre a Água', '1 vez por turno de 7 de Março, após o Mestre usar Básico ou Perícia, 7 de Março dispara um **Ataque Extra gratuito** no alvo principal (+1 carga!) — motor central de Feixiao!'],
      ['E3 · Espírito Brilhante em Luta', 'Nível da Perícia +2 e Ataque Básico +1.'],
      ['E4 · Nunca Recuar Perante o Dragão', 'No início de cada turno, recupera +5 de Energia.'],
      ['E5 · Espada Mais Forte Que Doces', 'Nível da Perícia Suprema +2 e Talento +2.'],
      ['E6 · Eu, a Melhor Garota', 'Após usar a Perícia Suprema, o Dano Crítico do próximo Ataque Básico Aprimorado dispara em **+50%**!'],
    ],
    strengths: [
      '100% gratuita até E6 (zero Jades Estelares!) e extremamente SP-Positiva (gasta apenas 1 SP na luta inteira)',
      'Entrega +10,8% VEL, +60% Dano Crítico ao Mestre e dezenas de ataques extras para Feixiao e Robin',
    ],
    weaknesses: [
      'Dano puramente de alvo único; precisa estar pareada com um Mestre que ataque frequentemente',
    ],
    partners: [
      { slug: 'feixiao', why: 'A dupla de Caça mais acessível do meta: gera SP, +10,8% VEL, +60% Dano Crítico e cargas constantes de Aureus Voador!' },
      { slug: 'robin', why: 'Seus ataques frequentes e o Básico Aprimorado de vários golpes disparam o Concerto sem parar.' },
      { slug: 'aventurine', why: 'Cada Ataque Extra da E2 carrega a Aposta Cega de Aventurine.' },
    ],
  },
  {
    slug: 'moze',
    name: 'Moze',
    epithet: 'Guarda das Sombras de Yaoqing',
    rarity: 4,
    element: 'Raio',
    path: 'Caça',
    archetype: 'Ataque Extra (FuA)',
    spRole: 'Neutro (0 SP)',
    faction: 'Xianzhou Yaoqing',
    stats: { hp: 811, atk: 600, def: 353, spd: 111 },
    energyCost: 110,
    spdTarget: '134+ VEL (ou Bota de ATQ% — ele sai do campo enquanto a Presa está ativa!)',
    mainStats: {
      body: 'Taxa Crítica ou Dano Crítico',
      feet: 'ATQ% ou Velocidade',
      sphere: 'Bônus de Dano Raio%',
      rope: 'ATQ%',
      substats: 'Taxa Crít. > Dano Crít. > ATQ% > Velocidade',
    },
    verdict:
      'O sub-DPS 4★ de Ataque Extra mais agressivo contra chefes: marca o chefe como **Presa**, desaparece da barra de ação (ficando imune a golpes!) e aplica `+25%` de Vulnerabilidade a Ataques Extras + `+40%` de Dano Crítico (E2) enquanto salta das sombras a cada 3 ataques do time!',
    about:
      'Guarda das Sombras silencioso sob o comando da General Feixiao no Xianzhou Yaoqing. Em lutas contra chefes de alvo único, rivaliza diretamente com sub-DPS 5★.',
    howTo:
      'Use a Perícia (E) no chefe principal para marcá-lo como **Presa** com 9 cargas e entrar no estado **Partiu** (Moze sai da barra de ação). Cada ataque de qualquer aliado no chefe consome 1 carga e causa dano Raio adicional; a cada 3 cargas consumidas, Moze salta das sombras com um **Ataque Extra**! Ao gastar as 9 cargas, ele volta ao campo com avanço de ação pronto para marcar novamente.',
    skills: [
      { kind: 'basic', name: 'Arremesso Rápido', text: 'Golpe simples de Raio.' },
      { kind: 'skill', name: 'Golpe da Frota', text: 'Marca o alvo como **Presa** (9 cargas, conta como penalidade para Acheron e Dr. Ratio!) e aplica **+25% de Dano de Ataque Extra recebido** (Traço A6) + **+40% de Dano Crítico recebido** (E2!). Enquanto houver aliados vivos, Moze entra no estado Partiu.' },
      { kind: 'ultimate', name: 'Execução Arrebatadora', text: 'Causa alto Dano Raio em alvo único e dispara imediatamente o Ataque Extra do Talento (conta como Dano de Ataque Extra e ganha +30% de Dano na E4!).' },
      { kind: 'talent', name: 'Penas em Cascata, Lâminas em Voo', text: 'Enquanto há uma Presa, cada ataque de aliado nela gera dano adicional de 30% ATQ e consome 1 carga; a cada 3 cargas consumidas, Moze desfere um **Ataque Extra** no chefe (3 Ataques Extras por Perícia!). Seu Traço A2 ainda devolve +1 SP após o Ataque Extra!' },
      { kind: 'technique', name: 'Asas Ocultas', text: 'Fica invisível por 20 s; atacar um inimigo invisível aumenta o Dano de Moze em +30% por 2 turnos.' },
    ],
    rotation: [
      ['Abra com a Perícia (E) de Moze no chefe principal (o Traço A4 adianta sua ação em +30% no início da luta!)', 'Aplica +25% Vulnerabilidade a Ataques Extras e +40% Dano Crítico (E2) antes de Feixiao agir!'],
      ['Moze entra no estado Partiu: ele não gasta turnos nem toma dano enquanto o time ataca o chefe', 'O Traço A2 ainda recupera +1 SP após o 1º Ataque Extra, tornando Moze SP-Neutro!'],
      ['Atire sem parar no chefe marcado com Feixiao, Aventurine e Robin', 'A cada 3 ataques no chefe, Moze salta com 1 Ataque Extra (alimentando Aureus Voador, Robin e Duran!)'],
      ['Solte a Perícia Suprema (Q) de Moze dentro do Concerto de Robin', 'Dispara a Suprema + 1 Ataque Extra seguido = 2 ataques de uma vez para Feixiao!'],
      ['Assim que as 9 cargas acabarem, Moze reaparece com +20% de avanço de ação para reaplicar a Presa', 'Zero tempo morto contra chefes da Memória do Caos e Sombra Apocalíptica'],
    ],
    conePicks: [
      { name: 'Percorrendo o Mar Estelar', best: true, why: '5★ gratuito da Loja da Herta (S5): +16% a +32% Taxa Crítica e +40% ATQ.' },
      { name: 'Eu Me Aventuro para Caçar', why: '+15% Taxa Crítica e DEF ignorada na Suprema.' },
    ],
    cavernPicks: [
      { name: 'O Valente de Voo Rasante', best: true, why: '+12% ATQ, +6% Taxa Crítica e +36% Dano na Suprema.' },
      { name: 'Mergulhadora Pioneira de Águas Mortas', why: 'Ótima alternativa (+12% Dano, +8% Taxa e +24% Dano Crítico) já que Presa + E2 contam como 2 penalidades!' },
    ],
    planarPicks: [
      { name: 'Duran, Dinastia dos Lobos Errantes', best: true, why: 'Soma +25% Dano de Ataque Extra (incluindo a Suprema!) e +25% Dano Crítico rapidamente.' },
      { name: 'Izumo Gensei e Reino Divino de Takama', why: '+12% ATQ e +12% Taxa Crítica imediatos ao lado de Feixiao.' },
    ],
    eidolons: [
      ['E1 · Guardião do Juramento', 'Inicia o combate com +20 de Energia e recupera +2 de Energia a cada dano adicional do Talento.'],
      ['E2 · Punição do Vingador', 'Todos os aliados causam **+40% de Dano Crítico** contra o inimigo marcado como Presa (o maior salto de Moze!).'],
      ['E3 · Perseguição Mortal', 'Nível da Perícia Suprema +2 e Talento +2.'],
      ['E4 · Vigilância nas Sombras', 'Ao usar a Suprema, o Dano causado por Moze aumenta em +30% por 2 turnos.'],
      ['E5 · Falsidade Revelada', 'Nível da Perícia +2 e Ataque Básico +1.'],
      ['E6 · Fiel na Devoção', 'Aumenta o multiplicador do Ataque Extra do Talento em +25%.'],
    ],
    strengths: [
      'Entrega +25% de Vulnerabilidade de Ataque Extra e +40% de Dano Crítico (E2) no chefe — teto de alvo único acima de 7 de Março Caça!',
      'SP-Neutro graças ao Traço que devolve +1 SP e imune a golpes inimigos enquanto está no estado Partiu',
    ],
    weaknesses: [
      'A marca Presa fica presa em 1 alvo até ele morrer ou consumir as 9 cargas (excelente contra chefes, menos flexível em Pura Ficção)',
    ],
    partners: [
      { slug: 'feixiao', why: 'Multiplica os Ataques Extras e a Suprema de Feixiao com +25% Vulnerabilidade + +40% Dano Crítico (E2) e 3+ Ataques Extras fora de turno!' },
      { slug: 'robin', why: 'Cada salto das sombras de Moze ativa o dano adicional de Robin e gera Energia.' },
      { slug: 'aventurine', why: 'Acelera a chuva de fichas de Aventurine com 3 Ataques Extras por ciclo.' },
    ],
  },
]

export const CHARACTER_BY_SLUG: Record<string, HsrCharacter> = Object.fromEntries(CHARACTERS.map((c) => [c.slug, c]))
