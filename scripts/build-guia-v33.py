#!/usr/bin/env python3
"""Guia de times e discos da versão 3.3 (colado pelo usuário em 14/11/2026, citando Prydwen, Mobalytics, Icy Veins e Timesaver).
Transcrição em dados: sets 4p/2p (1º e 2º), mains dos espaços 4/5/6 (1ª e 2ª opção) e os times com colegas (até 3 por agente).
Uso: python3 scripts/build-guia-v33.py   (grava src/games/zzz/data/guiaV33.json)"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = {  # nome do guia -> chave do set
    'Shadow Harmony': 'ShadowHarmony', 'Hormone Punk': 'HormonePunk', 'Astral Voice': 'AstralVoice', 'Thunder Metal': 'ThunderMetal',
    'Puffer Electro': 'PufferElectro', 'Woodpecker Electro': 'WoodpeckerElectro', 'Branch & Blade Song': 'BranchBladeSong',
    "Dawn's Bloom": 'DawnsBloom', 'Polar Metal': 'PolarMetal', 'Swing Jazz': 'SwingJazz', 'Moonlight Lullaby': 'MoonlightLullaby',
    'The Sky Ablaze': 'TheSkyAblaze', 'White Water Ballad': 'WhiteWaterBallad', 'Chaotic Metal': 'ChaoticMetal', 'Fanged Metal': 'FangedMetal',
    "Phaethon's Melody": 'PhaethonsMelody', 'Shining Aria': 'ShiningAria', 'Freedom Blues': 'FreedomBlues', 'Chaos Jazz': 'ChaosJazz',
    'Feathered Fate': 'FeatheredFate', 'Notes From the Chained': 'NotesFromTheChained', 'Wuthering Salon': 'WutheringSalon',
    'King of the Summit': 'KingOfTheSummit', 'Shockstar Disco': 'ShockstarDisco', 'Yunkui Tales': 'YunkuiTales', 'Inferno Metal': 'InfernoMetal',
    'Proto Punk': 'ProtoPunk', 'Bunny in Wonderland': 'BunnyInWonderland', 'Thorned Rose': 'ThornedRose', 'Soul Rock': 'SoulRock',
}
st = lambda n: S[n]
# agente: ([(4p, [2p...]), ...], {slot: [mains]}, [[colega, colega], ...])
D = {
 'Soldier0Anby': ([('Shadow Harmony', ['Hormone Punk', 'Astral Voice'])], {4: ['crit_', 'crit_dmg_'], 5: ['electric_dmg_', 'atk_'], 6: ['atk_']}, [['OrphieMagus', 'Trigger'], ['Seed', 'Trigger'], ['Pulchra', 'Nicole']]),
 'Anton': ([('Thunder Metal', ['Hormone Punk']), ('Puffer Electro', ['Hormone Punk'])], {4: ['crit_', 'crit_dmg_'], 5: ['electric_dmg_'], 6: ['atk_']}, [['Dialyn', 'AstraYao'], ['Cissia', 'AstraYao'], ['Grace', 'AstraYao']]),
 'Billy': ([('Woodpecker Electro', ['Hormone Punk', 'Astral Voice']), ('Shadow Harmony', ['Branch & Blade Song'])], {4: ['crit_', 'crit_dmg_'], 5: ['pen_', 'atk_'], 6: ['atk_']}, [['Dialyn', 'Sunna'], ['Norma', 'Sunna'], ['Norma', 'Nicole']]),
 'Cissia': ([('Astral Voice', ['Branch & Blade Song']), ("Dawn's Bloom", ['Branch & Blade Song'])], {4: ['crit_', 'crit_dmg_'], 5: ['electric_dmg_', 'atk_'], 6: ['enerRegen_']}, [['Seed', 'AstraYao'], ['Seed', 'Sunna'], ['Seed', 'Nicole']]),
 'Corin': ([('Puffer Electro', ['Branch & Blade Song']), ('Hormone Punk', ['Branch & Blade Song'])], {4: ['crit_'], 5: ['pen_', 'atk_', 'physical_dmg_'], 6: ['atk_']}, [['Dialyn', 'AstraYao'], ['Roxy', 'Sunna'], ['Seed', 'AstraYao']]),
 'Ellen': ([('Puffer Electro', ['Polar Metal']), ('Woodpecker Electro', ['Polar Metal'])], {4: ['crit_dmg_'], 5: ['pen_', 'ice_dmg_'], 6: ['atk_']}, [['Dialyn', 'AstraYao'], ['Lighter', 'AstraYao'], ['Lycaon', 'Soukaku']]),
 'Evelyn': ([('Hormone Punk', []), ('Puffer Electro', []), ('Astral Voice', [])], {4: ['atk_', 'crit_dmg_'], 5: ['pen_', 'fire_dmg_'], 6: ['atk_']}, [['Lighter', 'AstraYao'], ['Dialyn', 'AstraYao'], ['Koleda', 'Lucy']]),
 'Harumasa': ([('Thunder Metal', ['Branch & Blade Song']), ('Shadow Harmony', ['Woodpecker Electro'])], {4: ['atk_', 'crit_dmg_', 'crit_'], 5: ['atk_', 'electric_dmg_'], 6: ['atk_']}, [['Dialyn', 'Rina'], ['Qingyi', 'AstraYao'], ['Seed', 'Trigger']]),
 'Hugo': ([('Hormone Punk', ['Woodpecker Electro']), ('Puffer Electro', ['Woodpecker Electro'])], {4: ['crit_dmg_', 'crit_'], 5: ['ice_dmg_', 'atk_', 'pen_'], 6: ['atk_']}, [['Dialyn', 'Lighter'], ['Lighter', 'Lycaon'], ['Dialyn', 'Lycaon']]),
 'Nekomata': ([('Woodpecker Electro', ['Puffer Electro']), ('Puffer Electro', ['Woodpecker Electro'])], {4: ['crit_', 'crit_dmg_', 'atk_'], 5: ['pen_', 'atk_'], 6: ['atk_']}, [['Dialyn', 'Sunna'], ['Norma', 'Sunna'], ['Seed', 'AstraYao']]),
 'OrphieMagus': ([('Shadow Harmony', ['Swing Jazz', 'Moonlight Lullaby']), ('Astral Voice', ['Swing Jazz', 'Moonlight Lullaby'])], {4: ['crit_dmg_', 'crit_'], 5: ['fire_dmg_', 'atk_'], 6: ['enerRegen_', 'atk_']}, [['Soldier0Anby', 'Trigger'], ['Seed', 'Trigger'], ['Lighter', 'Norma']]),
 'Pyrois': ([('The Sky Ablaze', ['Puffer Electro']), ('Puffer Electro', ['Branch & Blade Song'])], {4: ['crit_', 'crit_dmg_'], 5: ['pen_', 'ether_dmg_'], 6: ['atk_']}, [['Dialyn', 'Sunna'], ['Norma', 'Sunna'], ['Roxy', 'AstraYao']]),
 'Seed': ([("Dawn's Bloom", ['Branch & Blade Song']), ('Woodpecker Electro', ['Woodpecker Electro', 'Branch & Blade Song'])], {4: ['crit_dmg_', 'crit_'], 5: ['pen_', 'atk_', 'electric_dmg_'], 6: ['atk_']}, [['Cissia', 'AstraYao'], ['OrphieMagus', 'Trigger'], ['Soldier0Anby', 'Trigger']]),
 'Severian': ([("Dawn's Bloom", ['Puffer Electro']), ('Woodpecker Electro', []), ('Puffer Electro', [])], {4: ['crit_'], 5: ['pen_', 'wind_dmg_', 'atk_'], 6: ['atk_']}, [['Norma', 'Sunna'], ['Roxy', 'Sunna'], ['Dialyn', 'Sunna']]),
 'Sigrid': ([('Hormone Punk', ['Branch & Blade Song']), ('Puffer Electro', []), ("Dawn's Bloom", [])], {4: ['crit_dmg_', 'atk_'], 5: ['pen_'], 6: ['atk_']}, [['Norma', 'Sunna'], ['Dialyn', 'Sunna'], ['Roxy', 'AstraYao']]),
 'Soldier11': ([('Puffer Electro', ['Puffer Electro']), ('Woodpecker Electro', []), ("Dawn's Bloom", [])], {4: ['crit_', 'atk_', 'crit_dmg_'], 5: ['pen_', 'atk_'], 6: ['atk_']}, [['Dialyn', 'OrphieMagus'], ['Norma', 'AstraYao'], ['Lighter', 'AstraYao']]),
 'YeShunguang': ([('White Water Ballad', ['Puffer Electro']), ('White Water Ballad', ['Branch & Blade Song', 'Astral Voice'])], {4: ['crit_dmg_', 'atk_'], 5: ['pen_', 'physical_dmg_'], 6: ['atk_']}, [['Dialyn', 'Zhao'], ['Dialyn', 'AstraYao'], ['Seed', 'Zhao']]),
 'ZhuYuan': ([('Chaotic Metal', ['Woodpecker Electro']), ('Puffer Electro', ['Branch & Blade Song'])], {4: ['crit_dmg_', 'crit_'], 5: ['atk_', 'ether_dmg_', 'pen_'], 6: ['atk_']}, [['Dialyn', 'Sunna'], ['Norma', 'Sunna'], ['Trigger', 'Nicole']]),
 'Alice': ([('Fanged Metal', ["Phaethon's Melody"]), ('Hormone Punk', ["Phaethon's Melody"])], {4: ['anomProf', 'atk_'], 5: ['pen_', 'physical_dmg_'], 6: ['anomMas_']}, [['Remielle', 'Velina'], ['NangongYu', 'Yuzuha'], ['Jane', 'Yuzuha']]),
 'Aria': ([("Phaethon's Melody", ['Shining Aria']), ('Shining Aria', ['Freedom Blues', 'Chaos Jazz'])], {4: ['anomProf'], 5: ['ether_dmg_', 'atk_', 'pen_'], 6: ['anomMas_']}, [['Remielle', 'Velina'], ['NangongYu', 'Sunna'], ['Velina', 'Yuzuha']]),
 'Burnice': ([('Freedom Blues', ['Swing Jazz', 'Moonlight Lullaby']), ('Chaos Jazz', [])], {4: ['anomProf'], 5: ['pen_', 'fire_dmg_'], 6: ['anomMas_']}, [['Remielle', 'Velina'], ['Velina', 'Yuzuha'], ['Miyabi', 'Yuzuha']]),
 'Grace': ([('Thunder Metal', ['Puffer Electro', "Phaethon's Melody"]), ('Chaos Jazz', ["Phaethon's Melody"])], {4: ['anomProf', 'atk_'], 5: ['pen_', 'electric_dmg_', 'atk_'], 6: ['anomMas_']}, [['Remielle', 'Velina'], ['Velina', 'Yuzuha'], ['Remielle', 'Burnice']]),
 'Jane': ([('Fanged Metal', ['Puffer Electro', "Phaethon's Melody"])], {4: ['anomProf'], 5: ['pen_', 'physical_dmg_'], 6: ['anomMas_']}, [['Remielle', 'Velina'], ['Velina', 'Yuzuha'], ['Alice', 'Yuzuha']]),
 'Miyabi': ([('Branch & Blade Song', ['Polar Metal']), ('Woodpecker Electro', ['Polar Metal'])], {4: ['crit_', 'atk_'], 5: ['ice_dmg_', 'atk_'], 6: ['atk_']}, [['NangongYu', 'Yuzuha'], ['Remielle', 'Velina'], ['Yuzuha', 'Soukaku']]),
 'Phoenix': ([('Freedom Blues', ["Phaethon's Melody"]), ('Chaos Jazz', ["Phaethon's Melody"]), ('Feathered Fate', ["Phaethon's Melody"])], {4: ['anomProf'], 5: ['fire_dmg_', 'pen_'], 6: ['anomMas_']}, [['Remielle', 'Velina'], ['Velina', 'Yuzuha'], ['NangongYu', 'Yuzuha']]),
 'Piper': ([('Fanged Metal', ["Phaethon's Melody", 'Puffer Electro'])], {4: ['anomProf'], 5: ['pen_', 'atk_', 'physical_dmg_'], 6: ['anomMas_']}, [['Remielle', 'Velina'], ['Velina', 'Yuzuha'], ['Vivian', 'Yuzuha']]),
 'Promeia': ([('Notes From the Chained', ["Phaethon's Melody", 'Freedom Blues'])], {4: ['anomProf'], 5: ['ice_dmg_', 'atk_', 'pen_'], 6: ['anomMas_']}, [['Remielle', 'Velina'], ['Vivian', 'Yuzuha'], ['NangongYu', 'Yuzuha']]),
 'Remielle': ([('Feathered Fate', ['Astral Voice', 'Hormone Punk', 'Freedom Blues', 'Chaos Jazz'])], {4: ['anomProf'], 5: ['atk_'], 6: ['atk_']}, [['Phoenix', 'Velina'], ['Burnice', 'Velina'], ['Promeia', 'Vivian']]),
 'Velina': ([('Wuthering Salon', ['Moonlight Lullaby', 'Swing Jazz'])], {4: ['anomProf'], 5: ['pen_', 'wind_dmg_'], 6: ['enerRegen_']}, [['Remielle', 'Phoenix'], ['Remielle', 'Burnice'], ['Yuzuha', 'Phoenix']]),
 'Vivian': ([("Phaethon's Melody", ['Chaotic Metal', 'Freedom Blues', 'Chaos Jazz'])], {4: ['anomProf'], 5: ['ether_dmg_', 'pen_', 'atk_'], 6: ['anomMas_']}, [['Miyabi', 'Yuzuha'], ['Remielle', 'Phoenix'], ['Promeia', 'Yuzuha']]),
 'Yanagi': ([('Chaos Jazz', ['Puffer Electro']), ('Feathered Fate', ['Puffer Electro']), ('Freedom Blues', ['Puffer Electro'])], {4: ['anomProf'], 5: ['pen_', 'electric_dmg_'], 6: ['anomMas_', 'atk_']}, [['Miyabi', 'Yuzuha'], ['Remielle', 'Velina'], ['NangongYu', 'Yuzuha']]),
 'Anby': ([('King of the Summit', ['Shockstar Disco']), ('Astral Voice', ['King of the Summit'])], {4: ['crit_', 'crit_dmg_'], 5: ['electric_dmg_', 'atk_'], 6: ['impact_']}, [['Harumasa', 'Rina'], ['ZhuYuan', 'Nicole'], ['Nekomata', 'Nicole']]),
 'Dialyn': ([('King of the Summit', ['Woodpecker Electro', 'Swing Jazz'])], {4: ['crit_'], 5: ['atk_', 'physical_dmg_', 'pen_'], 6: ['enerRegen_']}, [['YeShunguang', 'Sunna'], ['YeShunguang', 'Zhao'], ['Evelyn', 'Sunna']]),
 'JuFufu': ([('King of the Summit', ['Shockstar Disco']), ('Swing Jazz', ['King of the Summit'])], {4: ['crit_', 'atk_'], 5: ['atk_'], 6: ['impact_', 'atk_']}, [['Yixuan', 'Lucia'], ['Evelyn', 'AstraYao'], ['Soldier0Anby', 'OrphieMagus']]),
 'Koleda': ([('King of the Summit', ['Shockstar Disco']), ('Astral Voice', ['King of the Summit', 'Shockstar Disco'])], {4: ['crit_', 'crit_dmg_'], 5: ['fire_dmg_', 'atk_'], 6: ['impact_']}, [['Claret', 'Rina'], ['Yixuan', 'Lucia'], ['Evelyn', 'AstraYao']]),
 'Lighter': ([('King of the Summit', ['Shockstar Disco']), ('Astral Voice', ['King of the Summit', 'Shockstar Disco'])], {4: ['crit_', 'crit_dmg_'], 5: ['atk_', 'fire_dmg_', 'pen_'], 6: ['impact_']}, [['Ellen', 'AstraYao'], ['Sigrid', 'AstraYao'], ['Hugo', 'Lycaon']]),
 'Lycaon': ([('King of the Summit', ['Shockstar Disco']), ('Astral Voice', ['King of the Summit', 'Shockstar Disco'])], {4: ['crit_', 'crit_dmg_'], 5: ['ice_dmg_', 'atk_'], 6: ['impact_']}, [['Claret', 'Rina'], ['Yidhari', 'Lucia'], ['Miyabi', 'Soukaku']]),
 'NangongYu': ([("Phaethon's Melody", ['Shining Aria']), ('Freedom Blues', ["Phaethon's Melody"])], {4: ['anomProf'], 5: ['ether_dmg_', 'atk_', 'pen_'], 6: ['anomMas_']}, [['Miyabi', 'Yuzuha'], ['Aria', 'Sunna'], ['Promeia', 'Yuzuha']]),
 'Norma': ([('King of the Summit', ['Woodpecker Electro']), ('Astral Voice', [])], {4: ['crit_'], 5: ['fire_dmg_', 'pen_'], 6: ['enerRegen_', 'impact_']}, [['Claret', 'Rina'], ['Sigrid', 'Sunna'], ['Hugo', 'Lighter']]),
 'Pulchra': ([('King of the Summit', ['Shockstar Disco']), ('Astral Voice', [])], {4: ['crit_', 'crit_dmg_'], 5: ['atk_', 'physical_dmg_'], 6: ['impact_']}, [['Soldier0Anby', 'Trigger'], ['Yixuan', 'Lucia'], ['Nekomata', 'Sunna']]),
 'Qingyi': ([('King of the Summit', ['Shockstar Disco']), ('Astral Voice', [])], {4: ['crit_', 'crit_dmg_'], 5: ['electric_dmg_', 'atk_'], 6: ['impact_']}, [['Claret', 'Rina'], ['Harumasa', 'AstraYao'], ['ZhuYuan', 'Nicole']]),
 'Roxy': ([('King of the Summit', ['Moonlight Lullaby', 'Swing Jazz']), ('Astral Voice', [])], {4: ['crit_'], 5: ['pen_', 'wind_dmg_', 'atk_'], 6: ['enerRegen_']}, [['Claret', 'Rina'], ['Sigrid', 'Sunna'], ['Yixuan', 'Lucia']]),
 'Trigger': ([('King of the Summit', ['Shockstar Disco']), ('Astral Voice', [])], {4: ['crit_'], 5: ['electric_dmg_', 'atk_'], 6: ['impact_']}, [['Claret', 'Rina'], ['Soldier0Anby', 'OrphieMagus'], ['Cissia', 'Seed']]),
 'AstraYao': ([('Astral Voice', ['Hormone Punk']), ('Moonlight Lullaby', ['Hormone Punk'])], {4: ['atk_'], 5: ['atk_'], 6: ['enerRegen_', 'atk_']}, [['Evelyn', 'Lighter'], ['YeShunguang', 'Dialyn'], ['Miyabi', 'Nicole']]),
 'Lucia': ([('Moonlight Lullaby', ['Yunkui Tales'])], {4: ['hp_'], 5: ['hp_'], 6: ['hp_']}, [['Yixuan', 'Dialyn'], ['Yidhari', 'Lycaon'], ['Yixuan', 'JuFufu']]),
 'Lucy': ([('Moonlight Lullaby', ['Astral Voice', 'Hormone Punk']), ('Astral Voice', [])], {4: ['atk_', 'crit_'], 5: ['atk_'], 6: ['enerRegen_', 'atk_']}, [['Burnice', 'Piper'], ['Evelyn', 'Lighter'], ['Soldier11', 'Koleda']]),
 'Nicole': ([('Moonlight Lullaby', ['Astral Voice', 'Hormone Punk']), ('Astral Voice', [])], {4: ['atk_', 'anomProf'], 5: ['ether_dmg_', 'atk_'], 6: ['enerRegen_', 'atk_']}, [['Miyabi', 'AstraYao'], ['Pyrois', 'Roxy'], ['Claret', 'Trigger']]),
 'Rina': ([('Moonlight Lullaby', ['Puffer Electro'])], {4: ['atk_', 'anomProf', 'crit_'], 5: ['pen_'], 6: ['enerRegen_']}, [['Claret', 'Roxy'], ['Sigrid', 'Norma'], ['Yanagi', 'Harumasa']]),
 'Soukaku': ([('Freedom Blues', ['Astral Voice', 'Hormone Punk']), ('Moonlight Lullaby', [])], {4: ['atk_', 'crit_'], 5: ['atk_', 'ice_dmg_'], 6: ['enerRegen_', 'atk_']}, [['Miyabi', 'Yuzuha'], ['Miyabi', 'Lycaon'], ['Ellen', 'Lycaon']]),
 'Sunna': ([('Moonlight Lullaby', ['Swing Jazz', 'Astral Voice', 'Hormone Punk'])], {4: ['atk_'], 5: ['atk_'], 6: ['enerRegen_']}, [['YeShunguang', 'Zhao'], ['Sigrid', 'Norma'], ['Aria', 'NangongYu']]),
 'Yuzuha': ([('Moonlight Lullaby', ['Astral Voice', 'Hormone Punk']), ('Astral Voice', [])], {4: ['atk_', 'anomProf'], 5: ['atk_', 'pen_'], 6: ['anomMas_', 'atk_']}, [['Miyabi', 'Soukaku'], ['Alice', 'Vivian'], ['Velina', 'Piper']]),
 'Banyue': ([('Yunkui Tales', ['Woodpecker Electro', 'Branch & Blade Song'])], {4: ['crit_dmg_', 'crit_'], 5: ['fire_dmg_', 'hp_'], 6: ['hp_']}, [['Dialyn', 'Lucia'], ['JuFufu', 'Lucia'], ['Dialyn', 'PanYinhu']]),
 'StarlightBilly': ([('Yunkui Tales', ['Woodpecker Electro', 'Branch & Blade Song'])], {4: ['crit_', 'crit_dmg_', 'hp_'], 5: ['physical_dmg_', 'hp_'], 6: ['hp_']}, [['Dialyn', 'Lucia'], ['JuFufu', 'Lucia'], ['Dialyn', 'PanYinhu']]),
 'Manato': ([('Yunkui Tales', ['Woodpecker Electro', 'Branch & Blade Song'])], {4: ['crit_', 'crit_dmg_'], 5: ['fire_dmg_', 'hp_'], 6: ['hp_']}, [['Dialyn', 'Lucia'], ['Norma', 'Lucia'], ['JuFufu', 'PanYinhu']]),
 'Yidhari': ([('Yunkui Tales', ['Woodpecker Electro', 'Branch & Blade Song'])], {4: ['crit_', 'crit_dmg_'], 5: ['ice_dmg_', 'hp_'], 6: ['hp_']}, [['Dialyn', 'Lucia'], ['Lycaon', 'Lucia'], ['JuFufu', 'PanYinhu']]),
 'Yixuan': ([('Yunkui Tales', ['Woodpecker Electro', 'Branch & Blade Song'])], {4: ['crit_dmg_', 'crit_'], 5: ['ether_dmg_', 'hp_'], 6: ['hp_']}, [['Dialyn', 'Lucia'], ['JuFufu', 'Lucia'], ['JuFufu', 'PanYinhu']]),
 'Ben': ([('Inferno Metal', ['Woodpecker Electro', 'Branch & Blade Song']), ('Woodpecker Electro', []), ('Puffer Electro', [])], {4: ['crit_', 'crit_dmg_'], 5: ['fire_dmg_', 'pen_'], 6: ['atk_']}, [['OrphieMagus', 'Norma'], ['Claret', 'Koleda']]),
 'Caesar': ([('Astral Voice', ['Shockstar Disco']), ('Proto Punk', ['Shockstar Disco'])], {4: ['crit_', 'anomProf'], 5: ['physical_dmg_', 'atk_', 'pen_'], 6: ['impact_']}, [['YeShunguang', 'Zhao'], ['Yixuan', 'Lucia'], ['Claret', 'Rina']]),
 'PanYinhu': ([('Astral Voice', ['Hormone Punk']), ('Proto Punk', []), ('Swing Jazz', [])], {4: ['crit_', 'crit_dmg_', 'atk_'], 5: ['physical_dmg_', 'atk_'], 6: ['atk_']}, [['Yixuan', 'Lucia'], ['StarlightBilly', 'Dialyn'], ['Banyue', 'Dialyn']]),
 'Seth': ([('Astral Voice', ['Swing Jazz']), ('Swing Jazz', []), ('Proto Punk', []), ('Freedom Blues', [])], {4: ['atk_', 'anomProf'], 5: ['atk_', 'electric_dmg_'], 6: ['enerRegen_', 'anomMas_']}, [['Cissia', 'AstraYao'], ['Jane', 'Remielle'], ['NangongYu', 'Sunna']]),
 'Zhao': ([('Bunny in Wonderland', ['Yunkui Tales']), ('Astral Voice', ['Yunkui Tales']), ('Proto Punk', ['Yunkui Tales']), ('Swing Jazz', ['Yunkui Tales'])], {4: ['hp_'], 5: ['hp_'], 6: ['enerRegen_', 'hp_']}, [['YeShunguang', 'Sunna'], ['YeShunguang', 'Dialyn'], ['Seed', 'YeShunguang']]),
 'Claret': ([('Thorned Rose', ['Puffer Electro', 'Woodpecker Electro', 'Soul Rock', 'Branch & Blade Song'])], {4: ['crit_'], 5: ['pen_'], 6: ['def_']}, [['Roxy', 'Rina'], ['Norma', 'Rina'], ['Roxy', 'Norma']]),
}
assert len(D) == 62, len(D)
out = {}
for k, (sets, mains, teams) in D.items():
    four, two = [], []
    for f, ts in sets:
        if st(f) not in four: four.append(st(f))
        for t in ts:
            if st(t) not in two: two.append(st(t))
    out[k] = {'four': four, 'two': two, 'mains': {str(s): m for s, m in mains.items()}, 'teams': teams}
json.dump({'meta': {'source': 'guia colado pelo usuário, versão 3.3 (14/11/2026), citando Prydwen, Mobalytics, Icy Veins e Timesaver'}, 'agents': out},
          open(os.path.join(ROOT, 'src/games/zzz/data/guiaV33.json'), 'w'), indent=1, ensure_ascii=False)
print(len(out), 'agentes')
