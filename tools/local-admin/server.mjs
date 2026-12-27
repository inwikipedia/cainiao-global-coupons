import {scanSite,articleInsights} from './site-insights.mjs';
import {agentBrief} from './agent-brief.mjs';
import {writeFromPrompt} from './article-assistant.mjs';
import {generationTemplates} from './article-generation.mjs';
import {getProvider} from './provider.mjs';
import {longtailLibrary} from './longtail.mjs';
import {stageReview,renderReview} from './article-package.mjs';
import {articleOptions,inspectMeta} from './article-options.mjs';
import {previewDraft} from './article-preview.mjs';
import {articleDrafts} from './article-drafts.mjs';
import {library} from './library.mjs';
import { createHash, randomUUID } from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const task = JSON.parse(fs.readFileSync(path.join(here, 'malaysia.json'), 'utf8'));
const site = JSON.parse(read('site-data.json'));
const key = createHash('sha256').update(root).digest('hex').slice(0, 12);
const home = process.env.LOCALAPPDATA || path.join(homedir(), '.local', 'state');
const store = path.join(process.env.CAINIAO_ADMIN_STATE || path.join(home, 'CainiaoWorkbench'), key);
const stateFile = path.join(store, 'state.json');
const token = randomUUID();
fs.mkdirSync(store, { recursive: true });
const state = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : { jobs: [], handoffs: [] };
function save() {
  const tmp = stateFile + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(state, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, stateFile);
}
function recover() {
for (const job of state.jobs) {
  if (job.status === 'running') {
    job.status = 'interrupted';
    job.endedAt = new Date().toISOString();
  }
}
save();
}

const git = args => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 2 * 1024 * 1024 }).trim();
const pageFile = page => page.slice(1) + 'index.html';
function fingerprint(files) {
  const hash = createHash('sha256');
  for (const file of files) hash.update(file).update('\0').update(read(file));
  return hash.digest('hex');
}
const editorialFiles = () => ['content/editorial-overrides.json'].filter(f=>fs.existsSync(path.join(root,f)));
const inputHash = () => fingerprint([...task.sources,...editorialFiles()]);
const outputHash = () => fingerprint(task.pages.map(pageFile));

