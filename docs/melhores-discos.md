# Melhores discos de cada agente

Estudo feito pelo próprio motor de dano do projeto em 2026-11-14 (`npm run study:discs`, dados em `src/games/zzz/data/bestDiscs.json`), no cenário de referência da nota: inimigo DEF 953 sempre atordoado, time de 2 colegas da regra do agente e W-Engine de assinatura no 60/60.

## Como foi medido

- **Sem olhar guia:** todos os 30 sets de 4p combinados com todos os de 2p, e todas as mains possíveis de cada slot, medidos pelo dano do combo da build **inteira**. Os substats são reotimizados em valor esperado, como a build de benchmark (4 substats iniciais e 5 upgrades; só 60% dos rolls em stats úteis).
- **Main stat:** cada alternativa é forçada com o resto da build reotimizado. "−2,0%" é quanto o dano cai usando aquela main no lugar da melhor.
- **Substats:** peso de 1 roll no dano, com o melhor stat valendo 100%.
- **Comparação com os guias:** "Guia/medido" é o dano da melhor build que usa só sets e mains das fontes (Prydwen, GenshinBuilds e o guia 3.3) dividido pelo da melhor build livre. 100% = os guias já acertam o ótimo do motor.

## O que o estudo não mede

- **Só dano por golpe, anomalia e Disorder.** Acúmulo de anomalia (o 4p do Freedom Blues, por exemplo), atordoamento/Impacto, energia e buffs de time que o motor não calcula ficam de fora. Os sets marcados com `*` (Freedom Blues, Shockstar Disco, Soul Rock) têm o 4p sem efeito medido, então o dano deles é subestimado.
- **Suporte, Atordoamento e Defesa:** o dano próprio não é a função deles. Para esses, a coluna "Melhor medido" mostra só o que o dano próprio pede; siga o guia (Regen. de Energia, Impacto, buffs de time) e veja o "Valor no time" na tela.
- Os guias refletem a meta e as sinergias de time; o motor, só a conta. Quando os dois divergem por pouco (até 3%), as duas opções servem.

## Atacantes, Anomalia e Ruptura

