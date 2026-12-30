import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(`.next/server/app/${path}`,'utf8');
assert(read('robots.txt.body').includes('Allow: /\n'));
assert(!read('robots.txt.body').includes('Disallow: /\n'));
const sitemap=read('sitemap.xml.body');
assert.equal((sitemap.match(/<loc>/g)||[]).length,114);
assert(!sitemap.includes('127.0.0.1'));
assert(read('index.html').includes('name="robots" content="index, follow"'));
assert(read('about.html').includes('href="https://lin.ee/5OeYxSk"'));
for(const page of ['about','sites',...['shiva','ridex','nero'].flatMap(slug=>['check/'+slug,'sites/'+slug])]){
  const html=read(page+'.html');
  assert.equal(html.split('href="https://lin.ee/Q4zfZre6"').length,2,page);
  assert(!html.includes('LINE相談は設定待ち'),page);
}
assert(read('about.html').includes('競輪検証編集部'));
assert(read('media/promoter-profit-claims-audit.html').includes('href="https://keirin-kensho.com/media/promoter-profit-claims-audit/"'));
console.log('PASS: public build indexing, 114 sitemap URLs, canonical and LINE contact');

assert(sitemap.includes('https://keirin-kensho.com/directory/'));
assert(read('directory.html').includes('クリアレーサー'));

for(const slug of ['heroes-impact-point-expiry','spark-price-terms-audit','mega-dream-price-terms-audit']){assert(sitemap.includes(`/check/${slug}/`));assert(read(`check/${slug}.html`).includes('/images/site-audits/'));}

assert(sitemap.includes('/news/safety-sanctions-november-2026/'));
assert(read('news/safety-sanctions-november-2026.html').includes('/images/journal/official-safety-20261127.png'));
assert(read('news/safety-sanctions-november-2026.html').includes('公式発表日：2026-11-27'));
assert(read('news/safety-sanctions-november-2026.html').includes('記事掲載日：2026-11-29'));

for(const path of ['check/charista-price-terms-audit','column/safety-rule-effective-dates-2026','news/grand-prix-2026-roster']){assert(sitemap.includes('/'+path+'/'));assert(read(path+'.html').includes('name="robots" content="index, follow"'));}
assert(read('directory.html').includes('チャリスタ'));

for(const path of ["news/girls-grand-prix-2026-roster","news/young-grand-prix-2026-roster","column/line-watching-guide","column/racecard-reading-guide"]){assert(sitemap.includes('/'+path+'/'));assert(read(path+'.html').includes('name="robots" content="index, follow"'));}
assert(read('news.html').includes('/news/girls-grand-prix-2026-roster/'));

for(const path of ['news/rainbow-cup-december-2026','column/race-tactics-watching-guide','check/maison-price-terms-audit']){assert(sitemap.includes('/'+path+'/'));assert(read(path+'.html').includes('name="robots" content="index, follow"'));}
assert(read('media/paid-prediction-promoter-connections.html').includes('charlie-maison.png'));
assert(read('directory.html').includes('競輪メゾン'));

for(const path of ['news/gp-series-fi-two-tournaments-2026','column/bank-length-cant-watching-guide','check/rio-price-terms-audit']){assert(sitemap.includes('/'+path+'/'));assert(read(path+'.html').includes('name="robots" content="index, follow"'));}
assert(read('media/paid-prediction-promoter-connections.html').includes('mimi-rio-link.png'));

for(const path of ['check/strike-price-operator-audit','news/gp2026-press-conference-dec16','column/photo-finish-reading-guide']){assert(sitemap.includes('/'+path+'/'));assert(read(path+'.html').includes('name="robots" content="index, follow"'));}
assert(read('media/paid-promoter-teams-and-contact.html').includes('hal-operators-20261201.svg'));

for(const path of ['media/grandslam-kaitaishinsho-rate-audit','news/beppu-december-weekend-events-2026','column/beppu-dutch-cup-history']){assert(sitemap.includes('/'+path+'/'));assert(read(path+'.html').includes('name="robots" content="index, follow"'));}
assert(read('directory.html').includes('競輪グランドスラム'));
assert(read('index.html').includes('trillion-kaitaishinsho-rate-audit'));

for(const path of [...sitemap.matchAll(/<loc>https:\/\/keirin-kensho.com\/((?:check|media|news|column|guide)\/[^<]+)\/<\/loc>/g)].map(m=>m[1])){const html=read(path+".html");assert(html.includes("よくある質問"),path);assert(html.includes("競輪検証編集部"),path);}
assert.equal((sitemap.match(/<lastmod>/g)||[]).length,106); assert(sitemap.includes("<lastmod>2026-12-04</lastmod>"));

assert(read("sites.html").includes("3サイトの料金・利用条件 比較表"));assert(read("check/nero.html").includes("NEROの無料予想は登録せずに見られる？"));assert(read("check/mega-dream-price-terms-audit.html").includes("競輪メガドリームは1レースの車券代がいくら？"));

for(const path of ['media/insight-monogatari-trial-audit','check/gokuraku-price-terms-audit','news/sasebo-anniversary-2026-december','column/sasebo-new-main-stand-guide']){assert(sitemap.includes('/'+path+'/'));assert(read(path+'.html').includes('name="robots" content="index, follow"'));}
assert(read('directory.html').includes('競輪ゴクラク'));

for(const path of ['check/monogatari-price-results-audit','news/kawasaki-ouka-roster-december-2026','column/uniform-number-class-guide']){assert(sitemap.includes('/'+path+'/'));assert(read(path+'.html').includes('name="robots" content="index, follow"'));}
assert(read('directory.html').includes('ケイリン物語'));

for(const [slug,url] of [['shiva','https://keirin-shiva.com?m=2Yauo'],['ridex','https://ride-x.net?m=vX41a'],['nero','https://nero-keirin.jp?m=vncm']]){
  for(const page of ['index.html','sites.html',`check/${slug}.html`,`sites/${slug}.html`])assert(read(page).includes('href="'+url+'"'),page);
}

for(const [slug,payout,base] of [['shiva',1310670,810000],['ridex',686820,920000],['nero',763940,550000]]){
  for(const page of ['sites','check/'+slug]){
    const html=read(page+'.html');
    assert(html.includes('id="returns"')&&html.includes((100*payout/base).toFixed(1)),page);
    assert(html.includes(payout.toLocaleString('ja-JP')),page);
    assert(!html.includes('docs.google.com/spreadsheets'),page);
    assert(!html.includes('6週間の平均回収率の推移') && !html.includes('6週間の試算'),page);
    assert(html.includes('情報料を除く') && !html.includes('集計で確認が必要な点'),page);
  }
}

assert(sitemap.includes('/gp2026/'));
assert(read('index.html').includes('href="/gp2026/"'));
assert(read('gp2026.html').includes('221,650円'));
for(const file of ['index','gp2026','media/oudou-aomori-return-audit','check/mega-dream-price-terms-audit']){
 const html=read(file+'.html').split('</main>')[0];
 for(const site of ['shiva','ridex','nero'])assert(html.includes('data-referral="'+site+'"'),file);
}
