// Local-only Playwright regression suite. Start a static server on 127.0.0.1:8765 first.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root='http://127.0.0.1:8765/';
const browser=await chromium.launch();
let failures=0;
async function scenario(name, test, width=1366) {
  const context=await browser.newContext({viewport:{width,height:844}});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror', e=>errors.push(e.message));
  try {
    await test(page);
    assert.deepEqual(errors,[]);
    console.log('PASS',name);
  } catch (error) {
    failures++;
    fs.mkdirSync('qa',{recursive:true});
    await page.screenshot({path:'qa/'+name+'.png'});
    console.error('FAIL',name,page.url(),error);
  } finally { await context.close(); }
}
const open=async (page,query='')=>{
  await page.goto(root+query,{waitUntil:'domcontentloaded'});
  await page.locator('#library:not([aria-busy]) #wall .tile, #library:not([aria-busy]) .brand-card, #library:not([aria-busy]) .color-card').first().waitFor({state:'visible'});
  assert.equal(await page.locator('#catalog-notice').isVisible(),false);
};
try {
  await scenario('desktop-filters',async p=>{
    await open(p,'?view=brands&kind=photo&cat=뷰티_코스메틱');
    const panel=p.locator('#filter-panel');
    const fashion=panel.locator('.cat-row').filter({hasText:'패션·의류'});
    assert(await panel.isVisible());
    assert.equal(await panel.getAttribute('aria-modal'),null);
    assert.equal(await p.locator('#filter-open').isVisible(),false);
    assert(await p.locator('#kind-tabs').evaluate(el=>el.scrollWidth<=el.clientWidth));
    await fashion.click();
    await p.waitForURL(url=>url.searchParams.get('cat')?.includes('패션_의류'));
    assert.equal(await panel.locator('.cat-row[aria-pressed=true]').count(),2);
    assert(await fashion.evaluate(el=>el===document.activeElement));
    assert.equal(await p.locator('#library').evaluate(el=>el.inert),false);
    await p.click('#filter-close');
    await p.reload();
    await p.locator('.brand-card').first().waitFor();
    assert.equal(await panel.isVisible(),false);
    await p.click('#filter-open');
    assert(await panel.isVisible());
    await p.click('#filter-clear');
    await p.waitForURL(url=>!url.searchParams.has('cat')&&!url.searchParams.has('kind'));
    assert(await panel.isVisible());
  },1048);
  await scenario('quick-categories',async p=>{
    await open(p,'?view=brands&kind=layout&cat=패션_의류');
    await p.locator('#quick-categories button').filter({hasText:'뷰티·코스메틱'}).click();
    await p.waitForURL(url=>url.searchParams.get('cat')?.includes('뷰티_코스메틱'));
    assert.equal(await p.locator('#quick-categories [aria-pressed=true]').count(),2);
    assert.equal(await p.locator('#filter-panel').isVisible(),false);
    await p.click('#filter-open');
    await p.setViewportSize({width:1100,height:844});
    await p.locator('#filter-scrim').waitFor({state:'hidden'});
    assert(await p.evaluate(()=>!document.querySelector('#library[inert],#filter-panel[inert],.deck[inert]')));
  },390);
  await scenario('search-and-draft',async p=>{
    await open(p);
    await p.fill('#search','금융 모바일 버튼');
    await p.press('#search','Enter');
    await p.locator('#wall .kind-button').first().waitFor();
    await p.click('#filter-open');
    await p.click('[data-collection=brands]');
    await p.locator('#panel-apply').filter({hasText:'46개'}).waitFor();
    await p.click('#panel-apply');
    await p.waitForURL(/collection=brands/);
    assert.equal(await p.inputValue('#search'),'금융 모바일 버튼');
    const count=await p.innerText('#result-count');
    await p.click('#filter-open');await p.click('#panel-reset');await p.keyboard.press('Escape');
    assert.equal(await p.innerText('#result-count'),count);
    await open(p,'?collection=brands&cat=금융&kind=button&device=mobile');
    assert.match(await p.innerText('#result-count'),/^46개/);
  },820);
  for(const kind of ['button','icon'])await scenario('company-'+kind,async p=>{
    await open(p,'?view=brands&kind='+kind);
    const preview=p.locator('.brand-card .card-preview').first();
    await preview.locator('img').first().waitFor({state:'attached'});
    assert.equal(await preview.locator('.preview-fallback').count(),0);
    await preview.click();await p.locator('#brand-dialog[open]').waitFor();
    await p.goBack();await p.locator('#brand-dialog').waitFor({state:'hidden'});
    assert.equal(new URL(p.url()).searchParams.get('kind'),kind);
  });
  await scenario('saved-reload',async p=>{
    await open(p,'?kind=button');
    await p.locator('.tile-heart').first().click();
    await p.click('[data-view=saved]');
    await p.waitForURL(/view=saved/);
    await p.reload();await p.locator('#wall .kind-button').first().waitFor();
    assert.equal(await p.innerText('#saved-count'),'1');
    await p.click('#share-view');await p.getByText('읽기 전용 HTML',{exact:true}).waitFor();
  });
  await scenario('color',async p=>{
    await open(p,'?color=%230033ff');
    await p.click('[data-view=colors]');
    await p.locator('#color-grid .color-card').first().waitFor();
  });
  await scenario('mobile-pair',async p=>{
    await open(p,'?kind=layout&brand=toss-bank&part=hero&device=mobile');
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await p.locator('.tile-hit').first().click();await p.getByText('PC와 모바일 비교',{exact:true}).click();
    await p.getByText('B',{exact:true}).filter({visible:true}).first().click();
    assert.equal(await p.locator('#compare-dialog .compare-column:visible').count(),1);
    await p.keyboard.press('Escape');
    assert(await p.locator('#viewer').isVisible());
  },390);
} finally { await browser.close(); }
if(failures)process.exitCode=1;
