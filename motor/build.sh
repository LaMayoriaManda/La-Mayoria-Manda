#!/bin/bash
# motor/build.sh — construye un capítulo completo con UN comando:   ./motor/build.sh cap6
# Requisitos: la carpeta del capítulo con ep.js + index.html, y la voz en <cap>/voice/mako_raw.wav.
# TEMPO=1.1 ./motor/build.sh en2  → acelera la voz un 10 % sin cambiar el tono (para que el video no pase de ~55 s).
#   Para que quede fijo en ese capítulo:  echo 1.12 > en2/voice/tempo
# Voz: ver motor/VOZ.md (guion con motor/guion.py → AI Studio → GitHub → voice/mako_raw.wav).
# Pasos: guion → alinear voz (palabra por palabra) → sincronizar → render en paralelo → audio → video final + miniatura.
set -euo pipefail
cd "$(dirname "$0")/../$1"
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
J=${JOBS:-$(nproc)}
TEMPO=${TEMPO:-$(cat voice/tempo 2>/dev/null || echo 1)}   # velocidad de la voz guardada por capítulo (en2: 1.12)
mkdir -p out stills
echo "== 1/6 guion";        node ../motor/render.js dump && python3 ../motor/guion.py > /dev/null
echo "== 2/6 voz";          ffmpeg -y -v error -i voice/mako_raw.wav -af atempo=$TEMPO -ac 1 -ar 44100 -sample_fmt s16 voice/mako.wav
                            python3 ../motor/align.py > out/align.txt; tail -1 out/align.txt
echo "== 3/6 sincronía";    python3 ../motor/warp.py > out/warp.txt; head -1 out/warp.txt
echo "== 4/6 video ($J procesos)"
for i in $(seq 0 $((J-1))); do node ../motor/render.js v $i $J & done; wait
for i in $(seq 0 $((J-1))); do [ -f out/part_$i.mp4 ] || { echo "falta out/part_$i.mp4"; exit 1; }; echo "file 'part_$i.mp4'"; done > out/list.txt
ffmpeg -y -v error -f concat -safe 0 -i out/list.txt -c copy out/video.mp4
echo "== 5/6 audio";        python3 ../motor/audio.py out/audio_final.wav
echo "== 6/6 final";        ffmpeg -y -v error -i out/video.mp4 -i out/audio_final.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart out/final.mp4
node ../motor/render.js thumb
ffmpeg -nostats -i out/final.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2 | tr -s " " | paste -sd" " | sed "s/^/volumen (meta −14 LUFS, pico < −1 dB):/" || true
python3 ../motor/medir.py || true
# cuadros quietos: tramos de 0,4 s o más sin cambio de imagen (ESTUDIO_SHORTS.md 13.4; meta: ninguno, salvo una pausa a propósito)
QUIETOS=$(ffmpeg -nostats -i out/final.mp4 -map 0:v -vf "freezedetect=n=-60dB:d=0.4" -f null - 2>&1 | grep -oE "freeze_(start|duration): [0-9.]+" | awk '{print $2}' | paste -d" " - - | awk '{printf "en el s %.1f (%.1f s) · ", $1, $2}' || true)
echo "cuadros quietos ≥ 0,4 s (meta: ninguno): ${QUIETOS:-ninguno}"
ffprobe -v error -show_entries format=duration -of csv=p=0 out/final.mp4 | xargs printf "listo: out/final.mp4 (%.1f s) + out/miniatura.jpg\n"
