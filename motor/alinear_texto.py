"""motor/alinear_texto.py — alinea una toma con su texto aunque tenga cifras o palabras con guion (19 nov).
`motor/alinear.py` falla con "1919" o "thirty-five": aquí cada palabra se alinea como se DICE (cifras en palabras, guiones
separados) y después se vuelve a juntar como se MUESTRA en los subtítulos.
Uso (desde la raíz):  python motor/alinear_texto.py <carpeta> <lang> [toma=cuerpo]
Lee <carpeta>/voice/<toma>.txt y <toma>_raw.wav; escribe <toma>.wav (44,1 kHz) y <toma>_words.json.
Si falla: Mako a veces se salta una frase; alinear por prefijos de líneas para ver cuál falta y regenerar la toma.
"""
import json, re, subprocess, sys
sys.path.insert(0, 'motor'); from fa import align_words
cap, lang = sys.argv[1], sys.argv[2]; toma = sys.argv[3] if len(sys.argv) > 3 else 'cuerpo'
SAY = {'en': {'1919': 'nineteen nineteen', '2025': 'twenty twenty-five', '1932': 'nineteen thirty-two'},
       'es': {'2006': 'dos mil seis', '2025': 'dos mil veinticinco', '2016': 'dos mil dieciséis', '2008': 'dos mil ocho', '1976': 'mil novecientos setenta y seis', '1994': 'mil novecientos noventa y cuatro', '2011': 'dos mil once'}}[lang]
raw, wav = f'{cap}/voice/{toma}_raw.wav', f'{cap}/voice/{toma}.wav'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', raw, '-ac', '1', '-ar', '44100', wav], check=True)
shown = open(f'{cap}/voice/{toma}.txt', encoding='utf-8').read().split()
said, owner = [], []
for i, w in enumerate(shown):
    core = re.sub(r'[^\w]', '', w)
    parts = (SAY[core] if core in SAY else w).replace('-', ' ').split()
    said += parts; owner += [i] * len(parts)
al = align_words(wav, said, lang)
out = {}
for (w, a, b), i in zip(al, owner):
    if i in out: out[i]['end'] = round(b, 2)
    else: out[i] = {'text': shown[i], 'start': round(a, 2), 'end': round(b, 2)}
W = [out[i] for i in sorted(out)]
json.dump(W, open(f'{cap}/voice/{toma}_words.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(f'{len(W)}/{len(shown)} palabras; voz de {W[0]["start"]} a {W[-1]["end"]} s')
