# Helper

Guias e ferramentas para cinco jogos gacha, em português: **Zenless Zone Zero** (guia dos agentes e otimizador de builds), **Genshin Impact** (fichas, Reações Lunares, simulador de times e guias), **Honkai: Star Rail** (fichas, 9 Caminhos, simulador de Velocidade/AV e guias), **Arknights: Endfield** (fichas dos operadores, times, fábricas AIC e guias) e **Silver Palace** (fichas e guias do beta).

O otimizador de builds para **Zenless Zone Zero** é inspirado no [Fribbels HSR Optimizer](https://github.com/fribbels/hsr-optimizer).
Avalia a build que cada agente está usando (nota, rolls úteis, onde está o maior ganho) e encontra a combinação de
Drive Discs que dá mais dano, sozinho ou dentro de um time em que os outros membros já têm build definida.

O núcleo de busca é genérico (slots, sets de 2 e 4 peças, stats), e o ZZZ é o primeiro "pacote de jogo".

## Página inicial e jogos

O site abre na página inicial do Helper (`#/`). A identidade dela vem do que todo gacha tem em comum: a escala de
raridade (azul, roxo e dourado) e a tela de resultado de uma tiragem de 10. A tiragem mistura personagens de todos os
jogos (`src/hub/roster.ts` e `src/hub/pull.ts`; o teste `roster.test.ts` confere o elenco com os dados de cada jogo), e
cada carta mostra a raridade e o nome do jeito do seu jogo. Abaixo, um banner por jogo cadastrado (`src/hub/games.ts`)
leva à página do jogo, que tem os guias e, quando existe, o otimizador. Cada jogo é uma parte separada do bundle, carregada só
quando aberta (`src/Root.tsx`):

- **Zenless Zone Zero** (`#/zzz`): ficha de cada um dos 62 agentes com seção "Como jogar e montar" (função, sinergia de trio, mecânica de núcleo, rotação e racional de build) e build recomendada (W-Engines, sets de discos,
  mains e substats, metas de stat, do Prydwen; times do guia v3.3), além de 6 guias do sistema (`#/zzz/guias`, com os 30 sets de Drive Discs catalogados), em `src/games/zzz/guide/`, e o otimizador descrito
  abaixo, nos endereços de sempre (`#/avaliar`, `#/otimizar`, `#/discos`).
- **Genshin Impact** (`#/genshin`), no visual "Crônicas de Teyvat" (firmamento noturno de Celestia `#161d31`, pergaminho quente `#fdfaf3`, ouro Primogema e serifa Bodoni Moda; CSS em `src/games/genshin/ui/genshin.css`): fichas completas de 122 personagens (incluindo Natlan e Nod-Krai), catálogo de 17 conjuntos de artefatos e 31 armas (`#/genshin/equipamentos`), simulador de times com Ressonâncias, Reações Lunares, Presságio Lunar, seletor visual e gerador de rotação (`#/genshin/times`), além de 7 guias interativos com calculadoras de Valor Crítico (CV) e Recarga de Energia (`#/genshin/guias`). Arte e ícones oficiais em `public/genshin/`, baixados por `python3 scripts/fetch-genshin-images.py`.
- **Honkai: Star Rail** (`#/star-rail`), na estética Art-Déco do Expresso Astral (obsidiana `#0b0c12`, ouro champanhe `#e5c57d`, marfim `#f4efe2` e carmesim do Passe Especial `#9e2f2b`; CSS em `src/games/starrail/ui/starrail.css`): fichas de 93 passageiros (incluindo Amphoreus e o 9º Caminho **Euforia**), catálogo de 16 Relíquias de Caverna, 12 Ornamentos Planares e 35 Cones de Luz (`#/star-rail/equipamentos`), simulador de esquadrões com balanço de SP, calculadora de Action Value e linha do tempo do Ciclo 0 / sincronia "-1 VEL" (`#/star-rail/times`), além de 7 guias técnicos completos (`#/star-rail/guias`). Arte e ícones oficiais em `public/starrail/`, baixados por `python3 scripts/fetch-starrail-images.py`.
- **Silver Palace** (`#/silver-palace`), no visual do site oficial do jogo (azul-noite, serifa Bodoni Moda prateada,
  etiquetas creme; CSS em `src/games/silverpalace/ui/silverpalace.css`): fichas dos 15 personagens do beta (kit, rotação, Implementos, Epifania, Psyches,
  parceiros) e guias de ressonância, montagem de time, equipamentos e gacha, em português, resumidos do
  [Silver Palace Meta](https://www.silverpalacemeta.com/guides), com links para outras fichas (Kaiden, Prydwen,
  ZeroLuck, Icy Veins). Tudo vem dos betas fechados, e as páginas avisam isso. Dados em `src/games/silverpalace/`; a arte
  oficial dos personagens fica em `public/silverpalace/`, baixada por `python3 scripts/fetch-silverpalace-images.py`. Como o equipamento
  do jogo tem stats fixos, não há otimizador para ele.
- **Arknights: Endfield** (`#/endfield`), no visual claro do site oficial (papel com linhas de relevo, amarelo-neon,
  rótulos de painel; CSS em `src/games/endfield/ui/endfield.css`): fichas dos 34 operadores (como jogar, rotação em 4 passos, builds principais e alternativas com miniaturas e justificativas, armas com stats e passiva, ordem das habilidades, atributos, pontos fortes/fracos e os times em que aparecem),
  32 times, catálogo de 72 armas, 16 sets T4 (48 peças) e 5 ícones de tipos de arma em `src/games/endfield/equipment.ts` e seis guias (primeiros passos; elementos, infusões e reações; combate, combos e rotação; equipamentos e artificing; armas e essências; times para começar). Builds, times e atributos resumidos
  e traduzidos do [Endfield Hub](https://endfieldhub.org/tools/operator-builds), com dados e ícones de equipamentos da [Endfield Talos Wiki](https://endfield.wiki.gg); os dados ficam em
  `src/games/endfield/` (`operators.data.ts` e `teams.data.ts` são gerados). Os retratos, armas, equipamentos e ícones oficiais ficam em
  `public/endfield/`, baixados por `python3 scripts/fetch-endfield-images.py`.

## O que já faz

- **Puxar pelo UID**: digite o UID do jogo e o site traz os agentes da vitrine do perfil (até 6) com W-Engine, nível,
  núcleo, mindscape e os 6 discos, pela API pública do [Enka.Network](https://enka.network). Da conta só contam os discos,
  o W-Engine (e o refino dele) e o mindscape: o agente é tratado como nível 60, núcleo F e habilidades no 12, e o
  W-Engine como 60/60. Mindscape e refino também podem ser escolhidos na tela. Só aparecem os agentes que estão na
  vitrine do perfil, com os detalhes visíveis. A foto de perfil e o nível do Inter-Knot também vêm e aparecem na conta,
  no menu lateral (fotos em `public/zzz/pfps/`, baixadas por `python3 scripts/fetch-zzz-images.py --pfps-only`).
- **Avaliar builds** (aba inicial): para cada agente com discos equipados no inventário, mostra retrato, W-Engine, stats
  em combate, os 6 discos com os rolls de cada substat e uma **nota de SSS a D**, sem precisar rodar a busca.
  - **Nota composta.** A HoYoverse não tem nota oficial; os sites usam Crit Value, rolls úteis e, só o Fribbels (HSR), o
    dano contra um benchmark. A nota final é a média ponderada de quatro eixos, cada um com a sua nota na tela:
    **Dano** (45%, o benchmark abaixo), **Discos** (10%, nota média das peças pelo dano dos substats; a peça de benchmark realista vale 100%), **Metas de stat**
    (25%, o "Best Endgame Stats (Level 60)" do Prydwen, com as alternativas "escolha 1" e os tetos) e **Build
    recomendada** (20%: sets pela performance relativa do Prydwen, mains dos discos 4/5/6 pela ordem dele e W-Engine
    pela performance na lista). Os dados vêm da aba Build dos 62 agentes (12/11/2026), extraídos por
    `scripts/extract-prydwen-builds.py` para `src/games/zzz/data/prydwenBuilds.json`; a lógica está em
    `src/games/zzz/prydwenScore.ts`. Sem dados de um eixo, os outros se renormalizam. Ainda fora da nota: a prioridade de
    substats do Prydwen e as metas de Regen. de Energia e Sheer Force.
  - O eixo de Dano segue o [Benchmark Scoring do Fribbels](https://github.com/fribbels/hsr-optimizer/blob/main/docs/guides/en/benchmarks.md),
    adaptado ao ZZZ. O dano do combo é comparado com três builds geradas na hora, com os sets e mains de referência
    (os do jogador se estiverem entre os recomendados pelos guias; senão, os melhores recomendados):
    **Nota de cada peça:** pelo dano dos substats dela na build, com 0% = mesma peça sem substats e 100% = peça de benchmark realista (4 substats úteis, ~60% dos rolls úteis), que vale **S+**; só peças perto da perfeita (9 rolls no melhor stat) chegam ao topo.
    **0%** sem substats; **100% (benchmark)** build forte e realista: cada disco tem 4 substats iniciais fixos (1 roll cada,
    os melhores) e 5 upgrades aleatórios entre eles, então cada um recebe em média 5/4 de roll a mais (valor esperado). Só 60% desses rolls caem em stats úteis (≈32 de 54), porque no ZZZ ninguém fecha 54/54 úteis e 30+ já é uma build forte;
    **200%** build perfeita com 54 rolls, todos os upgrades no melhor stat. Abaixo do benchmark, nota = (dano − base)/(benchmark − base);
    acima, 1 + (dano − benchmark)/(perfeita − benchmark).
    A build perfeita escolhe os rolls olhando até 12 rolls à frente, para achar efeitos do kit que só começam acima de
    um valor (Dano Crít. do JuFufu acima de 2800 de ATK, Taxa Crít. da Jane acima de 120 de Proficiência) e a combinação
    Taxa + Dano Crít., que a escolha de 1 em 1 subestima (com a lista antiga de mains, Koleda e Pulchra ganhavam ~9% na perfeita; com as
    listas do Prydwen a diferença sumiu, e o olhar à frente fica como garantia, nunca pior que a escolha 1 a 1).
  - **Mains pela build inteira:** quando um slot tem mais de uma main válida (Jane: ATK% ou Maestria no disco 6), cada
    alternativa é medida na build de benchmark inteira, com os substats de todos os discos reotimizados, e não trocando só
    a main com os seus rolls fixos. Diferença de até 3% é "equivalente" (as duas servem). Se a sua combinação de mains
    4/5/6 está nas listas recomendadas e rende pelo menos 97% da melhor, ela vira a referência da nota (a escolha válida
    não é punida). Maestria, Regen. de Energia e Impacto, quando o kit não os converte em dano, valem por efeitos que o
    dano por golpe não mede (acúmulo de anomalia, energia, atordoamento): a nota também não pune essas mains.
  - **Acúmulo de anomalia e frequência de gatilhos no dano** (agentes de Anomalia): o acúmulo da rotação padrão é
    calculado como o Zenless Optimizer faz: base do golpe (`AttributeInfliction` dos dados do jogo, em `kits.json`,
    gerado por `scripts/add-combo-buildup.py`) × Maestria ÷ 100 × (1 + bônus de acúmulo) × (1 − resistência do inimigo ao
    acúmulo). Os bônus vêm do kit do agente e dos colegas do time de referência (Miyabi, Yanagi, Yuzuha, Astra Yao, Seth,
    Grace...). Dividido pelo limiar da barra (3.000; 3.600 no Físico; **suposição do ZSim**, não dado do jogo, com +2% no
    limiar a cada gatilho), dá os gatilhos da rotação. No cenário de referência o dano da anomalia padrão (Alice, Grace,
    Jane, Phoenix, Piper, Vivian e agentes sem combo próprio) é multiplicado por esses gatilhos, então Maestria, bônus de
    acúmulo e resistência passam a render dano. As anomalias contínuas (Fogo, Elétrico, Etéreo; 10 s) valem no máximo
    duração da rotação ÷ 10 gatilhos (disparar de novo só renova); as instantâneas (Físico, Gelo, Vento) não têm teto. A
    **duração da rotação** é 20 s por padrão e se ajusta no painel (0 desliga e volta à contagem fixa do combo, que o
    otimizador continua usando). Entram no modelo Alice, Aria, Burnice, Grace, Jane, Phoenix, Piper, Promeia, Vivian e
    Yanagi; Miyabi, Remielle e Velina têm o combo calibrado à mão (Frostburn, Luminize, Abloom) e ficam com a contagem
    fixa.
  - **Disorder:** quando um colega do time de referência de **outro atributo** dispara a anomalia dele enquanto a do
    agente está ativa (janela de 10 s), a anomalia do agente explode. Cada explosão vale 450% do ATK mais um termo por
    tick restante (Fogo 50% a cada 0,5 s, Etéreo 62,5% a cada 0,5 s, Elétrico 125% a cada 1 s, Gelo e Físico 7,5% a cada
    1 s), com 5 s restantes em média, e usa Proficiência, bônus de Disorder, DEF e RES; não crita. Explosões por
    rotação = o menor entre os gatilhos de outro atributo dos colegas (calculados com o acúmulo da rotação padrão e a
    Maestria da build de benchmark deles), os gatilhos do agente e rotação ÷ 10. As fórmulas vêm de um guia de terceiros,
    conferido com o ZSim (que usa o tempo restante): **não são dado do jogo**. Vento e Lumiflux não têm fórmula e ficam
    sem Disorder; o Disorder das anomalias dos colegas que o agente sobrescreve não conta na nota dele.
  - **Valor no time** (suporte, atordoamento e defesa): o dano próprio não é a função desses agentes, então o painel mede o
    dano do combo de um atacante de referência (o primeiro atacante, anomalia ou ruptura da regra de time do agente, na
    build de benchmark dele) **sem** o agente, **com** o agente na build do jogador e **com** o agente na build de
    benchmark. Os buffs dependem dos stats do agente (ex.: o ATK de time da Astra Yao é 35% do ATK inicial dela, até
    1.200); agentes com buffs fixos dão o mesmo ganho com qualquer build. A build de benchmark do agente é montada para o
    dano próprio dele, que pode não ser a melhor para os buffs (não há build "perfeita" para buffs).
  - **Validação do dano** (`src/games/zzz/damage.validation.test.ts`): (1) âncoras, números publicados por fontes
    independentes que o motor reproduz: fator de DEF 0,4545 contra um chefe nível 60, 10% de PEN Ratio = +5,77% a 0% de PEN
    e +12% a 90%, PEN Ratio 24% passando +30% de Dano Elemental com ~199% de bônus total, multiplicador de nível da anomalia
    2,0; (2) um oráculo, a fórmula reescrita à parte, contra o motor em 4.000 casos aleatórios (erro < 1e-12); (3) uma
    varredura dos 62 agentes: dano finito e positivo, os três caminhos de cálculo concordando, nenhum stat bom derrubando o
    dano, limite superior da busca nunca abaixo do real, combos sem linha inválida (rupturas em Sheer, Claret em DEF) e
    nota com referências em ordem. O oráculo prova que a implementação segue a fórmula; que a fórmula é a do jogo é o que as
    âncoras e as fontes sustentam (sem os tetos de redução de DEF e de RES, cujos valores não achei).
  - **Estudo dos melhores discos** (`npm run study:discs` → `src/games/zzz/data/bestDiscs.json`; relatório em
    [`docs/melhores-discos.md`](docs/melhores-discos.md), gerado por `scripts/build-disc-report.py`): para os 62 agentes, todos os sets
    4p/2p e todas as mains medidos pelo dano da build inteira no cenário de referência (substats em valor esperado), sem olhar guia, e
    a comparação com a melhor build que usa só os sets e mains das fontes. Só mede dano; suportes e atordoadores seguem o guia.
  - **Energia** (aba "Energia" da avaliação; `src/games/zzz/energy.ts`, dados em `data/energy.json` de `scripts/extract-zsim-energy.py`,
    correções em `OVERRIDES`): o EX Special gasta energia (custo por agente) e a energia entra por três vias: Regen. de Energia por segundo,
    golpes (ataque básico, contra-ataque de esquiva, assistência; o Regen. não os multiplica) e efeitos de colegas e de W-Engines (Ultimate
    da Yuzuha: 25 para cada colega; Elegant Vanity). A Astra Yao não dá energia ao time: o Elegant Vanity é dela e o Tremolo gasta 25. A
    rotação é a de um ciclo de endgame de **30 s por função** (`src/games/zzz/rotation.ts`, parâmetros do dono do projeto para a 3.3). Custos
    e energia dos golpes vêm do ZSim (38 agentes) e, para os outros 24, dos dados do dono do projeto (`data/energyExtra.json`, de
    `scripts/build-energy-extra.py`: custo do EX e Daze; a energia dos golpes ficou indisponível e usa a média da especialidade; o EX pago com
    Adrenalina ou Sharpness, de Ruptura e Armorer, não entra no limite de energia). **Ligado por padrão:** o EX sai só na fração que a energia
    sustenta, então o Regen. de Energia rende dano (hoje limita 9 agentes, os de EX caro e poucos golpes) e pode virar a main do disco 6.
    A aba mostra a conta da rotação, o Regen. que a fecha, o dano perdido e quanto rende +0,1 de Regen.; o interruptor está na própria aba.
  - **Atordoamento** (aba "Atordoamento"; `src/games/zzz/stun.ts`): cada golpe soma Daze à barra do inimigo (multiplicador de Daze do golpe
    × Impacto do agente, na mesma rotação de 30 s por função; multiplicadores do ZSim, média da especialidade para os agentes sem dados).
    Com a barra cheia o inimigo fica atordoado por uma janela e depois a barra recomeça, então o tempo atordoado = janela ÷ (tempo para
    encher + janela). O chefe de referência é o de Shiyu/Deadly Assault (barra de 11.031, 12 s), com outros chefes selecionáveis.
    **Ligado por padrão:** o multiplicador de atordoamento vale só nesse tempo (14% a 47% no time de referência), para o time inteiro, então
    o Impacto dos atordoadores passa a render dano no "Valor no time". O Daze da Cadeia e da Ultimate não conta (acontecem na janela).
  - **Dossiê e visão geral para a reforma** (`docs/avaliador.md`, `docs/dossie-agentes.md`, `npm run dossier` e `scripts/build-dossier.py`): como o
    avaliador funciona de ponta a ponta, as fontes de dados, os limites conhecidos e, para cada um dos 62 agentes, kit, W-Engine, times, builds
    de cada fonte, metas, energia, Daze, rotação e resultado da calibração.
  - **Reforma do avaliador** (`docs/reforma.md`): nota por função (suporte, atordoador e defesa pelo valor no time), rotação única de 30 s por
    agente (dano, energia, Daze e anomalia dos mesmos golpes), valor no time sobre o atacante do time na tela, aviso do progresso real do UID e
    ganho de +1 roll por substat.
  - **Calibração** (`docs/calibracao.md`, `npm run calibration` e `scripts/build-calibration-report.py`): comparação dos 62 agentes com
    energia e atordoamento desligados e ligados. A build de benchmark usa o mesmo modelo, então continua valendo 100%; as faixas de nota
    mantêm o significado.
  - **Guia da versão 3.3** (colado em 14/11/2026, citando Prydwen, Mobalytics, Icy Veins e Timesaver; `scripts/build-guia-v33.py` →
    `data/guiaV33.json`): 1º e 2º set 4p/2p, mains dos espaços 4/5/6 e até 3 times de cada um dos 62 agentes. Entra por último na lista de
    build recomendada (só acrescenta alternativas; a nota de sets vale 0,9 para um set que só as fontes secundárias listam) e os times viram
    botões na linha do time de referência. O time padrão continua o do Game8/Prydwen.
  - **Confirmações** (`docs/confirmacoes.md`): respostas do dono do projeto às divergências entre Prydwen, GenshinBuilds, guia 3.3 e ZSim
    (4p de referência de 18 agentes, 6 times de referência, custos de energia, chefes de Daze) e o que mudou por causa delas.
  - **Valor no time por atacante:** na aba "Valor no time" de suportes, atordoadores e defensores, o ganho também é calculado para cada
    atacante dos times do guia 3.3 (com o outro colega do time), além do atacante da regra.
  - **Build recomendada:** os sets 4p/2p e as mains de cada slot que definem as builds de referência do dano vêm do
    Prydwen (`data/prydwenBuilds.json`) e da lista antiga curada, juntas (o Prydwen vem primeiro na ordem; 39 agentes não
    têm 4p na página dele). O eixo "Build recomendada" da nota composta usa as mesmas listas, então os dois eixos concordam.
  - Faixas do Fribbels: F+ 45%, D 50%, D+ 55%, C 60%, C+ 65%, B 70%, B+ 75%, A 80%, A+ 85%, S 90%, S+ 95%, SS 100%,
    SS+ 106%, SSS 113%, SSS+ 121%, WTF 130%, WTF+ 140% e **PHAETHON** 150% (o AEON do Fribbels, com o nome do Proxy
    lendário de New Eridu), que só vale para discos verificados: importados do jogo pelo UID.
  - O peso de cada substat é o ganho de dano de 1 roll na build atual, comparado com o melhor stat. A nota de cada disco é
    a soma dos rolls ponderados dividida pelo máximo possível com aquela main, em passos de 5% como o Stat Score do
    Fribbels (S 50%, SS 60%, SSS 70%, WTF 80%, PHAETHON 90%).
  - Aponta main stat errada e, para cada slot, a **troca realista**: quanto renderia um disco de benchmark do mesmo set
    (melhor main permitida, 4 melhores substats e upgrades em valor esperado) e a nota que a build teria depois dela;
    o disco perfeito (sorte máxima nos 9 rolls) fica só como teto. Também compara os seus rolls com os
    da build perfeita.
  - **Stats sobrando:** só a Taxa Crít. tem teto de verdade (o crítico para em 100%): os rolls que passam disso
    aparecem com quanto renderia movê-los para o melhor stat. Os demais stats essenciais do agente nunca contam como sobra
    por causa do kit: quando um efeito chega no máximo (Paixão da Jane em 420 de Proficiência, crítico da Sear da Phoenix
    em 255 de Maestria, bônus de Regen. da Velina), o painel só avisa, e diz se o stat continua aumentando o dano direto.
    Também aparecem rolls em stats sem efeito algum para o agente (DEF e HP para atacantes, por exemplo).
  - **Cenário de referência**, igual para qualquer conta (como o time do benchmark do Fribbels): inimigo com vida infinita,
    DEF 953, sem resistência e sempre atordoado (multiplicador base 150% mais o bônus de atordoamento dos colegas), e um
    time de colegas com **stats fixos**, que não vêm dos discos da conta. O time segue uma **regra por agente**
    (`src/games/zzz/teamRules.ts`): por padrão atacante, ruptura e anomalia usam atordoador + suporte, atordoador usa
    atacante + suporte, e há regras próprias, como a Remielle com **3 agentes de Anomalia** (o adicional dela dá ATK
    ao time de 6%, 12% ou 40% do ATK inicial com 1, 2 ou 3 anomalias, e a nota já usa a contagem do time). Cada função
    vira um agente representante da tabela do arquivo. Os **62 agentes** têm
    **dois colegas fixos** (os 45 com condição de composição no kit e os outros 15, sem condição ou com ficha provisória; a regra padrão por especialidade só fica de reserva) tirados da aba "Teams & Synergy" do Prydwen (lida em 12/11/2026): entre os parceiros que o
    Prydwen recomenda, ficam os dois que cumprem mais condições do kit (especialidade, atributo ou facção), usando a ordem
    do Prydwen e especialidades diferentes para desempatar. A Astra Yao, suporte de Atacante, usa Evelyn mais um atordoador. A Jane (Remielle + Yuzuha) foi lida numa segunda tentativa. No cartão da nota aparecem os colegas com mindscape (M) e refino
    (R); o time é sempre editável: clicar no colega abre uma janela como a do Fribbels (agente e mindscape, W-Engine e
    refino, sets de 4 e 2 peças, ou stats digitados, com Cancelar e Salvar) e clicar no Bangboo abre a dele e fica salvo no navegador por agente, com botão para voltar à regra. Por padrão cada colega usa a sua própria
    build de benchmark (100%). O time tem também um **Bangboo**: como a fonte de dados do projeto não traz Bangboo, o nome
    e os bônus do efeito dele são digitados e entram como buffs do time. O dano do combo aparece no cartão, nos stats e
    ao lado do benchmark e da perfeita. O combo e o W-Engine do agente avaliado seguem os do otimizador; buffs extras do
    otimizador não entram na nota.
  - Os stats aparecem em dois blocos: **Stats** (da ficha, sem bônus de combate) e **Atributos de combate** (com passivas,
    W-Engine, mindscape, sets e time), com ↑ no que subiu.
- **Kits de todos os 62 agentes e 103 W-Engines**, como no Fribbels: passivas de núcleo, adicional, mindscapes e
  passiva do W-Engine por refino, com as condições de cada um (liga/desliga, stacks, opções). Vêm das fichas do
  Zenless Optimizer, lidas por `scripts/extract-zzz-kits.py` (o script interpreta o texto das fichas, sem executar o
  código delas) e gravadas em `src/games/zzz/data/kits.json`; o site avalia as expressões em `src/games/zzz/kit/`.
  - Buffs que dependem de stat do próprio agente viram conversões recalculadas para cada build (Paixão da Jane,
    crítico da Sear da Phoenix por Maestria, Regen. de Energia da Velina, Sheer Force por HP etc.); buffs que valem só
    para certas habilidades entram só nelas (ex.: +60% da Miyabi no Shimotsuki).
  - Combo padrão de todo agente com os multiplicadores reais (nível 12): Ultimate, Cadeia ×2, EX ×2, básico ×2,
    contra-esquiva e assistência, mais a anomalia do atributo para agentes de Anomalia.
  - **Conferência no Prydwen (12/11/2026):** os valores por refino dos 102 W-Engines que o Prydwen lista e as passivas
    de núcleo, adicional e mindscapes dos 62 agentes foram comparados com o `kits.json`. As divergências do Zenless
    Optimizer corrigidas estão em `scripts/apply-kit-fixes.py` (rode depois do extrator): Steel Cushion (Dano Físico
    20/25/30/35/40%, não 25-50%) e Roaring Fur-nace (+10/11,5/13/14,5/16% de Dano de Fogo ao time por stack, que o
    extrator deixava como texto sem efeito). Lucy, Astra Yao, Soukaku, Yuzuha e Roxy conferem em todos os números de dano; a Sunna (ficha provisória) ganhou M1, M2, M4 e o **Cat Gaze** como golpe extra no combo de quem é avaliado (150% do ATK para Ataque, 240% para Anomalia; +200% / +300% no M2; crítico garantido com +80% de Dano Crít.; +50% de Dano no M6, em que ela também dispara o dela, com crítico garantido e Dano Crít. +0,03% por ponto de ATK inicial até 105%, conferidos nos parâmetros do ZO). É o primeiro efeito de preset que acrescenta uma linha ao combo (`extraRows` em `kit/agents.ts`). Os valores no nível máximo do núcleo (controle de nível da página) conferem para Dialyn, Norma, Ben e Sunna; a Norma ganhou a conversão de Sheer Force em ATK, e Severian e Dialyn a cláusula "ou mesma facção" do adicional. Os **mindscapes das 11 fichas provisórias** (Aria, Cissia, Nangong Yu, Norma, Promeia, Pyrois, Remielle, Sigrid, Starlight Billy, Sunna e Velina) foram lidos no Prydwen e entram no preset quando cabem nos stats do motor (Taxa e Dano Crít., ATK, PEN, ignorar DEF/RES, reduzir RES do inimigo, Proficiência, Dano por tipo de golpe); os **golpes extras** dos mindscapes entram como linhas do combo do próprio agente (`extraRows`): mísseis do M6 da Norma, Abloom do M6 da Nangong Yu, Corrode Bone da Cissia (M4 e M6), golpes de Gelo da Sigrid (M1 e M6), Brilliant Starlight do Starlight Billy, Abloom do M6 da Promeia e Luminize da Remielle (M4 e M6). A Promeia ganhou o **Abloom por Trial by Cold** (635% no núcleo F, +120% no M2, ignorando 40% de DEF, +20% no M1) e o Dano de Abloom do núcleo (+0,35% por ponto de Maestria inicial acima de 150, para ela e para o time); a Velina, a Windswept com +15% no M2 e ~+20% no M6. O ignorar DEF do Abloom da Promeia (40%, 60% com o M1) vale também para os **colegas**, só nos golpes marcados como Abloom (`abloom` na linha do combo; hoje Velina, Phoenix, Vivian, Aria, Grace, Burnice e os Abloom da Nangong Yu e da Promeia), por um efeito por golpe do preset (`teamRows`). Os Abloom dos outros agentes também são linhas do combo: **Grace** (350% do ATK), **Burnice** (300%, 2 por rotação), **Vivian** (6,15% da anomalia original por 10 de Proficiência, +30% e ignora 15% da RES no M2, Featherbloom sempre crita no M4, Abloom especial no M6) e **Aria** (27,5% por 10 de Maestria inicial, +50% com o alvo atordoado); o da **Phoenix** ganhou +40% de Dano Crít., o Abloom extra do M4 e o ignorar 40% de DEF do M6. Para a Vivian e a Aria o multiplicador cresce com a Proficiência ou a Maestria da build (`scaleStat`/`scalePer` na linha, também no limite do otimizador). A quantidade por rotação é uma estimativa indicada no rótulo. Quantas vezes cada um acontece por rotação é uma estimativa (indicada no rótulo); o que depende de uma habilidade só continua listado no resumo de cada preset como fora da conta. O Bangboo não tem dados no projeto (os efeitos continuam digitados).
  - **Times:** qualquer agente pode ser teammate; os buffs de time do kit e do W-Engine dele entram calculados com os
    stats dele (discos equipados ou digitados), com as condições ajustáveis.
  - Efeitos de sobrevivência que não mudam o dano (escudos, cura, redução de dano recebido como Soul Rock 4p) aparecem listados,
    mas não entram na conta. Atordoamento (inclusive Shockstar Disco 4p), frequência de gatilhos de anomalia / Disorder (inclusive Freedom Blues 4p) e limite de energia dos EX Specials possuem modelos próprios opcionais na rotação.
  - Ficha provisória no ZO (Aria, Cissia, Nangong Yu, Norma, Promeia, Pyrois, Remielle, Sigrid, Starlight Billy, Sunna
    e Velina): efeitos escritos à mão a partir do texto do jogo, marcados como aproximados.
  - **Build recomendada pelos guias para todos os 62 agentes** (sets 4p/2p, mains dos discos 4/5/6 e substats), em
    `src/games/zzz/data/recommended.json`, gerado por `scripts/build-recommended.py` a partir das páginas do GenshinBuilds
    (e Icy Veins/U7BUY/TopUpLive para o Severian), com cada set e main validados pelo slot. Miyabi, Jane, Ye Shunguang,
    Velina, Phoenix e Remielle têm uma versão curada com mais de uma opção. A build perfeita da nota usa esses sets e
    mains (Freedom Blues 4p entra quando a frequência de gatilhos de anomalia está ativa, e Shockstar Disco 4p no modelo de Daze); se os sets do
    jogador renderem mais no cálculo, a tela avisa quanto os sets dele rendem a mais.
- **Imagens** de agentes, W-Engines e sets (WebP em `public/zzz/`, cerca de 4,6 MB).
- **Visual ZZZ** (faixa de aviso, letreiro de dicas, adesivos com sombra dura, títulos condensados em itálico, canais
  CH 01..., varredura de TV antiga e a TV da busca) sobre o **layout no estilo do Fribbels**: menu lateral fixo com as três páginas (e os painéis do otimizador
  como subitens), cabeçalho de página, painéis planos e densos e o ranking em tabela como padrão. No celular, barra fina
  em cima e navegação embaixo. O menu lateral fecha (só ícones) e abre no botão ao lado da marca ou com Ctrl+B, e a
  escolha fica salva. Em Avaliar builds, o agente aparece numa faixa com retrato, W-Engine, mindscape/refino e a nota;
  stats e o detalhe da nota ficam lado a lado e, em telas largas, os seis discos numa fileira só.
- **Endereço por página** (`#/avaliar`, `#/otimizar`, `#/discos`): o Voltar do navegador funciona e um link abre direto
  na página. Atalhos: `?` lista todos, Ctrl+B fecha o menu, Ctrl+Enter roda a busca, Alt+1/2/3 trocam de página.
- **Achar substituto**: cada disco em Avaliar builds leva para a aba Discos já filtrada no slot dele e ordenada pelo
  potencial para o agente.
- **Discos pelo UID ou arquivo JSON**: a busca por UID traz os agentes na vitrine da conta (com verificação para a faixa máxima `PHAETHON`), e a aba Discos também exporta e importa o inventário em JSON validado.
- **Agente + W-Engine** no nível 60 com núcleo F, a partir dos dados do jogo (62 agentes, 103 W-Engines, 30 sets).
  O W-Engine padrão de cada agente é o de assinatura, e o seletor só mostra os W-Engines da especialidade do agente.
- **Modo solo ou com time.** Com time, cada teammate usa os discos equipados nele no inventário (ou stats digitados), e os
  buffs entram na conta: efeitos de 4 peças de time (Swing Jazz, Astral Voice, Moonlight Lullaby, King of the Summit…)
  e kits de suportes pré-configurados (Astra Yao, Nicole, Lucia, Yuzuha, Rina, Soukaku, Caesar, Lycaon, Qingyi, Trigger),
  calculados a partir dos stats deles. Os discos dos teammates ficam fora da busca.
- **Combo como alvo**: soma de golpes (dano direto, Sheer, anomalia, desordem), com tipo de dano, atributo e escala.
- **Efeitos de set** com condições ajustáveis (stacks, toggles) e efeitos que dependem de stat
  (Branch & Blade Song com Maestria ≥ 115, Thorned Rose por DEF inicial, King of the Summit por Taxa Crít.).
- **Filtros**: set 4p + opções de 2p, main stats por slot, mínimos de stat final, nível e raridade.
- **Busca exata** com resultados ranqueados, nota de cada build, comparação com a build equipada atual e detalhamento de
  stats e dano.
- **Ranking em tabela** (como a grade de resultados do Fribbels): além da lista, uma tabela com uma coluna por stat e por
  golpe, ordenável, com mapa de calor por coluna; a build clicada abre embaixo com os discos e as trocas.
- **Aba Discos** (como a aba de relíquias do Fribbels): o inventário inteiro em tabela, com filtros (set, slot, main,
  livres/equipados, nível, só mains do guia) e o **potencial** de cada disco para um agente: rolls úteis dos substats
  (cada um vale o peso do substat para o agente, medido na build de benchmark dele) sobre os de um disco perfeito com a
  mesma main, e o teto com os upgrades que faltam. Clicar num disco mostra **quem aproveita** ele entre os agentes com
  discos (`src/app/discPotential.ts`).
- **Equipar no site**: a build escolhida no ranking (ou um disco na aba Discos) pode ser equipada no agente, com a troca
  do jogo (quem cedeu um disco recebe o antigo do slot) e botão de desfazer; a nota nova aparece na hora em Avaliar
  builds. Se a build dá menos dano que a atual, o botão pede confirmação.
- **Tamanho da busca antes de rodar** (como o painel de permutações do Fribbels): discos por slot que passam nos
  filtros e o total de combinações, atualizando a cada filtro.

## Como a busca funciona

1. **Filtros antes da busca** (main stat, set, nível, discos reservados aos teammates).
2. **Só os stats que importam**: cada disco vira um vetor apenas com os stats que afetam o combo e as restrições.
3. **Ordenação e dominância**: discos ordenados por valor marginal; um disco com pelo menos *K* outros do mesmo slot
   e set melhores em tudo sai da busca (exato para o top-*K*).
4. **Decomposição por set**: cada combinação "4p X + 2p Y", "4p X sem 2p" e, quando marcado, builds sem 4 peças (`2+2+2`, `2+2+1+1`, arco-íris) vira uma busca separada, só com os discos
   que podem participar dela e com o bônus de set exato. Elas rodam da mais promissora para a menos, e as que não
   alcançam o top atual são descartadas inteiras.
5. **Branch-and-bound em profundidade** com dois limites superiores:
   - caixa: o dano no canto máximo dos slots restantes;
   - log-linear: o log do dano é limitado por uma função linear (tangentes, envelope de McCormick no termo de
     crítico e corda no multiplicador de DEF), e o máximo dessa função se decompõe por slot.
     Os testes conferem que esse limite nunca fica abaixo do dano real.
6. **Pool persistente de Workers em paralelo** com um piso compartilhado: cada tarefa nova já recebe o pior resultado do top-*K* atual.

As fórmulas batem com os testes numéricos do Zenless Optimizer (dano padrão e de anomalia, com e sem atordoamento) e o
solver é comparado com força bruta nos testes.

Benchmark de um núcleo (`npm run bench`, 1200 discos S +15, top 20):

| Cenário | Combinações | Tempo |
| --- | --- | --- |
| Ellen, 4p Woodpecker, main stats filtradas | 1,3 × 10¹² | ~1 s |
| Ellen, qualquer set, main stats filtradas | 1,3 × 10¹² | ~3,5 s |
| Miyabi (anomalia), qualquer set | 2,1 × 10¹² | ~0,7 s |

## Rodando

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # fórmulas, solver vs. força bruta, limite log-linear
npm run build      # gera dist/
npm run bench      # benchmark com inventário sintético (DISCS=1200 npm run bench)
python3 scripts/fetch-zzz-images.py   # baixa imagens novas (agentes, W-Engines, sets) para public/zzz/
python3 scripts/fetch-zzz-icons.py    # ícones de atributo, especialidade, rank, stat e habilidade para public/zzz/ui/ (do Zenless Optimizer)
python3 scripts/extract-zzz-kits.py ../genshin-optimizer   # regenera os kits a partir de um clone do ZO
```

### Deploy

- **Busca por UID**: o navegador não pode chamar o Enka.Network direto (sem CORS), então `/api/zzz/:uid` é respondido
  pela Pages Function em `functions/api/zzz/[uid].ts`, que repassa a consulta e guarda a resposta no cache da Cloudflare
  pelo `ttl` que o Enka indica. No `npm run dev`, o proxy do Vite faz o mesmo papel. Para testar a função localmente:
  `npm run build && npx wrangler pages dev dist`.
- **Cloudflare Pages**: conecte o repositório em *Workers & Pages → Create → Pages → Connect to Git*,
  com o preset **Vite** (build `npm run build`, saída `dist`). A versão do Node vem de `.node-version`.
  Cada push na `main` publica; outros branches ganham URL de preview.
- `public/_headers` define o cache: arquivos de `/assets/` (com hash no nome) ficam um ano no navegador; a arte em
  `/zzz/` fica um dia e depois é conferida em segundo plano.
- As fontes ficam no próprio site (`src/fonts/`, geradas a partir do Google Fonts); as da primeira tela são pré-carregadas
  pelo plugin `preloadFonts` em `vite.config.ts`.
- O workflow `.github/workflows/ci.yml` roda testes e build a cada push e PR.

### Atualizando os dados do jogo

Os dados vêm do repositório [frzyc/genshin-optimizer](https://github.com/frzyc/genshin-optimizer) (MIT).

```bash
git clone --depth 1 https://github.com/frzyc/genshin-optimizer ../genshin-optimizer
npm run data:zzz -- ../genshin-optimizer
```

Efeitos de 4 peças e kits de suporte são transcritos à mão em `src/games/zzz/sets.ts` e `src/games/zzz/kits.ts`.

## Estrutura

```
src/
  core/            solver genérico (tipos, branch-and-bound, poda, workers)
  games/registry   liga o id do jogo ao compilador do avaliador (usado pelos workers)
  games/zzz/       dados, fórmulas, sets, kits, time, busca por UID (Enka)
  app/             monta a otimização a partir do estado da tela
  state/           estado persistido (Zustand + localStorage)
  ui/              componentes
```

## Próximos passos

- Kits dos agentes otimizados (passivas e mindscapes) e passivas de W-Engine como presets, como o Fribbels faz.
- Mais suportes pré-configurados e import direto do showcase da Enka.
- Codegen do avaliador (JS ou WGSL) para acelerar inventários muito grandes.
- Pacote de Genshin (5 slots, reações) e de Star Rail usando o mesmo núcleo.

## Créditos

Dados e fórmulas de referência: Zenless Optimizer (frzyc, MIT). Arquitetura estudada: Fribbels HSR Optimizer (MIT).
Veja `THIRD_PARTY_NOTICES.md`. Projeto de fã, sem relação com a HoYoverse.
