set -eo pipefail
mkdir -p out
printf 'file s12.mp4\nfile s13.mp4\n' > cuts.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i cuts.txt -c copy all.mp4
function soundtrack(){
ffmpeg -y -loglevel error -i "$1.mp4" -i music.mp3 -map 0:v -map 1:a -af "atrim=start_sample=$(($2*735)):end_sample=$(($3*735)),asetpts=PTS-STARTPTS" -c:v copy -c:a aac -b:a 320k -movflags +faststart "out/WorldMV_Faceless_$4_1080p60.mp4"
}
soundtrack s13 9769 10654 Act13
soundtrack all 9547 10654 Acts12-13
for f in out/*mp4;do echo "$f"; ffprobe -v error -show_entries stream=nb_frames,duration,avg_frame_rate,width,height,start_time -of compact "$f";done
