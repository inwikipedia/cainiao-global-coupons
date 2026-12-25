import { readFileSync } from 'node:fs';
export const hubs = JSON.parse(readFileSync(new URL('../content/topic-hubs.json',import.meta.url),'utf8'));
export const topicSlugs = ['destinations','customs','promotions'];
export function topicLinks(key, prefix, esc, current='') {
  return topicSlugs.map(slug=>`<a href="${prefix}${slug}/"${slug===current?' aria-current="page"':''}>${esc(hubs[key][slug].title)}</a>`).join('');
}

export function publisher(site) {
  const base=site.site_url.replace(/\/$/,'');
  return {'@type':'Organization','@id':base+'/#organization',name:site.site_name,url:base+'/'};
}
