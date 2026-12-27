from PIL import Image,ImageFilter
from pathlib import Path
import numpy as np, json
from scipy.ndimage import gaussian_filter
from contourpy import contour_generator
from sys import argv
# Source: AKeyCap Love Story R3 Base Kit (2200 x 2200), not R1 or R2.
# Usage: python tools/love-story-legends.py /path/to/akeycap-retro-love-story-pbt-keycap-set-7.jpg
r1='--r1' in argv[2:]
img=Image.open(argv[1]).convert('RGB')
assert img.size==((2000,2000) if r1 else (2200,2200)), 'Use the full-size kit image'
SX,SY,TX,TY=(2000/1100,2000/1100,0,0) if r1 else (2.33044671,2.33016432,56.58216546,410.897794)
# Coordinates in the enlarged inspection crop; include only each top face's lettering area.
data={}
BLACK='#242326'; BROWN='#665045'; CREAM='#e5ded2'; GOLD='#e49a5e'
def key(id,x,y,w,h,cap,kind='light'):
    data[id]=((40+(x-w/2)/2,17+(y-h/2)/2,40+(x+w/2)/2,17+(y+h/2)/2),cap,kind)
def row(ids,x,y,step,w,h,cap,kind):
    for i,id in enumerate(ids):key(id,x+i*step,y,w,h,cap,kind)
key('esc',41,35,39,26,BLACK)
for j,start in enumerate([169,502,830]):
    for i in range(4):key('f'+str(j*4+i+1),start+i*71,41,38,27,BROWN if j!=1 else BLACK,'brown' if j!=1 else 'light')
row(['prtsc','scrlk','pause'],1147,38,71,37,29,BLACK,'light')
row(['grave']+list('1234567890')+['minus','equal'],43,146,71.5,43,47,CREAM,'cream')
key('bksp',1003,146,99,41,BROWN,'brown')
key('tab',59,222,60,44,BROWN,'brown')
row(list('qwertyuiop')+['lbracket','rbracket'],146,217,71.5,44,52,BLACK,'letters')
key('backslash',1029,219,36,47,BROWN,'brown')
key('caps',57,288,74,45,BROWN,'brown')
row(list('asdfghjkl')+['semicolon','quote'],165,286,71.5,48,53,BLACK,'letters')
key('enter',994,286,127,45,GOLD,'gold')
key('lshift',94,354,128,40,BROWN,'brown')
row(list('zxcvbnm')+['comma','period','slash'],208,354,71.5,47,51,BLACK,'letters')
key('rshift',985,356,159,40,BROWN,'brown')
for id,x,cap in [('lctrl',58,BLACK),('lwin',137,BLACK),('lalt',229,BLACK),('ralt',767,BLACK),('rwin',848,CREAM),('menu',939,BLACK),('rctrl',1030,BLACK)]:
    key(id,x,423,49,46,cap,'cream' if cap==CREAM else 'light')
