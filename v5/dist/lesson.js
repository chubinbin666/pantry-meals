(()=>{
const pics=[
 [1,2,3,'d0'],[4,5,6,'d1'],[10,2,'d2'],[1,3,9],[1,2,3,7,8],
 [11,12,'d5'],[13,14,'d6'],[15,2,'d7'],[16,17,18],[19,20,'d9'],
 [21,3,'d10'],[22,23,24],[25,2,'d12'],[26,2,'d13'],[28,29,30],[31,32,33],[34,35,'d16'],[36,2,'d17']
]
const techniques=[
 ['一半番茄切小块更容易出汁，另一半留大块，成品更有口感。','蛋液先不要搅。等锅边出现一圈凝固的蛋皮，用铲子从锅边向中央推，稍倾锅让还没凝固的蛋液流到空处。','用铲背压破几块番茄，不必把每一块都压碎。锅底开始粘时，先转小火再补水。','沿锅边从下往上翻，别用铲尖切鸡蛋。汁太多可先盛出蛋块，单独收一下番茄汁再合拌。'],
 ['黄瓜擦干再拍，水太多会冲淡拌汁。','用刀面轻压到黄瓜裂开，切段时保留不规则的切面，更容易挂汁。','先让糖和盐在醋中溶解，再拌入黄瓜。','临上桌再拌一次，让沉在碗底的汁重新裹匀。'],
 ['斜切成段，立稳后再切薄片，片形更整齐。','先盛出蛋块，给黄瓜留足锅底空间。','黄瓜下锅后摊开快炒，盐留到最后。'],
 ['打蛋时用筷子挑散成团的蛋清。','先炒出红汁再加水，汤色更均匀。','蛋液用筷子引成细线绕圈淋，先停一下再轻推，蛋花不容易碎。'],
 ['面条先称好，烧汤时就不用离开灶台。','鸡蛋分成略大的块，最后回锅不易碎。','让番茄完全出汁再加水。','面条分散下锅，贴锅底轻轻拨开。','面条会继续吸汤，出锅时多留一点汤汁。'],
 ['先把土豆切出一个平面，平面朝下切片，再叠两三片切丝。','捞出后充分沥干，分散铺入锅底。','醋沿锅边淋，再快速翻匀，别让汁水积在一处。'],
 ['先切一片做厚度参照，后面的片尽量等厚。','土豆片重叠处容易夹生，翻面时顺手拨散。','让青椒接触锅底，炒出香气再与土豆拌匀。'],
 ['青椒剖开，去白筋、去籽，再顺长边切。','蛋刚成块就盛出，别在锅里等青椒。','先炒青椒至略软，再放鸡蛋吸附调味汁。'],
 ['从梗的分叉处切开，较粗的梗纵向剖成两半。','先放粗梗再放小朵，捞出后充分沥水。','蒜末刚有香味就下菜，蒜末发黑会发苦。'],
 ['把厚菜帮斜切成片，增加受热面积。','菜帮变得略透明再放菜叶，别一次全倒入。','出水太多时先把白菜盛出，略收汤汁再拌回。'],
 ['豆腐切好后平放在盘子上，整盘滑入锅里不容易散。','番茄用铲背轻压出汁，留少量块状果肉。','用铲背从锅底向前推，或轻晃锅身，避免把豆腐切碎。'],
 ['大朵蘑菇可以先对半切，再统一切片。','蘑菇先炒出香味再加水，保持小幅翻滚。','淋蛋液前先调小火，汤面太沸会把蛋花冲散。'],
 ['用饭勺把结团的米饭压散，别把米粒碾成泥。','鸡蛋凝固后分成小块，方便和米饭混匀。','用铲背压散饭团，翻匀后再撒盐。'],
 ['薄片错开叠放，切成差不多粗的丝。','鸡蛋先炒成块，盛出后再炒胡萝卜。','用铲子拨开中心，确认没有硬芯再回锅合炒。'],
 ['先把蔬菜切好，肉另用一块板。肉片叠少量再切丝，厚度更均匀。','先摊开肉丝，分批翻动，避免中间结成团。','将青椒和肉丝翻匀，调味料沿锅边分散加入。'],
 ['把较厚的部位片薄，避免薄片已干、厚片仍未熟。','肉片之间留空隙，等底面定型再翻面。','从较厚一侧插入探针，避免探头接触锅底影响读数。'],
 ['切豆腐时先切厚片，再切条，最后切块。','先让菜帮受热软化，再补水把汤底煮开。','豆腐沿锅边慢慢滑入，保持小火微沸。'],
 ['先把菠菜根部的泥沙冲干净，分开菜梗和叶。','鸡蛋单独炒，沥干的菠菜留到最后再合炒。','不要把蛋液直接倒在湿菠菜上，先分开炒，成品更蓬松。']
]
recipe('菠菜炒鸡蛋','',12,[['菠菜',200,'克'],['鸡蛋',3,'个']],[['盐',2,'克'],['食用油',15,'毫升']],[])
detailed['菠菜炒鸡蛋']=[
 ['菠菜焯水，沥干切段','大火','约 30 秒','', '水煮开后先下菠菜梗，稍等片刻再下叶子。叶片变软后捞出，沥去水分，切成约 4 厘米的段。','菠菜叶刚刚塌下，梗能轻松弯曲。','沥水后再切，锅里少出水。'],
 ['鸡蛋打散，推成大块','中火转中小火','1–2 分钟','', '鸡蛋打入碗中搅匀。锅中加 {oilHalf} 毫升油，油热后倒入蛋液。边缘凝固时从外向内推，让蛋液陆续接触锅底。','蛋块柔软，无流动蛋液。盛到干净盘中。','不要不停用力搅碎蛋块。'],
 ['菠菜回锅，最后加盐','中火','约 1 分钟','', '加剩余 {oilHalf} 毫升油，倒入沥干的菠菜，翻炒至水汽减少。倒回鸡蛋，撒入最多 {salt} 克盐，翻匀热透后关火。','菠菜油亮，鸡蛋熟透，盘底没有大摊水。','如果锅里水多，先收掉水分再放鸡蛋。']]
const pic=(id,k)=>{
 const code=pics[id][k]
 return typeof code==='number'?'./step-'+code+'.webp':'./dish-'+code.slice(1)+'.webp'
}
const detail=$('detail')
const stops=[]
function clearTimers(){stops.splice(0).forEach(fn=>fn())}
detail.addEventListener('close',clearTimers)
const bar=document.createElement('div')
bar.className='recipe-bar'
const back=detail.querySelector('.close')
bar.innerHTML='<strong></strong><button data-go="home">首页</button>'
bar.prepend(back)
back.textContent='‹ 返回'
back.setAttribute('aria-label','返回上一页')
back.onclick=()=>detail.close()
bar.lastChild.onclick=()=>detail.close()
detail.prepend(bar)
function clock(s,row){
 let timer,expiry,seconds
 const [minus,button,plus]=row.querySelectorAll('.timer button')
 const badge=row.querySelector('small')
 const label=badge.textContent
 stops.push(stop)
function stop(){clearInterval(timer);timer=null}

const format=(n)=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')

 stop()
 const m=s.match(/(\d+)(?:[–—~-](\d+))?\s*(分钟|秒)/)
 seconds=m?Number(m[1])*(m[3]==='分钟'?60:1):60
 const original=seconds
 function draw(){badge.textContent=timer?"剩余 "+format(seconds):label;button.textContent=(timer?'暂停 ':'开始计时 ')+format(seconds)}
 minus.onclick=()=>{stop();seconds=Math.max(5,seconds-(seconds<=60?5:30));draw()}
 plus.onclick=()=>{stop();seconds+=seconds<60?5:30;draw()}
 button.onclick=()=>{
  if(timer){stop();draw();return}
  if(seconds===0)seconds=original
  expiry=Date.now()+seconds*1000
  timer=setInterval(()=>{
    seconds=Math.max(0,Math.ceil((expiry-Date.now())/1000))
    if(!seconds){stop();badge.textContent='时间到';button.textContent='时间到 · 检查状态';return}
    draw()
  },200)
  draw()
 }
 draw()
}

renderGuide=()=>{
 clearTimers()
 const id=currentRecipe,r=recipes[id],steps=detailed[r.name],guide=$('guide')
 bar.querySelector('strong').textContent=r.name
 guide.innerHTML='<div class="chapter"><h3>图文教学 · '+steps.length+' 步</h3><button>全部收起</button></div>'+steps.map((s,k)=>{
 const directions=formatStep(s[4],r).split('。').filter(Boolean)

 return '<details class="chapter-step" open><summary><em>0'+(k+1)+'</em><span>'+s[0]+'<small>'+s[1]+' · '+s[2]+'</small></span></summary>'+
 '<figure><img src="'+pic(id,k)+'" alt="'+s[0]+'"><figcaption>AI 操作示意</figcaption></figure>'+

 '<ol>'+directions.map(t=>'<li>'+t+'。</li>').join('')+'</ol>'+
 '<div class="timer"><button aria-label="减少时间">−</button><button aria-live="off"></button><button aria-label="增加时间">＋</button></div>'+
 '<div class="look"><b>做到什么程度？</b>'+formatStep(s[5],r)+'</div><div class="hint"><b>手法要点</b>'+techniques[id][k]+'</div><div class="hint"><b>容易出错</b>'+formatStep(s[6],r)+'</div>'+

 '<button class="advance">'+(k===steps.length-1?'完成这道菜':'下一步 · '+steps[k+1][0])+'</button></details>'
 }).join('')+'<div id="finish" hidden></div>'
 const rows=[...guide.querySelectorAll('.chapter-step')]
 const toggle=guide.querySelector('.chapter button')
 const sync=()=>toggle.textContent=rows.every(x=>x.open)?'全部收起':'全部展开'
 toggle.onclick=()=>{const open=!rows.every(x=>x.open);rows.forEach(x=>x.open=open);sync()}
 function jump(i){rows[i].open=true;rows[i].scrollIntoView({block:'start'})}
 rows.forEach((row,k)=>{
   row.ontoggle=sync
   clock(steps[k][2],row)
   row.querySelector('.advance').onclick=()=>{
    if(k+1<rows.length)return jump(k+1)
    const finish=$('finish')
    if(finish.hidden){
      clearTimers()
      finish.hidden=false
      finish.innerHTML='<h3>完成啦！</h3><p>库存尚未扣减，请核对实际用量。</p><button id="again">重新跟做</button>'
      $('again').onclick=()=>{renderGuide();$('guide').scrollIntoView()}
  const items=mealLines([{id,people:app.people}])
  window.batchButtons?.($('again'),pantryRequirements(items,app.pantry),r.name)

    }
    finish.scrollIntoView()
   }
 })
}
const original=openRecipe
openRecipe=id=>{
 original(id)
 const start=detail.querySelector('.cook')
 start.textContent='查看图文教学 · '+detailed[recipes[id].name].length+' 步 ↓'
 start.onclick=()=>$('guide').scrollIntoView()
 detail.querySelector('.prep-list').open=true
}
function attach(){
 const box=$('plan').querySelector('.cols>.box:last-child')
 if(!box||box.querySelector('.teach'))return
 const id=recipes.findIndex(r=>r.name===box.querySelector('h2')?.textContent.trim())
 if(id<0)return
 const btn=document.createElement('button')
 btn.textContent='打开图文教学 →';btn.className='teach on'
 btn.onclick=()=>{
   const old=app.people
   app.people=window.planPortions()
   openRecipe(id)
   detail.addEventListener('close',()=>{app.people=old;refresh()},{once:true})
 }
 box.querySelector('.line').after(btn)
}
new MutationObserver(attach).observe($('plan'),{childList:true})
attach()
window.teachSpinach=()=>openRecipe(17)
})()
