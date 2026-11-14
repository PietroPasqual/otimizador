#!/usr/bin/env python3
"""Lê as abas de build e time do Zenlesslab (https://zenlesslab.com/character/<agente>-build/) e grava
src/games/zzz/data/zenlesslabBuilds.json: sets 4p/2p, mains dos discos 4/5/6, prioridade de substats, times e Bangboo.

Uso: python3 scripts/extract-zenlesslab-builds.py [pasta-de-cache]
A pasta de cache guarda o HTML baixado (padrão: scripts/data/zenlesslab). Páginas sem seção de discos (stubs) saem só com o time."""
import html, json, os, re, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'src/games/zzz/data/zenlesslabBuilds.json')
CACHE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'scripts/data/zenlesslab')
BASE = 'https://zenlesslab.com'

# slug do site -> chave do agente no projeto
SLUGS = {
    'anby': 'Anby', 'anton': 'Anton', 'ben': 'Ben', 'billy': 'Billy', 'burnice': 'Burnice', 'caesar': 'Caesar',
    'corin': 'Corin', 'ellen': 'Ellen', 'grace': 'Grace', 'jane-doe': 'Jane', 'koleda': 'Koleda', 'lucy': 'Lucy',
    'lycaon': 'Lycaon', 'nekomata': 'Nekomata', 'nicole': 'Nicole', 'piper': 'Piper', 'qingyi': 'Qingyi',
    'rina': 'Rina', 'seth': 'Seth', 'soldier-11': 'Soldier11', 'soukaku': 'Soukaku', 'yanagi': 'Yanagi',
    'zhu-yuan': 'ZhuYuan',
}
NAME_TO_KEY = {'Soldier 11': 'Soldier11', 'Jane Doe': 'Jane', 'Zhu Yuan': 'ZhuYuan'}
SETS = {
    'Woodpecker Electro': 'WoodpeckerElectro', 'Puffer Electro': 'PufferElectro', 'Shockstar Disco': 'ShockstarDisco',
    'Freedom Blues': 'FreedomBlues', 'Hormone Punk': 'HormonePunk', 'Soul Rock': 'SoulRock', 'Swing Jazz': 'SwingJazz',
    'Chaos Jazz': 'ChaosJazz', 'Proto Punk': 'ProtoPunk', 'Inferno Metal': 'InfernoMetal', 'Chaotic Metal': 'ChaoticMetal',
    'Thunder Metal': 'ThunderMetal', 'Polar Metal': 'PolarMetal', 'Fanged Metal': 'FangedMetal',
}
# nome do stat no site -> chave do motor (slot decide DEF%/ATK%/Dano do atributo)
STAT = {
    'crit rate': 'crit_', 'crit dmg': 'crit_dmg_', 'atk%': 'atk_', 'atk': 'atk', 'pen ratio': 'pen_', 'pen': 'pen',
    'anomaly proficiency': 'anomProf', 'anomaly mastery': 'anomMas_', 'impact': 'impact_', 'energy regen': 'enerRegen_',
    'def%': 'def_', 'def': 'def', 'hp%': 'hp_', 'hp': 'hp',
}
ATTR = {'physical': 'physical_dmg_', 'fire': 'fire_dmg_', 'ice': 'ice_dmg_', 'electric': 'electric_dmg_', 'ether': 'ether_dmg_'}


def fetch(slug):
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, slug + '.html')
    if not os.path.exists(path):
        req = urllib.request.Request(f'{BASE}/character/{slug}-build/', headers={'User-Agent': 'zzz-optimizer-data-script'})
        with urllib.request.urlopen(req, timeout=60) as r:
            open(path, 'wb').write(r.read())
    return open(path, encoding='utf-8').read()


def lines(raw):
    t = re.sub(r'<(script|style)[^>]*>.*?</\1>', '', raw, flags=re.S)
    t = re.sub(r'<img[^>]*alt="([^"]*)"[^>]*>', r'\n[\1]\n', t)
    t = re.sub(r'<[^>]+>', '\n', t)
    return [l.strip() for l in html.unescape(t).split('\n') if l.strip()]


def stat_key(name, slot):
    n = re.sub(r'\s+', ' ', name.strip().lower())
    if n.endswith(' dmg') and n.split()[0] in ATTR:
        return ATTR[n.split()[0]]
    return STAT.get(n)


SUB_ALIAS = {'anomal proficiency': 'anomProf', 'anomaly proficiency': 'anomProf', 'ap': 'anomProf',
             'anomal mastery': 'anomMas_', 'anomaly mastery': 'anomMas_'}


