set -eo pipefail
mkdir -p out
printf 'file s08.mp4\nfile s09.mp4\nfile s10.mp4\n' > cuts.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i cuts.txt -c copy all.mp4
function soundtrack(){
ffmpeg -y -loglevel error -i "$1.mp4" -i music.mp3 -map 0:v -map 1:a -af "atrim=start_sample=$(($2*735)):end_sample=$(($3*735)),asetpts=PTS-STARTPTS" -c:v copy -c:a aac -b:a 256k -movflags +faststart "out/WorldMV_$4_1080p60.mp4"
}
soundtrack s08 6224 7110 Act08
soundtrack s09 7110 7539 Act09
soundtrack s10 7539 8882 Act10
soundtrack all 6224 8882 Acts08-10
for f in out/*mp4;do echo "$f"; ffprobe -v error -show_entries stream=nb_frames,duration,avg_frame_rate,width,height,start_time -of compact "$f";done
