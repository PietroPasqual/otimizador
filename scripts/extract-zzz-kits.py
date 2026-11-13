#!/usr/bin/env python3
"""Extrai os kits (buffs e condicionais) de todos os agentes e W-Engines das fichas do Zenless Optimizer.

As fichas são TypeScript (libs/zzz/formula/src/data/{char,wengine}/sheets/*.ts) escritas numa linguagem pequena
(registerBuff, cmpGE, ifOn, subscript, prod...). Este script NÃO executa esse código: ele lê o texto, interpreta essa
linguagem e resolve os parâmetros com libs/zzz/stats/src/allStat_gen.json e os mapas em libs/zzz/stats/src/mappedStats.
O resultado é src/games/zzz/data/kits.json, com cada buff como uma expressão em JSON que o site avalia
(ver src/games/zzz/kit/expr.ts).

Uso: python3 scripts/extract-zzz-kits.py [caminho do clone de frzyc/genshin-optimizer]
"""

import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ZO = Path(sys.argv[1] if len(sys.argv) > 1 else ROOT.parent / "genshin-optimizer").resolve()
ZZZ = ZO / "libs" / "zzz"
OUT = ROOT / "src" / "games" / "zzz" / "data" / "kits.json"

ALL = json.loads((ZZZ / "stats/src/allStat_gen.json").read_text())

# ----------------------------------------------------------------------------------------------- tokenizer / parser

TOKEN = re.compile(
    r"""
    (?P<ws>\s+|//[^\n]*|/\*.*?\*/)
  | (?P<num>\d+\.\d*(?:[eE][-+]?\d+)?|\.\d+(?:[eE][-+]?\d+)?|\d+(?:[eE][-+]?\d+)?)
  | (?P<str>'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`[^`$]*`)
  | (?P<id>[A-Za-z_$][\w$]*)
  | (?P<op>\.\.\.|\?\?|=>|\+\+|===|!==|==|!=|>=|<=|&&|\|\||\?\.|[()\[\]{},.:;?=<>+\-*/!|&%])
    """,
    re.S | re.X,
)


def tokenize(src):
    out, i = [], 0
    while i < len(src):
        m = TOKEN.match(src, i)
        if not m:
            raise SyntaxError(f"caractere inesperado {src[i]!r} em {src[max(0, i - 40):i + 40]!r}")
        i = m.end()
        kind = m.lastgroup
        if kind == "ws":
            continue
        val = m.group(kind)
        if kind == "num":
            val = float(val)
        elif kind == "str":
            val = val[1:-1]
        out.append((kind, val))
    out.append(("eof", None))
    return out


