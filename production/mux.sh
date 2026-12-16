set -euo pipefail
ffmpeg -loglevel error -y -i picture.mp4 -c copy -f segment -segment_frames 886 -reset_timestamps 1 part%d.mp4
function mux(){
 local count=$(($3-$2))
 ffmpeg -loglevel error -y -i "$4.mp4" -i music.mp3 -map 0:v -map 1:a -af "atrim=start_sample=$(($2*735)):end_sample=$(($3*735)),asetpts=PTS-STARTPTS,apad=whole_len=$((count*735)),atrim=end_sample=$((count*735))" -c:v copy -c:a aac -b:a 320k -movflags +faststart "out/WorldMV_$1_1080p60.mp4"
}
mux Acts14-15 10654 12718 picture
mux Act14 10654 11540 part0
mux Act15 11540 12718 part1
