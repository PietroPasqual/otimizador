# Melhores discos de cada agente

Estudo feito pelo próprio motor de dano do projeto em 2026-11-14 (`npm run study:discs`, dados em `src/games/zzz/data/bestDiscs.json`), no cenário de referência da nota: inimigo DEF 953 sempre atordoado, time de 2 colegas da regra do agente e W-Engine de assinatura no 60/60.

## Como foi medido

- **Sem olhar guia:** todos os 30 sets de 4p combinados com todos os de 2p, e todas as mains possíveis de cada slot, medidos pelo dano do combo da build **inteira**. Os substats são reotimizados em valor esperado, como a build de benchmark (4 substats iniciais e 5 upgrades; só 60% dos rolls em stats úteis).
- **Main stat:** cada alternativa é forçada com o resto da build reotimizado. "−2,0%" é quanto o dano cai usando aquela main no lugar da melhor.
- **Substats:** peso de 1 roll no dano, com o melhor stat valendo 100%.
- **Comparação com os guias:** "Guia/medido" é o dano da melhor build que usa só sets e mains das fontes (Prydwen, GenshinBuilds, Zenlesslab) dividido pelo da melhor build livre. 100% = os guias já acertam o ótimo do motor.

## O que o estudo não mede

- **Só dano por golpe, anomalia e Disorder.** Acúmulo de anomalia (o 4p do Freedom Blues, por exemplo), atordoamento/Impacto, energia e buffs de time que o motor não calcula ficam de fora. Os sets marcados com `*` (Freedom Blues, Shockstar Disco, Soul Rock) têm o 4p sem efeito medido, então o dano deles é subestimado.
- **Suporte, Atordoamento e Defesa:** o dano próprio não é a função deles. Para esses, a coluna "Melhor medido" mostra só o que o dano próprio pede; siga o guia (Regen. de Energia, Impacto, buffs de time) e veja o "Valor no time" na tela.
- Os guias refletem a meta e as sinergias de time; o motor, só a conta. Quando os dois divergem por pouco (até 3%), as duas opções servem.

## Atacantes, Anomalia e Ruptura

