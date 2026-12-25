import fs from 'node:fs';
import path from 'node:path';
import {parse} from 'csv-parse/sync';
import {sitemapFiles,contentFile} from '../check-discovery.mjs';

export const markets={australia:'AU',canada:'CA',japan:'JP',malaysia:'MY',russia:'RU',singapore:'SG',taiwan:'TW',thailand:'TH','united-states':'US','united-kingdom':'GB'};
const read=f=>fs.readFileSync(f,'utf8');
const clean=(s,max=500)=>typeof s==='string' && s.trim().length>0 && s.length<=max;
const links=s=>[...s.matchAll(/hreflang=["']([^"']+)["']\s+href=["']([^"']+)/gi)].map(m=>[m[1],m[2]]);
export function sitemap(root){
  const map=new Map();
  for(const file of sitemapFiles){
    const xml=read(path.join(root,file));
    for(const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)){
      const addr=new URL(m[1].match(/<loc>(.*?)<\/loc>/)[1]);
      map.set(addr.pathname,{canonical:addr.href,links:links(m[1])});
    }
    if(!xml.includes('<url>')) for(const m of xml.matchAll(/<loc>(.*?)<\/loc>/g)){
      map.set(new URL(m[1]).pathname,{canonical:m[1],links:[]});
    }
  }
  return map;
}
export function operations(db,root,pages){
  const sql=s=>db.prepare(s);
  db.exec('CREATE TABLE IF NOT EXISTS evidence(id INTEGER PRIMARY KEY,market TEXT,lang TEXT,source TEXT,stamp TEXT,role TEXT,detail TEXT,UNIQUE(market,lang,source,stamp,detail)); CREATE TABLE IF NOT EXISTS plans(id INTEGER PRIMARY KEY,title TEXT,owner TEXT,due INTEGER,period INTEGER,next INTEGER,targets TEXT); CREATE TABLE IF NOT EXISTS runs(id INTEGER PRIMARY KEY,plan INTEGER,stamp INTEGER,total INTEGER,errors TEXT); CREATE INDEX IF NOT EXISTS run_plan ON runs(plan,id); CREATE TABLE IF NOT EXISTS inputs(job INTEGER PRIMARY KEY,context TEXT)');
  const insert=sql('INSERT OR IGNORE INTO evidence(market,lang,source,stamp,role,detail) VALUES(?,?,?,?,?,?)');
  function sync(){
    const dir=path.join(root,'reports');
    if(!fs.existsSync(dir))return;
    for(const name of fs.readdirSync(dir).filter(n=>/^seo-geo-\d{4}-\d\d-\d\d$/.test(n))){
      const file=path.join(dir,name,'03_竞争对手数据库.csv');
      if(!fs.existsSync(file))continue;
      for(const row of parse(read(file),{columns:true,bom:true,skip_empty_lines:true})){
        if(!/^https?:\/\//i.test(row.主要网址))continue;
        insert.run(row.市场,row.查询语言.toLowerCase().replace(/^zh-cn$/,'zh'),row.主要网址,row.日期,row.来源角色,JSON.stringify(row));
      }
    }
  }
  sync();
  const evidence=()=>sql('SELECT * FROM evidence ORDER BY stamp DESC,id DESC').all();
  function context(page){
    const items=sql("SELECT id,market,lang,source,stamp,role,detail FROM evidence WHERE (market=? OR (market='cross' AND lang=?)) AND role!='本站观察' ORDER BY (market=?) DESC,(lang=?) DESC,stamp DESC,id DESC LIMIT 5").all(markets[page.country]||'',page.lang,markets[page.country]||'',page.lang);
    return items.map(e=>{
      const d=JSON.parse(e.detail);
      return {...e,detail:[d.页面提及码,d.页面宣称折扣,d.独有信息,d.本站缺口,d.说明].filter(Boolean).join(' · ').slice(0,800)};
    });
  }
  function pin(job,refs){
    sql('INSERT INTO inputs VALUES(?,?)').run(job,JSON.stringify(refs));
  }
  const refs=id=>JSON.parse(sql('SELECT context FROM inputs WHERE job=?').get(id)?.context||'[]');
  const plan=id=>sql('SELECT * FROM plans WHERE id=?').get(id);
  function run(id){
    const p=plan(id);
    if(!p)throw Error('排期不存在');
    const urls=JSON.parse(p.targets),errors=[];
    let map,mapError;
    try{map=sitemap(root);}catch(e){mapError='站点地图读取失败 '+e.message;}
    for(const url of urls){
      try{
        if(mapError)throw Error(mapError);
        const entry=map.get(url);
        if(!entry)throw Error('站点地图缺失');
        const html=read(path.join(root,contentFile(url)));
        const issues=[];
        if(!/<title>\s*[^<\s]/i.test(html))issues.push('标题为空');
        if(!/<html\b[^>]*\blang=["'][^"']+/i.test(html))issues.push('缺少语言');
        if(html.match(/rel=["']canonical["']\s+href=["']([^"']+)/i)?.[1]!==entry.canonical)issues.push('canonical 不一致');
        if(/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html))issues.push('noindex');
        const actual=new Map(links(html));
        for(const [lang,href] of entry.links){
          if(actual.get(lang)!==href||!map.has(new URL(href).pathname)){issues.push('hreflang '+lang);break;}
        }
        if(issues.length)throw Error(issues.join('、'));
      }catch(e){errors.push({url,reason:e.message});}
    }
    const stamp=Date.now();
    db.exec('BEGIN');
    try{
      sql('INSERT INTO runs(plan,stamp,total,errors) VALUES(?,?,?,?)').run(id,stamp,urls.length,JSON.stringify(errors));
      if(p.next!==null && p.next<=stamp){
        const next=p.period?p.next+(1+Math.floor((stamp-p.next)/p.period))*p.period:null;
        sql('UPDATE plans SET next=? WHERE id=?').run(next,id);
      }
      db.exec('COMMIT');
    }catch(e){db.exec('ROLLBACK');throw e;}
    return {total:urls.length,errors};
  }
  function tick(){
    const row=sql('SELECT id FROM plans WHERE next<=? ORDER BY next LIMIT 1').get(Date.now());
    if(row)run(row.id);
  }
  function request(a){
    const {op,id,urls,title,owner,due,period,market,lang,source,stamp,note}=a;
    if(op==='evidence')return {markets,items:evidence()};
    if(op==='sync'){sync();return {};}
    if(op==='record'){
      if(![...Object.values(markets),'cross'].includes(market)||![...pages.values()].some(p=>p.lang===lang)||!clean(source,1500)||!/^https?:$/.test(new URL(source).protocol)||!clean(note,1200)||!/^\d{4}-\d\d-\d\d$/.test(stamp)||new Date(stamp).toISOString().slice(0,10)!==stamp)throw Error('请检查市场、语言、网址、观察日期和说明');
      insert.run(market,lang,source,stamp,'候选竞争来源',JSON.stringify({页面提及码:String(a.code||'').slice(0,120),页面宣称折扣:String(a.offer||'').slice(0,200),说明:note}));
      return {};
    }
    if(op==='schedule'){
      if(!clean(title,120)||!clean(owner,80)||!Number.isSafeInteger(due)||due<=0||due>8640000000000000||![0,86400000,604800000].includes(period)||!Array.isArray(urls)||!urls.length||urls.some(u=>!pages.has(u)))throw Error('请检查计划名称、负责人、日期及页面');
      return {id:sql('INSERT INTO plans(title,owner,due,period,next,targets) VALUES(?,?,?,?,?,?)').run(title,owner,due,period,due,JSON.stringify([...new Set(urls)])).lastInsertRowid};
    }
    if(op==='calendar')return {plans:sql('SELECT p.id,title,owner,due,period,next,json_array_length(targets) AS count,r.stamp,json_array_length(r.errors) AS failed FROM plans p LEFT JOIN runs r ON r.id=(SELECT max(id) FROM runs WHERE plan=p.id) ORDER BY due').all()};
    if(op==='report'&&plan(id))return {targets:JSON.parse(plan(id).targets),runs:sql('SELECT * FROM runs WHERE plan=? ORDER BY id DESC LIMIT 30').all(id)};
    if(op==='stop'){sql('UPDATE plans SET next=NULL WHERE id=?').run(id);return {};}
    if(op==='test')return run(id);
    throw Error('未知操作');
  }
  return {request,tick,context,pin,refs};
}