| Agente | Melhor medido (4p + 2p) | Melhor dos guias (4p + 2p) | Disco 4 | Disco 5 | Disco 6 | Substats (peso do roll) | Guia/medido |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Alice | Fanged Metal + Puffer Electro | Fanged Metal + Phaethon's Melody | Proficiência (ou ATK% −2,2%) | PEN Ratio (ou Dano Físico −2,8%) | Maestria | Proficiência 100% > ATK% 93% > PEN 53% > ATK 37% | 99,2% |
| Anton | Thunder Metal + Puffer Electro | Thunder Metal + Puffer Electro | ATK% (ou Taxa Crít, −0,9%, Dano Crít, −2,4%) | PEN Ratio (ou Dano Elétrico −4,7%) | ATK% | Taxa Crít. 100% > ATK% 94% > Dano Crít. 87% > PEN 53% | 99,1% |
| Aria | Shining Aria + Puffer Electro | Shining Aria + Freedom Blues | Proficiência (ou ATK% −2,7%) | PEN Ratio (ou Dano Etéreo −3,0%, ATK% −4,7%) | ATK% | Proficiência 100% > ATK% 91% > PEN 48% > ATK 37% | 91,6% |
| Banyue | Yunkui Tales + Branch & Blade Song | Yunkui Tales + Woodpecker Electro | Taxa Crít. | Dano de Fogo (ou HP% −1,7%) | HP% | Taxa Crít. 100% > Dano Crít. 79% > HP% 62% > HP 27% | 100,0% |
| Billy | Woodpecker Electro + Branch & Blade Song | Woodpecker Electro + Branch & Blade Song | Taxa Crít. | ATK% (ou PEN Ratio −1,7%, Dano Físico −2,4%) | ATK% | Taxa Crít. 100% > Dano Crít. 82% > ATK% 70% > PEN 37% | 100,0% |
| Burnice | Hormone Punk + Chaos Jazz / Feathered Fate / Puffer Electro | Freedom Blues + Inferno Metal | Proficiência | PEN Ratio (ou Dano de Fogo −1,3%) | ATK% | Proficiência 100% > ATK% 65% > PEN 38% > ATK 26% | 77,3% |
| Cissia | Thunder Metal + Branch & Blade Song | Thunder Metal + Branch & Blade Song | Taxa Crít. (ou ATK% −4,8%) | Dano Elétrico | ATK% | Taxa Crít. 100% > Dano Crít. 93% > ATK% 80% > PEN 39% | 87,4% |
| Corin | Woodpecker Electro + Puffer Electro | Puffer Electro + Woodpecker Electro | Taxa Crít. | PEN Ratio (ou ATK% −2,4%, Dano Físico −4,0%) | ATK% | Taxa Crít. 100% > ATK% 66% > Dano Crít. 60% > PEN 29% | 92,0% |
| Ellen | Woodpecker Electro + Puffer Electro | Woodpecker Electro + Puffer Electro | Dano Crít. (ou ATK% −1,2%, Taxa Crít, −4,0%) | PEN Ratio (ou ATK% −4,0%) | ATK% | Taxa Crít. 100% > ATK% 70% > Dano Crít. 70% > PEN 36% | 100,0% |
| Evelyn | Woodpecker Electro + Puffer Electro / Branch & Blade Song | Hormone Punk + Inferno Metal | Dano Crít. (ou ATK% −3,6%) | PEN Ratio (ou Dano de Fogo −3,7%, ATK% −4,1%) | ATK% | Taxa Crít. 100% > Dano Crít. 93% > ATK% 79% > PEN 40% | 96,0% |
| Grace | Thunder Metal + Chaos Jazz / Feathered Fate / Puffer Electro | Thunder Metal + Puffer Electro | Proficiência | PEN Ratio (ou Dano Elétrico −2,1%, ATK% −3,1%) | Maestria (ou ATK% −4,7%) | Proficiência 100% > ATK% 87% > PEN 38% > ATK 36% | 99,7% |
| Harumasa | Thunder Metal + Puffer Electro | Thunder Metal + Branch & Blade Song | Taxa Crít. (ou Dano Crít, −3,3%, ATK% −3,7%) | PEN Ratio (ou Dano Elétrico −3,3%, ATK% −4,1%) | ATK% | Dano Crít. 100% > ATK% 88% > Taxa Crít. 60% > PEN 45% | 96,8% |
| Hugo | Hormone Punk + Branch & Blade Song / Puffer Electro | Hormone Punk + Polar Metal | Taxa Crít. (ou Dano Crít, −4,7%, ATK% −5,0%) | PEN Ratio (ou Dano de Gelo −0,8%, ATK% −1,3%) | ATK% | Taxa Crít. 100% > Dano Crít. 87% > ATK% 78% > PEN 42% | 99,1% |
| Jane | Fanged Metal + Chaos Jazz / Feathered Fate / Freedom Blues | Fanged Metal + Freedom Blues | Proficiência | PEN Ratio (ou Dano Físico −1,9%) | Maestria | Proficiência 100% > ATK% 65% > PEN 36% > ATK 26% | 100,0% |
| Manato | Inferno Metal + Branch & Blade Song | Yunkui Tales + Branch & Blade Song | Dano Crít. (ou Taxa Crít, −0,9%) | Dano de Fogo (ou HP% −3,3%) | HP% | Taxa Crít. 100% > Dano Crít. 83% > HP% 56% > HP 27% | 98,1% |
| Miyabi | Branch & Blade Song + Puffer Electro | Branch & Blade Song + Woodpecker Electro | Taxa Crít. | PEN Ratio (ou Dano de Gelo −3,3%, ATK% −4,7%) | ATK% | Taxa Crít. 100% > Dano Crít. 88% > ATK% 73% > PEN 40% | 97,4% |
| Nekomata | White Water Ballad + Puffer Electro / Branch & Blade Song | Woodpecker Electro + Puffer Electro | Dano Crít. (ou ATK% −3,4%, Taxa Crít, −3,6%) | PEN Ratio (ou ATK% −4,0%) | ATK% | Taxa Crít. 100% > Dano Crít. 89% > ATK% 76% > PEN 38% | 98,2% |
| Orphie & Magus | Woodpecker Electro + Inferno Metal / Branch & Blade Song | Shadow Harmony + Swing Jazz | Dano Crít. (ou Taxa Crít, −3,3%) | Dano de Fogo | ATK% | Taxa Crít. 100% > Dano Crít. 97% > ATK% 69% > PEN 37% | 90,4% |
| Phoenix | Hormone Punk + Chaos Jazz / Feathered Fate | Feathered Fate + Phaethon's Melody | Proficiência | Dano de Fogo (ou PEN Ratio −1,5%) | ATK% (ou Maestria −3,4%) | Proficiência 100% > ATK% 72% > PEN 34% > ATK 29% | 89,0% |
| Piper | Fanged Metal + Chaos Jazz / Feathered Fate / Puffer Electro | Fanged Metal + Puffer Electro | Proficiência | PEN Ratio (ou Dano Físico −0,8%, ATK% −4,7%) | Maestria (ou ATK% −2,2%) | Proficiência 100% > ATK% 69% > PEN 38% > ATK 32% | 99,7% |
| Promeia | Hormone Punk + Phaethon's Melody | Notes From the Chained + Phaethon's Melody | Proficiência (ou ATK% −3,1%) | PEN Ratio (ou Dano de Gelo −1,8%, ATK% −2,1%) | Maestria | Proficiência 100% > ATK% 90% > PEN 46% > ATK 36% | 94,9% |
| Pyrois | Woodpecker Electro + Branch & Blade Song | The Sky Ablaze + Woodpecker Electro | Taxa Crít. | ATK% (ou Dano Etéreo −0,9%, PEN Ratio −1,5%) | ATK% | Taxa Crít. 100% > Dano Crít. 86% > ATK% 74% > PEN 40% | 94,2% |
| Remielle | Shining Aria + Chaos Jazz / Feathered Fate / Freedom Blues | Feathered Fate + Freedom Blues | Proficiência | PEN Ratio (ou ATK% −3,2%) | ATK% | Proficiência 100% > ATK% 78% > PEN 35% > ATK 31% | 96,7% |
| Seed | Woodpecker Electro + Thunder Metal / Branch & Blade Song / Astral Voice | Woodpecker Electro + Branch & Blade Song | Taxa Crít. | Dano Elétrico (ou ATK% −3,6%, PEN Ratio −4,7%) | ATK% | Taxa Crít. 100% > Dano Crít. 85% > ATK% 78% > PEN 42% | 99,9% |
| Severian | Woodpecker Electro + Puffer Electro / Branch & Blade Song | Woodpecker Electro + Puffer Electro | Taxa Crít. | PEN Ratio (ou Dano de Vento −3,5%) | ATK% | Taxa Crít. 100% > Dano Crít. 79% > ATK% 58% > PEN 33% | 100,0% |
| Sigrid | Hormone Punk + Puffer Electro | Hormone Punk + Puffer Electro | Dano Crít. (ou ATK% −3,1%) | PEN Ratio (ou Dano de Gelo −3,0%) | ATK% | Dano Crít. 100% > ATK% 82% > PEN 51% > ATK 31% | 100,0% |
| Soldier 0 - Anby | Woodpecker Electro + Astral Voice / Hormone Punk / Thunder Metal | Shadow Harmony + Woodpecker Electro | Taxa Crít. | Dano Elétrico (ou ATK% −3,2%, PEN Ratio −3,5%) | ATK% | Taxa Crít. 100% > ATK% 78% > Dano Crít. 68% > PEN 32% | 92,8% |
| Soldier 11 | Inferno Metal + Branch & Blade Song / Puffer Electro | Woodpecker Electro + Puffer Electro | Dano Crít. (ou Taxa Crít, −3,0%, ATK% −4,4%) | PEN Ratio (ou Dano de Fogo −2,6%, ATK% −3,4%) | ATK% | Taxa Crít. 100% > Dano Crít. 91% > ATK% 73% > PEN 35% | 96,5% |
| Starlight - Billy | Yunkui Tales + Branch & Blade Song | Yunkui Tales + Woodpecker Electro | Taxa Crít. | Dano Físico (ou HP% −1,8%) | HP% | Taxa Crít. 100% > Dano Crít. 81% > HP% 67% > HP 29% | 100,0% |
| Velina | Wuthering Salon + Chaos Jazz / Feathered Fate / Freedom Blues | Wuthering Salon + Freedom Blues | Proficiência (ou ATK% −4,4%) | Dano de Vento (ou PEN Ratio −3,6%) | ATK% (ou Regen, Energia −3,9%) | Proficiência 100% > ATK% 79% > PEN 46% > ATK 32% | 100,0% |
| Vivian | Phaethon's Melody + Chaotic Metal / Shining Aria / The Sky Ablaze | Phaethon's Melody + Chaotic Metal | Proficiência (ou ATK% −4,5%) | Dano Etéreo (ou PEN Ratio −1,2%) | ATK% | Proficiência 100% > ATK% 77% > PEN 35% > ATK 31% | 89,6% |
| Yanagi | Thunder Metal + Puffer Electro | Chaos Jazz + Puffer Electro | Proficiência (ou ATK% −3,2%) | PEN Ratio | ATK% | Proficiência 100% > ATK% 86% > PEN 61% > ATK 34% | 86,4% |
| Ye Shunguang | Woodpecker Electro + Puffer Electro | White Water Ballad + Puffer Electro | Taxa Crít. (ou ATK% −4,2%, Dano Crít, −4,3%) | PEN Ratio (ou Dano Físico −3,3%, ATK% −3,5%) | ATK% | Taxa Crít. 100% > Dano Crít. 89% > ATK% 83% > PEN 40% | 99,3% |
| Yidhari | Yunkui Tales + Branch & Blade Song | Yunkui Tales + Branch & Blade Song | Taxa Crít. (ou Dano Crít, −3,0%) | Dano de Gelo (ou HP% −0,8%) | HP% | Dano Crít. 100% > Taxa Crít. 98% > HP% 71% > HP 31% | 100,0% |
| Yixuan | Yunkui Tales + Branch & Blade Song | Yunkui Tales + Woodpecker Electro | Taxa Crít. | Dano Etéreo (ou HP% −0,6%) | HP% | Taxa Crít. 100% > Dano Crít. 78% > HP% 65% > HP 29% | 100,0% |
| Zhu Yuan | Woodpecker Electro + Puffer Electro | Chaotic Metal + Woodpecker Electro | Taxa Crít. (ou ATK% −4,1%, Dano Crít, −4,3%) | PEN Ratio (ou Dano Etéreo −2,4%, ATK% −3,6%) | ATK% | Dano Crít. 100% > ATK% 94% > Taxa Crít. 85% > PEN 45% | 97,2% |

