import fs from 'node:fs';
import path from 'node:path';
import {contentFile} from './check-discovery.mjs';

export function paragraphs(html) {
  return [...html.matchAll(/<p\b[^>]*>([^<>]{6,1600})<\/p>/gi)]
    .filter(m => m[1].trim() && html.indexOf(m[0]) === html.lastIndexOf(m[0]));
}
export function edit(html, {before,after}) {
  if (!paragraphs(html).some(m => m[0] === before)) throw Error('原段落已变动，请重新生成草稿');
  if (typeof after !== 'string' || !after.trim() || after.length > 1600 || /[<>]/.test(after)) throw Error('只接受纯文本段落');
  return html.replace(before, () => before.slice(0,before.indexOf('>')+1)+after.replaceAll('&','&amp;')+'</p>');
}
export function overrides(root) {
  const file = path.join(root,'content/editorial-overrides.json');
  return {file, data:fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{}};
}
export function replay(root) {
  const {data}=overrides(root);
  for (const [url,changes] of Object.entries(data)) {
    if (!/^\/(?:[\w-]+\/)*$/.test(url) || url.startsWith('/zh-guides/')) throw Error('Invalid override '+url);
    const file=path.join(root,contentFile(url));
    try {
      const html=fs.readFileSync(file,'utf8');
      fs.writeFileSync(file,changes.reduce(edit,html));
    } catch(e) { throw Error(url+' '+e.message); }
  }
}
