(()=>{
const paths={
home:'M3 10 12 3l9 7v10H15v-7H9v7H3Z',
book:'M12 6Q7 3 2 5v15q5-2 10 0 5-2 10 0V5Q17 3 12 6v14',
ai:'M10 3Q11 12 20 13Q11 14 10 23Q9 14 1 13Q9 12 10 3ZM19 1v6M16 4h6',
fridge:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM4 10h16M8 6v1M8 13v3',
bag:'M4 8h16l1 13H3L4 8Zm4 1V6a4 4 0 0 1 8 0v3',
heart:'M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5Z',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
arrow:'M4 12h16m-6-6 6 6-6 6',
refresh:'M20 9a8 8 0 0 0-15-2L3 10m0-6v6h6m-5 5a8 8 0 0 0 15 2l2-3m0 6v-6h-6',
leaf:'M3 16C-1 4 14 7 21 2c0 11-2 20-16 16M2 22 15 10',
plus:'M5 12h14M12 5v14',search:'M17 17l5 5M18 10A8 8 0 1 1 2 10a8 8 0 1 1 16 0'}
const svg=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const nav=[['home','首页','home'],['search','菜谱中心','book'],['ai','智能配餐','ai'],['pantry','我的厨房','fridge'],['shop','采购清单','bag'],['favorites','我的收藏','heart']]
const logo='<div class="mark"><b>'+svg('leaf')+'</b>食材刚刚好</div>'
const main=document.querySelector('main'),ask=$('ask'),plan=$('plan'),panel=$('pantry-ai'),query=$('query')
const oldTrial=$('trymeal').parentElement
const oldTop=document.querySelector('main>section')
if(oldTop.contains(oldTrial))oldTop.hidden=true
oldTrial.hidden=true
document.querySelector('header').hidden=true
const navHtml=mobile=>nav.slice(0,mobile?5:6).map(([k,t,ic],i)=>'<button data-go="'+k+'">'+svg(ic)+'<span>'+(mobile?['首页','菜谱','AI 配餐','厨房','采购'][i]:t)+'</span></button>').join('')
document.body.insertAdjacentHTML('afterbegin','<aside id="side">'+logo+'<nav>'+navHtml(false)+'</nav><div class="sidefoot"><b>V5.2 · 私人预览</b><br>模拟配餐 · 仅本机保存</div></aside><nav id="bottom">'+navHtml(true)+'</nav>')
main.insertAdjacentHTML('afterbegin','<div id="topbar"><div id="crumb"></div>'+logo+'<div class="toptools"><span>私人预览 · 模拟配餐</span><button data-go="favorites" aria-label="我的收藏">'+svg('heart')+'</button></div></div><section id="landing"><section id="hero"><div class="overline">'+svg('leaf')+' 私人厨房</div><h1>今天想吃什么？</h1><p>用现有食材，搭一顿家常饭。</p><div id="slot"></div><div class="shortcuts"><button data-go="discover">用现有食材</button><button id="two">两人晚餐</button><button id="eight">8 人家宴</button></div></section><div id="stats"></div><div class="vtitle"><h2>今日灵感</h2><button id="shuffle">'+svg('refresh')+' 换一组</button></div><div id="inspire" class="gallery"></div><div id="recent"></div></section><section id="loved"><h2>我的收藏</h2><div class="gallery" id="saved"></div></section>')
$('slot').append(query)
query.querySelector('button').innerHTML=svg('ai')+'<span>帮我配餐</span>'
const w=$('wish')
w.value='';w.placeholder='搜菜名，或输入人数和预算'
const ledger=$('ledger')
$('pantry').prepend(ledger)
ledger.append($('resettrial'))
$('resettrial').textContent='重置示例库存'
const demoButton=ask.querySelector(':scope > button:last-child')
ask.innerHTML='<h2>智能配餐</h2><p>输入人数、预算和菜数，确认口味后再排菜单。</p><div id="askSlot"></div><div class="shortcuts"><button id="pair">两人晚餐</button><button id="feast">8 人家宴</button><button id="spinach">菠菜炒鸡蛋示例</button></div>'
if(demoButton)ask.append(demoButton)
if(window.inWorkbench){
 $('resettrial').hidden=$('spinach').hidden=true
 document.querySelector('.sidefoot').textContent='工作台 · 收藏仅本次有效'
 document.querySelector('.toptools span').textContent='工作台配餐'
 for(const id of ['two','eight','pair','feast'])$(id).textContent+=' · 本地'
}
$('search').insertAdjacentHTML('afterbegin','<div class="vtitle"><h2>菜谱中心</h2><button data-go="discover">'+svg('leaf')+' 按食材找菜</button></div>')
$('discover').insertAdjacentHTML('afterbegin','<div class="vtitle"><h2>按食材找菜</h2><button data-go="search">全部菜谱 →</button></div>')
const order=[0,14,8,1,5,15,10,12,2,3,4,6,7,9,11,13,16,17]
const photo=id=>'<div class="dishpic"><img alt="" src="./dish-'+id+'.webp"></div>'
let pageName='home',offset=0
const read=k=>{if(window.inWorkbench)return [];try{return JSON.parse(localStorage.getItem('v5-'+k))||[]}catch{return []}}
let saved=read('saved'),history=read('history')
const store=(k,v)=>{if(window.inWorkbench)return;try{localStorage.setItem('v5-'+k,JSON.stringify(v))}catch{tell('无法保存到当前浏览器')}}
function cards(ids){
return ids.map(id=>{
 const r=recipes[id],s=summary(r)
 return '<article class="dish"><button data-open="'+id+'">'+photo(id)+'<strong>'+r.name+'</strong><small>'+svg('clock')+r.time+' 分钟 <i>·</i> '+app.people+' 人份 <i>·</i> <em class="'+(s.missing.length?'lack':'')+'">'+(s.missing.length?'缺 '+s.missing.length+' 种':s.unknown.length?'待核量':'食材齐全')+'</em></small></button><button class="love" aria-label="收藏'+r.name+'" aria-pressed="'+saved.includes(id)+'" data-love="'+id+'">'+svg('heart')+'</button></article>'
}).join('')
}
function paint(){
 const owned=Object.values(app.pantry).filter(p=>p.owned),food=owned.filter(p=>p.category==='food').length
 const stats=[['pantry','fridge','现有食材',food,'种'],['pantry','leaf','常用调料',owned.length-food,'种'],['shop','bag','待采购',aggregate().filter(r=>r.short>0).length,'种'],['favorites','heart','收藏菜谱',saved.length,'道']]
 $('stats').innerHTML=stats.map(([go,ic,t,n,u])=>'<button data-go="'+go+'"><b>'+svg(ic)+'</b><span>'+t+'<strong>'+n+' <small>'+u+'</small></strong></span></button>').join('')
 $('inspire').innerHTML=cards(Array.from({length:6},(_,i)=>order[(i+offset)%order.length]))
 $('saved').innerHTML=cards(saved)||'<p>还没有收藏。点击菜品右上角的爱心，就能在这里找到它。</p>'
 $('recent').innerHTML=history.length?'<div class="vtitle"><h2>最近查看</h2></div><div class="gallery">'+cards(history.slice(0,3))+'</div>':''
}
function go(k){
 pageName=k
 const tab=['discover','search','pantry','shop'].includes(k)
 document.body.dataset.page=k
 $('crumb').textContent=k==='home'?'食材刚刚好  /  首页':nav.find(x=>x[0]===k)?.[1]||'按食材找菜'
 document.querySelectorAll('#side button,#bottom button').forEach(b=>b.classList.toggle('chosen',b.dataset.go===(k==='discover'?'search':k)))
 $('landing').hidden=k!=='home';$('loved').hidden=k!=='favorites'
 ask.hidden=k!=='ai';plan.hidden=k!=='ai'
 panel.hidden=k!=='ai'||!panel.textContent
 if(k==='home'||k==='ai')$(k==='home'?'slot':'askSlot').append(query)
 if(tab)originalSwitch(k)
 else document.querySelectorAll('.view').forEach(el=>el.hidden=true)
 if(k==='home'||k==='favorites')paint()
 if(k==='search')renderSearch()
 window.scrollTo(0,0)
}
const originalSwitch=switchTab
switchTab=go
const oldOpen=openRecipe
openRecipe=id=>{
 history=[id,...history.filter(v=>v!==id)].slice(0,6);store('history',history)
 oldOpen(id)
 const content=$('detail-content')
 content.insertAdjacentHTML('afterbegin',photo(id))
 const start=document.createElement('button')
 start.className='cook';start.textContent='开始跟做 →'
 start.onclick=()=>{$('guide').scrollIntoView({block:'start'})}
 content.querySelector('h2').after(start)
}
$('detail').addEventListener('close',()=>{if(pageName==='home')paint()})
card=id=>cards([id])
bindCards=()=>{}
document.addEventListener('click',e=>{
 const el=e.target.closest('button')
 if(!el)return
 const d=el.dataset
 if(d.go)go(d.go)
 if(d.open!=null)openRecipe(+d.open)
 if(d.love!=null){
 const id=+d.love
 saved=saved.includes(id)?saved.filter(v=>v!==id):[id,...saved];store('saved',saved)
 document.querySelectorAll('[data-love="'+id+'"]').forEach(b=>b.setAttribute('aria-pressed',saved.includes(id)))
 paint()
 }
})
$('shuffle').onclick=()=>{offset=(offset+3)%order.length;paint()}
const submit=query.onsubmit
let preset=false;const presetBase=window.demo;window.demo=k=>{preset=true;try{presetBase(k)}finally{preset=false}}
query.onsubmit=e=>{
 e.preventDefault()
 const t=w.value.trim()
 if(!t){w.focus();w.placeholder='输入一道菜名，或说说几个人吃饭';return}
 if(window.inWorkbench&&!preset&&!recipes.some(r=>r.name.includes(t))){
  go('ai');plan.innerHTML=''
  if(window.requestModel)window.requestModel()
  else {panel.hidden=false;panel.textContent=$('connection').textContent}
  panel.scrollIntoView();return
 }
 if(!/人|预算|位|元|道菜|块钱/.test(t)){
  go('search');$('dish-search').value=t;app.query=t;renderSearch();return
 }
 go('ai');panel.hidden=true;submit(e)
}
$('pair').onclick=$('two').onclick=()=>demo(1)
$('feast').onclick=$('eight').onclick=()=>demo(0)
$('spinach').onclick=()=>{plan.innerHTML='';$('trymeal').click()}
window.closePlan=()=>{plan.innerHTML='';go('home')}


const oldReopen=window.reopenPlan
window.reopenPlan=()=>{if(pageName==="ai")oldReopen()}
const decorate=()=>{const box=plan.querySelector(".cols .box:last-child");if(!box||box.querySelector(".dishpic"))return;const id=recipes.findIndex(r=>r.name===box.querySelector("h2")?.textContent.trim());if(id>=0)box.querySelector(".line").insertAdjacentHTML("afterend",photo(id))};new MutationObserver(decorate).observe(plan,{childList:true})
plan.innerHTML=''
const oldRefresh=refresh
refresh=()=>{oldRefresh();paint()}
$('shop').insertAdjacentHTML('afterbegin','<div id="buyAll"></div>')
const origShop=renderShop
renderShop=()=>{origShop();$('buyAll').innerHTML='<h2>采购清单</h2>';if(app.meals.length)window.batchButtons?.($('buyAll').firstChild,aggregate(),'备菜清单')}
const oldGuide=renderGuide
let interval
renderGuide=(scroll=true)=>{
 clearInterval(interval);oldGuide(scroll)
 const timer=document.createElement('div')
 timer.className='timer'
 timer.innerHTML='<button>−</button><button>计时 03:00</button><button>＋</button>'
 let seconds=180,running=false,until
 const [minus,toggle,plus]=timer.children
 const draw=()=>toggle.textContent=(running?'暂停 ':'计时 ')+String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0')
 minus.onclick=()=>{if(!running){seconds=Math.max(30,seconds-30);draw()}}
 plus.onclick=()=>{if(!running){seconds+=30;draw()}}
 toggle.onclick=()=>{
  running=!running;clearInterval(interval);until=Date.now()+seconds*1000;draw()
  if(running)interval=setInterval(()=>{seconds=Math.max(0,Math.ceil((until-Date.now())/1000));draw();if(!seconds){clearInterval(interval);running=false;toggle.textContent='时间到 · 重计';seconds=180}},250)
 }
 $('guide').querySelector('.guide-badges').after(timer)
}
$('detail').addEventListener('close',()=>clearInterval(interval))
go('home')
})()
