import {sites} from '@/lib/content';

export function StickySiteBanner({slug}:{slug:string}){
  const site=sites.find(s=>s.slug===slug);
  return <div className="sticky-site-banner">{site
    ? <a href={site.referralUrl} target="_blank" rel="sponsored noopener noreferrer" data-referral={site.slug}><span>{site.name}（広告）</span><strong>公式で登録条件を確認 ↗</strong></a>
    : <a href="/sites/"><span>情報料・ポイント期限を比較</span><strong>3サイトを見る →</strong></a>}
  </div>
}
