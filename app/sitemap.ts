import type {MetadataRoute} from 'next';
import {settings} from '@/lib/settings';
import {articles,articleHref} from '@/lib/content';
export const dynamic='force-static';
// ponytail: 確認済み記事だけを掲載。制作・プレビュー環境ではサイトマップを空にする。
export default function sitemap():MetadataRoute.Sitemap{return settings.live?[...['/','/directory/','/check/','/news/','/column/','/sites/','/about/','/guide/','/media/'].map(path=>({url:settings.url+path,...(path==='/sites/'?{lastModified:'2026-12-04'}:{})})),...articles.filter(a=>a.status==='reviewed').map(a=>({url:settings.url+articleHref(a),lastModified:a.updatedAt??a.date}))]:[];}
