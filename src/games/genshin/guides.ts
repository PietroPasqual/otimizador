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
    slug: 'reacoes-elementais',
    title: 'Reações Elementais, ICD e Teoria de Auras',
    summary: 'Como funcionam Reações Amplificadoras, Catalisadoras e Transformativas, a regra de ICD (2,5 s / 3 golpes), consumo de auras (1U / 1,5U / 2U) e por que o Nível 90 aumenta o Superflorescimento em +34%.',
    tag: 'Combate',
    minutes: 10,
    source: '/misc/elemental-gauge-theory',
    highlights: [
      { value: '2,0× / 1,5×', label: 'Fusão e Vaporizar', note: 'Multiplicam diretamente o golpe original e podem critar' },
      { value: '+34%', label: 'Ganho do Nv. 80 → 90', note: 'Em Superflorescimento, Germinação, Redemoinho e Intensificar' },
      { value: '2,5 s / 3 hits', label: 'ICD padrão', note: 'Tempo de Recarga Interno de aplicação elemental na maioria dos kits' },
      { value: '1.446,85', label: 'Multiplicador Nv. 90', note: 'Base matemática das reações transformativas e catalisadoras' },
    ],
    blocks: [
      {
        h: 'As três famílias de reações elementais',
        p: [
          'Todo o combate de Genshin Impact gira em torno de aplicar uma **Aura** elemental no inimigo e detoná-la com um **Gatilho** (o segundo elemento a acertar). Os atributos do personagem que aplica a Aura inicial não importam para o cálculo da reação: **apenas os atributos do personagem que dispara o Gatilho** são usados na fórmula.',
          'Para montar equipes e artefatos sem errar, você precisa distinguir as três famílias matemáticas de reações: **Amplificadoras**, **Catalisadoras (Aditivas)** e **Transformativas**.',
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
              'Soma `+1,15×` (Intensificar) ou `+1,25×` (Propagação) × `1.446,85` (nv. 90) × `(1 + Bônus de PE)` ao dano base do golpe',
              '**Sim** (o valor somado é multiplicado por Dano Elemental% e Dano Crítico!)',
            ],
            [
              '**Transformativa**',
              'Superflorescimento, Germinação, Florescimento, Sobrecarga, Eletricamente Carregado, Redemoinho, Estilhaçar',
              'Dano separado: `Multiplicador da Reação` × `1.446,85` (nv. 90) × `(1 + Bônus de PE + Bônus de Set)`',
              '**Não** (ignora ATQ, Vida, Dano% e Crítico; exceção: [[Nahida|#/genshin/personagens/nahida]] C2)',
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
            'Use **Fusão Direta (`2,0×`)** com [[Mavuika|#/genshin/personagens/mavuika]] + [[Citlali|#/genshin/personagens/citlali]] (cujo ritmo de golpes na Flamocicleta casa com a reaplicação Cryo) e **Vaporizar Reverso (`1,5×`)** quando tiver ataques rápidos contínuos sobre a chuva de [[Xingqiu|#/genshin/personagens/xingqiu]] ou [[Yelan|#/genshin/personagens/yelan]].',
        },
      },
      {
        h: 'Tempo de Recarga Interno (ICD): a regra de 2,5 s ou 3 golpes',
        p: [
          'Nem todo número colorido que aparece na tela aplica elemento! Para impedir que ataques ultrarrápidos consumam todas as auras instantaneamente, a maioria dos talentos segue o **ICD padrão**: só aplica elemento no **1º golpe**, e depois precisa esperar **2,5 segundos** OU acertar mais **3 golpes** (o **4º golpe** aplica elemento novamente e reinicia a contagem).',
          'As habilidades mais poderosas do meta são justamente aquelas que **burlam ou não possuem ICD**:',
        ],
        list: [
          '**Zero ICD (100% dos golpes aplicam elemento):** o Pyronado de [[Xiangling|#/genshin/personagens/xiangling]], a Purificação Tricármica da Semente de [[Nahida|#/genshin/personagens/nahida]], a Passiva A4 ("Retribuição Trovejante") de [[Fischl|#/genshin/personagens/fischl]] e os Ataques Carregados de lança.',
          '**ICD Independente por Alvo:** a contagem de 3 golpes / 2,5 s é separada para cada inimigo na sala e para cada habilidade diferente (seu Ataque Normal, sua Habilidade Elemental e seu Supremo têm contadores de ICD independentes).',
          '**Por que [[Arlecchino|#/genshin/personagens/arlecchino]] não vaporiza todo golpe, e tudo bem:** como o bônus massivo do Contrato de Vida (`238%`) está concentrado em todos os Ataques Normais e o 1º e o 4º golpe do combo N3D pegam o ICD de Vaporizar, o dano médio continua altíssimo mesmo nos golpes intermediários.',
        ],
        callouts: [
          {
            kind: 'tip',
            title: 'O segredo do "Overvape" (Eletricamente Carregado + Pyro)',
            p: [
              'Quando **Hydro** e **Electro** se encontram (Eletricamente Carregado), nenhuma das duas auras apaga a outra imediatamente: **ambas coexistem no inimigo ao mesmo tempo**!',
              'Se um golpe **Pyro** (como o Pyronado de [[Xiangling|#/genshin/personagens/xiangling]] no time de [[Shogun Raiden|#/genshin/personagens/raiden]] + [[Xingqiu|#/genshin/personagens/xingqiu]]) atinge um inimigo com Hydro + Electro coexistindo, esse único golpe Pyro desencadeia **Vaporizar (`1,5×`) E Sobrecarga simultaneamente**!',
            ],
          },
        ],
      },
      {
        h: 'Aceleração (Quicken) e Superflorescimento (Hyperbloom)',
        p: [
          'As reações de **Dendro** seguem duas rotas distintas que nunca exigem escolher entre segurança e teto de dano:',
        ],
        steps: [
          {
            title: 'Rota 1 · Aceleração → Intensificar e Propagação',
            text: 'Basta acertar **Dendro + Electro** uma vez para criar a aura **Acelerado (Quicken)** por ~8–11 s. Enquanto o alvo estiver com raios verdes pelo corpo, **todos os golpes Electro** que aplicarem elemento disparam **Intensificar** e **todos os golpes Dendro** disparam **Propagação** sem consumir a aura Acelerada!',
          },
          {
            title: 'Rota 2 · Florescimento → Superflorescimento',
            text: '**Dendro + Hydro** gera um **Núcleo Dendro** no chão (máximo de 5 sementes no chão; cada inimigo pode sofrer dano de até **2 sementes a cada 0,5 s**). Quando o pulso Electro de [[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]] ou [[Shogun Raiden|#/genshin/personagens/raiden]] toca as sementes, elas disparam como mísseis teleguiados de multiplicador `3,0×`.',
          },
          {
            title: 'Nível 90 obrigatório nos gatilhos de Dendro',
            text: 'Subir [[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]], [[Nahida|#/genshin/personagens/nahida]], [[Kaedehara Kazuha|#/genshin/personagens/kazuha]] ou [[Fischl|#/genshin/personagens/fischl]] do nível 80 para o 90 aumenta o dano base da reação de `1.077,44` para `1.446,85` (**`+34,3%` de ganho final garantido**, sem depender de sorte em artefatos!).',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre reações',
        qa: [
          {
            q: 'Proficiência Elemental vale a pena em quem não dispara a reação?',
            a: 'Não! A fórmula da reação lê **exclusivamente a Proficiência Elemental de quem dá o golpe final (o Gatilho)**. Em uma equipe de Superflorescimento com [[Nahida|#/genshin/personagens/nahida]], [[Xingqiu|#/genshin/personagens/xingqiu]] e [[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]], 100% dos projéteis de Superflorescimento usam o nível 90 e a PE de **[[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]]** (a PE de [[Xingqiu|#/genshin/personagens/xingqiu]] é irrelevante para as sementes).',
          },
          {
            q: 'Por que a redução de Resistência (-40% Sombra Verde / -36% Xilonen) aumenta tanto o dano?',
            a: 'Quase todos os inimigos do jogo têm `10%` de Resistência base. Quando você corta `-40%` com [[Kaedehara Kazuha|#/genshin/personagens/kazuha]] ou `-36%` com [[Xilonen|#/genshin/personagens/xilonen]], a Resistência fica negativa (`-30%`), mas **abaixo de 0% toda redução de Resistência vale metade (`-15%` reais)**. Mesmo com essa divisão por dois abaixo de zero, sair de `10%` de RES (multiplicador `0,90`) para `-30%` nominal (multiplicador `1,15`) representa um ganho direto de **`+27,8%` de dano final**; e contra inimigos com `40% a 70%` de RES no Abismo, o ganho passa de **`+65% a +110%`**!',
          },
        ],
        links: [
          { label: 'Simulador de Times e Matriz de Reações', to: '#/genshin/times', note: 'Teste combinações de 4 personagens e veja as reações ativas' },
          { label: 'Artefatos, Valor Crítico e Substats', to: '#/genshin/guias/artefatos-e-atributos', note: 'Como equilibrar PE, ATQ/Vida e Crítico' },
        ],
      },
    ],
  },
  {
    slug: 'artefatos-e-atributos',
    title: 'Artefatos, Valor Crítico (CV), Relicário e Elixir Santificador',
    summary: 'Atributos principais por slot, tetos de Taxa Crítica (64% com Caçador das Sombras e 60% com Códice de Obsidiana), quando Cálice de Vida/ATQ empata com Dano Elemental e como usar o Relicário e o Elixir.',
    tag: 'Builds',
    minutes: 9,
    source: '/misc/artifacts',
    highlights: [
      { value: '60% / 64%', label: 'Teto de Taxa Crítica', note: 'Fora de combate com Códice de Obsidiana (+40%) ou Caçador (+36%)' },
      { value: '1 : 2', label: 'Proporção Crítica', note: 'Ex.: 75% Taxa Crítica para 150% Dano Crítico (ou 100% : 220%+)' },
      { value: '4 Custos', label: 'Cálice no Transmutador', note: 'Priorize Cálice de Dano Elemental com Taxa + Dano Crítico no Elixir' },
      { value: '45 AR', label: 'Início do Farm 5★', note: 'Domínios nível 90 garantem pelo menos 1 artefato 5★ por 20 de Resina' },
    ],
    blocks: [
      {
        h: 'Atributos principais possíveis em cada peça',
        p: [
          'Entre os cinco espaços de artefato, a **Flor da Vida** (sempre `+4.780 Vida Plana` no nv. 20) e a **Pluma da Morte** (sempre `+311 ATQ Plano` no nv. 20) têm atributo principal fixo. Toda a personalização da sua build acontece na **Areia do Tempo (Relógio)**, no **Cálice de Eonothem** e na **Tiara de Logos (Coroa)**:',
        ],
        table: {
          head: ['Arquétipo do Personagem', 'Areia (Relógio)', 'Cálice', 'Tiara (Coroa)', 'Exemplos no elenco'],
          rows: [
            [
              '**DPS Crítico de ATQ**',
              'ATQ% ou Proficiência Elemental (em Fusão/Vaporizar)',
              'Bônus de Dano Elemental%',
              'Taxa Crítica ou Dano Crítico',
              '[[Mavuika|#/genshin/personagens/mavuika]], [[Arlecchino|#/genshin/personagens/arlecchino]], [[Navia|#/genshin/personagens/navia]]',
            ],
            [
              '**DPS / Sub-DPS de Vida**',
              'Vida% ou Recarga de Energia%',
              'Bônus de Dano Hydro% ou Vida%',
              'Taxa Crítica ou Dano Crítico',
              '[[Neuvillette|#/genshin/personagens/neuvillette]], [[Furina|#/genshin/personagens/furina]], [[Yelan|#/genshin/personagens/yelan]]',
            ],
            [
              '**DPS / Sub-DPS de Recarga (Selo 4p)**',
              'Recarga de Energia% ou ATQ%',
              'Bônus de Dano Elemental%',
              'Taxa Crítica ou Dano Crítico',
              '[[Shogun Raiden|#/genshin/personagens/raiden]], [[Xiangling|#/genshin/personagens/xiangling]], [[Xingqiu|#/genshin/personagens/xingqiu]]',
            ],
            [
              '**Gatilho / Suporte de Proficiência**',
              'Proficiência Elemental (ou Recarga%)',
              'Proficiência Elemental',
              'Proficiência Elemental',
              '[[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]], [[Kaedehara Kazuha|#/genshin/personagens/kazuha]], [[Citlali|#/genshin/personagens/citlali]], [[Nahida|#/genshin/personagens/nahida]]',
            ],
            [
              '**Suporte de Escudo / Cura / Buff**',
              'Recarga de Energia%, Vida% ou DEF%',
              'Vida% ou DEF%',
              'Bônus de Cura%, Vida%, DEF% ou Taxa Crít. (Favonius)',
              '[[Xilonen|#/genshin/personagens/xilonen]], [[Bennett|#/genshin/personagens/bennett]], [[Zhongli|#/genshin/personagens/zhongli]], [[Chevreuse|#/genshin/personagens/chevreuse]]',
            ],
          ],
        },
      },
      {
        h: 'Tetos de Taxa Crítica nos conjuntos de Fontaine e Natlan',
        p: [
          'Os dois conjuntos de DPS mais fortes do jogo entregam uma quantidade massiva de Taxa Crítica que **só aparece quando você entra em combate**. Se você montar `85%` de Taxa Crítica na tela de status com esses sets, ficará com `121% a 125%` em luta, desperdiçando de 6 a 8 rolls de substat!',
        ],
        compare: {
          title: 'Caçador das Sombras (+36% Taxa) vs Códice de Obsidiana (+40% Taxa)',
          left: {
            label: 'Caçador das Sombras (4p)',
            badge: 'Teto na tela: 64,0% Taxa Crít.',
            points: [
              'Concede `+12%` de Taxa Crítica por variação de Vida (3 acúmulos = **`+36%` de Taxa Crítica**).',
              'Com **`64%` de Taxa Crítica fora de combate**, você atinge exatamente **`100%` de Taxa Crítica** no 1º segundo do feixe de [[Neuvillette|#/genshin/personagens/neuvillette]] ou sob o dreno de [[Furina|#/genshin/personagens/furina]].',
              'Permite usar **Tiara de Dano Crítico (`+62,2%`)** em quase todas as builds.',
            ],
          },
          right: {
            label: 'Códice de Obsidiana (4p)',
            badge: 'Teto na tela: 60,0% Taxa Crít.',
            points: [
              'Concede **`+40%` de Taxa Crítica** por 6 s ao consumir 1 ponto de Espírito da Noite em campo.',
              'Com **`60%` de Taxa Crítica fora de combate**, [[Mavuika|#/genshin/personagens/mavuika]] crava **`100%` de Taxa Crítica** no Corte do Sol Poente e em toda a sequência da Flamocicleta.',
              'Qualquer ponto acima de `60,0%` na tela de personagem tem valor zero em combate.',
            ],
          },
          verdict:
            'Sempre some o bônus do conjunto de 4 peças ao seu menu de atributos antes de escolher entre Tiara de Taxa Crítica e Tiara de Dano Crítico!',
        },
        callouts: [
          {
            kind: 'example',
            title: 'Quando um Cálice de Vida% ou ATQ% supera o Cálice de Dano Elemental%?',
            p: [
              'Na fórmula de dano de Genshin Impact, todos os **Bônus de Dano%** se somam no mesmo balde: `1 + Dano Elemental% + Dano de Habilidade/Ataque% + Fanfarra de Furina (+75%) + Pergaminho de Xilonen (+40%) + Passiva de Kazuha (+40%)`.',
              'Quando [[Neuvillette|#/genshin/personagens/neuvillette]] joga com [[Furina|#/genshin/personagens/furina]] + [[Xilonen|#/genshin/personagens/xilonen]] + [[Kaedehara Kazuha|#/genshin/personagens/kazuha]], ele já recebe mais de `+185%` de Bônus de Dano% externo! Nesse cenário, um **Cálice de Vida%** com ótimos substats críticos empata ou supera o Cálice de Dano Hydro%.',
            ],
          },
        ],
      },
      {
        h: 'Eficiência de Domínios, Relicário e Transmutador de Artefatos',
        p: [
          'Nunca gaste Resina em um domínio onde apenas 1 dos 2 conjuntos é útil para a sua conta se o conjunto desejado já estiver disponível no **Relicário Místico (Strongbox)** da mesa de síntese:',
        ],
        steps: [
          {
            title: 'Farme apenas domínios duplamente eficientes',
            text: 'Os dois melhores domínios para gastar Resina diária são **Santuário dos Espíritos Arco-Íris (Natlan)** (`Códice de Obsidiana` + `Pergaminho do Herói da Cidade de Cinzas`) e **Fim do Pecado (Fontaine)** (`Caçador das Sombras` + `Trupe Dourada`). Ambos vestem DPS e Suportes de ponta ao mesmo tempo.',
          },
          {
            title: 'Recicle as sobras 5★ no Relicário Místico (3 por 1)',
            text: 'Conjuntos clássicos obrigatórios como **Sombra Verde** ([[Kaedehara Kazuha|#/genshin/personagens/kazuha]]), **Selo da Insulação** ([[Shogun Raiden|#/genshin/personagens/raiden]], [[Xiangling|#/genshin/personagens/xiangling]], [[Xingqiu|#/genshin/personagens/xingqiu]], [[Yelan|#/genshin/personagens/yelan]]), **Antigo Ritual Real** ([[Bennett|#/genshin/personagens/bennett]]) e **Memórias da Floresta** ([[Nahida|#/genshin/personagens/nahida]]) devem ser obtidos reciclando peças ruins no Relicário.',
          },
          {
            title: 'Guarde o Elixir Santificador para Cálices ou Areias com Crítico duplo',
            text: 'O Transmutador de Artefatos garante ao menos **2 rolls** nos dois substats escolhidos. O melhor retorno por Elixir são **Areias (custo 2)** de PE/ATQ%/Vida% ou **Cálices (custo 4)** de Dano Elemental dentro do conjunto (liberando a Coroa ou outra peça para ser o seu off-piece de 40+ CV!).',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre artefatos',
        qa: [
          {
            q: 'O que é Valor Crítico (CV) e qual número indica uma peça boa?',
            a: 'O **Valor Crítico (Crit Value)** de uma peça é calculado como `(Taxa Crítica × 2) + Dano Crítico` (apenas nos substats, sem contar o atributo principal da Tiara). Em Flores e Plumas, **30+ CV** é ótimo e **40+ CV** é nível endgame; em Areias, Cálices e Tiaras (muito mais raros), **20 a 25+ CV** com um substat útil (Recarga, PE, Vida% ou ATQ%) já é excelente! Lembre-se: um roll de `ATQ%`, `Vida%` ou `Proficiência Elemental` vale quase tanto quanto um roll crítico se o seu personagem estiver com pouco daquele atributo.',
          },
          {
            q: 'Dois personagens na mesma equipe podem usar Pergaminho do Herói da Cidade de Cinzas ou Antigo Ritual Real?',
            a: 'Os efeitos de 4 peças de **Pergaminho do Herói da Cidade de Cinzas (`+40% Dano`)**, **Antigo Ritual Real (`+20% ATQ`)**, **Millelith Firmes (`+20% ATQ`)** e **Memórias da Floresta (`-30% RES Dendro`)** **NÃO acumulam** consigo mesmos! Se [[Xilonen|#/genshin/personagens/xilonen]] e [[Citlali|#/genshin/personagens/citlali]] estiverem juntas no time de [[Mavuika|#/genshin/personagens/mavuika]], deixe o `Pergaminho` em uma delas e coloque `Millelith Firmes` (ou `Antigo Ritual Real` se não houver [[Bennett|#/genshin/personagens/bennett]]) na outra.',
          },
        ],
        links: [
          { label: 'Catálogo de Artefatos e Armas', to: '#/genshin/equipamentos', note: 'Veja todos os 13 conjuntos de artefatos e quem usa cada um' },
          { label: 'Armas, Partículas e Recarga de Energia', to: '#/genshin/guias/armas-e-recarga', note: 'Como atingir a meta de Recarga sem perder dano' },
        ],
      },
    ],
  },
  {
    slug: 'armas-e-recarga',
    title: 'Armas, Funil de Partículas e Matemática de Recarga de Energia',
    summary: 'Tabela de energia por partícula (mesmo elemento vs outro, em campo vs fora de campo), técnica de funilamento (funneling), por que Favonius domina o endgame e as melhores armas 100% gratuitas.',
    tag: 'Equipamentos',
    minutes: 8,
    source: '/misc/energy-recharge',
    highlights: [
      { value: '3,0 / 1,8', label: 'Partícula do Mesmo Elemento', note: '3,0 de Energia coletada em campo vs 1,8 fora de campo (time de 4)' },
      { value: '+6 Energia', label: 'Proc de Favonius', note: '3 partículas claras que abastecem todos os 4 membros da equipe' },
      { value: 'R5 Grátis', label: 'A Fisgada e Fleuve Cendre', note: 'Armas de pesca de Inazuma e Fontaine no nível de armas de gacha' },
      { value: '0 Energia', label: 'Supremo de Mavuika', note: 'Única personagem que usa Espírito de Luta em vez de Energia' },
    ],
    blocks: [
      {
        h: 'Quanto vale cada partícula elemental?',
        p: [
          'A falha número um em rotações do Abismo Espiral não é falta de Dano Crítico: é **gastar 5 a 8 segundos extras batendo sem buffs porque o Supremo de um suporte não carregou**. Para evitar isso, entenda exatamente quanta Energia Base uma única partícula entrega em uma equipe de 4 personagens (antes de multiplicar pela `% de Recarga de Energia` de cada um):',
        ],
        table: {
          head: ['Tipo de Partícula / Orbe', 'Coletada pelo personagem EM CAMPO', 'Recebida pelos 3 colegas FORA DE CAMPO'],
          rows: [
            ['**Partícula do MESMO Elemento** (ex.: Pyro para Xiangling)', '**`3,0` de Energia** × Recarga%', '**`1,8` de Energia** × Recarga% (`60%` do valor)'],
            ['**Partícula de ELEMENTO DIFERENTE** (ex.: Hydro para Xiangling)', '**`1,0` de Energia** × Recarga%', '**`0,6` de Energia** × Recarga% (`60%` do valor)'],
            ['**Partícula CLARA / Neutra** (Armas de Favonius / inimigos perdendo HP)', '**`2,0` de Energia** × Recarga%', '**`1,2` de Energia** × Recarga% (`60%` do valor)'],
            ['**Orbe Elemental Grande** (Mesmo / Clara / Diferente)', '**`9,0` / `6,0` / `3,0` de Energia** × Recarga%', '**`5,4` / `3,6` / `1,8` de Energia** × Recarga%'],
          ],
          caption: 'Energia Plana (como os ~25 de Energia da Shogun Raiden ou os 18 do Protótipo Âmbar) vai direto para a barra sem ser multiplicada pela Recarga do receptor.',
        },
        callouts: [
          {
            kind: 'tip',
            title: 'A técnica do Funilamento (Funneling) em 1 segundo',
            p: [
              'As partículas levam cerca de `1,2 segundo` voando do inimigo até o seu personagem, e o jogo decide quem estava "em campo" **no exato instante em que a partícula encosta no seu corpo** (e não quando a habilidade foi usada!).',
              'Por isso, ao tocar no `E` de [[Bennett|#/genshin/personagens/bennett]] e trocar imediatamente para [[Xiangling|#/genshin/personagens/xiangling]], ela recebe **`3,0` de Energia base por partícula** em vez de `1,8` — um ganho de **`+67%` de Energia** a cada toque!',
            ],
          },
        ],
      },
      {
        h: 'Armas de Assinatura 5★ vs Série de Favonius vs Armas Gratuitas',
        p: [
          'Em Genshin Impact, uma arma 4★ de suporte ou reação muitas vezes supera armas 5★ caras se ela resolver a Recarga de Energia da equipe inteira:',
        ],
        compare: {
          title: 'Série de Favonius vs Armas de Assinatura em Suportes (Xilonen, Kazuha, Zhongli, Yelan)',
          left: {
            label: 'Série de Favonius (R3–R5)',
            badge: '+6 Energia Clara / 6 s',
            points: [
              'Gera **3 partículas claras** sempre que o portador acerta um golpe crítico em campo.',
              'Reduz o requisito de Recarga de Energia de **todos os 4 personagens da equipe em `15% a 25%`**.',
              'Permite que o seu DPS ou Sub-DPS ([[Furina|#/genshin/personagens/furina]], [[Yelan|#/genshin/personagens/yelan]], [[Xiangling|#/genshin/personagens/xiangling]]) troque 3 a 4 rolls de Recarga por rolls puros de Crítico ou Vida/ATQ.',
            ],
          },
          right: {
            label: 'Armas de Assinatura 5★ de Suporte',
            badge: 'Teto máximo de Buff',
            points: [
              '**Canção da Patrulha do Pico** ([[Xilonen|#/genshin/personagens/xilonen]]) entrega `+25,6%` de Dano Elemental para o time todo.',
              '**Vigília do Chamador de Estrelas** ([[Citlali|#/genshin/personagens/citlali]]) entrega `365 PE` e `+28%` de Dano ao personagem ativo.',
              'Valem muito a pena **desde que a Recarga de Energia da equipe já esteja resolvida** (ou em equipes com [[Mavuika|#/genshin/personagens/mavuika]], cujo Supremo custa 0 de Energia!).',
            ],
          },
          verdict:
            'Se a sua rotação atrasa sequer 2 segundos esperando energia, **Espada/Lança de Favonius** dá mais DPS real por segundo do que qualquer arma de dano; quando a rotação já roda lisa, as assinaturas destravam o teto de speedrun.',
        },
      },
      {
        h: 'As 5 melhores armas 100% gratuitas (Pesca, Forja e Baús)',
        p: [
          'Você nunca precisa atirar no banner de armas para fechar os 36★ do Abismo Espiral. Estas cinco armas gratuitas competem de igual para igual com o gacha:',
        ],
        steps: [
          {
            title: 'A Fisgada (Lança 4★ · Pesca de Inazuma R5)',
            text: '`+45,9% Recarga de Energia`, `+32% Dano do Supremo` e `+12% Taxa Crítica do Supremo`. É a melhor lança 4★ absoluta para [[Xiangling|#/genshin/personagens/xiangling]] e [[Shogun Raiden|#/genshin/personagens/raiden]].',
          },
          {
            title: 'Cruzamento de Fleuve Cendre (Espada 4★ · Pesca de Fontaine R5)',
            text: 'O famoso "cano" de Fontaine: `+45,9% Recarga`, `+32% Recarga extra por 5 s após o E` e `+16% Taxa Crítica na Habilidade Elemental`. Perfeito para [[Furina|#/genshin/personagens/furina]] e [[Xingqiu|#/genshin/personagens/xingqiu]].',
          },
          {
            title: 'Histórias Extraordinárias de Caçadores de Dragões (Catalisador 3★ · R5)',
            text: 'Guarde sempre pelo menos 2 cópias R5 trancadas no inventário! Passa **`+48% de ATQ`** para o próximo personagem que entra em campo — arma de elite em [[Citlali|#/genshin/personagens/citlali]] para buffar [[Mavuika|#/genshin/personagens/mavuika]] ou [[Arlecchino|#/genshin/personagens/arlecchino]].',
          },
          {
            title: 'Borla Branca (Lança 3★ · Baús de Liyue R5)',
            text: '`+23,4% Taxa Crítica` e **`+48% de Dano de Ataque Normal`**. Nas mãos de [[Arlecchino|#/genshin/personagens/arlecchino]] junto a [[Bennett|#/genshin/personagens/bennett]], supera quase todas as lanças 4★ do jogo (cuidado para não derretê-la como EXP: ela só vem em baús de Liyue e do Despenhadeiro!).',
          },
          {
            title: 'Espinho de Ferro e Protótipo Âmbar (Forja 4★)',
            text: '**Espinho de Ferro** (`+165 PE` já no R1) veste [[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]] e [[Kaedehara Kazuha|#/genshin/personagens/kazuha]]; **Protótipo Âmbar** (`+41,3% Vida`, `18 de Energia` e `18% de cura em área` no R5) veste [[Neuvillette|#/genshin/personagens/neuvillette]] e [[Nahida|#/genshin/personagens/nahida]].',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre armas e energia',
        qa: [
          {
            q: 'O efeito da arma de Favonius funciona com o portador fora de campo?',
            a: 'Não! A passiva das armas de **Favonius** (assim como a **Espada do Sacrifício** e o efeito de 4 peças do **Sombra Verde**) **só pode ser ativada enquanto o portador está ativo em campo**. Sempre aguarde o clarão branco das 3 partículas de Favonius saltar do inimigo antes de trocar de personagem (e lembre-se de colocar `35% a 50%` de Taxa Crítica no suporte que usa Favonius).',
          },
          {
            q: 'Por que o ATQ% nos artefatos de Bennett não aumenta o buff do Supremo dele?',
            a: 'O Supremo de [[Bennett|#/genshin/personagens/bennett]] escala exclusivamente com o **ATQ Base** (o número branco na tela de detalhes dos atributos, que é a soma apenas do ATQ natural do personagem no nível 90 + o ATQ Base da Espada equipada). Todo ATQ de Pluma, Relógio de ATQ% ou substats entra no número verde (ATQ Bônus) e é 100% ignorado pelo buff. Por isso [[Bennett|#/genshin/personagens/bennett]] quer apenas a espada de maior ATQ Base (**Falcão `674`**) e artefatos de Recarga de Energia + Vida/Cura.',
          },
        ],
        links: [
          { label: 'Abrir Catálogo de Armas e Artefatos', to: '#/genshin/equipamentos', note: 'Compare status base, passivas e portadores' },
          { label: 'Arquétipos de Equipe e Rotações', to: '#/genshin/guias/montagem-de-equipes', note: 'Como encaixar os tempos de recarga de 4 personagens' },
        ],
      },
    ],
  },
  {
    slug: 'montagem-de-equipes',
    title: 'Montagem de Equipes, Ressonâncias e Janelas de Rotação',
    summary: 'Os 5 grandes arquétipos do meta de Teyvat, a diferença entre Snapshot e Buff Dinâmico e como estruturar uma rotação de 18 a 20 segundos sem tempos mortos.',
    tag: 'Equipes',
    minutes: 9,
    source: '/misc/team-building',
    highlights: [
      { value: '18 – 21 s', label: 'Duração da Rotação', note: 'Alinhada à maior recarga de Supremo do quarteto' },
      { value: 'Snapshot', label: 'Pyronado e Oz', note: 'Congelam ATQ e PE no instante em que são conjurados' },
      { value: 'Dinâmico', label: 'Fanfarra e Yelan A4', note: 'Atualizam em tempo real para todos em campo e fora de campo' },
      { value: '2× Elemento', label: 'Ressonância Elemental', note: 'Pyro (+25% ATQ), Hydro (+25% Vida), Dendro (+100 PE), Geo (+15% Dano)' },
    ],
    blocks: [
      {
        h: 'Os 5 arquétipos dominantes do meta atual',
        p: [
          'Uma equipe de 4 personagens em Genshin Impact nunca deve ter 2 ou 3 carregadores egoístas disputando tempo de campo. As melhores composições do jogo seguem um de cinco arquétipos bem definidos:',
        ],
        table: {
          head: ['Arquétipo', 'Formação de Referência', 'Motor de Dano', 'Ponto Forte Principal'],
          rows: [
            [
              '**1. Fusão / Vaporizar de Frontload**',
              '[[Mavuika|#/genshin/personagens/mavuika]] (ou [[Arlecchino|#/genshin/personagens/arlecchino]]) + [[Citlali|#/genshin/personagens/citlali]] + [[Xilonen|#/genshin/personagens/xilonen]] + [[Bennett|#/genshin/personagens/bennett]]',
              'Fusão Direta `2,0×` + `-56% RES Pyro` + `+40% Dano (Pergaminho)` + `+1.200 ATQ`',
              'O maior teto de dano explosivo do jogo; Mavuika não usa Energia Elemental',
            ],
            [
              '**2. Hypercarry Soberano Hydro**',
              '[[Neuvillette|#/genshin/personagens/neuvillette]] + [[Furina|#/genshin/personagens/furina]] + [[Kaedehara Kazuha|#/genshin/personagens/kazuha]] + [[Xilonen|#/genshin/personagens/xilonen]]',
              '`+75% Fanfarra` + `+80% Dano Hydro` + `-76% RES Hydro` + `1,6× Passiva A1`',
              'Dano contínuo em área de 360°, 40.000+ de Vida e autocura constante',
            ],
            [
              '**3. Superflorescimento (Hyperbloom)**',
              '[[Nahida|#/genshin/personagens/nahida]] + [[Xingqiu|#/genshin/personagens/xingqiu]] + [[Yelan|#/genshin/personagens/yelan]] + [[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]]',
              'Mísseis Dendro (`3,0×` nv. 90 com `1.000 PE` em Kuki) + `-30% RES Dendro` + Duplo Hydro',
              'Altíssimo piso de dano com investimento mínimo de artefatos; destrói chefes',
            ],
            [
              '**4. Sobrecarga de Chevreuse**',
              '[[Arlecchino|#/genshin/personagens/arlecchino]] (ou [[Shogun Raiden|#/genshin/personagens/raiden]]) + [[Fischl|#/genshin/personagens/fischl]] + [[Chevreuse|#/genshin/personagens/chevreuse]] + [[Bennett|#/genshin/personagens/bennett]]',
              '`-40% RES Pyro e Electro` automático + `+65% ATQ` (Chevreuse + Ressonância Pyro)',
              'Não usa Furina, Xilonen, Kazuha nem Citlali, deixando-os livres para a outra metade do Abismo!',
            ],
            [
              '**5. Artilharia de Cristalização Geo**',
              '[[Navia|#/genshin/personagens/navia]] + [[Xilonen|#/genshin/personagens/xilonen]] (ou [[Zhongli|#/genshin/personagens/zhongli]]) + [[Furina|#/genshin/personagens/furina]] (ou [[Xiangling|#/genshin/personagens/xiangling]]) + [[Bennett|#/genshin/personagens/bennett]]',
              'Tiros de Gunbrella com 6 cargas (`200% + 45%`) + Ressonância Geo (`+15% Dano / -20% RES`)',
              'Duas explosões instantâneas por rotação que quebram escudos Geo e derretem janelas curtas',
            ],
          ],
        },
      },
      {
        h: 'Snapshot vs Buff Dinâmico: a ordem de conjuração que muda tudo',
        p: [
          'Ao empilhar buffs de [[Bennett|#/genshin/personagens/bennett]], [[Furina|#/genshin/personagens/furina]], [[Kaedehara Kazuha|#/genshin/personagens/kazuha]] e **Histórias Extraordinárias de Caçadores de Dragões (`+48% ATQ`)**, você precisa saber se a habilidade do seu atacante **faz Snapshot** ou é **Dinâmica**:',
        ],
        compare: {
          title: 'Habilidades com Snapshot vs Habilidades Dinâmicas',
          left: {
            label: 'Fazem Snapshot ("Tiram Foto")',
            badge: 'Pyronado (Xiangling) · Oz (Fischl)',
            points: [
              'No exato instante em que a habilidade é conjurada, ela **grava para sempre o ATQ, Crítico e PE** que o personagem tinha naquele frame.',
              'Se você soltar o **Pyronado** de [[Xiangling|#/genshin/personagens/xiangling]] **antes** de entrar no círculo de [[Bennett|#/genshin/personagens/bennett]], o Pyronado dará dano baixo pelos 14 s inteiros mesmo que você pise no círculo depois!',
              'Inversamente, se você conjurar o Pyronado **dentro** do círculo de [[Bennett|#/genshin/personagens/bennett]], pode sair correndo pelo mapa que os `+1.200 de ATQ` continuam valendo até o 14º segundo.',
            ],
          },
          right: {
            label: 'Escalam Dinamicamente (Tempo Real)',
            badge: 'Furina · Yelan · Xingqiu · Nahida · Raiden',
            points: [
              'Lêem os atributos do personagem **a cada golpe individual** em tempo real.',
              'Bônus que não aparecem na folha de atributos do personagem (como a **Fanfarra de [[Furina|#/genshin/personagens/furina]] (`+75%`)** e o **Dado de [[Yelan|#/genshin/personagens/yelan]] (`até +50%`)**) são **sempre dinâmicos**: mesmo o Pyronado recebe o aumento da Fanfarra em tempo real conforme ela sobe!',
              'Para invocadores dinâmicos (como o Salão de [[Furina|#/genshin/personagens/furina]]), você pode invocar no segundo 0 sem medo: assim que os buffs entrarem depois, o dano sobe imediatamente.',
            ],
          },
          verdict:
            'Ative **habilidades dinâmicas longas primeiro** ([[Furina|#/genshin/personagens/furina]] E/Q, [[Shogun Raiden|#/genshin/personagens/raiden]] E, [[Nahida|#/genshin/personagens/nahida]] E/Q, [[Arlecchino|#/genshin/personagens/arlecchino]] E) e deixe **[[Bennett|#/genshin/personagens/bennett]] Q e Histórias de Dragões por último**, imediatamente antes de [[Xiangling|#/genshin/personagens/xiangling]] ou do seu Hypercarry.',
        },
      },
      {
        h: 'Anatomia de uma rotação limpa em 4 passos',
        steps: [
          {
            title: '1. Plantio de longa duração (20–30 s)',
            text: 'Comece pelas habilidades que duram mais de 20 s ou precisam amadurecer: a Dívida de Sangue de [[Arlecchino|#/genshin/personagens/arlecchino]] (E), o Olho da [[Shogun Raiden|#/genshin/personagens/raiden]] (E), a Semente de [[Nahida|#/genshin/personagens/nahida]] (E), o Escudo de [[Zhongli|#/genshin/personagens/zhongli]] (E) ou o Salão de [[Furina|#/genshin/personagens/furina]] (E + Q).',
          },
          {
            title: '2. Redução de Resistência e Pergaminho (10–20 s)',
            text: 'Entre com [[Xilonen|#/genshin/personagens/xilonen]] (`E + N2 + Q`) e/ou [[Kaedehara Kazuha|#/genshin/personagens/kazuha]] (`E + Imersivo`) para reagir com a aura plantada no passo 1, ativando `-36% / -40% de RES` e `+40% de Dano Elemental`.',
          },
          {
            title: '3. Buffs de janela curta e Aplicação Final (10–12 s)',
            text: 'Ative o círculo de [[Bennett|#/genshin/personagens/bennett]] (`Q + E`, 12 s) e o suporte portador de **Histórias Extraordinárias de Caçadores de Dragões** (como [[Citlali|#/genshin/personagens/citlali]] `E + Q`, 10 s de buff para o próximo a entrar!).',
          },
          {
            title: '4. Janela do DPS Principal (8–12 s)',
            text: 'Entre com o seu carregador ([[Mavuika|#/genshin/personagens/mavuika]], [[Arlecchino|#/genshin/personagens/arlecchino]], [[Neuvillette|#/genshin/personagens/neuvillette]], [[Navia|#/genshin/personagens/navia]]) enquanto todos os buffs e debuffs se sobrepõem simultaneamente.',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre montagem de equipes',
        qa: [
          {
            q: 'Por que a ordem exata da troca antes do DPS importa com Histórias de Caçadores de Dragões (TTDS)?',
            a: 'A passiva do catalisador **Histórias Extraordinárias de Caçadores de Dragões (`+48% de ATQ`)** ativa **automaticamente no primeiro personagem para o qual você trocar** depois da portadora (e entra em recarga de `20 segundos`!). Se [[Citlali|#/genshin/personagens/citlali]] estiver com esse livro e você trocar dela para [[Bennett|#/genshin/personagens/bennett]] em vez de trocar direto para [[Mavuika|#/genshin/personagens/mavuika]] ou [[Arlecchino|#/genshin/personagens/arlecchino]], [[Bennett|#/genshin/personagens/bennett]] roubará os `+48% de ATQ` à toa. Sempre faça `Bennett Q → Citlali E + Q → DPS Pyro`!',
          },
          {
            q: 'Posso usar Xilonen e Kazuha juntos na mesma equipe?',
            a: 'Sim, e é uma das combinações mais fortes do jogo para Hypercarries como [[Neuvillette|#/genshin/personagens/neuvillette]] e [[Arlecchino|#/genshin/personagens/arlecchino]]! Como os bônus de conjuntos diferentes acumulam (`Sombra Verde` em [[Kaedehara Kazuha|#/genshin/personagens/kazuha]] + `Pergaminho` em [[Xilonen|#/genshin/personagens/xilonen]]), ambos entregam juntos **`-76% de Resistência Elemental`** e **`+80% de Bônus de Dano Elemental`**!',
          },
        ],
        links: [
          { label: 'Abrir Simulador de Times e Reações', to: '#/genshin/times', note: 'Monte seu quarteto e cheque Ressonâncias e alertas' },
          { label: 'Estratégias para Abismo Espiral e Teatro Imaginário', to: '#/genshin/guias/abismo-e-teatro', note: 'Como adaptar equipes para o endgame' },
        ],
      },
    ],
  },
  {
    slug: 'abismo-e-teatro',
    title: 'Abismo Espiral (Piso 12) e Teatro Imaginário',
    summary: 'Como manipular a IA dos inimigos para agrupá-los sem Anemo, como quebrar escudos elementais por Unidades de Aura (Gauge) e como planejar seu elenco para o Modo Visionário do Teatro Imaginário.',
    tag: 'Endgame',
    minutes: 8,
    source: '/misc/endgame',
    highlights: [
      { value: '7:00 min', label: 'Meta 3★ no Piso 12', note: 'Máximo de 3 minutos somando Primeira e Segunda Metade' },
      { value: '22 a 26', label: 'Elenco no Visionário', note: 'Personagens nível 70+ dos 3 elementos da temporada no Teatro' },
      { value: 'Unidades (U)', label: 'Quebra de Escudos', note: 'Escudos do Abismo quebram por frequência elemental, não por ATQ bruto' },
      { value: '800 + 800', label: 'Gemas por Ciclo', note: '800 Gemas no Abismo Espiral + até 800 Gemas no Teatro Imaginário' },
    ],
    blocks: [
      {
        h: 'Abismo Espiral (Piso 12): posicionamento, IA e quebra de escudos',
        p: [
          'Conquistar as 36 estrelas do Abismo Espiral exige fechar cada câmara do Piso 12 com pelo menos **7:00 restantes no relógio** (180 segundos para as duas metades somadas). Muitas vezes você ganha 20 a 30 segundos apenas dominando duas mecânicas invisíveis: **manipulação de IA por parede** e **quebra de escudos por Unidades de Aura (U)**.',
        ],
        table: {
          head: ['Escudo Elemental Inimigo', 'Melhor Elemento Quebrador (2,0×)', 'Alternativa Eficiente (1,0×)', 'Melhores Quebradores no Elenco'],
          rows: [
            ['**Escudo Pyro** (Feiticeiro / Lector do Abismo)', '**Hydro (`2,0×`)**', 'Electro / Cryo (`1,0×`)', '[[Xingqiu|#/genshin/personagens/xingqiu]], [[Neuvillette|#/genshin/personagens/neuvillette]], [[Yelan|#/genshin/personagens/yelan]], [[Furina|#/genshin/personagens/furina]]'],
            ['**Escudo Hydro** (Arauto do Abismo)', '**Dendro (`2,0×`)**', 'Cryo (congela!) / Electro (`1,0×`)', '[[Nahida|#/genshin/personagens/nahida]] (E + ataques normais), [[Citlali|#/genshin/personagens/citlali]]'],
            ['**Escudo Electro** (Lector do Trovão)', '**Pyro ou Cryo (`1,0×` sem ICD)** / **Dendro (`1,0×`)**', 'Anemo (Redemoinho em cadeia)', '[[Bennett|#/genshin/personagens/bennett]] (E de 2 s dentro do Q!), [[Xiangling|#/genshin/personagens/xiangling]], [[Nahida|#/genshin/personagens/nahida]]'],
            ['**Escudo Cryo** (Feiticeiro / Batista)', '**Pyro (`2,0×`)**', 'Electro (`1,0×`) / Ataque Contundente (Espadão/Geo)', '[[Bennett|#/genshin/personagens/bennett]], [[Xiangling|#/genshin/personagens/xiangling]], [[Mavuika|#/genshin/personagens/mavuika]], [[Arlecchino|#/genshin/personagens/arlecchino]]'],
            ['**Escudo Geo / Rochoso** (Legado / Golem)', '**Ataques Contundentes (Geo + Espadão + Sobrecarga)**', 'Ataques Imersivos', '[[Zhongli|#/genshin/personagens/zhongli]] (Segurar E!), [[Navia|#/genshin/personagens/navia]], [[Xilonen|#/genshin/personagens/xilonen]], [[Chevreuse|#/genshin/personagens/chevreuse]]'],
          ],
          caption: 'Dano numérico quase não afeta escudos de Lectors e Arautos do Abismo: o que drena a barra é a quantidade de Unidades Elementais (1U/2U) aplicadas sem ICD!',
        },
        callouts: [
          {
            kind: 'tip',
            title: 'Como agrupar arqueiros e inimigos distantes sem personagem Anemo',
            p: [
              'Inimigos corpo a corpo sempre correm até você, enquanto atiradores ficam parados onde nasceram. Se você correr para o meio da sala, os inimigos se espalham em círculo.',
              'Em vez disso, **corra imediatamente para trás do arqueiro mais distante (encostando na parede da borda da arena)**: os inimigos corpo a corpo correrão em linha reta até você e pararão exatamente em cima do arqueiro, agrupando a sala inteira de graça!',
            ],
          },
        ],
      },
      {
        h: 'Teatro Imaginário: investimento vertical vs horizontal',
        p: [
          'Enquanto o Abismo Espiral testa o teto vertical de **2 equipes fixas (8 personagens)**, o **Teatro Imaginário** restringe a temporada a **3 Elementos específicos** e cada personagem possui apenas **2 pontos de Vigor** (só pode participar de 2 batalhas!).',
        ],
        compare: {
          title: 'Abismo Espiral (Piso 12) vs Teatro Imaginário (Modo Visionário · 10 Atos)',
          left: {
            label: 'Abismo Espiral (Piso 12)',
            badge: '8 Personagens · Teto Vertical',
            points: [
              'Exige **2 quartetos completos e sinérgicos** sem limite de vigor entre as 3 câmaras.',
              'Você pode repetir suas 8 melhores builds em todas as salas.',
              'Premia hiper-investimento em armas, talentos nv. 10 e artefatos de 35+ CV nos seus 2 DPS principais.',
            ],
          },
          right: {
            label: 'Teatro Imaginário (10 Atos)',
            badge: '22 a 26 Personagens Nv. 70+',
            points: [
              'Exige de **22 a 26 personagens no Nível 70+** dentro dos 3 Elementos permitidos na temporada (mais os Convidados Especiais).',
              'Todo participante recebe o bônus de temporada e as **Bênçãos Brilhantes** (que causam ondas de choque e buffs massivos ao desencadear reações dos 3 elementos!).',
              'Você pode pegar emprestado **1 personagem C6 ou hiper-investido da sua lista de amigos** para carregar os chefes dos Atos 8 e 10!',
            ],
          },
          verdict:
            'Depois de fechar suas 2 equipes principais do Abismo no nível 90, suba seus suportes e aplicadores 4★ reservas até o **Nível 70/70** com armas e conjuntos básicos (Favonius, Pergaminho, Ritual Real, Sombra Verde) para garantir sempre o Modo Visionário do Teatro.',
        },
      },
      {
        h: 'As 4 regras de ouro para vencer os 10 Atos do Teatro Imaginário',
        steps: [
          {
            title: '1. Economize seus melhores Hypercarries para os Atos de Chefe (3, 6, 8 e 10)',
            text: 'Cada personagem só tem **2 usos de Vigor**. Nunca gaste os 2 usos de [[Mavuika|#/genshin/personagens/mavuika]], [[Neuvillette|#/genshin/personagens/neuvillette]], [[Arlecchino|#/genshin/personagens/arlecchino]] ou do personagem emprestado do amigo nos Atos 1, 2, 4 ou 5! Use o elenco inicial obrigatório nas salas comuns e guarde os titulares para os chefes.',
          },
          {
            title: '2. Compre Eventos de Companheiro nos Atos 1 a 5',
            text: 'Nos primeiros atos, priorize cartas de **Recrutamento de Companheiro** para tirar seus melhores DPS e suportes da reserva antes dos chefes dos Atos 6, 8 e 10.',
          },
          {
            title: '3. Suba as Bênçãos Brilhantes para o nível 2+',
            text: 'A partir do meio da corrida, investir Flores Fantásticas nas **Bênçãos Brilhantes** das reações que você mais usa adiciona explosões automáticas e buffs de status que permitem até personagens nível 70 vencerem salas com Estrela.',
          },
          {
            title: '4. No Ato 4 (Defesa de Monolito), escolha a formação com congelamento, provocação ou alcance',
            text: 'No Ato 4 você não precisa matar rápido: basta impedir que os inimigos destruam o monolito até o tempo acabar. Escolha a carta de batalha com apenas 1 ou 2 inimigos grandes de elite (muito mais fáceis de distrair do que 15 arqueiros espalhados).',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre o endgame',
        qa: [
          {
            q: 'Posso trocar de equipe para pegar 3★ em uma câmara específica do Piso 12 do Abismo?',
            a: 'Sim! O Abismo Espiral **salva o maior número de estrelas que você já conquistou em cada câmara separadamente**. Se a sua equipe é ótima para a Câmara 1 e 2, mas sofre contra um escudo específico na Câmara 3, você pode pegar 3★ nas Câmaras 1 e 2, sair, montar uma equipe feita só para destruir a Câmara 3 e passar devagar pelas Câmaras 1 e 2 só para chegar na 3 com todos os Supremos cheios!',
          },
          {
            q: 'As estrelas (Flores) do Teatro Imaginário são obrigatórias para ganhar as 800 Gemas?',
            a: 'Na última atualização do Teatro Imaginário, tanto concluir os Atos quanto conquistar as Estrelas (Estelas) concedem recompensas de Gemas e Elixir Santificador! Porém, você pode **Voltar a Performance (Rewind)** para o ponto de verificação do chefe anterior a qualquer momento se perceber que ficou sem um elemento necessário para o Ato 8 ou 10.',
          },
        ],
        links: [
          { label: 'Economia de Resina, Pity e Resplendor Capturado', to: '#/genshin/guias/resina-e-destinos', note: 'Como planejar suas Gemas e o farm da conta' },
          { label: 'Explorar Fichas dos 18 Personagens', to: '#/genshin/personagens', note: 'Builds, armas e rotações para cada chefe' },
        ],
      },
    ],
  },
  {
    slug: 'resina-e-destinos',
    title: 'Economia de Resina, Sistema de Pity e Resplendor Capturado',
    summary: 'Como funcionam o Soft Pity (74), o Resplendor Capturado (55/45 e garantia após 50/50 perdidos), o Banner de Armas com apenas 1 Ponto de Destino e a ordem matemática ideal para gastar sua Resina.',
    tag: 'Conta e Gacha',
    minutes: 8,
    source: '/misc/wish-and-resin',
    highlights: [
      { value: '74 → 90', label: 'Soft e Hard Pity', note: 'A chance de 5★ sobe ~6% por tiro a partir do desejo 74 (média 77–80)' },
      { value: '55% / 45%', label: 'Resplendor Capturado', note: 'Nova taxa efetiva no 50/50 e garantia após derrotas seguidas' },
      { value: '1 Ponto', label: 'Caminho Divino (Armas)', note: 'Banner de Armas agora garante a arma escolhida com apenas 1 Ponto!' },
      { value: '200 / 200', label: 'Teto de Resina Original', note: 'Regenera 180 por dia (1 a cada 8 min); acumula até 5 Condensadas' },
    ],
    blocks: [
      {
        h: 'Regras de Pity e o sistema de Resplendor Capturado',
        p: [
          'Em Genshin Impact, o histórico de pity (**Oração de Evento de Personagem**) é **100% compartilhado entre os dois banners de personagens limitados simultâneos** e **nunca reseta quando a versão muda**.',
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
              '`75%` de ser uma das 2 armas em destaque; o **Caminho Divino agora exige apenas `1 Ponto de Destino`** (teto real caiu de 240 para ~130–140 tiros!)',
            ],
            [
              '**Oração Crônica / Mochileiro**',
              '`0,6%`',
              'Desejo `74`',
              '`90` desejos',
              'Nunca gaste Gemas Essenciais no Banner Padrão (Mochileiro): use apenas os Destinos Familiares azuis ganhos gratuitamente!',
            ],
          ],
          caption: 'Atenção: os Pontos de Destino do Caminho Divino (Banner de Armas) NÃO passam para o próximo banner quando o cronômetro acaba — só atire em armas se tiver ~130 tiros guardados!',
        },
        compare: {
          title: 'Constelação C1/C2 vs Arma de Assinatura vs Novo Personagem',
          left: {
            label: 'Novo Suporte / Sub-DPS de Meta',
            badge: 'Maior valor para a conta',
            points: [
              'Garantir [[Furina|#/genshin/personagens/furina]], [[Xilonen|#/genshin/personagens/xilonen]], [[Citlali|#/genshin/personagens/citlali]], [[Nahida|#/genshin/personagens/nahida]] ou [[Kaedehara Kazuha|#/genshin/personagens/kazuha]] destrava dezenas de equipes novas e facilita o Teatro Imaginário.',
              'O pity de personagem (`55/45` + garantia) passa integralmente para o próximo banner caso você não consiga a tempo.',
            ],
          },
          right: {
            label: 'Arma de Assinatura 5★ ou Constelação (C1/C2)',
            badge: 'Investimento Vertical',
            points: [
              'Com a redução do Caminho Divino para **apenas 1 Ponto de Destino**, armas de DPS como **Rito do Fluxo Eterno** ([[Neuvillette|#/genshin/personagens/neuvillette]]) e **Mil Sóis Ardentes** ([[Mavuika|#/genshin/personagens/mavuika]]) ficaram muito mais acessíveis (`+25% a +30%` de dano).',
              'Porém, para personagens cuja C1 traz conforto mecânico enorme (como a resistência a interrupção de [[Neuvillette|#/genshin/personagens/neuvillette]] C1 ou [[Arlecchino|#/genshin/personagens/arlecchino]] C1, ou a C2 de [[Nahida|#/genshin/personagens/nahida]] e [[Furina|#/genshin/personagens/furina]]), a constelação ainda costuma empatar ou vencer a arma.',
            ],
          },
          verdict:
            'Priorize primeiro fechar os **suportes universais em C0**; depois, escolha entre a **C1/C2 ou a Arma de Assinatura** do seu Hypercarry favorito (e só entre no banner de armas se tiver ~130 Destinos Entrelaçados para não desperdiçar o Ponto de Destino!).',
        },
      },
      {
        h: 'Ordem matemática de gasto de Resina (O que garante retorno 100% vs RNG)',
        p: [
          'Sua conta regenera **180 de Resina Original a cada 24 horas** (com teto de armazenamento de **200**, suficiente para logar apenas 1 vez por dia sem perder nada!). Antes de passar semanas na loteria de artefatos, siga sempre a escada de retorno garantido:',
        ],
        steps: [
          {
            title: '1. Arma principal até o Nível 90/90 (Retorno 100% garantido e barato)',
            text: 'Levar a arma do seu DPS/Suporte ao nível 90 custa pouca Resina e aumenta permanentemente todo o ATQ Base ou substat do personagem.',
          },
          {
            title: '2. Nível do Personagem: 90/90 para Reações, Vida e DEF · 80/90 para ATQ',
            text: 'Personagens que escalam com **Reações Transformativas/Catalisadoras** ([[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]], [[Nahida|#/genshin/personagens/nahida]], [[Kaedehara Kazuha|#/genshin/personagens/kazuha]], [[Fischl|#/genshin/personagens/fischl]], [[Citlali|#/genshin/personagens/citlali]]), **Vida Máxima** ([[Neuvillette|#/genshin/personagens/neuvillette]], [[Furina|#/genshin/personagens/furina]], [[Yelan|#/genshin/personagens/yelan]], [[Zhongli|#/genshin/personagens/zhongli]], [[Chevreuse|#/genshin/personagens/chevreuse]]) ou **DEF** ([[Xilonen|#/genshin/personagens/xilonen]]) ganham muito subindo até o **Nível 90/90**. Carregadores puros de ATQ ganham o maior salto ao fazer a **6ª Ascensão (`80/90`)**.',
          },
          {
            title: '3. Talentos relevantes para o Nível 8 → 9 ou 10 (Coroa)',
            text: 'Suba apenas os talentos que o personagem realmente usa! Ex.: [[Furina|#/genshin/personagens/furina]] (`E` e `Q`, deixe o Ataque Normal no nv. 1), [[Neuvillette|#/genshin/personagens/neuvillette]] (`Ataque Normal` nv. 10 primeiro!), [[Xilonen|#/genshin/personagens/xilonen]] (`E` nv. 10 para `-36% RES`!), [[Bennett|#/genshin/personagens/bennett]] e [[Xiangling|#/genshin/personagens/xiangling]] (`Q` nv. 9–10, Normal nv. 1). Já [[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]] em Superflorescimento causa 100% do dano das sementes mesmo com talentos `1/8/1`!',
          },
          {
            title: '4. Artefatos 5★: primeiro o Conjunto + Atributo Principal, depois os Substats',
            text: 'Feche primeiro o conjunto de 4 peças correto com os atributos principais certos (ex.: `Sombra Verde` com PE, `Pergaminho` em [[Xilonen|#/genshin/personagens/xilonen]], `Flor do Paraíso / Sonhos` com 3× PE em [[Kuki Shinobu|#/genshin/personagens/kuki-shinobu]]) antes de caçar perfeição de substats no seu Hypercarry.',
          },
        ],
      },
      {
        h: 'Dúvidas frequentes sobre Resina e Oração',
        qa: [
          {
            q: 'Como funciona exatamente o Resplendor Capturado (Capturing Radiance)?',
            a: 'Sempre que você tira um personagem 5★ no banner limitado e **não** está no garantido (ou seja, está disputando o 50/50), existe uma chance de disparar a animação especial rosada/dourada do **Resplendor Capturado**, que converte uma derrota em vitória para o personagem limitado! Na prática, a chance consolidada a longo prazo subiu de `50/50` para **`55/45`**, e o sistema possui um contador oculto que **impede que você perca vários 50/50 consecutivos** (após perder 2 ou 3 vezes seguidas no 50/50, o Resplendor Capturado é garantido!).',
          },
          {
            q: 'O que devo comprar todo mês na Loja da Paimon (Barganhas da Paimon)?',
            a: 'Com **Poeira Estelar**, compre sempre os **5 Destinos Entrelaçados + 5 Destinos Familiares** na virada de todo mês (`750 Poeiras`). Com **Brilho Estelar**, guarde para emergências de Destinos Entrelaçados ou para comprar as constelações-chave na rotação mensal da loja: **[[Bennett|#/genshin/personagens/bennett]] C1** (maio e novembro), **[[Xiangling|#/genshin/personagens/xiangling]] C4** (janeiro e julho), **[[Xingqiu|#/genshin/personagens/xingqiu]] C2/C6** (março e setembro) e **[[Fischl|#/genshin/personagens/fischl]] C6** (janeiro e julho).',
          },
        ],
        links: [
          { label: 'Voltar para a Visão Geral de Genshin Impact', to: '#/genshin', note: 'Resumo dos 7 elementos, personagens e atalhos' },
          { label: 'Planejar Equipe e Reações', to: '#/genshin/times', note: 'Monte seu time com os personagens da sua conta' },
        ],
      },
    ],
  },
]

export const GUIDE_BY_SLUG: Record<string, GiGuide> = Object.fromEntries(GUIDES.map((g) => [g.slug, g]))
