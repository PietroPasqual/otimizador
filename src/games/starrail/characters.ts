import type { HsrLightConeName, HsrRelicName } from './equipment'
import type { HsrArchetype, HsrElement, HsrPath, HsrSkillKind, HsrSpRole } from './meta'
import { EXTRA_CHARACTERS } from './characters.extra'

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
  {
    slug: 'tribbie',
    name: 'Tribbie',
    epithet: 'Mensageira de Janus · Herdeira de Crisos',
    rarity: 5,
    element: 'Quântico',
    path: 'Harmonia',
    archetype: 'Suporte / Sustentação',
    spRole: 'Gerador (+SP)',
    faction: 'Amphoreus · Herdeiros de Crisos',
    stats: { hp: 1048, atk: 524, def: 728, spd: 96 },
    energyCost: 120,
    spdTarget: '< 95 VEL (build Poetisa lenta de alto dano!) ou 120+ VEL (build rápida Vonwacq + Dança! Dança! Dança!)',
    mainStats: {
      body: 'Dano Crítico ou Taxa Crítica',
      feet: 'PV% (nunca Velocidade se usar Poetisa!)',
      sphere: 'PV% (escala 100% com PV Máx. + soma PV dos aliados!)',
      rope: 'Taxa de Regeneração de Energia% (ou PV% com assinatura)',
      substats: 'Dano Crít. > Taxa Crít. > PV% (0 VEL na build Poetisa!)',
    },
    verdict:
      'A suporte de aura mais universal de Amphoreus: combina **+24% de Penetração de todas as Resistências** na Perícia com **+30% de Vulnerabilidade em Zona** na Suprema (dois multiplicadores raros que funcionam até em Castorice, A Herta e Super Quebra!), enquanto dispara foguetes em área toda vez que aliados usam Perícia Suprema!',
    about:
      'A primeira semideusa de Amphoreus, portadora da Chama Primordial da Passagem dividida entre Tribbie, Trianne e Trinnon.',
    howTo:
      'Ative a Técnica antes da luta para começar já com **Numinosidade (+24% Pen. RES)** ativa sem gastar SP! Mantenha a Zona da Suprema (**Adivinhe Quem Mora Aqui**) ativa em 100% do tempo (+30% Vulnerabilidade + dano adicional concentrado no chefe com mais PV) e deixe seus colegas dispararem Supremas para Tribbie lançar Ataques Extras gratuitos em área!',
    skills: [
      { kind: 'basic', name: 'Cem Foguetinhos', text: 'Ataque Básico em Explosão (3 alvos!) escalando com PV Máximos — gera +1 SP e atinge múltiplos inimigos!' },
      { kind: 'skill', name: 'Onde Foram os Presentes', text: 'Concede **Numinosidade** por 3 turnos de Tribbie (quanto mais lenta ela for, mais tempo dura para o time!): aumenta a **Penetração de todas as RES de todos os aliados em +24%**!' },
      { kind: 'ultimate', name: 'Adivinhe Quem Mora Aqui', text: 'Abre uma Zona por 2 turnos: todos os inimigos sofrem **+30% de Dano Recebido (Vulnerabilidade)** e cada inimigo atingido por um aliado faz o chefe de maior PV sofrer dano Quântico adicional!' },
      { kind: 'talent', name: 'Tribbie Está Sempre Ocupada', text: 'Sempre que qualquer outro aliado usa sua Perícia Suprema, Tribbie lança imediatamente um **Ataque Extra Quântico em área** em todos os inimigos (1 vez por aliado, resetando quando Tribbie usa a própria Suprema!). Seu Traço ainda soma **9% da soma dos PV Máximos de todos os aliados** aos próprios PV de Tribbie!' },
      { kind: 'technique', name: 'Se Você Está Contente Bata Palmas', text: 'Ao entrar em batalha, ativa automaticamente Numinosidade (+24% Pen. RES) por 3 turnos sem precisar usar a Perícia no 1º turno!' },
    ],
    rotation: [
      ['Ative a Técnica antes de entrar em combate', 'Começa com +24% de Penetração de RES ativa gratuitamente por 3 turnos'],
      ['Use Ataque Básico em Explosão no 1º turno (+1 SP)', 'Gera SP e Energia acertando 3 inimigos de uma vez'],
      ['Ative a Perícia Suprema (Q) para abrir a Zona (+30% Vulnerabilidade)', 'Reseta os contadores de Ataque Extra para todos os 3 colegas'],
      ['Solte as Supremas dos colegas (A Herta, Castorice, Hyacine, Anaxa)', 'Cada Suprema aliada dispara um foguete em área de Tribbie + +1,5 Energia por alvo atingido!'],
      ['Renove a Perícia (E) apenas a cada 3 turnos de Tribbie', 'Mantém economia fortemente positiva de Pontos de Perícia (+1 SP líquido a cada 3 turnos)'],
    ],
    conePicks: [
      { name: 'Se o Tempo Fosse Uma Flor', best: true, why: 'Assinatura monstruosa: +36% Dano Crítico próprio, 12 de Energia por Ataque Extra e **+48% de Dano Crítico para toda a equipe**!' },
      { name: 'Dança! Dança! Dança!', why: 'Como Tribbie recupera Energia fora do turno quando aliados atacam em área, ela spama `Dança! Dança! Dança! S5 (+24% avanço)` mais rápido que qualquer outra Harmonia!' },
    ],
    cavernPicks: [
      { name: 'Poetisa do Colapso do Luto', best: true, why: 'Com 96 de VEL base, os -8% de Poetisa já colocam Tribbie abaixo de 95 VEL automaticamente (+32% Taxa Crítica sem esforço!).' },
      { name: 'Águia da Linha do Crepúsculo', why: 'Alternativa de 0-ciclos combinada com `Dança! Dança! Dança!` para puxar o time inteiro múltiplas vezes.' },
    ],
    planarPicks: [
      { name: 'Coleção Serena do Domínio dos Ossos', best: true, why: '+12% PV Máx. e +28% Dano Crítico (Tribbie passa facilmente de 6.000–8.000 PV em combate!).' },
      { name: 'Lushaka, os Mares Submersos', why: '+5% Regeneração de Energia e +12% ATQ quando pareada com carregadores de ATQ como A Herta ou Feixiao.' },
    ],
    eidolons: [
      ['E1 · Ritual da Colher de Açúcar', 'O E1 mais quebrado de Amphoreus: enquanto a Zona está ativa, **soma +24% do dano total causado pelos aliados como Dano Verdadeiro (True DMG)** concentrado no chefe de maior PV!'],
      ['E2 · Guia de Visita aos Sonhos', 'Aumenta o dano adicional da Zona para 120% do valor original e adiciona +1 acerto extra.'],
      ['E3 · Tesouro do Brilho Matutino', 'Nível da Perícia Suprema +2 e Ataque Básico +1.'],
      ['E4 · Paz do Laço Empático', 'Enquanto Numinosidade está ativa, o dano de todos os aliados **ignora 18% da DEF** dos inimigos!'],
      ['E5 · Relógio da Origem das Maravilhas', 'Nível da Perícia +2 e Talento +2.'],
      ['E6 · Manhã do Brilho Estelar', 'Tribbie lança um Ataque Extra também ao usar a própria Suprema e o dano de seus Ataques Extras aumenta em **+729%**!'],
    ],
    strengths: [
      'Buffs de Zona/Aura (+24% Pen. RES + +30% Vulnerabilidade) funcionam automaticamente em 100% dos Memoespíritos e escaladores de PV',
      'Ganha +1,5 de Energia para CADA inimigo atingido por QUALQUER aliado — em Pura Ficção ou com A Herta/Castorice, enche a Suprema em 1 turno!',
    ],
    weaknesses: [
      'Contra 1 único inimigo isolado sem ataques frequentes da equipe, a geração passiva de Energia desacelera',
    ],
    partners: [
      { slug: 'castorice', why: 'A melhor Harmonia para Castorice: multiplica PV/Memoespírito sem desperdiçar buffs de ATQ e soma o próprio HP alto ao pool da equipe!' },
      { slug: 'the-herta', why: 'Cada Ataque Extra em área de Tribbie gera +5 marcas de Interpretação e +15 de Energia para A Herta!' },
      { slug: 'hyacine', why: 'Hyacine aumenta os PV Máximos do time todo, o que multiplica duplamente o Traço de PV de Tribbie e o dano de Ica!' },
      { slug: 'anaxa', why: 'As Perícias duplas em 5 acertos de Anaxa enchem a Energia de Tribbie sem parar.' },
    ],
  },
  {
    slug: 'hyacine',
    name: 'Hyacine',
    epithet: 'Médica do Crepúsculo & Pequena Ica',
    rarity: 5,
    element: 'Vento',
    path: 'Recordação',
    archetype: 'Suporte / Sustentação',
    spRole: 'Neutro (0 SP)',
    faction: 'Amphoreus · Pátio do Crepúsculo',
    stats: { hp: 1087, atk: 388, def: 631, spd: 110 },
    energyCost: 140,
    spdTarget: '200+ VEL em combate! (Traço converte toda VEL acima de 200 em Cura e dano de Ica!)',
    mainStats: {
      body: 'Bônus de Cura Realizada% (Traço já garante **100% de Taxa Crítica** gratuita para Hyacine e Ica!)',
      feet: 'Velocidade',
      sphere: 'PV%',
      rope: 'Taxa de Regeneração de Energia%',
      substats: 'Velocidade (até 200+!) > PV% > Dano Crítico > Resistência a Efeitos (0% Taxa Crítica necessária!)',
    },
    verdict:
      'A melhor sustentadora ofensiva do jogo e motor supremo de equipes de PV/Recordação: seu Traço concede **100% de Taxa Crítica gratuita** para ela e para o pégaso rechonchudo **Pequena Ica**, aumenta os **PV Máximos de toda a equipe em +30% + 600** na Suprema e transforma toda cura realizada em explosões em área!',
    about:
      'Médica gentil do Bosque da Epifania e semideusa do Céu em Amphoreus, inseparável de sua Memoespírito alada Pequena Ica.',
    howTo:
      'Monte **200+ de Velocidade em combate** (muito fácil graças aos 110 de VEL base + 14 de Traços + `Deusa Guerreira 12%` + `Árvore Gigante 6%`!) e **nunca coloque Taxa Crítica nas relíquias** (ela já ganha +100% de Taxa Crítica de graça!). Use Perícia + Suprema (**Após a Chuva**) para aumentar os PV Máximos do time todo, limpar penalidades automaticamente e deixar Pequena Ica curar sempre que alguém perder Vida e contra-atacar em área!',
    skills: [
      { kind: 'basic', name: 'Quando a Brisa Acaricia as Nuvens', text: 'Golpe de Vento baseado nos PV Máximos de Hyacine.' },
      { kind: 'skill', name: 'Amor Além do Arco-Íris', text: 'Invoca a Memoespírito **Pequena Ica**, limpa 1 penalidade de todos os aliados e restaura PV de toda a equipe e de Ica.' },
      { kind: 'ultimate', name: 'Nós, que Voamos para o Crepúsculo', text: 'Invoca/cura Ica, restaura PV da equipe e entra no estado **Após a Chuva** por 3 turnos: **aumenta os PV Máximos de todos os aliados em +30% + 600** e faz Pequena Ica disparar ataques em área toda vez que Hyacine agir!' },
      { kind: 'talent', name: 'A Primeira Luz Cura o Mundo', text: 'Sempre que qualquer aliado perde PV, Pequena Ica consome 4% dos próprios PV para curá-lo automaticamente! Seus Traços concedem **+100% de Taxa Crítica** a Hyacine e Ica, e convertem cada 1 de VEL acima de 200 em +1% PV Máx. e +1% Cura (até +200% em 400 VEL!), fazendo Ica causar dano igual a **toda a cura acumulada**!' },
      { kind: 'technique', name: 'Um Belo Dia, Uma Vida de Alegria!', text: 'No início da batalha, cura toda a equipe em 30% PV + 600 e aumenta os PV Máximos de todos em +20% por 2 turnos!' },
    ],
    rotation: [
      ['Ative a Técnica antes da luta', 'Já inicia o combate com +20% de PV Máximos extras para todo o quarteto'],
      ['No 1º turno (a 200+ VEL!), use a Perícia (E) e logo em seguida a Suprema (Q)', 'Invoca Pequena Ica, ativa Após a Chuva (+30% PV + 600) e já dispara o 1º ataque em área de Ica'],
      ['Toda vez que inimigos atacarem ou Castorice drenar PV, Ica cura reativamente fora de turno', 'Enche a barra de Novo Broto do Dragão Infernal de Castorice em velocidade recorde!'],
      ['Alterne Perícia (para renovar Suprema de 3 turnos) ou Básico conforme o saldo de SP', 'Com 200+ VEL, Hyacine age 3 vezes já no Ciclo 0!'],
      ['Com o Cone assinatura, até o Básico de Hyacine drena 1% PV dos aliados', 'Ativa simultaneamente a cura reativa de Ica, cargas de Castorice e +18% Vulnerabilidade!'],
    ],
    conePicks: [
      { name: 'Que o Arco-Íris Permaneça no Céu', best: true, why: 'Um dos melhores Cones de assinatura do jogo: +18% VEL, micro-dreno de 1% PV (que liga Castorice, Blade e a própria Ica!) e +18% de Vulnerabilidade nos inimigos!' },
      { name: 'As Cortinas da Memória Nunca Caem', why: 'Cone 5★ **100% gratuito S5 da Loja da Herta**: +12% Velocidade para bater os 200 VEL com folga e +16% de Dano para toda a equipe!' },
      { name: 'Vitória em um Piscar de Olhos', why: 'Alternativa 4★ gratuita do Salão Esquecido (+24% Dano Crítico e +16% Dano ao time).' },
    ],
    cavernPicks: [
      { name: 'Deusa Guerreira do Sol e do Trovão', best: true, why: 'Feito sob medida para Hyacine: soma **+12% de Velocidade** total e concede **+15% de Dano Crítico para todos os aliados**!' },
    ],
    planarPicks: [
      { name: 'Árvore Gigante da Reflexão Arrebatadora', best: true, why: '+6% Velocidade e +20% de Cura Realizada (como Ica converte cura acumulada diretamente em dano, +20% Cura = +20% Dano de Ica!).' },
      { name: 'Amphoreus, a Terra Eterna', why: 'Concede +8% de Velocidade permanente para todos os aliados enquanto Ica estiver em campo!' },
    ],
    eidolons: [
      ['E1 · Protetora da Chama Noturna', 'Durante Após a Chuva, aumenta os PV Máximos dos aliados em **mais +50%** (total +80% PV!) e cada ataque aliado cura mais 8% dos PV de Hyacine!'],
      ['E2 · Venha Sentar no Meu Pátio', 'Sempre que os PV de qualquer aliado diminuem, a Velocidade de Hyacine sobe em **+30% por 2 turnos** (chegando fácil a 230–250 VEL = muito mais cura e dano!).'],
      ['E3 · Partir em Direção ao Sol!', 'Nível da Perícia Suprema +2, Básico +1 e Perícia do Memoespírito +1.'],
      ['E4 · Te Presenteio com Este Âmbar Solar', 'Cada ponto de Velocidade acima de 200 passa a conceder também **+2% de Dano Crítico** para Hyacine e Ica!'],
      ['E5 · Cetim Crepuscular das Marés', 'Nível da Perícia +2, Talento +2 e Talento do Memoespírito +1.'],
      ['E6 · Ó, Céu, Ouça Minha Prece', 'Ica retém maior parcela do contador de cura após atacar e concede **+20% de Penetração de todas as RES** para toda a equipe!'],
    ],
    strengths: [
      '+100% de Taxa Crítica nativa no Traço: zero rolls desperdiçados, causando dano de Sub-DPS enquanto deixa o time imortal',
      'Dobra a velocidade de invocação do Dragão Infernal de Castorice graças ao aumento de PV Máximo + curas fora de turno',
    ],
    weaknesses: [
      'Quer usar Perícia frequentemente para manter 100% de uptime de Após a Chuva (leve colegas neutros/positivos em SP como Castorice e Tribbie!)',
    ],
    partners: [
      { slug: 'castorice', why: 'A dupla mais sinérgica de Honkai: Star Rail: +30% PV Máximos, curas reativas constantes e +5º corpo vivo em campo para drenar!' },
      { slug: 'tribbie', why: 'Soma os PV inflados de toda a equipe + Ica no Traço de Tribbie e multiplica o dano em área de Ica.' },
      { slug: 'cyrene', why: 'Forma o esquadrão completo de Herdeiros de Crisos / Recordação com 6 unidades em campo!' },
      { slug: 'the-herta', why: 'Os ataques constantes de Ica em 5 alvos a 200+ VEL geram pilhas de Interpretação e Energia sem parar.' },
    ],
  },
  {
    slug: 'phainon',
    name: 'Phainon',
    epithet: 'Portador do Mundo · Khaslana',
    rarity: 5,
    element: 'Físico',
    path: 'Destruição',
    archetype: 'Euforia / Território',
    spRole: 'Consumidor (-SP)',
    faction: 'Amphoreus · Okhema',
    stats: { hp: 1436, atk: 582, def: 703, spd: 94 },
    energyCost: 0,
    spdTarget: '135 VEL (sincronia -1 VEL com Sunday 134) ou Base (94 VEL com suportes de 160+ VEL)',
    mainStats: {
      body: 'Taxa Crítica ou Dano Crítico',
      feet: 'ATQ% (com suportes 160+ VEL) ou Velocidade (setup -1 VEL)',
      sphere: 'Bônus de Dano Físico% ou ATQ%',
      rope: 'ATQ% (não usa Energia comum — usa 12 Chamas Primordiais!)',
      substats: 'Taxa Crít. (buscar 90–100% em combate) > Dano Crít. > ATQ%',
    },
    verdict:
      'O hipercarregador mais cinematográfico do jogo: acumula **12 Chamas Primordiais** sempre que seus suportes usam habilidades nele, transforma-se em **Khaslana**, abre um **Território** dimensional que implanta Fraqueza Física em todos os inimigos e luta **sozinho em campo com 8 turnos extras consecutivos** mantendo todos os buffs congelados!',
    about:
      'Herdeiro de Crisos de Aedes Elysiae destinado a carregar a Chama Primordial do Sustenta-Mundo através de milhões de ciclos eternos de Amphoreus.',
    howTo:
      'Monte suportes que **apontem habilidades diretamente em Phainon** (Sunday, Tingyun, Robin, Gallagher/Huohuo): cada buff/cura aplicado nele concede **+1 Chama Primordial** + **+45% Dano Crítico**! Ao juntar **12 Chamas Primordiais**, ative a Perícia Suprema **com todos os buffs ativos**: os 3 colegas saem temporariamente do campo (congelando a duração dos buffs deles!) e Khaslana executa 8 turnos devastadores de meteoros (*Fundação: Julgamento Estelar*) e contra-ataques!',
    skills: [
      { kind: 'basic', name: 'Marcha para a Redenção', text: 'Na forma humana: golpe Físico simples. Transformado (*Criação*): golpe em Explosão que gera +2 cargas de Flagelo.' },
      { kind: 'skill', name: 'Que Haja Luz', text: 'Forma humana: Dano Físico em Explosão e ganha **+2 Chamas Primordiais**. Transformado: escolhe entre **Calamidade** (provoca todos os inimigos, reduz dano recebido em 75% e contra-ataca em área!) ou **Fundação: Julgamento Estelar** (consome 4 Flagelos para derrubar um meteoro colossal de 1.170% do ATQ!).' },
      { kind: 'ultimate', name: 'Aquele que Carrega o Mundo Deve Arder', text: 'Consome **12 Chamas Primordiais** (guarda até +3 excedentes): transforma-se em Khaslana, abre o Território (implantando **Fraqueza Física em todos os inimigos**!), retira os aliados do campo (imunes a dano e **sem gastar duração dos buffs em Phainon!**) e ganha **8 Turnos Extras** a 60% da VEL Base!' },
      { kind: 'talent', name: 'Corpo Ígneo', text: 'Sempre que Phainon é alvo de habilidade de qualquer aliado ou inimigo, ganha **+1 Chama Primordial** e **+30% Dano Crítico**; receber cura ou escudo de aliado concede **+45% de Bônus de Dano** por 4 turnos!' },
      { kind: 'technique', name: 'O Começo do Fim', text: 'Eleva o limite máximo de Pontos de Técnica da equipe para 8; no mapa, derrota inimigos comuns instantaneamente sem lutar, e contra chefes concede Energia, SP e Flagelo extra!' },
    ],
    rotation: [
      ['Use a Perícia de Phainon (+2 Chamas) → Sunday E + Q em Phainon (+2 Chamas + turno extra!)', 'Cada habilidade apontada em Phainon acumula Chamas Primordiais e acúmulos de Capitão Navegante'],
      ['Use a Perícia de Phainon novamente (+2 Chamas) + Tingyun E/Q ou cura de Gallagher/Hyacine', 'A cura/escudo ativa +45% de Dano extra do Traço de Phainon!'],
      ['Ao atingir 12/12 Chamas Primordiais com todos os buffs de 1 turno ativos, aperte a Suprema!', 'Congela todos os buffs de curta duração pelos 8 turnos inteiros da transformação!'],
      ['Dentro do Território: sempre que tiver 4+ Flagelos, lance Fundação: Julgamento Estelar (meteoro!)', 'Derruba o meteoro de maior multiplicador de Destruição do jogo ignorando a formação inimiga'],
      ['Quando houver muitos inimigos prestes a agir, use Calamidade para puxar ataques e gerar Flagelos', 'Ao encerrar o 8º turno, desfere o golpe final em área e devolve toda a equipe intacta ao campo!'],
    ],
    conePicks: [
      { name: 'Assim Arde a Alvorada', best: true, why: 'Assinatura absurda: os **+12 de Velocidade Base** aceleram diretamente os 8 turnos do Território, além de ignorar 18% da DEF e dar +60% de Dano!' },
      { name: 'Na Queda de um Aeon', why: 'Excelente opção 5★ gratuita S5 da Loja da Herta (+64% ATQ e +24% Dano ao quebrar a Fraqueza Física implantada pelo Território!).' },
    ],
    cavernPicks: [
      { name: 'Capitão Navegante de Ondas', best: true, why: 'Feito exclusivamente para Phainon: ganha 2 acúmulos ao ser buffado por Sunday/Tingyun e ativa **+48% de ATQ** ao entrar na Suprema (que fica congelado o Território inteiro!).' },
      { name: 'Erudita Perdida na Erudição', why: 'Boa alternativa transitória (+8% Taxa Crítica e +20% Dano nas Perícias).' },
    ],
    planarPicks: [
      { name: 'Arcádia dos Sonhos Tecidos', best: true, why: 'Como os 3 colegas saem do campo durante o Território de Phainon (ficando apenas 1 aliado em campo!), ele recebe o bônus máximo de **+36% de Dano** automaticamente!' },
      { name: 'Salsotto Inerte', why: 'Alternativa clássica pela Taxa Crítica caso já tenha peças perfeitas.' },
    ],
    eidolons: [
      ['E1 · Fogo e Luz Atam a Virtude e o Vício', 'Acelera a Velocidade dos turnos extras de Khaslana (até 84% da VEL Base ao abater inimigos) e concede **+50% de Dano Crítico** na Suprema!'],
      ['E2 · Céu e Terra Remexem a Espuma Mortal', 'Um dos maiores E2 do jogo: ganha **+20% de Penetração de RES Física** e consumir 4 Flagelos no meteoro concede **1 Turno Extra gratuito imediatamente**!'],
      ['E3 · Nas Profundezas do Silêncio, Sepultado na Ruína', 'Nível da Perícia Suprema +2 e Ataque Básico +1.'],
      ['E4 · Rostos dos Titãs, Ofuscados pelo Tempo', 'Calamidade acumula mais Alma Ardente para contra-ataques devastadores.'],
      ['E5 · A Roda Gira Eternamente', 'Nível da Perícia +2 e Talento +2.'],
      ['E6 · As Chamas do Passado Ainda Queimam', 'Remove o limite de Chamas Primordiais excedentes, inicia a luta com +6 Chamas e o meteoro soma **+36% de Dano Verdadeiro (True DMG)** sobre o alvo de maior PV!'],
    ],
    strengths: [
      'Congela buffs de 1 turno durante todos os 8 turnos do Território e protege os suportes frágeis tirando-os do campo',
      'Implanta Fraqueza Física automaticamente em todos os inimigos e limpa lutas de mapa sem entrar em batalha',
    ],
    weaknesses: [
      'Como só existe 1 Território ativo por vez, não combine Phainon com outro personagem que dependa do próprio Território simultâneo (como Castorice)',
    ],
    partners: [
      { slug: 'sunday', why: 'Parceiro número 1: aponta Perícia e Suprema em Phainon (+2 Chamas), puxa 100% para dobrar as Perícias de Phainon e ativa os +45% de Dano do Traço caso haja escudo/cura!' },
      { slug: 'tingyun', why: 'Suporte 4★ perfeita: tanto a Perícia quanto a Suprema apontam diretamente em Phainon, gerando Chamas Primordiais rapidíssimo!' },
      { slug: 'robin', why: 'Puxa todo o time antes da transformação para gerar as últimas Chamas e congela seu enorme buff de +1.200 ATQ dentro do Território!' },
      { slug: 'cyrene', why: 'Sua Ode dedicada aos Herdeiros de Crisos potencializa diretamente o Sustenta-Mundo de Phainon.' },
    ],
    avoid: [
      { slug: 'castorice', why: 'Apenas 1 Território pode existir em campo ao mesmo tempo — o Território de Phainon e o do Dragão Infernal disputam espaço e papéis.' },
    ],
  },
  {
    slug: 'anaxa',
    name: 'Anaxa',
    epithet: 'Sábio Herege do Bosque · Anaxágoras',
    rarity: 5,
    element: 'Vento',
    path: 'Erudição',
    archetype: 'Hypercarry / Invocação',
    spRole: 'Neutro (0 SP)',
    faction: 'Amphoreus · Bosque da Epifania',
    stats: { hp: 970, atk: 757, def: 558, spd: 97 },
    energyCost: 140,
    spdTarget: '134+ VEL (ou Águia 4p rápido como bateria de A Herta!)',
    mainStats: {
      body: 'Taxa Crítica (como Hipercarregador solo, já ganha +140% Dano Crít. do Traço!) ou ATQ%',
      feet: 'Velocidade',
      sphere: 'ATQ% ou Bônus de Dano Vento%',
      rope: 'ATQ% (Hypercarry) ou Taxa de Regeneração de Energia% (Sub-DPS de A Herta)',
      substats: 'Taxa Crít. (até 100%!) > Velocidade > Dano Crít. > ATQ%',
    },
    verdict:
      'O Erudição mais versátil já lançado: **implanta todas as 7 Fraquezas Elementais** nos inimigos, dispara uma **2ª Perícia 100% gratuita** em todo turno e adapta seu Traço automaticamente — dando **+140% de Dano Crítico próprio** como Hipercarregador solo (1 Erudição) OU **+50% de Dano para o time todo** ao lado de A Herta (2+ Erudição)!',
    about:
      'Erudito fundador dos Nousporistas no Bosque da Epifania e portador da Chama Primordial da Razão em Amphoreus.',
    howTo:
      'Anaxa funciona em dois modos de elite: **1) Ao lado de A Herta (2 Erudição):** use `Águia da Linha do Crepúsculo` + Corda de Regeneração para disparar 2 Perícias por turno (10 acertos totais!), implantar todas as 7 Fraquezas e dar `+50% de Dano` para toda a equipe; **2) Hipercarregador Solo (1 Erudição com Sunday + Robin/Tribbie):** ganhe `+140% de Dano Crítico` nativo e derreta tanto salas de 5 alvos quanto **chefes de alvo único** (pois os 5 tiros de Ricochete concentram 100% no chefe sozinho!).',
    skills: [
      { kind: 'basic', name: 'O Tormento Gera a Verdade', text: 'Disparo de Vento que também implanta 1 Fraqueza aleatória que o alvo ainda não possua.' },
      { kind: 'skill', name: 'Fractais Exilam a Falácia', text: 'Dispara 5 tiros de Ricochete (priorizando inimigos ainda não atingidos no disparo; contra 1 chefe, **todos os 5 tiros acertam o chefe**!), aumentando +20% de Dano por inimigo na sala e implantando Fraquezas a cada acerto!' },
      { kind: 'ultimate', name: 'O Surgimento da Vida Esculpe a Terra', text: 'Coloca todos os inimigos em **Sublimação** por 1 turno: **implanta simultaneamente TODAS as 7 Fraquezas Elementais** em cada inimigo e paralisa inimigos sem resistência a controle!' },
      { kind: 'talent', name: 'A Sabedoria Tétrade Reina Três Vezes', text: 'Inimigos com **5 ou mais Fraquezas diferentes** entram em *Natureza Qualitativa*: Anaxa causa +30% de Dano a eles, **ignora 28% da DEF** (Traço A4!) e, após atacar um alvo nesse estado, dispara **1 uso extra gratuito da Perícia** (sem gastar SP!). Traço A6: **1 Erudição = +140% Dano Crít. próprio**; **2+ Erudição = +50% Dano para toda a equipe**!' },
      { kind: 'technique', name: 'Pupila Prismática', text: 'Aterroriza inimigos próximos; ao iniciar batalha, implanta a Fraqueza do elemento do atacante aliado em todos os inimigos!' },
    ],
    rotation: [
      ['Use a Suprema (Q) no início para colocar todos os inimigos com 7 Fraquezas instantaneamente', 'Ativa Natureza Qualitativa (28% DEF ignorada + Perícia dupla gratuita!) desde o 1º turno'],
      ['No turno de Anaxa, use a Perícia (E) — ela dispara automaticamente uma 2ª Perícia grátis em seguida!', '10 acertos de ricochete em 1 turno = +30 Energia extra pelo Traço A2 + montanha de cargas para A Herta!'],
      ['Se estiver sem SP na dupla com A Herta, até o Ataque Básico de Anaxa também dispara a Perícia grátis!', 'Transforma Anaxa em gerador de +1 SP mantendo o disparo da Perícia extra!'],
      ['Como Hipercarregador solo (sem outra Erudição), combine com Sunday (-1 VEL) + Robin/Tribbie', '4 Perícias completas a cada par de turnos com +140% Dano Crítico e 28% DEF ignorada!'],
      ['Contra chefes da Sombra Apocalíptica, aproveite as 7 Fraquezas implantadas', 'Permite que absolutamente qualquer aliado da equipe quebre a barra de Tenacidade do chefe!'],
    ],
    conePicks: [
      { name: 'A Vida Forjada em Chamas', best: true, why: 'Assinatura versátil: +10 Energia por turno (garante Suprema de 2 turnos!), +60% Dano próprio e aplica -12% DEF em todos os inimigos para A Herta!' },
      { name: 'Em Direção ao Inalcançável', why: 'Excelente opção 5★ caso Anaxa seja o Hipercarregador principal (+12% Taxa, +60% Dano e +1 SP na Suprema!).' },
      { name: 'Cálculo Incessante', why: 'Cone 5★ 100% gratuito S5 da Loja da Herta (+52% ATQ e +16% VEL em área).' },
    ],
    cavernPicks: [
      { name: 'Erudita Perdida na Erudição', best: true, why: 'Melhor conjunto para dano pessoal e Hipercarregador (+8% Taxa Crítica e +20% a +45% Dano nas Perícias duplas!).' },
      { name: 'Águia da Linha do Crepúsculo', why: 'Melhor conjunto como Sub-DPS de A Herta: com Suprema a cada 2 turnos, adianta +25% a ação sem parar!' },
    ],
    planarPicks: [
      { name: 'Izumo Gensei e Reino Divino de Takama', best: true, why: 'Perfeito ao lado de A Herta: +12% ATQ e +12% Taxa Crítica permanentes.' },
      { name: 'Linha de Frente: Glamoth', why: 'Excelente quando jogado como Hipercarregador solo (sem 2ª Erudição) em 135+ VEL.' },
    ],
    eidolons: [
      ['E1 · Mago da Lua Oculta-Estrelas', 'A 1ª Perícia recupera +1 SP e inimigos atingidos pela Perícia sofrem **-16% de DEF** por 2 rodadas!'],
      ['E2 · Humano da Verdadeira História', 'Inimigos que entram em batalha já recebem 1 Fraqueza implantada e têm **todas as suas Resistências Elementais reduzidas em -20%**!'],
      ['E3 · Pupila Gravada no Cosmos', 'Nível da Perícia Suprema +2 e Ataque Básico +1.'],
      ['E4 · Chamas Arremessadas no Cânion', 'Usar a Perícia concede +30% de ATQ por 2 rodadas (acumula até 2 vezes = +60% ATQ!).'],
      ['E5 · Embrião Definido Além do Vórtex', 'Nível da Perícia +2 e Talento +2.'],
      ['E6 · Tudo Pertence ao Todo', 'Multiplica todo o dano de Anaxa em 130% do original e **ativa AMBOS os efeitos do Traço A6 ao mesmo tempo** (+140% Dano Crít. E +50% Dano para o time independentemente da formação!).'],
    ],
    strengths: [
      'Resolve o único ponto fraco da Erudição: contra 1 chefe isolado, concentra os 10 ricochetes da Perícia dupla inteiros no chefe!',
      'Implanta todas as 7 Fraquezas, destravando Sombra Apocalíptica para qualquer equipe',
    ],
    weaknesses: [
      'Não misture 2 Erudição se a sua intenção for usar Anaxa como único DPS (você trocaria os +140% de Dano Crítico solo pelos +50% de Dano coletivo)',
    ],
    partners: [
      { slug: 'the-herta', why: 'O melhor parceiro de Erudição do jogo: gera +80% Dano Crítico coletivo, +50% Dano, 7 Fraquezas e montanhas de Interpretação até contra 1 alvo!' },
      { slug: 'tribbie', why: 'Cada Perícia dupla de Anaxa ativa múltiplas recargas de Energia e dano de Zona de Tribbie.' },
      { slug: 'sunday', why: 'No modo Hipercarregador solo (-1 VEL), dobra os turnos de Anaxa para 4 Perícias por rotação!' },
      { slug: 'hyacine', why: 'Sustenta a equipe a 200+ VEL gerando Energia e dano constante com Pequena Ica.' },
    ],
  },
  {
    slug: 'fugue',
    name: 'Fugue',
    epithet: 'Tingyun Renascida · Caminhante das Nuvens',
    rarity: 5,
    element: 'Fogo',
    path: 'Inexistência',
    archetype: 'Super Quebra',
    spRole: 'Gerador (+SP)',
    faction: 'Xianzhou Luofu',
    stats: { hp: 1125, atk: 582, def: 558, spd: 102 },
    energyCost: 130,
    spdTarget: '160+ VEL (para agir antes do DPS e gerar SP com Básico Aprimorado)',
    mainStats: {
      body: 'Taxa de Acerto de Efeito% (meta 67% TAE para garantir -18% DEF em 100% dos acertos!)',
      feet: 'Velocidade',
      sphere: 'PV% ou DEF%',
      rope: 'Efeito de Quebra% (meta 220%+ em combate para o Traço máximo!) ou Regeneração de Energia%',
      substats: 'Velocidade (160+) > Efeito de Quebra (até 220% em combate) > Taxa de Acerto de Efeito (até 67%)',
    },
    verdict:
      'A evolução definitiva das equipes de Quebra e Super Quebra: cria uma segunda barra fantasma de **Exo-Tenacidade** em todos os inimigos (permitindo **quebrar o mesmo chefe DUAS vezes seguidas**!), mantém **100% de Super Quebra passiva** apenas por estar viva em campo e permite que o aliado abençoado drene Tenacidade de qualquer elemento!',
    about:
      'A verdadeira emissária raposiana Tingyun da Comissão de Navegação Celeste, resgatada da beira da morte por Ruan Mei.',
    howTo:
      'Alcance **67% de Taxa de Acerto de Efeito** e **220%+ de Efeito de Quebra em combate**. Aplique a Perícia (**Prece da Raposa**, dura 3 turnos!) em Vaga-lume ou em Lingsha (+30% Efeito de Quebra, ignorar Fraqueza e -18% DEF em cada ataque!) e passe os 2 turnos seguintes usando o **Ataque Básico Aprimorado em Explosão** (+1 SP por turno!).',
    skills: [
      { kind: 'basic', name: 'Feixe Radiante / Carícia Incandescente', text: 'Enquanto Prece da Raposa está ativa, o Ataque Básico de Fugue vira **Carícia Incandescente**: atinge **3 alvos em Explosão** gerando +1 SP e reduzindo DEF!' },
      { kind: 'skill', name: 'A Virtude Traz Felicidade', text: 'Concede **Prece da Raposa** a 1 aliado por 3 turnos de Fugue: o alvo ganha **+30% de Efeito de Quebra**, drena 50% da Tenacidade mesmo sem a Fraqueza certa e **aplica -18% de DEF por 2 turnos** em cada ataque!' },
      { kind: 'ultimate', name: 'O Esplendor Solar Brilha Sobre Todos Nós', text: 'Causa Dano Fogo em **todos os inimigos ignorando completamente o Tipo de Fraqueza** para drenar a barra de Tenacidade da sala inteira!' },
      { kind: 'talent', name: 'A Sorte Segue o Caminho da Virtude', text: 'Enquanto Fugue está em campo, todos os inimigos recebem uma barra extra de **Exo-Tenacidade** (40% da Tenacidade original) que pode ser quebrada uma 2ª vez para causar outro Dano de Quebra completo! Além disso, **todos os ataques dos aliados causam 100% de Dano de Super Quebra** contra alvos quebrados!' },
      { kind: 'technique', name: 'Brilho Perceptivo', text: 'Tonteia inimigos próximos por 10 s; ao iniciar combate, **adianta a ação de Fugue em +40%** e já aplica a redução de -18% DEF em todos os inimigos!' },
    ],
    rotation: [
      ['Abra com a Técnica de Fugue para agir primeiro com +40% de avanço de ação', 'Coloca Prece da Raposa antes do 1º turno do seu DPS'],
      ['Aplique a Perícia (E) em Vaga-lume (ou em Lingsha contra 5 alvos sem Fraqueza a Fogo!)', 'Dica de ouro: como Vaga-lume já implanta Fogo, colocar a Prece em **Lingsha** faz o coelho Fuyuan ignorar Fraqueza nos 5 alvos e aplicar -18% DEF na sala toda!'],
      ['Use Ataque Básico Aprimorado nos próximos 2 turnos (+1 SP cada)', 'Mantém economia abundante de SP para Vaga-lume E0'],
      ['Quebre a Tenacidade original e logo depois quebre a barra rosa de Exo-Tenacidade!', 'Dispara 2 explosões de Quebra + atraso extra + +36% Efeito de Quebra para todo o time!'],
      ['Solte a Suprema (Q) para raspar Tenacidade de 5 alvos de qualquer elemento', 'Especialmente letal em Pura Ficção e Sombra Apocalíptica'],
    ],
    conePicks: [
      { name: 'A Longa Estrada Leva para Casa', best: true, why: 'Assinatura incrível: +60% Efeito de Quebra e como cada inimigo quebra 2 vezes (normal + Exo-Tenacidade), empilha **+36% de Dano de Quebra recebido** rapidamente!' },
      { name: 'Determinação Brilha Como Gotas de Suor', why: 'Melhor Cone 4★ acessível: soma mais `-16% de DEF` em cima dos `-18% de DEF` da Perícia de Fugue (total `-34% de DEF` + `25%` da Cavalaria = `59% DEF`!).' },
    ],
    cavernPicks: [
      { name: 'Cavalaria de Ferro Contra a Praga', best: true, why: '+16% Efeito de Quebra (ajudando a bater os 220% do Traço!) e faz a própria Super Quebra de Fugue ignorar 25% da DEF.' },
      { name: 'Águia da Linha do Crepúsculo', why: 'Opção avançada para gerar ainda mais SP e ações em 0-ciclos.' },
    ],
    planarPicks: [
      { name: 'Forja da Lanterna Kalpagni', best: true, why: '+6% Velocidade e +40% de Efeito de Quebra imediato nas equipes Fogo de Vaga-lume e Lingsha!' },
      { name: 'Vonwacq Vivaz', why: 'Útil se preferir Regeneração de Energia e avanço extra na Onda 1.' },
    ],
    eidolons: [
      ['E1 · Estava Presa à Terra, Agora Sigo para as Nuvens', 'O aliado com Prece da Raposa ganha **+50% de Eficiência de Quebra de Fraqueza** (igual à Perícia inteira de Ruan Mei em 1 Eidolon!)!'],
      ['E2 · A Beatitude Alvorece para os Justos', 'Sempre que um inimigo tem a Fraqueza quebrada, Fugue recupera +3 de Energia; e ao usar a Suprema, **adianta a ação de TODOS os aliados em +24%** (um `Dança! Dança! Dança! S5` embutido!)!'],
      ['E3 · A Verdade Tece Pensamentos em Lâminas', 'Nível da Perícia +2 e Ataque Básico +1.'],
      ['E4 · Desprovida de Forma, Qual Nome Ela Assume', 'O aliado com Prece da Raposa causa +20% de Dano de Quebra adicional.'],
      ['E5 · As Nuvens Coloridas Fazem Chover Boa Sorte', 'Nível da Perícia Suprema +2 e Talento +2.'],
      ['E6 · Clarividência da Aniquilação Explosiva', '+50% de Eficiência de Quebra própria para Fugue e, enquanto ela está em campo, **TODOS os aliados** recebem o efeito completo de Prece da Raposa!'],
    ],
    strengths: [
      'A Super Quebra e a Exo-Tenacidade de Fugue dependem apenas de ela estar viva em campo — zero risco de cair entre turnos ou ondas!',
      'SP-Positiva (+1 SP a cada 3 turnos) com Ataque Básico em Explosão que aplica -18% DEF',
    ],
    weaknesses: [
      'Exige equilibrar 3 metas de atributo simultâneas (67% TAE, 220% Efeito de Quebra em combate e 160+ VEL)',
    ],
    partners: [
      { slug: 'firefly', why: 'Eleva o time de Vaga-lume ao teto absoluto (e destrava o E2 de Vaga-lume duas vezes no mesmo chefe graças à Exo-Tenacidade!).' },
      { slug: 'lingsha', why: 'Colocar Prece da Raposa em Lingsha transforma o coelho Fuyuan em um destruidor omnidirecional de 5 alvos em Pura Ficção!' },
      { slug: 'ruan-mei', why: 'Soma +50% Eficiência de Quebra, +25% Penetração de RES e atraso duplo para o chefe nunca recuperar as duas barras!' },
      { slug: 'acheron', why: 'Com Prece da Raposa em Aventurine ou Lingsha, cada ataque/contra-ataque deles aplica -18% DEF e gera +1 carga para Acheron!' },
    ],
  },
  {
    slug: 'jiaoqiu',
    name: 'Jiaoqiu',
    epithet: 'Conselheiro Culinário de Yaoqing',
    rarity: 5,
    element: 'Fogo',
    path: 'Inexistência',
    archetype: 'Debuff / Acheron',
    spRole: 'Gerador (+SP)',
    faction: 'Xianzhou Yaoqing',
    stats: { hp: 1358, atk: 602, def: 509, spd: 98 },
    energyCost: 100,
    spdTarget: '160+ VEL (com Águia 4p + Vonwacq para agir antes de todos!)',
    mainStats: {
      body: 'Taxa de Acerto de Efeito% (meta 140% TAE para garantir debuff automático no turno dos inimigos!)',
      feet: 'Velocidade',
      sphere: 'Dano Fogo% ou PV%/ATQ%',
      rope: 'Taxa de Regeneração de Energia% (Suprema custa apenas 100 de Energia!)',
      substats: 'Taxa de Acerto de Efeito (140%!) > Velocidade (160+) > PV%/DEF%',
    },
    verdict:
      'O motor definitivo da Perícia Suprema de Acheron: seu campo da Suprema (**Assado Cinzento**) aplica até **+35% de Vulnerabilidade Geral + +15% de Vulnerabilidade de Suprema (+50% total!)** e inflige penalidades automaticamente **toda vez que um inimigo age no próprio turno**, dobrando a velocidade de Supremas de Acheron!',
    about:
      'Curandeiro e estrategista raposiano do Xianzhou Yaoqing que trata moléstias militares através da culinária medicinal picante.',
    howTo:
      'Monte **140% de Taxa de Acerto de Efeito** (o Traço converte TAE acima de 80% em **até +240% de ATQ gratuito!**) e `160+ VEL` com Corda de Regeneração. Abra com a Técnica + 1 Perícia para ativar a Suprema de apenas **100 de Energia** logo no 1º turno: enquanto o caldeirão estiver no chão, cada inimigo que se mover sofre *Assado Cinzento* (gerando +1 carga para Acheron de graça!) e novos inimigos que nascerem entre ondas já entram com todas as cargas copiadas!',
    skills: [
      { kind: 'basic', name: 'Coração em Chamas', text: 'Golpe de Fogo que **também aplica 1 acúmulo de Assado Cinzento** (+1 SP e +1 carga para Acheron!).' },
      { kind: 'skill', name: 'Massacre em Brasas', text: 'Atinge 3 alvos em Explosão aplicando 1 acúmulo extra de Assado Cinzento no alvo central e 1 nos adjacentes.' },
      { kind: 'ultimate', name: 'Arcano do Pirógrafo', text: 'Custa apenas **100 de Energia**! Iguala os acúmulos de todos os inimigos ao maior valor em campo e abre uma Zona por 3 turnos: inimigos na Zona sofrem **+15% de Dano de Perícia Suprema adicional** e têm 60% de chance base de receber +1 acúmulo **ao agirem no próprio turno** (até 6 ativações por Suprema, resetáveis!).' },
      { kind: 'talent', name: 'Fineza de um Quarteto, Elegância de um Octeto', text: 'Cada ataque de Jiaoqiu aplica *Assado Cinzento* (`+15%` Vulnerabilidade no 1º acúmulo + `+5%` por acúmulo extra até 5 acúmulos = **`+35%` de Dano Recebido**, que também conta como Queimadura de DoT para Kafka!).' },
      { kind: 'technique', name: 'Amainador de Chamas', text: 'Cria uma zona de 15 s no mapa; ao entrar em combate, causa Dano Fogo e já aplica 1 acúmulo de Assado Cinzento em todos os inimigos!' },
    ],
    rotation: [
      ['Ative a Técnica antes de iniciar a luta', 'Começa com +15 Energia do Traço A2 + 1 acúmulo de Assado Cinzento na sala toda'],
      ['No 1º turno (com Vonwacq + 160 VEL), use 1 Perícia (E) e aperte imediatamente a Suprema (Q)', 'Com 100 de custo + +15 Energia inicial + Corda de Regeneração, a Suprema carrega no turno 1!'],
      ['Deixe os inimigos agirem dentro do caldeirão', 'Cada ação inimiga gera +1 carga de Sonho Retalhado para Acheron (em Pura Ficção, Acheron solta 2–3 Supremas por ciclo!)'],
      ['Alterne `Básico → Básico → Perícia` para renovar a Suprema a cada 3 turnos', 'Até o Ataque Básico de Jiaoqiu aplica debuff, mantendo saldo positivo de SP!'],
      ['Novas ondas herdam automaticamente os 5 acúmulos de Assado Cinzento enquanto a Zona durar', 'Diferente de Pela, você nunca perde o debuff de +50% Vulnerabilidade quando a Onda 2 nasce!'],
    ],
    conePicks: [
      { name: 'Aquelas Incontáveis Primaveras', best: true, why: '+60% TAE (resolve quase toda a meta de 140%!) e adiciona mais **+24% de Vulnerabilidade** acumulativa (totalizando **+74% de Vulnerabilidade para a Suprema de Acheron!**).' },
      { name: 'Olhos da Presa', why: 'Ótima opção 4★ pelos +40% de Taxa de Acerto de Efeito e aumento no DoT de Queimadura.' },
      { name: 'Determinação Brilha Como Gotas de Suor', why: 'Combina Vulnerabilidade de Jiaoqiu com -16% de Redução de DEF caso você já bata 140% de TAE nas relíquias.' },
    ],
    cavernPicks: [
      { name: 'Águia da Linha do Crepúsculo', best: true, why: 'Como a Suprema de Jiaoqiu custa apenas 100 de Energia, ele ativa +25% de avanço de ação constantemente!' },
      { name: 'Prisioneiro em Confinamento Profundo', why: 'Alternativa voltada para dano pessoal de Queimadura em equipes de DoT com Kafka e Cisne Negro.' },
    ],
    planarPicks: [
      { name: 'Vonwacq Vivaz', best: true, why: 'Obrigatório para abrir o Ciclo 0 agindo antes de todos (+40% avanço inicial) e garantir a Suprema de 1º turno!' },
      { name: 'Lushaka, os Mares Submersos', why: '+5% Regeneração de Energia e +12% ATQ para Acheron ou Kafka no Slot 1.' },
    ],
    eidolons: [
      ['E1 · Transferência Pentapática', 'Aliados causam **+40% de Dano** contra inimigos com Assado Cinzento e cada ataque de Jiaoqiu aplica +1 acúmulo extra imediato!'],
      ['E2 · Do Sabor Vem o Sofrimento', 'Aumenta o multiplicador de Queimadura do Assado Cinzento em **+300%**, transformando Jiaoqiu em um DPS de DoT de primeira linha ao lado de Kafka!'],
      ['E3 · Eufonia Saborosa Reina Soberana', 'Nível da Perícia +2 e Ataque Básico +1.'],
      ['E4 · Tranquilo por Dentro, Brilhante por Fora', 'Reduz o ATQ de todos os inimigos dentro da Zona em -15%.'],
      ['E5 · Duelo ao Amanhecer, Fuga ao Entardecer', 'Nível da Perícia Suprema +2 e Talento +2.'],
      ['E6 · Enlace de Fogo Nonamórfico', 'Eleva o teto de Assado Cinzento para **9 acúmulos**, transfere acúmulos ao morrer inimigos e reduz **todas as RES inimigas em até -27%**!'],
    ],
    strengths: [
      'Único suporte que gera cargas para Acheron no turno dos inimigos sem depender de RNG de quem é atingido (desativa a necessidade de Tendência do Mercado Universal!)',
      'Transfere 100% da Vulnerabilidade automaticamente quando novos inimigos entram em campo em Pura Ficção e Onda 2 da MoC',
    ],
    weaknesses: [
      'A porção de +15% da Zona é exclusiva para Dano de Perícia Suprema (embora os +35% base valham para qualquer tipo de dano)',
    ],
    partners: [
      { slug: 'acheron', why: 'O suporte número 1 absoluto de Acheron (tanto em E0 ao lado de Pela quanto como único Inexistência em Acheron E2!).' },
      { slug: 'kafka', why: 'Assado Cinzento conta oficialmente como DoT de Queimadura detonável por Kafka!' },
      { slug: 'pela', why: 'Combina +50% Vulnerabilidade (Jiaoqiu) com -42% DEF (Pela) — dois multiplicadores separados que se multiplicam entre si!' },
      { slug: 'aventurine', why: 'Protege a equipe com escudos sem roubar as cargas inimigas da Zona de Jiaoqiu.' },
    ],
  },
  {
    slug: 'cyrene',
    name: 'Cyrene',
    epithet: 'Memória de Aedes Elysiae · Treze Odes',
    rarity: 5,
    element: 'Gelo',
    path: 'Recordação',
    archetype: 'Hypercarry / Invocação',
    spRole: 'Gerador (+SP)',
    faction: 'Amphoreus · Aedes Elysiae',
    stats: { hp: 1397, atk: 446, def: 582, spd: 101 },
    energyCost: 0,
    spdTarget: '180+ VEL (Traço converte VEL >= 180 em +20% Dano para o time todo e Penetração de RES!)',
    mainStats: {
      body: 'Dano Crítico (a Perícia Suprema já concede **+50% de Taxa Crítica** a Cyrene!)',
      feet: 'Velocidade (meta obrigatória de 180+ VEL!)',
      sphere: 'PV% ou Bônus de Dano Gelo%',
      rope: 'PV% (não usa Energia tradicional — usa pontos de Recordação!)',
      substats: 'Velocidade (até 180–200+!) > Dano Crít. > PV% > Taxa Crít. (teto 50% fora de combate!)',
    },
    verdict:
      'A coroação do Caminho da Recordação em Amphoreus: acumula **24 pontos de Recordação** para invocar seu Memoespírito demiúrgico, ativa simultaneamente **todas as Supremas da equipe inteira**, cria uma Zona de **+24% de Dano Verdadeiro (True DMG)** universal e entoa **Odes personalizadas** para cada Herdeiro de Crisos!',
    about:
      'A guardiã das memórias de Amphoreus que registra a epopeia dos Treze Herdeiros de Crisos com seu arco cristalino.',
    howTo:
      'Monte **180+ de Velocidade** (para ativar o Traço de **+20% de Dano para o time todo** + Penetração de RES Gelo!) e no máximo **50% de Taxa Crítica** na tela (pois a Suprema concede +50%!). Use a Perícia para abrir a Zona de **+24% Dano Verdadeiro** e acumular 24 pontos de Recordação (Memoespíritos como Ica e Dragão Infernal geram cargas sem perder *Futuro*!). Ao lançar a 1ª Suprema, **todos os colegas têm suas Supremas carregadas em 100%** e Cyrene passa a usar Ataques Básicos Aprimorados sem consumir SP pelo resto da batalha!',
    skills: [
      { kind: 'basic', name: 'Eis que a Esperança Ganha Asas! / Para o Amor e o Amanhã ♪', text: 'Após a 1ª Suprema, vira **Para o Amor e o Amanhã ♪**: ataque Gelo em área baseado nos PV Máximos que **não recupera nem gasta SP**, mas gera +3 pontos de Recordação!' },
      { kind: 'skill', name: 'Floreie, Elysium do Além', text: 'Ganha +3 pontos de Recordação e abre uma Zona por 2 turnos: **para cada instância de dano causada por qualquer aliado, soma +24% do valor original como Dano Verdadeiro (True DMG)**!' },
      { kind: 'ultimate', name: 'Verso ◦ Juramento ∞', text: 'Consome 24 pontos de Recordação (12 nas ativações seguintes!): invoca o Memoespírito Demiurgo (100% dos PV de Cyrene, imune a alvo inimigo!), concede **+50% de Taxa Crítica** a Cyrene, torna a Zona de Dano Verdadeiro **permanente** e, no 1º uso da luta, **ativa/carrega 100% das Perícias Supremas de TODOS os colegas da equipe**!' },
      { kind: 'talent', name: 'Corações se Unem como Um', text: 'Aliados começam turnos ganhando *Futuro*, que se converte em pontos de Recordação ao agirem (**Memoespíritos não consomem Futuro**, gerando cargas infinitas!). O Memoespírito de Cyrene entoa **Esta Ode, para Todas as Vidas** (+40% Dano para aliados comuns, ou **Odes exclusivas permanentes** para Castorice, Phainon, Hyacine, Tribbie e Anaxa!).' },
      { kind: 'technique', name: 'Paz no Fim do Vento Oeste', text: 'Congela inimigos no mapa por 30 s (+50% velocidade de corrida para o grupo!) e já abre a Zona de +24% Dano Verdadeiro gratuitamente no segundo zero da batalha!' },
    ],
    rotation: [
      ['Abra sempre com a Técnica de Cyrene', 'Já implanta a Zona de +24% Dano Verdadeiro no início e começa com cargas extras de Herdeiros de Crisos'],
      ['Antes de usar a 1ª Suprema de Cyrene, gaste as Supremas que já estiverem cheias!', 'Como a 1ª Suprema de Cyrene recarrega 100% das Supremas de toda a equipe, você dobra todas as Supremas no Ciclo 0!'],
      ['Com 24 pontos de Recordação, ative Verso ◦ Juramento ∞', 'Torna a Zona de +24% Dano Verdadeiro permanente e ganha +50% de Taxa Crítica'],
      ['Escolha o alvo da Ode do Memoespírito (ex.: Castorice para transbordar até 200% de Novo Broto, ou Phainon/Anaxa!)', 'As Odes para Herdeiros de Crisos duram o combate inteiro uma vez aplicadas!'],
      ['A partir daí, cada 12 pontos de Recordação disparam Minueto dos Floreios (rajada Gelo em área) ou novas Odes!', 'Escala monstruosamente em equipes com Hyacine + Castorice + Tribbie'],
    ],
    conePicks: [
      { name: 'Instante de Eterno Amor', best: true, why: 'Assinatura perfeita: +18% Velocidade (facilita bater 180+ VEL!), +16% Vulnerabilidade nos inimigos e +25,6% Dano Crítico para toda a equipe!' },
      { name: 'As Cortinas da Memória Nunca Caem', why: 'Ótimo Cone 5★ 100% gratuito S5 da Loja da Herta (+12% VEL e +16% Dano para toda a equipe).' },
      { name: 'Vitória em um Piscar de Olhos', why: 'Opção 4★ gratuita do Salão Esquecido (+24% Dano Crítico e +16% Dano).' },
    ],
    cavernPicks: [
      { name: 'Portador da Reconstrução do Mundo', best: true, why: '+8% Taxa Crítica, +24% PV Máx. para Cyrene e seu Memoespírito e **+15% de Dano causado para toda a equipe**!' },
      { name: 'Deusa Guerreira do Sol e do Trovão', why: 'Alternativa de 2p+2p Velocidade caso falte VEL para atingir o breakpoint obrigatório de 180 VEL.' },
    ],
    planarPicks: [
      { name: 'Amphoreus, a Terra Eterna', best: true, why: '+8% Taxa Crítica e concede **+8% de Velocidade permanente para todos os aliados** assim que o Memoespírito entra!' },
      { name: 'Coleção Serena do Domínio dos Ossos', why: '+12% PV Máx. e +28% Dano Crítico quando focada no dano pessoal de Minueto.' },
    ],
    eidolons: [
      ['E1 · Epopeias Geradas em uma Tabuleta Vazia', 'Ganha +6 pontos de Recordação extras e multiplica drasticamente os ricochetes de Minueto dos Floreios e Plumas!'],
      ['E2 · Um Amanhã em Treze Tons', 'Inicia o combate com **+12 pontos de Recordação extras** (Suprema instantânea no Ciclo 0!) e aumenta o multiplicador da Zona de Dano Verdadeiro em até **+24% adicionais (48% True DMG total!)**!'],
      ['E3 · Por Tua Existência, Conforme Escrevi', 'Nível da Perícia Suprema +2 e Talento +2.'],
      ['E4 · Continue Escrevendo, Com um Sorriso', 'Cada uso de Minueto acumula multiplicadores crescentes de dano Gelo pelo resto da batalha.'],
      ['E5 · Contemplar em Floreios do Passado', 'Nível da Perícia +2 e Ataque Básico +1.'],
      ['E6 · Recordação, Cantada em Ondulações ♪', 'A 1ª Suprema **adianta a ação de TODOS os aliados em 100%** e alterna entre cortes de DEF (-20%) e novos avanços coletivos de ação!'],
    ],
    strengths: [
      '+24% de Dano Verdadeiro (True DMG) multiplica o dano final sem diluir com ATQ%, Dano% ou Crítico — funciona para todos os arquétipos!',
      'Recarregar 100% das Supremas de toda a equipe no 1º uso destrói o Ciclo 0 da Memória do Caos e Arbitragem de Anomalia',
    ],
    weaknesses: [
      'A 1ª Suprema custa 24 pontos de Recordação: carrega muito mais rápido quando acompanhada de Memoespíritos (Hyacine/Castorice) ou Herdeiros de Crisos',
    ],
    partners: [
      { slug: 'castorice', why: 'A Ode à Vida e à Morte permite que Castorice transborde Novo Broto até 200% para um sopro apocalíptico do Dragão Infernal!' },
      { slug: 'hyacine', why: 'Pequena Ica gera pontos de Recordação a 200+ VEL sem gastar Futuro e recebe a Ode ao Céu de Cyrene!' },
      { slug: 'phainon', why: 'Recarrega e potencializa Khaslana com a Ode ao Sustenta-Mundo + +24% de Dano Verdadeiro dentro do Território!' },
      { slug: 'tribbie', why: 'Fecha o quarteto supremo de Amphoreus somando Vulnerabilidade, Penetração de RES e Dano Verdadeiro.' },
    ],
  },
  {
    slug: 'yao-guang',
    name: 'Yao Guang',
    epithet: 'General Vidente do Yuque · Decaluz',
    rarity: 5,
    element: 'Físico',
    path: 'Euforia',
    archetype: 'Euforia / Território',
    spRole: 'Gerador (+SP)',
    faction: 'Xianzhou Yuque',
    stats: { hp: 1242, atk: 466, def: 655, spd: 101 },
    energyCost: 180,
    spdTarget: '160+ VEL (Traço converte cada 1 VEL acima de 120 em +1% de Euforia até +200%!)',
    mainStats: {
      body: 'Taxa Crítica ou Dano Crítico',
      feet: 'Velocidade (meta 160–200 VEL!)',
      sphere: 'ATQ% ou PV% (Dano Físico% NÃO escala Dano de Euforia!)',
      rope: 'Taxa de Regeneração de Energia%',
      substats: 'Velocidade (160+!) > Taxa/Dano Crít. > Resistência a Efeitos',
    },
    verdict:
      'A General Árbitra que inaugurou o **9º Caminho (A Euforia · Aeon Aha)**: converte Velocidade em atributo de **Euforia**, gera **SP em área no Ataque Básico**, abre uma Zona que concede **+20% de Penetração de todas as RES** na Suprema e **aciona imediatamente um turno extra de Instante Aha** para todos os personagens de Euforia!',
    about:
      'General Árbitra e estrategista adivinha do Xianzhou Yuque, capaz de ler os hexagramas do destino e canalizar as bênçãos caóticas de Aha.',
    howTo:
      'Monte **160+ de Velocidade** com `Profeta de Alcance Distante` + Corda de Regeneração (o Traço de Yao Guang converte toda VEL acima de 120 em **até +200% de Euforia**!). Abra a Zona (**Decaluz**) com a Perícia (que a Técnica já lança de graça no início!), gere SP usando o **Ataque Básico em Explosão** e aperte a Suprema (**Hexagrama da Fortuna Emplumada**) para dar **+20% de Penetração de RES para o time todo** e disparar um **Instante Aha imediato**!',
    skills: [
      { kind: 'basic', name: 'Alegria dos Dardos Emplumados', text: 'Ataque Básico **em Explosão (3 alvos!)** que gera +1 SP e recupera Energia extra além do Básico comum!' },
      { kind: 'skill', name: 'A Decaluz Ilumina Tudo', text: 'Abre uma Zona por 3 rodadas: aumenta a Euforia de todos os aliados em **15%–20% da Euforia de Yao Guang** e gera **+3 pontos de Piada (Punchline)**!' },
      { kind: 'ultimate', name: 'Hexagrama da Fortuna Emplumada', text: 'Ganha +5 pontos de Piada, **aciona imediatamente 1 turno extra de Instante Aha** (contabilizando 20 de Piada!) para disparar todas as **Perícias da Euforia** da equipe e aumenta a **Penetração de todas as RES de todos os aliados em +20%** por 3 rodadas!' },
      { kind: 'talent', name: 'Contemple o Desdobrar da Luz', text: 'Enquanto aliada tem *Mandou Bem* (Certified Banger), **todo ataque de qualquer aliado dispara Dano de Euforia adicional**! Na **Perícia da Euforia** (*Que Vossa Fortuna Exploda em Chamas*), Yao Guang aplica *Sussurro do Infortúnio* (**+16% de Vulnerabilidade em todos os inimigos por 3 rodadas!**) e bombardeia em área!' },
      { kind: 'technique', name: 'O Brilho Liberto Veleja para Longe', text: 'No início de cada onda, **conjura automaticamente a Perícia sem gastar SP** e envelopes vermelhos quebráveis no mapa concedem até 8 pontos de Piada antes mesmo da luta começar!' },
    ],
    rotation: [
      ['Ative a Técnica antes de iniciar o combate', 'Abre a Zona de Decaluz automaticamente no turno 0 sem gastar 1 único Ponto de Perícia!'],
      ['Use Ataques Básicos em Explosão nos turnos livres (+1 SP e Energia aumentada)', 'Mantém economia muito positiva de SP para hipercarregadores sedentos por Perícia'],
      ['Acumule pontos de Piada e ative o Hexagrama da Fortuna Emplumada (Suprema)', 'Concede +20% Penetração de RES para todo o time e dispara um Instante Aha imediato!'],
      ['Durante o Instante Aha, a Perícia da Euforia aplica +16% de Vulnerabilidade em todos os inimigos', 'Multiplica tanto equipes dedicadas de Euforia quanto hipercarregadores tradicionais!'],
      ['Renove a Zona de Decaluz apenas a cada 3 turnos', 'Garante 100% de presença de Mandou Bem e danos adicionais de Euforia em todo ataque do time'],
    ],
    conePicks: [
      { name: 'Quando Ela Decidiu Ver', best: true, why: 'Assinatura completa: +18% Velocidade (converte em +18%+ Euforia!), +10% Taxa Crítica, +30% Dano Crítico e +12% Regeneração de Energia para TODA a equipe!' },
      { name: 'Euforia Repleta de Bênçãos', why: 'Cone 5★ **100% gratuito S5 da Loja da Herta** para o Caminho da Euforia (+40% ATQ e +24% Euforia ao aliado alvo).' },
    ],
    cavernPicks: [
      { name: 'Profeta de Alcance Distante', best: true, why: 'Conjunto oficial da Euforia: +6% Velocidade, +18% Taxa Crítica (com 160+ VEL!) e +10% de Euforia para toda a equipe!' },
      { name: 'Águia da Linha do Crepúsculo', why: 'Alternativa de avanço de ação (+25% após a Suprema) caso já passe de 160 VEL nos substats.' },
    ],
    planarPicks: [
      { name: 'Lushaka, os Mares Submersos', best: true, why: '+5% Regeneração de Energia para carregar a Suprema de 180 EN e +12% ATQ para o carregador no Slot 1.' },
      { name: 'Vonwacq Vivaz', why: '+5% Regeneração de Energia e +40% de avanço no início do combate.' },
    ],
    eidolons: [
      ['E1 · O Riso Ecoa Onde o Jade Cai', 'Eleva a base do Instante Aha da Suprema de 20 para **40 pontos de Piada** e faz todo Dano de Euforia da equipe **ignorar 20% da DEF**!'],
      ['E2 · Flechas Cegas Guiadas por Penas', 'Enquanto a Zona está ativa, **aumenta a Velocidade de todos os aliados em +12%** e adiciona mais +16% de Euforia!'],
      ['E3 · Auspícios Espelhados na Decaluz', 'Nível da Perícia +2, Ataque Básico +1 e Perícia da Euforia +1.'],
      ['E4 · Fios do Destino Coloridos por Penachos', 'As Perícias da Euforia de todos os aliados causam 150% do dano original durante o Instante Aha da Suprema!'],
      ['E5 · Adornado em Graça Radiante', 'Nível da Perícia Suprema +2, Talento +2 e Perícia da Euforia +1.'],
      ['E6 · Levado ao Longo do Arco Astral', 'Concede **+25% de Multiplicador de Alegria (Merrymake)** para todo o time e multiplica a Perícia da Euforia de Yao Guang!'],
    ],
    strengths: [
      'Pilar obrigatório do 9º Caminho (Euforia) e excelente suporte universal mesmo fora dele (+20% Pen. RES + +16% Vulnerabilidade + SP positivo!)',
      'A Técnica ativa a Zona de graça no início de cada onda, economizando SP preciosos no Ciclo 0',
    ],
    weaknesses: [
      'Suprema de 180 de Energia exige obrigatoriamente Corda de Regeneração de Energia% (e adora o Cone assinatura ou Lushaka/Vonwacq)',
    ],
    partners: [
      { slug: 'feixiao', why: 'O Básico em Explosão e os ataques constantes de Feixiao ativam dezenas de danos adicionais de Mandou Bem sob +20% Pen. RES + +16% Vulnerabilidade!' },
      { slug: 'the-herta', why: 'Ataques em área de Yao Guang (Básico Blast + Perícia da Euforia AoE) alimentam Interpretação com economia positiva de SP!' },
      { slug: 'sunday', why: 'Acelera e abastece Energia em composições híbridas de hipercarregador + Euforia.' },
      { slug: 'aventurine', why: 'Sustentação SP-Positiva cujos contra-ataques frequentes disparam os tiros adicionais da Zona de Yao Guang.' },
    ],
  },
  ...EXTRA_CHARACTERS,
]

export const CHARACTER_BY_SLUG: Record<string, HsrCharacter> = Object.fromEntries(CHARACTERS.map((c) => [c.slug, c]))
