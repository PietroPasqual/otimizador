# Confirmações do dono do projeto (14/11/2026)

Respostas à lista de informações incongruentes e o que mudou no projeto por causa delas. Fontes citadas pelo dono: fichas da versão 3.3, Prydwen, Mobalytics, Timesaver e a wiki do jogo. O Zenlesslab foi descartado (site abandonado, com páginas copiadas entre agentes, mains inválidas e times do lançamento) e saiu dos dados e do código.

## Aplicado

| Tema | Decisão | Onde está |
| --- | --- | --- |
| Atributo da Remielle | Lumiflux (o guia 3.3 que diz Éter está errado); nenhum ajuste | `data/agents.json` |
| 4p de 18 agentes | Vale o guia 3.3 na referência: Anby, Lycaon, Qingyi, Roxy, Trigger (King of the Summit); Lucy, Nicole (Moonlight Lullaby); Ben (Inferno Metal); Burnice (Freedom Blues); Caesar, Seth (Astral Voice); Nekomata (Woodpecker); Evelyn, Hugo, Sigrid (Hormone Punk); Piper (Fanged Metal); Yanagi (Chaos Jazz); Corin (Puffer, com Dialyn no time) | `REFERENCE_FOUR` em `kit/index.ts` |
| Ellen | Sem Dialyn no time de referência, o 1º 4p é Woodpecker Electro (Puffer só passa na frente com a Dialyn) | `REFERENCE_FOUR` |
| Times de referência | Caesar (Ye Shunguang + Zhao), Koleda (Claret + Rina), Lucia (Yixuan + Dialyn), Nekomata (Dialyn + Sunna), Nicole (Miyabi + Astra Yao), Zhu Yuan (Dialyn + Sunna). A Habilidade Adicional da Caesar (+25% de vulnerabilidade) vale com outro Sons of Calydon **ou com qualquer colega que faça Defensive Assist** (56 agentes; os 6 com Evasive Assist são Astra Yao, Billy, Grace, Pulchra, Rina e Zhu Yuan), então funciona com Ye Shunguang + Zhao, mas não com Caesar + Zhu Yuan + Astra Yao (corrigido em `fix_caesar_defensive_assist`, `scripts/apply-kit-fixes.py`) | `ROLE_OVERRIDES` em `teamRules.ts` |
| Energia | Piper: EX custa 20. Anton: 40 para entrar no Burst Mode (o dreno contínuo não entra no modelo). Anby: Dodge Counter dá 7,2. Orphie & Magus: EX custa 30 (hits pela média dos atacantes). Soldier 11 (80) e Seed (2 por segundo) conferem com o ZSim | `OVERRIDES` em `energy.ts` |
| Daze | Padrão 5.543 / 12 s, com chefes de referência selecionáveis (elite, janela curta, chefe alto, Shiyu/Deadly Assault) | `STUN_PRESETS` em `stun.ts` |
| Astra Yao | O intervalo de 5 s do Elegant Vanity (4 por rotação de 20 s) está coerente; nenhum ajuste | `energy.ts` |
| Ye Shunguang, Zhao | Mantêm White Water Ballad e Bunny in Wonderland como 1º (fontes confirmadas) | `data/guiaV33.json` |

## Sem mudança (confirmado)

- Anby (Stun) sem buffs de dano ao time, e a contagem 18 + 13 + 12 + 8 + 11 = 62.
- "Evite PEN Ratio com Nicole": o DEF Shred dela reduz o ganho do PEN Ratio, e o motor já mede isso quando ela está no time.
- Remielle com ATK% nos espaços 5 e 6 (4.000 de ATK para o buff de 1.600 ao time): o motor mede só o dano próprio, então a divergência é esperada.
- Seed: "2 por segundo" e "2 a cada 1 s" são a mesma taxa.

## Calibração (14/11/2026)

- Rotação de **30 s** por função, chefe de **Shiyu/Deadly Assault** (11.031 de barra, 12 s) e benchmark recalibrado a 100% (por construção, com o mesmo modelo). Energia e atordoamento passam a vir **ligados por padrão**. Detalhes e a tabela dos 62 agentes em `docs/calibracao.md`.
- Billy é dos Cunning Hares (os dados do projeto já estavam certos; o resumo anterior dizia errado). Só a Pulchra ativa o adicional da Caesar pela facção.

## Dados dos 24 agentes fora do ZSim (14/11/2026)

- Importados: 24 agentes com custo de EX e Daze (`data/energyExtra.json`), inclusive a Pulchra (custo 60, 55 na M4; só o Follow-Up conta no Daze da assistência, porque o Evasive Assist não dá Daze). A Seed já está no ZSim e confere (custo 10, básico 8,711, Daze).
- Definição do Daze da assistência (a do dono do projeto): Defensive Assist leve + Follow-Up. Os dados do ZSim usavam só a maior assistência e foram refeitos com essa definição (Seed 10,106 = 407,7% + 602,9%).
- Adrenalina e Sharpness: Yidhari, Manato, Banyue, Billy - Starlight e Claret pagam o EX com Adrenalina ou Sharpness, então ficam sem limite de energia (o Daze vale).
- Energia dos golpes (básico, esquiva, assistência): indisponível para quase todos (o Honey Hunter World encerrou); usa a média da especialidade. Só Dialyn (básico 4,801) e Remielle (7,622) têm.
- Fora do modelo por enquanto: dreno contínuo (Anton, Roxy, Remielle, Orphie & Magus, Seed), EX segurado (Cissia, Norma, Severian), EX que custa 0 sob condição (Dialyn, Nangong Yu, Promeia, Velina, Phoenix, Banyue), a bateria da Seed (2 de energia por segundo ao Vanguard) e a divergência do Shattered Jade da Sigrid (60 na Wiki, 50 no Prydwen; usei 60).
