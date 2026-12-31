from math import hypot, acos, asin, sin, cos, atan2, pi, sqrt
C=86.21105
d=80/pi
length=2*sqrt(C*C-d*d)+120+2*d*asin(d/C)
assert abs(length-300)<.001
for rim in range(21):
    pitch=(300-2*rim)/8
    for i in range(8):
        for k in range(8):
            x,y=(i-3.5)*pitch,210+(k-3.5)*pitch
            q=2*acos(hypot(x,y)/380)
            p=atan2(y,x)-q/2
            assert hypot(x-190*(cos(p)+cos(p+q)),y-190*(sin(p)+sin(p+q)))<1e-6
print('PASS 1344 XY centers, belt length',length)

# Verify actual GLB geometry in mm. Parenting only rotates around Y.
import json, struct
from pathlib import Path
buf=Path(__file__).with_name("Mechanics.glb").read_bytes()
doc=json.loads(buf[20:20+struct.unpack_from("<I",buf,12)[0]])
def bounds(name):
    for n in doc['nodes']:
        if n.get('name')==name:
            attr=doc['meshes'][n['mesh']]['primitives'][0]['attributes']['POSITION']
            v=doc['accessors'][attr]
            yield n.get('translation',n.get('matrix',[0]*16)[12:15]),v['min'],v['max']
for motor,face,sign,plate in [('M1',286,1,'P06'),('M2',216,1,'P08'),('MZ',400,-1,'P03')]:
    body,=bounds(motor+' 17HS4401S')
    parts=[body,*bounds(motor+' cap')]
    assert len(parts)==3
    ends=sorted([face,face-sign*40])
    assert min(t[1]+a[1] for t,a,b in parts)==ends[0]
    assert max(t[1]+b[1] for t,a,b in parts)==ends[1]
    assert all(b[i]-a[i]==42 for t,a,b in parts for i in [0,2])
    pos,lo,hi=next(bounds(motor+' shaft'))
    assert pos[1]==face and hi[2]-lo[2]==23
    assert len(list(bounds(motor+' M3')))==4
    pt,lo,hi=next(bounds(plate))
    assert pt[1]+(0 if sign>0 else hi[2])==face
    assert pt[0]==pos[0] and pt[2]==pos[2]
    print('PASS',motor,plate,'face',face,'shaft tip',face+sign*23)
rails=[abs(t[2])-b[2] for t,a,b in bounds('P07 rib')]
assert min(rails)-21==1
ct,cl,ch=next(bounds('5x8'))
vt,vl,vh=next(bounds('T8x2'))
tip=face+sign*23
screw=vt[1]+vh[1]
assert tip-screw==2 and min(ct[1]+ch[1]-tip,screw-ct[1]-cl[1])==11.5
print('PASS M2 side gap 1 mm, Z coupling insertion 11.5 mm')