class Parser:
    def __init__(self, toks):
        self.t, self.i = toks, 0

    def peek(self, k=0):
        return self.t[self.i + k]

    def next(self):
        tok = self.t[self.i]
        self.i += 1
        return tok

    def accept(self, val):
        if self.peek()[1] == val and self.peek()[0] in ("op", "id"):
            self.i += 1
            return True
        return False

    def expect(self, val):
        tok = self.next()
        if tok[1] != val:
            raise SyntaxError(f"esperava {val!r}, veio {tok!r} perto de {self.t[self.i - 5:self.i + 5]}")
        return tok

    # tipos TypeScript: pula até um dos delimitadores no nível 0
    def skip_type(self, stops):
        depth = 0
        while True:
            k, v = self.peek()
            if k == "eof":
                return
            if depth == 0 and v in stops:
                return
            if v in ("(", "[", "{", "<"):
                depth += 1
            elif v in (")", "]", "}", ">"):
                if depth == 0:
                    return
                depth -= 1
            self.next()

    def is_arrow(self):
        # ( params ) =>   ou   ident =>
        if self.peek()[0] == "id" and self.peek(1)[1] == "=>":
            return True
        if self.peek()[1] != "(":
            return False
        depth, j = 0, self.i
        while True:
            k, v = self.t[j]
            if k == "eof":
                return False
            if v == "(":
                depth += 1
            elif v == ")":
                depth -= 1
                if depth == 0:
                    return self.t[j + 1][1] == "=>" or (self.t[j + 1][1] == ":" and self._arrow_after_type(j + 1))
            j += 1

    def _arrow_after_type(self, j):
        while self.t[j][0] != "eof":
            if self.t[j][1] == "=>":
                return True
            if self.t[j][1] in (",", ";", ")"):
                return False
            j += 1
        return False

    def parse_arrow(self):
        params = []
        if self.peek()[0] == "id":
            params.append(self.next()[1])
        else:
            self.expect("(")
            while not self.accept(")"):
                name = self.next()[1]
                self.accept("?")
                if self.accept(":"):
                    self.skip_type((",", ")"))
                if self.accept("="):
                    self.parse_expr()
                params.append(name)
                self.accept(",")
            if self.accept(":"):
                self.skip_type(("=>",))
        self.expect("=>")
        if self.peek()[1] == "{":
            raise SyntaxError("função com bloco não suportada")
        return {"arrow": params, "body": self.parse_expr()}

    def parse_expr(self):
        if self.is_arrow():
            return self.parse_arrow()
        cond = self.parse_bin(0)
        if self.accept("?"):
            a = self.parse_expr()
            self.expect(":")
            b = self.parse_expr()
            return {"tern": [cond, a, b]}
        if self.peek()[1] == "as":
            self.next()
            self.skip_type((",", ")", "]", "}", ";"))
        return cond

    PREC = [("??", "||", "&&"), ("===", "!==", "==", "!=", ">=", "<=", ">", "<"), ("+", "-"), ("*", "/", "%")]

    def parse_bin(self, level):
        if level == len(self.PREC):
            return self.parse_unary()
        left = self.parse_bin(level + 1)
        while self.peek()[0] == "op" and self.peek()[1] in self.PREC[level]:
            op = self.next()[1]
            right = self.parse_bin(level + 1)
            left = {"bin": op, "a": left, "b": right}
        return left

    def parse_unary(self):
        if self.accept("-"):
            return {"neg": self.parse_unary()}
        if self.accept("!"):
            return {"not": self.parse_unary()}
        if self.accept("..."):
            return {"spread": self.parse_unary()}
        return self.parse_postfix(self.parse_primary())

    def parse_primary(self):
        k, v = self.next()
        if k == "num":
            return {"n": v}
        if k == "str":
            return {"s": v}
        if k == "id":
            if v in ("true", "false"):
                return {"b": v == "true"}
            if v in ("undefined", "null"):
                return {"undef": True}
            return {"id": v}
        if v == "(":
            e = self.parse_expr()
            self.expect(")")
            return e
        if v == "[":
            items = []
            while not self.accept("]"):
                items.append(self.parse_expr())
                self.accept(",")
            return {"arr": items}
        if v == "{":
            props = []
            while not self.accept("}"):
                if self.accept("..."):
                    props.append(("...", self.parse_expr()))
                else:
                    kk, key = self.next()
                    if self.accept(":"):
                        props.append((key, self.parse_expr()))
                    else:
                        props.append((key, {"id": key}))
                self.accept(",")
            return {"obj": props}
        raise SyntaxError(f"token inesperado {k} {v!r}")

    def parse_postfix(self, e):
        while True:
            if self.accept(".") or self.accept("?."):
                e = {"m": e, "p": self.next()[1]}
            elif self.peek()[1] == "(":
                self.next()
                args = []
                while not self.accept(")"):
                    args.append(self.parse_expr())
                    self.accept(",")
                e = {"call": e, "args": args}
            elif self.peek()[1] == "[":
                self.next()
                idx = self.parse_expr()
                self.expect("]")
                e = {"idx": e, "i": idx}
            elif self.peek()[1] == "!" and self.peek(1)[1] in (".", ")", ",", "]", ";"):
                self.next()
            elif self.peek()[1] == "++":
                self.next()
                e = {"postinc": e}
            else:
                return e


def parse_program(src):
    """Devolve as declarações de topo: (nomes, expressão) para `const`/`let`."""
    src = re.sub(r"^\s*import[^;]*?from\s+'[^']*'\s*;?", "", src, flags=re.M | re.S)
    src = re.sub(r"^\s*import\s+'[^']*'\s*;?", "", src, flags=re.M)
    p = Parser(tokenize(src))
    decls = []
    while p.peek()[0] != "eof":
        k, v = p.peek()
        if v in ("export",):
            p.next()
            if p.peek()[1] == "default":
                p.next()
                p.parse_expr()
            continue
        if v in ("const", "let"):
            p.next()
            if p.accept("{"):
                names = []
                while not p.accept("}"):
                    names.append(p.next()[1])
                    if p.accept(":"):
                        names[-1] = (names[-1], p.next()[1])
                    p.accept(",")
            else:
                names = p.next()[1]
                if p.accept(":"):
                    p.skip_type(("=",))
            p.expect("=")
            decls.append((names, p.parse_expr()))
            p.accept(";")
            continue
        if v in ("type", "interface", "function"):
            raise SyntaxError(f"declaração {v} não suportada")
        p.parse_expr()
        p.accept(";")
    return decls


