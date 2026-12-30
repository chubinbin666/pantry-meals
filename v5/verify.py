from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=sys.argv[1],args=['--no-sandbox'])
 for w in [390,1360]:
  t=b.new_page(viewport={'width':w,'height':880});errors=[];t.on('pageerror',lambda e:errors.append(str(e)));t.set_default_timeout(1800);t.goto((Path(__file__).parent/'dist/index.html').resolve().as_uri())
  print(w,t.evaluate('document.body.scrollWidth'))
  nav='#side ' if w>900 else '#bottom '
  def go(k):
   t.click(nav+'[data-go='+k+']')
   assert t.evaluate('document.body.scrollWidth')<=w,k
  t.click('#inspire [data-love="0"]')
  t.click('#inspire [data-open="0"]')
  t.click('#add-meal')
  t.click('.cook');t.locator('.timer button').nth(1).click();t.locator('.advance').first.click();t.click('#detail .close')
  go('shop');print(t.inner_text('#shop')[:65])
  go('home');t.click('#eight');t.click('text=确认并生成菜单')
  t.locator('.rail button').nth(1).click()
  assert len(t.locator('.rail button').all())==10
  go('pantry');go('search')
  t.fill('#dish-search','番茄');assert t.locator('#search-results .dish').count()
  go('home');t.click('[data-go=discover]:visible');go('ai')
  t.click('#spinach');t.click('text=查看模拟菜单')
  for act in ['按缺口采购','烹饪完成']:
   t.locator('#pantry-ai').get_by_role('button',name=act).last.click()
   if act=='按缺口采购':
    t.get_by_label('鸡蛋实际数量').fill('6')
    t.get_by_label('菠菜实际数量').fill('350')
   t.click('#batch .primary')
  t.reload()
  print(t.inner_text('#balance'))
  assert '鸡蛋 5个' in t.inner_text('#balance')
  assert t.locator('#inspire [data-love="0"]').get_attribute('aria-pressed')=='true'
  assert not errors,errors
  assert t.evaluate("Array.from(document.querySelectorAll('#inspire img')).every(x=>x.naturalWidth>0)")
  print('PASS',w)
