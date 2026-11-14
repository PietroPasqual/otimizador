# Calibração: energia e atordoamento ligados por padrão

Parâmetros (definidos pelo dono do projeto em 14/11/2026, versão 3.3):

- **Rotação de 30 s** (ciclo de endgame: acúmulo de Daze, janela de atordoamento de ~12 s e a explosão), em vez de 20 s.
- **Rotação por função** (`src/games/zzz/rotation.ts`): DPS em campo 3,5 básicos, 1,5 EX, 1 esquiva e 1 assistência; DPS de explosão (Zhu Yuan, Corin, Harumasa, Hugo) 1,5 básico e 1,5 EX; sub-DPS (Burnice, Vivian, Orphie & Magus, Remielle) 0,5 básico, 1 EX e 1 assistência; atordoador em campo 2,5 básicos, 1,5 EX e 1,5 assistência; atordoador fora de campo (Trigger, Ju Fufu, Pulchra) 1 EX e 1,5 assistência; suporte e defesa (Astra Yao, Nicole, Lucy, Yuzuha, Lucia, Zhao, Caesar) 1 EX e 1,5 assistência. Exceções: Soldier 11 e Anton 1 EX, Piper 1,5 EX, Orphie & Magus 2 EX. Cadeia e Ultimate não gastam energia nem somam Daze (acontecem na janela).
- **Chefe de referência:** Shiyu/Deadly Assault (barra de 11.031 e atordoamento de 12 s).
- **Escala da nota:** a build de benchmark é calculada com o mesmo modelo, então continua valendo 100% por construção; as faixas (S, SS...) mantêm o significado e só passam a punir quem ignora Regen. de Energia ou Impacto.

"Antes" = energia e atordoamento desligados (o inimigo sempre atordoado e o EX sempre disponível). "Depois" = ligados com os parâmetros acima. A nota é a **composta** (dano ou valor no time, discos, metas e build recomendada) de uma build de exemplo de qualidade média (0,6, montada só pelo dano), igual nos dois casos, para comparar só o efeito do modelo.

## Resumo

- Nota média: -0.35 pontos percentuais; maior queda -5.1 pontos, maior alta +2.3; 11 agentes caem mais de meio ponto e 3 sobem mais de meio ponto.
- Faixa de nota muda em **6** dos 62 agentes: Billy (S+ → S), Dialyn (S+ → S), Lighter (A+ → A), Promeia (SSS → SS+), Qingyi (S+ → S), Roxy (S+ → S).
- Energia limita o EX em **15** agentes com os parâmetros novos (os que têm EX caro e rotação com poucos golpes): Anby (76% dos EX), Billy (80% dos EX), Harumasa (59% dos EX), Hugo (84% dos EX), Koleda (93% dos EX), Pulchra (68% dos EX), Remielle (60% dos EX), Rina (83% dos EX), Sigrid (96% dos EX), Soldier 0 - Anby (100% dos EX), Sunna (84% dos EX), Trigger (67% dos EX), Ye Shunguang (89% dos EX), Zhao (52% dos EX), Zhu Yuan (66% dos EX). Nos outros, os golpes e o Regen. base já bastam.
- Tempo atordoado do time de referência: de 14% a 49% (mediana 26%) com a barra de 11.031; a barra de 5.543 daria o dobro. Impacto passa a valer, mas pouco para o dano próprio: o ganho está no time.
- Disco 6 do benchmark muda em **1** agentes: Zhao (HP% → Regen.).

## Os 62 agentes, antes e depois

