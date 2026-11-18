/**
 * Guias práticos do sistema e das ferramentas de Zenless Zone Zero.
 * Todas as chaves em `sets` referenciam `SET_BY_KEY` em `../sets.ts`.
 */

export interface ZzzGuideSection {
  title: string
  body: string[]
  list?: string[]
  /** Chaves de sets de discos (`SET_BY_KEY`) exibidos em cartões com ícone + efeito 2p e 4p. */
  sets?: string[]
}

export interface ZzzGuide {
  slug: string
  title: string
  lead: string
  sections: ZzzGuideSection[]
}

export const ZZZ_GUIDES: ZzzGuide[] = [
  {
    slug: 'primeiros-passos',
    title: 'Primeiros passos em Zenless Zone Zero',
    lead: 'Como funcionam as especialidades, a energia, a janela de atordoamento e a habilidade adicional que amarra cada trio.',
    sections: [
      {
        title: 'As especialidades no time',
        body: [
          'Um time tem 3 agentes que se revezam em campo por troca manual, Quick Assist (quando uma habilidade abre o botão de troca brilhando) e Assistência defensiva ou evasiva (aparando o brilho amarelo ou vermelho do chefe). Cada especialidade cumpre um papel claro:',
        ],
        list: [
          'Ataque: DPS de dano direto que escala com ATK, Taxa Crítica, Dano Crítico e Bônus Elemental ou PEN Ratio.',
          'Anomalia: enche a barra elemental do inimigo até disparar Assalto, Choque, Queimadura, Congelamento/Estilhaço, Corrupção, Windswept ou Luminize. Escala com Maestria e Proficiência de Anomalia.',
          'Ruptura: causa dano Sheer, que ignora a DEF do inimigo; a maior parte desse atributo vem convertida de HP Máx. (por exemplo, Yixuan, Yidhari, Manato e Starlight - Billy), usando Adrenalina no lugar da barra comum de energia.',
          'Armeiro (Armorer, especialidade da Claret): baseada em Sharpness (no lugar de energia comum) e escalonamento em DEF.',
          'Atordoamento: gera Daze para encher a barra sob a vida do chefe. Quando o chefe atordoa, entra na janela de Chain Attack e sofre o multiplicador de atordoamento (150% base, podendo passar disso com kits como o da Lycaon e da Norma).',
          'Suporte e Defesa: entregam buffs de ATK, Sheer Force, Dano Crítico, Bônus de Dano, Redução de DEF/RES ou escudos e proteção para o resto do trio.',
        ],
      },
      {
        title: 'Energia, Chain Attack e Ultimate',
        body: [
          'Ataques básicos, esquivas e assistências enchem energia aos poucos para liberar o EX Special. Ativar o EX Special ou atingir o chefe atordoado com um golpe pesado dispara a cadeia de Chain Attacks.',
          'Desde a versão 1.4, cada agente tem o seu próprio medidor de Decibéis (3.000 para a Ultimate) em vez de um medidor único compartilhado — por isso suportes e atordoadores também usam a Ultimate livremente sem roubar o Burst do DPS.',
        ],
      },
      {
        title: 'Habilidade Adicional e montagem de trio',
        body: [
          'Além da Passiva Central (núcleo A–F), quase todo agente tem uma Habilidade Adicional que só liga se pelo menos um colega do trio cumprir o requisito (mesmo atributo, mesma facção ou uma especialidade parceira — como Atordoamento, Suporte ou outro Anomalia).',
          'Cada ficha de agente aqui mostra esse requisito logo em "Como jogar e montar", e o avaliador já monta por padrão um trio que ativa essas passivas.',
        ],
      },
      {
        title: 'Ordem certa para investir em um agente',
        body: ['Antes de gastar bateria perseguindo substats perfeitos nos Drive Discs, garanta os ganhos fixos que não dependem de sorte:'],
        list: [
          '1. Nível do agente (60/60) e W-Engine principal no 60/60.',
          '2. Passiva Central até o Núcleo F — é o maior salto de base do kit e libera o stat extra de núcleo.',
          '3. Habilidades que realmente entram na rotação (em DPS, EX/Ultimate/Básico/Cadeia; em Suporte/Atordoamento, EX, Básico ou Assistência conforme o kit).',
          '4. Conjunto certo (4 peças + 2 peças) e main stats certas nos discos 4, 5 e 6.',
          '5. Só por último o refino fino de substats nos discos.',
        ],
      },
    ],
  },
  {
    slug: 'discos-e-sets',
    title: 'Drive Discs e catálogo dos 30 sets',
    lead: 'O que pode vir em cada slot (1 a 6), quando usar 4p + 2p vs 2p + 2p + 2p e o efeito real de todos os 30 conjuntos no jogo.',
    sections: [
      {
        title: 'Slots 1 a 3 (fixos) vs Slots 4 a 6 (variáveis)',
        body: [
          'Todo agente equipa 6 discos. Os slots 1, 2 e 3 têm sempre o mesmo stat principal (HP fixo no 1, ATK fixo no 2 e DEF fixa no 3) — neles você escolhe pelas melhores sub-linhas. Já os slots 4, 5 e 6 definem a build:',
        ],
        list: [
          'Disco 4: Taxa Crítica (%), Dano Crítico (%) ou ATK%/HP%/DEF% para atacantes e rupturas; Proficiência de Anomalia para agentes de Anomalia.',
          'Disco 5: Dano Elemental (do atributo do agente), PEN Ratio (%) ou ATK% / HP% conforme o quanto o agente já recebe de buffs no time.',
          'Disco 6: ATK% (ou HP% em Ruptura, DEF% em Claret/Ben), Maestria de Anomalia% (para disparar anomalias mais rápido), Impacto% (Atordoadores de campo) ou Regen. de Energia% (Suportes e kits com EX caro).',
        ],
      },
      {
        title: 'Regra de 4 peças + 2 peças',
        body: [
          'Usar 4 discos do mesmo conjunto ativa o bônus completo (4p) e deixa os outros 2 espaços livres para um bônus de 2 peças. Em alguns agentes de Ataque cujo melhor conjunto é situacional, combinações 2+2+2 de Crítico/PEN/Dano Elemental ficam muito próximas de um 4p — você pode comparar tudo automaticamente na aba Otimizar.',
        ],
      },
      {
        title: 'Sets para DPS Crítico e Ataque',
        body: ['Conjuntos voltados a Taxa Crítica, Dano Crítico, ATK em combate, dano de Básico, Ultimate ou Pós-golpe (Aftershock):'],
        sets: [
          'WoodpeckerElectro',
          'BranchBladeSong',
          'DawnsBloom',
          'WhiteWaterBallad',
          'HormonePunk',
          'PufferElectro',
          'ShadowHarmony',
          'TheSkyAblaze',
          'PolarMetal',
          'InfernoMetal',
          'ThunderMetal',
          'ChaoticMetal',
        ],
      },
      {
        title: 'Sets para Anomalia e Desordem',
        body: ['Conjuntos que entregam Proficiência, Maestria, redução de resistência ao acúmulo de anomalia ou bônus direto sobre Explosões e Disorder:'],
        sets: ['FreedomBlues', 'ChaosJazz', 'FangedMetal', 'PhaethonsMelody', 'FeatheredFate', 'NotesFromTheChained', 'ShiningAria', 'WutheringSalon'],
      },
      {
        title: 'Sets para Suporte, Atordoamento, Ruptura e Defesa',
        body: ['Conjuntos que amplificam o time inteiro, aumentam Daze/Impacto, escalam HP e Dano Sheer ou premiam DEF alta:'],
        sets: [
          'AstralVoice',
          'MoonlightLullaby',
          'SwingJazz',
          'ProtoPunk',
          'KingOfTheSummit',
          'ShockstarDisco',
          'YunkuiTales',
          'BunnyInWonderland',
          'ThornedRose',
          'SoulRock',
        ],
      },
    ],
  },
  {
    slug: 'anomalia-e-dano',
    title: 'Dano, Crítico, PEN, Anomalia e Disorder',
    lead: 'Como os atributos realmente multiplicam seu dano — e por que Maestria, Proficiência, PEN Ratio e Sheer Force não são intercambiáveis.',
    sections: [
      {
        title: 'O núcleo do dano direto vs Ruptura (Sheer)',
        body: [
          'Para a maioria dos atacantes, o dano de um golpe multiplica quatro blocos independentes: ATK total × Multiplicador da habilidade × (1 + Bônus de Dano%) × (1 + Crítico médio) × Fator de DEF e Resistência.',
          'Como esses blocos se multiplicam entre si, empilhar só ATK ou só Bônus Elemental perde eficiência quando outro bloco está vazio — é por isso que PEN Ratio no Disco 5 costuma encostar ou passar Dano Elemental em times já cheios de buffs de Dano.',
          'Agentes de Ruptura causam Dano Sheer: o cálculo troca ATK por Sheer Force (alimentado por HP Máx. ou conversões do kit) e ignora totalmente a DEF do inimigo, o que torna PEN Ratio inútil para eles e coloca HP% no centro da build.',
        ],
      },
      {
        title: 'PEN Ratio vs Redução de DEF',
        body: [
          'Redução de DEF (como a da Nicole) diminui a defesa do chefe antes da conta; PEN Ratio (como em Puffer Electro, Rina ou Disco 5 de PEN) ignora uma porcentagem da defesa que sobrou. Por se aplicarem em sequência multiplicativa, empilhar muita Redução de DEF diminui o valor relativo de PEN Ratio na mesma janela.',
        ],
      },
      {
        title: 'Anomalia: Maestria vs Proficiência',
        body: [
          'Anomalias comuns não critam (salvo passivas especiais como a da Jane no Assalto, da Phoenix contra alvos em Sear ou M1 da Aria). Quem manda nelas são dois atributos com funções opostas:',
        ],
        list: [
          'Maestria de Anomalia (Disco 6 / base): acelera o preenchimento da barra para disparar mais anomalias na rotação. Além disso, vários kits convertem Maestria inicial em outro ganho (como Impacto na Nangong Yu ou Proficiência e Abloom na Promeia).',
          'Proficiência de Anomalia (Disco 4 / substats): multiplica o dano quando a anomalia estoura (cada ponto soma +1% direto no multiplicador base de anomalia).',
        ],
      },
      {
        title: 'Disorder e Abloom',
        body: [
          'Disorder acontece quando você aplica uma segunda anomalia de OUTRO atributo dentro da janela de 10 s de uma anomalia já ativa no chefe: a primeira anomalia explode de uma vez, somando 450% do ATK mais os ticks restantes convertidos, escalando com Proficiência.',
          'Já Abloom é uma explosão extra de anomalia disparada por habilidades específicas de agentes como Vivian, Grace, Burnice, Phoenix, Promeia, Velina, Aria e M6 da Nangong Yu — aproveitando inclusive efeitos dedicados como o ignorar DEF no Abloom do time trazido pela Promeia.',
        ],
      },
    ],
  },
  {
    slug: 'como-usar-o-otimizador',
    title: 'Como usar o otimizador e ler sua nota',
    lead: 'Um tour rápido pelas três telas de cálculo (#/avaliar, #/otimizar e #/discos) para transformar UID e discos soltos em upgrades reais.',
    sections: [
      {
        title: '1. Importar a conta e ler a aba Avaliar (#/avaliar)',
        body: [
          'Digite seu UID do jogo na aba Avaliar para puxar os até 6 agentes da vitrine do seu perfil pela API pública do Enka.Network (ou importe seu inventário completo em JSON na aba Discos).',
          'Cada agente recebe uma nota composta em quatro eixos com pesos claros: Dano (45%), Discos (10%), Metas de stat (25%) e Build recomendada (20%). Discos importados direto pelo UID também podem alcançar a faixa máxima PHAETHON (150%+).',
        ],
        list: [
          '0% na escala de Dano = os mesmos discos principais, sem nenhum substat útil.',
          '100% (S+) = benchmark realista, com 4 substats úteis por disco e cerca de 60% dos upgrades caindo nos melhores atributos (~32 de 54 rolls).',
          '200% = teto teórico perfeito (todos os 54 rolls no melhor stat).',
        ],
      },
      {
        title: '2. Ajustar o time de referência e os modelos de rotação',
        body: [
          'Por padrão, o avaliador coloca os dois colegas recomendados pelas regras de sinergia do agente (todos no benchmark 100%). Clique em qualquer colega ou no Bangboo para trocar agentes, mindscape, W-Engine, sets ou valores manuais.',
          'As abas Energia, Atordoamento e Anomalia/Disorder modelam se o Regen. de Energia sustenta os EX Specials da rotação de 30 s, qual é o tempo de chefe atordoado gerado pelo atordoador e quantos gatilhos de anomalia/Disorder acontecem — ligá-los faz Maestria, Regen. de Energia e Impacto valerem nota quando o kit depende deles.',
        ],
      },
      {
        title: '3. Buscar a melhor combinação (#/otimizar)',
        body: [
          'Escolha o agente, W-Engine, nível do alvo e filtros (set de 4 peças, opções de 2 peças, mains dos slots 4/5/6 e mínimos de atributo final). Se quiser evitar roubar peças dos colegas já equipados, reserve os discos deles antes de rodar.',
          'O solver exacto em Web Workers compara todas as combinações válidas usando o combo real do agente e mostra os ganhos percentuais em tabela ordenável, permitindo equipar a nova build com um clique e desfazer se precisar.',
        ],
      },
      {
        title: '4. Caçar upgrades e peças perdidas na aba Discos (#/discos)',
        body: [
          'Na aba Discos você enxerga todo o inventário ranqueado pelo Potencial para o agente selecionado — quanto dos rolls úteis possíveis aquela peça aproveitou e qual é o teto caso os upgrades restantes acertem.',
          'Ao clicar em qualquer disco em Avaliar ("achar substituto") ou na lista da aba Discos, o site também mostra quais outros agentes equipados aproveitariam melhor aquela peça.',
        ],
      },
    ],
  },
]

export const ZZZ_GUIDE_BY_SLUG: Record<string, ZzzGuide> = Object.fromEntries(ZZZ_GUIDES.map((g) => [g.slug, g]))
