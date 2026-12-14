import styles from './report.module.css';

const title = '競輪予想6サイト、全件接続できず。その後3件が応答';
const description = '13時09分までの3回は6サイトすべてで接続できなかった。14時台にメゾン・ヘブン・ミリタリーが応答。修羅・リオ・リッチは時間切れだった。';
export const metadata = {title,description,alternates:{canonical:'https://keirin-kensho.com/access-20261214/'},openGraph:{title,description,type:'article',url:'/access-20261214/',images:['/images/hero-race-sprint.jpg']}};

const records = [
  {"name":"競輪修羅","host":"keirin-racesite.com","seller":"競輪修羅運営事務局","address":"中央区晴海1-8-10","url":"https://m85.jp/keirin-racesite-com/","source":"第三者の記録","checks":[["12:56:24","時間切れ"],["12:58:27","時間切れ"],["13:09:23","時間切れ"],["14:31:37","時間切れ"]]},
  {"name":"競輪メゾン","host":"k-mai.net","seller":"競輪メゾン運営事務局","address":"目黒区下目黒1-8-1 アルコタワー","url":"https://k-mai.net/regal.html","source":"公式・12月14日","checks":[["12:56:24","接続エラー"],["12:58:27","接続エラー"],["13:09:23","SSLエラー"],["14:31:45","取得成功"]]},
  {"name":"競輪ヘブン","host":"yosou-keirin.net","seller":"競輪ヘブン運営事務局","address":"豊島区池袋2-13-4","url":"https://yosou-keirin.net/nonMember-company.html","source":"公式・12月14日","checks":[["12:56:24","接続エラー"],["12:58:27","接続エラー"],["13:09:23","SSLエラー"],["14:31:45","取得成功"]]},
  {"name":"競輪ミリタリー","host":"k-keirin.com","seller":"競輪ミリタリー運営事務局","address":"港区南青山3-8-40 青山センタービル2F","url":"https://k-keirin.com/nonMember-company.html","source":"公式・12月14日","checks":[["12:56:24","接続エラー"],["12:58:28","時間切れ"],["13:09:23","時間切れ"],["14:31:46","取得成功"]]},
  {"name":"競輪リオ","host":"yoso-site.com","seller":"競輪リオ運営事務局","address":"品川区大崎3-5-2","url":"https://keirin.aaa.bz/site/1018/yoso-site-com/","source":"第三者の記録","checks":[["12:56:24","時間切れ"],["12:58:29","時間切れ"],["13:09:23","接続エラー"],["14:31:46","時間切れ"]]},
  {"name":"競輪リッチ","host":"keirin-richi.net","seller":"競輪リッチ運営事務局","address":"新宿区新宿4-3-17","url":"https://keirin-richi.net/regal.html","source":"公式・過去の掲載","checks":[["12:56:44","時間切れ"],["12:58:47","時間切れ"],["13:09:23","時間切れ"],["14:31:57","時間切れ"]]}
];
export default function Report(){
 return <article className={styles.report}>
  <small>緊急特集　／　2026年12月14日 14時台の調査</small>
  <h1>競輪予想6サイトが開けず<br/>その後3件が応答</h1>
  <p>{description}</p>
  <p><strong>なぜ、同じ時間帯に6サイトがそろって開けなかったのか。</strong>それぞれの発生時刻は分からない。それでも、3回続けて同じ顔ぶれで接続できなかった点は、一考の余地がある。</p>
  <p>調査対象は情報提供のあった6サイト。編集部の環境から公開トップのHTMLを取得できた場合を「取得成功」とした。ログインや購入済み予想の閲覧、他の回線での状況は確認していない。</p>
  <a href="#help">購入した予想を開けない方へ ↓</a>
  <h2>6サイトの接続記録</h2>
  <p>左から1〜4回目の接続開始時刻（日本時間）と結果。接続待ちは10秒。下段は販売者名と所在地の記載で、東京都や一部の建物名を省略した。過去の記録は現状と異なる場合がある。</p>
  <div className={styles.grid}>{records.map(r=><section key={r.host}>
   <h3>{r.name}</h3><small>{r.host}</small>
   <div className={styles.checks}>{r.checks.map(([time,result])=><div key={time}>{time}<br/><b data-ok={result==='取得成功'}>{result}</b></div>)}</div>
   {r.seller}<br/>{r.address}<br/><a href={r.url}>{r.source} ↗</a>
  </section>)}</div>
  <h2>6件すべてが「運営事務局」名義</h2>
  <p>メゾンの所在地は目黒区下目黒、ミリタリーは港区南青山。両サイトとも14時台に公式の特商法表記を取得でき、下の資料と同じ所在地を確認した。</p>
  <div className={styles.grid}>
   <figure><a href="/access-20261214-km-official.png"><img src="/access-20261214-km-official.png" alt="競輪メゾン｜公式の特商法表記・保存画像を拡大"/></a><figcaption><a href="https://k-mai.net/regal.html">競輪メゾン｜公式の特商法表記・保存画像 ↗</a></figcaption></figure>
   <figure><a href="/access-20261214-cycle.png"><img src="/access-20261214-cycle.png" alt="競輪ミリタリー｜競輪ガイドの掲載記録を拡大"/></a><figcaption><a href="https://keirin-guide.jp/keirin-military">競輪ミリタリー｜競輪ガイドの掲載記録 ↗</a></figcaption></figure>
  </div>
  <p>掲載住所は全件で異なっていた。事務局名だけでは法人の関係は分からない。ドメイン設定の変更やサーバー移転が原因かどうかも、今回の接続結果からは判断できない。</p>
  <h2 id="help">買った予想が開けないときは</h2>
  <p>締切前にアクセスした時刻とURLが分かるようにエラー画面を保存しよう。購入完了メール、プラン名、対象レース、決済の控えをそろえ、登録時の窓口に提供状況と未提供時の対応を問い合わせたい。</p>
  <a href="/check/">検証記事一覧へ →</a>
 </article>
}
