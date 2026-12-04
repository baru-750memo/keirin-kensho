import answers from '@/data/search-answers.json';
import facts from '@/data/site-quick-facts.json';
import {type Article,sites} from '@/lib/content';

const answerMap:Record<string,string[]>=answers;
const factMap:Record<string,string[][]>=facts;
export function ArticleSearchAnswers({article,part}:{article:Article;part:'overview'|'faq'}){
 const a=article, answer=answerMap[a.slug],site=sites.find(s=>s.slug===a.slug);
 const rows=site?[...site.review.operator.slice(0,2),...site.review.facts.filter(f=>['ポイント単価','公開プランの情報料','購入ポイントの期限','退会・配信停止'].includes(f.label))].map(f=>[f.label,f.value]):factMap[a.slug];
 if(part==='overview')return rows?<section className="article-key-facts"><h2>公開情報の要点</h2><p className="fine">{site?.review.checkedAt??a.checkedAt??a.date}時点の公開表記。実購入成績・法人登記の確認とは区別しています。</p><dl>{rows.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></section>:null;
 if(!answer)return null;
 return <section className="article-faq"><h2>よくある質問</h2><h3>{answer[0]}</h3><p>{answer[1]}</p>{rows&&<><h3>利用条件や退会方法はどこで確認できる？</h3><p>{rows.find(r=>r[0].includes('退会'))?.[1]??'確認できた公開条件は記事冒頭の表を参照してください。'} 詳細は記事中の公式原文で確認できます。</p><h3>掲載実績から利用者の利益は分かる？</h3><p>公開された的中例だけでは判断できません。全参加記録、情報料、車券代、不的中を含む収支の確認が必要です。{a.category==='check'&&<a href="/column/return-and-profit/">払戻と利益の違いを読む →</a>}</p></>}</section>;
}
