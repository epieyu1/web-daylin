#!/usr/bin/env python3
"""Daily Boutique — Pipeline de assets para arquitectura MANTO.

Genera:
1. public/images/hanger/hanger-front.webp (percha independiente con alfa)
2. public/images/garments/d1..d8.webp (400px alto, sin percha, <= 25 KB)
3. public/images/garments/d1..d8-large.webp (1400px alto, sin percha, <= 140 KB)
4. public/images/bag/bag-{shadow,back-handle,front,front-handle}.webp (4 capas <= 60 KB total)
5. public/images/looks/look-01..06.webp (modelos reales de Dylin Buti, <= 120 KB)
"""

import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
SRC_GARMENTS = ROOT.parent / "media-output-dylin"
SRC_PHOTOS = ROOT.parent / "Dylin Buti"
HANGER_SRC = ROOT / "scripts" / "assets-hanger-front.png"
PLAN_PATH = ROOT / "scripts" / "rail-build-plan.json"

OUT_HANGER = ROOT / "public" / "images" / "hanger"
OUT_GARMENTS = ROOT / "public" / "images" / "garments"
OUT_BAG = ROOT / "public" / "images" / "bag"
OUT_LOOKS = ROOT / "public" / "images" / "looks"

CANVAS_W, CANVAS_H = 700, 980
APEX_Y = 18
HANGER_BAR_W = 300
GARMENT_GAP = 40


def load_rgb(path: Path) -> np.ndarray:
    return np.asarray(Image.open(path).convert("RGB"), dtype=np.float32) / 255.0


def dilate(mask: np.ndarray, r: int = 1) -> np.ndarray:
    out = mask.copy()
    for _ in range(r):
        cur = out
        nb = cur.copy()
        nb[1:, :] |= cur[:-1, :]
        nb[:-1, :] |= cur[1:, :]
        nb[:, 1:] |= cur[:, :-1]
        nb[:, :-1] |= cur[:, 1:]
        out = nb
    return out


