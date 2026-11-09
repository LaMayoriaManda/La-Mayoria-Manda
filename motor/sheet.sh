#!/bin/bash
# hoja de contactos: sheet.sh salida.jpg img1 img2 …  (6 por fila)
out=$1; shift; n=$#; cols=${COLS:-6}; rows=$(( (n + cols - 1) / cols ))
args=(); for f in "$@"; do args+=(-i "$f"); done
ffmpeg -y -v error "${args[@]}" -filter_complex "$(for i in $(seq 0 $((n-1))); do printf '[%d]scale=360:640[s%d];' $i $i; done)$(for i in $(seq 0 $((n-1))); do printf '[s%d]' $i; done)xstack=inputs=$n:layout=$(for i in $(seq 0 $((n-1))); do printf '%d_%d' $(( (i % cols) * 360 )) $(( (i / cols) * 640 )); [ $i -lt $((n-1)) ] && printf '|'; done):fill=black" -q:v 3 "$out"