# ----------------------------------------------------------------------------------------------- mapas de parâmetros (dm)


def load_dm(kind, key):
    path = ZZZ / f"stats/src/mappedStats/{kind}/maps/{key}.ts"
    if not path.exists():
        return {}
    decls = parse_program(path.read_text())
    if kind == "char":
        data_gen = ALL["char"][key]
    else:
        params = [ph["params"] for ph in ALL["wengine"][key]["phase"]]
        # Como getWengineParams do ZO: data_gen[o] = [-1, R1, R2, R3, R4, R5] (índice = refino)
        data_gen = [[-1] + list(col) for col in zip(*params)]
    state = {"o": 0}

    def ev(e):
        if "n" in e:
            return e["n"]
        if "id" in e:
            if e["id"] == "data_gen":
                return data_gen
            if e["id"] == "o":
                return state["o"]
            return None
        if "postinc" in e:
            v = state["o"]
            state["o"] += 1
            return v
        if "m" in e:
            base = ev(e["m"])
            if isinstance(base, dict):
                return base.get(e["p"])
            return None
        if "idx" in e:
            base, i = ev(e["idx"]), ev(e["i"])
            try:
                return base[int(i)]
            except (TypeError, IndexError, KeyError):
                return None
        if "obj" in e:
            return {k: ev(v) for k, v in e["obj"] if k != "..."}
        if "bin" in e and e["bin"] == "??":
            left = ev(e["a"])
            return left if left is not None else ev(e["b"])
        if "arr" in e:
            return [ev(x) for x in e["arr"]]
        if "neg" in e:
            v = ev(e["neg"])
            return -v if isinstance(v, (int, float)) else None
        if "call" in e:
            return None
        return None

    for names, expr in decls:
        if names == "o":
            state["o"] = int(ev(expr) or 0)
        elif names == "dm":
            return ev(expr)
    return {}


# ----------------------------------------------------------------------------------------------- interpretação


class Unsupported(Exception):
    pass


def num_or(x):
    if isinstance(x, (int, float)):
        return float(x)
    return x


STAT_ROOTS = {"final", "initial", "base", "combat"}


class Ctx:
    def __init__(self, kind, key, dm):
        self.kind, self.key, self.dm = kind, key, dm
        self.consts = {}
        self.conds = {}  # nome -> {"type": bool|num|list, ...}
        self.buffs = []
        self.errors = []
        self.overrides = {}


