# Reforma do avaliador: o que foi feito da especificação (14/11/2026)

Base: `Especificacao_Reforma_Zzz-1.md` (decisões fechadas, dicas de precisão e backlog). Estado depois desta etapa.

## Feito

| Item da especificação | O que mudou | Onde |
| --- | --- | --- |
| **P1 Nota por função** | Suporte, atordoador e defesa trocam o eixo de dano próprio (45%) pelo **Valor no time** (45%): o quanto a sua build entrega do ganho que a build de benchmark dá ao atacante do time, limitado a 150%. Discos 10%, metas 25% e build recomendada 20% como antes. Metas funcionais de Regen. de Energia para Roxy e Velina (2,88) somam às do Prydwen | `prydwenScore.ts` (`compositeScore`, `FUNCTIONAL_TARGETS`), `evaluate.ts` |
| **P2 Rotação única** | O combo padrão de cada agente é escalado para a rotação de 30 s da sua função: básicos, EX, esquivas, assistências, Cadeias e Ultimates. Energia e Daze leem as contagens do combo em uso; a rotação de anomalia passa a 30 s (`DEFAULT_ANOMALY_ROTATION = ROTATION_SECONDS`) | `rotation.ts`, `defaults.ts` (`scaleToRotation`), `energy.ts`, `stun.ts`, `store.ts` |
| **Nota por time na tela** | A nota é um número para o time selecionado; o "Valor no time" usa o atacante desse time (o editado ou o da regra), não um genérico. Os botões de time do guia 3.3 trocam os colegas | `teamValue.ts`, `Scenario.tsx` |
| **Progresso da conta** | A nota segue com nível 60, núcleo F, habilidades 12 e W-Engine 60. O nível, o núcleo e o nível do W-Engine reais do UID aparecem como aviso no cartão do agente | `enka.ts`, `store.ts`, `Builds.tsx` |
| **+1 roll por substat** | Na aba "Onde melhorar": ganho de dano e de nota de +1 roll em cada substat útil | `score.ts` (`rollGains`), `Builds.tsx` |
| **Limpeza** | Zeros ausentes do ZSim (Anton, Ju Fufu, Nicole, Astra Yao, Yixuan) viram a média da especialidade; Pulchra com os dados; times de referência de Zhao e Dialyn: Ye Shunguang + Sunna (guia 3.3) | `energy.ts`, `stun.ts`, `teamRules.ts` |
| **Armorer (Claret)** | Dano Afiado: os golpes do Armorer escalam com DEF e o crítico usa o Dano de Laceração (150% base + bônus do kit e do time) no lugar do Dano Crítico, com a 1ª checagem até 100% de Taxa Crít. e a 2ª de 100% a 200% (multiplicando; teto em 200%). O Dano Crít. só vale pela conversão do núcleo em Taxa Crít. Os bônus de Laceração do time (adicional da Claret, core da Roxy, potencial do Koleda) passam a entrar. O Armorer vira atacante possível no "Valor no time". O benchmark da Claret bate com o guia (Thorned Rose, Taxa Crít., PEN Ratio, DEF%) | `calc.ts` (`sharpCrit`), `problem.ts`, `kit/generated.ts`, `teamValue.ts` |
| **Aftershock** | Pulchra, Trigger, Ju Fufu, Soldier 0 - Anby e Orphie & Magus ganham linhas de Aftershock no combo do próprio dono (stats dele, nunca os do agente em campo): categoria primária (Special, Basic, Chain, EX) mais o bônus de dano de Aftershock, contagem por ciclo de 30 s e **Daze próprio** somado com o Impacto do dono (os de 0% de Daze não somam). Cadeia e Ultimate da Soldier 0 - Anby e quase todo o kit da Orphie (o EX do combo é o Crimson Vortex) passam a contar como Aftershock. Golpes extras sem custo de energia não entram no limite de energia. O tempo atordoado dos times com esses agentes sobe (Trigger 25% → 34%, Soldier 0 - Anby 26% → 35%, Orphie 21% → 30%) | `aftershock.ts`, `data/aftershock.json`, `calc.ts` (`afterIdx`), `energy.ts`, `stun.ts` |
| **W-Engine e Mindscape da conta no benchmark** | Já era assim: o benchmark do agente avaliado usa o W-Engine e o mindscape/refino equipados na conta (padrão: o de assinatura só quando nada foi escolhido) | `evaluate.ts`, `benchmark.ts` |

