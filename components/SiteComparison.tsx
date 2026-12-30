import {sites} from '@/lib/content';

const rows=[
 {label:'ポイント単価',key:'ポイント単価'},
 {label:'公開プランの情報料',key:'公開プランの情報料'},
 {label:'購入ポイントの期限',key:'購入ポイントの期限'},
 {label:'退会・配信停止',key:'退会・配信停止'}
];
export const comparisonDescription='競輪予想サイトSHIVA・RIDEX・NEROの12月6〜12日の払戻と情報料を除いた回収率を比較。公開料金とポイント期限を確認できます。';
export function SiteComparison(){return <section id="terms" className="site-compare-overview" aria-labelledby="site-comparison-title"><h2 id="site-comparison-title">3サイトの料金・利用条件 比較表</h2><p>SHIVAは公開プラン5,000〜600,000円相当、RIDEXは常設5,000〜400,000円相当（初回限定は1,000円、条件確認が必要）。NEROは1pt＝100円ですが、公開5区分の個別情報料は確認できませんでした。</p><p className="fine">SHIVA・RIDEXの料金表は2026年12月7日に再確認。その他は各検証記事の確認日を参照。価格は情報料換算で、車券代は別です。</p><table className="site-comparison-table"><caption>公式資料で確認した条件</caption><thead><tr><th scope="col">比較項目</th>{sites.map(s=><th scope="col" key={s.slug}><a href={`/check/${s.slug}/`}>{s.name}</a></th>)}</tr></thead><tbody>{rows.map(row=><tr key={row.key}><th scope="row">{row.label}</th>{sites.map(s=><td key={s.slug}><span className="compare-mobile-label">{s.name}</span>{s.review.facts.find(f=>f.label===row.key)?.value??'公開資料では未確認'}</td>)}</tr>)}<tr><th scope="row">返金・補償</th><td><span className="compare-mobile-label">SHIVA</span>原則返金・換金を受け付けない方針。補償はポイント</td><td><span className="compare-mobile-label">RIDEX</span>FAQは返金不可。規約に運営側の責任・法令上の例外</td><td><span className="compare-mobile-label">NERO</span>購入後の返金不可方針。代替対応やポイント補償の記載あり</td></tr><tr><th scope="row">個別の検証</th>{sites.map(s=><td key={s.slug}><span className="compare-mobile-label">{s.name}</span><a href={`/check/${s.slug}/`}>{s.name}の料金・規約を確認 ↗</a></td>)}</tr></tbody></table><h3>比較時に気をつける点</h3><p>購入ポイントの期限はSHIVAが30日、RIDEXとNEROが180日と案内されています。購入分と特典・返還分の期限は同じとは限りません。料金・期限が比較できても、実際の予想精度や利益を比較できるわけではありません。</p><p><a href="/column/plan-cost/">情報料と車券代の違いを読む</a> ／ <a href="/column/hit-and-return/">的中率と回収率の違いを読む</a></p><h3>3サイトで料金が分からないものは？</h3><p>NEROの個別プラン価格は未ログインの公開資料では確認できていません。ポイントの販売単位をプランの最安価格に置き換えず、公開されている条件の範囲で比較します。</p><h3>3サイトの成績に順位を付けられる？</h3><p>今回の比較は公開条件の整理です。不的中を含む全購入履歴と費用を同じ期間で照合していないため、成績の優劣は確定していません。</p></section>}

const conditions:Record<string,string> = {
  shiva:'公開18プラン・5,000〜600,000円相当',
  ridex:'常設5,000〜400,000円相当・初回は別条件',
  nero:'1pt＝100円・個別プラン価格は未確認'
};

export function CompareLink({placement,slug=''}:{placement:string;slug?:string}){
  const pick = /point|cost|plan|fee/.test(slug) ? 'shiva' : /night|odds|return/.test(slug) ? 'nero' : 'ridex';
  const site = sites.find(s=>s.slug===slug) ?? sites.find(s=>s.slug===pick)!;
  return <aside className="compare-jump direct-choice" aria-label="予想サイトの紹介">
    <div><small>広告　／　予想サイト</small>
      <strong><img width="46" height="46" src={site.screen} alt="" loading="lazy"/>{site.name}</strong><span>{conditions[site.slug]}。車券代は別です。</span>
    </div>
    <a data-referral={site.slug} data-placement={placement} href={site.referralUrl} target="_blank" rel="sponsored noopener noreferrer">{site.name}の公式でプランを見る ↗</a>
    <div className="choice-links">
      {slug!==site.slug&&<a href={'/check/'+site.slug+'/'}>{site.name}の検証を読む →</a>}
      <a href="/sites/#costs" data-compare={placement}>3サイトの料金比較 →</a>
    </div>
  </aside>
}

export function SiteChoices({comparison=false}:{comparison?:boolean}){

  return <div className="review-path">
    <p className="review-disclosure">広告を含みます。情報料と車券代は別です。掲載順は成績順ではありません。</p>
    <div className="review-trio">{sites.map(site=>
      <div className="review-option" key={site.slug}>
        <a href={'/check/'+site.slug+'/'} className="review-detail">
          <img src={site.screen} alt="" loading="lazy"/>
          <div><strong>{site.name}</strong><small>{conditions[site.slug]}</small>
          {comparison&&<small className="cost-note">{site.slug==='nero'?'購入前に個別の必要ptを確認':'例：車券1万円込みで計15,000円'}</small>}<small>購入ポイント期限　{site.slug==='shiva'?'30':'180'}日</small>
          <b>検証記事を読む →</b></div>
        </a>
        <a className="review-visit" data-referral={site.slug} data-placement={comparison?'comparison_cards':'article_cards'} href={site.referralUrl} target="_blank" rel="sponsored noopener noreferrer" aria-label={site.name+'の公式で登録条件を確認（広告・新しいタブ）'}>公式で登録条件を確認 ↗</a>
      </div>
    )}</div>
    {!comparison&&<a className="review-all" data-compare="after_cards" href="/sites/#costs">3サイトの回収率・料金・退会条件を比較 →</a>}
  </div>
}