def resolve(e, ctx, scope):
    """Avalia um nó do AST em uma expressão IR (JSON) ou um objeto de referência."""
    if "n" in e:
        return e["n"]
    if "s" in e:
        return {"str": e["s"]}
    if "b" in e:
        return 1.0 if e["b"] else 0.0
    if "undef" in e:
        return None
    if "neg" in e:
        v = resolve(e["neg"], ctx, scope)
        return -v if isinstance(v, float) else {"op": "prod", "args": [-1.0, v]}
    if "bin" in e:
        a, b = resolve(e["a"], ctx, scope), resolve(e["b"], ctx, scope)
        op = e["bin"]
        if isinstance(a, float) and isinstance(b, float):
            return {"+": a + b, "-": a - b, "*": a * b, "/": a / b if b else 0.0}.get(op, None)
        if op == "+":
            return {"op": "sum", "args": [a, b]}
        if op == "-":
            return {"op": "sum", "args": [a, {"op": "prod", "args": [-1.0, b]}]}
        if op == "*":
            return {"op": "prod", "args": [a, b]}
        raise Unsupported(f"operador {op}")
    if "tern" in e:
        raise Unsupported("ternário")
    if "arr" in e:
        return [resolve(x, ctx, scope) for x in e["arr"]]
    if "obj" in e:
        out = {}
        for k, v in e["obj"]:
            if k == "...":
                sv = resolve(v, ctx, scope)
                if isinstance(sv, dict) and "tagobj" in sv:
                    out.update(sv["tagobj"])
                continue
            out[k] = resolve(v, ctx, scope)
        return {"tagobj": out}
    if "arrow" in e:
        return {"fn": e, "scope": dict(scope)}
    if "id" in e:
        name = e["id"]
        if name in scope:
            return scope[name]
        if name in ctx.conds:
            return {"condref": name}
        if name == "isStunned":
            ctx.conds.setdefault("@stunned", {"type": "enemy"})
            return {"condref": "@stunned"}
        if name in ("windswept", "frostbite"):
            ctx.conds.setdefault("@" + name, {"type": "bool"})
            return {"condref": "@" + name}
        if name == "anomTimePassed":
            ctx.conds.setdefault("@anomTime", {"type": "num", "min": 0.0, "max": 10.0})
            return {"num": "@anomTime"}
        if name == "dm":
            return {"dm": []}
        if name in ("own", "team", "enemy", "target", "ownBuff", "teamBuff", "notOwnBuff", "enemyDebuff", "char", "phase", "key"):
            if name == "char":
                return {"ref": ["own", "char"]}
            if name == "phase":
                return {"v": "phase"}
            if name == "key":
                return {"str": ctx.key}
            return {"ref": [name]}
        if name in ctx.consts:
            return ctx.consts[name]
        if name in ("baseTag", "data_gen"):
            return {"opaque": name}
        return {"unknown": name}
    if "m" in e:
        base = resolve(e["m"], ctx, scope)
        p = e["p"]
        if isinstance(base, dict) and "dm" in base:
            path = base["dm"] + [p]
            v = ctx.dm
            for k in path:
                v = v.get(k) if isinstance(v, dict) else None
            if isinstance(v, (int, float)):
                return float(v)
            if isinstance(v, list):
                return {"arrv": [float(x) for x in v]} if all(isinstance(x, (int, float)) for x in v) else {"dm": path}
            return {"dm": path}
        if isinstance(base, dict) and "ref" in base:
            path = base["ref"] + [p]
            if path[:3] == ["team", "common", "count"] and len(path) == 4:
                return {"teamCount": {"attribute": p}}
            return {"ref": path}
        if isinstance(base, dict) and "condref" in base:
            return {"condmethod": base["condref"], "m": p}
        if isinstance(base, dict) and "target" in base:
            t = dict(base["target"])
            t["path"] = t["path"] + [p]
            return {"target": t}
        if isinstance(base, dict) and "tagobj" in base:
            return {"opaque": "tag"}
        return {"opaque": "member"}
    if "idx" in e:
        base = resolve(e["idx"], ctx, scope)
        i = resolve(e["i"], ctx, scope)
        if isinstance(base, dict) and "arrv" in base and isinstance(i, float):
            return base["arrv"][int(i)]
        raise Unsupported("índice")
    if "call" in e:
        return call(e, ctx, scope)
    raise Unsupported(str(e)[:80])


def ref_to_ir(r):
    """Converte referências own.* / char.* / team.* em IR."""
    path = r["ref"]
    if path[:2] == ["own", "char"] and len(path) == 3:
        f = path[2]
        if f in ("mindscape", "core", "potential"):
            return {"v": f}
        if f in ("basic", "dodge", "special", "assist", "chain"):
            return {"v": "skill"}
        if f in ("attribute", "specialty", "faction", "key"):
            return {"v": f}
        return {"v": f}
    if path == ["target", "char", "specialty"]:
        return {"v": "targetSpecialty"}
    if path == ["team", "initial", "atk", "max"]:
        return {"v": "teamMaxInitialAtk"}
    if path[0] == "target" and len(path) == 3 and path[1] in STAT_ROOTS:
        return {"tstat": f"{path[1]}.{path[2]}"}
    if path[:2] == ["own", "wengine"] and len(path) == 3:
        return {"v": path[2]}
    if path[0] == "own" and len(path) == 3 and path[1] in STAT_ROOTS:
        return {"stat": f"{path[1]}.{path[2]}"}
    if path[0] == "own" and len(path) == 4 and path[1] in STAT_ROOTS:
        return {"stat": f"{path[1]}.{path[2]}.{path[3]}"}
    return None


def to_ir(x):
    if isinstance(x, dict) and "ref" in x:
        r = ref_to_ir(x)
        if r is None:
            raise Unsupported("referência " + ".".join(x["ref"]))
        return r
    if isinstance(x, dict) and "arrv" in x:
        return {"arr": x["arrv"]}
    if isinstance(x, dict) and "num" in x and isinstance(x["num"], str):
        return {"numc": x["num"]}
    if isinstance(x, dict) and ("unknown" in x or "opaque" in x or "dm" in x or "fn" in x or "target" in x):
        raise Unsupported(f"valor não numérico {str(x)[:80]}")
    return x


