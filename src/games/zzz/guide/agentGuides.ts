/**
 * Guias práticos de jogabilidade e montagem para cada um dos 62 agentes de Zenless Zone Zero.
 * Fatos, condições de time, recursos e metas conferidos com `agents.json`, `kits.json`, `kit/agents.ts`,
 * `prydwenBuilds.json`, `guiaV33.json` e `teamRules.ts`.
 */

export interface AgentPlaybook {
  key: string
  /** Verdadeiro para os 11 agentes cujo kit em `kits.json` possui `placeholder: true`. */
  provisional: boolean
  /** Função prática do agente dentro do trio. */
  role: string
  /** Condição de composição da Habilidade Adicional ou sinergia verificada do trio. */
  abilityCondition: string
  /** Resumo de como o núcleo, o escalonamento e a fonte principal de dano/buff funcionam. */
  coreMechanic: string
  /** O que fazer em combate: troca, recurso, sequência de golpes e janelas. */
  howToPlay: string
  /** Racional dos sets de discos, main stats (4/5/6) e metas da ficha. */
  buildWhy: string
}

export const AGENT_GUIDES: AgentPlaybook[] = [
  {
    key: 'Alice',
    provisional: false,
    role: 'DPS de Anomalia Físico e aceleradora de Disorder',
    abilityCondition: 'Ativa com colega de Anomalia ou de Suporte.',
    coreMechanic:
      'Gira em torno de Assalto e acúmulo Físico acelerado, convertendo investimento em Anomalia em explosões de dano e Disorder com Yuzuha ou Vivian.',
    howToPlay:
      'Mantenha a aplicação Físico constante com Básico Starshine, use o EX Aurora Thrust - Southern Cross nos picos de energia e troque após disparar Assalto para encaixar Disorder no ciclo do time.',
    buildWhy:
      'Fanged Metal 4p entrega +35% de dano após Assalto (com Hormone Punk 4p alternativa e Phaethon’s Melody 2p). Disco 4 em Proficiência, Disco 5 em PEN Ratio/Dano Físico e Disco 6 em Maestria (meta 330–420 AP e ~184 AM).',
  },
  {
    key: 'Anby',
    provisional: false,
    role: 'Atordoadora Elétrica de campo (A-Rank inicial)',
    abilityCondition: 'Sem trava complexa nos dados; pareia bem com Atacantes Elétricos (Anton) e Cunning Hares (Nicole).',
    coreMechanic:
      'O núcleo amplifica em até +64% o Daze depois do 3º golpe Básico; usar o EX Lightning Bolt após a sequência aproveita o pico de atordoamento.',
    howToPlay:
      'Execute os 3 primeiros ataques Básicos, encaixe o EX Special Lightning Bolt em seguida e finalize a sequência com o 4º Básico ou Dodge Counter até encher a barra do chefe.',
    buildWhy:
      'Combine 2p + 2p de Impacto/Daze (Shockstar Disco + King of the Summit) com Taxa/Dano Crítico no 4, Dano Elétrico no 5 e Impacto no 6 (meta 169–190 de Impacto).',
  },
  {
    key: 'Anton',
    provisional: false,
    role: 'Atacante Elétrico focado em Burst Mode e Choque',
    abilityCondition: 'Ativa com colega Elétrico ou da facção Belobog Heavy Industries.',
    coreMechanic:
      'Entra em Burst Mode pelo EX para transformar a broca (Piledriver/Drill) em dano direto e disparar ticks extras contra inimigos sob Choque.',
    howToPlay:
      'Aplique Choque antes (Grace/Rina), entre em Burst Mode com Anton, execute a sequência completa com crits na furadeira enquanto tiver energia e troque se sair do estado.',
    buildWhy:
      'Thunder Metal 4p dá +28% de ATK contra inimigos em Choque (Puffer Electro se focar Ultimate). Disco 4 Taxa/Dano Crít., Disco 5 Dano Elétrico e Disco 6 ATK% buscando 70–100% de Taxa.',
  },
  {
    key: 'Aria',
    provisional: true,
    role: 'DPS de Anomalia Etérea com explosões de Abloom',
    abilityCondition: 'Kit provisório (sinergia sem trava fixa); gira muito bem com Sunna e Nangong Yu.',
    coreMechanic:
      'O núcleo soma até +90 de Proficiência; o 3º golpe do Básico Perfect Pitch dispara um Abloom extra que escala com Maestria de Anomalia inicial (+50% com alvo atordoado).',
    howToPlay:
      'Encaixe o 3º golpe do Básico Perfect Pitch sempre que possível, use o EX Instantly Hooked e Chain/Ult (100% Energy) dentro das janelas de buff e atordoamento para turbinar o Abloom.',
    buildWhy:
      'Phaethon’s Melody 4p (ou Shining Aria 4p em janelas de atordoamento) aproveita muito os EX do time. Disco 4 Proficiência (330–420), Disco 5 Etéreo/ATK/PEN e Disco 6 Maestria (meta 184–244).',
  },
  {
    key: 'AstraYao',
    provisional: false,
    role: 'Suporte Etérea off-field de ATK, Dano Crítico e Quick Assist',
    abilityCondition: 'Encaixa em qualquer trio com Atacante/Anomalia que consuma Quick Assists (sem trava rígida no kit).',
    coreMechanic:
      'Na postura Idyllic Cadenza fora de campo, entrega ATK para o time proporcional ao ATK inicial dela, além de Bônus de Dano e Dano Crítico ao time com gastos de 25 de energia.',
    howToPlay:
      'Abra a luta entrando com o estado musical da Astra Yao, puxe os colegas com Quick Assist a cada acorde (Chord) e volte apenas para renovar Ultimate Fantasian Sonata quando carregada.',
    buildWhy:
      'Precisa bater ~3.430 de ATK na ficha para maximizar o buff do núcleo com Regen. de Energia suficiente para os acordes: ATK% nos discos 4 e 5, Regen. de Energia% ou ATK% no 6 e Swing Jazz 2p.',
  },
  {
    key: 'Banyue',
    provisional: false,
    role: 'DPS de Ruptura de Fogo (escala em HP e Sheer Force)',
    abilityCondition: 'Ativa com colega de Suporte ou de Atordoamento.',
    coreMechanic:
      'Usa Adrenalina em vez de energia comum e converte HP Máx. em Sheer Force para ignorar a DEF do inimigo, somando Dano de Fogo e Dano Crítico nas sequências do EX.',
    howToPlay:
      'Acumule Adrenalina nos combos em campo (Toppling Mountain) e descarregue a cadeia de EX e follow-ups na janela de buffs da Lucia e atordoamento da Dialyn.',
    buildWhy:
      'Foco total em HP% no Disco 6 (e alternativa no 5 junto de Dano de Fogo) para alimentar Sheer Force (meta 18.000 HP), Crítico alto no 4 (meta 90–100% Taxa) e Woodpecker Electro 2p.',
  },
  {
    key: 'Ben',
    provisional: false,
    role: 'Defensor de Fogo / Sub-buffer de Taxa Crítica com escudo',
    abilityCondition: 'Ativa com colega de Fogo ou da Belobog Heavy Industries.',
    coreMechanic:
      'Converte parte da DEF em ATK inicial e, quando mantém escudo ativo via EX Cashflow Counter ou parada, concede +16% de Taxa Crítica ao time.',
    howToPlay:
      'Entre antes do golpe inimigo para aparar com o EX Cashflow Counter (custo baixo de 30), aplique o escudo coletivo + buff de Taxa Crítica e passe para o DPS principal.',
    buildWhy:
      'Pode rodar focado em DEF/Impacto para escudo ou híbrido de Crítico (Taxa/Dano Crít. no 4, Fogo/PEN no 5, ATK% no 6, DEF 1.400–2.600).',
  },
  {
    key: 'Billy',
    provisional: false,
    role: 'Atacante Físico de longo alcance e Burst de Ultimate',
    abilityCondition: 'Ativa com colega Físico ou dos Cunning Hares.',
    coreMechanic:
      'Ganha bônus massivo de dano na Ultimate (+50% até +100% em 2 stacks) após Chain Attacks e usa postura agachada para ampliar dano em campo.',
    howToPlay:
      'Mantenha a distância segura atirando na postura agachada, ative os buffs (Nicole/Dialyn), puxe 2 Chain Attacks para empilhar o adicional e dispare a Ultimate.',
    buildWhy:
      'Woodpecker Electro 4p ou Shadow Harmony 4p com Taxa/Dano Crít. no 4, PEN/ATK/Dano Físico no 5 e ATK% no 6 (meta 70–80% de Taxa e 140–160% de Dano Crít.).',
  },
  {
    key: 'Burnice',
    provisional: false,
    role: 'Anomalia de Fogo off-field com explosões de Abloom',
    abilityCondition: 'Ativa com outro agente de Anomalia ou dos Sons of Calydon.',
    coreMechanic:
      'Aplica marca e causa ticks contínuos de Afterburn + Queimadura mesmo fora de campo, enquanto o golpe pesado do EX também dispara explosões Abloom (~300% do ATK, 2 por rotação).',
    howToPlay:
      'Preencha calor com o lança-chamas do EX duplo até acender o alvo e troque imediatamente para o segundo Anomaly (Yanagi/Jane/Piper/Velina) causar Disorder e ativar Afterburn.',
    buildWhy:
      'Prioriza Proficiência (350–400) no 4, PEN/Fogo no 5 e Maestria no 6; evite deixar a energia travada e garanta bastante Regen./Maestria conforme o time.',
  },
  {
    key: 'Caesar',
    provisional: false,
    role: 'Defensora Física de escudo coletivo, +1.000 ATK e atordoamento',
    abilityCondition: 'Ativa com colega capaz de Assistência Defensiva ou dos Sons of Calydon.',
    coreMechanic:
      'A Aegis Radiante entrega escudo anti-interrupção e até +1.000 de ATK plano ao membro ativo; aparar no EX ou na Assistência também aplica debuff de +25% de dano sofrido no chefe.',
    howToPlay:
      'Entre com Assistência Defensiva ou EX Parry Counter contra o brilho amarelo para subir o escudo e o debuff de dano sofrido, depois volte direto ao carry.',
    buildWhy:
      'Disco 6 em Impacto% (meta 145–170) é obrigatório porque a força do escudo escala com o Impacto base dela! 2p Shockstar Disco ajuda a fechar o teto de Impacto.',
  },
  {
    key: 'Cissia',
    provisional: true,
    role: 'Atacante Elétrica centrada em Venom e ignoração de DEF',
    abilityCondition: 'Kit provisório (sinergia sem trava fixa); combina muito com Seed e Sunna.',
    coreMechanic:
      'Consome Venom no kit para dar ao time ignoração de DEF (6%+ com Venom) e +40% de Dano Crítico coletivo (+50% para ela própria), reforçando ataques Serpent Kiss e Corrode Bone.',
    howToPlay:
      'Recarregue energia para usar EX Venomous Bite com frequência, mantenha Venom ativo antes da janela de Básicos (Tongue Flick / Serpent Kiss) e emende na Ultimate Ophidiophobia.',
    buildWhy:
      'Astral Voice 4p ou Dawn’s Bloom 4p (foco em Básico) com Taxa/Dano Crít. no 4, Dano Elétrico/ATK no 5 e Regen. de Energia% no 6 para sustentar EX caro (65 energia).',
  },
  {
    key: 'Claret',
    provisional: false,
    role: 'DPS Elétrica da especialidade Armeiro (Armorer; escala em DEF e Sharpness)',
    abilityCondition: 'Ativa com colega Atordoador, outro Armeiro (Armorer) ou Elétrico.',
    coreMechanic:
      'Única agente da especialidade Armeiro (Armorer) no catálogo atual: usa Sharpness (não entra na conta de energia), converte núcleo + DEF alta (2.300–2.600) em Taxa Crítica massiva e turbina Básico e Laceration.',
    howToPlay:
      'Aproveite esquivas perfeitas (Perfect Dodge) e o combo de Sharpness para manter Crimson Inscription ativa e descarregar o Básico Bloodbloom Oath dentro das janelas da Roxy/Rina.',
    buildWhy:
      'Thorned Rose 4p foi feito sob medida (dá +16% Taxa Crít. com DEF ≥ 1.800) somado a Puffer Electro 2p. Disco 4 Taxa Crít., Disco 5 PEN Ratio e Disco 6 DEF% obrigatório.',
  },
  {
    key: 'Corin',
    provisional: false,
    role: 'Atacante Física de janela de atordoamento (Burst com serra)',
    abilityCondition: 'Ativa com colega Físico ou da Victoria Housekeeping Co.',
    coreMechanic:
      'Causa muito mais dano em inimigos já atordoados mantendo o botão do EX Skirt Alert ou Básicos pressionados para estender os cortes múltiplos.',
    howToPlay:
      'Guarde energia e Decibéis fora do atordoamento; assim que o atordoador quebrar a barra, entre com Chain Attack, segure o EX Skirt Alert até drenar a barra e finalize com Ultimate.',
    buildWhy:
      'Woodpecker Electro 2p/4p ou conjuntos físicos com Taxa Crít. (70–80%) no 4, PEN/ATK/Físico no 5 e ATK% no 6.',
  },
  {
    key: 'Dialyn',
    provisional: false,
    role: 'Atordoadora Física híbrida que converte Crítico em Impacto e amplia Stun',
    abilityCondition: 'Ativa com colega de Ataque, Ruptura ou da Krampus Compliance Authority.',
    coreMechanic:
      'Núcleo transforma Taxa Crítica alta em Impacto extra e aplica vulnerabilidade de atordoamento (+30%), além de buffar o time (+Dano comum) e reforçar dano de Ataque/Ruptura no EX.',
    howToPlay:
      'Gire o EX barato (25 de energia) com Paper! e combos de pedra-papel-tesoura para aplicar os debuffs, empilhar Taxa Crítica e abrir Chain/Stun rápido para Ye Shunguang, Yixuan ou Zhu Yuan.',
    buildWhy:
      'Diferente de outros atordoadores, usa Disco 4 em Taxa Crítica (meta 80–100%!) e Disco 6 em Regen. de Energia% com ATK%/Físico/PEN no 5.',
  },
  {
    key: 'Ellen',
    provisional: false,
    role: 'Atacante de Gelo em campo baseada em cargas Flash Freeze',
    abilityCondition: 'Ativa com colega Atordoador, de Gelo ou da Victoria Housekeeping Co.',
    coreMechanic:
      'Núcleo entrega até +100% de Dano Crítico para Básico e Dash Attack enquanto gasta cargas de Flash Freeze; o adicional dá até +30% de Dano de Gelo conforme acertos.',
    howToPlay:
      'Recarregue Flash Freeze segurando Dash Attack (ou com o EX Sharknami), gaste os 3 estágios de Básico Flash Freeze Trimming em campo e descarregue a Ultimate no Stun com buffs do Lighter/Astra.',
    buildWhy:
      'Puffer Electro 4p ou Woodpecker Electro 4p (com Polar/Branch 2p). Como ganha 100% de Dano Crítico no Básico pelo núcleo, tente manter 90–100% de Taxa Crítica com Dano Crít. no 4 e PEN/Gelo no 5.',
  },
  {
    key: 'Evelyn',
    provisional: false,
    role: 'Atacante de Fogo especialista em Chain Attacks e laços Binding Seal',
    abilityCondition: 'Ativa com colega Atordoador ou de Suporte.',
    coreMechanic:
      'Núcleo dá até +25% de Taxa Crítica; o adicional amplia bastante o dano de Chain Attack e Ultimate e reduz a exigência de troca graças aos laços no inimigo.',
    howToPlay:
      'Acenda Binding Seal com Básicos e EX Binding Sunder em campo, garanta múltiplos Chain Attacks Lunalux - Snare na janela de Stun da Norma/Lighter e termine com Ultimate Lunalux Garrote.',
    buildWhy:
      'Como recebe muita Taxa Crítica do kit (25%), equilibra ATK% ou Dano Crít. no Disco 4, PEN/Fogo/ATK no 5 e ATK% no 6 (meta 80–100% Taxa em combate e 160–200% Dano Crít.).',
  },
  {
    key: 'Grace',
    provisional: false,
    role: 'Anomalia Elétrica de aplicação rápida em área e Abloom em granada',
    abilityCondition: 'Ativa com colega Elétrico, Belobog ou outro agente de Anomalia.',
    coreMechanic:
      'Empilha Zap rápido com Básicos e dispara Especial/EX (Pulse Grenade / Obstruction Removal) com bônus enorme de acúmulo e +18–36% de dano de Choque — e na Pulse Grenade dispara Abloom (~350% do ATK).',
    howToPlay:
      'Alterne sequências curtas de Básico para encher cargas de Zap e descarregue a granada Especial em cima do alvo eletrificado para causar Choque e puxar Disorder com outro Anomaly.',
    buildWhy:
      'Thunder Metal 4p ou Chaos Jazz 4p + Puffer Electro 2p. Disco 4 Proficiência (350–450), Disco 5 PEN/Elétrico/ATK e Disco 6 Maestria.',
  },
  {
    key: 'Harumasa',
    provisional: false,
    role: 'Atacante Elétrico de burst via Dash Attacks contra alvos atordoados/anômalos',
    abilityCondition: 'Ativa com colega Atordoador ou de Anomalia.',
    coreMechanic:
      'Coloca aljavas/Electro Prison no campo e ganha enormes bônus de Taxa Crítica e Dano Crítico exclusivamente nos Dash Attacks e Ultimate, além de +40% de dano do adicional contra alvos sob Anomalia ou Stun.',
    howToPlay:
      'Prepare Electro Prison antes com EX/Chain, entre logo após o Stun (Qingyi) ou Choque, converta as marcas em Dash Attacks seguidos (Ha-oto no Ya) e feche com a Ultimate Zanshin.',
    buildWhy:
      'Thunder Metal 4p (em time Elétrico) ou Shadow Harmony 4p (buffa diretamente Dash Attacks!). Disco 4 ATK% ou Dano Crít./Taxa (75% Taxa base já basta pelo bônus do kit).',
  },
  {
    key: 'Hugo',
    provisional: false,
    role: 'Atacante de Gelo de burst instantâneo (Totalize no atordoamento)',
    abilityCondition: 'Ativa com colega Atordoador ou de Gelo.',
    coreMechanic:
      'Núcleo entrega Taxa Crítica, Dano Crítico e ATK massivos ao disparar Dark Abyss Reverb (Chain), e o EX Soul Hunter / Ult multiplicam ainda mais o dano quanto maior for o tempo restante de atordoamento.',
    howToPlay:
      'Deixe Lycaon e Lighter quebrarem a barra do chefe quase inteira; entre com Chain Attack Trick of Fate e imediatamente detone EX Soul Hunter ou Ultimate Blaspheme para liquidar o Stun de uma vez.',
    buildWhy:
      'Conjuntos 2+2+2 (como Polar Metal + Branch & Blade + Woodpecker) com Dano Crít./Taxa no 4 (meta 70–88% Taxa para fechar 100% com o núcleo), Gelo/ATK/PEN no 5 e ATK% no 6.',
  },
  {
    key: 'Jane',
    provisional: false,
    role: 'DPS de Anomalia Físico cujo Assalto pode critar',
    abilityCondition: 'Ativa com outro agente de Anomalia ou da C.I.S.R.T.',
    coreMechanic:
      'Alvos sob Gnawed permitem que o Assalto do time dê acerto crítico (base 40% + 0,16% por Proficiência, chegando a 100% com ~375 AP). Em estado Paixão, Proficiência acima de 120 vira até +600 de ATK.',
    howToPlay:
      'Esquive para preencher rápido a barra de Paixão, gire Salchow Jump e Básico Dancing Blades para encher o Assalto Físico contínuo e renove EX Aerial Sweep nos intervalos.',
    buildWhy:
      'Fanged Metal 4p (+35% Dano ao aplicar Assalto) + Puffer Electro 2p. Disco 4 Proficiência (busque 375–420!), Disco 5 PEN/Físico/ATK e Disco 6 Maestria (ou ATK% se equivaler no seu inventário).',
  },
  {
    key: 'JuFufu',
    provisional: false,
    role: 'Atordoadora de Fogo off-field com buff de Dano Crítico e Ultimate/Cadeia',
    abilityCondition: 'Funciona livremente com carries de Ruptura (Yixuan) ou Ataque (Soldier 11).',
    coreMechanic:
      'Tiger’s Roar entrega até +50% de Dano Crítico para o time (20% base + 1% a cada 100 de ATK acima de 2.800, fechando em 3.400 ATK) além de +20%/40% de dano de Cadeia e Ultimate.',
    howToPlay:
      'Invoque Hu Wei com EX para ela continuar atacando e acumulando Daze fora de campo, mantendo Tiger’s Roar sempre ativo enquanto seu DPS bate sem parar.',
    buildWhy:
      'Ao contrário de atordoadores puros de Impacto, ela quer bater 3.100–3.400 de ATK (e pelo menos 50% de Taxa Crít. caso use King of the Summit 4p!): Disco 4 Taxa/ATK%, Disco 5 ATK%, Disco 6 Impacto% ou ATK%.',
  },
  {
    key: 'Koleda',
    provisional: false,
    role: 'Atordoadora de Fogo explosiva (Daze concentrado no EX e buff de Cadeia)',
    abilityCondition: 'Ativa com colega de Fogo, Belobog Heavy Industries, Ruptura ou Armeiro.',
    coreMechanic:
      'Núcleo multiplica muito o Daze do EX Boiling Furnace (especialmente após o Básico Enhanced com carga da Furnace Fire), e o adicional dobra o buff de dano de Chain Attack para o time.',
    howToPlay:
      'Entre em Assistência defensiva ou faça Básico curto para ganhar Furnace Fire, dispare o EX Boiling Furnace para explodir a barra de atordoamento e puxe os Chain Attacks do time.',
    buildWhy:
      'Mistura 2p/4p de Impacto (Shockstar Disco + King of the Summit) com Disco 4 Crítico, Disco 5 Fogo/ATK e Disco 6 Impacto% (meta 166–190 Impacto).',
  },
  {
    key: 'Lighter',
    provisional: false,
    role: 'Atordoador de Fogo focado em buffers de Gelo e Fogo',
    abilityCondition: 'Ativa com colega de Ataque ou dos Sons of Calydon.',
    coreMechanic:
      'Ganha Morale fora de campo; ao gastar Morale com socos rápidos no Morale Burst, estende a janela de atordoamento (+3 s), reduz em até 15% a RES de Fogo e Gelo do alvo e entrega até +75% de Dano de Gelo e Fogo ao time.',
    howToPlay:
      'Deixe a barra de Morale carregar fora de campo enquanto Ellen/Evelyn/Hugo batem; entre quando o indicador acender para despejar a sequência de socos + EX Sunrise Uppercut e volte ao carry.',
    buildWhy:
      'Shockstar Disco + King of the Summit (2p/4p) com Disco 6 Impacto% obrigatório (o buff de Dano Elemental escala com o Impacto dele; mire 170–195 na ficha).',
  },
  {
    key: 'Lucia',
    provisional: false,
    role: 'Suporte Etérea dedicada a times de Ruptura (HP, Sheer Force e Ether Veil)',
    abilityCondition: 'Ativa com colega de Ruptura ou de Atordoamento.',
    coreMechanic:
      'Dentro do Ether Veil e do Nursery Rhyme, soma HP Máx. ao time (+5%), buffa Dano Comum e Dano Crítico e injeta Sheer Force direta no carry via EX (proporcional ao HP dela).',
    howToPlay:
      'Use o EX Symphony of the Reaper - Daybreak para ativar o Ether Veil e despejar o buff de Sheer Force + HP, mantendo a rotação leve para o carry de Ruptura (Yixuan/Yidhari/Manato) morar em campo.',
    buildWhy:
      'HP% nos TRÊS slots variáveis (Discos 4, 5 e 6) com Yunkui Tales 2p para bater 22.000–24.000 de HP na ficha e maximizar a entrega de Sheer Force.',
  },
  {
    key: 'Lucy',
    provisional: false,
    role: 'Suporte de Fogo acessível (+600 ATK ao time e javalis fora de campo)',
    abilityCondition: 'Ativa com colega de Fogo, Sons of Calydon ou Ruptura.',
    coreMechanic:
      'Disparar o EX Home Run! entrega Cheer On (+até 600 de ATK plano ao trio) e mantém os três Guard Boars atacando em campo usando os status herdados da própria Lucy.',
    howToPlay:
      'Troque rapidamente para Lucy, bata uma rebatida segura com EX Home Run! (toque ou segure se houver abertura segura para rebatida alta), e volte imediato via Quick Assist no aliado seguinte.',
    buildWhy:
      'Disco 4 ATK% (ou Taxa para o adicional dos javalis), Disco 5 ATK% e Disco 6 Regen. de Energia% (ou ATK%) + Puffer Electro / Swing Jazz 2p para garantir os ~600 de ATK máximo.',
  },
  {
    key: 'Lycaon',
    provisional: false,
    role: 'Atordoador de Gelo (carrega ataques para Daze, reduz RES Gelo e sobe Stun)',
    abilityCondition: 'Ativa com colega de Gelo, Victoria Housekeeping ou Anomalia.',
    coreMechanic:
      'Carregar Básicos, EX Thrill of the Hunt e Assistências aumenta muito o Daze; o núcleo corta 25% da RES de Gelo do chefe por 30 s e o adicional aumenta em +35% o multiplicador de atordoamento.',
    howToPlay:
      'Segure levemente os golpes Básicos e acerte o EX Thrill of the Hunt para manter os -25% de RES de Gelo ativos antes de quebrar a barra de Daze e abrir a janela de dano do Hugo/Ellen/Yidhari.',
    buildWhy:
      'King of the Summit 4p ou Shockstar Disco 4p + 2p do outro set; Disco 4 Taxa Crít., Disco 5 Gelo/ATK e Disco 6 Impacto% (meta 169–190 Impacto).',
  },
  {
    key: 'Manato',
    provisional: false,
    role: 'DPS de Ruptura de Fogo que sacrifica HP para buffar Crítico e Básico',
    abilityCondition: 'Sem trava rígida de equipe; fecha ótimo trio com Lucia e Pan Yinhu.',
    coreMechanic:
      'Converte HP Máx. em Sheer Force (via núcleo) e ganha bônus fortes de Taxa Crít., Dano Crít. de Básico/Assistência e Dano de Fogo ao entrar no estado Molten Edge consumindo vida.',
    howToPlay:
      'Equilibre o gasto de HP com as curas/escudos do Pan Yinhu e os buffs da Lucia, aproveitando o estado Molten Edge e assistências ofensivas (Assist Follow-up) para golpear com Básicos carregados.',
    buildWhy:
      'Yunkui Tales 4p (+Taxa Crít. e +10% Sheer Force com 3 stacks) + Woodpecker Electro 2p. Disco 4 Taxa/Dano Crít., Disco 5 Dano de Fogo/HP e Disco 6 HP% (meta ~18.000 HP).',
  },
  {
    key: 'Miyabi',
    provisional: false,
    role: 'Hypercarry de Frost/Gelo (Anomalia que escala como atacante Crítico)',
    abilityCondition: 'Ativa com colega de Suporte, outro Anomalia ou Section 6.',
    coreMechanic:
      'Causa dano direto Crítico massivo no Básico carregado nível 3 (Shimotsuki) e Frostburn - Break; aplica Icefire e consome Disorder do aliado (Yanagi/Vivian) para recuperar 2–3 cargas de Fallen Frost na hora.',
    howToPlay:
      'Aplique Frostburn no alvo, troque rápido para um parceiro gerar Disorder e encher 6 bolinhas de Fallen Frost, depois volte e segure o Básico até o corte Shimotsuki nível 3 (+Ultimate nos intervalos).',
    buildWhy:
      'Branch & Blade Song 4p foi feito para ela (116 de Maestria base já ativa os +30% de Dano Crít. sem esforço!) + Woodpecker/Polar 2p. Use Taxa Crít. no 4 (meta 75–95%), Gelo/ATK no 5 e ATK% no 6.',
  },
  {
    key: 'NangongYu',
    provisional: true,
    role: 'Atordoadora Etérea híbrida que converte Maestria em Impacto para times de Anomalia',
    abilityCondition: 'Kit provisório (sinergia sem trava fixa); brilha com carries de Anomalia e Abloom.',
    coreMechanic:
      'Núcleo Prodigious Idol dá até +120 de Proficiência e converte cada ponto de Maestria inicial acima de 110 em +1 de Impacto sem limite! Vibrato também interage com explosões de Abloom.',
    howToPlay:
      'Alterne EX The Unbearable Weight of Love e Básicos Adorable Explosive para empilhar Daze e marcas Vibrato enquanto carrega Maestria alta para atordoar rápido sem perder sinergia de Anomalia.',
    buildWhy:
      'Phaethon’s Melody 2p (Maestria!) + sets de Atordoamento/Suporte conforme o trio. A escolha chave é Disco 4 em Proficiência e **Disco 6 em Maestria de Anomalia%** (meta 173–211) no lugar de Impacto!',
  },
  {
    key: 'Nekomata',
    provisional: false,
    role: 'Atacante Física ágil focada em Esquiva, Assist e ataque pelas costas',
    abilityCondition: 'Ativa com colega de Suporte, Físico ou dos Cunning Hares.',
    coreMechanic:
      'Núcleo entrega +60% de dano por 6 s após Dodge Counter ou Quick Assist (dobrado contra as costas no M1); o adicional aumenta bastante o dano do EX Super Surprise Attack após Assalto no time.',
    howToPlay:
      'Entre via Quick Assist (Sunna/Astra/Nicole) ou dê Dodge Counter sempre que possível, contorne para as costas do chefe e dispare 1 ou 2 EX seguidos da Ultimate Claw Smash.',
    buildWhy:
      'Combinações de Puffer Electro / Woodpecker Electro (ou Fanged Metal com Assalto frequente), usando Taxa Crít. (70–80%) no 4, PEN/ATK/Físico no 5 e ATK% no 6.',
  },
  {
    key: 'Nicole',
    provisional: false,
    role: 'Suporte Etérea universal (até -40% de DEF do chefe e controle de grupo)',
    abilityCondition: 'Ativa com colega Etéreo ou dos Cunning Hares.',
    coreMechanic:
      'Todo campo gravitacional de energia criado por Básicos carregados, EX, Chain ou Ult rasga até 40% da DEF do inimigo por 3,5 s e agrupa mobs — um dos debuffs mais fortes do jogo.',
    howToPlay:
      'Use o EX Sugarcoated Bullet (ou Chain/Ult) imediatamente antes da janela de dano do seu DPS para colar os -40% de DEF e engatilhar o Quick Assist na tela (atenção à duração curta de 3,5 s!).',
    buildWhy:
      'Moonlight Lullaby / Swing Jazz / Phaethon’s Melody com Disco 6 em Regen. de Energia%, Disco 5 Etéreo/ATK e Disco 4 ATK% ou Proficiência (caso queira ajudar em Disorder).',
  },
  {
    key: 'Norma',
    provisional: true,
    role: 'Atordoadora de Fogo que converte Taxa Crít. e Sheer Force e injeta +30% Stun DMG',
    abilityCondition: 'Ativa com colega de Ataque, Ruptura ou da mesma facção.',
    coreMechanic:
      'Núcleo converte Sheer Force em ATK (1,25/pt até 1.200) e Taxa Crítica inicial acima de 50% em Dano Crít. (até +85%). Tech Divide adiciona até +30% no multiplicador de atordoamento (+60% no M2).',
    howToPlay:
      'Dispare EX En-Nah Barrage e sequências para subir rapidamente as cargas de Tech Divide antes do atordoamento; no Stun o time inteiro bate com multiplicador aumentado.',
    buildWhy:
      'Disco 4 obrigatório em Taxa Crítica (mire 80–100% pelo bônus de conversão do núcleo!), Disco 5 Fogo/PEN/ATK e Disco 6 em Regen. de Energia% ou Impacto%.',
  },
  {
    key: 'OrphieMagus',
    provisional: false,
    role: 'Atacante de Fogo sub-DPS off-field (Aftershock + buff coletivo de ATK e ignoração de DEF)',
    abilityCondition: 'Ativa com colega Atordoador ou de Suporte.',
    coreMechanic:
      'A cada ataque Aftershock em Zeroed In aumenta muito o dano próprio (+Taxa e Aftershock DMG), entrega buff de ATK ao time e faz Aftershocks do time ignorarem parte da DEF.',
    howToPlay:
      'Mantenha o estado Zeroed In girando EX Crimson Vortex barato (30 energia) e a Ultimate, deixando que ela dispare Aftershocks em sinergia com Trigger/Soldier 0 - Anby fora de campo.',
    buildWhy:
      'Shadow Harmony (Aftershock!) + Swing Jazz 2p porque ela ganha Taxa Crít. passiva alta (mire 90–100%) e precisa de **Regen. de Energia% no Disco 6** acima de ATK% para rodar liso.',
  },
  {
    key: 'PanYinhu',
    provisional: false,
    role: 'Defensor Físico suporte de times de Ruptura (buff de Sheer Force e debuff de Dano)',
    abilityCondition: 'Ativa com colega de Ruptura ou da Yunkui Summit.',
    coreMechanic:
      'Transfere Sheer Force pura ao colega anterior (à esquerda no menu do time) via Quick Assist reverso — escalando com o próprio ATK inicial do Pan Yinhu até o teto — e aplica aumento de dano sofrido ao inimigo com a energia acumulada.',
    howToPlay:
      'Posicione o carry de Ruptura (Yidhari/Yixuan/Manato) no slot imediatamente ANTERIOR ao Pan Yinhu; bata com EX Mountainous Pulse Strike para disparar o Quick Assist reverso passando o buff de Sheer Force direto no combo dele.',
    buildWhy:
      'Para alcançar o teto de transferência de Sheer Force, foque em **3.000 de ATK na ficha**: ATK% nos Discos 5 e 6 (e Taxa Crít./ATK% no 4) com Hormone Punk 2p.',
  },
  {
    key: 'Phoenix',
    provisional: false,
    role: 'DPS de Anomalia de Fogo que crita Queimadura e Abloom escalando em Maestria',
    abilityCondition: 'Ativa com outro agente de Anomalia ou da Krampus Compliance Authority.',
    coreMechanic:
      'Alvos sob Sear permitem Queimadura e Abloom críticos (30% Taxa base + 0,7% por ponto de Maestria inicial acima de 155, fechando **100% de Crítico exatamente em 255 de Maestria!**).',
    howToPlay:
      'Aplique Sear com EX Dazzling Flare e sequências de Purifying Flame para estourar Queimadura + dois golpes pesados de Abloom (Purifying Flame 445% e Soul-Searching Blaze 597%) antes de rotacionar.',
    buildWhy:
      'Freedom Blues 4p (acelera acúmulo para mais ticks) ou Chaos Jazz 4p + Phaethon’s Melody 2p (essencial para Maestria!). Mire **255 de Maestria inicial** (Disco 6 Maestria) e 330–420 Proficiência no 4.',
  },
  {
    key: 'Piper',
    provisional: false,
    role: 'DPS de Anomalia Físico acessível (giro contínuo do EX de Assalto)',
    abilityCondition: 'Ativa com colega Físico, Sons of Calydon ou outro agente de Anomalia.',
    coreMechanic:
      'Ganhos pesados de acúmulo Físico ao girar o machado no EX Really Heavy enquanto junta stacks de Power — quando atinge cargas altas entrega +18% de Dano comum para o time todo!',
    howToPlay:
      'Segure o EX Really Heavy até descarregar o golpe final (e solte quando o alvo estourar Assalto), empilhando Power e trocando rápido para puxar Disorder e buffers como Yuzuha/Velina.',
    buildWhy:
      'Freedom Blues / Fanged Metal + Phaethon’s Melody 2p, com Proficiência (350–450) no 4, PEN/ATK/Físico no 5 e Maestria no 6 (meta 150 AM).',
  },
  {
    key: 'Promeia',
    provisional: true,
    role: 'DPS e habilitadora de Gelo / Abloom que faz o Abloom do time ignorar 40% de DEF',
    abilityCondition: 'Kit provisório (sinergia sem trava fixa); indispensável ao lado de agentes de Abloom.',
    coreMechanic:
      'Converte Maestria inicial acima de 150 em +1,5 de Proficiência e +0,35% de Dano de Abloom para ela e o time. No fim do EX, gasta Trial by Cold para soltar Abloom maciço que ignora 40% de DEF — bônus que vale para TODOS os Abloom dos colegas!',
    howToPlay:
      'Entre com as 2 cargas de Trial by Cold, use EX Execution - Merciless Judgment até o final para disparar os Abloom de 635% e aproveite o buff coletivo nos ciclos da Velina, Phoenix ou Nangong Yu.',
    buildWhy:
      'Notes From the Chained 4p (escala Abloom + Congelamento) + Phaethon’s Melody 2p. Maestria no Disco 6 (meta 184–248) é o coração da conversão dela; Disco 4 em Proficiência (287–350).',
  },
  {
    key: 'Pulchra',
    provisional: false,
    role: 'Atordoadora Física off-field de Aftershock (A-Rank)',
    abilityCondition: 'Ativa com colega de Ataque, Ruptura ou dos Sons of Calydon.',
    coreMechanic:
      'Em estado Hunter’s Gait entra em ataques Aftershock fora de campo gerando Daze constante; o adicional aumenta em +30% o dano de Aftershock do time em inimigos atingidos.',
    howToPlay:
      'Ative Hunter’s Gait usando EX Flashstep ou Assistência defensiva/evasiva e troque direto para Manato / Soldier 0 - Anby continuarem batendo enquanto ela ataca dos bastidores.',
    buildWhy:
      'Shockstar Disco + King of the Summit (2p/4p), Disco 6 obrigatório em Impacto% (169–189), Disco 5 ATK%/Físico e Disco 4 em Taxa Crít. ou Proficiência conforme o time.',
  },
  {
    key: 'Pyrois',
    provisional: true,
    role: 'Atacante Etéreo focado no estado Sunflare da Ultimate',
    abilityCondition: 'Ativa com colega de Atordoamento ou de Suporte.',
    coreMechanic:
      'Recebe +40% de Dano Crítico ao entrar no campo com Atordoador ou Suporte no trio, e entra no estado Sunflare após a Ultimate Triumphant Return ganhando +40% de Dano geral.',
    howToPlay:
      'Monte o combo com Básico Celestial Light e EX Sun’s Halo para recarregar Decibéis rápido, ative Ultimate Eternal Imprisonment e aproveite a janela Sunflare sob os debuffs da Nicole e Dialyn.',
    buildWhy:
      'The Sky Ablaze 4p (+30% Dano Crít. Etéreo e +10% ATK após EX/Ult!) ou Puffer Electro 4p + Branch & Blade/Puffer 2p; Taxa/Dano Crít. no 4, PEN/Etéreo/ATK no 5 e ATK% no 6.',
  },
  {
    key: 'Qingyi',
    provisional: false,
    role: 'Atordoadora Elétrica de campo (eleva o multiplicador de atordoamento até +80%)',
    abilityCondition: 'Ativa com colega de Ataque ou da C.I.S.R.T.',
    coreMechanic:
      'Preenche a barra Flash Connect com o spam do 3º golpe Básico Enchanted Moonlit e descarrega Moonlit Blossoms, empilhando até +80% extra no multiplicador de atordoamento do chefe!',
    howToPlay:
      'Segure/toque rápido no Básico até estender o combo múltiplo e acumular Flash Connect; solte o ataque carregado completo antes de quebrar a barra para que o DPS aproveite os +80% de Stun.',
    buildWhy:
      'King of the Summit 4p + Shockstar Disco 2p (ou inverso), priorizando Disco 6 Impacto% (169–193), Disco 5 Elétrico/ATK e Disco 4 Taxa Crítica para ativar o bônus do set.',
  },
  {
    key: 'Remielle',
    provisional: true,
    role: 'Sub-DPS de Anomalia Lumiflux e grande buffer de ATK em trios tri-Anomalia',
    abilityCondition: 'O adicional dá ATK ao time = 6% / 12% / 40% do ATK inicial dela com 1 / 2 / 3 agentes de Anomalia (ela inclusa)!',
    coreMechanic:
      'Causa dano elemental especial Lumiflux via Luminize (escala como dano de anomalia em Proficiência!) enquanto distribui até **+1.600 de ATK plano ao trio** quando colocada com outras duas Anomalias.',
    howToPlay:
      'Jogue sempre em trios 3-Anomalia (ou no mínimo 2) como com Promeia e Velina; rotacione EX Ode to Dawn, Flower & Feather Dance e Ult para detonar Luminize sem roubar tempo excessivo de campo.',
    buildWhy:
      'Build única entre Anomalias: **Feathered Fate 4p** (+Proficiência e +15% Anomalia Lumiflux) com **ATK% nos Discos 5 e 6** em vez de Maestria/Dano Elemental para tentar bater os **4.000 de ATK na ficha** que fecham o teto do buffer! Disco 4 Proficiência (370–460).',
  },
  {
    key: 'Rina',
    provisional: false,
    role: 'Suporte Elétrica de PEN Ratio coletivo e duração prolongada de Choque',
    abilityCondition: 'Ativa com colega Elétrico ou da Victoria Housekeeping Co.',
    coreMechanic:
      'Enquanto os dois bonecos Drusilla e Anastella estão em campo, transfere parte do próprio PEN Ratio para o resto do time (+12% adicional no total até 30%+) e estende a duração do Choque em +3 s.',
    howToPlay:
      'Mantenha os bonecos ativos em campo usando o EX Dimwit Disappearing Trick / Básico ou Cadeia antes da janela do carry e dê destaque especial ao Quick Assist antes da janela terminar.',
    buildWhy:
      'Como o buff de PEN Ratio ao time escala diretamente com o **PEN Ratio final dela**, o **Disco 5 DEVE ser PEN Ratio%** e o 2p deve ser **Puffer Electro** (mira 38–72% PEN). Disco 6 em Regen. de Energia%.',
  },
  {
    key: 'Robin',
    provisional: false,
    role: 'Defensora Éter fora de campo (escudo, +20% Dano, até +1.000 DEF ao time e Aftershock)',
    abilityCondition: 'Ativa com colega Armeiro (Sunbringer/Claret) ou Atordoador (dá 3.000 Decibéis na entrada e até +800 ATK para Atordoadores).',
    coreMechanic:
      'Entra em **Backstage Concerto** por 80 s e dispara Aftershocks automáticos a cada 10 s: escudos aplicam **Rousing Aria (+20% Dano)** e o estado entrega **Guardian Aria (+80 DEF a cada 1.000 HP acima de 16.000, teto +800 DEF em 26.000 HP; +25% até +1.000 DEF com Accent Beat)**.',
    howToPlay:
      'Abra a luta com a Ultimate (já entra com 3.000 Decibéis no time certo) e saia no Quick Assist para consumir Accent Beat e ativar Backstage Concerto. Retorne ao acumular 120 Starglow para disparar Moment of Starglow e renovar o ciclo.',
    buildWhy:
      '**Bunny in Wonderland 4p** + **Yunkui Tales 2p** (ou Swing Jazz/Bloodwing Nocturne 2p). **HP% nos Discos 4, 5 e 6** até bater o **teto de 26.000 HP inicial**; só troque o Disco 6 por Regen. de Energia se já fechar os 26k de HP.',
  },
  {
    key: 'Roxy',
    provisional: false,
    role: 'Atordoadora de Vento para times de Crítico / Armeiro com buff de Dano Crít. e Windswept',
    abilityCondition: 'Ativa com colega de Ataque, Ruptura ou Armeiro.',
    coreMechanic:
      'Núcleo entrega ATK, Impacto, Dano Crítico ao time e Laceration DMG; o adicional aumenta o multiplicador de atordoamento e o dano direto/Windswept, escalando muito bem com Taxa Crítica.',
    howToPlay:
      'Dispare EX Don’t Catch a Chill (custo baixo de 25 energia!) e golpes que aplicam Contaminação para atordoar rápido enquanto mantém o debuff de atordoamento e buffs ativos para Claret ou Sigrid.',
    buildWhy:
      'Taxa Crítica no Disco 4 (meta 75–100%), PEN/Vento/ATK no 5 e **Regen. de Energia% no Disco 6** para reciclar seu EX de 25 de energia continuamente.',
  },
  {
    key: 'Seed',
    provisional: false,
    role: 'Atacante Elétrica em dupla de Ataque (Vanguard) focada em Básico e Ultimate',
    abilityCondition: 'Ativa com OUTRO agente de Ataque no time (mecânica exclusiva em dupla de Atacantes!).',
    coreMechanic:
      'Pareia com um segundo Atacante (como Cissia, Orphie & Magus ou Corin): troca buffs mútuos de ATK e Dano Crítico quando o parceiro gasta energia, além de ganhar ignoração de RES Elétrica em Básicos e Ultimate.',
    howToPlay:
      'Monte um trio de dois Atacantes + Suporte/Atordoador (ex.: Cissia + Trigger): alterne EX rápido (custa só 10 de energia!) para manter o ciclo Vanguard vivo e descarregar Básicos Falling Petals e Ult.',
    buildWhy:
      'Dawn’s Bloom 4p foi feito para ela (+40% no Dano Básico para Atacante!) + Woodpecker/Branch 2p. Disco 4 Dano Crít./Taxa (75–90%), Disco 5 PEN/ATK/Elétrico e Disco 6 ATK%.',
  },
  {
    key: 'Seth',
    provisional: false,
    role: 'Defensor Elétrico suporte de Anomalia (+100 Proficiência com escudo e -20% RES Anomalia)',
    abilityCondition: 'Ativa com colega Elétrico ou da C.I.S.R.T.',
    coreMechanic:
      'Passar o escudo no golpe final carregado (ou Quick Assist reverso!) injeta até +100 de Proficiência de Anomalia no colega anterior (atenção: o Quick Assist do Seth puxa o colega À ESQUERDA no menu do time!).',
    howToPlay:
      'Posicione o carry (Jane/Yanagi) no slot imediatamente ANTERIOR ao Seth; entre com Assistência Defensiva ou segure Básico até o golpe carregado e aceite o Quick Assist para trás entregando escudo + Proficiência.',
    buildWhy:
      'Proto Punk / Swing Jazz 2p-4p com ATK% no 4 (escudo escala com ATK até 2.600–3.200!), ATK%/Elétrico no 5 e Regen. de Energia% ou Maestria no 6.',
  },
  {
    key: 'Severian',
    provisional: false,
    role: 'Atacante de Vento focado em Ataque Básico e Esquivas',
    abilityCondition: 'Ativa com colega de Vento, Suporte, Atordoamento ou da C.I.S.R.T.',
    coreMechanic:
      'Núcleo entrega Dano Crítico e Dano Comum altos; o adicional injeta ATK em combate enquanto aplica golpes em sequência de Esquiva-Básico e EX Swiftwind Rupture.',
    howToPlay:
      'Mantenha o ritmo ofensivo em campo com Básico Azure Wind’s Shadow e Esquiva seguida de Básico em contra-ataques, encaixando EX Swiftwind Rupture sempre que disponível dentro dos buffs de Norma e Astra.',
    buildWhy:
      'Dawn’s Bloom 4p (Dano Básico) ou Woodpecker Electro 4p + Puffer/Branch 2p; Disco 4 Taxa Crítica (~80% na ficha), Disco 5 PEN Ratio e Disco 6 ATK%.',
  },
  {
    key: 'Sigrid',
    provisional: true,
    role: 'Atacante de Gelo de lança aérea que ganha +66% de Taxa Crítica grátis do núcleo',
    abilityCondition: 'Ativa com colega Atordoador ou de Suporte.',
    coreMechanic:
      'No estado Aerial Patrol Spear o núcleo injeta **+66% de Taxa Crítica direto em combate**, enquanto o adicional adiciona +840 de ATK e +15% de dano contra alvos com Contaminação!',
    howToPlay:
      'Ative Aerial Patrol Spear para encadear os 3 estágios de Converging Spear com EX Shattered Jade, encaixando Chain e Ultimate Frozen Heavens sobre os bônus de Norma/Astra Yao.',
    buildWhy:
      'Como já começa com +66% de Taxa Crít. do núcleo, **NÃO exagere na Taxa Crítica da ficha** (apenas ~34% já fecha 100% em luta!): coloque **Dano Crítico% ou ATK% no Disco 4**, PEN Ratio no 5 e ATK% no 6.',
  },
  {
    key: 'Soldier0Anby',
    provisional: false,
    role: 'DPS Elétrica de campo baseada em marcas Silver Star e explosões de Aftershock',
    abilityCondition: 'Ativa com colega Atordoador ou de Suporte.',
    coreMechanic:
      'Aplica marca White Thunder / Silver Star com Básicos e gasta até 3 stacks dando Especiais rápidos que contam como Aftershock, transferindo +Dano Crítico extra do próprio kit para os Aftershocks do time (Trigger/Orphie!).',
    howToPlay:
      'Bata em sequência de Básicos para encher o símbolo de Silver Star no inimigo, dê 3 toques no Special (Thunder Smite) antes que acabe e repita dentro das janelas de EX/Ultimate Voidstrike.',
    buildWhy:
      'Shadow Harmony 4p (escala Aftershock e dá ATK/Taxa até 3 stacks) + Woodpecker 2p. Taxa Crít. (58–78%) / Dano Crít. (160–200%) no 4, Elétrico/ATK no 5 e ATK% no 6.',
  },
  {
    key: 'Soldier11',
    provisional: false,
    role: 'Atacante de Fogo por timing rítmico (Fire Suppression)',
    abilityCondition: 'Ativa com colega de Fogo ou da New Eridu Defense Force.',
    coreMechanic:
      'Acertar o tempo correto dos cliques no Básico converte o combo em Fire Suppression (dano de Fogo puro + grande multiplicador); após o EX Fervent Fire ou Ult ganha 15 s de Fire Suppression garantido sem errar timing!',
    howToPlay:
      'Marque o ritmo dos Básicos entre cada espadada (ou use EX / Chain / Ult para ganhar golpes garantidos de Fire Suppression) e aproveite Queimadura ou Stun para estourar os últimos golpes da sequência.',
    buildWhy:
      'Inferno Metal 4p (em mono-Fogo com +28% Taxa!), Puffer Electro 4p ou Woodpecker Electro 4p. Taxa/ATK/Dano Crít. no 4, PEN/ATK/Fogo no 5 e ATK% no 6.',
  },
  {
    key: 'Soukaku',
    provisional: false,
    role: 'Suporte de Gelo de alto ATK (+1.000 ATK e +20% Dano de Gelo via Fly the Flag)',
    abilityCondition: 'Ativa com colega de Gelo ou da Section 6.',
    coreMechanic:
      'Segurar o Especial em Fly the Flag com 3 stacks de Vortex transfere até **+1.000 de ATK plano** para o próximo agente no Quick Assist e aplica +20% de Dano de Gelo.',
    howToPlay:
      'Junte 3 cargas de Vortex (EX barato de 30 energia / Cadeia / Ult), segure o Special para plantar a bandeira Fly the Flag e aceite o Quick Assist direto para Ellen ou Miyabi.',
    buildWhy:
      'Precisa bater cerca de **2.777 de ATK** na ficha para fechar os 1.000 de ATK máximo com Fly the Flag: ATK% no Disco 4 e 5, Regen. de Energia% ou ATK% no 6, e Phaethon’s Melody/Swing Jazz conforme o papel no time.',
  },
  {
    key: 'StarlightBilly',
    provisional: true,
    role: 'Hypercarry de Ruptura Física (escala HP → Sheer Force e Dano Crítico alto)',
    abilityCondition: 'Kit provisório (sinergia sem trava fixa); gira ótimo com Lucia e Norma.',
    coreMechanic:
      'Especialidade Ruptura que usa Adrenalina (sem barra de energia comum), soma +0,1 de Sheer Force por ponto de HP e ganha **+90% de Dano Crítico** após Drive Suppression além de +40% de dano em Cadeia, EX e Ultimate com 2 stacks de Starlight.',
    howToPlay:
      'Junte 2 stacks de Starlight com o combo Full-Throttle e Drive Suppression, então despeje a sequência de EX Rocking Footwork, Chain Knight’s Swagger e Ultimate Flying Kick.',
    buildWhy:
      'Yunkui Tales 4p (+12% Taxa Crít. e +10% Sheer Force com 3 stacks!) + Woodpecker 2p. Como já tem +90% de Dano Crít. do núcleo, priorize **Taxa Crítica próxima de 90–100%** com HP% nos Discos 5/6 (meta ~18.000 HP).',
  },
  {
    key: 'Sunbringer',
    provisional: false,
    role: 'Hypercarry Armeira de Fogo (Genesis Flare) — escala DEF, Taxa Crít. até 200% e Emberburst',
    abilityCondition: 'Ativa com colega Atordoador, Defesa ou Armeiro (+25% Dano de Laceração para todos os Armeiros do time por 45 s).',
    coreMechanic:
      'Três combatentes num único slot (Eldreda, Lindverne e Dracaene). Todo golpe é **Dano Afiado** escalando com **DEF**; **Eternal Day** dá até +40% Taxa Crít. e +20% Ignorar DEF, Dano Crít. inicial vira Taxa Crít. (0,35×) e habilidades gravam **Embermark** para detonar em **Emberburst**.',
    howToPlay:
      'Acumule Gash e dispare Maim para juntar 120 **Wishfire**, segure Básico para **Flagbearer - Gathering Blades** (gera Chain Teeth e Flag Order) e despeje EX/Ultimates coordenados na janela de Stun detonando Emberburst.',
    buildWhy:
      '**Monument of the Star 4p** (+16% DEF, +12% Taxa Crít. e 20% Ignorar DEF em Dano Afiado de Fogo; Thorned Rose 4p é alternativa) + **Woodpecker Electro 2p**. Disco 4 em **Taxa Crítica**, Disco 5 em **Dano de Fogo%** (ou DEF%/PEN) e Disco 6 em **DEF%** (meta ≥ 2.600 DEF).',
  },
  {
    key: 'Sunna',
    provisional: true,
    role: 'Suporte Física de ATK plano (até 1.050), +30% Stun e marca explosiva Cat Gaze',
    abilityCondition: 'Ativa com colega de Ataque ou da mesma facção.',
    coreMechanic:
      'Núcleo entrega ao time ATK igual a 30% do ATK inicial dela (teto em **3.500 de ATK para dar +1.050**) e o adicional aumenta em +30% o multiplicador de atordoamento. EX aplica Cat Gaze que detona junto do carry (150% em Ataque, 240% em Anomalia, sempre crítico!).',
    howToPlay:
      'Gaste EX Special Photography Technique antes do ciclo do DPS para aplicar o ATK + Cat Gaze no chefe, troque para o carry estourar a marca com Crítico garantido e renove pela Ultimate Smash It All!.',
    buildWhy:
      'ATK% nos Discos 4 e 5 buscando **3.500 de ATK na ficha** + **Regen. de Energia% no Disco 6** (custo alto de 70 de energia no EX!) + Swing Jazz / Astral Voice / Moonlight Lullaby.',
  },
  {
    key: 'Trigger',
    provisional: false,
    role: 'Atordoadora Elétrica Sniper off-field (+35% multiplicador de atordoamento fora do Stun)',
    abilityCondition: 'Ativa com colega de Ataque ou Elétrico.',
    coreMechanic:
      'Depois de carregar Purge no campo com tiros carregados, dispara tiros de cobertura Aftershock fora de campo gerando Daze sem tomar espaço do carry e aplicando **+35% de vulnerabilidade de dano mesmo fora do Stun!**',
    howToPlay:
      'Entre brevemente para segurar o Básico e carregar a barra Purge até o limite, dispare EX Flash Burial / Ultimate Underworld Requiem quando cheios e deixe Soldier 0 / Seed morando em campo.',
    buildWhy:
      'King of the Summit 4p + Shockstar Disco 2p. **Taxa Crítica no Disco 4 (60–90%)** acelera muito o Daze do adicional de Aftershock dela! Disco 5 Elétrico/ATK e Disco 6 Impacto% (162–186).',
  },
  {
    key: 'Velina',
    provisional: true,
    role: 'DPS de Anomalia de Vento com explosões Windswept + Abloom e conversão de Regen. de Energia',
    abilityCondition: 'Kit provisório (sinergia sem trava fixa); brilha muito em dupla de Vento/Anomalia com Promeia e Yuzuha.',
    coreMechanic:
      'O dano central vem de Windswept e das explosões Abloom dos ciclones Condensed (1,45×), Sweeping (2,55×) e Ultimate (6,8×). A passiva Breeze in Bloom converte **Regen. de Energia inicial acima de 1,2** em até +35% de Dano e +84 de Maestria!',
    howToPlay:
      'Use o EX Wind Shear - Triple Deathblow para rodar seus ciclones, garanta Regen. alta para ciclar Ult Heed the Tempest (maior explosão Abloom de 6,8×) e troque com Promeia/Yuzuha para empilhar Disorder.',
    buildWhy:
      'Wuthering Salon 4p (Anomalia Vento!) + Swing Jazz/Freedom Blues 2p. Diferente de outras Anomalias, **Disco 6 em Regen. de Energia%** é chave porque alimenta diretamente dano, Maestria e frequência de EX/Ult!',
  },
  {
    key: 'Vivian',
    provisional: false,
    role: 'Sub-DPS de Anomalia Etérea off-field (Featherbloom + Abloom escalando em Proficiência)',
    abilityCondition: 'Ativa com outro agente de Anomalia ou Etéreo.',
    coreMechanic:
      'Transforma Guard Feathers em Featherbloom fora de campo sempre que um colega usa EX: o golpe estoura um Abloom proporcional à Proficiência dela (6,15% da anomalia original a cada 10 de Proficiência!), além de buffar Corrupção e Disorder.',
    howToPlay:
      'Recarregue Guard Feathers com o EX Violet Requiem ou Chain Attack e saia de campo imediatamente — enquanto Alice, Yanagi, Jane ou Miyabi usam EX, a Vivian chove Featherbloom dos bastidores.',
    buildWhy:
      'Phaethon’s Melody 4p (dá +45 Proficiência no EX do time e +25% Etéreo se outro membro usar EX — perfeito para ela!). Disco 4 Proficiência (380–450), Disco 5 Etéreo/PEN/ATK e Disco 6 Maestria.',
  },
  {
    key: 'Yanagi',
    provisional: false,
    role: 'DPS de Anomalia Elétrica de duas posturas e Polarity Disorder',
    abilityCondition: 'Ativa com outro agente de Anomalia ou Elétrico.',
    coreMechanic:
      'Alterna entre posturas Jougen (+Dano Elétrico) e Kagen (+PEN Ratio) no Básico; o EX Gekka Ruten (custo baixíssimo de 10 para entrada / Polarity) e a Ultimate detonam **Polarity Disorder** mesmo sem trocar de elemento, além de buffar Disorder do time!',
    howToPlay:
      'Gire as duas posturas de Básico mantendo ambos buffs vivos, use o EX quando o alvo já tiver Choque (ou anomalia de colega como Miyabi/Vivian/Rina) para disparar Polarity Disorder contínuo.',
    buildWhy:
      'Chaos Jazz / Thunder Metal / Freedom Blues ou 2+2+2 conforme time (de Miyabi sub a hypercarry de Choque). Disco 4 Proficiência (350–450), Disco 5 PEN/Elétrico/ATK e Disco 6 Maestria (ou ATK% em times específicos).',
  },
  {
    key: 'YeShunguang',
    provisional: false,
    role: 'Atacante Física de Enlightened Mind e Ether Veil (+30% Taxa Crít. grátis no núcleo)',
    abilityCondition: 'Sem trava rígida de equipe; forma o trio meta Físico com Dialyn e Sunna (ou Zhao/Caesar).',
    coreMechanic:
      'Ao entrar em campo recebe **+30% de Taxa Crítica e +25% de Dano** pelo núcleo Unity; concentra dano pesado de corte Físico no estado Enlightened Mind e aproveita bônus do Ether Veil.',
    howToPlay:
      'Deixe Dialyn e Sunna prepararem o Stun e o Ether Veil com buffers de ATK/Stun, depois entre com Ye Shunguang (já ativando +30% Taxa) para ciclar Sunderlight - Annihilation, EX Return to Dust e as duas Ultimates.',
    buildWhy:
      'White Water Ballad 4p (até +20% Taxa Crít. e +10% ATK no Ether Veil!) + Branch & Blade Song 2p. Como soma ~50% de Taxa entre núcleo e set, **~50% na ficha** já fecha crítico cheio — invista pesado em **Dano Crítico (180–200%) e ATK%**!',
  },
  {
    key: 'Yidhari',
    provisional: false,
    role: 'Hypercarry de Ruptura de Gelo com bônus de HP faltante e Ether Veil',
    abilityCondition: 'Ativa com colega Atordoador ou de Suporte.',
    coreMechanic:
      'Usa Adrenalina e escala em Sheer Force via HP Máx. (núcleo converte HP em Sheer Force e dá Dano Comum; Ether Veil sobe ainda mais o HP do time); gera mais dano quanto menos HP restante tiver dentro do ciclo seguro.',
    howToPlay:
      'Combine com Lucia e Lycaon/Pan Yinhu para empurrar HP máximo acima de 18.000+, ative EX Glacial Crush dentro da janela de Ether Veil e descarregue Básico + Ultimate Crossing the River of Regret.',
    buildWhy:
      'Yunkui Tales 4p + Woodpecker Electro 2p. Disco 4 Crítico (58–66% Taxa + 120–150% Dano Crít.), Disco 5 Dano de Gelo ou HP% e Disco 6 HP% (meta 18.000–20.000 HP).',
  },
  {
    key: 'Yixuan',
    provisional: false,
    role: 'Hypercarry Etérea de Ruptura de altíssima versatilidade de ataque (EX, Assist, Cadeia e Ult)',
    abilityCondition: 'Ativa com colega de Atordoamento, Suporte ou Defesa.',
    coreMechanic:
      'Converte HP Máx. em Sheer Force (que ignora 100% da DEF do inimigo) pelo núcleo e aplica bônus enormes em EX Ink Manifestation, Assist Follow-up, Chain Auric Ink Rush e Ultimate Qingming Skyshade.',
    howToPlay:
      'Aproveite aparos com EX e assistências de campo com Dialyn e Lucia para manter o fluxo contínuo sem parar de gerar Sheer Force, encaixando Chain Attacks e Ultimates na janela de buffs da Lucia.',
    buildWhy:
      'Yunkui Tales 4p + Woodpecker Electro 2p. Mire **16.000–18.000 HP** (HP% no Disco 6 e alternativa no 5 junto de Dano Etéreo) e Taxa Crítica perto de 80–90% em combate com Dano Crít. 140–160%.',
  },
  {
    key: 'Yuzuha',
    provisional: false,
    role: 'Suporte Física de referência para times de Anomalia (ATK, Acúmulo, Anomalia/Disorder + Energia na Ult)',
    abilityCondition: 'Ativa com qualquer agente de Anomalia ou da Spook Shack.',
    coreMechanic:
      'Núcleo entrega ATK alto para o time (+até 1.200) e Dano Comum via Tanuki Wish / Sweet Scare; o adicional aumenta velocidade de acúmulo, dano de Anomalia e dano de Disorder em escala massiva! Além disso, a Ultimate devolve **25 de energia para cada colega**.',
    howToPlay:
      'Aplique EX Cavity Alert para ativar Sweet Scare / Tanuki Wish e garanta o uso da Ultimate assim que carregar para encher +25 de energia nas duas parceiras de Anomalia e acelerar o ciclo inteiro de Disorder.',
    buildWhy:
      'Busque **3.000 de ATK** na ficha (Discos 4 e 5 de ATK%, Disco 6 Maestria ou ATK%) + **Phaethon’s Melody 2p** ou sets de suporte para bater ~171 de Maestria (teto do adicional de acúmulo!).',
  },
  {
    key: 'Zhao',
    provisional: false,
    role: 'Defensora de Gelo que abre Ether Veil (+HP, +1.000 ATK e +Dano comum ao time)',
    abilityCondition: 'Ativa com colega de Ataque, Anomalia ou Suporte.',
    coreMechanic:
      'Em Ether Veil Wellspring recupera HP, eleva o HP do time (útil inclusive para Ruptura!), entrega buff de ATK via núcleo e soma até +40% de Dano Comum pelo adicional conforme escalonamento em HP.',
    howToPlay:
      'Use EX Frostflow Tundra (custo 80 — exige Regen.!) e a Ultimate Bunny Barrage para manter o Ether Veil sempre ativo fora de campo enquanto Ye Shunguang/Sunna ou times de Ataque aproveitam o campo.',
    buildWhy:
      'Totalmente focada em vida alta: **HP% nos Discos 4 e 5** (meta **25.000 de HP** na ficha!), **Regen. de Energia% no Disco 6** (para pagar o EX de 80 de energia) e Yunkui Tales 2p (+10% HP).',
  },
  {
    key: 'ZhuYuan',
    provisional: false,
    role: 'Atacante Etérea de janela de Burst (descarrega Shotshells em Suppressive Mode)',
    abilityCondition: 'Ativa com colega de Suporte ou da C.I.S.R.T.',
    coreMechanic:
      'Núcleo amplia muito o dano de Suppressive Mode contra inimigos **atordoados** (+80%!). Usar EX, Chain ou Ult enche Enhanced Shotshells e o adicional soma +30% de Taxa Crítica logo após.',
    howToPlay:
      'Fique pouco tempo fora do Stun — junte cargas entrando com Chain Attack ou usando EX barato enquanto o atordoador trabalha; assim que atordoar, despeje todas as Enhanced Shotshells segurando Básico + Ult.',
    buildWhy:
      'Como o adicional dá +30% de Taxa Crít. após EX/Chain/Ult, **60–70% de Taxa na ficha** já basta! Chaotic Metal 4p ou Woodpecker/Puffer + 2p Branch Blade. Disco 5 ATK% (já tem +80% Dano no núcleo!) ou Etéreo/PEN, Disco 6 ATK%.',
  },
]

export const AGENT_GUIDE_BY_KEY: Record<string, AgentPlaybook> = Object.fromEntries(AGENT_GUIDES.map((g) => [g.key, g]))
