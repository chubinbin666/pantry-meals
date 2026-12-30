from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=sys.argv[1],args=['--no-sandbox'])
 for w in (390,1360):
  t=b.new_page(viewport={'width':w,'height':880});errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.set_default_timeout(2400)
  t.goto(Path('v5/dist/index.html').resolve().as_uri())
  print(w,t.evaluate("""async()=>{
   let total=0
   for(let id=0;id<18;id++){
    openRecipe(id)
    for(let el of document.querySelectorAll('#overview button')){
     el.click();await document.querySelector('#guide img').decode()
     if($('guide').innerText.includes('undefined')||$('detail').scrollWidth>$('detail').clientWidth+1)throw Error(id)
     total++
    }
    $('detail').close()
   }return total}"""))
  t.evaluate('openRecipe(0)')
  t.click('.cook');t.click('#watch');t.click('#next');t.wait_for_timeout(400)
  t.screenshot(path='/tmp/lesson'+str(w)+'.png')
  t.click('#detail .close');t.click('#eight');t.click('text=确认并生成菜单')
  t.click('#plan .teach');assert t.locator('#overview').is_visible()
  assert not errors,errors
