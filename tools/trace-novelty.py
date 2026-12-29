"""Trace printed legends from a vendor's kitting image, not its cap shadows.

Usage: python tools/trace-novelty.py kit-image.json > extracted-art.json
Specs: {"image": "local image", "proof_width": 1000, "defs": {
 "art-id": [[left,top,right,bottom], "#base", "#ink", "pink", false]
}}
Coordinates are artwork-only crops, as seen at proof_width. Files with the
original kit photographs are intentionally separate from generated artwork.
"""
from pathlib import Path
import json
from sys import argv
from PIL import Image
import numpy as np
from scipy.ndimage import gaussian_filter, label
from contourpy import contour_generator

def trace(im, box, ratio, mode):
    rgb=np.asarray(im.crop(tuple(round(v*ratio) for v in box))).astype(float)
    rr,gg,bb=np.moveaxis(rgb,-1,0)
    val=.2126*rr+.7152*gg+.0722*bb
    local=gaussian_filter(val, max(2, ratio*5))
    match={
        'pink': (rr-gg>28)&(rr-bb>18)&(rr>80),
        'ochre': (rr-gg>6)&(gg-bb>21)&(rr>90),
        'red': (rr-gg>23)&(rr-bb>17)&(rr>82),
        'light': (val-local>9)&(val>105),
        'dark': (local-val>9)&(val<130),
        'white-on-dark': (val>135),
        'dark-on-white': (val<100),
    }[mode]
    ids,n=label(match)
    for x in range(1,n+1):
        m=ids==x
        if m.sum()<max(4, ratio*ratio) or m[0,:].any() or m[-1,:].any() or m[:,0].any() or m[:,-1].any():
            match[m]=False
    field=gaussian_filter(np.pad(match.astype(float),1),.59)
    ans=[]
    for contour in contour_generator(z=field).lines(.5):
        seq=contour[:-1]-1
        if len(seq)<5:continue
        # Drop intermediate points along nearly straight traces.
        keep=[]
        for i,p in enumerate(seq):
            a=p-seq[i-1];b=seq[(i+1)%len(seq)]-p
            cross=a[0]*b[1]-a[1]*b[0]
            if abs(cross)>.07 or i%9==0:keep.append(p)
        if len(keep)<3:continue
        pts=np.asarray(keep); after=np.roll(pts,-1,axis=0);start=(pts[-1]+pts[0])/2
        ans.append(f'M{start[0]:.1f} {start[1]:.1f}'+''.join(
            f'Q{x:.1f} {y:.1f} {(x+a)/2:.1f} {(y+b)/2:.1f}' for (x,y),(a,b) in zip(pts,after))+'Z')
    if not ans:raise ValueError(f'Empty trace at {box}')
    return [match.shape[1],match.shape[0]], ''.join(ans)

if __name__=='__main__':
    cfg=json.loads(Path(argv[1]).read_text())
    im=Image.open(cfg['image']).convert('RGB')
    ratio=im.width/cfg['proof_width']
    result={}
    for id,(box,base,ink,mode,*flags) in cfg['defs'].items():
        vb,d=trace(im,box,ratio,mode)
        result[id]=[base,vb,[[d,ink]],*flags]
    print(json.dumps(result,ensure_ascii=False,separators=(',',':')))