def call(e, ctx, scope):
    callee = e["call"]
    args_ast = e["args"]

    # métodos: x.ifOn(a, b), x.ifOff(a), x.map({...}), target.add(v), target.addWithDmgType(t, v), team.common.count.withSpecialty('x')
    if "m" in callee:
        obj = resolve(callee["m"], ctx, scope)
        meth = callee["p"]
        if isinstance(obj, dict) and "num" in obj and isinstance(obj["num"], str):
            obj = {"condref": obj["num"]}
        if isinstance(obj, dict) and "condref" in obj:
            name = obj["condref"]
            if meth in ("ifOn", "ifOff"):
                a = to_ir(resolve(args_ast[0], ctx, scope)) if args_ast else 1.0
                b = to_ir(resolve(args_ast[1], ctx, scope)) if len(args_ast) > 1 else 0.0
                if meth == "ifOff":
                    a, b = b, a
                return {"if": name, "then": a, "else": b}
            if meth == "map":
                table = resolve(args_ast[0], ctx, scope)
                if not (isinstance(table, dict) and "tagobj" in table):
                    raise Unsupported("map")
                return {"list": name, "map": {k: to_ir(v) for k, v in table["tagobj"].items()}}
            raise Unsupported(f"método de condicional {meth}")
        if isinstance(obj, dict) and "target" in obj:
            t = dict(obj["target"])
            if meth in ("add", "addOnce"):
                t["value"] = to_ir(resolve(args_ast[0], ctx, scope))
                return {"entry": t}
            if meth == "addWithDmgType":
                dt = resolve(args_ast[0], ctx, scope)
                t["dmgType"] = dt["str"] if isinstance(dt, dict) and "str" in dt else None
                t["value"] = to_ir(resolve(args_ast[1], ctx, scope))
                return {"entry": t}
            if meth == "addWithSkillType":
                st = resolve(args_ast[0], ctx, scope)
                t["skillType"] = st["str"] if isinstance(st, dict) and "str" in st else None
                t["value"] = to_ir(resolve(args_ast[1], ctx, scope))
                return {"entry": t}
            if meth == "withTag":
                tag = resolve(args_ast[0], ctx, scope)
                t["withTag"] = {k: v.get("str") if isinstance(v, dict) else v for k, v in tag.get("tagobj", {}).items()}
                return {"target": t}
            raise Unsupported(f"método de alvo {meth}")
        if isinstance(obj, dict) and "ref" in obj:
            path = obj["ref"] + [meth]
            if path[:3] == ["team", "common", "count"] and meth in ("withSpecialty", "withFaction", "withAttribute"):
                v = resolve(args_ast[0], ctx, scope)
                return {"teamCount": {meth[4:].lower(): v.get("str") if isinstance(v, dict) else v}}
            if path[:3] == ["own", "common", "count"] and meth == "sheet":
                return 1.0
            # ownBuff.combat.crit_.add etc. chega aqui quando o "target" ainda é ref
            if path[0] in ("ownBuff", "teamBuff", "notOwnBuff", "enemyDebuff"):
                t = {"scope": path[0], "path": path[1:-1]}
                return call({"call": {"m": {"targetlit": t}, "p": meth}, "args": args_ast}, ctx, scope)
            raise Unsupported("chamada " + ".".join(path))
        if isinstance(obj, dict) and "targetlit" in callee["m"]:
            pass
        raise Unsupported(f"método {meth}")

    if "targetlit" in callee:
        return {"target": callee["targetlit"]}

    fname = callee.get("id")
    if fname is None and "m" in callee and "targetlit" in callee["m"]:
        pass
    args = lambda: [resolve(a, ctx, scope) for a in args_ast]  # noqa: E731

    # função local (arrow) definida na ficha
    fn = scope.get(fname) if fname in scope else ctx.consts.get(fname)
    if isinstance(fn, dict) and "fn" in fn:
        params = fn["fn"]["arrow"]
        vals = [resolve(a, ctx, scope) for a in args_ast]
        inner = dict(fn["scope"])
        for i, pname in enumerate(params):
            inner[pname] = vals[i] if i < len(vals) else None
        return resolve(fn["fn"]["body"], ctx, inner)

    if fname in ("percent", "constant"):
        return resolve(args_ast[0], ctx, scope)
    if fname in ("sum", "prod", "min", "max"):
        return {"op": fname, "args": [to_ir(a) for a in args()]}
    if fname in ("cmpGE", "cmpGT", "cmpLT", "cmpEq", "cmpNE"):
        a = args()
        while len(a) < 4:
            a.append(0.0)
        a = [x if x is not None else 0.0 for x in a]
        return {"cmp": fname[3:].upper(), "a": to_ir(a[0]), "b": to_ir(a[1]), "then": to_ir(a[2]), "else": to_ir(a[3])}
    if fname == "subscript":
        idx, arr = args()
        idx = to_ir(idx)
        arr = to_ir(arr)
        if isinstance(arr, dict) and "arr" in arr:
            return {"sub": idx, "arr": arr["arr"]}
        raise Unsupported("subscript")
    if fname == "cmpSpecialtyAndEquipped":
        a = args()
        return {"specEq": to_ir(a[-1])}
    if fname == "registerBuff":
        name = resolve(args_ast[0], ctx, scope)["str"]
        entries = resolve(args_ast[1], ctx, scope)
        include = True
        if len(args_ast) >= 5:
            inc = resolve(args_ast[4], ctx, scope)
            include = inc != 0.0
        team_flag = None
        if len(args_ast) >= 4:
            tv = resolve(args_ast[3], ctx, scope)
            team_flag = tv if isinstance(tv, float) else None
        lst = entries if isinstance(entries, list) else [entries]
        for ent in lst:
            if isinstance(ent, dict) and "entry" in ent:
                b = dict(ent["entry"])
                b["name"] = name
                b["perHit"] = not include
                if team_flag is not None:
                    b["teamFlag"] = bool(team_flag)
                ctx.buffs.append(b)
            else:
                raise Unsupported(f"registerBuff {name} sem entrada")
        return None
    if fname in ("register", "registerWengine"):
        for a in args_ast[1:]:
            walk_calls(a, ctx, scope)
        return None
    raise Unsupported(f"função {fname}")


