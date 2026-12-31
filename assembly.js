// Y up, units mm. J1 at x,z = 0,0. Heights referenced to top of chessboard.
const scene=new T.Scene(),root=new T.Group();scene.add(root);root.scale.setScalar(.001)
const PET=0x138b87,PLA=0xf2eedf,metal=0x9aaab8,dark=0x233446,brass=0xf7ac43,rubber=0x192230,race=0x307ad5
const layers={},materials={}
function group(n,x=0,z=0,a=0){
 const g=layers[n]=new T.Group();root.add(g);g.name=n;g.position.set(x,0,z);g.rotation.y=-a;return g}
function part(g,name,shape,c,x,y,z){
 let mat=materials[c]??=new T.MeshStandardMaterial({color:c,metalness:c===metal?.72:.15,roughness:.47})
 let o=new T.Mesh(shape,mat);o.castShadow=o.receiveShadow=true;o.position.set(x,y,z);o.name=name;g.add(o);return o}
const box=(g,n,c,x,y,z,w,h,d)=>part(g,n,new T.BoxGeometry(w,h,d),c,x,y,z)
const cyl=(g,n,c,x,y,z,r,h)=>part(g,n,new T.CylinderGeometry(r,r,h,48),c,x,y,z)
function sleeve(g,n,c,x,y,z,r,b,h){
 let s=new T.Shape();s.absarc(0,0,r,0,2*Math.PI,false)
 let hole=new T.Path();hole.absarc(0,0,b,0,2*Math.PI,true);s.holes.push(hole)
 let o=part(g,n,new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:32}),c,x,y-h/2,z);o.rotation.x=-Math.PI/2;return o}
const C=86.21105,ang=.49,el=2.09,ex=190*Math.cos(ang),ez=190*Math.sin(ang)
let board=group('Board'),tower=group('Z'),carrier=group('C'),j1=group('J1'),l1=group('L1',0,0,ang),j2=group('J2',0,0,ang),l2=group('L2',ex,ez,el),tool=group('Grip',ex+190*Math.cos(el),ez+190*Math.sin(el))
box(board,'300 mm',dark,0,-16,210,300,28,300)
box(board,'rim',brass,0,-3,210,300,2,300)
for(let i=0;i<8;i++)for(let k=0;k<8;k++)box(board,'square',(i+k)%2?0x53716f:0xe3d5b6,(i-3.5)*35,-1,210+(k-3.5)*35,35,2,35)
function motor(g,n,x,y,z,dir=1){
 box(g,n,dark,x,y,z,42.3,31,42.3)
 for(let s of [-1,1]){box(g,n+' cap',metal,x,y+s*17.5,z,42.3,4,42.3)
 for(let a of [-15.5,15.5])for(let b of [-15.5,15.5])cyl(g,'M3',dark,x+a,y+19.6*s,z+b,1.6,.5)}
 cyl(g,'pilot',metal,x,y+20.5*dir,z,11,2);cyl(g,'shaft',metal,x,y+31.5*dir,z,2.5,24)}
box(tower,'P01',PET,0,-20,-56,190,20,190)
for(let x of [-82,82])for(let z of [-138,26])cyl(tower,'M6',metal,x,-8,z,6,5)
for(let x of [-46,46]){
 box(tower,'2040',metal,x,190,-122,20,400,40)
 box(tower,'slot',dark,x,190,-101,6,400,2)
 box(tower,'MGN12',metal,x,215,-97,12,350,8)
 for(let h of [240,295])box(carrier,'MGN12H',dark,x,h,-91,27,45,10)
 box(tower,'P02',PET,x,8,-122,37,36,55)}
