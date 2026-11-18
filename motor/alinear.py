# motor/alinear.py (desde la raíz:  python motor/alinear.py cap11 cuerpo es "texto…") <cap> <toma> <lang> "<texto>"  → <cap>/voice/<toma>.wav (44,1 kHz) y <toma>_words.json; imprime huecos > 0,3 s
import json, subprocess, sys
sys.path.insert(0, 'motor'); from fa import align_words
cap, toma, lang, texto = sys.argv[1:5]
raw, wav = f'{cap}/voice/{toma}_raw.wav', f'{cap}/voice/{toma}.wav'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', raw, '-ac', '1', '-ar', '44100', wav], check=True)
words = texto.split()
al = align_words(wav, words, lang)
out = [{'text': w, 'start': round(a, 2), 'end': round(b, 2)} for w, a, b in al]
json.dump(out, open(f'{cap}/voice/{toma}_words.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(f'{len(out)}/{len(words)} palabras; voz de {out[0]["start"]} a {out[-1]["end"]} s')
for p, q in zip(out, out[1:]):
    if q['start'] - p['end'] > .3: print(f"  hueco {q['start'] - p['end']:.2f} s tras «{p['text']}» ({p['end']})")
