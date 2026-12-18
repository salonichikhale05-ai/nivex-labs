import { useEffect } from 'react';
import { siteConfig } from '../config/site';

export function useSEO({ title, description, path = '/' }: { title: string; description: string; path?: string }) {
  useEffect(() => {
    const full = `${title} — ${siteConfig.name}`;
    document.title = full;
    const set = (name: string, attr: 'name' | 'property', content: string) => {
      let el = document.head.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.content = content;
    };
    set('description', 'name', description);
    set('og:title', 'property', full);
    set('og:description', 'property', description);
    set('og:type', 'property', 'website');
    set('og:url', 'property', `${siteConfig.url}${path}`);
    set('twitter:title', 'name', full);
    set('twitter:description', 'name', description);
    set('twitter:card', 'name', 'summary_large_image');
    let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = `${siteConfig.url}${path}`;
  }, [title, description, path]);
}