box(tower,'P03',PET,0,395,-112,132,10,80)
motor(tower,'MZ',0,419.5,-105,-1)
cyl(tower,'5x8',dark,0,372,-105,10,25)
cyl(tower,'T8x2',metal,0,185,-105,4,350)
for(let i=0;i<175;i++)cyl(tower,'thread',dark,0,11+2*i,-105,4.12,.48)
sleeve(carrier,'T8 nut',brass,0,266,-105,11,4,28)
box(carrier,'P04',PET,0,267,-79,150,104,14)
box(carrier,'nut mount',PET,0,266,-90,23,20,13)
for(let s of [-1,1])box(carrier,'P04 rail',PET,27*s,267,-37,14,38,74)
box(carrier,'P04 bridge',PET,0,267,-26,46,38,10)
function bearings(g,x,y){
 sleeve(g,'P05 housing',PET,x,y,0,21,14,38)
 for(let dy of [-15,15]){
 sleeve(g,'6001 outer',race,x,y+dy,0,14,9,8)
 sleeve(g,'6001 inner',metal,x,y+dy,0,9,6,8)}
 sleeve(g,'spacer',metal,x,y,0,8,6,22)}
function drive(g,x,z,angle,h){
 let d=new T.Group();g.add(d);d.position.set(x,h,z);d.rotation.y=-angle
 let R=100/Math.PI,r=20/Math.PI,t=Math.acos((R-r)/C)
 for(let [u,v,b] of [[0,R,6],[C,r,2.5]]){
 sleeve(d,'GT2',brass,u,0,0,v,b,8)
 for(let s of [-1,1])sleeve(d,'flange',metal,u,4.5*s,0,v+1.6,b,1)
 sleeve(d,'hub',brass,u,8,0,b+3,b,6)}
 let curve=[]
 for(let i=0;i<=80;i++){let a=t+(2*Math.PI-2*t)*i/80;curve.push([R*Math.cos(a),R*Math.sin(a)])}
 for(let i=0;i<=32;i++){let a=-t+2*t*i/32;curve.push([C+r*Math.cos(a),r*Math.sin(a)])}
 curve.forEach(([x,z],i)=>{let [u,v]=curve[(i+1)%curve.length],len=Math.hypot(v-z,u-x);let a=-Math.atan2(v-z,u-x)
 let o=box(d,'GT2 300-6',rubber,(x+u)/2,0,(z+v)/2,len+.05,6,1.5);o.rotation.y=a})}
let mx=-Math.sqrt(C*C-44*44)
bearings(carrier,0,267)
cyl(j1,'J1 shaft',metal,0,254,0,6,120)
sleeve(j1,'clamp',brass,0,234,0,16,6,24)
motor(j1,'M1',mx,266.5,-44)
box(carrier,'P06',PET,mx,289,-44,60,6,60)
drive(j1,0,0,Math.atan2(-44,mx),300)
for(let x of [0,190])sleeve(l1,'P07',PLA,x,203,0,31,x?21:6,38)
for(let s of [-1,1])box(l1,'P07 rib',PLA,95,203,s*26,190,38,8)
for(let x of [43,151])box(l1,'P07 web',PLA,x,203,0,8,38,46)
bearings(l1,190,203)
motor(j2,'M2',190-C,196.5,0)
box(l1,'P08',PET,190-C,219,0,58,6,60)
drive(j2,190,0,Math.PI,231)
cyl(j2,'J2 shaft',metal,190,187,0,6,116)
sleeve(j2,'clamp',brass,190,170,0,16,6,28)
for(let x of [0,190])sleeve(l2,'P09',PLA,x,141,0,24.5,x?10:6,30)
box(l2,'P09',PLA,95,141,0,154,30,42)
for(let x of [36,75,114,153])box(l2,'rib',PLA,x,157,0,4,2,36)
cyl(tool,'P10',PET,0,116,0,16,20)
box(tool,'MG996R',dark,0,85,0,41,42,20)
box(tool,'P10 cradle',PET,0,62,0,47,5,28)
cyl(tool,'pinion',brass,0,55,0,8,8)
for(let s of [-1,1]){
 box(tool,'P11 rack',PET,6*s,55,s*10,29,6,4)
 box(tool,'P11',PET,12*s,50,s*5,3,5,18)
 box(tool,'P11',PET,12*s,33,0,3,33,8)
 box(tool,'pad',dark,10*s,20,0,1,8,8)}
box(carrier,'P04 support',PET,mx,278,-75,47,16,7)
