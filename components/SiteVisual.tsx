import {sites} from '@/lib/content';
import directory from '@/data/site-directory.json';

const publicChecks:Record<string,string>={
 heroes:'12月20日',maison:'12月20日',charista:'12月20日',spark:'12月20日',
 'mega-dream':'12月21日',trillion:'12月18日','clear-racer':'12月21日',rio:'12月20日',
 shura:'12月19日',military:'12月20日',heaven:'12月17日',strike:'12月20日',
 grandslam:'12月21日',gokuraku:'12月19日',monogatari:'12月20日',
 shiva:'12月20日',nero:'12月21日',ridex:''
};

export function PublicCheck({slug,compact=false}:{slug:string,compact?:boolean}){
 if(!Object.hasOwn(publicChecks,slug))return null;
 const date=publicChecks[slug];
 return <div className="public-check">
  <strong>公式トップ表示確認</strong>
  <span>{date?date+'の実績掲載あり':'LINE登録案内あり'}</span>
  <small>2026-12-21 確認</small>
  {!compact&&<p>確認時に別ドメインへの転送はなく、閉鎖・移転の告知も見当たりませんでした。会員向けの予想提供状況は未確認です。</p>}
 </div>
}

export function ServiceStatus({entry,compact=false}:{entry:typeof directory[number],compact?:boolean}){
 const status=entry.availability;
 if(!status)return <PublicCheck slug={entry.slug} compact={compact}/>;
 return <div className="service-status">
  <strong>{status.label}</strong>
  {status.report&&<span>実績欄は{status.lastResult}まで</span>}
  <small>{status.notice?'従来サービスの終了通知':'閉鎖の公式発表は未確認'} ｜ <time dateTime={status.date}>{status.date} 確認</time></small>
  {!compact&&<>
   <p>{status.note}</p>
   {!status.notice&&<p>運営側の終了告知や公式の移転先は確認できていません。</p>}
   <p>以下は過去の掲載実績を検証した記事です。</p>
   {status.report&&<a href={status.report} target="_blank" rel="noopener noreferrer">みんちゃりの閉鎖判断を読む ↗</a>}
   {status.notice&&<a href={status.notice} target="_blank" rel="noopener noreferrer">終了告知の画像を見る（競輪予想必勝ガイド） ↗</a>}
  </>}
 </div>
}
export function ReviewScreen({slug}:{slug:string}){
 const entry=directory.find(s=>s.articles[0]===slug || (slug.startsWith('insight-') && s.articles.includes(slug)));
 if(!entry)return null;
 const src='/images/site-tops/'+entry.slug+'.webp';
 return <><ServiceStatus entry={entry}/><figure className="review-screen">
  <figcaption>
   <strong>{entry.name}</strong>
   <span>{entry.archiveSource?'旧トップ画面':'公式トップ画面'} ｜ {entry.screenHost}</span>
   {entry.archiveSource
    ? <small>撮影日不明・<a href={entry.archiveSource} target="_blank" rel="noopener noreferrer">{['bancho','fighter'].includes(entry.slug)?'2025年2月掲載の保存画像':entry.slug==='concierge'?'2025年4月掲載の保存画像':entry.slug==='emperor'?'2025年3月掲載の保存画像':'みんちゃり掲載の保存画像'} ↗</a></small>
    : <time dateTime={entry.screenDate}>撮影日 {entry.screenDate}</time>}
  </figcaption>
  <a href={src} target="_blank" rel="noopener noreferrer"><img src={src} alt={entry.name+'の掲載画面'}/><span>画像を拡大 ↗</span></a>
 </figure></>
}
export function SiteVisual({slug}:{slug:string}){const site=sites.find(s=>s.slug===slug);if(!site)return null;return <><PublicCheck slug={slug}/><figure className="site-visual"><div className="site-visual-heading"><div className="site-logo" style={{background:site.logoBackground}}><img src={site.logo} alt={`${site.name} 公式サイトのロゴ`} width="160" height="64"/></div><div><strong>{site.name}</strong><span>公式公開ページの画面</span></div></div><a className="site-screen" href={site.screen} target="_blank" rel="noreferrer" aria-label={`${site.name}の画面を拡大（新しいタブ）`}><img src={site.screen} alt={`${site.name}公式トップの画面。2026年11月22日記録`} loading="lazy"/><span>画面を拡大 ↗</span></a><figcaption><p>{site.visualNote}</p><span>画面確認日：2026年11月22日</span><small>画面内の宣伝文・実績表示はサイト側の表記です。当編集部の成績検証や推奨を意味しません。</small><a className="site-register-button" href={site.referralUrl} target="_blank" rel="sponsored noopener noreferrer" data-referral={slug}>{site.name}の公式サイトで登録方法を確認（広告） ↗</a></figcaption></figure></>}
