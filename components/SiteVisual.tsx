import {sites} from '@/lib/content';
import directory from '@/data/site-directory.json';

export function ReviewScreen({slug}:{slug:string}){
 const entry=directory.find(s=>s.articles[0]===slug || (slug.startsWith('insight-') && s.articles.includes(slug)));
 if(!entry)return null;
 const src='/images/site-tops/'+entry.slug+'.webp';
 return <figure className="review-screen">
  <figcaption>
   <strong>{entry.name}</strong>
   <span>{entry.archiveSource?'旧トップ画面':'公式トップ画面'} ｜ {entry.screenHost}</span>
   {entry.archiveSource
    ? <small>撮影日不明・<a href={entry.archiveSource} target="_blank" rel="noopener noreferrer">みんちゃり掲載の保存画像 ↗</a></small>
    : <time dateTime={entry.screenDate}>撮影日 {entry.screenDate}</time>}
  </figcaption>
  <a href={src} target="_blank" rel="noopener noreferrer"><img src={src} alt={entry.name+'の掲載画面'}/><span>画像を拡大 ↗</span></a>
 </figure>
}
export function SiteVisual({slug}:{slug:string}){const site=sites.find(s=>s.slug===slug);if(!site)return null;return <figure className="site-visual"><div className="site-visual-heading"><div className="site-logo" style={{background:site.logoBackground}}><img src={site.logo} alt={`${site.name} 公式サイトのロゴ`} width="160" height="64"/></div><div><strong>{site.name}</strong><span>公式公開ページの画面</span></div></div><a className="site-screen" href={site.screen} target="_blank" rel="noreferrer" aria-label={`${site.name}の画面を拡大（新しいタブ）`}><img src={site.screen} alt={`${site.name}公式トップの画面。2026年11月22日記録`} loading="lazy"/><span>画面を拡大 ↗</span></a><figcaption><p>{site.visualNote}</p><span>画面確認日：2026年11月22日</span><small>画面内の宣伝文・実績表示はサイト側の表記です。当編集部の成績検証や推奨を意味しません。</small><a className="site-register-button" href={site.referralUrl} target="_blank" rel="sponsored noopener noreferrer" data-referral={slug}>{site.name}の公式サイトで登録方法を確認（広告） ↗</a></figcaption></figure>}
