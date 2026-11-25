import type { GiArtifactName, GiWeaponName } from './equipment'
import type { GiElement, GiRegion, GiRole, GiSkillKind, GiWeaponType } from './meta'
import { EXTRA_CHARACTERS } from './characters.extra'

/**
 * Fichas completas dos 18 personagens centrais do meta de Genshin Impact, em português.
 */

export interface GiSkill {
  kind: GiSkillKind
  name: string
  text: string
}

export interface GiGearPick<K extends string = string> {
  name: K
  best?: boolean
  why: string
}

export interface GiPairing {
  slug: string
  why: string
}

export interface GiCharacter {
  slug: string
  name: string
  epithet: string
  rarity: 4 | 5
  element: GiElement
  weapon: GiWeaponType
  role: GiRole
  region: GiRegion
  constellationName: string
  stats: { hp: number; atk: number; def: number; ascension: string }
  energyCost: number
  erTarget: string
  mainStats: {
    sands: string
    goblet: string
    circlet: string
    substats: string
  }
  verdict: string
  about: string
  howTo: string
  skills: GiSkill[]
  rotation: [string, string][]
  weaponPicks: GiGearPick<GiWeaponName>[]
  artifactPicks: GiGearPick<GiArtifactName>[]
  constellations: [string, string][]
  strengths: string[]
  weaknesses: string[]
  partners: GiPairing[]
  avoid?: GiPairing[]
}

