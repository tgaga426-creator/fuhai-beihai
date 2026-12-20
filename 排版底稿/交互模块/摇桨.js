;(()=>{
const stage=document.querySelector('#s0 .scene4'),im=stage.querySelector('img'),pref=matchMedia('(prefers-reduced-motion: reduce)')
const canvas=document.createElement('canvas'),plate=document.createElement('canvas')
for(const a of [canvas,plate]){a.width=1672;a.height=941}
const c=canvas.getContext('2d'),p=plate.getContext('2d'),cream='#ffebcc',blue='#345887'
canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mask-image:linear-gradient(transparent 36%,black 39%,black 84%,transparent 89%)'
canvas.setAttribute('aria-hidden','true')
function prepare(){
p.drawImage(im,0,0)
p.save();p.translate(1050,365)
// Static water and sky behind the articulated figure. Retain the original deck and feet.
p.beginPath();p.moveTo(30,5);p.lineTo(210,5);p.lineTo(244,261);p.lineTo(110,275);p.lineTo(35,256);p.closePath();p.clip()
p.drawImage(im,1315,376,215,275,30,4,215,275)
p.restore()
p.save();p.translate(1050,365)
p.beginPath();p.moveTo(175,243);p.lineTo(237,243);p.lineTo(350,331);p.lineTo(438,330);p.lineTo(438,412);p.lineTo(262,409);p.lineTo(198,310);p.closePath();p.clip()
p.drawImage(im,1325,410,275,180,170,240,280,180)
function curve(d,color,w=1){p.strokeStyle=color;p.lineWidth=w;p.stroke(new Path2D(d))}
for(let j=0;j<15;j++)curve('M155 '+(362+j*5)+' Q300 '+(324+j*4)+' 465 '+(315+j*5),'rgba(253,237,213,'+(j%3===0?.48:.22)+')',.8)
let deck=new Path2D('M170 273Q243 259 278 268 Q276 287 188 327L170 320Z')
p.fillStyle='#45689b';p.fill(deck);p.save();p.clip(deck)
for(let j=0;j<28;j++)curve('M160 '+(280+j*2)+' Q251 '+(263+j*1.35)+' 285 268','#f6e5cbaa',.7)
curve('M166 278Q253 267 277 267','#ffebcf',6)
curve('M160 284Q254 275 278 268','#486997',3)
p.restore()
curve('M143 289 Q249 278 275 267','#ffedd2',7)
curve('M151 281 Q226 272 270 266','#517ab1',7)
curve('M151 280 Q230 271 263 266','#fff1d5',.8)
curve('M162 288 Q234 282 274 269','#fff1d5',1.4)
for(let k=1;k<14;k++)curve('M172 '+(292+2*k)+' Q251 '+(279+k)+' 274 272','#4d70a7',1.1)
for(let j=1;j<10;j++){p.beginPath();p.ellipse(350,394,11*j,2.1*j,-.05,0,Math.PI*2);p.strokeStyle='#ffeed855';p.stroke()}
p.restore()
p.drawImage(im,1318,566,134,58,1090,622,134,19)
p.drawImage(im,1318,566,36,58,1095,628,32,14)
p.save();p.translate(1050,365)
p.clip(new Path2D('M30 235H195V276L30 290Z'))
p.drawImage(im,1315,419,175,62,28,229,175,65);p.restore()
p.save();p.translate(1050,365)
p.fillStyle='#416899'
p.fill(new Path2D('M30 264H191V285L30 302Z'))
curve('M29 302L191 285','#ffebcb',5)
for(let j=0;j<5;j++)curve('M31 '+(298-j*3)+'L191 '+(281-j*3),'#ffebcd66',.7)
p.restore()
stage.querySelectorAll('.float4,.ring4').forEach(e=>e.remove())
stage.insertBefore(canvas,im.nextSibling)
sync()
}
function line(x,y,X,Y,w,color){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.strokeStyle=color;c.stroke()}
function path(d,fill,stroke=cream,w=1){let q=new Path2D(d);c.fillStyle=fill;c.fill(q);c.lineWidth=w;c.strokeStyle=stroke;c.stroke(q)}
function limb(a,b,r,R,tone){
c.save();c.translate(...a);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]))
let L=Math.hypot(b[0]-a[0],b[1]-a[1]),g=c.createLinearGradient(0,-r,0,r)
g.addColorStop(0,cream);g.addColorStop(.55,tone);g.addColorStop(1,blue)
path('M0 '+(-r)+'L'+L+' '+(-R)+'Q'+(L+R*.54)+' 0 '+L+' '+R+'L0 '+r+'Q'+(-r)+' 0 0 '+(-r),g)
for(let j=1;j<8;j++)line(0,j*r/9,L-2,j*R/9,.45,'#ffedca88')
c.restore()
}
function arm(a,b,side){
let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),h=Math.sqrt(Math.max(0,45*45-d*d/4))
let e=[a[0]+dx/2-side*dy*h/d,a[1]+dy/2+side*dx*h/d]
limb(a,e,12,10,'#91a5bc');limb(e,b,6,4,cream)
limb(e,[e[0]+.35*(b[0]-e[0]),e[1]+.35*(b[1]-e[1])],11,12,'#91a5bc')
}
let raf,last=0
function paint(ms){
raf=requestAnimationFrame(paint)
if(ms-last<31)return;last=ms
let t=ms*.001*2*Math.PI/3.1,u=Math.cos(t),v=Math.sin(t),rise=Math.max(0,-v)
canvas.style.transform="translateY("+(-.34+.32*Math.cos(t*2))+"%)";c.drawImage(plate,0,0)
c.save();c.translate(1050,365)
let lean=.235*u-.11,hip=[94,166],a=[152+33*u,125-11*rise],b=[163+33*u,117-11*rise]
function joint(x,y){return [94+(x-94)*Math.cos(lean)-(y-166)*Math.sin(lean),166+(x-94)*Math.sin(lean)+(y-166)*Math.cos(lean)]}
function oar(start,pivot,length){
 let x=pivot[0]-start[0],y=pivot[1]-start[1],d=Math.hypot(x,y)
 c.save();c.translate(...start);c.rotate(Math.atan2(y,x))
 line(-6,0,length,0,8,blue);line(-6,0,length,0,5,cream)
 c.translate(length,0)
 path('M-70 0Q-49 -12 4 -11Q10 0 4 11Q-49 12 -70 0',cream)
 for(let j=-3;j<=3;j++)line(-61,j,4,j*3,.78,'#6581a4')
 c.restore();return [start[0]+x*length/d,start[1]+y*length/d]
}
c.save();c.translate(0,63)
c.save();c.clip(new Path2D('M0 0H480V400H282V197L0 223Z'))
oar(b,[226,166],244);c.restore()
path('M59 179H123V214H114V188H68V217H59Z',blue)
for(let off of [12,0]){
 limb([94+off,166],[164+off,146],17,14,'#6382ad')
 limb([164+off,146],[198+off,198],13,8,'#6382ad')
 limb([198+off,198],[219+off,199],6,3,cream)
}
arm(joint(128,85),b,1)
c.save();c.translate(94,166);c.rotate(lean);c.translate(-94,-166)
let grad=c.createLinearGradient(79,77,126,116);grad.addColorStop(0,cream);grad.addColorStop(1,'#486da1')
path('M94 66Q104 61 117 62L139 84L111 141Q115 160 135 177Q106 181 101 156Q92 187 51 185Q84 153 88 130Z',grad)
for(let j=0;j<13;j++)line(94+j*2,72,86+j*2,131,.52,'#ffebc887')
line(126,74,101,147,1.5,cream)
for(let j=0;j<5;j++)line(112-j*4,82+j*12,127-j*4,87+j*12,2,cream)
c.save();c.clip(new Path2D('M105 37L143 19L180 49L155 45L154 56L145 68L134 62L125 76L116 61L123 40Z'))
c.drawImage(im,-1050,-365);c.restore();c.restore()
arm(joint(96,79),a,1)
let end=oar(a,[213,211],259)
c.restore()
for(let j=0;j<5;j++){
let k=((t/6.283+j/5)%1);c.beginPath();c.ellipse(end[0]-8+42*k,end[1]+63+6*k,10+90*k,2+14*k,0,0,Math.PI*2);c.strokeStyle='rgba(255,240,209,'+((1-k)*(.9-.76*rise))+')';c.lineWidth=1.1;c.stroke()
}
c.restore()
}
function sync(){cancelAnimationFrame(raf);canvas.hidden=pref.matches;if(!pref.matches&&!document.hidden&&document.documentElement.classList.contains('landing'))raf=requestAnimationFrame(paint)}
new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
pref.addEventListener('change',sync);document.addEventListener('visibilitychange',sync)
im.decode().then(prepare)
})()
;(()=>{
const box=document.querySelector('#s2 .scene4'),img=box.querySelector('img'),cv=document.createElement('canvas'),ctx=cv.getContext('2d'),pref=matchMedia('(prefers-reduced-motion:reduce)')
cv.width=680;cv.height=941;cv.style.cssText='position:absolute;right:0;top:0;width:40.67%;height:100%;pointer-events:none'
img.after(cv)
const ink='#254b7a',paper='#ffedce'
function line(x,y,u,v,w,col){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()}
function shape(d,col,w=1){let p=new Path2D(d);ctx.fillStyle=col;ctx.fill(p);ctx.lineWidth=w;ctx.strokeStyle=paper;ctx.stroke(p)}
const bg=document.createElement('canvas');bg.width=680;bg.height=941
let run
function setup(){
ctx.translate(-992,0);ctx.drawImage(img,0,0)
ctx.save()
let fade=ctx.createRadialGradient(1481,686,91,1481,686,178)
fade.addColorStop(0,'#4c7fb9');fade.addColorStop(1,'#4c7fb900')
ctx.fillStyle=fade;ctx.fillRect(1300,510,360,360);ctx.restore()
ctx.save();ctx.clip(new Path2D('M1220 534L1278 521L1343 577L1401 569L1545 556L1572 760L1415 775L1290 617Z'))
ctx.fillStyle='#4c7fb9';ctx.fillRect(1220,515,370,265)
ctx.restore()
ctx.save();ctx.clip(new Path2D('M1092 352Q1250 358 1384 424L1384 519Q1266 591 1092 609Z'))
ctx.fillStyle='#385d90';ctx.fillRect(1091,348,300,270)
for(let i=0;i<17;i++){
let y=350+i*16
line(1092,y,1386,y,2,ink);line(1092,y+2,1386,y+2,1,paper)
for(let j=0;j<26;j++){let x=1092+(j*47+i*61)%296;line(x,y+4+j%11,x+16+j,y+4+j%11,.7,'#f8e8cc70')}
}
ctx.restore()
line(1235,579,1379,523,9,paper);line(1235,579,1379,523,2,ink)
const wash=ctx.createRadialGradient(1520,535,59,1520,535,116)
wash.addColorStop(0,'#4c7fb9');wash.addColorStop(1,'#4c7fb900')
ctx.fillStyle=wash;ctx.fillRect(1400,410,245,245)
bg.getContext('2d').drawImage(cv,0,0);sync()
}
function draw(ms){
ctx.drawImage(bg,992,0)
const t=ms*.0021,u=Math.cos(t),x=1200+22*u
ctx.lineCap='round'
for(let s of [-1,1]){
let y=479+s*94,a=.16-.39*u,h=1270-65*Math.sin(a),v=y-s*65*Math.cos(a)
ctx.save();ctx.translate(1270,y);ctx.scale(1,s);ctx.rotate(-a)
line(0,-73,0,219,10,ink);line(0,-73,0,219,6,paper)
shape('M0 133Q-14 157 -13 221L13 221Q14 157 0 133',paper)
for(let j=-4;j<=4;j++)line(j,151,j*3,219,.8,ink)
ctx.restore()
for(let k=0;k<4;k++){let f=(t/Math.PI/2+k/4)%1;ctx.beginPath();ctx.ellipse(1270+215*Math.sin(a),y+s*213*Math.cos(a),12+62*f,5+27*f,0,0,Math.PI*2);ctx.strokeStyle='rgba(255,244,214,'+(1-f)*.68+')';ctx.lineWidth=1.3;ctx.stroke()}
line(1190,479+s*13,1302,479+s*28,24,ink);line(1280,479+s*25,1302,479+s*28,12,paper)
let elbow=x+19,ey=479+s*(56+12*u)
for(let [w,col] of [[26,paper],[23,'#6185b2'],[2,paper]])line(x,479+s*26,elbow,ey,w,col)
line(elbow,ey,h,v,12,paper)
}
ctx.save();ctx.translate(x,479)
shape('M-27 -37Q10 -53 32 -27V27Q10 53 -27 37Q-42 0 -27 -37','#7496bb')
ctx.beginPath();ctx.arc(13,0,39,0,7);ctx.fillStyle=paper;ctx.fill()
for(let i=0;i<60;i++)line(13,0,13+38*Math.cos(i*.10472),38*Math.sin(i*.10472),.95,ink)
for(let i=4;i<39;i+=5){ctx.beginPath();ctx.arc(13,0,i,0,7);ctx.strokeStyle=paper;ctx.lineWidth=1.7;ctx.stroke()}
ctx.restore()
if(!pref.matches)run=requestAnimationFrame(draw)
}
function sync(){cancelAnimationFrame(run);if(!box.classList.contains('powered')&&box.classList.contains('watching'))draw(performance.now())}
new MutationObserver(sync).observe(box,{attributes:true,attributeFilter:['class']});pref.addEventListener('change',sync)
img.decode().then(setup)
})()