Estado salvo migrado para a versão 6: os combos padrão salvos e a rotação de anomalia (20 s) são refeitos; combos que o usuário editou à mão se perdem.

## Auditoria da inflação de Anomalia (feita, não corrigida)

- Reproduzida: com builds de exemplo geradas pelo mesmo processo, a nota média dos agentes de Anomalia fica de 0,1 a 0,3 acima à dos Atacantes em qualquer qualidade (qualidade 0,3: 1,13 × 0,83; 0,6: 1,32 × 1,07; subs sorteados sem viés: 0,34 × 0,21). Na nota composta (calibração) a Anomalia fica em 96% a 128% e os Atacantes em 86% a 108%.
- Não é a escala: a base ÷ benchmark e a perfeita ÷ benchmark são parecidas entre as funções (base 0,7 a 0,76; perfeita 1,3 a 1,5). Quem sobe é o dano da build de exemplo sobre o benchmark: +18% em Velina contra −3% em Ellen.
- Subir a eficiência do benchmark da Anomalia (de 0,6 para 0,78) iguala a média, mas é um chute calibrado num gerador de builds sintético. **Não mexi.** Preciso de builds reais (UID) para calibrar sem viés.

## Divergência para confirmar

- ~~Lighter, Impacto~~ confirmado: 170 a 195 é a meta fora de combate (tela de status) e 270 o teto em combate; a meta do Prydwen fica.
- ~~Cadeias e Ultimates por ciclo~~ confirmado: 1 Cadeia e 0,5 Ultimate para sub-DPS, atordoador e suporte; 0,875 Ultimate para o DPS.
- **Armorer:** o Dano de Laceração base de 150% e a regra das duas checagens vêm de guias (Icy Veins, Prydwen, ztunner) que divergem no detalhe da 2ª checagem; usei a mais explícita (2ª checagem de 100% a 200%, multiplicando).

## Ainda não feito (backlog da especificação, por ordem)

1. Disorder de Vento e Lumiflux (Contamination, Vortex, Refringe).
2. Aftershock fora de campo (Pulchra, Trigger, Ju Fufu, Soldier 0 - Anby).
2. Dreno contínuo e bateria (Anton, Roxy, Seed, Norma, Severian, Cissia).
3. Do Armorer, ainda fora: a regeneração de Sharpness, o Maim e o Gash, e o efeito Moment of Unsealing (dano extra com Taxa Crít. acima de 100%).

## Vento e Lumiflux (adiado, 14/11/2026)