def collect_entries(v):
    if isinstance(v, dict) and "entry" in v:
        return [v["entry"]]
    if isinstance(v, list):
        return [x for item in v for x in collect_entries(item)]
    return []


def walk_override(e, ctx, scope):
    """dmgDazeAndAnomOverride(dm, grupo, 'Skill', golpe, tag, stat, arg, ...buffs extras)."""
    args = e["args"]
    if len(args) < 3 or "s" not in args[2]:
        return
    skill = args[2]["s"]
    extras = []
    for a in args[7:]:
        node = a["spread"] if "spread" in a else a
        try:
            extras.extend(collect_entries(resolve(node, ctx, scope)))
        except Unsupported as err:
            ctx.errors.append(f"override {skill}: {err}")
    if extras:
        bucket = ctx.overrides.setdefault(skill, [])
        for x in extras:
            if x not in bucket:
                bucket.append(x)


def walk_calls(e, ctx, scope):
    """Procura chamadas registerBuff dentro dos argumentos de register(...)."""
    if isinstance(e, dict):
        if "spread" in e:
            return walk_calls(e["spread"], ctx, scope)
        if "call" in e and isinstance(e["call"], dict) and e["call"].get("id") == "dmgDazeAndAnomOverride":
            return walk_override(e, ctx, scope)
        if "call" in e and isinstance(e["call"], dict) and e["call"].get("id") == "registerBuff":
            try:
                resolve(e, ctx, scope)
            except Unsupported as err:
                name = e["args"][0].get("s", "?") if e["args"] else "?"
                ctx.errors.append(f"{name}: {err}")
            return
        for v in e.values():
            if isinstance(v, (dict, list)):
                walk_calls(v, ctx, scope)
    elif isinstance(e, list):
        for v in e:
            walk_calls(v, ctx, scope)


def resolve_target_consts(ctx):
    pass


def make_target_resolver():
    # Torna `ownBuff.combat.crit_` uma referência de alvo antes de `.add(...)`.
    orig = resolve

    def patched(e, ctx, scope):
        if "m" in e:
            chain = []
            cur = e
            while "m" in cur:
                chain.append(cur["p"])
                cur = cur["m"]
            if "id" in cur and cur["id"] in ("ownBuff", "teamBuff", "notOwnBuff", "enemyDebuff") and cur["id"] not in scope:
                return {"target": {"scope": cur["id"], "path": list(reversed(chain))}}
        return orig(e, ctx, scope)

    return patched


