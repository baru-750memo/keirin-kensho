'use client';

import Script from 'next/script';
import {useEffect, useRef, useState} from 'react';
import {usePathname} from 'next/navigation';

const id = process.env.NEXT_PUBLIC_GA_ID;
declare global {
  interface Window { dataLayer?: IArguments[] }
}
function gtag(..._args: unknown[]) {
  (window.dataLayer ??= []).push(arguments);
}

export function Analytics() {
  const path = usePathname();
  const source = useRef<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!id || location.hostname !== 'keirin-kensho.com') return;
    gtag('consent', 'default', {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
    gtag('js', new Date());
    gtag('config', id, {allow_google_signals:false, allow_ad_personalization_signals:false});
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const page = path.replace(/\/?$/, '/');
    const article = /^\/(?:(check|media|news|guide|column)\/[a-z0-9-]+|gp2026)\/$/;
    if (page === '/sites/') {
      if (source.current === null && document.referrer) {
        const from = new URL(document.referrer);
        if (from.origin === location.origin && article.test(from.pathname)) source.current = from.pathname;
      }
    } else {
      source.current = article.test(page) ? page : '';
    }
    function track(event: MouseEvent) {
      if (event.button !== (event.type === 'auxclick' ? 1 : 0)) return;
      const compare = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="/sites/"]');
      if (compare && page !== '/sites/' && compare.pathname === '/sites/') {
        gtag('event','comparison_click',{source_article:page,link_placement:compare.dataset.compare || 'other',send_to:id});
        return;
      }
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[data-referral]');
      if (!link || !link.dataset.referral) return;
      gtag('event', 'referral_' + link.dataset.referral, {
        source_article: source.current || page,
        link_placement: link.dataset.placement || (link.closest('.sticky-site-banner') ? 'sticky' : 'article'),
        page_location: location.origin + page,
        send_to: id
      });
    }
    document.addEventListener('click', track, true);
    document.addEventListener('auxclick', track, true);
    return () => {
      document.removeEventListener('click', track, true);
      document.removeEventListener('auxclick', track, true);
    };
  }, [enabled, path]);

  return enabled ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`}/> : null;
}
