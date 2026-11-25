import type { GiArtifactName, GiWeaponName } from './equipment'

/**
 * Guias completos de sistemas de Genshin Impact, em português.
 */

export interface GiGuideHighlight {
  value: string
  label: string
  note?: string
}

export interface GiGuideCompareSide {
  label: string
  badge?: string
  points: string[]
}

export interface GiGuideCompare {
  title?: string
  left: GiGuideCompareSide
  right: GiGuideCompareSide
  verdict?: string
}

export interface GiGuideQa {
  q: string
  a: string
}

export interface GiGuideCallout {
  kind: 'tip' | 'warn' | 'example'
  title: string
  p: string[]
  list?: string[]
}

export interface GiGuideStep {
  title: string
  text: string
}

export interface GiGuideLink {
  label: string
  to: string
  note?: string
}

export interface GiGuideTeamCard {
  name: string
  badge: string
  slots: string[]
  note: string
}

export type GiGuideWidget = 'cv-calc' | 'er-calc'

export interface GiGuideBlock {
  h?: string
  p?: string[]
  list?: string[]
  steps?: GiGuideStep[]
  table?: { head: string[]; rows: string[][]; caption?: string }
  compare?: GiGuideCompare
  callouts?: GiGuideCallout[]
  qa?: GiGuideQa[]
  links?: GiGuideLink[]
  /** Cartões visuais de Conjuntos de Artefatos (4p) renderizados direto do catálogo. */
  artifacts?: GiArtifactName[]
  /** Cartões visuais de Armas renderizados direto do catálogo. */
  weapons?: GiWeaponName[]
  /** Cartões clicáveis de equipes que carregam direto no Simulador de Times (#/genshin/times). */
  teams?: GiGuideTeamCard[]
  /** Calculadora interativa embutida no próprio guia. */
  widget?: GiGuideWidget
}

export interface GiGuide {
  slug: string
  title: string
  summary: string
  tag: string
  minutes: number
  source: string
  highlights: GiGuideHighlight[]
  blocks: GiGuideBlock[]
}

