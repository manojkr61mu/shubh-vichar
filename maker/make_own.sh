#!/bin/bash
# own-voice video: maker/make_own.sh RECORDING YYYY-MM-DD  (reads days/own-DATE.json)
set -e
REC=$(realpath "$1"); cd "$(dirname "$0")"; DAY=$2
python3 own.py "$REC" ../days/own-$DAY.json
export DUR=$(cat dur.txt) MUSIC=$(python3 -c "import json;print(json.load(open('../days/own-$DAY.json'))['music'])")
python3 m.py; N=$(python3 -c "print(int($DUR*30))"); H=$((N/2))
python3 r.py 0 0 $H & A=$!; python3 r.py 1 $H $N & B=$!; wait $A; wait $B
ffmpeg -y -v error -f concat -i l.txt -i m.wav -i v.wav -filter_complex "[2:a]loudnorm=I=-15.5:TP=-1.5:LRA=7,aresample=44100,aformat=channel_layouts=stereo,asplit[v][k];[1:a]volume=-9dB[m];[m][k]sidechaincompress=threshold=.02:ratio=6:attack=60:release=600[d];[v][d]amix=2:normalize=0,alimiter=limit=.9:level=false[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t $DUR -movflags +faststart ../videos/$DAY.mp4
echo DONE $DUR
