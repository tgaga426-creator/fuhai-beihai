;(()=>{
const files=['登船三稿','01缘起','船面基准','03船舱','04同尺','05一日','06一餐','07成邻','08婚宴','09异地','10归家','11尾声','渔汛三稿'],cat=window.shipCatalog,reduce=matchMedia('(prefers-reduced-motion: reduce)')
const make=(tag,c,p)=>{let a=document.createElement(tag);a.className=c;p.append(a);return a}
let dismiss=()=>{}
function localView(target){
 const node=target.closest('.voy,.atlas,.evidence,.geoBody,figure,.scene4')||target
 if(node.closest('dialog'))return
 const wasResting=node.classList.contains("resting");node.classList.remove("resting")
 const host=node.closest('article'),slot=document.createElement('div'),dialog=document.createElement('dialog')
 const y=scrollY
 slot.style.height=node.getBoundingClientRect().height+'px'
 node.before(slot)
 dialog.className='localView';dialog.setAttribute('aria-label',node.querySelector('h2')?.textContent||'本页图解')
 const close=make('button','exitView',dialog);close.textContent='×　收起';close.autofocus=true
 host.append(dialog);dialog.append(node)
 function restore(){
 node.classList.toggle("resting",wasResting);slot.replaceWith(node);dialog.remove();scrollTo({top:y,behavior:'instant'})
 }
 dialog.onclose=restore
 dialog.onclick=e=>{if(e.target===dialog||e.target===close)dialog.close()}
 dialog.showModal()
}
window.localView=localView
document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')&&['ArrowLeft','ArrowRight'].includes(e.key))e.stopPropagation()},true)

document.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()})
document.addEventListener('click',e=>{if(!e.target.closest('.scene4'))dismiss()})
;[...pages,document.getElementById("livelihood")].forEach((page,i)=>{
page.classList.add('illustrated')
const q=s=>page.querySelector(s),box=document.createElement('div');box.className='scene4';page.prepend(box)
let im=make('img','',box);im.src='../三屏渲染/'+files[i]+(i===4?'.svg':'.png');im.alt=['浮海而居 · 北海疍家的水上生活','北部湾区位示意，5至9月降雨占全年77.2%，外沙旧时约三分之二水上家庭从事渔业','俯视船面，左侧为船首，中段有竹篷，船尾双桨划行','竹篷抬起，露出中舱铺席、炉灶、水缸和隔板下的储物空间'][i]||files[i].replace(/^\d+/,'')
let tip=make('span','label4',box),card=make('div','card4',box);tip.hidden=card.hidden=true
const loc=(el,x,y)=>Object.assign(el.style,{left:x+'%',top:y+'%'})
function btn(name,x,y,w,h,fn,flat=false,existing){
let a=existing||make('button','',box);if(existing){box.append(a);a.textContent=''}
if(flat)a.classList.add('flat')
loc(a,x,y);a.style.width=w+'%';a.style.height=h+'%';a.setAttribute('aria-label',name)
a.onmouseenter=a.onfocus=()=>{if(!flat&&card.hidden){tip.textContent=name;loc(tip,x,y-h/2);tip.hidden=false}}
a.onmouseleave=a.onblur=()=>tip.hidden=true
a.onclick=e=>{e.stopPropagation();dismiss();tip.hidden=true;fn(a)}
return a}
box.onclick=e=>{if(!card.contains(e.target))dismiss()}
function hit(id,x,y,w,h,label,txt,detail){
const name=label||cat[id][1],piece=q('.piece[data-id="'+id+'"]')
let b=btn(name,x,y,w,h,()=>{
card.hidden=false;b.classList.add('sel');b.setAttribute('aria-expanded','true')
card.innerHTML='<button aria-label="关闭说明">×</button><b></b><p></p>'
card.querySelector('b').textContent=name;card.querySelector('p').textContent=txt||cat[id][3]
if(piece){let more=make('button','',card);more.textContent=detail?'展开图解':'器物档案与出处 ↗';more.onclick=()=>{dismiss();if(detail)detail();else piece.click()}}
let W=box.clientWidth,H=box.clientHeight
card.style.left=Math.max(6,Math.min(W-card.offsetWidth-6,x*W/100+(x>53?-card.offsetWidth-24:24)))+'px'
card.style.top=Math.max(H*.09,Math.min(H-card.offsetHeight-6,y*H/100-card.offsetHeight/2))+'px'
dismiss=()=>{card.hidden=true;b.classList.remove('sel');b.setAttribute('aria-expanded','false')}
card.firstChild.onclick=dismiss
})
b.setAttribute('aria-expanded','false')
if(piece)for(let [a,t] of [[piece,b],[b,piece]])for(let ev of ['mouseenter','focus','mouseleave','blur'])a.addEventListener(ev,()=>t.classList.toggle('lit',ev==='mouseenter'||ev==='focus'))
return b}
function wake(x,y){for(let j=0;j<2;j++){let r=make('span','ring4',box);loc(r,x-5,y-2);r.style.animationDelay=-1.5*j+'s'}}
if(!i){
let float=im.cloneNode();float.alt='';float.className='float4';float.style.clipPath='polygon(17% 54%,34% 54%,43% 47%,64% 47%,66% 39%,75% 39%,87% 78%,84% 84%,26% 84%,17% 71%)';box.append(float)
box.insertAdjacentHTML('beforeend','<svg class="seaLines" viewBox="0 0 1672 235" preserveAspectRatio="none"><g fill="none" stroke="#fff0c7" opacity=".6">'+[0,20,43,70].map(y=>'<path d="M-20 '+(40+y)+' Q190 '+(y-44)+' 430 '+(y+38)+' T900 '+(y+38)+' T1380 '+(y+38)+' T1850 '+(y+38)+'"/>').join('')+'</g></svg>')
wake(84,81)
let action=q('.action'),enter=action.onclick
btn('点击登船',50,92.7,13.4,5.3,()=>{enter();if(!reduce.matches)pages[1].animate([{opacity:.25},{opacity:1}],550)},true,action)
}
if(i===1){
let atlas=q('.atlas'),intro=document.createElement('div');intro.className='geo4';intro.textContent='在北海外沙，过去有些家庭以船为家。出海时，打鱼、做饭和睡觉都在船上。当地水上人家也有人靠驳运为生，在大船与岸之间运送货物。'
box.after(intro)
let jump=a=>()=>localView(a)
hit(null,43.5,38,12,12,'广西 · 北海','北海位于广西南部、北部湾东北岸。此图为区位示意。下方「区位与雨季」可查沿海地图。',jump(atlas))
hit(null,83.6,32,20,34,'北海的雨季','5—9 月降水占全年的 77.2%。查看各月降水量和平均最高气温。',jump(q('.clim')))
hit(null,84,76,24,19,'外沙旧时的生计','六艘图标中四艘为金色，表示渔户约占外沙水上家庭的三分之二。此为历史估计。',jump(q('.geoBody')))
}
if(i===2){
for(let a of [[32,16,53,10,17],[3,27,47,11,14],[4,36,51,5,5],[22,40,44,5,9],[23,32,65,9,5],[28,76,61,8,10]])hit(...a)

const floor=make('div','inside',box)
floor.innerHTML='<img src="../三屏渲染/舱内俯视.png" alt="俯视船舱，左侧铺席，右侧水缸和炉灶">'
const toggle=btn('揭开竹篷',54,52,22,35,open)
const bottom=btn('揭开船篷',50,92,17,7,open,true)
const inside=[[8,48,52,7,22],[25,59,60,5,7],[2,54,48,3,5],[null,59.5,40,6,8,'水缸','储存淡水，取水做饭。摆位为生活示意。'],[null,58,51,5,6,'竹篮','随手收拢零散的日用品。']].map(v=>hit(...v))
inside.forEach(b=>b.hidden=true)
function open(){
const on=box.classList.toggle('uncovered')
toggle.hidden=on;inside.forEach(b=>b.hidden=!on)
bottom.textContent=on?'合上船篷　↑':'';bottom.setAttribute('aria-label',on?'合上船篷':'揭开船篷')
q('.action').textContent=on?'合上船篷':'揭开船篷'
}
q('.action').onclick=open
}
if(i===3){
let points=[[6,66,24,23,15],[8,51,61,13,5],[null,54,74,15,8,'储物舱 · 干放','铺席下的竹篮和木箱放在干处。这里没有画通水孔。想知道活鱼怎么送到市场，往下看涠洲岛的交售记录。'],[25,64,58,6,8],[2,69,46,5,6],[null,76,55,6,9,'水缸','淡水需要随船储存。图中水缸放在灶旁，便于取水做饭，位置为生活场景示意。'],[null,17,56,10,12,'渔网',cat[3][3]],[null,90,66,5,9,'木桨',cat[28][3]]].map(a=>hit(...a))
const layers=make('div','layers4',box)
const mask=make('div','mask4',box)
const views=['全船','竹篷','起居','储物舱'],areas=['','ellipse(33% 19% at 59% 28%)','ellipse(32% 15% at 54% 54%)','ellipse(26% 10% at 51% 72%)']
const switches=views.map((v,k)=>{let a=make('button','',layers);a.textContent=v;a.onclick=()=>{dismiss();focusLayer(k)};return a})
function focusLayer(k){
 switches.forEach((a,j)=>a.setAttribute('aria-pressed',j===k))
 mask.hidden=!k;mask.style.clipPath=areas[k]
 points.forEach((a,j)=>a.style.opacity=(!k||k==1&&j==0||k==2&&[1,3,4,5].includes(j)||k==3&&j==2)?1:.3)
}
focusLayer(0)
let rail=make('span','rail',box),needle=make('span','needle',box),text=q('section strong');text.setAttribute('aria-live','polite')
let times=['清晨','午间','夜晚'].map((n,j)=>btn(n,[22,50,78][j],92,10,8,()=>set(j),true))
function set(j){focusLayer(0);box.dataset.hour=j;needle.style.left=[22,50,78][j]+'%';times.forEach((a,k)=>a.setAttribute('aria-pressed',j===k));points.forEach((a,k)=>a.classList.toggle('lit',[[1,2,6],[3,4,5],[0,1]][j].includes(k)));text.textContent=['清晨 · 卷起铺席，腾出地方整理网具。','午间 · 取水生火，在舱面摆盘用饭。','夜晚 · 收起碗筷和杂物，重新铺席休息。'][j]}
q('section small').textContent='作息示意';set(1);q('.action').textContent='量一量舱面 ＋';q('.action').onclick=()=>localView(q('.voy'))
}
if(i<4)return
const scroll=el=>localView(el)
const detail=sel=>()=>scroll(q(sel))
function original(n,x,y,w,h,more){
const [label,title,body]=D[i][9][n]
let spot=hit(null,x,y,w,h,title,body,more);spot.setAttribute("aria-label",label);return spot
}
if(i===4){
q('figure').classList.add('dataBars')
;[34,59,81].forEach((y,k)=>original(k,[59,54,46][k],y,[62,54,36][k],12,detail('figure')))
let action=q('.action'),toggle=action.onclick
q('figure').prepend(action);action.onclick=toggle
}
if(i===5){
const day=q('.voy'),clock=q('.voy input'),readout=make('div','dayText',box)
const face=btn('沿钟面拖动选择时刻',24.6,51.5,33,58.7,()=>{},true)
face.classList.add('liveClock')
face.innerHTML='<svg viewBox="-100 -100 200 200" aria-hidden="true"><defs><radialGradient id="clockSky"><stop stop-color="#365f94"/><stop offset="1" stop-color="#4879ae"/></radialGradient></defs><circle r="61" fill="url(#clockSky)" stroke="#ffe7bc" stroke-width=".5"/><g class="lightArc" fill="none" stroke="#ffde99"><path d="M-60 0A60 60 0 0 0 60 0" opacity=".4" stroke-width="2"/>'+Array.from({length:24},(_,k)=>'<path transform="rotate('+k*15+')" d="M0 -60V-'+(k%3?58:54)+'" stroke-width=".65"/>').join('')+'</g><path d="M-11 -41Q-19 -19 7 -23Q-13 -10 -19 -29Q-20 -37 -11 -41" fill="#ffe4bb"/><circle cy="31" r="9" fill="#ffe2a7"/>'+Array.from({length:18},(_,j)=>'<path transform="translate(0 31) rotate('+20*j+')" d="M0 -11V-17" stroke="#ffe7c0" stroke-width=".5"/>').join('')+'<g class="armClock"><path d="M-1 11L0 -72 1 11Z" fill="#ffdf97"/><circle cy="-73" r="2.4" fill="#ffe7ae"/></g><circle r="3.5" fill="#fff0cd"/></svg>'
face.setAttribute('role','slider');face.setAttribute('aria-valuemin','0');face.setAttribute('aria-valuemax','23')
const scenes=[[9,69,29,'理网'],[12,79,54,'摆盘用餐'],[22,65,78,'铺席休息']].map(([h,x,y,n])=>btn(n,x,y,24,18,()=>setHour(h)))
const light=make('div','dayShade',box)
function setHour(h){
clock.value=(h+24)%24;clock.dispatchEvent(new Event('input'))
let hour=+clock.value
face.setAttribute('aria-valuenow',hour);face.querySelector('.armClock').setAttribute('transform','rotate('+(hour*15)+')');face.style.setProperty('--turn',hour*15+'deg')
let active=hour<7||hour>=21?2:hour<11||hour>=14&&hour<18?0:1
light.dataset.focus=active
scenes.forEach((a,k)=>{a.classList.toggle('sel',k===active);a.setAttribute('aria-pressed',k===active)})
readout.innerHTML='<b>'+day.querySelector('output').textContent+'</b>　'+day.querySelector('h2').textContent+'　·　'+day.querySelector('p').textContent
}
function drag(e){let r=face.getBoundingClientRect();setHour(Math.round(Math.atan2(e.clientX-r.x-r.width/2,r.y+r.height/2-e.clientY)*12/Math.PI))}
face.onpointerdown=e=>{face.setPointerCapture(e.pointerId);drag(e)}
face.onpointermove=e=>{if(face.hasPointerCapture(e.pointerId))drag(e)}
face.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.stopPropagation();e.preventDefault();setHour(+clock.value+(['ArrowUp','ArrowRight'].includes(e.key)?1:-1))}}
setHour(9);day.hidden=true
}
if(i===6){
hit(7,34,62,32,25);hit(2,31,51,8,9);hit(16,48,40,11,16)
hit(null,83,56,17,22,'岸上的方桌','桌腿把桌面抬高，桌下给双腿留出位置。船上的旺盘则没有桌腿，收起后能腾出整块舱面。',detail('.voy'))
}
if(i===7){
hit(32,14,70,6,9);hit(33,21,75,5,9);hit(34,51,50,4,14);hit(20,42,70,6,14)
q('section strong').textContent='图中四船并靠码头　·　下方用三船模拟邻里往来'
}
if(i===8){
original(0,25,34,14,8);original(1,26,55,32,19,detail('.evidence'))
original(2,56,53,11,17,detail('.seat'));original(3,72,53,11,18,detail('.seat'));original(4,80,60,4,6)
}
if(i===9){
const note=make('div','townRead',box)
const picks=[0,1,3].map((k,j)=>{
const row=q('.towns [data-town="'+k+'"]').closest('tr')
return btn(['北海 · 舟居','珠海 · 住家艇','陵水 · 鱼排'][j],[19,49,80][j],57,25,26,()=>{
picks.forEach((a,n)=>a.classList.toggle('sel',n===j))
note.innerHTML='<b>'+row.cells[0].textContent+'</b>　'+[...row.cells].slice(1).map(td=>td.textContent).join('　·　')+'<br>'+['外沙有家庭随渔汛出海，船也承担起居。','平底连家船内安排炊事、起居与睡眠。','新村港用浮排连接住屋和养殖网箱。'][j]
})
})
}
if(i===10){
original(3,25,52,32,24,detail('.evidence'));original(0,78,62,25,18,detail('.evidence'))
hit(null,52,60,9,14,'码头','船靠岸后，人和货物从这里往返。下方资料将各地上岸情况分别列出，年份、单位与对象要一起读。',detail('.evidence'))
}
if([6,7,8,10].includes(i)){
const a=q('.action');a.textContent=({6:'看饮食习惯',7:'模拟邻里往来',8:'试排宴席',10:'看上岸记录'})[i]+' ＋'
a.onclick=detail(i<8?'.voy':i===8?'.seat':'.evidence')
}
if(i===11){
const a=q('.action'),again=a.onclick
btn('再次登船',50,89,16,10,again,true,a)

q('section').remove()
}
if(i===12){
const species=[
 ['二长棘鲷','11 月至次年 6 月',[11,12,1,2,3,4,5,6],'洄游与生长','https://www.bhlib.cn/d/file/2021-11-13/c6a9c31957ac316127baaf9a20df4201.pdf#page=6'],
 ['海鲶','清明前后',[4],'冠头岭海面旺汛','https://www.bhlib.cn/upload/files/2025/6/6/5.资源与经济.pdf#page=3'],
 ['鲳鱼','旧历正月至五月',[1,2,3,4,5],'墩头近海 · 拖网渔期'],
 ['墨鱼','旧历正月至五月',[1,2,3,4,5],'近海沙底 · 拖网渔期']]
const info=make('div','monthRead',box),dial=make('div','seaDial',box),tabs=make('div','fishTabs',box)
let fish=0
const range=n=>Array.from({length:n},(_,k)=>k)
dial.innerHTML='<svg viewBox="-300 -300 600 600">'+range(12).map(k=>`<g transform="rotate(${k*30})"><path d="M0 -106 Q-162 -215 0 -249 Q162 -215 0 -106Z" fill="currentColor" fill-opacity=".1"/>${range(21).map(n=>`<path d="M0 -110 Q${(n-10)*15} -206 0 -249 M-75 ${-144-n*4.5} Q0 ${-208-n*2} 75 ${-144-n*4.5}" fill="none" opacity=".42"/>`).join('')}<circle cy="-249" r="4" fill="currentColor"/></g>`).join('')+'</svg><div class="fishCore"><i></i><strong></strong><span></span></div>'
const groups=dial.querySelectorAll('g')
function choose(j){
 let [name,date,months,label,url]=species[fish]
 let note=fish===0?(['浅海开始出现幼鱼','浅海开始出现幼鱼','鱼苗大量出现','鱼苗大量出现','月底开始离开','逐渐离开这片海域','','','','','从深海向浅海洄游','开始产卵'][j]):months.includes(j+1)?label:''
 info.innerHTML='<b>'+(fish>1?'旧历 ':'')+(j+1)+' 月</b><span>'+(note||'这份资料没有记载当月情况')+'</span>'
 picks.forEach((a,k)=>{a.classList.toggle('sel',k===j);a.setAttribute('aria-pressed',k===j)})
}
const picks=range(12).map(j=>{
 let ang=j*Math.PI/6
 let b=btn((j+1)+' 月',36+24*Math.sin(ang),52-41*Math.cos(ang),6,5,()=>choose(j),true)
 b.textContent=j+1+'月';b.classList.add('seaMonth');return b})
tabs.innerHTML=species.map(([name])=>'<button>'+name+'</button>').join('')+'<a target="_blank" rel="noopener"></a>'
const names=[...tabs.querySelectorAll('button')]
names.forEach((a,k)=>a.onclick=()=>{
 fish=k
 let [name,date,months,label,url]=species[k]
 names.forEach((b,n)=>b.setAttribute('aria-pressed',k===n))
 groups.forEach((g,n)=>g.classList.toggle('seasonal',months.includes(n+1)))
 dial.querySelector('i').style.backgroundPosition=(k%2?'100%':'0%')+' '+(k>1?'100%':'0%')
 dial.querySelector('strong').textContent=name
 dial.querySelector('span').textContent=date
 let link=tabs.querySelector('a')
 link.href=url||'https://www.bhlib.cn/d/file/2019-10-05/806e4df5a772a459879223338dbd6f9d.pdf#page=1'
 link.textContent='金色网瓣 · '+label+'　出处 ↗'
 choose(months[0]-1)
})
names[0].click()
btn('了解扎网工序',84,55,23,24,()=>{info.innerHTML='<b>扎网</b><span>绕线 → 织网目 → 拼网片。下方可亲手试织。</span>'})
;['鲜销','加工','电商'].forEach((v,k)=>btn(v,71+k*10,80,9,9,()=>{let a=q(".path").closest(".voy");a.querySelectorAll('.choices button')[k].click();info.innerHTML='<b>'+v+'</b><span>'+[...a.querySelectorAll('.path span')].map(s=>s.textContent.slice(3)).join(' → ')+'</span>'},true))
}
})
})()
