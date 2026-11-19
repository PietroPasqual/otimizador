/**
 * Guias de Arknights: Endfield, escritos por nós em português a partir do site oficial, da Endfield Talos Wiki
 * e dos guias do Endfield Hub, Prydwen e Icy Veins (as regras de combate, sets e reação batem nas fontes).
 */

import { STARTER_TEAMS, TEAM_PER_ELEMENT } from './teams'

export type GuideShowcase = 'gear-sets' | 'weapon-types'

export interface GuideSection {
  title: string
  body: string[]
  list?: string[]
  /** vitrine visual renderizada no fim da seção (sets T4 com peças ou categorias de arma) */
  showcase?: GuideShowcase
  /** times (pelo nome) mostrados no fim da seção */
  teams?: string[]
}

export interface Guide {
  slug: string
  title: string
  lead: string
  sections: GuideSection[]
}

export const GUIDES: Guide[] = [
  {
    slug: 'primeiros-passos',
    title: 'Primeiros passos',
    lead: 'Como funcionam o time de quatro, as quatro habilidades de cada operador, a barra de SP compartilhada e o que priorizar no começo.',
    sections: [
      {
        title: 'O jogo',
        body: [
          'Arknights: Endfield é um RPG de ação em 3D da GRYPHLINE e da Hypergryph, no mesmo universo de Arknights. Saiu no mundo todo em 22/01/2026 para PC, PS5, iOS e Android, e os dados deste site estão atualizados para a versão 1.6.',
          'Em campo você controla um operador de cada vez num esquadrão de quatro, enquanto os colegas acompanham em tempo real, atacam junto e disparam habilidades combo quando o gatilho aparece. Além do combate, há o sistema de fábrica (AIC), onde são forjados os equipamentos de tier alto e os consumíveis de exploração.',
        ],
      },
      {
        title: 'As quatro habilidades',
        body: ['Todo operador tem a mesma estrutura de combate, e quase toda build nasce de fazer as quatro peças girarem em sequência:'],
        list: [
          'Ataque básico: termina num Final Strike, um golpe pesado que em vários kits é o gatilho obrigatório do combo (como Laevatain, Perlica, Ardelia, Avywenna e Yvonne) e recupera uma fração de SP.',
          'Habilidade de batalha: consome SP da barra compartilhada do time. É por ela que a maioria dos operadores aplica Infusões Arts, status Físicos, curas ou debuffs principais.',
          'Habilidade combo: não custa SP nem está sempre livre — ela acende na tela quando a condição específica do operador acontece (um Final Strike, uma reação Arts, um acúmulo de Vulnerável ou o operador controlado sofrer dano) e entra em recarga depois de usada.',
          'Ultimate: carrega com a Energia acumulada usando habilidades de batalha e combos. Algumas são baratas e giram rápido para manter buffs; outras concentram a janela principal de explosão do time.',
        ],
      },
      {
        title: 'SP: a moeda única do time',
        body: [
          'O time inteiro divide uma única barra de SP. Se dois operadores caros disputam o mesmo SP sem bateria, a rotação trava logo nos primeiros segundos e ninguém carrega a Ultimate a tempo.',
          'É por isso que Vanguardas (Akekuri, Alesh, Arclight, Pogranichnik e Camille) aparecem na maioria das composições: elas transformam combos e Ultimates em SP extra para o time inteiro, e o set Frontiers converte essa recuperação de SP em +16% de dano do esquadrão.',
          'Na ficha de cada operador você encontra a ordem recomendada para subir as habilidades, resumida das simulações do Endfield Hub para não gastar materiais em golpes secundários.',
        ],
      },
      {
        title: 'Raridade, atributos e classes',
        body: [
          'Os operadores são 4★, 5★ ou 6★, mas raridade menor não significa inútil: Antal, Akekuri, Chen Qianyu, Perlica, Wulfgard, Alesh e Estella fecham lacunas reais mesmo em times de topo. O Endministrator é 6★ gratuito e segue forte em times Físicos e de Shatter.',
          'Cada operador escala com um Atributo Principal (Força, Agilidade, Intelecto ou Vontade) e um Secundário. A classe (Vanguarda, Guarda, Atacante, Conjurador, Defensor ou Suporte) resume o papel em campo, mas quem define a sinergia é o elemento, o gatilho do combo e o tipo de multiplicador que o kit entrega.',
        ],
      },
    ],
  },
  {
    slug: 'elementos-e-reacoes',
    title: 'Elementos, infusões e reações',
    lead: 'Infusões acumuladas, Arts Burst, as quatro reações elementais, o sistema Físico de Vulnerável e como os multiplicadores se somam.',
    sections: [
      {
        title: 'Infusões e Arts Burst',
        body: [
          'Golpes de Calor, Crio, Elétrico e Natureza (os quatro elementos Arts) deixam uma Infusão no inimigo, do mesmo elemento do golpe. Quando um segundo acúmulo do mesmo elemento acerta um alvo que já tinha aquela Infusão, ocorre um Arts Burst — um estouro elemental imediato que também enche até 4 acúmulos.',
          'Muitos carregadores dependem de acúmulos específicos: Laevatain absorve Infusões de Calor para encher Melting Flame; Last Rite precisa de 3 acúmulos Crio antes do combo Winter’s Devourer; Typhoeus consome Infusões de Natureza para gerar Sign e flechas; Zhuang Fangyi consome Eletrificação. Evite misturar dois consumidores que disputam os mesmos acúmulos sem quem reponha.',
        ],
      },
      {
        title: 'As quatro reações Arts',
        body: [
          'Quando um elemento Arts acerta um inimigo que já carregava Infusão de OUTRO elemento Arts, todos os acúmulos viram uma reação. O tipo da reação é sempre o do elemento que entrou por último, e o nível da reação (Lv. 1 a 4) cresce com quantos acúmulos foram consumidos:',
        ],
        list: [
          'Calor sobre outra Infusão -> Combustão: aplica dano contínuo de Calor ao longo do tempo; alimenta o bônus do set Hot Work e o combo Seethe de Laevatain.',
          'Crio sobre outra Infusão -> Solidificação: imobiliza alvos comuns; essencial para combos como Yvonne, Snowshine, Alesh e para preparar Shatter.',
          'Elétrico sobre outra Infusão -> Eletrificação: faz o alvo sofrer mais dano Arts; ativa o set Pulser Labs (+50% Elétrico) e é consumida por Arclight, Zhuang Fangyi e Argent Flow.',
          'Natureza sobre outra Infusão -> Corrosão: reduz progressivamente a resistência elemental do inimigo; ativa o bônus de Natureza do Hot Work e o combo Dolly Rush de Ardelia.',
        ],
      },
      {
        title: 'O lado Físico: Vulnerável e Status',
        body: [
          'Dano Físico não gera Infusão Arts: os aplicadores Físicos acumulam marcas de Vulnerável no inimigo (até 4 acúmulos). Em cima dessas marcas entram os quatro efeitos Físicos:',
        ],
        list: [
          'Lift: ergue o inimigo no ar e soma acúmulo de Vulnerável (Chen Qianyu, Mi Fu, Estella, Gilberta em combo).',
          'Knock Down: derruba o inimigo e quebra postura com alto Stagger (Ember, Lifeng, Da Pan).',
          'Crush: consome todos os acúmulos de Vulnerável de uma vez num golpe pesado cujo multiplicador escala com os acúmulos gastos (Endministrator, Da Pan, Mi Fu, Argent Flow).',
          'Breach: consome os acúmulos de Vulnerável aplicando o debuff Breach (especialidade de Pogranichnik), um multiplicador separado que aumenta o dano Físico sofrido pelo alvo.',
          'Shatter: acontece quando um Status Físico acerta um inimigo que está em Solidificação, estilhaçando o gelo com dano alto — base dos times de Ice Crusher com Alesh e Estella.',
        ],
      },
      {
        title: 'Multiplicadores que não competem entre si',
        body: [
          'Em vez de empilhar cinco fontes do mesmo bônus, os melhores times combinam multiplicadores de famílias diferentes:',
        ],
        list: [
          'Suscetibilidade: aumenta todo o dano que o inimigo recebe daquele tipo (Físico, Arts ou um elemento). Fontes: Antal, Ardelia, Camille, Lifeng, Avywenna, Estella e Argent Flow (Físico/Arts via talento).',
          'Amp: aumenta o dano elemental causado pelos aliados em campo (Xaihi, Antal, Liino, Si).',
          'Breach / Corrosão: reduzem defesa ou resistência de forma distinta da Suscetibilidade comum.',
          'Link e Weaken: Link aumenta o dano do próximo golpe forte (habilidade de batalha ou Ultimate); Weaken reduz o dano que o inimigo causa no esquadrão.',
        ],
      },
    ],
  },
  {
    slug: 'combate-e-rotacao',
    title: 'Combate, combos e rotação',
    lead: 'Como encadear Final Strikes, janela de Stagger, ordem de posição no time e execução prática sem desperdiçar SP nem reações.',
    sections: [
      {
        title: 'Final Strike, Finisher e postura de Stagger',
        body: [
          'Cada sequência completa de ataque básico termina num Final Strike, que devolve SP e liga dezenas de combos (como Ardelia, Laevatain, Perlica, Avywenna, Yvonne e Zhuang Fangyi). Não cancele o último golpe antes do impacto com esquivas desnecessárias.',
          'Encher a barra branca de Stagger paralisa chefes e abre a janela de Finisher — momento de maior dano recebido pelo alvo, ideal para descarregar Ultimates caras como Laevatain, Yvonne, Last Rite, Mi Fu e Endministrator. Alguns chefes mostram Stagger Nodes no meio da barra que já disparam efeitos de Stagger como Flash and Dash de Akekuri.',
        ],
      },
      {
        title: 'Entendendo os quatro tipos de gatilho de combo',
        body: ['Nem todo combo acende do mesmo jeito; montar o esquadrão significa garantir que todos os gatilhos aconteçam naturalmente:'],
        list: [
          'Por Final Strike ou habilidade de colega: o operador controlado termina o combo básico ou acerta uma condição de colega (ex.: Endministrator liga Sealing Sequence quando outro membro acerta um combo).',
          'Por reação ou Infusão específica: Zhuang Fangyi pede Electric Infliction; Wulfgard pede qualquer Infusão Arts; Alesh pede consumo de reação/cristais; Fluorite acende com 2+ acúmulos de Crio ou Natureza.',
          'Por acúmulos Físicos ou Crush/Breach: Rossi pede alvo com Vulnerável + Infusão Arts; Mi Fu pede 3+ Vulnerável; Pogranichnik reage a Crush ou Breach.',
          'Por dano recebido ou carga inimiga (Defensores): Ember, Snowshine e Purrchena respondem quando o operador controlado leva golpe; Catcher responde a ataque carregado do inimigo ou HP abaixo de 40%.',
        ],
      },
      {
        title: 'Ordem de posição no esquadrão',
        body: [
          'Alguns kits leem explicitamente a ordem da equipe. O caso mais claro da versão 1.6 é Si: a habilidade Brushwork Realm e o talento Proxy’s Patronage observam quem está na Posição 01 — coloque um operador de Calor na Posição 01 se quiser que Si aplique Calor (para Laevatain), ou mantenha na Posição 01 um operador Crio (ou a própria Si) para rotação Crio e redução de recarga de combo na Posição 01.',
          'Do mesmo modo, lembre qual elemento precisa cair primeiro numa reação: para gerar Eletrificação com Perlica sobre Natureza, ou Combustão com Laevatain sobre Corrosão, a Infusão de base vem sempre antes da habilidade do detonador.',
        ],
      },
      {
        title: 'Ritmo de SP em luta real',
        body: [
          'A maioria das habilidades de batalha custa 100 SP — com exceções importantes como Mi Fu, cujo Qingbo Triplex alterna custo de 100 SP no primeiro movimento e 50 SP em Trail and Mangle com reembolso, ou Si após trocar Brushwork Realm para Initial Stroke / Inksoul (15 SP).',
          'Se o combo de bateria da sua Vanguarda pede ele próprio uma reação (caso de Alesh com Auger Angling ou Camille em Heartstake Thorn), abra a luta com o aplicador de Infusão barato antes de gastar duas barras seguidas no DPS.',
        ],
      },
    ],
  },
  {
    slug: 'equipamentos-e-artificing',
    title: 'Equipamentos, sets T4 e Artificing',
    lead: 'Os quatro espaços de equipamento, como o bônus de 3 peças deixa um espaço livre para atributo, e o catálogo completo dos 16 sets T4.',
    sections: [
      {
        title: 'Como funcionam os quatro espaços',
        body: [
          'Cada operador equipa quatro peças: Corpo (Armadura), Luvas e dois Kits. Ao contrário da maioria dos gachas, o bônus de conjunto em Arknights: Endfield ativa com apenas 3 peças do mesmo set — deixando o quarto espaço livre para uma peça avulsa.',
          'Por isso quase todas as builds nas fichas aparecem como “3 pç de um set + 1 pç avulsa”: as três peças fecham o efeito principal do conjunto, enquanto a quarta peça pode vir de qualquer outro set que traga exatamente o atributo principal (FOR, AGI, INT ou VON) e o substatus secundário (Dano de Habilidade, Taxa Crítica, Eficiência de Ultimate, Eficiência de Cura etc.) que faltam ao operador.',
        ],
      },
      {
        title: 'Nível de tier e Artificing',
        body: [
          'Os equipamentos de topo (Tier T4 dourado) são forjados no sistema AIC em dois patamares: AIC Fieldwork em nível 60 (ótimo conjunto inicial universal com +20% de dano e Eficiência de Ultimate +10%) e os outros quinze conjuntos especializados em nível 70.',
          'Em vez de depender de sorte cega em rolagens aleatórias de substatus do zero, os valores das peças são fixos por modelo de set e melhorados via Artificing no AIC, fundindo duplicatas de equipamento para evoluir os atributos das peças por estágios até o máximo.',
        ],
      },
      {
        title: 'Catálogo dos 16 sets T4 (Armadura, Luvas e Kit)',
        body: [
          'Abaixo estão todos os 16 conjuntos T4 do jogo em suas três peças canônicas (Corpo, Luvas e Kit), o nível base e a condição exata para ligar o bônus de 3 peças:',
        ],
        showcase: 'gear-sets',
      },
    ],
  },
  {
    slug: 'armas-e-essencias',
    title: 'Armas, atributos e Essências',
    lead: 'As cinco categorias de armas, por que o atributo da arma precisa casar com o operador, refinos R1–R5 e como escolher Essências.',
    sections: [
      {
        title: 'Categorias de arma',
        body: [
          'Cada operador usa exclusivamente uma categoria de arma: Espada, Espadão, Lança, Canhão de Mão ou Unidade Arts. Nas fichas oficiais, Arcane aparece listada com Funil, mas dentro do combate ela equipa as armas e usa os encaixes da categoria Unidade Arts.',
          'Uma arma sempre traz três camadas de atributo fixo em nível máximo — ATK Base + Atributo de Personagem (Força, Agilidade, Intelecto, Vontade ou Atributo Principal) + Substat Secundário (ATK %, Taxa Crítica, Dano Elemental/Físico/Arts, Arts Intensity, Eficiência de Cura ou de Ultimate) — além da habilidade passiva própria.',
        ],
      },
      {
        title: 'As 5 categorias em imagens',
        body: ['Veja os ícones oficiais de cada categoria e os exemplos principais disponíveis no catálogo de 72 armas da versão 1.6:'],
        showcase: 'weapon-types',
      },
      {
        title: 'Assinatura contra alternativas 5★ e 4★',
        body: [
          'As armas de assinatura 6★ trazem a combinação exata de Atributo Principal + passiva sob medida para o gatilho do operador (como Forgeborn Scathe para Laevatain, Khravengger para Last Rite ou Jade Vessel para Si). Mesmo assim, armas de passe e de banner padrão 5★ e 6★ funcionam muito bem quando respeitam dois critérios:',
        ],
        list: [
          'Casar o Atributo Principal: armas que dão "Atributo principal +" (como Exemplar, JET, White Night Nova, Wedge e Detonation Unit) se adaptam ao atributo dominante de quem equipa, servindo para vários operadores.',
          'Conferir o gatilho da passiva: não adianta equipar Never Rest num operador que não recupera SP, nem Stanza of Memorials num mono-elemento — o bônus só acende quando a condição real acontece na luta.',
          'Refinos R1 a R5: nos cálculos padrão do Endfield Hub, armas 6★ são comparadas em R1 e armas 5★ / 4★ costumam entregar bom valor já em R1 ou com cópias gratuitas de evento/troca (como Dessert Moment de Purrchena).',
        ],
      },
      {
        title: 'Essências e encaixes',
        body: [
          'Cada arma possui três linhas de atributos passivos que podem ser potencializadas ao encaixar uma Essência compatível. Uma Essência perfeita espelha os mesmos três traços da arma (Atributo, Status secundário e família da Passiva, como Flow, Suppression, Infliction, Detonate, Twilight, Efficacy ou Medicant).',
          'Antes de gastar recursos gravando Essências, confirme qual arma 6★ ou 5★ vai ficar definitiva naquele operador — trocar de arma exige outra Essência com o conjunto correspondente de três traços.',
        ],
      },
    ],
  },
  {
    slug: 'times',
    title: 'Times e sinergias',
    lead: 'Como equilibrar aplicador, detonador, bateria de SP e sobrevivência — com times gratuitos para começar e um time de ponta por elemento.',
    sections: [
      {
        title: 'A fórmula de um bom esquadrão',
        body: [
          'Quase todo time funcional em Endfield segue o mesmo esqueleto: um DPS principal (que consome o elemento ou os acúmulos de Vulnerável), um aplicador ou sub-DPS compatível, uma bateria de SP ou segundo suporte de multiplicadores distintos, e alguém para manter cura/escudo ou agrupamento.',
          'Antes de copiar um time da lista, cheque dois pontos: primeiro, ninguém pode “roubar” a reação ou os acúmulos que o carregador precisa (por exemplo, um aplicador de elemento diferente atrapalhando os 3 acúmulos Crio da Last Rite); segundo, o SP gerado precisa pagar as habilidades de batalha na rotação.',
        ],
      },
      {
        title: 'Para quem não gasta (4★, 5★ e gratuitos)',
        body: [
          'Estes times usam quase só operadores 4★ e 5★ além do Endministrator gratuito. São excelentes pontos de partida e continuam competitivos quando os 6★ chegam, bastando trocar uma peça por vez:',
        ],
        teams: STARTER_TEAMS,
      },
      {
        title: 'Um time referência por elemento',
        body: [
          'Se você já tirou um 6★ limitado ou quer focar sua conta num elemento específico, estas são as composições sugeridas pelo Endfield Hub na versão 1.6:',
        ],
        teams: Object.values(TEAM_PER_ELEMENT),
      },
    ],
  },
]

export const GUIDE_BY_SLUG: Record<string, Guide> = Object.fromEntries(GUIDES.map((g) => [g.slug, g]))

