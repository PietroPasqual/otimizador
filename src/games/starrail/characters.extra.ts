import type { HsrCharacter } from './characters'

// Fichas geradas com dados oficiais PT-BR (StarRailRes)
export const EXTRA_CHARACTERS: HsrCharacter[] = [
  {
    "slug": "march-7th",
    "name": "7 de Março · Preservação",
    "epithet": "Caminho da Preservação",
    "rarity": 4,
    "element": "Gelo",
    "path": "Preservação",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1058,
      "atk": 511,
      "def": 573,
      "spd": 101
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Bônus de Cura% / DEF% / PV%",
      "feet": "Velocidade (134–160+)",
      "sphere": "Vida% ou DEF%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "7 de Março · Preservação (4★ Gelo · Preservação) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "7 de Março · Preservação segue o Caminho da Preservação com elemento Gelo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha 7 de Março · Preservação na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Flecha Glacial",
        "text": "Causa Dano de Gelo leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "O Poder da Fofura",
        "text": "Aplica um Escudo em um único aliado."
      },
      {
        "kind": "ultimate",
        "name": "Cascata Glacial",
        "text": "Causa Dano de Gelo a todos os inimigos, com uma chance de aplicar o efeito de Congelamento a eles."
      },
      {
        "kind": "talent",
        "name": "Poder Feminino",
        "text": "Depois que um aliado com Escudo é atacado por um inimigo, 7 de Março realiza imediatamente um Contra-Ataque contra o atacante, causando Dano de Gelo leve."
      },
      {
        "kind": "technique",
        "name": "Beleza Glacial",
        "text": "Ataca o inimigo. Depois de entrar em batalha, existe uma alta chance de infligir Congelamento em um inimigo aleatório."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Beleza Glacial antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use O Poder da Fofura conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Cascata Glacial na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Tendência do Mercado Universal",
        "best": true,
        "why": "+32% DEF e aplica Queimadura ao ser atingido."
      },
      {
        "name": "Destino Inerentemente Injusto",
        "why": "+40% DEF, +40% Dano Crítico e aplica Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · Memória de Você",
        "Sempre que a Perícia Suprema de 7 de Março Congelar um alvo, ela regenera 6 de Energia."
      ],
      [
        "E2 · Memória de Ser",
        "Ao entrar na batalha, concede um Escudo igual a 24% da DEF de 7 de Março + 320 ao aliado com a menor porcentagem de PV, durando por 3 rodada(s)."
      ],
      [
        "E3 · Memória de Tudo",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Nunca se Renda de Novo",
        "O efeito de Contra-Ataque do Talento pode ser ativado mais 1 vez em cada rodada. O Dano causado por Contra-Ataques aumenta em 30% da DEF de 7 de Março."
      ],
      [
        "E5 · Nunca se Esqueça de Novo",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · É Sempre Assim...",
        "Aliados sob a proteção do Escudo concedido pela Perícia restauram PV equivalentes a 4% de seus PV máximos + 106 no início de cada rodada."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Preservação com cobertura elemental Gelo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "dan-heng",
    "name": "Dan Heng",
    "epithet": "Caminho da Caça",
    "rarity": 4,
    "element": "Vento",
    "path": "Caça",
    "archetype": "Ataque Extra (FuA)",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 882,
      "atk": 546,
      "def": 396,
      "spd": 110
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Vento% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Dan Heng (4★ Vento · Caça) desempenha papel de Ataque Extra (FuA) com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Dan Heng segue o Caminho da Caça com elemento Vento, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Dan Heng na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Arte de Lanceiro das Nuvens: Ventos do Norte",
        "text": "Causa Dano de Vento leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Arte de Lanceiro das Nuvens: Enxurrada",
        "text": "Causa Dano de Vento a um único inimigo. Ao realizar um Acerto CRIT, há altas chances de causar Lentidão no inimigo."
      },
      {
        "kind": "ultimate",
        "name": "Sonho Etéreo",
        "text": "Causa Dano de Vento massivo a um inimigo. Se o inimigo estiver sofrendo de Lentidão, o multiplicador de Dano causado será maior."
      },
      {
        "kind": "talent",
        "name": "Superioridade de Alcance",
        "text": "Quando esta unidade se torna o alvo de uma habilidade de um aliado, a PEN de RES a Vento do próximo ataque dessa unidade aumenta. Este efeito pode ser ativado novamente depois de 2 rodadas."
      },
      {
        "kind": "technique",
        "name": "Ponta de Lança Divisora",
        "text": "Após usar a sua Técnica, seu ATQ é aumentado no início da próxima batalha."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Ponta de Lança Divisora antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Arte de Lanceiro das Nuvens: Enxurrada conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Sonho Etéreo na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Percorrendo o Mar Estelar",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta com +16–32% Taxa Crítica e +40% ATQ."
      },
      {
        "name": "Eu Me Aventuro para Caçar",
        "why": "Assinatura 5★ com Taxa Crítica e até 54% de DEF ignorada na Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Quanto Mais Alto Você Voa, De Mais Alto Você Cai",
        "Quando o inimigo-alvo atacado tem 50% ou mais de PV, a Chance de CRIT aumenta em 12%."
      ],
      [
        "E2 · Amainar o Octeto Venenoso, Saciar o Vício das Chamas",
        "Reduz a recarga do Talento em 1 rodada."
      ],
      [
        "E3 · Visível e Despercebido",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Dragão Rugindo e Sol Crescente",
        "Quando Dan Heng usa sua Perícia Suprema para derrotar um inimigo, ele agirá novamente imediatamente."
      ],
      [
        "E5 · Uma Gota de Chuva Alimenta Uma Torrente",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · A Alma Inquieta Aguarda",
        "O estado de Lentidão ativado pela Perícia reduz a VEL do inimigo em mais 8%."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Caça com cobertura elemental Vento.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "himeko",
    "name": "Himeko",
    "epithet": "Caminho da Erudição",
    "rarity": 5,
    "element": "Fogo",
    "path": "Erudição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1047,
      "atk": 756,
      "def": 436,
      "spd": 96
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Fogo% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Himeko (5★ Fogo · Erudição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Himeko segue o Caminho da Erudição com elemento Fogo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Himeko na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Ajuste de Lâmina de Serra",
        "text": "Causa Dano de Fogo leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Detonação por Fusão",
        "text": "Causa Dano de Fogo a um único inimigo e Dano de Fogo leve a inimigos adjacentes a ele."
      },
      {
        "kind": "ultimate",
        "name": "Chama Celestial",
        "text": "Causa Dano de Fogo a todos os inimigos. Se inimigos forem derrotados, regenera Energia."
      },
      {
        "kind": "talent",
        "name": "Corrida da Vitória",
        "text": "No início da batalha ou quando uma unidade inimiga sofre a Quebra de Fraqueza, ganha Carga. Após qualquer aliado realizar um ataque, se estiver completamente Carregado, realiza um Ataque Extra e causa Dano de Fogo a todas as unidades inimigas,..."
      },
      {
        "kind": "technique",
        "name": "Combustão Incompleta",
        "text": "Cria uma dimensão especial. Depois de entrar em combate com inimigos na dimensão, existe uma alta chance de aumentar o Dano de Fogo recebido pelos inimigos."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Combustão Incompleta antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Detonação por Fusão conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Chama Celestial na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Cálculo Incessante",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +52% ATQ e +16% Velocidade em AoE."
      },
      {
        "name": "Em Direção ao Inalcançável",
        "why": "+12% Taxa Crítica, +60% Dano e +1 SP ao ativar Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Infância",
        "Após a \"Corrida da Vitória\" ser ativada, a VEL de Himeko tem um aumento de 20% por 2 rodada(s)."
      ],
      [
        "E2 · Convergência",
        "Causa 15% de Dano extra a inimigos cuja porcentagem de PV for igual ou menor que 50%."
      ],
      [
        "E3 · Equilíbrio",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Dedicação",
        "Quando a Perícia de Himeko infligir Quebra de Fraqueza em um inimigo, ela ganha 1 ponto(s) extras de Carga."
      ],
      [
        "E5 · Aspiração",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Desbravamento!",
        "A Perícia Suprema causa 2 instâncias extras de Dano de Fogo equivalentes a 40% do Dano original a um inimigo aleatório."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Erudição com cobertura elemental Fogo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "welt",
    "name": "Welt",
    "epithet": "Caminho da Inexistência",
    "rarity": 5,
    "element": "Imaginário",
    "path": "Inexistência",
    "archetype": "Debuff / Acheron",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1125,
      "atk": 620,
      "def": 509,
      "spd": 102
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Imaginário% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Welt (5★ Imaginário · Inexistência) desempenha papel de Debuff / Acheron com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Welt segue o Caminho da Inexistência com elemento Imaginário, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Welt na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Supressão Gravitacional",
        "text": "Causa Dano Imaginário leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Borda do Vazio",
        "text": "Causa Dano Imaginário leve a um único inimigo. Este ataque pode ser Rebatido 3 vezes, com chance de causar Lentidão aos inimigos atingidos."
      },
      {
        "kind": "ultimate",
        "name": "Buraco Negro Sintético",
        "text": "Causa Dano Imaginário a todos os inimigos, com altas chances de também causar Aprisionamento."
      },
      {
        "kind": "talent",
        "name": "Distorção Temporal",
        "text": "Ao golpear um inimigo com Lentidão, adicionalmente causa Dano Adicional Imaginário leve."
      },
      {
        "kind": "technique",
        "name": "Aprisionamento Gravitacional",
        "text": "Cria uma dimensão especial. Inimigos nessa dimensão têm sua VEL de Movimento reduzida. Depois de entrar em combate com inimigos na dimensão, existe uma alta chance dos inimigos sofrerem de Aprisionamento."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Aprisionamento Gravitacional antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Borda do Vazio conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Buraco Negro Sintético na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Determinação Brilha Como Gotas de Suor",
        "best": true,
        "why": "Reduz a DEF inimiga em -16% (S5) em qualquer ataque, inclusive Básico."
      },
      {
        "name": "Boa Noite e Durma Bem",
        "why": "Soma até +72% de Dano contra alvos com 3 penalidades."
      }
    ],
    "cavernPicks": [
      {
        "name": "Águia da Linha do Crepúsculo",
        "best": true,
        "why": "+25% de avanço de ação após cada Perícia Suprema."
      },
      {
        "name": "Mergulhadora Pioneira de Águas Mortas",
        "why": "Excelente conjunto ofensivo quando focado em dano crítico pessoal."
      }
    ],
    "planarPicks": [
      {
        "name": "Izumo Gensei e Reino Divino de Takama",
        "best": true,
        "why": "+12% ATQ e +12% Taxa Crítica com outro aliado da Inexistência."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "Garante ação no início do Ciclo 0 para plantar debuffs cedo."
      }
    ],
    "eidolons": [
      [
        "E1 · Legado de Honra",
        "Depois de usar sua Perícia Suprema, Welt é aprimorado. Então, a(s) próxima(s) 2 utilização(ões) de seu ATQ Básico ou Perícia irá(ão) causar 1 instância extra de Dano Adicional ao inimigo-alvo. O Dano Adicional causado..."
      ],
      [
        "E2 · Confluência Estelar",
        "Quando seu Talento é ativado, Welt regenera 3 de Energia."
      ],
      [
        "E3 · Prece da Paz",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Apelação da Justiça",
        "Ao usar a Perícia, aumenta a chance-base de reduzir a VEL do inimigo-alvo atacado em 35%."
      ],
      [
        "E5 · Poder da Bondade",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Perspectiva Brilhante",
        "Ao usar a Perícia, causa Dano 1 vez a mais a um inimigo aleatório."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Inexistência com cobertura elemental Imaginário.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "silver-wolf",
    "name": "Loba Prateada",
    "epithet": "Caminho da Inexistência",
    "rarity": 5,
    "element": "Quântico",
    "path": "Inexistência",
    "archetype": "Debuff / Acheron",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1047,
      "atk": 640,
      "def": 460,
      "spd": 107
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Quântico% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Loba Prateada (5★ Quântico · Inexistência) desempenha papel de Debuff / Acheron com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Loba Prateada segue o Caminho da Inexistência com elemento Quântico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Loba Prateada na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Aviso do Sistema",
        "text": "Causa Dano Quântico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Permitir Mudanças?",
        "text": "Existe uma chance alta de aplicar Fraquezas de Tipo adicionais a um único inimigo e causa Dano Quântico a este inimigo."
      },
      {
        "kind": "ultimate",
        "name": "Usuário Banido",
        "text": "Tem uma chance alta de diminuir a DEF de um único inimigo e causa Dano Quântico massivo a este inimigo."
      },
      {
        "kind": "talent",
        "name": "Esperando Resposta do Sistema...",
        "text": "Após esta unidade atacar, existe a chance de infligir 1 Erro aleatório no inimigo atacado."
      },
      {
        "kind": "technique",
        "name": "Fechar o Programa",
        "text": "Ataca o inimigo. Após entrar na batalha, causa uma pequena quantidade de Dano a todos os inimigos e reduz a Tenacidade deles independentemente de seus Tipos de Fraquezas."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Fechar o Programa antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Permitir Mudanças? conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Usuário Banido na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Determinação Brilha Como Gotas de Suor",
        "best": true,
        "why": "Reduz a DEF inimiga em -16% (S5) em qualquer ataque, inclusive Básico."
      },
      {
        "name": "Boa Noite e Durma Bem",
        "why": "Soma até +72% de Dano contra alvos com 3 penalidades."
      }
    ],
    "cavernPicks": [
      {
        "name": "Águia da Linha do Crepúsculo",
        "best": true,
        "why": "+25% de avanço de ação após cada Perícia Suprema."
      },
      {
        "name": "Mergulhadora Pioneira de Águas Mortas",
        "why": "Excelente conjunto ofensivo quando focado em dano crítico pessoal."
      }
    ],
    "planarPicks": [
      {
        "name": "Izumo Gensei e Reino Divino de Takama",
        "best": true,
        "why": "+12% ATQ e +12% Taxa Crítica com outro aliado da Inexistência."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "Garante ação no início do Ciclo 0 para plantar debuffs cedo."
      }
    ],
    "eidolons": [
      [
        "E1 · Engenharia Social",
        "Após usar sua Perícia Suprema para atacar inimigos, Loba Prateada regenera 7 de Energia para cada penalidade que o inimigo-alvo possui no momento. Este efeito pode ser ativado até 5 vez(es) cada vez que a Perícia..."
      ],
      [
        "E2 · Rede de Zumbis",
        "Quando um inimigo entra na batalha, reduz a RES a Efeito dele em 20%."
      ],
      [
        "E3 · Carga Explosiva",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Ataque Rebote",
        "Após usar sua Perícia Suprema para atacar inimigos, causa Dano Quântico Adicional igual a 20% do ATQ da Loba Prateada para cada penalidade que o inimigo-alvo possui no momento. Este efeito pode ser ativado até 5 vez(es)..."
      ],
      [
        "E5 · Ataque de Força Bruta",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Rede Sobreposta",
        "Para cada penalidade no inimigo-alvo, o Dano causado pela Loba Prateada aumenta em 20%, até um limite de 100%."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Inexistência com cobertura elemental Quântico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "arlan",
    "name": "Arlan",
    "epithet": "Caminho da Destruição",
    "rarity": 4,
    "element": "Raio",
    "path": "Destruição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1199,
      "atk": 599,
      "def": 330,
      "spd": 102
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Raio% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Arlan (4★ Raio · Destruição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Arlan segue o Caminho da Destruição com elemento Raio, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Arlan na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Descarga de Raio",
        "text": "Causa Dano de Raio leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Quebra-Grilhões",
        "text": "Consome uma porção dos PV para causar Dano de Raio a um único inimigo."
      },
      {
        "kind": "ultimate",
        "name": "Punição Frenética",
        "text": "Causa Dano de Raio massivo a um único inimigo e Dano de Raio pequeno a inimigos adjacentes a ele."
      },
      {
        "kind": "talent",
        "name": "Dor e Raiva",
        "text": "Ganha bônus de Dano baseado na porcentagem atual de PV perdidos."
      },
      {
        "kind": "technique",
        "name": "Colheita Rápida",
        "text": "Ataca o inimigo. Após entrar na batalha, causa Dano de Raio leve a todos os inimigos."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Colheita Rápida antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Quebra-Grilhões conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Punição Frenética na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Na Queda de um Aeon",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +64% ATQ e +24% Dano após Quebra."
      },
      {
        "name": "Onde os Sonhos Devem Repousar",
        "why": "Opção 5★ de altíssimo Efeito de Quebra (+60%) e Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Até o Amargo Fim",
        "Quando a porcentagem dos PV estiverem abaixo ou iguais a 50% dos PV máximos, o Dano da Perícia aumenta em 10%."
      ],
      [
        "E2 · Libertação",
        "Usar a Perícia ou a Perícia Suprema remove 1 penalidade desta unidade."
      ],
      [
        "E3 · Superação",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Virando o Jogo",
        "Ao ser atingido por um golpe fatal depois de entrar em batalha, Arlan restaura seus PV igual a 25% de seus PV máximos ao invés de ser derrubado. Esse efeito é removido automaticamente após ser ativado uma vez ou depois..."
      ],
      [
        "E5 · Fogo da Forja",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Autossacrifício",
        "Quando a porcentagem atual de PV cai para 50% ou menos, a Perícia Suprema causa 20% a mais de Dano e o multiplicador de Dano para alvos adjacentes é elevado ao mesmo nível que o do alvo principal."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Destruição com cobertura elemental Raio.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "asta",
    "name": "Asta",
    "epithet": "Caminho da Harmonia",
    "rarity": 4,
    "element": "Fogo",
    "path": "Harmonia",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1023,
      "atk": 511,
      "def": 463,
      "spd": 106
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Fogo% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Asta (4★ Fogo · Harmonia) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Asta segue o Caminho da Harmonia com elemento Fogo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Asta na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Raio Espectral",
        "text": "Causa Dano de Fogo leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Tempestade de Meteoros",
        "text": "Causa Dano de Fogo leve a alvos únicos inimigos e é rebatido 5 vezes."
      },
      {
        "kind": "ultimate",
        "name": "Bênção Astral",
        "text": "Aumenta a VEL de todos os aliados."
      },
      {
        "kind": "talent",
        "name": "Astrometria",
        "text": "O personagem receberá 1 acúmulo de Carga para cada inimigo diferente que atacar, com um máximo de 5 acúmulos. Cada acúmulo de Carga aumenta o ATQ de todos os aliados. Os acúmulos de Carga são reduzidos no início de cada rodada."
      },
      {
        "kind": "technique",
        "name": "Lampejo Milagroso",
        "text": "Ataca o inimigo. Depois de entrar em batalha, causa Dano leve a todos os inimigos."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Lampejo Milagroso antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Tempestade de Meteoros conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Bênção Astral na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Dança! Dança! Dança!",
        "best": true,
        "why": "Adianta a ação de toda a equipe em +24% (S5) a cada Perícia Suprema."
      },
      {
        "name": "Para a Jornada do Amanhã",
        "why": "Opção 4★ S5 gratuita que entrega +32% ATQ e +30% Dano."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · As Estrelas Cantam Sem Versos ou Vocais",
        "Ao usar a Perícia, causa Dano 1 vez a mais a um inimigo aleatório."
      ],
      [
        "E2 · A Lua Fala com Uma Voz Inconstante",
        "Ao usar sua Perícia Suprema, os acúmulos de Carga de Asta não serão reduzidos na próxima rodada."
      ],
      [
        "E3 · Chuva de Meteoros do Desejo",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · A Aurora Aquece com Beleza e Alegria",
        "A Taxa de Regeneração de Energia de Asta aumenta em 15% quando ela tem 2 ou mais acúmulos de Carga."
      ],
      [
        "E5 · A Nebulosa se Isola em Runas e Enigmas",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Sonhos Cósmicos Tranquilos e Confortáveis",
        "A perda de acúmulo(s) de carregamento a cada rodada é diminuída em 1."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Harmonia com cobertura elemental Fogo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "saber",
    "name": "Saber",
    "epithet": "Caminho da Destruição",
    "rarity": 5,
    "element": "Vento",
    "path": "Destruição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1241,
      "atk": 601,
      "def": 654,
      "spd": 101
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Vento% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Saber (5★ Vento · Destruição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Saber segue o Caminho da Destruição com elemento Vento, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Saber na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Invisible Air: Barreira do Rei do Vento",
        "text": "Causa Dano de Vento leve a um inimigo designado."
      },
      {
        "kind": "skill",
        "name": "Strike Air: Martelo do Rei do Vento",
        "text": "Causa Dano de Vento a um inimigo designado e Dano de Vento leve aos alvos adjacentes. Se a Energia desta unidade puder ser completamente regenerada ao consumir \"Ressonância do Núcleo\" após o ataque, então aumenta o multiplicador de Dano desta..."
      },
      {
        "kind": "ultimate",
        "name": "Excalibur",
        "text": "Causa Dano de Vento massivo a todos os inimigos. Além disso, causa Dano de Vento leve a inimigos aleatórios, com Rebote por 10 vezes, e aprimora o próximo ATQ Básico."
      },
      {
        "kind": "talent",
        "name": "Núcleo da Fornalha do Dragão",
        "text": "Ao entrar em batalha, obtém 1 ponto(s) de \"Ressonância do Núcleo\". Quando qualquer aliado-alvo usa uma Perícia Suprema, aumenta o Dano causado por Saber e obtém 3 ponto(s) de \"Ressonância do Núcleo\". Consumir \"Ressonância do Núcleo\" regenerará..."
      },
      {
        "kind": "technique",
        "name": "Observai o Rei dos Cavaleiros",
        "text": "Depois de usar a Técnica, ganha 2 ponto(s) de \"Ressonância do Núcleo\" e aumenta o ATQ no início da próxima batalha."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Observai o Rei dos Cavaleiros antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Strike Air: Martelo do Rei do Vento conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Excalibur na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Na Queda de um Aeon",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +64% ATQ e +24% Dano após Quebra."
      },
      {
        "name": "Onde os Sonhos Devem Repousar",
        "why": "Opção 5★ de altíssimo Efeito de Quebra (+60%) e Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · As Muralhas Brancas Perdidas",
        "Aumenta o Dano causado pela Perícia Suprema de Saber em 60%. Após Saber usar um ATQ Básico ou Perícia, ganha 1 ponto(s) de \"Ressonância do Núcleo\"."
      ],
      [
        "E2 · O Juramento Perdido da Távola Redonda",
        "Para cada ponto de \"Ressonância do Núcleo\" obtido nesta batalha, o Dano causado por Saber ignora 1.0% da DEF do alvo. Esse efeito pode acumular até um máximo de 15 vez(es). Ao ativar o efeito de multiplicador de Perícia..."
      ],
      [
        "E3 · Um Desejo Através de Quinze Séculos",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · A Saga dos Dezesseis Dias de Inverno",
        "Aumenta a PEN de RES a Vento de Saber em 8%. Após usar a Perícia Suprema, aumenta a PEN de RES a Vento de Saber em 4%. Este efeito pode acumular até 3 vez(es)."
      ],
      [
        "E5 · A Sonhada Aurora Utópica",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · A Longa Noite do Destino",
        "A PEN de RES a Vento do Dano da Perícia Suprema causada por Saber aumenta em 20%. A quantidade de Energia excedente que pode ser acumulada com o Rastro \"Bênção do Lago\" aumenta para 200. Após usar a Perícia Suprema pela..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Destruição com cobertura elemental Vento.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "archer",
    "name": "Archer",
    "epithet": "Caminho da Caça",
    "rarity": 5,
    "element": "Quântico",
    "path": "Caça",
    "archetype": "Ataque Extra (FuA)",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1164,
      "atk": 620,
      "def": 485,
      "spd": 105
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Quântico% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Archer (5★ Quântico · Caça) desempenha papel de Ataque Extra (FuA) com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Archer segue o Caminho da Caça com elemento Quântico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Archer na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Kanshou e Bakuya",
        "text": "Causa Dano Quântico leve a um inimigo designado."
      },
      {
        "kind": "skill",
        "name": "Caladbolg II: Espada Espiral Falsa",
        "text": "Entra no estado de \"Conexão de Circuito\". Causa um Dano Quântico massivo a um inimigo designado. Enquanto estiver em \"Conexão de Circuito\", a rodada atual não termina após usar sua Perícia e o Dano causado pela Perícia de Archer é aumentado. Ao..."
      },
      {
        "kind": "ultimate",
        "name": "Unlimited Blade Works",
        "text": "Causa Dano Quântico massivo a um inimigo designado e ganha Carga."
      },
      {
        "kind": "talent",
        "name": "Olho da Mente (Verdadeiro)",
        "text": "Após um aliado usar um ataque, Archer consome 1 Carga e realiza um Ataque Extra no alvo principal, causando Dano Quântico e recuperando 1 Ponto de Perícia."
      },
      {
        "kind": "technique",
        "name": "Olho Milenar",
        "text": "Ataca imediatamente o inimigo. Após entrar em batalha, causa Dano Quântico a todos os inimigos e ganha Carga."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Olho Milenar antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Caladbolg II: Espada Espiral Falsa conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Unlimited Blade Works na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Percorrendo o Mar Estelar",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta com +16–32% Taxa Crítica e +40% ATQ."
      },
      {
        "name": "Eu Me Aventuro para Caçar",
        "why": "Assinatura 5★ com Taxa Crítica e até 54% de DEF ignorada na Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · O Sonho Inalcançado",
        "Após usar a Perícia 3 vez(es) dentro de uma rodada, recupera 2 Ponto(s) de Perícia para os aliados."
      ],
      [
        "E2 · A Felicidade Não Realizada",
        "Ao usar a Perícia Suprema, reduz a RES a Quântico do inimigo-alvo em 20% e implanta Fraqueza contra Quântico, com duração de 2 rodada(s)."
      ],
      [
        "E3 · A Vontade Indomável",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · A Vida Não Cantada",
        "Aumenta o Dano de Perícia Suprema em 150%."
      ],
      [
        "E5 · A Vigília dos Inominados",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · A Peregrinação Interminável",
        "Quando a rodada começa, recupera 1 Ponto de Perícia para os aliados. O número máximo de acúmulos permitidos para o efeito de Bônus de Dano concedido pela Perícia desta unidade aumenta em 1. O Dano causado pela Perícia..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Caça com cobertura elemental Quântico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "bronya",
    "name": "Bronya",
    "epithet": "Caminho da Harmonia",
    "rarity": 5,
    "element": "Vento",
    "path": "Harmonia",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1241,
      "atk": 582,
      "def": 533,
      "spd": 99
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Vento% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Bronya (5★ Vento · Harmonia) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Bronya segue o Caminho da Harmonia com elemento Vento, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Bronya na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Munição de Ventos Fortes",
        "text": "Causa Dano de Vento leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Redistribuição de Combate",
        "text": "Remove 1 penalidade de um único aliado, aumenta o Dano que ele causa e permite que ele aja imediatamente."
      },
      {
        "kind": "ultimate",
        "name": "A Marcha de Belobog",
        "text": "Aumenta o ATQ e o Dano CRIT de todos os aliados."
      },
      {
        "kind": "talent",
        "name": "Liderança",
        "text": "Depois que esta personagem usa o ATQ Básico, a próxima ação dela será Avançada Adiante."
      },
      {
        "kind": "technique",
        "name": "Bandeira de Comando",
        "text": "Depois que esta personagem usa a Técnica, aumenta o ATQ de todos os aliados no início da próxima batalha."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Bandeira de Comando antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Redistribuição de Combate conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare A Marcha de Belobog na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Dança! Dança! Dança!",
        "best": true,
        "why": "Adianta a ação de toda a equipe em +24% (S5) a cada Perícia Suprema."
      },
      {
        "name": "Para a Jornada do Amanhã",
        "why": "Opção 4★ S5 gratuita que entrega +32% ATQ e +30% Dano."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · Aprimore Sua Força",
        "Ao usar a Perícia, há uma chance fixa de 50% de recuperar 1 Ponto de Perícia. Este efeito tem um tempo de recarga de 1 rodada."
      ],
      [
        "E2 · Marcha Rápida",
        "Ao usar a Perícia, a VEL do aliado-alvo aumenta em 30% depois de realizar a ação, e dura 1 rodada."
      ],
      [
        "E3 · Bombardeio",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Pegue de Surpresa",
        "Após qualquer outro aliado usar um ATQ Básico em um inimigo-alvo com Fraqueza contra Vento, Bronya realiza 1 Ataque Extra imediatamente contra o alvo, causando Dano de Vento equivalente a 80% do Dano do seu ATQ Básico...."
      ],
      [
        "E5 · Incontrolável",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Arco-íris Perfurante",
        "A duração do efeito de Bônus de Dano da Perícia no aliado-alvo aumenta em 1 rodada(s)."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Harmonia com cobertura elemental Vento.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "seele",
    "name": "Seele",
    "epithet": "Caminho da Caça",
    "rarity": 5,
    "element": "Quântico",
    "path": "Caça",
    "archetype": "Ataque Extra (FuA)",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 931,
      "atk": 640,
      "def": 363,
      "spd": 115
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Quântico% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Seele (5★ Quântico · Caça) desempenha papel de Ataque Extra (FuA) com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Seele segue o Caminho da Caça com elemento Quântico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Seele na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Agressão",
        "text": "Causa Dano Quântico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Lâmina Embainhada",
        "text": "Causa Dano Quântico a um único inimigo e aumenta a VEL."
      },
      {
        "kind": "ultimate",
        "name": "Enxurrada de Borboletas",
        "text": "Entra no modo Amplificação e causa Dano Quântico massivo a um único inimigo."
      },
      {
        "kind": "talent",
        "name": "Ressurgimento",
        "text": "Ao derrotar inimigos-alvo com um ATQ Básico, Perícia ou Perícia Suprema, ganha uma rodada extra e entra no estado de Amplificação. Enquanto estiver em Amplificação, o Dano causado por esta unidade é aumentado."
      },
      {
        "kind": "technique",
        "name": "Ilusão Factícia",
        "text": "Entra no modo de Furtividade. Após atacar um inimigo e entrar em batalha, entra no modo Amplificação."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Ilusão Factícia antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Lâmina Embainhada conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Enxurrada de Borboletas na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Percorrendo o Mar Estelar",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta com +16–32% Taxa Crítica e +40% ATQ."
      },
      {
        "name": "Eu Me Aventuro para Caçar",
        "why": "Assinatura 5★ com Taxa Crítica e até 54% de DEF ignorada na Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Golpe Extirpador",
        "Ao causar Dano a um inimigo com 80% ou menos de PV, aumenta a Chance de CRIT em 15%."
      ],
      [
        "E2 · Borboleta Dançarina",
        "O Bônus de VEL da Perícia de Seele pode acumular até 2 vez(es)."
      ],
      [
        "E3 · Tumulto Deslumbrante",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Fantasma Esvoaçante",
        "Seele regenera 15 de Energia quando derrota um inimigo."
      ],
      [
        "E5 · Estilhaços Perfurantes",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Confusão Devastadora",
        "Após atacar com sua Perícia Suprema, Seele inflige \"Enxurrada de Borboletas\" no inimigo-alvo por 1 rodada(s). Inimigos no estado de \"Enxurrada de Borboletas\" recebem adicionalmente 1 instância de Dano Quântico Adicional..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Caça com cobertura elemental Quântico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "serval",
    "name": "Serval",
    "epithet": "Caminho da Erudição",
    "rarity": 4,
    "element": "Raio",
    "path": "Erudição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 917,
      "atk": 652,
      "def": 374,
      "spd": 104
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Raio% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Serval (4★ Raio · Erudição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Serval segue o Caminho da Erudição com elemento Raio, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Serval na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Trovoada Estrondosa",
        "text": "Causa Dano de Raio leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Clarão de Raio",
        "text": "Causa Dano de Raio a uma unidade inimiga e Dano de Raio leve aos alvos adjacentes, com alta chance de aplicar Choque no alvo."
      },
      {
        "kind": "ultimate",
        "name": "A Febre Mecânica Ataca",
        "text": "Causa Dano de Raio a todos os inimigos e aumenta a duração de Choque."
      },
      {
        "kind": "talent",
        "name": "Cordas Galvânicas",
        "text": "Após atacar, causa uma pequena quantidade de Dano Adicional a todos os inimigos com Choque."
      },
      {
        "kind": "technique",
        "name": "Boa Noite, Belobog",
        "text": "Ataca o inimigo. Após entrar na batalha, causa Dano de Raio leve a um inimigo aleatório, com altas chances de infligir Choque a todos os inimigos-alvo."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Boa Noite, Belobog antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Clarão de Raio conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare A Febre Mecânica Ataca na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Cálculo Incessante",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +52% ATQ e +16% Velocidade em AoE."
      },
      {
        "name": "Em Direção ao Inalcançável",
        "why": "+12% Taxa Crítica, +60% Dano e +1 SP ao ativar Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Câmara do Eco",
        "O ATQ Básico causa Dano de Raio igual a 60% do Dano do ATQ Básico a um inimigo-alvo aleatório adjacente ao inimigo-alvo."
      ],
      [
        "E2 · Bis!",
        "Sempre que o Talento de Serval ativar Dano Adicional, ela regenera 4 de Energia."
      ],
      [
        "E3 · Ouça o Batimento das Engrenagens",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Faça Barulho!",
        "A Perícia Suprema tem uma chance-base de 100% de causar \"Choque\" em inimigos que ainda não possuírem esse estado. Esse estado de \"Choque\" tem os mesmos efeitos daquele causado pela Perícia."
      ],
      [
        "E5 · O Rugido Mais Alto de Belobog!",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Essa Música Abala os Céus!",
        "Serval causa 30% a mais de Dano a inimigos afligidos com Choque."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Erudição com cobertura elemental Raio.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "gepard",
    "name": "Gepard",
    "epithet": "Caminho da Preservação",
    "rarity": 5,
    "element": "Gelo",
    "path": "Preservação",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1397,
      "atk": 543,
      "def": 654,
      "spd": 92
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Bônus de Cura% / DEF% / PV%",
      "feet": "Velocidade (134–160+)",
      "sphere": "Vida% ou DEF%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Gepard (5★ Gelo · Preservação) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Gepard segue o Caminho da Preservação com elemento Gelo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Gepard na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Punho da Condenação",
        "text": "Causa Dano de Gelo leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Golpe Intimidador",
        "text": "Causa Dano de Gelo a um único inimigo, com uma chance de causar Congelamento."
      },
      {
        "kind": "ultimate",
        "name": "Muralha Resistente",
        "text": "Fornece um Escudo para todos os aliados."
      },
      {
        "kind": "talent",
        "name": "Vontade Inabalável",
        "text": "Ao ser alvo de um golpe fatal, ao invés de ser derrubado, restaura PV imediatamente. Este efeito só pode ser ativado 1 vez por batalha."
      },
      {
        "kind": "technique",
        "name": "Camaradagem",
        "text": "Depois que este personagem usa a Técnica, todos os aliados ganham um Escudo no início da próxima batalha."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Camaradagem antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Golpe Intimidador conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Muralha Resistente na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Tendência do Mercado Universal",
        "best": true,
        "why": "+32% DEF e aplica Queimadura ao ser atingido."
      },
      {
        "name": "Destino Inerentemente Injusto",
        "why": "+40% DEF, +40% Dano Crítico e aplica Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · Esforço Necessário",
        "Ao usar a Perícia, aumenta a chance-base de causar \"Congelamento\" no inimigo-alvo atacado em 35%."
      ],
      [
        "E2 · Frio Perdurante",
        "Depois que um inimigo Congelado pela Perícia descongela, a VEL dele é reduzida em 20% por 1 rodada(s)."
      ],
      [
        "E3 · Nunca Se Renda",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · A Fé Move Montanhas",
        "Quando Gepard estiver em batalha, a RES a Efeito de todos os aliados aumenta em 20%."
      ],
      [
        "E5 · Punho de Ferro Gélido",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Determinação Inabalável",
        "Quando seu Talento for ativado, Gepard age imediatamente e restaura 50% de seus PV máximos como PV extras."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Preservação com cobertura elemental Gelo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "natasha",
    "name": "Natasha",
    "epithet": "Caminho da Abundância",
    "rarity": 4,
    "element": "Físico",
    "path": "Abundância",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1164,
      "atk": 476,
      "def": 507,
      "spd": 98
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Bônus de Cura% / DEF% / PV%",
      "feet": "Velocidade (134–160+)",
      "sphere": "Vida% ou DEF%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Natasha (4★ Físico · Abundância) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Natasha segue o Caminho da Abundância com elemento Físico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Natasha na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Além da Bondade",
        "text": "Causa Dano Físico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Amor, Cura e Escolha",
        "text": "Restaura PV de um único aliado e concede a Cura Periódica a ele."
      },
      {
        "kind": "ultimate",
        "name": "Presente do Renascimento",
        "text": "Restaura PV de todos os aliados."
      },
      {
        "kind": "talent",
        "name": "Enervação",
        "text": "Ao curar aliados com porcentagem dos PV baixa, aumenta a Cura Realizada. Esse efeito também funciona em curas contínuas."
      },
      {
        "kind": "technique",
        "name": "Pesquisa Hipnótica",
        "text": "Ataca o inimigo. Depois de entrar em batalha, causa Dano Físico leve a um único inimigo aleatório, com uma alta chance de infligir Fraqueza a todos os inimigos-alvo."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Pesquisa Hipnótica antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Amor, Cura e Escolha conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Presente do Renascimento na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Troca Equivalente",
        "best": true,
        "why": "Cone 4★ S5 gratuito: injeta +16 de Energia em aliados abaixo de 50%."
      },
      {
        "name": "O Que É Real?",
        "why": "Cone 4★ S5 gratuito com +48% Efeito de Quebra e autocura."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · Especialista em Farmacologia",
        "Após sofrer um ataque, se os PV atuais estiverem em 30% ou menos, cura a si mesma 1 vez para restaurar 15% de seus PV máximos + 400. Este efeito só pode ser ativado uma vez por batalha."
      ],
      [
        "E2 · Pesquisa Clínica",
        "Usar a sua Perícia Suprema concede cura contínua por 1 rodada(s) aos aliados com 30% de porcentagem de PV ou menos. No início das suas rodadas, os PV dos aliados são restaurados em 6% dos PV máximos de Natasha + 160."
      ],
      [
        "E3 · A Cura Correta",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Cura Milagrosa",
        "Após sofrer um ataque, 5 de Energia extra."
      ],
      [
        "E5 · Tratamento Preventivo",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Graça da Médica",
        "O ATQ Básico de Natasha adicionalmente causa Dano Físico igual a 40% dos PV máximos dela."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Abundância com cobertura elemental Físico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "clara",
    "name": "Clara",
    "epithet": "Caminho da Destruição",
    "rarity": 5,
    "element": "Físico",
    "path": "Destruição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1241,
      "atk": 737,
      "def": 485,
      "spd": 90
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Físico% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Clara (5★ Físico · Destruição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Clara segue o Caminho da Destruição com elemento Físico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Clara na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Eu Quero Ajudar",
        "text": "Causa Dano Físico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Svarog Cuida de Você",
        "text": "Causa Dano Físico a todos os inimigos. Adicionalmente, causa Dano Físico a alvos com Marcas do Contra-Ataque."
      },
      {
        "kind": "ultimate",
        "name": "É Uma Promessa, Não Uma Ordem",
        "text": "Reduz o Dano recebido, aumenta as chances de receber ataques de inimigos, e aprimora Contra-Ataques."
      },
      {
        "kind": "talent",
        "name": "Porque Somos Uma Família",
        "text": "O Dano recebido de ataques inimigos é reduzido. Inimigos que atacarem Clara serão marcados com uma Marca do Contra-Ataque, e receberão um Contra-Ataque de Svarog que causa Dano Físico."
      },
      {
        "kind": "technique",
        "name": "Um Preço Baixo pela Vitória",
        "text": "Ataca o inimigo. Depois de entrar em batalha, a chance desta personagem ser atacada por inimigos aumenta."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Um Preço Baixo pela Vitória antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Svarog Cuida de Você conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare É Uma Promessa, Não Uma Ordem na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Na Queda de um Aeon",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +64% ATQ e +24% Dano após Quebra."
      },
      {
        "name": "Onde os Sonhos Devem Repousar",
        "why": "Opção 5★ de altíssimo Efeito de Quebra (+60%) e Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Uma Figura Alta",
        "Usar a Perícia não removerá Marcas do Contra-Ataque do inimigo."
      ],
      [
        "E2 · Um Abraço Apertado",
        "Após usar a Perícia Suprema, o ATQ aumenta em 30% por 2 rodada(s)."
      ],
      [
        "E3 · Armadura de Aço Fria",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Aconchego Familiar",
        "Após sofrer um ataque, o Dano recebido por Clara é reduzido em 30%. Este efeito dura até o início da rodada seguinte."
      ],
      [
        "E5 · Uma Pequena Promessa",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Longa Companhia",
        "Quando outros aliados são atacados, Svarog também tem 50% de chance fixa de ativar um Contra-Ataque no atacante e marcá-lo com uma \"Marca do Contra-Ataque\". Ao usar a Perícia Suprema, o número de Contra-Ataque(s)..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Destruição com cobertura elemental Físico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "sampo",
    "name": "Sampo",
    "epithet": "Caminho da Inexistência",
    "rarity": 4,
    "element": "Vento",
    "path": "Inexistência",
    "archetype": "Debuff / Acheron",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1023,
      "atk": 617,
      "def": 396,
      "spd": 102
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Vento% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Sampo (4★ Vento · Inexistência) desempenha papel de Debuff / Acheron com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Sampo segue o Caminho da Inexistência com elemento Vento, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Sampo na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Lâminas Ofuscantes",
        "text": "Causa Dano de Vento leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Amor Ricochete",
        "text": "Causa Dano de Vento leve a inimigos-alvo únicos e é Rebatido 5 vezes."
      },
      {
        "kind": "ultimate",
        "name": "Presente Surpresa",
        "text": "Causa Dano de Vento a todos os inimigos, com altas chances de causar Dano Contínuo aumentado a eles."
      },
      {
        "kind": "talent",
        "name": "Adaga da Ventania",
        "text": "Depois golpear um inimigo, existe uma chance de infligir Cisalhamento de Vento no alvo."
      },
      {
        "kind": "technique",
        "name": "Brilho Ofuscante",
        "text": "Inimigos em uma determinada área recebem Cegueira. Ao iniciar uma batalha contra um inimigo com Cegueira, existe uma alta chance de atrasar todas as ações inimigas."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Brilho Ofuscante antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Amor Ricochete conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Presente Surpresa na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Determinação Brilha Como Gotas de Suor",
        "best": true,
        "why": "Reduz a DEF inimiga em -16% (S5) em qualquer ataque, inclusive Básico."
      },
      {
        "name": "Boa Noite e Durma Bem",
        "why": "Soma até +72% de Dano contra alvos com 3 penalidades."
      }
    ],
    "cavernPicks": [
      {
        "name": "Águia da Linha do Crepúsculo",
        "best": true,
        "why": "+25% de avanço de ação após cada Perícia Suprema."
      },
      {
        "name": "Mergulhadora Pioneira de Águas Mortas",
        "why": "Excelente conjunto ofensivo quando focado em dano crítico pessoal."
      }
    ],
    "planarPicks": [
      {
        "name": "Izumo Gensei e Reino Divino de Takama",
        "best": true,
        "why": "+12% ATQ e +12% Taxa Crítica com outro aliado da Inexistência."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "Garante ação no início do Ciclo 0 para plantar debuffs cedo."
      }
    ],
    "eidolons": [
      [
        "E1 · Amor Crescente",
        "Ao usar a Perícia, causa Dano 1 vez(es) a mais a um inimigo aleatório."
      ],
      [
        "E2 · Entusiasmo Infeccioso",
        "Derrotar um inimigo infligido com \"Cisalhamento de Vento\" concede 100% de chance-base de infligir 1 acúmulo(s) de \"Cisalhamento de Vento\" a todos os inimigos, equivalente ao \"Cisalhamento de Vento\" da Perícia."
      ],
      [
        "E3 · Riquinho!",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Quanto Maior o Amor, Maior o Ódio",
        "Quando a Perícia atinge um inimigo com 5 ou mais acúmulo(s) de Cisalhamento de Vento, o inimigo imediatamente sofre 8% do Dano atual do Cisalhamento de Vento."
      ],
      [
        "E5 · Cheeeeio de Grana!",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Aumento de Gasto",
        "O multiplicador de Dano do Talento para Cisalhamento de Vento aumenta em 15%."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Inexistência com cobertura elemental Vento.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "hook",
    "name": "Hook",
    "epithet": "Caminho da Destruição",
    "rarity": 4,
    "element": "Fogo",
    "path": "Destruição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1340,
      "atk": 617,
      "def": 352,
      "spd": 94
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Fogo% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Hook (4★ Fogo · Destruição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Hook segue o Caminho da Destruição com elemento Fogo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Hook na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Hehe! Não Vai se Queimar!",
        "text": "Causa Dano de Fogo leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Ei! Lembra da Hook?",
        "text": "Causa Dano de Fogo a um único inimigo, com altas chances de infligir Queimadura nele."
      },
      {
        "kind": "ultimate",
        "name": "Bum! Lá Vem Fogo!",
        "text": "Causa Dano de Fogo massivo a um único inimigo e Aprimora a próxima Perícia dessa unidade."
      },
      {
        "kind": "talent",
        "name": "Ha! Óleo nas Chamas!",
        "text": "Ao atacar um inimigo com Queimadura, causa uma quantidade moderada de Dano de Fogo Adicional, e adicionalmente regenera Energia."
      },
      {
        "kind": "technique",
        "name": "Argh! Olha Essa Bagunça!",
        "text": "Ataca os inimigos. Após entrar em batalha, causa Dano de Fogo leve a uma unidade inimiga aleatória, com alta chance de infligir Queimadura em cada unidade inimiga."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Argh! Olha Essa Bagunça! antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Ei! Lembra da Hook? conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Bum! Lá Vem Fogo! na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Na Queda de um Aeon",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +64% ATQ e +24% Dano após Quebra."
      },
      {
        "name": "Onde os Sonhos Devem Repousar",
        "why": "Opção 5★ de altíssimo Efeito de Quebra (+60%) e Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Deus Ajuda Quem Cedo Madruga",
        "A Perícia Aprimorada causa 20% a mais de Dano."
      ],
      [
        "E2 · Barriga Sã, Corpo São",
        "Estende a duração de Queimadura causada pela Perícia em 1 rodada(s)."
      ],
      [
        "E3 · Não Seja Implicante, Nada É Deselegante",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Tudo Bem Não Saber",
        "Quando o Talento é ativado, há uma chance-base de 100% de infligir \"Queimadura\" equivalente à da Perícia aos inimigos adjacentes ao inimigo-alvo."
      ],
      [
        "E5 · Conheçam os Feitos das Toupeiras",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Sempre a Postos Para Atacar",
        "Hook causa 20% a mais de Dano a inimigos atingidos por Queimadura."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Destruição com cobertura elemental Fogo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "lynx",
    "name": "Lynx",
    "epithet": "Caminho da Abundância",
    "rarity": 4,
    "element": "Quântico",
    "path": "Abundância",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1058,
      "atk": 493,
      "def": 551,
      "spd": 100
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Bônus de Cura% / DEF% / PV%",
      "feet": "Velocidade (134–160+)",
      "sphere": "Vida% ou DEF%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Lynx (4★ Quântico · Abundância) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Lynx segue o Caminho da Abundância com elemento Quântico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Lynx na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Técnica de Grampos de Neve",
        "text": "Causa Dano Quântico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Latas de Acampamento Salgadas",
        "text": "Aplica \"Resposta de Sobrevivência\" a um único aliado, aumentando os PV máximos, e restaurando os PV dele."
      },
      {
        "kind": "ultimate",
        "name": "Primeiros Socorros do Campo de Neve",
        "text": "Remove 1 penalidade de todos os aliados e restaura seus PV."
      },
      {
        "kind": "talent",
        "name": "Experiência de Sobrevivência na Neve",
        "text": "Ao usar a Perícia ou a Perícia Suprema, aplica cura contínua ao aliado-alvo. Se o alvo tiver uma \"Resposta de Sobrevivência\" ativa, então o efeito da cura contínua aumenta adicionalmente."
      },
      {
        "kind": "technique",
        "name": "Barra de Chocolate Energética",
        "text": "Depois que esta personagem usa sua Técnica, no início da próxima batalha, todos os aliados recebem um efeito de cura contínua."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Barra de Chocolate Energética antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Latas de Acampamento Salgadas conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Primeiros Socorros do Campo de Neve na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Troca Equivalente",
        "best": true,
        "why": "Cone 4★ S5 gratuito: injeta +16 de Energia em aliados abaixo de 50%."
      },
      {
        "name": "O Que É Real?",
        "why": "Cone 4★ S5 gratuito com +48% Efeito de Quebra e autocura."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · Madrugada da Caminhada na Neve",
        "Ao curar aliados com porcentagem de PV igual ou menor que 50%, a Cura Realizada de Lynx aumenta em 20%. Este efeito também funciona em curas contínuas."
      ],
      [
        "E2 · Manhã da Fornalha Portátil",
        "Um alvo com \"Resposta de Sobrevivência\" pode resistir à aplicação de penalidade por 1 vez(es)."
      ],
      [
        "E3 · Tarde do Sinalizador de Avalanche",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Crepúsculo da Fogueira Acolhedora",
        "Quando a \"Resposta de Sobrevivência\" é recebida, aumenta o ATQ do alvo em uma quantidade igual a 3.0% dos PV máximos de Lynx por 1 rodada(s)."
      ],
      [
        "E5 · Noite do Chá de Aurora",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Amanhecer do Mapa dos Exploradores",
        "Melhora adicionalmente o efeito de aumento de PV máximos da \"Resposta de Sobrevivência\" em uma quantidade igual a 6.0% dos PV máximos de Lynx e aumenta a RES a Efeito em 30%."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Abundância com cobertura elemental Quântico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "luka",
    "name": "Luka",
    "epithet": "Caminho da Inexistência",
    "rarity": 4,
    "element": "Físico",
    "path": "Inexistência",
    "archetype": "Debuff / Acheron",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 917,
      "atk": 582,
      "def": 485,
      "spd": 103
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Físico% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Luka (4★ Físico · Inexistência) desempenha papel de Debuff / Acheron com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Luka segue o Caminho da Inexistência com elemento Físico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Luka na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Punho Certeiro",
        "text": "Causa Dano Físico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Punho Lacerante",
        "text": "Causa Dano Físico a um único inimigo, com uma alta chance de causar Sangramento."
      },
      {
        "kind": "ultimate",
        "name": "Golpe de Misericórdia",
        "text": "Recebe 2 acúmulo(s) de Desejo de Lutar, com uma alta chance de aumentar o Dano recebido pelo inimigo, e causa Dano Físico massivo ao alvo."
      },
      {
        "kind": "talent",
        "name": "Faíscas Voadoras",
        "text": "Após usar seu ATQ Básico \"Punho Certeiro\" ou sua Perícia \"Punho Lacerante\", recebe 1 acúmulo de Desejo de Lutar. Quando 2 ou mais acúmulos de Desejo de Lutar estão presentes, o ATQ Básico se torna Aprimorado. Se o inimigo estiver com Sangramento, o..."
      },
      {
        "kind": "technique",
        "name": "Antecipador",
        "text": "Ataca o inimigo. Depois de entrar em batalha, causa Dano Físico leve a um único inimigo aleatório, com uma alta chance de infligir Sangramento ao alvo. Depois, ganha 1 acúmulo de Desejo de Lutar."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Antecipador antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Punho Lacerante conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Golpe de Misericórdia na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Determinação Brilha Como Gotas de Suor",
        "best": true,
        "why": "Reduz a DEF inimiga em -16% (S5) em qualquer ataque, inclusive Básico."
      },
      {
        "name": "Boa Noite e Durma Bem",
        "why": "Soma até +72% de Dano contra alvos com 3 penalidades."
      }
    ],
    "cavernPicks": [
      {
        "name": "Águia da Linha do Crepúsculo",
        "best": true,
        "why": "+25% de avanço de ação após cada Perícia Suprema."
      },
      {
        "name": "Mergulhadora Pioneira de Águas Mortas",
        "why": "Excelente conjunto ofensivo quando focado em dano crítico pessoal."
      }
    ],
    "planarPicks": [
      {
        "name": "Izumo Gensei e Reino Divino de Takama",
        "best": true,
        "why": "+12% ATQ e +12% Taxa Crítica com outro aliado da Inexistência."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "Garante ação no início do Ciclo 0 para plantar debuffs cedo."
      }
    ],
    "eidolons": [
      [
        "E1 · Lutando Infinitamente",
        "Quando Luka age, se o inimigo-alvo estiver com Sangramento, aumenta o Dano causado por Luka em 15% por 2 rodada(s)."
      ],
      [
        "E2 · O Inimigo é Fraco, Eu Sou Forte",
        "Se a Perícia atingir um inimigo-alvo com Fraqueza contra Físico, ganha 1 acúmulo(s) de Desejo de Lutar."
      ],
      [
        "E3 · Nascido Para o Ringue",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Nunca Recuar",
        "Para cada acúmulo de Desejo de Lutar obtido, aumenta o ATQ em 5%, acumulando até 4 vez(es)."
      ],
      [
        "E5 · O Espírito da Fogo Vivo",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Aplausos de um Campeão",
        "Depois que o \"Gancho Ascendente\" do ATQ Básico Aprimorado atinge um inimigo-alvo com Sangramento, o status de Sangramento imediatamente causará Dano 1 vez. O Dano causado é igual a 8% do Dano original para cada golpe de..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Inexistência com cobertura elemental Físico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "topaz",
    "name": "Topaz e Dinheirinho",
    "epithet": "Caminho da Caça",
    "rarity": 5,
    "element": "Fogo",
    "path": "Caça",
    "archetype": "Ataque Extra (FuA)",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 931,
      "atk": 620,
      "def": 412,
      "spd": 110
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Fogo% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Topaz e Dinheirinho (5★ Fogo · Caça) desempenha papel de Ataque Extra (FuA) com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Topaz e Dinheirinho segue o Caminho da Caça com elemento Fogo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Topaz e Dinheirinho na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Déficit...",
        "text": "Causa Dano de Fogo leve a um inimigo."
      },
      {
        "kind": "skill",
        "name": "Dificuldade para Pagar?",
        "text": "Inflige o estado de Prova de Débito a um único inimigo e faz com que ele receba mais Dano de Ataques Extras. Dinheirinho causa Dano de Fogo a este alvo."
      },
      {
        "kind": "ultimate",
        "name": "Lucrar!",
        "text": "Dinheirinho entra no estado de \"Bonança Inesperada!\" e aumenta seu multiplicador de Dano e seu Dano CRIT."
      },
      {
        "kind": "talent",
        "name": "Mercado de Cofrinhos?!",
        "text": "No início da batalha, invoca Dinheirinho. Quando Dinheirinho age, ele realiza um Ataque Extra em um alvo afetado por \"Prova de Débito\", causando Dano de Fogo. Quando um inimigo afetado por \"Prova de Débito\" recebe Ataques Extra, a ação de..."
      },
      {
        "kind": "technique",
        "name": "Subsídio Explícito",
        "text": "Invoca Dinheirinho para acompanhar em um mapa. Dinheirinho procurará automaticamente por Tesouros Básicos e Cofrinhos por perto. Usar a Técnica regenerará a Energia de Topaz após o primeiro ataque de Dinheirinho na próxima batalha."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Subsídio Explícito antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Dificuldade para Pagar? conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Lucrar! na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Percorrendo o Mar Estelar",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta com +16–32% Taxa Crítica e +40% ATQ."
      },
      {
        "name": "Eu Me Aventuro para Caçar",
        "why": "Assinatura 5★ com Taxa Crítica e até 54% de DEF ignorada na Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Mercado Futuro",
        "Quando inimigos afligidos com \"Prova de Débito\" recebem Ataques Extras, eles entrarão no estado de \"Devedor\". Este efeito só pode ser ativado 1 única vez por ataque. O estado de \"Devedor\" aumenta em 25% o Dano CRIT de..."
      ],
      [
        "E2 · Aquisição Genuína",
        "Após Dinheirinho agir e realizar um ataque, Topaz regenera 5 de Energia."
      ],
      [
        "E3 · Prenda os Grandes e Liberte os Pequenos",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Operação Ágil",
        "Após o início da rodada de Dinheirinho, a ação de Topaz é Avançada Adiante em 20%."
      ],
      [
        "E5 · Demanda Inflacionária",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Mecanismo de Incentivo",
        "A contagem de ataque de Dinheirinho durante o estado de \"Bonança Inesperada!\" aumenta em 1, e sua PEN de RES a Fogo aumenta em 10% ao atacar."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Caça com cobertura elemental Fogo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "qingque",
    "name": "Qingque",
    "epithet": "Caminho da Erudição",
    "rarity": 4,
    "element": "Quântico",
    "path": "Erudição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1023,
      "atk": 652,
      "def": 441,
      "spd": 98
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Quântico% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Qingque (4★ Quântico · Erudição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Qingque segue o Caminho da Erudição com elemento Quântico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Qingque na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Colher Flores",
        "text": "Lança uma peça que causa Dano Quântico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Uma Colherada da Lua",
        "text": "Pega peças e aumenta o Dano causado. Esta rodada não termina após esta ação."
      },
      {
        "kind": "ultimate",
        "name": "Um Quarteto? Uhul!",
        "text": "Causa Dano Quântico a todos os inimigos, depois obtêm 4 peças do mesmo naipe."
      },
      {
        "kind": "talent",
        "name": "Jade Celestial",
        "text": "Pega uma peça no início da rodada de qualquer aliado. No início da rodada deste personagem, se este personagem possuir 4 peças de um mesmo naipe, remove todas as peças em posse e Aprimora o ATQ Básico enquanto aumenta o ATQ deste personagem."
      },
      {
        "kind": "technique",
        "name": "Jogo de Paciência",
        "text": "Após usar sua Técnica, pega peça(s) no início da próxima batalha."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Jogo de Paciência antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Uma Colherada da Lua conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Um Quarteto? Uhul! na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Cálculo Incessante",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +52% ATQ e +16% Velocidade em AoE."
      },
      {
        "name": "Em Direção ao Inalcançável",
        "why": "+12% Taxa Crítica, +60% Dano e +1 SP ao ativar Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Surgir Pelas Peças",
        "A Perícia Suprema causa 10% a mais de Dano."
      ],
      [
        "E2 · Dormir nas Peças",
        "Sempre que Pegar Peça é ativado, Qingque imediatamente regenera 1 de Energia."
      ],
      [
        "E3 · Ler Entre as Peças",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Bem nas Peças",
        "Depois que a Perícia deste personagem é usada, tem 24% de chance fixa de ganhar \"Autarquia\", que dura até o fim da rodada. Enquanto a \"Autarquia\" está ativa, usar o ATQ Básico ou o ATQ Básico Aprimorado ativa..."
      ],
      [
        "E5 · Estratégia para as Peças",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Prevalecer Além das Peças",
        "Recupera 1 Ponto de Perícia após usar um ATQ Básico Aprimorado."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Erudição com cobertura elemental Quântico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "luocha",
    "name": "Luocha",
    "epithet": "Caminho da Abundância",
    "rarity": 5,
    "element": "Imaginário",
    "path": "Abundância",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1280,
      "atk": 756,
      "def": 363,
      "spd": 101
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Bônus de Cura% / DEF% / PV%",
      "feet": "Velocidade (134–160+)",
      "sphere": "Vida% ou DEF%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Luocha (5★ Imaginário · Abundância) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Luocha segue o Caminho da Abundância com elemento Imaginário, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Luocha na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Espinhos do Abismo",
        "text": "Causa Dano Imaginário leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Prece da Flor do Abismo",
        "text": "Restaura PV de um único aliado e ganha 1 acúmulo de Flor do Abismo."
      },
      {
        "kind": "ultimate",
        "name": "Desejo de Morte",
        "text": "Remove 1 melhoria de todos os inimigos, causa Dano Imaginário a todos os inimigos, e ganha 1 acúmulo de Flor do Abismo."
      },
      {
        "kind": "talent",
        "name": "Ciclo da Vida",
        "text": "Cria um Campo ao obter 2 acúmulos de Flor do Abismo. Enquanto o Campo estiver ativo, os aliados restauram PV após atacar."
      },
      {
        "kind": "technique",
        "name": "Misericórdia dos Tolos",
        "text": "Após a Técnica ser utilizada, ativa imediatamente o efeito do Talento no início da próxima batalha."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Misericórdia dos Tolos antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Prece da Flor do Abismo conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Desejo de Morte na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Troca Equivalente",
        "best": true,
        "why": "Cone 4★ S5 gratuito: injeta +16 de Energia em aliados abaixo de 50%."
      },
      {
        "name": "O Que É Real?",
        "why": "Cone 4★ S5 gratuito com +48% Efeito de Quebra e autocura."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · Ablução da Rapidez",
        "Enquanto o Campo estiver ativo, o ATQ de todos os aliados aumenta em 20%."
      ],
      [
        "E2 · Concessão da Pureza",
        "Quando sua Perícia é ativada, se a porcentagem dos PV do aliado-alvo forem inferiores a 50%, a Cura Realizada por Luocha aumenta em 30%. Se o aliado-alvo tiver 50% ou mais de PV, o aliado recebe um Escudo que pode..."
      ],
      [
        "E3 · Questionamento pelos Tolos",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · O Peso da Coroa",
        "Quando o Campo de Luocha está ativo, inimigos recebem Enfraquecimento e causam 12% a menos de Dano."
      ],
      [
        "E5 · Cicatriz Abaixo da Dor",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · De Volta ao Pó",
        "Ao usar a Perícia Suprema, há uma chance fixa de 100% de reduzir a RES a Todos os Tipos de todos os inimigos em 20% por 2 rodada(s)."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Abundância com cobertura elemental Imaginário.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "jing-yuan",
    "name": "Jing Yuan",
    "epithet": "Caminho da Erudição",
    "rarity": 5,
    "element": "Raio",
    "path": "Erudição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1164,
      "atk": 698,
      "def": 485,
      "spd": 99
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Raio% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Jing Yuan (5★ Raio · Erudição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Jing Yuan segue o Caminho da Erudição com elemento Raio, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Jing Yuan na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Fulgor Radiante",
        "text": "Causa Dano de Raio leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Zênite Rompido",
        "text": "Causa Dano de Raio leve a todos os inimigos e aumenta os Golpes por Ação do Senhor dos Raios."
      },
      {
        "kind": "ultimate",
        "name": "Portador da Luz",
        "text": "Causa Dano de Raio a todos os inimigos e aumenta os Golpes por Ação do Senhor dos Raios."
      },
      {
        "kind": "talent",
        "name": "Prana Extirpado",
        "text": "No início da batalha, invoca o \"Senhor dos Raios\". Quando o \"Senhor dos Raios\" age, realiza Ataques Extra para automaticamente causar Dano de Raio leve a uma unidade inimiga aleatória e aos alvos adjacentes."
      },
      {
        "kind": "technique",
        "name": "Invocação de Spiritus",
        "text": "Após usar a Técnica, na próxima batalha, aumenta os Golpes por Ação do Senhor dos Raios."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Invocação de Spiritus antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Zênite Rompido conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Portador da Luz na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Cálculo Incessante",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +52% ATQ e +16% Velocidade em AoE."
      },
      {
        "name": "Em Direção ao Inalcançável",
        "why": "+12% Taxa Crítica, +60% Dano e +1 SP ao ativar Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Corte, Mares Partidos",
        "Quando o Senhor dos Raios ataca, o multiplicador de Dano nos inimigos adjacentes ao inimigo-alvo aumenta em uma quantidade extra igual a 25% do multiplicador de Dano contra o inimigo-alvo principal."
      ],
      [
        "E2 · Golpe, Céus Esmagados",
        "Depois que o Senhor dos Raios age, o Dano causado pelo ATQ Básico, pela Perícia e pela Perícia Suprema de Jing Yuan aumenta em 20% por 2 rodada(s)."
      ],
      [
        "E3 · Ataque, Sóis Subjulgados",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Giro, Estrelas Cercadas",
        "A cada golpe do Senhor dos Raios quando ele age, Jing Yuan regenera 2 de Energia."
      ],
      [
        "E5 · Marcha, Bens Saqueados",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Varrer, Almas Ceifadas",
        "Cada golpe lançado pelo Senhor dos Raios ao agir tornará o inimigo-alvo Vulnerável. Quando Vulneráveis, inimigos recebem 12% a mais de Dano até o final da rodada atual do Senhor dos Raios, acumulando em até 3 vez(es)."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Erudição com cobertura elemental Raio.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "blade",
    "name": "Blade",
    "epithet": "Caminho da Destruição",
    "rarity": 5,
    "element": "Vento",
    "path": "Destruição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1358,
      "atk": 543,
      "def": 485,
      "spd": 97
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Vento% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Blade (5★ Vento · Destruição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Blade segue o Caminho da Destruição com elemento Vento, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Blade na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Espada Fragmentada",
        "text": "Causa Dano de Vento leve a um inimigo."
      },
      {
        "kind": "skill",
        "name": "Paisagem Infernal",
        "text": "Consome PV para aprimorar o ATQ Básico, e a rodada atual não termina ao usar essa Perícia."
      },
      {
        "kind": "ultimate",
        "name": "Sentença de Morte",
        "text": "Faz com que os PV atuais fiquem em 50% dos PV máximos, causa Dano de Vento massivo a um único inimigo e Dano de Vento aos alvos adjacentes."
      },
      {
        "kind": "talent",
        "name": "Presente de Shuhu",
        "text": "Quando os PV de Blade diminuem, ele ganha 1 acúmulo de Carga. Ao atingir a Carga máxima, realiza um Ataque Extra, causando Dano de Vento a todas as unidades inimigas, restaurando PV e consumindo todas as Cargas."
      },
      {
        "kind": "technique",
        "name": "Vento do Carma",
        "text": "Ataca o inimigo. Após entrar em combate, consome seus próprios PV para causar Dano de Vento a todos os inimigos."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Vento do Carma antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Paisagem Infernal conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Sentença de Morte na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Na Queda de um Aeon",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +64% ATQ e +24% Dano após Quebra."
      },
      {
        "name": "Onde os Sonhos Devem Repousar",
        "why": "Opção 5★ de altíssimo Efeito de Quebra (+60%) e Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · A Lâmina Corta Mais Fundo no Inferno",
        "A Perícia Suprema de Blade causa Dano aumentado adicional a um único inimigo-alvo, com um aumento igual a 150% do total de PV que Blade perdeu na batalha atual. O total de PV que Blade perdeu na batalha atual tem um..."
      ],
      [
        "E2 · Dez Mil Mágoas de Um Sonho Destruído",
        "Quando Blade está no estado de Paisagem Infernal, sua Chance de CRIT aumenta em 15%."
      ],
      [
        "E3 · A Lâmina Temperada Sangra da Tonalidade Mais Gelada",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Rejeitado pela Morte, Infectado com Vida",
        "Quando a porcentagem dos PV atuais de Blade chegam a 50% ou menos de seus PV máximos, aumenta os PV máximos dele em 20%. Acumula até 2 vez(es)."
      ],
      [
        "E5 · Morte Pelo Olhar dos Dez Senhores",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Renascido em uma Casca Vazia",
        "O número máximo de acúmulos de Carga é reduzido para 4. O Dano de um Ataque Extra ativado pelo Talento é aumentado adicionalmente em 50% dos PV máximos de Blade."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Destruição com cobertura elemental Vento.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "sushang",
    "name": "Sushang",
    "epithet": "Caminho da Caça",
    "rarity": 4,
    "element": "Físico",
    "path": "Caça",
    "archetype": "Ataque Extra (FuA)",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 917,
      "atk": 564,
      "def": 418,
      "spd": 107
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Físico% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Sushang (4★ Físico · Caça) desempenha papel de Ataque Extra (FuA) com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Sushang segue o Caminho da Caça com elemento Físico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Sushang na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Arte do Espadachim das Nuvens: Brilho Estelar",
        "text": "Causa Dano Físico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Arte do Espadachim das Nuvens: Queda Montanhosa",
        "text": "Causa Dano Físico a um inimigo, com poucas chances de ativar Postura da Espada. Se o inimigo tiver Quebra de Fraqueza, a ativação da Postura da Espada é garantida."
      },
      {
        "kind": "ultimate",
        "name": "Forma de Taixu: Anúncio do Amanhecer",
        "text": "Causa Dano Físico massivo a um único inimigo, aprimora o efeito da Postura da Espada e realiza uma ação imediatamente."
      },
      {
        "kind": "talent",
        "name": "Lâmina Dançante",
        "text": "Quando um inimigo no campo tem sua Fraqueza Quebrada, a VEL desta personagem aumenta."
      },
      {
        "kind": "technique",
        "name": "Arte do Espadachim das Nuvens: Grito de Guerra",
        "text": "Ataca o inimigo. Depois de entrar em batalha, causa Dano Físico leve a todos os inimigos."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Arte do Espadachim das Nuvens: Grito de Guerra antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Arte do Espadachim das Nuvens: Queda Montanhosa conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Forma de Taixu: Anúncio do Amanhecer na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Percorrendo o Mar Estelar",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta com +16–32% Taxa Crítica e +40% ATQ."
      },
      {
        "name": "Eu Me Aventuro para Caçar",
        "why": "Assinatura 5★ com Taxa Crítica e até 54% de DEF ignorada na Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Cortar Facilmente",
        "Após usar a Perícia contra um inimigo com Quebra de Fraqueza, regenera 1 Ponto de Perícia."
      ],
      [
        "E2 · Refino pela Labuta",
        "Depois que a Postura da Espada é ativada, o Dano recebido por Sushang é reduzido em 20% por 1 rodada."
      ],
      [
        "E3 · Surgir da Fama",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Golpeie com o Coração",
        "Aumenta em 40% o Efeito de Quebra de Sushang."
      ],
      [
        "E5 · Prevalecer por Taixu",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Permanecer Como Água",
        "O Bônus de VEL do Talento é acumulável e pode acumular até 2 vezes. Adicionalmente, após entrar em batalha, Sushang imediatamente ganha 1 acúmulo do Bônus de VEL do seu Talento."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Caça com cobertura elemental Físico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "yukong",
    "name": "Yukong",
    "epithet": "Caminho da Harmonia",
    "rarity": 4,
    "element": "Imaginário",
    "path": "Harmonia",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 917,
      "atk": 599,
      "def": 374,
      "spd": 107
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Imaginário% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Yukong (4★ Imaginário · Harmonia) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Yukong segue o Caminho da Harmonia com elemento Imaginário, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Yukong na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Atiradora de Flechas",
        "text": "Causa Dano Imaginário leve a um inimigo."
      },
      {
        "kind": "skill",
        "name": "Saudação Encorajadora",
        "text": "Obtêm 2 acúmulos de Arco Estrondoso. Aumenta o ATQ de todos os aliados quando Arco Estrondoso está ativo nesta personagem."
      },
      {
        "kind": "ultimate",
        "name": "Mergulho do Falcão",
        "text": "Quando Arco Estrondoso estiver ativo nesta personagem, aumenta a Chance de CRIT e o Dano CRIT de todos os aliados e causa Dano Imaginário massivo a um único inimigo."
      },
      {
        "kind": "talent",
        "name": "Sete Camadas, Uma Flecha",
        "text": "O ATQ Básico adicionalmente causa Dano leve, e o Dano de Redução de Tenacidade do seu ATQ Básico é aumentada. Esse efeito pode ser ativado novamente após 1 rodada passar."
      },
      {
        "kind": "technique",
        "name": "Caçador de Ventos",
        "text": "Aumenta a VEL de Movimento da unidade. Após atacar um inimigo e entrar na batalha, recebe 2 acúmulos de \"Arco Estrondoso\"."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Caçador de Ventos antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Saudação Encorajadora conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Mergulho do Falcão na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Dança! Dança! Dança!",
        "best": true,
        "why": "Adianta a ação de toda a equipe em +24% (S5) a cada Perícia Suprema."
      },
      {
        "name": "Para a Jornada do Amanhã",
        "why": "Opção 4★ S5 gratuita que entrega +32% ATQ e +30% Dano."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · Marechala Aérea",
        "No início da batalha, aumenta a VEL de todos os aliados em 10% por 2 rodada(s)."
      ],
      [
        "E2 · Comando Celeste",
        "Quando a energia atual de um aliado é igual ao seu limite de energia, Yukong regenera 5 de energia adicional. Este efeito só pode ser ativado uma vez para cada aliado. A contagem de ativação é reiniciada após Yukong..."
      ],
      [
        "E3 · Saraivada Torrencial",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Ecos Zefirinos",
        "Quando o \"Arco Estrondoso\" está ativado, Yukong causa 30% a mais de Dano a inimigos."
      ],
      [
        "E5 · Tiro Mortal Majestoso",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Arco da Trovoada",
        "Quando Yukong usa sua Perícia Suprema, ela ganha imediatamente 1 acúmulo(s) de \"Arco Estrondoso\"."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Harmonia com cobertura elemental Imaginário.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "fu-xuan",
    "name": "Fu Xuan",
    "epithet": "Caminho da Preservação",
    "rarity": 5,
    "element": "Quântico",
    "path": "Preservação",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1474,
      "atk": 465,
      "def": 606,
      "spd": 100
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Bônus de Cura% / DEF% / PV%",
      "feet": "Velocidade (134–160+)",
      "sphere": "Vida% ou DEF%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Fu Xuan (5★ Quântico · Preservação) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Fu Xuan segue o Caminho da Preservação com elemento Quântico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Fu Xuan na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Explosão Supernova",
        "text": "Causa Dano Quântico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Conhecida pelas Estrelas, Exibida pelos Corações",
        "text": "Ativa a Matriz de Presciência. O Dano recebido pelos aliados de Fu Xuan é Distribuído com ela. Além disso, aumenta a Chance de CRIT e os PV máximos de todos os aliados."
      },
      {
        "kind": "ultimate",
        "name": "Os Lamentos de Muitos Transformaram-se em Um",
        "text": "Causa Dano Quântico a todos os inimigos e aumenta a contagem de ativação do Talento de Fu Xuan."
      },
      {
        "kind": "talent",
        "name": "Das Sombras à Alegria",
        "text": "Enquanto Fu Xuan estiver ativa em batalha, o Dano recebido pela equipe inteira é reduzido. Quando os PV dela estiverem baixos, ela automaticamente restaura seus próprios PV com base na porcentagem de PV já perdidos. Este efeito pode ter até 2..."
      },
      {
        "kind": "technique",
        "name": "Da Sorte Vem o Destino",
        "text": "Ativa uma Barreira. Aliados não entrarão em batalha quando forem atacados por inimigos. Entrar em batalha ativará a Matriz de Presciência automaticamente."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Da Sorte Vem o Destino antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Conhecida pelas Estrelas, Exibida pelos Corações conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Os Lamentos de Muitos Transformaram-se em Um na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Tendência do Mercado Universal",
        "best": true,
        "why": "+32% DEF e aplica Queimadura ao ser atingido."
      },
      {
        "name": "Destino Inerentemente Injusto",
        "why": "+40% DEF, +40% Dano Crítico e aplica Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · Dominus Pacis",
        "O efeito de Conhecimento aumenta o Dano CRIT em 30%."
      ],
      [
        "E2 · Optimus Felix",
        "Se qualquer aliado-alvo for atingido por um golpe fatal enquanto a \"Matriz de Presciência\" estiver ativa, todos os aliados-alvo que forem atingidos por um golpe fatal durante esta ação não serão derrubados e 70% de seus..."
      ],
      [
        "E3 · Ápice da Ligação",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Fortuna Stellaris",
        "Quando outros aliados sob a Matriz de Presciência são atacados, Fu Xuan regenera 5 de Energia."
      ],
      [
        "E5 · Árbitra Primordial",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Omnia Vita",
        "Assim que a Matriz de Presciência é ativada, ela manterá um registro com o valor total de PV perdidos por todos os membros da equipe na batalha atual. O Dano causado pela Perícia Suprema de Fu Xuan aumentará em 200%..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Preservação com cobertura elemental Quântico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "yanqing",
    "name": "Yanqing",
    "epithet": "Caminho da Caça",
    "rarity": 5,
    "element": "Gelo",
    "path": "Caça",
    "archetype": "Ataque Extra (FuA)",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 892,
      "atk": 679,
      "def": 412,
      "spd": 109
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Gelo% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Yanqing (5★ Gelo · Caça) desempenha papel de Ataque Extra (FuA) com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Yanqing segue o Caminho da Caça com elemento Gelo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Yanqing na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Espinho Congelado",
        "text": "Causa Dano de Gelo leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Espinho de Ferro Veloz",
        "text": "Causa Dano de Gelo a um único inimigo e ativa a Sincronia d'Alma de Ferro."
      },
      {
        "kind": "ultimate",
        "name": "Em Meio à Chuva de Bênçãos",
        "text": "Aumenta a Chance de CRIT de Yanqing. Aprimora a Sincronia d'Alma de Ferro e causa Dano de Gelo massivo a um único inimigo."
      },
      {
        "kind": "talent",
        "name": "Eu e a Espada Somos Um",
        "text": "Durante Sincronia d'Alma de Ferro, reduz a chance deste personagem ser atacado e aumenta a Chance de CRIT e Dano CRIT. Depois de atacar um inimigo, tem uma chance de realizar um Ataque Extra, causando Dano de Gelo com uma chance de causar..."
      },
      {
        "kind": "technique",
        "name": "A Verdadeira Espada",
        "text": "Depois que este personagem usa sua Técnica, no início da próxima batalha, aumenta o Dano causado por este personagem a inimigos-alvo com PV em 50% ou mais."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative A Verdadeira Espada antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Espinho de Ferro Veloz conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Em Meio à Chuva de Bênçãos na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Percorrendo o Mar Estelar",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta com +16–32% Taxa Crítica e +40% ATQ."
      },
      {
        "name": "Eu Me Aventuro para Caçar",
        "why": "Assinatura 5★ com Taxa Crítica e até 54% de DEF ignorada na Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Sabre Esbelto",
        "Quando Yanqing ataca um inimigo afligido com \"Congelamento\", ele causa 60% de seu ATQ como Dano de Gelo Adicional."
      ],
      [
        "E2 · Serenata do Supino",
        "Quando a Sincronia d'Alma de Ferro estiver ativa, a Taxa de Regeneração de Energia aumenta em 10% extra."
      ],
      [
        "E3 · Espada Erudita",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Perfuração Flamejante",
        "Quando os PV atuais estiverem em 80% ou mais, a PEN de RES a Gelo desta unidade aumenta em 12%."
      ],
      [
        "E5 · Conflito Crescente",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Ataque Rápido",
        "Se as melhorias de \"Sincronia d'Alma de Ferro\" ou da Perícia Suprema estiverem em efeito quando o inimigo for derrotado, a duração dessas melhorias é estendida em 1 rodada."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Caça com cobertura elemental Gelo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "guinaifen",
    "name": "Guinaifen",
    "epithet": "Caminho da Inexistência",
    "rarity": 4,
    "element": "Fogo",
    "path": "Inexistência",
    "archetype": "Debuff / Acheron",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 882,
      "atk": 582,
      "def": 441,
      "spd": 106
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Fogo% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Guinaifen (4★ Fogo · Inexistência) desempenha papel de Debuff / Acheron com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Guinaifen segue o Caminho da Inexistência com elemento Fogo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Guinaifen na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Chuva de Aplausos",
        "text": "Causa Dano de Fogo leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Recepção Escaldante",
        "text": "Causa Dano de Fogo a um único inimigo e Dano de Fogo leve a inimigos adjacentes, com altas chances de causar Queimadura a eles."
      },
      {
        "kind": "ultimate",
        "name": "Se Liga Nisso",
        "text": "Causa Dano de Fogo a todos os inimigos. Se os inimigos já estiverem com Queimadura, o estado de Queimadura causa Dano 1 vez extra."
      },
      {
        "kind": "talent",
        "name": "Benefícios do PatrAeon",
        "text": "Após o estado de Queimadura causar Dano no inimigo, há altas chances de aplicar Beijo de Fogo no inimigo."
      },
      {
        "kind": "technique",
        "name": "Demonstração de Habilidades",
        "text": "Ataca o inimigo. Depois de entrar em batalha, causa Dano de Fogo leve a um inimigo-alvo com altas chances de aplicar \"Beijo de Fogo\", com um total de 4 Rebotes."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Demonstração de Habilidades antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Recepção Escaldante conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Se Liga Nisso na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Determinação Brilha Como Gotas de Suor",
        "best": true,
        "why": "Reduz a DEF inimiga em -16% (S5) em qualquer ataque, inclusive Básico."
      },
      {
        "name": "Boa Noite e Durma Bem",
        "why": "Soma até +72% de Dano contra alvos com 3 penalidades."
      }
    ],
    "cavernPicks": [
      {
        "name": "Águia da Linha do Crepúsculo",
        "best": true,
        "why": "+25% de avanço de ação após cada Perícia Suprema."
      },
      {
        "name": "Mergulhadora Pioneira de Águas Mortas",
        "why": "Excelente conjunto ofensivo quando focado em dano crítico pessoal."
      }
    ],
    "planarPicks": [
      {
        "name": "Izumo Gensei e Reino Divino de Takama",
        "best": true,
        "why": "+12% ATQ e +12% Taxa Crítica com outro aliado da Inexistência."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "Garante ação no início do Ciclo 0 para plantar debuffs cedo."
      }
    ],
    "eidolons": [
      [
        "E1 · Comendo Macarrão Plantando Bananeira",
        "Ao usar a Perícia, há 100% de chance-base de reduzir a RES a Efeito do inimigo-alvo atacado em 10% por 2 rodada(s)."
      ],
      [
        "E2 · Escovando os Dentes Enquanto Assovia",
        "Quando um inimigo-alvo estiver com Queimadura, o multiplicador de Dano do estado de Queimadura aplicado pelo ATQ Básico ou Perícia de Guinaifen aumenta em 40%."
      ],
      [
        "E3 · Destruindo Pedras com o Peito",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Bloqueando Lanças com o Pescoço",
        "Toda vez que o estado de Queimadura infligido por Guinaifen causar Dano, Guinaifen regenera 2 de Energia."
      ],
      [
        "E5 · Engolindo Espadas",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Pegando Projéteis com as Mãos",
        "Aumenta o acúmulo máximo de Beijo de Fogo em 1."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Inexistência com cobertura elemental Fogo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "bailu",
    "name": "Bailu",
    "epithet": "Caminho da Abundância",
    "rarity": 5,
    "element": "Raio",
    "path": "Abundância",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1319,
      "atk": 562,
      "def": 485,
      "spd": 98
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Bônus de Cura% / DEF% / PV%",
      "feet": "Velocidade (134–160+)",
      "sphere": "Vida% ou DEF%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Bailu (5★ Raio · Abundância) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Bailu segue o Caminho da Abundância com elemento Raio, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Bailu na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Chute de Diagnóstico",
        "text": "Causa Dano de Raio leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Cantoria Entre as Nuvens",
        "text": "Restaura os PV de um único aliado, depois cura aleatoriamente outros aliados."
      },
      {
        "kind": "ultimate",
        "name": "Trovão Oportuno",
        "text": "Restaura os PV e concede Revigoramento ou prolonga a duração de Revigoramento de todos os aliados."
      },
      {
        "kind": "talent",
        "name": "Cabaça Cheia de Elixir",
        "text": "Quando um aliado com Revigoramento é atacado, restaura PV do aliado. Quando um aliado sofre um golpe fatal, Bailu restaura imediatamente os PV dele. Este efeito só pode ser ativado 1 vez por batalha."
      },
      {
        "kind": "technique",
        "name": "Passeio na Chuva",
        "text": "Depois que esta personagem usa sua Técnica, no início da próxima batalha, todos os aliados recebem Revigoramento."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Passeio na Chuva antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Cantoria Entre as Nuvens conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Trovão Oportuno na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Troca Equivalente",
        "best": true,
        "why": "Cone 4★ S5 gratuito: injeta +16 de Energia em aliados abaixo de 50%."
      },
      {
        "name": "O Que É Real?",
        "why": "Cone 4★ S5 gratuito com +48% Efeito de Quebra e autocura."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · Aqua Ambrosiana",
        "Se os PV atuais do aliado-alvo forem igual aos PV máximos dele quando o Revigoramento acabar, regenera 8 de Energia extra para esse alvo."
      ],
      [
        "E2 · Sono Sílfico",
        "Após usar sua Perícia Suprema, aumenta em mais 15% a Cura Realizada de Bailu por 2 rodada(s)."
      ],
      [
        "E3 · Opulência Onisciente",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Extração Maléfica",
        "Toda a cura fornecida pela Perícia faz com que o recipiente cause 10% a mais de Dano por 2 rodada(s). Este efeito pode se acumular até 3 vez(es)."
      ],
      [
        "E5 · Preocupações Minguantes",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Gota de Divindade Dracônica",
        "Bailu pode curar aliados que recebem um golpe fatal mais 1 vez(es) em uma única batalha."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Abundância com cobertura elemental Raio.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "jingliu",
    "name": "Jingliu",
    "epithet": "Caminho da Destruição",
    "rarity": 5,
    "element": "Gelo",
    "path": "Destruição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1435,
      "atk": 679,
      "def": 485,
      "spd": 96
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Gelo% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Jingliu (5★ Gelo · Destruição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Jingliu segue o Caminho da Destruição com elemento Gelo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Jingliu na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Brilho da Lua Luzente",
        "text": "Causa Dano de Gelo leve a um único inimigo-alvo."
      },
      {
        "kind": "skill",
        "name": "Clarão Transcendente",
        "text": "Causa Dano de Gelo a um inimigo-alvo e obtém 1 acúmulo de Sizígia."
      },
      {
        "kind": "ultimate",
        "name": "Fluxonírico Florefêmero",
        "text": "Causa Dano de Gelo massivo a um inimigo-alvo e causa Dano de Gelo aos alvos adjacentes. Obtém 1 acúmulo de Sizígia."
      },
      {
        "kind": "talent",
        "name": "Transmigração Crescente",
        "text": "Ao estar em posse de 2 acúmulos de Sizígia, Jingliu entra no estado de Transmigração Espectral Avançando Ação em 100%, aumentando sua Chance de CRIT e Aprimorando sua Perícia. Usar um ataque neste estado consome os PV de todos os outros aliados e..."
      },
      {
        "kind": "technique",
        "name": "Brilho da Verdade",
        "text": "Cria uma Dimensão Especial em volta da unidade. Inimigos dentro desta dimensão sofrerão \"Congelamento\". Após entrar em combate com inimigos nesta dimensão, este personagem recupera Energia e obtém 1 acúmulo de \"Sizígia\" com altas chances de aplicar..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Brilho da Verdade antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Clarão Transcendente conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Fluxonírico Florefêmero na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Na Queda de um Aeon",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +64% ATQ e +24% Dano após Quebra."
      },
      {
        "name": "Onde os Sonhos Devem Repousar",
        "why": "Opção 5★ de altíssimo Efeito de Quebra (+60%) e Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Queda Lunar nos Portões de Tianguan",
        "Aumenta o Dano CRIT de Jingliu em 24% pela(s) próxima(s) 1 rodada(s) quando usa sua Perícia Aprimorada ou sua Perícia Suprema. Se apenas um alvo inimigo for atacado, o alvo receberá adicionalmente Dano de Gelo igual a..."
      ],
      [
        "E2 · Sombras Crescentes Sobre a Constelação de Qixing",
        "Após usar a Perícia Suprema, aumenta o Dano da próxima Perícia Aprimorada em 80%."
      ],
      [
        "E3 · Neblina Mercurial da Crescente",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Brilho da Lança Lunar",
        "Durante o estado de Transmigração Espectral, o ATQ obtido por consumir os PV dos aliados é adicionalmente aumentado em 90% do total de PV consumido por toda a equipe. O limite para o aumento de ATQ feito dessa forma..."
      ],
      [
        "E5 · Brilho Noturno Estelar",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Esfera Esvaziada pelo Vazio",
        "Quando Jingliu entra no estado de Transmigração Espectral, o limite de acúmulos de Sizígia aumenta em 1, e Jingliu obtém 1 acúmulo(s) de Sizígia. Enquanto estiver no estado de Transmigração Espectral, seu Dano CRIT..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Destruição com cobertura elemental Gelo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "dan-heng-il",
    "name": "Dan Heng · Embebidor Lunae",
    "epithet": "Caminho da Destruição",
    "rarity": 5,
    "element": "Imaginário",
    "path": "Destruição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1241,
      "atk": 698,
      "def": 363,
      "spd": 102
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Imaginário% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Dan Heng · Embebidor Lunae (5★ Imaginário · Destruição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Dan Heng · Embebidor Lunae segue o Caminho da Destruição com elemento Imaginário, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Dan Heng · Embebidor Lunae na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Lótus Beneficente",
        "text": "Causa Dano Imaginário leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Dracore Libre",
        "text": "Aprimora o ATQ Básico Lótus Beneficente para Transcendência, Lança Divina ou Salto Fulgurante."
      },
      {
        "kind": "ultimate",
        "name": "A Água Celeste Ablui Tudo",
        "text": "Causa Dano Imaginário massivo a um único inimigo, causa Dano Imaginário a alvos adjacentes, e ganha 2 Squama Sacrosancta, que podem anular o consumo de Pontos de Perícia de Dan Heng - Embebidor Lunae. Consumir Squama Sacrosancta é considerado o..."
      },
      {
        "kind": "talent",
        "name": "Coração Íntegro",
        "text": "Aumenta o Dano para cada golpe realizado. Este efeito é acumulável e dura até o fim da rodada deste personagem."
      },
      {
        "kind": "technique",
        "name": "Prismadracônico Amaina-Céus",
        "text": "Entra no estado de Dragão Saltitante. Atacar fará com que esse personagem se mova para frente rapidamente uma certa distância e ataque todos os inimigos tocados. Após entrar em combate ao atacar inimigos, causa Dano Imaginário a todos os inimigos, e..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Prismadracônico Amaina-Céus antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Dracore Libre conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare A Água Celeste Ablui Tudo na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Na Queda de um Aeon",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +64% ATQ e +24% Dano após Quebra."
      },
      {
        "name": "Onde os Sonhos Devem Repousar",
        "why": "Opção 5★ de altíssimo Efeito de Quebra (+60%) e Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Conectado ao Céu",
        "Aumenta a contagem acumulável de Coração Íntegro em 4, e ganha 1 acúmulo extra de Coração Íntegro por cada golpe durante o ataque."
      ],
      [
        "E2 · Império nas Nuvens",
        "Depois de usar sua Perícia Suprema, a ação de Dan Heng - Embebidor Lunae é Avançada Adiante em 100% e ganha 1 \"Squama Sacrosancta\" extra."
      ],
      [
        "E3 · Trajado com Nuvens",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Bênção Zefirina",
        "O efeito de melhoria concedido por \"Rugido Soberano\" dura até o final da próxima rodada desta unidade."
      ],
      [
        "E5 · A Queda é o Orgulho",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Reinado, Retornado",
        "Depois que qualquer outro personagem aliado usa sua Perícia Suprema, a PEN de RES a Imaginário do próximo \"Salto Fulgurante\" de Dan Heng - Embebidor Lunae aumenta em 20%. Este efeito pode acumular até 3 vez(es)."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Destruição com cobertura elemental Imaginário.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "xueyi",
    "name": "Xueyi",
    "epithet": "Caminho da Destruição",
    "rarity": 4,
    "element": "Quântico",
    "path": "Destruição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1058,
      "atk": 599,
      "def": 396,
      "spd": 103
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Quântico% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Xueyi (4★ Quântico · Destruição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Xueyi segue o Caminho da Destruição com elemento Quântico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Xueyi na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Sovela Quebra-mara",
        "text": "Causa Dano Quântico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Obliteração de Iniquidade",
        "text": "Causa Dano Quântico a um único inimigo e Dano Quântico leve a inimigos adjacentes a ele."
      },
      {
        "kind": "ultimate",
        "name": "Castigo Divino",
        "text": "Causa Dano Quântico massivo a um único inimigo. Este ataque ignora Tipos de Fraqueza e reduz a Tenacidade do alvo. Quanto mais Tenacidade é reduzida, mais alto é o Dano causado."
      },
      {
        "kind": "talent",
        "name": "Perpetuação Cármica",
        "text": "Quando Xueyi ou seus aliados reduzem a Tenacidade do inimigo, ela ganha acúmulos de Carma. Quando Carma atingir o número máximo de acúmulos, ativa imediatamente um Ataque Extra causando Dano Quântico leve a um único inimigo-alvo, saltando por 3..."
      },
      {
        "kind": "technique",
        "name": "Execução Sumária",
        "text": "Ataca o inimigo. Depois de entrar em batalha, causa Dano Quântico leve a todos os inimigos."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Execução Sumária antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Obliteração de Iniquidade conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Castigo Divino na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Na Queda de um Aeon",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +64% ATQ e +24% Dano após Quebra."
      },
      {
        "name": "Onde os Sonhos Devem Repousar",
        "why": "Opção 5★ de altíssimo Efeito de Quebra (+60%) e Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Dvesha, Inibida",
        "Aumenta em 40% o Dano causado pelo Ataque Extra do Talento."
      ],
      [
        "E2 · Klesha, Rompida",
        "O Ataque Extra do Talento reduz a Tenacidade inimiga independente dos Tipos de Fraqueza. Ao mesmo tempo, recupera os PV de Xueyi em uma quantidade igual a 5% dos PV máximos dela. Ao aplicar Quebra de Fraqueza, ativa o..."
      ],
      [
        "E3 · Duhkha, Cessada",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Carma, Partido",
        "Ao usar a Perícia Suprema, o Efeito de Quebra aumenta em 40% por 2 rodada(s)."
      ],
      [
        "E5 · Deva, Encantada",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Samsara, Dominada",
        "O limite de acúmulo máximo para Carma reduzido para 6."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Destruição com cobertura elemental Quântico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "hanya",
    "name": "Hanya",
    "epithet": "Caminho da Harmonia",
    "rarity": 4,
    "element": "Físico",
    "path": "Harmonia",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 917,
      "atk": 564,
      "def": 352,
      "spd": 110
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Físico% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Hanya (4★ Físico · Harmonia) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Hanya segue o Caminho da Harmonia com elemento Físico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Hanya na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Pincel do Oráculo",
        "text": "Causa Dano Físico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Samsara, Bloqueada",
        "text": "Causa Dano Físico a um único inimigo e aplica Fardo a ele. Para cada 2 ATQs Básicos, Perícias ou Perícias Supremas que aliados utilizarem contra um inimigo com Fardo, os aliados recuperarão 1 Ponto de Perícia."
      },
      {
        "kind": "ultimate",
        "name": "Decreto dos Três Senhores, Todos Devem Obedecer",
        "text": "Aumenta a VEL e o ATQ de um aliado."
      },
      {
        "kind": "talent",
        "name": "Sanção",
        "text": "Quando um aliado alvo usa um ATQ Básico, uma Perícia ou uma Perícia Suprema em um inimigo-alvo afligido com \"Fardo\", o Dano causado aumenta."
      },
      {
        "kind": "technique",
        "name": "Julgamento do Submundo",
        "text": "Ataca o inimigo. Ao entrar na batalha, aplica Fardo equivalente ao aplicado pela Perícia a um inimigo aleatório."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Julgamento do Submundo antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Samsara, Bloqueada conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Decreto dos Três Senhores, Todos Devem Obedecer na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Dança! Dança! Dança!",
        "best": true,
        "why": "Adianta a ação de toda a equipe em +24% (S5) a cada Perícia Suprema."
      },
      {
        "name": "Para a Jornada do Amanhã",
        "why": "Opção 4★ S5 gratuita que entrega +32% ATQ e +30% Dano."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · Um Coração",
        "Quando um aliado-alvo com o efeito da Perícia Suprema de Hanya derrotar um inimigo, a ação de Hanya é Avançada Adiante em 15%. Este efeito só pode ser ativado 1 vez(es) por rodada."
      ],
      [
        "E2 · Duas Visualizações",
        "Após usar a Perícia, a VEL deste personagem aumenta em 20% por 1 rodada(s)."
      ],
      [
        "E3 · Três Tentações",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Quatro Verdades",
        "A duração da Perícia Suprema é estendida por mais 1 rodada(s)."
      ],
      [
        "E5 · Cinco Skandhas",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Seis Reverências",
        "Aumenta o efeito de Bônus de Dano do Talento em um adicional de 10%."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Harmonia com cobertura elemental Físico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "huohuo",
    "name": "Huohuo",
    "epithet": "Caminho da Abundância",
    "rarity": 5,
    "element": "Vento",
    "path": "Abundância",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1358,
      "atk": 601,
      "def": 509,
      "spd": 98
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Bônus de Cura% / DEF% / PV%",
      "feet": "Velocidade (134–160+)",
      "sphere": "Vida% ou DEF%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Huohuo (5★ Vento · Abundância) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Huohuo segue o Caminho da Abundância com elemento Vento, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Huohuo na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Estandarte: Invoca-Tempestades",
        "text": "Causa Dano de Vento leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Talismã: Proteção",
        "text": "Remove 1 penalidade de um aliado e restaura os PV daquele aliado e dos aliados adjacentes a ele."
      },
      {
        "kind": "ultimate",
        "name": "Rabin: Dominação Espiritual",
        "text": "Regenera a Energia de todos os aliados (excluindo esta unidade) e aumenta o ATQ deles."
      },
      {
        "kind": "talent",
        "name": "Possessão: Metafluxo Etéreo",
        "text": "Huohuo ganha Provisão Divina depois de usar sua Perícia. Se Huohuo possuir Vida Sacrificada no início da rodada de um aliado ou quando um aliado usa sua Perícia Suprema, restaura os PV do aliado. Ao mesmo tempo, todos os aliados com PV baixos..."
      },
      {
        "kind": "technique",
        "name": "Demônio: Destituição do Mal",
        "text": "Deixa inimigos próximos Horrorizados. Ao entrar numa luta com inimigos Horrorizados, há altas chances de aplicar redução de ATQ nos inimigos-alvos."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Demônio: Destituição do Mal antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Talismã: Proteção conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Rabin: Dominação Espiritual na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Troca Equivalente",
        "best": true,
        "why": "Cone 4★ S5 gratuito: injeta +16 de Energia em aliados abaixo de 50%."
      },
      {
        "name": "O Que É Real?",
        "why": "Cone 4★ S5 gratuito com +48% Efeito de Quebra e autocura."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · Ancorada ao Receptáculo, Espectros Aninhados",
        "A duração da Provisão Divina produzida pelo Talento é estendida em 1 rodada(s). Quando Huohuo possui Provisão Divina, a VEL de todos os aliados aumenta em 12%."
      ],
      [
        "E2 · Selada no Rabin, Espectro Subjugado",
        "Se Huohuo possuir \"Provisão Divina\" quando um aliado-alvo for atingido por um golpe fatal, o aliado não será derrubado, e seus PV serão imediatamente restaurados em uma quantidade igual a 50% dos seus PV máximos. Isso..."
      ],
      [
        "E3 · Amaldiçoada pelo Destino, Mariposas às Chamas",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Presa à Vida, Atada à Contenda",
        "Ao curar um aliado-alvo com a Perícia ou o Talento, quanto menos PV o aliado-alvo tiver no momento, maior a cura que ele receberá. O aumento máximo de cura fornecido por Huohuo é 80%."
      ],
      [
        "E5 · Exigido pelo Decreto, Males Expulsos",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Tecido em Conjunto, Adesão Eterna",
        "Ao curar um aliado-alvo, aumenta o Dano causado pelo aliado-alvo em 50% por 2 rodada(s)."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Abundância com cobertura elemental Vento.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "yunli",
    "name": "Yunli",
    "epithet": "Caminho da Destruição",
    "rarity": 5,
    "element": "Físico",
    "path": "Destruição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1358,
      "atk": 679,
      "def": 460,
      "spd": 94
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Físico% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Yunli (5★ Físico · Destruição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Yunli segue o Caminho da Destruição com elemento Físico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Yunli na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Salto dos Ventos Rodopiantes",
        "text": "Causa Dano Físico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Terremoto de Lâminas",
        "text": "Restaura os PV desta unidade. Causa Dano Físico a uma unidade inimiga e Dano Físico leve aos alvos adjacentes."
      },
      {
        "kind": "ultimate",
        "name": "Amarras da Terra, Quebra de Éter",
        "text": "Entra em \"Apara\" e provoca todos os inimigos. Ao atacar durante este período, ativa um Contra-Ataque poderoso e causa Dano Físico ao atacante e alvos adjacentes. Então, causa Dano Físico leve a um único inimigo-alvo que ricocheteia 6 vezes. Se..."
      },
      {
        "kind": "talent",
        "name": "Forja Fulgurante",
        "text": "Quando Yunli é atacada por qualquer inimigo-alvo, ela adicionalmente regenera Energia e realiza imediatamente um Contra-Ataque, causando Dano Físico ao atacante e Dano Físico leve aos alvos adjacentes."
      },
      {
        "kind": "technique",
        "name": "Predecessor Posterior",
        "text": "Esta unidade ganha o efeito de Sentinela, durando por 20 segundos. Durante este tempo, ao entrar em combate atacando inimigos ou recebendo um ataque, utiliza imediatamente \"Intuito: Abatedora\" em um inimigo aleatório."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Predecessor Posterior antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Terremoto de Lâminas conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Amarras da Terra, Quebra de Éter na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Na Queda de um Aeon",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +64% ATQ e +24% Dano após Quebra."
      },
      {
        "name": "Onde os Sonhos Devem Repousar",
        "why": "Opção 5★ de altíssimo Efeito de Quebra (+60%) e Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Lâmina Experiente Livre de Mácula",
        "Aumenta o Dano causado por \"Intuito: Corte\" e \"Intuito: Abatedora\" em 20%. Aumenta o número de ocorrências adicionais de Dano para \"Intuito: Abatedora\" em 3."
      ],
      [
        "E2 · Primeira Luz do Alvorecer",
        "Ao causar Dano ao utilizar um Contra-Ataque, ignora 20% da DEF do alvo."
      ],
      [
        "E3 · Domínio do Ferro",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Canção de Ferro do Artesão",
        "Após utilizar \"Intuito: Corte\" ou \"Intuito: Abatedora\", aumenta a RES a Efeito dessa unidade em 50%, durando por 1 rodada(s)."
      ],
      [
        "E5 · A Lâmina Ancestral Sobrevive a Tudo",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Caminho da Lâmina, Vozes da Cítara",
        "Enquanto \"Apara\" está ativa, se um inimigo usar ativamente suas habilidades, independentemente se ele atacar Yunli ou não, \"Intuito: Abatedora\" será ativado e o efeito de \"Apara\" será removido. Ao causar Dano através do..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Destruição com cobertura elemental Físico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "7-de-marco",
    "name": "7 de Março",
    "epithet": "Caminho da Caça",
    "rarity": 4,
    "element": "Imaginário",
    "path": "Caça",
    "archetype": "Ataque Extra (FuA)",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1058,
      "atk": 564,
      "def": 441,
      "spd": 102
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Imaginário% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "7 de Março (4★ Imaginário · Caça) desempenha papel de Ataque Extra (FuA) com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "7 de Março segue o Caminho da Caça com elemento Imaginário, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha 7 de Março na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Minha Espada Eletrocuta Demônios",
        "text": "Causa Dano Imaginário leve a um único inimigo e ganha 1 ponto(s) de Carga."
      },
      {
        "kind": "skill",
        "name": "Shifu, É Hora do Chá!",
        "text": "Faz com que um único aliado se torne \"Shifu\". Ao utilizar ATQ Básico ou causar Dano de ATQ Básico Aprimorado, aciona o efeito correspondente ao Caminho do \"Shifu\": A Erudição, A Destruição, A Caça, A Recordação, A Euforia: causa Dano Adicional com..."
      },
      {
        "kind": "ultimate",
        "name": "7 de Março, a Maior das Heroínas",
        "text": "Causa Dano Imaginário a um único inimigo e aumenta os Golpes por Ação e a chance de Dano do próximo ATQ Básico Aprimorado."
      },
      {
        "kind": "talent",
        "name": "Shifu, Eu Ascendi!",
        "text": "Depois que o Shifu usa um ataque ou Perícia Suprema, 7 de Março ganha Carga. Quando os pontos de Carga atingem 7, 7 de Março age imediatamente e aumenta o Dano causado por ela. O ATQ Básico dela é Aprimorado."
      },
      {
        "kind": "technique",
        "name": "Banquete de Uma Só Vez",
        "text": "Sempre que um aliado usa uma Técnica, 7 de Março ganha uma Carga ao entrar na próxima batalha. Utilizar a Técnica regenera Energia ao entrar na próxima batalha."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Banquete de Uma Só Vez antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Shifu, É Hora do Chá! conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare 7 de Março, a Maior das Heroínas na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Percorrendo o Mar Estelar",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta com +16–32% Taxa Crítica e +40% ATQ."
      },
      {
        "name": "Eu Me Aventuro para Caçar",
        "why": "Assinatura 5★ com Taxa Crítica e até 54% de DEF ignorada na Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Minha Espada Agita o Brilho Estelar",
        "Quando o Shifu estiver em campo, aumenta a VEL de 7 de Março em 10%."
      ],
      [
        "E2 · Lâmina que Dança na Luta de Ondas",
        "Depois que o Shifu usar ATQ Básico ou Perícia para atacar um inimigo-alvo, 7 de Março utiliza um Ataque Extra imediatamente e causa Dano Imaginário igual a 60% do ATQ de 7 de Março ao alvo principal deste ataque...."
      ],
      [
        "E3 · Astúcia Afiada na Valentia Marcial",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Ser Fabulosa Nunca Assusta",
        "No início da rodada, regenera 5 de Energia."
      ],
      [
        "E5 · Doçuras da Lâmina, Amargores do Açúcar",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Eu, a Maioral à Vista",
        "Depois de usar a Perícia Suprema, aumenta o Dano CRIT causado pelo próximo ATQ Básico Aprimorado em 50%."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Caça com cobertura elemental Imaginário.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "argenti",
    "name": "Argenti",
    "epithet": "Caminho da Erudição",
    "rarity": 5,
    "element": "Físico",
    "path": "Erudição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1047,
      "atk": 737,
      "def": 363,
      "spd": 103
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Físico% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Argenti (5★ Físico · Erudição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Argenti segue o Caminho da Erudição com elemento Físico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Argenti na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Perfume Efêmero",
        "text": "Causa Dano Físico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Justiça, Aqui Floresce",
        "text": "Causa Dano Físico leve a todos os inimigos."
      },
      {
        "kind": "ultimate",
        "name": "Pois Neste Jardim, a Beleza Suprema Concede",
        "text": "Consome 90 de Energia e causa Dano Físico a todos os inimigos."
      },
      {
        "kind": "talent",
        "name": "Objeto Sublime",
        "text": "Quando Argenti usa seu ATQ Básico, Perícia ou Perícia Suprema, ele regenera Energia e aumenta sua Chance de CRIT para cada inimigo-alvo atingido."
      },
      {
        "kind": "technique",
        "name": "Manifesto da Mais Pura Virtude",
        "text": "Inflige Confusão em todos os inimigos em uma área definida. Ao atacar um inimigo com Confusão para entrar em combate, causa Dano Físico leve a todos os inimigos e regenera energia de Argenti."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Manifesto da Mais Pura Virtude antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Justiça, Aqui Floresce conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Pois Neste Jardim, a Beleza Suprema Concede na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Cálculo Incessante",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +52% ATQ e +16% Velocidade em AoE."
      },
      {
        "name": "Em Direção ao Inalcançável",
        "why": "+12% Taxa Crítica, +60% Dano e +1 SP ao ativar Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Uma Lacuna no Reino da Estética",
        "Cada acúmulo de Apoteose aumenta o Dano CRIT adicionalmente em 4%."
      ],
      [
        "E2 · Humildade de Ágata",
        "Se o número de inimigos no campo é igual a 3 ou mais quando utilizar a Perícia Suprema, o ATQ aumenta em 40% por 1 rodada(s)."
      ],
      [
        "E3 · Glória do Caminho de Espinhos",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Devoção do Clarim",
        "No início da batalha, ganha 2 acúmulo(s) de Apoteose e aumenta o limite máximo de acúmulos do efeito do Talento em 2."
      ],
      [
        "E5 · Neve, de Algum Lugar no Cosmos",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · \"Vossa\" Resplandecência",
        "Ao usar a Perícia Suprema, ignora 30% da DEF do inimigo-alvo."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Erudição com cobertura elemental Físico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "dr-ratio",
    "name": "Dr. Ratio",
    "epithet": "Caminho da Caça",
    "rarity": 5,
    "element": "Imaginário",
    "path": "Caça",
    "archetype": "Ataque Extra (FuA)",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1047,
      "atk": 776,
      "def": 460,
      "spd": 103
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Imaginário% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Dr. Ratio (5★ Imaginário · Caça) desempenha papel de Ataque Extra (FuA) com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Dr. Ratio segue o Caminho da Caça com elemento Imaginário, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Dr. Ratio na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "A Mente É Poderosa",
        "text": "Causa Dano Imaginário leve a um único inimigo-alvo."
      },
      {
        "kind": "skill",
        "name": "Obstetrícia Intelectual",
        "text": "Causa Dano Imaginário a um único inimigo."
      },
      {
        "kind": "ultimate",
        "name": "Paradoxo Silogístico",
        "text": "Causa Dano Imaginário a um único inimigo-alvo e aplica Tolice do Sábio. Quando os aliados do Dr. Ratio atacam um alvo afligido com Tolice do Sábio, o Dr. Ratio realiza 1 Ataque Extra contra este alvo."
      },
      {
        "kind": "talent",
        "name": "Cogito, Ergo Sum",
        "text": "Ao usar a Perícia, há uma chance de realizar 1 instância de Ataque Extra contra o alvo, causando Dano Imaginário."
      },
      {
        "kind": "technique",
        "name": "Molde da Idolatria",
        "text": "Cria uma dimensão especial. Inimigos dentro dessa dimensão sofrem Provocação. Após entrar em combate com inimigos nesta dimensão, há uma alta chance de reduzir a VEL dos inimigos-alvo."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Molde da Idolatria antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Obstetrícia Intelectual conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Paradoxo Silogístico na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Percorrendo o Mar Estelar",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta com +16–32% Taxa Crítica e +40% ATQ."
      },
      {
        "name": "Eu Me Aventuro para Caçar",
        "why": "Assinatura 5★ com Taxa Crítica e até 54% de DEF ignorada na Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Quanto Maior a Subida, Maior a Queda",
        "A contagem máxima de acúmulos para o Rastro \"Soma\" aumenta em 4. Quando uma batalha começa, obtém imediatamente 4 acúmulos de Soma. É necessário desbloquear Soma antes."
      ],
      [
        "E2 · O Divino Está nos Detalhes",
        "Quando o Ataque Extra do seu Talento atinge um alvo, para cada penalidade no alvo, causa Dano Imaginário Adicional igual a 20% do ATQ do Dr. Ratio. Este efeito pode ser ativado até um máximo de 4 vez(es) durante cada..."
      ],
      [
        "E3 · Conhece-te a Ti Mesmo",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Ignorância É Uma Bênção",
        "Ao ativar o Talento, adicionalmente regenera 15 de Energia do Dr. Ratio."
      ],
      [
        "E5 · Sic Itur Ad Astra",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Vincit Omnia Veritas",
        "Aumenta adicionalmente a contagem de ativação para \"Tolice do Sábio\" em 1. O Dano causado pelo Ataque Extra do Talento aumenta em 50%."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Caça com cobertura elemental Imaginário.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "sparkle",
    "name": "Sparkle",
    "epithet": "Caminho da Harmonia",
    "rarity": 5,
    "element": "Quântico",
    "path": "Harmonia",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1397,
      "atk": 523,
      "def": 485,
      "spd": 101
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Quântico% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Sparkle (5★ Quântico · Harmonia) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Sparkle segue o Caminho da Harmonia com elemento Quântico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Sparkle na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Monodrama",
        "text": "Causa Dano Quântico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Mergulhadora de Sonhos",
        "text": "Aumenta o Dano CRIT de um aliado e sua ação é Avançada Adiante."
      },
      {
        "kind": "ultimate",
        "name": "A Heroína de Mil Faces",
        "text": "Recupera Pontos de Perícia para a equipe e habilita que o Bônus de Dano provido pelo Talento de Sparkle seja adicionalmente aprimorado."
      },
      {
        "kind": "talent",
        "name": "Pista Falsa",
        "text": "Aumenta o máximo de Pontos de Perícia da equipe. Sempre que um aliado consome Pontos de Perícia, permite que todos os aliados causem mais Dano."
      },
      {
        "kind": "technique",
        "name": "Narradora Nada Confiável",
        "text": "Usar a Técnica oferece a todos os aliados Desorientação. Personagens com Desorientação não serão detectados pelos inimigos, e entrar em batalha enquanto em Desorientação recupera Pontos de Perícia para os aliados."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Narradora Nada Confiável antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Mergulhadora de Sonhos conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare A Heroína de Mil Faces na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Dança! Dança! Dança!",
        "best": true,
        "why": "Adianta a ação de toda a equipe em +24% (S5) a cada Perícia Suprema."
      },
      {
        "name": "Para a Jornada do Amanhã",
        "why": "Opção 4★ S5 gratuita que entrega +32% ATQ e +30% Dano."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · Suspensão de Descrença",
        "O efeito de Criptografia concedido pela Perícia Suprema dura por 1 rodada extra. Todos os aliados com Criptografia têm seu ATQ aumentado em 40%."
      ],
      [
        "E2 · Puramente Fictício",
        "Cada acúmulo do efeito do Talento permite que os aliados ignorem adicionalmente 8% da DEF do alvo ao causar Dano."
      ],
      [
        "E3 · Sonho Impossível",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · A Vida É uma Aposta",
        "A Perícia Suprema recupera mais 1 de Ponto de Perícia. O Talento ainda aumenta adicionalmente o máximo de Pontos de Perícia em 1."
      ],
      [
        "E5 · Verdade Paraláctica",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Narrativa Polissêmica",
        "O efeito de Bônus de Dano CRIT fornecido pela Perícia aumenta adicionalmente em uma quantidade igual a 30% do Dano CRIT de Sparkle. Quando Sparkle usa sua Perícia, o efeito de Bônus de Dano CRIT da Perícia dela será..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Harmonia com cobertura elemental Quântico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "cisne-negro",
    "name": "Cisne Negro",
    "epithet": "Caminho da Inexistência",
    "rarity": 5,
    "element": "Vento",
    "path": "Inexistência",
    "archetype": "Debuff / Acheron",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1086,
      "atk": 659,
      "def": 485,
      "spd": 102
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Vento% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Cisne Negro (5★ Vento · Inexistência) desempenha papel de Debuff / Acheron com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Cisne Negro segue o Caminho da Inexistência com elemento Vento, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Cisne Negro na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Percepção, Amanhecer Silencioso",
        "text": "Causa Dano de Vento leve a um único inimigo e tem uma chance de aplicar Arcana ao alvo. Depois de atacar um alvo afligido com Cisalhamento de Vento, Sangramento, Queimadura ou Choque, existe uma chance respectiva de aplicar Arcana adicionalmente."
      },
      {
        "kind": "skill",
        "name": "Decadência, Falso Crepúsculo",
        "text": "Causa Dano de Vento leve a um único inimigo-alvo e a quaisquer alvos adjacentes, com uma alta chance de infligir Arcana nos alvos e reduzir a DEF deles."
      },
      {
        "kind": "ultimate",
        "name": "Bênção do Abraço de Outro Mundo",
        "text": "Inflige Epifania em todos os inimigos, aumentando o Dano que os alvos recebem em suas rodadas. Adicionalmente, possuir Arcana é considerado como possuir Cisalhamento de Vento, Sangramento, Queimadura ou Choque. Além disso, os acúmulos de Arcana não..."
      },
      {
        "kind": "talent",
        "name": "Capricho do Tear do Destino",
        "text": "Quando um inimigo-alvo recebe Dano Contínuo no início de cada rodada, há uma chance de ele ser afligido com Arcana. Ele recebe Dano de Vento Contínuo no início da rodada e Cisne Negro ativa efeitos adicionais com base no número de acúmulos de..."
      },
      {
        "kind": "technique",
        "name": "De Farsa à Verdade",
        "text": "Depois que essa Técnica é utilizada, no início da próxima batalha há uma chance alta de cada inimigo ser afligido com Arcana até que a aplicação de Arcana falhe."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative De Farsa à Verdade antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Decadência, Falso Crepúsculo conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Bênção do Abraço de Outro Mundo na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Determinação Brilha Como Gotas de Suor",
        "best": true,
        "why": "Reduz a DEF inimiga em -16% (S5) em qualquer ataque, inclusive Básico."
      },
      {
        "name": "Boa Noite e Durma Bem",
        "why": "Soma até +72% de Dano contra alvos com 3 penalidades."
      }
    ],
    "cavernPicks": [
      {
        "name": "Águia da Linha do Crepúsculo",
        "best": true,
        "why": "+25% de avanço de ação após cada Perícia Suprema."
      },
      {
        "name": "Mergulhadora Pioneira de Águas Mortas",
        "why": "Excelente conjunto ofensivo quando focado em dano crítico pessoal."
      }
    ],
    "planarPicks": [
      {
        "name": "Izumo Gensei e Reino Divino de Takama",
        "best": true,
        "why": "+12% ATQ e +12% Taxa Crítica com outro aliado da Inexistência."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "Garante ação no início do Ciclo 0 para plantar debuffs cedo."
      }
    ],
    "eidolons": [
      [
        "E1 · Sete Pilares da Sabedoria",
        "Enquanto Cisne Negro estiver ativa em batalha, inimigos com o estado de Cisalhamento de Vento, Sangramento, Queimadura ou Choque têm, respectivamente, sua RES a Vento, Físico, Fogo ou Raio reduzida em 25%."
      ],
      [
        "E2 · Não Chore por Mim, Cordeirinho",
        "Quando um inimigo-alvo afligido por \"Arcana\" for derrotado, há uma chance-base de 100% de infligir 6 acúmulo(s) de \"Arcana\" a alvos adjacentes."
      ],
      [
        "E3 · Assim na Terra como no Céu",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Em Lágrimas, Nós Presenteamos",
        "Enquanto estiverem no estado de Epifania, a RES a Efeito dos inimigos-alvo é reduzida em 10% e Cisne Negro regenera 8 de Energia no início da rodada desses alvos ou quando eles são derrotados. Essa Regeneração de..."
      ],
      [
        "E5 · Voo Migratório",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Panteão Misericordioso, Massas Lamentáveis",
        "Quando um inimigo-alvo é atacado pelos aliados da Cisne Negro, Cisne Negro tem uma chance-base de 65% de infligir 1 acúmulo de \"Arcana\" no alvo. Sempre que Cisne Negro infligir \"Arcana\" em um inimigo-alvo, há uma chance..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Inexistência com cobertura elemental Vento.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "vaga-lume",
    "name": "Vaga-lume",
    "epithet": "Caminho da Destruição",
    "rarity": 5,
    "element": "Fogo",
    "path": "Destruição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 814,
      "atk": 523,
      "def": 776,
      "spd": 104
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Fogo% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Vaga-lume (5★ Fogo · Destruição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Vaga-lume segue o Caminho da Destruição com elemento Fogo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Vaga-lume na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Ordem: Propulsão de Chamas",
        "text": "Causa Dano de Fogo leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Ordem: Bombardeio Aéreo",
        "text": "Consome uma parte dos PV desta unidade para regenerar Energia. Causa Dano de Fogo a um único inimigo. Faz com que a próxima ação do personagem seja Avançada Adiante."
      },
      {
        "kind": "ultimate",
        "name": "Vaga-lume Tipo-IV: Combustão Completa",
        "text": "Entra no estado de \"Combustão Completa\". A Ação de SAM é Avançada Adiante em 100%, ganha ATQ Básico Aprimorado e Perícia Aprimorada. Aumenta a VEL e a Eficiência de Quebra de Fraqueza desta unidade, e aumenta o Dano de Quebra recebido pelos..."
      },
      {
        "kind": "talent",
        "name": "Pironexus de Crisálida",
        "text": "Quanto menores os PV, menor o Dano recebido. Durante o estado de \"Combustão Completa\", o efeito de redução de Dano permanece em sua duração máxima, e a RES a Efeitos aumenta. Se a Energia estiver abaixo de 50% quando a batalha começar, a Energia..."
      },
      {
        "kind": "technique",
        "name": "Ordem Δ: Incineração Meteórica",
        "text": "Salta no ar e se move livremente. Após alguns segundos de movimento, mergulha e ataca todos os inimigos dentro do alcance. No início de cada onda, aplica Fraqueza contra Fogo a todos os inimigos e causa Dano de Fogo a eles."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Ordem Δ: Incineração Meteórica antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Ordem: Bombardeio Aéreo conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Vaga-lume Tipo-IV: Combustão Completa na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Na Queda de um Aeon",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +64% ATQ e +24% Dano após Quebra."
      },
      {
        "name": "Onde os Sonhos Devem Repousar",
        "why": "Opção 5★ de altíssimo Efeito de Quebra (+60%) e Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Em Crisálidas Avermelhadas, Já Tive Meu Descanso",
        "Ao usar a Perícia Aprimorada, ignora 15% da DEF do alvo. A Perícia Aprimorada não consome Pontos de Perícia."
      ],
      [
        "E2 · Em Queda Livre no Céu Estilhaçado",
        "Enquanto está em \"Combustão Completa\", usar o ATQ Básico Aprimorado ou a Perícia Aprimorada para derrotar um inimigo-alvo ou aplicar Quebra de Fraqueza a ele faz com que SAM ganhe imediatamente 1 rodada extra. Esse..."
      ],
      [
        "E3 · Sono Profundo Entre os Astros",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Sobre os Vaga-lumes Iluminados, Eu Logo Olho",
        "Enquanto está no estado de \"Combustão Completa\", aumenta a RES de Efeito de SAM em 50%."
      ],
      [
        "E5 · Das Noites Sem Sonhos, Eu Então Brilho",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · No Amanhã Findado, Eu Floresço",
        "Enquanto estiver em \"Combustão Completa\", aumenta a PEN de RES a Fogo em 20%. Ao usar o ATQ Básico Aprimorado ou a Perícia Aprimorada, aumenta a eficiência da Quebra de Fraqueza em 50%."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Destruição com cobertura elemental Fogo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "misha",
    "name": "Misha",
    "epithet": "Caminho da Destruição",
    "rarity": 4,
    "element": "Gelo",
    "path": "Destruição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1270,
      "atk": 599,
      "def": 396,
      "spd": 96
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Gelo% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Misha (4★ Gelo · Destruição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Misha segue o Caminho da Destruição com elemento Gelo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Misha na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "C-Com Licença, Por Favor!",
        "text": "Causa Dano de Gelo leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "S-Serviço de Quarto!",
        "text": "Causa Dano de Gelo a um inimigo e Dano de Gelo leve a inimigos adjacentes a ele. Além disso, aumenta os Golpes por Ação da próxima Perícia Suprema de Misha."
      },
      {
        "kind": "ultimate",
        "name": "V-Vou me Atrasar!",
        "text": "Causa Dano de Gelo leve a inimigos únicos. O ataque ricocheteia 3 vezes por padrão, até um máximo de 10 vezes. Antes que cada golpe acerte, há uma pequena chance de infligir Congelamento no alvo."
      },
      {
        "kind": "talent",
        "name": "Escapada Horológica",
        "text": "Para cada 1 Ponto de Perícia consumido por aliados, a próxima Perícia Suprema de Misha realiza mais Golpes por Ação, e Misha regenera sua Energia."
      },
      {
        "kind": "technique",
        "name": "Espere, Você É Tão Linda!",
        "text": "Cria uma dimensão especial que para todos os inimigos que estiverem dentro dela. Ao entrar em batalha contra inimigos na dimensão, a próxima Perícia Suprema de Misha causa mais Golpes por Ação."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Espere, Você É Tão Linda! antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use S-Serviço de Quarto! conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare V-Vou me Atrasar! na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Na Queda de um Aeon",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +64% ATQ e +24% Dano após Quebra."
      },
      {
        "name": "Onde os Sonhos Devem Repousar",
        "why": "Opção 5★ de altíssimo Efeito de Quebra (+60%) e Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Capricho Extravagante",
        "Ao usar a Perícia Suprema, para cada inimigo no campo, aumenta adicionalmente os Golpes por Ação da Perícia Suprema atual em 1 golpe(s), até um aumento máximo de 5 golpe(s)."
      ],
      [
        "E2 · Anseio da Juventude",
        "Antes do acerto de cada golpe da Perícia Suprema, existe uma chance-base de 24% de reduzir a DEF do alvo em 16% por 3 rodada(s)."
      ],
      [
        "E3 · Vestígio de Felicidade",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Visão de Afinidade",
        "Aumenta o Multiplicador de Dano de cada golpe da Perícia Suprema em 6%."
      ],
      [
        "E5 · Gênesis do Primeiro Amor",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Alienação do Sonho",
        "Ao usar a Perícia Suprema, aumenta o próprio Dano em 30%, durando até o final da rodada. Além disso, da próxima vez que a Perícia for utilizada, recupera 1 Ponto(s) de Perícia para a equipe."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Destruição com cobertura elemental Gelo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "jade",
    "name": "Jade",
    "epithet": "Caminho da Erudição",
    "rarity": 5,
    "element": "Quântico",
    "path": "Erudição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1086,
      "atk": 659,
      "def": 509,
      "spd": 103
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Quântico% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Jade (5★ Quântico · Erudição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Jade segue o Caminho da Erudição com elemento Quântico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Jade na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Chicote de Riquezas",
        "text": "Causa Dano Quântico leve a um único inimigo e Dano Quântico leve a inimigos adjacentes a ele."
      },
      {
        "kind": "skill",
        "name": "Fiança de Aquisição",
        "text": "Faz com que um único aliado se torne o Coletor de Dívidas e aumente sua VEL. Após um Coletor de Dívidas atacar, ele causa Dano Quântico leve Adicional a cada inimigo-alvo atingido e consome seus próprios PV. Quando Jade se torna a Coletora de..."
      },
      {
        "kind": "ultimate",
        "name": "Voto das Profundezas",
        "text": "Causa Dano Quântico a todas as unidades inimigas e o Multiplicador de Dano de Ataque Extra do Talento desta unidade aumenta."
      },
      {
        "kind": "talent",
        "name": "Presa do Esfolador em Chamas",
        "text": "Depois que Jade ou uma unidade com Coletor de Dívidas ataca, Jade ganha 1 ponto de Carga para cada inimigo-alvo atingido. Quando a Carga atinge 8 pontos, consome 8 ponto(s) para realizar 1 Ataque Extra, causando Dano Quântico a todos os inimigos...."
      },
      {
        "kind": "technique",
        "name": "Predação Visual",
        "text": "Inflige Fidelidade Cega a todos os inimigos dentro de uma área definida. Atacar um inimigo com Fidelidade Cega faz com que todos os inimigos com Fidelidade Cega entrem em combate simultaneamente. Ao entrar em combate, causa Dano Quântico leve a..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Predação Visual antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Fiança de Aquisição conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Voto das Profundezas na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Cálculo Incessante",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +52% ATQ e +16% Velocidade em AoE."
      },
      {
        "name": "Em Direção ao Inalcançável",
        "why": "+12% Taxa Crítica, +60% Dano e +1 SP ao ativar Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Altruísmo? Algo Vendável",
        "O Dano do Ataque Extra do Talento de Jade aumenta em 32%. Após um personagem no estado de \"Coletor de Dívidas\" atacar e a quantidade de inimigos-alvo atingidos for 2 ou 1, Jade ganha adicionalmente 1 ou 2 ponto(s) de..."
      ],
      [
        "E2 · Moralidade? Eis Aqui Autenticada",
        "Quando houver 15 acúmulo(s) de Ativo Penhorado, a Chance de CRIT de Jade aumenta em 18%."
      ],
      [
        "E3 · Honestidade? Em Breve Hipotecada",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Sinceridade? Apenas Opcional",
        "Ao usar a Perícia Suprema, permite que o Dano causado por Jade ignore 12% da DEF do inimigo-alvo, durando por 3 rodada(s)."
      ],
      [
        "E5 · Esperança? Doravante Abdicada",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Equidade? Patrocínio Pendente",
        "Enquanto há personagens com \"Coletor de Dívidas\" em campo, a PEN de RES a Quântico de Jade aumenta em 20%, e Jade ganha o estado \"Coletor de Dívidas\"."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Erudição com cobertura elemental Quântico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "boothill",
    "name": "Boothill",
    "epithet": "Caminho da Caça",
    "rarity": 5,
    "element": "Físico",
    "path": "Caça",
    "archetype": "Ataque Extra (FuA)",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1203,
      "atk": 620,
      "def": 436,
      "spd": 107
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Físico% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Boothill (5★ Físico · Caça) desempenha papel de Ataque Extra (FuA) com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Boothill segue o Caminho da Caça com elemento Físico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Boothill na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Esporas Esmaga-Crânio",
        "text": "Causa Dano Físico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Tango Crepitante",
        "text": "Inicia Confronto. Depois que o alvo no Confronto for derrotado ou sofrer Quebra de Fraqueza, Boothill recebe Truque de Bolso e desfaz o Confronto. Boothill ganha ATQs Básicos Aprimorados e esta rodada não termina."
      },
      {
        "kind": "ultimate",
        "name": "Rodeio Crepuscular do Demônio da Areia",
        "text": "Aplica Fraqueza contra Físico a um inimigo, causa uma quantidade massiva de Dano Físico e atrasa suas ações."
      },
      {
        "kind": "talent",
        "name": "Cinco Balas no Tambor",
        "text": "O Truque de Bolso aumenta a Redução de Tenacidade do ATQ Básico Aprimorado e causa Dano de Quebra de Físico adicional ao inimigo que sofreu Quebra de Fraqueza. Após vencer a batalha, mantém o Truque de Bolso para a próxima batalha."
      },
      {
        "kind": "technique",
        "name": "Sorriso 3x9",
        "text": "Depois que a Técnica é utilizada, aplica Fraqueza contra Físico contra um único inimigo ao usar a Perícia pela primeira vez na próxima batalha."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Sorriso 3x9 antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Tango Crepitante conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Rodeio Crepuscular do Demônio da Areia na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Percorrendo o Mar Estelar",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta com +16–32% Taxa Crítica e +40% ATQ."
      },
      {
        "name": "Eu Me Aventuro para Caçar",
        "why": "Assinatura 5★ com Taxa Crítica e até 54% de DEF ignorada na Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Estrela Solitária da Trilha Empoeirada",
        "No início da batalha, obtém 1 acúmulo de Truque de Bolso. Quando Boothill causa Dano, ignora 16% da DEF do inimigo-alvo."
      ],
      [
        "E2 · Revendedor de Conquistas",
        "Quando em Confronto e obtendo Truque de Bolso, recupera 1 Ponto(s) de Perícia e aumenta o Efeito de Quebra em 30%, com duração de 2 rodada(s). Este efeito também pode ser ativado ao obter acúmulos de Truque de Bolso que..."
      ],
      [
        "E3 · Guarda do Jardim de Mármore",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Chef de Carnes Frias",
        "Quando o inimigo-alvo que estiver em Confronto for atacado por Boothill, o Dano recebido por ele aumenta em 12%. Quando Boothill é atacado pelo inimigo-alvo em Confronto, o efeito de receber mais Dano é reduzido em 12%..."
      ],
      [
        "E5 · Discurso do Tronco",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Guaxinim do Hotel Pé de Cabra",
        "Ao ativar o Dano de Quebra do Talento, causa adicionalmente Dano de Quebra ao inimigo-alvo igual a 40% do multiplicador de Dano original e causa Dano de Quebra igual a 70% do multiplicador de Dano original a alvos..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Caça com cobertura elemental Físico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "rappa",
    "name": "Rappa",
    "epithet": "Caminho da Erudição",
    "rarity": 5,
    "element": "Imaginário",
    "path": "Erudição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1086,
      "atk": 717,
      "def": 460,
      "spd": 96
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Imaginário% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Rappa (5★ Imaginário · Erudição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Rappa segue o Caminho da Erudição com elemento Imaginário, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Rappa na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Ninjutsu: Eleve-se Sobre o Conflito",
        "text": "Causa Dano Imaginário leve a uma unidade inimiga designada."
      },
      {
        "kind": "skill",
        "name": "Golpe Ninja: Firmeza Enraizada",
        "text": "Causa Dano Imaginário a todas as unidades inimigas."
      },
      {
        "kind": "ultimate",
        "name": "Nindô Supremo: Aishiteru",
        "text": "Entra no estado \"Selaforma\", ganha uma rodada extra, obtém 3 pontos de \"Tinta Cromática\" e aumenta a Eficiência de Quebra de Fraqueza e o Efeito de Quebra. Enquanto estiver no estado de \"Selaforma\", ganha ATQ Básico Aprimorado. Após usar o ATQ..."
      },
      {
        "kind": "talent",
        "name": "Tecnologia Ninja: Medidor de Resistência",
        "text": "Quando o inimigo-alvo sofre uma Quebra de Fraqueza, Rappa ganha 1 ponto de Carga. Ao lançar o terceiro golpe de \"Ningu: Florilâmina Exorcista\", causa adicionalmente Dano de Quebra ImaginárioO em todos os inimigos. Esse Dano pode ignorar o Tipo de..."
      },
      {
        "kind": "technique",
        "name": "Corrida Ninja: Indo Com Tudo",
        "text": "Entra no estado de \"Grafite\". Avança rapidamente por uma distância determinada e ataca quaisquer inimigos tocados. Ao entrar em combate atacando inimigos, causa Redução de Tenacidade independentemente do Tipo de Fraqueza e Dano de Quebra Imaginário..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Corrida Ninja: Indo Com Tudo antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Golpe Ninja: Firmeza Enraizada conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Nindô Supremo: Aishiteru na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Cálculo Incessante",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +52% ATQ e +16% Velocidade em AoE."
      },
      {
        "name": "Em Direção ao Inalcançável",
        "why": "+12% Taxa Crítica, +60% Dano e +1 SP ao ativar Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · O Fantasma Está de Volta Sem o Tíquete",
        "Durante o estado de \"Selaforma\" ativado ao usar a Perícia Suprema, o Dano causado por Rappa ignora 15% da DEF dos alvos. Após sair do estado de \"Selaforma\", regenera 20 de Energia."
      ],
      [
        "E2 · Livre É a Mente Iluminada por Haikus",
        "Os 2 primeiros golpes do ATQ Básico Aprimorado têm sua Redução de Tenacidade contra o inimigo designado aumentada em 50%."
      ],
      [
        "E3 · Muitos São os Templos Que Não Protegem",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · Perdida no Nindô Devorado pelo Tempo",
        "Enquanto está no estado de \"Selaforma\", aumenta a VEL de todas as unidades aliadas em 12%."
      ],
      [
        "E5 · Firme É a Vigia Com Flechas Sem Fim",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Justa É a Ira Que Não Poupa Nenhum Mal",
        "Quando a batalha começa, Rappa ganha 5 ponto(s) de Carga de seu Talento, e seu limite máximo aumenta em 5 ponto(s). Após lançar o terceiro golpe de \"Ningu: Florilâmina Exorcista\", ganha 5 ponto(s) de Carga."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Erudição com cobertura elemental Imaginário.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "dahlia",
    "name": "A Dália",
    "epithet": "Caminho da Inexistência",
    "rarity": 5,
    "element": "Fogo",
    "path": "Inexistência",
    "archetype": "Debuff / Acheron",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1086,
      "atk": 679,
      "def": 606,
      "spd": 96
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Fogo% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "A Dália (5★ Fogo · Inexistência) desempenha papel de Debuff / Acheron com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "A Dália segue o Caminho da Inexistência com elemento Fogo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha A Dália na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Abertura da Fissura Mnemônica",
        "text": "Causa Dano de Fogo leve a um inimigo."
      },
      {
        "kind": "skill",
        "name": "Língua Ígnea da Traição",
        "text": "Implanta um Campo. Causa Dano de Fogo a um inimigo e aos alvos adjacentes. Enquanto o Campo estiver ativo, aumenta a Eficiência de Quebra de Fraqueza de todos os aliados, e os inimigos-alvo também receberão Super Dano de Quebra mesmo sem estarem..."
      },
      {
        "kind": "ultimate",
        "name": "Repouso... em Cinzas",
        "text": "Aplica a Fraqueza dos Tipos dos \"Pares de Dança\" a todos os inimigos e reduz a DEF deles. Causa Dano de Fogo massivo, que é distribuído igualmente entre todos os inimigos."
      },
      {
        "kind": "talent",
        "name": "Quem Tem Medo da Constance?",
        "text": "Ao entrar em combate, A Dália regenera Energia e se torna \"Par de Dança\" junto com o aliado que iniciou o combate. Quando um \"Par de Dança\" ataca um inimigo-alvo com Quebra de Fraqueza, causa adicionalmente Super Dano de Quebra. Após um inimigo-alvo..."
      },
      {
        "kind": "technique",
        "name": "Coração, o Melhor dos Túmulos",
        "text": "Cria uma Dimensão Especial onde os inimigos dentro dela não atacam os aliados-alvo. Ao entrar em combate com os inimigos dentro da dimensão, A Dália implanta imediatamente um Campo e causa Super Dano de Quebra aos inimigos-alvo em estado de Quebra..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Coração, o Melhor dos Túmulos antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Língua Ígnea da Traição conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Repouso... em Cinzas na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Determinação Brilha Como Gotas de Suor",
        "best": true,
        "why": "Reduz a DEF inimiga em -16% (S5) em qualquer ataque, inclusive Básico."
      },
      {
        "name": "Boa Noite e Durma Bem",
        "why": "Soma até +72% de Dano contra alvos com 3 penalidades."
      }
    ],
    "cavernPicks": [
      {
        "name": "Águia da Linha do Crepúsculo",
        "best": true,
        "why": "+25% de avanço de ação após cada Perícia Suprema."
      },
      {
        "name": "Mergulhadora Pioneira de Águas Mortas",
        "why": "Excelente conjunto ofensivo quando focado em dano crítico pessoal."
      }
    ],
    "planarPicks": [
      {
        "name": "Izumo Gensei e Reino Divino de Takama",
        "best": true,
        "why": "+12% ATQ e +12% Taxa Crítica com outro aliado da Inexistência."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "Garante ação no início do Ciclo 0 para plantar debuffs cedo."
      }
    ],
    "eidolons": [
      [
        "E1 · Quando a Flor Desabrocha",
        "O multiplicador do Super Dano de Quebra do Talento concedido aos \"Pares de Dança\" agora se aplica a todos os personagens aliados, com os \"Pares de Dança\" recebendo adicionalmente um bônus de 40%. Após os \"Pares de..."
      ],
      [
        "E2 · Vida, Pureza e Carinho",
        "Quando A Dália estiver no campo, reduz a RES a Todos os Tipos de todos os inimigos em 20%. Quando um inimigo-alvo entra em campo, ele é imediatamente infligido com \"Murchar\", durando por 3 rodada(s)."
      ],
      [
        "E3 · Lamento das Pétalas Delicadas",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Lamento do Coração Corroído",
        "Aumenta as instâncias de Dano causadas pelo Ataque Extra do Talento em 5. Ao ser usado, o Dano recebido por todos os inimigos-alvo aumenta em 12%, durando por 2 rodada(s)."
      ],
      [
        "E5 · Queda, Podridão e Ódio",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Beleza Mortal, Hoje e Sempre",
        "Aumenta o Efeito de Quebra do \"Par de Dança\" em 150%. Ao usar o Ataque Extra do Talento, Avança Adiante a próxima ação de todos os \"Pares de Dança\" em 20%."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Inexistência com cobertura elemental Fogo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "a-herta",
    "name": "A Herta",
    "epithet": "Caminho da Erudição",
    "rarity": 5,
    "element": "Gelo",
    "path": "Erudição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1164,
      "atk": 679,
      "def": 485,
      "spd": 99
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Gelo% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "A Herta (5★ Gelo · Erudição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "A Herta segue o Caminho da Erudição com elemento Gelo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha A Herta na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Você Compreendeu?",
        "text": "Causa Dano de Gelo leve a um inimigo-alvo designado."
      },
      {
        "kind": "skill",
        "name": "Sabida e Metida",
        "text": "Causa Dano a um inimigo designado. Causa Dano a alvos atingidos por esta instância da Perícia e aos seus alvos adjacentes, repetindo 2 vezes."
      },
      {
        "kind": "ultimate",
        "name": "Te falei! A Mágica Acontece",
        "text": "Rearranja o número de acúmulos de \"Interpretação\" em todos os inimigos, priorizando a transferência de maiores valores de acúmulos de \"Interpretação\" para alvos de Elite ou de raridade superior. Então, causa Dano de Gelo a todos os inimigos. Após o..."
      },
      {
        "kind": "talent",
        "name": "Me Dá Isso Aqui",
        "text": "A Perícia Aprimorada aumenta o Dano causado com base nos acúmulos de \"Interpretação\" do alvo."
      },
      {
        "kind": "technique",
        "name": "Checagem de Vibes",
        "text": "Após usar a Técnica, marca várias localizações de Tesouros Básicos, e aumenta o ATQ de A Herta no início da próxima batalha. Após entrar em batalha usando a Técnica no Universo Simulado ou no Universo Divergente, causará uma quantidade massiva de..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Checagem de Vibes antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Sabida e Metida conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Te falei! A Mágica Acontece na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Cálculo Incessante",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +52% ATQ e +16% Velocidade em AoE."
      },
      {
        "name": "Em Direção ao Inalcançável",
        "why": "+12% Taxa Crítica, +60% Dano e +1 SP ao ativar Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Noite das Estrelas Fugazes",
        "Quando a Perícia Aprimorada calcula a quantidade de acúmulos de \"Interpretação\", conta adicionalmente 50% dos acúmulos de \"Interpretação\" no alvo com os maiores acúmulos entre alvo principal e os alvos adjacentes...."
      ],
      [
        "E2 · Vento Pela Fechadura",
        "Após A Herta entrar em combate ou usar sua Perícia Suprema, ela ganha adicionalmente 1 acúmulo de \"Inspiração\". Ao usar a Perícia Aprimorada, a ação subsequente de A Herta é Avançada Adiante em 35%."
      ],
      [
        "E3 · A Porta para o Verão",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · A Décima-Sexta Chave",
        "Aumenta em 12% a VEL dos personagens que seguem o Caminho da Erudição na equipe."
      ],
      [
        "E5 · A Amarga Pílula da Verdade",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · A Doce Atração da Resposta",
        "A PEN de RES a Gelo de A Herta aumenta em 20%. Quando o número de inimigos-alvo em campo for 3 (ou maior)/2/1, o multiplicador de Dano da Perícia Suprema aumenta em 140%/250%/400% respectivamente."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Erudição com cobertura elemental Gelo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "aglaea",
    "name": "Aglaea",
    "epithet": "Caminho da Recordação",
    "rarity": 5,
    "element": "Raio",
    "path": "Recordação",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1241,
      "atk": 698,
      "def": 485,
      "spd": 102
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Raio% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Aglaea (5★ Raio · Recordação) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Aglaea segue o Caminho da Recordação com elemento Raio, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Aglaea na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Néctar Espinhoso",
        "text": "Causa Dano de Raio leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Ascensão, Renome Exaltado",
        "text": "Restaura PV da Confeccionadora. Se a Confeccionadora estiver ausente, invoca o Memoespírito da Confeccionadora, e esta unidade age imediatamente."
      },
      {
        "kind": "ultimate",
        "name": "Dance, Tecelã Destinada",
        "text": "Invoca o Memoespírito da Confeccionadora, permitindo que Aglaea entre no estado de \"Postura Suprema\", aja imediatamente e ganhe ATQ Básico Aprimorado."
      },
      {
        "kind": "talent",
        "name": "Dedo da Rosa Dourada",
        "text": "Enquanto a Confeccionadora estiver em campo, os ataques de Aglaea infligem o estado de \"Costura Vinculante\" no alvo. Após atacar inimigos no estado de \"Costura Vinculante\", causa Dano de Raio leve Adicional."
      },
      {
        "kind": "technique",
        "name": "Divisão Meteórica",
        "text": "Invoca o Memoespírito da \"Confeccionadora\" e realiza um Ataque Conjunto. Após entrar em batalha, regenera Energia e causa Dano de Raio leve a todos os inimigos. Então, inflige aleatoriamente o estado de \"Costura Vinculante\" a um inimigo-alvo..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Divisão Meteórica antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Ascensão, Renome Exaltado conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Dance, Tecelã Destinada na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "As Cortinas da Memória Nunca Caem",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: +12% Velocidade e +16% Dano para o time."
      },
      {
        "name": "Vitória em um Piscar de Olhos",
        "why": "Opção 4★ S5 gratuita com +24% Dano Crítico e +16% Dano de equipe."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Deriva ao Capricho de Vênus",
        "Inimigos afetados por \"Costura Vinculante\" recebem 15% de Dano aumentado. Após o ataque de Aglaea ou da \"Confeccionadora\" atingir esse alvo, Aglaea também regenera 20 de Energia."
      ],
      [
        "E2 · Navegue na Jangada das Pálpebras",
        "Quando Aglaea ou a \"Confeccionadora\" agem, o Dano causado por elas ignora 14% da DEF do alvo. Este efeito acumula até 3 vez(es) e dura até que qualquer unidade, exceto Aglaea ou a \"Confeccionadora\", utilize ativamente..."
      ],
      [
        "E3 · Legado na Coalescência do Orvalho",
        "Nv. da Perícia +2, até um máximo de Nv. 15. Nv. do ATQ Básico +1, até um máximo de Nv. 10. Nv. do Talento do Memoespírito +1, até um máximo de Nv. 10."
      ],
      [
        "E4 · Cintilação Abaixo da Superfície do Mármore",
        "O efeito de Bônus de VEL do Talento do Memoespírito tem seu limite máximo de acúmulos aumentado em 1. Após Aglaea realizar um ataque, também pode fazer a \"Confeccionadora\" receber o efeito de Bônus de VEL do Talento do..."
      ],
      [
        "E5 · Tecer sob o Sudário do Infortúnio",
        "Nv. da Perícia Suprema +2, até um máximo de Nv. 15. Nv. do Talento +2, até um máximo de Nv. 15. Nv. da Perícia do Memoespírito +1, até um máximo de Nv. 10."
      ],
      [
        "E6 · Flutuar na Tapeçaria dos Destinos",
        "Enquanto Aglaea estiver em \"Postura Suprema\", aumenta a PEN de RES a Raio dela e da \"Confeccionadora\" em 20%. Quando a VEL de Aglaea ou da \"Confeccionadora\" for maior que 160/240/320, o Dano causado pelo Ataque Conjunto..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Recordação com cobertura elemental Raio.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "mydei",
    "name": "Mydei",
    "epithet": "Caminho da Destruição",
    "rarity": 5,
    "element": "Imaginário",
    "path": "Destruição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1552,
      "atk": 426,
      "def": 194,
      "spd": 95
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Imaginário% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Mydei (5★ Imaginário · Destruição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Mydei segue o Caminho da Destruição com elemento Imaginário, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Mydei na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Promessa da Viagem",
        "text": "Causa Dano Imaginário leve a um inimigo."
      },
      {
        "kind": "skill",
        "name": "Morrer Mil Vezes Sem Arrependimentos",
        "text": "Consome PV e causa Dano Imaginário a uma unidade inimiga designada e Dano Imaginário leve aos alvos adjacentes."
      },
      {
        "kind": "ultimate",
        "name": "Trono de Ossos",
        "text": "Restaura PV e acumula Carga do Talento. Causa Dano Imaginário massivo a um inimigo designado e Dano Imaginário a alvos adjacentes, então, aplica \"Provocação\" ao alvo e seus alvos adjacentes."
      },
      {
        "kind": "talent",
        "name": "Sangue por Sangue",
        "text": "Ao perder PV, acumula Carga. Quando a Carga está em 100, entra no estado de \"Vingança\", restaura PV e Avança Adiante a ação. Durante \"Vingança\", os PV máximos aumentam e a DEF permanece em 0. No início da rodada desta unidade, usa automaticamente..."
      },
      {
        "kind": "technique",
        "name": "Jaula da Lança Estilhaçada",
        "text": "Puxa inimigos dentro de uma certa área e inflige \"Confusão\" neles. Após atacar inimigos em estado de \"Confusão\" e entrar em batalha, causa Dano Imaginário leve a todos os inimigos e aplica \"Provocação\" aos alvos. Esta unidade acumula a Carga de..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Jaula da Lança Estilhaçada antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Morrer Mil Vezes Sem Arrependimentos conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Trono de Ossos na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Na Queda de um Aeon",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +64% ATQ e +24% Dano após Quebra."
      },
      {
        "name": "Onde os Sonhos Devem Repousar",
        "why": "Opção 5★ de altíssimo Efeito de Quebra (+60%) e Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · O Frio Afia a Espinha de Aço",
        "Aumenta o multiplicador de Dano causado por \"Deicida, Torne-se Uma Divindade\" ao alvo principal em 30%. Esta habilidade agora causa a todos os inimigos Dano Imaginário igual ao multiplicador de Dano causado ao alvo..."
      ],
      [
        "E2 · O Conflito Observa o Lamurio dos Mortos",
        "Durante \"Vingança\", o Dano causado por Mydei ignora 15% da DEF dos inimigos-alvo. Depois de receber cura, converte 40% do valor curado em Carga. O total de Carga convertida não pode exceder 40 ponto(s). A contagem total..."
      ],
      [
        "E3 · A Honra Exalta o Festejo da Fé",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · O Alarme Desperta o Leão Lacônico",
        "Enquanto estiver em \"Vingança\", aumenta o Dano CRIT em 30% e restaura PV em 10% dos PV máximos desta unidade após receber ataques de inimigos-alvo."
      ],
      [
        "E5 · Os Cinzéis da Guerra Moldam a Carne Ardente",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · O Legado Escala a Montanha de Sangue",
        "Ao entrar na batalha, entra imediatamente no estado de \"Vingança\" e reduz a Carga necessária de \"Deicida, Torne-se Uma Divindade\" para 100 ponto(s)."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Destruição com cobertura elemental Imaginário.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "cipher",
    "name": "Cipher",
    "epithet": "Caminho da Inexistência",
    "rarity": 5,
    "element": "Quântico",
    "path": "Inexistência",
    "archetype": "Debuff / Acheron",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 931,
      "atk": 640,
      "def": 509,
      "spd": 106
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Quântico% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Cipher (5★ Quântico · Inexistência) desempenha papel de Debuff / Acheron com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Cipher segue o Caminho da Inexistência com elemento Quântico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Cipher na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Eita, Quase Escapou",
        "text": "Causa Dano Quântico leve a um inimigo."
      },
      {
        "kind": "skill",
        "name": "Opa, Um Tesouro Dando Sopa",
        "text": "Há uma alta chance de diminuir o Dano causado por um inimigo e por alvos adjacentes e aumenta o ATQ de Cipher. Causa Dano Quântico a um inimigo designado e Dano Quântico leve aos alvos adjacentes."
      },
      {
        "kind": "ultimate",
        "name": "Com Carinho, Ladra Fantasma Gatinha!",
        "text": "Causa Dano Quântico e Dano Verdadeiro iguais a uma porcentagem da contagem atual mantida pelo Talento em um inimigo. Além disso, causa Dano Quântico leve e Dano Verdadeiro leve equivalentes a uma porcentagem da contagem atual mantida pelo Talento a..."
      },
      {
        "kind": "talent",
        "name": "A Dolosiana Hospitaleira",
        "text": "Cipher faz com que um inimigo-alvo entre no estado de \"Patrono\". Depois que o alvo nesse estado for atacado por companheiros de equipe, Cipher realiza um Ataque Extra, causando Dano Quântico ao alvo. Isso pode ser ativado 1 vez(es) por rodada...."
      },
      {
        "kind": "technique",
        "name": "A Gata de Botas",
        "text": "Ganha a \"Bênção de Zagreus\". Enquanto ela estiver ativa, Cipher não pode ser detectada por inimigos e obtém Consumíveis aleatórios ao se aproximar deles. Ao entrar em batalha, Cipher causa Dano Quântico leve a todos os inimigos."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative A Gata de Botas antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Opa, Um Tesouro Dando Sopa conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Com Carinho, Ladra Fantasma Gatinha! na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Determinação Brilha Como Gotas de Suor",
        "best": true,
        "why": "Reduz a DEF inimiga em -16% (S5) em qualquer ataque, inclusive Básico."
      },
      {
        "name": "Boa Noite e Durma Bem",
        "why": "Soma até +72% de Dano contra alvos com 3 penalidades."
      }
    ],
    "cavernPicks": [
      {
        "name": "Águia da Linha do Crepúsculo",
        "best": true,
        "why": "+25% de avanço de ação após cada Perícia Suprema."
      },
      {
        "name": "Mergulhadora Pioneira de Águas Mortas",
        "why": "Excelente conjunto ofensivo quando focado em dano crítico pessoal."
      }
    ],
    "planarPicks": [
      {
        "name": "Izumo Gensei e Reino Divino de Takama",
        "best": true,
        "why": "+12% ATQ e +12% Taxa Crítica com outro aliado da Inexistência."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "Garante ação no início do Ciclo 0 para plantar debuffs cedo."
      }
    ],
    "eidolons": [
      [
        "E1 · Perceba o Clima, Vá Atrás da Diversão",
        "O registro de Dano de Cipher é de 150% do seu valor original. Ao usar um Ataque Extra do Talento, aumenta o ATQ de Cipher em 80%, durando por 2 rodada(s)."
      ],
      [
        "E2 · Na Confusão, Pegue sem Perdão",
        "Quando a Cipher atinge um inimigo-alvo, há uma chance-base de 120% de aumentar o Dano que ele recebe em 30%, com duração de 2 rodada(s)."
      ],
      [
        "E3 · O Que os Olhos Não Veem, o Bolso Não Sente",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Agora Você me Vê, Agora Não Vê Mais",
        "Após o \"Patrono\" ser atacado por um aliado-alvo, Cipher causa Dano Quântico Adicional igual a 50% do ATQ de Cipher."
      ],
      [
        "E5 · Como Uma Raposa, Rápida e Astuta",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · A Melhor das Ladras é Anônima e Livre",
        "O Dano causado pelo Ataque Extra do Talento de Cipher aumenta em 350%. Durante a contagem, um adicional de 16% do Dano que não for Dano Sobressalente causado por esse ataque é registrado. Depois que a contagem é..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Inexistência com cobertura elemental Quântico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "hysilens",
    "name": "Hysilens",
    "epithet": "Caminho da Inexistência",
    "rarity": 5,
    "element": "Físico",
    "path": "Inexistência",
    "archetype": "Debuff / Acheron",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1203,
      "atk": 601,
      "def": 485,
      "spd": 102
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Físico% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Hysilens (5★ Físico · Inexistência) desempenha papel de Debuff / Acheron com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Hysilens segue o Caminho da Inexistência com elemento Físico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Hysilens na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Modo Aeoliano: Ecos nas Águas Tranquilas",
        "text": "Causa Dano Físico leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Canto Harmônico: Refrão Após Marés Escuras",
        "text": "Tem uma alta chance de aumentar o Dano recebido por todos os inimigos e causa Dano Físico a eles."
      },
      {
        "kind": "ultimate",
        "name": "Rapsódia do Redemoinho",
        "text": "Ativa um Campo que reduz o ATQ e DEF dos inimigos e causa Dano Físico a eles. Enquanto o Campo estiver ativo, para cada 1 ocorrência de Dano Contínuo recebida pelos inimigos-alvo, causa 1 ocorrência de Dano Físico Contínuo a eles."
      },
      {
        "kind": "talent",
        "name": "Serenata Sirênica",
        "text": "Quando um aliado-alvo ataca, Hysilens tem uma grande chance de infligir ao inimigo-alvo atingido um dos seguintes estados: \"Cisalhamento de Vento\"/\"Sangramento\"/ \"Queimadura\"/\"Choque\"."
      },
      {
        "kind": "technique",
        "name": "Na Morada do Oceano",
        "text": "Cria uma Dimensão Especial. Inimigos dentro da dimensão não atacarão os aliados-alvo. Ao entrar em combate com inimigos dentro da dimensão, há uma chance alta de infligir 2 estado(s) entre \"Cisalhamento de Vento\"/\"Sangramento\"/\"Queimadura\"/\"Choque\"..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Na Morada do Oceano antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Canto Harmônico: Refrão Após Marés Escuras conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Rapsódia do Redemoinho na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Determinação Brilha Como Gotas de Suor",
        "best": true,
        "why": "Reduz a DEF inimiga em -16% (S5) em qualquer ataque, inclusive Básico."
      },
      {
        "name": "Boa Noite e Durma Bem",
        "why": "Soma até +72% de Dano contra alvos com 3 penalidades."
      }
    ],
    "cavernPicks": [
      {
        "name": "Águia da Linha do Crepúsculo",
        "best": true,
        "why": "+25% de avanço de ação após cada Perícia Suprema."
      },
      {
        "name": "Mergulhadora Pioneira de Águas Mortas",
        "why": "Excelente conjunto ofensivo quando focado em dano crítico pessoal."
      }
    ],
    "planarPicks": [
      {
        "name": "Izumo Gensei e Reino Divino de Takama",
        "best": true,
        "why": "+12% ATQ e +12% Taxa Crítica com outro aliado da Inexistência."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "Garante ação no início do Ciclo 0 para plantar debuffs cedo."
      }
    ],
    "eidolons": [
      [
        "E1 · Você Pondera \"Por Que Corações Choram?\"",
        "Enquanto Hysilens está em campo, aliados-alvo causam Dano Contínuo igual a 116% do Dano original. Quando Hysilens inflige \"Cisalhamento de Vento\"/\"Sangramento\"/\"Queimadura\"/\"Choque\" aos inimigos por meio de seu Talento,..."
      ],
      [
        "E2 · Me Diga o Motivo das Ondam que Assolam",
        "Enquanto o Campo estiver ativo, o efeito de Bônus de Dano do Rastro \"O Violino de Pérolas\" se aplica a todos os aliados."
      ],
      [
        "E3 · Por Que as Luzes se Vão?",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Vítimas do Tempo em Eterna Vazão",
        "Enquanto o Campo estiver ativo, reduz a RES a Todos os Tipos de todos os inimigos em 20%."
      ],
      [
        "E5 · Em Ablução, Eu Canto e Suspiro",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Ao Retornar do Descanso de Quem Admiro",
        "Enquanto o Campo estiver ativo, no início de cada rodada ou depois de um ataque de um aliado-alvo, aumenta a contagem máxima de ativação do efeito de Dano Físico Contínuo de Hysilens para 12 e aumenta o multiplicador de..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Inexistência com cobertura elemental Físico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "cerydra",
    "name": "Cerydra",
    "epithet": "Caminho da Harmonia",
    "rarity": 5,
    "element": "Vento",
    "path": "Harmonia",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1358,
      "atk": 620,
      "def": 485,
      "spd": 99
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Vento% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Cerydra (5★ Vento · Harmonia) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Cerydra segue o Caminho da Harmonia com elemento Vento, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Cerydra na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Roque",
        "text": "Causa Dano de Vento leve a um inimigo."
      },
      {
        "kind": "skill",
        "name": "Promoção do Peão",
        "text": "Concede \"Mérito Militar\" a um personagem aliado e concede Carga a Cerydra. Quando a Carga atinge 6 pontos, o \"Mérito Militar\" é automaticamente aprimorado para \"Pariato\". O personagem com \"Pariato\" aumenta o Dano CRIT do Dano causado pela sua..."
      },
      {
        "kind": "ultimate",
        "name": "Mate do Pastor",
        "text": "Obtém Carga. Causa Dano de Vento a todos os inimigos."
      },
      {
        "kind": "talent",
        "name": "Ave Imperatriz",
        "text": "O personagem com \"Mérito Militar\" aumenta seu ATQ, e quando ele usar o ATQ Básico ou a Perícia, Cerydra ganha Carga. Após o personagem com \"Mérito Militar\" usar ataques, Cerydra causa adicionalmente Dano Adicional leve de Vento."
      },
      {
        "kind": "technique",
        "name": "Vantagem do Primeiro Movimento",
        "text": "Concede \"Mérito Militar\" ao personagem ativo no momento. Usa automaticamente a Perícia no personagem com \"Mérito Militar\" no início da próxima batalha."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Vantagem do Primeiro Movimento antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Promoção do Peão conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Mate do Pastor na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Dança! Dança! Dança!",
        "best": true,
        "why": "Adianta a ação de toda a equipe em +24% (S5) a cada Perícia Suprema."
      },
      {
        "name": "Para a Jornada do Amanhã",
        "why": "Opção 4★ S5 gratuita que entrega +32% ATQ e +30% Dano."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · Reivindique Todas as Coroas",
        "O personagem com \"Mérito Militar\" ignora 16% da DEF do alvo ao causar Dano. Se o estado de \"Mérito Militar\" for melhorado para o estado de \"Pariato\", o personagem ignora adicionalmente 20% da DEF dos alvos ao causar..."
      ],
      [
        "E2 · Forje os Desejos de Muitos",
        "O personagem com \"Mérito Militar\" causa 40% de Dano adicional. Enquanto houver um aliado com \"Mérito Militar\" em campo, o Dano causado de Cerydra aumenta em 160%."
      ],
      [
        "E3 · Incendeie as Leis Antigas",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Recrie os Reinos dos Homens",
        "Aumenta o Multiplicador de Dano de Perícia Suprema em 240%."
      ],
      [
        "E5 · Retribuição dos Favores e das Afrontas",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Uma Jornada Estelar",
        "O personagem com \"Mérito Militar\" aumenta sua PEN de RES a Todos os Tipos em 20% e o multiplicador de Dano Adicional ativado por \"Mérito Militar\" é aumentado em 300%. Enquanto houver um aliado com \"Mérito Militar\" no..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Harmonia com cobertura elemental Vento.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "evernight",
    "name": "Noite Eterna",
    "epithet": "Caminho da Recordação",
    "rarity": 5,
    "element": "Gelo",
    "path": "Recordação",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1319,
      "atk": 543,
      "def": 582,
      "spd": 99
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Gelo% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Noite Eterna (5★ Gelo · Recordação) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Noite Eterna segue o Caminho da Recordação com elemento Gelo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Noite Eterna na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "E o Tempo se Enevoou",
        "text": "Causa Dano de Gelo leve a um inimigo-alvo designado."
      },
      {
        "kind": "skill",
        "name": "O Dia Passa Gentilmente",
        "text": "Consome os PV desta unidade para invocar o Memoespírito \"Nox\" e aumenta o Dano CRIT de todos os Memoespíritos aliados. Se \"Nox\" já estiver em campo, restaura seus PV. Ao ser usada, concede 2 de \"Memória\". Se estiver no estado de \"Enigma Mais..."
      },
      {
        "kind": "ultimate",
        "name": "Boa Noite, Insônia do Mundo",
        "text": "Causa Dano de Gelo a todos os inimigos, invoca o Memoespírito \"Nox\" e faz com que Noite Eterna entre no estado de \"Enigma Mais Sombrio\", durante o qual o Dano recebido pelos inimigos aumenta, o Dano causado por Noite Eterna e seu Memoespírito..."
      },
      {
        "kind": "talent",
        "name": "Vem Comigo Nesta Noite",
        "text": "Ao entrar em combate, invoca o Memoespírito \"Nox\". Sempre que esta unidade ou \"Nox\" perde PV, aumenta o Dano CRIT desta unidade e de \"Nox\" e ganha \"Memória\". Quando Noite Eterna possui 16 ou mais de \"Memória\", \"Nox\" age imediatamente."
      },
      {
        "kind": "technique",
        "name": "Que Caia a Chuva Fria",
        "text": "No início da próxima batalha, ganha um efeito idêntico ao da Perícia que aumenta o Dano CRIT do Memoespírito, e adicionalmente ganha \"Memória\"."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Que Caia a Chuva Fria antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use O Dia Passa Gentilmente conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Boa Noite, Insônia do Mundo na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "As Cortinas da Memória Nunca Caem",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: +12% Velocidade e +16% Dano para o time."
      },
      {
        "name": "Vitória em um Piscar de Olhos",
        "why": "Opção 4★ S5 gratuita com +24% Dano Crítico e +16% Dano de equipe."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Durma Bem, Sonhos da Longa Noite",
        "Quando Noite Eterna está em campo, se houver (4 ou mais)/3/2/1 inimigos-alvo em campo, os Memoespíritos aliados causam Dano igual a 120%/125%/130%/150% de seu Dano original, respectivamente."
      ],
      [
        "E2 · Escute, a Suave Fala do Sono",
        "Aumenta o Dano CRIT de Noite Eterna e de \"Nox\", o Memoespírito, em 40%. Sempre que Noite Eterna ganha \"Memória\", aumenta a quantidade de \"Memoria\" recebida em 2 ponto(s). Ao usar a Perícia Suprema, ganha adicionalmente..."
      ],
      [
        "E3 · Não Tema, o Pesadelo Está no Passado",
        "Nv. da Perícia +2, até um máximo de Nv. 15. Nv. do ATQ Básico +1, até um máximo de Nv. 10. Nv. do Talento do Memoespírito +1, até um máximo de Nv. 10."
      ],
      [
        "E4 · Acorde, o Amanhã é Seu",
        "Enquanto Noite Eterna estiver em campo, a Eficiência de Quebra de Fraqueza dos Memoespíritos aliados aumenta em 25%, e o Memoespírito \"Nox\" recebe 25% de Eficiência de Quebra de Fraqueza adicional."
      ],
      [
        "E5 · Desista, o \"Eu\" nas Memórias",
        "Nv. da Perícia Suprema +2, até um máximo de Nv. 15. Nv. do Talento +2, até um máximo de Nv. 15. Nv. da Perícia do Memoespírito +1, até um máximo de Nv. 10."
      ],
      [
        "E6 · Dessa Forma, Sempre",
        "Enquanto Noite Eterna estiver no campo, a PEN de RES a todos os Tipos de todos os aliados-alvo aumenta em 20%. Após o Memoespírito \"Nox\" usar \"Sonho, Dissolvendo-se, como Orvalho\", Noite Eterna ganha 30% da quantidade..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Recordação com cobertura elemental Gelo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "dan-heng-pt",
    "name": "Dan Heng · Permansor Terrae",
    "epithet": "Caminho da Preservação",
    "rarity": 5,
    "element": "Físico",
    "path": "Preservação",
    "archetype": "Suporte / Sustentação",
    "spRole": "Gerador (+SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1047,
      "atk": 582,
      "def": 776,
      "spd": 97
    },
    "energyCost": 110,
    "spdTarget": "160+ VEL (suporte hipersônico)",
    "mainStats": {
      "body": "Bônus de Cura% / DEF% / PV%",
      "feet": "Velocidade (134–160+)",
      "sphere": "Vida% ou DEF%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Dan Heng · Permansor Terrae (5★ Físico · Preservação) desempenha papel de Suporte / Sustentação com custo de Suprema 110 e perfil Gerador (+SP).",
    "about": "Dan Heng · Permansor Terrae segue o Caminho da Preservação com elemento Físico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Dan Heng · Permansor Terrae na meta de 160+ VEL (suporte hipersônico), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Aegis Vitae",
        "text": "Causa Dano Físico leve a um único inimigo designado."
      },
      {
        "kind": "skill",
        "name": "Terra Omnibus",
        "text": "Designa um personagem aliado como \"Companheiro de Vínculo\" e concede um Escudo com efeito de Escudo acumulável a todos os aliados."
      },
      {
        "kind": "ultimate",
        "name": "O Zênite de um Dragão Não Conhece Arrependimento",
        "text": "Causa Dano Físico massivo a todos os inimigos e concede um Escudo com efeito de Escudo acumulável a todos os aliados. Aprimora \"Alma de Dragão\". Quando \"Alma de Dragão\" age, realiza um Ataque Extra que causa Dano Físico leve e Dano leve do Tipo do..."
      },
      {
        "kind": "talent",
        "name": "Pela Virtude, as Formas se Revelam",
        "text": "Quando um personagem aliado se torna um \"Companheiro de Vínculo\", Dan Heng - Permansor Terrae invoca \"Alma de Dragão\" para ele. Quando \"Alma de Dragão\" age, dissipa 1 penalidade de todos os aliados e concede um Escudo com efeito de Escudo..."
      },
      {
        "kind": "technique",
        "name": "Fissura Terrestre",
        "text": "Inflige \"Confusão\" nos inimigos em uma determinada área e concede o status de \"Companheiro de Vínculo\" ao personagem ativo atual. No início do próximo combate, usa automaticamente a Perícia no personagem que possui o status de \"Companheiro de..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Fissura Terrestre antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Terra Omnibus conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare O Zênite de um Dragão Não Conhece Arrependimento na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Tendência do Mercado Universal",
        "best": true,
        "why": "+32% DEF e aplica Queimadura ao ser atingido."
      },
      {
        "name": "Destino Inerentemente Injusto",
        "why": "+40% DEF, +40% Dano Crítico e aplica Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Revivendo o Sofrimento de Sacerdos",
        "best": true,
        "why": "+6% Velocidade e até +36% Dano Crítico para o alvo."
      },
      {
        "name": "Mensageira Atravessando o Hackerspace",
        "why": "+6% Velocidade e +12% Velocidade para a equipe ao usar a Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Quilha Quebrada",
        "why": "+10% Dano Crítico global para toda a equipe."
      }
    ],
    "eidolons": [
      [
        "E1 · O Descamar das Escamas Antigas",
        "Quando Dan Heng - Permansor Terrae usa sua Perícia Suprema, recupera 1 Ponto(s) de Perícia e aumenta a PEN de RES a todos os Tipos do \"Companheiro de Vínculo\" em 18%, durando por 3 rodada(s)."
      ],
      [
        "E2 · Desbravador Guardião",
        "Aumenta adicionalmente o número de ações de \"Alma de Dragão\" aprimorado da Perícia Suprema em 2. Após Dan Heng - Permansor Terrae usar a Perícia Suprema, Alma de Dragão Avança Adiante a ação em 100%. Quando \"Alma de..."
      ],
      [
        "E3 · Suporte o Peso dos Mundos",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Pelo Juramento, Este Receptáculo Sou Eu",
        "Reduz o Dano recebido pelo \"Companheiro de Vínculo\" em 20%."
      ],
      [
        "E5 · O Caminho da Permanência se Estende Longe",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Um Sonho para Abranger Todas as Terras Selvagens",
        "Quando houver um \"Companheiro de Vínculo\" no campo, aumenta o Dano recebido por todos os inimigos em 20%. Quando o \"Companheiro de Vínculo\" causa Dano, ignora 12% da DEF dos inimigos-alvo. Quando Dan Heng - Permansor..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Preservação com cobertura elemental Físico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "sparxie",
    "name": "Sparxie",
    "epithet": "Caminho da Euforia",
    "rarity": 5,
    "element": "Fogo",
    "path": "Euforia",
    "archetype": "Euforia / Território",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1047,
      "atk": 640,
      "def": 460,
      "spd": 107
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Fogo% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Sparxie (5★ Fogo · Euforia) desempenha papel de Euforia / Território com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Sparxie segue o Caminho da Euforia com elemento Fogo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Sparxie na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Ih! Deu Defeito?",
        "text": "Causa Dano de Fogo leve a um inimigo."
      },
      {
        "kind": "skill",
        "name": "Bum! A Sparxinha Tá Arrasando",
        "text": "Abra uma live para transformar o ATQ Básico em \"Xablau! O Vencedor Leva Tudo\" e ativar \"Produção de Engajamento\" 1 vez. \"Produção de Engajamento\" pode ser ativada repetidamente durante essa habilidade."
      },
      {
        "kind": "ultimate",
        "name": "Festa Estranha com Gente Esquisita",
        "text": "Ganha \"Piada\". Causa Dano de Fogo a todos os inimigos."
      },
      {
        "kind": "talent",
        "name": "Prestidigitação Explosiva",
        "text": "Enquanto Sparxie possuir \"Mandou Bem\", usar o ATQ Básico Aprimorado ou a Perícia Suprema causa Dano de Euforia de Fogo aos inimigos."
      },
      {
        "kind": "technique",
        "name": "Monetização de Conteúdo",
        "text": "Inflige \"Bloqueio\" em todos os inimigos em uma área definida. Ao entrar em combate atacando um inimigo com \"Bloqueio\", causa Dano de Fogo leve a todos os inimigos e recupera Pontos de Perícia."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Monetização de Conteúdo antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Bum! A Sparxinha Tá Arrasando conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Festa Estranha com Gente Esquisita na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Euforia Repleta de Bênçãos",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: +40% ATQ e +24% Euforia para aliados."
      },
      {
        "name": "Quando Ela Decidiu Ver",
        "why": "Assinatura 5★ com +18% Velocidade e buffs críticos e de Energia para o time."
      }
    ],
    "cavernPicks": [
      {
        "name": "Profeta de Alcance Distante",
        "best": true,
        "why": "+6% Velocidade, até +18% Taxa Crítica e +10% Euforia coletiva."
      },
      {
        "name": "Erudita Perdida na Erudição",
        "why": "Alternativa ofensiva para amplificar Perícia e Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "+40% de avanço de ação na largada para abrir buffs antes do DPS."
      }
    ],
    "eidolons": [
      [
        "E1 · Viralizando QueméEla",
        "Quando \"Instante Aha\" termina, ganha 5 ponto(s) de \"Piada\". Para cada 1 \"Piada\" possuída, aumenta a PEN de RES a Todos os Tipos de todos os aliados em 1.5%, até um aumento máximo de 15%."
      ],
      [
        "E2 · OPúblicoSabe",
        "Quando \"Instante Aha\" termina, Sparxie ganha 1 rodada extra e 2 de \"Emoção\". Para cada 1 \"Emoção\" consumida, aumenta o Dano CRIT desta unidade em 10%, durando por 2 rodada(s). Este efeito pode acumular até 4 vez(es)."
      ],
      [
        "E3 · ClicaNoLink AguentaCoração",
        "Nv. da Perícia +2, até um máximo de Nv. 15. Nv. do ATQ Básico +1, até um máximo de Nv. 10. Nv. da Perícia da Euforia +1, até um máximo de Nv. 15."
      ],
      [
        "E4 · Focadona CarãoeClose",
        "Ao usar a Perícia Suprema, ganha adicionalmente 5 ponto(s) de \"Piada\" e aumenta a Euforia desta unidade em 36% por 3 rodada(s)."
      ],
      [
        "E5 · CurandoOMundo AquiÉSóGoodVibes",
        "Nv. da Perícia Suprema +2, até um máximo de Nv. 15. Nv. do Talento +2, até um máximo de Nv. 15. Nv. da Perícia da Euforia +1, até um máximo de Nv. 15."
      ],
      [
        "E6 · EuSouDiferenciada EuSouÚnica",
        "Aumenta a PEN de RES a Todos os Tipos em 20%. Para cada 1 ponto(s) \"Piada\" considerados(s) pela Perícia da Euforia, o número de suas instâncias de Dano adicional aumenta em 1, até um máximo de 40 vezes."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Euforia com cobertura elemental Fogo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "pearl",
    "name": "Pearl",
    "epithet": "Caminho da Euforia",
    "rarity": 5,
    "element": "Gelo",
    "path": "Euforia",
    "archetype": "Euforia / Território",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1203,
      "atk": 465,
      "def": 727,
      "spd": 99
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Gelo% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Pearl (5★ Gelo · Euforia) desempenha papel de Euforia / Território com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Pearl segue o Caminho da Euforia com elemento Gelo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Pearl na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Pincelada: Reprodução do Fluxo Interrompido",
        "text": "Causa Dano de Gelo leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Luz Restauradora",
        "text": "Ganha \"Mandou Bem\" e restaura PV para todos os aliados."
      },
      {
        "kind": "ultimate",
        "name": "Espelho das Nuances da Alma",
        "text": "Obtém \"Mandou Bem\". \"Aprendizagem Profunda\" designa um aliado, tornando-o o \"Arquétipo Estético\". Avança Adiante a ação do \"Arquétipo Estético\". Quanto mais personagens da Euforia houver na equipe, maior será o Avanço Adiante de ação. Quando houver..."
      },
      {
        "kind": "talent",
        "name": "Graça Nascida da Adversidade",
        "text": "Enquanto Pearl tiver \"Mandou Bem\", ela pode consumir \"Mandou Bem\" para assumir uma parte do Dano recebido por todos os aliados. Quando a porcentagem dos PV atuais de um aliado-alvo for igual ou inferior a determinado limite, o Dano recebido é..."
      },
      {
        "kind": "technique",
        "name": "Reprodução de Obra-Prima em Nácar",
        "text": "Faz com que o personagem atualmente ativo obtenha \"Arquétipo Estético\". No início da próxima batalha, obtém \"Mandou Bem\" e aplica \"Aprendizagem Profunda\" ao personagem com \"Arquétipo Estético\". Pearl só pode aplicar \"Aprendizagem Profunda\" a..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Reprodução de Obra-Prima em Nácar antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Luz Restauradora conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Espelho das Nuances da Alma na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Euforia Repleta de Bênçãos",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: +40% ATQ e +24% Euforia para aliados."
      },
      {
        "name": "Quando Ela Decidiu Ver",
        "why": "Assinatura 5★ com +18% Velocidade e buffs críticos e de Energia para o time."
      }
    ],
    "cavernPicks": [
      {
        "name": "Profeta de Alcance Distante",
        "best": true,
        "why": "+6% Velocidade, até +18% Taxa Crítica e +10% Euforia coletiva."
      },
      {
        "name": "Erudita Perdida na Erudição",
        "why": "Alternativa ofensiva para amplificar Perícia e Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "+40% de avanço de ação na largada para abrir buffs antes do DPS."
      }
    ],
    "eidolons": [
      [
        "E1 · Pérola, Oculta Entre as Ondas Inexploradas",
        "Quando o número de personagens do Caminho da Euforia na equipe for igual a 2/3/4 ou mais, aumenta a Euforia de todos os aliados em 10%/20%/60% respectivamente. Quando um aliado-alvo recebe Dano fatal, em vez de ser..."
      ],
      [
        "E2 · Recorte Aquela Luz do Amanhecer",
        "Torna o Dano de Euforia de todos os aliados-alvo 15% mais galhofa. Ao usar a Perícia Suprema, faz com que os outros personagens aliados da Euforia (exceto Pearl e \"Arquétipo Estético\") também ativem o efeito de Avanço..."
      ],
      [
        "E3 · Esboce Aquela Onda Suspensa",
        "Nv. da Perícia Suprema +2, até um máximo de Nv. 15. Nv. do ATQ Básico +1, até um máximo de Nv. 10. Nv. da Perícia da Euforia +1, até um máximo de Nv. 15."
      ],
      [
        "E4 · Decifre Aquele Sorriso Velado",
        "Aumenta o multiplicador de Dano de Euforia fornecido pela Perícia da Euforia para todos os aliados-alvo em 100% do multiplicador original."
      ],
      [
        "E5 · Retrate Aqueles Redemoinhos Estrelados",
        "Nv. da Perícia +2, até um máximo de Nv. 15. Nv. do Talento +2, até um máximo de Nv. 15. Nv. da Perícia da Euforia +1, até um máximo de Nv. 15."
      ],
      [
        "E6 · Calcule a Vida em uma Única Concha",
        "Durante \"Aprendizagem Profunda\", a PEN de RES a Todos os Tipos de todos os aliados-alvo aumenta em 20%. O ATQ Básico Aprimorado de Pearl causa adicionalmente 240% de Dano de Euforia de Gelo. Esse Dano de Euforia é..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Euforia com cobertura elemental Gelo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "ashveil",
    "name": "Ashveil",
    "epithet": "Caminho da Caça",
    "rarity": 5,
    "element": "Raio",
    "path": "Caça",
    "archetype": "Ataque Extra (FuA)",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 853,
      "atk": 776,
      "def": 388,
      "spd": 106
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Raio% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Ashveil (5★ Raio · Caça) desempenha papel de Ataque Extra (FuA) com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Ashveil segue o Caminho da Caça com elemento Raio, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Ashveil na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Garras: Incutir Decoro",
        "text": "Causa Dano de Raio leve a um único inimigo designado."
      },
      {
        "kind": "skill",
        "name": "Açoitamento: Punição do Mal",
        "text": "Faz com que um inimigo-alvo designado se torne a \"Isca\", causando Dano de Raio massivo a ele. Se o alvo já estiver marcado como \"Isca\", causa adicionalmente Dano de Raio leve a ele e recupera 1 Ponto(s) de Perícia. Quando a \"Isca\" está presente no..."
      },
      {
        "kind": "ultimate",
        "name": "Banquete: Apetite Insaciável",
        "text": "Marca um inimigo designado como \"Isca\", causa Dano de Raio massivo a ele e, em seguida, desfere imediatamente contra a \"Isca\" 1 instância do Ataque Extra do Talento aprimorado, e Ashveil ganha Carga. Esse Ataque Extra do Talento aprimorado não..."
      },
      {
        "kind": "talent",
        "name": "Rancor: Represália da Inimizade",
        "text": "Depois que a \"Isca\" é atacada por outros aliados-alvo, Ashveil regenera uma quantidade fixa de Energia, depois consome Carga para desferir um Ataque Extra contra a \"Isca\", causando Dano de Raio massivo. Depois, ganha 2 acúmulo(s) de \"Gula\"."
      },
      {
        "kind": "technique",
        "name": "Devorar: A Mão Repugnante",
        "text": "Inflige \"Confusão\" em inimigos dentro de uma área definida. Depois de entrar em combate atacando um inimigo afligido com \"Confusão\", causa Dano de Raio leve a todos os inimigos, e concede 1 ponto(s) de Carga a Ashveil."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Devorar: A Mão Repugnante antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Açoitamento: Punição do Mal conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Banquete: Apetite Insaciável na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Percorrendo o Mar Estelar",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta com +16–32% Taxa Crítica e +40% ATQ."
      },
      {
        "name": "Eu Me Aventuro para Caçar",
        "why": "Assinatura 5★ com Taxa Crítica e até 54% de DEF ignorada na Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Atenção: Não se Aventure na Lua Cheia",
        "Enquanto Ashveil está em campo, aumenta o Dano recebido por todos os inimigos em 24%. Quando a porcentagem de PV atual de um inimigo-alvo for 50% ou menor, o Dano recebido por ele aumenta para 36%."
      ],
      [
        "E2 · Batidas: Onde os Risos Ecoam",
        "O limite máximo de acúmulos de \"Gula\" aumenta para 18. Sempre que Ashveil realizar o Ataque Extra do Talento aprimorado, restaura 35% dos acúmulos de \"Gula\" removidos."
      ],
      [
        "E3 · Silêncio: Subentendido Entre Amigos",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Atenção: Engolir a Verdade por Inteira",
        "Quando Ashveil usa a sua Perícia Suprema, aumenta o ATQ em 40% por 3 rodada(s)."
      ],
      [
        "E5 · Cuidado: O Detetive Se Torna o Assassino",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Final: E Então Não Restou Nenhum",
        "Quando a \"Isca\" existir no campo, reduz a RES a Todos os Tipos de todos os inimigos em 20%. Para cada 1 acúmulo de \"Gula\" que Ashveil ganhou, o Dano causado aumenta em 4%. Esse efeito pode acumular até 30 vez(es)."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Caça com cobertura elemental Raio.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "evanescia",
    "name": "Evanescia",
    "epithet": "Caminho da Euforia",
    "rarity": 5,
    "element": "Físico",
    "path": "Euforia",
    "archetype": "Euforia / Território",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1047,
      "atk": 737,
      "def": 460,
      "spd": 104
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Físico% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Evanescia (5★ Físico · Euforia) desempenha papel de Euforia / Território com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Evanescia segue o Caminho da Euforia com elemento Físico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Evanescia na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Ementa: Teste Surpresa",
        "text": "Causa Dano Físico leve a um único inimigo designado."
      },
      {
        "kind": "skill",
        "name": "Disciplina: Veredito Final",
        "text": "Causa Dano Físico massivo a um inimigo e Dano Físico a alvos adjacentes. Adicionalmente, ganha ponto(s) de \"Piada\"."
      },
      {
        "kind": "ultimate",
        "name": "Canção da Espada: Absolvição Negada",
        "text": "Causa Dano Físico a todos os inimigos. Depois, causa Dano Físico a um inimigo aleatório, rebatendo um total de 5 vezes."
      },
      {
        "kind": "talent",
        "name": "Juventude: Tranquilidade Eterna",
        "text": "Quando Evanescia regenera Energia, ela ganha simultaneamente uma quantidade equivalente de \"Mandou Bem\". Quando Evanescia ganha \"Mandou Bem\", ela regenera simultaneamente uma quantidade equivalente de Energia. Depois de acumular uma certa quantidade..."
      },
      {
        "kind": "technique",
        "name": "Queda das Pétalas: Recordação Floral",
        "text": "Ataca imediatamente todos os inimigos dentro de um determinado alcance. Ao entrar em combate, causa Dano Físico leve a todos os inimigos e ganha \"Mandou Bem\"."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Queda das Pétalas: Recordação Floral antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Disciplina: Veredito Final conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Canção da Espada: Absolvição Negada na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Euforia Repleta de Bênçãos",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: +40% ATQ e +24% Euforia para aliados."
      },
      {
        "name": "Quando Ela Decidiu Ver",
        "why": "Assinatura 5★ com +18% Velocidade e buffs críticos e de Energia para o time."
      }
    ],
    "cavernPicks": [
      {
        "name": "Profeta de Alcance Distante",
        "best": true,
        "why": "+6% Velocidade, até +18% Taxa Crítica e +10% Euforia coletiva."
      },
      {
        "name": "Erudita Perdida na Erudição",
        "why": "Alternativa ofensiva para amplificar Perícia e Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "+40% de avanço de ação na largada para abrir buffs antes do DPS."
      }
    ],
    "eidolons": [
      [
        "E1 · Lar: Uma Prece em Dança",
        "Aumenta a PEN de RES a Todos os Tipos em 20%. Depois que a \"Mestre Raposinha\" usa um ataque, aciona adicionalmente 1 instância de Perícia da Euforia. A Perícia da Euforia concede adicionalmente a essa unidade 10..."
      ],
      [
        "E2 · Viagem: Um Desejo Pelo Desabrochar",
        "O Dano CRIT aumenta em 36%. Ao ativar o efeito de ganho de \"Mandou Bem\" do Rastro \"Contemplação do Alvoroço\"/\"Florescimento Perene\", ganha adicionalmente \"Mandou Bem\" equivalente a 50%/100% do \"Mandou Bem\" obtido desta..."
      ],
      [
        "E3 · Lâmina: Um Banquete de Maldades",
        "Nv. da Perícia Suprema +2, até um máximo de Nv. 15. Nv. do ATQ Básico +1, até um máximo de Nv. 10. Nv. da Perícia da Euforia +1, até um máximo de Nv. 15."
      ],
      [
        "E4 · Prado: Uma Destruição Pelo Vício",
        "O Dano causado por Evanescia ignora 15% da DEF do inimigo-alvo."
      ],
      [
        "E5 · Arcádia: Um Vislumbre dos Destinos",
        "Nv. da Perícia +2, até um máximo de Nv. 15. Nv. do Talento +2, até um máximo de Nv. 15. Nv. da Perícia da Euforia +1, até um máximo de Nv. 15."
      ],
      [
        "E6 · Donzela: Um Passo Rumo aos Sonhos",
        "A duração do \"Mandou Bem\" de Evanescia aumenta em 1 rodada(s). O Dano de Euforia causado por Evanescia fica 15% mais \"galhofa\". Para cada 100 pontos de \"Mandou Bem\" mantidos, fica mais \"galhofa\" adicionalmente em 2.0%...."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Euforia com cobertura elemental Físico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "silver-wolf-999",
    "name": "Loba Prateada Nv. 999",
    "epithet": "Caminho da Euforia",
    "rarity": 5,
    "element": "Imaginário",
    "path": "Euforia",
    "archetype": "Euforia / Território",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1047,
      "atk": 388,
      "def": 654,
      "spd": 110
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Imaginário% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Loba Prateada Nv. 999 (5★ Imaginário · Euforia) desempenha papel de Euforia / Território com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Loba Prateada Nv. 999 segue o Caminho da Euforia com elemento Imaginário, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Loba Prateada Nv. 999 na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Segura Esse Socão!",
        "text": "Causa Dano Imaginário leve a uma unidade inimiga designada."
      },
      {
        "kind": "skill",
        "name": "Explosão de Tietagem",
        "text": "Ganha \"Piada\". Causa Dano Imaginário a todos os inimigos."
      },
      {
        "kind": "ultimate",
        "name": "Modo Divino: LIGADO!",
        "text": "Se transforma e Avança Adiante a ação em 100%. Cria um Campo durante a Transformação. Enquanto possuir \"Mandou Bem\", para cada 1 Ponto de Perícia consumido por aliados, há uma alta chance de ativar 1 \"Loot Box Premium\": causa Dano de Euforia..."
      },
      {
        "kind": "talent",
        "name": "Deixa Com a Carry",
        "text": "Após o \"MMR Oculto\" atingir 60, a Perícia Suprema pode ser ativada. Ao ganhar \"piada\", ganha uma quantidade equivalente de \"MMR Oculto\". Quanto maior o \"MMR Oculto\", maior a Chance de CRIT. Assim que a Chance de CRIT atingir 100%, aumenta o Dano..."
      },
      {
        "kind": "technique",
        "name": "Esse é o Meta Supremo",
        "text": "Invoca os \"Feijõezinhos Esquisitões\". Use novamente para dissipar. Usar a Técnica não consome Pontos de Técnica. Os \"Feijõezinhos Esquisitões\" buscam e atacam automaticamente Inimigos Normais, consumindo 1 Ponto de Técnica para derrotá-los..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Esse é o Meta Supremo antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Explosão de Tietagem conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Modo Divino: LIGADO! na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Euforia Repleta de Bênçãos",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: +40% ATQ e +24% Euforia para aliados."
      },
      {
        "name": "Quando Ela Decidiu Ver",
        "why": "Assinatura 5★ com +18% Velocidade e buffs críticos e de Energia para o time."
      }
    ],
    "cavernPicks": [
      {
        "name": "Profeta de Alcance Distante",
        "best": true,
        "why": "+6% Velocidade, até +18% Taxa Crítica e +10% Euforia coletiva."
      },
      {
        "name": "Erudita Perdida na Erudição",
        "why": "Alternativa ofensiva para amplificar Perícia e Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "+40% de avanço de ação na largada para abrir buffs antes do DPS."
      }
    ],
    "eidolons": [
      [
        "E1 · Edição de Éter: Eidolon +1",
        "Os inimigos-alvo no Campo recebem 20% a mais de Dano. Ao sair do estado de \"Jogadora Imbatível\", o \"MMR Oculto\" não será zerado. Em vez disso, 20% do \"MMR Oculto\" será retido."
      ],
      [
        "E2 · É Uma Função, Não Um Bug",
        "Após entrar no estado de \"Jogadora Imbatível\", estende a duração de todas as melhorias nesta unidade por 1 rodada. No estado de \"Jogadora Imbatível\" atual, para cada 120 ponto(s) de \"MMR Oculto\" aumentado(s) (incluindo..."
      ],
      [
        "E3 · Quem Disse que o Nv. 15 é o Máximo?",
        "Nv. da Perícia +2, até um máximo de Nv. 15. Nv. do ATQ Básico +1, até um máximo de Nv. 10. Nv. da Perícia da Euforia +1, até um máximo de Nv. 15."
      ],
      [
        "E4 · Eu vim. Eu vi. Eu... Derrotei!",
        "O Dano de Euforia causado por \"Demonstração de Dano do Honkai\" adicionalmente leva em consideração \"Piada\", igual ao valor original multiplicado por 5."
      ],
      [
        "E5 · ATQ Básico É a Nova Perícia Suprema",
        "Nv. da Perícia Suprema +2, até um máximo de Nv. 15. Nv. do Talento +2, até um máximo de Nv. 15. Nv. da Perícia da Euforia +1, até um máximo de Nv. 15."
      ],
      [
        "E6 · Eu Upei Sozinha!",
        "O Dano de Euforia causado durante o ATQ Básico Aprimorado fica 50% mais \"galhofa\". Quando inimigos-alvo entram em combate, eles são implantados com \"Fraqueza Absoluta\": possui Fraqueza contra Todos os Tipos, e reduz a..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Euforia com cobertura elemental Imaginário.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "mortenax-blade",
    "name": "Mortenax Blade",
    "epithet": "Caminho da Inexistência",
    "rarity": 5,
    "element": "Fogo",
    "path": "Inexistência",
    "archetype": "Debuff / Acheron",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1358,
      "atk": 543,
      "def": 485,
      "spd": 107
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Fogo% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Mortenax Blade (5★ Fogo · Inexistência) desempenha papel de Debuff / Acheron com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Mortenax Blade segue o Caminho da Inexistência com elemento Fogo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Mortenax Blade na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Uma Lâmina Quebrada Ainda Mata",
        "text": "Causa Dano de Fogo leve a um inimigo e inflige o estado de \"Provocação\" no alvo."
      },
      {
        "kind": "skill",
        "name": "Uma Chuva de Lâminas Sela o Destino",
        "text": "Consome PV e causa Dano de Fogo a todos os inimigos. Depois, causa Dano de Fogo leve a inimigos únicos, ricocheteando 4 vez(es)."
      },
      {
        "kind": "ultimate",
        "name": "Fornax Ex Corpore",
        "text": "Inflige \"Abraço das Chamas Malditas\" em todos os inimigos, fazendo com que a DEF dos alvos seja reduzida e o Dano sofrido por eles aumente. Depois, consome os PV dessa unidade para ativar um Campo. Enquanto o Campo estiver ativo, esta unidade entra..."
      },
      {
        "kind": "talent",
        "name": "Todo Carma Cobra Seu Preço",
        "text": "Enquanto o Campo está ativo, após um aliado-alvo atacar um inimigo, inflige o estado de \"Abraço das Chamas Malditas\" no inimigo e concede Carga a Mortenax Blade. Quando a Carga atinge 9 pontos e seus PV são maiores que 1, consome 9 de Carga para..."
      },
      {
        "kind": "technique",
        "name": "O Alcance da Lâmina Não Poupa Ninguém",
        "text": "Ataca todos os inimigos dentro do alcance. Ao entrar em combate, inflige o estado de \"Provocação\" em todos os inimigos e reduz o Dano recebido por esta unidade."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative O Alcance da Lâmina Não Poupa Ninguém antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Uma Chuva de Lâminas Sela o Destino conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Fornax Ex Corpore na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Determinação Brilha Como Gotas de Suor",
        "best": true,
        "why": "Reduz a DEF inimiga em -16% (S5) em qualquer ataque, inclusive Básico."
      },
      {
        "name": "Boa Noite e Durma Bem",
        "why": "Soma até +72% de Dano contra alvos com 3 penalidades."
      }
    ],
    "cavernPicks": [
      {
        "name": "Águia da Linha do Crepúsculo",
        "best": true,
        "why": "+25% de avanço de ação após cada Perícia Suprema."
      },
      {
        "name": "Mergulhadora Pioneira de Águas Mortas",
        "why": "Excelente conjunto ofensivo quando focado em dano crítico pessoal."
      }
    ],
    "planarPicks": [
      {
        "name": "Izumo Gensei e Reino Divino de Takama",
        "best": true,
        "why": "+12% ATQ e +12% Taxa Crítica com outro aliado da Inexistência."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "Garante ação no início do Ciclo 0 para plantar debuffs cedo."
      }
    ],
    "eidolons": [
      [
        "E1 · Antes da Minha Morte, Eu Era Incompleto",
        "Enquanto o Campo está ativo, reduz a RES a Todos os Tipos de todos os inimigos em 20%. Após usar a Perícia extra do Talento, a contagem regressiva de \"Fúria Infinita\" tem sua ação atrasada em 15%."
      ],
      [
        "E2 · Meu Coração Era Cinza, Mas a Chama Permaneceu",
        "Quando um personagem aliado usa a Perícia Suprema para causar Dano, considera-se como se ele tivesse utilizado um Ataque Extra. O Dano causado pelo Ataque Extra de aliados-alvo aumenta em 75%. O limite superior de Carga..."
      ],
      [
        "E3 · Além da Margem, a Ira Revelada",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E4 · O Ressentimento Forjado, a Lâmina Originou",
        "\"Coração, Refinado ao Infinito\" aumenta adicionalmente o Dano causado dos aliados-alvo em 50%."
      ],
      [
        "E5 · Rompi Meus Infortúnios, Sabendo que a Morte Gera Vida",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Se a Imortalidade Pudesse Morrer, Eu Tomaria SUA Vida",
        "Enquanto o Campo persistir, quando Mortenax Blade recebe Dano ou consome PV, ele ganha 1 Carga. Esse efeito pode ser ativado novamente após o término da rodada de qualquer alvo. O multiplicador de Dano de \"Tenax Per..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Inexistência com cobertura elemental Fogo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "rin-tohsaka",
    "name": "Rin Tohsaka",
    "epithet": "Caminho da Erudição",
    "rarity": 5,
    "element": "Quântico",
    "path": "Erudição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1047,
      "atk": 698,
      "def": 460,
      "spd": 102
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Quântico% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Rin Tohsaka (5★ Quântico · Erudição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Rin Tohsaka segue o Caminho da Erudição com elemento Quântico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Rin Tohsaka na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Bajiquan",
        "text": "Causa Dano Quântico leve a um inimigo designado."
      },
      {
        "kind": "skill",
        "name": "Espada de Joias Zelretch",
        "text": "Causa Dano Quântico a um inimigo designado."
      },
      {
        "kind": "ultimate",
        "name": "An Gal Ta Ki Gal Šè",
        "text": "Causa Dano Quântico massivo a um inimigo-alvo designado e Dano Quântico a outros inimigos-alvo. Quando usada, aumenta o Dano sofrido por todos os inimigos e recupera Ponto(s) de Perícia para os aliados."
      },
      {
        "kind": "talent",
        "name": "Taumaturgia de Gemas",
        "text": "Ao entrar em combate, ganha 20 \"Energia de Gema\". Quando um aliado-alvo consome ou recupera Pontos de Perícia, aumenta o Dano CRIT dele e concede \"Energia de Gema\" a Rin Tohsaka. Se Rin Tohsaka possuir 15 ou mais \"Energia de Gema\", ou se os Pontos..."
      },
      {
        "kind": "technique",
        "name": "Conversão de Carga",
        "text": "Após usar a Técnica, ganha 10 ponto(s) de \"Energia de Gema\" no início do próximo combate."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Conversão de Carga antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Espada de Joias Zelretch conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare An Gal Ta Ki Gal Šè na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Cálculo Incessante",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +52% ATQ e +16% Velocidade em AoE."
      },
      {
        "name": "Em Direção ao Inalcançável",
        "why": "+12% Taxa Crítica, +60% Dano e +1 SP ao ativar Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Aprendiz de Zelretch",
        "Se uma instância da Perícia Aprimorada consumir 30 ou mais \"Energia de Gema\", Rin Tohsaka ganha \"Gema das Sombras\" igual à quantidade de \"Energia de Gema\" consumida. Enquanto possuir \"Gema das Sombras\", a Perícia é..."
      ],
      [
        "E2 · Viajante Dimensional",
        "O Dano de Perícia causado por Rin Tohsaka aumenta em 30%. Enquanto Rin Tohsaka estiver em campo, o Dano de Perícia causado por todos os aliados se torna 130% do Dano original."
      ],
      [
        "E3 · Guerra do Santo Graal: Memorial da Vitória",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Demônio Vermelho: Velocidade Tripla",
        "Quando o efeito de bônus de Dano CRIT do Talento \"Taumaturgia de Gema\" é aplicado em Rin Tohsaka, o efeito pode acumular até 2 vez(es)."
      ],
      [
        "E5 · Deusa do Favor de Vênus",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Dessa Vez Eu Arrasei!",
        "A PEN de RES a Todos os Tipos de Rin Tohsaka aumenta em 20%. Ao usar a Perícia Suprema, ganha 24 ponto(s) de \"Energia de Gema\" e 1 rodada extra."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Erudição com cobertura elemental Quântico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "gilgamesh",
    "name": "Gilgamesh",
    "epithet": "Caminho da Destruição",
    "rarity": 5,
    "element": "Raio",
    "path": "Destruição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1125,
      "atk": 717,
      "def": 509,
      "spd": 97
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Raio% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Gilgamesh (5★ Raio · Destruição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Gilgamesh segue o Caminho da Destruição com elemento Raio, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Gilgamesh na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Golpe Sem Convicção",
        "text": "Causa Dano de Raio leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "Portão da Babilônia",
        "text": "Ganha \"Reconhecimento do Rei\", permitindo que esta unidade ignore parte da DEF do alvo ao causar Dano. Causa Dano de Raio a um inimigo e Dano de Raio a alvos adjacentes."
      },
      {
        "kind": "ultimate",
        "name": "Enuma Elish",
        "text": "Causa Dano de Raio massivo a todos os inimigos. Adicionalmente, causa Dano de Raio leve a inimigos aleatórios, ricocheteando 10 vez(es)."
      },
      {
        "kind": "talent",
        "name": "\"Divirta-me ao Máximo\"",
        "text": "Quando um aliado de equipe usa a Perícia Suprema, Gilgamesh ganha \"Fardo do Rei\", que aumenta o Dano de Perícia Suprema causado por esta unidade. Inicialmente, usa o ATQ Básico automaticamente no início da rodada desta unidade. Quando outro..."
      },
      {
        "kind": "technique",
        "name": "Enkidu",
        "text": "Cria uma Dimensão Especial. Os inimigos na Dimensão Especial entram no estado de \"Permissão do Rei\" e interrompem todas as suas ações. Atacar um inimigo no estado de \"Permissão do Rei\" faz com que todos os inimigos no estado de \"Permissão do Rei\"..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Enkidu antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Portão da Babilônia conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Enuma Elish na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Na Queda de um Aeon",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +64% ATQ e +24% Dano após Quebra."
      },
      {
        "name": "Onde os Sonhos Devem Repousar",
        "why": "Opção 5★ de altíssimo Efeito de Quebra (+60%) e Vulnerabilidade."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Aquele Que Testemunhou as Profundezas",
        "Quando Gilgamesh está com o \"Reconhecimento do Rei\", o efeito de ignorar DEF também se aplica aos outros aliados, e o \"Reconhecimento do Rei\" aumenta adicionalmente o ATQ de Gilgamesh em 60%. Ao usar a Perícia, regenera..."
      ],
      [
        "E2 · A Sabedoria Que Tudo Abarcou",
        "Ao entrar em combate, Gilgamesh ganha 5 \"Interesse\". Ao usar a Perícia Suprema, ganha adicionalmente 5 \"Interesse\". O multiplicador de Dano da Perícia \"Portão da Babilônia\" contra o alvo principal aumenta em 100%, e o..."
      ],
      [
        "E3 · A Jornada Que Percorreu Longas Distâncias",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · O Rei Que Não Se Curvou a Ninguém",
        "Aumenta a Taxa de Regeneração de Energia de Gilgamesh em 20%."
      ],
      [
        "E5 · A Espada Que Separou Deuses de Homens",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · A Alma que Carregou a Amizade",
        "Aumenta o multiplicador de Dano de ricochete da Perícia Suprema \"Enuma Elish\" em 80%. Enquanto Gilgamesh estiver em campo, aumenta a PEN de RES a Todos os Tipos dos personagens aliados em 20%. Quando um companheiro de..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Destruição com cobertura elemental Raio.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "himeko-nova",
    "name": "Himeko · Nova",
    "epithet": "Caminho da Erudição",
    "rarity": 5,
    "element": "Fogo",
    "path": "Erudição",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Consumidor (-SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1125,
      "atk": 756,
      "def": 485,
      "spd": 98
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Fogo% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Himeko · Nova (5★ Fogo · Erudição) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Consumidor (-SP).",
    "about": "Himeko · Nova segue o Caminho da Erudição com elemento Fogo, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Himeko · Nova na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Acenda a Primeira Estrela-Guia",
        "text": "Causa Dano de Fogo leve a um inimigo."
      },
      {
        "kind": "skill",
        "name": "Erga o Archote que Guia o Caminho",
        "text": "Após usar a Perícia, recupera imediatamente todos os usos de Perícia de Assistência. Himeko - Nova ganha \"Semáforo da Navegadora\". Quando Himeko - Nova possui \"Semáforo da Navegadora\", o Dano causado aumenta. No início de cada rodada, recupera..."
      },
      {
        "kind": "ultimate",
        "name": "Nós, Também Trilhamos as Estrelas",
        "text": "Durante a Perícia Suprema, pode utilizar \"Feixe de Partículas Hiperluminal\" ou \"Pulso de Aniquilação Orbital\" contra todos os inimigos. No final, causa Dano de Fogo a 3 inimigos únicos aleatórios."
      },
      {
        "kind": "talent",
        "name": "Rumo à Expedição Ardente",
        "text": "Quando Himeko - Nova está em campo, implanta um Território, concedendo a todos os personagens aliados a Perícia de Assistência. Quando um personagem aliado usa a Perícia de Assistência, Himeko - Nova recebe aumento de PEN de RES a Todos os Tipos e..."
      },
      {
        "kind": "technique",
        "name": "Cruzeiro da Cartógrafa Estelar",
        "text": "Aumenta os Pontos de Técnica máximos em 3. Após usar a Técnica ativamente, entra no estado de \"Cruzeiro\" e consome 2 Pontos de Técnica para atacar todos os inimigos dentro de um determinado alcance. Após entrar em combate, usa a Perícia 1 vez no..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Cruzeiro da Cartógrafa Estelar antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Erga o Archote que Guia o Caminho conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Nós, Também Trilhamos as Estrelas na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Cálculo Incessante",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: até +52% ATQ e +16% Velocidade em AoE."
      },
      {
        "name": "Em Direção ao Inalcançável",
        "why": "+12% Taxa Crítica, +60% Dano e +1 SP ao ativar Suprema."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Aquilo que Trilhamos é o Desbravamento",
        "O número de usos extras da Perícia de Assistência concedidos pelo Talento aumenta em 1. Enquanto estiver no estado de \"Protocolo de Companhia: Veredito\", o número de usos da Perícia Suprema necessários para utilizar a..."
      ],
      [
        "E2 · A Bandeira, A Vela que Jamais se Recolhe",
        "O limite de usos da Perícia de Assistência de Himeko - Nova aumenta para 2, e o Dano causado pela Perícia Suprema e pela Perícia de Assistência passa a ser 130% do Dano original. Durante o estado \"Semáforo da..."
      ],
      [
        "E3 · Nós, Nascidos das Estrelas, Contemplamos os Astros",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Que Nenhuma Mão Erguida aos Céus Fique Sem Amparo",
        "Ao usar a Perícia de Assistência via o Talento \"Rumo à Expedição Ardente\", o bônus de PEN de RES a Todos os Tipos agora é aplicado a todos os aliados. E quando Himeko - Nova obtém esse efeito, sua PEN de RES a Todos os..."
      ],
      [
        "E5 · Atravesse o Cosmos e Vá Além",
        "Nv. da Perícia +2, até no máximo Nv. 15. Nv. do Talento +2, até no máximo Nv. 15."
      ],
      [
        "E6 · Nosso é o Juramento Rumo às Estrelas",
        "A PEN de RES a Fogo de Himeko - Nova aumenta em 20%. O máximo de \"Energia Fonte\" aumenta para 6. Quando um aliado usa ou ativa uma Perícia de Assistência, o Dano causado pela Perícia de Assistência aumenta em 75%, e..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Erudição com cobertura elemental Fogo.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "aha",
    "name": "Aeon Aha",
    "epithet": "Caminho da Euforia",
    "rarity": 5,
    "element": "Quântico",
    "path": "Euforia",
    "archetype": "Euforia / Território",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1047,
      "atk": 679,
      "def": 509,
      "spd": 94
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Quântico% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Aeon Aha (5★ Quântico · Euforia) desempenha papel de Euforia / Território com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Aeon Aha segue o Caminho da Euforia com elemento Quântico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Aeon Aha na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Congelestrelas, Começa o Espetáculo!",
        "text": "Causa Dano de Euforia Quântico a um inimigo-alvo."
      },
      {
        "kind": "skill",
        "name": "Este Emanador Foi Certificado por Aha™",
        "text": "Permite que um personagem aliado designado (exceto esta unidade) obtenha o estado de \"Emanador da Euforia\" e, em seguida, realiza imediatamente um Ataque Extra, causando Dano de Euforia Quântico a todos os inimigos. O alvo com o estado de \"Emanador..."
      },
      {
        "kind": "ultimate",
        "name": "Aha! Que Haja Riso",
        "text": "Avança Adiante a ação de Aha. Aeon ★ Aha obtém o estado de \"Faces da Euforia\". Causa Dano de Euforia Quântico massivo a todos os inimigos. Em seguida, causa Dano de Euforia Quântico a inimigos aleatórios, ricocheteando um total de 5 vez(es)."
      },
      {
        "kind": "talent",
        "name": "Faça Maravilhas com Aha",
        "text": "A Perícia Suprema pode ser ativada após o \"Imaginouro\" atingir 8 ponto(s). Após atingir seu limite máximo, o \"Imaginouro\" ainda pode exceder esse limite até 10. Depois de usar o ATQ Básico, a Perícia ou a Perícia da Euforia, Aeon ★ Aha ganha..."
      },
      {
        "kind": "technique",
        "name": "ABRACADABRA!",
        "text": "Após usar a Técnica, cria uma Dimensão Especial ao redor desta unidade. Inimigos dentro da Dimensão Especial sofrem \"Equívoco\". Inimigos que sofrem \"Equívoco\" não conseguem detectar aliados-alvo. Após entrar em combate, Aha ganha imediatamente 1..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative ABRACADABRA! antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Este Emanador Foi Certificado por Aha™ conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Aha! Que Haja Riso na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Euforia Repleta de Bênçãos",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: +40% ATQ e +24% Euforia para aliados."
      },
      {
        "name": "Quando Ela Decidiu Ver",
        "why": "Assinatura 5★ com +18% Velocidade e buffs críticos e de Energia para o time."
      }
    ],
    "cavernPicks": [
      {
        "name": "Profeta de Alcance Distante",
        "best": true,
        "why": "+6% Velocidade, até +18% Taxa Crítica e +10% Euforia coletiva."
      },
      {
        "name": "Erudita Perdida na Erudição",
        "why": "Alternativa ofensiva para amplificar Perícia e Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "+40% de avanço de ação na largada para abrir buffs antes do DPS."
      }
    ],
    "eidolons": [
      [
        "E1 · Quem Deu Uma Risadinha no Silêncio Primordial?",
        "Ao entrar em combate, ganha imediatamente 5 \"Imaginouro\". Quando Aeon ★ Aha está presente, concede uma galhofa de 15% ao Dano de Euforia causado por todos os aliados-alvo."
      ],
      [
        "E2 · Entre os Olhos Divinos e os Seus",
        "Aprimora os efeitos de Ascensão do Caminho da Euforia: {series_ref_skill_desc:UIText_SeriesSkillDescFormat,151129,2}"
      ],
      [
        "E3 · Um Baralho Marcado de Tristeza e Alegria",
        "Nv. da Perícia Suprema +2, até um máximo de Nv. 15. Nv. do ATQ Básico +1, até um máximo de Nv. 10. Nv. da Perícia da Euforia +1, até um máximo de Nv. 15."
      ],
      [
        "E4 · O Destino de uma Piada na Caixa-Preta",
        "O multiplicador do Dano Verdadeiro causado pela Perícia da Euforia aumenta em 25% do seu valor original. Quando Aeon ★ Aha causa Dano de Euforia, 100% adicional do total de \"Mandou Bem\" dos aliados será levado em..."
      ],
      [
        "E5 · Moi no Palco e Eu nos Bastidores",
        "Nv. da Perícia +2, até um máximo de Nv. 15. Nv. do Talento +2, até um máximo de Nv. 15. Nv. da Perícia da Euforia +1, até um máximo de Nv. 15."
      ],
      [
        "E6 · Pois Aha Disse: Você é Euforia",
        "Os inimigos-alvo sempre carregam o efeito \"Dívida de Euforia\", que ocupa pelo menos 20% dos PV máximos deles. Após Aeon ★ Aha usar a Perícia Suprema pela primeira vez, a ação de \"Aha\" é Avançada Adiante em 100%, e Aha..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Euforia com cobertura elemental Quântico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "robin-summeretto",
    "name": "Robin · Summeretto",
    "epithet": "Caminho da Recordação",
    "rarity": 5,
    "element": "Vento",
    "path": "Recordação",
    "archetype": "Hypercarry / Invocação",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1203,
      "atk": 601,
      "def": 485,
      "spd": 95
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Vento% ou ATQ%",
      "rope": "ATQ%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Robin · Summeretto (5★ Vento · Recordação) desempenha papel de Hypercarry / Invocação com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Robin · Summeretto segue o Caminho da Recordação com elemento Vento, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Robin · Summeretto na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "O Mar Canta no Meu Tom",
        "text": "Causa Dano de Vento leve a um único inimigo."
      },
      {
        "kind": "skill",
        "name": "O Verão Toca a Alma",
        "text": "Invoca o Memoespírito Gravi dos \"Pássaros de Verão\". Se \"Pássaros de Verão\" já estiverem em campo, restaura os PV de \"Pássaros de Verão\" e obtém ponto(s) de \"Vibrações\"."
      },
      {
        "kind": "ultimate",
        "name": "Imersão na Rapsódia Azul",
        "text": "Avança Adiante a ação de um aliado designado (excluindo Robin - Summeretto) e regenera Energia. Em seguida, concede a ele o efeito \"Convidado Especial\". Quando esse personagem ou sua invocação ataca, eles também concedem \"Vibrações\" à Robin -..."
      },
      {
        "kind": "talent",
        "name": "Asas Irrefreáveis",
        "text": "Quando um aliado-alvo usa um ataque, fornece Cura ou fornece um Escudo, Robin - Summeretto ganha \"Vibrações\". Quando os pontos de \"Vibrações\" atingem um determinado valor, invoca respectivamente Batera e Midi dos \"Pássaros de Verão\". Após todos os..."
      },
      {
        "kind": "technique",
        "name": "Nós Somos a Melodia",
        "text": "Ao entrar em combate, Avança Adiante a ação, ganha \"Vibrações\" imediatamente e aumenta o Dano causado por todos os aliados."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Nós Somos a Melodia antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use O Verão Toca a Alma conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Imersão na Rapsódia Azul na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "As Cortinas da Memória Nunca Caem",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: +12% Velocidade e +16% Dano para o time."
      },
      {
        "name": "Vitória em um Piscar de Olhos",
        "why": "Opção 4★ S5 gratuita com +24% Dano Crítico e +16% Dano de equipe."
      }
    ],
    "cavernPicks": [
      {
        "name": "Erudita Perdida na Erudição",
        "best": true,
        "why": "+8% Taxa Crítica e +20% a +45% de Dano em Perícia e Suprema."
      },
      {
        "name": "O Valente de Voo Rasante",
        "why": "Alternativa forte para carregadores com Ataque Extra."
      }
    ],
    "planarPicks": [
      {
        "name": "Salsotto Inerte",
        "best": true,
        "why": "+8% Taxa Crítica e +15% Dano na Perícia Suprema e Ataques Extras."
      },
      {
        "name": "Duran, Dinastia dos Lobos Errantes",
        "why": "Acumula até +25% Dano de Ataque Extra e +25% Dano Crítico."
      }
    ],
    "eidolons": [
      [
        "E1 · Pássaro Veranil Errante",
        "Os \"Pássaros de Verão\" manterão uma contagem de 100% do Dano que não seja Dano Verdadeiro causado pelos aliados-alvo. Ao usar a Perícia do Memoespírito, causa adicionalmente Dano Verdadeiro ao inimigo-alvo com os PV..."
      ],
      [
        "E2 · Um Coração de Águas Calmas",
        "Aumenta a PEN de RES a Todos os Tipos dos aliados-alvo em 18%. O limite máximo de \"Vibrações\" de Robin - Summeretto aumenta em 20. A primeira vez que um aliado-alvo usa uma habilidade durante a rodada de qualquer alvo..."
      ],
      [
        "E3 · Ecos Deixados pelo Caminho",
        "Nv. de Perícia +2, até no máximo Nv. 15. Nv. de Talento +2, até no máximo Nv. 15. Nv. de Talento do Memoespírito +1, até no máximo Nv. 10."
      ],
      [
        "E4 · Variações de Melodia",
        "Ao entrar no estado de \"Agitação\", ganha imediatamente 12 ponto(s) de \"Vibrações\", e a VEL de \"Pássaros de Verão\" aumenta em (20% + \"Vibrações\" atuais × 0.5%)."
      ],
      [
        "E5 · Novamente, Em Direção ao Amanhecer",
        "Nv. da Perícia Suprema +2, até no máximo Nv. 15. Nv. do ATQ Básico +1, até no máximo Nv. 10. Nv. da Perícia do Memoespírito +1, até no máximo Nv. 10."
      ],
      [
        "E6 · Uma Canção Sem Nome",
        "Aumenta o multiplicador de Dano da Perícia do Memoespírito em 100% do valor original. No estado de \"Agitação\", a Perícia Suprema de Robin - Summeretto pode ser armazenada até 2 vezes. Ao entrar no estado de \"Agitação\"..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Recordação com cobertura elemental Vento.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  },
  {
    "slug": "aventurine-veraneio",
    "name": "Aventurine · Veraneio",
    "epithet": "Caminho da Euforia",
    "rarity": 5,
    "element": "Quântico",
    "path": "Euforia",
    "archetype": "Euforia / Território",
    "spRole": "Neutro (0 SP)",
    "faction": "Expresso Astral / Cosmos",
    "stats": {
      "hp": 1164,
      "atk": 485,
      "def": 606,
      "spd": 107
    },
    "energyCost": 110,
    "spdTarget": "134+ VEL (2 ações no Ciclo 0)",
    "mainStats": {
      "body": "Taxa Crítica ou Dano Crítico",
      "feet": "Velocidade (134–160+)",
      "sphere": "Bônus de Dano Quântico% ou ATQ%",
      "rope": "Taxa de Regeneração de Energia%",
      "substats": "Velocidade (até meta) > Taxa/Dano Crít. > ATQ% / PV%"
    },
    "verdict": "Aventurine · Veraneio (5★ Quântico · Euforia) desempenha papel de Euforia / Território com custo de Suprema 110 e perfil Neutro (0 SP).",
    "about": "Aventurine · Veraneio segue o Caminho da Euforia com elemento Quântico, trazendo kit oficial para compor os esquadrões do Expresso Astral.",
    "howTo": "Mantenha Aventurine · Veraneio na meta de 134+ VEL (2 ações no Ciclo 0), sincronizando Perícia e Perícia Suprema com os buffs de Velocidade e SP do quarteto.",
    "skills": [
      {
        "kind": "basic",
        "name": "Tempestade Certeira",
        "text": "Causa Dano Quântico leve a um inimigo designado."
      },
      {
        "kind": "skill",
        "name": "Golpe das Areias Ferventes",
        "text": "Causa Dano Quântico a todos os inimigos, obtém \"Piada\" e \"Fervor\"."
      },
      {
        "kind": "ultimate",
        "name": "Vitória Sobre as Ondas",
        "text": "Causa Dano Quântico massivo a todos os inimigos, obtém \"Piada\" e \"Fervor\", e aumenta a VEL."
      },
      {
        "kind": "talent",
        "name": "Aposta com o Eco Abissal",
        "text": "A duração de \"Mandou Bem\" de Aventurine - Veraneio aumenta em 1 rodada. Após um aliado atacar, Aventurine - Veraneio ganha \"Fervor\" e \"Piada\". Quando \"Fervor\" atinge um determinado valor, Aventurine - Veraneio usa imediatamente \"Um Brinde ao Calor..."
      },
      {
        "kind": "technique",
        "name": "Ondas em Águas Tranquilas",
        "text": "Avança rapidamente por uma distância definida e ataca os inimigos contra os quais fizer contato. Após entrar em combate ao atacar inimigos, causa Dano Quântico leve a todos os inimigos e obtém \"Fervor\" e \"Mandou Bem\". Os Pontos de Técnica não são..."
      }
    ],
    "rotation": [
      [
        "1. Técnica de Abertura",
        "Ative Ondas em Águas Tranquilas antes de iniciar o combate."
      ],
      [
        "2. Ciclo de Perícia",
        "Use Golpe das Areias Ferventes conforme o saldo de SP da equipe."
      ],
      [
        "3. Perícia Suprema",
        "Dispare Vitória Sobre as Ondas na janela de vulnerabilidade ou logo após o avanço de ação."
      ]
    ],
    "conePicks": [
      {
        "name": "Euforia Repleta de Bênçãos",
        "best": true,
        "why": "Cone 5★ S5 gratuito da Loja da Herta: +40% ATQ e +24% Euforia para aliados."
      },
      {
        "name": "Quando Ela Decidiu Ver",
        "why": "Assinatura 5★ com +18% Velocidade e buffs críticos e de Energia para o time."
      }
    ],
    "cavernPicks": [
      {
        "name": "Profeta de Alcance Distante",
        "best": true,
        "why": "+6% Velocidade, até +18% Taxa Crítica e +10% Euforia coletiva."
      },
      {
        "name": "Erudita Perdida na Erudição",
        "why": "Alternativa ofensiva para amplificar Perícia e Suprema."
      }
    ],
    "planarPicks": [
      {
        "name": "Lushaka, os Mares Submersos",
        "best": true,
        "why": "+5% Regeneração de Energia e +12% ATQ para o Slot 1."
      },
      {
        "name": "Vonwacq Vivaz",
        "why": "+40% de avanço de ação na largada para abrir buffs antes do DPS."
      }
    ],
    "eidolons": [
      [
        "E1 · Férias em Perigo",
        "Aumenta a PEN de RES de Todos os Tipos em 24%. O Talento é aprimorado: quando \"Fervor\" atinge 10/20/30 pontos, usa imediatamente \"Um Brinde ao Calor do Verão!\"."
      ],
      [
        "E2 · Ocioso como a Maré",
        "Aumenta o limite máximo de \"Fervor\" para 50 pontos. Quando \"Fervor\" atinge 40/50 pontos, também ativa o Talento para usar \"Um Brinde ao Calor do Verão!\". Após usar uma Perícia da Euforia, concede adicionalmente 4..."
      ],
      [
        "E3 · Encontro Relaxante",
        "Nv. da Perícia +2, até um máximo de Nv. 15. Nv. do Talento +2, até um máximo de Nv. 15. Nv. da Perícia da Euforia +1, até um máximo de Nv. 15."
      ],
      [
        "E4 · Com o Sol Não se Negocia",
        "Quando Aventurine - Veraneio usa a Perícia, permite que o Dano causado por todos os aliados ignore 18% da DEF dos inimigos-alvo, durando por 3 rodada(s)."
      ],
      [
        "E5 · Tirando a Sorte Grande",
        "Nv. da Perícia Suprema +2, até um máximo de Nv. 15. Nv. do ATQ Básico +1, até um máximo de Nv. 10. Nv. da Perícia da Euforia +1, até um máximo de Nv. 15."
      ],
      [
        "E6 · O Passado na Pista Rápida",
        "O Dano de Euforia causado por Aventurine - Veraneio fica 25% mais galhofa. Após Aventurine - Veraneio usar a Perícia da Euforia 2 vez(es), todas as Perícias da Euforia subsequentes se tornam \"O Verão é Maravilhoso\", e,..."
      ]
    ],
    "strengths": [
      "Integração direta no Caminho da Euforia com cobertura elemental Quântico.",
      "Possui opções acessíveis de Cones gratuitos S5 da Loja da Herta ou Salão Esquecido."
    ],
    "weaknesses": [
      "Requer ajuste fino de Velocidade e Pontos de Perícia para render o máximo em Memória do Caos e Arbitragem."
    ],
    "partners": [
      {
        "slug": "sunday",
        "why": "Adianta ação em 100%, regenera Energia e amplifica Dano Crítico."
      },
      {
        "slug": "tribbie",
        "why": "Entrega +24% Penetração de RES universal e Vulnerabilidade em área."
      }
    ]
  }
]
