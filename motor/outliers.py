"""motor/outliers.py — buscador propio de Shorts que rompen (gratis, sin vidIQ).
Busca Shorts públicos de un tema, lee los últimos Shorts de cada canal que aparece y mide cada video contra la
mediana de SU canal (un 10x en un canal chico enseña más que 1 M en uno gigante). Solo páginas públicas, sin sesión.
Uso:  python motor/outliers.py "money challenge animated" "de 100 a un millón" --canales 25 --min 3
Escribe datos/outliers.json (formato de yt-viral/swipe.py: channel, title, views, url, duration) y muestra el top.
"""
import json, os, statistics, subprocess, sys, argparse
from concurrent.futures import ThreadPoolExecutor

ap = argparse.ArgumentParser()
ap.add_argument('temas', nargs='+'); ap.add_argument('--canales', type=int, default=25)
ap.add_argument('--por-canal', type=int, default=30); ap.add_argument('--min', type=float, default=3.0)
a = ap.parse_args()

def ytdlp(url, n):
    r = subprocess.run([sys.executable, '-m', 'yt_dlp', '--flat-playlist', '-J', '--playlist-end', str(n), url],
                       capture_output=True, text=True, encoding='utf-8')
    try: return (json.loads(r.stdout) or {}).get('entries') or []  # canal sin pestaña de Shorts: null
    except json.JSONDecodeError: return []

# 1) búsqueda con filtro "menos de 4 minutos"; Shorts = hasta 3 min
canales = {}
for tema in a.temas:
    q = tema.replace(' ', '+')
    for e in ytdlp(f'https://www.youtube.com/results?search_query={q}&sp=EgIYAQ%253D%253D', 60):
        if e.get('channel_id') and (e.get('duration') or 999) <= 180: canales.setdefault(e['channel_id'], e.get('channel') or e.get('uploader') or '?')
ids = list(canales)[:a.canales]
print(f'{len(canales)} canales con Shorts en la búsqueda; leo {len(ids)}', file=sys.stderr)

# 2) los últimos Shorts de cada canal (en paralelo)
def shorts(cid):
    return [{'channel': canales[cid], 'title': e.get('title') or '', 'views': e.get('view_count') or 0,
             'url': f"https://youtube.com/shorts/{e['id']}", 'duration': e.get('duration') or 0}
            for e in ytdlp(f'https://www.youtube.com/channel/{cid}/shorts', a.por_canal) if e.get('id')]
with ThreadPoolExecutor(6) as ex: rows = [r for rs in ex.map(shorts, ids) for r in rs]
os.makedirs('datos', exist_ok=True)
json.dump(rows, open('datos/outliers.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)

# 3) múltiplo sobre la mediana del propio canal (mínimo 4 videos, como yt-viral)
top = []
for ch in {r['channel'] for r in rows}:
    vs = [r for r in rows if r['channel'] == ch and r['views'] > 0]
    if len(vs) < 4: continue
    med = statistics.median(r['views'] for r in vs)
    top += [dict(r, mult=r['views'] / med, med=med) for r in vs if med and r['views'] / med >= a.min]
top.sort(key=lambda r: -r['mult'])
for r in top[:25]:
    print(f"{r['mult']:6.1f}x {r['views']:>11,} (mediana {int(r['med']):>9,})  {r['channel'][:20]:<20}  {r['title'][:70]}  {r['url']}")
assert rows, 'yt-dlp no devolvió nada: revisar la conexión o actualizar yt-dlp'
