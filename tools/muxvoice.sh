#!/usr/bin/env bash
# Lay the recorded voice files onto the silent picture at their scene starts.
# usage: bash tools/muxvoice.sh <silent.mp4> <vo-dir> <out.mp4>
# Every number comes from src/episode/timeline.generated.json, which tools/gen_timeline.mjs computes from
# src/episode/windows.ts, so this script holds no copy of a scene start, a scene length or the total.
set -euo pipefail
VIDEO=${1:?need the silent video}; VO=${2:-public/audio/vo}; OUT=${3:?need an output path}
GEN=${GEN:-src/episode/timeline.generated.json}
TOLERANCE=0.06   # seconds a file may differ from its scene before the offsets stop meaning anything

read -r FPS TOTAL ROWS < <(node -e '
const g = JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"));
const rows = g.scenes.map((s) => [s.n, s.firstFrame, (s.endSeconds - s.startSeconds).toFixed(2)].join(":")).join(" ");
console.log([g.fps, g.totalSeconds, rows].join(" "));
' "$GEN")

# 1. every file must be the length its scene says, or the offsets mean nothing
inputs=(); filt=""; labels=""
for row in $ROWS; do
  n=${row%%:*}; rest=${row#*:}; first=${rest%%:*}; want=${rest#*:}
  f=$(printf 's%02d.wav' "$n")
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$VO/$f")
  if ! awk -v a="$d" -v b="$want" -v t="$TOLERANCE" 'BEGIN{d=a-b; if(d<0)d=-d; exit (d>t)?1:0}'; then
    echo "duration mismatch $f: got $d want $want"; exit 1
  fi
  ms=$(awk -v fr="$first" -v f="$FPS" 'BEGIN{printf "%d", int(fr*1000/f+0.5)}')
  inputs+=(-i "$VO/$f")
  filt+="[$n:a]adelay=${ms}:all=1[a$n];"
  labels+="[a$n]"
  echo "scene $n: first frame $first, delay ${ms}ms, file ${d}s (scene ${want}s)"
done
filt+="${labels}amix=inputs=$(( ${#inputs[@]} / 2 )):normalize=0:dropout_transition=0[aout]"

ffmpeg -y -v error -i "$VIDEO" "${inputs[@]}" -filter_complex "$filt" \
  -map 0:v -map "[aout]" -c:v copy -c:a aac -b:a 192k -ar 44100 -ac 1 -t "$TOTAL" "$OUT"
echo "wrote $OUT, ${TOTAL}s at ${FPS} fps"