const localPython = 'D:/soft-dir/anaconda3/envs/py311/python.exe';
const py = process.env.PYTHON || (fs.existsSync(localPython) ? localPython : 'python');
const skill = process.env.SEO_SUITE_DIR || path.join(homedir(), '.agents', 'skills', 'seo-suite');
const seoScript = path.join(skill, 'scripts', 'site_audit.py');
const npm = process.env.npm_execpath;
const commands = {
  daily: { args: ['tools/daily-review.mjs'], label: '运营日报' },
  seo: { bin: py, args: [seoScript, ...task.pages.map(page => site.site_url + page), '--json'], label: 'seo-suite · 生产基线' },
  build: { args: ['tools/build-all.mjs', '--no-card'], label: '生成静态页面' },
  check: { args: [npm, 'run', 'check'], label: '全量构建验收' },
  retest: { args: ['tools/local-admin/check-pilot.mjs'], label: '试点页面复测' },
};
let running;
const catalog=library(root,store,skill,()=>Boolean(running));
// Load and assemble the multilingual source tree only on first use of the editor.
let articles, drafts, longtails, auditTask;
function insights(refresh){
  if(refresh) auditTask=null;
  longtails??=longtailLibrary(articles);
  if(!auditTask){
    const task=scanSite(longtails.rows).then(audit=>articleInsights(articles,audit));
    task.catch(()=>{if(auditTask===task)auditTask=null;});
    auditTask=task;
  }
  return auditTask;
}
async function articleRequest(data) {
  if(data.op==='templates')return {templates:generationTemplates()};
  if (data.op==='articleOptions') return articleOptions();
  if (!articles) {
    const {articleCatalog}=await import('../article-catalog.mjs');
    articles ??= articleCatalog();
  }
  if(data.op==='insightList')return (await insights(false)).list(data);
  if(data.op==='insightPage')return (await insights(false)).detail(data.url);
  if(data.op==='insightReport')return (await insights(false)).report;
  if(data.op==='refreshInsights'){
    if(running)throw Error('请等待构建完成。');
    return (await insights(true)).summary;
  }
  if(data.op==='brief'){
    const audit=await insights(false);
    const article=data.action==='create'?null:articles.request({op:'detail',url:data.url}).item;
    const terms=longtails.selected(data.terms??[]);
    if(!article&&!terms.length&&!data.instruction?.trim())throw Error('请选择长尾词或输入新页面需求。');
    const links={};
    if(article){
      const info=audit.detail(article.url).links;
      for(const key of ['incoming','outgoing','reciprocal'])links[key]=info[key].map(t=>t.url);
      links.broken=info.broken;
    }
    return {markdown:agentBrief({action:data.action,instruction:data.instruction,article,terms,links})};
  }
  if(data.op==='longtails')return longtails??=longtailLibrary(articles);
  const preview=draft=>{
    const {meta,code,issues}=inspectMeta(draft?.meta);
    const result=previewDraft(draft,slug=>{
      const url=`/guides/${slug}/`;
      const row=articles.lookup(url);
      return row?{title:row.title,url}:null;
    });
    const paragraphs=result.article.sections.flatMap(section=>section.p).join('\n')
      .replace(/\{\{guide:[a-z0-9-]+\}\}/g,'').replaceAll('**','').toLowerCase();
    for(const word of meta.keywords){
      if(word.toLowerCase()===result.article.keyword.toLowerCase())issues.push('长尾关键词不能与主关键词重复。');
      if(!paragraphs.includes(word.toLowerCase()))issues.push(`正文未提及长尾关键词「${word}」。`);
    }
    return {...result,meta,code,issues:[...result.issues,...issues]};
  };
  if(data.op==='previewDraft'){
    const result=preview(data.draft);
    if(!result.issues.length)result.html=renderReview(result);
    return result;
  }
  if (['drafts','saveDraft','draftHistory','transitionDraft','restoreDraft','exportDraft','stageDraft','generateArticle'].includes(data.op)) {
    drafts ??= articleDrafts(store, slug=>articles.hasSlug(slug)||
      fs.existsSync(path.join(root,'guides',slug))||fs.existsSync(path.join(root,'content','articles',slug)));
    if(data.op==='generateArticle'){
      if(running)throw Error('请等待构建完成。');
      longtails??=longtailLibrary(articles);
      return writeFromPrompt({data,articles,drafts,longtails,agent:getProvider(store),store,preview});
    }
    if(data.op==='saveDraft'){
      const {issues}=inspectMeta(data.draft?.meta);
      if(issues.length) throw Error(issues.join('；'));
    }
    // Only inspect the immutable server-side revision for review and export, never client-supplied copy.
    const output=data.op==='exportDraft'||data.op==='stageDraft';
    if(output||(data.op==='transitionDraft'&&data.status!=='draft')){
      const [current]=drafts.request({op:'draftHistory',slug:data.slug}).versions;
      if(!current||data.revision!==current.revision) throw Error('草稿版本冲突，请刷新后重试。');
      const {article,issues,links,meta,code}=preview(current);
      if(issues.length) throw Error('请先完成预览检查：'+issues.join('；'));
      if(output){
        if(current.status!=='approved') throw Error('请先审核通过该版本。');
        if(data.op==='stageDraft')return stageReview(store,current.revision,{article,links,meta,issues});
        return {article,links,meta,code,revision:current.revision,stage:'approved-zh-draft'};
      }
    }
    return drafts.request(data);
  }
  return articles.request(data);
}
let child;
function latest(kind) {
  return state.jobs.find(job => job.kind === kind);
}
function progress() {
  const build = latest('build');
  const fingerprint = inputHash();
  const output = outputHash();
  const built = build?.status === 'passed' && build.input === fingerprint && build.output === output;
  const validated = built && ['check', 'retest'].every(kind => {
    const job = latest(kind);
    return job?.status === 'passed' && job.build === build.id && job.input === fingerprint && job.output === output;
  });
  return { built, validated };
}