| Agente | Melhor medido (4p + 2p) | Melhor dos guias (4p + 2p) | Disco 4 | Disco 5 | Disco 6 | Substats (peso do roll) | Guia/medido |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Alice | Fanged Metal + Puffer Electro | Fanged Metal + Phaethon's Melody | Proficiência (ou ATK% −1,9%) | PEN Ratio (ou Dano Físico −2,5%) | Maestria | Proficiência 100% > ATK% 95% > PEN 54% > ATK 38% | 99,3% |
| Anton | Thunder Metal + Puffer Electro | Thunder Metal + Puffer Electro | ATK% (ou Taxa Crít, −0,9%, Dano Crít, −2,4%) | PEN Ratio (ou Dano Elétrico −4,7%) | ATK% | Taxa Crít. 100% > ATK% 94% > Dano Crít. 87% > PEN 53% | 99,1% |
| Aria | Shining Aria + Puffer Electro | Phaethon's Melody + Puffer Electro | Proficiência (ou ATK% −2,5%) | PEN Ratio (ou Dano Etéreo −3,0%, ATK% −4,6%) | ATK% | Proficiência 100% > ATK% 92% > PEN 49% > ATK 37% | 90,8% |
| Banyue | Yunkui Tales + Branch & Blade Song | Yunkui Tales + Woodpecker Electro | Taxa Crít. | Dano de Fogo (ou HP% −1,7%) | HP% | Taxa Crít. 100% > Dano Crít. 79% > HP% 62% > HP 27% | 100,0% |
| Billy | Woodpecker Electro + Branch & Blade Song | Woodpecker Electro + Branch & Blade Song | Taxa Crít. | ATK% (ou Dano Físico −1,6%, PEN Ratio −1,7%) | ATK% | Taxa Crít. 100% > Dano Crít. 82% > ATK% 70% > PEN 37% | 100,0% |
| Burnice | Hormone Punk + Chaos Jazz / Feathered Fate / Puffer Electro | Chaos Jazz + Inferno Metal | Proficiência | PEN Ratio (ou Dano de Fogo −0,9%) | ATK% | Proficiência 100% > ATK% 67% > PEN 39% > ATK 27% | 82,8% |
| Cissia | Thunder Metal + Branch & Blade Song | Thunder Metal + Swing Jazz | Taxa Crít. | Dano Elétrico | ATK% | Taxa Crít. 100% > Dano Crít. 92% > ATK% 79% > PEN 38% | 82,7% |
| Corin | Woodpecker Electro + Puffer Electro | Hormone Punk + Woodpecker Electro | Taxa Crít. | PEN Ratio (ou ATK% −2,4%, Dano Físico −4,0%) | ATK% | Taxa Crít. 100% > ATK% 66% > Dano Crít. 60% > PEN 29% | 97,9% |
| Ellen | Woodpecker Electro + Puffer Electro | Woodpecker Electro + Puffer Electro | Dano Crít. (ou ATK% −0,7%, Taxa Crít, −3,4%) | PEN Ratio (ou ATK% −4,0%) | ATK% | Taxa Crít. 100% > ATK% 69% > Dano Crít. 66% > PEN 35% | 100,0% |
| Evelyn | Woodpecker Electro + Puffer Electro | Woodpecker Electro + Inferno Metal | Dano Crít. (ou ATK% −2,3%) | PEN Ratio (ou Dano de Fogo −2,6%, ATK% −4,1%) | ATK% | Taxa Crít. 100% > Dano Crít. 81% > ATK% 75% > PEN 38% | 99,1% |
| Grace | Thunder Metal + Chaos Jazz / Feathered Fate / Puffer Electro | Thunder Metal + Puffer Electro | Proficiência (ou ATK% −4,8%) | PEN Ratio (ou Dano Elétrico −2,3%, ATK% −3,1%) | Maestria (ou ATK% −4,0%) | Proficiência 100% > ATK% 89% > PEN 39% > ATK 37% | 99,8% |
| Harumasa | Thunder Metal + Puffer Electro / Branch & Blade Song | Thunder Metal + Branch & Blade Song | Taxa Crít. (ou Dano Crít, −2,6%, ATK% −3,3%) | PEN Ratio (ou Dano Elétrico −3,3%, ATK% −4,1%) | ATK% | Dano Crít. 100% > ATK% 83% > Taxa Crít. 59% > PEN 42% | 97,1% |
| Hugo | Hormone Punk + Branch & Blade Song | Puffer Electro + Polar Metal | Taxa Crít. (ou Dano Crít, −4,7%, ATK% −5,0%) | Dano de Gelo (ou PEN Ratio −0,4%, ATK% −1,6%) | ATK% | Taxa Crít. 100% > Dano Crít. 87% > ATK% 78% > PEN 37% | 98,2% |
| Jane | Fanged Metal + Chaos Jazz / Feathered Fate | Fanged Metal + Freedom Blues | Proficiência | PEN Ratio (ou Dano Físico −1,6%) | Maestria | Proficiência 100% > ATK% 65% > PEN 36% > ATK 26% | 100,0% |
| Manato | Inferno Metal + Branch & Blade Song | Yunkui Tales + Branch & Blade Song | Dano Crít. (ou Taxa Crít, −0,9%) | Dano de Fogo (ou HP% −3,3%) | HP% | Taxa Crít. 100% > Dano Crít. 83% > HP% 56% > HP 27% | 98,1% |
| Miyabi | Branch & Blade Song + Puffer Electro | Branch & Blade Song + Woodpecker Electro | Taxa Crít. (ou Dano Crít, −5,0%) | PEN Ratio (ou Dano de Gelo −3,0%, ATK% −4,7%) | ATK% | Taxa Crít. 100% > Dano Crít. 88% > ATK% 73% > PEN 40% | 97,7% |
| Nekomata | Woodpecker Electro + Branch & Blade Song | Hormone Punk + Woodpecker Electro | Dano Crít. (ou ATK% −3,4%, Taxa Crít, −3,7%) | ATK% (ou PEN Ratio −3,5%, Dano Físico −3,6%) | ATK% | Taxa Crít. 100% > Dano Crít. 97% > ATK% 87% > PEN 41% | 97,6% |
| Orphie & Magus | Woodpecker Electro + Branch & Blade Song / Inferno Metal | Shadow Harmony + Swing Jazz | Dano Crít. (ou Taxa Crít, −4,9%) | Dano de Fogo | ATK% | Dano Crít. 100% > Taxa Crít. 95% > ATK% 68% > PEN 36% | 90,0% |
| Phoenix | Hormone Punk + Chaos Jazz / Feathered Fate / Inferno Metal | Feathered Fate + Phaethon's Melody | Proficiência | Dano de Fogo (ou PEN Ratio −1,5%) | ATK% (ou Maestria −2,8%) | Proficiência 100% > ATK% 73% > PEN 35% > ATK 29% | 89,5% |
| Piper | Fanged Metal + Chaos Jazz / Puffer Electro | Hormone Punk + Fanged Metal | Proficiência | PEN Ratio (ou Dano Físico −0,4%, ATK% −4,7%) | Maestria (ou ATK% −3,1%) | Proficiência 100% > ATK% 70% > PEN 38% > ATK 32% | 96,1% |
| Promeia | Hormone Punk + Phaethon's Melody | Notes From the Chained + Phaethon's Melody | Proficiência (ou ATK% −2,5%) | PEN Ratio (ou Dano de Gelo −1,7%, ATK% −2,2%) | Maestria | Proficiência 100% > ATK% 94% > PEN 47% > ATK 38% | 94,4% |
| Pyrois | Woodpecker Electro + Astral Voice / Chaotic Metal / Shining Aria | The Sky Ablaze + Woodpecker Electro | Taxa Crít. (ou Dano Crít, −4,3%, ATK% −4,4%) | Dano Etéreo (ou ATK% −0,6%, PEN Ratio −1,5%) | ATK% | Taxa Crít. 100% > Dano Crít. 93% > ATK% 83% > PEN 41% | 94,8% |
| Remielle | Shining Aria + Chaos Jazz / Feathered Fate / Freedom Blues | Feathered Fate + Freedom Blues | Proficiência | PEN Ratio (ou ATK% −3,2%) | ATK% | Proficiência 100% > ATK% 78% > PEN 35% > ATK 31% | 96,7% |
| Seed | Woodpecker Electro + Branch & Blade Song / Thunder Metal | Woodpecker Electro + Branch & Blade Song | Taxa Crít. (ou Dano Crít, −4,4%, ATK% −4,6%) | Dano Elétrico (ou ATK% −4,4%) | ATK% | Taxa Crít. 100% > Dano Crít. 91% > ATK% 80% > PEN 43% | 100,0% |
| Severian | Woodpecker Electro + Puffer Electro | Woodpecker Electro + Puffer Electro | Taxa Crít. | PEN Ratio (ou Dano de Vento −2,3%) | ATK% | Taxa Crít. 100% > Dano Crít. 69% > ATK% 55% > PEN 32% | 100,0% |
| Sigrid | Hormone Punk + Puffer Electro | Dawn's Bloom + Puffer Electro | Dano Crít. (ou ATK% −2,2%) | PEN Ratio (ou Dano de Gelo −1,7%) | ATK% | Dano Crít. 100% > ATK% 88% > PEN 55% > ATK 34% | 88,5% |
| Soldier 0 - Anby | Woodpecker Electro + Thunder Metal / Astral Voice / Hormone Punk | Shadow Harmony + Woodpecker Electro | Taxa Crít. (ou ATK% −4,5%) | Dano Elétrico (ou ATK% −3,8%, PEN Ratio −4,8%) | ATK% | Taxa Crít. 100% > ATK% 86% > Dano Crít. 79% > PEN 34% | 92,1% |
| Soldier 11 | Inferno Metal + Puffer Electro / Branch & Blade Song | Inferno Metal + Woodpecker Electro | Dano Crít. (ou Taxa Crít, −1,5%, ATK% −3,7%) | PEN Ratio (ou Dano de Fogo −2,5%, ATK% −4,1%) | ATK% | Taxa Crít. 100% > Dano Crít. 83% > ATK% 70% > PEN 36% | 100,0% |
| Starlight - Billy | Yunkui Tales + Branch & Blade Song / Fanged Metal / White Water Ballad | Yunkui Tales + Woodpecker Electro | Taxa Crít. | Dano Físico (ou HP% −3,0%) | HP% | Taxa Crít. 100% > Dano Crít. 72% > HP% 64% > HP 28% | 100,0% |
| Velina | Wuthering Salon + Chaos Jazz / Feathered Fate / Freedom Blues | Wuthering Salon + Freedom Blues | Proficiência (ou ATK% −4,3%) | Dano de Vento (ou PEN Ratio −4,0%) | ATK% (ou Regen, Energia −3,7%) | Proficiência 100% > ATK% 79% > PEN 46% > ATK 32% | 100,0% |
| Vivian | Shining Aria + Chaos Jazz / Chaotic Metal / The Sky Ablaze | Phaethon's Melody + Chaos Jazz | Proficiência (ou ATK% −4,1%) | Dano Etéreo (ou PEN Ratio −1,7%) | ATK% | Proficiência 100% > ATK% 79% > PEN 36% > ATK 31% | 89,1% |
| Yanagi | Thunder Metal + Puffer Electro | Thunder Metal + Chaos Jazz | Proficiência (ou ATK% −3,2%) | PEN Ratio | ATK% | Proficiência 100% > ATK% 86% > PEN 61% > ATK 34% | 97,5% |
| Ye Shunguang | Woodpecker Electro + Puffer Electro | White Water Ballad + Woodpecker Electro | Taxa Crít. (ou ATK% −4,2%, Dano Crít, −4,4%) | PEN Ratio (ou Dano Físico −3,3%, ATK% −3,5%) | ATK% | Taxa Crít. 100% > Dano Crít. 89% > ATK% 83% > PEN 40% | 99,9% |
| Yidhari | Yunkui Tales + Branch & Blade Song | Yunkui Tales + Woodpecker Electro | Taxa Crít. (ou Dano Crít, −1,9%, HP% −4,8%) | Dano de Gelo (ou HP% −0,8%) | HP% | Dano Crít. 100% > Taxa Crít. 90% > HP% 67% > HP 30% | 99,6% |
| Yixuan | Yunkui Tales + Branch & Blade Song | Yunkui Tales + Woodpecker Electro | Taxa Crít. | Dano Etéreo (ou HP% −0,6%) | HP% | Taxa Crít. 100% > Dano Crít. 78% > HP% 65% > HP 29% | 100,0% |
| Zhu Yuan | Woodpecker Electro + Puffer Electro | Woodpecker Electro + Branch & Blade Song | Taxa Crít. (ou Dano Crít, −2,6%, ATK% −4,1%) | PEN Ratio (ou Dano Etéreo −2,4%, ATK% −4,1%) | ATK% | Dano Crít. 100% > ATK% 79% > Taxa Crít. 73% > PEN 40% | 99,9% |