def background_mask(rgb: np.ndarray, tol: float = 0.022):
    h, w, _ = rgb.shape
    sw, sh = max(w // 4, 2), max(h // 4, 2)
    small = (
        np.asarray(
            Image.fromarray((rgb * 255).astype(np.uint8), "RGB").resize(
                (sw, sh), Image.BILINEAR
            ),
            dtype=np.float32,
        )
        / 255.0
    )
    corner = np.concatenate(
        [small[:3, :3].reshape(-1, 3), small[:3, -3:].reshape(-1, 3)]
    ).mean(axis=0)
    seed = np.abs(small - corner).max(axis=2) < tol
    bg = np.zeros_like(seed)
    bg[0, :] = seed[0, :]
    bg[-1, :] = seed[-1, :]
    bg[:, 0] = seed[:, 0]
    bg[:, -1] = seed[:, -1]
    while True:
        nb = bg.copy()
        nb[1:, :] |= bg[:-1, :]
        nb[:-1, :] |= bg[1:, :]
        nb[:, 1:] |= bg[:, :-1]
        nb[:, :-1] |= bg[:, 1:]
        nb &= seed
        if np.array_equal(nb, bg):
            break
        bg = nb
    bg_full = (
        np.asarray(
            Image.fromarray((bg * 255).astype(np.uint8), "L").resize(
                (w, h), Image.NEAREST
            )
        )
        > 127
    )
    seed_full = np.abs(rgb - corner).max(axis=2) < tol * 0.8
    for _ in range(8):
        nb = bg_full.copy()
        nb[1:, :] |= bg_full[:-1, :]
        nb[:-1, :] |= bg_full[1:, :]
        nb[:, 1:] |= bg_full[:, :-1]
        nb[:, :-1] |= bg_full[:, 1:]
        bg_full = nb & (seed_full | bg_full)
    return bg_full, corner


def clean_edge(rgb, alpha, bg_mask, band_px=4, white=0.80):
    h, w, _ = rgb.shape
    band = dilate(bg_mask, band_px) & ~bg_mask
    solid = alpha >= 0.99
    out = rgb.copy()
    ys, xs = np.where(band & (rgb.min(axis=2) > white))
    for y, x in zip(ys, xs):
        y0, y1 = max(y - 3, 0), min(y + 4, h)
        x0, x1 = max(x - 3, 0), min(x + 4, w)
        sub = rgb[y0:y1, x0:x1]
        ok = solid[y0:y1, x0:x1] & (sub.min(axis=2) < 0.75)
        if ok.any():
            out[y, x] = sub[ok].mean(axis=0)
    return out


def defringe(rgb, alpha, radius=2):
    h, w, _ = rgb.shape
    solid = alpha >= 0.99
    out = rgb.copy()
    ys, xs = np.where((alpha > 0.01) & ~solid)
    for y, x in zip(ys, xs):
        for r in range(1, radius + 2):
            y0, y1 = max(y - r, 0), min(y + r + 1, h)
            x0, x1 = max(x - r, 0), min(x + r + 1, w)
            win = solid[y0:y1, x0:x1]
            if win.any():
                out[y, x] = rgb[y0:y1, x0:x1][win].mean(axis=0)
                break
    return out


def matte(path: Path) -> np.ndarray:
    rgb = load_rgb(path)
    bg_mask, backdrop = background_mask(rgb)
    alpha = np.where(bg_mask, 0.0, 1.0).astype(np.float32)
    dev = np.abs(rgb - backdrop).max(axis=2)
    band = dilate(bg_mask, 2) & ~bg_mask
    alpha[band] = np.minimum(
        alpha[band], np.maximum(np.clip((dev - 0.004) / 0.030, 0, 1)[band], 0.55)
    )
    keep = dilate(alpha > 0.55, 3)
    keep = dilate(keep, 3)
    alpha[~keep] = 0.0
    a = alpha[..., None]
    safe = np.where(a < 0.02, 1.0, a)
    rgb = np.where(a < 0.02, rgb, (rgb - backdrop * (1 - safe)) / safe)
    rgb = np.clip(rgb, 0, 1)
    rgb = clean_edge(rgb, alpha, bg_mask)
    rgb = defringe(rgb, alpha)
    return np.dstack([rgb, alpha])


def trim(rgba: np.ndarray, pad: int = 2, thr: float = 0.06) -> np.ndarray:
    a = rgba[..., 3]
    ys, xs = np.where(a > thr)
    if len(xs) == 0:
        raise RuntimeError("empty alpha")
    y0, y1 = max(ys.min() - pad, 0), min(ys.max() + pad + 1, a.shape[0])
    x0, x1 = max(xs.min() - pad, 0), min(xs.max() + pad + 1, a.shape[1])
    return rgba[y0:y1, x0:x1]


def save_webp(img: Image.Image, path: Path, budget_kb: int, lossy: bool = True):
    path.parent.mkdir(parents=True, exist_ok=True)
    for q in (88, 84, 80, 75, 70, 65, 60, 54, 48):
        tmp = path.with_suffix(".tmp.webp")
        img.save(tmp, "WEBP", quality=q, alpha_quality=96, method=6)
        kb = tmp.stat().st_size / 1024
        if kb <= budget_kb or q == 48:
            tmp.replace(path)
            return round(kb, 1), q
    return 0.0, 48


def build_hanger_and_garments():
    OUT_HANGER.mkdir(parents=True, exist_ok=True)
    OUT_GARMENTS.mkdir(parents=True, exist_ok=True)

    strip = trim(matte(HANGER_SRC), pad=0)
    bh, bw = strip.shape[:2]
    scale = HANGER_BAR_W / bw
    tw = int(round(bw * scale))
    th = int(round(bh * scale))
    hang_img = Image.fromarray((strip * 255).astype(np.uint8), "RGBA").resize(
        (tw, th), Image.LANCZOS
    )
    a = np.asarray(hang_img)[..., 3]
    rows = np.where(a.max(axis=1) > 40)[0]
    top = rows.min()
    bottom = rows.max()
    head = a[top : top + max(th // 5, 4)] > 40
    cols = np.where(head.any(axis=0))[0]
    stem_x = (cols.min() + cols.max()) / 2 if len(cols) else tw / 2
    hx = int(round(CANVAS_W / 2 - stem_x))
    hy = APEX_Y - int(top)
    bar_bottom = bottom - top + hy

    # Percha sola en lienzo 700x980 (mismo sistema de coordenadas)
    hanger_canvas = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    hanger_canvas.alpha_composite(hang_img, (hx, hy))
    kb_h, q_h = save_webp(hanger_canvas, OUT_HANGER / "hanger-front.webp", 20)
    print(f"hanger-front.webp: {kb_h} KB (q={q_h})")

    # Prendas solas en 400px (riel) y 1400px (ficha) manteniendo top_y exacto
    plan = json.loads(PLAN_PATH.read_text())
    top_y = bar_bottom - GARMENT_GAP

    for item in plan.values():
        gid = item["id"]
        entry = item["front"]
        rgba = trim(matte(SRC_GARMENTS / entry["file"]))
        gh, gw = rgba.shape[:2]
        bottom_y = entry["bottom"]
        g_scale = (bottom_y - top_y) / gh
        max_w = CANVAS_W - 24
        if gw * g_scale > max_w:
            g_scale = max_w / gw

        # Versión riel (400px alto) en el mismo lienzo proporcional 700x980 -> 286x400
        nw_base = max(int(round(gw * g_scale)), 1)
        nh_base = max(int(round(gh * g_scale)), 1)
        body_full = Image.fromarray((rgba * 255).astype(np.uint8), "RGBA").resize(
            (nw_base, nh_base), Image.LANCZOS
        )
        g_canvas = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
        g_canvas.alpha_composite(body_full, ((CANVAS_W - nw_base) // 2, top_y))

        # Miniatura riel: 286x400 (mantiene aspecto 700:980)
        rail_thumb = g_canvas.resize((286, 400), Image.LANCZOS)
        kb_t, q_t = save_webp(rail_thumb, OUT_GARMENTS / f"{gid}.webp", 25)

        # Versión grande para ficha: recorte ajustado de la prenda a 1400px alto máx
        large_scale = min(1400 / gh, 1000 / gw)
        lw = max(int(round(gw * large_scale)), 1)
        lh = max(int(round(gh * large_scale)), 1)
        large_img = Image.fromarray((rgba * 255).astype(np.uint8), "RGBA").resize(
            (lw, lh), Image.LANCZOS
        )
        kb_l, q_l = save_webp(large_img, OUT_GARMENTS / f"{gid}-large.webp", 140)
        print(f"{gid}: rail={kb_t} KB (q={q_t}), large={kb_l} KB (q={q_l})")


def build_bag_layers():
    """Genera las 4 capas de la bolsa editorial de Daily Boutique (520x640)."""
    OUT_BAG.mkdir(parents=True, exist_ok=True)
    W, H = 520, 640

    # 1. Sombra independiente (elipse suave en la base)
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.ellipse((78, 566, 442, 608), fill=(15, 12, 10, 88))
    shadow = shadow.filter(ImageFilter.GaussianBlur(14))
    kb_s, _ = save_webp(shadow, OUT_BAG / "bag-shadow.webp", 10)

    # 2. Asa trasera (cordón trenzado oscuro que sale detrás de la boca)
    back_handle = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    bd = ImageDraw.Draw(back_handle)
    # Arco trasero más alto y ligeramente más grisáceo por profundidad
    bd.arc((174, 64, 346, 260), start=180, end=360, fill=(38, 35, 34, 240), width=11)
    # Interior oscuro de la bolsa (boca trasera)
    bd.polygon(
        [(108, 178), (412, 178), (424, 212), (96, 212)],
        fill=(32, 27, 25, 255),
    )
    kb_bh, _ = save_webp(back_handle, OUT_BAG / "bag-back-handle.webp", 15)

    # 3. Frente de la bolsa (recortado en la boca para ocultar la parte inferior de la prenda)
    front = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    fd = ImageDraw.Draw(front)
    # Cuerpo trapezoidal sutil papel editorial crema cálido
    fd.polygon(
        [(102, 184), (418, 184), (438, 578), (82, 578)],
        fill=(241, 232, 222, 255),
    )
    # Pliegue lateral izquierdo (sombra sutil)
    fd.polygon(
        [(102, 184), (124, 198), (112, 578), (82, 578)],
        fill=(220, 206, 193, 255),
    )
    # Pliegue lateral derecho (iluminado/sombra suave)
    fd.polygon(
        [(418, 184), (398, 198), (410, 578), (438, 578)],
        fill=(228, 215, 202, 255),
    )
    # Borde superior doblado (doblez del papel)
    fd.polygon(
        [(102, 184), (418, 184), (416, 196), (104, 196)],
        fill=(212, 198, 184, 255),
    )
    # Línea de base sutil
    fd.line([(82, 577), (438, 577)], fill=(185, 170, 156, 255), width=2)

    # Marca tipográfica DAILY BOUTIQUE centrada en el cuerpo
    try:
        font_main = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 22)
        font_sub = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 10)
    except Exception:
        font_main = ImageFont.load_default()
        font_sub = ImageFont.load_default()

    fd.text((260, 368), "DAILY", fill=(15, 15, 15, 235), font=font_main, anchor="mm")
    fd.text((260, 392), "B O U T I Q U E", fill=(74, 69, 69, 220), font=font_sub, anchor="mm")
    # Ojales del asa frontal
    fd.ellipse((178, 208, 190, 220), fill=(24, 22, 21, 255))
    fd.ellipse((330, 208, 342, 220), fill=(24, 22, 21, 255))
    kb_f, _ = save_webp(front, OUT_BAG / "bag-front.webp", 25)

    # 4. Asa delantera (por delante de la prenda que cae dentro)
    front_handle = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    fhd = ImageDraw.Draw(front_handle)
    fhd.arc((180, 82, 340, 290), start=185, end=355, fill=(18, 16, 15, 255), width=11)
    # Nudos en los ojales
    fhd.ellipse((179, 209, 189, 219), fill=(15, 15, 15, 255))
    fhd.ellipse((331, 209, 341, 219), fill=(15, 15, 15, 255))
    kb_fh, _ = save_webp(front_handle, OUT_BAG / "bag-front-handle.webp", 10)

    print(f"bag layers total: {round(kb_s + kb_bh + kb_f + kb_fh, 1)} KB")


def build_looks():
    """Optimiza 6 fotos reales de modelos de Dylin Buti a WebP 4:5 (<= 120 KB)."""
    OUT_LOOKS.mkdir(parents=True, exist_ok=True)
    selected = [
        ("look-01", "08_DDvDgVEuf0f.jpg"),  # Corsé satén negro
        ("look-02", "05_DD0VpZBuIGu.jpg"),  # Top malla dorada
        ("look-03", "06_DD0VnDxu_0q.jpg"),  # Corsé encaje negro
        ("look-04", "04_DD0VsSMufyc.jpg"),  # Corsé cuero negro
        ("look-05", "03_DD0VxOmu7n8.jpg"),  # Corsé negro pedrería
        ("look-06", "16_CiS6xWxu9gi.jpg"),  # Outfit editorial animal print + top
    ]
    TW, TH = 960, 1200
    TR = TW / TH
    for name, fname in selected:
        im = Image.open(SRC_PHOTOS / fname).convert("RGB")
        if im.width / im.height > TR:
            nw = int(round(im.height * TR))
            left = (im.width - nw) // 2
            im = im.crop((left, 0, left + nw, im.height))
        else:
            nh = int(round(im.width / TR))
            top = max((im.height - nh) // 3, 0)
            im = im.crop((0, top, im.width, top + nh))
        im = im.resize((TW, TH), Image.LANCZOS)
        kb, q = save_webp(im, OUT_LOOKS / f"{name}.webp", 120)
        print(f"{name}.webp: {kb} KB (q={q})")


if __name__ == "__main__":
    build_hanger_and_garments()
    build_bag_layers()
    build_looks()