function start(kind) {
  const command = Object.hasOwn(commands, kind) && commands[kind];
  if (!command) throw Error('未知任务。');
  if (running) throw Error('已有任务运行中。');
  if (kind === 'seo' && !fs.existsSync(seoScript)) throw Error('找不到 seo-suite，请设置 SEO_SUITE_DIR。');
  if (kind === 'check' && !npm) throw Error('请通过 npm run admin 启动工作台。');
  if (['check', 'retest'].includes(kind) && !progress().built) throw Error('源文件或输出已变化，请先生成。');
  const job = {
    id: randomUUID(), kind, label: command.label, status: 'running',
    startedAt: new Date().toISOString(), input: inputHash(), log: '',
    build: ['check', 'retest'].includes(kind) ? latest('build').id : undefined,
  };
  state.jobs.unshift(job);
  state.jobs = state.jobs.slice(0, 30);
  running = job;
  save();
  child = spawn(command.bin || process.execPath, command.args, {
    cwd: root, windowsHide: true,
    env: { ...process.env, CAINIAO_NODE: process.execPath, PYTHON: py, PYTHONIOENCODING: 'utf-8' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  for (const stream of [child.stdout, child.stderr]) {
    stream.setEncoding('utf8');
    stream.on('data', chunk => { job.log = (job.log + chunk).slice(-90000); });
  }
  child.once('error', error => { job.log += '\n' + error.message; });
  child.once('close', code => {
    try {
      job.status = code === 0 ? 'passed' : 'failed';
      if (job.status === 'passed' && ['build', 'check', 'retest'].includes(kind)) {
        if (job.input !== inputHash()) throw Error('执行期间源文件发生修改，请重新生成。');
        job.output = outputHash();
        if (kind === 'build') {
          catalog.scan();auditTask=null;
          const snapshot = path.join(store, job.id);
          fs.mkdirSync(snapshot);
          task.pages.forEach((page, index) => fs.writeFileSync(path.join(snapshot, index + '.html'), read(pageFile(page))));
          state.preview = { version: job.id, at: new Date().toISOString() };
        } else if (job.output !== latest('build').output) {
          throw Error('执行期间生成页发生修改，请重新生成。');
        }
      }
    } catch (error) {
      job.status = 'failed';
      job.log += '\n' + error.message;
    } finally {
      job.exitCode = code;
      job.endedAt = new Date().toISOString();
      running = undefined;
      child = undefined;
      save();
    }
  });
  return job.id;
}

function packet() {
  return {
    ...task, revision: git(['rev-parse', 'HEAD']),
    skill: 'seo-suite', resultFormat: { taskId: task.id, provider: '自选模型', summary: '提交给运营人员的实际改动和证据说明' },
    instructions: [
      '读取现有来源，只修改指定源文件，避免新增重复页面。',
      '保留公开价卡适用范围、核对日期及原有优惠信息。未知收费以结算页为准。',
      '报告真实改动、来源和测试结果。等本地人工审阅后再授权发布。',
    ],
  };
}
function gitDiff() {
  const added = task.sources.filter(file => !git(['ls-files', '--', file]));
  return [git(['diff', 'HEAD', '--', ...task.sources]), ...added.map(file => '新增 ' + file + '\n' + read(file))].join('\n');
}
const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
};
function send(res, code, type, body) {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(body);
}
const json = (res, code, value) => send(res, code, 'application/json; charset=utf-8', JSON.stringify(value));
function localRequest(req, server) {
  return req.headers.host === '127.0.0.1:' + server.address().port;
}
const preview = http.createServer((req, res) => {
  if (!localRequest(req, preview) || req.method !== 'GET') return send(res, 403, 'text/plain', 'Local preview only');
  const url = new URL(req.url, 'http://127.0.0.1').pathname;
  const params=new URL(req.url,'http://127.0.0.1').searchParams;
  if(/^\d+$/.test(params.get('v'))){
    res.setHeader('Content-Security-Policy',"sandbox; default-src 'none'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'");
    try{return send(res,200,mime['.html'],catalog.revision(url,params.get('v'),params.get('draft')));}
    catch{return send(res,404,'text/plain','Version unavailable');}
  }
  // Serve only catalogued, already public article paths. Never read a caller-supplied filename.
  const article=articles?.lookup(url);
  if(article){
    const file=path.join(root,url.slice(1),url.endsWith('/')?'index.html':'');
    if(!fs.existsSync(file))return send(res,404,'text/plain','Article not built');
    res.setHeader('Content-Security-Policy',"sandbox; default-src 'none'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; base-uri 'none'; form-action 'none'");
    res.setHeader('Referrer-Policy','no-referrer');
    return send(res,200,mime['.html'],fs.readFileSync(file));
  }
  const index = task.pages.indexOf(url);
  let file;
  if (index >= 0 && state.preview) {
    file = path.join(store, state.preview.version, index + '.html');
  } else if (/^\/assets\/(?:[\w-]+\/)*[\w.-]+\.(?:css|js|jpg|png|svg|webp|ico)$/.test(url) || url === '/cainiao.jpg' || url === '/cainiao.ico') {
    file = path.join(root, url.slice(1));
  }
  if (!file || !fs.existsSync(file)) return send(res, 404, 'text/plain; charset=utf-8', '本地预览暂未生成，或该页面不在试点范围。');
  return send(res, 200, mime[path.extname(file)], fs.readFileSync(file));
});
async function body(req) {
  const chunks = [];
  let size = 0;
  for await (const buf of req) {
    size += buf.length;
    if (size > 1048576) throw Error('提交内容超过 1 MB。');
    chunks.push(buf);
  }
  return JSON.parse(Buffer.concat(chunks));
}
const app = http.createServer(async (req, res) => {
  if (!localRequest(req, app)) return json(res, 403, { error: '请从本机访问。' });
  try {
    if (req.method === 'GET') {
      const assets = { '/': ['index.template', mime['.html']], '/articles.js': ['articles.js', mime['.js']], '/ui.js': ['ui.js', mime['.js']], '/ui.css': ['ui.css', mime['.css']] };
      if (Object.hasOwn(assets, req.url)) {
        const [file, type] = assets[req.url];
        return send(res, 200, type, fs.readFileSync(path.join(here, file)));
      }
      if (req.url === '/api/task') return json(res, 200, packet());
      if (req.url === '/api/diff') return json(res, 200, { diff: gitDiff().slice(0, 90000) });
      if (req.url === '/api/state') return json(res, 200, {
        siteOrigin:site.site_url, origin:'http://127.0.0.1:'+preview.address().port, token, task, running: running?.id, jobs: state.jobs, handoffs: state.handoffs, progress: progress(), plan:state.plan,
        preview: state.preview && { ...state.preview, origin: 'http://127.0.0.1:' + preview.address().port },
      });
    }
    if (req.method === 'POST') {
      if (req.headers['x-workbench-token'] !== token) return json(res, 403, { error: '请求未通过本机校验。' });
      const data = await body(req);
      if(req.url==='/api/articles') return json(res,200,await articleRequest(data));
      if(req.url==='/api/library') return json(res,200,await catalog.request(data));
      if (req.url === '/api/plan') {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date) || new Date(data.date).toISOString().slice(0,10) !== data.date ||
            typeof data.owner !== 'string' || !data.owner.trim() || data.owner.length > 80) throw Error('请填写日期和负责人。');
        state.plan = { date:data.date, owner:data.owner.trim(), savedAt:new Date().toISOString(), version:state.preview?.version };
        save();
        return json(res, 200, state.plan);
      }
      if (req.url === '/api/jobs') return json(res, 202, { id: start(data.kind) });
      if (req.url === '/api/handoff') {
        if (data.taskId !== task.id || typeof data.summary !== 'string' || !data.summary.trim() ||
            data.summary.length > 8000 || typeof data.provider !== 'string' || !data.provider.trim() || data.provider.length > 80) {
          throw Error('结果须包含对应的 taskId、provider 和 summary。');
        }
        state.handoffs.unshift({ at: new Date().toISOString(), summary: data.summary.trim(), provider: data.provider.trim() });
        state.handoffs = state.handoffs.slice(0, 30);
        save();
        return json(res, 201, { saved: true });
      }
    }
    return json(res, 404, { error: '地址不存在。' });
  } catch (error) {
    return json(res, 400, { error: error.message });
  }
});

app.on('close',()=>drafts?.close());
await new Promise(resolve => preview.listen(0, '127.0.0.1', resolve));
const port = Number(process.env.CAINIAO_ADMIN_PORT || 4175);
app.listen(port, '127.0.0.1', () => {
  recover(); catalog.start();
  console.log('Cainiao workbench: http://127.0.0.1:' + app.address().port);
});
