// Run against a production build on port 3111 with NEXT_PUBLIC_GA_ID set.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';

const browser = await puppeteer.launch();
try {
  const page = await browser.newPage();
  const origin = 'https://keirin-kensho.com';
  await page.setRequestInterception(true);
  page.on('request', async req => {
    const url = new URL(req.url());
    if (url.origin !== origin) return req.abort();
    const res = await fetch('http://127.0.0.1:3111' + url.pathname + url.search);
    await req.respond({status:res.status,contentType:res.headers.get('content-type'),body:Buffer.from(await res.arrayBuffer())});
  });
  const article = '/check/nero/';
  await page.goto(origin + article);
  await page.waitForFunction(() => window.dataLayer?.some(x=>x[0]==='config'));
  const click = () => page.evaluate(() => {
    document.addEventListener('click', e=>e.preventDefault(), {capture:true});
    for (const link of document.querySelectorAll('a[target="_blank"]')) link.click();
    return window.dataLayer.filter(x=>x[0]==='event').map(x=>[x[1],x[2].source_article,x[2].page_location]).sort();
  });
  const all = (from,path) => ['nero','ridex','shiva'].map(site=>['referral_'+site,from,origin+path]);
  await page.click('.compare-banner');
  await page.waitForFunction(()=>location.pathname==='/sites/' && window.dataLayer?.length);
  // Each site has a summary link and a detailed link. Exercise both.
  const comparison = [...all(article,'/sites/'),...all(article,'/sites/')].sort();
  assert.deepEqual(await click(),comparison);
  assert.deepEqual(await click(),[...comparison,...comparison].sort());
  for (const path of ['/','/gp2026/','/media/oudou-aomori-return-audit/','/check/mega-dream-price-terms-audit/',article,'/check/shiva/','/check/ridex/']) {
    await page.goto(origin+path);
    await page.waitForFunction(()=>window.dataLayer?.length);
    assert.deepEqual(await click(),['/','/gp2026/','/media/oudou-aomori-return-audit/','/check/mega-dream-price-terms-audit/'].includes(path) ? all(path,path) : Array(2).fill(['referral_'+path.split('/')[2],path,origin+path]));
  }
  console.log('PASS: home, all reviews, comparison attribution, source links excluded. No external requests sent.');
} finally { await browser.close(); }
