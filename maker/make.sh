#!/bin/bash
# usage: maker/make.sh YYYY-MM-DD   (reads days/DATE.json, writes videos/DATE.mp4)
set -e
cd "$(dirname "$0")"; DAY=$1
[ -d node_modules/@fontsource/rozha-one ] || npm i --silent --no-save @fontsource/tiro-devanagari-hindi @fontsource/rozha-one
python3 -c "import piper" 2>/dev/null || pip install -q --break-system-packages --root-user-action=ignore piper-tts
python3 -c "import playwright,scipy" || pip install -q --break-system-packages playwright scipy numpy
if [ ! -d mdl_rohan ]; then mkdir mdl_rohan; curl -sSfL -m 300 https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-hi_IN-rohan-medium.tar.bz2 | tar xj -C mdl_rohan; fi
python3 check.py ../days/$DAY.json
[ -f m.wav ] || python3 m.py
python3 tts.py; python3 voice.py | tee timing.txt
python3 - <<'P'
end=[4.6,12.35,19.9,27.1,34.4,39]
for l in open('timing.txt'):
    i,a,b=l.split()
    assert float(b)<=end[int(i)],f'screen {i} speech ends at {b}s, limit {end[int(i)]}s: shorten that thought'
print('timing ok')
P
bash mix.sh ../videos/$DAY.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv ../videos/$DAY.mp4
ffmpeg -y -v error -i ../videos/$DAY.mp4 -vf "fps=1/6.8,scale=270:-1,tile=6x1" -frames:v 1 preview.jpg
echo DONE videos/$DAY.mp4
