# Otimizador ZZZ

Otimizador de builds para **Zenless Zone Zero**, inspirado no [Fribbels HSR Optimizer](https://github.com/fribbels/hsr-optimizer).
Encontra a combinação de Drive Discs que dá mais dano para um agente, sozinho ou dentro de um time em que os outros
membros já têm build definida.

O núcleo de busca é genérico (slots, sets de 2 e 4 peças, stats), e o ZZZ é o primeiro "pacote de jogo".
Genshin e Star Rail podem entrar como novos pacotes sem mexer no solver.

## O que já faz

- **Importa discos** no formato ZOOD (export do [Zenless Optimizer](https://frzyc.github.io/zenless-optimizer/), que tem
  scanner por screenshot). Também gera um inventário de exemplo para testar.
- **Agente + W-Engine** no nível 60 com núcleo F, a partir dos dados do jogo (62 agentes, 103 W-Engines, 30 sets).
- **Modo solo ou com time.** Com time, cada teammate usa os discos equipados nele no inventário (ou stats digitados), e os
  buffs entram na conta: efeitos de 4 peças de time (Swing Jazz, Astral Voice, Moonlight Lullaby, King of the Summit…)
  e kits de suportes pré-configurados (Astra Yao, Nicole, Lucia, Yuzuha, Rina, Soukaku, Caesar, Lycaon, Qingyi, Trigger),
  calculados a partir dos stats deles. Os discos dos teammates ficam fora da busca.
- **Combo como alvo**: soma de golpes (dano direto, Sheer, anomalia, desordem), com tipo de dano, atributo e escala.
- **Efeitos de set** com condições ajustáveis (stacks, toggles) e efeitos que dependem de stat
  (Branch & Blade Song com Maestria ≥ 115, Thorned Rose por DEF inicial, King of the Summit por Taxa Crít.).
- **Filtros**: set 4p + opções de 2p, main stats por slot, mínimos de stat final, nível e raridade.
- **Busca exata** com resultados ranqueados, comparação com a build equipada atual e detalhamento de stats e dano.

## Como a busca funciona

1. **Filtros antes da busca** (main stat, set, nível, discos reservados aos teammates).
2. **Só os stats que importam**: cada disco vira um vetor apenas com os stats que afetam o combo e as restrições.
3. **Ordenação e dominância**: discos ordenados por valor marginal; um disco com pelo menos *K* outros do mesmo slot
   e set melhores em tudo sai da busca (exato para o top-*K*).
4. **Decomposição por set**: cada combinação "4p X + 2p Y" (e "4p X sem 2p") vira uma busca separada, só com os discos
   que podem participar dela e com o bônus de set exato. Elas rodam da mais promissora para a menos, e as que não
   alcançam o top atual são descartadas inteiras.
5. **Branch-and-bound em profundidade** com dois limites superiores:
   - caixa: o dano no canto máximo dos slots restantes;
   - log-linear: o log do dano é limitado por uma função linear (tangentes, envelope de McCormick no termo de
     crítico e corda no multiplicador de DEF), e o máximo dessa função se decompõe por slot.
     Os testes conferem que esse limite nunca fica abaixo do dano real.
6. **Workers em paralelo** com um piso compartilhado: cada tarefa nova já recebe o pior resultado do top-*K* atual.

As fórmulas batem com os testes numéricos do Zenless Optimizer (dano padrão e de anomalia, com e sem atordoamento) e o
solver é comparado com força bruta nos testes.

Benchmark de um núcleo (`npm run bench`, 1200 discos S +15, top 20):

| Cenário | Combinações | Tempo |
| --- | --- | --- |
| Ellen, 4p Woodpecker, main stats filtradas | 1,3 × 10¹² | ~1 s |
| Ellen, qualquer set, main stats filtradas | 1,3 × 10¹² | ~3,5 s |
| Miyabi (anomalia), qualquer set | 2,1 × 10¹² | ~0,7 s |

Limitação atual: builds sem nenhum set de 4 peças (2+2+2) não entram no modo "testar todos".

## Rodando

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # fórmulas, solver vs. força bruta, limite log-linear
npm run build      # gera dist/
npm run bench      # benchmark com inventário sintético (DISCS=1200 npm run bench)
```

### Deploy

- **Cloudflare Pages**: conecte o repositório em *Workers & Pages → Create → Pages → Connect to Git*,
  com o preset **Vite** (build `npm run build`, saída `dist`). A versão do Node vem de `.node-version`.
  Cada push na `main` publica; outros branches ganham URL de preview.
- O workflow `.github/workflows/ci.yml` roda testes e build a cada push e PR.

### Atualizando os dados do jogo

Os dados vêm do repositório [frzyc/genshin-optimizer](https://github.com/frzyc/genshin-optimizer) (MIT).

```bash
git clone --depth 1 https://github.com/frzyc/genshin-optimizer ../genshin-optimizer
npm run data:zzz -- ../genshin-optimizer
```

Efeitos de 4 peças e kits de suporte são transcritos à mão em `src/games/zzz/sets.ts` e `src/games/zzz/kits.ts`.

## Estrutura

```
src/
  core/            solver genérico (tipos, branch-and-bound, poda, workers)
  games/registry   liga o id do jogo ao compilador do avaliador (usado pelos workers)
  games/zzz/       dados, fórmulas, sets, kits, time, import ZOOD
  app/             monta a otimização a partir do estado da tela
  state/           estado persistido (Zustand + localStorage)
  ui/              componentes
```

## Próximos passos

- Kits dos agentes otimizados (passivas e mindscapes) e passivas de W-Engine como presets, como o Fribbels faz.
- Mais suportes pré-configurados e import direto do showcase da Enka.
- Codegen do avaliador (JS ou WGSL) para acelerar inventários muito grandes.
- Pacote de Genshin (5 slots, reações) e de Star Rail usando o mesmo núcleo.

## Créditos

Dados e fórmulas de referência: Zenless Optimizer (frzyc, MIT). Arquitetura estudada: Fribbels HSR Optimizer (MIT).
Veja `THIRD_PARTY_NOTICES.md`. Projeto de fã, sem relação com a HoYoverse.
