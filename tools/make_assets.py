#!/usr/bin/env python3
"""Generate print.png and demo.gif (PIL only, offline, deterministic)."""
import os, math
from PIL import Image, ImageDraw, ImageFont
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..")
ACC="#34d399"; ACC2="#38bdf8"; HERO="bars"; N=1841; TITLE="Carbon Footprint Trip Lab"
def font(s,b=False):
    p="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if b else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p,s) if os.path.exists(p) else ImageFont.load_default()
def hx(c): return tuple(int(c[i:i+2],16) for i in (1,3,5))
def frame(t=0.0):
    W,H=1200,750; img=Image.new("RGB",(W,H),(7,11,20)); d=ImageDraw.Draw(img,"RGBA")
    for y in range(H): d.line([(0,y),(W,y)],fill=(7+int(8*y/H),11+int(12*y/H),20+int(18*y/H)))
    d.ellipse([-200,-240,430,300],fill=hx(ACC)+(52,)); d.ellipse([830,430,1380,920],fill=hx(ACC2)+(42,))
    d.rounded_rectangle([48,34,640,92],28,fill=(255,255,255,16),outline=(255,255,255,45))
    d.text((74,50),f"ARA {N} · {TITLE}"[:44],font=font(24,True),fill=(235,248,255))
    for i,lab in enumerate(["EN","PT","ES"]):
        x=920+i*76; on=(i==int(t*3)%3)
        d.rounded_rectangle([x,38,x+62,88],24,fill=hx(ACC)+(255,) if on else (255,255,255,16))
        d.text((x+16,52),lab,font=font(20,True),fill=(8,16,24) if on else (220,230,240))
    # hero panel
    d.rounded_rectangle([48,130,700,620],28,fill=(255,255,255,13),outline=(255,255,255,40))
    if HERO=="cafe":
        for x in range(80,690,52): d.line([(x,150),(x,600)],fill=(255,255,255,22))
        for y in range(170,610,52): d.line([(66,y),(684,y)],fill=(255,255,255,22))
        for i,(x,y,c) in enumerate([(150,250,"Lisbon"),(330,430,"Chiang Mai"),(500,220,"Mexico City"),(610,420,"Tbilisi")]):
            r=13+int(4*math.sin(t*6+i)); d.ellipse([x-r,y-r,x+r,y+r],fill=hx(ACC)+(255,)); d.text((x+18,y-11),c,font=font(19,True),fill=(235,248,255))
        d.rounded_rectangle([250,470,520,580],14,fill=(11,22,38,255),outline=hx(ACC)+(255,),width=3)
        d.text((300,510),"cafe wifi · 180 Mbps",font=font(21,True),fill=hx(ACC)+(255,))
    elif HERO=="train":
        d.rounded_rectangle([110,160,640,560],150,fill=(10,31,22,255),outline=hx(ACC)+(255,),width=5)
        d.ellipse([470,215,545,290],fill=hx(ACC)+(255,))
        off=int(24*math.sin(t*3)); d.ellipse([-60+off,380,430+off,640],fill=(20,83,45,255)); d.ellipse([300-off,430,760-off,680],fill=(5,46,22,255))
        for x in range(130,630,46): d.rectangle([x,528,x+28,536],fill=hx(ACC)+(255,))
    elif HERO=="bars":
        for i,(m,v) in enumerate([("walk/bike",0),("train",32),("bus",75),("ferry",120),("car",165),("flight",215)]):
            y=190+i*68; d.text((86,y+6),m,font=font(20,True),fill=(220,230,240))
            d.rounded_rectangle([230,y,640,y+34],17,fill=(255,255,255,18))
            bw=max(10,int(400*v/215*(0.4+0.6*t))); d.rounded_rectangle([230,y,230+bw,y+34],17,fill=hx(ACC)+(255,))
            d.text((648,y+6),str(v),font=font(19,True),fill=hx(ACC)+(255,))
    elif HERO=="card":
        d.rounded_rectangle([110,200,300,470],26,fill=(20,27,8,255),outline=hx(ACC)+(255,),width=4)
        for k in range(3):
            r=26+k*30+int(6*math.sin(t*8-k)); d.ellipse([205-r,335-r,205+r,335+r],outline=hx(ACC)+(150,))
        d.rounded_rectangle([360-int(30*t),250,660-int(30*t),450],26,fill=hx(ACC)+(255,))
        d.text((392-int(30*t),282),"ARA PASS",font=font(34,True),fill=(26,20,0)); d.text((392-int(30*t),390),".... 1842",font=font(24,True),fill=(26,20,0))
    else:
        d.rounded_rectangle([90,160,660,540],36,fill=(8,10,36,255),outline=hx(ACC)+(255,),width=5)
        d.ellipse([510,200,585,275],fill=(224,231,255,255))
        for i in range(46):
            x=120+(i*53)%510; y=185+(i*37)%280
            if (i+int(t*10))%3: d.ellipse([x,y,x+5,y+5],fill=(255,255,255,235))
        for x in range(110,650,52): d.rectangle([x,492,x+30,498],fill=hx(ACC)+(255,))
    # KPI cards
    for i,(v,l) in enumerate([("127.0.0.1","local only"),("EN·PT·ES","trilingual"),("0","dependencies")]):
        y=140+i*150; d.rounded_rectangle([740,y,1152,y+128],26,fill=(255,255,255,13),outline=(255,255,255,40))
        d.text((772,y+24),v,font=font(40,True),fill=hx(ACC)+(255,)); d.text((772,y+82),l,font=font(19),fill=(170,186,205))
    d.text((52,668),f"127.0.0.1:18410 · TypeScript stdlib · offline demo",font=font(20),fill=(140,160,180))
    return img
os.makedirs(os.path.join(ROOT,"assets"),exist_ok=True)
frame(0.65).save(os.path.join(ROOT,"assets","print.png"))
frames=[frame(i/11) for i in range(12)]
frames[0].save(os.path.join(ROOT,"assets","demo.gif"),save_all=True,append_images=frames[1:],duration=180,loop=0)
print("assets ok")
