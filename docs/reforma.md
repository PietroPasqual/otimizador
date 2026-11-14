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
| **W-Engine e Mindscape da conta no benchmark** | Já era assim: o benchmark do agente avaliado usa o W-Engine e o mindscape/refino equipados na conta (padrão: o de assinatura só quando nada foi escolhido) | `evaluate.ts`, `benchmark.ts` |

Estado salvo migrado para a versão 6: os combos padrão salvos e a rotação de anomalia (20 s) são refeitos; combos que o usuário editou à mão se perdem.

## Auditoria da inflação de Anomalia (feita, não corrigida)

- Reproduzida: com builds de exemplo geradas pelo mesmo processo, a nota média dos agentes de Anomalia fica de 0,1 a 0,3 acima à dos Atacantes em qualquer qualidade (qualidade 0,3: 1,13 × 0,83; 0,6: 1,32 × 1,07; subs sorteados sem viés: 0,34 × 0,21). Na nota composta (calibração) a Anomalia fica em 96% a 128% e os Atacantes em 86% a 108%.
- Não é a escala: a base ÷ benchmark e a perfeita ÷ benchmark são parecidas entre as funções (base 0,7 a 0,76; perfeita 1,3 a 1,5). Quem sobe é o dano da build de exemplo sobre o benchmark: +18% em Velina contra −3% em Ellen.
- Subir a eficiência do benchmark da Anomalia (de 0,6 para 0,78) iguala a média, mas é um chute calibrado num gerador de builds sintético. **Não mexi.** Preciso de builds reais (UID) para calibrar sem viés.

## Divergência para confirmar

- **Lighter, Impacto:** o guia 3.3 diz teto de 270 e o Prydwen 170 a 195+. Mantive só a do Prydwen.
- **Cadeias e Ultimates por ciclo:** só o DPS (1 Cadeia, 0,75 a 1 Ultimate) e o de explosão (1 a 2 Cadeias) estavam especificados. Os outros papéis (sub-DPS, atordoador, suporte) ficaram com 1 Cadeia e 0,5 Ultimate, e o DPS usa 0,875 Ultimate. Suposição a confirmar.

## Ainda não feito (backlog da especificação, por ordem)

1. Armorer: Sharpness, Sharp DMG e Laceration (a Claret está em 72% na calibração; antes 53%, em outra escala).
2. Disorder de Vento e Lumiflux (Contamination, Vortex, Refringe).
3. Aftershock fora de campo (Pulchra, Trigger, Ju Fufu, Soldier 0 - Anby).
4. Dreno contínuo e bateria (Anton, Roxy, Seed, Norma, Severian, Cissia).
5. Daze de Cadeia/Ultimate e EX com custo 0 condicional (Dialyn, Nangong Yu, Promeia, Velina, Phoenix, Banyue).