export const GUIDES: GiGuide[] = [
  {
    slug: 'primeiros-passos-e-rotina',
    title: 'Primeiros Passos, Rank de Aventura (AR 1 → 55+) e Rotina de 10 Minutos',
    summary: 'Como evoluir sua conta sem desperdiçar Resina Frágil antes do AR 45, usar Pontos de Encontro para pular Missões Diárias em segundos e quais personagens 4★ carregam toda a campanha até o endgame.',
    tag: 'Iniciantes e Rotina',
    minutes: 8,
    source: '/misc/new-player-guide',
    highlights: [
      { value: 'AR 45', label: 'Marco dos Artefatos 5★', note: 'Guarde 100% das Resinas Frágeis até destravar os domínios Nv. 90!' },
      { value: '120 Resina', label: 'Pontos de Encontro', note: 'Gastar Resina completa as 4 Missões Diárias instantaneamente' },
      { value: '7 Pilares 4★', label: 'Investimento Seguro', note: 'Bennett, Iansan, Chevreuse, Xingqiu, Fischl, Kuki e Xiangling' },
      { value: '3 Chefes', label: 'Meia-Resina Semanal', note: 'Os 3 primeiros Chefes Semanais custam apenas 30 de Resina cada' },
    ],
    blocks: [
      {
        h: 'A linha do tempo do Rank de Aventura (AR 1 ao AR 55+)',
        p: [
          'O erro mais caro em Genshin Impact é tratar uma conta iniciante como uma conta de endgame — derretendo dezenas de **Resinas Frágeis** em domínios de artefatos roxos que serão descartados duas semanas depois. Respeite as quatro fases naturais do **Rank de Aventura (AR)**:',
        ],
        table: {
          head: ['Faixa de AR', 'Onde gastar a Resina diária', 'Artefatos recomendados', 'Regra de Ouro'],
          rows: [
            [
              '**AR 1 – 29** (Início)',
              'Linhas Ley (Mora e Livros de EXP) + Chefes de Mundo para ascender 1 DPS e 1 Curandeiro',
              'Peças azuis/roxas de baús: `Berserker` (+12% Taxa Crít.), `Instrutor` (+80 PE) e `O Exilado` (+Recarga)',
              '**Não pise em domínios de artefatos!** Suba apenas a Pluma da Morte para ganhar ATQ fácil.',
            ],
            [
              '**AR 30 – 44** (Transição)',
              'Materiais de Arma Nv. 70–80, Talentos Nv. 6 dos titulares e Chefes de Ascensão',
              'Continue com `Instrutor` (nos suportes) e `Gladiador / Berserker` (no DPS)',
              '**Tranque todas as Resinas Frágeis** recebidas da Katheryne e do Passe de Batalha!',
            ],
            [
              '**AR 45** (O Grande Salto)',
              'Domínios de Artefatos Nível IV (Nv. 90) — **100% de garantia de 1 peça 5★ a cada 20 de Resina**',
              'Transição para conjuntos 5★ modernos (`Códice`, `Pergaminho`, `Caçador`, `Noite da Revelação`)',
              'Se o domínio Nv. 90 estiver difícil solo, clique em **"Combinar" (Co-op)** para farmar em grupo!',
            ],
            [
              '**AR 50 – 55+** (Endgame)',
              'Armas 90/90 → Gatilhos de Reação 90/90 → Talentos 9–10 → Refinamento de Artefatos e Teatro Imaginário',
              'Conjuntos fechados de 4 peças + reciclagem no Relicário Místico e Elixir Santificador',
              'No **AR 55** (Mundo Nv. 8), Chefes de Mundo passam a garantir 1 artefato 5★ por coleta (e Nv. 9 no AR 58 melhora drops de chefes!).',
            ],
          ],
        },
        callouts: [
          {
            kind: 'warn',
            title: 'Tranque estas armas 3★ de baú antes de usar "Auto-Adicionar"!',
            p: [
              'Algumas armas 3★ vêm **exclusivamente de baús de exploração** (não existem no gacha!) ou são insubstituíveis para suportes. Abra sua mochila agora e clique no cadeado para trancar pelo menos **1 cópia R5** de:',
            ],
            list: [
              '**Histórias Extraordinárias de Caçadores de Dragões (Catalisador 3★ · Gacha):** concede `+48% de ATQ` ao próximo aliado que entra em campo — arma titular de [[Citlali|#/genshin/personagens/citlali]]!',
              '**Borla Branca (Lança 3★ · Baús de Liyue e Despenhadeiro):** `+23,4% Taxa Crítica` e `+48% Dano de Ataque Normal` — se você derreter todas, **nunca mais** conseguirá outra na conta!',
              '**Prenúncio do Alvorecer (Espada 3★ · Gacha):** `+28% Taxa Crítica` e `+46,9% Dano Crítico` com Vida acima de 90% — insana no início do jogo com escudo.',
              '**Borla Preta (Lança 3★ · Gacha):** `+46,9% Vida` — a arma mais simples para fechar `50.000+` de Vida no escudo de [[Zhongli|#/genshin/personagens/zhongli]].',
            ],
          },
        ],
      },
      {
        h: 'Rotina Diária em 5 minutos: o sistema de Pontos de Encontro',
        p: [
          'Você **não precisa mais perseguir balões ou missões chatas pelo mapa** todos os dias! Tudo o que você faz em Teyvat — abrir baús, pegar Oculus, fazer missões de história ou eventos — acumula **Pontos de Encontro de Longo Prazo**.',
        ],
        steps: [
          {
            title: '1. Converta Resina direto em 4 Missões Diárias concluídas',
            text: 'Sempre que você tiver Pontos de Encontro acumulados, **cada `30 de Resina Original` gastos** (inclusive fabricando **Resina Condensada** na mesa de alquimia!) libera automaticamente 1 das 4 recompensas diárias. Gastou `120 de Resina` (ou condensou 3 pedras)? Suas 4 diárias estão 100% prontas no Guia de Aventureiro!',
          },
          {
            title: '2. Fale com a Katheryne para sacar as +20 Gemas bônus e Expedições',
            text: 'Depois de reivindicar os 4 selos no livro (`F1` / ícone da bússola), teleporte para qualquer Guilda de Aventureiros (Natlan e Fontaine têm a mesa de alquimia ao lado!) para resgatar as `+20 Gemas` finais e reenviar as Expedições em 1 clique.',
          },
          {
            title: '3. Checklist Semanal (Toda segunda-feira)',
            text: 'Derrote os **3 Chefes Semanais com desconto** (`30 de Resina` cada = `90` no total), alimente o **Transformador Paramétrico** a cada 7 dias, compre as **5 Resinas Transientes / Elixir / Mora** do Bule de Relachá e faça a **Reputação Tribal/Cidade**.',
          },
        ],
      },
      {
        h: 'Os 7 personagens 4★ que valem como 5★ (nunca envelhecem)',
        p: [
          'Mesmo nas contas mais avançadas do Confronto Estígio e do Piso 12, estes **sete personagens 4★** disputam vaga de igual para igual com limitados 5★:',
        ],
        table: {
          head: ['Personagem 4★', 'Por que investir sem medo', 'Constelação-Chave', 'Melhor Parceria'],
          rows: [
            ['[[Bennett|#/genshin/personagens/bennett]]', 'Soma `+1.000 a +1.200 ATQ Plano` e cura massiva em um único Supremo', 'C1 (remove restrição de Vida)', '[[Mavuika|#/genshin/personagens/mavuika]], [[Arlecchino|#/genshin/personagens/arlecchino]], [[Navia|#/genshin/personagens/navia]]'],
            ['[[Iansan|#/genshin/personagens/iansan]]', 'A "Bennett Electro móvel": até `+690–810 ATQ`, cura e `+40% Dano` do Pergaminho **sem círculo no chão!**', 'C0 já completa · C2/C6 insanas', '[[Varesa|#/genshin/personagens/varesa]], [[Mavuika|#/genshin/personagens/mavuika]], [[Clorinde|#/genshin/personagens/clorinde]]'],
            ['[[Chevreuse|#/genshin/personagens/chevreuse]]', 'Corta `-40% RES Pyro e Electro` e dá `+40% ATQ` já em C0 em times puros de Sobrecarga', 'C0 já funciona 100% · C6 dá `+60% Dano`', '[[Varesa|#/genshin/personagens/varesa]], [[Arlecchino|#/genshin/personagens/arlecchino]], [[Clorinde|#/genshin/personagens/clorinde]]'],
            ['[[Xingqiu|#/genshin/personagens/xingqiu]]', 'Maior aplicação Hydro fora de campo + redução de dano + resistência a interrupção', 'C2 e C6 (Loja da Paimon: mar/set)', '[[Arlecchino|#/genshin/personagens/arlecchino]], [[Nahida|#/genshin/personagens/nahida]], [[Flins|#/genshin/personagens/flins]]'],
            ['[[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]]', 'Cura móvel sem precisar de Energia e detona Superflorescimento de 32k+ por semente com pura PE', 'C0 já funciona · C2 dá 100% uptime', '[[Nahida|#/genshin/personagens/nahida]], [[Xingqiu|#/genshin/personagens/xingqiu]], [[Yelan|#/genshin/personagens/yelan]]'],
            ['[[Fischl|#/genshin/personagens/fischl]]', 'Oz ataca sem parar fora de campo e a Passiva A4 dispara raios **sem ICD** em Intensificar/Sobrecarga', 'C0 ótima · C6 (jan/jul)', '[[Clorinde|#/genshin/personagens/clorinde]], [[Chevreuse|#/genshin/personagens/chevreuse]], [[Nahida|#/genshin/personagens/nahida]]'],
            ['[[Xiangling|#/genshin/personagens/xiangling]]', 'Gratuita no Piso 3 do Abismo! Pyronado **sem ICD** que faz Vaporizar ou Fusão em todo giro', 'C4 (`+40%` duração — jan/jul)', '[[Bennett|#/genshin/personagens/bennett]], [[Shogun Raiden|#/genshin/personagens/raiden]], [[Navia|#/genshin/personagens/navia]]'],
          ],
        },
        teams: [
          {
            name: 'Superflorescimento Acessível',
            badge: 'Piso Altíssimo · Baixo Custo',
            slots: ['nahida', 'xingqiu', 'fischl', 'kuki-shinobu'],
            note: 'Basta colocar Nível 90 e 3 peças de Proficiência Elemental em Kuki Shinobu para derreter qualquer chefe.',
          },
          {
            name: 'Sobrecarga Móvel de Natlan',
            badge: 'Zero Círculo no Chão',
            slots: ['varesa', 'iansan', 'chevreuse', 'xiangling'],
            note: 'Iansan + Chevreuse entregam ATQ massivo, +40% Dano Elemental e -40% RES acompanhando toda a mobilidade de Varesa.',
          },
        ],
        compare: {
          title: 'Gastar Resina Frágil antes do AR 45 vs Guardar até o AR 45+',
          left: {
            label: 'Antes do AR 45 (Erro Clássico)',
            badge: 'Apenas Artefatos 4★ Roxos',
            points: [
              'Domínios abaixo do Nível IV **não garantem nenhum artefato 5★ dourado**.',
              'Toda peça 4★ tem teto no `+16` (perdendo 1 upgrade inteiro e ~25% dos atributos principais!).',
            ],
          },
          right: {
            label: 'A partir do AR 45 (Domínios Nv. 90)',
            badge: '100% de Garantia de 5★!',
            points: [
              'Cada `20 de Resina` (ou `40` na Condensada = 2 a 3 peças douradas!) garante artefatos 5★ definitivos.',
              '40 Resinas Frágeis guardadas vestem imediatamente suas **2 primeiras equipes inteiras** de endgame!',
            ],
          },
          verdict:
            'Use apenas a **Resina Original diária** em Chefes, Armas e Livros até bater o **AR 45**, e só então estoure suas Resinas Frágeis em domínios duplos!',
        },
        qa: [
          {
            q: 'Devo atrasar minha Missão de Ascensão de Mundo por medo de os inimigos ficarem fortes demais?',
            a: '**Não atrase!** Subir o Nível do Mundo aumenta imediatamente as recompensas de Chefes, Linhas Ley e missões sem exigir artefatos perfeitos — e se algum chefe específico der trabalho, o jogo permite **reduzir temporariamente o Nível do Mundo em `-1`** no menu da Paimon a cada 24 horas!',
          },
          {
            q: 'Qual personagem 5★ gratuito devo escolher no Seletor Anual do Mochileiro?',
            a: 'Se você busca força imediata para exploração e Teatro Imaginário, **Jean** (cura instantânea de equipe inteira para [[Furina|#/genshin/personagens/furina]] + `Sombra Verde`) e **Tighnari** (excelente DPS Dendro de troca rápida com [[Fischl|#/genshin/personagens/fischl]] e [[Nahida|#/genshin/personagens/nahida]]) são as duas escolhas mais duradouras do elenco padrão.',
          },
        ],
        links: [
          { label: 'Dominar Reações Elementais e Reações Lunares', to: '#/genshin/guias/reacoes-elementais', note: 'Próximo passo essencial para entender o combate' },
          { label: 'Planejar Equipe no Simulador', to: '#/genshin/times', note: 'Monte um time com os personagens que você já tirou' },
        ],
      },
    ],
  },
  {
    slug: 'reacoes-elementais',
    title: 'Reações Elementais, Reações Lunares (Nod-Krai), ICD e Teoria de Auras',
    summary: 'Como funcionam Reações Amplificadoras, Catalisadoras, Transformativas e as novas Reações Lunares de Nod-Krai (Carga Lunar, Florescimento Lunar e Presságio Lunar), além de ICD (2,5 s / 3 hits) e consumo de auras.',
    tag: 'Combate',
    minutes: 12,
    source: '/misc/elemental-gauge-theory',
    highlights: [
      { value: '4 Famílias', label: 'Incluindo Reações Lunares', note: 'Amplificadoras, Catalisadoras, Transformativas e Lunares (Nod-Krai)' },
      { value: 'Ignora DEF + Crít.', label: 'Carga Lunar (6.x)', note: 'Diferente de Eletricamente Carregado, Carga Lunar ignora DEF e CRITA!' },
      { value: '+34%', label: 'Ganho do Nv. 80 → 90', note: 'Em Superflorescimento, Germinação, Redemoinho e Intensificar' },
      { value: '2,5 s / 3 hits', label: 'ICD padrão', note: 'Tempo de Recarga Interno de aplicação elemental na maioria dos kits' },
    ],
    blocks: [
      {
        h: 'As quatro famílias de reações elementais (incluindo Nod-Krai)',
        p: [
          'Todo o combate de Genshin Impact gira em torno de aplicar uma **Aura** elemental no inimigo e detoná-la com um **Gatilho** (o segundo elemento a acertar). Nas três famílias clássicas, apenas os atributos de quem dispara o Gatilho importam — mas com a chegada de **Nod-Krai**, as novas **Reações Lunares** criaram uma quarta família híbrida revolucionária!',
        ],
        table: {
          head: ['Família', 'Reações incluídas', 'O que entra na fórmula', 'Pode critar?'],
          rows: [
            [
              '**Amplificadora**',
              'Vaporizar (Hydro + Pyro) e Fusão (Pyro + Cryo)',
              'Multiplica o golpe original por `1,5×` ou `2,0×` × `(1 + Bônus de PE + Bônus de Set)`',
              '**Sim** (usa ATQ/Vida, Dano% e Crítico do golpe)',
            ],
            [
              '**Catalisadora (Aditiva)**',
              'Intensificar (Electro em Acelerado) e Propagação (Dendro em Acelerado)',
              'Soma `+1,15×` (Intensificar) ou `+1,25×` (Propagação) × `1.446,85` (nv. 90) × `(1 + Bônus de PE)` ao dano base',
              '**Sim** (o valor somado é multiplicado por Dano Elemental% e Dano Crítico!)',
            ],
            [
              '**Transformativa**',
              'Superflorescimento, Germinação, Florescimento, Sobrecarga, Eletricamente Carregado, Redemoinho, Estilhaçar',
              'Dano separado (ignora DEF!): `Multiplicador` × `1.446,85` (nv. 90) × `(1 + Bônus de PE + Bônus de Set)`',
              '**Não** (ignora ATQ, Vida, Dano% e Crítico; exceção: [[Nahida|#/genshin/personagens/nahida]] C2)',
            ],
            [
              '**Lunar (Nod-Krai)**',
              '**Carga Lunar**, **Florescimento Lunar** e **Cristalização Lunar** (com [[Columbina|#/genshin/personagens/columbina]], [[Flins|#/genshin/personagens/flins]] ou [[Ineffa|#/genshin/personagens/ineffa]])',
              '**Ignora 100% da DEF**, soma contribuição ponderada dos participantes (ou escala direto com ATQ/Vida nos golpes de Carga Lunar Direta!) × `(1 + Bônus PE Lunar + Dano de Reação Lunar%)`',
              '**SIM!** Usa a Taxa Crítica e o Dano Crítico reais dos personagens — mas **ignora Bônus de Dano Elemental% comum!**',
            ],
          ],
          caption: 'No nível 90, o Multiplicador de Nível base é 1.446,85 (no nível 80 é apenas 1.077,44 — uma diferença de 34,3%!).',
        },
        compare: {
          title: 'Fusão Direta (2,0×) vs Vaporizar Reverso (1,5×) — por que a direção importa?',
          left: {
            label: 'Reação Direta (2,0× · Forward)',
            badge: 'Pyro em Cryo · Hydro em Pyro',
            points: [
              'Entrega o maior multiplicador bruto (`2,0×` antes da Proficiência Elemental).',
              'Porém, **consome `2×` mais unidades de aura (imposto de 2,0×)**: um único golpe forte limpa uma aura de `1U` inteira.',
              'Brilha em golpes nucleares espaçados, como o Corte do Sol Poente de [[Mavuika|#/genshin/personagens/mavuika]] sobre a tempestade Cryo de [[Citlali|#/genshin/personagens/citlali]].',
            ],
          },
          right: {
            label: 'Reação Reversa (1,5× · Reverse)',
            badge: 'Pyro em Hydro · Cryo em Pyro',
            points: [
              'Multiplicador base de `1,5×`, mas **consome apenas `0,5×` da aura no alvo**!',
              'Uma única aplicação Hydro de `1U` (de [[Xingqiu|#/genshin/personagens/xingqiu]] ou [[Yelan|#/genshin/personagens/yelan]]) aguenta **dois golpes Pyro seguidos** sem perder a aura Hydro.',
              'Por isso [[Arlecchino|#/genshin/personagens/arlecchino]] e [[Xiangling|#/genshin/personagens/xiangling]] conseguem vaporizar golpe após golpe sem inverter a aura.',
            ],
          },
          verdict:
            'Use **Fusão Direta (`2,0×`)** com [[Mavuika|#/genshin/personagens/mavuika]] + [[Citlali|#/genshin/personagens/citlali]] e **Vaporizar Reverso (`1,5×`)** quando tiver ataques rápidos contínuos sobre a chuva de [[Xingqiu|#/genshin/personagens/xingqiu]] ou [[Yelan|#/genshin/personagens/yelan]].',
        },
      },
      {
        h: 'Reações Lunares e Presságio Lunar (Reluzir Inicial vs Reluzir Cheio)',
        p: [
          'Quando pelo menos 1 personagem com **Bênção do Presságio Lunar** (como [[Columbina|#/genshin/personagens/columbina]], [[Flins|#/genshin/personagens/flins]] ou [[Ineffa|#/genshin/personagens/ineffa]]) está no grupo, as reações comuns de Hydro se convertem automaticamente em **Reações Lunares**! Além disso, o nível do **Presságio Lunar** da equipe muda de acordo com quantos aliados Lunares estão presentes:',
        ],
        steps: [
          {
            title: '1. Carga Lunar (Lunar-Charged): Nuvem de Trovão + Carga Lunar Direta',
            text: 'Com [[Flins|#/genshin/personagens/flins]], [[Ineffa|#/genshin/personagens/ineffa]] ou [[Columbina|#/genshin/personagens/columbina]], **Hydro + Electro** invoca uma **Nuvem de Trovão** que dispara raios em área a cada 2 s. Esses raios **ignoram 100% da DEF**, **podem causar Acerto Crítico** e somam `100%` do maior contribuinte + `50%` do 2º maior! Melhor ainda: talentos como a **Sinfonia Trovejante** de [[Flins|#/genshin/personagens/flins]] e a passiva de [[Ineffa|#/genshin/personagens/ineffa]] causam **Dano de Carga Lunar Direto** (escalando com o ATQ deles, ignorando DEF e critando!).',
          },
          {
            title: '2. Presságio Lunar: Reluzir Inicial (1 Lunar) vs Reluzir Cheio (2+ Lunares)',
            text: 'Ter **1 personagem Lunar** ativa **Reluzir Inicial**; juntar **2 ou mais personagens Lunares** (ex.: [[Flins|#/genshin/personagens/flins]] + [[Ineffa|#/genshin/personagens/ineffa]] ou [[Columbina|#/genshin/personagens/columbina]]) eleva a equipe para **Reluzir Cheio (Ascendant Gleam)**! Isso dobra o efeito dos artefatos de Nod-Krai: `Noite da Revelação do Céu` salta de `+15%` para **`+30% de Taxa Crítica`**, e `Serenata da Lua de Seda` salta de `+60` para **`+120 de Proficiência Elemental`** para o time inteiro!',
          },
          {
            title: '3. Atenção aos Cálices: Dano Elemental% NÃO aumenta Carga Lunar!',
            text: 'Como o Dano de Reação Lunar ignora DEF e usa seu próprio balde de multiplicador, **Bônus de Dano Electro%, Hydro%, Fanfarra de [[Furina|#/genshin/personagens/furina]] e Pergaminho de [[Xilonen|#/genshin/personagens/xilonen]] NÃO aumentam o dano de Carga Lunar!** Por isso [[Flins|#/genshin/personagens/flins]] e [[Ineffa|#/genshin/personagens/ineffa]] usam **Cálice de ATQ%** (nunca Electro%!) e [[Columbina|#/genshin/personagens/columbina]] usa **Cálice de Vida%** — enquanto **Redução de Resistência (`-40%` Sombra Verde)** continua multiplicando 100% do dano Lunar!',
          },
        ],
        artifacts: ['Noite da Revelação do Céu', 'Serenata da Lua de Seda'],
      },
      {
        h: 'Tempo de Recarga Interno (ICD): a regra de 2,5 s ou 3 golpes',
        p: [
          'Nem todo número colorido que aparece na tela aplica elemento! Para impedir que ataques ultrarrápidos consumam todas as auras instantaneamente, a maioria dos talentos segue o **ICD padrão**: só aplica elemento no **1º golpe**, e depois precisa esperar **2,5 segundos** OU acertar mais **3 golpes** (o **4º golpe** aplica elemento novamente e reinicia a contagem).',
        ],
        list: [
          '**Zero ICD (100% dos golpes aplicam elemento):** o Pyronado de [[Xiangling|#/genshin/personagens/xiangling]], a Purificação Tricármica da Semente de [[Nahida|#/genshin/personagens/nahida]], a Passiva A4 ("Retribuição Trovejante") de [[Fischl|#/genshin/personagens/fischl]] e os Ataques Carregados de lança.',
          '**Congelamento Moderno (Escoffier + Skirk):** mesmo contra chefes imunes a ficarem paralisados no gelo, acionar a reação de Congelamento cria **Fendas do Vazio** no chão para [[Skirk|#/genshin/personagens/skirk]] absorver — enquanto [[Escoffier|#/genshin/personagens/escoffier]] corta **`-55% de RES Hydro e Cryo`** sem depender que o chefe congele de verdade!',
          '**O segredo do "Overvape" (Hydro + Electro + Pyro):** em Eletricamente Carregado ou Carga Lunar, as auras **Hydro** e **Electro** coexistem no alvo simultaneamente; um golpe **Pyro** por cima desencadeia **Vaporizar (`1,5×`) + Sobrecarga** no mesmo frame!',
        ],
      },
      {
        h: 'Aceleração (Quicken) e Superflorescimento (Hyperbloom)',
        steps: [
          {
            title: 'Rota 1 · Aceleração → Intensificar e Propagação',
            text: 'Basta acertar **Dendro + Electro** uma vez para criar a aura **Acelerado (Quicken)** por ~8–11 s. Enquanto o alvo estiver com raios verdes pelo corpo, **todos os golpes Electro** que aplicarem elemento (como a rajada ultrarrápida de [[Clorinde|#/genshin/personagens/clorinde]] + [[Fischl|#/genshin/personagens/fischl]]!) disparam **Intensificar** sem consumir a aura Acelerada!',
          },
          {
            title: 'Rota 2 · Florescimento → Superflorescimento (ou Florescimento Lunar)',
            text: '**Dendro + Hydro** gera um **Núcleo Dendro** no chão (máximo de 5 sementes; até 2 hits por 0,5 s). Quando o pulso Electro de [[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]] toca as sementes, elas viram mísseis teleguiados de `3,0×` — ou, junto a [[Columbina|#/genshin/personagens/columbina]], convertem a reação em **Florescimento Lunar** gerando Orvalho Verdejante!',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre reações',
        qa: [
          {
            q: 'Por que Furina não é a parceira ideal de Flins e Ineffa em Carga Lunar?',
            a: 'Porque o grande trunfo da Suprema de [[Furina|#/genshin/personagens/furina]] (`+75%` de Bônus de Dano via Fanfarra) entra no balde de **Dano Comum%**, que é **100% ignorado pela fórmula de Carga Lunar**! Em vez dela, [[Columbina|#/genshin/personagens/columbina]] entrega aplicação Hydro fora de campo, eleva o Presságio Lunar para **Reluzir Cheio** e amplifica diretamente o **Dano de Reação Lunar** e a **Elevação Lunar**!',
          },
          {
            q: 'Por que a redução de Resistência (-40% Sombra Verde / -55% Escoffier / -36% Xilonen) aumenta tanto o dano?',
            a: 'Quase todos os inimigos do jogo têm `10%` de Resistência base. Abaixo de `0%`, toda redução vale metade, mas sair de `10%` de RES para `-30%` nominal já dá **`+27,8%` de dano final** (inclusive em Reações Lunares!). E contra chefes de `50% a 70%` de RES no Confronto Estígio, os `-55%` automáticos de [[Escoffier|#/genshin/personagens/escoffier]] dobram literalmente o dano de [[Skirk|#/genshin/personagens/skirk]] e [[Furina|#/genshin/personagens/furina]]!',
          },
        ],
        links: [
          { label: 'Simulador de Times e Matriz de Reações', to: '#/genshin/times', note: 'Teste combinações de 4 personagens e cheque Presságio Lunar e Ressonâncias' },
          { label: 'Artefatos, Valor Crítico e Pó da Iluminação', to: '#/genshin/guias/artefatos-e-atributos', note: 'Como equilibrar PE, ATQ/Vida e os novos tetos de Taxa Crítica' },
        ],
      },
    ],
  },
  {
    slug: 'artefatos-e-atributos',
    title: 'Artefatos, Valor Crítico (CV), Pó da Iluminação e Elixir Santificador',
    summary: 'Atributos principais por arquétipo, tetos ocultos de Taxa Crítica (Códice 60%, Caçador 64%, Noite da Revelação 70%, Clorinde 80%), calculadora interativa de CV e como usar o Pó da Iluminação para re-rolar peças +20.',
    tag: 'Builds',
    minutes: 10,
    source: '/misc/artifacts',
    highlights: [
      { value: '60% / 64% / 70%', label: 'Tetos de Taxa Crítica', note: 'Códice (+40%), Caçador (+36%) e Noite da Revelação (+30% em Reluzir Cheio)' },
      { value: 'Pó da Iluminação', label: 'Reroll de Peças +20', note: 'Redistribui os rolls de um artefato +20 garantindo upgrades nos 2 substats marcados!' },
      { value: '1 : 2', label: 'Proporção Crítica', note: 'Ex.: 75% Taxa Crítica para 150% Dano Crítico (ou 100% : 220%+)' },
      { value: '4 Custos', label: 'Cálice no Transmutador', note: 'Priorize Cálice ou Areia dentro do set com Taxa + Dano Crítico' },
    ],
    blocks: [
      {
        h: 'Atributos principais possíveis em cada peça (incluindo Reações Lunares)',
        p: [
          'Entre os cinco espaços de artefato, a **Flor da Vida** (`+4.780 Vida`) e a **Pluma da Morte** (`+311 ATQ`) têm atributo fixo. Toda a personalização acontece na **Areia do Tempo**, no **Cálice de Eonothem** e na **Tiara de Logos** — prestando atenção especial aos novos carregadores de **Carga Lunar** e **0 Energia**:',
        ],
        table: {
          head: ['Arquétipo do Personagem', 'Areia (Relógio)', 'Cálice', 'Tiara (Coroa)', 'Exemplos no elenco'],
          rows: [
            [
              '**DPS Crítico de ATQ / Imersivo / 0 Energia**',
              'ATQ% (ou PE em Fusão/Vaporizar)',
              'Bônus de Dano Elemental%',
              'Taxa Crítica ou Dano Crítico',
              '[[Mavuika|#/genshin/personagens/mavuika]], [[Skirk|#/genshin/personagens/skirk]], [[Varesa|#/genshin/personagens/varesa]], [[Arlecchino|#/genshin/personagens/arlecchino]], [[Clorinde|#/genshin/personagens/clorinde]]',
            ],
            [
              '**DPS / Sub-DPS de Carga Lunar (Nod-Krai)**',
              '**ATQ%** (Flins/Ineffa) ou **Vida% / Recarga%** (Columbina)',
              '**ATQ%** ou **Vida%** (**NUNCA Dano Elemental%!**)',
              'Taxa Crítica ou Dano Crítico',
              '[[Flins|#/genshin/personagens/flins]], [[Ineffa|#/genshin/personagens/ineffa]], [[Columbina|#/genshin/personagens/columbina]]',
            ],
            [
              '**DPS / Sub-DPS de Vida (Fontaine)**',
              'Vida% ou Recarga de Energia%',
              'Bônus de Dano Hydro% ou Vida%',
              'Taxa Crítica ou Dano Crítico',
              '[[Neuvillette|#/genshin/personagens/neuvillette]], [[Furina|#/genshin/personagens/furina]], [[Yelan|#/genshin/personagens/yelan]]',
            ],
            [
              '**Sub-DPS Curandeira de ATQ / Buff**',
              'ATQ% ou Recarga de Energia%',
              'Bônus de Dano Cryo% ou **ATQ%**',
              'Taxa Crítica, Dano Crítico ou ATQ%',
              '[[Escoffier|#/genshin/personagens/escoffier]], [[Iansan|#/genshin/personagens/iansan]] (3× ATQ%!)',
            ],
            [
              '**Gatilho / Suporte de Proficiência ou Escudo**',
              'Proficiência Elemental, Recarga%, Vida% ou DEF%',
              'Proficiência Elemental, Vida% ou DEF%',
              'PE, Cura%, Vida%, DEF% ou Taxa Crít. (Favonius)',
              '[[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]], [[Xilonen|#/genshin/personagens/xilonen]], [[Citlali|#/genshin/personagens/citlali]], [[Bennett|#/genshin/personagens/bennett]]',
            ],
          ],
        },
        artifacts: [
          'Códice de Obsidiana',
          'Pergaminho do Herói da Cidade de Cinzas',
          'Caçador das Sombras',
          'Trupe Dourada',
          'Epílogo do Corredor',
          'Juramento da Noite Eterna',
          'Noite da Revelação do Céu',
          'Serenata da Lua de Seda',
        ],
      },
      {
        h: 'Tetos de Taxa Crítica e Calculadora Interativa de Valor Crítico (CV)',
        p: [
          'Conjuntos modernos e passivas como a **A4 de [[Clorinde|#/genshin/personagens/clorinde]] (`+20% Taxa`)** entregam até `+40%` de Taxa Crítica que **só aparece dentro do combate**. Use a calculadora abaixo para medir o **Valor Crítico (`CV = 2 × Taxa + Dano Crítico`)** da sua peça e checar na hora se você está estourando `100%` de Taxa em luta!',
        ],
        widget: 'cv-calc',
        compare: {
          title: 'Códice (+40%) & Caçador (+36%) vs Noite da Revelação (+30%) & Epílogo do Corredor',
          left: {
            label: 'Códice (60%) · Caçador (64%)',
            badge: 'Fontaine & Natlan',
            points: [
              '**Códice de Obsidiana:** `+40% Taxa Crítica` ao gastar Espírito da Noite ([[Mavuika|#/genshin/personagens/mavuika]], [[Varesa|#/genshin/personagens/varesa]]). **Teto no menu: `60,0%`**.',
              '**Caçador das Sombras:** `+36% Taxa Crítica` com variação de Vida ([[Neuvillette|#/genshin/personagens/neuvillette]], [[Skirk|#/genshin/personagens/skirk]] com [[Furina|#/genshin/personagens/furina]]). **Teto no menu: `64,0%`**.',
            ],
          },
          right: {
            label: 'Noite da Revelação (70%) · Clorinde (80%)',
            badge: 'Nod-Krai & Contrato de Vida',
            points: [
              '**Noite da Revelação do Céu:** entrega **`+30% Taxa Crítica`** sob **Reluzir Cheio** (2+ personagens Lunares como [[Flins|#/genshin/personagens/flins]] + [[Ineffa|#/genshin/personagens/ineffa]] / [[Columbina|#/genshin/personagens/columbina]]). **Teto no menu: `70,0%`**.',
              '**[[Clorinde|#/genshin/personagens/clorinde]] (`Harmonia Fantasiosa`):** a Passiva A4 soma **`+20% Taxa Crítica`** em combate. **Teto no menu: `80,0%`**. Já **[[Skirk|#/genshin/personagens/skirk]]** com `Epílogo do Corredor` tem teto de **`85,0%`** considerando Ressonância Cryo (`+15%`)!',
            ],
          },
          verdict:
            'Nunca julgue a Taxa Crítica apenas pelo número parado na tela de atributos: some sempre o bônus oculto do set 4p + passiva + Ressonância Cryo!',
        },
      },
      {
        h: 'Relicário Místico, Elixir Santificador e Pó da Iluminação (Reroll +20)',
        steps: [
          {
            title: '1. Farme domínios duplos e recicle sobras no Relicário Místico (3 por 1)',
            text: 'Concentre sua Resina diária em **Santuário da Geada Lunar** (`Noite da Revelação` + `Serenata da Lua`), **Santuário dos Espíritos Arco-Íris** (`Códice` + `Pergaminho`), **Galeria Abandonada** (`Epílogo` + `Juramento`) ou **Fim do Pecado** (`Caçador` + `Trupe Dourada`). Conjuntos clássicos (`Sombra Verde`, `Selo da Insulação`, `Ritual Real`, `Memórias da Floresta`) vêm 100% do Relicário!',
          },
          {
            title: '2. Elixir Santificador (Transmutador): crie Cálices ou Areias dentro do conjunto',
            text: 'O Transmutador garante **no mínimo 2 upgrades somados** nos 2 substats escolhidos ao subir até o `+20`. Use em **Areias (custo 2)** ou **Cálices (custo 4)** do conjunto do seu Hypercarry para liberar o slot de off-piece para sua melhor peça de 40+ CV.',
          },
          {
            title: '3. Pó da Iluminação (Dust of Enlightenment): quando vale re-rolar um artefato +20?',
            text: 'Obtido no **Confronto Estígio** e eventos, o **Pó da Iluminação** redistribui todos os upgrades de um artefato já no `+20` garantindo pelo menos **2 rolls nos substats marcados** (e até **3 ou 4 rolls garantidos** conforme avança a consagração!). **Regra de ouro:** só gaste Pó da Iluminação em peças que **nasceram com 4 substats no `+0`** (5 rolls totais!) e têm 3 atributos úteis!',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre artefatos',
        qa: [
          {
            q: 'Dois personagens na mesma equipe podem usar Pergaminho, Serenata da Lua de Seda ou Antigo Ritual Real?',
            a: 'Os buffs de equipe de 4 peças de **`Pergaminho do Herói da Cidade de Cinzas` (`+40% Dano`)**, **`Serenata da Lua de Seda` (`+60/+120 PE`)**, **`Antigo Ritual Real` (`+20% ATQ`)** e **`Millelith Firmes` (`+20% ATQ`)** **NÃO acumulam** com outra cópia igual! Porém, os bônus de `+10% Dano de Reação Lunar` de um portador de **`Noite da Revelação`** + um portador de **`Serenata da Lua de Seda`** têm nomes distintos ("Lua Nascente" + "Lua Brilhante") e **acumulam perfeitamente para `+20%`!**',
          },
          {
            q: 'Para Varesa, vale mais farmar Juramento da Noite Eterna ou Códice de Obsidiana?',
            a: '**`Juramento da Noite Eterna` (`+100%` Dano Imersivo)** é cerca de `3% a 5%` superior como teto absoluto, especialmente se você usa arma de Taxa Crítica (onde o `Códice` estoura 100% fácil!). Porém, se você tem **[[Coração Resplandecente|#/genshin/equipamentos]]** ou **[[Sinfonia dos Indolentes|#/genshin/equipamentos]]** (ambos de Dano Crítico!) e não possui [[Skirk|#/genshin/personagens/skirk]] para aproveitar o outro lado da Galeria Abandonada, `Códice de Obsidiana` empata na prática sendo muito mais eficiente em Resina.',
          },
        ],
        links: [
          { label: 'Catálogo Completo (17 Artefatos e 31 Armas)', to: '#/genshin/equipamentos', note: 'Filtre por domínio, arma, raridade e portadores' },
          { label: 'Armas, Partículas e Calculadora de Recarga', to: '#/genshin/guias/armas-e-recarga', note: 'Calcule exatamente quanta Recarga sua equipe precisa' },
        ],
      },
    ],
  },
  {
    slug: 'armas-e-recarga',
    title: 'Armas, Funil de Partículas, Supremos de 0 Energia e Calculadora de Recarga',
    summary: 'Tabela real de partículas elementais, calculadora interativa de Recarga de Energia, como funcionam os Supremos especiais (0 Energia em Mavuika/Skirk e 30 Energia em Flins/Varesa) e as melhores armas gratuitas.',
    tag: 'Equipamentos',
    minutes: 9,
    source: '/misc/energy-recharge',
    highlights: [
      { value: '3,0 / 1,8', label: 'Partícula do Mesmo Elemento', note: '3,0 de Energia coletada em campo vs 1,8 fora de campo (time de 4)' },
      { value: '+6 Energia', label: 'Proc de Favonius', note: '3 partículas claras que abastecem todos os 4 membros da equipe' },
      { value: '0 Energia', label: 'Mavuika e Skirk', note: 'Usam Espírito de Luta e Astúcia da Serpente — brilham no Confronto Estígio!' },
      { value: '30 Energia', label: 'Mini-Supremos (Varesa/Flins)', note: 'Supremos especiais de baixo custo que ignoram o Supremo pesado padrão' },
    ],
    blocks: [
      {
        h: 'Quanto vale cada partícula elemental e Calculadora de Recarga',
        p: [
          'A falha número um em rotações do Abismo e principalmente do **Confronto Estígio (onde você começa com `0 de Energia`!)** é perder 6 segundos batendo sem buffs esperando um Supremo encher. Confira os valores exatos de cada partícula e simule o requisito de **Recarga de Energia (ER%)** abaixo:',
        ],
        table: {
          head: ['Tipo de Partícula / Orbe', 'Coletada pelo personagem EM CAMPO', 'Recebida pelos 3 colegas FORA DE CAMPO'],
          rows: [
            ['**Partícula do MESMO Elemento** (ex.: Pyro para Xiangling)', '**`3,0` de Energia** × Recarga%', '**`1,8` de Energia** × Recarga% (`60%` do valor)'],
            ['**Partícula de ELEMENTO DIFERENTE** (ex.: Hydro para Xiangling)', '**`1,0` de Energia** × Recarga%', '**`0,6` de Energia** × Recarga% (`60%` do valor)'],
            ['**Partícula CLARA / Neutra** (Armas de Favonius / HP de chefes)', '**`2,0` de Energia** × Recarga%', '**`1,2` de Energia** × Recarga% (`60%` do valor)'],
            ['**Orbe Elemental Grande** (Mesmo / Clara / Diferente)', '**`9,0` / `6,0` / `3,0` de Energia** × Recarga%', '**`5,4` / `3,6` / `1,8` de Energia** × Recarga%'],
          ],
          caption: 'Energia Plana (como Shogun Raiden, Protótipo Âmbar R5 [+18], Cortinas Noturnas [+14] ou Ruínas Ensanguentadas [+12]) é subtraída direto do custo antes de dividir pela Recarga%!',
        },
        widget: 'er-calc',
        callouts: [
          {
            kind: 'tip',
            title: 'Supremos de 0 Energia (Mavuika & Skirk) vs Mini-Supremos de 30 Energia (Flins & Varesa)',
            p: [
              '**[[Mavuika|#/genshin/personagens/mavuika]] (`Espírito de Luta`)** e **[[Skirk|#/genshin/personagens/skirk]] (`Astúcia da Serpente`)** possuem **permanentemente `0` de Energia Elemental**: atributos de Recarga de Energia valem literalmente zero nelas, e [[Skirk|#/genshin/personagens/skirk]] aproveita esse `0` permanente para manter `+60%` de Dano do set `Epílogo do Corredor` e `+48% ATQ / +40% Dano Crít.` da espada `Azul Brilhante` 100% do tempo!',
              'Já **[[Varesa|#/genshin/personagens/varesa]]** e **[[Flins|#/genshin/personagens/flins]]** possuem um Supremo grande tradicional (70–80 de Energia) que você **quase nunca aperta**: na rotação real, ambos usam **2 a 3 Mini-Supremos especiais de `30 de Energia`** por rotação (`Sinfonia Trovejante` em Flins e `Impacto do Vulcão Kaboom!` em Varesa), precisando apenas de `120%–135%` de Recarga!',
            ],
          },
        ],
      },
      {
        h: 'Armas de Assinatura 5★ vs Série de Favonius vs Armas Gratuitas',
        compare: {
          title: 'Série de Favonius vs Armas de Assinatura em Suportes (Xilonen, Kazuha, Escoffier, Iansan)',
          left: {
            label: 'Série de Favonius (R3–R5)',
            badge: '+6 Energia Clara / 6 s',
            points: [
              'Gera **3 partículas claras** sempre que o portador acerta um golpe crítico **em campo**.',
              'Reduz o requisito de Recarga de Energia de **todos os 4 personagens em `15% a 25%`** — essencial na 1ª rotação de `0 Energia` do Confronto Estígio!',
              'Basta `35% a 50%` de Taxa Crítica nos substats do suporte.',
            ],
          },
          right: {
            label: 'Armas de Assinatura 5★ de Suporte',
            badge: 'Teto máximo de Buff',
            points: [
              '**Sinfonista de Aromas** ([[Escoffier|#/genshin/personagens/escoffier]] / [[Iansan|#/genshin/personagens/iansan]]) concede **`+32% de ATQ`** ao curar fora de campo!',
              '**Canção da Patrulha do Pico** ([[Xilonen|#/genshin/personagens/xilonen]]) dá `+25,6% Dano` e **Resplendor Fragmentado** ([[Ineffa|#/genshin/personagens/ineffa]]) dá **`+40% Dano de Carga Lunar`** para o time!',
              'Ideais quando a Recarga da equipe já fecha sem atraso.',
            ],
          },
          verdict:
            'No **Confronto Estígio (início com 0 Energia)**, colocar 1 ou 2 armas de **Favonius** nos suportes ganha mais segundos reais na 1ª rotação do que qualquer arma de dano; no Abismo (início com 100% Energia), as assinaturas dominam.',
        },
        weapons: [
          'Espada de Favonius',
          'Lança de Favonius',
          'A Fisgada',
          'Cruzamento de Fleuve Cendre',
          'Sinfonia dos Indolentes',
          'Protótipo Âmbar',
          'Azul Brilhante',
          'Sinfonista de Aromas',
        ],
      },
      {
        h: 'As 6 melhores armas acessíveis (Pesca, Forja, 4★ Chave e Baús)',
        steps: [
          {
            title: '1. A Fisgada & Cruzamento de Fleuve Cendre (Pesca R5 · 100% Grátis)',
            text: '**A Fisgada** (`+45,9% Recarga`, `+32% Dano Supremo`, `+12% Taxa`) reina em [[Xiangling|#/genshin/personagens/xiangling]], [[Shogun Raiden|#/genshin/personagens/raiden]] e [[Iansan|#/genshin/personagens/iansan]]; **Fleuve Cendre** (`+45,9%` + `+32% Recarga` e `+16% Taxa no E`) é perfeita para [[Furina|#/genshin/personagens/furina]] e [[Xingqiu|#/genshin/personagens/xingqiu]].',
          },
          {
            title: '2. Sinfonia dos Indolentes (Catalisador 4★ · Gacha)',
            text: '`+55,1% Dano Crítico` e uma nota musical que concede até `+120% ATQ`, `+96% Dano Elemental` ou `+480 PE` por 10 s — a melhor arma 4★ de [[Varesa|#/genshin/personagens/varesa]]!',
          },
          {
            title: '3. Histórias Extraordinárias de Caçadores de Dragões & Borla Branca (3★ R5)',
            text: '**Histórias de Dragões** entrega `+48% ATQ` grátis nas mãos de [[Citlali|#/genshin/personagens/citlali]]; **Borla Branca** entrega `+23,4% Taxa Crítica` e `+48% Dano de Ataque Normal` para [[Arlecchino|#/genshin/personagens/arlecchino]] (e quebra um galho sólido em [[Flins|#/genshin/personagens/flins]]/[[Escoffier|#/genshin/personagens/escoffier]] no início!).',
          },
          {
            title: '4. Espinho de Ferro & Protótipo Âmbar (Forja 4★ · Bilhetes)',
            text: '**Espinho de Ferro** veste [[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]], [[Kaedehara Kazuha|#/genshin/personagens/kazuha]] e [[Clorinde|#/genshin/personagens/clorinde]] F2P (ou Finale das Profundezas em Fontaine!); **Protótipo Âmbar R5** resolve a Energia e a cura de [[Columbina|#/genshin/personagens/columbina]], [[Neuvillette|#/genshin/personagens/neuvillette]] e [[Nahida|#/genshin/personagens/nahida]].',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre armas e energia',
        qa: [
          {
            q: 'Por que o ATQ% nos artefatos aumenta o buff de Iansan, mas NÃO aumenta o buff de Bennett?',
            a: 'Essa é uma diferença fundamental! O Supremo de **[[Bennett|#/genshin/personagens/bennett]]** lê **apenas o ATQ Base branco** (nível + espada, ignorando artefatos de ATQ%). Já a Balança Cinética de **[[Iansan|#/genshin/personagens/iansan]]** lê o **ATQ Total dela (branco + verde!)**, exigindo cerca de **`2.556 a 3.000 de ATQ Total`** em combate para atingir o teto de `+690` (C0) / `+810` (C5) de ATQ! Por isso [[Iansan|#/genshin/personagens/iansan]] usa **Areia, Cálice e Tiara de ATQ%**!',
          },
          {
            q: 'O efeito da arma de Favonius funciona com o portador fora de campo?',
            a: 'Não! Tanto as armas de **Favonius** quanto o conjunto **Sombra Verde (4p)** só ativam enquanto o portador está **em campo**. Espere sempre ver as 3 partículas brancas saltarem antes de trocar de personagem!',
          },
        ],
        links: [
          { label: 'Abrir Catálogo Completo de Armas e Artefatos', to: '#/genshin/equipamentos', note: 'Compare status base, passivas e portadores' },
          { label: 'Arquétipos de Equipe e Rotações', to: '#/genshin/guias/montagem-de-equipes', note: 'Os 7 arquétipos dominantes do meta atual' },
        ],
      },
    ],
  },
  {
    slug: 'montagem-de-equipes',
    title: 'Montagem de Equipes: Os 7 Arquétipos Dominantes, Bennett vs Iansan e Rotações',
    summary: 'Os 7 grandes arquétipos do meta de Teyvat (incluindo Congelamento Escoffier + Skirk e Carga Lunar Flins + Columbina + Ineffa), quando usar Iansan no lugar de Bennett e cartões clicáveis para abrir direto no Simulador.',
    tag: 'Equipes',
    minutes: 11,
    source: '/misc/team-building',
    highlights: [
      { value: '7 Arquétipos', label: 'Meta Teyvat 6.x', note: 'Fusão, Congelamento, Carga Lunar, Hydro, Imersivo/Sobrecarga, Dendro e Geo' },
      { value: '-55% RES', label: 'Regra de Escoffier', note: 'Exige 4 membros exclusivamente Hydro + Cryo (sem Anemo nem Xilonen!)' },
      { value: 'Reluzir Cheio', label: '2+ Aliados Lunares', note: 'Flins + Ineffa/Columbina destravam +30% Taxa e +120 PE nos sets de Nod-Krai' },
      { value: 'Sem Círculo', label: 'Iansan vs Bennett', note: 'Iansan buffa hipercarries móveis (Varesa, Mavuika, Clorinde) pelo mapa todo!' },
    ],
    blocks: [
      {
        h: 'Os 7 arquétipos dominantes do meta atual',
        p: [
          'Uma equipe de elite em Genshin Impact concentra todos os 4 slots em multiplicar um único motor de dano. Clique em qualquer um dos cartões abaixo da tabela para **carregar o quarteto direto no Simulador de Times**:',
        ],
        table: {
          head: ['Arquétipo', 'Formação de Referência', 'Motor de Dano', 'Ponto Forte Principal'],
          rows: [
            [
              '**1. Fusão de Frontload (Natlan)**',
              '[[Mavuika|#/genshin/personagens/mavuika]] + [[Citlali|#/genshin/personagens/citlali]] + [[Xilonen|#/genshin/personagens/xilonen]] (ou [[Iansan|#/genshin/personagens/iansan]]) + [[Bennett|#/genshin/personagens/bennett]]',
              'Fusão Direta `2,0×` + `-56% RES Pyro` + `+40% Pergaminho` + `+1.200 ATQ`',
              'Maior explosão inicial do jogo e 0 dependência de Energia em Mavuika',
            ],
            [
              '**2. Congelamento Puro (Hydro + Cryo)**',
              '[[Skirk|#/genshin/personagens/skirk]] + [[Escoffier|#/genshin/personagens/escoffier]] + [[Furina|#/genshin/personagens/furina]] + [[Yelan|#/genshin/personagens/yelan]] (ou [[Citlali|#/genshin/personagens/citlali]])',
              '`-55% RES Cryo/Hydro` (Escoffier) + `+75% Fanfarra` + `170% Multiplicador Base` de Skirk',
              'Funciona a 100% de força mesmo contra chefes imunes a congelar; Skirk usa 0 Energia!',
            ],
            [
              '**3. Carga Lunar (Nod-Krai)**',
              '[[Flins|#/genshin/personagens/flins]] + [[Ineffa|#/genshin/personagens/ineffa]] + [[Columbina|#/genshin/personagens/columbina]] + [[Kaedehara Kazuha|#/genshin/personagens/kazuha]]',
              'Carga Lunar Direta (ignora 100% DEF e crita!) + **Reluzir Cheio** + `-40% RES Electro`',
              'Deixa Bennett, Furina, Xilonen e Citlali 100% livres para as outras equipes!',
            ],
            [
              '**4. Imersivo & Sobrecarga Chevreuse**',
              '[[Varesa|#/genshin/personagens/varesa]] (ou [[Clorinde|#/genshin/personagens/clorinde]] / [[Arlecchino|#/genshin/personagens/arlecchino]]) + [[Iansan|#/genshin/personagens/iansan]] + [[Chevreuse|#/genshin/personagens/chevreuse]] + [[Mavuika|#/genshin/personagens/mavuika]] / [[Xiangling|#/genshin/personagens/xiangling]]',
              '`-40% RES Pyro/Electro` + `+40% ATQ` (Chevreuse) + `+810 ATQ & +40% Dano` (Iansan)',
              'Mobilidade total pelo mapa sem ficar preso a círculos no chão',
            ],
            [
              '**5. Hypercarry Soberano Hydro**',
              '[[Neuvillette|#/genshin/personagens/neuvillette]] + [[Furina|#/genshin/personagens/furina]] + [[Kaedehara Kazuha|#/genshin/personagens/kazuha]] + [[Xilonen|#/genshin/personagens/xilonen]]',
              '`+75% Fanfarra` + `+80% Dano Hydro` + `-76% RES Hydro` + `1,6× Passiva A1`',
              'Alcance de 360°, 40.000+ Vida e autocura autossuficiente',
            ],
            [
              '**6. Superflorescimento / Intensificar**',
              '[[Clorinde|#/genshin/personagens/clorinde]] + [[Nahida|#/genshin/personagens/nahida]] + [[Fischl|#/genshin/personagens/fischl]] + [[Xilonen|#/genshin/personagens/xilonen]] (ou Hyperbloom com [[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]])',
              'Dezenas de procs de Intensificar sem ICD (Clorinde + Fischl A4) ou mísseis Dendro `3,0×`',
              'Destrói escudos elementais rápidos e chefes de múltiplas fases',
            ],
            [
              '**7. Artilharia de Cristalização Geo**',
              '[[Navia|#/genshin/personagens/navia]] + [[Xilonen|#/genshin/personagens/xilonen]] + [[Furina|#/genshin/personagens/furina]] + [[Bennett|#/genshin/personagens/bennett]]',
              '2 tiros de Gunbrella de 6 cargas + `-56% RES Geo` + Ressonância Geo',
              'Janelas flexíveis de quickswap e destruição imediata de escudos Geo',
            ],
          ],
        },
        teams: [
          {
            name: 'Fusão Solar de Natlan',
            badge: 'Teto Explosivo · 0 Energia',
            slots: ['mavuika', 'citlali', 'xilonen', 'bennett'],
            note: 'Corte do Sol Poente em Fusão Direta 2,0× com -56% RES Pyro, +48% ATQ (TTDS) e +40% Pergaminho.',
          },
          {
            name: 'Congelamento Abissal Skirk',
            badge: '-55% RES · Hydro + Cryo Puro',
            slots: ['skirk', 'escoffier', 'furina', 'yelan'],
            note: 'Escoffier cura a equipe inteira para encher a Fanfarra de Furina e corta -55% RES para Skirk, Furina e Yelan.',
          },
          {
            name: 'Tempestade de Carga Lunar',
            badge: 'Nod-Krai · Reluzir Cheio',
            slots: ['flins', 'ineffa', 'columbina', 'kazuha'],
            note: 'Ignora 100% da DEF dos chefes com Carga Lunar crítica, escudo de Ineffa e Elevação Lunar de Columbina.',
          },
          {
            name: 'Sobrecarga Imersiva Varesa',
            badge: 'Mobilidade Máxima',
            slots: ['varesa', 'iansan', 'chevreuse', 'mavuika'],
            note: 'Cada mergulho de Varesa abastece a barra de Iansan e o Espírito de Luta de Mavuika com -40% RES de Chevreuse.',
          },
        ],
      },
      {
        h: 'Bennett vs Iansan: qual buffer de ATQ escolher para cada equipe?',
        compare: {
          title: 'Bennett (Círculo Solar Pyro) vs Iansan (Balança Cinética Electro)',
          left: {
            label: 'Bennett (Pyro · Espada)',
            badge: 'Até +1.202 ATQ · Cura Massiva',
            points: [
              'Entrega o maior valor numérico bruto de ATQ Plano e uma cura quase imortal, além de habilitar **Ressonância Pyro (`+25% ATQ`)**.',
              '**Limitação:** você perde o buff se o chefe pular para o outro lado da arena ("Circle Impact"), e o Supremo aplica Pyro no seu próprio corpo (risco contra inimigos Hydro/Cryo!).',
              '**Melhor com:** [[Arlecchino|#/genshin/personagens/arlecchino]], [[Navia|#/genshin/personagens/navia]], [[Xiangling|#/genshin/personagens/xiangling]] e [[Mavuika|#/genshin/personagens/mavuika]] (ou os dois juntos!).',
            ],
          },
          right: {
            label: 'Iansan (Electro · Lança · Natlan)',
            badge: 'Até +810 ATQ + 40% Pergaminho · 100% Móvel!',
            points: [
              '**Zero círculo no chão!** A Balança Cinética acompanha o personagem ativo por toda a sala — e se mantém cheia **quanto mais o seu DPS se movimenta, corre ou mergulha**!',
              'Por ser de Natlan, equipa **`Pergaminho do Herói da Cidade de Cinzas` (`+40% Dano Elemental`)** e ainda gera Espírito de Luta para [[Mavuika|#/genshin/personagens/mavuika]]!',
              '**Melhor com:** [[Varesa|#/genshin/personagens/varesa]], [[Clorinde|#/genshin/personagens/clorinde]], [[Mavuika|#/genshin/personagens/mavuika]] e qualquer equipe quando [[Bennett|#/genshin/personagens/bennett]] está ocupado na outra sala!',
            ],
          },
          verdict:
            'Ter **[[Bennett|#/genshin/personagens/bennett]] E [[Iansan|#/genshin/personagens/iansan]]** upados é o maior salto estratégico para fechar as **3 equipes independentes do Confronto Estígio** sem faltar buffer de ATQ em nenhuma sala!',
        },
      },
      {
        h: 'Snapshot vs Buff Dinâmico e Ordem de Troca',
        steps: [
          {
            title: '1. Plantio de longa duração (20–30 s)',
            text: 'Comece pelas habilidades que duram mais de 20 s e escalam **dinamicamente**: [[Furina|#/genshin/personagens/furina]] (`E + Q`), [[Columbina|#/genshin/personagens/columbina]] (`E + Q`), [[Ineffa|#/genshin/personagens/ineffa]] (`E + Q`), [[Nahida|#/genshin/personagens/nahida]] (`E + Q`) ou a Dívida de Sangue de [[Arlecchino|#/genshin/personagens/arlecchino]] (`E`).',
          },
          {
            title: '2. Redução de Resistência e Cura de Equipe (12–20 s)',
            text: 'Entre com [[Escoffier|#/genshin/personagens/escoffier]] (`E + Q`, `-55% RES` + cura em área), [[Xilonen|#/genshin/personagens/xilonen]] (`E + N2`) ou [[Chevreuse|#/genshin/personagens/chevreuse]] (`Q + Segurar E` com Bala Sobrecarregada!).',
          },
          {
            title: '3. Buffs de janela curta e TTDS (10–12 s)',
            text: 'Ative [[Bennett|#/genshin/personagens/bennett]] (`Q`) ou [[Iansan|#/genshin/personagens/iansan]] (`E + N1 + Q`) e deixe a portadora de **Histórias de Caçadores de Dragões** ([[Citlali|#/genshin/personagens/citlali]] `E + Q`) **imediatamente antes** do seu DPS para não desperdiçar os `+48% de ATQ`!',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre montagem de equipes',
        qa: [
          {
            q: 'Por que NUNCA devo colocar Kazuha ou Xilonen no time de Skirk + Escoffier?',
            a: 'Porque tanto [[Escoffier|#/genshin/personagens/escoffier]] quanto [[Skirk|#/genshin/personagens/skirk]] têm passivas com **queda abismal fora de Hydro + Cryo**: com 4 membros Hydro/Cryo, [[Escoffier|#/genshin/personagens/escoffier]] reduz **`-55% de RES`** (contra apenas `-15%` se entrar 1 Anemo/Geo!), e [[Skirk|#/genshin/personagens/skirk]] multiplica seus Ataques Normais em **`170%`** (caindo para `120%` com apenas 1 intruso e perdendo `+1` nível de Habilidade Elemental!). Sempre use 4 membros puramente Hydro/Cryo com elas!',
          },
          {
            q: 'Iansan funciona bem com personagens parados (como Neuvillette ou arqueiros)?',
            a: '[[Neuvillette|#/genshin/personagens/neuvillette]] escala com **Vida Máxima** (então ATQ não serve para ele de qualquer forma!), e carregadores que ficam 100% imóveis deixam os Pontos de Espírito da Noite de [[Iansan|#/genshin/personagens/iansan]] caírem abaixo de `42`, derrubando o buff dela. [[Iansan|#/genshin/personagens/iansan]] brilha em quem **se move naturalmente no combo**: mergulhos de [[Varesa|#/genshin/personagens/varesa]], giros/arrancadas da Flamocicleta de [[Mavuika|#/genshin/personagens/mavuika]] e estocadas de `E` de [[Clorinde|#/genshin/personagens/clorinde]]!',
          },
        ],
        links: [
          { label: 'Abrir Simulador de Times e Rotações', to: '#/genshin/times', note: 'Monte seu quarteto e veja o passo a passo da rotação gerada' },
          { label: 'Guia de Abismo, Teatro (12 Atos) e Confronto Estígio', to: '#/genshin/guias/abismo-e-teatro', note: 'Como distribuir 3 equipes completas no endgame' },
        ],
      },
    ],
  },
  {
    slug: 'abismo-e-teatro',
    title: 'Abismo Espiral, Teatro Imaginário (Modo Lunar · 12 Atos) e Confronto Estígio',
    summary: 'Domine os 3 pilares do endgame atual: IA e quebra de escudos no Piso 12, planejamento de 28+ personagens no Modo Lunar do Teatro Imaginário e a largada com 0 de Energia e 3 equipes do Confronto Estígio.',
    tag: 'Endgame',
    minutes: 10,
    source: '/misc/endgame',
    highlights: [
      { value: '3 Modos', label: 'Ciclo Mensal Completo', note: 'Abismo Espiral + Teatro Imaginário + Confronto Estígio (Stygian Onslaught)' },
      { value: '0 Energia!', label: 'Regra do Confronto Estígio', note: 'As 3 equipes começam com 0 de Energia — Favonius, Mavuika e Skirk brilham!' },
      { value: '12 Atos', label: 'Modo Lunar (Teatro)', note: 'Novo patamar acima do Visionário com Desafios Arcanos e até 1.000 Gemas' },
      { value: 'Pó + Penas', label: 'Recompensa Exclusiva', note: 'Confronto Estígio entrega Pó da Iluminação para re-rolar artefatos +20' },
    ],
    blocks: [
      {
        h: 'Comparativo dos 3 modos endgame de Genshin Impact',
        p: [
          'Genshin Impact agora possui **três modos permanentes de fim de jogo** que testam dimensões completamente diferentes da sua conta: **2 equipes no Abismo Espiral**, **elenco amplo de 22 a 32 personagens no Teatro Imaginário** e **3 equipes independentes começando com 0 de Energia no Confronto Estígio (Stygian Onslaught)**!',
        ],
        table: {
          head: ['Modo Endgame', 'Formato de Equipes', 'Regra Especial de Combate', 'Recompensas Principais'],
          rows: [
            [
              '**Abismo Espiral (Piso 12)**',
              '**2 equipes** fixas (8 personagens)',
              'Começa com **100% de Energia**; meta de `>= 7:00` no relógio por câmara (3 min somando os dois lados)',
              '`800 Gemas Essenciais` + Mora + Relicários a cada ciclo mensal',
            ],
            [
              '**Teatro Imaginário (Visionário 10 Atos / Lunar 12 Atos)**',
              '**22–26** (Visionário) ou **28–32 personagens Nv. 70+** (Modo Lunar)',
              'Restrito a **3 Elementos da temporada**; cada personagem tem apenas **2 pontos de Vigor** + 2 Desafios Arcanos no Modo Lunar',
              '`800 a 1.000 Gemas Essenciais` + **Elixir Santificador** + Arcanos Lunares',
            ],
            [
              '**Confronto Estígio (Stygian Onslaught)**',
              '**3 equipes completas (12 personagens sem repetição** no Difícil V/VI!)',
              '3 chefes colossais com mecânicas dedicadas e **INÍCIO COM `0` DE ENERGIA ELEMENTAL** em todas as salas!',
              '`450 Gemas` (Dif. I–III) + **Pó da Iluminação** (Dif. IV–V) + Skins temporárias de Armas (Dif. VI Dire)',
            ],
          ],
        },
      },
      {
        h: 'Confronto Estígio (Stygian Onslaught): como vencer começando com 0 de Energia',
        p: [
          'Nas Dificuldades V (**Destemido / Fearless**) e VI (**Cruel / Dire**) do Confronto Estígio, cada chefe tem apenas **120 segundos** no relógio, você precisa montar **3 equipes sem repetir nenhum personagem**, e **todos os 12 membros entram na arena com a barra de Energia completamente zerada (`0%`)**!',
        ],
        steps: [
          {
            title: '1. Carregadores de 0 Energia e de Habilidade Elemental largam na frente',
            text: 'Enquanto personagens dependentes de Supremos de 80 de custo perdem os primeiros 10 segundos gerando energia, **[[Mavuika|#/genshin/personagens/mavuika]]**, **[[Skirk|#/genshin/personagens/skirk]]**, **[[Arlecchino|#/genshin/personagens/arlecchino]]**, **[[Clorinde|#/genshin/personagens/clorinde]]**, **[[Neuvillette|#/genshin/personagens/neuvillette]]**, **[[Varesa|#/genshin/personagens/varesa]]** e **[[Flins|#/genshin/personagens/flins]]** entram causando 100% do seu dano já no **segundo 1** da luta!',
          },
          {
            title: '2. Equipe 1 ou 2 armas de Favonius por sala e faça Funilamento na abertura',
            text: 'No Confronto Estígio, começar com `Xilonen E N2 (Favonius) → Bennett E` (capturando as partículas claras + Pyro em campo!) enche o Supremo de [[Bennett|#/genshin/personagens/bennett]] em 3 segundos. Suportes cuja utilidade principal está no `E` — como **[[Escoffier|#/genshin/personagens/escoffier]] (`E`)**, **[[Citlali|#/genshin/personagens/citlali]] (`E`)**, **[[Ineffa|#/genshin/personagens/ineffa]] (`E`)**, **[[Chevreuse|#/genshin/personagens/chevreuse]] (`E`)** e **[[Nahida|#/genshin/personagens/nahida]] (`E`)** — são reis absolutos desse modo!',
          },
          {
            title: '3. Aproveite o surto de farm de Artefatos nos 10 primeiros dias do Confronto Estígio',
            text: 'Durante os primeiros 10 dias de cada versão, gastar Resina nas Dificuldades III+ do Confronto Estígio rende artefatos de **qualquer domínio que você escolher** + **`+1 artefato 5★ bônus garantido` a cada 120 de Resina** + **1 Pó da Iluminação extra** ao fechar a barra de Ardência!',
          },
        ],
      },
      {
        h: 'Abismo Espiral (Quebra de Escudos) e Teatro Imaginário (10 e 12 Atos)',
        table: {
          head: ['Escudo / Mecânica de Chefe', 'Elemento / Mecânica Ideal', 'Melhores Respostas no Elenco'],
          rows: [
            ['**Escudo Pyro** (Lector / Dragão)', '**Hydro (`2,0×`)** contínuo', '[[Xingqiu|#/genshin/personagens/xingqiu]], [[Yelan|#/genshin/personagens/yelan]], [[Furina|#/genshin/personagens/furina]], [[Neuvillette|#/genshin/personagens/neuvillette]], [[Columbina|#/genshin/personagens/columbina]]'],
            ['**Escudo Cryo / Máquina Supervisora**', '**Pyro (`2,0×`)** ou **Cryo rápido contínuo** (Autômato Fonte Secreta!)', '[[Mavuika|#/genshin/personagens/mavuika]] / [[Bennett|#/genshin/personagens/bennett]] (escudo Cryo) · [[Escoffier|#/genshin/personagens/escoffier]] + [[Skirk|#/genshin/personagens/skirk]] (Autômato Cryo!)'],
            ['**Papilla Tenebrosa (Escudo do Vazio)**', '**Altíssima frequência de hits elementais** ou **Ataques de Espírito da Noite (3×)**', '[[Clorinde|#/genshin/personagens/clorinde]] + [[Fischl|#/genshin/personagens/fischl]], [[Mavuika|#/genshin/personagens/mavuika]], [[Varesa|#/genshin/personagens/varesa]], Hiperflorescer'],
            ['**Chefes de Carga Lunar (Nod-Krai)**', '**Carga Lunar / Presságio Lunar**', '[[Flins|#/genshin/personagens/flins]], [[Ineffa|#/genshin/personagens/ineffa]], [[Columbina|#/genshin/personagens/columbina]]'],
          ],
          caption: 'No Modo Lunar (12 Atos) do Teatro Imaginário, guarde pelo menos 1 Hypercarry forte com 1 de Vigor sobrando para os 2 Desafios Arcanos antes do Ato 10!',
        },
        compare: {
          title: 'Abismo Espiral & Confronto Estígio (Teto Vertical) vs Teatro Imaginário (Elenco Horizontal)',
          left: {
            label: 'Abismo Espiral (2 times) & Confronto Estígio (3 times)',
            badge: '8 a 12 Personagens Hiper-Investidos',
            points: [
              'Exigem sinergia máxima de quarteto, armas nível 90, talentos 9–10 e artefatos bem ajustados.',
              'No **Confronto Estígio**, a largada com **`0 de Energia`** premia kits de Habilidade Elemental, Supremos de 0 Energia e armas de Favonius.',
            ],
          },
          right: {
            label: 'Teatro Imaginário (Visionário 10 Atos / Lunar 12 Atos)',
            badge: '22 a 32 Personagens Nv. 70+',
            points: [
              'Restringe a corrida a **3 Elementos da temporada**, com limite de **2 pontos de Vigor** por unidade.',
              'Suportes 4★ no **Nível 70/70** com conjuntos funcionais (`Pergaminho`, `Sombra Verde`, `Ritual Real`, `Favonius`) e **1 Hypercarry C6 emprestado de amigo** carregam a corrida inteira!',
            ],
          },
          verdict:
            'Construa primeiro seus **12 titulares de Abismo/Confronto Estígio no Nv. 90**, e depois suba gradualmente aplicadores e suportes reservas até o **Nv. 70/70** para destravar o Modo Lunar do Teatro.',
        },
      },
      {
        h: 'Dúvidas frequentes sobre o endgame',
        qa: [
          {
            q: 'As Gemas Essenciais do Confronto Estígio exigem fechar as Dificuldades V ou VI?',
            a: '**Não!** As **`450 Gemas Essenciais`** do Confronto Estígio ficam inteiramente nas **Dificuldades I, II e III** (que podem até ser feitas em modo Cooperativo!). As Dificuldades IV e V premiam com **Pó da Iluminação** (para re-rolar artefatos `+20`), e a Dificuldade VI é um desafio de prestígio puro para cosméticos brilhantes de armas.',
          },
          {
            q: 'Como dividir meus suportes sem repetir entre 3 equipes no Confronto Estígio?',
            a: 'Use arquétipos que **não disputam os mesmos suportes**: **Sala 1 (Fusão)** = `Mavuika + Citlali + Xilonen + Bennett`; **Sala 2 (Congelamento)** = `Skirk + Escoffier + Furina + Yelan`; **Sala 3 (Carga Lunar ou Sobrecarga)** = `Flins + Ineffa + Columbina + Kazuha` (ou `Varesa + Iansan + Chevreuse + Xiangling`). Zero sobreposição nos 12 slots!',
          },
        ],
        links: [
          { label: 'Economia de Resina, Pity e Fortuna Estelar (Nv. 100)', to: '#/genshin/guias/resina-e-destinos', note: 'Como planejar suas Gemas e investimentos de conta' },
          { label: 'Explorar Fichas dos 26 Personagens', to: '#/genshin/personagens', note: 'Builds, armas e rotações completas' },
        ],
      },
    ],
  },
  {
    slug: 'resina-e-destinos',
    title: 'Economia de Resina, Resplendor Capturado, Caminho Divino e Nível 100',
    summary: 'Matemática real do Soft Pity (74), Resplendor Capturado (55/45), Banner de Armas de 1 Ponto, como funciona a Fortuna Estelar Sem Mestre (Nível 95 e 100) e a escada de retorno garantido de Resina.',
    tag: 'Conta e Gacha',
    minutes: 8,
    source: '/misc/wish-and-resin',
    highlights: [
      { value: '74 → 90', label: 'Soft e Hard Pity', note: 'A chance de 5★ sobe ~6% por tiro a partir do desejo 74 (média 77–80)' },
      { value: '55% / 45%', label: 'Resplendor Capturado', note: 'Taxa consolidada no 50/50 e trava contra derrotas consecutivas' },
      { value: '1 Ponto', label: 'Caminho Divino (Armas)', note: 'Banner de Armas garante a arma escolhida com apenas 1 Ponto de Destino!' },
      { value: '200 / 200', label: 'Teto de Resina Original', note: 'Regenera 180 por dia (1 a cada 8 min); acumula até 5 Condensadas' },
    ],
    blocks: [
      {
        h: 'Regras de Pity, Resplendor Capturado e Caminho Divino (1 Ponto)',
        p: [
          'Em Genshin Impact, o contador de pity da **Oração de Evento de Personagem** é **100% compartilhado entre os dois banners limitados simultâneos** e **nunca expira na troca de versão**:',
        ],
        table: {
          head: ['Banner de Oração', 'Taxa Base 5★', 'Início do Soft Pity', 'Hard Pity (Teto)', 'Regra de Garantia'],
          rows: [
            [
              '**Evento de Personagem 1 e 2**',
              '`0,6%`',
              '**Desejo `74`** (`+6%` por tiro a partir do 74; quase sempre vem entre `76 e 82`)',
              '`90` desejos',
              '`55/45` com **Resplendor Capturado**; se perder, o próximo 5★ é 100% garantido (e não é possível perder mais de 3 vezes seguidas!)',
            ],
            [
              '**Evento de Armas (Encarnação Divina)**',
              '`0,7%`',
              '**Desejo `63`** (quase sempre vem entre `65 e 71`)',
              '`80` desejos',
              '`75%` de ser uma das 2 armas em destaque; o **Caminho Divino exige apenas `1 Ponto de Destino`** (teto real de ~130–140 tiros!)',
            ],
            [
              '**Oração Crônica / Mochileiro**',
              '`0,6%`',
              'Desejo `74`',
              '`90` desejos',
              'Nunca converta Gemas Essenciais em Destinos Familiares azuis: guarde 100% das Gemas para Destinos Entrelaçados rosa!',
            ],
          ],
          caption: 'Atenção: o Ponto de Destino do Caminho Divino (Armas) e da Oração Crônica NÃO passa para o próximo banner quando o tempo acaba — só atire em armas com ~130 tiros guardados!',
        },
        compare: {
          title: 'Novo Suporte de Meta vs Constelação C1/C2 vs Arma de Assinatura',
          left: {
            label: 'Novo Suporte / Habilitador (C0)',
            badge: 'Maior valor horizontal e vertical',
            points: [
              'Garantir [[Escoffier|#/genshin/personagens/escoffier]] para [[Skirk|#/genshin/personagens/skirk]], [[Citlali|#/genshin/personagens/citlali]] para [[Mavuika|#/genshin/personagens/mavuika]], [[Ineffa|#/genshin/personagens/ineffa]] / [[Columbina|#/genshin/personagens/columbina]] para [[Flins|#/genshin/personagens/flins]] ou universais como [[Furina|#/genshin/personagens/furina]] e [[Xilonen|#/genshin/personagens/xilonen]] aumenta o DPS da equipe em `+35% a +60%` **e** soma +1 corpo para o Teatro e Confronto Estígio!',
            ],
          },
          right: {
            label: 'Arma de Assinatura 5★ ou Constelação (C1/C2)',
            badge: 'Refino do seu favorito',
            points: [
              'Com o Caminho Divino custando apenas **1 Ponto**, assinaturas como **Azul Brilhante** ([[Skirk|#/genshin/personagens/skirk]]), **Mil Sóis Ardentes** ([[Mavuika|#/genshin/personagens/mavuika]]) e **Ruínas Ensanguentadas** ([[Flins|#/genshin/personagens/flins]]) entregam `+25% a +32%` de dano pessoal.',
              'Já constelações como [[Furina|#/genshin/personagens/furina]] C2, [[Citlali|#/genshin/personagens/citlali]] C2, [[Flins|#/genshin/personagens/flins]] C1 e [[Neuvillette|#/genshin/personagens/neuvillette]] C1 transformam a fluidez inteira da equipe.',
            ],
          },
          verdict:
            'Feche sempre o **quarteto sinérgico em C0** antes de buscar Armas ou Constelações: nenhum item 5★ supera ter o suporte certo ao lado do seu Hypercarry!',
        },
      },
      {
        h: 'Escada de gasto de Resina e Fortuna Estelar Sem Mestre (Nível 95 e 100)',
        steps: [
          {
            title: '1. Arma Principal até o Nível 90/90 (Retorno 100% garantido)',
            text: 'É o upgrade mais barato em Resina de todo o jogo e multiplica permanentemente toda a base da build.',
          },
          {
            title: '2. Nível 90/90 obrigatório em Reações, Vida, DEF e Lunares · 80/90 em ATQ',
            text: 'Leve ao **90/90** todos os gatilhos de Dendro/Anemo ([[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]], [[Nahida|#/genshin/personagens/nahida]], [[Kaedehara Kazuha|#/genshin/personagens/kazuha]]), escaladores de Vida/DEF ([[Neuvillette|#/genshin/personagens/neuvillette]], [[Furina|#/genshin/personagens/furina]], [[Columbina|#/genshin/personagens/columbina]], [[Xilonen|#/genshin/personagens/xilonen]]) e unidades Lunares.',
          },
          {
            title: '3. Fortuna Estelar Sem Mestre (Nível 95 e Nível 100 — Bônus de Veterano)',
            text: 'Introduzida na era Nod-Krai, a **Fortuna Estelar Sem Mestre** (obtida apenas quando você puxa uma cópia excedente `C7+` de um personagem 5★ já C6, ou via evento anual de Constelações Gratuitas!) permite elevar qualquer personagem do **90 para o 95 (1 Fortuna)** e do **95 para o 100 (2 Fortunas)** sem gastar Mora nem Livros! **Não se preocupe se não tiver nenhuma:** o endgame é 100% balanceado para o Nível 90, e caso ganhe uma, os maiores beneficiados são gatilhos de **Superflorescimento/Transformativas (`~+40%` base no Nv. 100!)** ou seu Hypercarry favorito.',
          },
          {
            title: '4. Talentos Certos (Nv. 9–10) antes da loteria infinita de substats',
            text: 'Suba sempre o talento principal (ex.: `E` de [[Skirk|#/genshin/personagens/skirk]] e [[Xilonen|#/genshin/personagens/xilonen]], `Q` de [[Mavuika|#/genshin/personagens/mavuika]], [[Flins|#/genshin/personagens/flins]], [[Bennett|#/genshin/personagens/bennett]] e [[Iansan|#/genshin/personagens/iansan]], `Ataque Normal` de [[Neuvillette|#/genshin/personagens/neuvillette]], [[Varesa|#/genshin/personagens/varesa]] e [[Arlecchino|#/genshin/personagens/arlecchino]]) antes de gastar meses perseguindo 1 roll extra de crítico.',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre Resina e Oração',
        qa: [
          {
            q: 'Como funciona a Resina Condensada hoje e vale usá-la em Chefes?',
            a: 'Você pode guardar até **5 Resinas Condensadas** no inventário para dobrar as recompensas de Domínios de Artefatos, Livros de Talento, Materiais de Arma e Linhas Ley gastando metade do tempo! Já Chefes de Mundo e Chefes Semanais cobram Resina Original diretamente na flor.',
          },
          {
            q: 'O que comprar todo mês nas Barganhas da Paimon?',
            a: 'Com **Poeira Estelar**, compre sempre os **5 Destinos Entrelaçados + 5 Destinos Familiares** todo dia 1º (`750 Poeiras`). Com **Brilho Estelar**, priorize Destinos Entrelaçados ou garanta **[[Bennett|#/genshin/personagens/bennett]] C1** (maio/nov), **[[Xiangling|#/genshin/personagens/xiangling]] C4** (jan/jul), **[[Xingqiu|#/genshin/personagens/xingqiu]] C2/C6** (mar/set) e **[[Fischl|#/genshin/personagens/fischl]] C6** (jan/jul).',
          },
        ],
        links: [
          { label: 'Voltar para a Visão Geral de Genshin Impact', to: '#/genshin', note: 'Resumo das 7 Nações, Visões, Reações e Elenco' },
          { label: 'Planejar Equipe e Reações no Simulador', to: '#/genshin/times', note: 'Monte seu time com os 26 personagens do catálogo' },
        ],
      },
    ],
  },
]

export const GUIDE_BY_SLUG: Record<string, GiGuide> = Object.fromEntries(GUIDES.map((g) => [g.slug, g]))
