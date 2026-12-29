set -e
python3 r.py 0 0 600 & A=$!; python3 r.py 1 600 1200 & B=$!; wait $A; wait $B
ffmpeg -y -v error -f concat -i l.txt -i m.wav -i v.wav -filter_complex "[2:a]highpass=f=80,loudnorm=I=-17:TP=-2,aresample=44100,aformat=channel_layouts=stereo,asplit[v][k];[1:a]volume=-9dB[m];[m][k]sidechaincompress=threshold=.02:ratio=5:attack=60:release=700[d];[v][d]amix=2:normalize=0,alimiter=limit=.9:level=false[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t 40 -movflags +faststart "$1"