### Onde os guias ficam abaixo do ótimo do motor (menos de 95%)

- **Burnice** (77,3%): o motor prefere Hormone Punk + Chaos Jazz / Feathered Fate / Puffer Electro; a melhor das fontes é Freedom Blues + Inferno Metal. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 23% de dano por golpe.
- **Yanagi** (86,4%): o motor prefere Thunder Metal + Puffer Electro; a melhor das fontes é Chaos Jazz + Puffer Electro. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 14% de dano por golpe.
- **Cissia** (87,4%): o motor prefere Thunder Metal + Branch & Blade Song; a melhor das fontes é Thunder Metal + Branch & Blade Song. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 13% de dano por golpe.
- **Phoenix** (89,0%): o motor prefere Hormone Punk + Chaos Jazz / Feathered Fate; a melhor das fontes é Feathered Fate + Phaethon's Melody. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 11% de dano por golpe.
- **Vivian** (89,6%): o motor prefere Phaethon's Melody + Chaotic Metal / Shining Aria / The Sky Ablaze; a melhor das fontes é Phaethon's Melody + Chaotic Metal. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 10% de dano por golpe.
- **Orphie & Magus** (90,4%): o motor prefere Woodpecker Electro + Inferno Metal / Branch & Blade Song; a melhor das fontes é Shadow Harmony + Swing Jazz. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 10% de dano por golpe.
- **Aria** (91,6%): o motor prefere Shining Aria + Puffer Electro; a melhor das fontes é Shining Aria + Freedom Blues. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 8% de dano por golpe.
- **Corin** (92,0%): o motor prefere Woodpecker Electro + Puffer Electro; a melhor das fontes é Puffer Electro + Woodpecker Electro. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 8% de dano por golpe.
- **Soldier 0 - Anby** (92,8%): o motor prefere Woodpecker Electro + Astral Voice / Hormone Punk / Thunder Metal; a melhor das fontes é Shadow Harmony + Woodpecker Electro. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 7% de dano por golpe.
- **Pyrois** (94,2%): o motor prefere Woodpecker Electro + Branch & Blade Song; a melhor das fontes é The Sky Ablaze + Woodpecker Electro. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 6% de dano por golpe.
- **Promeia** (94,9%): o motor prefere Hormone Punk + Phaethon's Melody; a melhor das fontes é Notes From the Chained + Phaethon's Melody. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os 5% de dano por golpe.

