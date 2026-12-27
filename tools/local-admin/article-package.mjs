import {mkdirSync,mkdtempSync,readFileSync,realpathSync,writeFileSync} from 'node:fs';
import {isAbsolute,join,relative,sep} from 'node:path';
import {renderArticleBody} from '../article-body.mjs';
import {articleOptions,inspectMeta} from './article-options.mjs';

const project=realpathSync(new URL('../../',import.meta.url));
const origin=JSON.parse(readFileSync(join(project,'site-data.json'),'utf8')).site_url;
const locales=JSON.parse(readFileSync(join(project,'content/languages.json'),'utf8'));
const esc=text=>String(text).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');

// Render with the same body renderer as the site. Only approved catalog URLs and local WebP files
// can become links or images; the review document needs no server, scripts or remote assets.
export function renderReview({article,meta,links,issues}){
  const checked=inspectMeta(meta);
  if(issues.length||checked.issues.length) throw Error('请先处理预览检查提示。');
  const options=articleOptions();
  const {cover,inlineImage,sources,market}=checked.meta;
  const findGuide=slug=>{
    const record=links.find(item=>item.slug===slug);
    if(!record||record.url!==`/guides/${slug}/`) throw Error('未能解析正文指南。');
    return {title:record.title,href:origin+record.url};
  };
  function image(id){
    if(!id)return '';
    const item=options.images.find(i=>i.id===id);
    const bytes=readFileSync(join(project,item.src.slice(1)));
    return `<figure><img alt="${esc(item.alt)}" src="data:image/webp;base64,${bytes.toString('base64')}" width="1280" height="720"><figcaption>${esc(item.alt)}</figcaption></figure>`;
  }
  const inline=text=>esc(text).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\{\{guide:([a-z0-9-]+)\}\}/g,(_,slug)=>{
    const {title,href}=findGuide(slug);return `<a href="${esc(href)}">${esc(title)}</a>`;
  });
  const faq=article.faq.map(({q,a})=>`<details><summary>${inline(q)}</summary><p>${inline(a)}</p></details>`).join('');
  const refs=sources.map(id=>{
    const item=options.sources.find(s=>s.id===id);
    return `<li><a href="${esc(item.url)}">${esc(item.label)}</a> · 资料复核 ${esc(item.checked)}</li>`;
  });
  const after=`<h2>常见问题</h2>${faq}${refs.length?`<h2>参考资料</h2><ul>${refs.join('')}</ul>`:''}`;
  const body=renderArticleBody(article,'zh',{},esc,findGuide,after,'',section=>section===1?image(inlineImage):'');
  const dest=options.markets.find(m=>m.id===market);
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow">
<meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>${esc(article.title)} · 本地预览</title><meta name="description" content="${esc(article.desc)}">
<style>body{max-width:800px;margin:auto;padding:clamp(16px,4vw,48px);font:17px/1.8 system-ui,sans-serif;color:#17314a;overflow-wrap:anywhere}a{color:#0959a8}h1,h2{line-height:1.35}h2{margin-top:1.7em}small,figcaption{color:#526980}figure{margin:20px 0}img{width:100%;height:auto;border-radius:12px}nav{background:#f0f6fa;padding:4px 16px;border-radius:10px}summary{cursor:pointer;font-weight:600}details{padding:10px 0;border-bottom:1px solid #d8e3ea}</style></head>
<body><main><small>本地审阅 · 未发布${dest?' · '+esc(dest.label)+' · '+esc(dest.code):''}</small><h1>${esc(article.h1)}</h1><p>${inline(article.lead)}</p>${image(cover)}${body}</main></body></html>`;
}

export function stageReview(store,revision,result){
  const {slug,lang,...copy}=result.article;
  if(lang!=='zh'||!Number.isSafeInteger(revision)||revision<1||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)||slug.length>96||/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(slug))throw Error('审阅稿路径或版本无效。');
  const root=realpathSync(store), rel=relative(project,root);
  if(!isAbsolute(rel)&&rel!=='..'&&!rel.startsWith('..'+sep)) throw Error('审阅稿必须保存到仓库外。');
  const html=renderReview(result);
  const {meta,code}=inspectMeta(result.meta);
  const {pillar,topic,market,cover,inlineImage,keywords,sources}=meta;
  const zh={...copy,keywords,sources,related:result.links.slice(0,3).map(item=>item.slug),...(code?{code}:{})};
  const metadata={slug,pillar,topic,market,cover,inlineImage,status:'reviewed-zh',revision};
  // This is not an entry in content/articles/registry.json. No invented dates or translations.
  const pending=['英文原稿和其他语种译稿','繁中转换及跨语言复核','插图与引用核对','正式首发日期与文章清单','全站构建与发布验收'];
  if(zh.related.length<3)pending.unshift('补齐 3 篇相关文章');
  const manifest={revision,slug,pending,missingLanguages:locales.filter(l=>!['zh','zh-tw'].includes(l.key)).map(l=>l.key)};
  const directory=join(mkdtempSync(join(root,`review-v${revision}-`)),slug);
  mkdirSync(directory,{mode:0o700});
  const write=(name,data)=>writeFileSync(join(directory,name),data,{flag:'wx',mode:0o600});
  write('article.json',JSON.stringify(metadata,null,2)+'\n');
  write('zh.json',JSON.stringify(zh,null,2)+'\n');
  write('preview.html',html);
  // Write the completion record last. Partial directories cannot be mistaken for finished reviews.
  write('review.json',JSON.stringify(manifest,null,2)+'\n');
  return {directory,...manifest};
}
