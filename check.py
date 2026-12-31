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
