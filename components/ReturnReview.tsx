import {sites} from '@/lib/content';

const records=[
  {slug:'shiva',color:'#00745b',entries:49,base:810000,payout:1310670},
  {slug:'ridex',color:'#245ac1',entries:46,base:920000,payout:686820},
  {slug:'nero',color:'#bb500e',entries:29,base:550000,payout:763940}
].map(r=>({...r,site:sites.find(s=>s.slug===r.slug)!,rate:(100*r.payout/r.base).toFixed(1)}));

export function ReturnReview({slug}:{slug?:string}){
  const rows=slug?records.filter(r=>r.slug===slug):[...records].sort((a,b)=>b.payout/b.base-a.payout/a.base);
  if(!rows.length)return null;
  const first=rows[0];
  const scale=Math.max(200,...rows.map(r=>Math.ceil(Number(r.rate)/100)*100));
  return <section id="returns" className="returns">
    <small>2026年12月6日〜12日</small>
    <h2>{slug?first.site.name+'の週間実績と回収率':'車券代を回収できたのはどのサイト？'}</h2>
    {!slug&&<p>この週の車券回収率が高い順に表示します。情報料は含まず、参加件数も異なります。</p>}
    <div className="weekly-grid">
      <section>
        <b>日次明細の集計 ｜ 情報料を除く</b>
        <h3>1週間の払戻と回収率</h3>
        <p>参加記録のあるプランの払戻合計を元手で割った値です。情報料を差し引いた収支は分かりません。</p>
        {rows.map(({site,rate,entries,base,payout,color})=><div className="weekly-entry" key={site.slug}>
          <div><img src={site.logo} alt="" width="75" height="42" style={{background:site.logoBackground}}/>{site.name}<strong>{rate}%</strong></div>
          <div className="weekly-bar"><i style={{left:10000/scale+'%'}}/><span style={{width:100*Number(rate)/scale+'%',background:color}}/></div>
          <small>{entries}件　元手 {base.toLocaleString('ja-JP')}円 → 払戻 {payout.toLocaleString('ja-JP')}円</small><small>車券収支 {(payout-base).toLocaleString('ja-JP',{signDisplay:'always'})}円（情報料別）</small>
        </div>)}
        <small>破線は元手を回収するライン（100%）</small>
      </section>
    </div>
    <small>12月13日確認　当日分は未確定のため集計に含めていません。</small>
    {slug&&<a href="/sites/#returns">3サイトの週間実績を比較する →</a>}
  </section>
}
