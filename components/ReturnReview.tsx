const records = [
  {
    slug:'shiva', name:'SHIVA', offered:70, entries:31, hits:12, base:500000, payout:724300,
    nov:'118.9', dec:'158.1', total:'118.3', since:'10月1日', week:'161.8',
    issue:'12月8日の2件が払戻の半分を占める',
    note:'12月8日の参加明細には366,500円と3,200円の払戻がある。合計369,700円は5日分の51.0％。特に大きい1件だけで、5日間の差額224,300円を上回る。',
    detail:'仮に366,500円の払戻だけがゼロで、使った金額は同じなら、残る払戻は357,800円。回収率は71.6％に下がる。これは1件の影響を見る試算で、参加自体を除いた再集計ではない。12月の元手の見直しでは、集計表に変更はない。'
  },
  {
    slug:'ridex', name:'RIDEX', offered:82, entries:32, hits:17, base:640000, payout:414520,
    nov:'68.6', dec:'60.4', total:'87.0', since:'5月16日', week:'74.7',
    issue:'結果欄が空白の1件で、元手を回収できたかが変わる',
    note:'12月10日に「参加あり」で払戻284,050円と記載され、結果欄が空白の明細が1件ある。月別明細で参加表示のある33件を合算すると698,570円。この1件を外すと集計表の32件、414,520円と一致する。',
    detail:'この1件も有効と仮定し、集計表と同じく1件2万円で計算すると、698,570円÷660,000円で105.8％。ただし一律2万円は個別の推奨額と異なる。12月1〜12日の元手をプラン別に見直した別試算は72.0％で、5日間の105.8％とは対象も計算条件も違う。どちらも確定した修正値ではない。'
  },
  {
    slug:'nero', name:'NERO', offered:35, entries:19, hits:14, base:370000, payout:533390,
    nov:'112.2', dec:'121.5', total:'145.4', since:'10月22日', week:'138.9',
    issue:'参加件数と日付が一致せず、144.2％は暫定値',
    note:'集計表は19件だが、月別明細で「参加あり」「参加有」と書かれた欄は20件。9日と10日には同じ42,300円のメモがあり、10日と12日にも同じ101,430円のメモがある。',
    detail:'メモの重複だけでは、払戻を二重に足したかどうかは分からない。2件を機械的に差し引くこともできない。12月1〜12日の元手を一部プランの推奨額に置き換えた試算は128.7〜130.4％。払戻側の疑問は残るため、この範囲も確定値としては扱えない。'
  }
];

const yen=(n:number)=>n.toLocaleString('ja-JP')+'円';

export function ReturnReview({slug}:{slug?:string}){
  const rows=slug ? records.filter(r=>r.slug===slug) : records;
  if (!rows.length) return null;
  return <section id="returns" className="returns">
    <small>2026年12月8日〜12日 ／ 12月13日集計</small>
    <h2>{slug?rows[0].name+'の参加実績と回収率':'3サイトの参加実績と回収率'}</h2>
    <p>参加記録のあるプランを集計した参考値です。元手には逆算した金額を含みます。情報料の扱いを全件確認できていないため、差額を手取り利益とはみなせません。</p>
    {!slug&&<p><strong>3サイト合計は82件、回収率110.7％。</strong> 払戻1,672,210円を元手1,510,000円で割った値です。SHIVAは高額な1件の影響が大きく、RIDEXとNEROには明細との不一致があるため、順位は付けていません。</p>}
    <div className="return-grid">{rows.map(r=><article key={r.slug}>
      <h3>{r.name} <small>集計表の回収率</small></h3>
      <b className="return-rate">{(r.payout/r.base*100).toFixed(1)}％</b>
      <dl>
        <div><dt>提供 ／ 参加</dt><dd>{r.offered}件 ／ {r.entries}件</dd></div>
        <div><dt>的中欄の件数</dt><dd>{r.hits}件</dd></div>
        <div><dt>元手</dt><dd>{yen(r.base)}</dd></div>
        <div><dt>払戻</dt><dd>{yen(r.payout)}</dd></div>
        <div><dt>差額</dt><dd>{r.payout>r.base?'+':''}{yen(r.payout-r.base)}</dd></div>
        <div><dt>11月</dt><dd>{r.nov}％</dd></div>
        <div><dt>12月1〜12日</dt><dd>{r.dec}％</dd></div>
        <div><dt>累計</dt><dd>{r.total}％</dd></div>
      </dl>
      <small>累計期間　{r.since}〜12月12日</small>
      <h4>{r.issue}</h4><p>{r.note}</p>
      {slug?<p>{r.detail}</p>:<a href={`/check/${r.slug}/#returns`}>{r.name}の計算条件を読む →</a>}
    </article>)}</div>
    <p className="return-method">編集部が入手した実績集計表と月別明細を照合。回収率は払戻÷元手×100。元手は払戻から記録上の収支を引いた額で、初日に用意した現金とは限りません。参加なしは的中時に記録が偏るため除外しました。的中欄には一部のレースだけ当たった記録も含まれます。購入証明や将来の成績を示すものではありません。</p>
    <details><summary>12月6〜12日の成績と、参加費を含めた計算例</summary>
      <p>次の数値は、参加したプランの払戻を、参加費を含まない元手で割ったものです。冒頭の5日間より2日長い集計です。</p>
      {rows.map(r=><p key={r.slug}><strong>{r.name}</strong>　参加費を含めない回収率 {r.week}％</p>)}
      <p>仮に車券代が10,000円、払戻が12,000円、別に支払った参加費が3,000円なら、車券代だけで計算した回収率は120％です。参加費を含めると12,000円÷13,000円で約92.3％。手元の収支は1,000円の赤字です。</p>
      <p>参加費は一度だけ費用に含めます。各プランの実際の負担額がそろっていないため、上の例から各サイトの費用込みの成績は算出できません。不参加分は不的中の記録が乏しく、参加分に混ぜると回収率が高く見えるため、比較から外しています。</p>
      <a href="/column/plan-cost/">情報料と車券代の計算方法を読む →</a>
    </details>
    {slug&&<a href="/sites/#returns">同じ5日間で3サイトを比較する →</a>}
  </section>
}
