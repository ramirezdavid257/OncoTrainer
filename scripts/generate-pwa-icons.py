import os
from PIL import Image, ImageDraw, ImageFont

public_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'app', 'public'))
os.makedirs(public_dir, exist_ok=True)

BRAND_COLOR = (31, 78, 121)    # #1F4E79 (Azul petróleo de tokens.json)
WHITE_COLOR = (255, 255, 255)  # #FFFFFF (surface-white)
BORDER_COLOR = (218, 224, 230) # #DAE0E6 (surface-border)

def create_icon(size):
    img = Image.new('RGBA', (size, size), WHITE_COLOR)
    draw = ImageDraw.Draw(img)

    # Borde sutil de 1px o proporcional
    border_w = max(1, size // 96)
    draw.rectangle([0, 0, size - 1, size - 1], outline=BORDER_COLOR, width=border_w)

    # Contenedor central sobrio
    pad = size // 6
    draw.rectangle([pad, pad, size - pad, size - pad], fill=BRAND_COLOR)

    # Letras "OT" en blanco dentro del recuadro
    # Usar fuente por defecto o dibujar OT con rectángulos vectoriales geométricos
    # Para consistencia pixel-perfect sin depender de fuentes instaladas, dibujamos 'O' y 'T' vectoriales
    ot_box_w = size - 2 * pad
    ot_box_h = size - 2 * pad
    
    # Dibujar O
    o_left = pad + int(ot_box_w * 0.18)
    o_top = pad + int(ot_box_h * 0.22)
    o_w = int(ot_box_w * 0.28)
    o_h = int(ot_box_h * 0.56)
    stroke = max(2, int(ot_box_w * 0.08))
    draw.rectangle([o_left, o_top, o_left + o_w, o_top + o_h], outline=WHITE_COLOR, width=stroke)

    # Dibujar T
    t_left = pad + int(ot_box_w * 0.54)
    t_top = pad + int(ot_box_h * 0.22)
    t_w = int(ot_box_w * 0.28)
    t_h = int(ot_box_h * 0.56)
    
    # Barra horizontal de T
    draw.rectangle([t_left, t_top, t_left + t_w, t_top + stroke], fill=WHITE_COLOR)
    # Barra vertical de T
    t_mid = t_left + t_w // 2
    draw.rectangle([t_mid - stroke // 2, t_top, t_mid + (stroke - stroke // 2), t_top + t_h], fill=WHITE_COLOR)

    return img

# Generar 192x192
icon_192 = create_icon(192)
icon_192.save(os.path.join(public_dir, 'pwa-192x192.png'), 'PNG')

# Generar 512x512
icon_512 = create_icon(512)
icon_512.save(os.path.join(public_dir, 'pwa-512x512.png'), 'PNG')

# Generar apple-touch-icon 180x180
icon_180 = create_icon(180)
icon_180.save(os.path.join(public_dir, 'apple-touch-icon.png'), 'PNG')

# Generar favicon.ico
icon_32 = create_icon(32)
icon_32.save(os.path.join(public_dir, 'favicon.ico'), format='ICO', sizes=[(32, 32)])

print(f"Iconos generados exitosamente en: {public_dir}")
