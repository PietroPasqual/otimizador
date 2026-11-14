#!/usr/bin/env python3
"""Custo de EX e Daze dos agentes que o ZSim não cobre, fornecidos pelo dono do projeto em 14/11/2026 (Wiki do ZZZ, Prydwen, zzz-build,
Honey Hunter World, laqoos, HoYoLAB). Valores em % do nível 12 (aqui divididos por 100 para ficarem na mesma unidade do ZSim).
Uso: python3 scripts/build-energy-extra.py   (grava src/games/zzz/data/energyExtra.json)

`resource` diz com o que o EX é pago: energy (padrão), adrenaline (Ruptura), sharpness (Armorer). Só `energy` entra no limite de energia.
`basic`, `dodge` e `assist` (energia devolvida pelos golpes) ficaram indisponíveis na maioria (o Honey Hunter World encerrou): o modelo usa
a média da especialidade. `dazeAssist` = Defensive Assist leve + Follow-Up, a mesma definição dos dados do ZSim."""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N = None
# key: (exCost, resource, dazeBasic, dazeEx, dazeDodge, dazeAssist, flags, nota)
D = {
 'OrphieMagus': (30, 'energy', 520.9, 421.7, 335.9, 878.3, ['continuous_drain_special_resource', 'auto_offfield_ex'], 'Watch Your Step e Crimson Vortex (fora de campo com 60+) custam 30; o laser Heat Charge drena Bottled Heat.'),
 'Lucia': (60, 'energy', 797.3, 663.0, 325.3, 832.0, ['special_resource_dream_points'], 'Dream Points (100 ativa o estado Dream).'),
 'Yidhari': (60, 'adrenaline', 476.7, 1052.7, 305.9, 921.2, ['adrenaline_not_energy', 'hp_drain'], 'Rupture: o EX gasta 60 de Adrenalina, não de energia; M1 reduz o custo em 10.'),
 'Manato': (80, 'adrenaline', 361.6, 993.3, 320.1, 778.3, ['adrenaline_not_energy', 'continuous_drain_special_resource'], 'Rupture: 80 de Adrenalina; Molten Edge drena 3,3/s.'),
 'Dialyn': (25, 'energy', 337.3, 354.8, 346.5, 899.3, ['special_resource_positive_reviews', 'conditional_0_cost'], 'Rock/Scissors/Paper custam 25 cada (combo = 75); Get Lost! custa 0 e gera 2,881. basic 4,801 (Happy to Be of Service).'),
 'Banyue': (20, 'adrenaline', 508.0, 371.9, 319.5, N, ['adrenaline_not_energy', 'conditional_0_cost'], 'Rupture: 20 de Adrenalina (40 nos EX Wrath; 0 em Visage of Wrath). Assist sem Daze do Defensive Assist.'),
 'YeShunguang': (60, 'energy', 373.2, 510.6, 176.8, 510.0, ['special_resource_qingming_sword_force'], 'EX normal custa 60; em Enlightened Mind consome Qingming Sword Force.'),
 'Zhao': (80, 'energy', 958.7, 1215.9, 429.0, 992.0, ['special_resource_frostbite_points'], 'Frostflow Tundra custa 80 e gera 20 Frostbite Points.'),
 'Sunna': (70, 'energy', 766.6, 921.8, 413.9, 1189.5, ['special_resource_claw_sharpeners'], 'Bubblegum Barrage custa 70; passiva dá +15 de energia ao entrar (CD 180 s).'),
 'Aria': (40, 'energy', 527.4, 605.1, 316.5, 881.8, ['special_resource_fandom_power'], 'Fall Into Delusion (40) encadeia Instantly Hooked (40): combo = 80.'),
 'NangongYu': (40, 'energy', 505.1, 622.2, 385.4, 1007.1, ['special_resource_downbeats', 'conditional_0_cost'], 'O EX custa 0 depois que um aliado atordoa o inimigo (CD 15 s).'),
 'Cissia': (65, 'energy', 609.8, 528.0, 355.4, 988.5, ['optional_hold_drain', 'self_energy_refund', 'special_resource_venom'], 'Venomous Bite custa 65 e devolve 5; segurar gasta até +60.'),
 'Claret': (60, 'sharpness', 477.9, 388.3, 295.2, 881.9, ['sharpness_not_energy'], 'Armorer: usa Sharpness (1,5/s passivo, +60 ao entrar), não energia.'),
 'StarlightBilly': (60, 'adrenaline', 464.4, 1193.6, 146.8, 713.7, ['adrenaline_not_energy', 'special_resource_determination'], 'Rupture: 60 de Adrenalina; Cool Wheelie encadeia a 0.'),
 'Pyrois': (40, 'energy', 378.9, 651.4, 262.3, 774.0, ['special_resource_solar_prominence'], 'Solar Prominence (máx. 60; +30 ao entrar, +0,5/s).'),
 'Roxy': (25, 'energy', 718.5, 754.6, 421.3, 1096.3, ['continuous_drain', 'special_resource_wind_energy'], 'Exige 25 para ativar; no Whirlwind drena 30 de energia por segundo (até 240 em 8 s). O dreno não entra no modelo.'),
 'Sigrid': (60, 'energy', 494.5, 544.1, 259.2, 938.6, ['conditional_ex_cost'], 'Scattered Jade e Shattered Jade custam 60 (tabela de Skill Scaling da Wiki; o 50 do Prydwen é do texto corrido, confirmado em 14/11/2026).'),
 'Remielle': (60, 'energy', 326.3, 425.2, 247.5, 825.0, ['special_resource_floating_radiance', 'continuous_drain_special_resource'], 'Energia de básico 7,622 (0,698+1,088+1,578+4,258).'),
 'Promeia': (40, 'energy', 788.5, 183.2, N, N, ['conditional_0_cost', 'special_resource_corrosive_chill'], 'Glacial Death e Shrouded in Shadow custam 40; Merciless Judgment custa 0.'),
 'Norma': (40, 'energy', 246.7, 216.5, 344.7, 907.3, ['optional_hold_drain', 'special_resource_preheated_chamber'], 'Segurar o EX: 40 + 20 de energia por segundo por até 2 s (máx. 80).'),
 'Velina': (45, 'energy', 457.2, 773.7, N, N, ['conditional_0_cost', 'special_resource_windbloom'], 'Purifying Rise (45) + Triple Deathblow (45) = 90 no combo duplo; Eye of the Storm custa 0.'),
 'Phoenix': (40, 'energy', N, 468.1, 328.2, 878.3, ['conditional_0_cost', 'hp_drain', 'special_resource_pyre'], 'Dazzling Flare e Falling Sun custam 40 cada; Blazing Slash custa 0. Daze do básico só no Nv.1.'),
 'Severian': (40, 'energy', 443.4, 554.1, 316.5, 775.2, ['optional_hold_drain', 'special_resource_flow'], 'Segurar o EX gasta até +40 de energia (Wind Blade).'),
 'Pulchra': (60, 'energy', 357.8, 318.4, 268.5, 398.4, ['evasive_assist_no_daze', 'offfield_aftershock'], 'Rending Claw - Flashstep custa 60 (55 na M4). dazeAssist só o Follow-Up (Evasive Assist não dá Daze na entrada); os Aftershocks fora de campo dão 44,4% por golpe + 52,4% no final (fora do modelo).'),
}
# a energia dos golpes que o dono do projeto informou (as outras ficaram indisponíveis)
BASIC = {'Dialyn': 4.801, 'Remielle': 7.622}
out = {}
for k, (cost, res, db, de, dd, da, flags, note) in D.items():
    e = {'exCost': cost, 'resource': res, 'flags': flags, 'note': note}
    for name, v in (('dazeBasic', db), ('dazeEx', de), ('dazeDodge', dd), ('dazeAssist', da)):
        if v is not None:
            e[name] = round(v / 100, 4)
    if k in BASIC:
        e['basic'] = BASIC[k]
    out[k] = e
assert len(out) == 24, len(out)
json.dump({'meta': {'source': 'dados do dono do projeto, 14/11/2026 (Wiki do ZZZ, Prydwen, zzz-build, Honey Hunter World)', 'missing': [], 'seed': 'Seed já está no ZSim e confere (custo 10, básico 8,711, Daze); Sigrid: Shattered Jade custa 60 (tabela de Skill Scaling da Wiki; o 50 do Prydwen é do texto corrido); bateria de 2 energia/s ao Vanguard ainda fora do modelo'}, 'agents': out},
          open(os.path.join(ROOT, 'src/games/zzz/data/energyExtra.json'), 'w'), indent=1, ensure_ascii=False)
print(len(out), 'agentes')
