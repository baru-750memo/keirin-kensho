import {CompareLink,SiteChoices} from '@/components/SiteComparison';
import {articles} from '@/lib/content';

const title='競輪グランプリ2026｜発走時間・車番と並び・放送・結果';
const description='犬伏湧也が優勝。2着吉田拓矢、3着古性優作。3連単12,650円。テレビ中継の開始時間、車番と並び、ヤングの結果、駐車場と交通規制図を掲載。';
export const metadata={title,description,alternates:{canonical:'/gp2026/'},openGraph:{title,description,url:'/gp2026/',images:['/images/journal/gp21-20261221.png']}};

const races=[
 ['28','月','ヤングGP','young-grand-prix-2026-roster','16:00 BS日テレ'],
 ['29','火','ガールズGP','girls-grand-prix-2026-roster','16:05 日本テレビ（関東）'],
 ['30','水','KEIRIN GP','grand-prix-2026-roster','16:00 日本テレビ系・NHK BS']
];
const past=[
 ['2025','平塚','郡司浩平','1-6-5','20,490'],['2024','静岡','古性優作','1-6-9','19,300'],
 ['2023','立川','松浦悠士','3-5-4','21,370'],['2022','平塚','脇本雄太','9-1-2','4,760'],
 ['2021','静岡','古性優作','4-3-2','10,520'],['2020','平塚','和田健太郎','4-2-9','221,650'],
 ['2019','立川','佐藤慎太郎','4-3-8','143,920'],['2018','静岡','三谷竜生','1-2-4','21,440'],
 ['2017','平塚','浅井康太','9-8-1','28,230'],['2016','立川','村上義弘','3-6-8','41,560']
];
export default function GrandPrix(){
 const colors=articles.find(a=>a.slug==='uniform-number-class-guide')!.sections.find(s=>s.table?.headers.includes('28日 ヤング'))!.table!;
 return <article className="gp-page">
  <a className="gp-back" href="/">競輪検証　/　特集</a>
  <header><b>IWAKI TAIRA　／　12.28 — 12.30</b><h1>競輪グランプリ2026</h1>
   <p>30日は<strong>犬伏湧也が優勝</strong>。<a href="/news/gp2026-inubushi-result/">2→7→1の着順と払戻を見る →</a> 29日のガールズは佐藤水菜が連覇。28日のヤングは森田一郎が優勝しました。</p>
   <img src="/images/journal/gp21-20261221.png" alt="いわき平公式特設サイトの12月30日出場選手9人" fetchPriority="high"/>
  </header>
  <nav className="gp-nav" aria-label="特集の目次"><a href="#tv">放送・配信</a><a href="#riders">車番・並び</a><a href="#venue">現地観戦</a><a href="#results">結果・賞金</a></nav>
  <section id="tv"><h2>日程とテレビ中継</h2><p>放送開始と発走は別の時刻です。29日の地上波は関東ローカル。無料でスマホから見る場合は、<a href="https://gp2026.tairakeirin.com/information/broadcast/">公式の放送・TVer案内</a>で配信予定を確認してください。</p>
  <div className="gp-days">{races.map(([day,dow,name,slug,tv])=><a href={'/news/'+slug+'/'} key={day}><b>12/{day}（{dow}）</b><strong>{name}</strong><span>{tv}</span><em>{day==='28'?'結果と並び':'出場選手を見る'} →</em></a>)}</div>
  <a href="/news/gp2026-tv-start-time/">放送エリア・TVer・見逃し配信の詳細 →</a></section>
  <CompareLink placement="gp_schedule"/>
  <section id="riders"><h2>車番別に見る出場選手</h2>
  <table><thead><tr><th>車番</th>{races.map(r=><th key={r[0]}>{r[0]}日</th>)}</tr></thead><tbody>{colors.rows.map(([color,...names],i)=><tr key={color}><th scope="row">{i+1} {color}</th>{names.map((n,k)=><td key={k}>{n}</td>)}</tr>)}</tbody></table>
  <p>29日は7車、28日と30日は9車です。30日の並びは12月16日の会見時点で近畿が9 → 1、中四国が5 → 2 → 6、関東が4 → 7。3と8は単騎です。</p>
  <div className="gp-guide"><a href="/news/gp2026-keirin-jp-suspension/">25日夜から競輪再開｜GP期間もKEIRIN.JPは停止 →</a><a href="/news/gp2026-prosports-extra/">公式号外の出場予定選手一覧 →</a><a href="/column/gp2026-photo-order/">9人の写真と車番の読み方 →</a></div><a href="/news/gp2026-press-conference-dec16/">共同会見の写真と並びの詳細 →</a>　<a href="/column/uniform-number-class-guide/">色分けの早見表 →</a></section>
  <section id="venue"><h2>いわき平で観戦するなら</h2><p>寺内大吉記念杯の仁王賞・韋駄天賞は1Rから10R。両大会を最初から見る場合は10時45分の発走に合わせて移動を計画しましょう。</p>
  <div className="gp-guide"><a href="/news/gp2026-open-practice/">公開練習と選手紹介の時間 →</a><a href="/column/gp2026-admission/">一般入場・クロークの場所 →</a><a href="/column/gp2026-sales-deadline/">11Rの窓口別締切 →</a><a href="/column/iwaki-gp2026-shuttle-guide/">いわき駅からの無料バス →</a><a href="/column/gp2026-parking-access/">臨時駐車場とアクセス →</a><a href="/news/gp-series-fi-two-tournaments-2026/">仁王賞・韋駄天賞の選手と番組 →</a></div></section>
  <section id="results"><a href="/news/gp2026-prize-ranking/">年間賞金上位5人とGPの着順を比較 →</a><h2>3日間の結果と男子GPの賞金</h2><p>30日は犬伏湧也が吉田拓矢に4車身差をつけて優勝。3着は古性優作、3連単は12,650円でした。</p><p>29日は佐藤水菜、尾崎睦、太田りゆの順に決着。3連単は1→7→2で5,950円でした。</p><a href="/news/girls-grand-prix-2026-roster/">女子GPの着差と払戻表を見る →</a><p>28日は単騎の森田一郎が1着。北日本の山崎歩夢、小堀敢太が続きました。</p><a href="/news/young-grand-prix-2026-roster/">前日の並びと着順5－1－4を見比べる →</a><p>30日のKEIRINグランプリは1着1億5,400万円、2着3,260万円、3着2,000万円。レース後は公式のレース検索で開催年を2026年、競輪場をいわき平に絞り、各日の11Rを確認してください。</p>
  <a href="https://keirin.jp/pc/search">KEIRIN.JPでレース結果を確認 ↗</a>
  <h3>過去10大会の優勝者と3連単</h3><table><thead><tr><th>年</th><th>場</th><th>優勝</th><th>着順</th><th>払戻金</th></tr></thead><tbody>{past.map(([y,v,n,o,p])=><tr key={y}><th scope="row">{y}</th><td>{v}</td><td>{n}</td><td>{o}</td><td>{p+'円'}</td></tr>)}</tbody></table>
  <p className="fine">3連単は100円あたりの払戻金。過去の結果から今年の着順や配当は決まりません。</p></section>
  <section><h2>公式情報と確認資料</h2><p>12月28日にヤング、30日に女子と男子の結果を追記。欠場や時刻変更は当日の公式発表を優先してください。</p>
  <a href="https://gp2026.tairakeirin.com/players/">出場選手</a> ／ <a href="https://gp2026.tairakeirin.com/information/timetable/">時刻表</a> ／ <a href="https://www.keirin.jp/pc/dfw/portal/guest/data/prize/2026/syokin/2026_syokin_631191_S1G.pdf">賞金表（PDF）</a> ／ <a href="https://keirin.jp/pc/dfw/portal/guest/data/winner_gpg1g2/winner_keiringp.html">歴代結果</a></section>
  <section><h2>予想サイトの料金を比較</h2><SiteChoices/></section>
 </article>
}