import {EditorialHome} from '@/components/EditorialHome';
import {Hero} from '@/components/Hero';
import {HomeSections} from '@/components/HomeSections';
export const metadata={alternates:{canonical:'/'}};
export default function Home(){return <div className="wrap home-page"><Hero/>
<section className="gp-promo" aria-label="年末の注目レース"><a href="/gp2026/"><small>GRAND PRIX SERIES</small>3日間の観戦ガイド →</a>
<nav aria-label="日別の車番">{[['28','ヤング','young-'],['29','ガールズ','girls-'],['30','グランプリ','']].map(([day,label,prefix])=><a key={day} href={'/news/'+prefix+'grand-prix-2026-roster/'}><b>12/{day}</b>{label}</a>)}</nav></section>
<EditorialHome/><section className="reference-explore"><div className="reference-section-head"><h2>目的から探す</h2><small>GUIDE &amp; CONTENTS</small></div><div className="reference-icon-menu">{[['/directory/','予想サイト一覧'],['/sites/','サイト比較'],['/guide/','競輪場ガイド'],['/media/','発信者・紹介メディア']].map(([href,label])=><a href={href} key={href}><span>◎</span><strong>{label}</strong><span>›</span></a>)}</div></section>
<section className="reference-photo-topics"><h2>競輪を知る、4つの入口</h2><div className="topic-grid">{[['/column/official-guide/','競輪の基本','公式ガイドから','hero-race-finish.jpg'],['/column/ticket-screen/','車券・数字の見方','公式の操作図で確認','hero-ticket-hall.jpg'],['/guide/kokura/','会場・バンク','小倉の公式案内を読む','journal/festival-2024.jpg'],['/guide/kokura-history/','選手・文化','競輪の始まりをたどる','hero-race-sprint.jpg']].map(([href,title,sub,img])=><a href={href} key={href}><img src={`/images/${img}`} alt="" loading="lazy"/><div><h3>{title}</h3><p>{sub}</p></div><span aria-hidden="true">↗</span></a>)}</div></section>
<HomeSections/></div>}
