import re

with open('style.css', 'r', encoding='utf-8') as f:
    txt = f.read()

# Old violet -> Rose pink
txt = txt.replace('#7c3aed', '#be185d')
txt = txt.replace('7c3aed', 'be185d')

# Old cyan -> Light pink
txt = txt.replace('#06b6d4', '#f472b6')
txt = txt.replace('06b6d4', 'f472b6')

# Old violet text tint
txt = txt.replace('#a78bfa', '#f9a8d4')

# Old cyan text tint
txt = txt.replace('#67e8f9', '#fbcfe8')

# Old border rgba
txt = txt.replace('120, 80, 255', '190, 24, 93')

# Old glow rgba patterns (no spaces)
txt = txt.replace('124,58,237', '190,24,93')
# With spaces
txt = txt.replace('124, 58, 237', '190, 24, 93')

# Old cyan rgba
txt = txt.replace('6,182,212', '244,114,182')
txt = txt.replace('6, 182, 212', '244, 114, 182')

with open('style.css', 'w', encoding='utf-8') as f:
    f.write(txt)

print('Done! Rose Pink theme applied.')