resolve = make_target_resolver()  # noqa: F811


def extract(kind, key):
    path = ZZZ / f"formula/src/data/{kind}/sheets/{key}.ts"
    ctx = Ctx(kind, key, load_dm(kind, key))
    decls = parse_program(path.read_text())
    scope = {}
    for names, expr in decls:
        if isinstance(names, list):
            # const { a, b } = allBoolConditionals(key) / allNumConditionals(...) / allListConditionals(...) / own
            call_name = expr.get("call", {}).get("id") if "call" in expr else None
            if call_name == "allBoolConditionals":
                for n in names:
                    ctx.conds[n if isinstance(n, str) else n[1]] = {"type": "bool"}
            elif call_name == "allNumConditionals":
                a = expr["args"]
                lo = to_ir(resolve(a[2], ctx, scope)) if len(a) > 2 else 0.0
                hi = to_ir(resolve(a[3], ctx, scope)) if len(a) > 3 else None
                for n in names:
                    ctx.conds[n if isinstance(n, str) else n[1]] = {"type": "num", "min": lo, "max": hi}
            elif call_name == "allListConditionals":
                opts = [x["s"] for x in expr["args"][1]["arr"]]
                for n in names:
                    ctx.conds[n if isinstance(n, str) else n[1]] = {"type": "list", "options": opts}
            elif expr.get("id") == "own":
                for n in names:
                    nm = n if isinstance(n, str) else n[0]
                    scope[n if isinstance(n, str) else n[1]] = {"ref": ["own", nm]}
            elif "m" in expr or "id" in expr:
                base = resolve(expr, ctx, scope)
                if isinstance(base, dict) and "ref" in base:
                    for n in names:
                        nm = n if isinstance(n, str) else n[0]
                        scope[n if isinstance(n, str) else n[1]] = {"ref": base["ref"] + [nm]}
            continue
        if names in ("key", "data_gen", "dm", "baseTag"):
            continue
        if names in ("sheet",):
            try:
                resolve(expr, ctx, scope)
            except Unsupported as err:
                ctx.errors.append(f"sheet: {err}")
            continue
        try:
            val = resolve(expr, ctx, scope)
            ctx.consts[names] = val
        except Unsupported as err:
            ctx.consts[names] = {"unknown": names}
            ctx.errors.append(f"const {names}: {err}")
    return ctx


DAMAGE_TYPES = ["basic", "dash", "dodgeCounter", "special", "exSpecial", "chain", "ult", "entrySkill", "quickAssist",
                "defensiveAssist", "evasiveAssist", "counterAssist", "assistFollowUp"]
DT_OVERRIDES = {
    ("AstraYao", "Chord"): "exSpecial", ("Banyue", "DodgeImmovableMountain"): "dodgeCounter",
    ("Cissia", "CorrodeBone"): "basic", ("Harumasa", "ChasingThunder"): "dash",
    ("Harumasa", "ZanshinScatteredBlossoms"): "ult", ("Lucy", "GuardBoarsToArms"): "basic",
    ("Lucy", "GuardBoarsSpinningSwing"): "basic", ("Phoenix", "SoulSearchingBlaze"): "ult",
    ("Remielle", "AssistFlowerFeatherDance"): "entrySkill", ("Roxy", "EyeOfTheStorm"): "exSpecial",
    ("Roxy", "AssistMoreOvertime"): "basic", ("Yanagi", "StanceJougen"): "basic", ("Yanagi", "StanceKagen"): "basic",
    ("Yidhari", "FrostsCrushingWeight"): "basic", ("Velina", "SweepingCyclone"): "exSpecial",
    ("Velina", "CondensedCyclone"): "exSpecial",
}
# tipo de dano do ZO -> tipo do otimizador
OUR_DT = {"basic": "basic", "dash": "dash", "dodgeCounter": "dodgeCounter", "special": "special", "exSpecial": "exSpecial",
          "chain": "chain", "ult": "ult", "entrySkill": "other", "quickAssist": "assist", "defensiveAssist": "assist",
          "evasiveAssist": "assist", "counterAssist": "assist", "assistFollowUp": "assist"}
SKILL_LEVEL = 12

# Rotação genérica: quantas vezes o golpe mais forte de cada tipo entra no combo.
TEMPLATE = [("ult", 1), ("chain", 2), ("exSpecial", 2), ("basic", 2), ("dodgeCounter", 1), ("assistFollowUp", 1)]


