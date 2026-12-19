import { useEffect } from 'react';
import { siteConfig } from '../config/site';

export function useSEO({ title, description, path = '/' }: { title: string; description: string; path?: string }) {
  useEffect(() => {
    const full = `${title} — ${siteConfig.name}`;
    const pageUrl = `${siteConfig.url}${path}`;
    const imageUrl = `${siteConfig.url}${siteConfig.ogImage}`;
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
    set('robots', 'name', 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1');
    set('og:site_name', 'property', siteConfig.name);
    set('og:title', 'property', full);
    set('og:description', 'property', description);
    set('og:type', 'property', 'website');
    set('og:url', 'property', pageUrl);
    set('og:image', 'property', imageUrl);
    set('og:image:width', 'property', '1200');
    set('og:image:height', 'property', '630');
    set('og:image:alt', 'property', `${siteConfig.name} — ${siteConfig.tagline}`);
    set('twitter:title', 'name', full);
    set('twitter:description', 'name', description);
    set('twitter:card', 'name', 'summary_large_image');
    set('twitter:image', 'name', imageUrl);
    let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = pageUrl;
  }, [title, description, path]);
}