### Onde os guias ficam abaixo do ótimo do motor (menos de 95%)

- **Cissia** (82,7%): o motor prefere Thunder Metal + Branch & Blade Song; a melhor das fontes é Thunder Metal + Swing Jazz. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 17% de dano por golpe.
- **Burnice** (82,8%): o motor prefere Hormone Punk + Chaos Jazz / Feathered Fate / Puffer Electro; a melhor das fontes é Chaos Jazz + Inferno Metal. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 17% de dano por golpe.
- **Sigrid** (88,5%): o motor prefere Hormone Punk + Puffer Electro; a melhor das fontes é Dawn's Bloom + Puffer Electro. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 12% de dano por golpe.
- **Vivian** (89,1%): o motor prefere Shining Aria + Chaos Jazz / Chaotic Metal / The Sky Ablaze; a melhor das fontes é Phaethon's Melody + Chaos Jazz. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 11% de dano por golpe.
- **Phoenix** (89,5%): o motor prefere Hormone Punk + Chaos Jazz / Feathered Fate / Inferno Metal; a melhor das fontes é Feathered Fate + Phaethon's Melody. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 10% de dano por golpe.
- **Orphie & Magus** (90,0%): o motor prefere Woodpecker Electro + Branch & Blade Song / Inferno Metal; a melhor das fontes é Shadow Harmony + Swing Jazz. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 10% de dano por golpe.
- **Aria** (90,8%): o motor prefere Shining Aria + Puffer Electro; a melhor das fontes é Phaethon's Melody + Puffer Electro. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 9% de dano por golpe.
- **Soldier 0 - Anby** (92,1%): o motor prefere Woodpecker Electro + Thunder Metal / Astral Voice / Hormone Punk; a melhor das fontes é Shadow Harmony + Woodpecker Electro. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 8% de dano por golpe.
- **Promeia** (94,4%): o motor prefere Hormone Punk + Phaethon's Melody; a melhor das fontes é Notes From the Chained + Phaethon's Melody. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 6% de dano por golpe.
- **Pyrois** (94,8%): o motor prefere Woodpecker Electro + Astral Voice / Chaotic Metal / Shining Aria; a melhor das fontes é The Sky Ablaze + Woodpecker Electro. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 5% de dano por golpe.