Sem os números públicos do Vortex, não foi modelado. O que já está confirmado para quando houver os números:
- **Vortex** usa os stats de quem aplicou a anomalia não-Vento (não da Velina); da Velina entram os bônus de time (+10% de Windswept e Vortex no adicional, Joyau Dore). O bônus do Windbite é aditivo ao multiplicador do Vortex; o valor diverge entre o texto da skill (90%) e a avaliação (150%, também no Icy Veins), provável ajuste do lançamento da 3.0.
- **Contamination** (uma vez por Windswept) e **Windswept** aumentam o Dano de Vento direto (e o do atributo contaminante) pelo Coeficiente de Tempestade de quem causou a Windswept; o adicional da Roxy soma +8% ao multiplicador de Dano Direto da Contamination.
- **Refringe** (Remielle): Coeficiente de Refringe = 0,02% por ponto de Proficiência dela (Lv.1 no Prydwen; confirmar se escala até o núcleo F), +10% com 3 agentes de Anomalia no time (+20% no M2); multiplica a anomalia inteira, inclusive Ablooms e Vortex, mas não o Disorder comum. Voidflares: até 3, com a Força do Efeito da anomalia refratada; Luminize soma os Voidflares com 320% (assistência, não consome), 336% (Ultimate, não consome), 160% (Rainbow's End) e 320% (Fleeting Grace) (os dois últimos consomem os 3).
- **Anti-sinergia com a Velina:** Yanagi (Disorder de Vento prejudica o Polarity Disorder), Alice (perde Blade Etiquette) e Miyabi (perde Fallen Frost e a redução de RES do adicional).
- **Falta:** multiplicador base do Vortex por atributo e fator de Proficiência, fórmula do Coeficiente de Tempestade e a recarga do Vortex.

## Limites do Aftershock (etapa atual)

- O dano dos Aftershocks de um **colega** não entra no dano do atacante do "Valor no time" (só o Daze e os buffs). O dano deles aparece na avaliação do próprio dono.
- Gatilhos e recargas (Hunter's Gait, Purge, Might, Silver Star, 5 s da Orphie) não são simulados: a contagem por 30 s é o ponto médio das faixas informadas (Pulchra 12,5 normais e 2,5 finalizadores; Trigger 17 Harmonizing Shot e 4 Tartarus; Ju Fufu 4; Soldier 0 - Anby 10,5 / 3,5 / 3,5; Orphie 3,5 Corrosive Flash e 1,5 Heat Charge + Fiery Eruption).
- Fora: os Aftershocks em campo da Orphie que o combo do ZO não tem (Watch Your Step, Overheated Barrel já é a Cadeia), o Daze extra de +30% da Core F da Pulchra, a conversão de Taxa Crít. acima de 40% em Daze de Aftershock do Trigger e os bônus de M6.

## EX de custo 0 sob condição, EX pagos e Daze de Cadeia/Ultimate (feito)

Dados do dono do projeto (`data/exVariants.json`, `scripts/build-ex-variants.py`; Dialyn, Nangong Yu, Promeia, Velina, Phoenix, Banyue):
- **Dialyn:** Paper! paga 25; Get Lost! (1.099,7% / Daze 504,8%) custa 0, 1,5 por ciclo (1 + 1 por Ultimate a 0,5).
- **Nangong Yu:** 1 dos casts do EX por ciclo sai grátis depois do Stun de um aliado (`freeCount`): a energia só conta os pagos.
- **Promeia:** a linha do combo (Merciless Judgment, Daze 183,2%) é o EX de custo 0, 3,5 por ciclo; o EX pago é o Glacial Death (40, 159,6%, 1,5 por ciclo; Daze indisponível, 0).
- **Velina:** Eye of the Storm (433,4%, Daze 275,8%, custo 0), 1,5 por ciclo, ao lado do EX pago de 45.
- **Phoenix:** a linha somada do combo (2.923%) vira Dazzling Flare (915,2%, 40) + Falling Sun (1.246,7%, 40) + Blazing Slash (761,1%, custo 0), 1 de cada por ciclo (o dado diz 1 a 2 Blazing Slash por 30 s; usei o mínimo). O Sear (50% do ATK, conta como EX) deixa de ser escalado pela rotação e de gastar energia. **Correção de um erro da etapa anterior:** o Sear (3) dividia a contagem do EX da Phoenix e encolhia o EX principal para 0,38 por ciclo.
- **Banyue:** EX pago com Adrenalina (sem limite de energia); só os dados dos 6 EX ficam guardados.
- **Cadeia e Ultimate** dos 6 conferem com o combo do ZO; o Daze deles não soma na barra (acontecem na janela de atordoamento).
- Efeito na calibração: só a Phoenix muda de faixa (SSS+ 124% → SSS 114%); o tempo atordoado sobe em Dialyn (27% → 30%), Velina (18% → 20%) e Phoenix (12% → 18%).

## EX segurado: Cissia, Norma e Severian (dados guardados, modelo = tap)

Dados do dono do projeto (nível 12). O padrão de rotação dos guias é **tap (0 hits/segundos extras)**, que é o que o avaliador já modela; segurar só entra como despejo de energia que sobra. Por isso **nenhuma nota muda**.

| Agente | EX base | Ao segurar | Custo extra | Extra (Lv. 12) |
|---|---|---|---|---|
| Cissia | Venomous Bite, 65 (devolve 5): 1.339,0% / Daze 544,7% | até 3 golpes | 20 / golpe (máx. +60) | 401,7% / Daze 163,3% por golpe, +1 Venom |
| Norma | En-Nah Barrage, 40: 411,1% / 216,5% + ogiva | até 2 s | 20 / s (máx. +40) | 261,5% / 141,2% por s (+ogiva/s: 392,8% / 212,4% Armor-Piercing, 433,4% / 169,9% High-Explosive) |
| Severian | Swiftwind Rupture, 40: 1.132,5% / 554,1% | canaliza (exige ≥ 80) | até +40 | Wind Blade Max 818,4% / 382,5%, +1 Shadowflash |

Uso em 30 s: Cissia 0 golpes fora do Stun (1 a 3 só com energia sobrando no Stun); Norma 0 s; Severian 0 s.

## Calibração Anomalia vs. Atacante com builds reais (UID 1000072827 e 1000125532) — decisões de 14/11/2026

- **Nota por dano contra o benchmark mantida** (não troca para rolls úteis). Nas 12 builds reais (`src/games/zzz/fixtures/real12.json`; `npm run real12`) a diferença das duas Ye Shunguang e da Evelyn vem de mains fora do benchmark (ela usa Dano de Fogo na main 5, o benchmark PEN Ratio; as Ye usam ATQ%/Dano Físico) e do cap de Taxa Crít. no cenário, não do teto "perfeita − benchmark" (perfeita/benchmark = 1,33 a 1,42 nas anomalias e 1,31 a 1,36 nos atacantes). Os eixos Alvos (25%) e Recomendado (20%) ficam entre 90 e 100 em todas; Discos (10%) favorece os atacantes.
- **Teste de regressão** (`src/games/zzz/realBuilds.test.ts`): Alice x Evelyn (ambas 29 rolls, M0) a no máximo 15 pontos (medido 12,8: 125,1 x 112,3) e a no máximo 10 com a main 5 do benchmark na Evelyn (116,6); a Miyabi M6 (41 rolls) fica no topo; com as mains do benchmark as duas Ye sobem pelo menos 3 pontos; o painel importado bate com o Enka.
- **Proto Punk 4p corrigido para buff de time:** "quando qualquer membro aciona uma Assistência defensiva ou evasiva, todos causam +15% de Dano por 10 s" (efeitos de mesmo nome não acumulam). A Caesar com Proto Punk passa de 78,8% para 92,5% do benchmark no eixo de time (nota 88,4 → 94,6).
- **Nangong Yu (Prodigious Idol):** Impacto +1 por ponto de Maestria inicial acima de 110, sem teto, em todos os níveis do núcleo. Com ~212 de Maestria o Impacto dela vai de 120 a 222; o tempo atordoado dos times com ela sobe (Aria 28% → 34%, Grace 19% → 27%, Promeia 26% → 33%, Yuzuha 21% → 29%).
- **Correção do valor no time:** os stats do jogador no `teamValue` eram calculados sem as conversões e o 4p próprio, enquanto o benchmark os incluía; agora os dois usam o mesmo caminho (`playerStatsFor`). Efeito: as builds de teste de Atordoamento/Suporte deixaram de ficar 3 a 6 pontos abaixo do benchmark (Roxy 92 → 98, Qingyi 95 → 97, Dialyn 93 → 98 na calibração). A chave do cache do `teamValue` passa a incluir o set do disco.

## Objetivo da busca por função (Suporte, Atordoador e Defesa)

A aba Otimizar tem o seletor **Objetivo da busca** (Filtros): automático, dano do próprio agente ou Valor no time. No automático, suporte, atordoamento e defesa maximizam o **Valor no time** (dano do atacante do time na tela com os buffs do agente, o mesmo número da avaliação); os demais continuam no dano do próprio combo.

Duas etapas (`optimizeTeam` em `src/app/optimize.ts`):
1. **Solver exato com objetivo substituto.** Soma dos stats finais do agente ponderada pelo quanto cada um rende de dano ao atacante (`teamValueWeights`: diferenças finitas do `teamValue` em torno da build de benchmark, a 60%, 85% e 100%, para não parar num teto do kit). O objetivo é linearizado numa build típica (`surrogatePoint`), o que dá ao `bnb.ts` um limite linear quase exato; só os stats do substituto entram na busca. Resultado numa conta de 292 discos: etapa 1 de ~25 s (sem o limite) para ~1 s. Guarda 80 candidatos e, com o 4p livre, mais 30 por set de 4p de time (Astral Voice, Swing Jazz, Proto Punk, Moonlight Lullaby, King of the Summit, Yunkui Tales...), porque o substituto não enxerga o buff de time do set.
2. **Re-ranking exato.** `teamValue` nos finalistas (e na build atual, que sempre entra) define a ordem; o #1 bate com o número do avaliador.

Medido (inventário de teste, topo do objetivo novo contra o melhor do objetivo de dano, ambos em Valor no time): Nangong Yu +1,6%, Sunna +11%, Roxy +10%; 3 a 6 s por busca.

Limites: o substituto não inclui Regen. de Energia nem o que o agente precisa para soltar o próprio Ultimate (o Valor no time também não); use "Mínimos de stat final" se precisar. Se o melhor está fora dos finalistas da etapa 1, ele não aparece (a build atual sempre aparece).

## Aftershock fora de campo no Valor no time (Trigger, Pulchra, Ju Fufu)

`teamValue` soma o dano de Aftershock do **próprio agente avaliado** (linhas do `aftershock.json`, `aftershockRowsOf`; nunca o combo on-field) nas duas pontas: `player = dano do atacante com o agente + Aftershock dele na sua build` e `bench = ... + Aftershock dele na build de benchmark`; sem o agente (`none`) é zero. Os stats são os dele em solo, sem buffs de time, iguais nas duas pontas; a build de benchmark é a do combo completo (a mesma de `benchStatsFor`), não uma otimizada só para o Aftershock. Campo novo `TeamValue.offField` (null sem Aftershock: suportes puros e Nangong Yu, Astra Yao etc. não mudam).

Só entram agentes de suporte, atordoamento e defesa: dos cinco com dados, **Trigger, Pulchra e Ju Fufu** (stun). **Orphie & Magus e Soldier 0 - Anby são Atacantes**: o Aftershock deles já está no combo da própria avaliação e eles não têm Valor no time.

Efeito (build de teste ATK/Crít. contra sem substats, Valor no time = `ofBench`): antes as duas davam o mesmo número em Trigger (0,707) e Pulchra (0,127), ou seja, o investimento ofensivo era invisível; agora Trigger 0,771 / 0,678, Pulchra 0,220 / 0,155, Ju Fufu 0,786 / 0,586. A Trigger de referência fica igual (nota 101,0 → 101,1; ofBench 1,000 → 1,001).

Limites: o dano de Aftershock de um colega no time continua fora do dano do atacante (só o do próprio agente avaliado entra); os pesos do objetivo substituto da busca por Valor no time passaram a incluir o Aftershock do próprio agente (próxima seção).

Calibração (`npm run calibration`, build de exemplo de qualidade 0,6, 62 agentes): só os três agentes com Aftershock mudam; os outros 59, inclusive todos os suportes puros, ficam idênticos. Trigger 97,8% → 98,3% (S+), Ju Fufu 97,4% → 97,3% (S+), Pulchra 99,9% → 100,4% (S+ → **SS**, e 99,9% → 100,3% no "depois"). Eixo "Valor no time" da Pulchra e da Trigger sobe um pouco porque a build de exemplo (montada pelo dano) tem ATK e Crít. que agora contam. `calibracao.md` e `dossie-agentes.*` regerados.

## Comparador de W-Engines (aba Builds, "W-Engines")

`src/app/wengineCompare.ts`: avalia o agente (`evaluateAgent`) com os mesmos discos, time e cenário trocando só o W-Engine e o refino, sem mexer no estado do site. Opções: o **equipado** (base, no refino em uso), a **assinatura no R1**, os outros **S-Rank da especialidade no R1** e os **A e B-Rank no R5**. Colunas: valor (dano do combo; **Valor no time** em suporte, atordoamento e defesa) e diferença % para o equipado. As linhas chegam uma a uma e ficam ordenadas pelo valor.

Sem coluna de nota de propósito: a nota é relativa ao benchmark de cada arma (o benchmark do agente usa o W-Engine avaliado), então sobe até quando o dano cai (A-Rank R5 da Roxy: -14% de dano e +2 a +3 pontos). Para escolher a arma vale o valor e a diferença %.

## Aftershock nos pesos da etapa 1 da busca por Valor no time

Os pesos do objetivo substituto (`teamValueWeights`) somam ao peso do dano ao atacante o peso do dano de Aftershock do próprio agente (`offFieldWeights`: diferença finita das linhas do `aftershock.json` por stat final, a 60%, 85% e 100% da build de benchmark, movendo o stat em combate fixo correspondente). Mesma unidade (dano na rotação) dos pesos do atacante, como `player` soma os dois danos. Sem isso a etapa 1 podia nem trazer builds ofensivas de Trigger, Pulchra e Ju Fufu para a etapa 2.

Medido (correlação entre Σ peso·stat e o Valor no time exato em 40 builds de amostra): Pulchra 0,45 → 0,90, Trigger 0,74 → 0,77, Ju Fufu 0,71 → 0,70 (ruído); agentes sem Aftershock idênticos. A nota do avaliador não muda (`npm run calibration` sem diferença nos docs): só a busca usa os pesos.

## Set 4p de equipe repetido no time (alerta e dupla contagem)

- **Dupla contagem corrigida** (`teamBuffs` em `team.ts`): efeitos de mesmo nome não acumulam, então dois colegas com o mesmo 4p de equipe (`scope: 'team'`: Astral Voice, Proto Punk, Swing Jazz, Moonlight Lullaby, Rei do Cume...) dão o bônus **uma vez só** (o maior, que importa no Rei do Cume, cujo valor depende da Taxa Crít. de quem usa). O 4p do agente avaliado já era ignorado quando um colega fornece o mesmo set (`setBonusFull`).
- **Alerta no painel Time** (`duplicateTeamSets`, `teamFourSetsOf`): quando 2 ou mais membros usam o mesmo 4p de equipe, mostra quem são e que o 4p de um deles não rende. Conta o agente em edição (o 4p fixado nos filtros ou o que ele já usa) e os colegas; só vale o set de equipe da função certa (o Rei do Cume é de atordoador, o Moonlight Lullaby de suporte).
- **Efeito na calibração (`npm run calibration`):** só 3 dos 62 agentes mudam, os três com times de referência em que Norma ou Lighter e Astra Yao usam Astral Voice: Ellen 92,7% → 93,6%, Evelyn 90,9% → 92,4%, Severian 94,2% → 95,8% (S → S+). As outras 59 notas ficam iguais.
- **Testes de regressão atualizados:** Evelyn (nota real) 112,3 → 116,5 e a main PEN Ratio no disco 5 passa a render o mesmo que Dano de Fogo (116,0 x 116,5); Caesar com Proto Punk no Valor no time 0,925 → 1,156 do benchmark, porque o time de referência já tem Astral Voice (Astra Yao) e o 4p repetido do benchmark deixa de render, enquanto o Proto Punk soma.
- **Limite conhecido:** o benchmark de cada agente escolhe o set sem olhar o time, então em times de referência que já têm Astral Voice o benchmark "desperdiça" o 4p. Diversificar o set dos colegas de referência é um passo à parte.
