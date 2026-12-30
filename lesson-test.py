from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=sys.argv[1],args=['--no-sandbox'])
 for w in (402,1360):
  t=b.new_page(viewport={'width':w,'height':830},has_touch=True)
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.set_default_timeout(4000)
  t.goto(Path('v5/dist/index.html').resolve().as_uri())
  print(w,t.evaluate("""async()=>{
   let n=0
   for(let i=0;i<18;i++){
    openRecipe(i)
    for(const row of document.querySelectorAll('.chapter-step')){
     await row.querySelector('img').decode()
     if(!row.open||row.innerText.includes('undefined')||$('detail').scrollWidth>$('detail').clientWidth+1)throw Error(i)
     n++
    }
    $('detail').close()
   }return n}"""))
  t.click('#eight');t.click('text=确认并生成菜单');t.click('#plan .teach')
  t.click('.cook');t.tap('.chapter button')
  assert not t.locator('.chapter-step[open]').count()
  t.locator('.chapter-step summary').first.tap()
  t.locator('.timer button').nth(1).tap()
  t.locator('.advance').first.tap()
  t.wait_for_timeout(300)
  t.screenshot(path=f'/tmp/look{w}.png')
  t.tap('.recipe-bar .close')
  assert t.locator('#plan .teach').is_visible()
  t.click('#plan .teach')
  t.locator('.advance').last.click()
  assert t.locator('#finish').is_visible()
  t.tap('.recipe-bar [data-go=home]')
  assert t.locator('#landing').is_visible() and not errors,errors
