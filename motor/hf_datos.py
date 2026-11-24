# motor/hf_datos.py (desde la raíz):  python motor/hf_datos.py <cap>
# Lee <cap>/voice/lineas.txt (una frase de la voz por línea = una escena) y <cap>/voice/cuerpo_words.json, junta los números
# dichos en palabras en su cifra ("mil novecientos cuarenta y tres" → 1943) y escribe <cap>/assets/datos.js:
# window.DATOS = {words: [{w, s, e, n}], lines: [inicio de cada frase], end}  (n = es un número: va en amarillo).
import json, re, sys
cap = sys.argv[1]
W = json.load(open(f'{cap}/voice/cuerpo_words.json', encoding='utf-8'))
lines = [l.split() for l in open(f'{cap}/voice/lineas.txt', encoding='utf-8').read().splitlines() if l.strip()]
assert sum(map(len, lines)) == len(W), (sum(map(len, lines)), len(W))   # las frases tienen que ser la misma toma
CIFRAS = [('un millón setecientos mil dólares', '$1.700.000'), ('ciento sesenta y cinco millones', '165 MILLONES'),
          ('mil novecientos cuarenta y tres', '1943'), ('dos mil veinticinco', '2025'), ('dos mil veintidós', '2022'),
          ('dos mil diez', '2010'), ('diez mil dólares', '$10.000'), ('quinientos mil pesos', '$500.000'),
          ('cien millones', '100 MILLONES'), ('dos millones', '2 MILLONES'), ('veintisiete años', '27 AÑOS'), ('cinco años', '5 AÑOS'),
          ('one hundred sixty-five million pesos', '165 MILLION PESOS'), ('five hundred thousand pesos', '500,000 PESOS'),
          ('twenty-seven years', '27 YEARS'), ('twenty twenty-two', '2022'), ('twenty twenty-five', '2025')]
limpio = lambda t: re.sub(r'[^\wáéíóúñü-]', '', t.lower())
out, i = [], 0
while i < len(W):
    for frase, cifra in CIFRAS:
        n = len(frase.split())
        if [limpio(w['text']) for w in W[i:i + n]] == frase.split():
            cola = re.sub(r'^.*?([.,:;?!…»]*)$', r'\1', W[i + n - 1]['text'])
            out.append({'w': cifra + cola, 's': W[i]['start'], 'e': W[i + n - 1]['end'], 'n': 1, 'i': i}); i += n; break
    else:
        out.append({'w': W[i]['text'], 's': W[i]['start'], 'e': W[i]['end'], 'n': 0, 'i': i}); i += 1
starts, k = [], 0
for l in lines: starts.append(W[k]['start']); k += len(l)
for o in out: del o['i']
open(f'{cap}/assets/datos.js', 'w', encoding='utf-8').write('window.DATOS = ' + json.dumps({'words': out, 'lines': starts, 'end': W[-1]['end']}, ensure_ascii=False) + ';\n')
print(cap, 'frases empiezan en:', starts, '· fin de la voz', W[-1]['end'])
