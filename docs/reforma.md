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
3. Daze de Cadeia/Ultimate e EX com custo 0 condicional (Dialyn, Nangong Yu, Promeia, Velina, Phoenix, Banyue).
4. Do Armorer, ainda fora: a regeneração de Sharpness, o Maim e o Gash, e o efeito Moment of Unsealing (dano extra com Taxa Crít. acima de 100%).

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
