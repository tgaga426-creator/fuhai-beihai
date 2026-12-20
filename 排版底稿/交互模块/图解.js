;(()=>{
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const svg=(s,y=88)=>'<svg viewBox="0 0 160 '+y+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+s+'</svg>'
const path=d=>'<path d="'+d+'"/>'
const group=(x,y,s,k=1)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+s+'</g>'
const water=rep(3,i=>path('M8 '+(72+i*5)+'q12 -3 24 0t24 0t24 0t24 0t24 0t24 0'))
const boat=path('M12 49Q67 59 147 46L135 64Q77 71 29 64Z M21 56Q85 66 141 52 M28 61Q78 69 136 58 M47 52Q45 24 61 24H99Q118 24 115 49M62 24Q78 23 77 52')+rep(6,i=>path('M'+(65+i*6)+' 25q13 4 12 25'))
const home=path('M28 40L80 9 132 40H28M39 41V72H121V41M71 72V50H89V72M48 49H61V61H48ZM98 49H111V61H98Z')+rep(8,i=>path('M'+(47+9*i)+' 32l6 -5'))
const fish=path('M20 43Q75 -6 122 40L144 25V62L122 47Q72 85 20 43ZM55 23Q75 4 92 14L97 22M64 49L82 40 80 54Z M47 26Q61 42 48 58')+'<circle cx="38" cy="39" r="2" fill="currentColor"/>'+rep(5,i=>path('M'+(85+i*5)+' 33q6 4 0 8t0 9'))
const table=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="#ffedcf"/>'+rep(6,i=>'<circle cx="'+(x+18*Math.cos(i*Math.PI/3))+'" cy="'+(y+18*Math.sin(i*Math.PI/3))+'" r="2.5" fill="#d99052" stroke="none"/>')
const stove=path('M62 38H98L94 55H66ZM58 36H102M69 30q-7 -7 0 -13M80 30q-7 -7 0 -13M91 30q-7 -7 0 -13')
const tent=path('M14 30Q46 35 80 7Q112 35 146 30L141 37H19ZM22 37V79M138 37V79M49 32H111M80 8V2M34 79H126')+table(80,58)
const raft=group(15,0,home,.68)+path('M16 51H140L153 75H5ZM9 63H145M40 52L34 75M76 52V75M111 52L118 75')+water
const net=path('M30 37Q80 53 130 37L113 68H47ZM30 37Q80 19 130 37M31 34L13 17M13 17H35')+rep(8,i=>path('M'+(40+i*11)+' 41l-6 24'))+water
const truck=path('M12 17H98V63H12ZM98 30H122L146 49V63H98ZM107 35V48H137M55 22V56M38 39H72M43 27L67 51M67 27L43 51')+'<circle cx="34" cy="67" r="9"/><circle cx="121" cy="67" r="9"/>'
const crate=path('M28 23L90 10 133 27 71 43ZM28 23V60L71 79 133 62V27M71 43V79M53 18L96 36V50L107 47V33L65 15')
const market=path('M26 10H134L148 34H12ZM19 34V76H141V34M19 53H141M44 76V54M115 54V76')+rep(7,i=>path('M'+(12+i*19)+' 34q9 16 19 0'))
const plant=path('M13 74V39L51 20V39L89 20V39H110L114 9H131L134 40H147V74ZM114 17H132')+rep(5,i=>path('M'+(24+24*i)+' 49h12v12h-12Z'))
const icons={boat:boat+water,home,fish,tent,raft,net,truck,crate,market,plant,catch:boat+water+path('M20 4Q7 21 30 25Q5 33 6 14Q8 5 20 4M120 48Q146 8 150 68'),cargo:boat+water+group(105,27,crate,.28),ships:boat+water+path('M43 41V16H83V24M56 16V7H68V16'),port:group(0,18,boat,.72)+path('M112 68V8H150M146 8V29Q146 37 139 32M112 31L135 8')+water,sort:group(2,0,fish,.48)+group(73,0,fish,.48)+group(34,38,fish,.55)}
const dots=(n,cols)=>rep(n,i=>'<circle cx="'+(8+(i%cols)*144/(cols-1))+'" cy="'+(10+Math.floor(i/cols)*14)+'" r="4" fill="currentColor" stroke="none"/>')
const ring=(n,label)=>'<circle cx="80" cy="44" r="35" stroke="#ccd6da" stroke-width="8"/><circle cx="80" cy="44" r="35" stroke="#4679ae" stroke-width="8" pathLength="100" stroke-dasharray="'+n+' 100" transform="rotate(-90 80 44)"/><text x="80" y="50" font-size="17" fill="currentColor" stroke="none" text-anchor="middle">'+label+'</text>'
const unit=(icon,title,number,sub='')=>'<div>'+svg(icons[icon]||icon)+'<div><small>'+title+'</small><em>'+number+'</em><small>'+sub+'</small></div></div>'
const draw=(...cells)=>'<div class="draw" style="--count:'+cells.length+'">'+cells.join('')+'</div>'
function fold(el,nodes,label='资料与统计口径'){
let d=document.createElement('details');d.innerHTML='<summary>'+label+'</summary>';d.append(...nodes);el.append(d);return d}
function build(i,title,body,note){
let e=pages[i].querySelector('.evidence'),old=[e.querySelector('.cols'),e.querySelector(':scope>small')];e.classList.add('vizBlock');e.querySelector('h2').textContent=title
e.querySelector('h2').insertAdjacentHTML('afterend',body+'<small>'+note+'</small>')
fold(e,old);return e}
const geo=pages[1].querySelector('.geoBody'),src=geo.querySelector('a')
geo.classList.add('vizBlock')
const art=n=>'<img class="folioArt" src="../三屏渲染/'+n+'.png" alt="'+n+'">'
geo.innerHTML='<div class="folioLead"><div><small>北海外沙　 /　 旧时水上家庭</small><h2>同一片海，两种生计</h2><p>当地世代舟居的疍家人，有的随渔汛出海，有的在港内接送人货。</p><div class="ratioLine"><strong>约 ⅔</strong> 渔户</div><div class="weaveRatio">'+rep(36,i=>'<span class="'+(i<24?'seaInk':'')+'"></span>')+'</div><small>出海捕捞　　　　　　　　　港口驳运</small></div><div>'+art('外沙生计')+'</div></div>'
fold(geo,[src],'地方文史出处')
const pop=build(1,'谁被计入了统计？','<div class="records"><div><small>1949　北海渔民</small><strong>10,650 人</strong><div class="grain">'+rep(100,i=>'<span class="'+(i<47?'seaInk':'')+'"></span>')+'</div><small>2,230 户　·　劳动力 5,053 人，约占 47%</small></div><div><small>1982　北海渔民与船民</small><strong>39,909 人</strong><p>这次还统计了水运船民。</p></div></div>','两次统计范围不同，不能据此推算人口增长。')
pop.querySelector('details').append(pop.querySelector('.measure'))
const catchbox=build(4,'机动船不到一半，承担了九成以上载重。',`<div class="fleetChart">
<div><small>1982　北海船队　 /　 不含全民所有制企业</small><div class="legend"><span>机动船</span>　<span>非机动船</span></div><strong>40.3% → 93.8%</strong><p>同一批船，分别按船数和总载重计算。</p></div>
<svg viewBox="0 0 630 244" role="img" aria-label="机动船766艘占40.3%，载重17496吨占93.8%">
<defs><pattern id="reef" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1H5" stroke="#fff" opacity=".4"/></pattern></defs>
<g class="ribbons"><path fill="#3d79b5" d="M145 18H485V211.2C300 211.2 330 101 145 101Z"/><path fill="#cd8946" d="M145 105C330 105 300 215.2 485 215.2V228H145Z"/><path fill="url(#reef)" d="M145 18H485V228H145Z"/></g>
<g fill="#254978" font-size="17"><text x="8" y="29">船数 · 1,900 艘</text><text x="8" y="73">766 艘</text><text x="8" y="180">1,134 艘</text><text x="497" y="29">载重 · 18,650 吨</text><text x="497" y="117">17,496 吨</text><text x="497" y="226">1,154 吨</text></g></svg></div>
<div class="trips"><div><small>涠洲、斜阳岛　 /　 夜钓鱿鱼</small><em>百斤量级 · 一夜</em></div><div><small>侨港　 /　 2025 年个案</small><em>上百吨 · 一周</em></div></div>`,'载重和渔获分开读。两次作业时间、渔法不同，不能换算产量比。')
const convert=catchbox.querySelector('.unit'),amount=catchbox.querySelectorAll('em')[1]
amount.after(convert);convert.addEventListener('click',()=>amount.textContent=catchbox.querySelectorAll('b')[1].textContent)
catchbox.querySelector('details').append(...catchbox.querySelectorAll('.measure,:scope>a'))
build(9,'鱼排上的家，海面下的网箱',art('鱼排剖面')+'<div class="paired"><div><small>海南陵水　·　新村港</small><em>400 多户疍家渔排</em>浮排连接住屋和养殖区</div><div><small>广西北海　·　离侨港 12 海里</small><em>深水网箱养殖</em>尚无同类常住聚落的图证</div></div>','结构示意　 /　 左图为居住案例，右图为生产设施。')
const shore=build(10,'从一户到一村',`<div class="shoreGraph"><div><small>广西南宁　/　富宁新兴苑</small><strong>121 户</strong><p>600 多人迁入</p></div><svg viewBox="0 0 420 220" role="img" aria-label="121个屋顶代表南宁安置的121户，每个屋顶代表一户">${rep(121,i=>{let x=i%11,y=Math.floor(i/11);return '<g transform="translate('+(210+(x-y)*18)+' '+(8+(x+y)*9)+')" style="--i:'+(x+y)+'"><path fill="#f7daaa" d="M-15 0L0 8 15 0V7L0 16 -15 7Z"/><path fill="#285782" d="M-16 0L-6 -7 10 1 0 9Z"/><path fill="#699ad0" d="M-6 -7L4 -9 17 -1 10 1Z"/><path fill="#3b70a3" d="M0 9L15 1V8L0 16Z"/></g>'})}</svg><div><small>福建宁德　/　截至 2014 年</small><strong>2.4 万人</strong><p>5 个县市区　·　65 个村</p></div></div>`,'图中一座屋顶代表南宁一户。两地记录分列，北海累计上岸人数尚未核实。')
const w=build(8,'喜宴摆在哪里？','<p>北海搭棚设席，梧州连船摆酒。</p>','梧州排席模拟　·　增减席船，厨房船不计桌数。')
const seat=w.querySelector('.seat'),line=seat.querySelector('span'),result=document.createElement('output')
seat.after(result)
function layout(n){
line.innerHTML=rep(n+1,i=>svg(path('M8 44Q23 12 80 12H136Q155 44 136 76H80Q23 76 8 44ZM14 44Q29 17 80 17H132Q146 44 132 71H80Q29 71 14 44Z')+(i?table(57,44)+table(106,44):group(0,5,stove))+(i<n?path('M146 40H160V48H146'):'' )+'<text x="80" y="98" text-anchor="middle" stroke="none" fill="currentColor" font-size="15">'+(i?'席船 '+i:'厨房船')+'</text>',105))
result.textContent=n+' 艘席船　×　2 桌　＝　'+n*2+' 桌'}
let count=2;layout(count)
seat.querySelectorAll('button').forEach((b,k)=>b.addEventListener('click',()=>layout(count+=k?1:-1)))
w.querySelector('details').innerHTML='<summary>北海迎亲路线</summary>'+draw(unit('home','出发','男家'),unit('boat','往返','迎亲艇'),unit('home','接亲','女家'))
const flow=document.querySelector('#livelihood .path').parentElement
const types=[['port','market','fish'],['port','truck','plant'],['sort','crate','truck']]
function route(k){flow.querySelectorAll('.path span').forEach((span,i)=>{span.insertAdjacentHTML('afterbegin',svg(icons[types[k][i]]))})}
flow.querySelectorAll('.choices button').forEach((a,k)=>a.addEventListener('click',()=>route(k)))
route(0);fold(flow,[flow.querySelector('p'),flow.querySelector('.notes')],'线路说明与出处')
})()
;(()=>{
const sea=document.querySelector('#livelihood'),$=(el,s)=>el.querySelector(s)
const group=(host,entries)=>{
const list=entries.filter(([node])=>node)
const bar=document.createElement('div');bar.className='chapTabs';$(host,'.scene4').after(bar)
const tabs=list.map(([section,name],k)=>{
 const b=document.createElement('button');bar.append(b);b.textContent=name
 b.onclick=()=>{list.forEach(([node],i)=>{node.classList.toggle('resting',k!==i);tabs[i].setAttribute('aria-pressed',k===i)});bar.after(section)}
 return b
})
tabs[0].click()
}
const add=(n,arr)=>group(pages[n],arr.map(([s,name])=>[$(pages[n],s),name]))
add(1,[['.geoBody','外沙生计'],['.evidence','人口统计'],['.atlas','区位与雨季'],['.voy','潮位变化']])
add(4,[['.evidence','船数与载重'],['.fishwheel','侨港船队'],['figure','船长换算']])
add(9,[['.evidence','鱼排与网箱'],['.atlas','五地对照']])
const [calendar,knit,flow]=sea.querySelectorAll('.voy')
calendar.hidden=false
group(sea,[[knit,'织网工序'],[flow,'渔获去向'],[calendar,'全年记录']])
const lore=$(pages[6],'.voy')
lore.classList.add('customs')
const plate=document.createElement('div');plate.className='customPlate';lore.prepend(plate)
function ritual(i){
plate.innerHTML=i===2?'<div class="incense"><span></span><span></span><span></span></div><small>出海祈愿　·　返港酬谢</small>':''
if(i<2)plate.append(lore.querySelector('.things svg').cloneNode(true))
}
lore.querySelectorAll('.choices button').forEach((b,i)=>b.addEventListener('click',()=>ritual(i)))
ritual(0)
const observed=new IntersectionObserver(xs=>xs.forEach(x=>x.target.classList.toggle('watching',x.isIntersecting)),{threshold:.12})
document.querySelectorAll('.scene4,.vizBlock,.voy,.atlas').forEach(a=>observed.observe(a))
})()
;(()=>{
const effects=(id,svg)=>document.querySelector('#s'+id+' .scene4').insertAdjacentHTML('beforeend','<svg class="traces" viewBox="0 0 1672 941" aria-hidden="true">'+svg+'</svg>')
const strokes=(d,k=0)=>'<path class="trails" style="--delay:'+k+'s" d="'+d+'"/>'
effects(1,'<circle class="pulsePort" cx="727" cy="358" r="12"/>')
effects(4,[ [176,125,1080],[478,105,918],[748,90,630]].map(([y,h,w],i)=>'<path class="measureDraw" style="--delay:'+(.25*i)+'s" pathLength="1" d="M489 '+(y*.88+66)+'h'+(w*.88)+'"/>').join(''))
effects(6,[0,1,2].map(i=>'<path class="steam" style="--delay:-'+i*1.3+'s" d="M'+(735+18*i)+' 350q-23 -25 0 -48t0 -56"/>').join(''))
effects(7,strokes('M271 751Q365 728 593 738L639 572',0)+strokes('M1350 757L1118 760L1128 550',1.6))
effects(8,strokes('M958 509L1209 510L1456 506',0))
effects(10,strokes('M1280 620Q1105 676 893 622L801 568L643 565Q566 562 505 531'))
effects(11,[0,1,2].map(i=>'<ellipse class="lastWave" style="--delay:-'+i*1.9+'s" cx="1024" cy="672" rx="36" ry="4"/>').join(''))
})()
