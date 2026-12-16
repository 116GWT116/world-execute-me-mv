#!/usr/bin/env bash
set -euo pipefail
mkdir -p out frames
# Retain the exact frame order from the V2 opening.
sel=$(python3 - <<'PY'
clips=[(25,64,18),(251,314,19),(393,439,19),(546,602,19),(613,696,18)]
frames=[a+round((b-a)*i/(l-1)) for a,b,l in clips for i in range(l)]
assert len(set(frames))==93
print('+'.join('eq(n,%d)'%n for n in frames)+'+between(n,723,829)')
PY
)
function scene(){
 RANGE="$1" node film.js | ffmpeg -loglevel error -f rawvideo -pix_fmt rgba -video_size 1920x1080 -r 60 -i - -vf 'scale=out_color_matrix=bt709' -pix_fmt yuv420p -f rawvideo -
}
function reel(){
 scene 10654-11540
 scene 11540-12150
 ffmpeg -v error -i boot.mp4 -vf "select='$sel'" -fps_mode passthrough -an -pix_fmt yuv420p -f rawvideo -
 ffmpeg -v error -f lavfi -i color=black:s=1920x1080:r=60 -frames:v 368 -pix_fmt yuv420p -f rawvideo -
}
reel | ffmpeg -v error -y -f rawvideo -pix_fmt yuv420p -video_size 1920x1080 -r 60 -i - -c:v libx264 -threads 5 -crf 14 -preset fast -g 120 -force_key_frames 'expr:eq(n,886)+eq(n,1696)' -colorspace bt709 -color_trc bt709 -color_primaries bt709 -video_track_timescale 60000 picture.mp4
test "$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 picture.mp4)" = 2064
bash mux.sh
