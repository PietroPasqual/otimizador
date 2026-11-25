# Avisos de terceiros

## Zenless Optimizer / Genshin Optimizer (frzyc/genshin-optimizer)

Os números de agentes, W-Engines, discos e efeitos de set em `src/games/zzz/data/` e `src/games/zzz/*.ts`
foram extraídos ou transcritos de https://github.com/frzyc/genshin-optimizer (pasta `libs/zzz`), sob a licença abaixo.
O commit usado está em `src/games/zzz/data/meta.json` (dados base) e em `src/games/zzz/data/kits.json` (kits de agentes e
W-Engines, extraídos das fichas em `libs/zzz/formula/src/data` por `scripts/extract-zzz-kits.py`).

```
MIT License

Copyright (c) 2020-present, frzyc

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Fribbels HSR Optimizer (fribbels/hsr-optimizer)

Nenhum código foi copiado. A arquitetura (filtros antes da busca, top-K com piso que sobe, pré-cálculo por golpe,
condicionais de time) foi estudada em https://github.com/fribbels/hsr-optimizer (MIT, Copyright (c) 2024 Fribbels).

## Imagens (Enka.Network)

As imagens em `public/zzz/` (menos `public/zzz/site/`, abaixo) e as cores e W-Engines de assinatura em `src/games/zzz/data/assets.json` vêm dos dados
públicos do Enka.Network (https://github.com/EnkaNetwork/API-docs, pasta `store/zzz`) e das imagens servidas em
https://enka.network/ui/zzz/, baixadas e convertidas para WebP por `scripts/fetch-zzz-images.py`. As fotos de perfil do Inter-Knot (`public/zzz/pfps/`)
vêm da mesma fonte (`store/zzz/pfps.json`); quatro ids da tabela não têm imagem no servidor e ficam sem foto.
As imagens são arte do jogo, da HoYoverse. A tabela de crescimento dos agentes (`growth.json`) e os IDs do jogo usados
para ler perfis também vêm desses dados. A busca por UID usa a API pública do Enka.Network
(https://github.com/EnkaNetwork/API-docs/blob/master/docs/zzz/api.md), com User-Agent próprio e cache pelo `ttl`.

## Imagens de Zenless Zone Zero (site oficial)

Os ornamentos em `public/zzz/site/` (a animação "NOW LOADING · BANGBOO N.E.T.", os Bangboos das páginas de erro e o
"Z" do logo) vêm do site oficial do jogo (https://zenless.hoyoverse.com), baixados e convertidos para WebP por
`scripts/fetch-zzz-site-images.py`. São arte da HoYoverse.

## Fundos de Genshin Impact e Honkai: Star Rail (sites oficiais)

As paisagens das nações em `public/genshin/ui/nations/` (da página de Personagens de https://genshin.hoyoverse.com) e
o céu estrelado e a nebulosa em `public/starrail/ui/starfield.webp` e `public/starrail/ui/nebula.webp` (de
https://hsr.hoyoverse.com) vêm dos sites oficiais dos jogos, baixados e convertidos para WebP por
`scripts/fetch-hoyo-site-backgrounds.py`. São arte da HoYoverse / COGNOSPHERE.

## Arte dos banners da página inicial

`public/home/banner-*.webp` são recortes (da cabeça à cintura) feitos por `scripts/build-home-banners.py` a partir das
artes originais em alta resolução: Miyabi (Zenless Zone Zero, retrato servido pelo Enka.Network, arte da HoYoverse),
Cinderella (Silver Palace, site oficial do jogo, arte da Elementa) e Perlica (Arknights: Endfield, splash art do Endfield
Talos Wiki em https://endfield.wiki.gg, arte da GRYPHLINE / Hypergryph).

## Zenless Zone Zero

Zenless Zone Zero, seus nomes e sua arte são da HoYoverse. Este é um projeto de fã, sem afiliação.

## Silver Palace Meta (silverpalacemeta.com)

As fichas de personagem, a tier list e os guias de Silver Palace em `src/games/silverpalace/` são resumo e tradução
nossos dos dados reunidos pelo Silver Palace Meta (https://www.silverpalacemeta.com/guides e
https://www.silverpalacemeta.com/characters), sobre a build do beta fechado "Dichotomy". Nenhum texto foi copiado
literalmente, e nenhuma imagem vem desse site. Cada página leva o link da fonte.

## Imagens de Silver Palace (site oficial)

Os avatares e as artes de corpo inteiro em `public/silverpalace/` vêm do site oficial do jogo
(https://silverpalace.elementagames.com), baixados e convertidos para WebP por `scripts/fetch-silverpalace-images.py`. O mesmo script baixa, do mesmo site,
os ornamentos em `public/silverpalace/ui/` (brasão dos corvos, flores, selo da pomba, moldura dourada e cartela).
São arte do jogo, da Elementa.

## Silver Palace

Silver Palace, seus nomes e sua arte são da Elementa. Este é um projeto de fã, sem afiliação.

## Endfield Hub (endfieldhub.org)

As fichas de operador, as builds, os times e os atributos de Arknights: Endfield em `src/games/endfield/` são resumo e
tradução nossos dos dados reunidos pelo Endfield Hub (https://endfieldhub.org/tools/operator-builds e
https://endfieldhub.org/database/operators). Nenhum texto foi copiado literalmente, e nenhuma imagem vem desse site.
Cada ficha leva o link da página do operador no Endfield Hub.

## Imagens de Arknights: Endfield (site oficial e Endfield Talos Wiki)

Os retratos dos operadores e os ícones de elemento e de classe em `public/endfield/` vêm do site oficial do jogo
(https://endfield.gryphline.com/en-us/operator). Os ícones e fichas de armas (`public/endfield/weapons/`), tipos de
arma (`public/endfield/weapon-types/`), peças de equipamento T4 (`public/endfield/gear/`), recursos/itens da fábrica AIC
(`public/endfield/aic/`) e sprites 3D das máquinas/instalações AIC (`public/endfield/facilities/`) catalogados em
`src/games/endfield/equipment.ts` e `src/games/endfield/factoryAreas.ts` foram conferidos na Endfield Talos Wiki
(https://endfield.wiki.gg) e convertidos para WebP. As plantas de preview de blueprints em `public/endfield/blueprints/`
são diagramas compostos sobre esses mesmos ícones oficiais de itens e instalações AIC da Endfield Talos Wiki. São arte
do jogo, da GRYPHLINE / Hypergryph.

O mesmo script baixa, da página inicial do site oficial, as paisagens de Talos-II e o emblema do jogo em
`public/endfield/ui/`, também arte da GRYPHLINE / Hypergryph.

Os retratos grandes da ficha e da visão geral (`public/endfield/splash/`) são recortes das splash arts dos operadores
na Endfield Talos Wiki (arquivos `<Nome>_Splash_Art.png`), no mesmo enquadramento do retrato oficial (a posição
está em `scripts/data/endfield-splash-frames.json`, achada por `scripts/match-endfield-splash.py`). As cartas da
tiragem da página inicial usam o personagem recortado dessas mesmas splash arts, sem o fundo
(`public/endfield/cutout/`, feito por `scripts/build-endfield-cutouts.py` com o modelo isnet-anime do rembg).

## Arknights: Endfield

Arknights: Endfield, seus nomes e sua arte são da GRYPHLINE e da Hypergryph. Este é um projeto de fã, sem afiliação.

## Fontes (Archivo, Barlow Condensed e Bodoni Moda)

As fontes em `src/fonts/` são a Archivo (Omnibus-Type), a Barlow Condensed (Jeremy Tribby) e a Bodoni Moda (Owen Earl), nos
recortes servidos pelo Google Fonts (https://fonts.google.com/specimen/Archivo,
https://fonts.google.com/specimen/Barlow+Condensed e https://fonts.google.com/specimen/Bodoni+Moda), sob a
SIL Open Font License 1.1 (https://openfontlicense.org). Ficam no próprio site para a primeira tela não depender de
servidores externos.