export const CHARACTERS: GiCharacter[] = [
  {
    slug: 'furina',
    name: 'Furina',
    epithet: 'Dançarina Solitária',
    rarity: 5,
    element: 'Hydro',
    weapon: 'Espada',
    role: 'Suporte / Buffer',
    region: 'Fontaine',
    constellationName: 'Animula Choragi',
    stats: { hp: 15307, atk: 244, def: 696, ascension: '+24,2% Taxa Crítica' },
    energyCost: 60,
    erTarget: '160–200% (Solo Hydro) · 130–150% (Duplo Hydro)',
    mainStats: {
      sands: 'Vida% ou Recarga de Energia%',
      goblet: 'Vida% (até 40.000 Vida) ou Bônus de Dano Hydro%',
      circlet: 'Taxa Crítica ou Dano Crítico',
      substats: 'Recarga de Energia (até meta) > Taxa/Dano Crít. > Vida%',
    },
    verdict:
      'O suporte ofensivo mais universal de Teyvat: seu Supremo converte toda variação de Vida da equipe em até +75% de Bônus de Dano Universal (C0), enquanto os três Membros do Salão causam dano Hydro pesado fora de campo com 100% de presença.',
    about:
      'A antiga estrela da Ópera Epiclese e rosto humano da profecia de Fontaine. Em combate, alterna entre os alinhamentos Arkhe Ousia (três invocadores ofensivos que drenam Vida da equipe até 50%) e Pneuma (Cantora das Águas que cura o personagem ativo).',
    howTo:
      'Mantenha Furina em Ousia (vestido escuro), invoque o Salão Solitário (E), ative o Supremo (Q) e siga imediatamente com um curandeiro de equipe (Xilonen, Bennett, Baizhu ou Jean) ou um DPS que manipula a própria Vida (Neuvillette) para empilhar 300 pontos de Fanfarra em poucos segundos.',
    skills: [
      {
        kind: 'normal',
        name: 'Convite da Solista',
        text: 'Até 4 golpes rápidos de florete. Usar o Ataque Carregado troca o alinhamento Arkhe de Furina entre Ousia (três invocadores de dano Hydro) e Pneuma (Cantora de cura), alterando imediatamente a invocação em campo.',
      },
      {
        kind: 'skill',
        name: 'Salão Solitário',
        text: 'Em Ousia, invoca Gentilhomme Usher, Surintendante Chevalmarin e Mademoiselle Crabaletta por 30 s (recarga de 20 s). Enquanto aliados tiverem mais de 50% de Vida, os três drenam de 1,6% a 3,6% de Vida por ataque e ganham até +140% do dano original (1,4× com 4 aliados acima de 50% de Vida).',
      },
      {
        kind: 'burst',
        name: 'Que o Povo Rejubile',
        text: 'Causa dano Hydro em área e inicia a Folia Universal por 18 s: cada 1% de Vida ganha ou perdida por qualquer membro do time gera 1 ponto de Fanfarra (máx. 300 em C0), concedendo até +75% de Bônus de Dano Universal e +30% de Bônus de Cura Recebida.',
      },
      {
        kind: 'a1',
        name: 'Valsa Infindável',
        text: 'Quando o personagem ativo recebe cura de outra fonte que não Furina e essa cura transborda (excede 100% da Vida), Furina cura 2% da Vida Máxima de todos os membros da equipe a cada 2 s por 4 s — permitindo que curandeiros de alvo único (Bennett, Xilonen, Kuki) também gerem Fanfarra para o time todo.',
      },
      {
        kind: 'a4',
        name: 'Confissão Inaudita',
        text: 'Cada 1.000 de Vida Máxima aumenta o dano dos Membros do Salão em +0,7% (máximo de +28% com 40.000 de Vida) e reduz o intervalo de cura da Cantora das Águas em 0,4% (até 16%).',
      },
    ],
    rotation: [
      ['Confirme o estado Ousia (vestido escuro)', 'Os 3 Membros do Salão são a fonte de aplicação Hydro, partículas e dreno de Vida'],
      ['Use Salão Solitário (E) antes do Supremo', 'Os bichinhos já começam a drenar Vida da equipe para abrir espaço à cura'],
      ['Ative Que o Povo Rejubile (Q)', 'Começa a contagem de 18 s de Fanfarra a partir de toda variação de Vida'],
      ['Troque para o curandeiro (Xilonen, Bennett) ou Neuvillette', 'Restaurar a Vida drenada enche rapidamente os 300 pontos de Fanfarra'],
      ['Descarregue o DPS principal dentro da janela de 18 s', 'O bônus de até +75% é dinâmico (não faz snapshot) e vale para todos os elementos'],
    ],
    weaponPicks: [
      {
        name: 'Esplendor das Águas Silenciosas',
        best: true,
        why: 'Assinatura de Furina: +88,2% Dano Crítico, +24% Dano de Habilidade e +28% Vida Máxima quando o time varia de Vida (use apenas se a Recarga de Energia já estiver garantida por Relógio de Recarga ou Duplo Hydro).',
      },
      {
        name: 'Cruzamento de Fleuve Cendre',
        why: 'O cano de pesca gratuito de Fontaine (R5): resolve 45,9% + 32% de Recarga de Energia e ainda dá +16% de Taxa Crítica para os 3 Membros do Salão.',
      },
      {
        name: 'Espada de Favonius',
        why: 'A melhor escolha em equipes famintas por energia (Solo Hydro): 61,3% de Recarga e 3 partículas claras para todo o quarteto.',
      },
    ],
    artifactPicks: [
      {
        name: 'Trupe Dourada',
        best: true,
        why: 'Concede +70% de Bônus de Dano na Habilidade Elemental enquanto Furina fica fora de campo, elevando o Salão Solitário ao nível de um segundo DPS.',
      },
      {
        name: 'Millelith Firmes',
        why: 'Opção puramente voltada a buffar hipercarregadores de ATQ (como Navia) caso o dano pessoal de Furina seja secundário: +20% Vida para ela e +20% ATQ contínuo para o time.',
      },
    ],
    constellations: [
      ['C1 · O Amor é um Pássaro Rebelde', 'Ao usar o Supremo, Furina ganha imediatamente 150 pontos de Fanfarra (+37,5% de Dano instantâneo) e o limite máximo sobe de 300 para 400 (+100% de Dano no teto).'],
      ['C2 · Uma Mulher Adapta-se Como a Lentilha-d’Água', 'O ganho de Fanfarra aumenta em +250%, e cada ponto de Fanfarra acima do limite de 400 concede +0,35% de Vida Máxima a Furina (até +140% de Vida!).'],
      ['C3 · Meu Segredo Está Escondido em Mim', 'Nível do Supremo Que o Povo Rejubile +3 (o teto em 400 de Fanfarra chega a +124% de Dano Universal para a equipe).'],
      ['C4 · Eles Não Sabem o Que é a Vida!', 'Quando os Membros do Salão atingem um inimigo ou a Cantora cura, Furina recupera 4 de Energia a cada 5 s (~12–16 de Energia por rotação).'],
      ['C5 · Seu Nome Agora Eu Sei, Ele é…', 'Nível da Habilidade Elemental Salão Solitário +3.'],
      ['C6 · Ouçam Meu Canto e Ergam a Taça do Amor!', 'Após usar a Habilidade, Furina ganha infusão Hydro por 6 golpes (10 s) escalando com Vida: em Ousia, seus ataques curam toda a equipe continuamente, dispensando qualquer curandeiro no time.'],
    ],
    strengths: [
      'Buff de até +75% (C0) a +124% (C3) vale para absolutamente todos os tipos de dano direto (inclusive Geo, Anemo e Físico)',
      'Duração da Habilidade (30 s) maior que a recarga (20 s), garantindo 100% de presença Hydro fora de campo',
      'Caminha sobre a água indefinidamente enquanto o Salão Solitário estiver ativo',
    ],
    weaknesses: [
      'Sem curandeiro (ou Neuvillette), a equipe estaciona em 50% de Vida e perde metade do dano do Salão e quase toda a Fanfarra nas rotações seguintes',
      'Não amplifica reações transformativas puras (Superflorescimento, Sobrecarga), pois estas ignoram Bônus de Dano%',
    ],
    partners: [
      { slug: 'neuvillette', why: 'A dupla suprema de Fontaine: Neuvillette drena e cura 48% da própria Vida a cada jato, enchendo os 300 de Fanfarra sozinho e ativando Ressonância Hydro (+25% Vida).' },
      { slug: 'xilonen', why: 'A cura intensa do Supremo de Xilonen carrega a Fanfarra rápido, enquanto a Patrulheira corta -36% de RES Hydro e dá +40% de Dano pelo Pergaminho.' },
      { slug: 'yelan', why: 'Duplo Hydro que derruba a necessidade de Recarga de ambas para ~135% e soma dois buffs crescentes de Dano%.' },
      { slug: 'navia', why: 'Gera cristais Hydro constantes para a Metralha Cristalina de Navia e soma +75% de Dano ao disparo de guarda-chuva.' },
    ],
    avoid: [
      { slug: 'arlecchino', why: 'Arlecchino não pode receber cura de aliados em combate (apenas do próprio Supremo), ficando presa em 50% de Vida sob o dreno do Salão.' },
    ],
  },
  {
    slug: 'neuvillette',
    name: 'Neuvillette',
    epithet: 'Ordenador do Julgamento Inexorável',
    rarity: 5,
    element: 'Hydro',
    weapon: 'Catalisador',
    role: 'DPS em Campo',
    region: 'Fontaine',
    constellationName: 'Leviathan Judicator',
    stats: { hp: 14695, atk: 208, def: 576, ascension: '+38,4% Dano Crítico' },
    energyCost: 70,
    erTarget: '115–130% (com Furina) · 100–115% (com Rito do Fluxo Eterno)',
    mainStats: {
      sands: 'Vida%',
      goblet: 'Bônus de Dano Hydro% (ou Vida% com Furina + Kazuha + Xilonen)',
      circlet: 'Dano Crítico ou Taxa Crítica (teto de 64% Taxa fora de combate com Caçador das Sombras)',
      substats: 'Dano/Taxa Crít. > Vida% > Recarga de Energia',
    },
    verdict:
      'O hypercarry mais autossuficiente de Genshin Impact: seus jatos carregados de Julgamento Equitativo varrem salas inteiras à distância, escalam 100% com Vida Máxima e curam quase metade do próprio HP a cada disparo.',
    about:
      'O Iudex de Fontaine e Soberano Hydro reencarnado com autoridade elemental completa. Seu combate gira em torno das Gotas de Água Primordial geradas por sua Habilidade e Supremo.',
    howTo:
      'Use Habilidade (E) e Supremo (Q) para gerar 9 Gotas de Água Primordial (3 do E + 6 do Q) e dispare 3 a 4 Ataques Carregados instantâneos por rotação. Em C0, traga 3 aliados de elementos diferentes para desencadear 3 reações Hydro e ativar o multiplicador máximo de 1,6× da Passiva A1.',
    skills: [
      {
        kind: 'normal',
        name: 'Como as Águas Calmas',
        text: 'Ao segurar o ataque, Neuvillette absorve até 3 Gotas de Água Primordial próximas para carregar instantaneamente Julgamento Equitativo, curando 16% da Vida Máx. por gota (48% de cura!) e disparando um feixe Hydro contínuo por 3 s (8 ticks que consomem 8% de Vida a cada 0,5 s até 50% de Vida).',
      },
      {
        kind: 'skill',
        name: 'Ó Lágrimas, Eu Pagarei',
        text: 'Invoca uma Cachoeira Furiosa que causa dano Hydro em área (escalando com Vida) e gera 3 Gotas de Água Primordial + 4 partículas Hydro (recarga de 12 s).',
      },
      {
        kind: 'burst',
        name: 'Ó Marés, Eu Retornei',
        text: 'Libera ondas gigantes de dano Hydro em área com base na Vida Máxima e gera imediatamente 6 Gotas de Água Primordial à frente (2 Ataques Carregados instantâneos).',
      },
      {
        kind: 'a1',
        name: 'Herdeiro da Autoridade do Mar Antigo',
        text: 'Quando um membro da equipe desencadeia Vaporizar, Congelamento, Eletricamente Carregado, Florescimento, Redemoinho Hydro ou Cristalização Hydro, Neuvillette ganha 1 acúmulo de Glória dos Dragões Passados por 30 s (máx. 3 de reações diferentes), multiplicando o dano de Julgamento Equitativo para 110% / 125% / 160%!',
      },
      {
        kind: 'a4',
        name: 'Disciplina da Arbitragem Suprema',
        text: 'Para cada 1% da Vida atual acima de 30% da Vida Máxima, Neuvillette ganha +0,6% de Bônus de Dano Hydro (máximo de +30% de Dano Hydro quando está com 80% ou mais de Vida).',
      },
    ],
    rotation: [
      ['Aplique a Habilidade (E) de Neuvillette no início', 'Deixa 3 Gotas no chão e aplica Hydro para os suportes reagirem'],
      ['Gire pelos 3 suportes (Furina, Kazuha, Xilonen/Citlali)', 'Dispara as 3 reações Hydro da Passiva A1 (160% de multiplicador) e corta RES'],
      ['Volte para Neuvillette e dispare o 1º Carregado + Supremo (Q)', 'Consome as 3 primeiras Gotas e já cria mais 6 Gotas no campo'],
      ['Dispare o 2º e o 3º Carregados seguidos', 'Cada feixe cura 48% de Vida e drena ao longo de 3 s, maximizando a Fanfarra'],
      ['Renove Habilidade (E) e finalize com o 4º Carregado', 'Fecha a rotação de 25 s com 4 feixes completos sob todos os buffs'],
    ],
    weaponPicks: [
      {
        name: 'Rito do Fluxo Eterno',
        best: true,
        why: 'Mais de 25–30% acima das opções 4★: +88,2% Dano Crítico, +16% Vida, +42% Dano de Ataque Carregado e devolve 8 de Energia a cada 12 s.',
      },
      {
        name: 'Protótipo Âmbar',
        why: 'A melhor arma gratuita (forjável R5): +41,3% Vida, devolve 18 de Energia no Supremo e cura toda a equipe em 18%, acelerando a Fanfarra de Furina.',
      },
    ],
    artifactPicks: [
      {
        name: 'Caçador das Sombras',
        best: true,
        why: 'Como cada feixe cura e drena Vida instantaneamente, Neuvillette mantém +36% de Taxa Crítica permanente desde o primeiro segundo do 1º feixe.',
      },
      {
        name: 'Trupe Dourada',
        why: 'Peças de 2p/2p mistas servem apenas como transição até fechar 4 peças de Caçador das Sombras no mesmo domínio.',
      },
    ],
    constellations: [
      ['C1 · Fundação da Honra', 'Ao entrar em campo, ganha automaticamente 1 acúmulo da Passiva A1 (permitindo usar Furina sem perder o multiplicador de 160%) e ganha resistência total a interrupção durante o Ataque Carregado.'],
      ['C2 · Mandamento da Lei', 'Cada acúmulo da Passiva A1 aumenta o Dano Crítico de Julgamento Equitativo em +14% (total +42% de Dano Crítico com 3 acúmulos).'],
      ['C3 · Ficção Antiga', 'Nível do Ataque Normal Como as Águas Calmas +3 (~21% de aumento direto no dano dos feixes).'],
      ['C4 · Coroação da Compaixão', 'Quando Neuvillette está em campo e é curado, gera 1 Gota de Água Primordial a cada 4 s.'],
      ['C5 · Julgamento Axiomático', 'Nível do Supremo Ó Marés, Eu Retornei +3.'],
      ['C6 · Recompensa Furiosa', 'Durante o feixe, Neuvillette absorve Gotas próximas para estender a duração em +1 s por gota e dispara duas correntes extras de 10% da Vida Máxima a cada 2 s.'],
    ],
    strengths: [
      'Alcance gigantesco, dano em área livre ao girar a câmera e autocura de 48% de Vida por feixe',
      'Escala puramente com Vida Máxima, tornando-o extremamente tanque (38.000–45.000 HP)',
      'Sinergia perfeita com Caçador das Sombras (+36% Taxa Crít.) e com o Supremo de Furina',
    ],
    weaknesses: [
      'Em C0, pode ser interrompido durante a flutuação do feixe se não tiver escudo (Citlali/Zhongli) ou bom posicionamento à distância',
      'Não ativa ataques coordenados que exigem animação de Ataque Normal (como as espadas de chuva de Xingqiu ou dados de Yelan)',
    ],
    partners: [
      { slug: 'furina', why: 'Ressonância Hydro (+25% Vida) e +75% de Dano Universal carregados sozinhos pela oscilação de Vida dos feixes de Neuvillette.' },
      { slug: 'kazuha', why: 'Agrupa inimigos na linha do feixe, corta -40% de RES Hydro (Sombra Verde) e dá até +40% de Dano Hydro.' },
      { slug: 'xilonen', why: 'Acumula com Kazuha: mais -36% de RES Hydro, +40% de Dano Hydro (Pergaminho) e cura para encher a Fanfarra no 1º segundo.' },
      { slug: 'citlali', why: 'Fornece escudo em C0, corta mais -20% de RES Hydro ao congelar e ativa +40% de Dano pelo Pergaminho.' },
    ],
    avoid: [
      { slug: 'xingqiu', why: 'O feixe de Neuvillette conta como Ataque Carregado, portanto não dispara as Espadas de Chuva do Supremo de Xingqiu.' },
    ],
  },
  {
    slug: 'mavuika',
    name: 'Mavuika',
    epithet: 'Chama Que Corta a Noite',
    rarity: 5,
    element: 'Pyro',
    weapon: 'Espadão',
    role: 'Híbrido / Habilitador',
    region: 'Natlan',
    constellationName: 'Sol Invictus',
    stats: { hp: 12552, atk: 359, def: 792, ascension: '+38,4% Dano Crítico' },
    energyCost: 0,
    erTarget: '100% (não usa Energia Elemental; carrega Espírito de Luta)',
    mainStats: {
      sands: 'Proficiência Elemental (em Fusão/Vaporizar) ou ATQ%',
      goblet: 'Bônus de Dano Pyro%',
      circlet: 'Dano Crítico (Códice de Obsidiana já entrega +40% Taxa Crítica)',
      substats: 'Dano Crít. > Taxa Crít. (até 60%) > Proficiência Elemental / ATQ% (0% Recarga!)',
    },
    verdict:
      'A Arconte Pyro combina o maior pico de dano de Fusão/Vaporizar em campo do jogo com aplicação Pyro automática fora de campo sem precisar de 1 único ponto de Recarga de Energia.',
    about:
      'Haborym, a Arconte Pyro de Natlan. Em vez de Energia Elemental, seu Supremo é abastecido por Espírito de Luta (até 200 pontos), carregado quando aliados consomem pontos de Espírito da Noite ou acertam Ataques Normais.',
    howTo:
      'Toque na Habilidade (E) para invocar o Anel da Radiação Incinerante (aplicação Pyro fora de campo a cada 2 s + uso do conjunto Pergaminho), ou use o Supremo (Q) com 200 de Espírito de Luta sobre a aura Cryo de Citlali para um golpe nuclear seguido de giros carregados na Flamocicleta.',
    skills: [
      {
        kind: 'normal',
        name: 'Chamas Tecem a Vida',
        text: 'Combo de até 4 golpes de espadão. Na Flamocicleta (E segurado), seus Ataques Carregados executam derrapagens circulares contínuas de alto multiplicador Pyro que acertam em 360°.',
      },
      {
        kind: 'skill',
        name: 'Momento Nomeado',
        text: 'Restaura 80 pontos de Espírito da Noite. Toque curto: cria o Anel da Radiação Incinerante, que acompanha o personagem ativo e atinge inimigos próximos com Pyro do Espírito da Noite a cada 2 s. Segurar: monta na Flamocicleta para combate corpo a corpo e travessia terrestre, aquática e aérea.',
      },
      {
        kind: 'burst',
        name: 'Hora dos Céus em Chamas',
        text: 'Consome Espírito de Luta (mínimo 100, máximo 200 pontos; zero Energia Elemental!). Desfere o Corte do Sol Poente (multiplicador massivo em área) e entra no Estado do Cadinho da Vida e Morte por 7 s, durante o qual suas ações não consomem pontos de Espírito da Noite e cada ponto de Espírito de Luta acima de 100 multiplica o corte e os ataques da moto.',
      },
      {
        kind: 'a1',
        name: 'Presente de Flores Flamejantes',
        text: 'Quando um membro próximo desencadeia uma Explosão do Espírito da Noite, o ATQ de Mavuika aumenta em +30% por 10 s.',
      },
      {
        kind: 'a4',
        name: 'Kiongozi',
        text: 'Após usar o Supremo Hora dos Céus em Chamas, cada ponto de Espírito de Luta consumido concede +0,2% de Bônus de Dano ao personagem ativo em campo (até +40% de Dano com 200 pontos), decaindo gradualmente ao longo de 20 s.',
      },
    ],
    rotation: [
      ['Toque na Habilidade (E) de Mavuika', 'Inicia o consumo de Espírito da Noite e aplica Pyro para Xilonen cristalizar'],
      ['Xilonen usa E + 2 Ataques Normais', 'Consome 90 pontos de Espírito da Noite instantaneamente para encher o Espírito de Luta de Mavuika'],
      ['Bennett usa Supremo (Q) e Citlali usa E + Q', 'Empilha +1.200 ATQ, cria o escudo e estabelece aura Cryo firme no alvo'],
      ['Mavuika usa o Supremo (Q) sobre a aura Cryo', 'O Corte do Sol Poente acerta uma Fusão 2,0× devastadora com 200 de Espírito de Luta'],
      ['Segure o Ataque Carregado na Flamocicleta no ritmo da tempestade de Citlali', 'Encaixa mais 3 a 4 Fusões nos giros e no golpe final da moto'],
    ],
    weaponPicks: [
      {
        name: 'Mil Sóis Ardentes',
        best: true,
        why: 'O maior ATQ Base do jogo (741) com +11% Taxa Crítica, +35% Dano Crítico e +49% ATQ sob Bênção do Espírito da Noite.',
      },
      {
        name: 'Espinha Dorsal da Serpente',
        why: 'Com o escudo de Citlali protegendo os 5 acúmulos, entrega +27,6% de Taxa Crítica e até +50% de Bônus de Dano (R5).',
      },
      {
        name: 'Veredito',
        why: 'Excelente stat-stick 5★ (+674 ATQ Base, +22,1% Taxa Crítica e +20% ATQ), ainda mais quando Xilonen gera cristais no time.',
      },
    ],
    artifactPicks: [
      {
        name: 'Códice de Obsidiana',
        best: true,
        why: 'Para Mavuika DPS em campo: +15% de Dano e +40% de Taxa Crítica gratuita permitem focar todos os substats em Dano Crítico, PE e ATQ.',
      },
      {
        name: 'Pergaminho do Herói da Cidade de Cinzas',
        why: 'Para Mavuika Sub-DPS fora de campo (quando não há Xilonen ou Citlali com o conjunto): dá +40% de Dano Elemental à equipe junto com os +40% da Passiva Kiongozi.',
      },
    ],
    constellations: [
      ['C1 · Ouvindo a Explicação do Líder', 'Limite de Espírito da Noite sobe para 120, a eficiência de ganho de Espírito de Luta aumenta em +25% e Mavuika ganha +40% de ATQ por 8 s após ganhar Espírito de Luta.'],
      ['C2 · O Preço das Cinzas', 'ATQ Base de Mavuika +200! Em forma de Anel (Sub-DPS), reduz a DEF dos inimigos próximos em -20%; na Flamocicleta (DPS), soma até 120% do ATQ ao multiplicador dos golpes.'],
      ['C3 · O Sol Que Nunca Se Põe', 'Nível do Supremo Hora dos Céus em Chamas +3.'],
      ['C4 · A Determinação do Líder', 'O bônus de até +40% de Dano da Passiva Kiongozi não decai mais ao longo dos 20 s e recebe mais +10% adicionais (50% fixos!).'],
      ['C5 · O Verdadeiro Significado', 'Nível da Habilidade Elemental Momento Nomeado +3.'],
      ['C6 · Libertação do Nome da Humanidade', 'O Anel fora de campo invoca uma Flamocicleta fantasma de 200% ATQ, e na moto em campo também reduz a DEF dos inimigos em -20% ao redor.'],
    ],
    strengths: [
      'Zero necessidade de Recarga de Energia: todo roll de artefato vai para Crítico, Proficiência e ATQ',
      'Funciona tanto como o maior Hypercarry Pyro do jogo quanto como Sub-DPS Pyro fora de campo sem custo de energia e buffer de +40% Dano',
      'Mobilidade incomparável em mundo aberto (terra, água, escalada e voo)',
    ],
    weaknesses: [
      'Depende de pelo menos 1 aliado de Natlan (Xilonen ou Citlali) para carregar os 200 pontos de Espírito de Luta em toda rotação sem atrasos',
    ],
    partners: [
      { slug: 'citlali', why: 'A parceira ideal de Fusão: aplica Cryo contínuo fora de campo, dá escudo, reduz -20% de RES Pyro e equipa Pergaminho/Histórias de Dragões.' },
      { slug: 'xilonen', why: 'Consome 90 pontos de Espírito da Noite em 1,5 s para carregar metade do Supremo de Mavuika instantaneamente, além de cortar -36% de RES Pyro.' },
      { slug: 'bennett', why: 'Ressonância Pyro (+25% ATQ) e +1.200 de ATQ plano embaixo da Flamocicleta.' },
      { slug: 'furina', why: 'Alternativa de Vaporizar caso Citlali esteja em outra equipe, somando +75% de Dano Universal.' },
    ],
  },
  {
    slug: 'arlecchino',
    name: 'Arlecchino',
    epithet: 'Lua de Agonia Direta',
    rarity: 5,
    element: 'Pyro',
    weapon: 'Lança',
    role: 'DPS em Campo',
    region: 'Snezhnaya',
    constellationName: 'Ignis Purgatorius',
    stats: { hp: 13103, atk: 342, def: 765, ascension: '+38,4% Dano Crítico' },
    energyCost: 60,
    erTarget: '100–115% (o Supremo é usado apenas para emergência de cura)',
    mainStats: {
      sands: 'ATQ% (ou Proficiência Elemental em Vaporizar/Fusão com Bennett)',
      goblet: 'Bônus de Dano Pyro%',
      circlet: 'Taxa Crítica ou Dano Crítico',
      substats: 'Taxa/Dano Crít. > ATQ% > Proficiência Elemental',
    },
    verdict:
      'Uma das DPS em campo mais flexíveis e letais do jogo: sua infusão Pyro vem do Contrato de Vida (que não some ao trocar de personagem!), permitindo rotações livres em Vaporizar, Fusão, Sobrecarga com Chevreuse ou Mono Pyro.',
    about:
      'A Quarta dos Onze Mensageiros Fatui, conhecida como "A Serva" e "Pai" da Casa da Lareira. Converte o Contrato de Vida colhido de suas Diretrizes da Dívida de Sangue na Máscara da Morte Rubra.',
    howTo:
      'Inicie sempre a rotação com a Habilidade (E) de Arlecchino para plantar a Dívida de Sangue; passe 5 s rodando os suportes enquanto a marca amadurece para Decreto (130% de Contrato de Vida), volte para Arlecchino, absorva com um Ataque Carregado e desfira combos N3D (3 Normais + Esquiva). Só use o Supremo (Q) se precisar se curar!',
    skills: [
      {
        kind: 'normal',
        name: 'Convite para uma Decapitação',
        text: 'Quando o Contrato de Vida de Arlecchino é >= 30% da Vida Máxima, entra no estado Máscara da Morte Rubra: seus Ataques Normais ganham infusão Pyro que não pode ser substituída e somam um bônus de dano plano igual a (ATQ × % do Contrato de Vida × 238% no nv. 10). Cada golpe consome 7,5% do Contrato atual e reduz a recarga da Habilidade em 0,8 s.',
      },
      {
        kind: 'skill',
        name: 'Tudo Vira Cinzas',
        text: 'Avança contra os inimigos e aplica Diretriz da Dívida de Sangue. Após 5 s, a marca evolui para Decreto da Dívida de Sangue: ao ser absorvida por um Ataque Carregado de Arlecchino, concede 130% da Vida Máxima em Contrato de Vida de uma só vez (até o limite de 145% por uso).',
      },
      {
        kind: 'burst',
        name: 'Ascensão da Lua Funesta',
        text: 'Bate as asas de Chamas da Lua Funesta causando dano Pyro em área, limpa o Contrato de Vida atual, cura a própria Arlecchino em (150% do Contrato + 150% do ATQ) e redefine imediatamente a recarga da Habilidade Elemental.',
      },
      {
        kind: 'a1',
        name: 'Somente a Agonia Pode Ser Recompensada',
        text: 'A Diretriz da Dívida de Sangue evolui para Decreto após 5 s (valendo 130% de Contrato em vez de 65%), e derrotar um inimigo marcado concede 130% de Contrato instantaneamente.',
      },
      {
        kind: 'a4',
        name: 'Somente a Força Pode Proteger',
        text: 'Para cada 100 de ATQ acima de 1.000, Arlecchino ganha +1% de Resistência Elemental e Física a todos os elementos (até +20% de redução de dano com 3.000 de ATQ). Além disso, em combate ela recebe +40% de Dano Pyro, mas só pode ser curada pelo próprio Supremo.',
      },
    ],
    rotation: [
      ['Abra com a Habilidade (E) de Arlecchino', 'Planta a Dívida de Sangue para maturar durante os 5 s de preparação da equipe'],
      ['Ative os suportes (Yelan/Citlali, Xilonen/Kazuha, Bennett)', 'Enquanto os buffs entram, a marca vira Decreto brilhante em forma de X'],
      ['Volte para Arlecchino e dê 1 Ataque Carregado (cancele com pulo/esquiva)', 'Colhe 130% de Contrato de Vida (+25% se tiver a lança assinatura)'],
      ['Execute 5 a 6 sequências de 3 Ataques Normais + Esquiva (N3D)', 'Os primeiros golpes com Contrato alto têm multiplicadores colossais'],
      ['Guarde o Contrato restante para a próxima rotação (só use Q se precisar de cura)', 'Como o Contrato não expira na troca, a 2ª rotação começa ainda mais forte'],
    ],
    weaponPicks: [
      {
        name: 'Semblante da Lua Carmesim',
        best: true,
        why: 'Concede +25% de Contrato de Vida extra no Carregado, +36% de Bônus de Dano, 674 de ATQ Base, +22,1% de Taxa Crítica e se transforma em uma foice rubra visualmente.',
      },
      {
        name: 'Borla Branca',
        why: 'A lança 3★ de baús de Liyue (R5): +23,4% Taxa Crítica e +48% de Dano de Ataque Normal; com o buff de ATQ de Bennett, supera quase todas as lanças 4★!',
      },
    ],
    artifactPicks: [
      {
        name: 'Fragmento da Harmonia Fantasiosa',
        best: true,
        why: 'Como cada Ataque Normal consome 7,5% do Contrato de Vida, Arlecchino mantém os 3 acúmulos (+54% de Dano e +18% ATQ) ativos durante toda a sequência.',
      },
    ],
    constellations: [
      ['C1 · Todos os Ódios e Dívidas São Meus', 'O bônus da Máscara da Morte Rubra aumenta em mais +100% do ATQ × Contrato, e Arlecchino ganha resistência total a interrupção enquanto ataca.'],
      ['C2 · Todas as Recompensas e Punições São Minhas', 'A Dívida de Sangue já nasce direto como Decreto (sem esperar 5 s!) e, ao ser absorvida, explode em 900% do ATQ em área Pyro + dá +20% de RES a Arlecchino.'],
      ['C3 · Você Se Tornará um Novo Membro da Família', 'Nível do Ataque Normal Convite para uma Decapitação +3 (~18% de ganho direto em todo o dano em campo).'],
      ['C4 · Doravante, Vocês Se Amarão e Se Protegerão', 'Absorver uma Dívida reduz a recarga do Supremo em 2 s e restaura 15 de Energia.'],
      ['C5 · Sozinhos, Somos Como Mortos', 'Nível do Supremo Ascensão da Lua Funesta +3.'],
      ['C6 · A Partir de Hoje, Desfrutaremos de uma Nova Vida', 'O Supremo soma (700% do ATQ × % do Contrato de Vida) ao dano e concede +10% de Taxa Crítica e +70% de Dano Crítico por 20 s a Normais e ao Supremo.'],
    ],
    strengths: [
      'Infusão Pyro e Contrato de Vida não desaparecem ao trocar de personagem: você pode trocar para renovar Sombra Verde ou escudos a qualquer momento',
      'Frontload absurdo nos primeiros 6 golpes, excelente para ondas múltiplas no Abismo',
      'Funciona no mais alto nível em 4 arquétipos distintos (Fusão, Vaporizar, Sobrecarga com Chevreuse e Mono Pyro)',
    ],
    weaknesses: [
      'Não recebe cura externa em combate (apenas escudos e redução de dano de Xingqiu + a própria passiva A4 protegem sua barra de Vida)',
    ],
    partners: [
      { slug: 'bennett', why: 'Compensa qualquer arma e multiplica o escalamento de 238% do Contrato de Vida com +1.200 de ATQ plano e Ressonância Pyro.' },
      { slug: 'citlali', why: 'Escudo protetor (vital para quem não recebe cura externa!), -20% de RES Pyro, +40% de Dano pelo Pergaminho e auras Cryo para Fusão 2,0×.' },
      { slug: 'yelan', why: 'Aplicação Hydro perfeita para Vaporizar 1,5× nos Ataques Normais + bônus crescente de até +50% de Dano.' },
      { slug: 'chevreuse', why: 'Lidera a variante de Sobrecarga (com Fischl e Bennett), entregando -40% de RES Pyro e +40% de ATQ sem precisar de reações amplificadoras.' },
    ],
    avoid: [
      { slug: 'furina', why: 'O dreno dos Membros do Salão deixa Arlecchino em 50% de Vida sem que nenhum curandeiro da equipe possa curá-la.' },
    ],
  },
  {
    slug: 'xilonen',
    name: 'Xilonen',
    epithet: 'Alma Forjada em Chamas Ardentes',
    rarity: 5,
    element: 'Geo',
    weapon: 'Espada',
    role: 'Suporte / Buffer',
    region: 'Natlan',
    constellationName: 'Panthera Ocelota',
    stats: { hp: 12405, atk: 275, def: 930, ascension: '+36,0% DEF' },
    energyCost: 60,
    erTarget: '160–185% (para curar toda rotação com Supremo)',
    mainStats: {
      sands: 'Recarga de Energia% ou DEF%',
      goblet: 'DEF%',
      circlet: 'Bônus de Cura% ou DEF% (ou Taxa Crítica se usar Espada de Favonius)',
      substats: 'Recarga de Energia > DEF% (até 3.200 com arma assinatura) > Taxa Crít. (com Favonius)',
    },
    verdict:
      'A suporte mais rápida e confortável do jogo: em menos de 2 segundos de campo (E + 2 Ataques Normais), reduz em -36% a Resistência Elemental dos inimigos por 15 s (inclusive em ondas novas!), concede +40% de Dano Elemental pelo conjunto Pergaminho e cura pesadamente no Supremo.',
    about:
      'A renomada ferreira de Nanatzcayan e criadora de Nomes Antigos em Natlan. Em combate, converte seus 3 Amostradores Musicais nos elementos Pyro, Hydro, Electro ou Cryo dos colegas de equipe.',
    howTo:
      'Em equipes com pelo menos 2 aliados de Pyro/Hydro/Electro/Cryo, pressione E, dê exatamente 2 Ataques Normais de patins para encher o Espírito da Noite (ativando os Amostradores por 15 s e uma Explosão do Espírito da Noite instantânea) e, se precisar de cura ou Fanfarra para Furina, use o Supremo (Q).',
    skills: [
      {
        kind: 'normal',
        name: 'Rugido de Ehecatl',
        text: 'Sob Bênção do Espírito da Noite, Xilonen patina e desfere chutes velozes que causam dano Geo do Espírito da Noite com base na sua DEF.',
      },
      {
        kind: 'skill',
        name: 'Arranhão de Yohual',
        text: 'Entra em Bênção do Espírito da Noite com 45 pontos. Possui 3 Amostradores Geo que mudam de cor para cada aliado Pyro, Hydro, Electro ou Cryo na equipe. Ao atingir o máximo de 90 pontos de Espírito da Noite (com apenas 2 Ataques Normais!), consome todos os pontos e ativa os Amostradores por 15 s, reduzindo em -36% (nv. 10) a Resistência correspondente de todos os inimigos ao redor da equipe!',
      },
      {
        kind: 'burst',
        name: 'Ritmo Ocelotlicue!',
        text: 'Causa dano Geo em área com base na DEF. Se houver pelo menos 2 Amostradores convertidos (Pyro/Hydro/Electro/Cryo), toca um ritmo eufórico que cura o personagem ativo continuamente em 8 pulsos generosos escalando com a DEF de Xilonen.',
      },
      {
        kind: 'a1',
        name: 'Eco de Netotiliztli',
        text: 'Com pelo menos 2 Amostradores convertidos, cada Ataque Normal ou Imersivo de Xilonen recupera 35 pontos de Espírito da Noite (fazendo com que apenas 2 chutes bastem para atingir 45 + 70 = 90 pontos e ativar o debuff de -36% de RES!).',
      },
      {
        kind: 'a4',
        name: 'Bainha Blindada Portátil',
        text: 'Quando os pontos de Espírito da Noite de Xilonen atingem o máximo, ela dispara imediatamente uma Explosão do Espírito da Noite independente da recarga global do time, ativando passivas de Natlan e de Mavuika.',
      },
    ],
    rotation: [
      ['Aplique o elemento do seu DPS/Sub-DPS no inimigo', 'Permite que o avanço de Xilonen desencadeie Cristalização daquele elemento'],
      ['Pressione Habilidade (E) com Xilonen', 'O avanço Geo cristaliza o elemento, ativando os +40% de Dano do conjunto Pergaminho por 20 s'],
      ['Dê 2 Ataques Normais (N2) de patins', 'Enche os 90 pontos de Espírito da Noite, dispara Explosão e ativa -36% de RES por 15 s'],
      ['Ative o Supremo (Q) se precisar de cura ou Fanfarra', 'Os 8 ticks de cura enchem a Vida do DPS e ativam a passiva A1 de Furina'],
      ['Troque imediatamente para o próximo suporte ou DPS', 'Todo o ciclo de Xilonen leva menos de 2 segundos de campo'],
    ],
    weaponPicks: [
      {
        name: 'Canção da Patrulha do Pico',
        best: true,
        why: 'Com 3.200 de DEF em Xilonen, soma mais +25,6% de Bônus de Dano Elemental para toda a equipe em cima dos +40% do Pergaminho!',
      },
      {
        name: 'Espada de Favonius',
        why: 'Gera 3 partículas claras durante os 2 chutes rápidos de Xilonen, resolvendo a energia da equipe inteira.',
      },
    ],
    artifactPicks: [
      {
        name: 'Pergaminho do Herói da Cidade de Cinzas',
        best: true,
        why: 'Ao cristalizar um elemento em Bênção do Espírito da Noite, concede +40% de Bônus de Dano para Geo e para o elemento cristalizado por 20 s.',
      },
    ],
    constellations: [
      ['C1 · Frase Sabática', 'Reduz o consumo de Espírito da Noite em 30% e concede resistência a interrupção aos aliados enquanto os Amostradores estiverem ativos.'],
      ['C2 · Turnê das Cinco Chamas', 'O Amostrador Geo fica sempre ativo e cada elemento convertido ganha um super-buff permanente: Geo (+50% Dano), Pyro (+45% ATQ), Hydro (+45% Vida), Cryo (+60% Dano Crít.) e Electro (restaura 25 de Energia e reduz recarga do Supremo em 6 s!).'],
      ['C3 · Passeio de Tonalpohualli', 'Nível da Habilidade Elemental Arranhão de Yohual +3 (a redução de Resistência sobe de -36% para -42%!).'],
      ['C4 · Sonho da Tarde', 'Após usar a Habilidade, os próximos 6 Ataques Normais/Carregados/Imersivos de cada aliado somam 65% da DEF de Xilonen ao dano base.'],
      ['C5 · Virada de Tlaltecuhtli', 'Nível do Supremo Ritmo Ocelotlicue! +3.'],
      ['C6 · Bênção da Noite Eterna', 'Permite que Xilonen patine e ataque por 5 s sem gastar Espírito da Noite com +300% da DEF somada aos chutes e cura em área para o time todo.'],
    ],
    strengths: [
      'A redução de -36% de RES é uma aura ao redor do seu personagem: diferentemente do Sombra Verde, continua funcionando automaticamente quando uma onda nova de inimigos nasce',
      'Tempo de campo mínimo (< 2 s) e duração longa (15 s de debuff e 20 s do conjunto Pergaminho)',
      'Consome 90 pontos de Espírito da Noite instantaneamente, sendo a melhor bateria para o Supremo de Mavuika',
    ],
    weaknesses: [
      'Não reduz Resistência Dendro nem Anemo (seus Amostradores só convertem para Pyro, Hydro, Electro e Cryo)',
    ],
    partners: [
      { slug: 'mavuika', why: 'Carrega quase metade do Espírito de Luta de Mavuika em 1,5 s e corta -36% de RES Pyro.' },
      { slug: 'neuvillette', why: 'Acumula com Kazuha para cortar -76% de RES Hydro total e curar o time para a Fanfarra de Furina.' },
      { slug: 'navia', why: 'Ativa Ressonância Geo, corta -36% de RES Geo, dá +40% de Dano Geo e gera partículas Geo para Navia.' },
      { slug: 'arlecchino', why: 'Garante -36% de RES Pyro que dura toda a sequência de foice de Arlecchino e persiste entre ondas de inimigos.' },
    ],
  },
  {
    slug: 'citlali',
    name: 'Citlali',
    epithet: 'Estrela de Obsidiana e Espelho Branco',
    rarity: 5,
    element: 'Cryo',
    weapon: 'Catalisador',
    role: 'Sustentação (Cura / Escudo)',
    region: 'Natlan',
    constellationName: 'Patinaitztli',
    stats: { hp: 11634, atk: 127, def: 763, ascension: '+115 Proficiência Elemental' },
    energyCost: 60,
    erTarget: '155–180% (135–155% com 2p Pergaminho)',
    mainStats: {
      sands: 'Proficiência Elemental ou Recarga de Energia%',
      goblet: 'Proficiência Elemental',
      circlet: 'Proficiência Elemental',
      substats: 'Recarga de Energia (até meta) > Proficiência Elemental > Taxa Crít.',
    },
    verdict:
      'A peça definitiva para equipes de Fusão (Mavuika, Arlecchino) e Congelamento/Vaporizar (Neuvillette): cria um escudo escalado por Proficiência Elemental, aplica Cryo em área fora de campo, reduz em -20% a RES Pyro e Hydro dos inimigos e ainda pode usar Pergaminho + Histórias de Caçadores de Dragões.',
    about:
      'A lendária Xamã dos Mestres do Vento Noturno ("Vovó Itztli"). Luta acompanhada pelas almofadas espirituais Itzpapa e Citlalin.',
    howTo:
      'Equipada com 3 peças de Proficiência Elemental, use Habilidade (E) seguida imediatamente do Supremo (Q): isso soma 24 + 24 + 16 = 64 pontos de Espírito da Noite (acima dos 50 necessários!) para ativar a tempestade Cryo contínua de Itzpapa fora de campo. Troque direto para o seu DPS Pyro (Mavuika ou Arlecchino) para passar +48% de ATQ do livro Histórias de Dragões e fundir os golpes principais.',
    skills: [
      {
        kind: 'normal',
        name: 'Capturadora de Sombras',
        text: 'Dispara até 3 projéteis Cryo e pode flutuar alto sobre uma almofada espiritual ao segurar o pulo.',
      },
      {
        kind: 'skill',
        name: 'Estrela Negra da Geada Alvorecente',
        text: 'Cria um Escudo de Opala (absorção 100% baseada na Proficiência Elemental de Citlali), invoca Itzpapa e ganha 24 pontos de Espírito da Noite. Quando Citlali tem pelo menos 50 pontos de Espírito da Noite, Itzpapa entra no estado Geada Branca e varre os inimigos ao redor do personagem ativo com dano Cryo contínuo fora de campo.',
      },
      {
        kind: 'burst',
        name: 'Édito dos Esplendores Entrelaçados',
        text: 'Comanda uma tempestade espiritual de dano Cryo em área (+1.200% da PE de Citlali via Passiva A4), recupera 24 pontos de Espírito da Noite e invoca 1 Crânio de Vaso Espiritual em até 3 inimigos (que explode após alguns segundos e dá mais 3 pontos cada, até 9 pontos).',
      },
      {
        kind: 'a1',
        name: 'Chuva Gélida de Mamaloaco',
        text: 'Enquanto Itzpapa estiver em campo, sempre que um membro da equipe desencadeia Fusão ou Congelamento, a Resistência Pyro e a Resistência Hydro dos inimigos afetados são reduzidas em -20% por 12 s, e Citlali recupera 16 pontos de Espírito da Noite (a cada 8 s).',
      },
      {
        kind: 'a4',
        name: 'Vestes Estelares de Itzpapalotl',
        text: 'Aumenta o dano da tempestade de Itzpapa em 90% da Proficiência Elemental de Citlali e o dano do Supremo em 1.200% da Proficiência Elemental.',
      },
    ],
    rotation: [
      ['Posicione Citlali logo antes do seu DPS principal na ordem de troca', 'Garante que o buff de +48% ATQ de Histórias de Dragões vá para Mavuika ou Arlecchino'],
      ['Com aura Pyro ou Hydro no alvo, use Habilidade (E) de Citlali', 'Cria o escudo, ganha 24 + 16 pontos de Espírito da Noite e reduz -20% de RES Pyro/Hydro'],
      ['Emende imediatamente o Supremo (Q) de Citlali', 'Soma mais 24 pontos (total 64+, ativando a tempestade Cryo de Itzpapa) e aplica Cryo forte'],
      ['Troque para o DPS Pyro e aguarde ~0,3 s pela primeira aplicação Cryo antes do golpe nuclear', 'Permite que o Supremo de Mavuika ou o combo de Arlecchino acerte uma Fusão 2,0× limpa'],
      ['Mantenha a cadência de ataques para que Itzpapa reaplique Cryo entre os golpes Pyro', 'Evita inverter a aura para Pyro no meio da rotação'],
    ],
    weaponPicks: [
      {
        name: 'Vigília do Chamador de Estrelas',
        best: true,
        why: 'Assinatura de Citlali: entrega 365 de Proficiência Elemental total (escudo máximo) e concede +28% de Bônus de Dano direto a qualquer DPS ativo (seja de ATQ ou Vida).',
      },
      {
        name: 'Histórias Extraordinárias de Caçadores de Dragões',
        why: 'Arma 3★ gratuita que entrega +48% de ATQ para Mavuika ou Arlecchino na troca, superando quase todos os catalisadores 4★ e 5★ para o DPS do time!',
      },
    ],
    artifactPicks: [
      {
        name: 'Pergaminho do Herói da Cidade de Cinzas',
        best: true,
        why: 'Ao reagir com Pyro ou Hydro, concede +40% de Dano Elemental à equipe e devolve 6 de Energia nas Explosões do Espírito da Noite.',
      },
      {
        name: 'Millelith Firmes',
        why: 'Use quando Xilonen já estiver na mesma equipe usando o conjunto Pergaminho (já que dois Pergaminhos não acumulam): garante +20% de ATQ e +30% de Força do Escudo.',
      },
    ],
    constellations: [
      ['C1 · Lâminas de Centzon Mimixcoah', 'Ao usar a Habilidade, concede 10 Lâminas Estelares: os ataques do personagem ativo somam 200% da PE de Citlali ao dano base (e Fusão/Congelamento regenera mais 3 lâminas).'],
      ['C2 · Coração do Devorador de Corações', '+125 de PE para Citlali e +250 de PE para o personagem ativo protegido pelo escudo! Além disso, a redução de Resistência Pyro e Hydro da Passiva A1 dobra de -20% para -40%!'],
      ['C3 · Coroa de Serpente de Plumas', 'Nível da Habilidade Elemental Estrela Negra da Geada Alvorecente +3 (escudo ainda mais espesso).'],
      ['C4 · Crânio Espiritual do Desafiante', 'Quando a tempestade de Itzpapa atinge um inimigo, invoca um Crânio extra de 1.800% da PE que restaura 16 de Espírito da Noite e 8 de Energia.'],
      ['C5 · Maldição de Nemontemi', 'Nível do Supremo Édito dos Esplendores Entrelaçados +3.'],
      ['C6 · Pacto Secreto de Teoiztac', 'Itzpapa fica sempre no estado Geada Branca sem consumir Espírito da Noite, e consome todo o Espírito acumulado para dar até +60% de Dano Pyro e Hydro para a equipe e +100% de Dano para Citlali.'],
    ],
    strengths: [
      'Consolida Escudo + Aplicação Cryo contínua + Redução de -20% RES Pyro/Hydro + Buff de +40% Dano (Pergaminho) + Buff de +48% ATQ (TTDS) em um único espaço de equipe',
      'Habilita Fusão direta (2,0×) consistente para Mavuika e Arlecchino',
      'Seu consumo de Espírito da Noite também abastece o Espírito de Luta de Mavuika',
    ],
    weaknesses: [
      'A redução de Resistência da Passiva A1 não inclui RES Cryo (beneficia carregadores Pyro e Hydro)',
    ],
    partners: [
      { slug: 'mavuika', why: 'A melhor dupla do jogo: garante Fusão 2,0× no Corte do Sol Poente e nos giros da moto, além de carregar Espírito de Luta.' },
      { slug: 'arlecchino', why: 'Protege Arlecchino (que não pode ser curada por aliados) com escudo sólido enquanto habilita Fusão 2,0× nos primeiros golpes da foice.' },
      { slug: 'neuvillette', why: 'Garante resistência a interrupção em C0, corta -20% de RES Hydro ao congelar e ativa 1 acúmulo da Passiva A1.' },
      { slug: 'bennett', why: 'Forma com Xilonen e Citlali o trio de suporte definitivo para qualquer carregador Pyro.' },
    ],
  },
  {
    slug: 'nahida',
    name: 'Nahida',
    epithet: 'Física da Pureza',
    rarity: 5,
    element: 'Dendro',
    weapon: 'Catalisador',
    role: 'Híbrido / Habilitador',
    region: 'Sumeru',
    constellationName: 'Sapientia Oromasdis',
    stats: { hp: 10360, atk: 299, def: 630, ascension: '+115 Proficiência Elemental' },
    energyCost: 50,
    erTarget: '115–135% (custo baixíssimo de 50 de Energia)',
    mainStats: {
      sands: 'Proficiência Elemental',
      goblet: 'Proficiência Elemental (até ~800–1.000 PE) ou Bônus de Dano Dendro%',
      circlet: 'Taxa/Dano Crítico ou Proficiência Elemental',
      substats: 'Proficiência Elemental (até 800–1.000) > Taxa/Dano Crít. > Recarga de Energia',
    },
    verdict:
      'O coração de todas as composições Dendro: sua Habilidade conecta até 8 inimigos por 25 s, aplica 1,5U de Dendro toda vez que qualquer reação ocorre nos alvos marcados e seu Supremo compartilha até +250 de Proficiência Elemental com o personagem em campo.',
    about:
      'A Lorde Menor Kusanali e Arconte Dendro de Sumeru. Domina a aplicação Dendro tanto fora de campo quanto como motorista (driver) em campo em equipes de Superflorescimento, Intensificar e Propagação.',
    howTo:
      'Segure a Habilidade (E) e gire a câmera em 360° para marcar até 8 inimigos com a Semente Skandha, depois ative o Supremo (Q) para abrir o Santuário de Maya e transferir até +250 de Proficiência Elemental (25% da maior PE do time) para o personagem ativo.',
    skills: [
      {
        kind: 'normal',
        name: 'Akara',
        text: 'Até 4 ataques de dano Dendro à frente; excelente para pilotar em campo com Xingqiu, Yelan e Kuki Shinobu para gerar ainda mais Núcleos Dendro.',
      },
      {
        kind: 'skill',
        name: 'Esquemas Universais',
        text: 'Marca até 8 inimigos com Sementes Skandha por 25 s (recarga de 5–6 s) e os conecta entre si. Sempre que uma reação elemental ou dano de Núcleo Dendro atinge um inimigo marcado, a Purificação Tricármica dispara em todos os inimigos conectados (a cada 2,5 s, ou ~1,9 s com Electro no Santuário), causando alto dano Dendro escalado com ATQ + 200% da PE e aplicando 1,5U de Dendro forte.',
      },
      {
        kind: 'burst',
        name: 'Coração Ilusório',
        text: 'Desdobra o Santuário de Maya por 15 s (até 21 s com Hydro no time): aliados Pyro aumentam o dano da Purificação Tricármica; aliados Electro encurtam o intervalo entre os disparos da Semente; aliados Hydro estendem a duração do Santuário.',
      },
      {
        kind: 'a1',
        name: 'Iluminação da Compaixão',
        text: 'Dentro do Santuário de Maya, o personagem ativo em campo ganha Proficiência Elemental igual a 25% da Proficiência Elemental do membro da equipe com a maior PE (máximo de +250 de PE quando alguém no time tem 1.000 de PE).',
      },
      {
        kind: 'a4',
        name: 'Sabedoria Desperta',
        text: 'Para cada ponto de Proficiência Elemental de Nahida acima de 200, a Purificação Tricármica ganha +0,1% de Bônus de Dano e +0,03% de Taxa Crítica (atingindo o máximo de +80% de Dano e +24% de Taxa Crítica com 1.000 de PE!).',
      },
    ],
    rotation: [
      ['Segure a Habilidade (E) de Nahida e marque todos os inimigos da sala', 'Conecta até 8 alvos por 25 s com 1,5U de Dendro'],
      ['Ative o Supremo (Q) de Nahida', 'Abre o Santuário de Maya e compartilha até +250 de PE com o personagem ativo'],
      ['Ative os aplicadores Hydro e Electro (Xingqiu/Yelan, Kuki Shinobu/Fischl)', 'Cada reação dispara a Purificação Tricármica em cadeia em todos os alvos marcados'],
      ['Se uma onda nova de inimigos nascer, troque rápido para Nahida e reaplique o E (5 s de recarga)', 'As Sementes não passam sozinhas para inimigos que ainda não tinham nascido'],
      ['Mantenha Memórias da Floresta (-30% RES Dendro) sempre ativo nos alvos', 'Multiplica tanto o dano de Propagação de Nahida quanto o Superflorescimento de Kuki'],
    ],
    weaponPicks: [
      {
        name: 'Sonhos Flutuantes das Mil Noites',
        best: true,
        why: 'Assinatura com +265 de Proficiência Elemental, bônus de dano Dendro/PE próprio e mais +40 de PE para os outros 3 aliados.',
      },
      {
        name: 'Vigília do Chamador de Estrelas',
        why: 'Entrega 365 de Proficiência Elemental bruta (265 + 100 da passiva), facilitando atingir o teto de 1.000 de PE.',
      },
      {
        name: 'Protótipo Âmbar',
        why: 'Opção defensiva gratuita quando a equipe de Intensificar não tem curandeiro dedicado.',
      },
    ],
    artifactPicks: [
      {
        name: 'Memórias da Floresta',
        best: true,
        why: 'Indispensável: a Semente Skandha mantém -30% de Resistência Dendro em até 8 inimigos simultaneamente, multiplicando Propagação e Superflorescimento.',
      },
      {
        name: 'Sonhos Dourados',
        why: 'Use em Nahida apenas se outro membro da equipe já estiver equipando 4 peças de Memórias da Floresta.',
      },
    ],
    constellations: [
      ['C1 · A Semente do Conhecimento Armazenado', 'Ao abrir o Santuário de Maya, Nahida já contabiliza +1 aliado Pyro, +1 Electro e +1 Hydro adicional nos bônus do Supremo, independentemente da formação do time.'],
      ['C2 · A Raiz de Toda a Plenitude', 'Uma das melhores C2 do jogo: Florescimento, Superflorescimento e Germinação ganham 20% de Taxa Crítica e 100% de Dano Crítico, e inimigos atingidos por Aceleração/Intensificar/Propagação têm a DEF reduzida em -30% por 8 s!'],
      ['C3 · O Broto da Realização Conquistada', 'Nível da Habilidade Elemental Esquemas Universais +3.'],
      ['C4 · O Caule da Manifestação', 'Com 1/2/3/4+ inimigos marcados pela Semente Skandha, a Proficiência Elemental de Nahida aumenta em +100 / +120 / +140 / +160.'],
      ['C5 · As Folhas da Sabedoria Iluminadora', 'Nível do Supremo Coração Ilusório +3.'],
      ['C6 · O Fruto da Culminação da Razão', 'Após o Supremo, os próximos 6 ataques de Nahida disparam Karma Tricármico em todos os inimigos conectados (200% ATQ + 400% PE).'],
    ],
    strengths: [
      'A melhor aplicação Dendro em área e fora de campo do jogo, com 25 s de duração e 1,5U por pulso',
      'Passiva A4 converte Proficiência Elemental em até +80% de Dano e +24% de Taxa Crítica na própria Habilidade',
      'Conecta inimigos espalhados pela sala sem precisar agrupá-los fisicamente',
    ],
    weaknesses: [
      'Em ondas múltiplas de inimigos fracos que morrem em 2 s, exige voltar em Nahida para marcar a onda recém-nascida',
    ],
    partners: [
      { slug: 'kuki-shinobu', why: 'A dupla de Superflorescimento mais eficiente do jogo: Nahida mantém a aura Dendro + -30% RES Dendro e Kuki detona as sementes com 1.000 de PE.' },
      { slug: 'xingqiu', why: 'Gera dezenas de Núcleos Dendro sobre a aura 1,5U de Nahida enquanto oferece resistência a interrupção.' },
      { slug: 'yelan', why: 'Soma com Xingqiu ou Furina no núcleo Double Hydro Hyperbloom para alto dano de alvo único.' },
      { slug: 'fischl', why: 'Em equipes de Intensificar/Propagação, Oz dispara dezenas de raios da Passiva A4 sobre a aura Acelerada de Nahida.' },
    ],
  },
  {
    slug: 'kazuha',
    name: 'Kaedehara Kazuha',
    epithet: 'Folhas Escarlates Perseguem Ondas Selvagens',
    rarity: 5,
    element: 'Anemo',
    weapon: 'Espada',
    role: 'Suporte / Buffer',
    region: 'Inazuma',
    constellationName: 'Acer Palmatum',
    stats: { hp: 13348, atk: 297, def: 807, ascension: '+115 Proficiência Elemental' },
    energyCost: 60,
    erTarget: '160–190% (140–160% com Espada de Favonius)',
    mainStats: {
      sands: 'Proficiência Elemental (ou Recarga de Energia%)',
      goblet: 'Proficiência Elemental',
      circlet: 'Proficiência Elemental',
      substats: 'Recarga de Energia (até meta) > Proficiência Elemental > Taxa Crít. (se usar Favonius)',
    },
    verdict:
      'O melhor agrupador de inimigos de Genshin Impact: puxa salas inteiras para um único ponto, corta -40% de Resistência Elemental com Sombra Verde e concede até +40% de Bônus de Dano Elemental para os elementos espalhados.',
    about:
      'Um samurai errante de Inazuma acolhido pela Frota Crux de Beidou. Domina a absorção elemental e os Redemoinhos duplos.',
    howTo:
      'Monte com 3 peças de Proficiência Elemental (buscando 800 a 1.000 de PE e ~170% de Recarga), acerte um Redemoinho (E + Ataque Imersivo ou Q) no elemento do seu DPS para cortar -40% de RES por 10 s e ativar +32% a +40% de Bônus de Dano Elemental por 8 s.',
    skills: [
      {
        kind: 'normal',
        name: 'Técnica de Espada Estilo Garyuu',
        text: 'Após usar a Habilidade Elemental Chihayaburu, o Ataque Imersivo de Kazuha transforma-se em Midare Ranzan: causa dano Anemo na queda e cria um túnel de vento que puxa inimigos e objetos para o centro.',
      },
      {
        kind: 'skill',
        name: 'Chihayaburu',
        text: 'Puxa os inimigos próximos para a posição de Kazuha e o lança no ar (toque curto: 6 s de recarga; segurar: puxão mais amplo e forte com 9 s de recarga, que quebra escudos e arranca inimigos pesados do chão).',
      },
      {
        kind: 'burst',
        name: 'Corte de Kazuha',
        text: 'Cria o campo Vento do Outono por 8 s (5 pulsos em área larga). Se entrar em contato com Pyro, Hydro, Electro ou Cryo (prioridade: Pyro > Hydro > Electro > Cryo), absorve esse elemento e causa dano elemental adicional a cada pulso, mantendo o buff da Passiva A4 ativo fora de campo.',
      },
      {
        kind: 'a1',
        name: 'Esgrima Soumon',
        text: 'Se Chihayaburu entrar em contato com Pyro, Hydro, Electro ou Cryo durante o salto, o Ataque Imersivo Midare Ranzan absorve esse elemento e causa +200% do ATQ em dano daquele elemento (permitindo desencadear Redemoinho de dois elementos diferentes no mesmo salto!).',
      },
      {
        kind: 'a4',
        name: 'Poética de Fuubutsu',
        text: 'Ao desencadear uma reação de Redemoinho, Kazuha concede a todos os membros da equipe +0,04% de Bônus de Dano Elemental para o elemento absorvido no Redemoinho por cada ponto de Proficiência Elemental que possuir, por 8 s (1.000 de PE = +40% de Bônus de Dano; pode buffar múltiplos elementos ao mesmo tempo!).',
      },
    ],
    rotation: [
      ['Aplique o elemento do seu DPS (ou Hydro + Pyro para Duplo Redemoinho)', 'O Redemoinho do conjunto Sombra Verde só ativa com Kazuha em campo'],
      ['Use Habilidade (E) + Ataque Imersivo', 'Agrupa todos os inimigos no centro, corta -40% de RES por 10 s e dá +35–40% de Dano Elemental'],
      ['Use o Supremo (Q) em rotações longas ou para absorver Pyro/Hydro em área', 'O campo renova o buff de +40% de Dano da Passiva A4 mesmo com Kazuha fora de campo'],
      ['Troque para os seus carregadores', 'Com os inimigos colados, cada golpe em área multiplica o dano efetivo da equipe'],
      ['Reaplique um toque curto de E (6 s) no meio da rotação se a onda virar', 'Renova os 10 s de Sombra Verde e reagrupa os sobreviventes'],
    ],
    weaponPicks: [
      {
        name: 'Juramento pela Liberdade',
        best: true,
        why: '+198 de Proficiência Elemental e, ao desencadear 2 Redemoinhos (E + Imersivo), concede +20% de ATQ e +16% de Dano Normal/Carregado/Imersivo ao time.',
      },
      {
        name: 'Espada de Favonius',
        why: 'Na prática, a favorita na maioria das equipes: resolve os 170% de Recarga de Kazuha sozinha (permitindo 3 artefatos de PE) e gera 3 partículas claras a cada salto.',
      },
      {
        name: 'Espinho de Ferro',
        why: 'Forjável gratuita com +165 de Proficiência Elemental para maximizar o buff da Passiva A4 (+6,6% de Dano Elemental extra).',
      },
    ],
    artifactPicks: [
      {
        name: 'Sombra Verde',
        best: true,
        why: 'Obrigatório: corta -40% da Resistência Elemental do alvo no elemento espalhado e aumenta o dano dos Redemoinhos de Kazuha em +60%.',
      },
    ],
    constellations: [
      ['C1 · Montanhas Escarlates', 'Reduz a recarga de Chihayaburu em 10% e usar o Supremo redefine imediatamente a recarga de Chihayaburu (permitindo E → Q → E para agrupamento e partículas em dobro).'],
      ['C2 · Vento nas Colinas', 'O campo do Supremo aumenta a Proficiência Elemental de Kazuha e do personagem ativo dentro dele em +200 (mais +8% de Dano Elemental para o time e explosão em Vaporizar/Fusão/Intensificar!).'],
      ['C3 · Mistério de Maple', 'Nível da Habilidade Elemental Chihayaburu +3.'],
      ['C4 · Ilusão Vazia de Oozora', 'Quando a Energia está abaixo de 45, usar E regenera 3 ou 4 de Energia e planar regenera 2 de Energia por segundo.'],
      ['C5 · Sabedoria de Bansei', 'Nível do Supremo Corte de Kazuha +3.'],
      ['C6 · Folhas Carmesins', 'Após usar E ou Q, ganha infusão Anemo por 5 s e cada ponto de PE aumenta o dano de seus Ataques Normais, Carregados e Imersivos em +0,2%.'],
    ],
    strengths: [
      'O agrupamento circular no pé de Kazuha não levanta inimigos leves alto demais, permitindo que qualquer arma corpo a corpo os acerte',
      'Pode buffar e reduzir a Resistência de 2 elementos ao mesmo tempo via técnica de Duplo Redemoinho (ex.: Hydro + Pyro)',
      'Acumula aditivamente com Xilonen (-40% Sombra Verde + -36% Xilonen = -76% de Resistência Elemental!)',
    ],
    weaknesses: [
      'O efeito de 4 peças do Sombra Verde não ativa fora de campo e dura 10 s (exige que Kazuha esteja em campo no instante do Redemoinho)',
    ],
    partners: [
      { slug: 'neuvillette', why: 'Junta os inimigos na linha do feixe e soma -40% RES Hydro + +40% Dano Hydro com Xilonen e Furina.' },
      { slug: 'arlecchino', why: 'Como a infusão de Arlecchino não some na troca, você pode voltar em Kazuha a qualquer segundo para reagrupar e renovar Sombra Verde.' },
      { slug: 'raiden', why: 'Pilar do Raiden Hypercarry e de equipes de Intensificar com Fischl.' },
      { slug: 'xiangling', why: 'Permite Duplo Redemoinho Hydro + Pyro no Childe/Ayato/Xingqiu International.' },
    ],
  },
  {
    slug: 'raiden',
    name: 'Shogun Raiden',
    epithet: 'Plano da Eutimia',
    rarity: 5,
    element: 'Electro',
    weapon: 'Lança',
    role: 'Híbrido / Habilitador',
    region: 'Inazuma',
    constellationName: 'Imperatrix Umbrosa',
    stats: { hp: 12907, atk: 337, def: 789, ascension: '+32,0% Recarga de Energia' },
    energyCost: 90,
    erTarget: '220–250% (com A Fisgada) · 250–270% (com Luz do Cortador de Grama) · 100% (em build Full PE de Superflorescimento)',
    mainStats: {
      sands: 'Recarga de Energia% ou ATQ% (ou Proficiência Elemental em Superflorescimento)',
      goblet: 'Bônus de Dano Electro% ou ATQ% (ou Proficiência Elemental em Superflorescimento)',
      circlet: 'Taxa/Dano Crítico (ou Proficiência Elemental em Superflorescimento)',
      substats: 'Taxa/Dano Crít. > Recarga de Energia (220–270%) > ATQ%',
    },
    verdict:
      'Duas funções de elite em uma única personagem: como DPS/Bateria (Selo da Insulação), restaura ~25 de Energia Plana para toda a equipe e aumenta o Dano do Supremo dos aliados; como Gatilho de Superflorescimento (1.000 de PE), detona Núcleos Dendro à distância a cada 0,9 s com 100% de presença.',
    about:
      'Sua Excelência, a Todo-Poderosa Narukami Ogosho e Arconte Electro de Inazuma (Ei). Converte Recarga de Energia diretamente em Dano Electro e regeneração de Energia para todo o esquadrão.',
    howTo:
      'Use a Habilidade (E) no começo da rotação (dura 25 s, dá até +27% de Dano de Supremo aos aliados), gaste os Supremos dos outros 3 membros para encher os 60 acúmulos de Determinação no Chakra Desiderata e finalize com o Supremo (Q) de Raiden usando combos 3× N3C + N1C durante os 7 s da Musou Isshin.',
    skills: [
      {
        kind: 'normal',
        name: 'Origem',
        text: 'Até 5 golpes de lança; durante o Supremo, os golpes usam a espada Musou Isshin e contam como Dano de Supremo (escalando com Selo da Insulação e A Fisgada!).',
      },
      {
        kind: 'skill',
        name: 'Milagre: Luz Maligna',
        text: 'Abre o Olho do Julgamento Tempestuoso por 25 s (recarga de 10 s!): sempre que qualquer membro da equipe causa dano a um inimigo, o Olho desfere um corte coordenado Electro em área no alvo (a cada 0,9 s) e aumenta o Dano do Supremo de todos os aliados em 0,3% por ponto de Energia que o Supremo deles custar (custo 80 = +24% de Dano de Supremo!).',
      },
      {
        kind: 'burst',
        name: 'Arte Secreta: Musou Shinsetsu',
        text: 'Desfere o corte Musou no Hitotachi e empunha a Musou Isshin por 7 s com resistência total a interrupção e imunidade a Eletricamente Carregado. Seus ataques restauram Energia Plana para todos os membros da equipe até 5 vezes (cerca de 23 a 28 de Energia por aliado com 250% de Recarga!). Consome até 60 acúmulos de Determinação ganhos quando aliados usam seus Supremos.',
      },
      {
        kind: 'a1',
        name: 'Desejos Incontáveis',
        text: 'Quando membros próximos coletam orbes ou partículas elementais, o Chakra Desiderata ganha 2 acúmulos de Determinação a cada 3 s.',
      },
      {
        kind: 'a4',
        name: 'Iluminada',
        text: 'Cada 1% de Recarga de Energia acima de 100% concede à Shogun Raiden +0,4% de Bônus de Dano Electro e +0,6% de restauração extra de Energia pela Musou Isshin (com 250% de Recarga = +60% de Dano Electro e +90% de Energia restaurada!).',
      },
    ],
    rotation: [
      ['Ative a Habilidade (E) da Shogun Raiden no segundo 0', 'O Olho dura 25 s, aplica Electro a cada 0,9 s e buffa o Supremo de todo o time'],
      ['Rode os Supremos de alto custo dos 3 aliados (Xingqiu/Yelan, Bennett, Xiangling)', 'Cada Supremo usado enche a roda de Determinação atrás das costas da Shogun'],
      ['Ative Arte Secreta: Musou Shinsetsu (Q) dentro do círculo de Bennett', 'O corte inicial consome os 60 acúmulos de Determinação para dano máximo'],
      ['Execute 3× (3 Normais + 1 Carregado) + 1 Normal + 1 Carregado nos 7 s de espada', 'Dispara as 5 recargas de Energia Plana (~25 de Energia devolvida a cada colega)'],
      ['Recomece o ciclo imediatamente com todos os Supremos já carregados', 'Reduz em 30–40% o requisito de Recarga de Energia de Xiangling e Xingqiu'],
    ],
    weaponPicks: [
      {
        name: 'Luz do Cortador de Grama',
        best: true,
        why: 'Converte 28% da Recarga excedente em até +80% de ATQ e dá +85,1% de Recarga total durante o Supremo, alinhando ATQ, Dano Electro% e Selo da Insulação.',
      },
      {
        name: 'A Fisgada',
        why: 'A lendária lança gratuita de pesca (R5): como todos os golpes da espada Musou Isshin contam como Dano de Supremo, entrega +45,9% Recarga, +32% Dano e +12% Taxa Crítica em 100% da janela.',
      },
    ],
    artifactPicks: [
      {
        name: 'Selo da Insulação',
        best: true,
        why: 'Com 250%+ de Recarga, entrega +62,5% a +75% de Dano do Supremo para o corte inicial e para todos os 7 segundos da espada Musou Isshin.',
      },
      {
        name: 'Flor do Paraíso Perdido',
        why: 'Para a build alternativa de Gatilho de Superflorescimento (3 peças de Proficiência Elemental): o Olho dispara no centro dos inimigos a cada 0,9 s à distância e detona os Núcleos Dendro com +80% de bônus.',
      },
    ],
    constellations: [
      ['C1 · Inscrição Ominosa', 'O Chakra Desiderata acumula Determinação +80% mais rápido com Supremos de aliados Electro e +20% mais rápido com Supremos de outros elementos.'],
      ['C2 · Quebra-Aço', 'O corte Musou no Hitotachi e todos os ataques da Musou Isshin ignoram 60% da DEF dos inimigos (~42–44% de aumento real no dano pessoal de Raiden!).'],
      ['C3 · Shinkage do Passado', 'Nível do Supremo Arte Secreta: Musou Shinsetsu +3 (~18% de ganho adicional sobre a C2).'],
      ['C4 · Juramento de Propriedade', 'Quando o estado Musou Isshin termina, todos os outros membros da equipe ganham +30% de ATQ por 10 s.'],
      ['C5 · Descendência da Shogun', 'Nível da Habilidade Elemental Milagre: Luz Maligna +3.'],
      ['C6 · Portadora dos Desejos', 'Ataques da Musou Isshin reduzem o tempo de recarga do Supremo de todos os outros aliados em 1 s por acerto (até -5 s de recarga por rotação!).'],
    ],
    strengths: [
      'A única bateria que devolve ~25 de Energia Plana diretamente para todos os 3 colegas, viabilizando Supremos de custo 80 com muito menos Recarga',
      'Resistência infinita a interrupção durante os 7 s do Supremo (imune a ser derrubada)',
      'O Olho dura 25 s com 10 s de recarga e funciona a qualquer distância (excelente também com Nahida em Superflorescimento)',
    ],
    weaknesses: [
      'O golpe coordenado do Olho só dispara quando o inimigo sofre dano de vida (não ativa contra escudos elementais que bloqueiam 100% do dano, como Feiticeiros do Abismo)',
    ],
    partners: [
      { slug: 'xiangling', why: 'Raiden National: Raiden devolve ~25 de Energia para o Pyronado, dá +24% de Dano de Supremo e habilita Overvape (Vaporizar + Sobrecarga simultâneos).' },
      { slug: 'xingqiu', why: 'Mantém aura Hydro + Electro coexistindo no alvo para o Pyronado de Xiangling vaporizar e sobrecarregar ao mesmo tempo.' },
      { slug: 'bennett', why: 'Buffa o Pyronado (por snapshot) e a janela de 7 s da espada Musou Isshin de Raiden.' },
      { slug: 'chevreuse', why: 'Núcleo de Sobrecarga moderna (Raiden + Chevreuse + Xiangling/Fischl + Bennett) com -40% de RES Electro/Pyro.' },
    ],
  },
  {
    slug: 'yelan',
    name: 'Yelan',
    epithet: 'Orquídea do Vale',
    rarity: 5,
    element: 'Hydro',
    weapon: 'Arco',
    role: 'Sub-DPS Fora de Campo',
    region: 'Liyue',
    constellationName: 'Umbrabilis Orchis',
    stats: { hp: 14450, atk: 244, def: 548, ascension: '+24,2% Taxa Crítica' },
    energyCost: 70,
    erTarget: '185–220% (Solo Hydro) · 135–160% (Duplo Hydro ou com Arco de Favonius)',
    mainStats: {
      sands: 'Recarga de Energia% ou Vida%',
      goblet: 'Bônus de Dano Hydro%',
      circlet: 'Taxa Crítica ou Dano Crítico',
      substats: 'Recarga de Energia (até meta) > Taxa/Dano Crít. > Vida% (0% ATQ!)',
    },
    verdict:
      'Uma metralhadora Hydro fora de campo que escala 100% com Vida Máxima e ainda aumenta o dano causado pelo personagem ativo em campo em até +50% ao longo dos 15 segundos do Supremo.',
    about:
      'Agente de inteligência de Liyue subordinada diretamente a Ningguang. Combina corrida tática em alta velocidade com os disparos coordenados do Dado Misterioso.',
    howTo:
      'Ative o Supremo (Q) e a Habilidade (E) e alterne Ataques Normais com o seu DPS em campo (Arlecchino, Hu Tao, Raiden, Nahida) para disparar uma rajada de 3 jatos Hydro a cada 1 segundo enquanto o bônus da Passiva A4 sobe de 1% até +50% de Dano.',
    skills: [
      {
        kind: 'normal',
        name: 'Flecha Oculta',
        text: 'Fora de combate por 5 s (ou ao acertar inimigos com a corda do E), Yelan entra no estado Ruptura: seu próximo Disparo com Mira carrega 80% mais rápido e explode em uma Flecha da Ruptura de dano Hydro em área com base na Vida Máxima.',
      },
      {
        kind: 'skill',
        name: 'Rede da Vida Persistente',
        text: 'Corre em alta velocidade enrolando os inimigos no caminho com o Fio da Vida. Ao terminar, o fio explode causando alto dano Hydro baseado na Vida Máxima, gera 4 partículas Hydro e tem 34% de chance por inimigo marcado de redefinir o estado Ruptura.',
      },
      {
        kind: 'burst',
        name: 'Dado Clarividente',
        text: 'Causa dano Hydro em área e cria o Dado Misterioso por 15 s: dispara uma rajada coordenada de 3 jatos de água baseados na Vida Máxima toda vez que o personagem ativo usa um Ataque Normal (a cada 1 s) e sempre que o Fio da Vida de Yelan explode.',
      },
      {
        kind: 'a1',
        name: 'Controle Estratégico',
        text: 'Quando a equipe possui 1 / 2 / 3 / 4 tipos elementais diferentes, a Vida Máxima de Yelan aumenta em +6% / +12% / +18% / +30%.',
      },
      {
        kind: 'a4',
        name: 'Adaptação Fácil',
        text: 'Enquanto o Dado Misterioso estiver ativo, o personagem ativo em campo causa +1% de Dano, aumentando em mais +3,5% a cada segundo até o máximo de +50% de Bônus de Dano Universal (média de ~25–30% ao longo da janela).',
      },
    ],
    rotation: [
      ['Ative o Supremo (Q) de Yelan antes da Habilidade (E)', 'Assim a explosão do Fio da Vida já dispara uma rajada extra do Dado Misterioso e você coleta as 4 partículas'],
      ['Em equipes de Duplo Hydro (com Furina ou Xingqiu), canalize as partículas entre ambos', 'Reduz a Recarga necessária de Yelan em mais de 40%'],
      ['Intercale 1 Ataque Normal (N1) antes de habilidades dos suportes durante a troca', 'Cada N1 no meio do setup já dispara uma rajada de 3 jatos do Dado sem desperdiçar segundos'],
      ['Troque para o DPS principal quando a Passiva A4 já estiver em ~20–25% de bônus', 'Os golpes mais pesados do seu DPS pegam a metade final do buff (30% a 50% de Dano!)'],
      ['Use a corrida da Habilidade (E) também para reposicionar e recuperar Stamina', 'A Stamina continua regenerando enquanto Yelan corre no Fio da Vida'],
    ],
    weaponPicks: [
      {
        name: 'Aqua Simulacra',
        best: true,
        why: '+88,2% Dano Crítico, +16% Vida e +20% de Dano total (use com Relógio de Recarga de Energia ou em Duplo Hydro / C1).',
      },
      {
        name: 'Último Acorde',
        why: 'Opção de alto dano no Fio e no Dado quando a Recarga de Energia já está coberta em Duplo Hydro.',
      },
    ],
    artifactPicks: [
      {
        name: 'Selo da Insulação',
        best: true,
        why: 'Converte toda a Recarga de Energia que Yelan precisa (160–200%) em até +50% de Dano do Supremo para o Dado Misterioso.',
      },
    ],
    constellations: [
      ['C1 · Trapaceiros Entram no Jogo', 'A Habilidade Elemental Rede da Vida Persistente ganha +1 carga adicional (2 corridas = 8 partículas Hydro, cortando ~40% da necessidade de Recarga e dobrando a travessia no mapa!).'],
      ['C2 · Fazendo Mais com Menos', 'Quando o Dado Misterioso dispara, lança uma flecha de água extra de 14% da Vida Máx. a cada 1,8 s (aumenta o dano em ~24% e garante aplicação Hydro suficiente para Hu Tao mesmo Solo Hydro!).'],
      ['C3 · Cuidado com o Trapaceiro', 'Nível do Supremo Dado Clarividente +3.'],
      ['C4 · Blefe e Virada', 'Cada inimigo marcado pelo Fio da Vida aumenta a Vida Máxima de todos os membros da equipe em +10% por 25 s (até +40% de Vida para todo o time!).'],
      ['C5 · Agilidade do Dealer', 'Nível da Habilidade Elemental Rede da Vida Persistente +3.'],
      ['C6 · O Vencedor Leva Tudo', 'Após usar o Supremo, os primeiros 5 Ataques Normais de Yelan disparam Flechas da Ruptura especiais com 156% do dano normal em área.'],
    ],
    strengths: [
      'Escala 100% com Vida (não disputa Bennett e aproveita 100% da Ressonância Hydro +25% Vida)',
      'Combina dano fora de campo altíssimo com buff crescente de até +50% de Dano Universal para o personagem ativo',
      'Excelente mobilidade e regeneração de Stamina durante a corrida da Habilidade',
    ],
    weaknesses: [
      'Exige animação de Ataque Normal para disparar o Dado (não funciona com os feixes carregados de Neuvillette)',
    ],
    partners: [
      { slug: 'arlecchino', why: 'Os combos rápidos de Ataque Normal de Arlecchino disparam todas as ondas do Dado enquanto aproveitam o buff de até +50% de Dano.' },
      { slug: 'xingqiu', why: 'O famoso núcleo Double Hydro: Xingqiu corta -15% de RES Hydro (C2), ambos ativam Ressonância Hydro e derrubam a Recarga um do outro.' },
      { slug: 'furina', why: 'Duplo buff de Dano% (Fanfarra + Passiva A4 de Yelan) + Ressonância Hydro (+25% Vida para ambas!).' },
      { slug: 'nahida', why: 'Gera uma enxurrada contínua de Núcleos Dendro enquanto Nahida pilota em campo.' },
    ],
    avoid: [
      { slug: 'neuvillette', why: 'O feixe carregado de Neuvillette não dispara as rajadas coordenadas do Dado Misterioso de Yelan.' },
    ],
  },
  {
    slug: 'zhongli',
    name: 'Zhongli',
    epithet: 'Vago Mundo',
    rarity: 5,
    element: 'Geo',
    weapon: 'Lança',
    role: 'Sustentação (Cura / Escudo)',
    region: 'Liyue',
    constellationName: 'Lapis Dei',
    stats: { hp: 14695, atk: 251, def: 738, ascension: '+28,8% Bônus de Dano Geo' },
    energyCost: 40,
    erTarget: '110–130% (o Supremo é opcional na maioria das rotações)',
    mainStats: {
      sands: 'Vida%',
      goblet: 'Vida%',
      circlet: 'Vida% (ou Taxa Crítica se usar Lança de Favonius)',
      substats: 'Vida% > Taxa Crít. (para Favonius) > Vida Plana',
    },
    verdict:
      'O escudo mais impenetrável de Teyvat: dura 20 segundos (com apenas 12 s de recarga), possui 150% de eficiência de absorção contra todos os elementos e físico e reduz em -20% todas as Resistências Elementais e Física dos inimigos próximos.',
    about:
      'Consultor da Funerária Wangsheng e receptáculo mortal de Rex Lapis (Morax), o Arconte Geo dos Contratos.',
    howTo:
      'Segure a Habilidade Elemental (E) no começo de cada rotação para erguer o Escudo de Jade (20 s de duração, 12 s de recarga). Qualquer inimigo próximo ao personagem protegido tem todas as suas Resistências (inclusive Geo, Dendro, Anemo e Física!) reduzidas em -20% automaticamente.',
    skills: [
      {
        kind: 'normal',
        name: 'Chuva de Pedras',
        text: 'Combo de 6 golpes de lança onde o 5º golpe chuta a lança girando à frente.',
      },
      {
        kind: 'skill',
        name: 'Dominus Lapidis',
        text: 'Segurar: invoca uma Estela de Pedra, drena elemento Geo ao redor e cria o Escudo de Jade por 20 s (recarga de 12 s). O Escudo de Jade absorve dano com base na Vida Máxima de Zhongli com 150% de eficiência contra todos os elementos e dano físico, e reduz em -20% todas as Resistências Elementais e Física dos inimigos em uma pequena área ao redor do portador.',
      },
      {
        kind: 'burst',
        name: 'Chuva Estelar',
        text: 'Atrai um meteoro gigante que causa alto dano Geo em área e aplica Petrificação por até 4 s (congelando qualquer inimigo que não seja chefe no lugar).',
      },
      {
        kind: 'a1',
        name: 'Ondas Ressonantes',
        text: 'Quando o Escudo de Jade recebe dano, ele fortifica: personagens protegidos ganham +5% de Força do Escudo (máx. 5 acúmulos = +25% de Força do Escudo).',
      },
      {
        kind: 'a4',
        name: 'Domínio da Terra',
        text: 'Aumenta o dano de Zhongli com base na Vida Máxima: Escudo e Estela ganham +1,9% da Vida Máx. e o meteoro de Chuva Estelar ganha +33% da Vida Máx.',
      },
    ],
    rotation: [
      ['Segure a Habilidade (E) de Zhongli por 0,8 s no início da rotação', 'Ergue o Escudo de Jade por 20 s e ativa a aura de -20% de todas as Resistências'],
      ['Posicione a Estela de Pedra perto do inimigo (se usar Millelith Firmes) ou ao lado de chefes (para não quebrar)', 'Os pulsos da Estela a cada 2 s renovam +20% ATQ e +30% Força do Escudo do Millelith'],
      ['Com Lança de Favonius, garanta 1 acerto crítico na explosão ao segurar o E', 'Gera 3 partículas claras instantâneas para toda a equipe'],
      ['Só use o Supremo (Q) para petrificar grupos perigosos ou usar os frames de invencibilidade', 'Em equipes de alto DPS, pular a animação longa do meteoro economiza 2,2 s de rotação'],
      ['Renove o Escudo a cada 18–20 s sem nunca ficar desprotegido', 'Como a recarga é 12 s e a duração 20 s, a cobertura é de 100%'],
    ],
    weaponPicks: [
      {
        name: 'Lança de Favonius',
        best: true,
        why: 'Transforma Zhongli em uma bateria universal: gera 3 partículas claras a cada escudo renovado enquanto um escudo de 45.000+ de Vida continua inquebrável.',
      },
      {
        name: 'Borla Branca',
        why: 'Alternativa caso queira Taxa Crítica fácil para ativar efeitos ou sub-DPS híbrido (ou Borla Preta 3★ para +46,9% de Vida pura).',
      },
    ],
    artifactPicks: [
      {
        name: 'Millelith Firmes',
        best: true,
        why: '+20% de Vida para Zhongli e, sempre que a Estela pulsa em um inimigo, concede +20% de ATQ e +30% de Força do Escudo para toda a equipe.',
      },
      {
        name: 'Memórias da Floresta',
        why: 'Excelente opção tática em equipes de Intensificar/Propagação (ex.: Alhaitham ou Tighnari) para que a Estela mantenha -30% de RES Dendro junto com os -20% do escudo!',
      },
    ],
    constellations: [
      ['C1 · Rocha, a Espinha Dorsal da Terra', 'Permite manter até 2 Estelas de Pedra simultaneamente em campo, dobrando a área de pulsos do Millelith Firmes.'],
      ['C2 · Pedra, o Berço de Jade', 'Usar o Supremo Chuva Estelar concede automaticamente o Escudo de Jade a todos os personagens próximos (inclusive em modo cooperativo!).'],
      ['C3 · Jade, Brilhando na Escuridão', 'Nível da Habilidade Elemental Dominus Lapidis +3 (+18% de absorção base no escudo).'],
      ['C4 · Topázio, Inquebrável e Destemido', 'Aumenta a área de Chuva Estelar em +20% e estende a duração da Petrificação em +2 s (total 6 s de paralisia!).'],
      ['C5 · Lápis-Lazúli, Arauto da Ordem', 'Nível do Supremo Chuva Estelar +3.'],
      ['C6 · Crisótilo, Recompensa do Dominador', 'Quando o Escudo de Jade recebe dano, 40% desse dano é convertido em cura para o personagem ativo (até 8% da Vida Máxima por golpe).'],
    ],
    strengths: [
      'Reduz -20% de absolutamente TODAS as Resistências (inclusive Dendro, Anemo, Geo e Física, que Sombra Verde e Xilonen não cobrem por completo)',
      '100% de cobertura (20 s de duração, 12 s de recarga) e resistência total a interrupção enquanto o escudo durar',
      'Minera todos os cristais e minérios em área instantaneamente ao segurar a Habilidade',
    ],
    weaknesses: [
      'A Estela de Pedra pode ser destruída se for invocada diretamente dentro da hitbox de um chefe grande (basta mirar levemente ao lado do chefe)',
    ],
    partners: [
      { slug: 'arlecchino', why: 'Protege a barra de Vida de Arlecchino com conforto total e reduz -20% de RES Pyro.' },
      { slug: 'neuvillette', why: 'Garante resistência a interrupção para Neuvillette C0, corta -20% de RES Hydro e gera Cristalização Hydro para a Passiva A1.' },
      { slug: 'navia', why: 'Ativa Ressonância Geo (+15% Dano e -20% RES Geo extra, somando -40% RES Geo!) e gera cristais constantes com a Estela.' },
    ],
  },
  {
    slug: 'navia',
    name: 'Navia',
    epithet: 'Leme da Rosa Radiante',
    rarity: 5,
    element: 'Geo',
    weapon: 'Espadão',
    role: 'DPS em Campo',
    region: 'Fontaine',
    constellationName: 'Rosa Multiflora',
    stats: { hp: 12650, atk: 352, def: 793, ascension: '+38,4% Dano Crítico' },
    energyCost: 60,
    erTarget: '120–140% (110–125% com Xilonen ou Zhongli)',
    mainStats: {
      sands: 'ATQ%',
      goblet: 'Bônus de Dano Geo%',
      circlet: 'Taxa Crítica (priorize 80%+ de Taxa para nunca errar o crítico do tiro de canhão!) ou Dano Crítico',
      substats: 'Taxa Crít. > Dano Crít. > ATQ% > Recarga de Energia',
    },
    verdict:
      'A rainha do dano explosivo (frontload) em Geo: transforma a reação de Cristalização em munição para a sua Gunbrella, disparando 2 a 3 tiros de escopeta Geo por rotação que destroem chefes em segundos.',
    about:
      'Presidente da Spina di Rosula em Poisson, Fontaine. Diferentemente dos antigos personagens Geo de DEF, Navia escala com ATQ e quer especificamente 2 aliados de Pyro/Hydro/Electro/Cryo para gerar cristais e +40% de ATQ.',
    howTo:
      'Inicie a rotação com o Supremo (Q) de Navia (o bombardeio de artilharia gera 1 carga de Metralha Cristalina a cada 2,4 s mesmo com ela fora de campo!), rode os suportes (Xilonen, Furina/Xiangling, Bennett), volte para Navia e dispare a Gunbrella (E) com 6 cargas colada no inimigo, seguida de 4 segundos de ataques normais com infusão Geo + segundo disparo (E).',
    skills: [
      {
        kind: 'normal',
        name: 'Negação Franca',
        text: 'Combo de 4 golpes de espadão. Após usar a Habilidade Elemental, a Passiva A1 imbui seus ataques com Geo (não substituível) e concede +40% de Dano por 4 s.',
      },
      {
        kind: 'skill',
        name: 'Cerimônia do Cristal Flamejante',
        text: 'Possui 2 cargas. Quando qualquer membro coleta um fragmento de Cristalização (ou quando o Supremo de Navia acerta), Navia ganha 1 carga de Metralha Cristalina (máx. 6). Ao disparar a Gunbrella, consome todas as cargas para lançar até 11 projéteis Rosula que causam até 200% do dano original (com 3+ cargas acertando o mesmo alvo) e mais +15% de Bônus de Dano por carga acima de 3 (+45% extra com 6 cargas!). Segurar o botão puxa todos os cristais do chão automaticamente!',
      },
      {
        kind: 'burst',
        name: 'Ao Som da Saudação do Céu Claro',
        text: 'Convoca a Saudação da Rosa Dourada por 12 s: bombardeia os inimigos continuamente com canhões Geo fora de campo e concede a Navia 1 carga de Metralha Cristalina a cada 2,4 s (até 5 cargas grátis por Supremo!).',
      },
      {
        kind: 'a1',
        name: 'Canais de Distribuição Mútua',
        text: 'Por 4 s após usar Cerimônia do Cristal Flamejante, os Ataques Normais, Carregados e Imersivos de Navia ganham infusão Geo e causam +40% de Dano.',
      },
      {
        kind: 'a4',
        name: 'Rede de Assistência Mútua',
        text: 'Para cada membro da equipe de Pyro, Electro, Cryo ou Hydro, o ATQ de Navia aumenta em +20% (máximo de 2 aliados = +40% de ATQ permanente!).',
      },
    ],
    rotation: [
      ['Use o Supremo (Q) de Navia logo no início da rotação', 'O bombardeio de canhões gera até 5 cargas de Metralha e cristais enquanto você prepara o time'],
      ['Rode Xilonen (ou Zhongli) + Furina/Xiangling + Bennett', 'Ativa Ressonância Geo, corta -36% RES Geo, gera cristais e empilha +1.200 ATQ'],
      ['Segure brevemente a Habilidade (E) de Navia colada no alvo e dispare (1º tiro)', 'Absorve os cristais próximos para atingir 6 cargas e acertar todos os 11 projéteis no chefe'],
      ['Execute N3D + N2 (cerca de 4 s de ataques normais com infusão Geo +40%)', 'Coleta novos cristais gerados pelo Supremo para reabastecer 4 a 6 cargas'],
      ['Dispare o 2º tiro de Gunbrella (E) antes do círculo de Bennett acabar', 'Encaixa duas explosões nucleares de escopeta dentro da mesma janela de buffs'],
    ],
    weaponPicks: [
      {
        name: 'Veredito',
        best: true,
        why: 'Machado de assinatura: 674 ATQ Base, +22,1% Taxa Crítica, +20% ATQ e +36% de Dano na Habilidade Elemental ao coletar 2 cristais.',
      },
      {
        name: 'Espinha Dorsal da Serpente',
        why: '+27,6% de Taxa Crítica (crucial para garantir crítico nos tiros únicos da Gunbrella!) e até +50% de Dano total sob escudo.',
      },
      {
        name: 'Mil Sóis Ardentes',
        why: 'Altíssimo ATQ Base (741) com Taxa Crítica, Dano Crítico e ATQ% após usar Habilidade ou Supremo.',
      },
    ],
    artifactPicks: [
      {
        name: 'Sussurro Noturno na Floresta Ecoante',
        best: true,
        why: 'Feito sob medida para Navia: +18% ATQ e +50% de Bônus de Dano Geo por 10 s sempre que estiver sob um escudo de Cristalização.',
      },
      {
        name: 'Caçador das Sombras',
        why: 'Excelente alternativa quando usada junto com Furina: entrega +36% de Taxa Crítica para nunca perder o crítico da Gunbrella e +15% nos Normais imbuídos.',
      },
    ],
    constellations: [
      ['C1 · Regras de Distanciamento de uma Dama', 'Cada carga de Metralha consumida ao disparar a Gunbrella restaura 3 de Energia (até 9) e reduz a recarga do Supremo em 1 s (até -3 s).'],
      ['C2 · A Busca da Presidente pela Vitória', 'Cada carga de Metralha consumida aumenta a Taxa Crítica daquele disparo da Gunbrella em +12% (até +36% de Taxa Crítica!) e chama 1 tiro de artilharia do Supremo no alvo.'],
      ['C3 · Visão Ampla de uma Empresária', 'Nível da Habilidade Elemental Cerimônia do Cristal Flamejante +3 (~18% de dano extra nos tiros de escopeta).'],
      ['C4 · Os Juramentados Nunca Cedem', 'Inimigos atingidos pelo Supremo Ao Som da Saudação do Céu Claro têm a Resistência Geo reduzida em -20% por 8 s.'],
      ['C5 · Negociações Firmes da Negociadora', 'Nível do Supremo Ao Som da Saudação do Céu Claro +3.'],
      ['C6 · A Flexibilidade da Presidente da Spina', 'Ao disparar com mais de 3 cargas de Metralha, cada carga acima de 3 dá +45% de Dano Crítico ao tiro (até +135% de Dano Crítico!) e é devolvida imediatamente após o disparo!'],
    ],
    strengths: [
      'Dano frontload instantâneo com 2 cargas de Habilidade: perfeita contra chefes com janelas curtas de vulnerabilidade',
      'Passiva A4 recompensa equipes mistas (2 Geo + 2 Pyro/Hydro/Electro/Cryo) com +40% de ATQ gratuito',
      'O Supremo carrega Metralha Cristalina fora de campo mesmo contra inimigos com auras difíceis',
    ],
    weaknesses: [
      'Se o disparo da Gunbrella não critar, a perda de DPS naquela carga é perceptível — por isso mire sempre em 80%+ de Taxa Crítica',
    ],
    partners: [
      { slug: 'xilonen', why: 'A melhor parceira Geo de Navia: ativa Ressonância Geo, corta -36% de RES Geo, dá +40% de Dano Geo pelo Pergaminho e cura para Furina.' },
      { slug: 'bennett', why: 'Entrega +1.200 de ATQ plano e ativa 20% da Passiva A4 de Navia.' },
      { slug: 'furina', why: 'Aplica Hydro fora de campo para gerar cristais contínuos e soma +75% de Dano Universal aos tiros da Gunbrella.' },
      { slug: 'xiangling', why: 'Com Bennett, garante Ressonância Pyro (+25% ATQ), +40% da Passiva A4 de Navia e uma chuva de cristais Pyro.' },
    ],
  },
  {
    slug: 'bennett',
    name: 'Bennett',
    epithet: 'Julgamento por Fogo',
    rarity: 4,
    element: 'Pyro',
    weapon: 'Espada',
    role: 'Suporte / Buffer',
    region: 'Mondstadt',
    constellationName: 'Rota Calamitas',
    stats: { hp: 12397, atk: 191, def: 771, ascension: '+26,7% Recarga de Energia' },
    energyCost: 60,
    erTarget: '220–260% (para ter o Supremo pronto em 100% das rotações, mesmo sem pegar partículas)',
    mainStats: {
      sands: 'Recarga de Energia%',
      goblet: 'Vida%',
      circlet: 'Bônus de Cura% (para curar 7.000+ por tick e ajudar Furina)',
      substats: 'Recarga de Energia > Vida% > Taxa Crít.',
    },
    verdict:
      'O lendário suporte 4★ com impacto de Arconte: seu Supremo cria um círculo de 12 s que concede de +1.000 a +1.200+ de ATQ Plano ao personagem em campo, cura em pulsos ultrarrápidos de 1 segundo e gera partículas Pyro a cada 2 s.',
    about:
      'O único membro da Equipe de Aventura de Benny em Mondstadt. Seu buff de ATQ depende exclusivamente do seu ATQ Base (ATQ de nível 90 + ATQ Base da espada equipada; ATQ% de artefatos NÃO entra na conta do buff!).',
    howTo:
      'Equipe a espada com o maior ATQ Base da sua conta (Falcão 674, Cortadora da Neblina 674 ou Espada de Madeira / Beco 565–620), acumule 230%+ de Recarga de Energia com 4 peças de Antigo Ritual Real e use Q → E antes de entrar com o seu DPS ou de soltar o Pyronado de Xiangling (que faz snapshot do buff!).',
    skills: [
      {
        kind: 'normal',
        name: 'Espada da Sorte',
        text: 'Até 5 golpes de espada.',
      },
      {
        kind: 'skill',
        name: 'Sobrecarga de Paixão',
        text: 'Toque curto: golpe Pyro rápido que aplica 2U de Pyro forte e gera 2 a 3 partículas Pyro com recarga de apenas 4 s (ou 2 s dentro do Supremo!).',
      },
      {
        kind: 'burst',
        name: 'Viagem Fantástica',
        text: 'Salta e cria o Campo de Inspiração por 12 s (aplicando Pyro no próprio personagem ativo para limpar debuffs): se a Vida do personagem dentro do círculo for <= 70%, regenera Vida a cada 1 s; se for > 70% (ou em qualquer Vida com C1!), concede um bônus de ATQ Plano igual a até 119% (nv. 13 + C1) do ATQ Base de Bennett!',
      },
      {
        kind: 'a1',
        name: 'Paixão Reacendida',
        text: 'Reduz o tempo de recarga de Sobrecarga de Paixão (E) em 20% (cai de 5 s para 4 s).',
      },
      {
        kind: 'a4',
        name: 'Destemor',
        text: 'Dentro do círculo de Viagem Fantástica, o tempo de recarga de Sobrecarga de Paixão (E) é reduzido em mais 50% (cai para apenas 2 s!) e Bennett não é arremessado para trás pelo nível 2 de carga.',
      },
    ],
    rotation: [
      ['Posicione Bennett logo antes do DPS principal (ou de Xiangling)', 'O buff dura 12 s no círculo + ~2,1 s de persistência após o círculo sumir ou você sair dele'],
      ['Pressione Supremo (Q) seguido de um toque curto na Habilidade (E)', 'Ativa os +1.200 de ATQ + 20% do Ritual Real e gera 2–3 partículas Pyro'],
      ['Se Xiangling estiver no time, troque para ela pegar as partículas no voo e usar o Pyronado (Q)', 'O Pyronado tira uma "foto" (snapshot) do buff de Bennett pelos 14 s inteiros!'],
      ['Entre com o carregador principal (Mavuika, Arlecchino, Navia, Raiden) sobre o polegar no chão', 'Aproveita o pico de ATQ, cura contínua e +15% Dano Pyro da C6'],
      ['Use um segundo toque curto de E (4 s) no fim da rotação se precisar bateriar um aliado Pyro', 'Gera partículas extras em 0,5 s de animação'],
    ],
    weaponPicks: [
      {
        name: 'Falcão',
        best: true,
        why: 'Possui o teto máximo de ATQ Base de espadas do jogo (674 no nv. 90), maximizando o buff de ATQ Plano concedido pelo Supremo.',
      },
      {
        name: 'Espada de Favonius',
        why: 'Embora tenha ATQ Base menor (454), resolve toda a energia da equipe em composições muito famintas por partículas.',
      },
    ],
    artifactPicks: [
      {
        name: 'Antigo Ritual Real',
        best: true,
        why: 'Soma mais +20% de ATQ para todos os membros da equipe por 12 s sempre que Bennett ativa Viagem Fantástica.',
      },
      {
        name: 'Pergaminho do Herói da Cidade de Cinzas',
        why: 'Opção tática (+12% Dano Elemental) apenas quando outro suporte da equipe já estiver usando Antigo Ritual Real.',
      },
    ],
    constellations: [
      ['C1 · Expectativa de Aventura', 'Remove a restrição de 70% de Vida do buff de ATQ (você recebe cura E o buff de ATQ ao mesmo tempo!) e soma mais +20% do ATQ Base de Bennett ao bônus.'],
      ['C2 · Quebra-Desespero', 'Quando a Vida de Bennett cai abaixo de 70%, sua Recarga de Energia aumenta em +30%.'],
      ['C3 · Paixão Ardente', 'Nível da Habilidade Elemental Sobrecarga de Paixão +3.'],
      ['C4 · Otimismo Inesgotável', 'Permite desferir um golpe adicional após o nível 1 de carga da Habilidade.'],
      ['C5 · Alma de Fogo', 'Nível do Supremo Viagem Fantástica +3 (o multiplicador do buff chega ao teto máximo!).'],
      ['C6 · Fogo e Coragem', 'Personagens de Espada, Espadão ou Lança dentro do círculo ganham infusão Pyro, e todos os personagens dentro do círculo recebem +15% de Bônus de Dano Pyro (excelente para Mavuika, Arlecchino e Xiangling!).'],
    ],
    strengths: [
      'O maior buff de ATQ Plano do jogo (+1.100 a +1.350 ATQ com Ritual Real), equivalente a um segundo Relógio e Cálice de ATQ gratuitos',
      'Cura a cada 1 segundo (a frequência mais rápida do jogo) e limpa auras elementais inimigas do seu personagem',
      'A melhor bateria Pyro do jogo (2–3 partículas a cada 2–4 segundos)',
    ],
    weaknesses: [
      'Exige que o personagem ativo permaneça próximo ao círculo no chão ("Circle Impact"), exceto para habilidades que fazem snapshot como o Pyronado de Xiangling',
    ],
    partners: [
      { slug: 'xiangling', why: 'A dupla inseparável: Xiangling faz snapshot do buff de Bennett para os 14 s inteiros do Pyronado e recebe todas as partículas Pyro dele.' },
      { slug: 'mavuika', why: 'Dobra o ATQ de Mavuika para o Corte do Sol Poente e dá +15% de Dano Pyro na C6.' },
      { slug: 'arlecchino', why: 'Multiplica a base de 238% do Contrato de Vida de Arlecchino e ativa Ressonância Pyro.' },
      { slug: 'navia', why: 'Cobre a necessidade de ATQ e de aliado Pyro da Passiva A4 de Navia.' },
    ],
  },
  {
    slug: 'xiangling',
    name: 'Xiangling',
    epithet: 'Iguaria Requintada de Wanmin',
    rarity: 4,
    element: 'Pyro',
    weapon: 'Lança',
    role: 'Sub-DPS Fora de Campo',
    region: 'Liyue',
    constellationName: 'Trulla',
    stats: { hp: 10875, atk: 225, def: 669, ascension: '+96 Proficiência Elemental' },
    energyCost: 80,
    erTarget: '190–225% (com Bennett + Raiden ou Favonius) · 220–250% (apenas com Bennett)',
    mainStats: {
      sands: 'Recarga de Energia% ou Proficiência Elemental / ATQ%',
      goblet: 'Bônus de Dano Pyro%',
      circlet: 'Taxa Crítica ou Dano Crítico',
      substats: 'Recarga de Energia (até meta) > Taxa/Dano Crít. > Proficiência Elemental / ATQ%',
    },
    verdict:
      'Entregue gratuitamente no Piso 3 do Abismo Espiral, Xiangling continua sendo uma das maiores causadoras de dano Pyro em área fora de campo do jogo: seu Pyronado não tem Tempo de Recarga Interno (ICD), vaporizando 100% dos seus giros em todo inimigo que toca!',
    about:
      'Chef do Restaurante Wanmin em Liyue, acompanhada pelo deus do fogão Guoba. Seu Supremo faz snapshot (congela os buffs de ATQ, PE e Crítico no momento da conjuração pelos 14 s inteiros!).',
    howTo:
      'Use o Supremo de Bennett (Q) → toque no E de Bennett → troque imediatamente para Xiangling pegar as partículas Pyro no ar e soltar Guoba (E) + Pyronado (Q) de dentro do círculo. Como o Pyronado faz snapshot, mesmo depois que você sair do círculo de Bennett ou ele expirar, a roda de fogo continuará girando com +1.200 de ATQ até o último segundo!',
    skills: [
      {
        kind: 'normal',
        name: 'Massa Kung Fu',
        text: 'Combo rápido de 5 estocadas de lança.',
      },
      {
        kind: 'skill',
        name: 'Ataque de Guoba',
        text: 'Chama Guoba, que cospe fogo 4 vezes causando dano Pyro em área, gerando 1 partícula Pyro por baforada (4 no total), reduzindo a RES Pyro do inimigo em -15% (C1) e deixando uma pimenta de +10% ATQ (A4).',
      },
      {
        kind: 'burst',
        name: 'Pyronado',
        text: 'Gira a lança 3 vezes e lança um Pyronado que orbita o personagem ativo por 10 s (14 s na C4!). O Pyronado faz snapshot dos atributos de Xiangling ao ser conjurado e não possui ICD de aplicação elemental: cada giro que atinge um inimigo com aura Hydro desencadeia Vaporizar 1,5×!',
      },
      {
        kind: 'a1',
        name: 'Fogo Cruzado',
        text: 'Aumenta o alcance do lança-chamas de Guoba em 20%.',
      },
      {
        kind: 'a4',
        name: 'Cuidado, Está Super Quente!',
        text: 'Quando Guoba desaparece, deixa uma pimenta no chão que concede +10% de ATQ por 10 s a quem a coletar.',
      },
    ],
    rotation: [
      ['Prepare a aura Hydro e os buffs de equipe (Xingqiu/Yelan/Raiden, Kazuha, Bennett Q → E)', 'Garanta que todas as fontes de ATQ e Proficiência estejam ativas antes de conjurar'],
      ['Troque para Xiangling dentro do círculo de Bennett para coletar as partículas Pyro no ar', 'Pegar partículas em campo rende 3× mais Energia do que fora de campo'],
      ['Solte Guoba (E) + Pyronado (Q)', 'Guoba corta -15% de RES Pyro (C1) e o Pyronado tira snapshot de todos os buffs por 14 s'],
      ['Conduza com seu personagem ativo (Raiden, Xingqiu, Navia) perto dos inimigos', 'Girar no sentido anti-horário ao redor de chefes grandes faz o Pyronado acertar ainda mais vezes'],
      ['Se faltar energia no fim da rotação, faça 1 funil extra (Bennett E → troca para Xiangling)', 'Mantém o ciclo de 20 s rodando sem atrasos'],
    ],
    weaponPicks: [
      {
        name: 'A Fisgada',
        best: true,
        why: 'O par lendário de Xiangling (R5 gratuita): +45,9% Recarga de Energia, +32% Dano do Supremo e +12% Taxa Crítica no Pyronado.',
      },
      {
        name: 'Luz do Cortador de Grama',
        why: 'Opção 5★ de luxo: converte os 220%+ de Recarga de Xiangling em até +80% de ATQ e maximiza o bônus do Selo da Insulação.',
      },
      {
        name: 'Lança de Favonius',
        why: 'Excelente em equipes sem Raiden (como com Navia ou em rotações de conforto), garantindo 100% de uptime do Pyronado.',
      },
    ],
    artifactPicks: [
      {
        name: 'Selo da Insulação',
        best: true,
        why: 'Transforma os 200–240% de Recarga de Energia que Xiangling é obrigada a ter em +50% a +60% de Bônus de Dano do Supremo.',
      },
    ],
    constellations: [
      ['C1 · Crocante por Fora, Macio por Dentro', 'Inimigos atingidos pelos ataques de Guoba têm a Resistência Pyro reduzida em -15% por 6 s.'],
      ['C2 · Óleo Encontra Fogo', 'O último golpe do combo normal aplica Implosão, explodindo em 75% do ATQ em Pyro após 2 s.'],
      ['C3 · Bem Passado', 'Nível do Supremo Pyronado +3 (~18% de aumento direto no dano de cada giro!).'],
      ['C4 · Fogo Lento', 'A constelação mais importante de um 4★ no jogo: aumenta a duração do Pyronado em +40% (passa de 10 s para 14 s, um ganho de ~40% de dano total por rotação!).'],
      ['C5 · Guoba Furioso', 'Nível da Habilidade Elemental Ataque de Guoba +3.'],
      ['C6 · Pyronado Condensado', 'Enquanto o Pyronado estiver ativo, todos os membros da equipe ganham +15% de Bônus de Dano Pyro.'],
    ],
    strengths: [
      '100% gratuita no Piso 3 do Abismo e arma 4★ ideal (A Fisgada) também 100% gratuita',
      'Zero ICD no Pyronado: vaporiza todo giro em todos os inimigos atingidos e faz snapshot do buff de Bennett pelos 14 segundos inteiros',
    ],
    weaknesses: [
      'Custo de 80 de Energia e partículas lentas de Guoba tornam Xiangling fortemente dependente de Bennett (ou Raiden/Chevreuse) como bateria',
    ],
    partners: [
      { slug: 'bennett', why: 'Abastece os 80 de Energia do Pyronado e fornece +1.200 de ATQ para o snapshot de 14 segundos.' },
      { slug: 'xingqiu', why: 'Mantém aura Hydro consistente no alvo para cada giro do Pyronado desencadear Vaporizar 1,5×.' },
      { slug: 'raiden', why: 'Devolve ~25 de Energia Plana, dá +24% de Dano de Supremo e habilita Overvape.' },
      { slug: 'kazuha', why: 'Puxa os inimigos para a órbita do Pyronado e permite Duplo Redemoinho Hydro + Pyro.' },
    ],
  },
  {
    slug: 'xingqiu',
    name: 'Xingqiu',
    epithet: 'Galante Juvenil',
    rarity: 4,
    element: 'Hydro',
    weapon: 'Espada',
    role: 'Sub-DPS Fora de Campo',
    region: 'Liyue',
    constellationName: 'Fabulae Textile',
    stats: { hp: 10222, atk: 202, def: 758, ascension: '+24,0% ATQ' },
    energyCost: 80,
    erTarget: '180–210% (com Espada do Sacrifício R3+ ou C6) · 220–240% (Solo Hydro sem C6)',
    mainStats: {
      sands: 'ATQ% (com Espada do Sacrifício/Favonius) ou Recarga de Energia%',
      goblet: 'Bônus de Dano Hydro%',
      circlet: 'Taxa Crítica ou Dano Crítico',
      substats: 'Recarga de Energia (até meta) > Taxa/Dano Crít. > ATQ%',
    },
    verdict:
      'O canivete suíço de Genshin Impact: oferece a maior frequência de aplicação Hydro do jogo fora de campo junto com até ~45% de Redução de Dano Recebido, resistência super-alta a interrupção e uma pequena cura ao fim das Espadas de Chuva.',
    about:
      'Segundo filho da Guilda de Comércio Feiyun e discípulo do Clã Guhua em Liyue. Combina ataque coordenado Hydro massivo com utilidade defensiva raríssima.',
    howTo:
      'Ative o Supremo (Q) seguido da Habilidade (E — duas vezes com Espada do Sacrifício!) e troque para qualquer personagem que use Ataques Normais (Arlecchino, Raiden, Nahida, Hu Tao). Além das espadas que caem do céu a cada N1, as espadas orbitais ao redor do personagem aplicam Hydro por contato físico e impedem que seu DPS seja interrompido!',
    skills: [
      {
        kind: 'normal',
        name: 'Estilo Guhua',
        text: 'Até 5 golpes rápidos de espada.',
      },
      {
        kind: 'skill',
        name: 'Tela de Chuva Fatal',
        text: 'Desfere um chute duplo de água de multiplicador altíssimo (gera 5 partículas Hydro!) e cria o número máximo de Espadas de Chuva orbitando o personagem ativo: elas concedem resistência a interrupção, reduzem o Dano Recebido em até ~42–45% (somando 20% do Dano Hydro de Xingqiu) e aplicam Hydro aos inimigos que encostam no seu personagem.',
      },
      {
        kind: 'burst',
        name: 'Cortador de Chuva Guhua',
        text: 'Inicia a Arco-Íris da Lâmina por 15 s (18 s na C2!): as Espadas de Chuva orbitais não quebram mais ao sofrer dano e cada Ataque Normal do personagem ativo dispara uma saraivada coordenada de 2, 3 ou 5 (na C6) espadas de chuva Hydro (a cada 1 s).',
      },
      {
        kind: 'a1',
        name: 'Segredo da Água',
        text: 'Quando uma Espada de Chuva é quebrada ou seu tempo expira, ela cura o personagem ativo atual em 6% da Vida Máxima de Xingqiu (com 4 espadas na C1 = 24% de cura!).',
      },
      {
        kind: 'a4',
        name: 'Lâminas Entre as Gotas de Chuva',
        text: 'Xingqiu ganha +20% de Bônus de Dano Hydro (que também adiciona +4% de Redução de Dano às Espadas de Chuva!).',
      },
    ],
    rotation: [
      ['Use o Supremo (Q) antes da Habilidade (E) se tiver a C4', 'A C4 multiplica o dano do chute de Tela de Chuva Fatal em 1,5× (multiplicador verdadeiro!) quando o Supremo já está ativo'],
      ['Com Espada do Sacrifício, dê o 2º chute (E) e pegue as 10 partículas Hydro', 'Enche quase toda a barra de 80 de Energia instantaneamente'],
      ['Intercale 1 Ataque Normal (N1) entre as trocas de suporte', 'Assim como Yelan, cada N1 durante a preparação já dispara uma saraivada de espadas e aplica Hydro'],
      ['Mantenha o personagem ativo próximo ao alvo', 'As espadas orbitais aplicam Hydro extra por contato a cada 2,25 s, garantindo que a aura Hydro nunca seja perdida'],
      ['Aproveite a Redução de Dano (~45%) e resistência a interrupção', 'Permite que Arlecchino, Raiden ou Nahida ataquem na cara de chefes sem precisar esquivar de golpes leves'],
    ],
    weaponPicks: [
      {
        name: 'Espada do Sacrifício',
        best: true,
        why: 'O chute duplo da Habilidade acerta 2 vezes, dando 96% de chance (R5) de resetar a recarga e gerar 10 partículas Hydro de uma vez.',
      },
      {
        name: 'Espada de Favonius',
        why: 'Rotação mais rápida (sem precisar esperar o 2º chute do Sacrifício) e gera 3 partículas claras adicionais para a equipe.',
      },
      {
        name: 'Cruzamento de Fleuve Cendre',
        why: 'Opção gratuita de pesca quando Espada do Sacrifício ou Favonius estão com outro personagem.',
      },
    ],
    artifactPicks: [
      {
        name: 'Selo da Insulação',
        best: true,
        why: 'Converte os ~200% de Recarga de Energia em +50% de Bônus de Dano do Supremo para as dezenas de espadas de chuva.',
      },
      {
        name: 'Antigo Ritual Real',
        why: 'Boa alternativa (+20% Dano de Supremo e +20% ATQ para o time) se o time não tiver Bennett.',
      },
    ],
    constellations: [
      ['C1 · O Aroma Remanescente da Chuva', 'Aumenta o número máximo de Espadas de Chuva orbitais de 3 para 4 (mais cura e mais cargas de redução de dano).'],
      ['C2 · Arco-Íris Sob o Céu Azul', 'Aumenta a duração do Supremo de 15 s para 18 s e inimigos atingidos pelas espadas de chuva têm a Resistência Hydro reduzida em -15% por 4 s (excelente com Yelan!).'],
      ['C3 · Tecelão de Versos', 'Nível do Supremo Cortador de Chuva Guhua +3.'],
      ['C4 · Domador de Dragões', 'Enquanto o Supremo estiver ativo, o dano da Habilidade Elemental Tela de Chuva Fatal é multiplicado em 1,5× (multiplica o dano final por 1,5, não é apenas Dano%!).'],
      ['C5 · Abraço da Chuva', 'Nível da Habilidade Elemental Tela de Chuva Fatal +3.'],
      ['C6 · Coleção de Poesia', 'O ciclo de saraivadas muda de 2-3 para 2-3-5 espadas de chuva, e toda onda de 5 espadas restaura 3 de Energia Plana para Xingqiu (reduzindo sua necessidade de Recarga em ~35–40%!).'],
    ],
    strengths: [
      'A maior aplicação de unidades Hydro (1U por saraivada + orbitais) de alvo único do jogo: sustenta Xiangling, Arlecchino e Nahida sozinho',
      '~45% de Redução de Dano Recebido e resistência a interrupção que dobram o valor efetivo de qualquer escudo ou cura',
      'Duração de 18 s (na C2) cobre rotações inteiras com folga',
    ],
    weaknesses: [
      'A Habilidade aplica Hydro brevemente no próprio Xingqiu por 0,3 s ao ser conjurada (cuidado para não ser congelado se usar no exato instante de um golpe Cryo inimigo)',
    ],
    partners: [
      { slug: 'xiangling', why: 'Sustenta a aura Hydro para todos os giros sem ICD do Pyronado.' },
      { slug: 'nahida', why: 'Pilar do Superflorescimento (Nahida + Xingqiu + Kuki Shinobu), gerando o teto de 2 Núcleos Dendro por janela.' },
      { slug: 'yelan', why: 'Corta -15% de RES Hydro para Yelan (C2), ativa Ressonância Hydro e compartilha partículas.' },
      { slug: 'arlecchino', why: 'Sua Redução de Dano de ~45% e resistência a interrupção protegem Arlecchino (que não pode ser curada por aliados) enquanto garantem Vaporizar 1,5×.' },
    ],
  },
  {
    slug: 'fischl',
    name: 'Fischl',
    epithet: 'Princesa do Julgamento!',
    rarity: 4,
    element: 'Electro',
    weapon: 'Arco',
    role: 'Sub-DPS Fora de Campo',
    region: 'Mondstadt',
    constellationName: 'Corvus',
    stats: { hp: 9189, atk: 244, def: 594, ascension: '+24,0% ATQ' },
    energyCost: 60,
    erTarget: '115–130% (100–115% com outro Electro no time)',
    mainStats: {
      sands: 'ATQ% (ou Proficiência Elemental em Intensificar)',
      goblet: 'Bônus de Dano Electro%',
      circlet: 'Taxa Crítica ou Dano Crítico',
      substats: 'Taxa/Dano Crít. > ATQ% / Proficiência Elemental > Recarga de Energia',
    },
    verdict:
      'A rainha de Intensificar (Aggravate) e Sobrecarga: com a Passiva A4 ("Retribuição Trovejante") sem ICD de tempo real, sempre que o personagem ativo desencadeia uma reação Electro perto de Oz, um raio de 80% do ATQ cai no inimigo e aplica Electro e Intensificar novamente!',
    about:
      'Investigadora da Guilda de Aventureiros de Mondstadt e autoproclamada Prinzessin der Verurteilung, inseparável do corvo familiar Ozvaldo Hrafnavins (Oz).',
    howTo:
      'Alterne a cada ~12 segundos entre a Habilidade Elemental (E) e o Supremo (Q): ambos invocam Oz por 10 s (12 s na C6!), garantindo 100% de presença de Oz em campo durante a luta inteira e gerando 6 a 7 partículas Electro por invocação.',
    skills: [
      {
        kind: 'normal',
        name: 'Flecha da Culpa',
        text: 'Até 5 disparos consecutivos com o arco.',
      },
      {
        kind: 'skill',
        name: 'Asas da Vigilância Noturna',
        text: 'Invoca Oz no campo por 10 s (12 s na C6): dispara projéteis Electro continuamente nos inimigos e faz snapshot dos atributos de Fischl no momento da invocação. Pressionar E novamente reposiciona Oz ao seu lado.',
      },
      {
        kind: 'burst',
        name: 'Ilusão Noturna',
        text: 'Fischl assume a forma de Oz por 2 s para voar em alta velocidade atingindo inimigos com Electro e, ao terminar, deixa Oz invocado em campo pelos 10–12 s completos (servindo como uma 2ª carga da Habilidade Elemental!).',
      },
      {
        kind: 'a1',
        name: 'Corvo Devorador de Estrelas',
        text: 'Se Fischl acertar Oz com um Disparo com Mira totalmente carregado, Oz lança uma retribuição em área de 152,7% do dano da flecha.',
      },
      {
        kind: 'a4',
        name: 'Julgamento do Trovão Desfeito',
        text: 'O motor da personagem: se o seu personagem ativo em campo desencadear uma reação relacionada a Electro (Intensificar, Eletricamente Carregado, Sobrecarga, Redemoinho Electro, Cristalização Electro) enquanto Oz estiver em campo, o inimigo é atingido pela Retribuição Trovejante (80% do ATQ de Fischl em Dano Electro sem ICD, que desencadeia Intensificar em todo disparo!).',
      },
    ],
    rotation: [
      ['Na 1ª rotação, invoque Oz com a Habilidade Elemental (E)', 'Leva apenas 0,5 s de campo e Oz já começa a gerar partículas Electro'],
      ['Aplique Dendro (Nahida) para Intensificar ou Pyro (Chevreuse/Arlecchino) para Sobrecarga', 'Prepara o gatilho para a Passiva A4 de Fischl'],
      ['Ataque com um carregador rápido em campo (Clorinde, Raiden, Arlecchino, Nahida)', 'Cada reação Electro do personagem ativo faz Oz derrubar um raio extra da Passiva A4 (e um tiro coordenado da C6)'],
      ['Na 2ª rotação (ou após 12 s), use o Supremo (Q) e troque assim que Fischl voltar à forma humana', 'Renova Oz por mais 12 s enquanto a Habilidade (E) termina sua recarga'],
      ['Continue alternando E na rotação ímpar e Q na rotação par', 'Mantém Oz 100% do tempo em campo na luta inteira'],
    ],
    weaponPicks: [
      {
        name: 'Aqua Simulacra',
        best: true,
        why: '+88,2% Dano Crítico e +20% de Dano que funciona fora de campo para todos os tiros de Oz e raios da Passiva A4.',
      },
      {
        name: 'Último Acorde',
        why: 'O melhor arco 4★ para Fischl em Intensificar: +165 de Proficiência Elemental e até +48% de Dano da Habilidade Elemental (R5).',
      },
    ],
    artifactPicks: [
      {
        name: 'Trupe Dourada',
        best: true,
        why: 'Todo o dano de Oz (tanto invocado pelo E quanto pelo Q, além da Passiva A4 e da C6!) conta como Dano de Habilidade Elemental e recebe os +70% da Trupe Dourada.',
      },
    ],
    constellations: [
      ['C1 · Olho do Corvo Profundo', 'Mesmo quando Oz não está em campo, ele auxilia Fischl com orbes de 22% do ATQ nos Ataques Normais dela.'],
      ['C2 · Devoradora de Todos os Pecados', 'Usar a Habilidade Elemental Asas da Vigilância Noturna causa +200% do ATQ adicional na invocação e aumenta a área em 50%.'],
      ['C3 · Asas do Abismo Negro', 'Nível da Habilidade Elemental Asas da Vigilância Noturna +3 (aumenta o multiplicador de todos os tiros de Oz!).'],
      ['C4 · Fantasia da Princesa', 'Usar o Supremo Ilusão Noturna causa 222% do ATQ em Dano Electro ao redor e cura Fischl em 20% da Vida ao terminar.'],
      ['C5 · Apocalipse da Noite', 'Nível do Supremo Ilusão Noturna +3.'],
      ['C6 · Corvo da Noite Eterna', 'Estende a duração de Oz em +2 s (12 s no total) e faz Oz disparar um ataque coordenado de 30% do ATQ em Dano Electro junto com todo Ataque Normal do seu personagem ativo!'],
    ],
    strengths: [
      'A Passiva A4 não tem Tempo de Recarga Interno (ICD), podendo disparar dezenas de Intensificar por rotação',
      '100% de presença fora de campo alternando E e Q, com a maior geração contínua de partículas Electro do jogo',
      'Foco cirúrgico em alvo único (Oz não rouba Núcleos Dendro no chão a menos que o inimigo esteja exatamente em cima da semente)',
    ],
    weaknesses: [
      'Alcance estrito a alvo único (excelente contra chefes, mas exige agrupamento de Kazuha em salas com muitos inimigos)',
    ],
    partners: [
      { slug: 'nahida', why: 'Mantém a aura Acelerado (Quicken) 100% ativa e entrega até +250 de PE para multiplicar cada Intensificar da Passiva A4 de Oz.' },
      { slug: 'chevreuse', why: 'Com os tiros constantes de Oz e da C6, mantém os -40% de RES Pyro/Electro de Chevreuse ativos o tempo todo.' },
      { slug: 'arlecchino', why: 'Parceira Electro ideal na equipe Arlecchino + Fischl + Chevreuse + Bennett.' },
      { slug: 'kazuha', why: 'Cada Redemoinho Electro de Kazuha em campo dispara um raio da Passiva A4 de Fischl em cada inimigo agrupado.' },
    ],
  },
  {
    slug: 'kuki-shinobu',
    name: 'Kuki Shinobu',
    epithet: 'Solucionadora de Todos os Problemas',
    rarity: 4,
    element: 'Electro',
    weapon: 'Espada',
    role: 'Híbrido / Habilitador',
    region: 'Inazuma',
    constellationName: 'Tribulatio Demptio',
    stats: { hp: 12289, atk: 212, def: 751, ascension: '+24,0% Vida' },
    energyCost: 60,
    erTarget: '100–120% (o Supremo é opcional em Superflorescimento)',
    mainStats: {
      sands: 'Proficiência Elemental',
      goblet: 'Proficiência Elemental',
      circlet: 'Proficiência Elemental',
      substats: 'Proficiência Elemental (buscar 900–1.050 PE!) > Vida% > Vida Plana',
    },
    verdict:
      'O melhor gatilho de Superflorescimento (Hyperbloom) de Genshin Impact: seu Anel Santificador pulsa em área ao redor do seu personagem ativo a cada 1,5 s, detonando todos os Núcleos Dendro no chão para 30.000–38.000+ de dano por semente enquanto cura o personagem em campo ao mesmo tempo!',
    about:
      'Vice-líder da Gangue Arataki em Inazuma. Com a chegada do elemento Dendro e sua Passiva A4 (que converte Proficiência Elemental em Cura e Dano), consolidou Cura e Dano Principal de Superflorescimento em um único slot.',
    howTo:
      'Suba Kuki Shinobu obrigatoriamente para o **Nível 90** (subir do 80 para o 90 aumenta o dano base do Superflorescimento em +34%!), equipe 3 peças principais de Proficiência Elemental + Espinho de Ferro e apenas pressione a Habilidade Elemental (E) a cada 12–15 segundos depois que Nahida e Xingqiu/Yelan criarem Núcleos Dendro.',
    skills: [
      {
        kind: 'normal',
        name: 'Lâmina Secreta de Shinobu',
        text: 'Até 4 golpes rápidos de espada.',
      },
      {
        kind: 'skill',
        name: 'Anel Santificador',
        text: 'Consome 30% da Vida atual (nunca baixa de 20% da Vida Máx.) para criar o Anel de Grama Santificada que segue o personagem ativo por 12 s (15 s na C2, igualando a recarga de 15 s!). A cada 1,5 s, o Anel pulsa causando dano Electro em área ao redor (detonando qualquer Núcleo Dendro próximo em Superflorescimento!) e curando o personagem ativo.',
      },
      {
        kind: 'burst',
        name: 'Rito Gyoei Narukami Kariyama',
        text: 'Cria uma barreira Electro à frente que golpeia rapidamente por 2 s (3,5 s se a Vida de Kuki estiver <= 50%), excelente para quebrar escudos elementais.',
      },
      {
        kind: 'a1',
        name: 'Desejo de Libertação',
        text: 'Quando a Vida de Kuki Shinobu não excede 50%, seu Bônus de Cura aumenta em +15%.',
      },
      {
        kind: 'a4',
        name: 'Repouso do Coração',
        text: 'A cura do Anel Santificador é aumentada em 75% da Proficiência Elemental de Kuki Shinobu, e o dano do Anel é aumentado em 25% da Proficiência Elemental (permitindo montar 100% Proficiência Elemental sem perder cura!).',
      },
    ],
    rotation: [
      ['Gere os primeiros Núcleos Dendro com Nahida (E + Q) e Xingqiu/Yelan (Q + E)', 'Deixa o chão coberto de sementes antes de Kuki entrar'],
      ['Pressione a Habilidade Elemental (E) de Kuki Shinobu', 'O impacto inicial e o 1º pulso a cada 1,5 s transformam as sementes em mísseis teleguiados de Superflorescimento'],
      ['Troque imediatamente para o motorista em campo (Nahida ou Alhaitham)', 'Como Kuki sacrifica 30% da própria Vida, tirá-la de campo rápido evita que ela leve um golpe fatal'],
      ['Mantenha o personagem ativo a curta/média distância dos Núcleos Dendro', 'O Anel pulsa ao redor do seu personagem ativo a cada 1,5 s, curando-o e detonando até 2 sementes por alvo'],
      ['Renove o Anel a cada 12–15 s (100% de cobertura a partir da C2)', 'Zero necessidade de usar o Supremo ou acumular Recarga de Energia'],
    ],
    weaponPicks: [
      {
        name: 'Juramento pela Liberdade',
        best: true,
        why: '+198 de Proficiência Elemental (o maior valor em espadas) e ainda ativa +20% de ATQ e +16% de Dano Normal/Carregado para a equipe.',
      },
      {
        name: 'Espinho de Ferro',
        why: 'Forjável 100% gratuita na forja de Mondstadt: entrega +165 de Proficiência Elemental já no R1 (não precisa nem refinar para Superflorescimento!).',
      },
    ],
    artifactPicks: [
      {
        name: 'Flor do Paraíso Perdido',
        best: true,
        why: 'O teto máximo de Superflorescimento: +80 de PE e até +80% de bônus de dano direto na fórmula das sementes.',
      },
      {
        name: 'Sonhos Dourados',
        why: 'Apenas ~4–5% atrás da Flor do Paraíso Perdido (+230 de PE total em equipes com 3 elementos diferentes) e fica no mesmo domínio de Memórias da Floresta de Nahida!',
      },
    ],
    constellations: [
      ['C1 · Para Enclausurar a Compaixão', 'A área do Supremo Rito Gyoei Narukami Kariyama aumenta em 50%.'],
      ['C2 · Para Renunciar à Sorte', 'Aumenta a duração do Anel Santificador em +3 s (sobe de 12 s para 15 s, atingindo 100% de presença com os 15 s de recarga!).'],
      ['C3 · Para Sequestrar a Dor', 'Nível da Habilidade Elemental Anel Santificador +3 (mais cura a cada 1,5 s).'],
      ['C4 · Para Cortar a Sabedoria', 'Quando o personagem ativo protegido pelo Anel acerta um Ataque Normal/Carregado/Imersivo, uma Marca de Grama do Trovão cai no inimigo causando 9,7% da Vida Máx. de Kuki em Dano Electro a cada 5 s.'],
      ['C5 · Para Provocar as Cortesias', 'Nível do Supremo Rito Gyoei Narukami Kariyama +3.'],
      ['C6 · Para Afastar a Fraqueza', 'Ao sofrer dano letal, Kuki sobrevive com 1 de Vida (a cada 60 s); quando sua Vida cai abaixo de 25%, ela ganha +150 de Proficiência Elemental por 15 s!'],
    ],
    strengths: [
      'A build mais barata e de maior piso de dano do jogo: precisa apenas de Nível 90 e 3 artefatos principais de Proficiência Elemental (zero Crítico, zero Recarga, zero Talentos obrigatórios!)',
      'Consolida o gatilho de Superflorescimento e a curandeira da equipe na mesma personagem',
      'O Anel acompanha o seu personagem ativo, nunca ficando preso num ponto fixo do mapa',
    ],
    weaknesses: [
      'Após várias rotações drenando 30% da própria Vida no E, Kuki fica com ~20–30% de Vida fora de campo — troque rápido após apertar o E (ou deixe-a pegar 1 pulso do próprio anel)',
    ],
    partners: [
      { slug: 'nahida', why: 'Garante 1,5U de Dendro em até 8 inimigos, -30% de RES Dendro (Memórias da Floresta) e até +250 de PE extra para Kuki quando em campo.' },
      { slug: 'xingqiu', why: 'Produz Núcleos Dendro sem parar e protege o personagem ativo com ~45% de Redução de Dano.' },
      { slug: 'yelan', why: 'Completa o quarteto Double Hydro Hyperbloom (Nahida + Xingqiu + Yelan + Kuki) para derreter qualquer chefe do Abismo.' },
    ],
  },
  {
    slug: 'chevreuse',
    name: 'Chevreuse',
    epithet: 'Executora da Lei',
    rarity: 4,
    element: 'Pyro',
    weapon: 'Lança',
    role: 'Suporte / Buffer',
    region: 'Fontaine',
    constellationName: 'Sclopetum Ensiferum',
    stats: { hp: 11962, atk: 193, def: 605, ascension: '+24,0% Vida' },
    energyCost: 60,
    erTarget: '110–130% (seu kit principal nem exige usar o Supremo toda rotação)',
    mainStats: {
      sands: 'Vida%',
      goblet: 'Vida%',
      circlet: 'Vida% ou Bônus de Cura% (até atingir 40.000 de Vida Máxima!)',
      substats: 'Vida% (até 40.000 Vida) > Taxa Crít. (se usar Lança de Favonius) > Recarga de Energia',
    },
    verdict:
      'Transformou Sobrecarga em um dos melhores arquétipos de Teyvat: quando a equipe contém apenas personagens Pyro e Electro, Chevreuse corta automaticamente -40% da Resistência Pyro e Electro dos inimigos (como um Sombra Verde sem expirar!), concede até +40% de ATQ por 30 s, cura e na C6 dá mais +60% de Bônus de Dano Pyro e Electro!',
    about:
      'Capitã da Patrulha Especial de Segurança e Vigilância de Fontaine. Com seu mosquete, recompensa equipes estritamente formadas por membros Pyro e Electro.',
    howTo:
      'Monte uma equipe exclusivamente com personagens **Pyro e Electro** (ao menos 1 de cada) e alcance **40.000 de Vida Máxima** em Chevreuse. Após qualquer reação de Sobrecarga ocorrer, **segure a Habilidade Elemental (E)** para disparar o Cartucho Sobrecarregado: isso concede +40% de ATQ a todos os aliados Pyro e Electro por 30 segundos inteiros e inicia 12 s de cura contínua!',
    skills: [
      {
        kind: 'normal',
        name: 'Baioneta de Guarda Modificada',
        text: 'Até 4 estocadas de lança e baioneta.',
      },
      {
        kind: 'skill',
        name: 'Disparo de Interceptação Rápida',
        text: 'Quando qualquer aliado próximo desencadeia uma reação de Sobrecarga, Chevreuse ganha 1 Cartucho Sobrecarregado. Segurar a Habilidade (E) mira e dispara o Cartucho Sobrecarregado, causando dano Pyro maior, ativando o buff de até +40% de ATQ da Passiva A4 por 30 s e curando continuamente o personagem ativo por 12 s com base na Vida Máxima de Chevreuse.',
      },
      {
        kind: 'burst',
        name: 'Granada de Anel Explosivo',
        text: 'Dispara uma granada explosiva que se divide em várias bombas secundárias, puxando inimigos leves para o centro e aplicando Pyro múltiplas vezes.',
      },
      {
        kind: 'a1',
        name: 'Tática Coordenada de Vanguarda',
        text: 'Quando a equipe é composta apenas por personagens Pyro e Electro (com pelo menos 1 Pyro e 1 Electro): sempre que qualquer personagem desencadeia uma reação de Sobrecarga, a Resistência Pyro e a Resistência Electro do inimigo atingido são reduzidas em -40% por 6 s (renova automaticamente mesmo com Chevreuse fora de campo!).',
      },
      {
        kind: 'a4',
        name: 'Coordenação Vertical de Força',
        text: 'Após Chevreuse disparar um Cartucho Sobrecarregado ao segurar a Habilidade (E), todos os personagens Pyro e Electro da equipe ganham +1% de ATQ para cada 1.000 de Vida Máxima de Chevreuse por 30 s (máximo de +40% de ATQ com 40.000 de Vida!).',
      },
    ],
    rotation: [
      ['Acione 1 Sobrecarga inicial (ex.: Fischl E ou Raiden E + Q de Chevreuse)', 'Gera imediatamente o ícone de Cartucho Sobrecarregado ao lado de Chevreuse'],
      ['Segure a Habilidade Elemental (E) de Chevreuse e dispare o mosquete', 'Concede +40% de ATQ por 30 segundos para todo o time, inicia 12 s de cura e gera 4 partículas Pyro'],
      ['Mantenha aplicação Electro fora de campo (Fischl ou Raiden) ativa durante a luta', 'Toda Sobrecarga renova automaticamente os -40% de RES Pyro e Electro da Passiva A1'],
      ['Entre com o seu carregador principal (Arlecchino, Mavuika, Raiden ou Clorinde)', 'Aproveita -40% de RES, +40% de ATQ, Ressonância Pyro (+25% ATQ) e +60% Dano na C6'],
      ['Não inclua nenhum personagem Anemo, Hydro, Geo, Cryo ou Dendro no quarteto!', 'Qualquer elemento fora de Pyro e Electro desativa a redução de -40% de RES da Passiva A1'],
    ],
    weaponPicks: [
      {
        name: 'Lança de Favonius',
        best: true,
        why: 'Gera 3 partículas claras além das 4 partículas Pyro do disparo de mosquete, abastecendo Raiden ou Xiangling com facilidade.',
      },
      {
        name: 'Luz do Cortador de Grama',
        why: 'Opção para build sub-DPS de Supremo caso seus artefatos já garantam os 40.000 de Vida.',
      },
    ],
    artifactPicks: [
      {
        name: 'Antigo Ritual Real',
        best: true,
        why: 'Se Bennett não estiver na equipe (ou usar outro set), entrega mais +20% de ATQ em cima dos +40% da Passiva A4.',
      },
      {
        name: 'Pergaminho do Herói da Cidade de Cinzas',
        why: 'Concede +12% de Bônus de Dano Pyro e Electro para toda a equipe ao desencadear Sobrecarga (use quando Bennett já estiver com Antigo Ritual Real!).',
      },
    ],
    constellations: [
      ['C1 · Determinação da Frente Estável', 'Quando o personagem ativo em campo desencadeia Sobrecarga, ele recupera 6 de Energia Elemental a cada 10 s.'],
      ['C2 · Explosão de Franco-Atirador', 'Disparar ao segurar o E deixa 2 explosões em cadeia de 120% do ATQ no local do impacto.'],
      ['C3 · Técnica de Recarga Praticada', 'Nível da Habilidade Elemental Disparo de Interceptação Rápida +3 (mais cura contínua).'],
      ['C4 · Segredo do Disparo Rápido', 'Após usar o Supremo Granada de Anel Explosivo, segurar a Habilidade Elemental (E) não entra em recarga por até 2 disparos extras seguidos!'],
      ['C5 · Poder de Fogo Aprimorado', 'Nível do Supremo Granada de Anel Explosivo +3.'],
      ['C6 · Em Busca de Acabar com o Mal', 'Após 12 s de cura do E, cura toda a equipe em 10% da Vida Máx.; e cada tick de cura recebido por um personagem concede +20% de Bônus de Dano Pyro e Electro por 8 s (máx. 3 acúmulos = +60% de Dano Pyro e Electro!).'],
    ],
    strengths: [
      'A redução de -40% de RES Pyro e Electro renova sozinha com Chevreuse fora de campo sempre que ocorre Sobrecarga (nunca expira no meio do combo do DPS!)',
      'Libera Kazuha, Xilonen, Furina e Citlali para a segunda equipe do Abismo Espiral sem perda de desempenho',
      'Buff de +40% de ATQ dura 30 segundos inteiros a partir de um único tiro segurado no E',
    ],
    weaknesses: [
      'A Passiva A1 (-40% de RES) desliga completamente se houver sequer 1 personagem que não seja Pyro ou Electro na equipe',
    ],
    partners: [
      { slug: 'varesa', why: 'O melhor núcleo de Ataque Imersivo Electro: Varesa + Iansan + Chevreuse + Mavuika somam -40% RES e mais de +1.800 de ATQ!' },
      { slug: 'arlecchino', why: 'Habilita uma das melhores equipes de Arlecchino (Arlecchino + Fischl + Chevreuse + Bennett) com zero dependência de reações amplificadoras.' },
      { slug: 'clorinde', why: 'Os disparos rápidos da Patrulha Noturna de Clorinde mantêm Sobrecarga e os -40% de RES ativos em 100% da luta.' },
      { slug: 'raiden', why: 'Mantém Sobrecarga ativa a cada 0,9 s com o Olho de Raiden e multiplica o corte Musou no Hitotachi.' },
      { slug: 'fischl', why: 'Os tiros contínuos de Oz e da Passiva A4 garantem 100% de cobertura dos -40% de RES em todos os alvos.' },
      { slug: 'bennett', why: 'Soma Ressonância Pyro (+25% ATQ), +1.200 ATQ Plano e os +40% de ATQ de Chevreuse.' },
    ],
  },
  {
    slug: 'columbina',
    name: 'Columbina',
    epithet: 'Retorno da Lua Nova',
    rarity: 5,
    element: 'Hydro',
    weapon: 'Catalisador',
    role: 'Sub-DPS Fora de Campo',
    region: 'Snezhnaya',
    constellationName: 'Columbina Hyposelenia',
    stats: { hp: 14695, atk: 96, def: 515, ascension: '+19,2% Taxa Crítica' },
    energyCost: 60,
    erTarget: '150–175% (Solo Hydro) · 125–145% (com Cortinas Noturnas ou Duplo Hydro)',
    mainStats: {
      sands: 'Vida% ou Recarga de Energia%',
      goblet: 'Vida% (escala 100% com Vida e Presságio Lunar!)',
      circlet: 'Dano Crítico ou Taxa Crítica',
      substats: 'Recarga de Energia (até meta) > Taxa/Dano Crít. > Vida% > Proficiência Elemental',
    },
    verdict:
      'A espinha dorsal de absolutamente todas as equipes de Reações Lunares (Nod-Krai): eleva o Presságio Lunar para Reluzir Cheio, aplica Hydro contínuo em área fora de campo escalando 100% com Vida Máxima e multiplica o dano crítico de Carga Lunar, Florescimento Lunar e Cristalização Lunar.',
    about:
      'Donzela da Lua do Saguão da Lua Prateada em Nod-Krai. Seu ATQ Base propositalmente baixíssimo (96 no nv. 90) compensa um escalamento massivo por Vida Máxima e Presságio Lunar.',
    howTo:
      'Invoque **Maré Eterna (E)** e **Melancolia Sob o Luar (Q)** no início da rotação e saia de campo: Columbina mantém aplicação Hydro constante, eleva o nível de Presságio Lunar da equipe (destravando os bônus máximos de `Noite da Revelação do Céu` e `Serenata da Lua de Seda`) e amplifica todas as Reações Lunares do seu carregador (Flins, Nefer ou Zibai).',
    skills: [
      {
        kind: 'normal',
        name: 'Cascata do Orvalho do Luar',
        text: 'Dispara até 3 ondas de orvalho Hydro; com Presságio Lunar ativo, seu Ataque Carregado especial consome Orvalho Lunar sem gastar Stamina.',
      },
      {
        kind: 'skill',
        name: 'Maré Eterna',
        text: 'Cria um campo gravitacional de maré lunar que acompanha o personagem ativo fora de campo, aplicando Hydro em área continuamente e acumulando Gravidade Lunar sempre que aliados desencadeiam Reações Lunares para disparar ondas extras baseadas na Vida Máxima.',
      },
      {
        kind: 'burst',
        name: 'Melancolia Sob o Luar',
        text: 'Transforma o campo de batalha em um Domínio Lunar por 18 s: aumenta drasticamente o Bônus de Dano de todas as Reações Lunares (Carga Lunar, Florescimento Lunar e Cristalização Lunar) de todos os membros da equipe.',
      },
      {
        kind: 'a1',
        name: 'Mania Lunar',
        text: 'Sempre que a Maré Eterna desencadeia interferência gravitacional lunar, Columbina ganha Taxa Crítica adicional acumulável (até +15% Taxa Crítica gratuita em combate!).',
      },
      {
        kind: 'a4',
        name: 'Regras Próprias da Lua Nova',
        text: 'Para cada 1.000 pontos de Vida Máxima de Columbina, aumenta o dano base das Reações Lunares desencadeadas pela equipe (teto máximo em 35.000 de Vida Máxima!), além de converter reações Hydro tradicionais nas variantes Lunares.',
      },
    ],
    rotation: [
      ['Abra com Ineffa E (escudo + robô Electro) para preparar a nuvem elétrica', 'Garante proteção e já ativa o 1º nível de Presságio Lunar'],
      ['Entre com Columbina e use Maré Eterna (E) + Melancolia Sob o Luar (Q)', 'Planta Hydro contínuo em área, sobe o Presságio para Reluzir Cheio e ativa +120 PE da Serenata'],
      ['Aplique redução de Resistência com Kazuha ou Xilonen', 'Corta -36% a -40% de RES Electro e Hydro antes da janela principal'],
      ['Entre com Flins para descarregar Carga Lunar crítica sob o Domínio Lunar', 'Todos os raios de Carga Lunar escalam com os buffs somados de Columbina e Ineffa'],
      ['Renove E + Q a cada 18–20 s sem precisar ficar em campo', 'ATQ% é 100% inútil em Columbina — invista apenas em Vida%, Crítico e Recarga!'],
    ],
    weaponPicks: [
      {
        name: 'Cortinas Noturnas',
        best: true,
        why: 'Assinatura absoluta: +88,2% Dano Crítico, até +24% Vida Máx., +60% Dano Crítico nas Reações Lunares e 14 de Energia regenerada fora de campo!',
      },
      {
        name: 'Protótipo Âmbar',
        why: 'Melhor opção 100% gratuita (R5): entrega +41,3% Vida para bater os 35.000 de Vida, devolve 18 de Energia e cura toda a equipe.',
      },
      {
        name: 'Sinfonia dos Indolentes',
        why: 'Opção 4★ agressiva pelo substat de +55,1% Dano Crítico (embora a nota de ATQ da passiva seja desperdiçada).',
      },
    ],
    artifactPicks: [
      {
        name: 'Serenata da Lua de Seda',
        best: true,
        why: 'Melhor conjunto de suporte lunar: +20% Recarga de Energia, +120 de Proficiência Elemental para o time todo fora de campo e +10% Dano de Reações Lunares.',
      },
      {
        name: 'Noite da Revelação do Céu',
        why: 'Usado apenas quando Columbina assume papel de motorista (driver) em campo para aproveitar os +30% de Taxa Crítica.',
      },
    ],
    constellations: [
      ['C1 · Resplendor Sobre Flores e Picos', 'Usar Maré Eterna aciona imediatamente um pulso gravitacional lunar extra, gera Energia e concede escudo/conforto adicional ao personagem ativo.'],
      ['C2 · Esplendor Acompanhado', 'Acelera o acúmulo gravitacional em +34%, aumenta a Vida Máxima de Columbina em +40% e concede buff direto de ATQ/PE/DEF ao personagem ativo conforme a Reação Lunar dominante!'],
      ['C3 · Brilho Onírico Sobre Águas Tranquilas', 'Nível da Habilidade Elemental Maré Eterna +3.'],
      ['C4 · Picos Entre Névoas Florais', 'Restaura Energia extra para Columbina e multiplica ainda mais o pulso gravitacional de Reação Lunar.'],
      ['C5 · Silêncio de uma Canção Solitária', 'Nível do Supremo Melancolia Sob o Luar +3.'],
      ['C6 · Atravessando a Escuridão com o Luar', 'Dentro do Domínio Lunar, todos os membros da equipe ganham +80% de Dano Crítico correspondente aos elementos envolvidos nas Reações Lunares!'],
    ],
    strengths: [
      'Habilita e eleva todas as três famílias de Reações Lunares (Carga Lunar, Florescimento Lunar e Cristalização Lunar) sozinha',
      'Escala 100% com Vida Máxima (35.000+ PV), tornando-a extremamente resistente e fácil de equipar com Protótipo Âmbar',
    ],
    weaknesses: [
      'Seu ATQ Base é 96 (o menor do jogo): qualquer buff de ATQ% ou Bennett tem zero valor para o dano pessoal dela',
    ],
    partners: [
      { slug: 'flins', why: 'O par número 1 de Nod-Krai: Columbina garante Reluzir Cheio, Hydro contínuo e amplificação massiva para a Carga Lunar de Flins.' },
      { slug: 'ineffa', why: 'Fecha o núcleo triplo de Carga Lunar com escudo Electro, 100% de presença fora de campo e bônus cumulativos.' },
      { slug: 'nahida', why: 'Combina +250 PE e aplicação Dendro intensa para composições híbridas de Florescimento Lunar e Superflorescimento.' },
      { slug: 'xilonen', why: 'Corta -36% de RES Hydro/Electro e cura a equipe sem atrapalhar as nuvens de Carga Lunar.' },
    ],
  },
  {
    slug: 'skirk',
    name: 'Skirk',
    epithet: 'Astro do Vazio',
    rarity: 5,
    element: 'Cryo',
    weapon: 'Espada',
    role: 'DPS em Campo',
    region: 'Snezhnaya',
    constellationName: 'Crystallina',
    stats: { hp: 12417, atk: 359, def: 806, ascension: '+38,4% Dano Crítico' },
    energyCost: 0,
    erTarget: '0% (não usa Energia Elemental — usa Subtileza da Serpente!)',
    mainStats: {
      sands: 'ATQ%',
      goblet: 'Bônus de Dano Cryo% (ou ATQ% com Furina)',
      circlet: 'Taxa Crítica ou Dano Crítico',
      substats: 'Taxa/Dano Crít. > ATQ% (Recarga e PE têm valor zero!)',
    },
    verdict:
      'A mestra abissal que colocou o Congelamento de volta no topo absoluto do meta: possui **0 de Energia Elemental** (começa o Confronto Estígio já pronta!), absorve Fendas do Vazio criadas por reações Hydro+Cryo e ganha multiplicadores independentes de até 170% quando a equipe inteira é Hydro e Cryo.',
    about:
      'A enigmática espadachim solitária que treinou Tartaglia no Abismo. Em combate, canaliza o Poder das Sete Transmutações através da barra especial de Subtileza da Serpente.',
    howTo:
      'Monte uma equipe **100% Hydro e Cryo** (Skirk + Escoffier + Furina + Yelan/Citlali) com pelo menos 1 Hydro e 1 Cryo para destravar +1 nível de Habilidade para o time todo e o multiplicador máximo de **170%** da Passiva A4! Escolha entre dois estilos: **Combo de Ataques Normais** (toque no E para entrar em Lampejo das Sete Fases e corte continuamente absorvendo Fendas do Vazio com Supremo especial gratuito) ou **Nuke de Supremo** (segure o E para encher Subtileza da Serpente e detone Arte Apodrecida: Obliteração).',
    skills: [
      {
        kind: 'normal',
        name: 'Devastação: Destruição',
        text: 'Até 5 cortes ágeis de espada. No modo Lampejo das Sete Fases, converte todos os golpes em Dano Cryo puro com alcance ampliado e resistência a interrupção aumentada.',
      },
      {
        kind: 'skill',
        name: 'Devastação: Lampejo',
        text: 'Ganha 45 pontos de Subtileza da Serpente: tocar ativa **Lampejo das Sete Fases** (modo de Ataques Normais Cryo contínuos); segurar avança rapidamente pelo campo absorvendo Fendas do Vazio para preparar uma explosão imediata de Supremo!',
      },
      {
        kind: 'burst',
        name: 'Arte Apodrecida: Obliteração',
        text: 'Não usa Energia Elemental! Fora do modo E, consome 50+ de Subtileza da Serpente para desferir uma rajada devastadora de cortes espaciais Cryo; dentro do modo E, vira **Arte Apodrecida: Extinção** (custo 0!), absorvendo Fendas do Vazio próximas para amplificar seus Ataques Normais!',
      },
      {
        kind: 'a1',
        name: 'Razão Além da Razão',
        text: 'Quando aliados desencadeiam Congelamento, Supercondutor, Redemoinho Cryo ou Cristalização Cryo contra inimigos (mesmo chefes imunes a congelar!), surge uma **Fenda do Vazio** (máx. 3). Absorver Fendas concede +8 de Subtileza da Serpente cada.',
      },
      {
        kind: 'a4',
        name: 'Retorno à Desolação',
        text: 'Cada ataque Hydro ou Cryo de outros aliados Hydro/Cryo concede 1 acúmulo de Travessia da Morte a Skirk (máx. 3), multiplicando diretamente seus Ataques Normais em **110% / 120% / 170%** e seu Supremo em **105% / 115% / 160%**! Além disso, se todo o time for Hydro e Cryo, todos ganham **+1 nível na Habilidade Elemental**!',
      },
    ],
    rotation: [
      ['Ative Furina E + Q e Yelan E + Q (ou Citlali E + Q)', 'Planta aplicação Hydro contínua para gerar Fendas do Vazio e acumular Fanfarra'],
      ['Entre com Escoffier E + Q imediatamente antes de Skirk', 'Cura toda a equipe (enchendo a Fanfarra!) e corta -55% de RES Hydro e Cryo automaticamente'],
      ['Toque no E de Skirk (Devastação: Lampejo) para entrar em Lampejo das Sete Fases', 'Ganha 45 de Subtileza da Serpente e infusão Cryo com multiplicador de 1,70× da Passiva A4'],
      ['Use o Supremo especial gratuito (Extinção) + Ataques Carregados para puxar as 3 Fendas do Vazio', 'Estende a duração da postura Cryo e multiplica os 10 próximos Ataques Normais'],
      ['Em janelas curtas de chefe, segure E → Supremo Obliteração para explodir todo o dano em 2 s', 'Ideal para finalizar ondas ou abrir rotações duplas no Confronto Estígio!'],
    ],
    weaponPicks: [
      {
        name: 'Azul Brilhante',
        best: true,
        why: 'Assinatura sob medida: como Skirk tem permanentemente 0 de Energia Elemental, recebe +48% de ATQ e +40% de Dano Crítico em 100% do tempo!',
      },
      {
        name: 'Esplendor das Águas Silenciosas',
        why: '+88,2% Dano Crítico bruto em equipes com o dreno de Vida de Furina.',
      },
      {
        name: 'Absolvição',
        why: 'Excelente espada 5★ de +64,1% Dano Crítico total e 674 de ATQ Base.',
      },
    ],
    artifactPicks: [
      {
        name: 'Epílogo do Corredor',
        best: true,
        why: 'Criado para Skirk: por ter 0 de Energia permanente, concede +15% Dano Cryo e +60% de Bônus de Dano nos Ataques Normais ou no Supremo!',
      },
      {
        name: 'Caçador das Sombras',
        why: 'Empata muito próximo ao jogar sempre ao lado de Furina (+36% Taxa Crítica e +15% Dano de Ataque Normal/Carregado).',
      },
    ],
    constellations: [
      ['C1 · Queda Longínqua', 'Para cada Fenda do Vazio absorvida, invoca uma lâmina cristalina extra que causa 500% do ATQ como Dano Cryo de Ataque Carregado!'],
      ['C2 · Ao Abismo', 'Ganha +10 de Subtileza extra ao usar o E, amplia o teto de corte do Supremo e concede +70% de ATQ após usar Extinção!'],
      ['C3 · Pecado Fortuito', 'Nível do Supremo Arte Apodrecida: Obliteração +3.'],
      ['C4 · Fluxo Fraturado', 'Os 3 acúmulos de Travessia da Morte passam a conceder também +10% / +20% / +40% de ATQ a Skirk.'],
      ['C5 · Portadora de Desejos', 'Nível da Habilidade Elemental Devastação: Lampejo +3.'],
      ['C6 · Para a Fonte', 'Absorver Fendas do Vazio gera acúmulos que disparam ataques coordenados abissais de 600% a 750% do ATQ e reduzem o dano sofrido em 80%!'],
    ],
    strengths: [
      '0 de Energia Elemental: imune a drenos de energia e já começa o Confronto Estígio com 100% do potencial desde o 1º segundo',
      'Funciona com 100% de força contra chefes imunes a Congelamento (as Fendas do Vazio e os -55% RES de Escoffier ativam mesmo sem imobilizar o chefe!)',
    ],
    weaknesses: [
      'Perde grande parte do multiplicador independente de 170% (e os -55% RES de Escoffier) se você colocar qualquer aliado fora de Hydro e Cryo',
    ],
    partners: [
      { slug: 'escoffier', why: 'A parceira obrigatória nº 1: corta -55% de RES Cryo/Hydro fora de campo, cura para Furina e soma Ressonância Cryo (+15% Taxa Crít.).' },
      { slug: 'furina', why: 'Entrega até +75% de Bônus de Dano Universal, aplicação Hydro contínua para Fendas do Vazio e recebe +1 nível no Salão Solitário pela passiva de Skirk!' },
      { slug: 'yelan', why: 'Dispara dados Hydro sincronizados com cada Ataque Normal de Skirk e soma até +50% de Dano em campo.' },
      { slug: 'citlali', why: 'Oferece escudo confortável, +48% ATQ de Histórias de Dragões e +40% Dano do Pergaminho do Herói no 4º slot.' },
    ],
    avoid: [
      { slug: 'bennett', why: 'Incluir um personagem Pyro desliga tanto o multiplicador de 170% de Skirk quanto os -55% de redução de RES de Escoffier!' },
      { slug: 'xilonen', why: 'Por ser Geo, quebra a restrição de equipe pura Hydro+Cryo de Skirk e Escoffier.' },
    ],
  },
  {
    slug: 'escoffier',
    name: 'Escoffier',
    epithet: 'Brilho de Mil Melodias',
    rarity: 5,
    element: 'Cryo',
    weapon: 'Lança',
    role: 'Sub-DPS Fora de Campo',
    region: 'Fontaine',
    constellationName: 'Dulciaria Structura',
    stats: { hp: 13348, atk: 347, def: 732, ascension: '+19,2% Taxa Crítica' },
    energyCost: 60,
    erTarget: '135–160% (Duplo Cryo) · 170–190% (Solo Cryo)',
    mainStats: {
      sands: 'ATQ% ou Recarga de Energia%',
      goblet: 'Bônus de Dano Cryo% ou ATQ%',
      circlet: 'Dano Crítico ou Taxa Crítica',
      substats: 'Recarga de Energia (até meta) > Taxa/Dano Crít. > ATQ%',
    },
    verdict:
      'Três personagens comprimidos em um único slot: causa dano Cryo fora de campo no nível de Furina, cura a equipe inteira no Supremo (enchendo 300 de Fanfarra instantaneamente!) e corta automaticamente **-55% da Resistência Hydro e Cryo** quando o quarteto tem apenas aliados Hydro e Cryo!',
    about:
      'A exigente ex-chef principal do Hotel Debord em Fontaine e criadora da gastronomia de precisão com Mecas Culinários.',
    howTo:
      'Toque na Habilidade Elemental (**Culinária ao Fogo Baixo**) para ativar o Meca Culinário que segue o time disparando Pratos Gelados fora de campo por 20 s, e use o Supremo (**Técnica de Corte Refinado**) para curar toda a equipe de uma vez. Em equipes 100% Hydro + Cryo (com Skirk ou Neuvillette), cada acerto do Meca mantém **-55% de RES Hydro e Cryo** com 100% de presença!',
    skills: [
      {
        kind: 'normal',
        name: 'Habilidades Culinárias',
        text: 'Sequência de 3 golpes de lança e faca culinária.',
      },
      {
        kind: 'skill',
        name: 'Culinária ao Fogo Baixo',
        text: 'Tocar ativa o Meca Culinário no Modo Armazenamento Frio por 20 s (recarga de 15 s!), disparando Parfaits Gelados contínuos fora de campo com 100% de uptime e alinhamento Ousia.',
      },
      {
        kind: 'burst',
        name: 'Técnica de Corte Refinado',
        text: 'Fatia os inimigos com alto Dano Cryo em área e restaura imediatamente uma grande quantidade de Vida de **todos os membros da equipe** com base no ATQ de Escoffier.',
      },
      {
        kind: 'a1',
        name: 'A Comida é o Melhor Remédio',
        text: 'Após usar o Supremo, concede Dieta de Reabilitação por 9 s: restaura mais 138,24% do ATQ de Escoffier como Vida para o personagem ativo a cada segundo!',
      },
      {
        kind: 'a4',
        name: 'Inspiração Temperada',
        text: 'Quando a equipe possui 1 / 2 / 3 / 4 personagens Hydro ou Cryo, atingir inimigos com E ou Q reduz a **Resistência Hydro e Cryo em -5% / -10% / -15% / -55%** por 12 s! (Se houver 4 membros Hydro/Cryo, salta de -15% para absurdos -55%!)',
      },
    ],
    rotation: [
      ['Ative Furina E + Q no início da rotação', 'Inicia o dreno de Vida do Salão Solitário'],
      ['Toque na Habilidade (E) de Escoffier (nunca segure o E em combate!)', 'Invoca o Meca Culinário por 20 s e já aplica os -55% de RES Hydro e Cryo'],
      ['Ative o Supremo (Q) de Escoffier', 'Cura toda a equipe instantaneamente + cura contínua por 9 s, cravando 300 de Fanfarra em Furina'],
      ['Passe pelo 4º suporte Hydro/Cryo (Yelan ou Citlali) e entre com Skirk ou Neuvillette', 'Aproveita 100% de uptime de -55% RES, +75% Fanfarra e dano pesado de Trupe Dourada'],
      ['Recarregue com partículas de Duplo Cryo (Skirk gera partículas Cryo sem precisar delas!)', 'Derruba o requisito de Recarga de Escoffier para apenas ~140%'],
    ],
    weaponPicks: [
      {
        name: 'Sinfonista de Aromas',
        best: true,
        why: 'Assinatura perfeita: +66,2% Dano Crítico, +24% ATQ fora de campo e concede +32% de ATQ para Escoffier e para o DPS ativo ao curá-lo!',
      },
      {
        name: 'Lança de Favonius',
        why: 'Melhor arma 4★ utilitária: resolve toda a Recarga de Escoffier, Furina e Yelan ao mesmo tempo.',
      },
      {
        name: 'A Fisgada',
        why: 'Opção 4★ 100% gratuita caso precise de Recarga de Energia e dano no Supremo.',
      },
    ],
    artifactPicks: [
      {
        name: 'Trupe Dourada',
        best: true,
        why: 'Aumenta em +70% o dano contínuo do Meca Culinário fora de campo (no mesmo domínio de Caçador das Sombras!).',
      },
      {
        name: 'Millelith Firmes',
        why: 'Alternativa puramente focada em dar +20% de ATQ permanente para hipercarregadores de ATQ como Skirk.',
      },
    ],
    constellations: [
      ['C1 · Dança de Sabores para o Paladar', 'Com 4 membros Hydro/Cryo na equipe, usar E ou Q concede **+60% de Dano Crítico Cryo** para todos os aliados por 15 s!'],
      ['C2 · Um Ensopado Fresco e Aromático é uma Arte', 'Concede 5 acúmulos de Iguaria Recém-Preparada: aliados Cryo somam +240% do ATQ de Escoffier aos seus próprios golpes!'],
      ['C3 · A Magia da Panificação Caramelizada', 'Nível da Habilidade Elemental Culinária ao Fogo Baixo +3.'],
      ['C4 · Receita Secreta de Alecrim', 'Estende a cura contínua da Passiva A1 por +6 s, permite que a cura crite (dobrando a cura e gerando +2 de Energia por proc!).'],
      ['C5 · Sinfonia de Mil Molhos', 'Nível do Supremo Técnica de Corte Refinado +3.'],
      ['C6 · Festas do Chá Multicoloridas', 'Ataques do personagem ativo fazem o Meca disparar Parfaits Arco-Íris extras de 500% do ATQ em área!'],
    ],
    strengths: [
      'Corta -55% de RES Hydro e Cryo automaticamente fora de campo (mais forte que Sombra Verde e sem precisar trocar para renovar!)',
      'Cura em área explosiva + contínua feita sob medida para maximizar a Fanfarra de Furina',
    ],
    weaknesses: [
      'Incluir apenas 1 personagem fora de Hydro/Cryo derruba o corte de Resistência de -55% para apenas -15%!',
    ],
    partners: [
      { slug: 'skirk', why: 'Forma o núcleo Cryo mais forte da história do jogo (-55% RES + Ressonância Cryo + Fendas do Vazio).' },
      { slug: 'furina', why: 'Escoffier enche a Fanfarra de Furina em 1 segundo e ainda corta -55% de RES Hydro para os 3 Membros do Salão!' },
      { slug: 'neuvillette', why: 'Habilita a variante Freeze de Neuvillette C1+ (Neuvillette + Furina + Escoffier + Citlali) com -75% de RES Hydro total!' },
      { slug: 'yelan', why: 'Aproveita os -55% de RES Hydro fora de campo em times de Skirk ou Duplo Hydro.' },
    ],
  },
  {
    slug: 'flins',
    name: 'Flins',
    epithet: 'Sombra da Luz Ominosa',
    rarity: 5,
    element: 'Electro',
    weapon: 'Lança',
    role: 'DPS em Campo',
    region: 'Snezhnaya',
    constellationName: 'Laterna Vigilis',
    stats: { hp: 12491, atk: 352, def: 808, ascension: '+38,4% Dano Crítico' },
    energyCost: 80,
    erTarget: '115–130% (usa Mini-Supremos de custo reduzido em Chama Manifestada!)',
    mainStats: {
      sands: 'ATQ% (converte ATQ em Dano de Carga Lunar!)',
      goblet: 'ATQ% (Bônus de Dano Electro% NÃO aumenta Carga Lunar!)',
      circlet: 'Dano Crítico ou Taxa Crítica (teto de 70% Taxa com Noite da Revelação)',
      substats: 'Taxa/Dano Crít. > ATQ% > Proficiência Elemental > Recarga de Energia',
    },
    verdict:
      'O principal hipercarregador de **Carga Lunar** de Nod-Krai: entra na postura Chama Manifestada para disparar "Mini-Supremos" (*Sinfonia do Trovão*) que ignoram DEF como dano direto de Carga Lunar crítica — escalando com ATQ, Proficiência Elemental e Crítico ao mesmo tempo!',
    about:
      'Guardião dos Portadores da Lâmpada (Ratniki) nas terras nebulosas do norte. Carrega uma lanterna espectral que canaliza relâmpagos lunares contra as criaturas do Abismo.',
    howTo:
      'Monte Presságio Lunar **Reluzir Cheio** (levando Columbina e/ou Ineffa). Ative o **E (Segredo da Lanterna Solitária)** para entrar em Chama Manifestada, use o E especial (**Tempestade de Lanças do Norte**) para destravar o Mini-Supremo de custo reduzido (**Sinfonia do Trovão**, apenas 30 de Energia!) e repita `E especial → Mini-Supremo` duas vezes por rotação! **Atenção:** use **Cálice de ATQ%** (e não Dano Electro%), pois Carga Lunar ignora Dano Elemental% comum!',
    skills: [
      {
        kind: 'normal',
        name: 'Lança Demoníaca Pocztowy',
        text: 'Até 5 golpes rápidos de lança; durante Chama Manifestada, todos os ataques tornam-se Dano Electro imbuído que não pode ser substituído.',
      },
      {
        kind: 'skill',
        name: 'Lei Antiga: Segredo da Lanterna Solitária',
        text: 'Entra na postura **Chama Manifestada** por 10 s e substitui o E por **Tempestade de Lanças do Norte** (recarga de 6 s), que invoca lanças espectrais em área e habilita o Mini-Supremo de custo reduzido pelos próximos 6 s.',
      },
      {
        kind: 'burst',
        name: 'Ritual Antigo: Visita Noturna',
        text: 'Após usar Tempestade de Lanças do Norte, transforma-se em **Sinfonia do Trovão** (custa apenas 30 de Energia!), desferindo explosões diretas de **Dano de Carga Lunar** (que ignoram DEF e podem critar!) — com golpe adicional sob Reluzir Cheio!',
      },
      {
        kind: 'a1',
        name: 'Sinfonia do Inverno',
        text: 'Quando a equipe está em Presságio Lunar: Reluzir Cheio, as reações de Carga Lunar desencadeadas por Flins causam +20% de Dano adicional.',
      },
      {
        kind: 'a4',
        name: 'Murmúrios Flamejantes',
        text: 'Converte 8% do ATQ de Flins em Proficiência Elemental (até +160 PE com 2.000 de ATQ) e aumenta o dano base de Carga Lunar da equipe com base no ATQ total de Flins!',
      },
    ],
    rotation: [
      ['Abra com Ineffa E + Q e Columbina E + Q', 'Ativa escudo, nuvem Hydro+Electro fora de campo e Presságio Lunar: Reluzir Cheio'],
      ['Reduza a RES Electro com Xilonen ou Kazuha (Sombra Verde)', 'Diferentemente de Dano%, redução de Resistência (-40% RES) multiplica 100% da Carga Lunar!'],
      ['Entre com Flins e pressione E (Segredo da Lanterna Solitária)', 'Ativa a postura Chama Manifestada e +30% de Taxa Crítica de Noite da Revelação do Céu'],
      ['Use imediatamente E especial (Tempestade de Lanças) → Mini-Supremo (Sinfonia do Trovão)', '1ª explosão nuclear de Carga Lunar por apenas 30 de Energia'],
      ['Preencha com Ataques Normais por ~5 s e solte o 2º E especial → 2º Mini-Supremo', 'Fecha 2 Sinfonias do Trovão completas dentro da mesma janela!'],
    ],
    weaponPicks: [
      {
        name: 'Ruínas Ensanguentadas',
        best: true,
        why: 'Assinatura de Flins: +22,1% Taxa Crítica, +36% Dano de Carga Lunar, +28% Dano Crítico e 12 de Energia devolvida!',
      },
      {
        name: 'Semblante da Lua Carmesim',
        why: 'Ótimo stat-stick 5★ de 674 ATQ Base e +22,1% Taxa Crítica.',
      },
      {
        name: 'Borla Branca',
        why: 'Opção gratuita acessível pelo +23,4% de Taxa Crítica enquanto farma uma lança 5★.',
      },
    ],
    artifactPicks: [
      {
        name: 'Noite da Revelação do Céu',
        best: true,
        why: 'Indispensável: +80 PE, +30% de Taxa Crítica em campo sob Reluzir Cheio e +10% de Dano de Reações Lunares.',
      },
      {
        name: 'Sonhos Dourados',
        why: 'Conjunto transitório sólido de ATQ% + Proficiência Elemental enquanto farma o domínio de Nod-Krai.',
      },
    ],
    constellations: [
      ['C1 · Abertura da Cortina da Neve', 'Reduz a recarga de Tempestade de Lanças do Norte de 6 s para 4 s (permitindo **3 Mini-Supremos por rotação!**) e regenera +8 de Energia ao acionar Carga Lunar.'],
      ['C2 · A Parede do Diabo', 'O próximo Ataque Normal após o E especial causa mais uma explosão de 50% do ATQ como Carga Lunar e **corta -25% da Resistência Electro** do inimigo sob Reluzir Cheio!'],
      ['C3 · Visita Noturna do Forasteiro', 'Nível do Supremo Ritual Antigo: Visita Noturna +3.'],
      ['C4 · Noite das Montanhas Desertas', '+20% de ATQ e eleva o teto da conversão de ATQ → PE da Passiva A4 para +220 PE.'],
      ['C5 · Sombra do Exílio', 'Nível da Habilidade Elemental Segredo da Lanterna Solitária +3.'],
      ['C6 · Canções e Danças da Morte', 'Eleva diretamente todo o Dano de Carga Lunar de Flins em **+35% multiplicativo final** (e +10% para toda a equipe)!'],
    ],
    strengths: [
      'Dano direto de Carga Lunar ignora DEF inimiga e não sofre diluição de Bônus de Dano%',
      'Seus Mini-Supremos custam apenas 30 de Energia, brilhando até no Confronto Estígio (início com 0 de Energia)',
    ],
    weaknesses: [
      'Cálice de Dano Electro% e buffs comuns de Dano% (como Furina e Pergaminho do Herói) quase não aumentam o dano de Carga Lunar — priorize ATQ, PE, Crítico e corte de RES!',
    ],
    partners: [
      { slug: 'columbina', why: 'Habilita Reluzir Cheio, aplicação Hydro em área e amplificação massiva de todas as Reações Lunares.' },
      { slug: 'ineffa', why: 'Gera escudo Electro, partículas constantes, +PE no Supremo e nuvens extras de Carga Lunar.' },
      { slug: 'kazuha', why: 'Corta -40% de RES Electro com Sombra Verde (que multiplica integralmente a Carga Lunar!).' },
      { slug: 'yelan', why: 'Excelente aplicadora Hydro caso você ainda não tenha Columbina na conta.' },
    ],
  },
  {
    slug: 'ineffa',
    name: 'Ineffa',
    epithet: 'Estrondo Trovejante',
    rarity: 5,
    element: 'Electro',
    weapon: 'Lança',
    role: 'Sub-DPS Fora de Campo',
    region: 'Snezhnaya',
    constellationName: 'Vanilla Planifolia',
    stats: { hp: 12613, atk: 330, def: 828, ascension: '+19,2% Taxa Crítica' },
    energyCost: 60,
    erTarget: '130–150% (com Flins) · 160%+ (Solo Electro)',
    mainStats: {
      sands: 'ATQ%',
      goblet: 'ATQ% (maximiza escudo, buff de PE e Carga Lunar!)',
      circlet: 'Dano Crítico ou Taxa Crítica',
      substats: 'Taxa/Dano Crít. > ATQ% (meta 2.000+ ATQ) > Proficiência Elemental > Recarga',
    },
    verdict:
      'A androide multifuncional de Nod-Krai que une **escudo resistente**, **100% de presença Electro fora de campo** (via unidade Birgitta), **conversão automática para Carga Lunar** e compartilhamento de Proficiência Elemental para o carregador ativo!',
    about:
      'Robô doméstica e de combate construída na Oficina de Rolinho de Ovo Trilimlim em Nod-Krai a partir de núcleos tecnológicos antigos.',
    howTo:
      'Pressione **E (Modo de Limpeza)** para erguer a Barreira Óptica de Escudo (escala com ATQ!) e implantar a robô auxiliar **Birgitta** por 20 s (recarga de 16 s = 100% de uptime!). Use o **Supremo (Q)** para conceder 6% do ATQ de Ineffa como Proficiência Elemental para ela e para o personagem ativo!',
    skills: [
      {
        kind: 'normal',
        name: 'Lâmina do Redemoinho de Poeira',
        text: 'Até 4 cortes mecânicos de lança.',
      },
      {
        kind: 'skill',
        name: 'Modo de Limpeza: Frequência Estável',
        text: 'Cria um Escudo de Barreira Óptica (com 250% de absorção Electro, escalando com ATQ!) e invoca a unidade **Birgitta** por 20 s (recarga de 16 s), que ataca em área a cada 2 s fora de campo.',
      },
      {
        kind: 'burst',
        name: 'Ordem Suprema: Exterminador Ciclônico',
        text: 'Lança Birgitta com propulsores foguete causando alto Dano Electro em área e renovando sua permanência em campo.',
      },
      {
        kind: 'a1',
        name: 'Sobrecarga de Circuito',
        text: 'Se houver nuvens de Carga Lunar próximas quando Birgitta atacar, ela dispara um ataque adicional de **65% do ATQ de Ineffa como Dano direto de Carga Lunar** (ignora DEF e pode critar!).',
      },
      {
        kind: 'a4',
        name: 'Protocolo de Permutação Panorâmica',
        text: 'Ao usar o Supremo, concede a Ineffa e ao personagem ativo um bônus de **Proficiência Elemental igual a 6% do ATQ de Ineffa** por 20 s (+120 a +150 PE!), além de converter Eletricamente Carregado em Carga Lunar.',
      },
    ],
    rotation: [
      ['Inicie sempre com Ineffa E (+ Q se carregado)', 'Ergue o escudo por 20 s, invoca Birgitta e passa +120–150 PE ao time'],
      ['Aplique Hydro com Columbina, Neuvillette, Furina ou Yelan', 'Converte imediatamente o contato Hydro+Electro em nuvens críticas de Carga Lunar'],
      ['Deixe Birgitta disparando descargas adicionais de Carga Lunar fora de campo', '100% de cobertura sem roubar tempo de tela do DPS'],
      ['Alcance 2.000+ de ATQ total nos artefatos (Areia + Cálice de ATQ%)', 'Maximiza simultaneamente o escudo, a Passiva A4, o multiplicador Lunar e a Passiva A1'],
      ['Renove o E a cada 16–20 s no início do próximo giro', 'Sustentação defensiva completa sem precisar de Zhongli'],
    ],
    weaponPicks: [
      {
        name: 'Resplendor Fragmentado',
        best: true,
        why: 'Assinatura absurda: +66,2% Dano Crítico, +24% ATQ e aumenta o Dano de Carga Lunar de **toda a equipe em +40%** ao erguer o escudo!',
      },
      {
        name: 'Lança de Favonius',
        why: 'Excelente opção 4★ de alto ATQ Base (565) que abastece toda a equipe com partículas claras.',
      },
      {
        name: 'A Fisgada',
        why: 'Opção gratuita sólida para dano fora de campo e Recarga.',
      },
    ],
    artifactPicks: [
      {
        name: 'Serenata da Lua de Seda',
        best: true,
        why: 'Concede +120 de Proficiência Elemental para todo o time fora de campo (se Columbina já usar Serenata, troque Ineffa para Sonhos Dourados ou Millelith!).',
      },
      {
        name: 'Millelith Firmes',
        why: 'Como Birgitta acerta a cada 2 s em área, mantém +20% de ATQ e +30% de Força de Escudo com 100% de presença quando outro aliado já usa Serenata!',
      },
    ],
    constellations: [
      ['C1 · Processador Retificador', 'Ao ativar o escudo, aumenta o Dano de Carga Lunar de toda a equipe em até **+50%** por 20 s (com 2.000+ de ATQ)!'],
      ['C2 · Módulo Auxiliar de Limpeza', 'O Supremo marca um inimigo para explodir em **300% do ATQ como Dano de Carga Lunar em área** e também concede escudo aos aliados em coop!'],
      ['C3 · Emulador Melhorado de Emoções', 'Nível da Habilidade Elemental Modo de Limpeza +3.'],
      ['C4 · Caminho Sem Éditos', 'Desencadear Carga Lunar restaura +5 de Energia Elemental a cada 4 s.'],
      ['C5 · Sonho do Espelho Transcendental', 'Nível do Supremo Exterminador Ciclônico +3.'],
      ['C6 · Uma Manhã Abençoada para Você', 'Quando nuvens de Carga Lunar atingem inimigos próximos, Ineffa dispara mais uma explosão de 135% do ATQ como Carga Lunar em área!'],
    ],
    strengths: [
      'Comprime Escudo + Sub-DPS Electro 100% uptime + Habilitadora de Carga Lunar + Buffer de PE em 1 único espaço',
      'Encaixa tanto no time dedicado de Flins quanto ao lado de Neuvillette ou Arlecchino (Overvape Lunar!)',
    ],
    weaknesses: [
      'O efeito de 4 peças da Serenata da Lua de Seda não acumula se dois aliados usarem — coordene com Columbina',
    ],
    partners: [
      { slug: 'flins', why: 'Parceira obrigatória de Flins: gera partículas Electro, escudo, +PE e nuvens constantes de Carga Lunar.' },
      { slug: 'columbina', why: 'Juntas ativam Reluzir Cheio e destroem salas inteiras mesmo fora de campo.' },
      { slug: 'neuvillette', why: 'Substitui Zhongli/Fischl ao mesmo tempo, dando escudo anti-interrupção + reação Hydro para a Passiva A1 + Carga Lunar!' },
      { slug: 'xingqiu', why: 'Dupla acessível para disparar Carga Lunar contínua com ataques normais.' },
    ],
  },
  {
    slug: 'varesa',
    name: 'Varesa',
    epithet: 'Ócio Vigoroso',
    rarity: 5,
    element: 'Electro',
    weapon: 'Catalisador',
    role: 'DPS em Campo',
    region: 'Natlan',
    constellationName: 'Mascara Luctatori',
    stats: { hp: 12699, atk: 356, def: 782, ascension: '+19,2% Taxa Crítica' },
    energyCost: 70,
    erTarget: '105–120% (usa Mini-Supremos de 30 Energia no Ápice Ardente!)',
    mainStats: {
      sands: 'ATQ%',
      goblet: 'Bônus de Dano Electro%',
      circlet: 'Dano Crítico (já sobe com Taxa Crítica na Ascensão ou Códice!)',
      substats: 'Dano/Taxa Crít. > ATQ% > Recarga de Energia',
    },
    verdict:
      'A lutadora mascarada do Coletivo da Fartura e o maior DPS Electro de Ataque Imersivo do jogo: encadeia saltos supersônicos sem precisar de Xianyun, destrava Mini-Supremos voadores de apenas 30 de Energia e mantém os buffs máximos de Iansan e Chevreuse sem esforço!',
    about:
      'Guerreira e fazendeira de bom apetite da tribo Teteocan (Coletivo da Fartura) em Natlan, discípula direta da treinadora Iansan.',
    howTo:
      'Execute o combo rítmico **`E → Ataque Normal (salta!) → Imersivo`** duas vezes seguidas! O 2º Ataque Imersivo enche a barra de Espírito da Noite e ativa **Paixão Ardente**, liberando imediatamente um **Mini-Supremo especial (Vulcão Kablam!, custo de apenas 30 de Energia!)** que ignora a recarga normal do Supremo! Repita o ciclo 2 a 3 vezes dentro dos buffs de Iansan + Chevreuse + Mavuika!',
    skills: [
      {
        kind: 'normal',
        name: 'Chifres Poderosos',
        text: 'Golpes de luta livre luchadora! Após usar a Habilidade Elemental, tocar no Ataque Normal executa automaticamente uma investida seguida de salto alto pronto para um **Ataque Imersivo Electro** devastador!',
      },
      {
        kind: 'skill',
        name: 'Cavalgando o Arco-Íris da Noite',
        text: 'Possui 2 cargas! Avança com velocidade relâmpago concedendo 20 pontos de Espírito da Noite e preparando o salto instantâneo do próximo Ataque Normal. No estado Paixão Ardente, o multiplicador dispara!',
      },
      {
        kind: 'burst',
        name: 'A Estrela Chegou!',
        text: 'Após um Ataque Imersivo em Paixão Ardente, Varesa entra em **Impulso Máximo**, permitindo lançar uma voadora meteórica especial (**A Estrela Chegou: Vulcão Kablam!**) por apenas **30 de Energia**, contando integralmente como Dano de Ataque Imersivo!',
      },
      {
        kind: 'a1',
        name: 'Poder e Salto Triplo!',
        text: 'Após usar a Habilidade Elemental, a Onda de Impacto do próximo Ataque Imersivo causa **+50% do ATQ adicional** (ou **+180% do ATQ** quando está em Paixão Ardente!).',
      },
      {
        kind: 'a4',
        name: 'A Heroína Tá de Volta!',
        text: 'Sempre que um aliado desencadeia uma Explosão do Espírito da Noite, o ATQ de Varesa aumenta em +35% por 12 s (acumula até 2 vezes = **+70% de ATQ gratuito!**).',
      },
    ],
    rotation: [
      ['Abra com Mavuika E (ou Fischl E) + Chevreuse Q + E segurado', 'Ativa Sobrecarga (-40% RES Electro/Pyro) e +40% ATQ por 30 s'],
      ['Entre com Iansan E + N1 + Q imediatamente antes de Varesa', 'Passa até +690/+810 ATQ Plano + +40% Dano do Pergaminho do Herói'],
      ['Com Varesa: faça E → Ataque Normal → Ataque Imersivo (1º salto)', 'Gera 20 de Espírito da Noite e ativa 3 acúmulos de Juramento da Noite Eterna'],
      ['Faça imediatamente o 2º E → Ataque Normal → Imersivo → Mini-Supremo (Q de 30 Energia!)', 'Entra em Paixão Ardente e desfere o Vulcão Kablam! com +100% de Dano Imersivo'],
      ['Execute mais um ciclo E → N1 → Imersivo → Mini-Supremo antes de reiniciar', 'O movimento constante dos saltos mantém a barra de Iansan em 100% sem nunca cair!'],
    ],
    weaponPicks: [
      {
        name: 'Coração Resplandecente',
        best: true,
        why: 'Assinatura colossal: +28% ATQ e soma +112,1% de Dano Crítico total nos Ataques Imersivos e Mini-Supremos!',
      },
      {
        name: 'Sinfonia dos Indolentes',
        why: 'Melhor arma 4★ disparada para Varesa (especialmente em Sobrecarga/Intensificar): +55,1% Dano Crítico e buffs explosivos de ATQ ou Dano Elemental.',
      },
      {
        name: 'Rito do Fluxo Eterno',
        why: 'Funciona como excelente stat-stick 5★ pelos +88,2% de Dano Crítico.',
      },
    ],
    artifactPicks: [
      {
        name: 'Juramento da Noite Eterna',
        best: true,
        why: 'Concede até **+100% de Bônus de Dano de Ataque Imersivo** (25% + 75%), multiplicando tanto os mergulhos quanto os Mini-Supremos de Varesa!',
      },
      {
        name: 'Códice de Obsidiana',
        why: 'Muito próximo em dano (apenas ~2–4% atrás) e facilita demais a montagem por entregar +40% de Taxa Crítica gratuita!',
      },
    ],
    constellations: [
      ['C1 · Fervor Inextinguível', 'A Passiva A1 passa a aplicar sempre o bônus máximo de +180% do ATQ em todos os Ataques Imersivos (mesmo fora de Paixão Ardente!) e reduz o consumo de Espírito da Noite no mapa em 30%.'],
      ['C2 · Além da Luz', 'Varesa entra em Impulso Máximo após **qualquer** Ataque Imersivo (não apenas no 2º!), ganha resistência extra a interrupção e recupera +11,5 de Energia a cada mergulho!'],
      ['C3 · Determinação Inabalável', 'Nível do Supremo A Estrela Chegou! +3.'],
      ['C4 · Coragem para Enfrentar o Caminho Futuro', 'Usar o Supremo concede até +500% do ATQ (teto 20.000) no 1º mergulho ou **+100% de Dano no Supremo**!'],
      ['C5 · Pensamentos à Deriva em uma Brisa Suave', 'Nível do Ataque Normal Chifres Poderosos +3 (onde está o escalamento dos Ataques Imersivos!).'],
      ['C6 · Triunfo da Heroína', 'Recupera +30 de Energia ao entrar em Impulso Máximo e concede **+10% de Taxa Crítica e +100% de Dano Crítico** a todos os Ataques Imersivos e Supremos!'],
    ],
    strengths: [
      'Mobilidade absurda em combate e no mundo aberto; mantém o buff máximo de Iansan em 100% do tempo naturalmente',
      'Não usa Bennett (se jogar com Iansan + Chevreuse + Mavuika), deixando Bennett, Furina e Xilonen livres!',
    ],
    weaknesses: [
      'Suba o **Talento de Ataque Normal primeiro** (é nele que ficam os multiplicadores de Ataque Imersivo, não no E!)',
    ],
    partners: [
      { slug: 'iansan', why: 'Feitas uma para a outra: os mergulhos de Varesa enchem a barra cinética de Iansan no limite máximo sem esforço.' },
      { slug: 'chevreuse', why: 'Habilita a melhor equipe de Varesa (Sobrecarga com -40% RES, +40% ATQ e +60% Dano na C6).' },
      { slug: 'mavuika', why: 'Aplica Pyro fora de campo sem ICD problemático, soma Explosões do Espírito da Noite (A4 de Varesa!) e +40% Dano decadente.' },
      { slug: 'furina', why: 'Lidera a variante Electro-Charged/Hypercarry de Varesa junto a Xilonen e Iansan.' },
    ],
  },
  {
    slug: 'clorinde',
    name: 'Clorinde',
    epithet: 'Segurando a Vela, Espreitando as Sombras',
    rarity: 5,
    element: 'Electro',
    weapon: 'Espada',
    role: 'DPS em Campo',
    region: 'Fontaine',
    constellationName: 'Rapperia',
    stats: { hp: 12956, atk: 337, def: 784, ascension: '+19,2% Taxa Crítica' },
    energyCost: 60,
    erTarget: '100–115% (gera muitas partículas Electro em campo!)',
    mainStats: {
      sands: 'ATQ%',
      goblet: 'Bônus de Dano Electro%',
      circlet: 'Dano Crítico (Passiva A4 já concede +20% de Taxa Crítica em combate!)',
      substats: 'Dano Crít. > Taxa Crít. (teto de 80% na tela por causa da A4!) > ATQ% > Proficiência Elemental',
    },
    verdict:
      'A duelista mais rápida e versátil de Fontaine: combina disparos perfurantes de pistola com estocadas curativas de Contrato de Vida, disparando dezenas de raios Electro para **Intensificar (Nahida + Fischl)**, **Sobrecarga (Chevreuse)** ou **Carga Lunar**!',
    about:
      'A invicta Duelista Campeã da Corte de Fontaine e herdeira da tradição dos Caçadores das Sombras.',
    howTo:
      'Ative **Patrulha na Escuridão (E)** (duração de 7,5 s) e execute o combo rítmico **`N3E` (3 tiros de pistola + 1 estocada Empalar a Noite)** por 5 a 6 vezes seguidas, finalizando com o **Supremo (Q)**! **Atenção ao teto de Taxa Crítica:** a Passiva A4 de Clorinde concede **+20% de Taxa Crítica** em combate, então nunca passe de `80%` na tela de atributos!',
    skills: [
      {
        kind: 'normal',
        name: 'Juramento do Marechalato',
        text: 'Cortes elegantes de rapieira; durante a Patrulha na Escuridão, o botão de Ataque Normal dispara tiros rápidos de mosquete Electro (**Caçada Rápida**).',
      },
      {
        kind: 'skill',
        name: 'Patrulha na Escuridão',
        text: 'Entra em postura por 7,5 s: tiros de pistola acumulam Contrato de Vida (abaixo de 100%); quando o Contrato atinge >= 100%, apertar E executa **Empalar a Noite**, limpando o Contrato, curando Clorinde e desferindo 3 cortes perfurantes em área!',
      },
      {
        kind: 'burst',
        name: 'Queda da Luz',
        text: 'Concede imediatamente Contrato de Vida (até 120% no nv. 10!) e desfere uma sequência cinematográfica de 5 cortes Electro em área — perfeito para abrir ou fechar a janela!',
      },
      {
        kind: 'a1',
        name: 'Chama Dispersadora da Escuridão',
        text: 'Quando aliados desencadeiam qualquer reação Electro, todos os tiros e estocadas de Clorinde ganham dano plano adicional igual a **20% do ATQ de Clorinde por acúmulo (máx. 3 acúmulos = +60% do ATQ até 1.800 planos por acerto!)**.',
      },
      {
        kind: 'a4',
        name: 'Recompensa Legal',
        text: 'Quando o Contrato de Vida é >= 100% e aumenta ou diminui, Clorinde ganha +10% de Taxa Crítica por 15 s (máx. 2 acúmulos = **+20% de Taxa Crítica**), e converte toda cura recebida de aliados em mais Contrato de Vida!',
      },
    ],
    rotation: [
      ['Plante os suportes fora de campo (ex.: Nahida E+Q + Fischl E + Xilonen E+N2, ou Chevreuse + Iansan + Mavuika)', 'Ativa os 3 acúmulos da Passiva A1 (+60% ATQ por golpe) e os cortes de Resistência'],
      ['Ative Patrulha na Escuridão (E) de Clorinde', 'Inicia a janela explosiva de 7,5 s'],
      ['Execute 5 a 6 ciclos de N3E (3 tiros → 1 estocada Empalar a Noite)', 'Cada estocada limpa o Contrato de Vida, cura Clorinde sozinha e mantém +54% de Dano de Harmonia Fantasiosa'],
      ['Finalize a janela com o Supremo Queda da Luz (Q)', 'Aproveita os últimos segundos de buffs com todos os acúmulos de Taxa Crítica e Harmonia ativos'],
      ['Reinicie os suportes enquanto a recarga restante (~8 s) termina', 'Rotação fluida de 16–18 s com autocura integrada!'],
    ],
    weaponPicks: [
      {
        name: 'Absolvição',
        best: true,
        why: 'Assinatura sob medida: 674 ATQ Base, +64,1% Dano Crítico total e +48% de Bônus de Dano sempre que o Contrato de Vida sobe!',
      },
      {
        name: 'Esplendor das Águas Silenciosas',
        why: 'Ótimo substat de +88,2% Dano Crítico caso já tenha na conta.',
      },
      {
        name: 'Espinho de Ferro',
        why: 'Opção 4★ forjável gratuita muito forte em equipes de Intensificar (Aggravate) com Nahida e Fischl.',
      },
    ],
    artifactPicks: [
      {
        name: 'Fragmento da Harmonia Fantasiosa',
        best: true,
        why: 'Como Clorinde ganha e limpa Contrato de Vida a cada 1,2 s, mantém os +54% de Dano no teto desde o primeiro combo N3E!',
      },
      {
        name: 'Caçador das Sombras',
        why: 'Alternativa viável apenas em equipes com Furina (cuidado para não ultrapassar 100% de Taxa Crítica somando 36% + 20% da A4!).',
      },
    ],
    constellations: [
      ['C1 · "De Hoje em Diante, Passo a Vela pelas Sombras"', 'Durante a Patrulha na Escuridão, Ataques Normais invocam 2 sombras noturnas coordenadas de 30% do ATQ cada (muito mais aplicações de Intensificar e Fischl A4!).'],
      ['C2 · "Até Aqui, Enquanto Enfrentamos os Perigos da Longa Noite"', 'Eleva a Passiva A1 de 60% para **90% do ATQ por golpe (teto 2.700)** e concede **70% de resistência a interrupção** com 3 acúmulos!'],
      ['C3 · "Jamais Esquecerei o Juramento do Dia"', 'Nível da Habilidade Elemental Patrulha na Escuridão +3 (onde moram 80% do dano de Clorinde!).'],
      ['C4 · "Lembrarei as Lágrimas, a Vida e o Amor"', 'Aumenta o Dano do Supremo em até +200% conforme a porcentagem atual de Contrato de Vida.'],
      ['C5 · "Lembrarei da Chegada do Amanhecer"', 'Nível do Supremo Queda da Luz +3.'],
      ['C6 · "E Assim Nunca me Desesperarei"', '+10% Taxa Crítica, +70% Dano Crítico, -80% de dano recebido durante o E e invoca Sombras da Vela de 200% do ATQ até 6 vezes por postura!'],
    ],
    strengths: [
      'Autocura embutida a cada estocada (E) e converte curas aliadas em mais Contrato de Vida (ao contrário de Arlecchino!)',
      'A altíssima velocidade de tiros transforma a Passiva A4 de Fischl em uma metralhadora em Intensificar e Sobrecarga',
    ],
    weaknesses: [
      'Em C0 pode ser interrompida por golpes pesados durante os 7,5 s da postura se jogar sem escudo ou desvio atento',
    ],
    partners: [
      { slug: 'fischl', why: 'A melhor dupla de Intensificar: cada tiro rápido de Clorinde dispara a Passiva A4 sem ICD de Fischl!' },
      { slug: 'nahida', why: 'Mantém a aura Acelerado (Quicken) permanente em todos os inimigos e concede até +250 PE.' },
      { slug: 'chevreuse', why: 'Lidera a variante de Sobrecarga pura (-40% RES Electro/Pyro + +40% ATQ) junto a Mavuika ou Iansan.' },
      { slug: 'iansan', why: 'As estocadas velozes de Clorinde mantêm o buff de ATQ de Iansan ativo sem ficar presa a um círculo no chão!' },
    ],
  },
  {
    slug: 'iansan',
    name: 'Iansan',
    epithet: 'Forjada na Pedra Ardente',
    rarity: 4,
    element: 'Electro',
    weapon: 'Lança',
    role: 'Suporte / Buffer',
    region: 'Natlan',
    constellationName: 'Carnotaurus',
    stats: { hp: 10756, atk: 259, def: 644, ascension: '+24,0% ATQ' },
    energyCost: 70,
    erTarget: '165–190% (ou ~150% com C1 e Lança de Favonius)',
    mainStats: {
      sands: 'ATQ% ou Recarga de Energia%',
      goblet: 'ATQ%',
      circlet: 'ATQ% (ou Taxa Crítica com Lança de Favonius)',
      substats: 'Recarga de Energia (até meta) > ATQ% (buscar 2.556 a 3.000 ATQ total!) > Taxa Crít.',
    },
    verdict:
      'A única suporte 4★ da história capaz de rivalizar diretamente com Bennett: seu Supremo concede até **+690 (C0) a +810 (C5) de ATQ Plano** sem te prender dentro de um círculo no chão, além de ativar **+40% de Dano Elemental** pelo `Pergaminho do Herói da Cidade de Cinzas`!',
    about:
      'Treinadora-chefe de musculação do Coletivo da Fartura (Teteocan) e uma das Seis Heroínas lendárias que salvaram Natlan.',
    howTo:
      'Monte **2.556+ de ATQ Total** (3.000 na C5) e `165–185%` de Recarga. Entre com Iansan imediatamente antes do seu DPS móvel, faça **`E → 1 Ataque Normal (Pisada Veloz!) → Q`** e troque para um carregador que se movimente bastante em combate (**Varesa, Mavuika na Flamocicleta, Clorinde ou Arlecchino**) para manter a barra cinética acima de 42 pontos e receber o buff máximo de ATQ + `+40% Dano` do Pergaminho!',
    skills: [
      {
        kind: 'normal',
        name: 'Espinho Pesado',
        text: 'Após usar a Habilidade Elemental, tocar 1 vez no Ataque Normal executa instantaneamente a **Pisada Veloz** sem gastar Stamina, aplicando Electro em área.',
      },
      {
        kind: 'skill',
        name: 'Investida Trovejante',
        text: 'Avança em alta velocidade restaurando 54 pontos de Espírito da Noite e entrando em Bênção do Espírito da Noite.',
      },
      {
        kind: 'burst',
        name: 'Os Três Princípios do Poder',
        text: 'Invoca o Marcador de Escala Cinética por 12 s (15 s na C6!): converte até **27% do ATQ Total de Iansan** (diferente de Bennett, **ATQ% dos artefatos entra na conta!**) em ATQ Plano para o personagem ativo (teto de **+690 ATQ em C0 / +810 ATQ em C5** enquanto o Espírito da Noite de Iansan estiver >= 42)!',
      },
      {
        kind: 'a1',
        name: 'Treinamento de Resistência Fortalecida',
        text: 'Atingir a Pisada Veloz concede **+20% de ATQ a Iansan por 15 s** (ajudando a bater o teto de 3.000 de ATQ!) e recupera Espírito da Noite extra sempre que o personagem ativo se move ou consome Espírito da Noite.',
      },
      {
        kind: 'a4',
        name: 'Teste de Gradiente de Energia Cinética',
        text: 'Quando um aliado desencadeia Explosão do Espírito da Noite, Iansan ganha Efeito de Aquecimento: sempre que ela recupera Espírito da Noite, restaura uma pequena quantidade de Vida para o personagem ativo.',
      },
    ],
    rotation: [
      ['Plante primeiro a aura elemental do seu DPS (ex.: Pyro de Mavuika/Chevreuse ou Hydro de Furina)', 'Necessário para Iansan reagir e ativar os +40% de Dano do Pergaminho do Herói'],
      ['Entre com Iansan e pressione E → 1 toque no Ataque Normal (Pisada Veloz)', 'Ativa os +20% de ATQ da Passiva A1 e os +40% de Dano Elemental do Pergaminho'],
      ['Ative imediatamente o Supremo Os Três Princípios do Poder (Q)', 'Inicia o Marcador Cinético com barra cheia (+690 a +810 ATQ Plano!)'],
      ['Troque para um DPS que se mova em combate (Varesa, Mavuika, Clorinde)', 'Os mergulhos, giros de moto e investidas mantêm a barra acima de 42 pontos o tempo todo!'],
      ['Evite usar com DPS totalmente parados (como Neuvillette ou arqueiros imóveis)', 'Se o personagem ativo ficar parado, a barra cinética cai abaixo de 42 e o buff de ATQ diminui'],
    ],
    weaponPicks: [
      {
        name: 'Sinfonista de Aromas',
        best: true,
        why: 'Teto absoluto de suporte: 608 ATQ Base, +24% ATQ fora de campo e a mini-cura da Passiva A4 de Iansan ativa os **+32% de ATQ extra para o DPS ativo**!',
      },
      {
        name: 'Lança de Favonius',
        why: 'A melhor escolha 4★ na prática: alto ATQ Base (565), +30,6% Recarga e 3 partículas claras para toda a equipe.',
      },
      {
        name: 'Luz do Cortador de Grama',
        why: 'Converte toda a Recarga de Energia de Iansan em ATQ%, batendo 3.000 de ATQ e 200% de Recarga simultaneamente!',
      },
    ],
    artifactPicks: [
      {
        name: 'Pergaminho do Herói da Cidade de Cinzas',
        best: true,
        why: 'Como Iansan é de Natlan, entrega **+40% de Bônus de Dano Elemental** além dos +810 de ATQ Plano (um pacote completo de suporte!).',
      },
      {
        name: 'Antigo Ritual Real',
        why: 'Usado quando outro suporte de Natlan (como Xilonen ou Citlali) já carrega o Pergaminho na mesma equipe (+20% ATQ extra!).',
      },
    ],
    constellations: [
      ['C1 · Todo Começo é Difícil', 'A cada 6 pontos de Espírito da Noite consumidos por Iansan em combate, ela recupera **+15 de Energia Elemental** (a cada 18 s — derruba drasticamente a necessidade de Recarga!).'],
      ['C2 · Proibido Preguiça no Treino!', 'Usar o Supremo ativa automaticamente os +20% de ATQ da Passiva A1 e concede **mais +30% de ATQ para o personagem ativo**!'],
      ['C3 · Plano Nutricional Científico', 'Nível da Habilidade Elemental Investida Trovejante +3.'],
      ['C4 · O Segredo é um Passo Atrás do Outro', 'Quando o DPS ativo usa o Supremo, Iansan ganha acúmulos que devolvem Espírito da Noite extra sempre que há transbordo na barra.'],
      ['C5 · Ainda Não Cheguei ao Limite!', 'Nível do Supremo Os Três Princípios do Poder +3 (eleva o teto do buff de +690 para **+810 de ATQ Plano**!).'],
      ['C6 · Treinamento do Coletivo da Fartura', 'Aumenta a duração do Supremo para **15 s** e, sempre que Iansan restaura Espírito da Noite além do máximo, o personagem ativo ganha **+25% de Bônus de Dano por 3 s**!'],
    ],
    strengths: [
      'Sem "Circle Impact": o buff acompanha o seu DPS pelo mapa inteiro, perfeito contra chefes móveis do Abismo',
      'Diferentemente de Bennett, escala com **ATQ Total** (então Relógio/Cálice/Coroa de ATQ% aumentam diretamente o buff!)',
      'Abastece rapidamente os 200 pontos de Espírito de Luta de Mavuika por consumir muito Espírito da Noite',
    ],
    weaknesses: [
      'Perde metade do buff se o DPS principal ficar parado sem se mover nem consumir Espírito da Noite',
    ],
    partners: [
      { slug: 'varesa', why: 'A dupla mais sinérgica de Natlan: Varesa transborda a barra cinética de Iansan continuamente (ativando até os +25% Dano da C6!).' },
      { slug: 'mavuika', why: 'Os giros da Flamocicleta de Mavuika mantêm 100% da barra cinética e Iansan carrega o Supremo de Mavuika num piscar de olhos!' },
      { slug: 'chevreuse', why: 'Forma o trio de Sobrecarga livre de Bennett (Varesa/Clorinde/Mavuika + Iansan + Chevreuse).' },
      { slug: 'clorinde', why: 'As estocadas constantes de Empalar a Noite sustentam a energia cinética durante toda a janela de 7,5 s.' },
    ],
  },
  ...EXTRA_CHARACTERS,
]

export const CHARACTER_BY_SLUG: Record<string, GiCharacter> = Object.fromEntries(CHARACTERS.map((c) => [c.slug, c]))
