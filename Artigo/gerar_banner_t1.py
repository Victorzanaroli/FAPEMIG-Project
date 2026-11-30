# -*- coding: utf-8 -*-
"""Gera o Banner de Cabeçalho 1600x400 para o Google Forms (T1) com as logos UFCI-MG e FAPEMIG sem sobreposição."""
import os
from PIL import Image, ImageDraw, ImageFont

W, H = 1600, 400
BG_COLOR = (7, 23, 36)       # #071724
CYAN = (94, 212, 200)        # #5ED4C8
GOLD = (255, 184, 0)         # #FFB800
WHITE = (248, 250, 252)      # #F8FAFC
MUTED = (148, 163, 184)      # #94A3B8

img = Image.new("RGB", (W, H), BG_COLOR)
draw = ImageDraw.Draw(img)

# Grade sutil de fundo
for x in range(0, W, 50):
    draw.line([(x, 0), (x, H)], fill=(13, 38, 56), width=1)
for y in range(0, H, 50):
    draw.line([(0, y), (W, y)], fill=(13, 38, 56), width=1)

# Barra superior e inferior ciano
draw.rectangle([0, 0, W, 6], fill=CYAN)
draw.rectangle([0, H - 6, W, H], fill=CYAN)

def get_font(names, size):
    for n in names:
        path = os.path.join(r"C:\Windows\Fonts", n)
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()

font_badge = get_font(["segoeuib.ttf", "arialbd.ttf"], 20)
font_title = get_font(["segoeuib.ttf", "arialbd.ttf"], 42)
font_sub = get_font(["segoeui.ttf", "arial.ttf"], 24)
font_tag = get_font(["consolab.ttf", "segoeuib.ttf", "arialbd.ttf"], 20)

logo_ufci_path = r"c:\Users\victo\OneDrive\Documentos\PROJETO FAPEMING\assets\logo-cefet.jpg"
logo_fapemig_path = r"c:\Users\victo\OneDrive\Documentos\PROJETO FAPEMING\assets\logo-fapemig.jpg"

# Logo UFCI-MG (Esquerda)
if os.path.exists(logo_ufci_path):
    ufci = Image.open(logo_ufci_path).convert("RGB")
    target_w = 270
    target_h = int(ufci.height * (target_w / ufci.width))
    ufci = ufci.resize((target_w, target_h), Image.Resampling.LANCZOS)
    box_x, box_y = 36, (H - target_h) // 2
    draw.rounded_rectangle(
        [box_x - 14, box_y - 18, box_x + target_w + 14, box_y + target_h + 18],
        radius=18,
        fill=(10, 29, 44),
        outline=CYAN,
        width=2
    )
    img.paste(ufci, (box_x, box_y))

# Logo FAPEMIG (Direita)
if os.path.exists(logo_fapemig_path):
    fap = Image.open(logo_fapemig_path).convert("RGB")
    target_h = 165
    target_w = int(fap.width * (target_h / fap.height))
    fap = fap.resize((target_w, target_h), Image.Resampling.LANCZOS)
    box_x, box_y = W - target_w - 36, (H - target_h) // 2
    draw.rounded_rectangle(
        [box_x - 14, box_y - 14, box_x + target_w + 14, box_y + target_h + 14],
        radius=18,
        fill=(10, 29, 44),
        outline=CYAN,
        width=2
    )
    img.paste(fap, (box_x, box_y))

# Centro do Banner
cx = W // 2

# Pílula de destaque no topo
pill_text = "PROJETO DE EXTENSÃO & PESQUISA • UFCI-MG & FAPEMIG"
bbox_p = draw.textbbox((0, 0), pill_text, font=font_badge)
pw, ph = bbox_p[2] - bbox_p[0], bbox_p[3] - bbox_p[1]
draw.rounded_rectangle(
    [cx - pw // 2 - 22, 58, cx + pw // 2 + 22, 58 + ph + 18],
    radius=24,
    fill=(13, 48, 68),
    outline=CYAN,
    width=2
)
draw.text((cx, 58 + (ph + 18) // 2), pill_text, font=font_badge, fill=CYAN, anchor="mm")

# Título principal
title_text = "TRILHANDO O CAMINHO DO CÓDIGO"
draw.text((cx, 178), title_text, font=font_title, fill=WHITE, anchor="mm")

# Subtítulo
sub_text = "Python, Pensamento Computacional, Flet & Inteligência Artificial"
draw.text((cx, 238), sub_text, font=font_sub, fill=MUTED, anchor="mm")

# Tag inferior
tag_text = "AVALIAÇÃO DIAGNÓSTICA OFICIAL • PÓS-TESTE (T1) — 2026"
bbox_t = draw.textbbox((0, 0), tag_text, font=font_tag)
tw, th = bbox_t[2] - bbox_t[0], bbox_t[3] - bbox_t[1]
draw.rounded_rectangle(
    [cx - tw // 2 - 22, 296, cx + tw // 2 + 22, 296 + th + 18],
    radius=12,
    fill=(28, 37, 54),
    outline=GOLD,
    width=2
)
draw.text((cx, 296 + (th + 18) // 2), tag_text, font=font_tag, fill=GOLD, anchor="mm")

out_path = r"c:\Users\victo\OneDrive\Documentos\PROJETO FAPEMING\Artigo\banner-forms-t1-ufci-fapemig.png"
img.save(out_path, "PNG", quality=95)
print("Banner salvo em:", out_path)
