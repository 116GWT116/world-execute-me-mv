"""python compare.py reference.mp4 candidate.mp4 > shots.csv  (pip install opencv-python)"""
import sys,re,csv
from pathlib import Path
import cv2
markers=re.findall(r'^\*\*镜 (\d+) · (\d+):([\d.]+)-',Path(__file__).with_name('PROMPTS.md').read_text(encoding='utf-8-sig'),re.M)
starts=[round((int(m)*60+float(s))*60) for _,m,s in markers]+[12718]
assert len(markers)==86 and starts[0]==0 and all(a<b for a,b in zip(starts,starts[1:]))
videos=[cv2.VideoCapture(x) for x in sys.argv[1:]]
if len(videos)!=2 or any(not v.isOpened() or abs(v.get(cv2.CAP_PROP_FPS)-60)>.001 or int(v.get(cv2.CAP_PROP_FRAME_COUNT))!=12718 for v in videos):
    sys.exit('Expected two 12718-frame 60 fps movies')
out=csv.writer(sys.stdout,lineterminator='\n')
out.writerow(['shot','start','end_exclusive','mean_abs_bgr','peak_abs_bgr','peak_frame','exact_frames'])
for i,(a,b) in enumerate(zip(starts,starts[1:]),1):
    errors=[]
    for n in range(a,b):
        frames=[v.read()[1] for v in videos]
        if any(f is None or f.shape!=(1080,1920,3) for f in frames):
            sys.exit(f'Bad frame {n}')
        errors.append(sum(cv2.mean(cv2.absdiff(*frames))[:3])/3)
    out.writerow([i,a,b,round(sum(errors)/len(errors),4),round(max(errors),4),a+errors.index(max(errors)),errors.count(0)])
for v in videos:v.release()