| Agente | Função da rotação | Regen. (/s) | Energia: entra ÷ gasta | EX sustentados | Impacto | Tempo atordoado | Nota antes | Nota depois | Disco 6 do benchmark |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Alice | DPS em campo | 1,2 | 130,6 ÷ 60,0 | 100% | 86,0 | 21% | S+ (99%) | S+ (97%) | Maestria |
| Anby | Atordoador em campo | 1,2 | 68,2 ÷ 90,0 | 76% | 189,0 | 33% | S+ (98%) | S+ (99%) | Impacto |
| Anton | DPS em campo | 1,8 | 108,5 ÷ 40,0 | 100% | 95,0 | 23% | S+ (99%) | S+ (99%) | ATK% |
| Aria | DPS em campo | 1,2 | 87,0 ÷ 60,0 | 100% | 87,0 | 28% | SSS (121%) | SSS (121%) | Maestria |
| Astra Yao | Suporte/Defesa | 1,6 | 77,8 ÷ 25,0 | 100% | 83,0 | 27% | S+ (99%) | S+ (99%) | ATK% |
| Banyue | DPS em campo | 0,0 | — | — | 95,0 | 31% | SS (106%) | SS (106%) | HP% |
| Ben | Suporte/Defesa | 1,6 | 52,0 ÷ 30,0 | 100% | 95,0 | 37% | S (92%) | S (92%) | ATK% |
| Billy | DPS em campo | 1,2 | 72,3 ÷ 90,0 | 80% | 91,0 | 29% | S+ (95%) | S (95%) | ATK% |
| Burnice | Sub-DPS fora de campo | 1,6 | — | — | 83,0 | 14% | SSS+ (128%) | SSS+ (128%) | Maestria |
| Caesar | Suporte/Defesa | 1,2 | — | — | 209,6 | 23% | S+ (98%) | S+ (97%) | Impacto |
| Cissia | DPS em campo | 3,4 | 152,9 ÷ 97,5 | 100% | 93,0 | 26% | SS (106%) | SS (106%) | Regen. |
| Claret | DPS em campo | 0,0 | — | — | 93,0 | 30% | SSS (115%) | SSS (115%) | DEF% |
| Corin | DPS de explosão | 1,2 | 77,2 ÷ 60,0 | 100% | 93,0 | 33% | S (93%) | S (93%) | ATK% |
| Dialyn | Atordoador em campo | 1,2 | 52,7 ÷ 37,5 | 100% | 209,4 | 30% | S+ (98%) | S (93%) | Impacto |
| Ellen | DPS em campo | 1,2 | 79,8 ÷ 60,0 | 100% | 93,0 | 47% | S (93%) | S (93%) | ATK% |
| Evelyn | DPS em campo | 1,2 | — | — | 93,0 | 23% | S (91%) | S (91%) | ATK% |
| Grace | DPS em campo | 1,2 | 68,3 ÷ 60,0 | 100% | 83,0 | 19% | SSS+ (121%) | SSS+ (121%) | Maestria |
| Harumasa | DPS de explosão | 1,2 | 52,8 ÷ 90,0 | 59% | 90,0 | 28% | SS+ (107%) | SS+ (108%) | ATK% |
| Hugo | DPS de explosão | 1,2 | 50,4 ÷ 60,0 | 84% | 95,0 | 49% | SS (103%) | SS (103%) | ATK% |
| Jane | DPS em campo | 1,2 | 118,0 ÷ 90,0 | 100% | 86,0 | 18% | SS (103%) | SS (104%) | Maestria |
| Ju Fufu | Atordoador fora de campo | 1,4 | — | — | 168,0 | 31% | S+ (97%) | S+ (96%) | ATK% |
| Koleda | Atordoador em campo | 1,2 | 84,1 ÷ 90,0 | 93% | 228,3 | 33% | S+ (99%) | S+ (97%) | Impacto |
| Lighter | Atordoador em campo | 1,2 | 65,7 ÷ 60,0 | 100% | 632,3 | 48% | A+ (88%) | A (84%) | Impacto |
| Lucia | Suporte/Defesa | 1,9 | 60,6 ÷ 60,0 | 100% | 83,0 | 32% | SS (102%) | SS (102%) | HP% |
| Lucy | Suporte/Defesa | 2,7 | 88,2 ÷ 60,0 | 100% | 86,0 | 48% | S+ (97%) | S+ (97%) | ATK% |
| Lycaon | Atordoador em campo | 1,2 | 74,5 ÷ 60,0 | 100% | 194,5 | 25% | S+ (99%) | S+ (99%) | Impacto |
| Manato | DPS em campo | 0,0 | — | — | 95,0 | 20% | S (95%) | S (95%) | HP% |
| Miyabi | DPS em campo | 1,2 | 95,3 ÷ 30,0 | 100% | 86,0 | 21% | S+ (96%) | S+ (96%) | ATK% |
| Nangong Yu | Atordoador em campo | 1,2 | 98,6 ÷ 20,0 | 100% | 120,0 | 24% | SS (103%) | SS (103%) | Maestria |
| Nekomata | DPS em campo | 1,2 | 74,2 ÷ 60,0 | 100% | 92,0 | 33% | S (94%) | S (94%) | ATK% |
| Nicole | Suporte/Defesa | 2,7 | 81,3 ÷ 60,0 | 100% | 88,0 | 15% | S+ (97%) | S+ (97%) | ATK% |
| Norma | Atordoador em campo | 1,2 | 73,6 ÷ 60,0 | 100% | 155,1 | 25% | S+ (98%) | S+ (96%) | Impacto |
| Orphie & Magus | Sub-DPS fora de campo | 2,8 | 118,5 ÷ 60,0 | 100% | 93,0 | 30% | S (91%) | S (91%) | ATK% |
| Pan Yinhu | Suporte/Defesa | 1,6 | — | — | 94,0 | 21% | SS (101%) | SS (101%) | ATK% |
| Phoenix | DPS em campo | 1,2 | 80,9 ÷ 80,0 | 100% | 86,0 | 18% | SSS (114%) | SSS (114%) | Maestria |
| Piper | DPS em campo | 1,6 | 140,1 ÷ 30,0 | 100% | 86,0 | 20% | SS+ (112%) | SS+ (111%) | Maestria |
| Promeia | DPS em campo | 1,2 | 112,0 ÷ 60,0 | 100% | 86,0 | 26% | SSS (113%) | SS+ (112%) | Maestria |
| Pulchra | Atordoador fora de campo | 1,2 | 40,7 ÷ 60,0 | 68% | 189,0 | 29% | S+ (100%) | S+ (100%) | Impacto |
| Pyrois | DPS em campo | 1,0 | 80,0 ÷ 60,0 | 100% | 94,0 | 31% | S+ (99%) | S+ (99%) | ATK% |
| Qingyi | Atordoador em campo | 1,2 | — | — | 233,7 | 30% | S+ (97%) | S (95%) | Impacto |
| Remielle | Sub-DPS fora de campo | 1,2 | 36,0 ÷ 60,0 | 60% | 83,0 | 17% | SSS+ (125%) | SSS+ (125%) | ATK% |
| Rina | Suporte/Defesa | 1,4 | 49,5 ÷ 60,0 | 83% | 83,0 | 18% | S+ (100%) | S+ (100%) | Maestria |
| Roxy | Atordoador em campo | 2,6 | 116,8 ÷ 37,5 | 100% | 157,6 | 33% | S+ (96%) | S (92%) | Regen. |
| Seed | DPS em campo | 1,2 | 71,5 ÷ 15,0 | 100% | 93,0 | 36% | SS (103%) | SS (103%) | ATK% |
| Seth | Suporte/Defesa | 1,6 | — | — | 94,0 | 24% | S+ (99%) | S+ (99%) | Maestria |
| Severian | DPS em campo | 1,2 | 86,0 ÷ 60,0 | 100% | 94,0 | 21% | S (94%) | S (94%) | ATK% |
| Sigrid | DPS em campo | 1,2 | 86,0 ÷ 90,0 | 96% | 93,0 | 21% | SS (104%) | SS (104%) | ATK% |
| Soldier 0 - Anby | DPS em campo | 1,2 | 89,7 ÷ 90,0 | 100% | 93,0 | 35% | SS (106%) | SS (106%) | ATK% |
| Soldier 11 | DPS em campo | 1,2 | 82,5 ÷ 80,0 | 100% | 93,0 | 24% | A+ (86%) | A+ (86%) | ATK% |
| Soukaku | Suporte/Defesa | 1,9 | 62,3 ÷ 30,0 | 100% | 86,0 | 22% | S+ (96%) | S+ (96%) | ATK% |
| Starlight - Billy | DPS em campo | 0,0 | — | — | 95,0 | 25% | SS+ (107%) | SS+ (107%) | HP% |
| Sunna | Suporte/Defesa | 1,8 | 58,5 ÷ 70,0 | 84% | 98,0 | 25% | S+ (99%) | S+ (99%) | ATK% |
| Trigger | Atordoador fora de campo | 1,2 | 40,1 ÷ 60,0 | 67% | 185,5 | 34% | S+ (98%) | S+ (96%) | Impacto |
| Velina | DPS em campo | 1,9 | 82,6 ÷ 67,5 | 100% | 86,0 | 20% | SSS+ (124%) | SSS+ (124%) | ATK% |
| Vivian | Sub-DPS fora de campo | 1,2 | 67,2 ÷ 60,0 | 100% | 86,0 | 21% | SSS+ (125%) | SSS+ (125%) | Maestria |
| Yanagi | DPS em campo | 1,2 | 96,3 ÷ 15,0 | 100% | 86,0 | 14% | SS+ (110%) | SS+ (110%) | ATK% |
| Ye Shunguang | DPS em campo | 1,2 | 79,8 ÷ 90,0 | 89% | 83,0 | 30% | SS (103%) | SS (103%) | ATK% |
| Yidhari | DPS em campo | 0,0 | — | — | 95,0 | 29% | SS (102%) | SS (102%) | HP% |
| Yixuan | DPS em campo | 0,0 | — | — | 93,0 | 32% | SS+ (108%) | SS+ (108%) | HP% |
| Yuzuha | Suporte/Defesa | 1,9 | 60,6 ÷ 60,0 | 100% | 86,0 | 21% | S (91%) | S (91%) | ATK% |
| Zhao | Suporte/Defesa | 1,2 | 41,2 ÷ 80,0 | 52% | 93,0 | 20% | S+ (97%) | S+ (99%) | HP% → **Regen.** |
| Zhu Yuan | DPS de explosão | 1,2 | 59,4 ÷ 90,0 | 66% | 90,0 | 30% | S (90%) | S (90%) | ATK% |

"—" em energia = o agente não tem custo de EX nos dados (sem limite de energia); em tempo atordoado = sem dados de Daze nem para a média da especialidade.
