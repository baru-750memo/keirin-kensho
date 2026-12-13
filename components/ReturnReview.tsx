import {sites} from '@/lib/content';

const weeks=['11/1','11/8','11/15','11/22','11/29','12/6'];
const records=[
  {slug:'shiva',color:'#00745b',entries:49,base:810000,payout:1310670,trend:[24.3,20,28.7,14.2,12,30.3]},
  {slug:'ridex',color:'#245ac1',entries:46,base:920000,payout:686820,trend:[3.7,9.3,4.6,7.6,3.8,5.8]},
  {slug:'nero',color:'#bb500e',entries:29,base:550000,payout:763940,trend:[34.2,56.7,32.1,63,37.1,27.6]}
].map(r=>({...r,site:sites.find(s=>s.slug===r.slug)!,rate:(100*r.payout/r.base).toFixed(1)}));

export function ReturnReview({slug}:{slug?:string}){
  const rows=slug?records.filter(r=>r.slug===slug):records;
  if(!rows.length)return null;
  const first=rows[0];
  const scale=Math.max(200,...rows.map(r=>Math.ceil(Number(r.rate)/100)*100));
  return <section id="returns" className="returns">
    <small>2026年12月6日〜12日</small>
    <h2>{slug?first.site.name+'の週間実績と回収率':'車券代を回収できたのはどのサイト？'}</h2>
    {!slug&&<p>日次明細ではSHIVAとNEROの払戻が元手を上回りました。情報料を含めた別の試算では、3サイトとも平均回収率は100％を下回りました。</p>}
    <div className="weekly-grid">
      <section>
        <b>日次明細の集計 ｜ 情報料を除く</b>
        <h3>1週間の払戻と回収率</h3>
        <p>参加記録のあるプランの払戻合計を元手で割った値です。</p>
        {rows.map(({site,rate,entries,base,payout,color})=><div className="weekly-entry" key={site.slug}>
          <div><img src={site.logo} alt="" width="75" height="42" style={{background:site.logoBackground}}/>{site.name}<strong>{rate}%</strong></div>
          <div className="weekly-bar"><i style={{left:10000/scale+'%'}}/><span style={{width:100*Number(rate)/scale+'%',background:color}}/></div>
          <small>{entries}件　元手 {base.toLocaleString('ja-JP')}円 → 払戻 {payout.toLocaleString('ja-JP')}円</small>
        </div>)}
        <small>破線は元手を回収するライン（100%）</small>
      </section>
    </div>
    <details><summary>情報料込みの6週間の試算を表で見る</summary>
      <table><thead><tr><th>開始日</th>{rows.map(r=><th key={r.slug}>{r.site.name}</th>)}</tr></thead>
      <tbody>{weeks.map((d,j)=><tr key={d}><th scope="row">{d}</th>{rows.map(r=><td key={r.slug}>{r.trend[j]}%</td>)}</tr>)}</tbody></table>
      <p>参加記録から1日最大5件を無作為に選んだ各週1万回の試算平均です。払戻と返還の合計を、元手と情報料の合計で割って計算。参加記録があり結果が記入されたもののうち、情報料不明分などを除外しています。元手や情報料に推定値を含み、日次明細とは対象件数が異なる場合があります。</p>
    </details>
    <small>12月13日確認　当日分は未確定のため集計に含めていません。</small>
    {slug&&<a href="/sites/#returns">3サイトの週間実績を比較する →</a>}
  </section>
}