key('space',490,423,414,43,CREAM,'cream')
row(['ins','home','pgup'],1150,144,72,48,38,BLACK,'light')
row(['del','end','pgdn'],1150,216,72,48,38,BLACK,'light')
key('up',1221,358,37,42,BROWN,'arrow')
for id,x in [('left',1149),('down',1221),('right',1290)]:key(id,x,428,45,38,BROWN,'arrow')
row(['numlk','kpslash','kpstar','kpminus'],1416,138,69,40,43,BROWN,'brown')
for j,ids in enumerate([['kp7','kp8','kp9'],['kp4','kp5','kp6'],['kp1','kp2','kp3']]):row(ids,1411,214+j*73,70,57,51,BLACK,'light')
key('kp0',1444,425,66,34,BLACK)
key('kpdot',1552,425,40,34,BLACK)
key('kpplus',1617,246,31,34,BROWN,'brown')
data['kpenter']=((838,187,863,236),GOLD,'portrait')
data['isoenter']=((502,320,533,374),BROWN,'portrait')
data['heart']=((153,320,178,343),CREAM,'gold')
if r1:
    data={}
    GREEN='#263b34'
    def add(id,x,y,w,h,cap,kind):
        data[id]=((x-w/2,y-h/2,x+w/2,y+h/2),cap,kind)
    def line(ids,x,y,step,w,h,cap,kind):
        for i,id in enumerate(ids):add(id,x+step*i,y,w,h,cap,kind)
    add('esc',67,282,24,17,BLACK,'light')
    for j,x in enumerate((154,350,548)):
        for i in range(4):add('f'+str(j*4+i+1),x+i*43,289,31,24,BROWN,'brown')
    line(['prtsc','scrlk','pause'],740,286,43,29,25,BLACK,'light')
    add('grave',69,343,29,29,GREEN,'green')
    line(list('1234567890')+['minus','equal'],111,344,43,29,30,CREAM,'cream')
    add('bksp',653,345,64,28,GREEN,'green')
    add('tab',79,384,47,26,BROWN,'brown')
    line(list('qwertyuiop'),132,385,43,27,29,GREEN,'green')
    line(['lbracket','rbracket'],564,385,42,27,29,BLACK,'light')
    add('backslash',664,385,50,27,CREAM,'cream')
    add('caps',83,425,54,30,BROWN,'brown')
    line(list('asdfghjkl'),146,427,43,27,30,GREEN,'green')
    line(['semicolon','quote'],533,426,43,27,29,BLACK,'light')
    add('enter',648,428,79,31,GOLD,'gold')
    add('lshift',91,472,64,26,BLACK,'sticker')
    line(list('zxcvbnm'),169,469,43,27,29,GREEN,'green')
    line(['comma','period','slash'],470,469,43,27,29,BLACK,'light')
    add('rshift',637,472,87,26,BROWN,'brown')
    for id,x,cap,kind in [('lctrl',74,GOLD,'gold'),('lwin',126,BLACK,'light'),('lalt',185,GOLD,'gold'),
      ('ralt',508,GOLD,'gold'),('rwin',562,BLACK,'light'),('menu',616,GOLD,'gold'),('rctrl',669,GOLD,'gold'),('fn',616,GOLD,'gold')]:
        add(id,x,510,37,29,cap,kind)
    add('space',345,510,255,31,BROWN,'brown')
    line(['ins','home','pgup'],739,344,43,32,28,BROWN,'light')
    line(['del','end','pgdn'],739,383,43,32,28,BROWN,'light')
    add('up',781,471,24,25,BROWN,'arrow')
    line(['left','down','right'],740,512,43,30,27,BROWN,'arrow')
    line(['numlk','kpslash','kpstar','kpminus'],886,344,43,30,29,BLACK,'light')
    for j,ids in enumerate([['kp7','kp8','kp9'],['kp4','kp5','kp6'],['kp1','kp2','kp3']]):
        line(ids,886,386+j*42,43,29,29,BROWN,'arrow')
    add('kp0',906,512,72,29,BLACK,'light');add('kpdot',971,512,24,25,CREAM,'cream')
    add('kpplus',1017,407,27,40,GREEN,'light');add('kpenter',1017,488,27,64,GOLD,'portrait')

def outline(pts):
    if len(pts)<8:return pts
    a=pts[0]
    k=int(np.argmax(np.sum((pts-a)**2,axis=1)))
    tail=np.vstack((pts[k:],a))
    def simplify(seq):
        p,q=seq[0],seq[-1]
        d=q-p
        norm=max(1e-8,np.linalg.norm(d))
        v=seq-p
        dist=np.abs(v[:,0]*d[1]-v[:,1]*d[0])/norm
        i=int(np.argmax(dist))
        if dist[i]<.36 or i in (0,len(seq)-1):return seq[[0,-1]]
        return np.vstack((simplify(seq[:i+1])[:-1],simplify(seq[i:])))
    return np.vstack((simplify(pts[:k+1])[:-1],simplify(tail)[:-1]))

