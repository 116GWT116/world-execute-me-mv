from PIL import Image,ImageDraw,ImageFont
from reportlab.pdfgen import canvas
import math,random
from math import sin,cos,pi
K='#161518';O='#e35420';P='#fffefa';R='#d52437';G='#d5d3cf'
def font(s,b=False,en=False):
 return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if en else '/usr/share/fonts/opentype/noto/NotoSansCJK-'+('Bold' if b else 'Regular')+'.ttc',s,index=0 if en else 2)
def txt(x,y,s,h,ink=K,b=False,en=False,anchor='lm'):d.text((x,y),s,font=font(h,b,en),anchor=anchor,fill=ink)
def dot(x,y,r,c=K,w=0):d.ellipse((x-r,y-r,x+r,y+r),fill=None if w else c,outline=c,width=w or 1)
def line(pts,c=K,w=2):d.line(pts,fill=c,width=w)
def heart(x,y,r,col=K,w=2):
 line([(x+r*sin(t/100)**3,y-r*(13*cos(t/100)-5*cos(t/50)-2*cos(3*t/100)-cos(t/25))/16) for t in range(630)],col,w)
def actor(x,y,h):
 a=Image.open('front.png').convert('RGBA').resize((int(h*.75),h));im.paste(a,(x,y),a)
def arrow(x,y):d.polygon([(x,y),(x+5,y+60),(x+20,y+46),(x+35,y+69),(x+45,y+62),(x+32,y+39),(x+54,y+39)],fill=K,outline=P,width=2)
def still(k,b):
 global im,d
 im=Image.new('RGB',(1280,720),P if k<83 else 'black');d=ImageDraw.Draw(im)
 if k<=81:
  for j in range(0,1280,44):line([(j,0),(j,720)],G,1);line([(0,j),(1280,j)],G,1)
  for x in (56,1224):
   for y in (52,668):dot(x,y,9,K,2);line([(x-14,y),(x+14,y)]);line([(x,y-14),(x,y+14)]);dot(x,y,3,O)
  line([(56,360),(1224,360)]);line([(640,52),(640,668)])
 if k==78:
  if not b:actor(730,92,542)
  for j in range(210):
   t=j/210
   dot(360+(-260+185*sin(11*t))*(1-t),360+183*sin(16*t)*(1-t),3)
   if b:dot(920+273*cos(20*t)*(1-t),360+202*sin(20*t)*(1-t),5,O)
  dot(360,360,21);dot(920,360,21,O)
 if k==79:
  for j in range(13):
   r=-204+34*j
   for v in [-204,204]:
    line([(640+r-98,360+v+85),(640+r+98,360+v-85)],G)
    line([(640+v-98,360+r+85),(640+v+98,360+r-85)],G)
  for a in [-1,1]:
   x,y=640+a*98,360-a*85
   d.rectangle((x-204,y-204,x+204,y+204),outline=K,width=4)
  dot(640,360,236,K,3);dot(640,360,24)
  p=[(640+(236-j*.24)*cos(j*.021),360+(236-j*.24)*sin(j*.021)) for j in range(821 if b else 70)]
  line(p,O,7);dot(*p[-1],16,O)
 if k==80:
  for u,c in [(0,K),(0 if b else 1.8,O)]:line([(x,360+122*sin(x*.014+u)) for x in range(69,1210)],c,4 if c==O else 9)
  if b:
   for j in range(-18,19):
    t=j*pi/36;x,y=640+303*sin(t),370-265*cos(t)
    line([(x-170*cos(t),y-149*sin(t)),(x+170*cos(t),y+149*sin(t))],K,3)
    if j%2==0:line([(x,y),(x,591)],K,2)
   line([(330,592),(950,592)],K,8)
  d.rectangle((624,330,656,390),fill=P);dot(603,360,19);dot(677,360,19,O)
 if k==81:
  for j in range(10):heart(640,325,303-j*19,K if j%3 else O,3)
  for j in range(18):heart(640+380*cos(j*pi/9),352+255*sin(j*pi/9),45,K)
  d.rectangle((143,289,1137,430),fill=P)
  txt(640,350,'DISTANCE = 0',112,K,True,True,'mm');dot(640,441,16,O);dot(640,441,8)
  d.rectangle((490,510,790,601),fill=K);txt(640,553,'LOOP' if b else 'STOP',63,P,True,True,'mm');arrow(737 if b else 852,570 if b else 632)
 if k==82:
  if not b:
   a=Image.open('out/WorldMV_Faceless.jpg')
   for j in range(9):
    heart(640,347,490-j*45,K,4);x=j%3*480;y=j//3*270
    im.paste(a.crop((x,y,x+480,y+270)).resize((180,101)),(550+int(426*cos(j*pi*2/9)),310+int(268*sin(j*pi*2/9))))
   im.paste(Image.open('title.png').resize((364,205)),(458,258))
  else:
   d.rectangle((41,35,1239,685),outline=K,width=5);line([(42,84),(1238,84)],K,3);txt(1209,60,'×',37,K,True,True,'mm');actor(425,91,604)
 if k==83:
  if not b:line([(85,360),(1195,360)],P,6)
  dot(640,360,8,O)
 if k==84:
  for j in range(12):line([(420,357),(420+38*cos(j*pi/6),357+38*sin(j*pi/6))],P,8)
  dot(420,357,8,O);dot(640,360,8,O)
  if b:
   lay=Image.new('RGB',im.size,'black');ld=ImageDraw.Draw(lay)
   for j in range(35):ld.text((680-j%2*50,48+j*18),'OFFLINE '*10,fill=O if j%4==0 else P,font=font(18,en=True))
   mask=Image.new('L',im.size);mask.paste(Image.open('front.png').convert('RGBA').resize((460,613)).getchannel('A'),(716,56));mask=Image.eval(mask,lambda x:x);im.paste(lay,mask=mask);d.ellipse((903,210,1008,319),fill='black')
  arrow(420 if b else 1210,357 if b else 64)
 if k==85 or (k==86 and not b):im=Image.open('boards/'+str((723 if b else 645) if k==85 else 829)+'.jpg')
 return im.resize((842,474),Image.Resampling.LANCZOS)
