#!/usr/bin/env python3
"""Acha, dentro da splash art de cada operador do Endfield (2048x2048, Endfield Talos Wiki), onde está o recorte oficial
do retrato (public/endfield/operators/<slug>.webp, 303x386, que é um pedaço dela), e grava a posição em
scripts/data/endfield-splash-frames.json. O scripts/fetch-endfield-images.py usa essa posição para recortar da splash um
plano médio em volta do mesmo enquadramento, com resolução para a ficha (o retrato oficial, ampliado ali, fica borrado).

Só precisa rodar de novo quando entra operador novo (ou muda uma arte). Precisa de OpenCV e NumPy:
    pip install opencv-python-headless numpy
Uso: python3 scripts/match-endfield-splash.py [slug ...]   (sem slugs: todos os que faltam no JSON)
"""

import importlib.util
import io
import json
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

REPO = Path(__file__).resolve().parent.parent
FRAMES = REPO / "scripts" / "data" / "endfield-splash-frames.json"


def load_fetch_module():
    spec = importlib.util.spec_from_file_location("ef_images", REPO / "scripts" / "fetch-endfield-images.py")
    mod = importlib.util.module_from_spec(spec)
    assert spec.loader
    spec.loader.exec_module(mod)
    return mod


def gray(im: Image.Image) -> np.ndarray:
    bg = Image.new("RGBA", im.size, (128, 128, 128, 255))
    bg.alpha_composite(im.convert("RGBA"))
    return cv2.cvtColor(np.array(bg.convert("RGB")), cv2.COLOR_RGB2GRAY)


def locate(splash: Image.Image, thumb: Image.Image) -> dict:
    """Busca o miolo do retrato (sem as bordas, onde fica o bloco de fundo do site) na splash, em várias escalas."""
    s = gray(splash)
    t = gray(thumb)
    h, w = t.shape
    core = t[int(h * 0.08) : int(h * 0.62), int(w * 0.18) : int(w * 0.82)]
    best = (-1.0, 1.0, (0, 0))
    for scale in np.arange(0.7, 2.51, 0.05):
        small = cv2.resize(s, (int(s.shape[1] / scale), int(s.shape[0] / scale)), interpolation=cv2.INTER_AREA)
        if small.shape[0] < core.shape[0] or small.shape[1] < core.shape[1]:
            continue
        _, score, _, loc = cv2.minMaxLoc(cv2.matchTemplate(small, core, cv2.TM_CCOEFF_NORMED))
        if score > best[0]:
            best = (score, float(scale), loc)
    score, scale, (lx, ly) = best
    x0 = lx * scale - w * 0.18 * scale
    y0 = ly * scale - h * 0.08 * scale
    return {"rect": [round(x0), round(y0), round(x0 + w * scale), round(y0 + h * scale)], "score": round(float(score), 3)}


def main() -> int:
    ef = load_fetch_module()
    frames = json.loads(FRAMES.read_text()) if FRAMES.exists() else {}
    names = ef.operator_names()
    wanted = sys.argv[1:] or [s for s in sorted(names) if s not in frames]
    if not wanted:
        print("nada a fazer: todos os operadores já têm enquadramento")
        return 0
    urls = ef.resolve_wiki_urls([ef.splash_title(s, names) for s in wanted])
    for slug in wanted:
        splash = Image.open(io.BytesIO(ef.get(urls[ef.splash_title(slug, names)])))
        thumb = Image.open(ef.OUT / f"{slug}.webp")
        frames[slug] = locate(splash, thumb)
        flag = "  <- confira: encaixe fraco" if frames[slug]["score"] < 0.45 else ""
        print(f"{slug}: {frames[slug]}{flag}")
    FRAMES.write_text(json.dumps(dict(sorted(frames.items())), indent=1) + "\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