def paths(box, kind, key_id=None):
    src=img.crop(tuple(round(k*v+b) for v,k,b in zip(box,[SX,SY,SX,SY],[TX,TY,TX,TY])))
    patch=np.asarray(src).astype(float)
    rr,gg,bb=np.moveaxis(patch,-1,0); val=(rr+gg+bb)/3
    smooth=np.asarray(Image.fromarray(val.astype('uint8')).filter(ImageFilter.GaussianBlur(5.1))).astype(float)
    if kind=='redmotif':
        m=np.where((rr-gg>19)&(rr-bb>14)&(rr>46),5,0)
    elif kind=='ochre':
        m=np.where((rr-gg>10)&(gg-bb>14)&(rr>67),6,0)
    elif kind=='cream':
        m=np.where((smooth-val>12)&(val<165),1,0)
    elif kind=='brown':
        m=np.where((smooth-val>6)&(val<np.quantile(val,.58)-4),1,0)
        m=np.where((gg-rr>3)&(val<100)&(smooth-val>4),4,m)
    elif kind=='arrow':
        m=np.where((smooth-val>4)&(val<65),1,0)
    elif kind=='green':
        m=np.where((smooth-val>4)&(val<65),1,0)
        m=np.where((val>102)&(val-smooth>7),2,m)
        m=np.where((rr-gg>24)&(gg<55)&(rr>46),5,m)
    elif kind=='sticker':
        m=np.where((val>130),2,0)
        m=np.where((val<115)&(smooth>140),1,m)
    elif kind=='portrait':
        m=np.where((smooth-val>7)&(val<137),1,0)
        m=np.where((rr-gg>24)&(gg<55)&(rr>46),5,m)
    elif kind=='gold':
        m=np.where((smooth-val>11)&(val<107),1,0)
        m=np.where((rr-gg>24)&(gg<55)&(rr>46),5,m)
    else:
        m=np.where((val>100)&(val-smooth>7),2,0)
        if kind=='letters':m=np.where((val>47)&(val<140)&(rr-bb>8)&(rr-gg>2)&(val-smooth>5),3,m)
        m=np.where((rr-gg>23)&(rr-bb>38)&(rr>90)&(gg>bb+9)&(val-smooth>4),6,m)
        m=np.where((gg>rr+3)&(gg>bb+13)&(gg>62)&(val-smooth>4),4,m)
        m=np.where((rr-gg>25)&(rr>62)&(gg<57)&(val-smooth>1),5,m)
    if key_id=="bksp":
        # The eyes and tear are monochrome; do not retain tiny coloured reflections.
        m=np.where(m==1,1,0)
    # Discard outlines or shading connected to the crop boundaries.
    seen=set(); h,w=m.shape
    for y,x in zip(*np.where(m>0)):
        if (y,x) in seen:continue
        comp=[]; pending=[(y,x)]; seen.add((y,x))
        while pending:
            yy,xx=pending.pop(); comp.append((yy,xx))
            for Y,X in ((yy-1,xx),(yy+1,xx),(yy,xx-1),(yy,xx+1)):
                if 0<=Y<h and 0<=X<w and m[Y,X] and (Y,X) not in seen:
                    seen.add((Y,X)); pending.append((Y,X))
        ys,xs=zip(*comp)
        if key_id=="bksp" and len(comp)<8:
            for yy,xx in comp:m[yy,xx]=0
        if ((min(xs)==0 or max(xs)==w-1 or min(ys)==0 or max(ys)==h-1)
             and (len(comp)>max(28, h) or max(xs)-min(xs)>w*.55 or max(ys)-min(ys)>h*.75)):
            for yy,xx in comp:m[yy,xx]=0
    colors={1:'#2c2423',2:'#eee6da',3:'#987d68',4:'#839243',5:'#a33236',6:'#dfa052'}
    curves={}
    for c,col in colors.items():
        field=gaussian_filter(np.pad((m==c).astype(float),1),.55)
        paths2=[]
        for contour in contour_generator(z=field).lines(.50):
            pts=outline(contour[:-1]-1)
            if len(pts)<4:continue
            # Rounded, subpixel contours: the original silhouette remains the source.
            prev=np.roll(pts,1,axis=0); nex=np.roll(pts,-1,axis=0)
            start=(prev[0]+pts[0])/2
            paths2.append(f'M{start[0]:.1f} {start[1]:.1f}'+''.join(
                f'Q{x:.1f} {y:.1f} {(x+u)/2:.1f} {(y+v)/2:.1f}' for (x,y),(u,v) in zip(pts,nex))+'Z')
        if paths2:curves[col]=''.join(paths2)
    return (len(m[0]),len(m)),[[d,c] for c,d in curves.items()]

