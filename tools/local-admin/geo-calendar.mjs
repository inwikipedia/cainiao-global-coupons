import {createHash} from 'node:crypto';

const site='https://cainiao-coupons.biggemedtech.com';
const text=value=>typeof value==='string'?value.trim():'';
const intent=value=>value.normalize('NFKC').toLowerCase().replace(/[\p{P}\s]+/gu,' ').trim();
const statuses=['suggested','planned','done','skipped'];
const verdicts=['recommended','not_recommended','unclear'];
const boilerplate=new Set([
  '沿用现有优惠页，核对该结果覆盖的落地场景',
  '明确本站码与另一来源码的渠道、期限、限制和适用资格',
  '按来源、渠道和活动区分多组码',
  '无','暂无','无缺口','暂无缺口','待核对','待补充','不适用','N/A','none'
].map(intent));

function localDay(date){
  return new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,10);
}
function validDay(day){
  return typeof day==='string' && /^\d{4}-\d\d-\d\d$/.test(day) && day>='0001-01-01' &&
    Number.isFinite(Date.parse(day)) && new Date(day).toISOString().slice(0,10)===day;
}
function parse(raw){
  try{return JSON.parse(raw);}catch{return null;}
}
function web(value){
  if(!/^https?:\/\//i.test(text(value)))return '';
  try{
    const url=new URL(value);
    return url.username||url.password?'':url.href;
  }catch{return '';}
}
function localPath(scope){
  const first=text(scope).split(/[\s，、；;]+/)[0];
  if(!first.startsWith('/')&&!web(first))return '';
  try{
    const url=new URL(first,site);
    return url.host===new URL(site).host&&!url.pathname.startsWith('//')?url.pathname:'';
  }catch{return '';}
}
function key(kind,market,lang,title){
  return kind+':'+createHash('sha256').update(JSON.stringify([market,lang,intent(title)])).digest('hex');
}

function research(db){
  const findings=new Map();
  for(const row of db.prepare(`SELECT market,lang,source,stamp,detail FROM evidence
    WHERE coalesce(role,'')!='本站观察' ORDER BY stamp DESC,id DESC`).iterate()){
    const data=parse(row.detail),title=text(data?.本站缺口),market=text(row.market),lang=text(row.lang);
    const source=web(data?.主要网址||row.source);
    if(!market||!lang||!source||!validDay(row.stamp)||!intent(title)||boilerplate.has(intent(title)))continue;
    const id=key('research',market,lang,title);
    if(!findings.has(id))findings.set(id,{market,lang,title,source,date:row.stamp,target:localPath(data.对应本站网址及影响范围)});
  }
  return findings;
}

function inspect(db){
  const seen=new Set(),samples=[],candidates=new Map();
  const rows=db.prepare(`SELECT w.id AS watch,w.market,w.lang,w.prompt,w.kind,s.id,s.stamp,s.payload,r.verdict,r.note
    FROM watches w JOIN samples s ON s.watch=w.id LEFT JOIN ai_reviews r ON r.sample=s.id
    WHERE w.kind NOT IN ('online','search') AND s.status IN ('done','manual')
    ORDER BY s.stamp DESC,s.id DESC`);
  for(const row of rows.iterate()){
    if(seen.has(row.watch))continue;
    const p=parse(row.payload),{market,lang,id,stamp}=row,question=text(row.prompt);
    if(!question||!text(p?.answer)||typeof p.本站引用!=='boolean'||!Number.isSafeInteger(stamp)||stamp<=0||stamp>8640000000000000)continue;
    seen.add(row.watch);
    const platform=text(p.platform)||row.kind,mentioned=p.提及===true,cited=p.本站引用;
    const verdict=verdicts.includes(row.verdict)?row.verdict:'',note=verdict?text(row.note):'';
    samples.push({id,market,lang,platform,question,date:localDay(new Date(stamp)),mentioned,cited,verdict,note});
    const negative=verdict==='not_recommended';
    if(cited&&!negative&&verdict!=='unclear')continue;
    const taskId=key('ai',market,lang,question);
    // One action per question across platforms. Prefer a negative review, then missing citations.
    const rank=(negative?2:0)+(cited?0:1);
    if(candidates.get(taskId)?.rank>=rank)continue;
    const links=Array.isArray(p.links)?p.links.map(web).filter(Boolean):[];
    const target=links.map(localPath).find(Boolean)||'',source=links.find(link=>!localPath(link))||links[0]||'';
    const conclusion={not_recommended:'人工判读：未推荐',recommended:'人工判读：已推荐',unclear:'人工判读：不明确'}[verdict];
    const reason=[platform,conclusion,!cited?'未引用本站':'已引用本站',note].filter(Boolean).join(' · ');
    const title=(negative?'复核未推荐原因：':!cited?'核查引用缺口：':'复核推荐结论：')+question;
    candidates.set(taskId,{rank,task:{id:taskId,market,lang,title,reason,source,target,kind:'ai',priority:rank?'P1':'P2'}});
  }
  return {samples,tasks:[...candidates.values()].sort((a,b)=>b.rank-a.rank).map(c=>c.task)};
}

export function geoCalendar(db){
  db.exec(`CREATE TABLE IF NOT EXISTS geo_calendar(
    id TEXT PRIMARY KEY,date TEXT NOT NULL,status TEXT NOT NULL,snapshot TEXT NOT NULL)`);
  const save=db.prepare(`INSERT INTO geo_calendar(id,date,status,snapshot) VALUES(?,?,?,?)
    ON CONFLICT(id) DO UPDATE SET date=excluded.date,status=excluded.status,snapshot=excluded.snapshot`);

  function report(change){
    const today=localDay(new Date()),{samples,tasks}=inspect(db),gaps=research(db);
    // Keep the full evidence list, but limit automatic review slots per market/language.
    const findings=[...gaps.values()],counts=new Map();
    for(const [id,{market,lang,title,source,target,date}] of gaps){
      const locale=JSON.stringify([market,lang]),count=counts.get(locale)||0;
      if(count>=2)continue;
      counts.set(locale,count+1);
      tasks.push({id,market,lang,title:'调研候选复核：'+title,source,target,kind:'research',priority:'P2',reason:`${date} 竞品调研 · 核对本站缺口与适用范围`});
    }
    const stored=new Map(db.prepare('SELECT * FROM geo_calendar').all().map(row=>[row.id,row]));
    const active=new Set(tasks.map(task=>task.id));
    // Retire superseded suggestions, but keep explicit user decisions visible with their evidence.
    for(const row of stored.values()){
      if(active.has(row.id)||row.status==='suggested')continue;
      if(change?.id===row.id&&change.status==='suggested'){
        // Releasing an override does not revive an obsolete conclusion.
        save.run(row.id,change.date,change.status,row.snapshot);
      }else tasks.push(JSON.parse(row.snapshot));
    }
    if(change&&!active.has(change.id)&&(!stored.has(change.id)||stored.get(change.id).status==='suggested'))throw Error('GEO 任务不存在');
    // A new urgent review can share a day with a previously suggested research task.
    const occupied=new Set(),urgent=new Set();
    const stateOf=task=>task.id===change?.id?change:stored.get(task.id);
    for(const task of tasks){
      const state=stateOf(task);
      if(!state)continue;
      occupied.add(state.date);
      if(task.priority==='P1'||state.status!=='suggested')urgent.add(state.date);
    }
    const cursors={P1:new Date(today),P2:new Date(today)};
    for(const task of tasks){
      const old=stored.get(task.id),state=stateOf(task),cursor=cursors[task.priority];
      const busy=task.priority==='P1'?urgent:occupied;
      while(!state&&busy.has(cursor.toISOString().slice(0,10)))cursor.setUTCDate(cursor.getUTCDate()+1);
      const date=state?.date||cursor.toISOString().slice(0,10),status=state?.status||'suggested';
      busy.add(date);
      occupied.add(date);
      const snapshot=JSON.stringify(task);
      if(old?.date!==date||old.status!==status||old.snapshot!==snapshot)save.run(task.id,date,status,snapshot);
      Object.assign(task,{date,status});
    }
    tasks.sort((a,b)=>a.date.localeCompare(b.date)||a.priority.localeCompare(b.priority)||a.id.localeCompare(b.id));
    const stats={samples:samples.length,mentions:samples.filter(s=>s.mentioned).length,citations:samples.filter(s=>s.cited).length,
      reviewed:samples.filter(s=>s.verdict==='recommended'||s.verdict==='not_recommended').length,
      recommended:samples.filter(s=>s.verdict==='recommended').length,findings:findings.length};
    return {today,tasks,stats,samples,findings};
  }
  function request(data){
    const edit=data?.op==='geoSchedule';
    if(!edit&&data?.op!=='geoReport')throw Error('未知操作');
    if(edit&&(!text(data.id)||!validDay(data.date)||!statuses.includes(data.status)))throw Error('请检查 GEO 任务、日期和状态');
    db.exec('SAVEPOINT geo_refresh');
    try{
      const result=report(edit?data:null);
      db.exec('RELEASE geo_refresh');
      return result;
    }catch(error){
      db.exec('ROLLBACK TO geo_refresh; RELEASE geo_refresh');
      throw error;
    }
  }
  return {request};
}
