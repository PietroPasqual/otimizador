# Como o avaliador de builds funciona (base para a reforma)

> Atualização: a primeira etapa da reforma está descrita em `docs/reforma.md` (nota por função, rotação única de 30 s, valor no time pelo time na tela, aviso do progresso do UID, +1 roll). Este documento descreve o estado **antes** dessa etapa; os itens 1, 2, 6, 10 e 11 da seção 7 foram resolvidos.

Visão técnica do que existe hoje (14/11/2026, depois do PR #20), com o que cada parte usa, de onde vêm os dados e onde estão os limites. Complementos: `docs/dossie-agentes.md` (tudo de cada um dos 62 agentes), `docs/melhores-discos.md`, `docs/calibracao.md`, `docs/confirmacoes.md`.

## 1. Fluxo, do disco à nota

1. **Entrada:** discos do inventário (UID pela Enka, export ZOOD ou exemplo) e, por agente, mindscape e refino da conta. O resto é fixo: agente nível 60, núcleo F, habilidades no 12, W-Engine 60/60 (`level.ts`).
2. **Estado** (`state/store.ts`, Zustand persistido, versão 5): discos, W-Engine por agente, combo por agente, condições do kit ligadas/desligadas, time de referência editado, presets de colegas, inimigo, filtros, e os interruptores de energia e atordoamento (ligados por padrão).
3. **Cenário de referência** (`app/benchmark.ts`, `benchmarkScenario`): o mesmo para qualquer conta. Inimigo DEF 953, sem RES, **atordoado** (150% + bônus dos colegas), time de 2 colegas por regra (`teamRules.ts`) com **stats fixos da build de benchmark deles**, Bangboo fora.
4. **Problema** (`app/optimize.ts` `buildInput` → `games/zzz/problem.ts` `prepareZzz`): kit do agente (`kit/`), efeitos de set (`sets.ts`), time (`team.ts`), combo (`defaults.ts`/`kit presetRows`), modelos opcionais de energia e atordoamento. Sai uma `ZzzEvalConfig` com só os stats que importam (vetor reduzido) e o avaliador de dano.
5. **Dano** (`calc.ts`): `computeFinals` (stats finais a partir do vetor: base × (1+%) + plano, conversões do kit, teto de Taxa Crít.) e `rowDamage` por linha do combo.
6. **Nota** (`score.ts`, `prydwenScore.ts`): compara a build com a **base** (sem substats), o **benchmark** (build forte realista gerada na hora) e a **perfeita**, mais três eixos externos (metas, build recomendada, discos). Resultado em `app/evaluate.ts` (`Evaluation`), com cache por agente (`evaluationKey`).
7. **UI:** `ui/Builds.tsx` (cartão, discos, abas Onde melhorar, Rolls, Sobras, Anomalia, Energia, Atordoamento, Valor no time, Kit, Como funciona).
8. **Otimizador** (aba Otimizador): o mesmo avaliador, com busca exata (branch-and-bound com limites caixa e log-linear, workers em paralelo) sobre o inventário.

## 2. Modelo de dano (`calc.ts`)

Cada linha do combo (`ComboRow`) tem tipo de acerto (`standard`, `sheer`, `anomaly`, `disorder`), tipo de dano (basic, dash, dodgeCounter, special, exSpecial, chain, ult, assist, aftershock, other), atributo, escala (ATK, HP, DEF), multiplicador (nível 12), contagem e bônus próprios (crit, critDmg, defIgn, resIgn, mult, bonus). Dano por linha:

`base × (1 + mult da linha) × crítico × zona de bônus de dano × DEF × RES × (vulnerabilidade × atordoamento) × contagem × gatilhos × fração de EX`

- **Base:** multiplicador × ATK (ou HP/DEF; Sheer: Sheer Force; Ruptura soma 30% do ATK e 10% do HP).
- **Zona de bônus:** `1 + Σ` (dano geral, atributo, tipo de golpe, extras de conversão, bônus da linha).
- **Crítico:** `1 + Taxa × Dano` na média (Taxa limitada a 100%), ou o golpe crítico.
- **DEF:** `794 / (794 + max(0, DEF × (1 − redução − ignorar) × (1 − PEN%) − PEN))`; Sheer ignora.
- **RES:** `1 − RES + redução + ignorar`.
- **Atordoamento:** `(1 + dmgInc) × [ (1 − u) + u × (150% + bônus) ]`, com `u` = fração do tempo atordoado (modelo de Daze) ou 1 (sempre atordoado, com o modelo desligado).
- **Anomalia/Disorder:** ATK × multiplicador × Proficiência/100 × nível (2,0) com zonas próprias; gatilhos por rotação saem do acúmulo (Maestria × bônus × resistência ÷ limiar 3.000/3.600); Disorder por explosão com os ticks restantes (`anomalyMath.ts`, `anomaly.ts`). Fórmulas da anomalia e do Disorder vêm de um guia de terceiros e do ZSim, não do jogo.
- **Energia** (`energy.ts`): `fração de EX = min(1, (energia dos golpes + colegas + Regen. × 30 s) ÷ (EX × custo))`; só nas linhas de EX de dano direto.
- **Limite superior da busca:** como o atordoamento e a energia só reduzem o dano (≤ 1), o limite existente continua válido, só mais folgado.

## 3. Kits (`kit/`)

- **Fichas geradas** do Zenless Optimizer (`data/kits.json`, `scripts/extract-zzz-kits.py` + `apply-kit-fixes.py`): passiva central, adicional, mindscapes, W-Engine por refino, condições (liga/desliga, stacks, opções), buffs de time (`teamBuff`, `notOwnBuff`, `enemyDebuff`). Expressões avaliadas em `kit/expr.ts`.
- **Presets à mão** (`kit/agents.ts`): 11 agentes com ficha provisória (Aria, Cissia, Nangong Yu, Norma, Promeia, Pyrois, Remielle, Sigrid, Starlight Billy, Sunna, Velina) e extras (Abloom, golpes extras de mindscape, buffs de time com stats do próprio agente). Marcados como aproximados.
- **Conversões:** buffs que dependem de stat do agente (Paixão da Jane, Sear da Phoenix, etc.), recalculados por build.
- **Condição de composição do time:** `teamCount` por especialidade, facção, atributo e (novo) tipo de assistência (`assistOf`; só Astra Yao, Billy, Grace, Pulchra, Rina e Zhu Yuan têm Evasive Assist).

## 4. Cenário e modelos de rotação

- **Time de referência:** regra por agente (`ROLE_OVERRIDES`), vinda de Game8 (32 agentes) e Prydwen "Teams & Synergy", com 6 trocas pelo guia 3.3. Editável na tela; botões com os times do guia 3.3.
- **Rotação de 30 s por função** (`rotation.ts`): usada só pela energia e pelo Daze (o dano do combo vem das linhas do combo, que é uma rotação curta de referência: Ultimate ×1, Cadeia ×2, EX ×2, básico ×2, esquiva ×1, assistência ×1).
- **Daze** (`stun.ts`): `Daze = multiplicador do golpe × Impacto`; tempo atordoado = janela ÷ (tempo para encher + janela); chefe de Shiyu/Deadly Assault (11.031, 12 s) por padrão; Impacto dos colegas vem dos stats fixos deles.
- **Energia:** custo do EX e energia dos golpes do ZSim (38) + dados do dono do projeto (24); EX pago com Adrenalina/Sharpness não limita.

## 5. A nota (`score.ts`, `prydwenScore.ts`)

- **Escala:** `(dano − base) ÷ (benchmark − base)` abaixo do benchmark; `1 + (dano − benchmark) ÷ (perfeita − benchmark)` acima. 100% = benchmark. Faixas do Fribbels (F+ 45% … SS 100% … SSS 113% … WTF 130% … PHAETHON 150%, esta só para discos verificados pelo UID).
- **Benchmark:** 4 substats iniciais fixos (1 roll) + 5 upgrades aleatórios em valor esperado, 60% em stats úteis (≈32 de 54 rolls); sets 4p/2p e mains das listas recomendadas, escolhidos pelo dano (com `REFERENCE_FOUR` mandando em 18 agentes) e as mains medidas pela build inteira (equivalência de 3%; 97% para valer a combinação do jogador).
- **Perfeita:** 54 rolls no melhor lugar, com busca olhando até 12 rolls à frente.
- **Eixos da nota composta** (renormalizados quando falta dado): **Dano 45%**, **Discos 10%** (média da nota por peça), **Metas de stat 25%** (Prydwen "Best Endgame Stats", com "escolha 1" e tetos; Regen. e Sheer Force ficam fora) e **Build recomendada 20%** (sets pela performance relativa do Prydwen, mains 4/5/6 por ordem, W-Engine pela lista). Os sets/mains do guia 3.3 entram como alternativas (0,9 para set só do guia).
- **Por peça:** nota (4 substats úteis = 100%), main (ratio com a melhor main medida pela build inteira), troca realista (peça de benchmark do mesmo set) e disco perfeito como teto.
- **Sobras:** só a Taxa Crít. acima de 100% conta como teto real; stats sem efeito para o agente (DEF e HP em atacantes) aparecem como inúteis.
- **Valor no time** (suporte, atordoador, defesa): dano de um atacante de referência sem o agente × com ele (sua build × benchmark), agora também para cada atacante dos times do guia 3.3.

## 6. Fontes de dados e confiança

| Dado | Fonte | Observação |
| --- | --- | --- |
| Agentes, W-Engines, sets, stats base, multiplicadores | Zenless Optimizer (MIT) | 62 agentes, 103 W-Engines, 30 sets |
| Kits e passivas de W-Engine | fichas do ZO + correções do Prydwen | 11 agentes provisórios; Steel Cushion e Roaring Furnace corrigidos |
| Build recomendada | Prydwen (aba Build, 12/11), GenshinBuilds, guia 3.3 (colado, 14/11) | Prydwen tem 4p só em 23 agentes; guia 3.3 vem de resumo de terceiros |
| Times | Game8 (13/11), Prydwen, guia 3.3 | 6 times de referência confirmados pelo dono |
| Energia e Daze por golpe | ZSim (38) + dados do dono do projeto (24) | ZSim é de terceiros; energia dos golpes indisponível para 22 dos 24 |
| Anomalia e Disorder | guia de terceiros + ZSim | não são dado oficial do jogo |

## 7. Limites e incoerências conhecidos

1. **O combo padrão** (EX ×2, básico ×2, 1 Cadeia...) **não é a rotação real** e a energia/Daze usam outra rotação (30 s por função). Dano e energia descrevem rotações diferentes.
2. **Zeros nos dados do ZSim** (valor ausente, não zero): Anton sem esquiva e assistência (energia e Daze), Ju Fufu e Nicole sem esquiva, Astra Yao sem Daze de EX, Yixuan sem básico, esquiva e assistência. A energia e o Daze desses agentes ficam subestimados.
3. **W-Engine padrão = de assinatura**, não a melhor do Prydwen: em 13 dos 52 agentes com lista no Prydwen o padrão não é o 1º dela (Anton: Drill Rig - Red Axis, o Prydwen põe Heartstring Nocturne na frente; Anby, Ben, Billy, Corin, Grace, Harumasa, Lycaon...). A nota de dano usa o padrão; só o eixo de recomendação olha a lista do Prydwen. 10 agentes não têm lista de W-Engines no Prydwen.
4. **Agentes sem 4p no Prydwen (39)** usam a lista antiga (GenshinBuilds) e o guia 3.3 como "listados" com a mesma nota.
5. **Efeitos fora da conta:** acúmulo de Daze da Cadeia/Ultimate, Aftershock (resolvido na etapa 1: `docs/reforma.md`; fica fora o dano do Aftershock de colegas no valor no time), Abloom de agentes sem preset, buffs de HP (Lucia, Zhao), escudos, cura, Decibéis, dreno contínuo (Anton, Roxy, Remielle, Seed), EX segurado (Cissia, Norma, Severian), EX com custo 0 sob condição, bateria da Seed.
6. **Impacto** só rende no time (Valor no time); o dano próprio do atordoador mal sobe com ele.
7. **Vento e Lumiflux:** sem fórmula de Disorder (Vortex e Contamination não modelados).
8. **Armorer (Claret):** resolvido na etapa 1 da reforma (Dano Afiado e Laceração em `calc.ts`; ver `docs/reforma.md`); ficam fora Sharpness, Maim, Gash e o Moment of Unsealing.
9. **Mindscape/refino da conta vêm do UID**, mas núcleo, nível e habilidades são fixos (a avaliação ignora o progresso real da conta).
10. **Notas por função:** suportes e atordoadores são avaliados pelo dano próprio, que não é a função deles; o eixo de dano deles pesa 45% mesmo assim.
11. **Duas escalas de "tempo":** `anomalyRotation` (20 s, acúmulo de anomalia) e `ROTATION_SECONDS` (30 s, energia e Daze) coexistem.
12. **Cache e estado:** a chave do cache de avaliação inclui os interruptores e o chefe, mas não a rotação por função (constante no código).

## 8. Direções para a reforma (para decidir)

- **A. Uma só rotação por agente**, usada pelo dano, pela energia e pelo Daze (hoje são três modelos paralelos). Exige dados de golpes por rotação (ZSim APL, guias) e muda a base da nota.
- **B. Nota por função:** para suporte, atordoador e defesa, trocar o eixo de dano próprio por "valor no time" (dano do atacante de referência com e sem o agente) e Impacto/Regen. como metas.
- **C. Um catálogo único de dados por agente** (hoje: `agents.json`, `kits.json`, presets, `prydwenBuilds.json`, `recommended.json`, `guiaV33.json`, `energy.json`, `energyExtra.json`, `teamRules.ts`, `rotation.ts`), com a fonte e a data de cada campo, e um validador (tipo `docs/dossie-agentes.md`) que aponta lacunas.
- **D. Escolher o W-Engine como parte da avaliação** (o melhor do Prydwen por refino e o que a conta tem), em vez de usar só o de assinatura.
- **E. Time por cenário:** vários times de referência por agente (meta, F2P, com e sem Dialyn) e nota mostrando a faixa, em vez de um time só.
- **F. Calibração contínua:** testes que comparam as notas dos 62 agentes antes e depois de cada mudança de dados (como `docs/calibracao.md`).
- **G. Fechar as lacunas da seção 7** por ordem de impacto no dano: Disorder de Vento, Armorer, Aftershock fora de campo, dreno contínuo, e o Daze da Cadeia/Ultimate.

Perguntas para decidir a ordem: (1) qual a prioridade, nota por função (B) ou rotação única (A)? (2) a nota deve mostrar uma faixa por time (E) ou um número só? (3) a avaliação deve passar a usar o núcleo e o nível reais da conta (item 9)?
