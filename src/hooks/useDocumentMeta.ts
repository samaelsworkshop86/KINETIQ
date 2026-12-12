import {useEffect} from 'react';
import {AppRoute, PAGE_METADATA} from '../types/navigation';

export function useDocumentMeta(route: AppRoute) {
  useEffect(() => {
    const meta = PAGE_METADATA[route];
    document.title = meta.title;

    const updateMetaTag = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    updateMetaTag('meta[name="description"]', meta.description);
    updateMetaTag('meta[property="og:title"]', meta.ogTitle);
    updateMetaTag('meta[property="og:description"]', meta.ogDescription);
    updateMetaTag('meta[name="twitter:title"]', meta.ogTitle);
    updateMetaTag('meta[name="twitter:description"]', meta.ogDescription);
  }, [route]);
}
