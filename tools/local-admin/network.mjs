import {getProvider} from './provider.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {homedir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
import {operations,sitemap} from './operations.mjs';
import {monitor} from './monitor.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const key=createHash('sha256').update(root).digest('hex').slice(0,12);
const store=path.join(process.env.CAINIAO_ADMIN_STATE||path.join(process.env.LOCALAPPDATA||path.join(homedir(),'.local','state'),'CainiaoWorkbench'),key);
const command=process.argv[2]||'status';
if(!['status','seed-gaps','run','probe'].includes(command))throw Error('用法: network.mjs status | seed-gaps | run [--limit=N] | probe /本站路径/');
fs.mkdirSync(store,{recursive:true});
const db=new DatabaseSync(path.join(store,'pages.sqlite'));db.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000');
const pages=new Map();
const ops=operations(db,root,pages),net=monitor(db,root,store,pages,process.env.CAINIAO_MODEL);
try{
  if(command==='seed-gaps')console.log(JSON.stringify(net.request({op:'watch',kind:'search',gaps:true,period:604800000})));
  if(command==='probe'){
    const url=process.argv[3];
    if(!sitemap(root).has(url))throw Error('必须是站点地图中的本站路径');
    pages.set(url,{country:'',lang:'unknown'});
    net.request({op:'watch',kind:'online',urls:[url],period:0});
    await net.tick('online');
  }
  if(command==='run'){
    const arg=process.argv.find(s=>s.startsWith('--limit=')),limit=Number(arg?.split('=')[1]||1);
    if(!Number.isSafeInteger(limit)||limit<1||limit>240)throw Error('limit 必须在 1–240 之间');
    await getProvider(store).request({op:'providerEnable'});
    if(!getProvider(store).ready('search').ready)throw Error(getProvider(store).ready('search').message);
    for(let i=0;i<limit;i++)await net.tick('search');
  }
  const state=net.request({op:'network'});
  console.log(JSON.stringify({store,coverage:state.coverage,readiness:state.readiness,counts:state.rows.reduce((o,w)=>(o[w.kind+':'+w.status]=(o[w.kind+':'+w.status]||0)+1,o),{})},null,2));
  if(command==='probe')for(const w of state.rows.filter(w=>w.kind==='online'&&w.prompt===process.argv[3]))console.log(JSON.stringify(net.request({op:'samples',id:w.id}),null,2));
}finally{await net.close();db.close();}