data=[
('套准点长成坐标轴','原作剪影入网','两条路径各自收束','10654–10709  从上一镜四枚十字沿纸边引线，横纵轴交于 (640,360)。首帧只留十字，浅灰格距 44。','10709–10792  左侧历史笔迹逐点收束。右侧静态剪影用网点遮罩消隐，橙粒从原像素脱离。','10792–10849  两点停在 (360,360) 和 (920,360)。镜头锁定，下一镜只移动点与网格。'),
('封闭的坐标空间','黑点成为旋转中心','螺旋向内收紧','10849–10904  黑点归中。前后两张方格错开，先画十二条棱，再把剩余点集分配给六面。','10904–10960  黑点不动，半径 236 的黑圆走完一圈。背面线降到前景的四分之一。','10960–11070  橙点沿圆切入，绕 2.75 圈，半径从 236 减到 38。末端切向水平，引出下一镜。'),
('同相以后，切线合笼','只改变相位','切线给出拱顶','11070–11181  振幅 122，黑波固定，橙波相差 1.8 弧度，平滑收至 0。重合处保留黑色细边。','11181–11277  两端向中心成对落线。取半椭圆上的切线形成包络，竖线从切点落到同一底边。','11277–11305  最后四道拱线按七帧间隔闭合，呼应第 77 镜。两点中间擦出一条净白通道。'),
('距离归零，按钮改写','两点重合才压字','同一个外框内换字','11305–11379  笼顶分为左右心瓣，切线向内递归四层。11379 两点重合，公式同帧压下并停 46 帧。','11425–11476  STOP 从原止线显现，11453 按下，原框不动。保留末尾 P，前三个字母在框内排成 LOO。','11476–11540  追入左边的 O，缩放每 48 帧翻倍。由同一台相机进入 82，切点不重置速度。'),
('分形深处的初见','回忆排布示意 · 缩图暂借第十三幕','关窗前保持无五官剪影','11540–11596  第一层以棋盘为主。11596–11651 第二层以存档第四格为主，避开眼部特写。','11651–11706  第三层放 11–14 幕，以钟笼为主。沿同一枝连续放大，外围缩图随画幅裁掉。','11706–11762  最深层窗口接管画幅，保留第一幕领结与花饰位置。沿用无五官的原作正面图。'),
('第二次关窗','CRT 横线','这次留下橙芯','11762–11824  光标尖端落在 (1210,64)，点击时撤去系统红。无五官剪影和窗口一起被压缩。','11824–11879  高度收到原高的 0.5%。11879–11914 再收宽度，水平中线不漂移。','11914–11984  (640,360) 留半径 8 的橙芯。先留黑，再恢复桌面图标和鼠标，光点不闪。'),
('桌面重新显影','沿用第八幕坐标','OFFLINE 只在人物内部显现','11984–12039  对齐第 44 镜，花心 (420,357)，指针 (1210,64)。旧轨迹直接启动，不画辅助线。','12039–12149  文字按行显影，隔行错开半个单词，每四行换橙色。脸部留黑，保留中间的光点。','12149–12205  光标到花心。拟在 12174、12184 双击，图标只反馈两次。最后一拍给启动遮罩。'),
('把初见压进五拍','第一幕 V2 · 原帧 645','第一幕 V2 · 原帧 723','12205–12233  黑白电源与保护层。12233–12261 棋盘压向花心。12261–12289 参数网点由上至下显形。','12289–12316  用圆形遮罩恢复橙色，初始化到 100%。12316–12343 标题落位，菜单从上向下印出。','12343 起直接复用第一幕 V2 第 723 帧起的原画面，跨镜保持 60 fps。此处只交接一次光标。'),
('最后一次按下','第一幕 V2 · 原帧 829，首次出现点击环','下一帧起纯黑，直到声音结束','12344–12449 的原定可用时段与歌词起点冲突。按歌词暂定 12349 按下，原帧 723–829 共 107 帧。','为保留原速，实际需从 12243 倒排。将 85 镜初始化提前到 12104，84 镜双击提前到 12073、12083。','12349 只给一帧点击环，12350 起纯黑。解码音长 211.907 秒，按 12718 帧交付时末尾补约 60 毫秒静音。')]
# Timing priority: keep the approved cut windows and use the available lead-in.
data[6]=(*data[6][:5],'12149–12205  光标到花心，拟在 12166、12176 双击。最后 29 帧预热黑白遮罩，不增加额外提示。')
data[7]=(*data[7][:3],'12205–12213  电源星轮。12213–12220 棋盘对齐花心。12220–12228 参数网点由上至下显形。','12228–12236  圆形遮罩恢复橙色，初始化到 100%。12236–12243 标题落位，菜单从上向下印出。','12243 起复用第一幕 V2 第 723 帧起的原画面，跨镜保持 60 fps。若要读清启动细节，优先采用下页长版。')
data[7]=('启动与光标共用五拍',*data[7][1:])
data[8]=(*data[8][:3],'歌词时间 205.811 秒对应 12349 帧，暂作按下点。原帧 723–829 共 107 帧，须从 12243 原速回放。','推荐长版可提前 55 帧启动，双击改在 12111、12121，12150–12243 按 18／19／19／19／18 帧分五步。',data[8][-1])
cuts=[10654,10849,11070,11305,11540,11762,11984,12205,12344,12718]
pdf=canvas.Canvas('out/WorldMV_14-15_Faceless.pdf',pagesize=(960,540))
for j,(name,l,r,*rows) in enumerate(data):
 k=j+78;left,right=still(k,0),still(k,1)
 im=Image.new('RGB',(1920,1080),P);d=ImageDraw.Draw(im)
 txt(86,58,'WORLD   /   ACT '+('14     +     GEOMETRY' if k<82 else '15     +     FOREVER'),24,O,True,True)
 txt(1834,58,f'{cuts[j]} – {cuts[j+1]}    /    {cuts[j+1]-cuts[j]} F     •     60 FPS',23,K,True,True,'rm')
 txt(82,143,str(k),85,O,True,True);txt(231,140,name,59,K,True)
 for x,p,h in [(86,left,l),(992,right,r)]:
  im.paste(p,(x,216));d.rectangle((x,216,x+842,690),outline=K,width=2);txt(x,727,h,25,K,True)
 line([(86,771),(1834,771)],K,3)
 for a,s in enumerate(rows):
  txt(86,821+a*66,'0'+str(a+1),28,O,True,True);txt(160,820+a*66,s,27)
 txt(86,1036,'镜头设计稿   /   区间左闭右开   /   1280 × 720 设计坐标   /   上游原始轨迹与末次人声起音待核',20,'#625e56')
 txt(1834,1036,f'{j+1:02}   /   09',20,K,True,True,'rm')
 im.save(f'boards/b{k}.jpg',quality=94);pdf.drawImage(f'boards/b{k}.jpg',0,0,960,540);pdf.showPage()
pdf.save()
