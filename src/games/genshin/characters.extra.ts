import type { GiCharacter } from './characters'

// Fichas geradas com dados oficiais PT-BR (gi.yatta.moe)
export const EXTRA_CHARACTERS: GiCharacter[] = [
  {
    "slug": "kamisato-ayaka",
    "name": "Kamisato Ayaka",
    "epithet": "Garça da Geada",
    "rarity": 5,
    "element": "Cryo",
    "weapon": "Espada",
    "role": "DPS em Campo",
    "region": "Inazuma",
    "constellationName": "Grus Nivis",
    "stats": {
      "hp": 12858,
      "atk": 342,
      "def": 784,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Kamisato Ayaka (5★ Cryo · Espada) atua como dps em campo em composições de Inazuma, combinando aplicação Cryo com escalonamento de +38,4% Dano Crítico.",
    "about": "Filha do Clã Kamisato da Comissão Yashiro. Solene e elegante, bem como sábia e forte.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Kamisato Ayaka na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Arte Kamisato: Naname",
        "text": "Ataque Normal Realiza até 5 golpes rápidos. Ataque Carregado Consome certa quantidade de Stamina para liberar o vento contínuo da espada. Ataque Imersivo Mergulha do ar para atingir o chão abaixo, causando Dano aos inimigos ao longo do caminho e causando Dano..."
      },
      {
        "kind": "skill",
        "name": "Arte Kamisato: Hyouka",
        "text": "Invoca uma flor gélida que lança os inimigos próximos para o ar, causando Dano Cryo em uma AdE. \"As nuvens cobrem a noite iluminada pela lua. A saudade cai como uma névoa, enchendo a que está contida com o desejo de vaguear.\""
      },
      {
        "kind": "burst",
        "name": "Arte Kamisato: Senho",
        "text": "Corrida Alternada Ayaka consome Stamina para se esconder dentro de um rápido fluxo de granizo que se move à medida que ela se movimenta. Na forma Senho, ela se move em alta velocidade na água. Quando ela reaparece, os seguintes efeitos são produzidos: Libera..."
      },
      {
        "kind": "a1",
        "name": "Amatsutsumi Kunitsutsumi Chinshi",
        "text": "Depois de usar Arte Kamisato: Hyouka, os danos causados pelos Ataques Normais e Carregados da Kamisato Ayaka ganham um aumento de 30% durante 6s."
      },
      {
        "kind": "a4",
        "name": "Bênção de Kanten Senmyou",
        "text": "Quando a aplicação de Cryo no final da Arte Kamisato: Senho acerta um oponente, Kamisato Ayaka ganha os seguintes efeitos: ·Recupera 10 de Stamina ·Ganha 18% de Bônus de Dano Cryo por 10s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Kamisato Ayaka para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Arte Kamisato: Senho após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Sosai Sumizome Sakura",
        "Quando os Ataques Normal ou Carregado de Kamisato Ayaka infligem Dano Cryo aos inimigos, têm uma chance de 50% de diminuir a Recarga de Arte Kamisato: Hyouka em 0.3s. Esse efeito só pode ocorrer uma vez a cada 0.1s."
      ],
      [
        "C2 · Lâmina da Nevasca Seki no To",
        "Ao lançar Arte Kamisato: Soumetsu, lança 2 Portões Souken pequenos adicionais, cada uma causando 20% do Dano da tempestade."
      ],
      [
        "C3 · Flor Congelada Kamifubuki",
        "Aumenta o nível de Arte Kamisato: Soumetsu em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Eiki Ryuhan",
        "Inimigos atingidos pelo Granizo Seki no To de Arte Kamisato: Soumetsu terão sua DEF reduzido em 30% por 6s."
      ],
      [
        "C5 · Nuvem de Flores Irutsuki",
        "Aumenta o nível de Arte Kamisato: Hyouka em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Dança de Suigetsu",
        "Kamisato Ayaka ganha Usuhari Butou a cada 10s, aumentando o Dano causado pelo seu Ataque Carregado em 298%. Esse bônus será dissipado 0.5s após o Ataque Carregado de Ayaka atingir um inimigo, em que o Tempo de Recarga..."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "jean",
    "name": "Jean",
    "epithet": "Cavaleira de Dandelion",
    "rarity": 5,
    "element": "Anemo",
    "weapon": "Espada",
    "role": "Suporte / Buffer",
    "region": "Mondstadt",
    "constellationName": "Leo Menor",
    "stats": {
      "hp": 14695,
      "atk": 239,
      "def": 769,
      "ascension": "+22,1% Bônus de Cura"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Jean (5★ Anemo · Espada) atua como suporte / buffer em composições de Mondstadt, combinando aplicação Anemo com escalonamento de +22,1% Bônus de Cura.",
    "about": "A justa e rigorosa Cavaleira de Dandelion, a Grande Mestre Intendente dos Cavaleiros de Favonius em Mondstadt.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Jean na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Técnica de Favonius",
        "text": "Ataque Normal Realiza até 5 golpes rápidos. Ataque Carregado Consome certa quantidade de Stamina para lançar um inimigo ao ar usando o poder do vento. Inimigos lançados cairão lentamente ao chão. Ataque Imersivo Mergulha do ar para atingir o chão abaixo,..."
      },
      {
        "kind": "skill",
        "name": "Espada do Temporal",
        "text": "Canalizando o poder do vento sem forma em volta da sua espada, Jean libera uma miniatura de uma tempestade, lançando inimigos na direção em que ela mira, causando um Dano Anemo massivo. Manter pressionado Ao custo de um consumo constante de Stamina, Jean pode..."
      },
      {
        "kind": "burst",
        "name": "Brisa de Dandelion",
        "text": "Invocando a proteção do vento, Jean cria um Campo Dandelion rodopiante, lançando inimigos ao redor e causando Dano Anemo. Ao mesmo tempo, ela regenera instantaneamente uma grande quantidade de Vida para todos os membros da equipe. A Vida restaurada é baseada..."
      },
      {
        "kind": "a1",
        "name": "Companhia do Vento",
        "text": "Ao acertar Ataques Normais de Jean, possui 50% de chance de regenerar Vida equivalente a 15% do ATQ de Jean a todos os membros da equipe."
      },
      {
        "kind": "a4",
        "name": "Deixe o vento guiar.",
        "text": "Após usar a Brisa de Dandelion regenera 20% de Energia Elemental."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Jean para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Brisa de Dandelion após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Tempestade Espiral",
        "Aumenta a velocidade da sucção da Espada do Temporal após manter pressionado por mais de 1s e aumenta o dano causado em 40%."
      ],
      [
        "C2 · Égide do Povo",
        "Quando a Jean pega um Orbe/Partícula Elemental, todos os membros terão sua Veloc. Mov. e VEL de ATQ aumentados em 15% por 15s."
      ],
      [
        "C3 · Quando o Vento do Oeste Sopra",
        "Aumenta o nível da Brisa de Dandelion em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Terra dos Dandelions",
        "Dentro do Campo criado pela Brisa de Dandelion, todos os inimigos têm sua RES Anemo diminuída em 40%."
      ],
      [
        "C5 · Rajada Explosiva",
        "Aumenta o nível da Espada do Temporal em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Presa do Leão, Protetor de Mondstadt",
        "Dano recebido é reduzido em 35% dentro da Área criada por Brisa de Dandelion. Após sair do Campo de Dandelion, este efeito dura por 3 ataques ou 10 segundos."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +22,1% Bônus de Cura e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "lisa",
    "name": "Lisa",
    "epithet": "Bruxa das Rosas",
    "rarity": 4,
    "element": "Electro",
    "weapon": "Catalisador",
    "role": "Sub-DPS Fora de Campo",
    "region": "Mondstadt",
    "constellationName": "Tempus Fugit",
    "stats": {
      "hp": 9570,
      "atk": 232,
      "def": 573,
      "ascension": "+96 Proficiência Elemental"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Electro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Lisa (4★ Electro · Catalisador) atua como sub-dps fora de campo em composições de Mondstadt, combinando aplicação Electro com escalonamento de +96 Proficiência Elemental.",
    "about": "Preguiçosa, mas conhecida como bibliotecária dos Cavaleiros de Favonius, na verdade foi considerada pela Academia Sumeru como a graduada mais distinguida dos últimos dois séculos.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Lisa na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Toque do Relâmpago",
        "text": "Ataque Normal Realiza até 4 ataques de relâmpago que infligem Dano Electro. Ataque Carregado Consome uma certa quantidade de Stamina que inflige Dano Electro em uma AdE após um curto período de canalização. Ataque Imersivo Reunindo o poder do Electro, Lisa..."
      },
      {
        "kind": "skill",
        "name": "Arco Violeta",
        "text": "Canaliza o poder dos relâmpagos para se livrar de coisas incômodas. Pressionar Libera uma esfera relâmpago perseguidora. Ao acertar, inflige Dano Electro e aplica um acúmulo do efeito Condutor (máximo de 3 acúmulos) nos inimigos em uma pequena AdE Manter..."
      },
      {
        "kind": "burst",
        "name": "Rosa do Relâmpago",
        "text": "Evoca uma Rosa Elétrica que desfere poderosos relâmpagos, lançando inimigos próximos e infligindo Dano Electro. A Rosa Elétrica irá continuamente emitir raios que empurram os inimigos e infligem Dano Electro enquanto ela permanecer. Essa rosa é linda, mas..."
      },
      {
        "kind": "a1",
        "name": "Indução Pós-Choque",
        "text": "Ao ser atingida por Ataques Carregados aplica o estado de Condutividade de Arco Violeta aos inimigos."
      },
      {
        "kind": "a4",
        "name": "Campo de Eletricidade Estática",
        "text": "Inimigos acertados por Rosa do Relâmpago têm sua DEF diminuída em 15% por 10 segundos."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Lisa para aplicar Electro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Rosa do Relâmpago após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Electro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Circuito Infinito",
        "Lisa regenera 2 de Energia para cada oponente atingido ao manter o Arco Violeta pressionado. É possível regenerar um máximo de 10 de Energia desta maneira por vez."
      ],
      [
        "C2 · Campo Eletromagnético",
        "Mantendo pressionado o Arco Violeta possui os seguintes efeitos: Aumenta a DEF em 25% Aumenta a RES a interrupção de Lisa."
      ],
      [
        "C3 · Relâmpago Ressonante",
        "Aumenta o nível da Rosa do Relâmpago em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Erupção de Plasma",
        "Aumenta o número de raios lançados pela Rosa do Relâmpago entre 1 a 3."
      ],
      [
        "C5 · Eletrocutar",
        "Aumenta o nível do Arco Violeta em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Bruxa Pulsante",
        "Quando a Lisa entra em campo, ela aplica 3 cargas do estado de Condução do Arco Violeta nos inimigos ao redor. Este efeito pode ser ativado uma vez a cada 5s."
      ]
    ],
    "strengths": [
      "Aplicação Electro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +96 Proficiência Elemental e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "fischl",
        "why": "Bateria Electro fora de campo com altíssimo dano contínuo."
      },
      {
        "slug": "nahida",
        "why": "Mantém aura Dendro para reações constantes de Intensificar."
      }
    ]
  },
  {
    "slug": "barbara",
    "name": "Barbara",
    "epithet": "Ídolo Radiante",
    "rarity": 4,
    "element": "Hydro",
    "weapon": "Catalisador",
    "role": "Suporte / Buffer",
    "region": "Mondstadt",
    "constellationName": "Cratera",
    "stats": {
      "hp": 9787,
      "atk": 159,
      "def": 669,
      "ascension": "+24,0% Vida"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Hydro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Barbara (4★ Hydro · Catalisador) atua como suporte / buffer em composições de Mondstadt, combinando aplicação Hydro com escalonamento de +24,0% Vida.",
    "about": "Todos os habitantes de Mondstadt adoram a Barbara. Contudo, ela viu a palavra \"ídolo\" pela primeira vez em uma revista.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Barbara na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Suspiro da Água",
        "text": "Ataque Normal Realiza até 4 ataques com esguichos de água que infligem Dano Hydro. Ataque Carregado Consome uma certa quantidade de Stamina para infligir Dano Hydro em uma AdE após um curto período de canalização. Ataque Imersivo Reunindo o poder do Hydro,..."
      },
      {
        "kind": "skill",
        "name": "Que Comece o Espetáculo ♪",
        "text": "Invoca gotículas de água que se assemelham a notas musicais que formam um Círculo Melódico, causando Dano Hydro aos oponentes próximos e aplicando o estado Molhado a eles. Círculo Melódico Ao acertar, os ataques normais da Barbara curam seus próprios membros..."
      },
      {
        "kind": "burst",
        "name": "Milagre Brilhante ♪",
        "text": "Cura todas as forças aliadas e seu próprio personagem em uma grande quantidade de Vida que aumenta com a Vida Máxima de Barbara. O desejo de Barbara de curar fortalece sua vontade de lutar e cantar."
      },
      {
        "kind": "a1",
        "name": "Temporada Gloriosa",
        "text": "O Consumo de Stamina dos personagens dentro do loop da melodia de Que Comece o Espetáculo ♪ é reduzido em 12%."
      },
      {
        "kind": "a4",
        "name": "Encore",
        "text": "Quando seu próprio personagem ganha um Orbe/Partícula Elemental, a duração do Loop da Melodia do Que Comece o Espetáculo ♪ é estendido em 1s. A extensão máxima é de 5s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Barbara para aplicar Hydro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Milagre Brilhante ♪ após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Hydro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Balada Alegre",
        "Barbara regenera 1 de Energia a cada 10s."
      ],
      [
        "C2 · Explosão de Vitalidade",
        "Diminui a Recarga do Que Comece o Espetáculo ♪ em 15%. Durante esta habilidade, o seu próprio personagem atual ganha 15% de Dano Hydro adicional."
      ],
      [
        "C3 · Estrela de Amanhã",
        "Aumenta o nível do Milagre Brilhante ♪ em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · A Atenção é o Meu Poder",
        "Sempre que os Ataques Carregados da Barbara acertarem um inimigo ela regenera 1 de Energia. É possível regenerar um máximo de 5 de Energia desta maneira por vez."
      ],
      [
        "C5 · Vínculo de Inocência",
        "Aumenta o nível do Que Comece o Espetáculo♪ em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Dedicando Tudo para Você",
        "Quando a Barbara não estiver no campo de batalha e o próprio personagem da equipe for abatido: Revive automaticamente este personagem. Regenera totalmente a Vida deste personagem até 100%. Este efeito pode ser ativado..."
      ]
    ],
    "strengths": [
      "Aplicação Hydro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Vida e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Amplifica todo o dano da equipe em até +75% e ativa Ressonância Hydro."
      },
      {
        "slug": "kazuha",
        "why": "Agrupa inimigos e corta -40% RES Hydro com Sombra Verde."
      }
    ]
  },
  {
    "slug": "kaeya",
    "name": "Kaeya",
    "epithet": "Espadachim do Vento Congelante",
    "rarity": 4,
    "element": "Cryo",
    "weapon": "Espada",
    "role": "Suporte / Buffer",
    "region": "Mondstadt",
    "constellationName": "Pavo Ocellus",
    "stats": {
      "hp": 11636,
      "atk": 223,
      "def": 792,
      "ascension": "+26,7% Recarga de Energia"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Kaeya (4★ Cryo · Espada) atua como suporte / buffer em composições de Mondstadt, combinando aplicação Cryo com escalonamento de +26,7% Recarga de Energia.",
    "about": "Um espadachim dos Cavaleiros de Favonius com uma aparência única.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Kaeya na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lâmina Cerimonial",
        "text": "Ataque Normal Realiza até 5 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir 2 golpes rápidos com a espada. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo do caminho e..."
      },
      {
        "kind": "skill",
        "name": "Mordida Congelante",
        "text": "Lança uma explosão gélida, infligindo Dano Cryo aos inimigos em frente ao Kaeya. Kaeya parece afável, mas sua natureza é a do gelo inflexível."
      },
      {
        "kind": "burst",
        "name": "Valsa Glacial",
        "text": "Coalescendo a geada no ar, Kaeya invoca 3 pontas de gelo que giram em torno dele. Esses pingentes seguirão o personagem e causarão Dano Cryo aos inimigos em seu caminho enquanto eles persistirem. Um sorriso encantador, palavras gentis e a geada implacável que..."
      },
      {
        "kind": "a1",
        "name": "Espada do Sangue Frio",
        "text": "Cada golpe com Mordida Congelante regenera a Vida de Kaeya equivalente a 15% do seu ATQ."
      },
      {
        "kind": "a4",
        "name": "Coração Glacial",
        "text": "Os inimigos Congelados pela Mordida Congelante irão dropar Partículas Elementais adicionais. A Mordida Congelante pode produzir no máximo 2 Partículas Elementais por uso."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Kaeya para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Valsa Glacial após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Sangue Excelente",
        "A Taxa Crítica do Ataque Normal e Ataque Carregado de Kaeya contra os inimigos afetados por Cryo aumentam em 15%."
      ],
      [
        "C2 · Apresentação Eterna",
        "Cada Valsa Glacial que derrotar um inimigo aumenta sua duração em 2.5s por 15s."
      ],
      [
        "C3 · Dança do Gelo",
        "Aumenta o nível do Mordida Congelante em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Beijo Congelante",
        "Ativa automaticamente quando a Vida de Kaeya cai para menos de 20%. Cria um escudo que absorve Dano igual a 30% da Vida Máxima de Kaeya. Dura 20 segundos. Esse escudo absorve 250% do Dano Cryo mais eficientemente. Pode..."
      ],
      [
        "C5 · Abraço Congelante",
        "Aumenta o nível do Valsa Glacial em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Redemoinho Glacial",
        "A Valsa Glacial irá gerar 1 Ponta de Gelo adicional, e irá retornar 15 de Energia quando lançada."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +26,7% Recarga de Energia e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "diluc",
    "name": "Diluc",
    "epithet": "O Lado Negro do Alvorecer",
    "rarity": 5,
    "element": "Pyro",
    "weapon": "Espadão",
    "role": "DPS em Campo",
    "region": "Mondstadt",
    "constellationName": "Noctua",
    "stats": {
      "hp": 12981,
      "atk": 335,
      "def": 784,
      "ascension": "+19,2% Taxa Crítica"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Pyro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Diluc (5★ Pyro · Espadão) atua como dps em campo em composições de Mondstadt, combinando aplicação Pyro com escalonamento de +19,2% Taxa Crítica.",
    "about": "O magnata do império de vinhedos em Mondstadt, inigualável em todos os sentidos.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Diluc na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Espada Temperada",
        "text": "Ataque Normal Realiza até 4 golpes consecutivos. Ataque Carregado Drena Stamina ao longo do tempo para realizar cortes contínuos. Ao final da sequência, realiza um corte ainda mais poderoso. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando..."
      },
      {
        "kind": "skill",
        "name": "Investida Ardente",
        "text": "Realiza um corte para frente que causa Dano Pyro. Esta habilidade pode ser usada 3x consecutivamente. Entra em Recarga se não for lançada novamente em um curto período de tempo. Os cortes representam os valores de Diluc: um pela justiça, um pela coragem e..."
      },
      {
        "kind": "burst",
        "name": "Alvorecer",
        "text": "Lança chamas intensas nos inimigos ao redor, causando Dano Pyro. As chamas então convergem na arma, invocando uma Fênix que voa para frente e causa Dano Pyro massivo em todos os inimigos no seu caminho. A Fênix explode após alcançar seu destino, causando um..."
      },
      {
        "kind": "a1",
        "name": "Implacável",
        "text": "O Consumo de Stamina do Ataque Carregado de Diluc será diminuído em 50%, e sua duração será aumentada em 3 segundos."
      },
      {
        "kind": "a4",
        "name": "Bênção de Phoenix",
        "text": "O Encantamento Pyro obtido pelo Alvorecer dura por 4 segundos a mais. Adicionalmente, Diluc ganha 20% de Bônus de Dano Pyro ao longo da duração deste efeito."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Diluc para aplicar Pyro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Alvorecer após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Pyro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Convicção",
        "Diluc causa 15% a mais de Dano aos inimigos com Vida superior a 50%."
      ],
      [
        "C2 · Brasas Ardentes",
        "Quando Diluc recebe Dano, seu ATQ aumenta 10%, e a sua VEL de ATQ aumenta em 5% por 10s. Este efeito pode ser ativado até 3 vezes e pode ocorrer apenas uma vez a cada 1.5s."
      ],
      [
        "C3 · Aço e Fogo",
        "Aumenta o nível da Investida Ardente em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Chamas Fluidas",
        "Lançar Investida Ardente de forma cadenciada aumenta drasticamente o dano causado. Dentro de 2 segundos de uso da Investida Ardente, lançar a próxima Investida Ardente em um combo infligirá 40% de Dano adicional. Esse..."
      ],
      [
        "C5 · Fênix, Prenúncio do Alvorecer",
        "Aumenta o nível do Alvorecer em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Espada Flamejante, Nemesis das Trevas",
        "Após lançar a Investida Ardente, os próximos 2 Ataques Normais dentro de 6s terão seus Dano e VEL de ATQ aumentados em 30%. Além disso, a Investida Ardente não interromperá o combo do Ataque Normal."
      ]
    ],
    "strengths": [
      "Aplicação Pyro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +19,2% Taxa Crítica e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "bennett",
        "why": "Fornece +1.000+ ATQ Plano, cura e Ressonância Pyro (+25% ATQ)."
      },
      {
        "slug": "citlali",
        "why": "Habilita Fusão com escudo e redução de Resistência Pyro."
      }
    ]
  },
  {
    "slug": "razor",
    "name": "Razor",
    "epithet": "Lobo Jovem",
    "rarity": 4,
    "element": "Electro",
    "weapon": "Espadão",
    "role": "DPS em Campo",
    "region": "Mondstadt",
    "constellationName": "Lupus Minor",
    "stats": {
      "hp": 11962,
      "atk": 234,
      "def": 751,
      "ascension": "+24,0% Bônus de Dano Físico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Electro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Razor (4★ Electro · Espadão) atua como dps em campo em composições de Mondstadt, combinando aplicação Electro com escalonamento de +24,0% Bônus de Dano Físico.",
    "about": "Um garoto que vive entre os lobos no Reino dos Lobos em Mondstadt, longe da civilização. É ágil como um relâmpago.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Razor na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Presa de Aço",
        "text": "Ataque Normal Realiza até 4 golpes consecutivos. Ataque Carregado Drena Stamina ao longo do tempo para realizar um ataque giratório contínuo contra todos os inimigos próximos. Ao final da sequência, realiza um corte poderoso. Ataque Imersivo Mergulha em pleno..."
      },
      {
        "kind": "skill",
        "name": "Garra e Trovão",
        "text": "Caça sua presa usando as técnicas ensinadas para ele por seu mestre e seu Lupical. Pressionar Balança suas Garras de Lobo do Trovão, causando Dano Electro nos inimigos em frente do Razor. Ao atacar um inimigo, Razor ganha um Selo Electro que aumenta sua taxa..."
      },
      {
        "kind": "burst",
        "name": "Dente de Relâmpago",
        "text": "Evoca o Lobo Interior que causa Dano Electro a todos os inimigos ao redor. Isso remove todos os Selos Electro do Razor, que serão convertidos em energia elemental para ele. O Lobo Interior irá lutar ao lado de Razor durante o período de duração da habilidade...."
      },
      {
        "kind": "a1",
        "name": "Despertamento",
        "text": "Diminui a Recarga da Garra e Trovão em 18%. Usar Dente de Relâmpago redefine a Recarga da Garra e Trovão."
      },
      {
        "kind": "a4",
        "name": "Fome",
        "text": "Quando a Energia de Razor está abaixo de 50%, aumenta a Recarga de Energia em 30%."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Razor para aplicar Electro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Dente de Relâmpago após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Electro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Natureza do Lobo",
        "Ao obter um Orbe Elemental ou Partícula Elemental, aumenta o Dano de Razor em 10% por 8s."
      ],
      [
        "C2 · Supressão",
        "Aumenta a Taxa Crítica contra inimigos com menos de 30% de Vida em 10%."
      ],
      [
        "C3 · Espírito Animal",
        "Aumenta o nível do Dente de Relâmpago em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Mordida",
        "Ao pressionar para lançar a Garra e Trovão, diminui a DEF dos inimigos acertados em 15% por 7s."
      ],
      [
        "C5 · Garras Afiadas",
        "Aumenta o nível da Garra e Trovão em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Lupus Fulguris",
        "A cada 10s, a espada de Razor recarrega, fazendo com que o próximo Ataque Normal libere um relâmpago que causa 100% de Dano Electro do ATQ de Razor. Quando Razor não estiver usando o Dente de Relâmpago, um golpe de..."
      ]
    ],
    "strengths": [
      "Aplicação Electro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Bônus de Dano Físico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "fischl",
        "why": "Bateria Electro fora de campo com altíssimo dano contínuo."
      },
      {
        "slug": "nahida",
        "why": "Mantém aura Dendro para reações constantes de Intensificar."
      }
    ]
  },
  {
    "slug": "amber",
    "name": "Amber",
    "epithet": "Campeã Voadora",
    "rarity": 4,
    "element": "Pyro",
    "weapon": "Arco",
    "role": "Sub-DPS Fora de Campo",
    "region": "Mondstadt",
    "constellationName": "Lepus",
    "stats": {
      "hp": 9461,
      "atk": 223,
      "def": 601,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Pyro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Amber (4★ Pyro · Arco) atua como sub-dps fora de campo em composições de Mondstadt, combinando aplicação Pyro com escalonamento de +24,0% ATQ.",
    "about": "Sempre energética e cheia de vida, a Amber é a melhor, mas também a última Aventureira dos Cavaleiros de Favonius.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Amber na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Pontaria",
        "text": "Ataque Normal Realiza até 5 tiros consecutivos com um arco. Ataque Carregado Dispara um Tiro com Mira mais preciso e com Dano aumentado. Ao mirar, chamas irão se acumular na ponta da flecha. Uma flecha em chamas completamente carregada inflige Dano Pyro...."
      },
      {
        "kind": "skill",
        "name": "Marionete Explosiva",
        "text": "O sempre tão confiável Barão Coelho sobe ao palco. Barão Coelho Continuamente provoca o inimigo, atraindo seus golpes. A vida do Barão Coelho aumenta com a Vida máxima de Amber. Quando destruído ou quando o tempo expirar, Barão Coelho explode, infligindo Dano..."
      },
      {
        "kind": "burst",
        "name": "Chuva Ardente",
        "text": "Dispara uma chuva de flechas, causando Dano em uma AdE Pyro contínuo. A paixão de Amber arde como o fogo."
      },
      {
        "kind": "a1",
        "name": "Ninguém consegue fugir do meu campo de visão!",
        "text": "Aumenta a Taxa Crítica da Chuva Ardente em 10% e expande a AdE em 30%."
      },
      {
        "kind": "a4",
        "name": "Disparo Preciso",
        "text": "Disparos com Mira em pontos fracos aumentam o ATQ em 15% por 10s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Amber para aplicar Pyro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Chuva Ardente após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Pyro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Uma Flecha para Todos Governar",
        "Dispara 2 flechas a cada Disparo com Mira. A segunda flecha causa 20% do Dano da primeira flecha."
      ],
      [
        "C2 · Coelho Ativado",
        "Barão Coelho, novo e melhorado! Atingir o pé do Barão Coelho com um Tiro com Mira completamente carregado irá manualmente detoná-lo. Explosões feitas de maneira manual causam 200% de Dano adicional."
      ],
      [
        "C3 · Isso, Queima!",
        "Aumenta o nível da Chuva Ardente em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Não É Uma Boneca Qualquer...",
        "Diminui o Tempo de Recarga da Marionete Explosiva em 20% e adiciona 1 carga adicional."
      ],
      [
        "C5 · É o Barão Coelho!",
        "Aumenta o nível da Marionete Explosiva em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Fogo Vivo",
        "A Chuva Ardente aumenta a Veloc. Mov. da equipe toda em 15% e o ATQ em 15% por 10s."
      ]
    ],
    "strengths": [
      "Aplicação Pyro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "bennett",
        "why": "Fornece +1.000+ ATQ Plano, cura e Ressonância Pyro (+25% ATQ)."
      },
      {
        "slug": "citlali",
        "why": "Habilita Fusão com escudo e redução de Resistência Pyro."
      }
    ]
  },
  {
    "slug": "venti",
    "name": "Venti",
    "epithet": "Bardo Itinerante",
    "rarity": 5,
    "element": "Anemo",
    "weapon": "Arco",
    "role": "Suporte / Buffer",
    "region": "Mondstadt",
    "constellationName": "Carmen Dei",
    "stats": {
      "hp": 10531,
      "atk": 263,
      "def": 669,
      "ascension": "+32,0% Recarga de Energia"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Venti (5★ Anemo · Arco) atua como suporte / buffer em composições de Mondstadt, combinando aplicação Anemo com escalonamento de +32,0% Recarga de Energia.",
    "about": "Um dos muitos bardos de Mondstadt que vagueia livremente pelas ruas e becos da cidade.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Venti na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Tiro com Arco Divino",
        "text": "Ataque Normal Realiza até 6 tiros consecutivos com o arco. Ataque Carregado Realiza um Tiro com Mira mais preciso com Dano aumentado. Enquanto estiver mirando, ventos favoráveis irão se acumular na ponta da flecha. Uma flecha completamente carregada com o..."
      },
      {
        "kind": "skill",
        "name": "Sonata Celestial",
        "text": "Ó vento no qual voam todos os hinos e canções pelo ar, leve estes peregrinos terrestres aos céus! Pressionar Evoca um Domínio dos Ventos na localização do inimigo, causando Dano Anemo em uma AdE e lançando inimigos pelo ar. Manter pressionado Evoca um Domínio..."
      },
      {
        "kind": "burst",
        "name": "Grande Ode do Vento",
        "text": "Dispara uma flecha energizada com vento, criando um grande Olho da Tempestade que suga inimigos, causando Dano Anemo contínuo. Absorção Elemental Se o Olho da Tempestade entrar em contato com os elementos Hydro/Pyro/Cryo/Electro, causará Dano elemental..."
      },
      {
        "kind": "a1",
        "name": "Abrace os Ventos",
        "text": "Ao manter pressionado a Sonata Celestial cria uma corrente de vento que dura por 20s."
      },
      {
        "kind": "a4",
        "name": "Olho da Tempestade",
        "text": "Regenera 15 de Energia para Venti após o efeito do Grande Ode do Vento terminar. Se ocorrer uma Absorção Elemental, também irá restaurar 15 de Energia a todos os personagens da equipe do elemento correspondente."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Venti para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Grande Ode do Vento após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Vento Dividido",
        "Dispara 2 flechas adicionais por cada Disparo com Mira, cada flecha causa 33% do Dano original da flecha."
      ],
      [
        "C2 · Brisa da Reminiscência",
        "Sonata Celestial diminui a RES Anemo e RES Física do inimigo em 12% por 10s. Os inimigos lançados pela Sonata Celestial sofrem uma penalidade adicional de RES Anemo de 12% e RES física quando estiverem no ar."
      ],
      [
        "C3 · Ode aos Ventos Milenares",
        "Aumenta o nível do Grande Ode do Vento em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Furacão da Liberdade",
        "Quando Venti obtém um Orbe ou uma Partícula Elemental, ele recebe 25% de Dano Anemo Bônus por 10s."
      ],
      [
        "C5 · Concerto Celestial",
        "Aumenta o nível da Sonata Celestial em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Tempestade do Desafio",
        "Alvos que levarem Dano da Grande Ode do Vento terão sua RES Anemo reduzida em 20%. Se uma Absorção Elemental ocorrer, então sua RES ao Elemento correspondente também é reduzida em 20%."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +32,0% Recarga de Energia e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "beidou",
    "name": "Beidou",
    "epithet": "Rainha do Mar Sem Coroa",
    "rarity": 4,
    "element": "Electro",
    "weapon": "Espadão",
    "role": "DPS em Campo",
    "region": "Liyue",
    "constellationName": "Victor Mare",
    "stats": {
      "hp": 13050,
      "atk": 225,
      "def": 648,
      "ascension": "+24,0% Bônus de Dano Electro"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Electro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Beidou (4★ Electro · Espadão) atua como dps em campo em composições de Liyue, combinando aplicação Electro com escalonamento de +24,0% Bônus de Dano Electro.",
    "about": "Líder da frota armada Crux. Ela é uma chefe sem limites e franca.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Beidou na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Conquista do Oceano",
        "text": "Ataque Normal Realiza até 5 golpes consecutivos. Ataque Carregado Drena Stamina ao longo do tempo para realizar cortes contínuos. Ao final da sequência, realiza um corte ainda mais poderoso. Ataque Imersivo Mergulha em pleno ar para golpear o chão,..."
      },
      {
        "kind": "skill",
        "name": "Invocadora da Maré",
        "text": "Nada com que se deva preocupar. Se alguém levantar uma mão contra ela ou contra os seus homens, ela se vingará dez vezes mais com espada e trovão. Pressionar Acumulando o poder dos raios, Beidou balança sua lâmina para frente ferozmente, causando Dano..."
      },
      {
        "kind": "burst",
        "name": "Quebrador de Tempestades",
        "text": "Relembrando seu abate da grande fera Haishan, Beidou clama pela força monstruosa e relâmpagos para criar um Escudo do Trovão ao seu redor, infligindo Dano Electro aos inimigos próximos. Escudo do Trovão Quando Ataques Normais e Carregados atingem, eles criam..."
      },
      {
        "kind": "a1",
        "name": "Retribuição",
        "text": "Ao atacar com Invocadora da Maré no exato momento em que o personagem é atingido, concede o bônus de Dano máximo."
      },
      {
        "kind": "a4",
        "name": "Tormenta Elétrica",
        "text": "Obtém os seguintes efeitos por 10s após lançar a Invocadora da Maré com seu bônus máximo de Dano: O Dano causado pelos Ataques Normais e Carregados aumenta em 15%. A Vel. de Ataque dos Ataques Normais ou Carregados é aumentada em 15%. Reduz grandemente o..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Beidou para aplicar Electro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Quebrador de Tempestades após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Electro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Flagelo da Fera do Mar",
        "Quando o Quebrador de Tempestades é usado: Cria um escudo que absorve até 16% de Dano baseado na Vida Máxima de Beidou por 15 segundos. Esse escudo absorve 250% do Dano Electro mais eficientemente."
      ],
      [
        "C2 · Sobre o Mar Turbulento, o Trovão Surge",
        "O Arco Relâmpago do Quebrador de Tempestades pode rebater em 2 alvos adicionais."
      ],
      [
        "C3 · Invocadora da Tempestade",
        "Aumenta o nível da Invocadora da Maré em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Vingança Impressionante",
        "Após ser atacada, os Ataques Normais de Beidou ganham 20% de Dano Electro adicional por 10s."
      ],
      [
        "C5 · Caminhante da Maré Carmesim",
        "Aumenta o nível do Quebrador de Tempestades em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Destruição do Mal",
        "Ao longo da duração do Quebrador de Tempestades, a RES Electro dos inimigos próximos é diminuída em 15%."
      ]
    ],
    "strengths": [
      "Aplicação Electro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Bônus de Dano Electro e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "fischl",
        "why": "Bateria Electro fora de campo com altíssimo dano contínuo."
      },
      {
        "slug": "nahida",
        "why": "Mantém aura Dendro para reações constantes de Intensificar."
      }
    ]
  },
  {
    "slug": "xiao",
    "name": "Xiao",
    "epithet": "Guardião Yaksha",
    "rarity": 5,
    "element": "Anemo",
    "weapon": "Lança",
    "role": "DPS em Campo",
    "region": "Liyue",
    "constellationName": "Alatus Nemeseos",
    "stats": {
      "hp": 12736,
      "atk": 349,
      "def": 799,
      "ascension": "+19,2% Taxa Crítica"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Xiao (5★ Anemo · Lança) atua como dps em campo em composições de Liyue, combinando aplicação Anemo com escalonamento de +19,2% Taxa Crítica.",
    "about": "Um Yaksha, um ser imortal que protege Liyue. Também chamado de \"Conquistador de Demônios\" ou \"Guardião Yaksha\".",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Xiao na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Impulso do Redemoinho",
        "text": "Ataque Normal Realiza até 6 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir um golpe com pulo. Ataque Imersivo Se lança em pleno ar para golpear o chão, causando dano aos inimigos ao longo do caminho e infligindo Dano em..."
      },
      {
        "kind": "skill",
        "name": "Vento Lemniscático",
        "text": "Xiao avança, causando Dano Anemo aos inimigos em seu caminho. Pode ser usado no meio do ar. Inicia com 2 cargas. Segundo as lendas de outra terra, o mundo será um dia esmagado por duas grandes rodas de vento. O domínio de Xiao sobre as lanças é transcendente,..."
      },
      {
        "kind": "burst",
        "name": "Dança Nuo da Conquista do Mal",
        "text": "Xiao veste a Máscara Yaksha, que há milênios, pôs deuses e demônios a tremer. Máscara Yaksha ·Aumenta consideravelmente a capacidade de salto de Xiao. ·Aumenta a AdE de seu Ataque e aumenta seu Dano. ·Converte o Dano do seu Ataque em Dano Anemo, que não pode..."
      },
      {
        "kind": "a1",
        "name": "Conquistador do Mal - Domador de Demônios",
        "text": "Enquanto estiver sob efeito da Dança Nuo da Conquista do Mal, todos os Danos causado por Xiao aumentam em 5%. O Dano aumenta por mais 5% a cada 3 segundos em que a habilidade persistir. O Bônus máximo de Dano é de 25%."
      },
      {
        "kind": "a4",
        "name": "Dissolução de Eon - Queda do Céu",
        "text": "Ao liberar Vento Lemniscático, aumenta o Dano dos próximos usos em 15% por 7s. O efeito dura 7s e pode ser acumulado até 3 vezes. Ganhar um novo acúmulo atualiza a duração do efeito."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Xiao para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Dança Nuo da Conquista do Mal após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Dissolução de Eon - Destruidor de Mundos",
        "Aumenta a carga do Vento Lemniscático em 1."
      ],
      [
        "C2 · Aniquilação de Eon - Flor de Kaleidos",
        "Quando Xiao estiver na equipe, mas não em campo, a Recarga da Energia de Xiao é aumentada em 25%."
      ],
      [
        "C3 · Conquistador do Mal · Deidade da Ira",
        "Aumenta o nível do Vento Lemniscático em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Transcensão - Extinção do Sofrimento",
        "Quando a Vida de Xiao for menor que 50%, ele ganha 100% de Bônus de DEF."
      ],
      [
        "C5 · Evolução de Eon - Origem da Ignorância",
        "Aumenta o nível da Dança Nuo da Conquista do Mal em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Conquistador do Mal - Guardião Yaksha",
        "Enquanto sob o efeito da Dança Nuo da Conquista do Mal, acertar pelo menos 2 inimigos com o ataque imersivo de Xiao irá imediatamente conceder a ele 1 carga de Vento Lemniscático, e durante o próximo 1 segundo, ele..."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +19,2% Taxa Crítica e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "ningguang",
    "name": "Ningguang",
    "epithet": "Estrela em Eclipse",
    "rarity": 4,
    "element": "Geo",
    "weapon": "Catalisador",
    "role": "DPS em Campo",
    "region": "Liyue",
    "constellationName": "Opus Aequilibrium",
    "stats": {
      "hp": 9787,
      "atk": 212,
      "def": 573,
      "ascension": "+24,0% Bônus de Dano Geo"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Geo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Ningguang (4★ Geo · Catalisador) atua como dps em campo em composições de Liyue, combinando aplicação Geo com escalonamento de +24,0% Bônus de Dano Geo.",
    "about": "\"Tianquan\" dos \"Qixing de Liyue\". Sua fortuna é insuperável em todo Teyvat.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Ningguang na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Dispersão Espumante",
        "text": "Ataque Normal Dispara gemas que causam Dano Geo. Ao acertar, concede a Ningguang 1 Jade de Estrela. Ataque Carregado Consome uma certa quantidade de Stamina para disparar uma gema gigante que causa Dano Geo. Se Ningguang possui Jades Estelares, ao liberar um..."
      },
      {
        "kind": "skill",
        "name": "Tela de Jade",
        "text": "Ningguang cria uma Tela de Jade a partir do ouro, obsidiana e sua grande opulência, infligindo Dano Geo em uma AdE. Tela de Jade Bloqueia projéteis inimigos. Resistência aumenta com base na Vida Máxima de Ningguang. Tela de Jade é considerada uma Construção..."
      },
      {
        "kind": "burst",
        "name": "Quebrador de Estrelas",
        "text": "Recolhendo um grande número de gemas, Ningguang espalha todas de uma vez, enviando projéteis perseguidores em seus inimigos que causam Dano Geo massivo. Se o Quebrador de Estrelas é lançado enquanto a Tela de Jade está próxima, a Tela de Jade irá disparar..."
      },
      {
        "kind": "a1",
        "name": "Plano B",
        "text": "Quando Ningguang estiver em posse das Jades Estelares, seu Ataque Carregado não consome Stamina."
      },
      {
        "kind": "a4",
        "name": "Reserva Estratégica",
        "text": "Um personagem que passa pela Tela de Jade ganhará 12% de Bônus de Dano GEO por 10s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Ningguang para aplicar Geo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Quebrador de Estrelas após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Geo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sussurro Noturno na Floresta Ecoante",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Pergaminho do Herói da Cidade de Cinzas",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Fragmentos Perfurantes",
        "Ao acertar um Ataque Normal, causará Dano de AdE."
      ],
      [
        "C2 · Efeito de Choque",
        "Quando a Tela de Jade for quebrada, o tempo de recarga é redefinido. Este efeito pode ser ativado uma vez a cada 6s."
      ],
      [
        "C3 · Majestosa seja a Formação das Estrelas",
        "Aumenta o nível do Quebrador de Estrelas em 3. O nível máximo da elevação é 15."
      ],
      [
        "C4 · Requintado seja o Jade, brilhando por todo lado",
        "A Tela de Jade aumenta a RES Elemental dos personagens próximos em 10%."
      ],
      [
        "C5 · Invencível seja a Tela de Jade",
        "Aumenta o nível da Tela de Jade em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Grandiosas sejam as Sete Estrelas",
        "Quando o Quebrador de Estrelas for usado, Ningguang ganha 7 Jades Estelares."
      ]
    ],
    "strengths": [
      "Aplicação Geo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Bônus de Dano Geo e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "xilonen",
        "why": "Reduz -36% RES Geo/Elemental, cura e ativa Ressonância Geo."
      },
      {
        "slug": "bennett",
        "why": "Entrega ATQ Plano elevado para habilidades e golpes críticos."
      }
    ]
  },
  {
    "slug": "klee",
    "name": "Klee",
    "epithet": "Sol Fugitivo",
    "rarity": 5,
    "element": "Pyro",
    "weapon": "Catalisador",
    "role": "DPS em Campo",
    "region": "Mondstadt",
    "constellationName": "Trifolium",
    "stats": {
      "hp": 10287,
      "atk": 311,
      "def": 615,
      "ascension": "+28,8% Bônus de Dano Pyro"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Pyro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Klee (5★ Pyro · Catalisador) atua como dps em campo em composições de Mondstadt, combinando aplicação Pyro com escalonamento de +28,8% Bônus de Dano Pyro.",
    "about": "Uma visitante frequente da sala de confinamento dos Cavaleiros de Favonius, também conhecida como \"Sol Fugitivo\".",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Klee na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Kaboom!",
        "text": "Ataque normal Atira coisas que fazem boom quando acertam coisas! Realiza até 3 ataques explosivos, infligindo Dano Pyro em uma AdE. Ataque Carregado Consome uma certa quantidade de Stamina que inflige Dano Pyro em uma AdE em inimigos após um curto tempo de..."
      },
      {
        "kind": "skill",
        "name": "Bomba Saltitante",
        "text": "A Bomba Saltitante é uma explosão de diversão! Quando lançada, Bomba Saltitante quica três vezes, incendiando e infligindo Dano Pyro em uma AdE a cada salto. No terceiro salto, a bomba se divide em várias minas. As minas irão explodir ao entrar em contato com..."
      },
      {
        "kind": "burst",
        "name": "Faíscas Explosivas",
        "text": "Delícia Ardente de Klee! Ao longo da duração dessa habilidade, evoca continuamente os ataques de Faíscas Explosivas para atacar inimigos próximos, infligindo Dano Pyro em uma AdE. Todos os cavaleiros acreditam que Klee deve ser uma estrela da sorte, tendo..."
      },
      {
        "kind": "a1",
        "name": "Presente Explosivo",
        "text": "Quando a Bomba Saltitante e os Ataques Normais causam Dano, Klee possui 50% de chance de obter um Lampejo Explosivo. O Lampejo Explosivo será consumido pelo próximo Ataque Carregado sem consumo de Stamina e causa 50% de Dano adicional."
      },
      {
        "kind": "a4",
        "name": "Faíscas Ilimitadas",
        "text": "Quando o Ataque Carregado de Klee resultar em um Crítico, todos os membros da equipe ganham 2 pontos de Energia Elemental."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Klee para aplicar Pyro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Faíscas Explosivas após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Pyro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Explosão em Cadeia",
        "Ataques e Habilidades possuem certa chance de invocar faíscas que bombardeiam o inimigo, causando Dano igual a 120% das Faíscas Explosivas."
      ],
      [
        "C2 · Fragmentos Explosivos",
        "Ao ser atingido pelas minas da Bomba Saltitante, diminui a DEF do inimigo em 23% por 10s."
      ],
      [
        "C3 · Coquetel Especial de Klee",
        "Aumenta o nível da Bomba Saltitante em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Kaboom!",
        "Se Klee deixa o campo de batalha durante as Faíscas Explosivas, a sua partida ativa uma explosão que causa 555% do seu ATQ como Dano Pyro em uma AdE."
      ],
      [
        "C5 · Estrela dos Bombardeios",
        "Aumenta o nível das Faíscas Explosivas em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Fogo Aberto",
        "Enquanto sob o efeito de Faíscas Explosivas, Klee regenera 3 de Energia para todos os membros da equipe (exceto Klee) a cada 3s. Quando Faíscas Explosivas for usado, todos os membros do grupo ganharão 10% de Bônus de..."
      ]
    ],
    "strengths": [
      "Aplicação Pyro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% Bônus de Dano Pyro e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "bennett",
        "why": "Fornece +1.000+ ATQ Plano, cura e Ressonância Pyro (+25% ATQ)."
      },
      {
        "slug": "citlali",
        "why": "Habilita Fusão com escudo e redução de Resistência Pyro."
      }
    ]
  },
  {
    "slug": "tartaglia",
    "name": "Tartaglia",
    "epithet": "Childe",
    "rarity": 5,
    "element": "Hydro",
    "weapon": "Arco",
    "role": "DPS em Campo",
    "region": "Snezhnaya",
    "constellationName": "Monoceros Caeli",
    "stats": {
      "hp": 13103,
      "atk": 301,
      "def": 815,
      "ascension": "+28,8% Bônus de Dano Hydro"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Hydro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Tartaglia (5★ Hydro · Arco) atua como dps em campo em composições de Snezhnaya, combinando aplicação Hydro com escalonamento de +28,8% Bônus de Dano Hydro.",
    "about": "O N.° 11 dos Mensageiros dos Fatui, também conhecido como \"Childe\". O seu nome é bastante temido nos campos de batalha.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Tartaglia na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Intercepção de Chuva",
        "text": "Ataque Normal Realiza até 6 disparos consecutivos com o arco. Ataque Carregado Realiza um Disparo com Mira com dano aumentado. Na hora do Disparo com Mira, o Elemento Hydro pode se acumular na flecha. Uma flecha totalmente carregada que acertar o inimigo..."
      },
      {
        "kind": "skill",
        "name": "Legado do Mal - Ondas de Fúria",
        "text": "Lança armas feitas de água, causando Dano Hydro nos inimigos ao redor e entra na Posição Corpo a Corpo. Nessa posição, os ataques Normais e Carregados de Tartaglia são convertidos para Dano Hydro que não podem ser anulados por outros elementos e mudam para o..."
      },
      {
        "kind": "burst",
        "name": "Devastação: Obliteração",
        "text": "Realiza ataques diferentes baseado em qual Posição Tartaglia está quando os lança. Posição À Distância·Clarão da Devastação Dispara uma flecha Hydro, causandoDano Hydro AoE e aplicando o efeito Interceptação de Fluxo. Regenera uma porção de seu Consumo de..."
      },
      {
        "kind": "a1",
        "name": "Infinito Sem-fim",
        "text": "A duração da Interceptação de Fluxo será estendida por 8s."
      },
      {
        "kind": "a4",
        "name": "Espada das Torrentes",
        "text": "Quando Tartaglia estiver na posição de corpo a corpo das Legado do Mal - Ondas de Fúria, ou se seus Ataques Normais ou Carregados causarem Dano Crítico, eles aplicarão o efeito de Interceptação de Fluxo no inimigo acertado."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Tartaglia para aplicar Hydro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Devastação: Obliteração após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Hydro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Legado do Mal - Ondas Calmas",
        "Diminui a Recarga de Legado do Mal - Ondas de Fúria por 20%."
      ],
      [
        "C2 · Legado do Mal - Submarino",
        "Quando os inimigos afetados pela Interceptação de Fluxo forem derrotados, Tartaglia ganha 4 de Energia Elemental."
      ],
      [
        "C3 · Caos Abissal - Vórtice da Turbulência",
        "Aumenta o nível de Legado do Mal - Ondas de Fúria em 3. O nível máximo é Nv.15."
      ],
      [
        "C4 · Caos Abissal - Hydroexplosão",
        "Quando Interceptação de Fluxo é infligida por Tartaglia a cada 4s, se Tartaglia estiver na posição corpo a corpo de Legado do Mal - Ondas de Fúria ativa Interceptação de Fluxo·Corte; caso contrário, ativa Dano da..."
      ],
      [
        "C5 · Devastação - Lâmina Sem Forma",
        "Aumenta o nível da Devastação: Obliteração em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Devastação - Aniquilação",
        "Quando Devastação: Obliteração é lançada na Posição Corpo a Corpo, o Tempo de Recarga de Legado do Mal - Ondas de Fúria termina imediatamente. Esse efeito só acontecerá quando Tartaglia retornar à sua Posição à..."
      ]
    ],
    "strengths": [
      "Aplicação Hydro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% Bônus de Dano Hydro e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Amplifica todo o dano da equipe em até +75% e ativa Ressonância Hydro."
      },
      {
        "slug": "kazuha",
        "why": "Agrupa inimigos e corta -40% RES Hydro com Sombra Verde."
      }
    ]
  },
  {
    "slug": "noelle",
    "name": "Noelle",
    "epithet": "Flor da Cavalaria",
    "rarity": 4,
    "element": "Geo",
    "weapon": "Espadão",
    "role": "Suporte / Buffer",
    "region": "Mondstadt",
    "constellationName": "Parma Cordis",
    "stats": {
      "hp": 12071,
      "atk": 191,
      "def": 799,
      "ascension": "+30,0% DEF"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Geo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Noelle (4★ Geo · Espadão) atua como suporte / buffer em composições de Mondstadt, combinando aplicação Geo com escalonamento de +30,0% DEF.",
    "about": "Uma empregada em serviço dos Cavaleiros de Favonius que sonha em se juntar aos cavaleiros um dia.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Noelle na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Técnica de Espada de Favonius - Empregada",
        "text": "Ataque Normal Realiza até 4 golpes consecutivos. Ataque Carregado Drena Stamina ao longo do tempo para realizar um ataque giratório contínuo contra todos os inimigos próximos. Ao final da sequência, realiza um corte poderoso. Ataque Imersivo Mergulha em pleno..."
      },
      {
        "kind": "skill",
        "name": "Guardião do Coração",
        "text": "Invoca uma armadura protetora, infligindo Dano Geo nos inimigos próximos e criando um escudo. A Absorção de Dano do escudo aumenta baseado na DEF de Noelle. O escudo tem as seguintes propriedades: Quando os Ataques Normais e Ataques Carregados da Noelle..."
      },
      {
        "kind": "burst",
        "name": "Grande Limpeza",
        "text": "Reunindo a força da pedra em sua arma, Noelle ataca os inimigos ao seu redor com uma grande AdE, causando Dano Geo. Em seguida, Noelle ganha os seguintes efeitos: ·Aumenta a AdE do Ataque da Noelle. ·Converte o Dano ATQ para Dano Geo. O efeito dessa conversão..."
      },
      {
        "kind": "a1",
        "name": "Devoção",
        "text": "Quando Noelle não estiver em combate e a Vida do personagem selecionado cair para menos de 30%, o seguinte efeito acontecerá automaticamente: A Vida do Personagem em uso receberá imediatamente um escudo de duração de 20s que absorve um dano equivalente a 400%..."
      },
      {
        "kind": "a4",
        "name": "Limpo e Eficaz",
        "text": "Quando o Ataque Normal e Carregado de Noelle atingir o inimigo cumulativamente 4 vezes, o tempo de Recarga do Guardião do Coração será reduzido em 1s É possível acumular uma vez a cada 0.1s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Noelle para aplicar Geo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Grande Limpeza após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Geo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sussurro Noturno na Floresta Ecoante",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Pergaminho do Herói da Cidade de Cinzas",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Estou na sua Retaguarda",
        "Enquanto ambos Grande Limpeza e Guardião do Coração estiverem em efeito, a chance de ativação de cura do Guardião do Coração aumenta em 100%."
      ],
      [
        "C2 · Empregada do Redemoinho",
        "Diminui o Consumo de Stamina dos Ataques Carregados de Noelle em 20% e aumenta o Dano do seu Ataque Carregado em 15%."
      ],
      [
        "C3 · Empregada Invulnerável",
        "Aumenta o nível do Guardião do Coração em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · A Ser Limpo",
        "Quando o Guardião do Coração termina ou se rompe, causa 400% de ATQ como Dano Geo aos inimigos ao redor."
      ],
      [
        "C5 · Governanta de Favonius",
        "Aumenta o nível da Grande Limpeza em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Deve Ser Impecável",
        "A Grande Limpeza aumenta o ATQ de Noelle em um adicional de 50% de sua DEF. Durante esta habilidade, adiciona 1s de tempo de duração para cada oponente derrotado, até 10s."
      ]
    ],
    "strengths": [
      "Aplicação Geo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +30,0% DEF e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "xilonen",
        "why": "Reduz -36% RES Geo/Elemental, cura e ativa Ressonância Geo."
      },
      {
        "slug": "bennett",
        "why": "Entrega ATQ Plano elevado para habilidades e golpes críticos."
      }
    ]
  },
  {
    "slug": "qiqi",
    "name": "Qiqi",
    "epithet": "Ressurreição Gélida",
    "rarity": 5,
    "element": "Cryo",
    "weapon": "Espada",
    "role": "Suporte / Buffer",
    "region": "Liyue",
    "constellationName": "Pristina Nola",
    "stats": {
      "hp": 12368,
      "atk": 287,
      "def": 922,
      "ascension": "+22,1% Bônus de Cura"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Qiqi (5★ Cryo · Espada) atua como suporte / buffer em composições de Liyue, combinando aplicação Cryo com escalonamento de +22,1% Bônus de Cura.",
    "about": "Uma aprendiz e colhedora de ervas no Chalé de Bubu. Uma morta-viva com pele branca como osso, ela raramente tem muitas palavras ou emoções.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Qiqi na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Arte da Espada Antiga",
        "text": "Ataque Normal Realiza até 5 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir 2 golpes rápidos com a espada. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo do caminho e..."
      },
      {
        "kind": "skill",
        "name": "Arte do Adeptus: Arauto da Floresta",
        "text": "Ao usar o Talismã das Veias Congelantes, Qiqi invoca o Arauto da Floresta, causando Dano Cryo a todos os inimigos ao redor. Arauto da Floresta Quando Qiqi atinge um alvo com seu Ataque Normal ou Ataque Carregado, ela regenera Vida para seu próprio personagem..."
      },
      {
        "kind": "burst",
        "name": "Arte do Adeptus: Preservador da Fortuna",
        "text": "Qiqi libera o poder do Adeptus selado dentro de si, marcando inimigos próximos com o Amuleto de Preservação da Fortuna que inflige Dano Cryo. Amuleto de Preservação da Fortuna Quando inimigos afetados por esse Amuleto recebem Dano, o personagem que causou..."
      },
      {
        "kind": "a1",
        "name": "Métodos que Prolongam a Vida",
        "text": "Quando um personagem está sob o efeito de Arte do Adeptus: Arauto da Floresta aciona uma Reação Elemental, seu Bônus de Cura Recebido é aumentado em 20% por 8 segundos."
      },
      {
        "kind": "a4",
        "name": "Um Vislumbre do Arcano",
        "text": "Quando Qiqi atinge inimigos com seus Ataques normais e Carregados, ela tem 50% de chance de aplicar um Talismã de preservação de fortuna a eles por 6s. Este efeito pode ser ativado apenas uma vez a cada 30s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Qiqi para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Arte do Adeptus: Preservador da Fortuna após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Ascéticos do Gelo",
        "Quando o Arauto da Floresta atinge um inimigo marcado pelo Talismã da Preservação da Fortuna, Qiqi regenera 2 de Energia."
      ],
      [
        "C2 · Congelando até os Ossos",
        "O Dano do Ataque Normal e Ataque Carregado de Qiqi contra os inimigos afetados por Cryo aumentam 15%."
      ],
      [
        "C3 · Elogio Ascendente",
        "Aumenta o Nível de Arte do Adeptus: Preservador da Fortuna em 3. Pode ser elevado até Nv.15."
      ],
      [
        "C4 · Supressão Divina",
        "Os alvos marcados com o Talismã da Preservação da Fortuna terão seu ATQ reduzidos em 20%."
      ],
      [
        "C5 · Flor de Lótus Carmesim",
        "Aumenta o Nível de Arauto da Floresta em 3. Pode ser elevado até Nv.15."
      ],
      [
        "C6 · Ritual de Ressurreição",
        "Ao usar a Arte do Adeptus: Preservador da Fortuna, revive todos os personagens de equipe caídos ao redor e regenera 50% da Vida deles. Este efeito pode ocorrer apenas uma vez a cada 15 min."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +22,1% Bônus de Cura e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "chongyun",
    "name": "Chongyun",
    "epithet": "Pegadas na Neve",
    "rarity": 4,
    "element": "Cryo",
    "weapon": "Espadão",
    "role": "Sub-DPS Fora de Campo",
    "region": "Liyue",
    "constellationName": "Nubis Caesor",
    "stats": {
      "hp": 10984,
      "atk": 223,
      "def": 648,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Chongyun (4★ Cryo · Espadão) atua como sub-dps fora de campo em composições de Liyue, combinando aplicação Cryo com escalonamento de +24,0% ATQ.",
    "about": "Um jovem exorcista de uma família de exorcistas. Ele faz de tudo para suprimir seu Psíquico Yang Puro.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Chongyun na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Desgraça dos Demônios",
        "text": "Ataque Normal Realiza até 4 golpes consecutivos. Ataque Carregado Drena Stamina ao longo do tempo para realizar um ataque giratório contínuo contra todos os inimigos próximos. Ao final da sequência, realiza um corte poderoso. Ataque Imersivo Mergulha em pleno..."
      },
      {
        "kind": "skill",
        "name": "Lâmina Espiritual - Geada de Chongyun",
        "text": "Chongyun golpeia o chão com seu Espadão, causando uma explosão Cryo em uma AdE circular na sua frente que inflige Dano Cryo. Depois de um curto intervalo, o ar frio criado pela explosão Cryo se coalescerá em um Campo Gelado Chonghua, em que todos os..."
      },
      {
        "kind": "burst",
        "name": "Lâmina Espiritual - Estrela Cadente",
        "text": "Criando os secretos selos artesanais, Chongyun evoca 3 lâminas espirituais em pleno ar que caem à terra uma por uma depois de um curto período de tempo, explodindo assim que encostam ao chão. Quando as lâminas espirituais explodem, elas infligem Dano Cryo em..."
      },
      {
        "kind": "a1",
        "name": "Respiração Constante",
        "text": "Os personagens que usam Espada, Espadão e Lança dentro do campo criado pela Lâmina Espiritual - Geada de Chongyun terão a Vel. de ATQ Normal aumentada em 8%."
      },
      {
        "kind": "a4",
        "name": "Lâmina do Caçador de Gelo",
        "text": "Quando a área criada pela Lâmina Espiritual - Geada de Chongyun dissipa, outra lâmina do espírito será evocada para atacar inimigos próximos, infligindo 100% de Dano da habilidade Geada de Chongyun como Dano Cryo em uma AdE. Inimigos golpeados por essa lâmina..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Chongyun para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Lâmina Espiritual - Estrela Cadente após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Nevasca Desencadeada",
        "O último ataque do combo de Ataques Normais do Chongyun libera 3 lâminas de gelo. Cada lâmina inflige 50% do ATQ de Chongyun como Dano Cryo a todos os inimigos em seu caminho."
      ],
      [
        "C2 · Revolução Atmosférica",
        "Habilidades Elementais e Supremos lançados dentro do Campo criado pela Lâmina Espiritual - Geada de Chongyun têm seu Tempo de Recarga reduzido em 15%."
      ],
      [
        "C3 · Explosão de Nuvens",
        "Aumenta o nível da Lâmina Espiritual - Estrela Cadente em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Céus Congelados",
        "Chongyun regenera 1 de Energia sempre que ele acerta um inimigo afetado por Cryo. Esse efeito pode ocorrer apenas uma vez a cada 2 segundos."
      ],
      [
        "C5 · O Verdadeiro Caminho",
        "Aumenta o nível da Lâmina Espiritual - Geada de Chongyun em 3. O nível máximo de elevação é Nv.15."
      ],
      [
        "C6 · Reforço das Quatro Lâminas",
        "A Lâmina Espiritual - Estrela Cadente inflige 15% a mais de Dano em inimigos com uma baixa porcentagem de sua Vida Máxima restante menor que a de Chongyun. Essa Habilidade também irá evocar uma lâmina espiritual..."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "ganyu",
    "name": "Ganyu",
    "epithet": "Defensora Devota",
    "rarity": 5,
    "element": "Cryo",
    "weapon": "Arco",
    "role": "DPS em Campo",
    "region": "Liyue",
    "constellationName": "Sinae Unicornis",
    "stats": {
      "hp": 9797,
      "atk": 335,
      "def": 630,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Ganyu (5★ Cryo · Arco) atua como dps em campo em composições de Liyue, combinando aplicação Cryo com escalonamento de +38,4% Dano Crítico.",
    "about": "Secretária do Pavilhão Yuehai. O sangue da besta iluminada Qilin flui nas suas veias.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Ganyu na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Disparo Liutian",
        "text": "Ataque Normal Realiza até 6 disparos consecutivos com um arco. Ataque Carregado Realiza um Disparo com Mira mais preciso com Dano aumentado. Ao mirar, uma aura congelante acumulará na ponta da flecha antes de ser disparada. Tem diferentes efeitos baseados em..."
      },
      {
        "kind": "skill",
        "name": "Rastros de Qilin",
        "text": "Lançando uma Lótus de Gelo, Ganyu salta para trás, causando Dano em uma AdE Cryo. Lótus de Gelo ·Provoca inimigos ao seu redor, atraindo-os para a atacar. ·Sua resistência aumenta de acordo a Vida Máxima de Ganyu. ·Floresce quando destruída ou quando sua..."
      },
      {
        "kind": "burst",
        "name": "Chuva Celestial",
        "text": "Funde a geada e a neve atmosférica, evocando uma Gema Cryo Sagrada que exorciza o mal. Ao longo da duração desta habilidade, a Gema Cryo Sagrada irá chover continuamente lascas de gelo, golpeando inimigos em uma AdE e infligindo Dano Cryo. Ganyu pode trazer..."
      },
      {
        "kind": "a1",
        "name": "Com Todo Coração",
        "text": "Após disparar uma Flecha Congelante, a Taxa CRIT das Flechas Congelantes subsequentes e seus efeitos de florescimento resultantes é aumentada em 20% por 5s."
      },
      {
        "kind": "a4",
        "name": "Harmonia entre o Céu e a Terra",
        "text": "Chuva Celestial concede 20% de Bônus de Dano Cryo aos membros ativos no grupo em uma AdE."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Ganyu para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Chuva Celestial após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Bebedor de Orvalho",
        "Receber Dano de uma Carga Nível 2 da Flecha Congelante ou da Explosão da Flecha Congelante diminui a RES Cryo dos inimigos em 15% por 6s. Um golpe restaura 2 de Energia para Ganyu. Este efeito pode ocorrer apenas uma..."
      ],
      [
        "C2 · O Auspicioso",
        "Os Rastros de Qilin aumentam 1 Carga Adicional."
      ],
      [
        "C3 · Itinerante das Nuvens",
        "Aumenta o nível da Chuva Celestial em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Estadia no Oeste",
        "Os inimigos dentro da AdE da Chuva Celestial recebem Dano aumentado. Este efeito fica mais forte com o tempo. O Dano aumentado recebido começa em 5% e aumenta 5% a cada 3s, chegando no máximo a 25%. Este efeito..."
      ],
      [
        "C5 · O Misericordioso",
        "Aumenta o nível dos Rastros de Qilin em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · O Clemente",
        "Usando o Rastros de Qilin faz com que durante 30s seguintes a primeira Flecha Congelante não precise ser carregada."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "albedo",
    "name": "Albedo",
    "epithet": "Príncipe do Giz",
    "rarity": 5,
    "element": "Geo",
    "weapon": "Espada",
    "role": "DPS em Campo",
    "region": "Mondstadt",
    "constellationName": "Princeps Cretaceous",
    "stats": {
      "hp": 13226,
      "atk": 251,
      "def": 876,
      "ascension": "+28,8% Bônus de Dano Geo"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Geo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Albedo (5★ Geo · Espada) atua como dps em campo em composições de Mondstadt, combinando aplicação Geo com escalonamento de +28,8% Bônus de Dano Geo.",
    "about": "Um gênio conhecido como Príncipe do Giz, ele é o Chefe Alquimista e Capitão da Equipe de Investigação dos Cavaleiros de Favonius.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Albedo na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Técnica da Espada de Favonius - Branco",
        "text": "Ataque Normal Realiza até 5 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir 2 golpes rápidos com a espada. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo do caminho e..."
      },
      {
        "kind": "skill",
        "name": "Abiogênese - Radiação Solar",
        "text": "A criação da Radiação Solar causa Dano Geo em uma AdE Radiação Solar Tem as seguintes propriedades: Quando inimigos dentro da área da Radiação Solar são atingidos, a Radiação Solar gerará Flores Transitórias que causam Dano Geo em uma AdE. Dano causado escala..."
      },
      {
        "kind": "burst",
        "name": "Ritual da Progenitura - Maré Tectônica",
        "text": "Sob o comando de Albedo, os cristais Geo surgem e explodem, causando Dano Geo em uma AdE na frente dele. Se houver Radiação Solar no campo criado pelo próprio Albedo, 7 Flores Fatais serão geradas na zona da Radiação Solar, florescendo violentamente e..."
      },
      {
        "kind": "a1",
        "name": "Pressão Calcária",
        "text": "Flores transitórias geradas por Abiogênese - Radiação Solar causam mais 25% de Dano aos inimigos cuja Vida esteja abaixo de 50%."
      },
      {
        "kind": "a4",
        "name": "Sabedoria em Uma Garrafa",
        "text": "Ritual da Progenitura - Maré Tectônica aumenta a Proficiência Elemental dos membros próximos do grupo em 125 por 10s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Albedo para aplicar Geo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Ritual da Progenitura - Maré Tectônica após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Geo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sussurro Noturno na Floresta Ecoante",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Pergaminho do Herói da Cidade de Cinzas",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Flor de Éden",
        "Flores Transitórias geradas pela Abiogênese - Radiação Solar de Albedo regeneram 1.2 de Energia para Albedo."
      ],
      [
        "C2 · Éon da Vida",
        "Flores Transitórias geradas pela Abiogênese - Radiação Solar concedem ao Albedo Julgamento Fatal por 30s: Desencadeando o Ritual da Progenitura - Maré Tectônica consome todos os acúmulos do Julgamento Fatal. Cada..."
      ],
      [
        "C3 · Esplendor Solar",
        "Aumenta o nível da Abiogênese - Radiação Solar em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Queda Divina",
        "Membros ativos da equipe que estiverem dentro do campo de Radiação Solar têm seu Dano de Ataque Imersivo aumentado em 30%"
      ],
      [
        "C5 · Maré de Hadeano",
        "Aumenta o Nível do Ritual da Progenitura - Maré Tectônica em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Poeira da Purificação",
        "Membros ativos da equipe que estiverem dentro do campo de Radiação Solar e forem protegidos por um escudo criado pela Cristalização, ou quando houver uma Jaula Lunar dentro da área de Radiação Solar, têm seu Dano..."
      ]
    ],
    "strengths": [
      "Aplicação Geo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% Bônus de Dano Geo e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "xilonen",
        "why": "Reduz -36% RES Geo/Elemental, cura e ativa Ressonância Geo."
      },
      {
        "slug": "bennett",
        "why": "Entrega ATQ Plano elevado para habilidades e golpes críticos."
      }
    ]
  },
  {
    "slug": "diona",
    "name": "Diona",
    "epithet": "Coquetel da Cauda do Gato",
    "rarity": 4,
    "element": "Cryo",
    "weapon": "Arco",
    "role": "DPS em Campo",
    "region": "Mondstadt",
    "constellationName": "Feles",
    "stats": {
      "hp": 9570,
      "atk": 212,
      "def": 601,
      "ascension": "+24,0% Bônus de Dano Cryo"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Diona (4★ Cryo · Arco) atua como dps em campo em composições de Mondstadt, combinando aplicação Cryo com escalonamento de +24,0% Bônus de Dano Cryo.",
    "about": "Uma jovem que herdou pequenas quantidades de sangue não humano. Ela é a Barmaid incrivelmente popular da taverna da Cauda do Gato.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Diona na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Pontaria do Caçador",
        "text": "Ataque Normal Realiza até 5 disparos consecutivos com o arco. Ataque Carregado Realiza um ataque Disparo com Mira mais preciso e com mais dano. Enquanto mira, gelo será acumulado na flecha. Uma flecha totalmente carregada causará Dano Cryo. Ataque Imersivo..."
      },
      {
        "kind": "skill",
        "name": "Garra de Gato Gelada",
        "text": "Dispara uma Garra de Gato Gelada que causa Dano Cryo e cria um escudo. A Absorção de Dano do escudo é baseada na Vida Máxima de Diona, e sua duração depende do número de garras que atingem seu objetivo. Tocar Dispara rapidamente 2 Garras de Gato Gelada...."
      },
      {
        "kind": "burst",
        "name": "Coquetel Assassino",
        "text": "Atira um coquetel gelado especial que causa Dano Cryo em uma AdE e cria uma Névoa Embriagada em uma AdE. Névoa Embriagada Causa Dano Cryo contínuo nos inimigos dentro da AdE. Regenera continuamente a Vida dos personagens dentro da AdE. Uma mistura horrível..."
      },
      {
        "kind": "a1",
        "name": "Menu Secreto da Cauda do Gato",
        "text": "Os personagens protegidos por Garras de Gato Gelado têm sua Veloc. Mov. aumentado em 10% e seu Consumo de Stamina diminuído em 10%."
      },
      {
        "kind": "a4",
        "name": "Diversão dos Bêbados",
        "text": "Inimigos que entram na AdE do Coquetel Assassino tem seu ATQ reduzido em 10% por 15s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Diona para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Coquetel Assassino após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Coquetel da Casa",
        "Regenera 15 de Energia para Diona depois dos efeitos de Coquetel Assassino terminarem."
      ],
      [
        "C2 · Garra de Gato Tremendo de Frio",
        "Aumenta o dano da Garra de Gato Gelada em 15%, e aumenta a Absorção de Dano do escudo em 15%. Quando a habilidade atinge um alvo, cria um escudo para outros personagens nos arredores que absorve até 50% do dano Garra de..."
      ],
      [
        "C3 · Q-quer outro copo?",
        "Aumenta o nível do Coquetel Assassino em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · \"Assassina da indústria do vinho\"",
        "Na AdE do Coquetel Assassino, o tempo do Disparo com Mira de Diona é reduzido em 60%."
      ],
      [
        "C5 · Dose dupla com gelo",
        "Aumenta o nível da Garra de Gato Gelada em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Encerrando o Expediente na Cauda do Gato",
        "Os personagens dentro da AdE do Coquetel Assassino de acordo com a Vida obtém o seguinte efeito: Quando a Vida é igual ou inferior a 50%, o Bônus de Cura Recebida aumenta 30%; Quando a Vida é superior a 50%, a..."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Bônus de Dano Cryo e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "mona",
    "name": "Mona",
    "epithet": "Reflexão Astral",
    "rarity": 5,
    "element": "Hydro",
    "weapon": "Catalisador",
    "role": "Suporte / Buffer",
    "region": "Mondstadt",
    "constellationName": "Astrolabos",
    "stats": {
      "hp": 10409,
      "atk": 287,
      "def": 653,
      "ascension": "+32,0% Recarga de Energia"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Hydro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Mona (5★ Hydro · Catalisador) atua como suporte / buffer em composições de Mondstadt, combinando aplicação Hydro com escalonamento de +32,0% Recarga de Energia.",
    "about": "Uma jovem astróloga misteriosa que proclama a si mesma como a \"Grande Astróloga Mona Megistus\" e que possui as habilidades para o título. Uma pessoa erudita, mas orgulhosa.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Mona na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Destino Desencapado",
        "text": "Ataque Normal Realiza até 4 ataques com esguichos de água que infligem Dano Hydro. Ataque Carregado Consome uma certa quantidade de Stamina para infligir Dano Hydro em uma AdE após um curto período de canalização. Ataque Imersivo Reunindo o poder do Hydro,..."
      },
      {
        "kind": "skill",
        "name": "Água Ilusória",
        "text": "Cria um Fantasma ilusório do destino a partir de trombas d'águas fundidas. O Fantasma tem as seguintes propriedades especiais: Continuamente provoca inimigos próximos, atraindo seus golpes. Continuamente inflige Dano Hydro nos inimigos próximos. Quando sua..."
      },
      {
        "kind": "burst",
        "name": "Vicissitude",
        "text": "Arrancada Alternativa Mona se envolve dentro do fluxo da água, consumindo Stamina para se mover rapidamente. Quando sob o efeito de Vicissitude, Mona pode se movimentar em alta velocidade sobre a água. Aplica o estado de Molhado para inimigos próximos quando..."
      },
      {
        "kind": "a1",
        "name": "\"Aquela bruxa velha veio atrás de mim!\"",
        "text": "Depois dela usar Vicissitude por 2 segundos, se existir algum inimigo próximo, Mona irá automaticamente criar um Fantasma. Um Fantasma criado dessa maneira dura por 2 segundos, e o Dano da sua explosão é igual a 50% da Água Ilusória."
      },
      {
        "kind": "a4",
        "name": "\"Deixe nas mãos do destino!\"",
        "text": "Aumenta o Bônus de Dano Hydro de Mona em certo grau, equivalente a 20% da sua Taxa de Recarga de Energia."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Mona para aplicar Hydro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Vicissitude após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Hydro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Profecia da Submersão",
        "Nos 8s após o personagem da equipe atingir um inimigo afetado por Presságio, aumenta os efeitos relacionados ao Hydro: · Dano Eletricamente Carregado é aumentado em 15%. Dano Carga Lunar é aumentado em 15%. Dano de..."
      ],
      [
        "C2 · Corrente Lunar",
        "Quando um Ataque Normal acerta, existe 20% de chance que ele será automaticamente seguido de um Ataque Carregado. Esse efeito pode ocorrer apenas uma vez a cada 5 segundos."
      ],
      [
        "C3 · Revolução Incessante",
        "Aumenta o nível da Órbita Divina em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Profecia do Fim",
        "Quando todos os personagens na equipe atacarem um inimigo afetado pelo status do Presságio, sua Taxa Crítica é aumentada em 15%."
      ],
      [
        "C5 · Zombaria da Fortuna",
        "Aumenta o nível da Água Ilusória em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Retórica da Calamidade",
        "Ao entrar em Vicissitude, Mona ganha um aumento de 60% de Dano em seu próximo Ataque Carregado por segundo. Um máximo de 180% de Dano adicional pode ser atingido desta maneira, e este efeito dura por não mais que 8..."
      ]
    ],
    "strengths": [
      "Aplicação Hydro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +32,0% Recarga de Energia e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Amplifica todo o dano da equipe em até +75% e ativa Ressonância Hydro."
      },
      {
        "slug": "kazuha",
        "why": "Agrupa inimigos e corta -40% RES Hydro com Sombra Verde."
      }
    ]
  },
  {
    "slug": "keqing",
    "name": "Keqing",
    "epithet": "Trovão Condutor",
    "rarity": 5,
    "element": "Electro",
    "weapon": "Espada",
    "role": "DPS em Campo",
    "region": "Liyue",
    "constellationName": "Trulla Cementarii",
    "stats": {
      "hp": 13103,
      "atk": 323,
      "def": 799,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Electro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Keqing (5★ Electro · Espada) atua como dps em campo em composições de Liyue, combinando aplicação Electro com escalonamento de +38,4% Dano Crítico.",
    "about": "A Yuheng dos Qixing de Liyue. Tem muito a dizer sobre o Rex Lapis governando Liyue com apenas uma palavra, mas na verdade, esse deus admira muito esses céticos.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Keqing na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Estilo de Yunlai",
        "text": "Ataque Normal Realiza até 5 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir 2 golpes rápidos com a espada. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo do caminho e..."
      },
      {
        "kind": "skill",
        "name": "Restauração Estelar",
        "text": "Arremessa um Relâmpago Stiletto que aniquila seus inimigos como um rápido trovão. Quando o Stiletto acerta seu alvo, ele causa Dano Electro nos inimigos em uma pequena AdE e coloca uma Marca de Stiletto no local atingido. Manter pressionado Mantenha..."
      },
      {
        "kind": "burst",
        "name": "Passeio Celestial",
        "text": "Keqing desencadeia o poder dos raios, infligindo Dano Electro em uma AdE. Ela então se mistura na sombra de sua espada, desferindo uma série de golpes trovejantes nos inimigos próximos que simultaneamente infligem múltiplos acertos de Dano Electro. O ataque..."
      },
      {
        "kind": "a1",
        "name": "Penitência do Trovão",
        "text": "Após relançar Restauração Estelar enquanto um Relâmpago Stiletto está presente, Keqing ganha Encantamento Electro por 5s."
      },
      {
        "kind": "a4",
        "name": "Dignidade Aristocrática",
        "text": "Quando lançado Passeio Celestial, a Taxa CRIT de Keqing é aumentada em 15%, e sua Recuperação de Energia é aumentada em 15%. Esse efeito dura por 8 segundos."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Keqing para aplicar Electro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Passeio Celestial após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Electro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Poder Trovejante",
        "Relançar Restauração Estelar enquanto um Stiletto de Relâmpago está presente faz com que Keqing cause 50% do seu ATQ como Dano Electro em uma AdE na localização inicial e final de seu Teleporte."
      ],
      [
        "C2 · Extração Afiada",
        "Quando Ataques Normais e Carregados da Keqing acertam inimigos afetados por Electro eles têm 50% de chance de produzir uma Partícula Elemental. Esse efeito pode ocorrer apenas uma vez a cada 5 segundos."
      ],
      [
        "C3 · Reforma Prevista",
        "Aumenta o nível da Passeio Celestial em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Sintonia",
        "Por 10 segundos após Keqing acionar uma Reação Elemental relacionada com Electro, seu ATQ é aumentado em 25%."
      ],
      [
        "C5 · Estrelas Viajantes",
        "Aumenta o nível da Restauração Estelar em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Estrela Tenaz",
        "Ao iniciar um Ataque Normal, um Ataque Carregado, uma Habilidade Elemental ou um Supremo, Keqing ganha 6% de Bônus de Dano Electro por 8 segundos. Efeitos ativados por Ataques Normais, Ataques Carregados, Habilidades..."
      ]
    ],
    "strengths": [
      "Aplicação Electro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "fischl",
        "why": "Bateria Electro fora de campo com altíssimo dano contínuo."
      },
      {
        "slug": "nahida",
        "why": "Mantém aura Dendro para reações constantes de Intensificar."
      }
    ]
  },
  {
    "slug": "sucrose",
    "name": "Sucrose",
    "epithet": "Doçura Inofensiva",
    "rarity": 4,
    "element": "Anemo",
    "weapon": "Catalisador",
    "role": "DPS em Campo",
    "region": "Mondstadt",
    "constellationName": "Ampulla",
    "stats": {
      "hp": 9244,
      "atk": 170,
      "def": 703,
      "ascension": "+24,0% Bônus de Dano Anemo"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Sucrose (4★ Anemo · Catalisador) atua como dps em campo em composições de Mondstadt, combinando aplicação Anemo com escalonamento de +24,0% Bônus de Dano Anemo.",
    "about": "Uma alquimista cheia de curiosidade sobre todas as coisas e que pesquisa Bioalquimia.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Sucrose na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Criação do Espírito do Vento",
        "text": "Ataque Normal Realiza até 4 ataques usando os Espíritos dos Ventos, infligindo Dano Anemo. Ataque Carregado Consome uma certa quantidade de Stamina que inflige Dano Anemo em uma AdE após um curto período de canalização. Ataque Imersivo Convocando os poderes..."
      },
      {
        "kind": "skill",
        "name": "Criação do Espírito do Vento: Experimento 6308",
        "text": "Cria um pequeno Espírito de Vento que puxa inimigos e objetos em direção a sua localização, lançando os inimigos em AdE e causando Dano Anemo neles. Isso é um pouco vergonhoso, mas apesar de as formas de vida elementais nascidas através desse procedimento se..."
      },
      {
        "kind": "burst",
        "name": "Criação Proibida do Espírito do Vento: Isomórfico-75 Tipo II",
        "text": "Sucrose libera uma mistura instável que cria um Grande Espírito do Vento. Enquanto ela persistir, o Grande Espírito do Vento irá continuamente puxar e lançar inimigos e objetos próximos, causando Dano de Anemo em AdE. Absorção Elemental Se o Espírito do Vento..."
      },
      {
        "kind": "a1",
        "name": "Conversão de Catalisador",
        "text": "Quando Sucrose ativa um efeito de Redemoinho ou Redemoinho Estelar, todos os personagens na equipe com o elemento correspondente (exceto Sucrose) possuem sua Proficiência Elemental aumentada em 50 por 8s."
      },
      {
        "kind": "a4",
        "name": "Mollis Favonius",
        "text": "Quando a Criação do Espírito do Vento: Experimento 6308 ou a Criação Proibida do Espírito do Vento: Isomórfico-75 Tipo II acerta um inimigo, aumenta a Proficiência Elemental de todos os membros de equipe (exceto Sucrose) em 20% baseada na Proficiência de..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Sucrose para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Criação Proibida do Espírito do Vento: Isomórfico-75 Tipo II após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Campo de Vácuo Acumulado",
        "Criação do Espírito do Vento: Experimento 6308 ganha 1 carga adicional."
      ],
      [
        "C2 · Beth - Forma Não-Consolidada",
        "A duração da Criação Proibida do Espírito do Vento: Isomórfico-75 Tipo II é aumentada em 2 segundos."
      ],
      [
        "C3 · Alquimista Perfeita",
        "Aumenta o nível da Criação do Espírito do Vento: Experimento 6308 em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Alquimania",
        "Quando os Ataques Normais e Ataques Carregados de Sucrose atingirem o inimigo cumulativamente sete vezes, o Tempo de Recarga de Criação do Espírito do Vento: Experimento 6308 será reduzido entre 1-7s. É possível..."
      ],
      [
        "C5 · Atenção: Frasco Comum",
        "Aumenta o Nível da Criação Proibida do Espírito do Vento: Isomórfico-75 Tipo II em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Entropia Caótica",
        "Se Criação Proibida do Espírito do Vento: Isomórfico-75 Tipo II aciona uma Absorção Elemental, todos os membros de equipe ganham 20% de Bônus de Dano Elemental para o elemento correspondente absorvido enquanto a..."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Bônus de Dano Anemo e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "xinyan",
    "name": "Xinyan",
    "epithet": "Melodia Incandescente",
    "rarity": 4,
    "element": "Pyro",
    "weapon": "Espadão",
    "role": "Sub-DPS Fora de Campo",
    "region": "Liyue",
    "constellationName": "Fila Ignium",
    "stats": {
      "hp": 11201,
      "atk": 249,
      "def": 799,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Pyro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Xinyan (4★ Pyro · Espadão) atua como sub-dps fora de campo em composições de Liyue, combinando aplicação Pyro com escalonamento de +24,0% ATQ.",
    "about": "A única roqueira do Porto de Liyue, ela usa sua música e canções apaixonadas para resistir aos preconceitos.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Xinyan na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Dança do Fogo",
        "text": "Ataque Normal Realiza até 4 golpes consecutivos. Ataque Carregado Drena Stamina ao longo do tempo para realizar um ataque giratório contínuo contra todos os inimigos próximos. Ao final da sequência, realiza um corte poderoso. Ataque Imersivo Mergulha em pleno..."
      },
      {
        "kind": "skill",
        "name": "Fervor Arrebatador",
        "text": "Xinyan brande seu instrumento, causando Dano Pyro em inimigos próximos, criando um escudo feito a partir da paixão de seu público. A absorção de Dano do escudo aumenta com base na DEF de Xinyan e no número de inimigos atingidos. Atingir de 0-1 inimigo concede..."
      },
      {
        "kind": "burst",
        "name": "Melodia da Rebelião",
        "text": "Tocando sua música rapidamente, Xinyan lança os inimigos próximos e causa Dano Físico neles, hipnotizando a multidão. A pura intensidade da atmosfera causará explosões que causam Dano Pyro aos inimigos próximos. Xinyan costumava terminar todas as suas..."
      },
      {
        "kind": "a1",
        "name": "\"O espetáculo deve continuar...\"",
        "text": "Diminui o número de inimigos que Fervor Arrebatador precisa acertar para acionar cada nível do escudo. Escudo Nível 2: Introdução, requerimento reduzido a 1 inimigo atingido. Escudo Nível 3: Rave, requerimento reduzido a 2 inimigos atingidos ou mais."
      },
      {
        "kind": "a4",
        "name": "\"...Isso sim é Rock 'n' Roll!\"",
        "text": "Personagens protegidos por Fervor Arrebatador causam 15% mais Dano Físico."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Xinyan para aplicar Pyro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Melodia da Rebelião após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Pyro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Aceleração Fatal",
        "5s após Xinyan causar um CRIT, a Vel. de ATQ do Ataque Normal e Ataque Carregado aumenta 12%. Esse efeito pode ocorrer apenas uma vez a cada 5 segundos."
      ],
      [
        "C2 · Começo Improvisado",
        "Taxa CRIT de Dano Físico causado pela Melodia da Rebelião aumenta em 100%, e ao lançar, formará um escudo Nv.3: Rave."
      ],
      [
        "C3 · Duplo-Stop",
        "Aumenta o nível da Fervor Arrebatador em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Ritmo Contagiante",
        "O Dano de Balanço de Fervor Arrebatador irá diminuir a RES Física do inimigo em 15% por 12s."
      ],
      [
        "C5 · Gritos de Bis",
        "Aumenta o nível da Melodia da Rebelião em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Rockeando no inferno",
        "Diminui o Consumo de Stamina do Ataque Carregado de Xinyan em 30%. Ao usar Ataques Carregados, Xinyan ganha um Bônus de Ataque baseado em 50% de sua defesa."
      ]
    ],
    "strengths": [
      "Aplicação Pyro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "bennett",
        "why": "Fornece +1.000+ ATQ Plano, cura e Ressonância Pyro (+25% ATQ)."
      },
      {
        "slug": "citlali",
        "why": "Habilita Fusão com escudo e redução de Resistência Pyro."
      }
    ]
  },
  {
    "slug": "rosaria",
    "name": "Rosaria",
    "epithet": "Benevolência Espinhosa",
    "rarity": 4,
    "element": "Cryo",
    "weapon": "Lança",
    "role": "Sub-DPS Fora de Campo",
    "region": "Mondstadt",
    "constellationName": "Spinea Corona",
    "stats": {
      "hp": 12289,
      "atk": 240,
      "def": 710,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Rosaria (4★ Cryo · Lança) atua como sub-dps fora de campo em composições de Mondstadt, combinando aplicação Cryo com escalonamento de +24,0% ATQ.",
    "about": "Uma freira que, além das suas vestes, não se parece em nada com uma pessoa do clero. Conhecida por seus modos e palavras diretos e frios, ela costuma trabalhar sozinha.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Rosaria na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lança Eclesiástica",
        "text": "Ataque Normal Realiza até 5 golpes com a lança. Ataque Carregado Consome uma certa quantidade de Stamina para se lançar para frente, infligindo Dano em seu trajeto. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo..."
      },
      {
        "kind": "skill",
        "name": "Confissão Desoladora",
        "text": "Rosaria muda rapidamente de posição e aparece atrás de seu alvo. Ela o perfura e corta com sua arma, infligindo Dano Cryo. Não é possível deslocar-se para trás de inimigos de tamanho grande com esta habilidade. A Freira Rosaria não perdoa os pecados daqueles..."
      },
      {
        "kind": "burst",
        "name": "Ritos de Terminação",
        "text": "A oração característica de Rosaria. Após brandir sua arma para cortar os inimigos próximos, ela invoca uma Lança de Gelo frígida e golpeia o solo, infligindo Dano Cryo ambas as vezes. Enquanto ativa, a Lança de Gelo emite ar frio de forma intermitente,..."
      },
      {
        "kind": "a1",
        "name": "Confissões Forçadas",
        "text": "Quando a habilidade Confissão Desoladora ataca por trás de um inimigo, a Taxa CRIT de Rosaria aumenta em 12% por 5s."
      },
      {
        "kind": "a4",
        "name": "Samaritana da Escuridão",
        "text": "Ao lançar Ritos de Terminação, a Taxa CRIT de todos os membros da Equipe (exceto Rosaria) é aumentada em 15% com base na Taxa CRIT de Rosaria por 10s. O aumento da Taxa CRIT obtido dessa maneira não pode ultrapassar 15%."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Rosaria para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Ritos de Terminação após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Guia do Pecado",
        "Depois do ataque de Rosaria causar Dano CRIT, sua Vel. de ATQ aumenta em 10% e o Dano do Ataque Normal aumenta em 10%. Esse efeito dura por 4s."
      ],
      [
        "C2 · Terra Profana",
        "O Dano causado pela Lança de Gelo de Ritos de Terminação é estendido em 4s."
      ],
      [
        "C3 · Ritual de Confissão",
        "Aumenta o nível da habilidade Confissão Desoladora em 3. O nível máximo é 15."
      ],
      [
        "C4 · Graça do Sofrimento",
        "Quando a habilidade Confissão Desoladora causa um golpe CRIT, Rosaria regenera 5 pontos de Energia Elemental. Esse efeito só pode ocorrer uma vez quando a Confissão Desoladora é lançada."
      ],
      [
        "C5 · Oração do Decesso",
        "Aumenta o nível da habilidade Ritos de Terminação em 3. O nível máximo é 15."
      ],
      [
        "C6 · Julgamento Divino",
        "Os ataques de Ritos de Terminação reduzirão a RES Física dos Inimigos em 20% por 10s."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "hu-tao",
    "name": "Hu Tao",
    "epithet": "Fragrância de Ameixa Descongelada",
    "rarity": 5,
    "element": "Pyro",
    "weapon": "Lança",
    "role": "DPS em Campo",
    "region": "Liyue",
    "constellationName": "Papilio Charontis",
    "stats": {
      "hp": 15552,
      "atk": 106,
      "def": 876,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Pyro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Hu Tao (5★ Pyro · Lança) atua como dps em campo em composições de Liyue, combinando aplicação Pyro com escalonamento de +38,4% Dano Crítico.",
    "about": "A 77.ª diretora da Funerária de Wangsheng. Apesar de ser jovem, já está encarregada de todos os assuntos funerários de Liyue.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Hu Tao na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lança Secreta de Wangsheng",
        "text": "Ataque Normal Realiza até 6 golpes com a lança. Ataque Carregado Consome uma certa quantidade de Stamina para se lançar para frente, infligindo Dano em seu trajeto. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo..."
      },
      {
        "kind": "skill",
        "name": "Guia do Além",
        "text": "Somente as chamas eternas podem limpar esse mundo. Hutao consome uma parte de Vida e repele os inimigos próximos, entrando no estado de Dança de Borboleta. Dança de Borboleta ·A Dança de Borboleta aumenta o ATQ de Hutao com base em sua Vida Máxima. O ATQ..."
      },
      {
        "kind": "burst",
        "name": "Pacificadora de Espíritos",
        "text": "Balança a sua alma flamejante, causando Dano Pyro em uma grande AdE. Ao acertar nos inimigos, restaura a Vida de Hutao baseando na sua Vida Máxima. Esse efeito pode ser aplicado até 5 inimigos acertados. Ao acertar, se a Vida de Hutao for inferior ou igual a..."
      },
      {
        "kind": "a1",
        "name": "Crisálida",
        "text": "Após o estado da Dança de Borboleta aplicado por Guia do Além terminar, a Taxa CRIT de todos os personagens (menos Hutao) na equipe aumenta em 12% por 8s."
      },
      {
        "kind": "a4",
        "name": "Sangue Fervendo",
        "text": "Quando a Vida de Hutao ficar inferior ou igual a 50%, obterá 33% de bônus de Dano Pyro."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Hu Tao para aplicar Pyro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Pacificadora de Espíritos após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Pyro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Buquê Carmesim",
        "Sob o estado de Dança de Borboleta aplicado por Guia do Além, o Ataque Carregado de Hutao não consome Stamina."
      ],
      [
        "C2 · Mau Presságio",
        "Pétalas Sangrentas causa Dano adicional equivalente a 10% da Vida Máxima de Hutao. Além disso, Pacificadora de Espíritos pode aplicar efeito de Pétalas Sangrentas aos inimigos acertados."
      ],
      [
        "C3 · Ritual de Sangria",
        "O nível de Habilidade Guia do Além aumenta em 3 níveis. Pode ser aumentado até 15 níveis."
      ],
      [
        "C4 · Jardim do Descanso Eterno",
        "Quando os inimigos sob estado de Pétalas Sangrentas aplicado por Hutao forem derrotados, a Taxa CRIT de todos os aliados (menos Hutao) ao redor aumenta em 12% por 15s."
      ],
      [
        "C5 · Incenso de Flores",
        "Aumenta o nível do Pacificadora de Espíritos em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Abraço das Borboletas",
        "O efeito será ativado quando a Vida de Hutao for inferior a 25%, ou o Dano recebido for suficiente para derrotá-la. O Dano recebido não irá derrubar Hutao, e nos primeiros 10s, a RES Elemental e RES Física irão aumentar..."
      ]
    ],
    "strengths": [
      "Aplicação Pyro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "bennett",
        "why": "Fornece +1.000+ ATQ Plano, cura e Ressonância Pyro (+25% ATQ)."
      },
      {
        "slug": "citlali",
        "why": "Habilita Fusão com escudo e redução de Resistência Pyro."
      }
    ]
  },
  {
    "slug": "yanfei",
    "name": "Yanfei",
    "epithet": "Inocência Sábia",
    "rarity": 4,
    "element": "Pyro",
    "weapon": "Catalisador",
    "role": "DPS em Campo",
    "region": "Liyue",
    "constellationName": "Bestia Iustitia",
    "stats": {
      "hp": 9352,
      "atk": 240,
      "def": 587,
      "ascension": "+24,0% Bônus de Dano Pyro"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Pyro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Yanfei (4★ Pyro · Catalisador) atua como dps em campo em composições de Liyue, combinando aplicação Pyro com escalonamento de +24,0% Bônus de Dano Pyro.",
    "about": "Uma Consultora Jurídica animada que vive no Porto de Liyue, é uma garota esperta com sangue da Besta Iluminada.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Yanfei na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Selo Ardente",
        "text": "Ataque Normal Dispara bolas de fogo continuamente, causando no máximo três Danos Pyro. Quando o Ataque Normal atinge os inimigos, Yanfei obtém uma Insígnia de Chamas. Inicialmente, pode ter no máximo três Insígnias de Chamas. A cada vez que o efeito ocorre, a..."
      },
      {
        "kind": "skill",
        "name": "Édito Assinado",
        "text": "Invoca as chamas, criando Dano Pyro na AdE. Depois de atingir o inimigo, Yanfei obtém a quantidade máxima de Insígnias de Chamas. Apesar de possuírem vínculo legal, as Insígnias de Chamas de Yanfei também têm suas próprias cláusulas adicionais. No final das..."
      },
      {
        "kind": "burst",
        "name": "Contrato Vinculativo",
        "text": "Causa o lançamento de uma chama explosiva, atacando os inimigos ao redor e criando Dano Pyro na AdE e Yanfei obtém a quantidade máxima de Insígnias de Chamas e Efeito de Clarão. Clarão Possui os seguintes efeitos: Yanfei obtém uma Insígnia de Chamas em cada..."
      },
      {
        "kind": "a1",
        "name": "Clausulas Relacionais",
        "text": "Quando o Ataque Carregado de Yanfei consumir uma Insígnia de Chama, cada Insígnia de Chama irá aumentar o Bônus de Dano Pyro de Yanfei em 5% por 6s. Ao lançar novamente o Ataque Carregado durante o período deste efeito, o efeito anterior será dissipado."
      },
      {
        "kind": "a4",
        "name": "Olho de Xiezhi",
        "text": "Quando o Ataque Carregado de Yanfei causa um Dano CRIT, ela causará um Dano Pyro AdE correspondente a 80% do seu Ataque. Este Dano é considerado como Dano de um Ataque Carregado."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Yanfei para aplicar Pyro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Contrato Vinculativo após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Pyro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · A Lei Não Perdoa",
        "Quando Yanfei realiza um Ataque Carregado, cada Insígnia de Chamas que ela possuir aumenta sua Resistência Contra Interrupção enquanto ataca, e também reduz o consumo de Stamina desse Ataque Carregado em 10%."
      ],
      [
        "C2 · Direito de Interpretação Final",
        "A Taxa CRIT dos Ataques Carregados de Yanfei aumenta em 20% contra inimigos com menos de 50% de Vida."
      ],
      [
        "C3 · Selado sobre Fogo",
        "Aumenta o nível da Habilidade Édito Assinado em 3. O nível máximo é 15."
      ],
      [
        "C4 · Boa Autoridade",
        "Ao lançar o Contrato Vinculativo: Gera um Escudo que absorve Dano com base em 45% da Vida Máxima, com duração de 15s. Esse Escudo tem eficiência de 250% contra Dano Pyro."
      ],
      [
        "C5 · Respeitando a Declaração Juramentada",
        "Aumenta o nível da Habilidade Contrato Vinculativo em 3. O nível máximo é 15."
      ],
      [
        "C6 · Uma Cláusula Adicional",
        "Aumenta a capacidade máxima de Insígnia de Chamas que Yanfei pode ter em 1."
      ]
    ],
    "strengths": [
      "Aplicação Pyro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Bônus de Dano Pyro e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "bennett",
        "why": "Fornece +1.000+ ATQ Plano, cura e Ressonância Pyro (+25% ATQ)."
      },
      {
        "slug": "citlali",
        "why": "Habilita Fusão com escudo e redução de Resistência Pyro."
      }
    ]
  },
  {
    "slug": "yoimiya",
    "name": "Yoimiya",
    "epithet": "Dança das Chamas",
    "rarity": 5,
    "element": "Pyro",
    "weapon": "Arco",
    "role": "DPS em Campo",
    "region": "Inazuma",
    "constellationName": "Carassius Auratus",
    "stats": {
      "hp": 10164,
      "atk": 323,
      "def": 615,
      "ascension": "+19,2% Taxa Crítica"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Pyro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Yoimiya (5★ Pyro · Arco) atua como dps em campo em composições de Inazuma, combinando aplicação Pyro com escalonamento de +19,2% Taxa Crítica.",
    "about": "Dona da Fogos de Artifício Naganohara. Conhecida como \"Rainha do Festival de Verão\", ela é excelente na criação de fogos de artifício que simbolizam a esperança e sonhos das pessoas.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Yoimiya na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Pirotecnia",
        "text": "Ataque Normal Realiza até 5 disparos consecutivos com um arco. Ataque Carregado Realiza um Disparo com Mira mais preciso com Dano aumentado. Ao mirar, uma aura flamejante acumulará na ponta da flecha antes de ser disparada. Tem diferentes efeitos baseados em..."
      },
      {
        "kind": "skill",
        "name": "Dança de Fogo Niwabi",
        "text": "Com o fogo de artifício de incenso explodindo no ar, um anel de salitre rodeia Yoimiya. Niwabi Enshou Durante o intervalo de tempo, as flechas disparadas pelo Ataque Normal de Yoimiya serão Flechas Ardentes, causando Dano Pyro, e aumentando o dano causado..."
      },
      {
        "kind": "burst",
        "name": "Saxifraga Ryuukin",
        "text": "Quando sua criação original, a \"Saxifraga Ryuukin\" voa no ar, Yoimiya dispara mísseis flamejantes repletos de surpresas que causam Dano Pyro em uma AdE e marca um dos inimigos atingidos com uma Flama Dourada. Saxifraga Ryuukin Todos os Ataques Normais,..."
      },
      {
        "kind": "a1",
        "name": "Truque da Encrenqueira",
        "text": "Enquanto a Dança de Fogo Niwabi estiver presente, acertos com o Ataque Normal da Yoimiya, irão aumentar 2% do Bônus de Dano Pyro. O efeito dura por 3s e pode ser acumulado em até 10 vezes."
      },
      {
        "kind": "a4",
        "name": "Queimadura de Verão",
        "text": "Todos os personagens da equipe (com exceção da própria Yoimiya) ganharão um aumento de 10% no ATQ por 15s após usar a Saxifraga Ryuukin. Além disso, um bônus adicional de ATQ será adicionado com base no número de cargas do Talento de Ascensão \"Truque da..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Yoimiya para aplicar Pyro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Saxifraga Ryuukin após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Pyro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Ágata Ryuukin",
        "A Flama Dourada criada pela Saxifraga Ryuukin ganha um aumento de 4s de duração. Além disso, quando um inimigo afetado pela Flama Dourada é derrotado, o ATQ da Yoimiya é aumentado em 20% por 20s."
      ],
      [
        "C2 · Procissão de Fogueiras",
        "Dentro de 6s após Yoimiya causar CRIT com o Dano Pyro, Yoimiya obtém 25% de Dano Pyro Adicional. Yoimiya pode obter esse efeito mesmo fora de campo."
      ],
      [
        "C3 · Chamas da Malandra",
        "Aumenta o nível da Dança de Fogo Niwabi em 3 níveis. Sendo o nível máximo de elevação 15."
      ],
      [
        "C4 · Profissional Pirotécnica",
        "Quando a Flama Dourada da Yoimiya explode, restaura a Recarga da Dança de Fogo Niwabi em 1.2s."
      ],
      [
        "C5 · Véspera de um Festival de Verão",
        "Aumenta o nível da Saxifraga Ryuukin em 3 níveis. Sendo o nível máximo de elevação 15."
      ],
      [
        "C6 · Chuva de Meteoros de Naganohara",
        "Durante a Dança de Fogo Niwabi, os Ataques Normais de Yoimiya têm 50% de chance de disparar uma Flecha Ardente extra que causa 60% de seu Dano original. Este Dano é considerado Dano de Ataque Normal."
      ]
    ],
    "strengths": [
      "Aplicação Pyro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +19,2% Taxa Crítica e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "bennett",
        "why": "Fornece +1.000+ ATQ Plano, cura e Ressonância Pyro (+25% ATQ)."
      },
      {
        "slug": "citlali",
        "why": "Habilita Fusão com escudo e redução de Resistência Pyro."
      }
    ]
  },
  {
    "slug": "thoma",
    "name": "Thoma",
    "epithet": "Protetor de Longe",
    "rarity": 4,
    "element": "Pyro",
    "weapon": "Lança",
    "role": "Sub-DPS Fora de Campo",
    "region": "Inazuma",
    "constellationName": "Rubeum Scutum",
    "stats": {
      "hp": 10331,
      "atk": 202,
      "def": 751,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Pyro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Thoma (4★ Pyro · Lança) atua como sub-dps fora de campo em composições de Inazuma, combinando aplicação Pyro com escalonamento de +24,0% ATQ.",
    "about": "O Empregado do Clã Kamisato e animado Mediador de Inazuma.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Thoma na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Poder da Lança Veloz",
        "text": "Ataque Normal Realiza até 4 golpes com a lança. Ataque Carregado Consome uma certa quantidade de Stamina para se lançar para frente, infligindo Dano em seu trajeto. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo..."
      },
      {
        "kind": "skill",
        "name": "Proteção das Chamas do Destino",
        "text": "Thoma usa a ponta de sua lança como apoio para canalizar as chamas e executar um chute que causa Dano Pyro em uma AdE e desencadear uma Barreira Flamejante defensiva. No momento em que é desencadeada, a Barreira concederá a Thoma Infusão Pyro. A Absorção de..."
      },
      {
        "kind": "burst",
        "name": "Grande Armadura Flamejante",
        "text": "Thoma gira sua lança, retalhando através de seus adversários com fogos abrasadores que causam Dano Pyro em uma AdE que se entrelaçam e criam uma Armadura Flamejante. Armadura Flamejante Os Ataques Normais dos personagens ativos afetados pela Armadura..."
      },
      {
        "kind": "a1",
        "name": "Armadura Imbricada",
        "text": "Quando o seu próprio personagem ativo no campo de batalha obter ou renovar uma Barreira Flamejante, a Força do Escudo será aumentada em 5% e terá duração de 6s. Esse efeito pode ser desencadeado no máximo uma vez a cada 0.3s, podendo acumular até 5 vezes."
      },
      {
        "kind": "a4",
        "name": "Ataque Incinerador",
        "text": "O Dano causado pelo Colapso Ardente da Grande Armadura Flamejante é aumentado em 2.2% baseado na Vida Máxima de Thoma."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Thoma para aplicar Pyro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Grande Armadura Flamejante após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Pyro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · O Dever de Um Amigo",
        "Quando uma Barreira Flamejante proteger contra Dano qualquer personagem que não seja Thoma, então a própria Proteção das Chamas do Destino dele irá diminuir seu Tempo de Recarga em 3s, enquanto sua própria Grande..."
      ],
      [
        "C2 · Servente Hábil",
        "Aumenta a duração da Grande Armadura Flamejante em 3s."
      ],
      [
        "C3 · Vontade Resoluta",
        "Aumenta o Nível da Proteção das Chamas do Destino em 3. O Nível máximo de elevação é 15."
      ],
      [
        "C4 · Plano a Longo Prazo",
        "Após lançar Grande Armadura Flamejante, Thoma regenerará 15 pontos de Energia Elemental."
      ],
      [
        "C5 · Fogo Incontrolável",
        "Aumenta o nível da Grande Armadura Flamejante em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Coração Fervoroso",
        "Quando uma Barreira Flamejante é obtida ou redefinida, o Dano causado por Ataques Normais, Carregados e Imersivos de todos os membros da equipe é aumentado em 15% por 6s."
      ]
    ],
    "strengths": [
      "Aplicação Pyro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "bennett",
        "why": "Fornece +1.000+ ATQ Plano, cura e Ressonância Pyro (+25% ATQ)."
      },
      {
        "slug": "citlali",
        "why": "Habilita Fusão com escudo e redução de Resistência Pyro."
      }
    ]
  },
  {
    "slug": "eula",
    "name": "Eula",
    "epithet": "Dança da Onda Quebradora",
    "rarity": 5,
    "element": "Cryo",
    "weapon": "Espadão",
    "role": "DPS em Campo",
    "region": "Mondstadt",
    "constellationName": "Aphros Delos",
    "stats": {
      "hp": 13226,
      "atk": 342,
      "def": 751,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Eula (5★ Cryo · Espadão) atua como dps em campo em composições de Mondstadt, combinando aplicação Cryo com escalonamento de +38,4% Dano Crítico.",
    "about": "A Cavaleira das Ondas, uma descendente da antiga aristocracia, e a Capitã de Reconhecimento dos Cavaleiros de Favonius. A razão pela qual uma descendente dos antigos nobres poderia se juntar aos Cavaleiros permanece um grande mistério em Mondstadt até os dias de hoje.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Eula na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Técnica da Espada de Favonius - Nobreza",
        "text": "Ataque Normal Realiza até 5 golpes consecutivos. Ataque Carregado Drena Stamina ao longo do tempo para realizar cortes contínuos. Ao final da sequência, realiza um corte ainda mais poderoso. Ataque Imersivo Mergulha em pleno ar para golpear o chão,..."
      },
      {
        "kind": "skill",
        "name": "Vórtice Gelado",
        "text": "Um frio glacial e uma dança ágil de espadas. Pressionar Faz um golpe rápido que causa Dano Cryo. Quando acerta nos inimigos, Eula ganha 1 Coração Impassível que se acumula no máximo 2 vezes e só pode ser acumulado 1 vez a cada 0.3s. Coração Impassível Aumenta..."
      },
      {
        "kind": "burst",
        "name": "Espada das Ondas Congeladas",
        "text": "Eula brande seu Espadão, causando Dano Cryo a oponentes próximos e criando uma Espada Luminosa que a segue por uma duração de até 7s. Enquanto estiver presente, a Espada Luminosa aumenta a Resistência Contra Interrupção de Eula. Quando os Ataques Normais,..."
      },
      {
        "kind": "a1",
        "name": "Geada Turbulenta",
        "text": "Se quando você mantiver pressionado para liberar o Vórtice Gelado e consumir 2 acúmulos de Corações Impassíveis de uma vez, criará uma Espada Luminosa fragmentada que explodirá imediatamente, causando Dano Físico em quantidade equivalente a 50% do Dano Básico..."
      },
      {
        "kind": "a4",
        "name": "Desejo de Lutar",
        "text": "Quando a Espada das Ondas Congeladas é lançada, a Recarga do Vórtice Gelado é redefinida e Eula ganha 1 acúmulo de Coração Impassível."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Eula para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Espada das Ondas Congeladas após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Ilusão da Maré de Luz",
        "Após consumir o efeito de Coração Impassível de Vórtice Gelado, o Dano Adicional do Dano Físico de Eula aumenta em 30% por 6s. Sempre que consumir uma carga de Coração Impassível essa duração de efeito prolongará 6s, no..."
      ],
      [
        "C2 · Garota da Espuma do Mar",
        "Diminui o tempo de recarga ao manter pressionado Vórtice Gelado, tornando esse tempo igual ao tempo de recarga de pressionar."
      ],
      [
        "C3 · Sangue de Lawrence",
        "Aumenta o nível da Habilidade Espada das Ondas Congeladas em 3. O nível máximo de aumento é 15."
      ],
      [
        "C4 · A Obstinação da Sensação de Inferioridade",
        "A Espada Luminosa tem um aumento de 25% de Dano contra inimigos com menos de 50% de Vida."
      ],
      [
        "C5 · Qualidade de Cavaleira",
        "Aumenta o nível da Habilidade Vórtice Gelado em 3. O nível máximo de aumento é 15."
      ],
      [
        "C6 · Obrigações Aristocráticas",
        "A Espada Luminosa criada pela Espada das Ondas Congeladas faz obter imediatamente 5 acúmulos de Energia. Quando os Ataques Normais, Habilidades Elementais ou Supremos causam Dano, seus acúmulos tem uma chance de 50% de..."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "sayu",
    "name": "Sayu",
    "epithet": "Mujina Ninja",
    "rarity": 4,
    "element": "Anemo",
    "weapon": "Espadão",
    "role": "Sub-DPS Fora de Campo",
    "region": "Inazuma",
    "constellationName": "Nyctereutes Minor",
    "stats": {
      "hp": 11854,
      "atk": 244,
      "def": 745,
      "ascension": "+96 Proficiência Elemental"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Sayu (4★ Anemo · Espadão) atua como sub-dps fora de campo em composições de Inazuma, combinando aplicação Anemo com escalonamento de +96 Proficiência Elemental.",
    "about": "Uma ninja pertencente ao Shiyuumatsu-Ban que parece sempre não ter dormido o suficiente.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Sayu na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lâmina de Ninja Shiyuumatsu-Ban",
        "text": "Ataque Normal Realiza até 4 golpes consecutivos. Ataque Carregado Drena Stamina ao longo do tempo para realizar um ataque giratório contínuo contra todos os inimigos próximos. Ao final da sequência, realiza um corte poderoso. Ataque Imersivo Mergulha em pleno..."
      },
      {
        "kind": "skill",
        "name": "Arte Yoohoo: Ataque Fuuin",
        "text": "A técnica especial das Artes Ninja Yoohoo! Uma técnica veloz como um raio que circula por todo o campo! Forma uma Roda Fuufuu e colide nos inimigos em alta velocidade, causando Dano Anemo. Quando a duração termina, lança um Chute da Roda Fuufuu, causando Dano..."
      },
      {
        "kind": "burst",
        "name": "Arte Yoohoo: Agitação Mujina",
        "text": "Outra técnica muito especial das Artes Ninja Yoohoo! Ela invoca um par de mãos ajudantes para Sayu. Inflige Dano Anemo aos inimigos ao redor e cura todos os personagens da equipe ao redor. A quantidade de Vida restaurada é baseada no ATQ de Sayu. A habilidade..."
      },
      {
        "kind": "a1",
        "name": "Alguém Mais Adequado",
        "text": "Quando Sayu desencadeia uma reação de Redemoinho ou Redemoinho Estelar, enquanto ela estiver no campo de batalha, ela cura todos os seus personagens e aliados próximos em 300 de Vida. Ela também curará um adicional de 1.2 de Vida para cada ponto de..."
      },
      {
        "kind": "a4",
        "name": "Não Tem Trabalho Hoje!",
        "text": "O Daruma Muji-Muji invocado pela Arte Yoohoo: Agitação Mujina ganha os seguintes efeitos: Quando um personagem é curado, outros personagens próximos a ele e em combate recuperam uma quantidade de Vida de 20% do que foi recuperado pelo primeiro personagem...."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Sayu para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Arte Yoohoo: Agitação Mujina após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Técnica de Multitarefa",
        "O Daruma Muji-Muji criado por Arte Yoohoo: Agitação Mujina ignora os limites de Vida e pode simultaneamente atacar inimigos próximos e curar personagens."
      ],
      [
        "C2 · Fora do Meu Caminho!",
        "Arte Yoohoo: Ataque Fuuin obtém os seguintes efeitos: ·Quando pressiona para lançar, o Dano causado por Chute da Roda Fuufuu aumenta 3.3%; ·A cada 0.5s no estado da Roda Fuufuu aumenta o Dano de Chute da Roda Fuufuu por..."
      ],
      [
        "C3 · Deixe para o Bunshin",
        "Aumenta o nível da Arte Yoohoo: Agitação Mujina em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Novo Método de Ser Preguiçosa",
        "Sayu regenera 1.2 de Energia quando ela desencadeia uma reação de Redemoinho ou Redemoinho Estelar. Este efeito ocorre uma vez a cada 2s."
      ],
      [
        "C5 · A Velocidade Vem Primeiro",
        "Aumenta o nível da Arte Yoohoo: Ataque Fuuin em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Só Mais Cinco Minutinhos",
        "O Ataque e Recuperação de Daruma Muji-Muji criado por Arte Yoohoo: Agitação Mujina de Sayu agora beneficiam também de sua Proficiência Elemental. Cada ponto de Proficiência Elemental irá produzir os seguintes efeitos:..."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +96 Proficiência Elemental e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "sangonomiya-kokomi",
    "name": "Sangonomiya Kokomi",
    "epithet": "Pérolas de Sabedoria",
    "rarity": 5,
    "element": "Hydro",
    "weapon": "Catalisador",
    "role": "DPS em Campo",
    "region": "Inazuma",
    "constellationName": "Dracaena Somnolenta",
    "stats": {
      "hp": 13471,
      "atk": 234,
      "def": 657,
      "ascension": "+28,8% Bônus de Dano Hydro"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Hydro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Sangonomiya Kokomi (5★ Hydro · Catalisador) atua como dps em campo em composições de Inazuma, combinando aplicação Hydro com escalonamento de +28,8% Bônus de Dano Hydro.",
    "about": "A Sacerdotisa Divina da Ilha Watatsumi. Todos os assuntos da ilha estão na ponta dos dedos desta jovem senhorita.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Sangonomiya Kokomi na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Forma da Água",
        "text": "Ataque Normal Realiza até 3 ataques consecutivos que assumem a forma de peixes nadando, infligindo Dano Hydro. Ataque Carregado Consome uma certa quantidade de Stamina para infligir Dano Hydro em uma AdE após um curto período de canalização. Ataque Imersivo..."
      },
      {
        "kind": "skill",
        "name": "Juramento Kurage",
        "text": "Invoca \"Bake-Kurage\" criado a partir da água que pode curar seus aliados. Usar essa habilidade irá aplicar o efeito Molhado à Sangonomiya Kokomi. Bake-Kurage Causa Dano Hydro nos inimigos próximos e cura os personagens ativos ao redor com base na Vida Máxima..."
      },
      {
        "kind": "burst",
        "name": "Cerimônia Kaijin",
        "text": "O poder de Watatsumi descende, causando Dano Hydro aos oponentes ao redor, antes de vestir Kokomi em uma Vestimenta Cerimonial feita a partir das águas correntes de Sangonomiya. Vestimenta Cerimonial O Dano do Ataque Normal, Ataque Carregado, e do Bake-Kurage..."
      },
      {
        "kind": "a1",
        "name": "Caixão Haworthia",
        "text": "Se o Bake-Kurage da própria Sangonomiya Kokomi está no campo quando ela usa Cerimônia Kaijin, a duração do Bake-Kurage será redefinida."
      },
      {
        "kind": "a4",
        "name": "Canção das Pérolas",
        "text": "Enquanto vestindo a Vestimenta Cerimonial criada pela Cerimônia Kaijin, o Bônus de Dano dos Ataques Normais e Carregados de Sangonomiya Kokomi ganhos baseado em sua Vida Máxima, receberão um aumento adicional com base em 15% de seu Bônus de Cura."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Sangonomiya Kokomi para aplicar Hydro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Cerimônia Kaijin após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Hydro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · À Beira da Água",
        "Enquanto vestindo a Vestimenta Cerimonial criada pela Cerimônia Kaijin, o Ataque Normal final na combinação de Sangonomiya Kokomi liberará um peixe nadador para causar 30% de sua Vida Máxima como Dano Hydro. Este Dano..."
      ],
      [
        "C2 · Nuvens como Ondas Ondulantes",
        "Sangonomiya Kokomi ganha os seguintes Bônus de Cura em relação a personagens com 50% ou menos de Vida através dos seguintes métodos: Juramento Kurage Bake-Kurage: 4.5% da Vida Máxima. Cerimônia Kaijin Ataques Normais e..."
      ],
      [
        "C3 · A Lua, Um Navio Sobre os Mares",
        "Aumenta o Nível de Cerimônia Kaijin em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · A Lua Contempla as Águas",
        "Enquanto vestindo a Vestimenta Cerimonial criada pela Cerimônia Kaijin, a Vel. de ATQ dos Ataques Normais de Sangonomiya Kokomi é aumentado em 10%, e Ataques Normais que acertarem os oponentes recuperarão 0.8 de Energia..."
      ],
      [
        "C5 · Todos os Rios Fluem para o Mar",
        "Aumenta o Nível de Juramento Kurage em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Sango Isshin",
        "Enquanto vestindo a Vestimenta Cerimonial criada pela Cerimônia Kaijin, Sangonomiya Kokomi ganha 40% de Bônus de Dano Hydro por 4s depois que seu Ataque Normal ou Carregado curar um personagem com 80% ou mais de Vida."
      ]
    ],
    "strengths": [
      "Aplicação Hydro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% Bônus de Dano Hydro e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Amplifica todo o dano da equipe em até +75% e ativa Ressonância Hydro."
      },
      {
        "slug": "kazuha",
        "why": "Agrupa inimigos e corta -40% RES Hydro com Sombra Verde."
      }
    ]
  },
  {
    "slug": "gorou",
    "name": "Gorou",
    "epithet": "Guerreiro Canino",
    "rarity": 4,
    "element": "Geo",
    "weapon": "Arco",
    "role": "DPS em Campo",
    "region": "Inazuma",
    "constellationName": "Canis Bellatoris",
    "stats": {
      "hp": 9570,
      "atk": 183,
      "def": 648,
      "ascension": "+24,0% Bônus de Dano Geo"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Geo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Gorou (4★ Geo · Arco) atua como dps em campo em composições de Inazuma, combinando aplicação Geo com escalonamento de +24,0% Bônus de Dano Geo.",
    "about": "O grande general das tropas da Ilha Watatsumi. Seus subordinados acreditam profundamente nele.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Gorou na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Flechas de Garras Dilacerantes",
        "text": "Ataque Normal Realiza até 4 tiros consecutivos com um arco. Ataque Carregado Dispara um Tiro com Mira mais preciso e com Dano aumentado. Ao mirar, Pedras Cristalizadas irão se acumular na ponta da flecha. Uma flecha em Pedras Cristalizadas completamente..."
      },
      {
        "kind": "skill",
        "name": "Defesa Concentrada Inuzaka",
        "text": "Causa Dano Geo em uma AdE e levanta o Estandarte do General. Estandarte do General Fornece os seguintes bônus com base no número de membros da equipe que são do Elemento Geo: Ter 1 membro da equipe do Elemento Geo concede o efeito \"Robusto\": Bônus de DEF. Ter..."
      },
      {
        "kind": "burst",
        "name": "Juuga: Para a Vitória",
        "text": "Demonstrando seu valor como general, Gorou causa Dano Geo em uma AdE e cria um campo conhecido como a Glória do General para animar seus companheiros. Glória do General Este campo tem as seguintes propriedades: Este campo tem efeitos idênticos aos do..."
      },
      {
        "kind": "a1",
        "name": "Contra o Vento e a Maré",
        "text": "Nos 12 segundos seguintes de lançar Juuga: Para a Vitória, a DEF de todos os membros da equipe ao redor será aumentada em 25%."
      },
      {
        "kind": "a4",
        "name": "Um Favor Recíproco",
        "text": "Gorou recebe os seguintes Bônus de Dano aos seus ataques baseado em sua DEF: Defesa Concentrada Inuzaka aumenta o Dano da habilidade em 156% da sua DEF. Juuga: Para a Vitória aumenta o Dano da habilidade e do Colapso Cristalino em 15.6% da DEF."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Gorou para aplicar Geo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Juuga: Para a Vitória após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Geo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sussurro Noturno na Floresta Ecoante",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Pergaminho do Herói da Cidade de Cinzas",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Pegureiro Veloz: Rápido como o Vento",
        "Quando um personagem (que não seja o Gorou) causar Dano Geo dentro da AdE do Estandarte do General ou da Glória do General criado por Gorou, o Tempo de Recarga da Defesa Concentrada Inuzaka de Gorou é reduzido em 2s...."
      ],
      [
        "C2 · Pegureiro Sentado: Firme Feito a Rocha",
        "Enquanto Glória do General estiver ativa, sua duração é estendida em 1s quando um personagem ativo próximo obtém um Fragmento Elemental de uma reação de Cristalização, ou desencadeia uma Reação de Cristalização Lunar...."
      ],
      [
        "C3 · Pegureiro Feroz: Feroz como o Fogo",
        "Aumenta o nível da Defesa Concentrada Inuzaka em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Pegureiro Bebedor: Quente como a água",
        "Quando Glória do General está nos estados de \"Inquebrável\" ou \"Destruidor\", ela também curará o personagem ativo dentro de sua AdE a cada 1,5s por 50% da DEF de Gorou."
      ],
      [
        "C5 · Pegureiro Atacante: Força Trovejante",
        "Aumenta o nível do Juuga: Para a Vitória em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Pegureiro Valente: Lealdade Montanhosa",
        "Dentro de 12 segundos após lançar a Defesa Concentrada Inuzaka ou Juuga: Para a Vitória, de acordo com o nível da área no momento do lançamento, o Dano CRIT de Dano Geo de todos os personagens da equipe que se..."
      ]
    ],
    "strengths": [
      "Aplicação Geo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Bônus de Dano Geo e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "xilonen",
        "why": "Reduz -36% RES Geo/Elemental, cura e ativa Ressonância Geo."
      },
      {
        "slug": "bennett",
        "why": "Entrega ATQ Plano elevado para habilidades e golpes críticos."
      }
    ]
  },
  {
    "slug": "kujou-sara",
    "name": "Kujou Sara",
    "epithet": "Flecha de Penas de Corvo",
    "rarity": 4,
    "element": "Electro",
    "weapon": "Arco",
    "role": "Sub-DPS Fora de Campo",
    "region": "Inazuma",
    "constellationName": "Flabellum",
    "stats": {
      "hp": 9570,
      "atk": 195,
      "def": 628,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Electro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Kujou Sara (4★ Electro · Arco) atua como sub-dps fora de campo em composições de Inazuma, combinando aplicação Electro com escalonamento de +24,0% ATQ.",
    "about": "General da Comissão Tenryou. Audaciosa, decisiva e habilidosa em batalha.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Kujou Sara na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Tiro com Arco Tengu",
        "text": "Ataque Normal Realiza até 5 tiros consecutivos com um arco. Ataque Carregado Dispara um Tiro com Mira mais preciso e com Dano aumentado. Ao mirar, relâmpagos crepitantes irão se acumular na ponta da flecha. Uma flecha de relâmpago completamente carregada..."
      },
      {
        "kind": "skill",
        "name": "Invocação da Tempestade Tengu",
        "text": "Retira-se rapidamente com a velocidade de um tengu, invocando a proteção da Pena do Corvo. Ganha a Proteção da Pena do Corvo por 18s, e quando a Kujou Sara dispara um tiro com mira totalmente carregada, a Proteção da Pena do Corvo será consumida, e deixará..."
      },
      {
        "kind": "burst",
        "name": "Subjugação: Koukou Sendou",
        "text": "Lança um Tengu Juurai: Destruidor de Titãs, causando Dano Electro em uma AdE. Depois disso, Tengu Juurai: Destruidor de Titãs irá se espalhar em 4 Tengu Juurai: Aglomerado de Tempestades consecutivos, causando Dano Electro em uma AdE. Tengu Juurai: Destruidor..."
      },
      {
        "kind": "a1",
        "name": "Imovível",
        "text": "Enquanto estiver no estado de Proteção da Pena do Corvo concedido pela Invocação da Tempestade Tengu, o tempo do Disparo com Mira é reduzido em 60%."
      },
      {
        "kind": "a4",
        "name": "Decorum",
        "text": "Quando Tengu Juurai: Emboscada atinge os oponentes, Kujou Sara irá restaurar 1.2 de Energia para todos os membros da equipe para cada 100% de Recarga de Energia que ela tiver. Este efeito pode ser acionado uma vez a cada 3s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Kujou Sara para aplicar Electro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Subjugação: Koukou Sendou após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Electro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Olho do Corvo",
        "Quando Tengu Juurai concede aos personagens Bônus de ATQ ou acerta oponentes, o Tempo de Recarga da Invocação da Tempestade Tengu é diminuído em 1s. Este efeito pode ser desencadeado uma vez a cada 3s."
      ],
      [
        "C2 · Asas Negras",
        "Lançar a Invocação da Tempestade Tengu deixará uma Pena do Corvo mais fraca na posição original de Kujou Sara, que causará 30% do seu Dano original."
      ],
      [
        "C3 · Guerra Interna",
        "Aumenta o Nível de Subjugação: Koukou Sendou em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Prova Conclusiva",
        "O número de Tengu Juurai: Aglomerados de Tempestades liberados pela Subjugação: Koukou Sendou é aumentada para 6."
      ],
      [
        "C5 · Soletrador de Feitiços",
        "Aumenta o Nível de Invocação da Tempestade Tengu em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Meu Mundo",
        "O Dano Electro dos personagens que tiveram seus ATQs aumentados pelo Tengu Juurai tem seu Dano CRIT aumentado em 60%."
      ]
    ],
    "strengths": [
      "Aplicação Electro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "fischl",
        "why": "Bateria Electro fora de campo com altíssimo dano contínuo."
      },
      {
        "slug": "nahida",
        "why": "Mantém aura Dendro para reações constantes de Intensificar."
      }
    ]
  },
  {
    "slug": "arataki-itto",
    "name": "Arataki Itto",
    "epithet": "Heroísmo de Hanamizaka",
    "rarity": 5,
    "element": "Geo",
    "weapon": "Espadão",
    "role": "DPS em Campo",
    "region": "Inazuma",
    "constellationName": "Taurus Iracundus",
    "stats": {
      "hp": 12858,
      "atk": 227,
      "def": 959,
      "ascension": "+19,2% Taxa Crítica"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Geo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Arataki Itto (5★ Geo · Espadão) atua como dps em campo em composições de Inazuma, combinando aplicação Geo com escalonamento de +19,2% Taxa Crítica.",
    "about": "O primeiro e maior chefe da Gangue Arataki, famosa em Hanamizaka, na cidade de Inazuma... Espere, o quê? Nunca ouviu falar deles? Sério?",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Arataki Itto na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lenda do Combate",
        "text": "Ataque Normal Realiza até 4 golpes consecutivos. Quando seu 2º e 4º ataque atingirem os oponentes, Itto vai gerar 1 e 2 cargas de Superforça Superlativa respectivamente. Máximo de 5 cargas. O acionamento deste efeito reiniciará a duração atual de qualquer..."
      },
      {
        "kind": "skill",
        "name": "Masatsu Zetsugi: Explosão Akaushi!",
        "text": "Lança Ushi, o jovem touro akaushi e membro auxiliar da Gangue Arataki, causando Dano Geo nos oponentes! Quando Ushi atingir os oponentes, concederá a Arataki Itto 1 carga de Superforça Superlativa. Ushi permanecerá no campo e fornecerá apoio das seguintes..."
      },
      {
        "kind": "burst",
        "name": "Descendência Real: Contemplem, Itto o Maligno!",
        "text": "É hora de mostrar a eles o poder da Gangue Arataki! Por um tempo, Itto deixa seu Rei Oni Furioso interior emergir, usando seu Rei Oni Kanabou em batalha. Este estado tem as seguintes propriedades especiais: Ataques Normais, Carregados e Imersivos serão..."
      },
      {
        "kind": "a1",
        "name": "Arataki Ichiban",
        "text": "Quando Arataki Itto usa consecutivos Arataki Kesagiri, ele obtém os seguintes efeitos: Cada corte faz com que os cortes subsequentes tenham 10% a mais de Vel. de ATQ. Vel. de ATQ máxima é aumentada em 30%. Aumenta sua resistência à interrupção. Estes efeitos..."
      },
      {
        "kind": "a4",
        "name": "Linhagem do Oni Carmesim",
        "text": "Dano do Arataki Kesagiri é aumentado em 35% da DEF de Arataki Itto."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Arataki Itto para aplicar Geo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Descendência Real: Contemplem, Itto o Maligno! após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Geo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sussurro Noturno na Floresta Ecoante",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Pergaminho do Herói da Cidade de Cinzas",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Fique um Tempo e Escute",
        "Ao lançar Descendência Real: Contemplem, Itto o Maligno!, Arataki Itto obtém 2 cargas de Superforça Superlativa. Após 1s, Arataki Itto obtém outra carga de Superforça Superlativa a cada 0,5s, durante 1,5s."
      ],
      [
        "C2 · Juntem-se, Hora da Briga!",
        "Após usar Descendência Real: Contemplem, Itto o Maligno!, cada membro da equipe cujo elemento seja Geo irá diminuir o Tempo de Recarga desta habilidade em 1.5s e restaurar 6 de Energia Elemental para Arataki Itto. Um..."
      ],
      [
        "C3 · Lá Vem o Touro!",
        "Aumenta o nível da Masatsu Zetsugi: Explosão Akaushi! em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Cárcere Privado",
        "Depois que o \"Rei Oni Furioso\" aplicado pela Descendência Real: Contemplem, Itto o Maligno! terminar, a DEF e o ATQ de todos os personagens da equipe que se encontrarem próximos aumentará em 20% durante 10 segundos."
      ],
      [
        "C5 · 10 Anos de Fama de Hanamizaka",
        "Aumenta o nível da Descendência Real: Contemplem, Itto o Maligno! em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Arataki Itto, Presente!",
        "Os Ataques Carregados de Arataki Itto causam 70% a mais de Dano CRIT. Além disso, quando ele usa Arataki Kesagiri, ele tem 50% de chance de não consumir cargas de Superforça Superlativa."
      ]
    ],
    "strengths": [
      "Aplicação Geo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +19,2% Taxa Crítica e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "xilonen",
        "why": "Reduz -36% RES Geo/Elemental, cura e ativa Ressonância Geo."
      },
      {
        "slug": "bennett",
        "why": "Entrega ATQ Plano elevado para habilidades e golpes críticos."
      }
    ]
  },
  {
    "slug": "yae-miko",
    "name": "Yae Miko",
    "epithet": "Diversão Astuta",
    "rarity": 5,
    "element": "Electro",
    "weapon": "Catalisador",
    "role": "DPS em Campo",
    "region": "Inazuma",
    "constellationName": "Divina Vulpes",
    "stats": {
      "hp": 10372,
      "atk": 340,
      "def": 569,
      "ascension": "+19,2% Taxa Crítica"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Electro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Yae Miko (5★ Electro · Catalisador) atua como dps em campo em composições de Inazuma, combinando aplicação Electro com escalonamento de +19,2% Taxa Crítica.",
    "about": "A Senhorita Guuji do Grande Santuário Narukami, e também a Editora-Chefe da Editora Yae. Por trás de sua bela aparência escondem-se sabedoria e astúcia inimagináveis.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Yae Miko na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Kitsune Devora-pecados",
        "text": "Ataque Normal Evoca espíritos kitsune que realizam até 3 ataques que infligem Dano Electro. Ataque Carregado Consome uma certa quantidade de Stamina que inflige Dano Electro em uma AdE após um curto período de canalização. Ataque Imersivo Reunindo o poder do..."
      },
      {
        "kind": "skill",
        "name": "Evocação Yakan: Sesshou Sakura",
        "text": "Para Yae, as coisas que podem ser resolvidas ao invocar os espíritos não precisam ser feitas pessoalmente. Ela se move rapidamente, deixando uma Sesshou Sakura para trás. Sesshou Sakura Tem as seguintes propriedades: · Ataca um inimigo próximo periodicamente..."
      },
      {
        "kind": "burst",
        "name": "Grande Arte Secreta: Tenko Kenshin",
        "text": "A lenda da \"kitsunetsuki\", ou a manifestação do poder kitsune, é uma das lendas de Inazuma. Dentre elas, a da Kitsune Celestial é considerada especial, caindo sobre os inimigos do Grande Santuário Narukami sob a forma de relâmpagos, causando Dano Electro em..."
      },
      {
        "kind": "a1",
        "name": "Sombra Sagrada",
        "text": "Ao lançar Grande Arte Secreta: Tenko Kenshin, cada Sesshou Sakura destruída redefinirá o Tempo de Recarga de uma carga de Evocação Yakan: Sesshou Sakura."
      },
      {
        "kind": "a4",
        "name": "Bênção Iluminada",
        "text": "Cada ponto de Proficiência Elemental que Yae Miko possui aumenta o Dano infligido por Sesshou Sakura em 0.15%."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Yae Miko para aplicar Electro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Grande Arte Secreta: Tenko Kenshin após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Electro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Oferenda Yakan",
        "Cada vez que Grande Arte Secreta: Tenko Kenshin desencadeia Relâmpago de Kitsune Celestial, Yae Miko regenera para ela mesma 8 pontos de Energia Elemental."
      ],
      [
        "C2 · Uivos ao Luar",
        "Sesshou Sakura inicia no Nível 2 quando é criada. O nível máximo é aumentado para 4, e a AdE de seu ataque aumenta em 60%."
      ],
      [
        "C3 · Sete Transformações",
        "Aumenta o nível de Evocação Yakan: Sesshou Sakura em 3. Nível máximo é 15."
      ],
      [
        "C4 · Canalização da Sakura",
        "Depois de o raio de Sesshou Sakura atingir os inimigos, todos os personagens próximos da equipe obterão 20% de Bônus de Dano Electro por 5s."
      ],
      [
        "C5 · Escárnio Implacável",
        "Aumenta o nível de Grande Arte Secreta: Tenko Kenshin em 3. Nível máximo é 15."
      ],
      [
        "C6 · Técnica Proibida: Massacre",
        "Quando a Sesshou Sakura ataca os inimigos, ignora 60% de sua DEF."
      ]
    ],
    "strengths": [
      "Aplicação Electro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +19,2% Taxa Crítica e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "fischl",
        "why": "Bateria Electro fora de campo com altíssimo dano contínuo."
      },
      {
        "slug": "nahida",
        "why": "Mantém aura Dendro para reações constantes de Intensificar."
      }
    ]
  },
  {
    "slug": "shikanoin-heizou",
    "name": "Shikanoin Heizou",
    "epithet": "Mente Condizente",
    "rarity": 4,
    "element": "Anemo",
    "weapon": "Catalisador",
    "role": "DPS em Campo",
    "region": "Inazuma",
    "constellationName": "Cervus Minor",
    "stats": {
      "hp": 10657,
      "atk": 225,
      "def": 684,
      "ascension": "+24,0% Bônus de Dano Anemo"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Shikanoin Heizou (4★ Anemo · Catalisador) atua como dps em campo em composições de Inazuma, combinando aplicação Anemo com escalonamento de +24,0% Bônus de Dano Anemo.",
    "about": "Um jovem e talentoso detetive da Comissão Tenryou. Tem uma intuição astuta e aguçada.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Shikanoin Heizou na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Arte Marcial Fudou",
        "text": "Ataque Normal Realiza até 5 ataques de punhos de vento, infligindo Dano Anemo. Ataque Carregado Consome uma certa quantidade de Stamina que inflige Dano Anemo com um chute de varredura. Ataque Imersivo Convoca o poder do vento para si, Heizou mergulha ao chão..."
      },
      {
        "kind": "skill",
        "name": "Soco Cardíaco",
        "text": "Pressionar Usa o vento para realizar o Soco Cardíaco que inflige Dano Anemo. Manter Pressionado Acumula poder e desfere um soco ainda mais forte. Enquanto carrega, obterá o efeito \"Declinação\" que fortalece o Soco Cardíaco: Ao lançar a Habilidade ou quando a..."
      },
      {
        "kind": "burst",
        "name": "Chute Turbilhão",
        "text": "Salta no ar e usa a Bomba de Vácuo Fudou para chutar seus inimigos explosivamente. Ao atingir os inimigos, a Bomba de Vácuo Fudou gerará um Túnel de Vento Repreendedor que atrairá inimigos e objetos próximos, infligindo Dano Anemo em AdE. Quando a Bomba de..."
      },
      {
        "kind": "a1",
        "name": "Prática Paradoxal",
        "text": "Quando Shikanoin Heizou está ativo no campo de batalha e desencadeia a reação de Redemoinho ou Redemoinho Estelar, ele obtém um acúmulo do efeito \"Declinação\" de Soco Cardíaco. Esse efeito pode ser desencadeado uma vez por 0.1 segundo."
      },
      {
        "kind": "a4",
        "name": "Razão Penetradora",
        "text": "Quando Soco Cardíaco atinge o inimigo, aumenta a Proficiência Elemental em 80 pontos para todos os membros da equipe (não inclui Shikanoin Heizou) por 10s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Shikanoin Heizou para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Chute Turbilhão após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Justiça Juvenil",
        "Nos 5s após Shikanoin Heizou ficar ativo no campo de batalha, a Vel. de ATQ do Ataque Normal aumenta 15% e obtém um acúmulo do efeito \"Declinação\" de Soco Cardíaco. Esse efeito pode ser desencadeado uma vez a cada 10s."
      ],
      [
        "C2 · Coleção Investigativa",
        "O efeito de atração Túnel de Vento Repreendedor gerado por Chute Turbilhão é aumentado, e sua duração é prolongada para 1s."
      ],
      [
        "C3 · Livro de Quebra-Cabeças Inextricáveis",
        "Aumenta o nível de Soco Cardíaco em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Coletânea de Calúnias",
        "A primeira explosão de \"Olho do Furacão\" de Chute Turbilhão regenerará 9 pontos de Energia Elemental para Shikanoin Heizou. Toda explosão seguinte regenerará 1.5 de Energia Elemental adicional para Shikanoin Heizou. Um..."
      ],
      [
        "C5 · Arquivo Secreto",
        "Aumenta o nível de Chute Turbilhão em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Casos Curiosos",
        "Ao lançar Soco Cardíaco, cada acúmulo de \"Declinação\" aumentará 4% da Taxa CRIT do Soco Cardíaco atual. Quando possuir \"Convicção\", o Dano CRIT desse Soco Cardíaco aumentará em 32%."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Bônus de Dano Anemo e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "kirara",
    "name": "Kirara",
    "epithet": "Gatinha dos Beirais",
    "rarity": 4,
    "element": "Dendro",
    "weapon": "Espada",
    "role": "Suporte / Buffer",
    "region": "Inazuma",
    "constellationName": "Arcella",
    "stats": {
      "hp": 12180,
      "atk": 223,
      "def": 546,
      "ascension": "+24,0% Vida"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Dendro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Kirara (4★ Dendro · Espada) atua como suporte / buffer em composições de Inazuma, combinando aplicação Dendro com escalonamento de +24,0% Vida.",
    "about": "Uma entregadora do Komaniya Express, empresa de entregas em Inazuma. Uma Nekomata que ama seu trabalho e a sociedade humana.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Kirara na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Estilete",
        "text": "Ataque Normal Realiza até 4 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir 3 golpes rápidos com suas garras. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando Dano aos inimigos ao longo do caminho e..."
      },
      {
        "kind": "skill",
        "name": "Chute Miauteoro",
        "text": "Pressionar Pula em direção ao ar com toda a agilidade de um gato, atravessando arbustos e atingindo seus inimigos com a Cauda Voadora, causando Dano Dendro em AdE e criando um Escudo de Transporte Seguro. Isso também aplica Dendro a Kirara por um curto..."
      },
      {
        "kind": "burst",
        "name": "Arte Secreta: Entrega Urgente",
        "text": "Envia um Pacote de Entrega Especial urgente para os ladrões que devem ser punidos, causando Dano Dendro em AdE. Quando um Pacote de Entrega Especial explode, ele será dividido em várias Ervas de Gato Cardamomo que explodirão e causarão dano ao entrar em..."
      },
      {
        "kind": "a1",
        "name": "Cauda Exorcizante",
        "text": "Quando Kirara entra no Estado Neko de Entregas Urgentes do Chute Miauteoro, cada impacto contra um oponente fornecerá um acúmulo de Pacotes Reforçados. Este efeito pode ser ativado uma vez em cada oponente a cada 0.5s, podendo acumular até 3 vezes. Quando o..."
      },
      {
        "kind": "a4",
        "name": "Deslumbre Oportuno",
        "text": "Cada 1.000 de Vida Máxima que Kirara possuir, aumentará o Dano causado por Chute Miauteoro em 0.4% e o Dano causado por Arte Secreta: Entrega Urgente em 0.3%."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Kirara para aplicar Dendro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Arte Secreta: Entrega Urgente após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Dendro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Memórias da Floresta",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Sonhos Dourados",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Circulação de Materiais",
        "Cada 8.000 de Vida Máxima que Kirara possui fará com que ela crie 1 Erva de Gato Cardamomo extra quando utilizar Arte Secreta: Entrega Urgente. Até 4 ervas extras podem ser criadas dessa forma."
      ],
      [
        "C2 · Embalagem Perfeita",
        "Quando Kirara está no Estado Neko de Entregas Urgentes do Chute Miauteoro, aplica Escudo de Transporte Seguro: Crítico aos aliados que entrarem em contato com ela. A absorção de dano do Escudo de Transporte Seguro:..."
      ],
      [
        "C3 · Reconhecimento Universal",
        "Aumenta o nível do Chute Miauteoro em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Corcel de Skanda",
        "Quando o personagem ativo protegido por Escudo de Transporte Seguro ou Escudo de Transporte Seguro: Crítico atinge oponentes com Ataques Normais, Carregados ou Imersivos, Kirara executa um ataque coordenado utilizando..."
      ],
      [
        "C5 · Mil Milhas por Dia",
        "Aumenta o nível de Arte Secreta: Entrega Urgente em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Infinitas Paisagens no Caminho",
        "Nos 15s após Kirara lançar sua Habilidade Elemental ou Supremo, todos os membros próximos da equipe obtêm 12% de Bônus de Dano de Todos os Elementos."
      ]
    ],
    "strengths": [
      "Aplicação Dendro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Vida e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "nahida",
        "why": "Aplica Dendro em área por 25 s e compartilha até +250 de Proficiência."
      },
      {
        "slug": "kuki-shinobu",
        "why": "Ativa Superflorescimento e mantém a equipe curada."
      }
    ]
  },
  {
    "slug": "aloy",
    "name": "Aloy",
    "epithet": "Salvadora de Outro Mundo",
    "rarity": 5,
    "element": "Cryo",
    "weapon": "Arco",
    "role": "DPS em Campo",
    "region": "Mondstadt",
    "constellationName": "Norta Fortis",
    "stats": {
      "hp": 10899,
      "atk": 234,
      "def": 676,
      "ascension": "+28,8% Bônus de Dano Cryo"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Aloy (5★ Cryo · Arco) atua como dps em campo em composições de Mondstadt, combinando aplicação Cryo com escalonamento de +28,8% Bônus de Dano Cryo.",
    "about": "Era uma pária, agora uma caçadora de uma avidez inigualável. Pronta para fazer a coisa certa com seu arco, a qualquer momento.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Aloy na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Disparos Rápidos",
        "text": "Ataque Normal Realiza até 4 disparos consecutivos com o arco. Ataque Carregado Realiza um ataque Disparo com Mira mais preciso e com mais dano. Enquanto mira, gelo será acumulado na flecha. Uma flecha totalmente carregada causará Dano Cryo. Ataque Imersivo..."
      },
      {
        "kind": "skill",
        "name": "Natureza Gélida",
        "text": "Aloy lança uma Bomba Congelante na direção desejada que explode no impacto, causando Dano Cryo. Depois de explodir, a Bomba Congelante se dividirá em muitas Bombinhas Congelantes que explodirão ao entrar em contato com os oponentes ou após um curto período de..."
      },
      {
        "kind": "burst",
        "name": "Profecias do Alvorecer",
        "text": "Arremessa uma Bateria cheia com Cryo na direção do alvo antes de ligá-la com uma flecha, causando Dano Cryo em uma AdE. Quer \"Zero Dawn\" se refira à esperança ou à extinção, não importa mais. Aloy já salvou seu mundo... E este também tem seus próprios heróis..."
      },
      {
        "kind": "a1",
        "name": "Percepção de Combate",
        "text": "Quando Aloy recebe o efeito de Natureza Gélida da Bobina, seu ATQ é aumentado em 16%, enquanto o ATQ de outros membros da equipe ao redor é aumentado em 8%. Este efeito dura 10s."
      },
      {
        "kind": "a4",
        "name": "Ataque Poderoso",
        "text": "Quando Aloy está sob o efeito de Gelo Rápido proporcionado pela Natureza Gélida, seu Bônus de Dano Cryo aumenta em 3.5% a cada 1s. O máximo de aumento de Bônus de Dano Cryo ganho desta forma é de 35%."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Aloy para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Profecias do Alvorecer após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Estrela de Outro Mundo",
        "Ainda não chegou a hora de iluminar o recanto do céu noturno desta pessoa."
      ],
      [
        "C2 · Estrela de Outro Mundo",
        "Ainda não chegou a hora de iluminar o recanto do céu noturno desta pessoa."
      ],
      [
        "C3 · Estrela de Outro Mundo",
        "Ainda não chegou a hora de iluminar o recanto do céu noturno desta pessoa."
      ],
      [
        "C4 · Estrela de Outro Mundo",
        "Ainda não chegou a hora de iluminar o recanto do céu noturno desta pessoa."
      ],
      [
        "C5 · Estrela de Outro Mundo",
        "Ainda não chegou a hora de iluminar o recanto do céu noturno desta pessoa."
      ],
      [
        "C6 · Estrela de Outro Mundo",
        "Ainda não chegou a hora de iluminar o recanto do céu noturno desta pessoa."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% Bônus de Dano Cryo e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "shenhe",
    "name": "Shenhe",
    "epithet": "Transcendência Solitária",
    "rarity": 5,
    "element": "Cryo",
    "weapon": "Lança",
    "role": "Sub-DPS Fora de Campo",
    "region": "Liyue",
    "constellationName": "Crista Doloris",
    "stats": {
      "hp": 12993,
      "atk": 304,
      "def": 830,
      "ascension": "+28,8% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Shenhe (5★ Cryo · Lança) atua como sub-dps fora de campo em composições de Liyue, combinando aplicação Cryo com escalonamento de +28,8% ATQ.",
    "about": "Uma discípula adepti com um ar muito incomum sobre ela. Tendo passado muito tempo vivendo em isolamento nas montanhas de Liyue, ela se tornou tão fria e distante quanto os próprios adepti.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Shenhe na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Perfuradora do Amanhecer",
        "text": "Ataque Normal Realiza até 5 golpes com a lança. Ataque Carregado Consome uma certa quantidade de Stamina para se lançar para frente, infligindo Dano em seu trajeto. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo..."
      },
      {
        "kind": "skill",
        "name": "Invocação Espiritual",
        "text": "O orvalho gelado, prateado e denso, exorcizará todos os demônios. Concede a todos os personagens próximos o efeito de Pena Gelada, e de acordo com Pressionar ou Manter Pressionado, inflige Dano Cryo de maneiras diferentes. Pressionar Avança para frente com um..."
      },
      {
        "kind": "burst",
        "name": "Encantamento da Donzela Divina",
        "text": "Libera o poder do Talismã de Espírito, permitindo que ande livremente nesta terra, infligindo Dano Cryo em uma AdE. O Talismã de Espírito formará uma AdE em que a RES Cryo e RES Física dos inimigos serão reduzidas, e também infligirá Dano Cryo continuamente..."
      },
      {
        "kind": "a1",
        "name": "Preceito Divino",
        "text": "Personagens ativos no campo de Encantamento da Donzela Divina terão um aumento de Bônus de Dano Cryo de 15%."
      },
      {
        "kind": "a4",
        "name": "Selo da Comunhão Espiritual",
        "text": "Após Shenhe utilizar Invocação Espiritual, ela concederá a todos os membros próximos da equipe os seguintes efeitos: · Pressionar: Aumento de Dano da Habilidade Elemental e do Supremo em 15% por 10s; · Manter Pressionado: o Dano do Ataque Normal, Ataque..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Shenhe para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Encantamento da Donzela Divina após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Clareza do Coração",
        "Invocação Espiritual pode ser utilizada mais uma vez."
      ],
      [
        "C2 · Espírito Centrado",
        "Prolonga a duração de Encantamento da Donzela Divina em 6s. Personagens ativos na AdE da Habilidade infligem 15% a mais de Dano Cryo CRIT."
      ],
      [
        "C3 · Reclusão",
        "Aumenta o nível de Invocação Espiritual em 3. Nível máximo é 15."
      ],
      [
        "C4 · Clarividência",
        "Personagens que estejam sob o efeito de Pena Gelada de Shenhe farão com que, ao desencadearem o Dano Bônus de Pena Gelada, Shenhe obtenha uma carga de Firmamento Gelado: · Quando Shenhe lançar Invocação Espiritual, ela..."
      ],
      [
        "C5 · Divinização",
        "Aumenta o nível de Encantamento da Donzela Divina em 3. Nível máximo de elevação é 15."
      ],
      [
        "C6 · Abandono Místico",
        "Quando personagens desencadeiam os efeitos de Pena Gelada com Ataques Normais e Ataques Carregados, as cargas de Pena Gelada não serão consumidas."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "yun-jin",
    "name": "Yun Jin",
    "epithet": "Palco Lúcida",
    "rarity": 4,
    "element": "Geo",
    "weapon": "Lança",
    "role": "Suporte / Buffer",
    "region": "Liyue",
    "constellationName": "Opera Grandis",
    "stats": {
      "hp": 10657,
      "atk": 191,
      "def": 734,
      "ascension": "+26,7% Recarga de Energia"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Geo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Yun Jin (4★ Geo · Lança) atua como suporte / buffer em composições de Liyue, combinando aplicação Geo com escalonamento de +26,7% Recarga de Energia.",
    "about": "Uma renomada cantora de ópera de Liyue, hábil tanto em dramaturgia quanto em canto. Seu estilo é único, requintado e delicado, exatamente como ela.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Yun Jin na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Golpe das Nuvens",
        "text": "Ataque Normal Realiza até 5 golpes com a lança. Ataque Carregado Consome uma certa quantidade de Stamina para se lançar para frente, infligindo Dano em seu trajeto. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo..."
      },
      {
        "kind": "skill",
        "name": "Abertura Deslumbrante",
        "text": "A Srta. Yun apenas atua no palco, mas realmente sabe usar uma lança. Pressionar Brande sua lança na Forma de Corte das Nuvens, infligindo Dano Geo. Manter Pressionado Assume a posição de Abertura Deslumbrante e inicia um carregamento, formando um escudo. A..."
      },
      {
        "kind": "burst",
        "name": "Bandeira Quebra-Rochas",
        "text": "Causa Dano Geo em uma AdE e dá a todos os personagens da equipe a \"Formação da Bandeira das Nuvens\". Formação da Bandeira das Nuvens Quando causa Dano de Ataque Normal, aumenta o Dano causado com base na DEF da própria Yunjin. O efeito \"Formação da Bandeira..."
      },
      {
        "kind": "a1",
        "name": "Fiel a si mesma",
        "text": "Usar Abertura Deslumbrante no momento correto em que estiver sendo atacada fará com que a Carga Nível 2 de Manter Pressionado seja lançada."
      },
      {
        "kind": "a4",
        "name": "Quebradora de Convenções",
        "text": "Quando a equipe contém personagens de 1/2/3/4 Tipos Elementais diferentes, o Bônus de Dano do Ataque Normal de Formação da Bandeira das Nuvens é aumentado em 2.5%/5%/7.5%/11.5% com base na DEF de Yunjin."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Yun Jin para aplicar Geo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Bandeira Quebra-Rochas após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Geo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sussurro Noturno na Floresta Ecoante",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Pergaminho do Herói da Cidade de Cinzas",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Galope Veloz",
        "O Tempo de Recarga de Abertura Deslumbrante é reduzido em 18%."
      ],
      [
        "C2 · Miríade de Adereços",
        "Quando a Bandeira Quebra-Rochas é usada, o Dano do Ataque Normal de todos os membros da equipe próximos é aumentado em 15% por 12s."
      ],
      [
        "C3 · Bandeira Marítima",
        "Aumenta o nível de Bandeira Quebra-rochas em 3. Nível máximo de elevação é 15."
      ],
      [
        "C4 · Flor e Lutadora",
        "Quando Yunjin desencadeia Cristalização ou Cristalização Lunar, sua DEF aumenta 20% por 12s."
      ],
      [
        "C5 · Fama Mundial",
        "Aumenta o nível de Abertura Deslumbrante em 3. Nível máximo de elevação é 15."
      ],
      [
        "C6 · Harmonia e Decoro",
        "Personagens sob o efeito de Formação da Bandeira das Nuvens terão a Vel. de ATQ de seus Ataques Normais aumentada em 12%."
      ]
    ],
    "strengths": [
      "Aplicação Geo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +26,7% Recarga de Energia e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "xilonen",
        "why": "Reduz -36% RES Geo/Elemental, cura e ativa Ressonância Geo."
      },
      {
        "slug": "bennett",
        "why": "Entrega ATQ Plano elevado para habilidades e golpes críticos."
      }
    ]
  },
  {
    "slug": "kamisato-ayato",
    "name": "Kamisato Ayato",
    "epithet": "Pilar da Fortaleza",
    "rarity": 5,
    "element": "Hydro",
    "weapon": "Espada",
    "role": "DPS em Campo",
    "region": "Inazuma",
    "constellationName": "Cypressus Custos",
    "stats": {
      "hp": 13715,
      "atk": 299,
      "def": 769,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Hydro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Kamisato Ayato (5★ Hydro · Espada) atua como dps em campo em composições de Inazuma, combinando aplicação Hydro com escalonamento de +38,4% Dano Crítico.",
    "about": "O jovem promissor e chefe atual da Comissão Yashiro, é culto e educado, e sempre tem uma forma de fazer as coisas.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Kamisato Ayato na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Arte Kamisato - Giro",
        "text": "Ataque Normal Realiza até 5 golpes de espada. Ataque Carregado Consome uma certa quantidade de Stamina para avançar para frente realizando Iaido. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo do caminho e..."
      },
      {
        "kind": "skill",
        "name": "Arte Kamisato: Beleza Refletida",
        "text": "Kamisato Ayato troca de posição e entra no estado \"Reflexão Torrencial\". Após esta troca, ele deixará uma Ilusão de Água na sua localização original. Após sua formação, a Ilusão de Água explodirá se os oponentes estiverem próximos ou quando sua duração..."
      },
      {
        "kind": "burst",
        "name": "Arte Kamisato: Jardim Aquático",
        "text": "Revela um jardim puro que extingue toda a cacofonia. Enquanto esse espaço existir, Lâminas de Flores de Água constantemente cairão e atacarão os inimigos em sua AdE, infligindo Dano Hydro e aumentando o dano do Ataque Normal dos personagens dentro da AdE. \"Eu..."
      },
      {
        "kind": "a1",
        "name": "Arte Kamisato: Corrente entre Montanhas",
        "text": "Arte Kamisato: Beleza Refletida possui as seguintes propriedades: · Depois de ser lançada, Kamisato Ayato obtém 2 acúmulos de Ondas Brilhantes; · Depois de sua Ilusão de Água explodir, Kamisato Ayato obterá um efeito de Ondas Brilhantes igual ao máximo de..."
      },
      {
        "kind": "a4",
        "name": "Arte Kamisato: Completação da Lua Nascente",
        "text": "Quando Kamisato Ayato está na equipe, mas não ativo no campo de batalha, se sua Energia Elemental for menor que 40 pontos, ele regenerará 2 pontos de Energia Elemental para si mesmo por segundo."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Kamisato Ayato para aplicar Hydro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Arte Kamisato: Jardim Aquático após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Hydro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Reflexo Gracioso",
        "Espada Aquática infligirá 40% a mais de Dano em inimigos com Vida igual ou inferior a 50%."
      ],
      [
        "C2 · Fonte do Mundo",
        "O número máximo de acúmulos de Onda Brilhante é aumentado para 5. Quando Kamisato Ayato possuir pelo menos 3 acúmulos de Ondas Brilhantes, sua Vida Máxima será aumentada em 50%."
      ],
      [
        "C3 · Admiração das Flores",
        "Aumenta o nível de Arte Kamisato: Beleza Refletida em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Fluxo Ininterrupto",
        "Ao usar Arte Kamisato: Jardim Aquático, os personagens próximos da equipe terão um aumento da Vel. de ATQ do Ataque Normal de 15% por 15s."
      ],
      [
        "C5 · Orvalho de Mil Gotas",
        "Aumenta o nível da Arte Kamisato: Jardim Aquático em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Origem Ilimitada",
        "Depois de usar Arte Kamisato: Beleza Refletida, o próximo ataque de Espada Aquática de Kamisato Ayato que atingir um inimigo desencadeará dois ataques de Espadas Aquáticas adicionais, cada um infligindo Dano equivalente..."
      ]
    ],
    "strengths": [
      "Aplicação Hydro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Amplifica todo o dano da equipe em até +75% e ativa Ressonância Hydro."
      },
      {
        "slug": "kazuha",
        "why": "Agrupa inimigos e corta -40% RES Hydro com Sombra Verde."
      }
    ]
  },
  {
    "slug": "collei",
    "name": "Collei",
    "epithet": "Broto de Renascimento",
    "rarity": 4,
    "element": "Dendro",
    "weapon": "Arco",
    "role": "Sub-DPS Fora de Campo",
    "region": "Sumeru",
    "constellationName": "Leptailurus Cervarius",
    "stats": {
      "hp": 9787,
      "atk": 200,
      "def": 601,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Dendro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Collei (4★ Dendro · Arco) atua como sub-dps fora de campo em composições de Sumeru, combinando aplicação Dendro com escalonamento de +24,0% ATQ.",
    "about": "Uma Guarda-Florestal em Treinamento que patrulha a Floresta Avidya. Por trás de seu entusiasmo, encontra-se uma personalidade bastante introvertida.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Collei na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Homenagem ao Tiro com Arco",
        "text": "Ataque Normal Realiza até 4 disparos consecutivos com o arco. Ataque Carregado Realiza um Disparo com Mira mais preciso e com mais dano. Enquanto mira, elemento Dendro irá acumular na ponta da flecha. Uma flecha completamente carregada irá causar Dano Dendro...."
      },
      {
        "kind": "skill",
        "name": "Carícia das Flores",
        "text": "Lança um Bumerangue Floral que inflige 1 golpe de Dano Dendro contra os oponentes atingidos. O Bumerangue Floral retornará depois de um tempo, infligindo Dano Dendro novamente. Essa é a melhor ferramenta de escolha da Collei para lidar com bestas selvagens...."
      },
      {
        "kind": "burst",
        "name": "Segredo Miauvilhoso",
        "text": "A confiável Collambei chega para salvar o dia! Lança a boneca chamada Collambei, causando uma explosão que inflige Dano Dendro em uma AdE e criando uma Zona Collambei. Collambei irá saltar constantemente dentro desta zona, infligindo Dano Dendro em uma AdE...."
      },
      {
        "kind": "a1",
        "name": "Retorno Floral",
        "text": "Se antes do Bumerangue Floral retornar um dos membros da equipe desencadear a reação elemental de Queimaduras, Aceleração, Intensificação, Propagação, Florescimento, Superflorescimento, Germinação ou Florescimento Lunar, concederá ao personagem o estado..."
      },
      {
        "kind": "a4",
        "name": "Quietude da Floresta",
        "text": "Quando um personagem dentro da Zona Collambei desencadeia uma reação elemental de Queimaduras, Aceleração, Intensificação, Propagação, Florescimento, Superflorescimento, Germinação ou Florescimento Lunar a duração da área será prolongada em 1s. É possível..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Collei para aplicar Dendro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Segredo Miauvilhoso após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Dendro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Memórias da Floresta",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Sonhos Dourados",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Patrulha Florestal",
        "Quando Collei está na equipe, mas não no campo de batalha, sua Recarga de Energia é aumentada em 20%."
      ],
      [
        "C2 · Pelas Colinas e Bosques",
        "Transforma o Talento de Ascensão Retorno Floral: Quando o Bumerangue Floral retorna, fornece ao personagem o efeito \"Brotar\" do Talento de Ascensão \"Retorno Floral\", infligindo continuamente 40% do ATQ de Collei como..."
      ],
      [
        "C3 · Fragrância de Verão",
        "Aumenta o nível da Habilidade Carícia das Flores em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Presente da Floresta",
        "Ao usar Segredo Miauvilhoso aumenta a Proficiência Elemental de todos os personagens próximos em 60 por 12s (exceto para a própria Collei)."
      ],
      [
        "C5 · Plenitude das Chamas",
        "Aumenta o nível de Segredo Miauvilhoso em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Bosque das Flechas",
        "Quando o Bumerangue Floral atingir, ele irá criar uma Collambei em miniatura que inflige 200% do ATQ da Collei como Dano Dendro. Cada Carícia das Flores pode criar até uma Collambei em miniatura."
      ]
    ],
    "strengths": [
      "Aplicação Dendro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "nahida",
        "why": "Aplica Dendro em área por 25 s e compartilha até +250 de Proficiência."
      },
      {
        "slug": "kuki-shinobu",
        "why": "Ativa Superflorescimento e mantém a equipe curada."
      }
    ]
  },
  {
    "slug": "dori",
    "name": "Dori",
    "epithet": "Tesouro do Jardim dos Sonhos",
    "rarity": 4,
    "element": "Electro",
    "weapon": "Espadão",
    "role": "Suporte / Buffer",
    "region": "Sumeru",
    "constellationName": "Magicae Lucerna",
    "stats": {
      "hp": 12397,
      "atk": 223,
      "def": 723,
      "ascension": "+24,0% Vida"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Electro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Dori (4★ Electro · Espadão) atua como suporte / buffer em composições de Sumeru, combinando aplicação Electro com escalonamento de +24,0% Vida.",
    "about": "Uma comerciante viajante imprevisível, cuja maior paixão é a Mora brilhante.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Dori na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Dança de Espadas Fantástica (Modificada)",
        "text": "Ataque Normal Realiza até 3 golpes consecutivos. Ataque Carregado Drena Stamina ao longo do tempo para realizar um ataque giratório contínuo contra todos os inimigos próximos. Ao final da sequência, realiza um corte poderoso. Ataque Imersivo Mergulha em pleno..."
      },
      {
        "kind": "skill",
        "name": "Lâmpada da Proteção: Canhão Apaziguador",
        "text": "Mira uma Lâmpada da Proteção contra os inimigos para disparar Tiros Apaziguadores, infligindo Dano Electro. Quando os Tiros Apaziguadores acertam os oponentes, eles criam 2 Munições Pós-venda que perseguirão os oponentes próximos automaticamente, infligindo..."
      },
      {
        "kind": "burst",
        "name": "Meticulosidade de Alcazarzaray",
        "text": "Invoca o Gênio da Lâmpada para oferecer todo tipo de assistência aos clientes. Gênio da Lâmpada Se conecta com um personagem próximo. O personagem conectado irá: · Regenerar Vida continuamente baseada na Vida Máxima de Dori; · Regenerar Energia Elemental..."
      },
      {
        "kind": "a1",
        "name": "Um Olho Para Ouro",
        "text": "Quando um personagem conectado ao Gênio da Lâmpada desencadear uma reação de Eletricamente Carregado, Carga Lunar, Supercondutor, Supercondutor Estelar, Sobrecarga, Aceleração, Intensificação, Superflorescimento, Redemoinho Electro ou uma reação de..."
      },
      {
        "kind": "a4",
        "name": "Interesse Composto",
        "text": "Quando os Tiros Apaziguadores ou Munições Pós-venda da Lâmpada da Proteção: Canhão Apaziguador acertam oponentes, Dori recuperará 5 de Energia Elemental para cada 100% de Recarga de Energia possuída. Em cada uso de Lâmpada da Proteção: Canhão Apaziguador, só..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Dori para aplicar Electro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Meticulosidade de Alcazarzaray após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Electro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Investimento Adicional",
        "O número de Munições Pós-venda criadas pelo Tiro Apaziguador ao atingir os inimigos é aumentado em 1."
      ],
      [
        "C2 · Franquia Especial",
        "Quando o Gênio da Lâmpada cura o personagem a que está conectado em batalha, ele disparará um Tiro Jinni da posição desse personagem que inflige Dano equivalente a 50% do ATQ da Dori."
      ],
      [
        "C3 · Maravilhas Sem Fim",
        "Aumenta o nível da habilidade de Meticulosidade de Alcazarzaray em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Suplemento Descritivo",
        "Os personagens conectados ao Gênio da Lâmpada irão obter os seguintes bônus baseado na sua Vida Atual e Energia Elemental: · Quando sua Vida está abaixo de 50% eles ganham 50% de Bônus de Cura. · Quando sua Energia..."
      ],
      [
        "C5 · Qualidade e Preço",
        "Aumenta o nível da habilidade da Lâmpada da Proteção: Canhão Apaziguador em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Peso Leve",
        "Dori ganha os seguintes efeitos por 3s após usar Lâmpada da Proteção: Canhão Apaziguador: · Encantamento Electro. · Quando Ataques Normais acertam os oponentes, todos os membros da equipe ao redor regenerarão Vida..."
      ]
    ],
    "strengths": [
      "Aplicação Electro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Vida e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "fischl",
        "why": "Bateria Electro fora de campo com altíssimo dano contínuo."
      },
      {
        "slug": "nahida",
        "why": "Mantém aura Dendro para reações constantes de Intensificar."
      }
    ]
  },
  {
    "slug": "tighnari",
    "name": "Tighnari",
    "epithet": "Andarilho Verdejante",
    "rarity": 5,
    "element": "Dendro",
    "weapon": "Arco",
    "role": "DPS em Campo",
    "region": "Sumeru",
    "constellationName": "Vulpes Zerda",
    "stats": {
      "hp": 10850,
      "atk": 268,
      "def": 630,
      "ascension": "+28,8% Bônus de Dano Dendro"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Dendro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Tighnari (5★ Dendro · Arco) atua como dps em campo em composições de Sumeru, combinando aplicação Dendro com escalonamento de +28,8% Bônus de Dano Dendro.",
    "about": "Um jovem pesquisador que conhece bastante de botânica e que atualmente trabalha como um Patrulheiro Florestal na Floresta Avidya. Ele é extremamente sincero com um bom coração — e muito bom na orientação até mesmo dos alunos mais ingênuos.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Tighnari na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Rompedor de Barreiras Khanda",
        "text": "Ataque Normal Realiza até 4 disparos consecutivos com um arco. Ataque Carregado Realiza um Disparo com Mira mais preciso com Dano aumentado. Ao mirar, o poder do Dendro irá se acumular na ponta da flecha antes que ela seja lançada. Possui diferentes efeitos..."
      },
      {
        "kind": "skill",
        "name": "Mina Vijnana-Phala",
        "text": "Tighnari lança um Núcleo Vijnana para a frente que inflige Dano Dendro em uma AdE e gera um Campo Vijnana-Khanda que cria misteriosas ilusões que provocam os oponentes dentro dele, atraindo seus ataques. Além disso, Tighnari ganha o efeito \"Perfurador..."
      },
      {
        "kind": "burst",
        "name": "Flecha Enraizadora Artificial",
        "text": "Combina o poder de todas as sementes para disparar 6 Flechas Enraizadoras que perseguem o inimigo e infligem Dano Dendro. Ao atingirem, criarão Flechas Enraizadoras secundárias que também perseguem os inimigos e infligem Dano Dendro ao os atingirem. \"Não..."
      },
      {
        "kind": "a1",
        "name": "Visão Aguçada",
        "text": "Depois que Tighnari dispara uma Flecha Floral, sua Proficiência Elemental é aumentada em 50 por 4s."
      },
      {
        "kind": "a4",
        "name": "Conhecedor da Flora",
        "text": "Para cada ponto de Proficiência Elemental que Tighnari possui, o Dano do seu Ataque Carregado e da Flecha Enraizadora Artificial são aumentados em 0.06%. O aumento de Dano máximo obtido dessa forma é 60%."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Tighnari para aplicar Dendro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Flecha Enraizadora Artificial após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Dendro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Memórias da Floresta",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Sonhos Dourados",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Começos Determinados Pela Raiz",
        "A Taxa CRIT dos Ataques Carregados de Tighnari é aumentada em 15%."
      ],
      [
        "C2 · Origens Conhecidas Pelo Caule",
        "Quando houverem oponentes dentro do Campo Vijnana-Khanda criado pela Mina Vijnana-Phala, Tighnari ganha 20% de Bônus de Dano Dendro. Esse efeito pode durar até 6s quando o Campo Vijnana-Khanda acabar ou quando não..."
      ],
      [
        "C3 · Ramos da Fortuna",
        "Aumenta o nível de habilidade da Flecha Enraizadora Artificial em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Vislumbre das Folhas Murchas",
        "Quando Flecha Enraizadora Artificial é lançada, todos os membros da equipe ao redor ganham 60 de Proficiência Elemental por 8s. Se a Flecha Enraizadora Artificial causar uma reação Elemental de Queimaduras,..."
      ],
      [
        "C5 · Compreensão em Meio as Flores",
        "Aumenta o nível da Mina Vijnana-Phala em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Frutos Cármicos",
        "O tempo de carga da Flecha Floral é reduzido em 0.9s, e irá produzir 1 Flecha Florescente adicional ao acertar um inimigo, infligindo Dano de 150% do ATQ de Tighnari."
      ]
    ],
    "strengths": [
      "Aplicação Dendro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% Bônus de Dano Dendro e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "nahida",
        "why": "Aplica Dendro em área por 25 s e compartilha até +250 de Proficiência."
      },
      {
        "slug": "kuki-shinobu",
        "why": "Ativa Superflorescimento e mantém a equipe curada."
      }
    ]
  },
  {
    "slug": "nilou",
    "name": "Nilou",
    "epithet": "Dança da Luz de Lótus",
    "rarity": 5,
    "element": "Hydro",
    "weapon": "Espada",
    "role": "Suporte / Buffer",
    "region": "Sumeru",
    "constellationName": "Lotos Somno",
    "stats": {
      "hp": 15185,
      "atk": 230,
      "def": 729,
      "ascension": "+28,8% Vida"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Hydro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Nilou (5★ Hydro · Espada) atua como suporte / buffer em composições de Sumeru, combinando aplicação Hydro com escalonamento de +28,8% Vida.",
    "about": "A Estrela do Teatro Zubayr, ela é bondosa e inocente. Seu estilo de dança é alegre e elegante.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Nilou na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Dança da Meia-Lua",
        "text": "Ataque Normal Realiza até 3 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir um golpe giratório. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo do caminho e infligindo Dano..."
      },
      {
        "kind": "skill",
        "name": "Dança dos Sete Reinos",
        "text": "Entra no estado de \"Pirueta\", infligindo Dano Hydro baseado na Vida Máxima de Nilou. Enquanto estiver no estado de Pirueta, ao desferir Ataques Normais ou lançar sua Habilidade Elemental, Nilou entrará nas posições \"Dança de Espadas\" e \"Dança Rodopiante\"..."
      },
      {
        "kind": "burst",
        "name": "Dança da Lótus: Nascente Longínqua Onírica",
        "text": "Inicia a Dança da Nascente Longínqua Onírica, desabrochando a Lótus de Águas Longínquas, que inflige Dano Hydro em AdE baseado na Vida Máxima de Nilou e aplicando o estado \"Inundação Eterna\" aos inimigos atingidos. Após um curto intervalo, inimigos sob o..."
      },
      {
        "kind": "a1",
        "name": "Corte das Pétalas Dançantes",
        "text": "Quando todos os personagens da equipe são do tipo elemental Dendro e Hydro, e quando há pelo menos um personagem Dendro e Hydro: Ao completar a terceira etapa da Dança dos Sete Reinos, Nilou concede a todos os membros próximos da equipe o estado \"Recompensa..."
      },
      {
        "kind": "a4",
        "name": "Sonhos da Dança de Eras",
        "text": "Para cada 1.000 pontos de Vida Máxima de Nilou acima de 30.000, aumenta o Dano infligido pelos Núcleos da Riqueza criados pelos personagens sob o estado de \"Recompensa do Cálice Dourado\" em 9%. O aumento de Dano infligido pelos Núcleos da Riqueza desta forma..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Nilou para aplicar Hydro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Dança da Lótus: Nascente Longínqua Onírica após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Hydro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Dança da Lua Minguante",
        "A Dança dos Sete Reinos obtém os seguintes fortalecimentos: Aumenta o Dano de Lua Aquática em 65%. A Duração da Aura da Tranquilidade é aumentada em 6s."
      ],
      [
        "C2 · Chuva Florestelar",
        "Quando um personagem que foi afetado pelo efeito de \"Recompensa do Cálice Dourado\" inflige Dano Hydro contra um inimigo, a RES Hydro desse inimigo será reduzida em 35% por 10s. Quando um inimigo sofre Dano de uma reação..."
      ],
      [
        "C3 · Silhueta dos Passos de Lótus",
        "Aumenta o nível da Dança da Lótus: Nascente Longínqua Onírica em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Pulso Sibilante",
        "Após o terceiro passo do estado Pirueta da Dança dos Sete Reinos acertar o oponente, Nilou regenerará 15 de Energia Elemental, e o Dano de sua Dança da Lótus: Nascente Longínqua Onírica aumentará em 50% por 8s."
      ],
      [
        "C5 · Luz Rodopiante",
        "Aumenta o nível da Dança dos Sete Reinos em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Melodia Rompegelo",
        "A cada 1.000 pontos de Vida Máxima de Nilou, aumenta a sua Taxa CRIT em 0.6% e seu Dano CRIT em 1.2%. O aumento máximo de Taxa CRIT é de 30% e de Dano CRIT é de 60%."
      ]
    ],
    "strengths": [
      "Aplicação Hydro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% Vida e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Amplifica todo o dano da equipe em até +75% e ativa Ressonância Hydro."
      },
      {
        "slug": "kazuha",
        "why": "Agrupa inimigos e corta -40% RES Hydro com Sombra Verde."
      }
    ]
  },
  {
    "slug": "cyno",
    "name": "Cyno",
    "epithet": "Juiz dos Segredos",
    "rarity": 5,
    "element": "Electro",
    "weapon": "Lança",
    "role": "DPS em Campo",
    "region": "Sumeru",
    "constellationName": "Lupus Aureus",
    "stats": {
      "hp": 12491,
      "atk": 318,
      "def": 859,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Electro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Cyno (5★ Electro · Lança) atua como dps em campo em composições de Sumeru, combinando aplicação Electro com escalonamento de +38,4% Dano Crítico.",
    "about": "O General Mahamatra responsável por supervisionar os pesquisadores da Academia. Dizem que quando ele está trabalhando, o General Mahamatra é ainda mais eficiente do que o \"Grande Vayuvyastra\" feito pelo Kshahrewar.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Cyno na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lança da Invocação",
        "text": "Ataque Normal Realiza até 4 golpes com a lança. Ataque Carregado Consome uma certa quantidade de Stamina para se lançar para frente, infligindo Dano em seu trajeto. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo..."
      },
      {
        "kind": "skill",
        "name": "Ritual Secreto: Travessia Abissal",
        "text": "Avança rapidamente, infligindo Dano Electro contra os inimigos no caminho. Quando Cyno está sob o estado \"Juramento Desbravador\" de seu Supremo \"Ritual Sagrado: Agilidade Lupina\", lançará Ritual Mortuário, usando o poder dos raios para infligir Dano Electro..."
      },
      {
        "kind": "burst",
        "name": "Ritual Sagrado: Agilidade Lupina",
        "text": "Invoca um espírito divino para possuí-lo, transformando-o no Juramento Desbravador. Juramento Desbravador O Dano que Cyno inflige por Ataques Normais, Carregados e Imersivos é convertido para Dano Electro que não pode ser substituído; · Aumenta a Proficiência..."
      },
      {
        "kind": "a1",
        "name": "Julgamento das Plumas",
        "text": "Quando Cyno está com o estado Juramento Desbravador ativado pelo Ritual Sagrado: Agilidade Lupina, Cyno entrará periodicamente no estado \"Vidente do Fim\". Se ele lançar Ritual Secreto: Travessia Abissal enquanto estiver neste estado, desencadeará o efeito..."
      },
      {
        "kind": "a4",
        "name": "Soberania dos Nove Arcos",
        "text": "Os valores de Dano de Cyno aumentam baseados na Proficiência Elemental do seguinte modo: · O Dano de Ataque Normal no estado Juramento Desbravador é aumentado em 150% da Proficiência Elemental. · O Dano do Raio da Desolação do seu Talento de Ascensão..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Cyno para aplicar Electro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Ritual Sagrado: Agilidade Lupina após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Electro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Decreto: Vigilância Incansável",
        "Ao lançar Ritual Sagrado: Agilidade Lupina, aumenta a Vel. de ATQ do Ataque Normal de Cyno em 20% por 10s. Se ao lançar Ritual Secreto: Travessia Abissal desencadear o efeito \"Adjudicação\" do Talento de Ascensão..."
      ],
      [
        "C2 · Cerimônia: Retorno das Almas",
        "Quando os Ataques Normais de Cyno acertam os oponentes, seu Bônus de Dano Electro irá aumentar em 10% por 4s. Esse efeito pode ser desencadeado uma vez a cada 0.1s. Máximo de 5 acúmulos."
      ],
      [
        "C3 · Édito: Punição da Lei",
        "Aumenta o nível de Ritual Sagrado: Agilidade Lupina em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Austeridade: Defesa Intimidante",
        "Quando Cyno está no estado Juramento Desbravador de Ritual Sagrado: Agilidade Lupina, ao desencadear as reações Eletricamente Carregado, Carga Lunar, Supercondutor, Supercondutor Estelar, Sobrecarga, Aceleração,..."
      ],
      [
        "C5 · Ritual Funerário: Passagem da Aura Estelar",
        "Aumenta o Nível de Ritual Secreto: Travessia Abissal em 3. O aumento máximo de nível é 15."
      ],
      [
        "C6 · Vestes: Balança da Justiça",
        "Após usar Ritual Sagrado: Agilidade Lupina ou desencadear o efeito \"Adjudicação\" do Talento de Ascensão \"Julgamento das Plumas\", Cyno ganha 4 acúmulos do efeito \"Dia do Chacal\". Quando Cyno acerta oponentes com Ataques..."
      ]
    ],
    "strengths": [
      "Aplicação Electro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "fischl",
        "why": "Bateria Electro fora de campo com altíssimo dano contínuo."
      },
      {
        "slug": "nahida",
        "why": "Mantém aura Dendro para reações constantes de Intensificar."
      }
    ]
  },
  {
    "slug": "candace",
    "name": "Candace",
    "epithet": "Promessa Dourada",
    "rarity": 4,
    "element": "Hydro",
    "weapon": "Lança",
    "role": "Suporte / Buffer",
    "region": "Sumeru",
    "constellationName": "Sagitta Scutum",
    "stats": {
      "hp": 10875,
      "atk": 212,
      "def": 683,
      "ascension": "+24,0% Vida"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Hydro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Candace (4★ Hydro · Lança) atua como suporte / buffer em composições de Sumeru, combinando aplicação Hydro com escalonamento de +24,0% Vida.",
    "about": "Guardiã da Vila Aaru, descendente do Rei Deshret, seu olho esquerdo é da cor do âmbar.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Candace na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lança Reluzente - Postura Guardiã",
        "text": "Ataque Normal Realiza até 4 golpes com a lança. Ataque Carregado Consome uma certa quantidade de Stamina para se lançar para a frente, infligindo Dano em seu trajeto. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao..."
      },
      {
        "kind": "skill",
        "name": "Ritual Sagrado: Garça Guardiã",
        "text": "O estilo de luta de Candace é capaz de resistir a uma onda de inimigos. Pressionar Ataca avançando com seu escudo, infligindo Dano Hydro contra os inimigos em sua frente. Manter Pressionado Ergue seu escudo para bloquear o ataque dos inimigos, formando um..."
      },
      {
        "kind": "burst",
        "name": "Ritual Sagrado: Maré dos Alvéolas",
        "text": "Candace ergue sua arma e invoca uma bênção divina que inflige Dano Hydro em AdE baseado em sua Vida Máxima, e aplica continuamente o estado \"Súplica da Coroa Escarlate\" no seu personagem ativo no campo de batalha. Súplica da Coroa Escarlate Possui as..."
      },
      {
        "kind": "a1",
        "name": "Proteção Plúmea",
        "text": "Se Candace sofrer um ataque durante o Manter Pressionado de Ritual Sagrado: Garça Guardiã, carregará a habilidade completamente."
      },
      {
        "kind": "a4",
        "name": "Arco das Areias",
        "text": "Personagens sob estado Súplica da Coroa Escarlate causado por Ritual Sagrado: Maré dos Alvéolas aumentam o Dano infligido contra os oponentes em 0,5% para cada 1.000 pontos de Vida Máxima de Candace quando causam Dano Elemental com seus Ataques Normais."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Candace para aplicar Hydro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Ritual Sagrado: Maré dos Alvéolas após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Hydro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Herdeira das Areias Escarlates Ressurgida",
        "Estende a duração do estado Súplica da Coroa Escarlate de Ritual Sagrado: Maré dos Alvéolas em 3s."
      ],
      [
        "C2 · Brilho Perfura-Luas",
        "Quando Ritual Sagrado: Garça Guardiã atinge os inimigos, a Vida Máxima de Candace aumenta 20% por 15s."
      ],
      [
        "C3 · Devoção à Caça",
        "Aumenta o nível de Ritual Sagrado: Maré dos Alvéolas em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Juramento da Sentinela",
        "A recarga do Manter Pressionado de Ritual Sagrado: Garça Guardiã é reduzida para a mesma recarga do Pressionar."
      ],
      [
        "C5 · Olhos Dourados",
        "Aumenta o nível do Ritual Sagrado: Garça Guardiã em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Inundação",
        "Quando o personagem ativo no campo de batalha estiver sob o estado Súplica da Coroa Escarlate de Ritual Sagrado: Maré dos Alvéolas (exceto a própria Candace) e infligir Dano Elemental contra um inimigo com um Ataque..."
      ]
    ],
    "strengths": [
      "Aplicação Hydro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Vida e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Amplifica todo o dano da equipe em até +75% e ativa Ressonância Hydro."
      },
      {
        "slug": "kazuha",
        "why": "Agrupa inimigos e corta -40% RES Hydro com Sombra Verde."
      }
    ]
  },
  {
    "slug": "layla",
    "name": "Layla",
    "epithet": "Contemplações da Estrela Noturna",
    "rarity": 4,
    "element": "Cryo",
    "weapon": "Espada",
    "role": "Suporte / Buffer",
    "region": "Sumeru",
    "constellationName": "Luscinia",
    "stats": {
      "hp": 11092,
      "atk": 217,
      "def": 655,
      "ascension": "+24,0% Vida"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Layla (4★ Cryo · Espada) atua como suporte / buffer em composições de Sumeru, combinando aplicação Cryo com escalonamento de +24,0% Vida.",
    "about": "Estudante dos Rtawahist, especializada em astrologia teórica. Sofre de sonambulismo e insônia, ela está sempre enfrentando distúrbios de sono.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Layla na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Espada do Caminho Radiante",
        "text": "Ataque Normal Realiza até 3 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir 2 golpes rápidos com a espada. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo do caminho e..."
      },
      {
        "kind": "skill",
        "name": "Noites Solenes",
        "text": "Coloca um escudo conhecido como Escudo da Cortina do Sono, infligindo Dano Cryo em uma AdE. A Absorção de Dano do Escudo da Cortina do Sono é baseada na Vida Máxima de Layla e absorve Dano Cryo com 250% de eficácia. Quando o escudo é implantado, Layla será..."
      },
      {
        "kind": "burst",
        "name": "Sonho das Correntes Estelares",
        "text": "Lança uma Esfera de Sonhos Celestes que dispara continuamente Bombas Estelares contra os inimigos dentro de uma AdE, infligindo Dano Cryo. Quando a Bomba Estelar atinge um inimigo, gera 1 Estrela Noturna para Escudos da Cortina do Sono próximo. Cada Escudo da..."
      },
      {
        "kind": "a1",
        "name": "Manifestação da Luz",
        "text": "Enquanto o Escudo da Cortina do Sono está ativo, o efeito de Sono Profundo será ativado toda vez que o Escudo da Cortina ganhar 1 Estrela Noturna: · A Força do Escudo de um personagem sob o efeito do Escudo da Cortina do Sono aumenta em 6%. · Esse efeito pode..."
      },
      {
        "kind": "a4",
        "name": "Sonhos Imperturbáveis",
        "text": "Aumenta o Dano infligido pela Estrela Voadora disparada por Noites Solenes. O valor do aumento é equivalente a 1.5% da Vida Máxima de Layla."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Layla para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Sonho das Correntes Estelares após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Fortaleza da Fantasia",
        "Aumenta a absorção do Escudo da Cortina do Sono de Noites Solenes em 20%. Além disso, ao lançar Noites Solenes, um escudo será gerado com absorção de Dano equivalente a 35% do Escudo da Cortina do Sono para os..."
      ],
      [
        "C2 · Hegemonia Estelar",
        "Quando a Estrela Voadora de Noites Solenes atinge um inimigo, regenerará 1 de Energia Elemental para Layla. Cada Estrela Voadora pode regenerar Energia Elemental para Layla desta forma uma vez."
      ],
      [
        "C3 · Segredos da Noite",
        "Aumenta o nível da Habilidade Noites Solenes em 3. O nível máximo de aumento é 15."
      ],
      [
        "C4 · Revelação Astral",
        "Quando a rodada de disparos de Estrelas Voadoras de Noites Solenes é iniciada, concede o efeito Mente Aberta para todos os membros da equipe, aumentando o Dano de seus Ataques Normais e Carregados com base em 5% da Vida..."
      ],
      [
        "C5 · Fluxo da Consciência",
        "Aumenta o nível de Sonho das Correntes Estelares em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Fulgor Espiritual Ardente",
        "Aumenta o Dano infligido pelas Estrelas Voadoras de Noites Solenes em 40%, aumenta o Dano infligido pelas Bombas Estelares de Sonho das Correntes Estelares em 40%. Além disso, reduz o intervalo para gerar Estrelas..."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Vida e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "andarilho",
    "name": "Andarilho",
    "epithet": "Caminhante Eterno",
    "rarity": 5,
    "element": "Anemo",
    "weapon": "Catalisador",
    "role": "DPS em Campo",
    "region": "Sumeru",
    "constellationName": "Peregrinus",
    "stats": {
      "hp": 10164,
      "atk": 328,
      "def": 607,
      "ascension": "+19,2% Taxa Crítica"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Andarilho (5★ Anemo · Catalisador) atua como dps em campo em composições de Sumeru, combinando aplicação Anemo com escalonamento de +19,2% Taxa Crítica.",
    "about": "Um jovem andarilho de identidade misteriosa. Se veste como um shugenja, mas com certeza não age como um.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Andarilho na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Tocar da Bandeira Trêmula",
        "text": "Ataque Normal Realiza até 3 ataques lançando Lâminas de Vento, infligindo Dano Anemo. Ataque Carregado Consome uma certa quantidade de Stamina criando um campo de alta pressão, infligindo Dano Anemo em uma AdE após um curto período de canalização. Ataque..."
      },
      {
        "kind": "skill",
        "name": "Pluma Ilustrada: Canção Graciosa",
        "text": "Condensa uma atmosfera poderosa para quebrar as correntes da terra. Inflige Dano Anemo contra os inimigos próximos e salta no ar, entrando no estado \"Postura do Vento\". Postura do Vento Quando o Andarilho está nesse estado, não consegue realizar Ataques..."
      },
      {
        "kind": "burst",
        "name": "Kyogen: Cinco Atos",
        "text": "Comprime o ar, criando um vácuo para esmagar todas as suas preocupações, infligindo Dano Anemo em AdE várias vezes. Se for lançado durante o estado Postura do Vento da Habilidade Elemental \"Pluma Ilustrada: Canção Graciosa\", encerrará esse estado. \"O céu..."
      },
      {
        "kind": "a1",
        "name": "Flores de Jade",
        "text": "Ao lançar Pluma Ilustrada: Canção Graciosa e entrar em contato com Hydro, Pyro, Cryo ou Electro, o estado atual de Postura do Vento obterá os seguintes bônus, de acordo com o elemento interagido: · Hydro: aumenta 20 de limite do Poder Vazio; · Pyro: aumenta o..."
      },
      {
        "kind": "a4",
        "name": "Brisa dos Sonhos Remanescentes",
        "text": "Quando o Andarilho atinge o inimigo com Vazio: Obliteração ou Vazio: Lâmina de Vento no estado Postura do Vento, há 16% de chance de se obter o efeito \"Descida\": ao acelerar no ar sob o estado Postura do Vento, o efeito \"Descida\" será eliminado, não..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Andarilho para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Kyogen: Cinco Atos após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Primeiro Ato: Asas do Vento da Sorte",
        "Quando estiver no estado Postura do Vento, aumenta a Vel. de ATQ de Vazio: Obliteração e Vazio: Lâmina de Vento do Andarilho em 10%. Além disso, as flechas de vento adicionais lançadas pelo Talento de Ascensão \"Brisa..."
      ],
      [
        "C2 · Segundo Ato: Ilha em meio a Ondas Brancas",
        "Enquanto estiver no estado Postura do Vento, aumentará o Dano de Kyogen: Cinco Atos em 4% para cada ponto de diferença entre a quantidade máxima e atual de Poder Vazio quando usar Kyogen: Cinco Atos. É possível aumentar..."
      ],
      [
        "C3 · Terceiro Ato: Duelo no Crepúsculo",
        "Aumenta o nível do Kyogen: Cinco Atos em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Quarto Ato: Flutuar das Flores da Lua",
        "Ao lançar Pluma Ilustrada: Canção Graciosa, se tiver desencadeado o efeito de Fortalecimento de Tipo Elemental do Talento de Ascensão \"Flores de Jade\", obterá aleatoriamente um dos tipos de efeito de Fortalecimento não..."
      ],
      [
        "C5 · Quinto Ato: Passado Sobre o Presente",
        "Aumenta o nível da Pluma Ilustrada: Canção Graciosa em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Agradecimentos: Ventos Neblinosos Entre os Pinheiros",
        "Quando o Andarilho estiver no estado Postura do Vento e seu Vazio: Obliteração atingir o inimigo, gerará os seguintes efeitos: · Realiza um Vazio: Obliteração adicional na posição atingida, causando 40% do Dano..."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +19,2% Taxa Crítica e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "faruzan",
    "name": "Faruzan",
    "epithet": "Maquinista Enigmática",
    "rarity": 4,
    "element": "Anemo",
    "weapon": "Arco",
    "role": "Sub-DPS Fora de Campo",
    "region": "Sumeru",
    "constellationName": "Flosculi Implexi",
    "stats": {
      "hp": 9570,
      "atk": 196,
      "def": 628,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Faruzan (4★ Anemo · Arco) atua como sub-dps fora de campo em composições de Sumeru, combinando aplicação Anemo com escalonamento de +24,0% ATQ.",
    "about": "Uma pesquisadora de \"cem anos atrás\". Ela gosta de se identificar como a mais velha de todas, com um conhecimento significativo de escrituras antigas e máquinas de todos os tipos.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Faruzan na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Disparo com Reviravoltas",
        "text": "Ataque Normal Realiza até 4 disparos consecutivos com um arco. Ataque Carregado Realiza um Disparo com Mira mais preciso e com Dano aumentado. Ao mirar, ventos fortes se acumularão na ponta da flecha. Uma flecha completamente carregada com ventos fortes irá..."
      },
      {
        "kind": "skill",
        "name": "Reino do Vento de Nasamjnin",
        "text": "Faruzan lança um poliedro que inflige Dano Anemo em AdE contra os inimigos próximos e obtém o efeito \"Aparição Tempestuosa\". Enquanto estiver no estado \"Aparição Tempestuosa\", o próximo disparo com mira totalmente carregado de Faruzan consumirá o efeito..."
      },
      {
        "kind": "burst",
        "name": "Caminhos Secretos do Vento",
        "text": "Faruzan rapidamente envia seu Poliedro Fantástico, lançando uma Onda Anemo Feroz que causa Dano Anemo em AdE. Enquanto existir, o Poliedro Fantástico se moverá em uma trajetória triangular. Quando alcançar cada vértice desse triângulo, lançará uma \"Onda Anemo..."
      },
      {
        "kind": "a1",
        "name": "Corrente Impetuosa",
        "text": "Quando Faruzan se encontra no estado de \"Aparição Tempestuosa\" criado pelo Reino do Vento de Nasamjnin, o tempo de carregamento necessário para ela realizar o Disparo com Mira é reduzido em 60%. Além disto, ela também poderá aplicar o efeito da \"Calamidade da..."
      },
      {
        "kind": "a4",
        "name": "Sabedoria Perdida das Sete Cavernas",
        "text": "Quando os Ataques Normais, Ataques Carregados, Ataques Imersivos, Habilidades Elementais ou Supremos de um personagem sob o efeito da \"Bênção da Ventania\" de Caminhos Secretos do Vento causam Dano Anemo nos inimigos, gerarão o efeito Proteção do Vento Feroz:..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Faruzan para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Caminhos Secretos do Vento após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Busca pela Verdade",
        "Quando estiver sob um único efeito \"Aparição Tempestuosa\" de Reino do Vento de Nasamjnin, Faruzan pode disparar até 2 Flechas do Furacão Intenso do Disparo com Mira totalmente carregadas."
      ],
      [
        "C2 · Inteligência Excessiva",
        "A duração do Poliedro Fantástico criado por Caminhos Secretos do Vento é estendida por 6s."
      ],
      [
        "C3 · Vagando pelo Jardim Espiritual",
        "Aumenta o nível de Reino do Vento de Nasamjnin em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Compreensão Divina",
        "Com base no número de inimigos atingidos, o vórtice Anemo criado por Armadilha da Ventania poderá regenerar Energia Elemental para Faruzan: ao atingir 1 inimigo, regenerará 2 de Energia Elemental para Faruzan; ao..."
      ],
      [
        "C5 · Maravilhas da Contemplação",
        "Aumenta o nível de Caminhos Secretos do Vento em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Essência da Verdade",
        "Personagens sob a influência do efeito da \"Bênção da Ventania\" de Caminhos Secretos do Vento receberão um aumento de 40% de Dano CRIT ao infligir Dano Anemo nos inimigos. Quando o personagem ativo em uma equipe sob..."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "yaoyao",
    "name": "Yaoyao",
    "epithet": "Graça Florescente",
    "rarity": 4,
    "element": "Dendro",
    "weapon": "Lança",
    "role": "Suporte / Buffer",
    "region": "Liyue",
    "constellationName": "Osmanthus",
    "stats": {
      "hp": 12289,
      "atk": 212,
      "def": 751,
      "ascension": "+24,0% Vida"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Dendro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Yaoyao (4★ Dendro · Lança) atua como suporte / buffer em composições de Liyue, combinando aplicação Dendro com escalonamento de +24,0% Vida.",
    "about": "A discípula mais jovem da Adeptus Corista. Uma \"pequena adulta\" carinhosa e gentil.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Yaoyao na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lança Vorpal",
        "text": "Ataque Normal Realiza até 4 golpes com a lança. Ataque Carregado Consome uma certa quantidade de Stamina para se lançar para a frente, infligindo Dano em seu trajeto. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao..."
      },
      {
        "kind": "skill",
        "name": "Rabanete das Nuvens",
        "text": "Invoca o \"Yuegui: Modo de Arremesso\", um dispositivo especial criado por um certo Adeptus, para ajudar a resolver os problemas de Yaoyao. Será lançado de forma diferente ao Manter Pressionado. Manter Pressionado Entra no modo de mira para ajustar a direção do..."
      },
      {
        "kind": "burst",
        "name": "Descida da Lua de Jade",
        "text": "Sob comando de uma certa Adeptus, todo o potencial de Yuegui pode ser lançado em uma emergência, causando Dano Dendro contra os inimigos ao redor, e entra no invencível (de certa forma) estado \"Legado Adepti\". Legado Adepti · Rabanetes de Jade Branca gerados..."
      },
      {
        "kind": "a1",
        "name": "Chuva de Estrelas",
        "text": "Quando estiver no estado Legado Adepti de Descida da Lua de Jade e Yaoyao correr, saltar ou estiver correndo, jogará Rabanetes de Jade Branca constantemente contra os inimigos próximos. É possível jogar 1 Rabanete de Jade Branca a cada 0.6s dessa forma."
      },
      {
        "kind": "a4",
        "name": "No Lugar de Outra Pessoa",
        "text": "Quando o Rabanete de Jade Branca explode, os personagens ativos dentro de sua AdE regenerarão Vida uma vez a cada segundo. A quantidade regenerada é baseada em 0.8% da Vida Máxima de Yaoyao. Dura 5s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Yaoyao para aplicar Dendro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Descida da Lua de Jade após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Dendro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Memórias da Floresta",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Sonhos Dourados",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Ensinamento Adepti",
        "Quando o Rabanete de Jade Branca explode, os personagens ativos dentro da AdE ganharão 15% de Bônus de Dano Dendro durante 8s e restaurarão 15 de Stamina. Só é possível recuperar Stamina desta maneira 1 vez a cada 5s."
      ],
      [
        "C2 · Inocência",
        "Quando estiver no estado Legado Adepti da Descida da Lua de Jade, caso a explosão do Rabanete de Jade Branca cause Dano contra um inimigo atingido, Yaoyao regenerará 3 de Energia Elemental. Esta regeneração de Energia..."
      ],
      [
        "C3 · Lealdade e Gentileza",
        "Aumenta o nível de Rabanete das Nuvens em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Amor Amigável",
        "Depois de lançar Rabanete das Nuvens ou Descida da Lua de Jade, aumenta a Proficiência Elemental de Yaoyao baseado em 0.3% de sua Vida Máxima por 8s. É possível obter até 120 pontos de Proficiência Elemental dessa..."
      ],
      [
        "C5 · Compaixão",
        "Aumenta o nível de Descida da Lua de Jade em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Benevolente",
        "Para cada 2 Rabanetes de Jade Branca jogados por Yuegui: Modo de Arremesso, na próxima vez que jogar, jogará um Super Incrível Grande Rabanete adicional. Comparado a um Rabanete de Jade Branca, o Super Incrível Grande..."
      ]
    ],
    "strengths": [
      "Aplicação Dendro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Vida e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "nahida",
        "why": "Aplica Dendro em área por 25 s e compartilha até +250 de Proficiência."
      },
      {
        "slug": "kuki-shinobu",
        "why": "Ativa Superflorescimento e mantém a equipe curada."
      }
    ]
  },
  {
    "slug": "alhaitham",
    "name": "Alhaitham",
    "epithet": "Reprimenda Instrutiva",
    "rarity": 5,
    "element": "Dendro",
    "weapon": "Espada",
    "role": "DPS em Campo",
    "region": "Sumeru",
    "constellationName": "Vultur Volans",
    "stats": {
      "hp": 13348,
      "atk": 313,
      "def": 782,
      "ascension": "+28,8% Bônus de Dano Dendro"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Dendro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Alhaitham (5★ Dendro · Espada) atua como dps em campo em composições de Sumeru, combinando aplicação Dendro com escalonamento de +28,8% Bônus de Dano Dendro.",
    "about": "O atual Escriba da Academia de Sumeru, um homem de grande inteligência e talento. Vive sua vida livre e despreocupado, sendo uma pessoa muito difícil de se encontrar.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Alhaitham na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Método Investigativo Reverso",
        "text": "Ataque Normal Realiza até 5 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir 2 golpes rápidos com a espada. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo do caminho e..."
      },
      {
        "kind": "skill",
        "name": "Entendimento Mútuo: Representação do Conhecimento",
        "text": "Faz uma investida rapidamente. Ao terminar essa investida rápida, causa Dano Dendro contra os oponentes ao seu redor e acumula \"Espelho Cortante\". Será lançada de maneira diferente ao Manter Pressionado. Manter Pressionado Entra em um estado de mira para..."
      },
      {
        "kind": "burst",
        "name": "Alienação: Restrição da Ilustração",
        "text": "Cria um reino especial, causando várias instâncias de Dano Dendro em AdE. Se ao lançar possuir Espelhos Cortantes, consumirá todos eles para aumentar o número de vezes de Dano causado. Depois de 2s, se ao lançar essa Habilidade tiver consumido 0/1/2/3..."
      },
      {
        "kind": "a1",
        "name": "Quatro Princípios de Retificação",
        "text": "Quando os Ataques Carregados ou Imersivos de Alhaitham atingem um inimigo, gerarão um Espelho Cortante. Esse efeito pode ser desencadeado uma vez a cada 12s."
      },
      {
        "kind": "a4",
        "name": "Revelação da Floresta dos Enigmas",
        "text": "Cada ponto de Proficiência Elemental de Alhaitham aumentará o Dano causado por Cortina de Luz e Alienação: Restrição da Ilustração em 0.1%. É possível aumentar o Dano da Cortina de Luz e de Alienação: Restrição da Ilustração em até 100% dessa forma."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Alhaitham para aplicar Dendro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Alienação: Restrição da Ilustração após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Dendro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Memórias da Floresta",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Sonhos Dourados",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Observação Direta",
        "Quando o ataque da Cortina de Luz atinge um inimigo, reduzirá a Recarga de Entendimento Mútuo: Representação do Conhecimento em 1.2s. Esse efeito pode ocorrer uma vez a cada 1s."
      ],
      [
        "C2 · Debate",
        "Quando Alhaitham gera um Espelho Cortante, aumenta sua Proficiência Elemental em 50 para cada Espelho Cortante gerado por 8s. Esse efeito pode ser acumulado até 4 vezes, e a duração de cada acúmulo é contada..."
      ],
      [
        "C3 · Anotações Escondidas",
        "Aumenta o nível de Entendimento Mútuo: Representação do Conhecimento em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Aplicação da Justiça",
        "Ao lançar Alienação: Restrição da Ilustração, gerará os seguintes efeitos de acordo com o número de Espelhos Cortantes consumidos e gerados: · Para cada Espelho Cortante consumido, aumentará a Proficiência Elemental dos..."
      ],
      [
        "C5 · O Grau da Sabedoria",
        "Aumenta o nível da Habilidade Alienação: Restrição da Ilustração em 3. O nível máximo é 15."
      ],
      [
        "C6 · Raciocínio Correto",
        "Alhaitham obtém os seguintes efeitos: · Após 2s de lançar Alienação: Restrição da Ilustração, ignora o número de Espelhos Cortantes consumidos e cria 3 Espelhos Cortantes; · Quando Alhaitham gera um Espelho Cortante, se..."
      ]
    ],
    "strengths": [
      "Aplicação Dendro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% Bônus de Dano Dendro e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "nahida",
        "why": "Aplica Dendro em área por 25 s e compartilha até +250 de Proficiência."
      },
      {
        "slug": "kuki-shinobu",
        "why": "Ativa Superflorescimento e mantém a equipe curada."
      }
    ]
  },
  {
    "slug": "dehya",
    "name": "Dehya",
    "epithet": "Leoa Flamejante",
    "rarity": 5,
    "element": "Pyro",
    "weapon": "Espadão",
    "role": "Suporte / Buffer",
    "region": "Sumeru",
    "constellationName": "Mantichora",
    "stats": {
      "hp": 15675,
      "atk": 265,
      "def": 628,
      "ascension": "+28,8% Vida"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Pyro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Dehya (5★ Pyro · Espadão) atua como suporte / buffer em composições de Sumeru, combinando aplicação Pyro com escalonamento de +28,8% Vida.",
    "about": "Membro dos \"Eremitas\", uma organização mercenária que vaga pelos desertos de Sumeru. Ela é corajosa, poderosa e tem uma excelente reputação entre os seus colegas Eremitas.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Dehya na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Técnica da Espada Dourada",
        "text": "Ataque Normal Realiza até 4 golpes consecutivos com seu Espadão e artes marciais. Ataque Carregado Drena Stamina ao longo do tempo para realizar cortes contínuos. Ao final da sequência, realiza um corte ainda mais poderoso. Ataque Imersivo Mergulha em pleno..."
      },
      {
        "kind": "skill",
        "name": "Inferno Derretido",
        "text": "Dependendo da situação de combate, Dehya utiliza técnicas de combate diferentes. Coragem Flamejante Lança quando não houver uma \"Prisão Flamejante\" criada por Dehya ativa no campo de batalha. Causa Dano Pyro em AdE e gera um campo da Prisão Flamejante. Campo..."
      },
      {
        "kind": "burst",
        "name": "Mordida da Leoa",
        "text": "Liberando sua fúria flamejante e jogando sua lâmina de lado, Dehya entra no estado \"Leoa Chamejante\", aumentando sua Resistência contra Interrupção. Nesse estado, Dehya irá automática e continuamente desferir Socos da Leoa Flamejante baseados em seu ATQ e..."
      },
      {
        "kind": "a1",
        "name": "Socorro Generoso",
        "text": "Nos 6s após Dehya recolher Prisão Flamejante com Inferno Derretido - Campo da Espada Incinerante ou Mordida da Leoa, o Dano que Dehya recebe de Sangue da Leoa Vermelha será reduzido em 60%. Este efeito pode ser ativado 1 vez a cada 2s. Além disso, nos 9s após..."
      },
      {
        "kind": "a4",
        "name": "Verdade Honesta",
        "text": "Quando a Vida é inferior a 40%, Dehya regenerará Vida baseado em 20% de sua Vida Máxima, e nos 10s seguintes, Dehya regenerará Vida a cada 2s baseado em 6% de sua Vida Máxima. Esse efeito pode ser desencadeado uma vez a cada 20s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Dehya para aplicar Pyro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Mordida da Leoa após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Pyro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Chama Incandescente",
        "A Vida Máxima de Dehya aumenta 20%. Além disso, aumenta o Dano causado pelos ataques de Dehya baseado na sua Vida Máxima: · Aumento de Dano de Inferno Derretido: 3.6% da Vida Máxima; · Aumento de Dano de Mordida da..."
      ],
      [
        "C2 · Brilho das Lâminas de Areia",
        "Ao lançar Inferno Derretido - Campo da Espada Incinerante, estende a duração do campo da Prisão Flamejante que foi gerado novamente em 6s. Além disso, quando há um campo da Prisão Flamejante ativo e o personagem ativo..."
      ],
      [
        "C3 · Fúria Rápida como Fogo",
        "Aumenta o nível de Mordida da Leoa em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Juramento Duradouro",
        "Quando os Socos da Leoa Flamejante e o Chute-Labareda de Mordida da Leoa atingem um inimigo, regeneram 1.5 de Energia Elemental para Dehya, e regenera a Vida de Dehya com base em 2.5% da Vida Máxima. Esse efeito pode..."
      ],
      [
        "C5 · A Leoa Está Saindo",
        "Aumenta o nível do Inferno Derretido em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Corte das Garras Incandescentes",
        "Aumenta a Taxa CRIT de Mordida da Leoa em 10%. Além disso, quando o Soco da Leoa Flamejante atingir um inimigo e causar Dano CRIT na duração de Leoa Chamejante, aumentará o Dano CRIT na duração de Mordida da Leoa em 15%..."
      ]
    ],
    "strengths": [
      "Aplicação Pyro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% Vida e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "bennett",
        "why": "Fornece +1.000+ ATQ Plano, cura e Ressonância Pyro (+25% ATQ)."
      },
      {
        "slug": "citlali",
        "why": "Habilita Fusão com escudo e redução de Resistência Pyro."
      }
    ]
  },
  {
    "slug": "mika",
    "name": "Mika",
    "epithet": "Topógrafo da Geada Translúcida",
    "rarity": 4,
    "element": "Cryo",
    "weapon": "Lança",
    "role": "Suporte / Buffer",
    "region": "Mondstadt",
    "constellationName": "Palumbus",
    "stats": {
      "hp": 12506,
      "atk": 223,
      "def": 713,
      "ascension": "+24,0% Vida"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Mika (4★ Cryo · Lança) atua como suporte / buffer em composições de Mondstadt, combinando aplicação Cryo com escalonamento de +24,0% Vida.",
    "about": "Um jovem cavaleiro nascido em uma família comum. Ele serve como Topógrafo da Linha de Frente na sua companhia. É tímido e cauteloso.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Mika na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lança de Favonius — Ponto de Passagem",
        "text": "Ataque Normal Realiza até 5 golpes com a sua lança e besta de mão. Ataque Carregado Consome uma certa quantidade de Stamina para se lançar para frente, infligindo Dano em seu trajeto. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos..."
      },
      {
        "kind": "skill",
        "name": "Redemoinho Estelar Gelado",
        "text": "Usa sua besta para atacar os inimigos, e concede aos personagens próximos o estado Alma do Vento. Quando um personagem no estado Alma do Vento está ativo no campo de batalha, aumenta a sua a Vel. de ATQ. Gera efeitos diferentes se for lançado Pressionando ou..."
      },
      {
        "kind": "burst",
        "name": "Canção da Pena do Céu",
        "text": "Eleva a moral dos companheiros através das orações dos Cavaleiros de Favonius, regenerando Vida para todos os personagens próximos baseada na Vida Máxima de Mika e concedendo a eles o estado Pena do Falcão. Pena do Falcão Quando os Ataques Normais de..."
      },
      {
        "kind": "a1",
        "name": "Supressão de Disparo Rápido",
        "text": "O estado Alma do Vento de Redemoinho Estelar Gelado concederá nas seguintes circunstâncias aos personagens ativos o efeito Detector, aumentando o Dano Físico causado em 10%: · Quando a Flecha Gélida atinge mais de um inimigo, gera 1 acúmulo do efeito Detector..."
      },
      {
        "kind": "a4",
        "name": "Mapeamento Topográfico",
        "text": "Personagens ativos que estiverem simultaneamente no estado Pena do Falcão de Canção da Pena do Céu e Alma do Vento de Redemoinho Estelar Gelado, ao causarem Dano CRIT com um ataque farão o estado Alma do Vento gerar 1 acúmulo do efeito Detector do Talento de..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Mika para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Canção da Pena do Céu após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Contingência Inesperada",
        "O estado Alma do Vento criado por Redemoinho Estelar Gelado reduzirá o intervalo de regeneração de Vida do estado Pena do Falcão de Canção da Pena do Céu. A proporção da redução será equivalente a proporção de aumento..."
      ],
      [
        "C2 · Jornada Acompanhada",
        "Quando a Flecha Gélida de Redemoinho Estelar Gelado atinge o primeiro inimigo, ou quando o Sinal Estelar Gélido atinge um inimigo, gerará 1 acúmulo do efeito Detector do Talento de Ascensão \"Supressão de Disparo..."
      ],
      [
        "C3 · Batedor Veterano",
        "Aumenta o nível de Canção da Pena do Céu em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Bênção do Sol Gelado",
        "Quando o estado Pena do Falcão de Canção da Pena do Céu de Mika cura os outros personagens da equipe, regenerará 3 de Energia Elemental para Mika. É possível regenerar Energia Elemental em um estado Pena do Falcão de..."
      ],
      [
        "C5 · Flecha Sinalizadora",
        "Aumenta o nível do Redemoinho Estelar Gelado em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Conselheiro Acompanhante",
        "Aumenta em 1 o número máximo de acúmulos do efeito Detector do estado Alma do Vento de Redemoinho Estelar Gelado. É necessário desbloquear o Talento de Ascensão \"Supressão de Disparo Rápido\". Além disso, personagens..."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Vida e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "kaveh",
    "name": "Kaveh",
    "epithet": "Refletor Empíreo",
    "rarity": 4,
    "element": "Dendro",
    "weapon": "Espadão",
    "role": "Sub-DPS Fora de Campo",
    "region": "Sumeru",
    "constellationName": "Paradisaea",
    "stats": {
      "hp": 11962,
      "atk": 234,
      "def": 751,
      "ascension": "+96 Proficiência Elemental"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Dendro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Kaveh (4★ Dendro · Espadão) atua como sub-dps fora de campo em composições de Sumeru, combinando aplicação Dendro com escalonamento de +96 Proficiência Elemental.",
    "about": "Um arquiteto renomado de Sumeru, é preocupado demais com muitas coisas. Um esteta perturbado pela realidade.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Kaveh na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Configuração Esquemática",
        "text": "Ataque Normal Usa Mehrak para realizar até 4 golpes consecutivos. Ataque Carregado Drena Stamina ao longo do tempo para realizar cortes contínuos. Ao final da sequência, realiza um corte ainda mais poderoso. Ataque Imersivo Mergulha em pleno ar para golpear o..."
      },
      {
        "kind": "skill",
        "name": "Genialidade Artística",
        "text": "Usa a habilidade de mapeamento de Mehrak ofensivamente, fazendo um escaneamento circular que causa Dano Dendro em AdE e escaneando todos os Núcleos Dendro dentro da AdE, fazendo-os explodir imediatamente. Mehrak foi criado modificando tecnologia antiga, e..."
      },
      {
        "kind": "burst",
        "name": "Palácio Resplandecente",
        "text": "Libera a energia de Mehrak completamente, criando um espaço mapeado cúbico que causa Dano Dendro em AdE contra os inimigos dentro dele, explode todos os Núcleos Dendro dentro da AdE e fortalece as habilidades de combate de Kaveh por um tempo: · Aumenta a AdE..."
      },
      {
        "kind": "a1",
        "name": "Responsabilidade do Arquiteto",
        "text": "Quando um Dano é causado por um Núcleo Dendro (Incluindo Dano causado por Germinação e Superflorescimento) em Kaveh, ele recupera Vida igual a 300% da sua Proficiência Elemental. Este efeito pode ser ativado uma vez a cada 0.5s."
      },
      {
        "kind": "a4",
        "name": "Conceitos Criativos do Artesão",
        "text": "Durante o Palácio Resplandecente, quando o Ataque Normal, Ataque Carregado ou Ataque Imersivo de Kaveh atinge os oponentes, sua Proficiência Elemental aumenta em 25. Este efeito pode ser ativado uma vez a cada 0.1s, com o máximo de 4 acúmulos. Este efeito é..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Kaveh para aplicar Dendro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Palácio Resplandecente após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Dendro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Memórias da Floresta",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Sonhos Dourados",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Saudações Sublimes",
        "Dentro de 3s após utilizar Genialidade Artística, a RES Dendro de Kaveh é aumentada em 50% e ele receberá 25% a mais de cura."
      ],
      [
        "C2 · A Grande Estrada",
        "A Vel. de ATQ do Ataque Normal de Kaveh aumenta em 15% durante Palácio Resplandecente."
      ],
      [
        "C3 · Oferenda da Torre Dourada",
        "Aumenta o nível de Palácio Resplandecente em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Festa dos Cem Pilares",
        "Núcleos Dendro criados pela reação de Florescimento ou Florescimento Lunar de Kaveh têm o Dano aumentado em 60%."
      ],
      [
        "C5 · Tesouros Sagrados",
        "Aumenta o nível de Genialidade Artística em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Utopia Celestial",
        "Quando os Ataques Normais, Carregados ou Imersivos de Kaveh atingem os oponentes durante Palácio Resplandecente, ativarão Luz Celestial na posição do oponente, causando 61.8% do ATQ de Kaveh como Dano Dendro em AdE e..."
      ]
    ],
    "strengths": [
      "Aplicação Dendro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +96 Proficiência Elemental e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "nahida",
        "why": "Aplica Dendro em área por 25 s e compartilha até +250 de Proficiência."
      },
      {
        "slug": "kuki-shinobu",
        "why": "Ativa Superflorescimento e mantém a equipe curada."
      }
    ]
  },
  {
    "slug": "baizhu",
    "name": "Baizhu",
    "epithet": "Além da Mortalidade",
    "rarity": 5,
    "element": "Dendro",
    "weapon": "Catalisador",
    "role": "Suporte / Buffer",
    "region": "Liyue",
    "constellationName": "Lagenaria",
    "stats": {
      "hp": 13348,
      "atk": 193,
      "def": 500,
      "ascension": "+28,8% Vida"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Dendro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Baizhu (5★ Dendro · Catalisador) atua como suporte / buffer em composições de Liyue, combinando aplicação Dendro com escalonamento de +28,8% Vida.",
    "about": "O dono do Chalé de Bubu, sempre com uma cobra branca chamada Changsheng pendurada no pescoço. Um grande conhecedor de medicina, suas verdadeiras intenções são um grande mistério.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Baizhu na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Acupuntura Dourada",
        "text": "Ataque Normal Realiza até 4 ataques que infligem Dano Dendro. Ataque Carregado Consome uma certa quantidade de Stamina para infligir Dano Dendro em uma AdE após um curto período de canalização. Ataque Imersivo Reunindo o poder do Dendro, mergulha em direção..."
      },
      {
        "kind": "skill",
        "name": "Diagnóstico Universal",
        "text": "Controla um Espírito Sérico, fazendo-o atacar os inimigos próximos, causando Dano Dendro. Depois de realizar até 3 ataques, ou quando não houver inimigos próximos, o Espírito Sérico retornará, regenerando Vida de todos os personagens da equipe próximos; a..."
      },
      {
        "kind": "burst",
        "name": "Cura Holística",
        "text": "Entra no estado Édito Pulsante, criando um Escudo Impenetrável que possui um efeito de 250% de absorção de Dano Dendro. Enquanto estiver no estado Édito Pulsante, gerará um novo Escudo Impenetrável a cada 2.5s. Segundo as circunstâncias abaixo, regenerará..."
      },
      {
        "kind": "a1",
        "name": "Cinco Fortunas Eternas",
        "text": "Baizhu ganha diferentes efeitos conforme a Vida atual do personagem ativo: · Quando a Vida é menor do que 50%, Baizhu ganha 20% de Bônus de Cura. · Quando a Vida é igual ou maior do que 50%, Baizhu ganha 25% de Bônus de Dano Dendro."
      },
      {
        "kind": "a4",
        "name": "Mãe Terra",
        "text": "Personagens curados pelo Escudo Impenetrável ganharão o efeito \"Era da Proteção Verdejante\": Cada 1.000 pontos de Vida Máxima de Baizhu abaixo de 50.000 aumenta o Dano das reações de Queimaduras, Florescimento, Superflorescimento e Germinação em 2%. O Dano..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Baizhu para aplicar Dendro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Cura Holística após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Dendro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Memórias da Floresta",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Sonhos Dourados",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Observação Atenta",
        "Diagnóstico Universal ganha 1 carga adicional."
      ],
      [
        "C2 · Discernimento Incisivo",
        "Quando o personagem ativo da equipe atinge um inimigo próximo com um ataque, Baizhu lançará Espírito Sérico: Corte. Espírito Sérico: Corte realizará até um Ataque e retornará, causando 250% do ATQ de Baizhu como Dano..."
      ],
      [
        "C3 · Estabilidade Total",
        "Aumenta o nível de Cura Holística em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Percepção Ancestral",
        "Durante 15s após o uso de Cura Holística, Baizhu aumenta a Proficiência Elemental de todos os aliados próximos em 80."
      ],
      [
        "C5 · Sinais Ocultos da Mudança",
        "Aumenta o nível de Diagnóstico Universal em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Eliminação de Qi Malicioso",
        "Aumenta o Dano causado pelo Espiriveio de Cura Holística em 8% da Vida Máxima de Baizhu. Além disso, quando Espírito Sérico ou Espírito Sérico: Corte atingem um inimigo, há 100% de chance de gerar um Escudo Impenetrável..."
      ]
    ],
    "strengths": [
      "Aplicação Dendro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% Vida e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "nahida",
        "why": "Aplica Dendro em área por 25 s e compartilha até +250 de Proficiência."
      },
      {
        "slug": "kuki-shinobu",
        "why": "Ativa Superflorescimento e mantém a equipe curada."
      }
    ]
  },
  {
    "slug": "lynette",
    "name": "Lynette",
    "epithet": "Elegância nas Sombras",
    "rarity": 4,
    "element": "Anemo",
    "weapon": "Espada",
    "role": "DPS em Campo",
    "region": "Fontaine",
    "constellationName": "Felis Alba",
    "stats": {
      "hp": 12397,
      "atk": 232,
      "def": 712,
      "ascension": "+24,0% Bônus de Dano Anemo"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Lynette (4★ Anemo · Espada) atua como dps em campo em composições de Fontaine, combinando aplicação Anemo com escalonamento de +24,0% Bônus de Dano Anemo.",
    "about": "Uma assistente de mágico de poucas palavras. Sua personalidade é tão difícil de adivinhar como um gato.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Lynette na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Rapieira Veloz",
        "text": "Ataque Normal Realiza até 4 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir 2 golpes rápidos com a espada. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando Dano aos inimigos ao longo do caminho e..."
      },
      {
        "kind": "skill",
        "name": "Barreira das Sombras",
        "text": "Balança sua capa e faz um Golpe das Sombras, causando Dano Anemo. Quando o Golpe das Sombras atingir um inimigo, regenerará Vida para Lynette. A quantidade de Vida regenerada é baseada na Vida Máxima de Lynette, e depois disso, consumirá uma certa quantidade..."
      },
      {
        "kind": "burst",
        "name": "Magia: Transformação Surpreendente",
        "text": "Lynette levanta um manto, causando Dano Anemo em AdE e usa uma técnica fantástica para se transformar numa gigantesca Caixa Surpresa Miau Miau! Caixa Surpresa Miau Miau · Provoca os inimigos próximos continuamente, atraindo seus ataques. · Periodicamente..."
      },
      {
        "kind": "a1",
        "name": "Sincronia Engenhosa",
        "text": "Nos 10s depois de lançar Magia: Transformação Surpreendente, se a equipe possuir personagens de 1/2/3/4 Tipos Elementais diferentes, aumentará o ATQ de todos os membros da equipe em 8%/12%/16%/20%."
      },
      {
        "kind": "a4",
        "name": "Item Concluído",
        "text": "Quando a Caixa Surpresa Miau Miau invocada de Magia: Transformação Surpreendente passar por uma Conversão Elemental, aumenta o Dano do Supremo de Lynette em 15%. Esse efeito é contínuo até o final da duração da Caixa Surpresa Miau Miau."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Lynette para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Magia: Transformação Surpreendente após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Uma Lâmina Fria como a Água",
        "Quando um Golpe das Sombras de Barreira das Sombras atingir um inimigo com Marca da Sombra, gerará um redemoinho de vento na posição desse inimigo, atraindo continuamente os inimigos próximos."
      ],
      [
        "C2 · Mistérios Infinitos",
        "Quando a Caixa Surpresa Miau Miau de Magia: Transformação Surpreendente dispara seu Feixe Colorido, disparará um Feixe Colorido adicional."
      ],
      [
        "C3 · Fitar da Inversão Cognitiva",
        "Aumenta o nível de Magia: Transformação Surpreendente em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Coordenação Tácita",
        "Aumenta o número de usos de Barreira das Sombras em 1."
      ],
      [
        "C5 · Ambiguidade Obscura",
        "Aumenta o nível de habilidade da Barreira das Sombras em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Olho da Verdade",
        "Quando Lynette lançar o Golpe das Sombras de Barreira das Sombras, obterá um Encantamento Anemo e Bônus de Dano Anemo de 20% por 6s."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Bônus de Dano Anemo e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "lyney",
    "name": "Lyney",
    "epithet": "Espetáculo Fantasmagórico",
    "rarity": 5,
    "element": "Pyro",
    "weapon": "Arco",
    "role": "DPS em Campo",
    "region": "Fontaine",
    "constellationName": "Felis Fuscus",
    "stats": {
      "hp": 11021,
      "atk": 318,
      "def": 538,
      "ascension": "+19,2% Taxa Crítica"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Pyro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Lyney (5★ Pyro · Arco) atua como dps em campo em composições de Fontaine, combinando aplicação Pyro com escalonamento de +19,2% Taxa Crítica.",
    "about": "O famoso Mágico de Fontaine, astuto e habilidoso em atuação, atrai os corações do público com suas técnicas e palavras requintadas.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Lyney na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Translocação de Carta Forçada",
        "text": "Ataque Normal Realiza até 4 disparos consecutivos com seu arco. Ataque Imersivo Dispara uma chuva de flechas no ar e cai rapidamente na direção do chão, causando Dano em AdE durante a queda. Ataque Carregado Realiza um Disparo com Mira mais preciso e que..."
      },
      {
        "kind": "skill",
        "name": "Luzes Chocantes",
        "text": "Lyney brande seu chapéu, explodindo fogos de artifício. Quando é lançado, eliminará os \"Resquícios Mágicos\" possuídos, causando Dano Pyro em AdE contra os inimigos em sua frente. Aumentará o Dano de acordo com o número de acúmulos consumidos, e regenerará..."
      },
      {
        "kind": "burst",
        "name": "Truque Maravilhoso: Tour Fantástica",
        "text": "Lyney lança sua magia, se transformando em um Gato Brincalhão de Chapéu (Não é o Chapéu do Gato Brincalhão, são itens de apresentação diferentes!). Quando o Gato Brincalhão de Chapéu toca um inimigo, fará chamas caírem nele, causando Dano Pyro uma vez por..."
      },
      {
        "kind": "a1",
        "name": "Apresentação Perigosa",
        "text": "Se Lyney consumir Vida ao disparar a Flecha da Magia Secreta, quando o Chapéu do Gato Brincalhão invocado por essa Flecha da Magia Secreta atingir um inimigo, regenerará 3 de Energia Elemental para Lyney, e aumentará seu Dano causado em 80% do ATQ."
      },
      {
        "kind": "a4",
        "name": "Aplausos Deslumbrados!",
        "text": "Aumenta o Dano causado por Lyney contra inimigos afetados por Pyro. Aumentará da seguinte forma: · Dano base aumenta em 60%. · Aumenta o Dano em 20% para cada personagem na equipe além de Lyney de Tipo Elemental Pyro. Lyney pode ganhar um total de 100% de..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Lyney para aplicar Pyro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Truque Maravilhoso: Tour Fantástica após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Pyro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Truque Aéreo",
        "Você pode ter até 2 Chapéus do Gato Brincalhão ao mesmo tempo. Além disso, quando a Flecha da Magia Secreta atingir um inimigo, invocará 2 Chapéus do Gato Brincalhão e obterá um acúmulo extra de \"Resquício Mágico\". Esse..."
      ],
      [
        "C2 · Truque Atrativo",
        "Quando Lyney está no campo de batalha, obterá um acúmulo do efeito \"Foco Atento\" a cada 2s, aumentando o Dano CRIT de Lyney em 20%. Esse efeito pode acumular até 3 vezes e será removido quando Lyney sair do campo de..."
      ],
      [
        "C3 · Mímica Genial",
        "Aumenta o nível do Ataque Normal: Translocação de Carta Forçada em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Estratégia Ensaiada",
        "Quando um Ataque Carregado de Tipo Elemental Pyro de Lyney atinge um inimigo, esse inimigo terá sua RES Pyro reduzida em 20% por 6s."
      ],
      [
        "C5 · Magia Escondida",
        "Aumenta o nível de Truque Maravilhoso: Tour Fantástica em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Sorriso Contrário",
        "Quando Lyney dispara uma Flecha da Magia Secreta, disparará um Fogo de Artifício Mágico: Orquestra, causando 80% do Dano de Fogos de Artifício Mágicos. Esse Dano é considerado Dano de Ataque Carregado."
      ]
    ],
    "strengths": [
      "Aplicação Pyro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +19,2% Taxa Crítica e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "bennett",
        "why": "Fornece +1.000+ ATQ Plano, cura e Ressonância Pyro (+25% ATQ)."
      },
      {
        "slug": "citlali",
        "why": "Habilita Fusão com escudo e redução de Resistência Pyro."
      }
    ]
  },
  {
    "slug": "freminet",
    "name": "Freminet",
    "epithet": "Ansioso por Sonhos Profundos",
    "rarity": 4,
    "element": "Cryo",
    "weapon": "Espadão",
    "role": "Sub-DPS Fora de Campo",
    "region": "Fontaine",
    "constellationName": "Automaton",
    "stats": {
      "hp": 12071,
      "atk": 255,
      "def": 708,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Freminet (4★ Cryo · Espadão) atua como sub-dps fora de campo em composições de Fontaine, combinando aplicação Cryo com escalonamento de +24,0% ATQ.",
    "about": "Um jovem reservado muito habilidoso em mergulho. Sob seu comportamento distante e frio, há um coração puro isento de qualquer falha.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Freminet na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Espada do Fluxo",
        "text": "Ataque Normal Realiza até 4 golpes consecutivos. Ataque Carregado Drena Stamina ao longo do tempo para realizar um ataque giratório contínuo contra todos os inimigos próximos. Ao final da sequência, realiza um corte poderoso. Ataque Imersivo Mergulha em pleno..."
      },
      {
        "kind": "skill",
        "name": "Fluxo Pressurizado",
        "text": "Faz um Ataque de Impulso Ascendente que causa Dano Cryo e entra no estado Tempo Pers por 10s. Enquanto estiver no estado Tempo Pers, a Habilidade Elemental será convertida em Pressão Esmagadora. Pressão Esmagadora Realiza ataques diferentes segundo o Nível de..."
      },
      {
        "kind": "burst",
        "name": "Emboscada das Sombras",
        "text": "Liberta um ar frio que não pode ser tocado, causando Dano Cryo em AdE, redefinindo a recarga da Habilidade \"Fluxo Pressurizado\" e entrando no modo Caçador Secreto por 10s. Quando estiver no modo Caçador Secreto, aumenta a RES contra Interrupção de Freminet, e..."
      },
      {
        "kind": "a1",
        "name": "Mergulho da Saturação",
        "text": "Ao lançar Fluxo Pressurizado: Pressão Esmagadora, se o Nível de Pressão do Tempo Pers for menor que 4, a recarga de Fluxo Pressurizado será reduzida em 1s."
      },
      {
        "kind": "a4",
        "name": "Condensadores Paralelos",
        "text": "Quando Freminet desencadeia a reação de Quebrar Gelo contra um inimigo, o dano causado pelo Fluxo Pressurizado: Pressão Esmagadora será aumentado em 40% por 5s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Freminet para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Emboscada das Sombras após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Sonhos das Profundezas Espumantes",
        "A Taxa CRIT de Fluxo Pressurizado: Pressão Esmagadora é aumentada em 15%."
      ],
      [
        "C2 · Pinguins e a Terra da Abundância",
        "Lançar Fluxo Pressurizado: Pressão Esmagadora regenerará 2 de Energia para Freminet. Se a Pressão Esmagadora estiver no Nível 4 ao lançar, restaurará 3 de Energia."
      ],
      [
        "C3 · Canções das Areias Brancas",
        "Aumenta o nível do Ataque Normal: Espada do Fluxo em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Dança da Lua Nevada e Flauta",
        "Após Freminet desencadear uma reação de Congelamento, Quebrar Gelo, Supercondutor ou Supercondutor Estelar, aumenta seu ATQ em 9%. Esse efeito dura 6s e pode ser acumulado 2 vezes, podendo ser desencadeado uma vez a..."
      ],
      [
        "C5 · Noites de Risos e Fogueiras",
        "Aumenta o nível de Fluxo Pressurizado em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Momento do Despertar",
        "Após Freminet desencadear uma reação de Congelamento, Quebrar Gelo, Supercondutor ou Supercondutor Estelar aumenta seu Dano CRIT em 12%. Esse efeito dura 6s e pode ser acumulado 3 vezes, podendo ser desencadeado uma vez..."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "wriothesley",
    "name": "Wriothesley",
    "epithet": "Emissário da Culpa Incógnita",
    "rarity": 5,
    "element": "Cryo",
    "weapon": "Catalisador",
    "role": "DPS em Campo",
    "region": "Fontaine",
    "constellationName": "Cerberus",
    "stats": {
      "hp": 13593,
      "atk": 311,
      "def": 763,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Wriothesley (5★ Cryo · Catalisador) atua como dps em campo em composições de Fontaine, combinando aplicação Cryo com escalonamento de +38,4% Dano Crítico.",
    "about": "Duque da Fortaleza Meropide, Lorde Incógnito das profundezas obscuras.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Wriothesley na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Punho Gelado Destruidor",
        "text": "Ataque Normal Concentra gelo nos punhos, desferindo poderosos Socos Repulsores, dando até cinco golpes rápidos e causando Dano Cryo. Além disso, o Combo de Ataques Normais não será redefinido por um curto tempo após correr ou após lançar a Habilidade..."
      },
      {
        "kind": "skill",
        "name": "Corrida da Presa Gelada",
        "text": "Ajustando sua respiração e ritmo com agilidade, Wriothesley dá um passo à frente e entra no estado Julgamento do Gelo Feroz para executar ataques ainda mais poderosos. Julgamento do Gelo Feroz · Aumenta a Resistência contra Interrupção de Wriothesley. ·..."
      },
      {
        "kind": "burst",
        "name": "Mordida do Lobo de Ouro Escuro",
        "text": "Empunhando as luvas, desfere um soco concentrado de geada, fazendo com que Estalactites Cryo sejam disparadas numa área à frente e causando várias instâncias de Dano Cryo em AdE. Arkhe: Ousia Quando o ataque de Estalactites Cryo terminar, fará uma Lâmina da..."
      },
      {
        "kind": "a1",
        "name": "Haverá Arguição Pela Justiça",
        "text": "Quando a Vida de Wriothesley for inferior a 60%, ele obtém \"Ordem da Graça\", fazendo com que seu próximo Ataque Carregado de Ataque Normal: Punho Gelado Destruidor fique mais forte e se torne Disciplina: Soco do Salto Gelado. O ataque não consumirá Stamina,..."
      },
      {
        "kind": "a4",
        "name": "Retribuição do Pecado",
        "text": "Quando a Vida de Wriothesley aumentar ou diminuir, se ele estiver no estado Julgamento do Gelo Feroz de Corrida da Presa Gelada, o estado Julgamento do Gelo Feroz ganhará um acúmulo do efeito \"Édito do Processo\", podendo ser acumulado até 5 vezes. Cada..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Wriothesley para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Mordida do Lobo de Ouro Escuro após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Aterrorizando Criminosos",
        "Muda a \"Ordem da Graça\" do Talento de Ascensão \"Haverá Arguição Pela Justiça\": Quando a Vida de Wriothesley for inferior a 60%, ou quando estiver no estado Julgamento do Gelo Feroz de Corrida da Presa Gelada e o quinto..."
      ],
      [
        "C2 · Prendendo os Arrogantes",
        "Ao lançar Mordida do Lobo de Ouro Escuro, cada acúmulo do efeito \"Édito do Processo\" do Talento de Ascensão \"Retribuição do Pecado\" aumentará o Dano causado em 40%. É preciso ter desbloqueado o Talento de Ascensão..."
      ],
      [
        "C3 · Punindo as Fraudes",
        "Aumenta o nível do Ataque Normal: Punho Gelado Destruidor em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Redimindo Aqueles Que Sofrem",
        "Aumenta a Vida que Wriothesley regenera com Disciplina: Soco do Salto Gelado para 50% de sua Vida Máxima. É necessário ter desbloqueado o Talento de Ascensão \"Haverá Arguição Pela Justiça\". Além disso, quando..."
      ],
      [
        "C5 · Misericórdia aos Caluniados",
        "Aumenta o nível de Mordida do Lobo de Ouro Escuro em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Valorizando os Inocentes",
        "Aumenta a Taxa CRIT de Disciplina: Soco do Salto Gelado em 10%, o Dano CRIT em 80% e dispara uma Estalactite Cryo adicional que causa 100% do Dano Base de Disciplina: Soco do Salto Gelado como Dano Cryo. O Dano causado..."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "charlotte",
    "name": "Charlotte",
    "epithet": "Lentes em Busca da Verdade",
    "rarity": 4,
    "element": "Cryo",
    "weapon": "Catalisador",
    "role": "Sub-DPS Fora de Campo",
    "region": "Fontaine",
    "constellationName": "Hualina Veritas",
    "stats": {
      "hp": 10766,
      "atk": 173,
      "def": 546,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Charlotte (4★ Cryo · Catalisador) atua como sub-dps fora de campo em composições de Fontaine, combinando aplicação Cryo com escalonamento de +24,0% ATQ.",
    "about": "A jornalista cheia de energia do Pássaro a Vapor, sempre correndo atrás da \"verdade\".",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Charlotte na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Foto de Cores Frias",
        "text": "Ataque Normal Mira nos alvos com o Monsieur Verite, e com sua câmera personalizada, Charlotte desfere 3 golpes consecutivos, causando Dano Cryo. Ataque Carregado Consome uma certa quantidade de Stamina, e depois de uma curta preparação, envia Monsieur Verite..."
      },
      {
        "kind": "skill",
        "name": "Enquadramento: Composição do Ponto de Congelamento",
        "text": "Usando os instintos aguçados de uma repórter, Charlotte usa suas habilidades de fotografia para produzir efeitos diferentes ao pressionar ou manter pressionada a Habilidade. Pressionar Tira uma foto usando Monsieur Verite, causando Dano Cryo em AdE contra os..."
      },
      {
        "kind": "burst",
        "name": "Determinado: Confirmação Geral",
        "text": "Condensando o gelo para criar a assinatura do Pássaro a Vapor, Charlotte cria a \"Área de Flash\", causando Dano Cryo em AdE e regenerando Vida para todos os membros próximos da equipe. A quantidade regenerada é baseada no ATQ de Charlotte. Área de Flash · Em..."
      },
      {
        "kind": "a1",
        "name": "Momento do Impacto",
        "text": "Ao derrotar inimigos marcados por Foco Impressionante, reduz a recarga de Enquadramento: Composição do Ponto de Congelamento em 2s. A recarga da Habilidade Elemental pode ser reduzida até 4 vezes a cada 12s dessa forma."
      },
      {
        "kind": "a4",
        "name": "Investigação Diversa",
        "text": "Quando a equipe contém 1/2/3 personagens de Fontaine além da própria Charlotte, ela ganha 5%/10%/15% de Bônus de Cura. Quando a equipe contém 1/2/3 personagens que não são de Fontaine, Charlotte ganha 5%/10%/15% de Bônus de Dano Cryo."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Charlotte para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Determinado: Confirmação Geral após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Necessidade de Verificar Fatos",
        "Depois de Determinado: Confirmação Geral curar um personagem, aplicará a marca de Verificação no personagem, que o curará uma vez a cada 2s com base em 80% do ATQ de Charlotte. Esse efeito dura 6s."
      ],
      [
        "C2 · Dever de Buscar a Verdade",
        "Ao lançar Enquadramento: Composição do Ponto de Congelamento, quando Monsieur Verite atingir 1/2/3 ou mais inimigos, aumenta o ATQ de Charlotte em 10%/20%/30% por 12s."
      ],
      [
        "C3 · Imperativo pela Independência",
        "Aumenta o nível de Determinado: Confirmação Geral em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Responsabilidade para Supervisionar",
        "Quando Determinado: Confirmação Geral atinge um inimigo marcado por Silhueta Instantânea ou Foco Impressionante, aumenta o Dano causado em 10% e regenera 2 de Energia Elemental para Charlotte. A Energia Elemental pode..."
      ],
      [
        "C5 · Princípio de Consciência",
        "Aumenta o nível de Enquadramento: Composição do Ponto de Congelamento em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Resumo de Interesse",
        "Quando o Ataque Normal e Carregado do personagem ativo atingem um inimigo marcado por Foco Impressionante de Enquadramento: Composição do Ponto de Congelamento, Monsieur Verite fará um Ataque Coordenado que causa 180%..."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "gaming",
    "name": "Gaming",
    "epithet": "Olhar Leonino",
    "rarity": 4,
    "element": "Pyro",
    "weapon": "Espadão",
    "role": "Sub-DPS Fora de Campo",
    "region": "Liyue",
    "constellationName": "Leo Expergiscens",
    "stats": {
      "hp": 11419,
      "atk": 302,
      "def": 703,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Pyro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Gaming (4★ Pyro · Espadão) atua como sub-dps fora de campo em composições de Liyue, combinando aplicação Pyro com escalonamento de +24,0% ATQ.",
    "about": "Guarda de aluguel da Agência de Transporte Seguro Espada & Caixa, líder do grupo Bestas Místicas Poderosas.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Gaming na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lâmina Estelar",
        "text": "Ataque Normal Realiza até 4 golpes consecutivos. Ataque Carregado Drena Stamina ao longo do tempo para realizar um ataque giratório contínuo contra todos os inimigos próximos. Ao final da sequência, realiza um corte poderoso. Ataque Imersivo Mergulha em pleno..."
      },
      {
        "kind": "skill",
        "name": "Ascensão Bestial",
        "text": "Ataca para frente com as artes Wushou, saltando no ar quando atingir o alvo ou o terreno. Quando Gaming usar sua Habilidade Elemental, Ascensão Bestial, para ascender no ar, e se realizar um Ataque Imersivo imediatamente, lançará um poderoso Ataque Imersivo:..."
      },
      {
        "kind": "burst",
        "name": "Dança das Chamas Douradas",
        "text": "Gaming entra na Postura Wushou, aplicando Pyro em Gaming por um curto tempo, regenerando uma certa quantidade de Vida e invocando seu fiel companheiro, o Suanni Man Chai para esmagar seu alvo, causando Dano Pyro em AdE. Depois de atacar seu alvo, Man Chai vai..."
      },
      {
        "kind": "a1",
        "name": "Dança da Ascensão",
        "text": "Depois que o Ataque Imersivo: Caminhador das Nuvens de Ascensão Bestial atingir o inimigo, regenera Vida para Gaming a cada 0.2s. A quantidade regenerada equivale a 1.5% da Vida Máxima de Gaming e dura 0.8s."
      },
      {
        "kind": "a4",
        "name": "Ar da Prosperidade",
        "text": "Quando a Vida de Gaming é inferior a 50%, obtém 20% de Bônus de Cura. Quando a Vida de Gaming é maior ou equivalente a 50%, Ataque Imersivo: Caminhador das Nuvens causa 20% a mais de Dano."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Gaming para aplicar Pyro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Dança das Chamas Douradas após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Pyro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Abençoador",
        "Quando o Suanni Man Chai de Dança das Chamas Douradas reunir-se com Gaming, regenerará 15% da Vida de Gaming."
      ],
      [
        "C2 · As Ameixas Desabrocham Sob os Pés",
        "Quando Gaming é curado, se essa cura sobrecurar, o ATQ de Gaming aumentará 20% por 5s."
      ],
      [
        "C3 · Espírito Desperto",
        "Aumenta o nível da Ascensão Bestial em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Voando Entre Montanhas",
        "Quando o Ataque Imersivo: Caminhador das Nuvens de Ascensão Bestial atinge um inimigo, regenera 2 de Energia Elemental para Gaming. Esse efeito pode ser desencadeado uma vez a cada 0.2s."
      ],
      [
        "C5 · Rugido Perseguidor de Demônios",
        "Aumenta o nível da Dança das Chamas Douradas em 3 níveis. Sendo o nível máximo de elevação 15."
      ],
      [
        "C6 · Domesticando Todas as Bestas",
        "Aumenta a Taxa CRIT do Ataque Imersivo: Caminhador das Nuvens de Ascensão Bestial em 20%, o Dano CRIT em 40%, e a AdE de Ataque."
      ]
    ],
    "strengths": [
      "Aplicação Pyro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "bennett",
        "why": "Fornece +1.000+ ATQ Plano, cura e Ressonância Pyro (+25% ATQ)."
      },
      {
        "slug": "citlali",
        "why": "Habilita Fusão com escudo e redução de Resistência Pyro."
      }
    ]
  },
  {
    "slug": "xianyun",
    "name": "Xianyun",
    "epithet": "Mensageira Celestial",
    "rarity": 5,
    "element": "Anemo",
    "weapon": "Catalisador",
    "role": "Sub-DPS Fora de Campo",
    "region": "Liyue",
    "constellationName": "Grus Serena",
    "stats": {
      "hp": 10409,
      "atk": 335,
      "def": 573,
      "ascension": "+28,8% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Xianyun (5★ Anemo · Catalisador) atua como sub-dps fora de campo em composições de Liyue, combinando aplicação Anemo com escalonamento de +28,8% ATQ.",
    "about": "Uma dos Adepti Poderosos e Iluminados de Jueyun, conhecida como Retentora de Nuvem. Domina as artes mecânicas, seu coração percorre o mundo efêmero dos mortais, e seu nome entre eles é Xianyun.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Xianyun na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Palavras de Ventos e Flores",
        "text": "Ataque Normal Realiza até 4 ataques de brisa, infligindo Dano Anemo. Ataque Carregado Consome uma certa quantidade de Stamina, lançando um Anel de Brisa que inflige Dano Anemo contra os inimigos em frente. Ataque Imersivo Reúne o poder do Anemo, mergulhando..."
      },
      {
        "kind": "skill",
        "name": "Nuvens Brancas na Alvorada",
        "text": "Xianyun entra no estado de Transfiguração de Nuvens, no qual ela não sofrerá Dano de Queda e usará a Escada Celestial uma vez. Neste estado, seu Ataque Imersivo será convertido em uma Onda das Nuvens, que causará Dano Anemo em uma AdE e encerrará o estado de..."
      },
      {
        "kind": "burst",
        "name": "As Estrelas se Reúnem no Crepúsculo",
        "text": "Invoca uma brisa sagrada que causa Dano Anemo em AdE e regenera Vida para todos os personagens próximos da equipe. A quantidade regenerada é baseada no ATQ de Xianyun, e invoca um mecanismo Bambu Estelar. Bambu Estelar · Continuamente segue o personagem ativo..."
      },
      {
        "kind": "a1",
        "name": "Perseguição da Pena Gelada",
        "text": "Cada oponente atingido pelas Ondas das Nuvens da Nuvens Brancas na Alvorada concederá a todos os membros da equipe próximos 1 acúmulo de Pena Tempestuosa por 20s. Máximo de 4 acúmulos. Isso fará com que a Taxa CRIT do Dano de Ataque Imersivo dos personagens..."
      },
      {
        "kind": "a4",
        "name": "Pense a Adeptus em seu Reino",
        "text": "Quando o Bambu Estelar criado por As Estrelas se Reúnem no Crepúsculo tem acúmulos de Ajuda Adepti, aumentará o Dano da onda de choque do Ataque Imersivo do personagem ativo próximo. O aumento é equivalente a 200% do ATQ de Xianyun. É possível aumentar o Dano..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Xianyun para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure As Estrelas se Reúnem no Crepúsculo após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Vento Purificador",
        "Nuvens Brancas na Alvorada ganha 1 uso adicional."
      ],
      [
        "C2 · Alheia ao Mundo",
        "Depois de lançar a Escada Celestial de Nuvens Brancas na Alvorada, aumenta o ATQ de Xianyun em 20% por 15s. Além disso, o efeito do Talento de Ascensão \"Pense a Adeptus em seu Reino\" obtém um aumento: quando o Bambu..."
      ],
      [
        "C3 · Criações das Estrelas e da Lua",
        "Aumenta o nível da As Estrelas se Reúnem no Crepúsculo em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Pérola Gourmet Misteriosa",
        "Depois de lançar 1/2/3 Escadas Celestiais em uma instância da Transfiguração de Nuvens de Nuvens Brancas na Alvorada, quando uma Onda das Nuvens é lançada nessa instância e atingir inimigos, curará todos os membros..."
      ],
      [
        "C5 · Beleza Matinal",
        "Aumenta o nível de Nuvens Brancas na Alvorada em 3. Nível máximo de elevação é 15."
      ],
      [
        "C6 · Espírito da Guardiã das Nuvens",
        "Após Xianyun usar 1/2/3 Escadas Celestiais dentro de uma Transfiguração de Nuvens causada por Nuvens Brancas na Alvorada, o Dano CRIT de uma Onda das Nuvens criada nesta instância de Transfiguração de Nuvens será..."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "chiori",
    "name": "Chiori",
    "epithet": "Costureira Trovejante",
    "rarity": 5,
    "element": "Geo",
    "weapon": "Espada",
    "role": "DPS em Campo",
    "region": "Inazuma",
    "constellationName": "Cisoria",
    "stats": {
      "hp": 11438,
      "atk": 323,
      "def": 953,
      "ascension": "+19,2% Taxa Crítica"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Geo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Chiori (5★ Geo · Espada) atua como dps em campo em composições de Inazuma, combinando aplicação Geo com escalonamento de +19,2% Taxa Crítica.",
    "about": "A dona da Boutique Chioriya. É uma costureira renomada em Fontaine.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Chiori na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lâmina Tecelã",
        "text": "Ataque Normal Realiza até 4 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir 2 golpes rápidos com a espada. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando Dano aos inimigos ao longo do caminho e..."
      },
      {
        "kind": "skill",
        "name": "Carícia da Pluma Penada",
        "text": "Avança rapidamente para a frente com um movimento gracioso das mangas, em seguida, convoca a \"Autômata Tamoto\" e realiza um Ataque de Impulso Ascendente que causa Dano Geo em AdE aos inimigos próximos com base no ATQ e DEF da Chiori. Essa habilidade é ativada..."
      },
      {
        "kind": "burst",
        "name": "Lâminas Gêmeas: Em Voo",
        "text": "As espadas gêmeas saem de suas bainhas enquanto Chiori realiza cortes precisos como uma mestre alfaiate, causando Dano Geo em AdE com base em seu ATQ e DEF. \"Domine um princípio, e o caminho para todos os outros se abrirá para você.\""
      },
      {
        "kind": "a1",
        "name": "Feito Sob Medida",
        "text": "Durante um curto período de tempo após executar o Ataque de Impulso Ascendente de Carícia da Pluma Penada, diferentes efeitos são ativados dependendo do que for feito em seguida: se pressionar a Habilidade Elemental, desencadeia \"Costura\"; se pressionar o..."
      },
      {
        "kind": "a4",
        "name": "Retoque Final",
        "text": "Quando um aliado próximo criar uma Construção Geo, Chiori ganha 20% de Bônus de Dano Geo por 20s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Chiori para aplicar Geo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Lâminas Gêmeas: Em Voo após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Geo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sussurro Noturno na Floresta Ecoante",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Pergaminho do Herói da Cidade de Cinzas",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Seis Caminhos da Seda da Sabedoria",
        "A AdE de Autômata Tamoto invocada por Carícia da Pluma Penada é aumentada em 50%. Além disso, se há outro membro Geo na equipe além de Chiori, Carícia da Pluma Penada vai desencadear o seguinte efeito após a investida:..."
      ],
      [
        "C2 · Em Cinco Cores Tingidas",
        "Nos 10s após usar Lâminas Gêmeas: Em Voo, uma boneca Autômato Simples \"Kinu\" vai ser invocada perto do personagem ativo a cada 3s. Kinu atacará inimigos próximos, causando Dano Geo em AdE equivalente a 170% do Dano de..."
      ],
      [
        "C3 · Quatro Embelezamentos de Brocado",
        "Aumenta o nível da Carícia da Pluma Penada em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Três Cortesias da Costura",
        "Por 8s após acionar qualquer um dos efeitos subsequentes do Talento de Ascensão \"Feito Sob Medida\", quando os Ataques Normais, Carregados ou Imersivos do seu personagem ativo atual atingirem um oponente, ele convocará o..."
      ],
      [
        "C5 · Duas Plumas de Seda",
        "Aumenta o Nível de Lâminas Gêmeas: Em Voo em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Buscando o Princípio Universal",
        "Depois de desencadear o efeito subsequente do Talento de Ascensão \"Feito Sob Medida\", a Carícia da Pluma Penada de Chiori vai ter sua recarga reduzida em 12s. É necessário ter desbloqueado o Talento de Ascensão \"Feito..."
      ]
    ],
    "strengths": [
      "Aplicação Geo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +19,2% Taxa Crítica e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "xilonen",
        "why": "Reduz -36% RES Geo/Elemental, cura e ativa Ressonância Geo."
      },
      {
        "slug": "bennett",
        "why": "Entrega ATQ Plano elevado para habilidades e golpes críticos."
      }
    ]
  },
  {
    "slug": "sigewinne",
    "name": "Sigewinne",
    "epithet": "A Filha Transmutada do Dragão",
    "rarity": 5,
    "element": "Hydro",
    "weapon": "Arco",
    "role": "Suporte / Buffer",
    "region": "Fontaine",
    "constellationName": "Nereides",
    "stats": {
      "hp": 13348,
      "atk": 193,
      "def": 500,
      "ascension": "+28,8% Vida"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Hydro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Sigewinne (5★ Hydro · Arco) atua como suporte / buffer em composições de Fontaine, combinando aplicação Hydro com escalonamento de +28,8% Vida.",
    "about": "Uma Melusine e a Enfermeira-Chefe da Fortaleza Meropide. Ela cuida igualmente de todo presidiário da prisão submarina.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Sigewinne na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Tratamento Direcionado",
        "text": "Ataque Normal Realiza até 3 ataques consecutivos com um arco. Ataque Carregado Realiza um Disparo com Mira mais preciso com dano aumentado. Enquanto mira, o poder Hydro acumulará continuamente na flecha. Após carregamento completo, Sigewinne disparará..."
      },
      {
        "kind": "skill",
        "name": "Terapia de Água Saltitante",
        "text": "Estoura uma Bolha Revigorante que estimula o fluxo sanguíneo e ajuda os pacientes a adormecerem com uma pistola de bolhas feita na Fortaleza Meropide. Bolhas Revigorantes vão ricochetear entre oponentes próximos, causando Dano Hydro baseado na Vida Máxima de..."
      },
      {
        "kind": "burst",
        "name": "Injeção Super Saturada",
        "text": "Tira uma seringa especial feita na Fortaleza Meropide e ataca a área em frente com ondas de gentileza e remédio, causando Dano Hydro em AdE baseado na Vida Máxima de Sigewinne. Além disso, Sigewinne absorve até 2 Gotas d'Água Primordial próximas antes de usar..."
      },
      {
        "kind": "a1",
        "name": "Requer Descanso Apropriado",
        "text": "Sigewinne concede a si mesma o efeito \"Descanso de Cama Restrito\" por 18s após usar Terapia de Água Saltitante: Sigewinne ganha 8% de Bônus de Dano Hydro e 10 acúmulos de Convalescença. Quando a Habilidade Elemental de seu próprio personagem próximo não..."
      },
      {
        "kind": "a4",
        "name": "Diagnóstico Detalhado, Tratamento Meticuloso",
        "text": "Quando Sigewinne cura, a quantidade curada é aumentada segundo o valor total atual do Contrato de Vida de todos os membros da equipe: para cada 1.000 de Vida de Contrato de Vida, a cura é aumentada em 3%. A quantidade de cura fornecida pode ser aumentada em..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Sigewinne para aplicar Hydro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Injeção Super Saturada após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Hydro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · \"Pode o Mais Alegre dos Espíritos Entender a Ansiedade?\"",
        "A Bolha Revigorante da Terapia de Água Saltitante pode ricochetear mais 3 vezes, e os 3 primeiros ricochetes não farão as Bolhas Revigorantes diminuírem. O Talento de Ascensão \"Requer Descanso Apropriado\" é fortalecido:..."
      ],
      [
        "C2 · \"Pode o Mais Misericordioso Espírito Derrotar seus Inimigos?\"",
        "Ao usar Terapia de Água Saltitante e Injeção Super Saturada, Sigewinne pode criar um Escudo de Bolhas equivalente a 30% de sua Vida Máxima e que absorve Dano Hydro com 250% de eficiência, que dura até a conclusão do..."
      ],
      [
        "C3 · \"Pode o mais Saudável Espírito Curar Febres?\"",
        "Aumenta o nível de Terapia de Água Saltitante em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · \"Pode o mais Adorável Espírito Conter a Queda?\"",
        "Duração de Injeção Super Saturada é estendida em 3s."
      ],
      [
        "C5 · \"Pode o mais Alegre Espírito Aliviar a Agonia?\"",
        "Aumenta o nível do Injeção Super Saturada em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · \"O Espírito mais Radiante Rezaria por Mim?\"",
        "Quando Sigewinne cura, ela aumentará a Taxa CRIT e Dano CRIT de sua Injeção Super Saturada baseado em sua Vida Máxima. Para cada 1.000 de Vida Máxima que ela tem, aumentará a Taxa CRIT em 0.4% e o Dano CRIT em 2.2% por..."
      ]
    ],
    "strengths": [
      "Aplicação Hydro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% Vida e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Amplifica todo o dano da equipe em até +75% e ativa Ressonância Hydro."
      },
      {
        "slug": "kazuha",
        "why": "Agrupa inimigos e corta -40% RES Hydro com Sombra Verde."
      }
    ]
  },
  {
    "slug": "sethos",
    "name": "Sethos",
    "epithet": "Medida da Sabedoria",
    "rarity": 4,
    "element": "Electro",
    "weapon": "Arco",
    "role": "Sub-DPS Fora de Campo",
    "region": "Sumeru",
    "constellationName": "Basileos Delta",
    "stats": {
      "hp": 9787,
      "atk": 227,
      "def": 560,
      "ascension": "+96 Proficiência Elemental"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Electro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Sethos (4★ Electro · Arco) atua como sub-dps fora de campo em composições de Sumeru, combinando aplicação Electro com escalonamento de +96 Proficiência Elemental.",
    "about": "Herdeiro do Templo do Silêncio. Carrega segredos e vem das areias.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Sethos na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Técnica do Arco Real",
        "text": "Ataque Normal Realiza até 3 disparos consecutivos com um arco. Ataque Carregado Realiza um Disparo com Mira mais preciso com Dano aumentado. Ao mirar, o poder do Electro irá se acumular na ponta da flecha antes que ela seja lançada. Possui diferentes efeitos..."
      },
      {
        "kind": "skill",
        "name": "Ritual Antigo: Rugido Trovejante da Areia",
        "text": "Reúne o poder do trovão, causando Dano Electro em uma AdE contra os inimigos e recuando rapidamente. Se esse ataque desencadear Eletricamente Carregado, Carga Lunar, Supercondutor, Supercondutor Estelar, Sobrecarga, Aceleração, Intensificação,..."
      },
      {
        "kind": "burst",
        "name": "Ritual Secreto: Perfura-Sombra do Crepúsculo",
        "text": "Realiza um ritual secreto, entrando no estado \"Meditação do Ocaso\", em que os Ataques Normais de Sethos são convertidos em Flechas do Crepúsculo que perfuram os inimigos: causa Dano Electro contra os inimigos em seu caminho, com aumento de Dano baseado na..."
      },
      {
        "kind": "a1",
        "name": "Enigma da Pipa Escura",
        "text": "Ao mirar, o tempo de carregamento é reduzido em 0.285s baseado em cada ponto atual da Energia Elemental de Sethos. O tempo de carregamento pode ser reduzido no mínimo 0.3s dessa forma e um máximo de 20 de Energia Elemental pode ser contado. Se uma Flecha..."
      },
      {
        "kind": "a4",
        "name": "Bênção do Rei das Areias",
        "text": "Sethos ganha o efeito \"Sombra da Areia Escaldante\", aumentando o Dano causado por Flecha Perfura-Sombra em 700% da Proficiência Elemental de Sethos. O efeito Sombra da Areia Escaldante será cancelado quando alguma das seguintes condições for cumprida: · 5s..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Sethos para aplicar Electro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Ritual Secreto: Perfura-Sombra do Crepúsculo após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Electro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Canção Espiritual do Altar Selado",
        "A Taxa CRIT de Flecha Perfura-Sombra é aumentada em 15%."
      ],
      [
        "C2 · Escrituras de Papiro dos Segredos Silenciosos",
        "Quando qualquer uma das seguintes condições são atingidas, Sethos ganha 15% de Bônus de Dano Electro por 10s que pode acumular duas vezes, com a duração de cada acúmulo sendo contada independentemente: · Consumir..."
      ],
      [
        "C3 · Ode à Sabedoria do Luar",
        "Aumenta o nível do Ataque Normal: Técnica do Arco Real em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Coleção das Penas Reais do Avestruz",
        "Quando Flecha Perfura-Sombra ou Flecha do Crepúsculo atinge 2 ou mais oponentes, todos os membros próximos da equipe ganham 80 de Proficiência Elemental por 10s."
      ],
      [
        "C5 · Registro das Areias Ardentes Solitárias",
        "Aumenta o nível de habilidade da Ritual Secreto: Perfura-Sombra do Crepúsculo em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Tomo do Templo do Sol Patrulhador",
        "Depois que Flecha Perfura-Sombra atingir um oponente, a Energia Elemental consumida pelo Talento de Ascensão \"Enigma da Pipa Escura\" será retornada. Esse efeito pode ser desencadeado uma vez a cada 15s. É necessário ter..."
      ]
    ],
    "strengths": [
      "Aplicação Electro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +96 Proficiência Elemental e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "fischl",
        "why": "Bateria Electro fora de campo com altíssimo dano contínuo."
      },
      {
        "slug": "nahida",
        "why": "Mantém aura Dendro para reações constantes de Intensificar."
      }
    ]
  },
  {
    "slug": "emilie",
    "name": "Emilie",
    "epithet": "Vislumbres de Mil Aromas",
    "rarity": 5,
    "element": "Dendro",
    "weapon": "Lança",
    "role": "DPS em Campo",
    "region": "Fontaine",
    "constellationName": "Pomum de Ambra",
    "stats": {
      "hp": 13568,
      "atk": 335,
      "def": 730,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Dendro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Emilie (5★ Dendro · Lança) atua como dps em campo em composições de Fontaine, combinando aplicação Dendro com escalonamento de +38,4% Dano Crítico.",
    "about": "Uma perfumista de Fontaine que engarrafa segredos.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Emilie na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lança do Marechalato (Modificado)",
        "text": "Ataque Normal Realiza até 4 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir um golpe com salto para cima. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo do caminho e..."
      },
      {
        "kind": "skill",
        "name": "Extração de Fragrância",
        "text": "Cria uma Caixa Lumidouce que causa Dano Dendro em AdE. Caixa Lumidouce · Periodicamente dispara \"Suspiro de Orvalho Puro\" contra os inimigos próximos, causando Dano Dendro. · Quando há um inimigo perto que está Queimando, periodicamente gera \"Aroma\"... É..."
      },
      {
        "kind": "burst",
        "name": "Apresentação Aromática",
        "text": "Guiando as fragrâncias reunidas dentro da Caixa, Emilie as converte em energia Dendro pura, criando uma Caixa Lumidouce de nível 3 e absorvendo a Caixa Lumidouce que possui. Na duração, a Caixa Lumidouce de nível 3 coletará o Aroma próximo e continuamente..."
      },
      {
        "kind": "a1",
        "name": "Fragrância Residual",
        "text": "A cada 2 Aromas coletados, a Caixa Lumidouce nível 2 consumirá os Aromas e lançará Colônia do Orvalho que causa 600% do ATQ de Emilie como Dano Dendro em AdE. Esse Dano não é considerado de Habilidade Elemental."
      },
      {
        "kind": "a4",
        "name": "Retificação",
        "text": "Emilie causa Dano aumentado a oponentes com o efeito de \"Queimaduras\" baseado em seu ATQ, aumentando o Dano em 15% para cada 1.000 de ATQ. O bônus máximo de dano que pode ser obtido dessa forma é de 36%."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Emilie para aplicar Dendro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Apresentação Aromática após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Dendro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Memórias da Floresta",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Sonhos Dourados",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Análise de Fragrância Leve",
        "Aumenta o Dano causado por Extração de Fragrância e por Colônia do Orvalho do Talento de Ascensão \"Fragrância Residual\" em 20%. Para o segundo, é necessário primeiro desbloquear o Talento de Ascensão. Além disso, quando..."
      ],
      [
        "C2 · Harmonia de Luzes",
        "Quando Extração de Fragrância, Apresentação Aromática ou Colônia do Orvalho produzidos pelo Talento de Ascensão \"Fragrância Residual\" (é necessário ter desbloqueado esse Talento de Ascensão) atingir um inimigo, a RES..."
      ],
      [
        "C3 · Fragrâncias Reunidas",
        "Aumenta o nível do Extração de Fragrância em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Aroma Lumidouce",
        "Aumenta a duração de Apresentação Aromática em 2s, e o tempo para cada inimigo ser escolhido para ser atingido pela Chuva Aromática será reduzido em 0.3s."
      ],
      [
        "C5 · Aroma do Orvalho Puro",
        "Aumenta o nível de Apresentação Aromática em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Fragrância da Marcotte",
        "Ao lançar Extração de Fragrância ou Apresentação Aromática, Emilie obtém \"Aroma Remanescente\" por 5s. Na duração, depois de fazer um Ataque Normal ou Carregado, gera um Aroma e os Ataques Normais e Carregados de Emilie..."
      ]
    ],
    "strengths": [
      "Aplicação Dendro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "nahida",
        "why": "Aplica Dendro em área por 25 s e compartilha até +250 de Proficiência."
      },
      {
        "slug": "kuki-shinobu",
        "why": "Ativa Superflorescimento e mantém a equipe curada."
      }
    ]
  },
  {
    "slug": "kachina",
    "name": "Kachina",
    "epithet": "Minério de Ouro Não Fundido",
    "rarity": 4,
    "element": "Geo",
    "weapon": "Lança",
    "role": "DPS em Campo",
    "region": "Natlan",
    "constellationName": "Ochotona Princeps",
    "stats": {
      "hp": 11799,
      "atk": 217,
      "def": 792,
      "ascension": "+24,0% Bônus de Dano Geo"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Geo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Kachina (4★ Geo · Lança) atua como dps em campo em composições de Natlan, combinando aplicação Geo com escalonamento de +24,0% Bônus de Dano Geo.",
    "about": "Uma jovem guerreira dos Filhos dos Ecos, condecorada com o Nome Antigo \"Uthabiti\". É uma jovem garota gentil e com uma persistência insaciável que nunca para de crescer no meio das adversidades.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Kachina na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Mordida Perfuradora",
        "text": "Ataque Normal Realiza até 4 golpes com a lança. Ataque Carregado Consome uma certa quantidade de Stamina para se lançar para a frente, infligindo Dano em seu trajeto. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao..."
      },
      {
        "kind": "skill",
        "name": "Ataque, Pirueta Turbo!",
        "text": "Lute junto com Pirueta Turbo, o turbo confiável! Invoca Pirueta Turbo. Ao manter pressionado, Kachina invoca e monta em Pirueta Turbo. Depois de lançar, Kachina obtém 60 pontos de Espírito da Noite e entra no estado Bênção do Espírito da Noite. Bênção do..."
      },
      {
        "kind": "burst",
        "name": "Hora de Ficar Séria!",
        "text": "Golpeando o chão, Kachina causa Dano Geo em AdE baseado em sua DEF e gera o Campo Super Turbo. O Campo Super Turbo aumenta a AdE de ataque de Pirueta Turbo, e a velocidade de movimento ao estar montado nele. Ao ser lançado, se existir um Pirueta Turbo de..."
      },
      {
        "kind": "a1",
        "name": "Eco das Montanhas",
        "text": "Depois que membros próximos da equipe desencadeiam uma Explosão do Espírito da Noite, o Bônus de Dano Geo de Kachina aumenta em 20% por 12s."
      },
      {
        "kind": "a4",
        "name": "O Peso da Pedra",
        "text": "Aumenta o Dano causado por Pirueta Turbo em 20% da DEF de Kachina."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Kachina para aplicar Geo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Hora de Ficar Séria! após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Geo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sussurro Noturno na Floresta Ecoante",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Pergaminho do Herói da Cidade de Cinzas",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Fragmentos São Gemas Também",
        "Quando Kachina monta ou desmonta de Pirueta Turbo, ela absorverá Fragmentos Elementais criados pela Reação de Cristalização. Além disso, quando um membro da equipe pegar tal Fragmento, ou desencadear uma Reação de..."
      ],
      [
        "C2 · Nunca Saia de Casa Sem... Pirueta Turbo",
        "Quando Kachina usa \"Hora de Ficar Séria!\", ela recuperará 20 pontos de Espírito da Noite. Se não houver uma Pirueta Turbo pertencente a ela no campo, ela entrará no estado de Bênção do Espírito da Noite e invocará uma."
      ],
      [
        "C3 · Estabilizador Melhorado",
        "Aumenta o nível do Ataque, Pirueta Turbo! em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Mais Inimigos, Mais Cuidado",
        "Quando há 1/2/3/4 ou mais oponentes dentro do Campo Super Turbo criado pela Hora de Ficar Séria!, o personagem ativo dentro do campo ganha um aumento de 8%/12%/16%/20% de DEF."
      ],
      [
        "C5 · Tudo que Eu Coletei Até Agora",
        "Aumenta o nível da Hora de Ficar Séria! em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Desta Vez, Eu Vou Vencer",
        "Quando o escudo do personagem ativo é substituído ou destruído por qualquer razão, Kachina causará 200% de sua DEF como Dano Geo em AdE. Esse efeito só pode ser desencadeado uma vez a cada 5s."
      ]
    ],
    "strengths": [
      "Aplicação Geo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Bônus de Dano Geo e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "xilonen",
        "why": "Reduz -36% RES Geo/Elemental, cura e ativa Ressonância Geo."
      },
      {
        "slug": "bennett",
        "why": "Entrega ATQ Plano elevado para habilidades e golpes críticos."
      }
    ]
  },
  {
    "slug": "kinich",
    "name": "Kinich",
    "epithet": "Caçador da Têmpera",
    "rarity": 5,
    "element": "Dendro",
    "weapon": "Espadão",
    "role": "DPS em Campo",
    "region": "Natlan",
    "constellationName": "Chimaera Alebriius",
    "stats": {
      "hp": 12858,
      "atk": 332,
      "def": 802,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Dendro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Kinich (5★ Dendro · Espadão) atua como dps em campo em composições de Natlan, combinando aplicação Dendro com escalonamento de +38,4% Dano Crítico.",
    "about": "Um Caçador de Saurianos de Huitztlan, é habilidoso em contar custos.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Kinich na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Estilo do Sol Noturno",
        "text": "Ataque Normal Realiza até 3 ataques rápidos. Depois de usar sua Habilidade Elemental \"Caçador de Dossel: Montando nas Alturas\", pode fazer um Ataque Normal no ar antes de aterrissar. Ataque Carregado Consome uma certa quantidade Stamina para girar e jogar seu..."
      },
      {
        "kind": "skill",
        "name": "Caçador de Dossel: Montando nas Alturas",
        "text": "Usando suas habilidades de caçador de grandes presas, Kinich se move rapidamente ou ataca seus inimigos. Quando um oponente, ou objeto que pode ser atacado está por perto, dispara o gancho contra o oponente, se prende a ele e entra no estado Bênção do..."
      },
      {
        "kind": "burst",
        "name": "Saúdem o Poderoso Dragão Soberano",
        "text": "Lança o poder do Dragão Soberano Poderoso Ajaw (de forma limitada, condicional, restrita, contratual, parcial e temporária), causando Dano Dendro em AdE com alinhamento de Espírito da Noite. Ajaw periodicamente lançará sua Respiração Draconiana, causando Dano..."
      },
      {
        "kind": "a1",
        "name": "Preço da Desolação",
        "text": "Quando está no estado Bênção do Espírito da Noite, os oponentes atingidos pela Habilidade Elemental de Kinich entrarão no estado Desolação, e quando sofrerem Dano de Queimaduras ou Germinação, regenerarão 7 pontos de Espírito da Noite para ele. Os pontos de..."
      },
      {
        "kind": "a4",
        "name": "Contrato do Espírito Flamejante",
        "text": "Depois que um membro próximo da equipe ativa a Explosão do Espírito da Noite, Kinich ganha 1 acúmulo de Experiência do Caçador que dura 15s. Máximo de 2 acúmulos. Quando Kinich usa o Canhão Perfurador Giratório de Caçador de Dossel: Montando nas Alturas,..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Kinich para aplicar Dendro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Saúdem o Poderoso Dragão Soberano após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Dendro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Memórias da Floresta",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Sonhos Dourados",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Bico de Papagaio",
        "Após Kinich aterrissar do balanço de Caçador de Dossel: Montando nas Alturas, sua Veloc. Mov. aumentará em 30% por 6s. Além disso, o Dano CRIT do Canhão Perfurador Giratório é aumentado em 100%."
      ],
      [
        "C2 · Palma do Tigre Estelar",
        "Quando a Habilidade Elemental de Kinich atinge os oponentes, ela reduzirá a RES Dendro deles em 30% por 6s. Além disso, o primeiro Canhão Perfurador Giratório que Kinich dispara após entrar no estado de Bênção do..."
      ],
      [
        "C3 · Garras de Protodilo",
        "Aumenta o nível do Caçador de Dossel: Montando nas Alturas em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Pena de Beija-flor",
        "Quando estiver sob a Bênção do Espírito da Noite, Kinich restaurará 5 de Energia após usar seu Disparo Circular ou após disparar o Canhão Perfurador Giratório. A regeneração de Energia pode acontecer dessa maneira uma..."
      ],
      [
        "C5 · Cauda de Macaco Uivador",
        "Aumenta o nível de Saúdem o Poderoso Dragão Soberano em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Forma da Besta Auspiciosa",
        "Quando o Canhão Perfurador Giratório atinge um inimigo, ricocheteia entre inimigos uma vez, causando Dano Dendro equivalente a 700% do ATQ de Kinich. Se esse Canhão Perfurador Giratório desencadear o efeito de..."
      ]
    ],
    "strengths": [
      "Aplicação Dendro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "nahida",
        "why": "Aplica Dendro em área por 25 s e compartilha até +250 de Proficiência."
      },
      {
        "slug": "kuki-shinobu",
        "why": "Ativa Superflorescimento e mantém a equipe curada."
      }
    ]
  },
  {
    "slug": "mualani",
    "name": "Mualani",
    "epithet": "Surfista Perseguidora das Ondas",
    "rarity": 5,
    "element": "Hydro",
    "weapon": "Catalisador",
    "role": "DPS em Campo",
    "region": "Natlan",
    "constellationName": "Phoca Neomonachus",
    "stats": {
      "hp": 15185,
      "atk": 182,
      "def": 570,
      "ascension": "+19,2% Taxa Crítica"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Hydro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Mualani (5★ Hydro · Catalisador) atua como dps em campo em composições de Natlan, combinando aplicação Hydro com escalonamento de +19,2% Taxa Crítica.",
    "about": "Uma guia renomada em Natlan, proprietária de uma loja de esportes aquáticos e especialista em todas as formas de pegar onda.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Mualani na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Tratamento Esfriante",
        "text": "Ataque Normal Realiza até 3 ataques com esguichos de água que infligem Dano Hydro. Ataque Carregado Consome uma certa quantidade de Stamina para lançar uma Bola d'Água no ar que causa Dano Hydro em AdE ao cair no chão. Ataque Imersivo Reunindo o poder do..."
      },
      {
        "kind": "skill",
        "name": "Tubarão Surfista das Ondas",
        "text": "Combinando seu conhecimento do controle de velocidade e das marés, Mualani pode surfar em qualquer lugar, a qualquer hora. Depois de usar essa Habilidade, Mualani ganha 60 pontos de Espírito da Noite e entra no estado Bênção do Espírito da Noite. Bênção do..."
      },
      {
        "kind": "burst",
        "name": "Disparo da Tempestade Explosiva",
        "text": "Dispara um Super Míssil Tubarão que rastreia os oponentes, causando Dano Hydro em AdE com alinhamento de Espírito da Noite baseado na Vida Máxima de Mualani. Mualani nomeou eles como Mísseis de Tubarão por causa da combinação de água e fogo, deixando o nome..."
      },
      {
        "kind": "a1",
        "name": "Flutuador de Água Doce Antitérmico",
        "text": "Quando a Mordida do Tubarão atinge um oponente, ela gerará um Flutuador nas proximidades. Mualani restaurará 20 pontos de Espírito da Noite quando ela pegar um Flutuador. Apenas 2 Flutuadores podem ser criados dessa maneira durante um estado da Bênção do..."
      },
      {
        "kind": "a4",
        "name": "Melhor Guia de Natlan",
        "text": "Depois que um membro próximo da equipe ativa uma Explosão do Espírito da Noite, Mualani ganha 1 acúmulo de Façanhas da Surfista que dura 20s. Máximo de 3 acúmulos. Quando ela usa Disparo da Tempestade Explosiva, Mualani remove todos os acúmulos e aumenta o..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Mualani para aplicar Hydro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Disparo da Tempestade Explosiva após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Hydro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · O \"Meztli\" Relaxado...",
        "Depois de entrar na Bênção do Espírito da Noite, aumenta o Dano causado pela primeira vez que fizer Mordida do Tubarão Gigante e desencadear Míssil Tubarão. O valor do aumento de Dano é baseado em 66% da Vida Máxima de..."
      ],
      [
        "C2 · Mualani, Força Total!",
        "Ao entrar em Bênção do Espírito da Noite, Mualani obtém 2 acúmulos de Impulso da Onda de Tubarão Surfista das Ondas. Quando Mualani obtém um Flutuador, obtém 1 acúmulo de Impulso da Onda. Além disso, quando Mualani..."
      ],
      [
        "C3 · Surfando nos Mares Alegres",
        "Aumenta o nível da Tubarão Surfista das Ondas em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Tubarãozinho Come Flutuadorzinho",
        "Mualani regenera 8 de Energia Elemental ao obter um Flutuador. Primeiro é necessário desbloquear o Talento de Ascensão \"Flutuador de Água Doce Antitérmico\". Além disso, Disparo da Tempestade Explosiva causa 75% a mais..."
      ],
      [
        "C5 · Mesmo Modelo de Prancha com Desconto!",
        "Aumenta o nível da Disparo da Tempestade Explosiva em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Espírito do Povo das Termas",
        "Remove o limite original do efeito de aumento de Dano da Constelação \"O 'Meztli' Relaxado...\" só podia ser desencadeado uma vez por estado de Bênção do Espírito da Noite."
      ]
    ],
    "strengths": [
      "Aplicação Hydro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +19,2% Taxa Crítica e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Amplifica todo o dano da equipe em até +75% e ativa Ressonância Hydro."
      },
      {
        "slug": "kazuha",
        "why": "Agrupa inimigos e corta -40% RES Hydro com Sombra Verde."
      }
    ]
  },
  {
    "slug": "chasca",
    "name": "Chasca",
    "epithet": "Exploradora Celestial",
    "rarity": 5,
    "element": "Anemo",
    "weapon": "Arco",
    "role": "DPS em Campo",
    "region": "Natlan",
    "constellationName": "Vultur Gryphus",
    "stats": {
      "hp": 9797,
      "atk": 347,
      "def": 615,
      "ascension": "+19,2% Taxa Crítica"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Chasca (5★ Anemo · Arco) atua como dps em campo em composições de Natlan, combinando aplicação Anemo com escalonamento de +19,2% Taxa Crítica.",
    "about": "A Pacificadora de Tlalocan, a finalizadora de todas as disputas.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Chasca na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Rajada de Penas Fantasma",
        "text": "Ataque Normal Realiza até 4 disparos consecutivos com um arco. Ataque Carregado Realiza um Disparo com Mira mais preciso e com Dano aumentado. Ao mirar, ventos fortes se acumularão na ponta da flecha. Uma flecha completamente carregada com ventos fortes irá..."
      },
      {
        "kind": "skill",
        "name": "Rédeas Espirituais, Caça Sombria",
        "text": "Chasca e a vontade residindo em sua arma ressoam, causando Dano Anemo em uma AdE com alinhamento Espírito da Noite. Após usar esta Habilidade, Chasca ganha 80 pontos de Espírito da Noite e entra no estado de Bênção do Espírito da Noite. Bênção do Espírito da..."
      },
      {
        "kind": "burst",
        "name": "Rodada Fatal do Ceifador de Almas",
        "text": "Chasca concentra sua vontade e dispara um Projétil Ceifador de Almas Corta-ventos, causando Dano Anemo em AdE com alinhamento Espírito da Noite. Depois disso, o Projétil Ceifador de Almas Corta-ventos se dividirá em seis Projéteis Ceifador de Almas, atacando..."
      },
      {
        "kind": "a1",
        "name": "Truque do Projétil",
        "text": "Quando o Disparo Múltiplo da Habilidade Elemental Rédeas Espirituais, Caça Sombria carregar, se houver membros da equipe que atendam aos requisitos do Tipo Elemental de Conversão Elemental, ganha os seguintes efeitos segundo o número de Tipos Elementais..."
      },
      {
        "kind": "a4",
        "name": "Intenção Protetora",
        "text": "Quando um personagem próximo da equipe desencadear \"Explosão do Espírito da Noite\", Chasca disparará \"Projéteis Caçadores de Sombra Flamejante\" contra os inimigos próximos, causando Dano Anemo com alinhamento Espírito da Noite, esse Dano é equivalente a 150%..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Chasca para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Rodada Fatal do Ceifador de Almas após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Munição Carregada, Roleta Engatilhada",
        "Quando desencadear a Conversão Espiritual do Talento de Ascensão \"Truque do Projétil\", o segundo Projétil Caçador de Sombras adicional será convertido em Projétil Caçador de Sombras Brilhantes. Aumenta a chance de..."
      ],
      [
        "C2 · Fumaça Flamejante do Disparo",
        "Quando Chasca se torna a personagem ativa no campo de batalha, ela obtém um acúmulo de \"Espírito da Sombra\" do Talento de Ascensão \"Truque do Projétil\". É necessário ter desbloqueado o Talento de Ascensão \"Truque do..."
      ],
      [
        "C3 · Controle Meticuloso das Cordas",
        "Aumenta o nível da Habilidade Elemental Rédeas Espirituais, Caça Sombria em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Disparo Súbito das Faíscas",
        "Quando Projétil Ceifador de Almas Brilhante do Supremo Rodada Fatal do Ceifador de Almas atinge um inimigo, regenera 1.5 de Energia Elemental para Chasca, e de acordo com o Tipo Elemental de Projétil Ceifador de Almas..."
      ],
      [
        "C5 · Silhueta do Chapéu sobre a Areia",
        "Aumenta o nível do Rodada Fatal do Ceifador de Almas em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Batalha Gloriosa Decisiva",
        "O tempo necessário de carregamento do Disparo Múltiplo de Chasca é reduzido, e depois de desencadear a Conversão Espiritual do Talento de Ascensão \"Truque do Projétil\", Chasca obtém o estado \"Ataque Predestinado\",..."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +19,2% Taxa Crítica e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "ororon",
    "name": "Ororon",
    "epithet": "Sombra do Vento Noturno",
    "rarity": 4,
    "element": "Electro",
    "weapon": "Arco",
    "role": "Sub-DPS Fora de Campo",
    "region": "Natlan",
    "constellationName": "Vampyrum Spectrum",
    "stats": {
      "hp": 9244,
      "atk": 244,
      "def": 587,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Electro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Ororon (4★ Electro · Arco) atua como sub-dps fora de campo em composições de Natlan, combinando aplicação Electro com escalonamento de +24,0% ATQ.",
    "about": "Um jovem vindo dos Mestres do Vento Noturno, mas que vive nos campos com milhares de criaturas vivas.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Ororon na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Flecha Veloz Espiritual",
        "text": "Ataque Normal Realiza até 3 disparos consecutivos com o arco. Ataque Carregado Realiza um Disparo com Mira mais preciso e com mais dano. Enquanto mira, elemento Electro irá acumular na ponta da flecha. Uma flecha completamente carregada irá causar Dano..."
      },
      {
        "kind": "skill",
        "name": "Rastreamento da Escuridão",
        "text": "Ororon joga contra os inimigos o antigo item secreto dos Mestres do Vento Noturno, o escuro Orbe Espiritual Noturno, causando Dano Electro com alinhamento Espírito da Noite. Quando há outros inimigos por perto, o Orbe Espiritual Noturno ricocheteia entre os..."
      },
      {
        "kind": "burst",
        "name": "Salto Especial",
        "text": "Se o personagem estiver em Natlan, depois de manter pressionado poderá consumir Flogisto para fazer um Salto Foguete Nível 2. Quando o Flogisto acabar, consumirá sua Stamina para fazer esse Salto Foguete Nível 2."
      },
      {
        "kind": "a1",
        "name": "Sensações da Cortina Noturna",
        "text": "Após um personagem próximo na equipe desencadear a \"Explosão do Espírito da Noite\", Ororon receberá 40 pontos de Espírito da Noite. Nos 15s após lançar sua Habilidade Elemental, quando o ataque de outro personagem da equipe de Tipo Elemental Hydro ou Electro..."
      },
      {
        "kind": "a4",
        "name": "Condutor Espiritual",
        "text": "Quando o Orbe Espiritual Noturno da Habilidade Elemental Rastreamento da Escuridão atinge um inimigo, Ororon obtém o efeito \"Marca do Olhar\" por 15s. Marca do Olhar Quando o personagem ativo próximo da equipe causa atingir um inimigo com um Ataque Normal,..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Ororon para aplicar Electro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Salto Especial após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Electro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Rastros Entre a Floresta Enevoada",
        "O Orbe Espiritual Noturno da Habilidade Elemental Rastreamento da Escuridão pode ricochetear mais duas vezes. Além disso, quando o Orbe Espiritual Noturno atinge um inimigo, aplica o efeito \"Noite Escura\" nesse inimigo..."
      ],
      [
        "C2 · Rei das Abelhas de Mel",
        "Depois de lançar o Supremo Ecos Sombrios, Ororon obtém o efeito \"Super Percepção Espiritual\" por 9s. Super Percepção Espiritual Obtém 8% de Bônus de Dano Electro. Na duração, cada inimigo adicional que o Supremo Ecos..."
      ],
      [
        "C3 · Prisão Espiritual dos Morcegos",
        "Aumenta o nível de Ecos Sombrios em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Como uma Neblina Misteriosa da Noite",
        "Aumenta a velocidade de giro do Super Olho Espiritual invocado pelo Supremo Ecos Sombrios em 25%. Além disso, depois de lançar Ecos Sombrios, regenera 8 de Energia Elemental para Ororon."
      ],
      [
        "C5 · Tributo para o Coração Espiritual",
        "Aumenta o nível da Habilidade Elemental Rastreamento da Escuridão em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Oferenda para a Nascente Profunda",
        "Depois de desencadear \"Super Exibição\" do Talento de Ascensão \"Sensações da Cortina Noturna\", aumenta o ATQ do personagem ativo da equipe em 10% por 9s. Esse efeito pode ser acumulado até 3 vezes e cada acúmulo possui..."
      ]
    ],
    "strengths": [
      "Aplicação Electro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "fischl",
        "why": "Bateria Electro fora de campo com altíssimo dano contínuo."
      },
      {
        "slug": "nahida",
        "why": "Mantém aura Dendro para reações constantes de Intensificar."
      }
    ]
  },
  {
    "slug": "lan-yan",
    "name": "Lan Yan",
    "epithet": "Jade Primaveril",
    "rarity": 4,
    "element": "Anemo",
    "weapon": "Catalisador",
    "role": "Sub-DPS Fora de Campo",
    "region": "Liyue",
    "constellationName": "Hirundo Lazuli",
    "stats": {
      "hp": 9244,
      "atk": 251,
      "def": 580,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Lan Yan (4★ Anemo · Catalisador) atua como sub-dps fora de campo em composições de Liyue, combinando aplicação Anemo com escalonamento de +24,0% ATQ.",
    "about": "Uma tecelã de vime do Vale Chenyu. Tem mente aberta e um bom temperamento, também é rápida como uma nascente das montanhas.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Lan Yan na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Faisão Negro Caminha sobre a Água",
        "text": "Ataque Normal Empunha seus Anéis Pluma Lunar e realiza até 4 ataques usando-os, causando Dano Anemo. Ataque Carregado Consome uma certa quantidade de Stamina para lançar Anéis Pluma Lunar, causando Dano Anemo. Ataque Imersivo Mergulha em direção ao chão a..."
      },
      {
        "kind": "skill",
        "name": "Dança das Plumas da Fênix",
        "text": "Invocando o Escudo da Fênix, uma arte transmitida através das gerações, Lan Yan avança rapidamente e, ao entrar em contato com seu alvo, salta de volta para o ar. A absorção de Dano do Escudo da Fênix é baseada no seu ATQ e possui uma Absorção de 250% contra..."
      },
      {
        "kind": "burst",
        "name": "Aurora da Lua Cintilante",
        "text": "Lan Yan inicia a Matriz da Andorinha da Pluma Lunar, puxando oponentes e objetos próximos e causando várias instâncias de Dano Anemo em uma AdE. Falando estritamente, Lan Yan sozinha não constitui uma \"matriz\". No entanto, ela pode meio que cumprir os..."
      },
      {
        "kind": "a1",
        "name": "Quatro Lâminas da Adivinhação Seladora",
        "text": "Quando a investida da Habilidade Elemental Dança das Plumas da Fênix atinge um alvo, se interagir com Hydro/Pyro/Cryo/Electro, o Escudo da Fênix passará por Conversão Elemental, ganhando 250% de eficácia contra o Elemento correspondente após ela. Além disso,..."
      },
      {
        "kind": "a4",
        "name": "Amuleto Subjugador do Mal da Pena Lunar",
        "text": "Aumenta o Dano causado pela Habilidade Elemental Dança das Plumas da Fênix e pelo Supremo Aurora da Lua Cintilante. O aumento é equivalente a 309% e 774% respectivamente da Proficiência Elemental de Lan Yan."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Lan Yan para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Aurora da Lua Cintilante após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · \"Como um Caminharia Entre as Nuvens\"",
        "Depois de desencadear a Conversão Elemental do Talento de Ascensão \"Quatro Lâminas da Adivinhação Seladora\", quando Lan Yan lançar os Anéis Pluma Lunar da Habilidade Elemental Dança das Plumas da Fênix contra um..."
      ],
      [
        "C2 · \"Roupas de Dança como Jade Colorido\"",
        "Enquanto o Escudo da Fênix existir, e quando seu personagem ativo da equipe causar Dano com um Ataque Normal, regenera 40% da absorção de Dano do Escudo da Fênix. É possível regenerar a absorção até quando o Escudo foi..."
      ],
      [
        "C3 · \"Asas Brancas Perfuram as Nuvens e a Neblina\"",
        "Aumenta o nível da Habilidade Elemental Dança das Plumas da Fênix em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C4 · \"Pérolas Sangrentas Decoradas com Penas do Dragão\"",
        "Nos 12s depois de lançar o Supremo Aurora da Lua Cintilante, aumenta a Proficiência Elemental de todos os membros próximos da equipe em 60."
      ],
      [
        "C5 · \"Meu Coração Alegra-se de te Conhecer\"",
        "Aumenta o nível de Aurora da Lua Cintilante em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · \"Voemos nas Asas com os Anéis Prateados\"",
        "Dança das Plumas da Fênix ganha 1 carga adicional."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "yumemizuki-mizuki",
    "name": "Yumemizuki Mizuki",
    "epithet": "Sonhos Entrelaçados",
    "rarity": 5,
    "element": "Anemo",
    "weapon": "Catalisador",
    "role": "Suporte / Buffer",
    "region": "Inazuma",
    "constellationName": "Tapirus Somniator",
    "stats": {
      "hp": 12736,
      "atk": 215,
      "def": 757,
      "ascension": "+115 Proficiência Elemental"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Yumemizuki Mizuki (5★ Anemo · Catalisador) atua como suporte / buffer em composições de Inazuma, combinando aplicação Anemo com escalonamento de +115 Proficiência Elemental.",
    "about": "Acionista da Banhos de Aisa, psicóloga da tribo Yumekui-baku, dedicada a dissipar pesadelos e trazer paz mental às pessoas.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Yumemizuki Mizuki na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Coração Puro, Sonhos Puros",
        "text": "Ataque Normal Realiza até 3 ataques, infligindo Dano Anemo. Ataque Carregado Consome uma certa quantidade de Stamina que inflige Dano Anemo em uma AdE após um curto período de canalização. Ataque Imersivo Convocando os poderes do vento para si, mergulha ao..."
      },
      {
        "kind": "skill",
        "name": "Peregrinação Aisa Utamakura",
        "text": "Tecendo memórias de sonhos encantadores, entra no estado de Devaneio Onírico, flutuando acima do solo e causando 1 instância de Dano Anemo em uma AdE aos oponentes próximos. Devaneio Onírico · Enquanto está no estado de Devaneio Onírico, Yumemizuki Mizuki..."
      },
      {
        "kind": "burst",
        "name": "Terapia da Nascente Secreta Anraku",
        "text": "Invoca incontáveis sonhos encantadores e pesadelos que atraem objetos e oponentes próximos, causando Dano Anemo em uma AdE e convocando um Mini Baku de sua espécie. Mini Baku: Segue o personagem ativo atual. Em intervalos regulares, o Mini Baku criará 1..."
      },
      {
        "kind": "a1",
        "name": "A Voz Inquieta da Lua Brilhante",
        "text": "Quando Yumemizuki Mizuki desencadeia Redemoinho ou Redemoinho Estelar enquanto está em seu estado de Devaneio Onírico, a duração de Devaneio Onírico aumenta em 2.5s. Este efeito pode ser ativado uma vez a cada 0.3s. Este efeito pode ser ativado até 2 vezes..."
      },
      {
        "kind": "a4",
        "name": "Pensamentos Diurnos, Sonhos Noturnos",
        "text": "Quando Yumemizuki Mizuki está no Devaneio Onírico, e o Tipo Elemental dos ataques dos outros membros próximos da equipe que atinge um inimigo for Pyro, Hydro, Cryo ou Electro, aumenta a Proficiência Elemental de Yumemizuki Mizuki em 100 por 4s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Yumemizuki Mizuki para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Terapia da Nascente Secreta Anraku após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Águas Enevoadas",
        "Quando Yumemizuki Mizuki está no estado Devaneio Onírico, aplicará por 3s contra os inimigos próximos o efeito \"Espera de 23 Noites\" a cada 3.5s. Inimigos afetados por Espera de 23 Noites ao sofrerem Dano de..."
      ],
      [
        "C2 · Seu Eco que Conheci nos Sonhos",
        "Ao entrar no estado Devaneio Onírico, cada ponto de Proficiência Elemental de Yumemizuki Mizuki fornece 0.04% de Bônus de Dano Pyro, Hydro, Cryo e Electro para os outros membros próximos da equipe. Esse efeito dura até..."
      ],
      [
        "C3 · Até a Lua do Amanhecer Acabar a Noite",
        "Aumenta o nível da Habilidade Elemental Peregrinação Aisa Utamakura em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Brotos Quentes na Nascente Transluzente",
        "Ao coletar o Lanche Yumemikaze do Supremo Terapia da Nascente Secreta Anraku, ele simultaneamente causará Dano e curará, e regenerará 5 de Energia Elemental para Yumemizuki Mizuki. É possível regenerar Energia Elemental..."
      ],
      [
        "C5 · Quando a Lua Poente Traz o Fim do Ano",
        "Aumenta o nível do Supremo Terapia da Nascente Secreta Anraku em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · O Coração Perdura Longamente",
        "Enquanto Yumemizuki Mizuki estiver no estado de Devaneio Onírico, o Dano de Redemoinho causado por membros próximos da equipe pode causar Acerto CRIT, com a Taxa CRIT fixa em 30%, o Dano CRIT fixo em 100%, e aumenta a..."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +115 Proficiência Elemental e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "ifa",
    "name": "Ifa",
    "epithet": "Brisa Espiritual",
    "rarity": 4,
    "element": "Anemo",
    "weapon": "Catalisador",
    "role": "Suporte / Buffer",
    "region": "Natlan",
    "constellationName": "Catena Opele",
    "stats": {
      "hp": 10081,
      "atk": 178,
      "def": 605,
      "ascension": "+96 Proficiência Elemental"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Ifa (4★ Anemo · Catalisador) atua como suporte / buffer em composições de Natlan, combinando aplicação Anemo com escalonamento de +96 Proficiência Elemental.",
    "about": "Um veterinário do Clã das Plumas de Flores que ama profundamente viver em companhia de pessoas, animais e outras formas de vida.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Ifa na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Ritual Dispersador dos Ventos",
        "text": "Ataque Normal Realiza até 3 ataques, infligindo Dano Anemo. Ataque Carregado Consome uma certa quantidade de Stamina para disparar em frente, causando Dano Anemo em uma AdE. Ataque Imersivo Mergulha ao chão em pleno ar, infligindo dano a todos os inimigos em..."
      },
      {
        "kind": "skill",
        "name": "Prevenção de Doenças Aéreas",
        "text": "É hora dos manos! Ifa invoca Cacucu como seu suporte na batalha. Depois de lançar, Ifa obtém 80 pontos de Espírito da Noite, e entra no estado {LINKN11130003}Bênção do Espírito da Noite{/LINK}. Enquanto estiver nesse estado, Ifa flutuará com a ajuda de..."
      },
      {
        "kind": "burst",
        "name": "Campo de Composto Sedativo",
        "text": "Dispara um Sedativo Terapêutico contra um (temporariamente agressivo) oponente. O sedativo explodirá ao atingir, gerando uma corrente de vento que atrai os objetos e inimigos próximos, causando Dano Anemo em AdE com alinhamento Espírito da Noite. Quando o..."
      },
      {
        "kind": "a1",
        "name": "Campo de Visão Médica",
        "text": "Quando Ifa está no estado Bênção do Espírito da Noite, obtém 1 ponto de {LINKN11130002}Essencial do Resgate{/LINK} para cada ponto de Espírito da Noite da soma total de todos os membros atuais da equipe. Essencial do Resgate pode aumentar o Dano causado por..."
      },
      {
        "kind": "a4",
        "name": "Acordo de Resgate Mútuo",
        "text": "Quando o membro próximo da equipe desencadeia a Explosão do Espírito da Noite, aumenta a Proficiência Elemental de Ifa em 80 pontos por 10s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Ifa para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Campo de Composto Sedativo após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Concocção de Poção Vitífera",
        "Quando o {LINKN11130001}Disparo de Suporte{/LINK} atinge um inimigo, regenera 6 de Energia Elemental para Ifa. É possível regenerar Energia Elemental dessa forma uma vez a cada 8s."
      ],
      [
        "C2 · Espírito Guia da Oração Balística",
        "Quando Ifa está no estado Bênção do Espírito da Noite, cada ponto de Espírito da Noite acima da soma atual total de 60 pontos de Espírito da Noite de todos os membros da equipe faz Ifa obter 4 pontos de..."
      ],
      [
        "C3 · Refutação em Negociações Com a Noite",
        "Aumenta o nível da Habilidade Elemental {LINKS11132}Prevenção de Doenças Aéreas{/LINK} em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Permutação do Recipiente Deteriorado",
        "Prolonga a duração da corrente de vento aprisionadora gerada pelo Supremo {LINKS11135}Campo de Composto Sedativo{/LINK} por 3s. Além disso, depois de lançar o Supremo Campo de Composto Sedativo, aumenta a Proficiência..."
      ],
      [
        "C5 · Voto de Coexistência Universal",
        "Aumenta o nível do Supremo {LINKS11135}Campo de Composto Sedativo{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Juramento em um Nó Emplumado",
        "Quando Ifa mantém pressionado para fazer {LINKN11130001}Disparo de Suporte{/LINK}, possui 50% de chance de disparar um Projétil Medicinal adicional, causando Dano Anemo com base em 120% do ATQ de Ifa. Esse Dano é..."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +96 Proficiência Elemental e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "dahlia",
    "name": "Dahlia",
    "epithet": "Diácono da Ode Divina",
    "rarity": 4,
    "element": "Hydro",
    "weapon": "Espada",
    "role": "Suporte / Buffer",
    "region": "Mondstadt",
    "constellationName": "Cantus Choralis",
    "stats": {
      "hp": 12506,
      "atk": 189,
      "def": 560,
      "ascension": "+24,0% Vida"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Hydro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Dahlia (4★ Hydro · Espada) atua como suporte / buffer em composições de Mondstadt, combinando aplicação Hydro com escalonamento de +24,0% Vida.",
    "about": "Diácono da Igreja Favonius e representante do Arconte Anemo na igreja.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Dahlia na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Técnica da Espada de Favonius - Ritual",
        "text": "Ataque Normal Realiza até 4 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir 2 golpes rápidos com sua lâmina. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando Dano aos inimigos ao longo do caminho e..."
      },
      {
        "kind": "skill",
        "name": "Ordenança Imersiva",
        "text": "É hora de fazer uns truques divertidos! Lança Mistério da Chuva Neblinada de formas diferentes se pressionar ou manter pressionado. Pressionar Depois de orar por um curto tempo, invoca o Mistério da Chuva Neblinada. Manter pressionado Ora por um tempo, e..."
      },
      {
        "kind": "burst",
        "name": "Pregação Radiante",
        "text": "Apela para o divino com canções e justiça, causando Dano Hydro em AdE contra os inimigos próximos, e concedendo aos personagens da própria equipe o efeito Graça de Favonius, invocando o Escudo da Graça. A absorção de Dano do Escudo da Graça é baseada na Vida..."
      },
      {
        "kind": "a1",
        "name": "Amor Concedido Pelo Vento",
        "text": "Quando o personagem sob o efeito \"Graça de Favonius\" do Supremo {LINKS11155}Pregação Radiante{/LINK} desencadeia Congelado nos inimigos, concede 2 acúmulos do efeito Bons Desejos para Dahlia. Esse efeito pode ser desencadeado uma vez a cada 8s."
      },
      {
        "kind": "a4",
        "name": "Oração da Alegria Sincera",
        "text": "Quando o seu personagem ativo da equipe estiver sob o efeito Graça de Favonius do Supremo {LINKS11155}Pregação Radiante{/LINK}, aumenta a velocidade de ataque. O valor do aumento é baseado na Vida Máxima de Dahlia: aumenta a velocidade em 0.5% para cada 1.000..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Dahlia para aplicar Hydro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Pregação Radiante após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Hydro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Procissão Infalível",
        "Cada vez que Dahlia obtiver 1 acúmulo de Bons Desejos do seu Supremo {LINKS11155}Pregação Radiante{/LINK}, ele recuperará 2.5 de Energia Elemental."
      ],
      [
        "C2 · Revelação da Misericórdia",
        "Após Dahlia consumir o(s) acúmulo(s) de Bons Desejos do seu Supremo {LINKS11155}Pregação Radiante{/LINK} para invocar o Escudo da Graça, o personagem protegido por esse Escudo terá a Força do Escudo aumentada em 25% por..."
      ],
      [
        "C3 · Oferenda da Brisa Florescente",
        "Aumenta o nível do Supremo {LINKS11155}Pregação Radiante{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Coleta da Assembleia",
        "A Graça de Favonius do Supremo de Dahlia, {LINKS11155}Pregação Radiante{/LINK}, dura 3 segundos a mais."
      ],
      [
        "C5 · Que Assim Seja, Sutilmente",
        "Aumenta o nível da Habilidade Elemental {LINKS11152}Ordenança Imersiva{/LINK} em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Saíreis com Alegria",
        "O personagem ativo atual afetado pela Graça de Favonius do Supremo {LINKS11155}Pregação Radiante{/LINK} tem sua Vel. de ATQ aumentada em 10%. Além disso, quando um personagem ativo afetado pela Graça de Favonius for..."
      ]
    ],
    "strengths": [
      "Aplicação Hydro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% Vida e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Amplifica todo o dano da equipe em até +75% e ativa Ressonância Hydro."
      },
      {
        "slug": "kazuha",
        "why": "Agrupa inimigos e corta -40% RES Hydro com Sombra Verde."
      }
    ]
  },
  {
    "slug": "lauma",
    "name": "Lauma",
    "epithet": "Eterna Canção Lunar",
    "rarity": 5,
    "element": "Dendro",
    "weapon": "Catalisador",
    "role": "Sub-DPS Fora de Campo",
    "region": "Snezhnaya",
    "constellationName": "Cerva Nivea",
    "stats": {
      "hp": 10654,
      "atk": 255,
      "def": 669,
      "ascension": "+115 Proficiência Elemental"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Dendro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Lauma (5★ Dendro · Catalisador) atua como sub-dps fora de campo em composições de Snezhnaya, combinando aplicação Dendro com escalonamento de +115 Proficiência Elemental.",
    "about": "A santa que recebeu a bênção da luz do luar e da floresta, a esperança nascida dos Filhos da Lua Gelada.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Lauma na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Trilha Verdejante",
        "text": "Ataque Normal Realiza até 3 golpes, causando Dano Dendro. Ataque Carregado Lança Metamorfose da Emissária Espiritual. Lauma se transforma em uma Emissária Espiritual da floresta tranquila, consome uma certa quantidade de Stamina e avança em frente por até..."
      },
      {
        "kind": "skill",
        "name": "Runo: Descanso da Noite Eterna",
        "text": "Recita uma oração, revelando o {LINKN11190001}Santuário da Floresta Congelada{/LINK}, e gera efeitos diferentes se pressionar ou manter pressionado. Pressionar Recita uma oração, causando Dano Dendro em AdE. Manter pressionado Se possuir pelo menos 1..."
      },
      {
        "kind": "burst",
        "name": "Runo: Todos os Corações se Tornam a Lua",
        "text": "Que os desejos de todos os seres vivos se torna o luar que banha a terra. Lauma canta uma canção sagrada do norte, ganhando 18 acúmulos de {LINKN11190003}Canção Azul{/LINK}. Além disso, quando Lauma está sob o estado {LINKN11190002}Canção Lunar{/LINK} e lança..."
      },
      {
        "kind": "a1",
        "name": "Brilho da Noite Gelada",
        "text": "Nos 20s depois de Lauma lançar sua Habilidade Elemental {LINKS11192}Runo: Descanso da Noite Eterna{/LINK}, gera efeitos de fortalecimento diferentes de acordo com o Presságio Lunar da equipe, níveis de Presságio Lunar diferentes fornecem bônus diferentes, e..."
      },
      {
        "kind": "a4",
        "name": "Batismo da Nascente Doce",
        "text": "Cada ponto de Proficiência Elemental de Lauma pode fazer ela obter os seguintes fortalecimentos: · Aumenta o Dano de sua Habilidade Elemental em 0.04%. É possível aumentar o Dano em até 32% dessa forma. · Diminui o tempo de recarga do Ataque Carregado..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Lauma para aplicar Dendro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Runo: Todos os Corações se Tornam a Lua após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Dendro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Memórias da Floresta",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Sonhos Dourados",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · \"Ó, Lábios, Recitem Salmos e Canções!\"",
        "Após Lauma lançar a Habilidade Elemental {LINKS11192}Runo: Descanso da Noite Eterna{/LINK} ou o Supremo {LINKS11195}Runo: Todos os Corações se Tornam a Lua{/LINK}, obtém Tecimento da Vida por 20s. Nessa duração, quando..."
      ],
      [
        "C2 · \"Avisos e Contos do Norte\"",
        "Fortalece o Supremo {LINKS11195}Runo: Todos os Corações se Tornam a Lua{/LINK}: · Aumenta o efeito de {LINKN11190003}Canção Azul{/LINK}: aumenta o Dano de quando todos os personagens próximos da equipe desencadearem..."
      ],
      [
        "C3 · \"Não Almejo Percorrer o Caminho da Raposa Astuta\"",
        "Aumenta o nível do Supremo {LINKS11195}Runo: Todos os Corações se Tornam a Lua{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · \"Nem Desejo o Poder do Grande Urso\"",
        "Quando {LINKS11192}Santuário da Floresta Congelada{/LINK} da Habilidade Elemental {LINKN11190001}Runo: Descanso da Noite Eterna{/LINK} atinge um inimigo, regenera 4 de Energia para Lauma. Esse efeito pode ser..."
      ],
      [
        "C5 · \"Se a Verdade Puder Testemunhar\"",
        "Aumenta o nível da Habilidade Elemental {LINKS11192}Runo: Descanso da Noite Eterna{/LINK} em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C6 · \"Desejo Dar o Sangue e as Lágrimas à Lua\"",
        "Quando um ataque de {LINKN11190001}Santuário da Floresta Congelada{/LINK} atinge um inimigo, causa uma instância adicional de Dano Dendro em AdE que é considerado Dano de Florescimento Lunar. Esse Dano é baseado em 185%..."
      ]
    ],
    "strengths": [
      "Aplicação Dendro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +115 Proficiência Elemental e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "nahida",
        "why": "Aplica Dendro em área por 25 s e compartilha até +250 de Proficiência."
      },
      {
        "slug": "kuki-shinobu",
        "why": "Ativa Superflorescimento e mantém a equipe curada."
      }
    ]
  },
  {
    "slug": "aino",
    "name": "Aino",
    "epithet": "Máquinas Milagrosas Trim-Trim-Bum",
    "rarity": 4,
    "element": "Hydro",
    "weapon": "Espadão",
    "role": "Sub-DPS Fora de Campo",
    "region": "Snezhnaya",
    "constellationName": "Cistellula Mira",
    "stats": {
      "hp": 11201,
      "atk": 242,
      "def": 607,
      "ascension": "+96 Proficiência Elemental"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Hydro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Aino (4★ Hydro · Espadão) atua como sub-dps fora de campo em composições de Snezhnaya, combinando aplicação Hydro com escalonamento de +96 Proficiência Elemental.",
    "about": "Uma gênio mecânica de Nod-Krai, gosta muito de máquinas divertidas e doces.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Aino na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Reparo Bang-Bang",
        "text": "Ataque Normal Realiza até 3 golpes consecutivos. Ataque Carregado Drena Stamina ao longo do tempo para realizar um ataque giratório contínuo contra todos os inimigos próximos. Ao final da sequência, realiza um corte poderoso. Ataque Imersivo Mergulha em pleno..."
      },
      {
        "kind": "skill",
        "name": "Captura de Ideias",
        "text": "Arremessa em frente Captura de Ideias, causando Dano Hydro e atraindo o que está em frente, e quando acabar de se mover, causa Dano Hydro em AdE contra os inimigos próximos. É lançado de forma diferente ao manter pressionado. Manter Pressionado Entra no modo..."
      },
      {
        "kind": "burst",
        "name": "Dispositivo Refrigerador Preciso",
        "text": "Aino joga um dispositivo disparador de água, o Patinho Fica Frio, criando uma Zona Focada Hydro. Em sua duração, o Patinho Fica Frio periodicamente disparará Projéteis Hydro contra os inimigos próximos, causando Dano Hydro."
      },
      {
        "kind": "a1",
        "name": "Protocolo de Eficiência Modular",
        "text": "Dependendo do Presságio Lunar da equipe, Aino obtém fortalecimentos correspondentes. Presságio Lunar: Reluzir Cheio: fortalece o Supremo {LINKS11215}Dispositivo Refrigerador Preciso{/LINK}: o intervalo de disparo de Projéteis Hydro do Patinho Fica Frio é..."
      },
      {
        "kind": "a4",
        "name": "Amplificador de Resultado Estruturado",
        "text": "Aumenta o Dano causado pelo Supremo de Aino em 50% de sua Proficiência Elemental."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Aino para aplicar Hydro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Dispositivo Refrigerador Preciso após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Hydro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Teoria do Equilíbrio do Campo de Cinzas",
        "Depois que Aino lança sua Habilidade Elemental {LINKS11212}Captura de Ideias{/LINK} ou o Supremo {LINKS11215}Dispositivo Refrigerador Preciso{/LINK}, aumenta sua Proficiência Elemental em 80, e a Proficiência Elemental..."
      ],
      [
        "C2 · O Princípio da Transferência em Diferenciais de Engrenagens",
        "Quando a {LINKS11215}Zona Focada Hydro{/LINK} do Supremo Dispositivo Refrigerador Preciso está em sua duração, se Aino não for a personagem ativa, e o personagem ativo da equipe atingir um ataque no inimigo próximo,..."
      ],
      [
        "C3 · O Bolo e a Arte do Reparo Mecânico",
        "Aumenta o nível do Supremo {LINKS11215}Dispositivo Refrigerador Preciso{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Manteiga, Gatos e a Lei da Energia",
        "Quando a Habilidade Elemental {LINKS11212}Captura de Ideias{/LINK} atinge um inimigo, regenera 10 de Energia para Aino. É possível regenerar Energia uma vez a cada 10s dessa forma."
      ],
      [
        "C5 · A Turbina Perpétua de Metal e Luz",
        "Aumenta o nível da Habilidade Elemental {LINKS11212}Captura de Ideias{/LINK} em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C6 · A Responsabilidade de um Gênio Mecânico",
        "Nos 15s depois de lançar o Supremo {LINKS11215}Dispositivo Refrigerador Preciso{/LINK}, se um personagem ativo próximo desencadear Eletricamente Carregado, Florescimento, Carga Lunar, Florescimento Lunar ou..."
      ]
    ],
    "strengths": [
      "Aplicação Hydro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +96 Proficiência Elemental e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Amplifica todo o dano da equipe em até +75% e ativa Ressonância Hydro."
      },
      {
        "slug": "kazuha",
        "why": "Agrupa inimigos e corta -40% RES Hydro com Sombra Verde."
      }
    ]
  },
  {
    "slug": "nefer",
    "name": "Nefer",
    "epithet": "Segredo Sob as Areias",
    "rarity": 5,
    "element": "Dendro",
    "weapon": "Catalisador",
    "role": "DPS em Campo",
    "region": "Snezhnaya",
    "constellationName": "Ludus Latrunculorum",
    "stats": {
      "hp": 12704,
      "atk": 344,
      "def": 799,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Dendro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Nefer (5★ Dendro · Catalisador) atua como dps em campo em composições de Snezhnaya, combinando aplicação Dendro com escalonamento de +38,4% Dano Crítico.",
    "about": "A dona incrivelmente engenhosa da Curadoria dos Segredos.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Nefer na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Mensagem da Serpente Itinerante",
        "text": "Ataque Normal Realiza até 4 chutes com sua postura de serpente feroz e elegante, causando Dano Dendro. Ataque Carregado Entra na Postura da Serpente, consumindo Stamina para se mover rapidamente por até 2.5s. Ao soltar essa Habilidade, quando a duração acabar..."
      },
      {
        "kind": "skill",
        "name": "Estratégia de Senet: Dança de Mil Noites",
        "text": "Uma dança que dissolveu dinastias, gelada como uma noite de inverno no grande mar de areias, mas ainda com o carinho remanescente do luar. Nefer avança em frente, causando Dano Dendro em AdE e entrando no estado {LINKN11220001}Baile das Sombras{/LINK}. No..."
      },
      {
        "kind": "burst",
        "name": "Voto Sagrado: Fantasma do Olho Verdadeiro",
        "text": "Concede a revelação para os mistérios da falsidade através da visão verdade de Thoth, causando Dano Dendro em AdE contra os inimigos em frente. Ao lançar, Nefer consome todas as {LINKN11220003}Cortinas do Segredo Falso{/LINK}, aumentando o Dano dessa..."
      },
      {
        "kind": "a1",
        "name": "Aposta Sob o Luar",
        "text": "Nefer obtém os seguintes fortalecimentos de acordo com o Presságio Lunar da equipe. Presságio Lunar: Reluzir Cheio: ao lançar a Habilidade Elemental {LINKS11222}Estratégia de Senet: Dança de Mil Noites{/LINK}, mudará os Núcleos Dendro em campo para Núcleos da..."
      },
      {
        "kind": "a4",
        "name": "Filha das Areias",
        "text": "Quando Nefer está no estado {LINKN11220001}Baile das Sombras{/LINK}, durante 5s após um membro da equipe desencadear uma reação de Florescimento Lunar, o estado {LINKS11221}Postura da Serpente{/LINK} de Nefer fornecerá {LINKN11190008}Orvalho Verdejante{/LINK}..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Nefer para aplicar Dendro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Voto Sagrado: Fantasma do Olho Verdadeiro após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Dendro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Memórias da Floresta",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Sonhos Dourados",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · O Plano é o Começo do Sucesso",
        "Aumenta o Dano Básico causado por Florescimento Lunar de {LINKN11220002}Truque Fantástico{/LINK} de Nefer. O aumento é equivalente a 60% da Proficiência Elemental de Nefer. Esse efeito é cumulativo com o bônus de..."
      ],
      [
        "C2 · Precisão Planejada",
        "Fortalece o efeito do Talento de Ascensão {LINKP1222101}Aposta Sob o Luar{/LINK}: prolonga a duração de {LINKN11220003}Cortina do Segredo Falso{/LINK} por 5s, aumenta o máximo de acúmulos para 5, e o Dano de..."
      ],
      [
        "C3 · Vestígios das Mentiras",
        "Aumenta o nível da Habilidade Elemental {LINKS11222}Estratégia de Senet: Dança de Mil Noites{/LINK} em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Mergulho da Rede do Mistério",
        "Quando Nefer é a personagem ativa e está no estado {LINKN11220001}Baile das Sombras{/LINK}, o Orvalho Verdejante obtém um aumento de velocidade de 25%. Além disso, quando Nefer está no Baile das Sombras, reduz a RES..."
      ],
      [
        "C5 · Oportunidade Única",
        "Aumenta o nível do Supremo {LINKS11225}Voto Sagrado: Fantasma do Olho Verdadeiro{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Momento da Reviravolta Decisiva",
        "Quando Nefer lança {LINKN11220002}Truque Fantástico{/LINK}, seu próprio Dano do 2° Golpe será convertido para Dano Dendro em AdE equivalente a 85% de sua Proficiência Elemental. Além disso, quando a duração do ataque de..."
      ]
    ],
    "strengths": [
      "Aplicação Dendro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "nahida",
        "why": "Aplica Dendro em área por 25 s e compartilha até +250 de Proficiência."
      },
      {
        "slug": "kuki-shinobu",
        "why": "Ativa Superflorescimento e mantém a equipe curada."
      }
    ]
  },
  {
    "slug": "durin",
    "name": "Durin",
    "epithet": "\"As Chamas Eternas\"",
    "rarity": 5,
    "element": "Pyro",
    "weapon": "Espada",
    "role": "DPS em Campo",
    "region": "Mondstadt",
    "constellationName": "Draco Rubedo",
    "stats": {
      "hp": 12430,
      "atk": 347,
      "def": 822,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Pyro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Durin (5★ Pyro · Espada) atua como dps em campo em composições de Mondstadt, combinando aplicação Pyro com escalonamento de +38,4% Dano Crítico.",
    "about": "Um dragão que nasceu da caneta de M, e que chegou ao mundo humano. Sua história continua a se revelar.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Durin na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Golpe da Asa Radiante",
        "text": "Ataque Normal Realiza até 4 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir um golpe em frente. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo do caminho e infligindo Dano..."
      },
      {
        "kind": "skill",
        "name": "Forma Binária: Convergência e Divisão",
        "text": "Purifica a substância das almas e dos desejos para realizar a {LINKN11230001}Transmutação Essencial{/LINK}. Nesse período, a Habilidade Elemental Forma Binária: Convergência e Divisão de Durin será substituída pela Habilidade Elemental especial Conversão:..."
      },
      {
        "kind": "burst",
        "name": "Princípio da Pureza: Transformação da Luz",
        "text": "Usa formas diferentes para liberar o poder de uma besta. Durin lança seu Supremo de formas diferentes de acordo com o estado de {LINKN11230001}Transmutação Essencial{/LINK}. Princípio da Pureza: Transformação da Luz Se Durin estiver no estado Confirmação da..."
      },
      {
        "kind": "a1",
        "name": "Luz Manifesta do Cálculo Divino",
        "text": "Gera efeitos de fortalecimento diferentes de acordo com o estado revelado do poder pelo lançamento do Supremo de Durin. Se o poder revelado de Durin for: Dragão da Chama Branca Depois que os personagens próximos na equipe desencadearem Queimaduras,..."
      },
      {
        "kind": "a4",
        "name": "Caos Formado como a Noite",
        "text": "Durante 20 segundos após o uso do Supremo, Durin receberá o Efeito \"Fusão Primordial\": durante esse período, Durin obterá 10 Acúmulos de \"Essência\". Quando o Dragão da Chama Branca e o Dragão da Chama Escura causarem Dano com seus ataques periódicos, será..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Durin para aplicar Pyro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Princípio da Pureza: Transformação da Luz após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Pyro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Redenção de Adamah",
        "Após usar o Supremo, efeitos diferentes serão aplicados com base no Supremo usado por Durin: ·Princípio da Pureza: Transformação da Luz: todos os outros Personagens próximos da equipe recebem 20 Acúmulos de \"Ciclo do..."
      ],
      [
        "C2 · Visões Infundadas",
        "Nos 20s após Durin lançar seu Supremo, quando os personagens próximos da equipe causarem Vaporização, Fusão, Queimaduras, Sobrecarga, Redemoinho Pyro ou Reação de Cristalização Pyro contra inimigos, ou causarem Dano..."
      ],
      [
        "C3 · Revelação do Espelho Flamejante",
        "Aumenta o nível do Supremo {LINKS11235}Princípio da Pureza: Transformação da Luz{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Fonte de Emanare",
        "O Dano do Supremo de Durin aumenta em 40%. Além disso, quando ativar efeitos que consomem Ciclo do Esclarecimento da Constelação {LINKT1231}Redenção de Adamah{/LINK}, possui 30% de chance de não consumir Ciclo do..."
      ],
      [
        "C5 · Rachadura da Chama Furiosa",
        "Aumenta o nível da Habilidade Elemental {LINKS11232}Forma Binária: Convergência e Divisão{/LINK} em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Nascimento Dual",
        "O Supremo de Durin ignorará 30% da DEF dos inimigos ao causar Dano. Além disso, os Supremos Princípio da Pureza: Transformação da Luz e Princípio da Escuridão: Como as Estrelas Ardem serão fortalecidos da seguinte..."
      ]
    ],
    "strengths": [
      "Aplicação Pyro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "bennett",
        "why": "Fornece +1.000+ ATQ Plano, cura e Ressonância Pyro (+25% ATQ)."
      },
      {
        "slug": "citlali",
        "why": "Habilita Fusão com escudo e redução de Resistência Pyro."
      }
    ]
  },
  {
    "slug": "jahoda",
    "name": "Jahoda",
    "epithet": "Sombras da Ventania",
    "rarity": 4,
    "element": "Anemo",
    "weapon": "Arco",
    "role": "Suporte / Buffer",
    "region": "Snezhnaya",
    "constellationName": "Fragum",
    "stats": {
      "hp": 9646,
      "atk": 223,
      "def": 580,
      "ascension": "+18,5% Bônus de Cura"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Jahoda (4★ Anemo · Arco) atua como suporte / buffer em composições de Snezhnaya, combinando aplicação Anemo com escalonamento de +18,5% Bônus de Cura.",
    "about": "A faz-tudo extremamente confiável (segundo ela) da Curadoria dos Segredos.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Jahoda na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Flechada no Momento Preciso",
        "text": "Ataque Normal Realiza até 3 disparos consecutivos com um arco. Ataque Carregado Realiza um Disparo com Mira mais preciso e com Dano aumentado. Ao mirar, ventos fortes se acumularão na ponta da flecha. Uma flecha completamente carregada com ventos fortes irá..."
      },
      {
        "kind": "skill",
        "name": "Estratagema Impressionante: Plano de Redistribuição de Riqueza",
        "text": "Jahoda avança em frente, entrando no estado Perseguição Sombria ao tocar um inimigo. Nesse estado, Jahoda se move mais rapidamente continuamente. Se houver um inimigo por perto afetado por Pyro, Hydro, Electro ou Cryo, Jahoda converterá discretamente sua..."
      },
      {
        "kind": "burst",
        "name": "Dispositivo Secreto: Sete Itens do Caçador",
        "text": "É hora de usar o pacote que tá no fundo! Jahoda puxa dois {LINKN11240002}Coordenadores Felinos de Assistência Doméstica{/LINK} e causa Dano Anemo contra os inimigos próximos uma vez. \"Coordenação mútua? Você paga a Mora da cooperação, e eu faço a coordenação...."
      },
      {
        "kind": "a1",
        "name": "Plano de Recompensas",
        "text": "Quando a equipe possui pelo menos um personagem Pyro, Hydro, Electro ou Cryo, fortalece o {LINKN11240002}Coordenador Felino de Assistência Doméstica{/LINK} do Supremo Dispositivo Secreto: Sete Itens do Caçador de acordo com a quantidade de personagens do Tipo..."
      },
      {
        "kind": "a4",
        "name": "Recompensa Frutada Doce",
        "text": "Quando {LINKN11240002}Coordenador Felino de Assistência Doméstica{/LINK} do Supremo Dispositivo Secreto: Sete Itens do Caçador cura o personagem ativo, se o personagem curado tiver mais de 70% de Vida, aumenta sua Proficiência Elemental em 100 por 6s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Jahoda para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Dispositivo Secreto: Sete Itens do Caçador após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Mais Uma Garrafa!",
        "Quando as Bolas Miaufinhas de {LINKN11240001}Garrafa Secreta Ronron{/LINK} da Habilidade Elemental Estratagema Impressionante: Plano de Redistribuição de Riqueza atingem um inimigo, possuem 50% de chance de ricochetear,..."
      ],
      [
        "C2 · Pensamento Rápido da Ladra",
        "Presságio Lunar: Reluzir Cheio: no Talento de Ascensão {LINKP1242101}Plano de Recompensas{/LINK}, Jahoda pode registrar secretamente, além do Elemento com maior número de personagens, o Elemento com maior número de..."
      ],
      [
        "C3 · Aposta Desesperada",
        "Aumenta o nível do Supremo {LINKS11245}Dispositivo Secreto: Sete Itens do Caçador{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Frutas Selvagens na Poeira",
        "Quando os {LINKN11240002}Coordenadores Felino de Assistência Doméstica{/LINK} do Supremo Dispositivo Secreto: Sete Itens do Caçador passarem por Conversão Elemental, regenera 4 de Energia Elemental para Jahoda."
      ],
      [
        "C5 · O Maior Tesouro",
        "Aumenta o nível da Habilidade Elemental {LINKS11242}Plano de Redistribuição de Riqueza{/LINK} em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C6 · A Menor Sorte",
        "Presságio Lunar: Reluzir Cheio: nos 20s depois de a {LINKN11240001}Garrafa Secreta Ronron{/LINK} da Habilidade Elemental Estratagema Impressionante: Plano de Redistribuição de Riqueza encher, aumenta a Taxa CRIT dos..."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +18,5% Bônus de Cura e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "zibai",
    "name": "Zibai",
    "epithet": "Primavera Efêmera do Cavalo Branco",
    "rarity": 5,
    "element": "Geo",
    "weapon": "Espada",
    "role": "DPS em Campo",
    "region": "Liyue",
    "constellationName": "Equa Alba",
    "stats": {
      "hp": 12919,
      "atk": 225,
      "def": 957,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Geo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Zibai (5★ Geo · Espada) atua como dps em campo em composições de Liyue, combinando aplicação Geo com escalonamento de +38,4% Dano Crítico.",
    "about": "A Adeptus Cavalo Branco das lendas de Liyue, conhecida como Zibai, ela é a figura mais misteriosa da mitologia de Liyue.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Zibai na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Toque de Pétalas da Lâmina Dourada",
        "text": "Ataque Normal Realiza até 4 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir 2 golpes rápidos com sua lâmina. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando Dano aos inimigos ao longo do caminho e..."
      },
      {
        "kind": "skill",
        "name": "Céu e Terra Manifestados",
        "text": "Invoca uma sombra de seus antigos poderes, trocando para o modo {LINKN11260001}Conversão de Fase Lunar{/LINK}. Nesse modo, quando Zibai realizar um Ataque Normal ou Carregado, causará Dano Geo que não pode ser substituído, e acumula a especial Radiância da..."
      },
      {
        "kind": "burst",
        "name": "Eminência das Três Esferas",
        "text": "Zibai opera o Dossel da Luz de Jade, causando duas instâncias de Dano Geo, com o Dano do segundo golpe sendo considerado de Cristalização Lunar. Ao ser usado, se Zibai estiver em {LINKN11260001}Conversão de Fase Lunar{/LINK}, a duração da Conversão de Fase..."
      },
      {
        "kind": "a1",
        "name": "A Adeptus Lunar Desce",
        "text": "Ao lançar a Habilidade Elemental {LINKS11262}Céu e Terra Manifestados{/LINK}, ou quando aliados próximos da equipe desencadearem Sonata da Jaula Lunar, Zibai obtém o efeito Descida Lunar por 4s: aumenta o Dano do 2º ataque causado por {LINKN11260001}Passos do..."
      },
      {
        "kind": "a4",
        "name": "Picos Cobertos Penetram as Nuvens",
        "text": "Outros membros Geo da equipe aumentam a DEF de Zibai em 15% cada. Outros membros Hydro da equipe aumentam sua Proficiência Elemental em 60 cada."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Zibai para aplicar Geo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Eminência das Três Esferas após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Geo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sussurro Noturno na Floresta Ecoante",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Pergaminho do Herói da Cidade de Cinzas",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Avance Vigorosa e Silenciosamente",
        "Depois de lançar a Habilidade Elemental {LINKS11262}Céu e Terra Manifestados{/LINK}, Zibai acumula 100 de {LINKN11260001}Radiância da Conversão{/LINK} e o número máximo de usos de Passos do Alazão Espiritual de..."
      ],
      [
        "C2 · Almas Surgem no Nascimento e na Morte Deixam Carcaças",
        "Quando está no modo {LINKN11260001}Conversão de Fase Lunar{/LINK}, aumenta o Dano de Cristalização Lunar de todos os membros próximos da equipe em 30%. Presságio Lunar: Reluzir Cheio: Talento de Ascensão {LINKP1262101}A..."
      ],
      [
        "C3 · Livre das Restrições do Mundo Mortal",
        "Aumenta o nível da Habilidade Elemental {LINKS11262}Céu e Terra Manifestados{/LINK}em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C4 · O Espírito Passa, a Forma Segue",
        "Quando está no modo {LINKN11260001}Conversão de Fase Lunar{/LINK}, o combo de Ataque Normal de Zibai não é redefinido, e quando Passos do Alazão Espiritual atinge um inimigo, Zibai obtém o efeito Dissipação Lunar: o 4º..."
      ],
      [
        "C5 · Percepção da Inutilidade e Recusar-se a Engajar",
        "Aumenta o nível do Supremo {LINKS11265}Eminência das Três Esferas{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · O Mundo é uma Jornada Passageira",
        "Quando está no modo {LINKN11260001}Conversão de Fase Lunar{/LINK}, aumenta a eficiência de acúmulo de Radiância da Conversão em 50%. Além disso, Passos do Alazão Espiritual passam a consumir todos os acúmulos de..."
      ]
    ],
    "strengths": [
      "Aplicação Geo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "xilonen",
        "why": "Reduz -36% RES Geo/Elemental, cura e ativa Ressonância Geo."
      },
      {
        "slug": "bennett",
        "why": "Entrega ATQ Plano elevado para habilidades e golpes críticos."
      }
    ]
  },
  {
    "slug": "illuga",
    "name": "Illuga",
    "epithet": "Coração em Chamas do Pesadelo",
    "rarity": 4,
    "element": "Geo",
    "weapon": "Lança",
    "role": "Sub-DPS Fora de Campo",
    "region": "Snezhnaya",
    "constellationName": "Oriolus",
    "stats": {
      "hp": 11962,
      "atk": 191,
      "def": 814,
      "ascension": "+96 Proficiência Elemental"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Geo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Illuga (4★ Geo · Lança) atua como sub-dps fora de campo em composições de Snezhnaya, combinando aplicação Geo com escalonamento de +96 Proficiência Elemental.",
    "about": "Membro da Divisão de Investigação \"Pássaro da Noite Assombrada\". É o mais jovem capitão dos Portadores da Lâmpada.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Illuga na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lança do Juramento Protetor",
        "text": "Ataque Normal Realiza até 4 golpes com a lança. Ataque Carregado Consome uma certa quantidade de Stamina para se lançar para a frente, infligindo Dano em seu trajeto. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao..."
      },
      {
        "kind": "skill",
        "name": "Pássaro da Canção Matinal",
        "text": "Invoca um pássaro chamado Aedon para ajudar em combate. Gera efeitos diferentes se pressionar ou manter pressionado. Pressionar Aedon avança contra os inimigos em frente, causando Dano Geo contra os inimigos que tocar. Manter pressionado Mira e lança Aedon na..."
      },
      {
        "kind": "burst",
        "name": "Reflexo Vazio",
        "text": "Acende uma lâmpada, causando Dano Geo em AdE e obtendo o efeito Pesadelo de Luscinia por 20s. Nessa duração, Illuga obtém 21 acúmulos de {LINKN11270001}Canção de Luscinia{/LINK}. Quando o Ataque Normal, Carregado, Imersivo, a Habilidade Elemental ou o Supremo..."
      },
      {
        "kind": "a1",
        "name": "Juramento do Iluminador",
        "text": "Depois que lançar a Habilidade Elemental {LINKS11272}Pássaro da Canção Matinal{/LINK} ou o Supremo {LINKS11275}Reflexo Vazio{/LINK}, todos os outros personagens da equipe obtêm o efeito Juramento da Lâmpada por 20s: para Dano Geo causado a oponentes, a Taxa..."
      },
      {
        "kind": "a4",
        "name": "Crepúsculo do Caçador de Demônios",
        "text": "Fortalece o efeito de {LINKN11270001}Canção de Luscinia{/LINK}: quando a equipe possuir 1/2/3 personagens Hydro ou Geo, Canção de Luscinia aumenta ainda mais o Dano. A quantidade aumentada é baseada em 7%/14%/24% da Proficiência Elemental de Illuga. Se o Dano..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Illuga para aplicar Geo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Reflexo Vazio após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Geo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sussurro Noturno na Floresta Ecoante",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Pergaminho do Herói da Cidade de Cinzas",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Sentinela Vigilante",
        "Quando Illuga é o personagem ativo, regenera 12 de Energia Elemental ao ativar uma reação relacionada ao Geo. Esse efeito pode ser ativado uma vez a cada 15s."
      ],
      [
        "C2 · Alce com Chifres Pontudos",
        "Na duração do efeito Pesadelo de Luscinia do Supremo {LINKS11275}Reflexo Vazio{/LINK}, cada 7 acúmulos de {LINKN11270001}Canção de Luscinia{/LINK} consumidos farão Illuga invocar Aedon para causar uma instância de Dano..."
      ],
      [
        "C3 · Mordida Estremecedora",
        "Aumenta o nível do Supremo {LINKS11275}Reflexo Vazio{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Lobo Caçador do Sol",
        "Na duração do efeito Pesadelo de Luscinia do Supremo {LINKS11275}Reflexo Vazio{/LINK}, aumenta a DEF do personagem próximo ativo da equipe em 200."
      ],
      [
        "C5 · Alazão do Vento",
        "Aumenta o nível da Habilidade Elemental {LINKS11272}Pássaro da Canção Matinal{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Pássaro da Noite Assombrada",
        "Fortalece o efeito Juramento da Lâmpada do Talento de Ascensão {LINKP1272101}Juramento do Iluminador{/LINK}: aumenta a Taxa CRIT em 10% e o Dano CRIT em 30% de Dano Geo causado contra inimigos. Presságio Lunar: Reluzir..."
      ]
    ],
    "strengths": [
      "Aplicação Geo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +96 Proficiência Elemental e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "xilonen",
        "why": "Reduz -36% RES Geo/Elemental, cura e ativa Ressonância Geo."
      },
      {
        "slug": "bennett",
        "why": "Entrega ATQ Plano elevado para habilidades e golpes críticos."
      }
    ]
  },
  {
    "slug": "varka",
    "name": "Varka",
    "epithet": "Cavaleiro de Boreas",
    "rarity": 5,
    "element": "Anemo",
    "weapon": "Espadão",
    "role": "DPS em Campo",
    "region": "Mondstadt",
    "constellationName": "Lupus Majoris",
    "stats": {
      "hp": 12613,
      "atk": 353,
      "def": 795,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Varka (5★ Anemo · Espadão) atua como dps em campo em composições de Mondstadt, combinando aplicação Anemo com escalonamento de +38,4% Dano Crítico.",
    "about": "Grande Mestre dos Cavaleiros de Favonius. Cavaleiro de Boreas, protetor de Mondstadt.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Varka na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Técnica da Espada de Favonius: Valsa Radiante",
        "text": "Ataque Normal Imitando uma valsa cavalheiresca antiga, Varka empunha dois espadões para fazer até 5 golpes consecutivos. Ataque Carregado Consome uma certa quantidade de Stamina para avançar e realiza um golpe duplo de espada especialmente poderoso para a..."
      },
      {
        "kind": "skill",
        "name": "Execução Zéfira",
        "text": "Manifesta a verdadeira essência da esgrima de Favonius com poder absoluto. Produz efeitos diferentes se pressionar ou manter pressionado. Pressionar Avança para frente com um salto e desferindo um golpe, causando Dano Anemo em AdE e troca para o modo..."
      },
      {
        "kind": "burst",
        "name": "Avatar do Vento do Norte",
        "text": "Em nome do mais poderoso Cavaleiro de Boreas, desfere um poderoso ataque de corte duplo para frente, causando 2 instâncias de Dano Anemo. Se houver personagens Pyro, Hydro, Electro ou Cryo na equipe, o primeiro golpe será convertido para causar Dano Elemental..."
      },
      {
        "kind": "a1",
        "name": "Marcha do Vento da Alvorada",
        "text": "Quando a equipe possuir personagens Pyro, Hydro, Electro ou Cryo, de acordo com a ordem de prioridade Elemental acima, cada 1.000 de ATQ de Varka aumentam o Bônus de Dano Anemo e o Bônus do Dano Elemental correspondente em 10% dele (dentre esses elementos, só..."
      },
      {
        "kind": "a4",
        "name": "Vanguarda do Vento",
        "text": "Quando um membro próximo da equipe desencadeia Redemoinho ou Redemoinho Estelar, Varka obterá 1 acúmulo de Juramento da Presa Cerúlea, aumentando o Dano de seu Ataque Normal, Ataque Carregado, Ataque Carregado especial Devoração Cerúlea e de sua Habilidade..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Varka para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Avatar do Vento do Norte após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · \"Venha, meu amigo, vamos dançar sob o leve luar.\"",
        "Quando Varka troca para o modo {LINKN11280001}Investida Furacão{/LINK}, obtém 1 Uso adicional da Habilidade Elemental especial {LINKN11280002}Ascensão dos Quatro Ventos{/LINK}. Além disso, ao trocar para o modo..."
      ],
      [
        "C2 · \"Quando a alvorada rompe, nossa jornada começa.\"",
        "Ao lançar a Habilidade Elemental especial {LINKN11280002}Ascensão dos Quatro Ventos{/LINK}, ou ao realizar o Ataque Carregado especial Devoração Cerúlea, Varka faz um ataque adicional causando 800% do ATQ como Dano..."
      ],
      [
        "C3 · \"Ó, amigo, não beba o vinho amargo que lhe faz chorar.\"",
        "Aumenta o nível da Habilidade Elemental {LINKS11282}Execução Zéfira{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · \"Que ninguém tome a liberdade de nossa canção.\"",
        "Quando Varka desencadear Redemoinho ou Redemoinho Estelar, faz com que todos os membros próximos da equipe obtenham 20% de bônus de Dano Anemo e o bônus de Dano Elemental correspondente participante da reação por 10s."
      ],
      [
        "C5 · \"Encha a taça com vinho, assim os tiranos vêm e vão.\"",
        "Aumenta o nível do Supremo {LINKS11285}Avatar do Vento do Norte{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · \"Amada Mondstadt, determinada você brilha.\"",
        "O modo {LINKN11280001}Investida Furacão{/LINK} é fortalecido: · Por um curto período de tempo após lançar a Habilidade Elemental especial {LINKN11280002}Ascensão dos Quatro Ventos{/LINK}, Varka pode pressionar a..."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "lohen",
    "name": "Lohen",
    "epithet": "Ponta de Flecha Afiada",
    "rarity": 5,
    "element": "Cryo",
    "weapon": "Lança",
    "role": "DPS em Campo",
    "region": "Mondstadt",
    "constellationName": "Lepus Miles",
    "stats": {
      "hp": 12858,
      "atk": 344,
      "def": 784,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Lohen (5★ Cryo · Lança) atua como dps em campo em composições de Mondstadt, combinando aplicação Cryo com escalonamento de +38,4% Dano Crítico.",
    "about": "Vice-Capitão da Companhia de Longo Alcance dos Cavaleiros de Favonius, um cavaleiro conhecido por sua abordagem pouco ortodoxa e seu gosto por táticas incomuns.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Lohen na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lança de Favonius: Juramento Quebrado",
        "text": "Ataque Normal Realiza até 5 ataques rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para desferir um ataque em frente. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo do caminho e infligindo Dano..."
      },
      {
        "kind": "skill",
        "name": "Ataque Surpresa",
        "text": "Procurando por fraquezas, Lohen troca para o modo {LINKN11290001}Golpe de Mestre{/LINK}. Enquanto estiver nesse estado: · Lohen acumulará ativamente {LINKN11290003}Alegria{/LINK}, e lançará sua Habilidade Elemental Especial {LINKN11290002}Entalhado em Alma e..."
      },
      {
        "kind": "burst",
        "name": "Julgamento Manifestado",
        "text": "Desfere um corte rápido em frente, consumindo tudo de {LINKN11290004}Luta pela Vitória{/LINK}, causando Dano Cryo e aumentando o Dano causado de acordo com a quantidade de Luta pela Vitória consumida. Ao lançar, se Lohen estiver no estado {LINKN11290001}Golpe..."
      },
      {
        "kind": "a1",
        "name": "Questionamento Proibido",
        "text": "Quando está no estado {LINKN11290001}Golpe de Mestre{/LINK}, quando o Dano causado pelos outros personagens próximos acumular {LINKN11290004}Luta pela Vitória{/LINK} para Lohen, se esse Dano não for menor que 3000% do ATQ Básico de Lohen, acumula 60 pontos..."
      },
      {
        "kind": "a4",
        "name": "Brincadeira Primorosa",
        "text": "Quando está no estado {LINKN11290001}Golpe de Mestre{/LINK}, nos 8s após os outros membros da equipe desencadearem uma reação Cryo no inimigo, aumenta o ATQ desse personagem em 15% e o ATQ de Lohen em 15%."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Lohen para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Julgamento Manifestado após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Brisa Funesta do Passado",
        "Aumenta o limite máximo de {LINKN11290004}Luta pela Vitória{/LINK} de Lohen em 300%. Além disso, quando está no estado {LINKN11290001}Golpe de Mestre{/LINK}, aumenta o acúmulo de Luta pela Vitória para Lohen através do..."
      ],
      [
        "C2 · Aquilo que Voa Vira Alvo",
        "Quando está no estado {LINKN11290001}Golpe de Mestre{/LINK}, nos 4s após Habilidade Elemental especial {LINKN11290002}Entalhado em Alma e Osso{/LINK} acertar um oponente ou o lançar o Supremo Julgamento Manifestado for..."
      ],
      [
        "C3 · Apenas a Lâmina Pode Curar Esta Ferida",
        "Aumenta o nível da Habilidade Elemental {LINKS11292}Ataque Surpresa{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Amor Brilhante Passa como uma Canção",
        "Quando Lohen está no estado {LINKN11290001}Golpe de Mestre{/LINK} e lançar o Supremo Julgamento Manifestado, Lohen acumula o máximo de {LINKN11290004}Luta pela Vitória{/LINK}., fazendo com que o efeito de aumento de..."
      ],
      [
        "C5 · Inescrutável e Inquestionável",
        "Aumenta o nível do Supremo {LINKS11295}Julgamento Manifestado{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Corpo Desfeito, Alma Dissipada, Alegria Sobrada",
        "Quando a Habilidade Elemental especial {LINKN11290002}Entalhado em Alma e Osso{/LINK} atingir um inimigo ou lançar o Supremo Julgamento Manifestado no estado {LINKN11290001}Golpe de Mestre{/LINK} não consumirá..."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "linnea",
    "name": "Linnea",
    "epithet": "Caçadora das Maravilhas",
    "rarity": 5,
    "element": "Geo",
    "weapon": "Arco",
    "role": "DPS em Campo",
    "region": "Snezhnaya",
    "constellationName": "Alcyon",
    "stats": {
      "hp": 9895,
      "atk": 144,
      "def": 907,
      "ascension": "+19,2% Taxa Crítica"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Geo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Linnea (5★ Geo · Arco) atua como dps em campo em composições de Snezhnaya, combinando aplicação Geo com escalonamento de +19,2% Taxa Crítica.",
    "about": "Consultora da Guilda de Aventureiros da Filial de Nod-Krai, Naturalista.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Linnea na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Protocolo de Captura",
        "text": "Ataque Normal Realiza até 3 tiros consecutivos com um arco. Ataque Carregado Dispara um Disparo de Flecha mais preciso e com Dano aumentado. Ao mirar, Pedras Cristalizadas irão se acumular na ponta da flecha. Uma flecha em Pedras Cristalizadas completamente..."
      },
      {
        "kind": "skill",
        "name": "Contramedida: Grito de Guerra de Lumi!",
        "text": "Se aventure com Lumi! Dependendo de como pressionar, Lumi ataca de formas diferentes. Pressionar Lumi golpeia na {LINKN11300001}Forma Superpoderosa{/LINK}, atacando inimigos próximos continuamente, causando Dano Geo em AdE. Se houver Jaulas Lunares por perto,..."
      },
      {
        "kind": "burst",
        "name": "Lembrança: Guia de Sobrevivência Extremo",
        "text": "Até mestres aventureiros precisam de descanso! Linnea invoca Lumi para atacar na {LINKN11300001}Forma Superpoderosa{/LINK}, curando membros próximos. Ela curará continuamente personagens ativos próximos baseado na DEF de Linnea por um curto tempo. Se Lumi já..."
      },
      {
        "kind": "a1",
        "name": "Anotações de Observação de Campo",
        "text": "Quando Lumi está em campo, ela reduz a RES Geo dos inimigos próximos em 15%. Presságio Lunar: Reluzir Cheio: fortalece a Habilidade Elemental {LINKS11302}Contramedida: Grito de Guerra de Lumi!{/LINK} e o Supremo {LINKS11305}Lembrança: Guia de Sobrevivência..."
      },
      {
        "kind": "a4",
        "name": "Arquivo Naturalista Universal",
        "text": "Linnea aumenta a Proficiência Elemental de certos personagens da equipe com base em 5% de sua DEF de acordo com o personagem ativo. · Para personagens de Presságio Lunar: aumenta a Proficiência Elemental desse personagem. · Para personagens que não são de..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Linnea para aplicar Geo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Lembrança: Guia de Sobrevivência Extremo após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Geo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Aqua Simulacra",
        "best": true,
        "why": "+88,2% Dano Crítico e +20% de Dano universal em campo ou fora de campo."
      },
      {
        "name": "Último Acorde",
        "why": "+165 Proficiência Elemental e até +48% Dano na Habilidade e Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sussurro Noturno na Floresta Ecoante",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Pergaminho do Herói da Cidade de Cinzas",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Catálogo Incompleto",
        "Ao lançar a Habilidade Elemental {LINKS11302}Contramedida: Grito de Guerra de Lumi!{/LINK}, ou ao desencadear Sonata da Jaula Lunar, Linnea ganha 6 acúmulos de Registro de Campo por 10s. Máximo de 18 acúmulos. Quando um..."
      ],
      [
        "C2 · Presságios de Alegria e Sofrimento",
        "Nos 8s após desencadear uma Sonata da Jaula Lunar, todos os membros Hydro e Geo da equipe têm um aumento de 40% do Dano CRIT. Além disso, quando Lumi usa o Esmagador de Milionárias Toneladas na sua {LINKN11300001}Forma..."
      ],
      [
        "C3 · Página do Diário Marcante",
        "Aumenta o nível da {LINKS11302}Contramedida: Grito de Guerra de Lumi!{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Instinto Especialista",
        "Nos 5s depois de desencadear a Sonata da Jaula Lunar, aumenta a DEF de Linnea e dos membros ativos da equipe 25% cada. Quando Linnea é a personagem ativa, esse aumento de DEF pode ser acumulado."
      ],
      [
        "C5 · Presente de Despedida da Terra Natal",
        "Aumenta o nível do Supremo {LINKS11305}Lembrança: Guia de Sobrevivência Extremo{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Sonho do Cão Dourado",
        "Os efeitos da Constelação Catálogo Incompleto são fortalecidos: ao lançar a Habilidade Elemental {LINKS11302}Contramedida: Grito de Guerra de Lumi!{/LINK}, ou ao desencadear uma Sonata da Jaula Lunar, Linnea ganhará..."
      ]
    ],
    "strengths": [
      "Aplicação Geo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +19,2% Taxa Crítica e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "xilonen",
        "why": "Reduz -36% RES Geo/Elemental, cura e ativa Ressonância Geo."
      },
      {
        "slug": "bennett",
        "why": "Entrega ATQ Plano elevado para habilidades e golpes críticos."
      }
    ]
  },
  {
    "slug": "nicole",
    "name": "Nicole",
    "epithet": "Clamor Interior",
    "rarity": 5,
    "element": "Pyro",
    "weapon": "Catalisador",
    "role": "Sub-DPS Fora de Campo",
    "region": "Mondstadt",
    "constellationName": "Reliquiarium",
    "stats": {
      "hp": 10409,
      "atk": 342,
      "def": 563,
      "ascension": "+28,8% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Pyro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Nicole (5★ Pyro · Catalisador) atua como sub-dps fora de campo em composições de Mondstadt, combinando aplicação Pyro com escalonamento de +28,8% ATQ.",
    "about": "A \"Bruxa\" Silenciosa, O \"Anjo\" Sem Voz",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Nicole na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Allegoria",
        "text": "Ataque Normal Proclama o decreto na língua primordial, realizando até 3 golpes que causam Dano Pyro. Ataque Carregado Consome uma certa quantidade de Stamina para infligir Dano Pyro em uma AdE após um curto período de canalização. Ataque Imersivo Mergulha em..."
      },
      {
        "kind": "skill",
        "name": "Revelação: Luz Não Criada",
        "text": "Recria um vislumbre passageiro de uma era longínqua quando a autoridade dos céus ainda podia ser invocada, concedendo para todos os personagens próximos o efeito {LINKN11310001}Graça de Kenosis{/LINK}{LINKN11310002}{/LINK}, aumentando o ATQ desses..."
      },
      {
        "kind": "burst",
        "name": "Revelação: Caminho da Jornada Celestial",
        "text": "Tece o caminho do destino ancorado com fios dourados de luz, causando Dano Pyro em AdE, e troca para o modo Contemplação Silenciosa. Quando Nicole está nesse modo e quando um ataque do personagem ativo atinge um inimigo, invoca uma Projeção Arcana que realiza..."
      },
      {
        "kind": "a1",
        "name": "Methexis",
        "text": "Nos 20s após lançar a Habilidade Elemental {LINKS11312}Revelação: Luz Não Criada{/LINK}, Nicole continuará aplicando \"Observação\" nos outros personagens da equipe que estiverem atualmente em campo. Quando um personagem sob efeito de Observação permanecer em..."
      },
      {
        "kind": "a4",
        "name": "Philokalia",
        "text": "Depois que o personagem ativo próximo atingir o inimigo com Dano Elemental, a {LINKN11310001}Graça de Kenosis{/LINK} de Nicole será elevada para {LINKN11310002}Orientação de Theosis{/LINK} por 8s."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Nicole para aplicar Pyro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Revelação: Caminho da Jornada Celestial após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Pyro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · \"Não Tema, Criança Amada\"",
        "Quando seu personagem atinge o inimigo com um ataque, invoca uma Projeção Arcana: Unidade especial adicional que realiza um Ataque Coordenado contra o inimigo, e que causa Dano Elemental em AdE contra o inimigo de..."
      ],
      [
        "C2 · \"Lhe Guiarei e Mostrarei o Caminho a Trilhar\"",
        "O efeito da Habilidade Elemental {LINKS11312}Revelação: Luz Não Criada{/LINK} é fortalecido: {LINKN11310001}Graça de Kenosis{/LINK} obtém um aumento adicional de 300 de ATQ (não é contabilizado para o limite de bônus de..."
      ],
      [
        "C3 · \"Uma Lanterna ao Lado, Uma Luz a Mostrar o Caminho\"",
        "Aumenta o nível da Habilidade Elemental {LINKS11312}Revelação: Luz Não Criada{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · \"Seja a Esquerda ou Direita, Não Importa para Onde se Vire\"",
        "Quando um personagem próximo que possui {LINKN11310001}Graça de Kenosis{/LINK} é elevado para {LINKN11310002}Orientação de Theosis{/LINK}, Nicole concede o efeito \"Bênção do Guia\" para ele por 20s. Cada personagem pode..."
      ],
      [
        "C5 · \"Você Ouvirá Minha Voz ao Seu Lado\"",
        "Aumenta o nível de {LINKS11315}Revelação: Caminho da Jornada Celestial{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · \"Este é o Caminho, Percorra-o Imediatamente\"",
        "Quando {LINKN11310001}Graça de Kenosis{/LINK} que Nicole possui for elevada para {LINKN11310002}Orientação de Theosis{/LINK}, todos os personagens próximos que possuem Graça de Kenosis serão elevados para Orientação de..."
      ]
    ],
    "strengths": [
      "Aplicação Pyro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "bennett",
        "why": "Fornece +1.000+ ATQ Plano, cura e Ressonância Pyro (+25% ATQ)."
      },
      {
        "slug": "citlali",
        "why": "Habilita Fusão com escudo e redução de Resistência Pyro."
      }
    ]
  },
  {
    "slug": "prune",
    "name": "Prune",
    "epithet": "Sonhos Infantis Queridos",
    "rarity": 4,
    "element": "Anemo",
    "weapon": "Catalisador",
    "role": "Sub-DPS Fora de Campo",
    "region": "Mondstadt",
    "constellationName": "Turris Venefica",
    "stats": {
      "hp": 9679,
      "atk": 221,
      "def": 580,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Prune (4★ Anemo · Catalisador) atua como sub-dps fora de campo em composições de Mondstadt, combinando aplicação Anemo com escalonamento de +24,0% ATQ.",
    "about": "Uma pequena \"Caçadora de Bruxas\" que se aventurou desde Nod-Krai com o único intuito de perseguir uma bruxa, que, segundo ela, cometeu todos os pecados imagináveis — incluindo o de perturbar criancinhas inocentes!",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Prune na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Cabum! Martelo Destruidor de Magia!",
        "text": "Ataque Normal Realiza até 3 ataques com o Martelo do Juramento Livrador, infligindo Dano Anemo. Ataque Carregado Consome uma certa quantidade de Stamina para martelar para cima, causando Dano Anemo contra os inimigos em frente. Ataque Imersivo Convocando os..."
      },
      {
        "kind": "skill",
        "name": "Ding-ding! Tilintar Caçador de Magia!",
        "text": "Lance o poder do vento para derrotar as bruxas maléficas e salvar Descartes! Prune usa o Martelo do Juramento Livrador para golpear o Sino Chama-Bruxa, causando Dano Anemo. Se esse ataque de Prune causar uma reação de Redemoinho ou Redemoinho Estelar no..."
      },
      {
        "kind": "burst",
        "name": "O Sino Toca! A Caçada Chegou!",
        "text": "Prune balança o Sino Chama-Bruxa, causando Dano Anemo contra os inimigos próximos. Em seguida, o Sino Chama-Bruxa entra no Modo Caçador. Sino Chama-Bruxa: Modo Caçador Nesse modo, o Sino Chama-Bruxa segue o personagem ativo, e periodicamente ataca os inimigos..."
      },
      {
        "kind": "a1",
        "name": "Veredito e Punição",
        "text": "Quando causar Dano contra o inimigo no Modo Caçador do Sino Chama-Bruxa do Supremo {LINKS11325}O Sino Toca! A Caçada Chegou!{/LINK}, se esse Dano desencadear Redemoinho ou Redemoinho Estelar, invoca um {LINKN11320001}Martelo do Juramento Livrador{/LINK} que..."
      },
      {
        "kind": "a4",
        "name": "Badalar Síncrono",
        "text": "Após Prune atingir um inimigo com {LINKN11320001}Martelo do Juramento Livrador{/LINK} que passou por Conversão Elemental, os outros membros próximos da equipe obtêm o efeito Dança dos Sinos por 5s: quando o Ataque Normal, Carregado, Imersivo, Habilidade..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Prune para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure O Sino Toca! A Caçada Chegou! após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · A Jornada Inicia no Juramento do Resgate",
        "Depois que o ataque de {LINKN11320001}Martelo do Juramento Livrador{/LINK} que passou por uma Conversão Elemental atingir um inimigo, Prune regenerará 2 de Energia Elemental. Esse efeito pode ser desencadeado uma vez a..."
      ],
      [
        "C2 · Úteis para Limpar Bagagem, os Poderes Elementais São",
        "Quando o Sino Chama-Bruxa do Supremo {LINKS11325}O Sino Toca! A Caçada Chegou!{/LINK} está no Modo Caçador, Prune obtém o efeito Caça às Bruxas: aumenta seu ATQ em 10%. Quando o Sino Chama-Bruxa e o..."
      ],
      [
        "C3 · A Caravana Cruza a Passagem da Montanha, a Paisagem Sempre Transitória",
        "Aumenta o nível do {LINKS11325}O Sino Toca! A Caçada Chegou!{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Olhando por trás do Vento, a Sombra Incompleta",
        "Quando o {LINKN11320001}Martelo do Juramento Livrador{/LINK} que passou por Conversão Elemental atinge um inimigo, ricocheteará em um inimigo próximo, causando 80% do ATQ como Dano do Tipo Elemental correspondente."
      ],
      [
        "C5 · 100 Derrotas para Amanhã uma Vitória",
        "Aumenta o nível da {LINKS11322}Ding-ding! Tilintar Caçador de Magia!{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Essa é a História! Conte-a para seus Amigos!",
        "Estende a duração do Modo Caçador do Sino Chama-Bruxa do Supremo {LINKS11325}O Sino Toca! A Caçada Chegou!{/LINK} em 4s. Além disso, quando o personagem da equipe está sob o efeito Dança dos Sinos e causa qualquer..."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "sandrone",
    "name": "Sandrone",
    "epithet": "Análise Espelhada",
    "rarity": 5,
    "element": "Cryo",
    "weapon": "Espadão",
    "role": "DPS em Campo",
    "region": "Snezhnaya",
    "constellationName": "Narcissorolegium",
    "stats": {
      "hp": 13226,
      "atk": 342,
      "def": 752,
      "ascension": "+19,2% Taxa Crítica"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Sandrone (5★ Cryo · Espadão) atua como dps em campo em composições de Snezhnaya, combinando aplicação Cryo com escalonamento de +19,2% Taxa Crítica.",
    "about": "A sétima dos Mensageiros Fatui, \"Marionette\". Uma estudiosa que analisa os fenômenos do mundo através da matemática e das ciências, e uma dama elegante que nunca falta a uma festa do chá.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Sandrone na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Fórmula Matemática: Prova Evidente",
        "text": "Ataque Normal Gera fios que controlam sua arma usando fórmulas, realizando até 3 golpes consecutivos. Ataque Carregado Invoca Facilitatrice Automatisee Generaliste Interactive et Omnitache, mais conhecida como Fagio, e troca para o modo..."
      },
      {
        "kind": "skill",
        "name": "Fórmula Matemática: Análise Abrangente",
        "text": "Defendendo a perfeição de uma dama, sobe na Máquina Flutuante Tática de Assalto da Festa do Chá e flutua em frente continuamente por 6s. Nesse período, Sandrone pode controlar a direção que flutua e, ao pressionar para correr, consome 10 de Stamina para..."
      },
      {
        "kind": "burst",
        "name": "Fórmula Matemática: Prova Lógica Completa",
        "text": "Com a etiqueta de uma refinada dama, invoca um grande número de Canhões Ressonantes Prismáticos para dispararem bombas em frente, para em seguida disparar o Raio de Luz Energético Frio contra os oponentes, causando Dano Cryo em uma AdE. {LINKN11500004}Brilho..."
      },
      {
        "kind": "a1",
        "name": "Calculadora Antiga",
        "text": "{LINKN11500004}Brilho Reluzente: Brilho Estelar{/LINK}: ao lançar a Habilidade Elemental {LINKS11332}Fórmula Matemática: Análise Abrangente{/LINK}, se {LINKN11330002}Capacidade da Resolução{/LINK} de Fagio ultrapassar 50 pontos, o segundo Projétil Cristalino..."
      },
      {
        "kind": "a4",
        "name": "Normas de Etiqueta de uma Dama",
        "text": "Aumenta a Proficiência Elemental com base no ATQ de Sandrone: cada 100 de ATQ aumenta 8 de Proficiência Elemental. É possível aumentar até 160 dessa forma."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Sandrone para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Fórmula Matemática: Prova Lógica Completa após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Mil Sóis Ardentes",
        "best": true,
        "why": "Maior ATQ Base do jogo (741) com Taxa Crítica, ATQ% e Dano Crítico."
      },
      {
        "name": "Veredito",
        "why": "674 de ATQ Base, +22,1% Taxa Crítica e +20% ATQ passivo universal."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Manhã Após o Crepúsculo Dourado",
        "Quando está no modo {LINKN11330001}Resolução{/LINK}, aumenta a Redução de Velocidade de {LINKN11330002}Capacidade da Resolução{/LINK} de Fagio em 50%, e aumenta o Dano de Brilho Estelar causado por todos os membros da..."
      ],
      [
        "C2 · Herdeira que Contemplou o Espelho",
        "Brilho Reluzente: Brilho Estelar: aumenta o Dano CRIT causado pelo Raio Congelante disparado pelo Ataque Carregado em 40%, e cada vez que disparar um Raio Congelante, aumenta o Dano CRIT de todos os Raios Congelantes..."
      ],
      [
        "C3 · Recusa do Despertar do Crepúsculo, Inveja da Lua Nascente",
        "Aumenta o nível do {LINKS11331}Fórmula Matemática: Prova Evidente{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Verdade do Mundo Jaz no Conhecimento",
        "Quando o Dano de Supercondutor Estelar/Redemoinho Estelar de Sandrone atingir um inimigo, invoca um Canhão Ressonante Prismático adicional para realizar um Ataque Coordenado que causa 125%/187.5% do ATQ de Sandrone como..."
      ],
      [
        "C5 · De Tudo Ela Não Participa",
        "Aumenta o nível do {LINKS11335}Fórmula Matemática: Prova Lógica Completa{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Narciso Desperto, Seus Olhos na Alvorada",
        "No modo {LINKN11330001}Resolução{/LINK}, o terceiro Raio Congelante disparado de Fagio será convertido para um Raio Congelante Conjunto de disparo contínuo mais perigoso, que com base no Raio Congelante disparado em..."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +19,2% Taxa Crítica e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  },
  {
    "slug": "mitya",
    "name": "Mitya",
    "epithet": "Regras Postas de Lado",
    "rarity": 5,
    "element": "Electro",
    "weapon": "Catalisador",
    "role": "DPS em Campo",
    "region": "Snezhnaya",
    "constellationName": "Nodus Gordianus",
    "stats": {
      "hp": 11634,
      "atk": 263,
      "def": 792,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Electro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Mitya (5★ Electro · Catalisador) atua como dps em campo em composições de Snezhnaya, combinando aplicação Electro com escalonamento de +38,4% Dano Crítico.",
    "about": "Um especialista energético, especialmente engenhoso e mestre da bela arte da \"evasão planejada\".",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Mitya na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Reação em Cadeia",
        "text": "Ataque Normal Realiza até 3 golpes consecutivos, causando Dano Electro. Ataque Carregado Consome uma certa quantidade de Stamina e, após uma breve canalização, causa Dano Electro em AdE numa área em frente. Se houver um {LINKN11360002}Núcleo Detector:..."
      },
      {
        "kind": "skill",
        "name": "Lógica: Detecção de Variáveis",
        "text": "Usando um equivalente teórico relativamente seguro, realiza um experimento teórico relativamente seguro para causar Dano Electro em AdE, criando um {LINKN11360002}Núcleo Detector{/LINK} de formas diferentes se pressionar ou manter pressionado. Ao pressionar..."
      },
      {
        "kind": "burst",
        "name": "Análise: Princípio da Alternância",
        "text": "Que os elementos sejam como uma explosão de inspiração! Causa Dano Electro em AdE e cria 3 {LINKN11360001}Sinalizadores Alternados{/LINK}."
      },
      {
        "kind": "a1",
        "name": "Teste Básico de Estresse",
        "text": "O {LINKN11360002}Núcleo Detector{/LINK} criado pela Habilidade Elemental Lógica: Detecção de Variáveis é fortalecido. Se o Núcleo Detector criado for: · Estável: cada {LINKN11360001}Sinalizador Alternado{/LINK} carregado aumenta a Proficiência Elemental de..."
      },
      {
        "kind": "a4",
        "name": "Reagente Ultraexplosivo",
        "text": "Aumenta a duração do {LINKN11360001}Sinalizador Alternado{/LINK} para 10s. Além disso, nos 15s após criar um Sinalizador Alternado, aumenta a Taxa CRIT de Mitya em 5%. Esse efeito pode ser acumulado até 4 vezes."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Mitya para aplicar Electro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Análise: Princípio da Alternância após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Electro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Observador do Ausente",
        "Aumenta o máximo de {LINKN11360001}Sinalizadores Alternados{/LINK} carregáveis para 5. Ao lançar a Habilidade Elemental Lógica: Detecção de Variáveis, cria um Sinalizador Alternado adicional. Enquanto existir um..."
      ],
      [
        "C2 · Matéria Silenciosa Inerte",
        "Quando houver um {LINKN11360002}Núcleo Detector{/LINK}, reduz a RES Cryo e RES Electro de todos os inimigos dentro do Campo da Estrela Polar em 20%. Além disso, se o Núcleo Detector for: · Estável: aumenta a..."
      ],
      [
        "C3 · Cordas e Nós de Topologia Invariável",
        "Aumenta o nível da Habilidade Elemental{LINKS11362}Lógica: Detecção de Variáveis{/LINK} em 3. Nível máximo de elevação é 15."
      ],
      [
        "C4 · Isótopos de Decadência",
        "Quando houver um {LINKN11360002}Núcleo Detector{/LINK} criado por Mitya ativo, a cada 5 {LINKN11360001}Sinalizadores Alternados{/LINK} consumidos, o Núcleo Detector causará 300% da Proficiência Elemental de Mitya como..."
      ],
      [
        "C5 · Lei Periódica da Ordem Universal",
        "Aumenta o nível do Ataque Normal{LINKS11361}Reação em Cadeia{/LINK} em 3. Nível máximo de elevação é 15."
      ],
      [
        "C6 · Transição Elemental nos Portões da Razão",
        "{LINKN11360002}Núcleo Detector{/LINK} é fortalecido. Se o Núcleo Detector criado for: · Estável: aumenta o Dano original do Núcleo Detector em 115%. · Sobrecarregado: ao consumir {LINKN11360001}Sinalizadores..."
      ]
    ],
    "strengths": [
      "Aplicação Electro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "fischl",
        "why": "Bateria Electro fora de campo com altíssimo dano contínuo."
      },
      {
        "slug": "nahida",
        "why": "Mantém aura Dendro para reações constantes de Intensificar."
      }
    ]
  },
  {
    "slug": "valeriy",
    "name": "Valeriy",
    "epithet": "Bastião Fulminante",
    "rarity": 4,
    "element": "Electro",
    "weapon": "Espada",
    "role": "Sub-DPS Fora de Campo",
    "region": "Snezhnaya",
    "constellationName": "Ursus Magnus",
    "stats": {
      "hp": 10005,
      "atk": 255,
      "def": 703,
      "ascension": "+24,0% ATQ"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Bônus de Dano Electro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Valeriy (4★ Electro · Espada) atua como sub-dps fora de campo em composições de Snezhnaya, combinando aplicação Electro com escalonamento de +24,0% ATQ.",
    "about": "Comandante do Batalhão de Missões Especiais. Um soldado habilidoso em proteger pessoas importantes e manter operações em progresso.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Valeriy na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Táticas Druzhina: Ofensiva de Escudo e Espada",
        "text": "Ataque Normal Realiza até 3 golpes consecutivos. Ataque Carregado Consome uma certa quantidade de Stamina para saltar em frente, golpeando o chão e causando Dano Físico contra os inimigos próximos. Quando Valeriy possuir pelo menos 40 de..."
      },
      {
        "kind": "skill",
        "name": "Defesa de Ofensiva: Ataque Relâmpago da Fortaleza",
        "text": "Ergue o escudo e avança em frente, causando Dano Electro em AdE, obtendo 40 de {LINKN11370003}Energia de Choque{/LINK} e criando seu Escudo Eletrificado. A absorção de Dano do Escudo Eletrificado é baseada no ATQ de Valeriy e possui 250% de eficácia contra..."
      },
      {
        "kind": "burst",
        "name": "Ponto de Fogo: Invasão Relâmpago",
        "text": "Causa Dano Electro em AdE contra os inimigos próximos, e dispara para o alto o Projétil Pesado Relampejante. O Projétil Pesado Relampejante se separará em vários projéteis que cairão para o chão, causando Dano Electro em AdE."
      },
      {
        "kind": "a1",
        "name": "Na Companhia de Balas",
        "text": "Na duração dos Projéteis Pesados Relampejantes que caem do Supremo {LINKS30605}Ponto de Fogo: Invasão Relâmpago{/LINK}, quando o ataque dos outros personagens ativos Electro atingirem um inimigo, Valeriy obtém 5 de {LINKN11370003}Energia de Choque{/LINK}. É..."
      },
      {
        "kind": "a4",
        "name": "Investida na Lacuna da Defesa",
        "text": "{LINKN11370002}Ordem de Ataque{/LINK} é fortalecida: baseado no consumo de {LINKN11370003}Energia de Choque{/LINK} ao lançar o Ataque Carregado Especial {LINKN11370001}Disparo de Morteiro: Bombardeio de Curta Distância{/LINK}, aumenta o Bônus de Dano de Ordem..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Valeriy para aplicar Electro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Ponto de Fogo: Invasão Relâmpago após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Electro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Selo da Insulação",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Trupe Dourada",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Cadência do Fogo Supressor",
        "Depois de realizar o Ataque Carregado especial {LINKN11370001}Disparo de Morteiro: Bombardeio de Curta Distância{/LINK}, regenera 6 de Energia Elemental para Valeriy. Regenera mais 1.5 de Energia Elemental para cada 10..."
      ],
      [
        "C2 · Formação Acompanhante",
        "Nos 18s após lançar a Habilidade Elemental Defesa de Ofensiva: Ataque Relâmpago da Fortaleza, aumenta a Proficiência Elemental de todos os membros próximos da equipe em 100. Além disso, se estiver sob a proteção do..."
      ],
      [
        "C3 · Cautela de Combate Corpo-a-Corpo",
        "Aumenta o nível do Ataque Normal {LINKS30601}Táticas Druzhina: Ofensiva de Escudo e Espada{/LINK} em 3. Nível máximo de elevação é 15."
      ],
      [
        "C4 · Resistência Destemida",
        "Aumenta o máximo de {LINKN11370003}Energia de Choque{/LINK} em 30, e aumenta a chance de obter em 30%. Além disso, fortalece o efeito do Talento de Ascensão {LINKP1372101}Na Companhia de Balas{/LINK}: é possível obter..."
      ],
      [
        "C5 · Determinação Destruidora",
        "Aumenta o nível da Habilidade Elemental {LINKS30602}Defesa de Ofensiva: Ataque Relâmpago da Fortaleza{/LINK} em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Poder da Operação de Infiltração",
        "OProjétil Pesado Relampejante do Ataque Carregado especial {LINKN11370001}Disparo de Morteiro: Bombardeio de Curta Distância{/LINK} e do Supremo {LINKS30605}Ponto de Fogo: Invasão Relâmpago{/LINK} é fortalecido: aumenta..."
      ]
    ],
    "strengths": [
      "Aplicação Electro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +24,0% ATQ e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "fischl",
        "why": "Bateria Electro fora de campo com altíssimo dano contínuo."
      },
      {
        "slug": "nahida",
        "why": "Mantém aura Dendro para reações constantes de Intensificar."
      }
    ]
  },
  {
    "slug": "vodyanitsa",
    "name": "Vodyanitsa",
    "epithet": "Canção de Sereia que Perdura",
    "rarity": 5,
    "element": "Hydro",
    "weapon": "Catalisador",
    "role": "Suporte / Buffer",
    "region": "Snezhnaya",
    "constellationName": "Piscicula Aurea",
    "stats": {
      "hp": 14818,
      "atk": 108,
      "def": 484,
      "ascension": "+28,8% Vida"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Hydro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Vodyanitsa (5★ Hydro · Catalisador) atua como suporte / buffer em composições de Snezhnaya, combinando aplicação Hydro com escalonamento de +28,8% Vida.",
    "about": "Prima donna da Companhia Korolevskiy e uma Sereia que deixou seu bando.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Vodyanitsa na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Ária das Águas",
        "text": "Ataque Normal Canta uma canção antiga das sereias, realizando até 4 ataques, infligindo Dano Hydro. Ataque Carregado Consome uma certa quantidade de Stamina para disparar uma bola d'água, infligindo Dano Hydro. Ataque Imersivo Mergulha ao chão em pleno ar,..."
      },
      {
        "kind": "skill",
        "name": "Recitativo: Alvorada Sonora",
        "text": "Revela sua verdadeira forma de Sereia, causando Dano Hydro em uma AdE e obtendo o efeito Canção de Outrora: enquanto esse efeito estiver ativo, Vodyanitsa invocará o antigo Berrante da Primavera, que periodicamente avançará com rapidez em direção a um inimigo..."
      },
      {
        "kind": "burst",
        "name": "Finalização: Afundando Contigo",
        "text": "Entoa a canção das sereias, que atrai quem a escuta para as profundezas, causando Dano Hydro em AdE. Quando estiver no estado {LINKS11402}Canção de Outrora{/LINK}, aumenta ainda mais o Dano causado."
      },
      {
        "kind": "a1",
        "name": "Último Poeta",
        "text": "Ao lançar a Habilidade Elemental Recitativo: Alvorada Sonora, faz o Vórtice do Vento Estelar ativo mudar para Vórtice Flutuante, e para personagens próximos da equipe que estejam sob a duração do efeito {LINKS11402}Canção de Outrora{/LINK}, ao desencadearem..."
      },
      {
        "kind": "a4",
        "name": "Lágrimas das Doze Cordas",
        "text": "Ao lançar a Habilidade Elemental Recitativo: Alvorada Sonora, Vodyanitsa obtém 25 acúmulos de {LINKN11400001}Primeira Cantora{/LINK} e 10 acúmulos de {LINKN11400002}Concerto{/LINK}. Esses efeitos duram 30s cada, e são redefinidos ao lançar a Habilidade..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Vodyanitsa para aplicar Hydro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Finalização: Afundando Contigo após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Hydro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Sinfonia dos Indolentes",
        "best": true,
        "why": "+55,1% Dano Crítico com picos massivos de ATQ%, Dano% ou PE."
      },
      {
        "name": "Protótipo Âmbar",
        "why": "Forjável gratuita com Vida%, cura em área e +18 de Energia por Supremo."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Águas Esplendorosas",
        "Sempre que Vodyanitsa aciona o efeito de cura de {LINKS11402}Canção de Outrora{/LINK}, o ATQ de todos os membros da equipe próximos também é aumentado em 0.8% da Vida Máx. dela por 5s."
      ],
      [
        "C2 · Ecos Perfuradores da Neve",
        "Quando atacar o inimigo com Berrante da Primavera da Habilidade Elemental Recitativo: Alvorada Sonora, Vodyanitsa obtém o efeito \"Notas da Escuridão e Claridade\", aumentando o Dano CRIT Hydro e Cryo em 50% para o..."
      ],
      [
        "C3 · Canção de uma Manhã Primaveril",
        "Aumenta o nível da Habilidade Elemental {LINKS11402}Recitativo: Alvorada Sonora{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Voz Melancólica Sobre Águas Serenas",
        "Quando Vodyanitsa aciona o efeito de cura de {LINKS11402}Canção de Outrora{/LINK}, ela também aciona vários outros efeitos dependendo do nível de Vida do personagem sendo curado. · Se a Vida do personagem for inferior a..."
      ],
      [
        "C5 · Juntos Mergulhamos nas Profundezas",
        "Aumenta o nível do Supremo {LINKS11405}Finalização: Afundando Contigo{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Canção Eterna do Júbilo",
        "O efeito da Constelação Ecos Perfuradores da Neve é fortalecido: Notas da Escuridão e Claridade agora afeta todos os membros próximos da equipe. Além disso, na duração do efeito {LINKS11402}Canção de Outrora{/LINK},..."
      ]
    ],
    "strengths": [
      "Aplicação Hydro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +28,8% Vida e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Amplifica todo o dano da equipe em até +75% e ativa Ressonância Hydro."
      },
      {
        "slug": "kazuha",
        "why": "Agrupa inimigos e corta -40% RES Hydro com Sombra Verde."
      }
    ]
  },
  {
    "slug": "vesna",
    "name": "Vesna",
    "epithet": "Lâmina do Banquete de Neve",
    "rarity": 5,
    "element": "Anemo",
    "weapon": "Espada",
    "role": "DPS em Campo",
    "region": "Snezhnaya",
    "constellationName": "Amentum Vernum",
    "stats": {
      "hp": 13262,
      "atk": 354,
      "def": 730,
      "ascension": "+19,2% Taxa Crítica"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Anemo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Vesna (5★ Anemo · Espada) atua como dps em campo em composições de Snezhnaya, combinando aplicação Anemo com escalonamento de +19,2% Taxa Crítica.",
    "about": "Comandante dos Druzhnas e lâmina da Tsaritsa.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Vesna na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Dança da Lâmina dos Vilas",
        "text": "Ataque Normal Realiza até 6 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para atacar os inimigos em frente. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo do caminho e infligindo Dano..."
      },
      {
        "kind": "skill",
        "name": "Livro de Estratégias: Caminho da Vitória",
        "text": "Invoca a lendária Espada Espiritual dos Vilas, causando Dano Anemo em AdE, trocando para o modo {LINKN11430001}Pronto para a Ação{/LINK} e obtendo dois acúmulos de {LINKN11430002}Espírito da Espada{/LINK}. Pronto para a Ação Quando Vesna realizar um Ataque..."
      },
      {
        "kind": "burst",
        "name": "",
        "text": "Talento principal de Vesna."
      },
      {
        "kind": "a1",
        "name": "Etiqueta: Formação da Primavera",
        "text": "Depois que Vesna lançar sua Habilidade Elemental especial {LINKN11430003}Espada do Vento{/LINK} ou o Supremo {LINKS11435}Etiqueta Refinada: Pela Vossa Majestade, a Tsaritsa{/LINK}, obtém 1 acúmulo de Solenidade por 20s. Máximo de 6 acúmulos. A duração de cada..."
      },
      {
        "kind": "a4",
        "name": "Cânone da Razão: Vento Invernal",
        "text": "Brilho Reluzente: Redemoinho Estelar: de acordo com o Tipo Elemental dos personagens da equipe, Vesna obtém efeitos correspondentes. Quando a equipe: · Para cada personagem Cryo ou Anemo: aumenta o ATQ de Vesna em 6%. · Para cada personagem de Tipo Elemental..."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Vesna para aplicar Anemo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure  após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Anemo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Sombra Verde",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Antigo Ritual Real",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Banquete da Despedida do Inverno",
        "No modo {LINKN11430001}Pronto para a Ação{/LINK}, Vesna pode lançar a {LINKN11430003}Espada do Vento{/LINK} de maior nível até 4 vezes ao invés de 3, e cada vez que entrar no modo Pronto para a Ação, a primeira Espada..."
      ],
      [
        "C2 · A Sagração da Primavera",
        "O Talento de Ascensão {LINKP1432101}Etiqueta: Formação da Primavera{/LINK} é fortalecido: quando Vesna entrar no modo {LINKN11430001}Pronto para a Ação{/LINK}, obtém o máximo de Solenidade. Ao possuir o máximo de..."
      ],
      [
        "C3 · Última Oferenda do Inverno",
        "Aumenta o nível da Habilidade Elemental {LINKS11432}Livro de Estratégias: Caminho da Vitória{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Glória aos Antepassados",
        "Fortalece o Talento de Ascensão {LINKP1432201}Cânone da Razão: Vento Invernal{/LINK}: o efeito de aumento de ATQ e aumento de Proficiência Elemental é triplicado do valor original."
      ],
      [
        "C5 · Avanço do Nobre",
        "Aumenta o nível do Supremo {LINKS11435}Etiqueta Refinada: Pela Vossa Majestade, a Tsaritsa{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Paixão Inabalável",
        "Nos 5s após lançar a {LINKN11430003}Espada do Vento{/LINK} de maior área, Vesna pode pressionar o Ataque Normal ou a Habilidade Elemental para lançar a Espada do Vento: Transmutação secreta dos Vilas: aumenta o Dano..."
      ]
    ],
    "strengths": [
      "Aplicação Anemo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +19,2% Taxa Crítica e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "furina",
        "why": "Buff universal de +75% Dano que multiplica tanto o DPS quanto Redemoinho."
      },
      {
        "slug": "bennett",
        "why": "Soma ATQ massivo e cura para composições de troca rápida."
      }
    ]
  },
  {
    "slug": "alyosha",
    "name": "Alyosha",
    "epithet": "Lupino de Passos Ligeiros",
    "rarity": 4,
    "element": "Electro",
    "weapon": "Lança",
    "role": "Suporte / Buffer",
    "region": "Snezhnaya",
    "constellationName": "Canis Borzoides",
    "stats": {
      "hp": 11962,
      "atk": 265,
      "def": 703,
      "ascension": "+26,7% Recarga de Energia"
    },
    "energyCost": 60,
    "erTarget": "140–170% (suporte / rotação fluida)",
    "mainStats": {
      "sands": "Recarga de Energia% ou ATQ%",
      "goblet": "Vida% / ATQ% / Bônus de Dano Electro%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Alyosha (4★ Electro · Lança) atua como suporte / buffer em composições de Snezhnaya, combinando aplicação Electro com escalonamento de +26,7% Recarga de Energia.",
    "about": "Um \"caçador profissional\" que domina os campos de neve de Snezhnaya. Sob sua aparência calma, parece arder um \"ideal\" intenso e distinto.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Alyosha na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Lança de Caça",
        "text": "Ataque Normal Realiza até 4 golpes rápidos, e o último golpe atingido aplica {LINKN11480001}Selo da Caçada{/LINK} no inimigo. Ataque Carregado Consome uma certa quantidade de Stamina para avançar em frente, causando Dano aos inimigos pelo caminho. Ataque..."
      },
      {
        "kind": "skill",
        "name": "Emboscada Selvagem",
        "text": "Seguindo seu instinto de caçador, gera efeitos diferentes se Pressionar ou Manter Pressionado, e ao atingir o inimigo, aplica {LINKN11480001}Selo da Caçada{/LINK}. Pressionar Dispara em frente causando Dano Electro em AdE. Manter Pressionado Entra no modo de..."
      },
      {
        "kind": "burst",
        "name": "Perseguição Caçadora",
        "text": "Invoca seu confiável companheiro Tugarin e transforma a área em frente em Campo de Caça Eletrizante. Campo de Caça Eletrizante · Provoca os inimigos constantemente, atraindo seus ataques. · A cada 2s, causa uma instância de Dano Electro em AdE contra o..."
      },
      {
        "kind": "a1",
        "name": "Linha das Árvores Despertadas",
        "text": "Quando {LINKN11480002}Tugarin{/LINK} atacar, regenera Vida para o personagem ativo próximo em 120% do ATQ de Alyosha."
      },
      {
        "kind": "a4",
        "name": "Adeus ao Inverno e às Folhas Partidas",
        "text": "Aumenta o Dano da Habilidade Elemental e do Supremo de Alyosha com base na sua Recarga de Energia: cada 1% de Recarga de Energia aumenta o Dano em 0.35%. É possível aumentar até 70% dessa forma."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Alyosha para aplicar Electro e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Perseguição Caçadora após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Electro para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Semblante da Lua Carmesim",
        "best": true,
        "why": "674 de ATQ Base e +22,1% Taxa Crítica para carregadores de Lança."
      },
      {
        "name": "Lança de Favonius",
        "why": "Gera 3 partículas claras a cada 6 s e alivia a Recarga de todo o quarteto."
      }
    ],
    "artifactPicks": [
      {
        "name": "Antigo Ritual Real",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · Trovão do Vale Gelado",
        "Quando um personagem da equipe desencadear uma reação Electro no inimigo, regenera 15 de Energia Elemental para Alyosha. Esse efeito pode ser desencadeado uma vez a cada 18s."
      ],
      [
        "C2 · Latido Longínquo",
        "Aumenta a duração do Supremo Perseguição Caçadora em 6s. Além disso, toda vez antes de {LINKN11480002}Tugarin{/LINK} atacar o inimigo, aplicará {LINKN11480001}Selo da Caçada{/LINK} no alvo. Esse efeito não ativará os..."
      ],
      [
        "C3 · Chamado de Companheiros",
        "Aumenta o nível da Habilidade Elemental Emboscada Selvagem em 3. O nível máximo de elevação é 15."
      ],
      [
        "C4 · Botim da Caçada",
        "Quando {LINKN11480002}Tugarin{/LINK} atacar, regenera Vida para o personagem próximo com menor proporção de Vida em 60% do ATQ de Alyosha."
      ],
      [
        "C5 · Cessar do Cantarolar dos Pássaros",
        "Aumenta o nível do Supremo Perseguição Caçadora em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · Estandarte da Reconquista",
        "Ao ativar o {LINKN11480001}Selo da Caçada{/LINK}, o efeito Mira do Caçador pode ser acumulado até 2 vezes. Ao acumular 2 vezes, aumenta a Proficiência Elemental do personagem em campo em 100."
      ]
    ],
    "strengths": [
      "Aplicação Electro consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +26,7% Recarga de Energia e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "fischl",
        "why": "Bateria Electro fora de campo com altíssimo dano contínuo."
      },
      {
        "slug": "nahida",
        "why": "Mantém aura Dendro para reações constantes de Intensificar."
      }
    ]
  },
  {
    "slug": "odette",
    "name": "Odette",
    "epithet": "Graça Girante na Neve",
    "rarity": 5,
    "element": "Cryo",
    "weapon": "Espada",
    "role": "DPS em Campo",
    "region": "Snezhnaya",
    "constellationName": "Cygnus Olor",
    "stats": {
      "hp": 12981,
      "atk": 335,
      "def": 787,
      "ascension": "+38,4% Dano Crítico"
    },
    "energyCost": 60,
    "erTarget": "115–135% (com bateria da equipe)",
    "mainStats": {
      "sands": "ATQ% ou Proficiência Elemental",
      "goblet": "Bônus de Dano Cryo%",
      "circlet": "Taxa Crítica ou Dano Crítico",
      "substats": "Recarga (até meta) > Taxa/Dano Crít. > ATQ% / Proficiência"
    },
    "verdict": "Odette (5★ Cryo · Espada) atua como dps em campo em composições de Snezhnaya, combinando aplicação Cryo com escalonamento de +38,4% Dano Crítico.",
    "about": "Uma renomada bailarina de Snezhnaya, ela desabrocha em meio à paisagem congelada com uma beleza tão cortante quanto a geada.",
    "howTo": "Encaixe a Habilidade Elemental e o Supremo de Odette na janela dos buffs da equipe, mantendo a Recarga de Energia dentro da meta para fechar rotações de 18–20 s.",
    "skills": [
      {
        "kind": "normal",
        "name": "Variação do Cisne da Neve",
        "text": "Ataque Normal Realiza até 5 golpes rápidos. Ataque Carregado Consome uma certa quantidade de Stamina para brandir a espada em frente em um lampejo brilhante. Ataque Imersivo Mergulha em pleno ar para golpear o chão, causando dano aos inimigos ao longo do..."
      },
      {
        "kind": "skill",
        "name": "Dança Lenta: Transe da Noite Fantasma",
        "text": "Com passos de dança lentos e graciosos, causa Dano Cryo em AdE e invoca {LINKN11500001}Sombra Dançarina{/LINK} ao seu lado. Se já houver uma Sombra Dançarina invocada por Odette em campo, invoca novamente e redefine sua duração. Sombra Dançarina Alterna entre..."
      },
      {
        "kind": "burst",
        "name": "Dança Rápida: Sonho de Penas Escuras",
        "text": "Com passos rápidos de dança, causa várias instâncias de Dano Cryo em AdE, invoca {LINKN11500001}Sombra Dançarina{/LINK} e obtém Sonho do Cisne da Neve: aumenta o Dano de Brilho Estelar de Odette. Além disso, nos 6s após lançar o Supremo Dança Rápida: Sonho de..."
      },
      {
        "kind": "a1",
        "name": "Primavera do Escolhido",
        "text": "Quando Odette invocar {LINKN11500001}Sombra Dançarina{/LINK}, obtém 4 acúmulos de {LINKN11500003}Esplendor Maravilhoso{/LINK}."
      },
      {
        "kind": "a4",
        "name": "Elegia da Sinceridade Escarlate",
        "text": "Com base no ATQ de Odette que ultrapassar 1.000, cada 100 de ATQ fazem o Dano de Brilho Estelar de Odette causar mais 1.5% de Dano adicional original. É possível causar até 30% de Dano adicional original dessa forma."
      }
    ],
    "rotation": [
      [
        "1. Abertura / Habilidade",
        "Use a Habilidade Elemental de Odette para aplicar Cryo e gerar partículas elementais."
      ],
      [
        "2. Supremo na Janela de Buffs",
        "Conjure Dança Rápida: Sonho de Penas Escuras após os suportes aplicarem redução de Resistência e bônus de equipe."
      ],
      [
        "3. Reações e Troca",
        "Aproveite a presença de Cryo para desencadear reações com os colegas e reiniciar o ciclo."
      ]
    ],
    "weaponPicks": [
      {
        "name": "Azul Brilhante",
        "best": true,
        "why": "Entrega até +48% ATQ, +22,1% Taxa Crítica e +40% Dano Crítico."
      },
      {
        "name": "Esplendor das Águas Silenciosas",
        "why": "Altíssimo Dano Crítico (+88,2%) para DPS e Sub-DPS de Espada."
      }
    ],
    "artifactPicks": [
      {
        "name": "Caçador das Sombras",
        "best": true,
        "why": "Conjunto principal recomendado para maximizar o dano e a consistência da build."
      },
      {
        "name": "Selo da Insulação",
        "why": "Alternativa sólida para fechar Recarga de Energia e dano de Supremo."
      }
    ],
    "constellations": [
      [
        "C1 · \"Nessa Manhã sem Dança, Ela Olha para sua Sombra\"",
        "Ao lançar a Habilidade Elemental {LINKN11500002}Dança Lenta: Final da Alvorada{/LINK}, quando a valsa acabar, Odette causa uma instância adicional de Dano Cryo em AdE contra os inimigos próximos. Esse Dano é..."
      ],
      [
        "C2 · \"Devo Ver o Sonho do Cisne da Neve, Pensou Ela\"",
        "O Talento de Ascensão \"Primavera do Escolhido\" é fortalecido: cada acúmulo de {LINKN11500003}Esplendor Maravilhoso{/LINK} aumenta o ATQ do personagem em 7%. Além disso, quando {LINKN11500001}Sombra Dançarina{/LINK} está..."
      ],
      [
        "C3 · \"Preciso Seguir o Vento Uivante e Continuar Avançando por Conta Própria\"",
        "Aumenta o nível da Habilidade Elemental {LINKS11502}Dança Lenta: Transe da Noite Fantasma{/LINK} em 3 níveis. O nível máximo de elevação é 15."
      ],
      [
        "C4 · \"Para Cima, Enquanto Caio no Céu Enevoado e Ardente\"",
        "O Supremo Dança Rápida: Sonho de Penas Escuras é fortalecido: quando Odette obter Sonho do Cisne da Neve, aumentará o Dano de Brilho Estelar dos outros personagens próximos. O aumento é de 50% do efeito Sonho do Cisne..."
      ],
      [
        "C5 · \"Veja, Me Despedi do Sofrimento Terreno\"",
        "Aumenta o nível de {LINKS11505}Dança Rápida: Sonho de Penas Escuras{/LINK} em 3. O nível máximo de elevação é 15."
      ],
      [
        "C6 · \"Estenda sua Mão para Tocar o Céu\"",
        "O Talento de Ascensão \"Primavera do Escolhido\" é fortalecido: quando Odette conceder {LINKN11500003}Esplendor Maravilhoso{/LINK} para todos os membros da equipe próximos, seu Esplendor Maravilhoso não será reduzido...."
      ]
    ],
    "strengths": [
      "Aplicação Cryo consistente com boa sinergia em times de reação.",
      "Escalabilidade clara com +38,4% Dano Crítico e opções acessíveis de armas 4★."
    ],
    "weaknesses": [
      "Exige atenção à Recarga de Energia caso jogue como único representante do elemento."
    ],
    "partners": [
      {
        "slug": "escoffier",
        "why": "Reduz -55% RES Cryo/Hydro e cura o quarteto em área."
      },
      {
        "slug": "furina",
        "why": "Entrega +75% de Bônus de Dano e aplicação Hydro constante."
      }
    ]
  }
]
