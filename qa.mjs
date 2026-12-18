import {chromium} from 'playwright'
import sharp from 'sharp'
const origin=process.env.QA_URL||'http://localhost:3117', browser=await chromium.launch({channel:'chrome'}),page=await browser.newPage()
page.on('pageerror',e=>console.error(e.message.slice(0,100)))
const urls=[...(await (await fetch(origin+'/sitemap.xml')).text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>new URL(x[1]).pathname)
let anchors=[],ids=new Set()
for(const path of [...urls,'/missing']){
let res=await page.goto(origin+path,{waitUntil:'domcontentloaded'})
await page.evaluate(()=>document.fonts.ready)
console.log(res.status(),path,await page.title())
anchors.push(...await page.locator('a').evaluateAll(a=>a.map(x=>x.pathname+x.hash)))
for(let id of await page.locator('[id]').evaluateAll(a=>a.map(x=>x.id)))ids.add(path+'#'+id)
for(let width of [1440,1920,1024,768,390,375]){
await page.setViewportSize({width,height:960})
if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))console.error('overflow',width)
if(path==='/'&&[1440,375].includes(width)){
await page.waitForTimeout(700)
await sharp(await page.screenshot()).resize(Math.min(width,900)).toFile('qa'+width+'.jpg')
}}
}
console.log('broken', [...new Set(anchors.filter(x=>!ids.has(x)&&!urls.includes(x)))])
await page.goto(origin+'/contact')
await page.waitForTimeout(800)
await page.locator('.mobile').click()
await page.locator('nav summary').click()
await page.keyboard.press('Escape')
await page.keyboard.press('Escape')
console.log('closed',await page.locator('nav').isHidden())
await page.locator('[name=name]').fill('Test')
await page.locator('[name=email]').fill('test@example.com')
await page.locator('select').selectOption({index:1})
await page.locator('textarea').fill('Development test')
await page.locator('[type=checkbox]').check()
if(origin.endsWith('3117')){
await page.locator('form button').click()
await page.waitForTimeout(1300)
console.log(await page.locator('form').innerText().then(s=>s.slice(-90)))
}
for(let sent of [false,true]){
await page.route('**/api/contact',r=>r.fulfill({json:{sent},status:sent?200:503}))
await page.locator('form button').click()
await page.waitForTimeout(400)
console.log(sent?await page.getByText('Thank you for reaching out.').isVisible():await page.locator('textarea').inputValue())
}
await browser.close()
