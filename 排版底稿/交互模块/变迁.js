;(()=>{
const source='<a href="https://www.bhlib.cn/d/file/2018-09-13/330ee53674f2c6f8d29b72cb386851ab.pdf#page=10" target="_blank" rel="noopener">黄家蕃《北海水上人家史话》页 10 ↗</a>'
const report='<a href="https://paper.people.com.cn/rmrbhwb/html/2019-06/12/content_1930049.htm" target="_blank" rel="noopener">人民日报海外版 · 2019 年银滩走访 ↗</a>'
const make=(cl,html)=>{let d=document.createElement('div');d.className=cl;d.innerHTML=html;return d}
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const by=(i,s)=>pages[i].querySelector(s)
pages[1].prepend(make('firstRead',`<div><small>广西 · 北海外沙</small><h2>疍家是谁？</h2></div><div><p>“疍家”是对一些世代以水为家的人群的称呼。“渔民”说的是捕鱼这门职业。</p><span>北海外沙有疍家随渔汛出海，也有人在港口驳运。岸上也有渔民。疍家后人迁居岸上，仍可以认同自己的水上家族传统。</span></div><a target="_blank" rel="noopener" href="https://gxbh.wenming.cn/muban/jiaodiantu/201809/t20180927_5464466.shtml">北海疍家史 ↗</a>`))
by(0,'.action').textContent='点击登船'
by(0,'.scene4').append(make('epoch','20 世纪中叶 · 北海疍家舟居生活信息可视化'))
by(2,'.scene4').after(make('oarNote','双桨划行示意　·　北海外沙也有一人摇橹、必要时另添一人划桨的艇。　<a target="_blank" rel="noopener" href="https://www.bhlib.cn/d/file/2018-09-13/330ee53674f2c6f8d29b72cb386851ab.pdf#page=6">地方记载 ↗</a>'))
const cases=[
[['收网机',30,46,'绞轮收拢网具，船员仍需整理网片、分拣渔获。'],['驾驶室',56,54,'操船人从这里观察航向、控制航速。'],['舷外机',84,55,'发动机和推进装置装在船尾外侧，与装在舱内的主机位置不同。']],
[['鱼舱',30,76,'渔获集中存放，工作甲板下还需要给动力设备留出空间。'],['柴油主机',56,77,'主机把燃料的能量转为旋转动力。'],['传动轴',74,80,'这条轴把主机动力送到船尾。'],['螺旋桨',90,80,'桨叶转动把水推向后方，船向前行。'],['甲板灯',46,48,'照明需要电源。发动机停转时，蓄电池也能供灯具使用。']]]
const views=[]
for(const i of [2,3]){
 const scene=by(i,'.scene4'),deck=i===2,items=cases[i-2]
 const nav=make('era',`<span>${deck?'船面 · 人力划桨':'篷下 · 起居空间'}</span><button>传统住家船</button><button>看机动船对照</button><small></small>`)
 scene.append(nav)
 const alt=make('motor',`<img src="../三屏渲染/${deck?'机动船面':'机动剖面'}.png" alt="${deck?'舷外机渔船俯视':'舱内机渔船动力剖面'}"><h2>${deck?'谁在推动这艘船？':'动力怎样传到船尾？'}</h2><small>现代渔船结构示意　 /　 ${deck?'舷外机型':'舱内机型'}</small><div class="motorNote" aria-live="polite"></div>`+
 items.map(([n,x,y],j)=>`<button style="left:${x}%;top:${y}%" aria-label="${n}">${n}</button>`).join('')+
 (deck?'<svg viewBox="0 0 480 270"><path class="rippleM" d="M408 147Q448 141 485 123M411 150Q449 158 482 179"/></svg>':'<svg viewBox="0 0 480 270"><path class="powerM" d="M294 215H428"/><circle class="spinM" cx="431" cy="216" r="14"/></svg>'))
 scene.append(alt)
 const buttons=[...alt.querySelectorAll('button')]
 function select(k){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',k===j));alt.querySelector('.motorNote').textContent=items[k][3]}
 buttons.forEach((b,k)=>b.onclick=()=>select(k));select(deck?2:1)
 const choices=[...nav.querySelectorAll('button')]
 views.push(on=>{
 scene.classList.toggle('powered',on);alt.hidden=!on
 choices.forEach((b,k)=>b.setAttribute('aria-pressed',k===+on))
 choices[0].textContent=on?'← 回到传统船':'传统住家船'
 choices[1].innerHTML=on?'机动渔船':'<img alt="" src="../三屏渲染/'+(deck?'机动船面':'机动剖面')+'.png">看发动机船 ⇄' 
 nav.querySelector('span').textContent=on?'延伸阅读 · 动力变化':(deck?'船面 · 人力划桨':'篷下 · 起居空间')
 nav.querySelector('small').textContent=on?(deck?'舷外机 · 船尾推进':'舱内机 · 轴系推进'):'无发动机 · 舟居生活'
 pages[i].classList.toggle('eraOn',on)
 })
 choices.forEach((b,j)=>b.onclick=()=>{document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));views[i-2](!!j)})
}
views.forEach((fn,k)=>{
 fn(false)
 new IntersectionObserver(([entry])=>{if(!entry.isIntersecting && pages[k+2].classList.contains('eraOn'))fn(false)}).observe(pages[k+2])
})
const engines=make('changeGrid',`<div><small>北海　/　1982 年　·　不含全民所有制企业</small><h2>桨、帆与发动机曾经并存</h2><p>非机动船靠人力或风力。机动船能靠主机推进，也要给燃料和机械留出位置。</p>${source}</div><div><div class="powerNumbers"><span>非机动 <b>1,134</b> 艘</span><span>机动 <b>766</b> 艘</span></div><div class="fleetDots">${repeat(190,i=>'<i style="--n:'+i+'"></i>')}</div><small>1,900 艘北海渔船　·　每格 10 艘，交界格按比例分色</small></div>`)
by(2,'.scene4').after(engines)
const light=make('changeGrid lightStudy',`<div><small>船上的夜晚　/　照明情景模拟</small><h2>船停了，灯还亮吗？</h2><p>发动机负责推进，电池可以单独供电。切换照明，看看可见范围怎样变化。</p><button>无电 · 油灯</button><button>有电 · 甲板灯</button><p class="noteE"></p></div><div class="nightView"><img src="../三屏渲染/机动剖面.png" alt="同一甲板上的照明范围示意"><div></div><small>示意光区 · 非实测照度</small></div>`)
by(3,'.scene4').after(light)
const switches=light.querySelectorAll('button')
switches.forEach((b,k)=>b.onclick=()=>{light.classList.toggle('onE',!!k);switches.forEach((a,j)=>a.setAttribute('aria-pressed',j===k));light.querySelector('.noteE').textContent=k?'多处电灯同时照亮甲板，方便分拣渔获。':'一盏油灯只照亮近处，补网时要靠近光源。'})
switches[0].click()
const shore=make('shoreLife',`<img src="../三屏渲染/迎客新.png" alt="银滩岸居生活场景示意，民宿、家宴和渔港"><div class="shoreWords"><small>广西北海　 /　 银滩疍家小镇　 /　 2019</small><h2>银滩一家人的日子</h2><div>${['出海','开民宿','一家团聚'].map(v=>'<button>'+v+'</button>').join('')}</div><div class="shoreCase" aria-live="polite"></div>${report}</div>`)
by(10,'.evidence').before(shore)
const stories=[['约 20 天 / 月','咸田村的房广雄回忆，过去每月约有二十天在海上。柴油费和人工费都从渔获收入里出。'],['8 间客房','房广雄夫妇把四层回建房改成民宿，留一层自住。报道时，镇上已有 200 多家民宿。'],['端午的团圆饭','儿孙围坐在自家饭桌旁，疍家煲、海鲜粽和炸沙虫照旧上桌。夜晚，小镇还有合唱和舞蹈活动。']]
const quay=make('quay','')
shore.prepend(quay)
quay.append(shore.querySelector('img'))
const storyBtns=shore.querySelectorAll('button')
storyBtns.forEach((b,k)=>b.onclick=()=>{
 storyBtns.forEach((a,j)=>a.setAttribute('aria-pressed',j===k))
 shore.querySelector('.shoreCase').innerHTML='<b>'+stories[k][0]+'</b><p>'+stories[k][1]+'</p>'
 const art=quay.querySelector('img')
 art.src='../三屏渲染/'+['收网新','迎客新','团圆新'][k]+'.png'
 art.alt=['渔民在甲板收网','民宿主人在门前迎接旅客','一家人围桌吃端午饭'][k]
 shore.dataset.story=k
})
storyBtns[1].click()
by(10,'.evidence h2').textContent='其他地区的安置记录'
})()
;(()=>{
const end=document.createElement('div')
end.className='settle'
end.innerHTML=`<small>北海　 /　 定居与户籍</small><h2>有些家庭，后来把家搬上了岸</h2>
<div class="years"><div>1949 年后　·　土地与生计<b>有人耕沙田，有人继续捕鱼</b><p>政府鼓励上岸居住。有些家庭开始耕种沙田，也有人加入渔业合作社。地方记述没有给出全市统一分地的亩数或产权安排。</p><a href="https://bhlib.cn/d/file/2020-01-15/a85d8ffbc7a55bc3175d3665742c61db.pdf" target="_blank" rel="noopener">顾乃聪《渐行渐远的疍家棚》 ↗</a></div>
<div>20 世纪五六十年代　·　居住<b>岸上有瓦房，水边还有棚</b><p>高德镇土改时曾给部分疍家分瓦房，一些家庭仍选择临海搭棚。五六十年代，外沙还有水上棚屋。各家搬上岸的时间并不一致。</p><a href="https://www.bhlib.cn/upload/files/2025/8/14/14.疍家文化及北海疍家.pdf#page=7" target="_blank" rel="noopener">王戈《疍家文化及北海疍家》 ↗</a></div>
<div>2019 年报道　·　银滩回建<b>两村 6,000 多人搬迁回建</b><p>银滩景区改造时，咸田、白虎头两村的村民搬迁回建，政府规划安置区，配套水、电、气。这是后来的村庄搬迁，不能算作首次上岸人数。</p><a href="https://paper.people.com.cn/rmrbhwb/html/2019-06/12/content_1930049.htm" target="_blank" rel="noopener">人民日报海外版 · 银滩走访 ↗</a></div></div>
<div class="register"><b>住船时也有户口吗？</b><p>1958 年《户口登记条例》规定，水上居民每户发一本户口簿。按当时的一般规定，跨户口管辖区迁居，由本人或户主申报迁出，领取迁移证件，到新住地办理迁入。北海各户具体迁籍时间和户别变化，仍需查当地户籍档案。</p><a href="https://www.beijing.gov.cn/zhengce/zhengcefagui/qtwj/201008/t20100823_776540.html" target="_blank" rel="noopener">全国制度 · 第四、十、十三条 ↗</a></div>`
document.querySelector('.shoreLife').before(end)
})()
;(()=>{
const press='https://gxbh.wenming.cn/muban/jiaodiantu/201809/'
const plates=[
 [press+'W020180927537117722948.jpg','北海 · 收获　谭瑞军摄｜2018 年刊载'],
 [press+'W020180927537117665768.jpg','外沙岛内港 · 马斌摄｜2018 年刊载'],
 ['https://paper.people.com.cn/rmrbhwb/res/2019-06/12/12/rmrbhwb2019061212p32_b.jpg','银滩疍家小镇夜景｜2019 年刊载']]
document.querySelectorAll('.settle .years>div').forEach((d,i)=>{
 const [url,caption]=plates[i],link=document.createElement('a')
 link.className='reportPhoto';link.href=i===2?d.querySelector('a').href:press+'t20180927_5464466.shtml'
 link.target='_blank';link.rel='noopener'
 link.innerHTML='<img referrerpolicy="no-referrer" alt="'+caption+'" src="'+url+'"><span>'+caption+' ↗</span>'
 link.firstChild.onerror=()=>{link.firstChild.hidden=true;link.lastChild.prepend('查看原图 · ')}
 d.querySelector('b').before(link)
})
const panel=document.createElement('div')
panel.className='wellStudy'
panel.innerHTML=`<div class="dryDeck"><small>接上图　／　北海住家船 · 生活示意</small>
<h2>铺席下面，放得下活鱼吗？</h2>
<div class="deckDetail"><img src="../三屏渲染/03船舱.png" alt="同一艘住家船的舱板下，隔板之间摆着竹篮和木箱"></div>
<p>顺着铺席往下看，竹篮和木箱收在舱板下。这一格要保持干燥，不能直接灌水养鱼。现有资料没有标出这类北海住家船的活鱼舱。</p></div>
<div><small>渔获离船后　／　北海涠洲岛 · 石斑鱼</small>
<h2>渔民把活鱼交给谁？</h2>
<svg viewBox="0 0 510 178" aria-label="渔民捕捞石斑鱼，交售给外贸部门，再入鱼池暂养或装船保活"><g fill="none" stroke="#286097" stroke-width="2">
<defs><g id="wellFish" fill="#fff2cf" stroke="#214d79" stroke-width="1.4"><path d="M0 0Q22 -19 46 -1L58 -8L55 0L58 8L46 2Q22 20 0 0Z"/><path d="M14 -7Q20 0 14 7M19 0L29 4L26 -1M23 -9L28 -14L37 -6"/><circle cx="8" cy="-1" r="1"/></g></defs><path d="M104 86H150m-8 -6 8 6 -8 6M253 86C300 86 277 42 324 42M316 36l8 6 -8 6M253 86C300 86 277 134 324 134M316 128l8 6 -8 6" stroke="#b67837"/>
<g transform="translate(50 82) scale(1.35) translate(-29 0)"><use href="#wellFish"/></g>
<path d="M164 65H239L230 101H174ZM175 66Q201 18 228 66M168 77H236M171 89H233M182 65L186 101M201 65V101M220 65L216 101"/>
<path d="M339 26V60H402V26M339 37q8 -6 16 0t16 0t16 0t15 0M336 125H410L399 144H348ZM350 125V109H375V125M380 125V115H400V125M330 150q9 -5 18 0t18 0t18 0t18 0"/>
<use href="#wellFish" transform="translate(357 48) scale(.47)"/></g>
<g fill="#194978" font-size="17" text-anchor="middle"><text x="50" y="131">捕获</text><text x="201" y="131">交售</text><text x="458" y="48">鱼池暂养</text><text x="458" y="140">装船保活</text></g></svg>
<p>当地记载，渔民把活石斑鱼交售给外贸部门。收购方用鱼池暂养，或装上配有保活设备的船，运往香港。</p>
<a href="https://www.bhlib.cn/upload/files/2025/6/6/5.资源与经济.pdf#page=2" target="_blank" rel="noopener">北海《资源与经济》 · 第 2 页 ↗</a></div>
<details class="wellCompare"><summary>另看船型对照　／　活鱼舱通水，船为什么还能浮？</summary>
<div class="wellPair"><div><small>湖南零陵木渔船　／　前舱局部 · 非上图船型</small>
<svg viewBox="0 0 560 245" role="img" aria-label="前舱的活鱼舱隔在货舱和火舱之间，活动木板下有鱼，水从舱底小孔交换">
<defs><pattern id="plankLines" width="30" height="6" patternUnits="userSpaceOnUse"><path d="M0 1H30M1 4H22" stroke="#48769f" stroke-width=".6"/></pattern>
</defs>
<path d="M0 113H560V245H0Z" fill="#aed4e1"/>
<path d="M12 61H548V185H133Q67 167 12 61Z" fill="#faf0d8" stroke="#214d79" stroke-width="4"/>
<path d="M12 61H548V185H133Q67 167 12 61Z" fill="url(#plankLines)"/>
<path fill="#4b83b4" d="M199 113H396V183H199Z"/>
<path d="M198 61V185M396 61V185M116 61V178" stroke="#234e75" stroke-width="6"/>
<path d="M201 57H394" stroke="#ad753e" stroke-width="7" stroke-dasharray="22 2"/>
<g class="wellSwim"><use href="#wellFish" x="225" y="136"/><use href="#wellFish" x="282" y="161"/><use href="#wellFish" x="315" y="132"/></g>
<path d="M242 185H254M342 185H354" stroke="#aed4e1" stroke-width="8"/>
<path d="M0 113H560" stroke="#125992" stroke-width="1.6" stroke-dasharray="6 4"/>
<text x="6" y="136" font-size="15" fill="#174675">水线</text>
<g fill="#fff6d5" class="flowDots"><circle cx="248" cy="184" r="4"/><circle cx="348" cy="187" r="4"/></g>
<path d="M197 158L159 195H120M396 158L436 195H470" fill="none" stroke="#9c5821" stroke-width="2"/>
<g font-size="16" fill="#194978"><text x="80" y="216">隔水舱壁</text><text x="430" y="216">隔水舱壁</text></g>
<g text-anchor="middle" font-size="16" fill="#163f66"><text x="63" y="38">船首</text><text x="156" y="105">货舱</text><text x="296" y="38">可揭开的木板</text><text x="296" y="96" font-size="21">活鱼舱</text><text x="470" y="105">火舱</text><text x="298" y="234">舱底通水孔</text></g></svg><a target="_blank" rel="noopener" href="https://www.huse.edu.cn/__local/0/B4/A8/4A0A84F4A660CC7CAF79C39E22E_74DBDE28_719E6.pdf#page=3">船例出处 ·《湘江上游渔文化记忆》 ↗</a></div><div>
<h2>水能进鱼舱，不能漫进邻舱</h2>
<p>这条木船在货舱和做饭的火舱之间，另设了活鱼舱。上面的活动木板供人走动和取鱼，两侧的舱壁负责隔水。</p>
<div class="wellTabs"><button>看水线</button><button>看浮力</button><button>看保活</button></div><p aria-live="polite"></p>
<a target="_blank" rel="noopener" href="https://www.fao.org/fishery/docs/CDrom/FAO_Training/FAO_Training/General/x6709e/x6709e14.htm">联合国粮农组织 · 活鱼运输原理 ↗</a></div></div></details>`
const tabs=panel.querySelectorAll('button')
tabs.forEach((b,i)=>b.onclick=()=>{
 tabs.forEach((a,k)=>a.setAttribute('aria-pressed',i===k))
 panel.dataset.step=i
  panel.querySelector('.wellTabs+p').textContent=['舱底小孔与外水相通。船静止、水面平稳时，通气的鱼舱内外水面基本齐平。虚线表示同一条水线。','通水部分会损失浮力。其余封闭船体排开的水仍能托住全船，船才浮得住。若舱壁漏水、船超载或水漫过舷边，仍可能沉没。','水交换能带来溶氧。装得过密时，鱼耗氧快，单靠通水也未必够。运输时还要考虑水温、鱼种和航程。'][i]
})
tabs[0].click()
document.querySelector('#s3 .lightStudy').after(panel)
})()
