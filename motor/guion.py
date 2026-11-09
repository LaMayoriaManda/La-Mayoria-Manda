#!/usr/bin/env python3
"""motor/guion.py — saca el guion de voz del propio código del capítulo (sin copiarlo a mano).

Uso (desde la carpeta del capítulo):  node ../motor/render.js dump && python3 ../motor/guion.py
Lee story.json y escribe voice/script.txt (una línea por bloque, con los números escritos como se dicen).
Imprime el estilo y el texto listos para pegar en Google AI Studio → Generate speech (voz Mako).
No hace falta marcar pausas: la alineación forzada (motor/fa.py) encuentra cada frase en una toma natural.
"""
import json, os

st = json.load(open('story.json'))
lines = [' '.join(c['say'].strip() for c in b['c']) for b in st['blocks']]
os.makedirs('voice', exist_ok=True)
open('voice/script.txt', 'w').write('\n'.join(lines) + '\n')
words = sum(len(l.split()) for l in lines)
print('ESTILO (Style instructions):\n' + st['style'] + '\n')
print('TEXTO:\n' + '\n'.join(lines) + '\n')
print(f'{len(lines)} bloques · {words} palabras · guardado en voice/script.txt')
if st['lang'] == 'en' and any('…' in l or '...' in l for l in lines):
    print('OJO: en inglés no van "..." (la voz se corta a mitad de frase); usa comas.')