def sub_key(x):
    n = re.sub(r'\s+', ' ', re.sub(r'\(.*?\)', '', x).strip().lower())
    return SUB_ALIAS.get(n) or STAT.get(n)


def parse_discs(L):
    s = next((i for i, l in enumerate(L) if re.search(r'Best Dis[ck] Drives and Stats Priority', l)), None)
    if s is None:
        return []
    e = next((i for i in range(s, len(L)) if re.search(r'Best Dis[ck] Drives Explanation', L[i])), len(L))
    blk = L[s:e]
    opts, pending, cur = [], [], None
    i = 0
    while i < len(blk):
        l = blk[i]
        m = re.match(r'Option \d+\s*-\s*(.+)', l)
        if m:
            cur = {'label': m.group(1).strip(), 'four': [], 'two': [], 'mains': {}, 'subs': []}
            opts.append(cur)
            pending.append(cur)
        elif l in ('4 pcs', '2 pcs'):
            name = next((blk[j] for j in range(i - 1, 0, -1) if blk[j] != '[]'), '')
            key = SETS.get(name)
            if cur is None:
                cur = {'label': 'Geral', 'four': [], 'two': [], 'mains': {}, 'subs': []}
                opts.append(cur)
                pending.append(cur)
            if not key:
                print('  set desconhecido:', name)
            elif key not in cur['four' if l == '4 pcs' else 'two']:
                cur['four' if l == '4 pcs' else 'two'].append(key)
        elif re.match(r'Slot\s+(IV|V|VI)$', l) and i + 1 < len(blk):
            slot = {'IV': '4', 'V': '5', 'VI': '6'}[l.split()[-1]]
            keys = [stat_key(x, slot) for x in blk[i + 1].split('/')]
            if not all(keys):
                print('  main desconhecida:', blk[i + 1])
            for o in pending:
                o['mains'][slot] = [k for k in keys if k]
        elif l.startswith('Sub Stats') and i + 1 < len(blk):
            subs = [sub_key(x) for x in re.split(r'\s*[>=]\s*', blk[i + 1]) if re.sub(r'\(.*?\)', '', x).strip()]
            if not all(subs):
                print('  substat desconhecido:', blk[i + 1])
            for o in pending:
                o['subs'] = [x for x in subs if x]
            pending = []  # as próximas opções começam um bloco novo de mains/substats
        i += 1
    return [o for o in opts if o['four'] or o['two']]


ROLES = {'Anomaly', 'Stun', 'Burst', 'Support', 'Survive', 'Attack', 'Defense', 'Rupture'}


def parse_teams(L):
    out = []
    for i, l in enumerate(L):
        m = re.match(r'.+ Best Team\s*[–-]\s*(.+)', l)
        if not m:
            continue
        members, bangboo, j = [], [], i + 1
        while j < len(L) and L[j] != 'Bangboo' and not re.match(r'.+ Best Team\s*[–-]', L[j]) and j < i + 40:
            mm = re.match(r'(.+) Build$', L[j])
            if mm and j + 1 < len(L) and L[j + 1] in ROLES:
                nm = mm.group(1).strip()
                members.append({'agent': NAME_TO_KEY.get(nm, nm.replace(' ', '')), 'role': L[j + 1]})
                j += 1
            elif members and L[j] not in ROLES and L[j] != '[]' and not L[j].startswith('For more'):
                bangboo.append(L[j].strip('[]'))
            j += 1
        if members and L[j:j + 1] == ['Bangboo']:  # só times completos (as páginas resumidas não têm a seção)
            out.append({'label': m.group(1).strip(), 'members': members, 'bangboo': [b for b in bangboo if b]})
    return out


# A tabela de mains do Koleda e da Lucy tem erro no site (Taxa Crít. nos discos 5 e 6); a explicação logo abaixo dela diz
# Dano de Fogo no 5 e Regen. de Energia no 6, que é o que vale.
TABLE_FIXES = {'Koleda': {'5': ['fire_dmg_'], '6': ['enerRegen_']}}
# A página da Lucy é cópia da do Koleda (o texto fala do Koleda e o time só troca o nome): não entra.
SKIP = {'Lucy'}


def main():
    data = {}
    for slug, key in SLUGS.items():
        print(key)
        if key in SKIP:
            continue
        L = lines(fetch(slug))
        discs = parse_discs(L)
        for o in discs:
            o['mains'].update(TABLE_FIXES.get(key, {}))
        data[key] = {'url': f'{BASE}/character/{slug}-build/', 'discs': discs, 'teams': parse_teams(L)}
    json.dump(data, open(OUT, 'w'), indent=1, ensure_ascii=False)
    print('->', OUT)


main()
