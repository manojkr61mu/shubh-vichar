#!/bin/bash
# bash make.sh N audio          voices, music, tl.json (prints every line's start time)
# bash make.sh N shot t1 t2 ..  test frames -> preview.jpg
# bash make.sh N all            full render -> out.mp4 (run in background, about 22 min on 2 cores)
set -e; cd "$(dirname "$0")"; N=$(printf %02d "$1"); C=$2; shift 2
[ -d node_modules/three ] || npm i --silent --no-save three@0.185 esbuild @fontsource/baloo-2 || npm i --silent --no-save three esbuild @fontsource/baloo-2
python3 -c "import piper,soundfile,numpy" 2>/dev/null || pip install -q --break-system-packages --root-user-action=ignore piper-tts soundfile numpy
python3 -c "import playwright" 2>/dev/null || pip install -q --break-system-packages --root-user-action=ignore playwright
for m in rohan pratham priyamvada; do [ -d voices/x_$m ] || { mkdir -p voices/tmp_$m; curl -sSfL -m 300 https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-hi_IN-$m-medium.tar.bz2 | tar xj -C voices/tmp_$m; mv voices/tmp_$m voices/x_$m; }; done
[ "$C" = audio ] && { python3 -W ignore audio.py $N; python3 -c "
import json
for l in json.load(open('tl.json'))['lines']: print(round(l['start'],2),round(l['end'],2),l['scene'],l['who'],l['cap'])"; exit; }
cat engine_a.js episodes/ep$N.js engine_b.js > ep.js
if [ "$C" = shot ]; then rm -f s[0-9][0-9].jpg; python3 render.py shot "$@"; montage s[0-9][0-9].jpg -tile 6x -geometry 400x711+3+3 preview.jpg; exit; fi
npx esbuild ep.js --bundle --minify --format=iife --outfile=b.js --log-level=error
rm -f sc_*.mp4 tmp_*.mp4 out.mp4
F=${FRAMES:-$(python3 -c "import json;print(round(json.load(open('tl.json'))['dur']*30))")}; H=$((F/2)); P=""; Q=""
for ((a=0;a<H;a+=270)); do z=$((a+270)); P="$P $a-$((z<H?z:H))"; done; for ((a=H;a<F;a+=270)); do z=$((a+270)); Q="$Q $a-$((z<F?z:F))"; done
python3 render.py go $P & A=$!; python3 render.py go $Q; wait $A
ls sc_*.mp4 | sed "s/^/file /" > l.txt
ffmpeg -v error -y -f concat -i l.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 -c:a aac -b:a 192k -movflags +faststart tmp_out.mp4 && mv tmp_out.mp4 out.mp4
ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of compact out.mp4; D=$(python3 -c "import json;print(json.load(open('tl.json'))['dur']/23.5)")
ffmpeg -v error -y -i out.mp4 -vf "fps=1/$D,scale=270:-1,tile=8x3" -frames:v 1 preview.jpg; echo DONE