def infer_dt(key, name):
    if (key, name) in DT_OVERRIDES:
        return DT_OVERRIDES[(key, name)]
    for dt in DAMAGE_TYPES:
        if name.lower().startswith(dt.lower()):
            return dt
    return None


def skills_of(key):
    c = ALL["char"][key]
    loc_path = ZZZ / f"dm-localization/assets/locales/en/char_{key}_gen.json"
    loc = json.loads(loc_path.read_text()) if loc_path.exists() else {}
    out = []
    for group, skills in c["skillParams"].items():
        for name, hits in skills.items():
            mults = [
                (h["DamagePercentage"] + h["DamagePercentageGrowth"] * (SKILL_LEVEL - 1)) * 100
                for h in hits
                if isinstance(h, dict) and "DamagePercentage" in h
            ]
            total = sum(mults)
            if total <= 0:
                continue
            dt = infer_dt(key, name)
            if not dt:
                continue
            label = (loc.get(group, {}).get(name, {}) or {}).get("name") or re.sub(r"([a-z])([A-Z])", r"\1 \2", name)
            out.append({"skill": name, "group": group, "zoType": dt, "damageType": OUR_DT[dt], "multiplier": round(total, 2), "label": label})
    return out


def combo_of(key, skills):
    rows = []
    for zo_type, count in TEMPLATE:
        cands = [s for s in skills if s["zoType"] == zo_type]
        if not cands:
            continue
        best = max(cands, key=lambda s: s["multiplier"])
        rows.append({**best, "count": count})
    return rows


def fix_known_errors(out):
    """Correções de valores que a ficha do Zenless Optimizer traz errados (conferidos com o texto do jogo).

    JuFufu, Rugido do Tigre: +5% de Dano Crít. do time a cada 100 de ATK acima de 2800, até +30% (cheio em 3400).
    A ficha multiplica por 0,05 a cada 1 de ATK, o que enche o bônus em 6 pontos de ATK e vira um degrau.
    """
    def walk(e):
        if isinstance(e, dict):
            if e.get("op") == "prod":
                a = e.get("args", [])
                if len(a) == 3 and isinstance(a[0], dict) and a[0].get("op") == "max" and a[1] == 0.05 and a[2] == 1.0:
                    a[2] = 0.01
            for v in e.values():
                walk(v)
        elif isinstance(e, list):
            for v in e:
                walk(v)

    for b in out["agents"].get("JuFufu", {}).get("buffs", []):
        if b.get("name") == "core_crit_dmg_":
            walk(b["value"])


def main():
    if not (ZZZ / "formula").exists():
        print(f"Fichas não encontradas em {ZZZ}. Passe o caminho de um clone de frzyc/genshin-optimizer.")
        return 1
    out = {"agents": {}, "wengines": {}}
    total, errors = 0, []
    for kind, bucket in (("char", "agents"), ("wengine", "wengines")):
        for path in sorted((ZZZ / f"formula/src/data/{kind}/sheets").glob("*.ts")):
            key = path.stem
            if key.endswith(".test"):
                continue
            try:
                ctx = extract(kind, key)
            except SyntaxError as err:
                errors.append(f"{kind} {key}: ERRO DE PARSE {err}")
                continue
            placeholder = bool(set(ctx.conds) & {"boolConditional", "listConditional", "numConditional"})
            entry = {"conds": {} if placeholder else ctx.conds, "buffs": [] if placeholder else ctx.buffs}
            if placeholder:
                entry["placeholder"] = True
            if kind == "char":
                skills = skills_of(key)
                entry["combo"] = combo_of(key, skills)
                if ctx.overrides and not placeholder:
                    entry["hitBuffs"] = ctx.overrides
            out[bucket][key] = entry
            total += len(ctx.buffs)
            errors.extend(f"{kind} {key}: {m}" for m in ctx.errors)
    fix_known_errors(out)
    commit = subprocess.run(["git", "rev-parse", "HEAD"], cwd=ZO, capture_output=True, text=True).stdout.strip()
    out["meta"] = {"source": "https://github.com/frzyc/genshin-optimizer", "commit": commit}
    OUT.write_text(json.dumps(out, separators=(",", ":"), ensure_ascii=False) + "\n")
    print(f"{len(out['agents'])} agentes, {len(out['wengines'])} W-Engines, {total} buffs, {len(errors)} avisos")
    for e in errors:
        print("  -", e)
    return 0


if __name__ == "__main__":
    sys.exit(main())
