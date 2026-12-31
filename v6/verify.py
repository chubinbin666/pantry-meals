import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
p=sync_playwright().start()
b=p.chromium.launch(executable_path=sys.argv[1])
t=b.new_page(viewport={'width':390,'height':844})
errors=[]
t.on("pageerror",lambda e:errors.append(str(e)))
t.goto(Path(__file__).with_name('Pantry-V6.html').resolve().as_uri())
print(t.locator('body').inner_text()[:120])
for i in range(18):
 t.evaluate(f'openDish({i})')
 assert t.evaluate("document.documentElement.scrollWidth<=390 && !main.textContent.includes('undefined')"),i
t.set_default_timeout(2000)
for w in [390,1440]:
 t.set_viewport_size({'width':w,'height':860})
 t.evaluate('localStorage.clear()')
 t.reload()
 def click(s):t.get_by_text(s,exact=True).first.click()
 def nav(i):t.locator('nav button').nth(i).click()
 click('跟着做')
 click('收起')
 click('全部展开')
 click('计时 3 分钟')
 t.locator('#clock button').click()
 click('完成这一步 ✓')
 click('回首页')
 t.fill('#query','番茄炒蛋')
 t.locator('.card .add').first.click()
 t.fill('#query','黄瓜炒鸡蛋')
 t.locator('.card .add').first.click()
 nav(1)
 t.fill('[aria-label=鸡蛋]','4')
 nav(3)
 print(t.evaluate("lack(app.menu)"))
 assert t.evaluate("lack(app.menu).find(x=>x[0]=='鸡蛋')[2]")==2
 click('买到了')
 click('撤销上次入库')
 nav(2)
 for k,v in zip(['n','count','budget'],['8','10','500']):t.fill('[name='+k+']',v)
 t.locator('form button').click()
 print(t.evaluate('[app.menu,cost(app.menu),app.progress]'))
 assert t.evaluate('app.menu.length')==10
 t.fill('[name=budget]','1')
 t.locator('form button').click()
 assert '预算不足' in t.inner_text('#warn')
 t.reload()
 assert t.evaluate('app.menu.length==10&&app.progress[0].includes(0)')
 for i in range(5):
  nav(i)
  assert t.evaluate("document.documentElement.scrollWidth<=innerWidth"),(w,i)
 print('OK',w)
assert not errors,errors
b.close()
p.stop()
