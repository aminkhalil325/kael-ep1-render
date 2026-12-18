#!/usr/bin/env bash
# Lay the eight recorded voice files onto the silent picture at their scene starts.
# usage: bash tools/muxvoice.sh <silent.mp4> <vo-dir> <out.mp4>
# The offsets come from the same durations the episode timeline uses (src/episode/windows.ts, take set), rounded to
# frames and then to milliseconds, so the voice and the picture agree frame for frame instead of drifting.
set -euo pipefail
VIDEO=${1:?need the silent video}; VO=${2:-public/audio/vo}; OUT=${3:?need an output path}
EXPECTED=(28.62 23.13 35.03 17.81 19.20 12.98 18.91 9.57)
FILES=(s01.wav s02.wav s03.wav s04.wav s05.wav s06.wav s07.wav s08.wav)
FPS=30
TOTAL=165.25

# 1. every file must be the trimmed length we measured, or the offsets mean nothing
t=0; i=0; STARTS=()
for f in "${FILES[@]}"; do
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$VO/$f")
  exp=${EXPECTED[$i]}
  if ! awk -v a="$d" -v b="$exp" 'BEGIN{d=a-b; if(d<0)d=-d; exit (d>0.06)?1:0}'; then
    echo "duration mismatch $f: got $d want $exp"; exit 1
  fi
  STARTS+=("$t")
  t=$(awk -v a="$t" -v b="$exp" 'BEGIN{printf "%.2f", a+b}')
  i=$((i+1))
done
echo "sum of the eight files: ${t}s (want ${TOTAL}s)"
awk -v a="$t" -v b="$TOTAL" 'BEGIN{d=a-b; if(d<0)d=-d; exit (d>0.06)?1:0}' || { echo "total mismatch"; exit 1; }

# 2. scene starts in frames (same rounding as the episode), then in ms for adelay
inputs=(); filt=""; labels=""
for idx in "${!FILES[@]}"; do
  inputs+=(-i "$VO/${FILES[$idx]}")
  fr=$(awk -v s="${STARTS[$idx]}" -v f="$FPS" 'BEGIN{printf "%d", int(s*f+0.5)}')
  ms=$(awk -v fr="$fr" -v f="$FPS" 'BEGIN{printf "%d", int(fr*1000/f+0.5)}')
  filt+="[$((idx+1)):a]adelay=${ms}:all=1[a$((idx+1))];"
  labels+="[a$((idx+1))]"
  echo "scene $((idx+1)): start ${STARTS[$idx]}s frame $fr delay ${ms}ms"
done
filt+="${labels}amix=inputs=${#FILES[@]}:normalize=0:dropout_transition=0[aout]"

ffmpeg -y -v error -i "$VIDEO" "${inputs[@]}" -filter_complex "$filt" \
  -map 0:v -map "[aout]" -c:v copy -c:a aac -b:a 192k -ar 44100 -ac 1 -t "$TOTAL" "$OUT"
echo "wrote $OUT"