### Onde os guias acertam (98% ou mais)

Alice, Anton, Banyue, Billy, Ellen, Grace, Hugo, Jane, Manato, Nekomata, Piper, Seed, Severian, Sigrid, Starlight - Billy, Velina, Ye Shunguang, Yidhari, Yixuan.

## Suporte, Atordoamento, Defesa e Armeiro (dano próprio, só como referência)

| Agente | Função | O que o dano próprio pede | Guia/medido |
| --- | --- | --- | --- |
| Anby | Atordoamento | Thunder Metal + Astral Voice / Hormone Punk / Branch & Blade Song; Taxa Crít. / Dano Elétrico / ATK% | 64,7% |
| Astra Yao | Suporte | Woodpecker Electro + Chaotic Metal / Shining Aria / The Sky Ablaze; Taxa Crít. / Dano Etéreo / ATK% | 77,1% |
| Ben | Defesa | Inferno Metal + Branch & Blade Song; Dano Crít. / Dano de Fogo / ATK% | 100,0% |
| Caesar | Defesa | Fanged Metal + Woodpecker Electro; Taxa Crít. / PEN Ratio / ATK% | 71,6% |
| Claret | Armeiro | Fanged Metal + Puffer Electro; Dano Crít. / PEN Ratio / DEF% | 92,7% |
| Dialyn | Atordoamento | Woodpecker Electro + Fanged Metal / White Water Ballad / Branch & Blade Song; Taxa Crít. / Dano Físico / ATK% | 70,5% |
| Ju Fufu | Atordoamento | Woodpecker Electro + Inferno Metal / Branch & Blade Song; Taxa Crít. / Dano de Fogo / ATK% | 76,5% |
| Koleda | Atordoamento | Woodpecker Electro + Inferno Metal; Taxa Crít. / Dano de Fogo / ATK% | 74,5% |
| Lighter | Atordoamento | Woodpecker Electro + Puffer Electro / Branch & Blade Song; Taxa Crít. / PEN Ratio / ATK% | 75,2% |
| Lucia | Suporte | Woodpecker Electro + Chaotic Metal / Shining Aria / The Sky Ablaze; Taxa Crít. / PEN Ratio / ATK% | 44,1% |
| Lucy | Suporte | Inferno Metal + Branch & Blade Song; Taxa Crít. / PEN Ratio / ATK% | 81,7% |
| Lycaon | Atordoamento | Woodpecker Electro + Notes From the Chained / Polar Metal; Taxa Crít. / Dano de Gelo / ATK% | 63,5% |
| Nangong Yu | Atordoamento | Branch & Blade Song + Woodpecker Electro; Taxa Crít. / Dano Etéreo / ATK% | 68,1% |
| Nicole | Suporte | Woodpecker Electro + Branch & Blade Song; Taxa Crít. / Dano Etéreo / ATK% | 78,8% |
| Norma | Atordoamento | Woodpecker Electro + Branch & Blade Song; Taxa Crít. / Dano de Fogo / ATK% | 83,8% |
| Pan Yinhu | Defesa | Woodpecker Electro + Branch & Blade Song / Fanged Metal / White Water Ballad; Taxa Crít. / Dano Físico / ATK% | 86,2% |
| Pulchra | Atordoamento | Woodpecker Electro + Fanged Metal / White Water Ballad; Taxa Crít. / Dano Físico / ATK% | 74,4% |
| Qingyi | Atordoamento | Woodpecker Electro + Branch & Blade Song; Taxa Crít. / Dano Elétrico / ATK% | 78,0% |
| Rina | Suporte | Thunder Metal + Puffer Electro; Taxa Crít. / PEN Ratio / ATK% | 74,5% |
| Roxy | Atordoamento | Woodpecker Electro + Branch & Blade Song / Wuthering Salon; Taxa Crít. / Dano de Vento / ATK% | 85,3% |
| Seth | Defesa | Thunder Metal + Branch & Blade Song / Woodpecker Electro / Astral Voice; Taxa Crít. / Dano Elétrico / ATK% | 77,2% |
| Soukaku | Suporte | Woodpecker Electro + Notes From the Chained / Polar Metal / Branch & Blade Song; Dano Crít. / Dano de Gelo / ATK% | 86,7% |
| Sunna | Suporte | Fanged Metal + Woodpecker Electro; Taxa Crít. / PEN Ratio / ATK% | 74,9% |
| Trigger | Atordoamento | Thunder Metal + Woodpecker Electro; Dano Crít. / Dano Elétrico / ATK% | 75,1% |
| Yuzuha | Suporte | Branch & Blade Song + Woodpecker Electro / Fanged Metal / White Water Ballad; Taxa Crít. / Dano Físico / ATK% | 88,7% |
| Zhao | Defesa | Woodpecker Electro + Notes From the Chained / Polar Metal / Branch & Blade Song; Taxa Crít. / Dano de Gelo / ATK% | 78,2% |

Para esses agentes vale o guia (Prydwen, GenshinBuilds e o guia 3.3): a diferença para o dano próprio é a função deles (Regen. de Energia para a passiva, Impacto para o atordoamento, sets de buff de time).
