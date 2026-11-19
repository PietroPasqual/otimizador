/**
 * Guias de sistemas de Silver Palace, em português. Resumo e tradução nossa dos guias do Silver Palace Meta
 * (https://www.silverpalacemeta.com/guides), conferidos em novembro de 2026, sobre a build do beta "Dichotomy".
 */

export interface GuideBlock {
  h?: string
  p?: string[]
  list?: string[]
  table?: { head: string[]; rows: string[][] }
}

export interface Guide {
  slug: string
  title: string
  summary: string
  /** categoria curta, para o selo */
  tag: string
  minutes: number
  /** página de origem no Silver Palace Meta */
  source: string
  blocks: GuideBlock[]
}

export const GUIDES: Guide[] = [
  {
    slug: 'visao-geral',
    title: 'Silver Palace: o que é e como funciona',
    summary: 'Lançamento, plataformas, o ciclo de combate e o vocabulário básico para começar.',
    tag: 'Básico',
    minutes: 5,
    source: '/guides/combat',
    blocks: [
      {
        p: [
          'Silver Palace é um RPG de ação gacha da Elementa, ambientado em Silvernia, uma cidade vitoriana movida a Silverium. Você joga como o Detetive (Hugin ou Munin, à sua escolha), que volta à cidade depois de três anos para investigar a morte de alguém próximo.',
          'O lançamento global está marcado para 14 de dezembro de 2026, no PC, PlayStation 5, iOS e Android, ao mesmo tempo. As informações deste site vêm do segundo beta fechado, "Dichotomy" (julho a agosto de 2026): números e kits ainda podem mudar até o lançamento.',
        ],
      },
      {
        h: 'O ciclo do combate',
        p: [
          'O combate gira em torno de uma corrente só: aparar → atordoar → Executar → Silverdrip → Energia do Reator → Assalto Tático → recomeçar.',
        ],
        list: [
          'Aparar (um toque, não segurar) desvia o golpe e esvazia a barra de atordoamento do inimigo.',
          'Ataques que não podem ser aparados (agarrões, áreas grandes, brilho vermelho) pedem esquiva; a esquiva perfeita desacelera o tempo para um contra-ataque grátis.',
          'Com a barra de atordoamento vazia, abre-se a Execução: o maior golpe da rotação, que ainda buffa o time e carrega Silverdrip.',
          'Silverdrip acelera a Energia do Reator, que vai até III barras.',
          'Com pelo menos uma barra, trocar de personagem dispara o Assalto Tático de quem entra, e com ele os Catalisadores equipados.',
        ],
      },
      {
        h: 'O time',
        p: [
          'Um time tem quatro personagens e só um fica em campo por vez. Os outros três contribuem com buffs, com o Assalto Tático e com o Atributo de Reator que trazem. Por isso montar time é uma decisão de verdade, e não só juntar os quatro mais fortes: veja o guia de montagem de time.',
        ],
      },
      {
        h: 'Palavras que aparecem em toda ficha',
        table: {
          head: ['Termo', 'O que é'],
          rows: [
            ['Atributo de Reator', 'O tipo de dano (Ignis, Glacies, Fulmen, Gravitas, Radiatio, Alba, Ferrugo) e o Efeito de Ressonância que o personagem dispara.'],
            ['Estilo de Combate', 'A função na luta: DPS de habilidade, DPS de ressonância, quebrador, suporte ou sobrevivência.'],
            ['Identidade', 'Arquétipo de personalidade que decide quais Motives dão efeito especial e quais materiais de evolução o personagem usa.'],
            ['Motive', 'O equivalente às armas, tirado no banner de Motives.'],
            ['Epifania', 'Uma peça por personagem, com efeito fixo; é a única parte do equipamento com substats que variam.'],
            ['Implementos', 'Quatro peças (cabeça, pescoço, arma secundária, acessório) com stats fixos e bônus de set.'],
            ['Catalisadores', 'Três por personagem, encaixados no Reator; disparam no Assalto Tático.'],
            ['Psyches', 'As "constelações": seis melhorias desbloqueadas com cópias do personagem.'],
          ],
        },
      },
    ],
  },
  {
    slug: 'estilos-e-identidades',
    title: 'Estilos de Combate, Identidades e Atributos',
    summary: 'Três sistemas diferentes em cada personagem, e por que confundir um com o outro é o erro mais comum.',
    tag: 'Sistemas',
    minutes: 5,
    source: '/guides/combat-styles',
    blocks: [
      {
        p: [
          'Todo personagem carrega três rótulos ao mesmo tempo, e nenhum deles decide os outros dois. O Estilo de Combate é a função na luta; o Atributo de Reator é o tipo de dano; a Identidade é um arquétipo de personalidade que liga o personagem a efeitos de Motive e a materiais de evolução.',
        ],
      },
      {
        h: 'Os cinco Estilos de Combate',
        table: {
          head: ['Estilo', 'O que faz', 'No elenco'],
          rows: [
            ['DPS de habilidade (Striker DPS)', 'Dano das próprias habilidades, quase sempre por crítico, sem depender da ressonância do time.', '3'],
            ['DPS de ressonância (Resonance DPS)', 'Enche o medidor de ressonância e amplifica o efeito que dispara quando ele enche.', '2'],
            ['Quebrador (Break Suppressor)', 'Esvazia a barra de atordoamento para abrir a Execução.', '3'],
            ['Suporte (Combat Support)', 'Pouco dano próprio; buffs para o time e debuffs no inimigo.', '5'],
            ['Sobrevivência (Survival & Healing)', 'Mantém o time de pé com escudo ou cura.', '2'],
          ],
        },
        p: [
          'A divisão que importa é entre os dois DPS. O de habilidade bate forte independentemente do resto do time; o de ressonância só rende se o time encher o medidor do atributo dele, e escala com Coeficiente e Multiplicador de Amplitude, não com Taxa e Dano Crít.',
          'O quebrador vale mais do que parece: a Execução é o maior golpe da rotação, buffa o time, carrega Silverdrip e deixa o inimigo Enfraquecido. Por isso os três quebradores causam dano de verdade.',
        ],
      },
      {
        h: 'As seis Identidades',
        table: {
          head: ['Identidade', 'Arquétipo'],
          rows: [
            ['Herói (Hero)', 'Lidera pelo exemplo e carrega as decisões difíceis.'],
            ['Guardião (Guardian)', 'Defende um ideal com devoção feroz.'],
            ['Fora da lei (Outlaw)', 'Movido por ambição, faz o que for preciso.'],
            ['Vítima (Victim)', 'Preso ao passado. Ainda sem personagem jogável, mas já há Motives e materiais.'],
            ['Salvador (Saviour)', 'Desafia a morte e o destino, e paga o preço.'],
            ['Testemunha (Witness)', 'Observa, registra e passa a história adiante.'],
          ],
        },
        p: [
          'A Identidade não diz a função: há Salvadores e Guardiões em estilos diferentes. Use-a para escolher Motives e planejar materiais, nunca para adivinhar o papel do personagem.',
        ],
      },
      {
        h: 'Os sete Atributos de Reator',
        p: [
          'Ignis (fogo), Glacies (gelo), Fulmen (eletricidade), Gravitas (gravidade), Radiatio (radiação), Alba (matéria pura) e Ferrugo (Silverium contaminado). Seis têm personagem jogável; Ferrugo ainda não tem. Não há fraquezas nem reações entre atributos: o que importa é a ressonância (veja o guia de ressonância).',
        ],
      },
      {
        h: 'Como usar os três juntos',
        list: [
          'Filtre primeiro pelo Estilo: cubra dano, atordoamento, buff e sustento.',
          'Depois alinhe o Atributo para somar bônus de ressonância e efeitos de mesmo atributo.',
          'Olhe a Identidade só ao escolher Motives e ao planejar o farm de materiais.',
        ],
      },
    ],
  },
  {
    slug: 'ressonancia',
    title: 'Ressonância: os sete efeitos',
    summary: 'Silver Palace não tem reações elementais. Cada atributo enche o próprio medidor no inimigo e dispara um efeito ao completar.',
    tag: 'Sistemas',
    minutes: 6,
    source: '/guides/resonance',
    blocks: [
      {
        p: [
          'Em vez de reações elementais, cada atributo que o time usa ganha um medidor no inimigo, logo abaixo das barras de vida e de atordoamento. Causar dano Ignis enche o medidor Ignis daquele inimigo; quando ele completa, dispara o Efeito de Ressonância do atributo.',
          'O medidor é por alvo e por atributo: o trabalho feito num inimigo não passa para o próximo, e alternar entre dois atributos enche dois medidores pela metade da velocidade. Um medidor pela metade não faz nada. Por isso, insistir num atributo rende mais do que espalhar o dano.',
        ],
      },
      {
        h: 'Os efeitos',
        table: {
          head: ['Atributo', 'Efeito', 'O que faz'],
          rows: [
            ['Ignis', 'Extreme Heat', 'Explosão de dano Ignis enorme no alvo; metade desse dano espalha para os inimigos em volta.'],
            ['Glacies', 'Zero Degrees', 'O alvo toma dano Glacies leve e contínuo por 5 s.'],
            ['Fulmen', 'Superconductor', 'O alvo fica Sobrecarregado e toma dano Fulmen extra a cada golpe recebido.'],
            ['Gravitas', 'Dark Star', 'Campo de Gravidade que puxa os inimigos em volta e causa dano leve por 5 s.'],
            ['Radiatio', 'Decay', 'Zona de Decaimento que causa dano leve a todos dentro por 5 s.'],
            ['Alba', 'Disintegration', 'Cada golpe gera Infecção; a cada 3, uma explosão grande de dano Alba.'],
            ['Ferrugo', 'Purification', 'Dois golpes de dano moderado, com 2 s de intervalo.'],
          ],
        },
        p: [
          'Extreme Heat, Dark Star e Decay alcançam outros inimigos: Ignis, Gravitas e Radiatio crescem em salas cheias. Superconductor e Zero Degrees são pressão em alvo único, e Superconductor premia quem ataca rápido, porque paga por golpe.',
          'No texto do jogo, os nomes Alba e Ferrugo aparecem trocados nesses dois efeitos; os ícones indicam o contrário, e é a leitura dos ícones que usamos aqui. A questão segue em aberto até o lançamento.',
        ],
      },
      {
        h: 'Quem dispara cada efeito',
        table: {
          head: ['Atributo', 'Personagens'],
          rows: [
            ['Ignis', '"Cinderella", Red Rose, Alf'],
            ['Glacies', 'Bentham, Argos, Gratia'],
            ['Fulmen', 'Rex, Lorin, Grimm'],
            ['Gravitas', 'Hugin, Munin'],
            ['Radiatio', 'Captain Kaboom, Firtho'],
            ['Alba', 'Cynthia II, Gucia'],
            ['Ferrugo', 'Ninguém ainda'],
          ],
        },
      },
      {
        h: 'Montando em volta da ressonância',
        list: [
          'Os DPS de ressonância (Rex e Bentham) fazem o efeito do atributo deles acertar duas vezes a mais: o dano deles mora aí.',
          'Coeficiente de Amplitude é a "taxa crítica" dos Efeitos de Ressonância, e Multiplicador de Amplitude é o "dano crítico". Num time de DPS de habilidade, quase não valem nada.',
          'Exploração de Quebra também acelera o enchimento dos medidores: mais efeitos por luta.',
          'Salas cheias favorecem Extreme Heat, Dark Star e Decay; chefes favorecem Superconductor.',
        ],
      },
    ],
  },
  {
    slug: 'montagem-de-time',
    title: 'Montagem de time',
    summary: 'Quatro personagens, um em campo: a janela de 40 segundos, o limite de Poder e por que alinhar o atributo compensa.',
    tag: 'Times',
    minutes: 6,
    source: '/guides/team-building',
    blocks: [
      {
        p: [
          'Em resumo: escolha um DPS; ponha pelo menos um dos cinco personagens que buffam o time já no kit base; alinhe o Atributo de Reator do maior número possível de membros; e aceite que o limite de Poder só deixa dois Reatores completos.',
        ],
      },
      {
        h: 'Buff de kit base contra buff de Psyche',
        p: [
          'Todos os 15 personagens têm algum efeito para o time inteiro, mas a maioria está atrás de Psyches (cópias). Só cinco buffam o time com o que você tem ao ganhar o personagem:',
        ],
        table: {
          head: ['Personagem', 'Atributo', 'O que o kit base dá ao time'],
          rows: [
            ['Gratia', 'Glacies', 'Escudo de 40% do HP dela por 20 s; +12% de ATK por 40 s a cada ressonância Glacies.'],
            ['Firtho', 'Radiatio', '+1,5% de ATK por acúmulo (até 8) por 40 s, com cura contínua.'],
            ['Argos', 'Glacies', '+1000 de ATK (e até +150 pelo HP dele) por 40 s depois da Ultimate.'],
            ['Red Rose', 'Ignis', '+3% de dano Ignis por Rose Bloom que explode (até 5) por 40 s.'],
            ['Gucia', 'Alba', '+10% de Coeficiente de Amplitude por 40 s depois da Ultimate.'],
          ],
        },
      },
      {
        h: 'A janela de 40 segundos',
        p: [
          'Dos 31 efeitos de time do elenco, 22 duram exatamente 40 s, e o gatilho mais comum é a Ultimate. A ideia é empilhar tudo numa janela só: abra com as Ultimates dos suportes e gaste a janela no DPS. Por isso Eficiência de Ultimate aparece em todo equipamento de suporte: carregar mais rápido encurta o intervalo entre janelas.',
          'Na prática, num núcleo Glacies de Bentham, o ciclo segue uma ordem fixa antes de passar o controle para o carregador: comece garantindo uma ressonância Glacies com Gratia para ligar os +12% de ATK por 40 s, dispare a Ultimate de Argos (+1000 a +1150 de ATK por 40 s) e em seguida a Ultimate de Gucia (+10% de Coeficiente de Amplitude por 40 s). Com todos os buffs correndo juntos no relógio de 40 s, traga Bentham para multiplicar Zero Degrees.',
        ],
      },
      {
        h: 'O limite de Poder: dois Reatores completos',
        p: [
          'Cada personagem encaixa até três Catalisadores no Reator. O primeiro custa 1 de Poder, o segundo 2 e o terceiro 4: um Reator completo custa 1 + 2 + 4 = 7. O time divide um limite único, que sobe com o Nível de Crise para 3, depois 7 e por fim 14.',
          'Com 14 de Poder no time, dois personagens fecham Reatores completos (7 + 7 = 14) enquanto os outros dois ficam com o Reator vazio — ou você divide em três parciais (como dois Reatores em 6 de Poder usando o encaixe 1 + 2 = 3 só onde há Catalisador chave, deixando os demais em 1 ou 3). Escolher quais dois recebem o terceiro encaixe de custo 4 (em geral o DPS e o suporte em volta de quem a janela é montada) é a decisão de verdade.',
        ],
      },
      {
        h: 'Compartilhar o Atributo de Reator',
        p: ['Não há reações nem vantagens entre atributos, então não existe motivo defensivo para espalhar. Existe motivo ofensivo para concentrar: seis efeitos só pagam a aliados do mesmo atributo.'],
        list: [
          'Um Motive: The Resurrection Mystery, +7% de dano (refino 1) a +14% (refino 5).',
          'Um set de Implementos: City Grime Alliance, +8% de dano.',
          'Quatro Epifanias (escolha uma): Frustrations of Youth (+50% de Dano Crít.), The Metamorphosis (+50% de Multiplicador de Amplitude), The Price of Safe Passage (até +30% de ATK) e The Hero\'s Shoulder (até +10% de dano do atributo).',
        ],
      },
      {
        h: 'Os núcleos que já existem',
        table: {
          head: ['Núcleo', 'DPS', 'Apoio'],
          rows: [
            ['Ignis', '"Cinderella"', 'Red Rose (buff), Alf (quebra)'],
            ['Glacies', 'Bentham', 'Argos (buff), Gratia (escudo), Gucia (Amplitude)'],
            ['Fulmen', 'Rex', 'Grimm (resistência), Lorin (quebra), Gucia (Amplitude)'],
            ['Gravitas', 'Hugin ou Munin', 'Sem suporte próprio: Captain Kaboom e buffers universais'],
          ],
        },
        p: ['Ainda não há números de dano públicos nem conteúdo final, então nenhuma lista de "melhores times" hoje é mais que um palpite. Os núcleos acima são o que os kits já garantem.'],
      },
    ],
  },
  {
    slug: 'equipamentos',
    title: 'Equipamentos: Implementos, Epifania e Catalisadores',
    summary: 'Equipamento de stats fixos, sem farm de substat: o que cada peça faz e os stats que os sets pedem.',
    tag: 'Sistemas',
    minutes: 6,
    source: '/guides/equipment',
    blocks: [
      {
        p: [
          'Silver Palace tirou o farm de substat aleatório. Além do Motive (a arma), cada personagem equipa uma Epifania, quatro Implementos e três Catalisadores no próprio Reator.',
          'Toda peça de um mesmo set, slot e raridade tem exatamente os mesmos stats. Uma cópia extra de um set que você já tem é idêntica à que está equipada, e a peça já chega no nível máximo. Ou seja: existe uma build ideal calculável por personagem, e o tempo vai para conseguir os sets certos, não para rolar de novo. É por isso que, para este jogo, o site traz guias em vez de otimizador.',
        ],
      },
      {
        h: 'Os slots',
        table: {
          head: ['Peça', 'Quantas', 'Observação'],
          rows: [
            ['Epifania', '1', 'Efeito fixo; é a única com substats que variam. Cópias aumentam os substats, não o efeito.'],
            ['Implementos', '4', 'Cabeça, pescoço, arma secundária e acessório. Set completo de 4 dá o bônus. Raridades do cinza ao roxo.'],
            ['Catalisadores', '3', 'No Reator do personagem; disparam no Assalto Tático. Custam Poder do limite do time.'],
          ],
        },
      },
      {
        h: 'Os stats que os sets pedem',
        table: {
          head: ['Stat', 'O que faz'],
          rows: [
            ['Eficiência de Ultimate', 'Velocidade de carga da Ultimate (a "Recarga de Energia" do jogo).'],
            ['Coeficiente de Amplitude', 'Chance de o dano de um Efeito de Ressonância ser multiplicado: a taxa crítica da ressonância.'],
            ['Multiplicador de Amplitude', 'O multiplicador aplicado quando isso acontece: o dano crítico da ressonância.'],
            ['Bônus de Atordoamento', 'Multiplica o atordoamento causado: Execução mais cedo.'],
            ['Exploração de Quebra', 'Acelera a redução de defesa e o acúmulo de ressonância: mais Efeitos de Ressonância por luta.'],
            ['Bônus de Dano', 'Em três sabores: universal, de atributo (ex.: dano Ignis) e de tipo de ataque (ex.: dano básico).'],
          ],
        },
        p: ['Quase todo set tem uma condição: passa de um valor de stat e ganha um efeito extra. Como os stats são fixos, bater essas metas é questão de combinar sets e Epifania, não de sorte.'],
      },
      {
        h: 'Catalisadores',
        list: [
          'Ofensivos: aumentam o dano de quem entra no Assalto Tático.',
          'De suporte: buffs ou cura para o time quando o Assalto Tático dispara.',
          'De redução: cortam DEF ou resistência do inimigo.',
          'De atributo: dano extra do Atributo de Reator; precisam bater com o atributo de quem usa.',
        ],
        p: [
          'O custo sobe a cada encaixe no mesmo Reator (1 + 2 + 4 = 7 no total), e o time divide um limite de 14. Em vez de tentar equipar 3 Catalisadores médios em todo mundo, o padrão é fechar dois Reatores de 7 de Poder (o DPS e o suporte principal) e deixar os outros dois aliados vazios — ou, enquanto falta Catalisador bom, gastar 1 + 2 = 3 num terceiro membro e abrir mão de um 3º encaixe de custo 4. Tirar um Catalisador devolve o Poder na hora. A maioria vem dos Testes de Avanço ("Mental Breakthrough"); o resto, de missões, exploração e inimigos de elite.',
        ],
      },
      {
        h: 'Qual set para quem',
        p: ['A ficha de cada personagem traz o melhor set de Implementos, a melhor Epifania e as alternativas, com o motivo de cada escolha.'],
      },
    ],
  },
  {
    slug: 'gacha',
    title: 'Gacha: Revelações, taxas e garantia',
    summary: 'Taxas, garantia de 100 (personagens) e 80 (Motives), as moedas de cada banner e o que fazer com as cópias.',
    tag: 'Contas',
    minutes: 4,
    source: '/guides/gacha',
    blocks: [
      {
        p: [
          'Cada tiro se chama Revelação. Personagens e Motives ficam em banners separados, com moedas separadas: tirar num banner não conta garantia no outro.',
        ],
      },
      {
        h: 'Taxas',
        table: {
          head: ['Raridade', 'Taxa base', 'Taxa média (com garantia)', 'Garantia'],
          rows: [
            ['Personagem 5★', '0,8%', '1,8%', 'O destaque em até 100 Revelações'],
            ['Conteúdo 4★', '6%', '13%', 'Pelo menos um a cada 10 Revelações'],
            ['Motive 3★', '93,2%', 'Iguais no grupo', 'O resto'],
          ],
        },
        p: [
          'O número a guardar é 0,8%: os 1,8% já incluem a garantia que te resgata no fim. Antes da garantia, todo 5★ é cara ou coroa entre o destaque e um padrão; perder não zera a garantia. No 4★, 50% de chance de ser um dos destaques, garantido em 20.',
          'Banners de Motive seguem a mesma estrutura, com garantia em 80 e 50% de chance de o 5★ ser o destaque. O banner padrão também garante em 80. Ainda não se sabe se a contagem passa de um banner para o outro.',
        ],
      },
      {
        h: 'Moedas',
        table: {
          head: ['Moeda', 'Banner'],
          rows: [
            ['Judgement Shot', 'Personagens limitados'],
            ['Deduction Shot', 'Motives limitados'],
            ['Standard Shot', 'Personagens padrão'],
            ['Bullet of Insight', 'Motives padrão'],
          ],
        },
        p: ['Todas custam 360 Cristais de Reator no Argent Docks: um tiro de 10 sai por 3.600, e a garantia de 100 por 36.000.'],
      },
      {
        h: 'Cópias e Fragmentos Mentais',
        list: [
          'A primeira cópia de um 5★ dá 20 Fragmentos Mentais (Mind Shards).',
          'As 6 cópias seguintes viram as Psyches e ainda dão 20 Fragmentos cada.',
          'Da 7ª cópia em diante, cada uma vale 50 Fragmentos.',
          '12 Fragmentos trocam por um tiro de qualquer banner; 90 compram um item "Mystery" do personagem.',
        ],
      },
      {
        h: 'Em quem gastar',
        p: [
          'O Detetive vem garantido, então a decisão começa no segundo 5★. O destaque do primeiro banner é "Cinderella"; no banner padrão, os 5★ possíveis são Cynthia II, Rex e Gratia, sem como escolher entre eles. Leia as fichas antes de gastar: veja quem combina com o time que você quer montar.',
        ],
      },
    ],
  },
]

export const GUIDE_BY_SLUG: Record<string, Guide> = Object.fromEntries(GUIDES.map((g) => [g.slug, g]))