### Onde os guias acertam (98% ou mais)

Alice, Anton, Banyue, Billy, Ellen, Evelyn, Grace, Hugo, Jane, Manato, Seed, Severian, Soldier 11, Starlight - Billy, Velina, Ye Shunguang, Yidhari, Yixuan, Zhu Yuan.

## Suporte, Atordoamento, Defesa e Armeiro (dano próprio, só como referência)

| Agente | Função | O que o dano próprio pede | Guia/medido |
| --- | --- | --- | --- |
| Anby | Atordoamento | Thunder Metal + Astral Voice / Hormone Punk / Branch & Blade Song; Taxa Crít. / Dano Elétrico / ATK% | 63,1% |
| Astra Yao | Suporte | Woodpecker Electro + Chaotic Metal / Shining Aria / The Sky Ablaze; Taxa Crít. / Dano Etéreo / ATK% | 76,5% |
| Ben | Defesa | Inferno Metal + Branch & Blade Song; Dano Crít. / Dano de Fogo / ATK% | 85,5% |
| Caesar | Defesa | Fanged Metal + Puffer Electro / Branch & Blade Song / White Water Ballad; Taxa Crít. / PEN Ratio / ATK% | 73,6% |
| Claret | Armeiro | Chaotic Metal + Puffer Electro; Dano Crít. / PEN Ratio / DEF% | 88,0% |
| Dialyn | Atordoamento | Woodpecker Electro + Fanged Metal / White Water Ballad / Branch & Blade Song; Taxa Crít. / Dano Físico / ATK% | 70,0% |
| Ju Fufu | Atordoamento | Woodpecker Electro + Inferno Metal / Branch & Blade Song; Taxa Crít. / Dano de Fogo / ATK% | 76,2% |
| Koleda | Atordoamento | Woodpecker Electro + Inferno Metal; ATK% / Dano de Fogo / ATK% | 70,8% |
| Lighter | Atordoamento | Woodpecker Electro + Puffer Electro / Branch & Blade Song; Taxa Crít. / PEN Ratio / ATK% | 67,5% |
| Lucia | Suporte | Woodpecker Electro + Chaotic Metal / Shining Aria / The Sky Ablaze; Taxa Crít. / Dano Etéreo / ATK% | 46,3% |
| Lucy | Suporte | Inferno Metal + Branch & Blade Song; Taxa Crít. / Dano de Fogo / ATK% | 86,5% |
| Lycaon | Atordoamento | Woodpecker Electro + Notes From the Chained / Polar Metal; Taxa Crít. / Dano de Gelo / ATK% | 59,9% |
| Nangong Yu | Atordoamento | Branch & Blade Song + Woodpecker Electro; Taxa Crít. / Dano Etéreo / ATK% | 64,9% |
| Nicole | Suporte | Woodpecker Electro + Chaotic Metal / Shining Aria / The Sky Ablaze; Taxa Crít. / Dano Etéreo / ATK% | 82,1% |
| Norma | Atordoamento | Woodpecker Electro + Branch & Blade Song; Taxa Crít. / Dano de Fogo / ATK% | 78,9% |
| Pan Yinhu | Defesa | Woodpecker Electro + Branch & Blade Song / Fanged Metal / White Water Ballad; Taxa Crít. / Dano Físico / ATK% | 86,2% |
| Pulchra | Atordoamento | Woodpecker Electro + Fanged Metal / White Water Ballad; Taxa Crít. / Dano Físico / ATK% | 62,7% |
| Qingyi | Atordoamento | Woodpecker Electro + Branch & Blade Song; Taxa Crít. / Dano Elétrico / ATK% | 72,6% |
| Rina | Suporte | Thunder Metal + Puffer Electro; Taxa Crít. / PEN Ratio / ATK% | 71,0% |
| Roxy | Atordoamento | Woodpecker Electro + Branch & Blade Song / Wuthering Salon; Taxa Crít. / Dano de Vento / ATK% | 85,1% |
| Seth | Defesa | Thunder Metal + Branch & Blade Song / Woodpecker Electro / Astral Voice; Taxa Crít. / Dano Elétrico / ATK% | 69,5% |
| Soukaku | Suporte | Woodpecker Electro + Notes From the Chained / Polar Metal / Branch & Blade Song; Dano Crít. / Dano de Gelo / ATK% | 86,7% |
| Sunna | Suporte | Fanged Metal + Woodpecker Electro; Taxa Crít. / PEN Ratio / ATK% | 74,7% |
| Trigger | Atordoamento | Thunder Metal + Woodpecker Electro; Dano Crít. / Dano Elétrico / ATK% | 76,1% |
| Yuzuha | Suporte | Branch & Blade Song + Woodpecker Electro / Fanged Metal / White Water Ballad; Taxa Crít. / Dano Físico / ATK% | 79,6% |
| Zhao | Defesa | Woodpecker Electro + Notes From the Chained / Polar Metal / Branch & Blade Song; Taxa Crít. / Dano de Gelo / ATK% | 73,7% |

Para esses agentes vale o guia (Prydwen, GenshinBuilds, Zenlesslab): a diferença para o dano próprio é a função deles (Regen. de Energia para a passiva, Impacto para o atordoamento, sets de buff de time).