# Alternate motifs from the extra rows of the matching high-resolution renders.
# Coordinates below are in the 1100px proof images, not the JPEG originals.
if '--novelties' in argv[2:]:
    SX=SY=img.width/1100
    TX=TY=0
    dark=BLACK
    red='redmotif'
    extras=[
        ('heart_white',112,599,28,21,CREAM,red),('heart_green',155,599,29,21,'#263b34',red),
        ('heart_black',200,599,28,21,BLACK,red),('cake_black',242,599,27,23,BLACK,'light'),
        ('crown_black',285,599,27,21,BLACK,'ochre'),('gesture_black',329,599,24,24,BLACK,'light'),
        ('moon_black',372,599,28,24,BLACK,'light'),('symbol_m_q',69,713,25,24,BROWN,'light'),
        ('symbol_m',68,771,28,25,BROWN,'light'),('broken_black',155,771,27,23,BLACK,red),
        ('tomato_black',198,772,27,24,BLACK,red),('symbols_brown',241,771,27,24,BROWN,'brown'),
        ('symbol_f_brown',285,771,28,24,BROWN,'light'),('ring_black',329,771,26,21,BLACK,'ochre'),
    ] if r1 else [
        ('gesture_brown',97,587,24,25,BROWN,'brown'),('heart_brown',181,588,25,21,BROWN,red),
        ('heart_cream',222,589,25,21,CREAM,red),('moon_brown',263,587,24,25,BROWN,'brown'),
        ('crown_black',305,587,28,21,BLACK,'ochre'),('cake_brown',346,587,28,24,BROWN,'brown'),
        ('heart_brown_alt',388,588,25,21,BROWN,red),('broken_black_top',430,588,25,23,BLACK,red),
        ('skull_cream',470,590,26,25,CREAM,'cream'),('symbol_m_q',138,641,25,23,BROWN,'brown'),
        ('symbol_m',98,749,25,25,BROWN,'brown'),('broken_black',180,750,27,23,BLACK,red),
        ('tomato_black',222,749,26,23,BLACK,red),('symbols_black',264,749,27,24,BLACK,'light'),
        ('symbol_f_black',306,748,26,25,BLACK,'light'),
    ]
    art={}
    for id,x,y,w,h,cap,kind in extras:
        vb,L=paths((x-w/2,y-h/2,x+w/2,y+h/2),kind)
        if not L: raise ValueError(f'No glyph found: {id}')
        art['nv_love_r'+('1' if r1 else '3')+'_'+id]=[cap,vb,L]
    print(json.dumps(art,separators=(',',':')))
    raise SystemExit

out={}
for id,(box,cap,kind) in data.items():
    vb,L=paths(box,kind,id)
    if L:out[id]=[cap,vb,L]
p=Path(__file__).resolve().parents[1]/('src/love-story-r1-legends.js' if r1 else 'src/love-story-legends.js')
p.write_text(f'// Love Story lettering traced from the AKeyCap {"R1" if r1 else "R3"} kit render. Only glyph silhouettes, not the photograph.\nconst '+('LOVE_STORY_R1_LEGENDS' if r1 else 'LOVE_STORY_LEGENDS')+'='+json.dumps(out,separators=(',',':'))+';\n')
print(len(out),p.stat().st_size)
