// Local agents supply text data only; this command does not run a model or publish files.
import {readFileSync,writeFileSync,mkdirSync,realpathSync,statSync,mkdtempSync,existsSync} from 'node:fs';
import {join,relative,isAbsolute,sep} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {workbenchStore} from './workbench-store.mjs';
import {articleDrafts} from './article-drafts.mjs';
import {checkArticleDraft} from './check-draft.mjs';
import {renderReview} from './article-package.mjs';

const root=fileURLToPath(new URL('../../',import.meta.url));
function external(file){
  const rel=relative(realpathSync(root),realpathSync(file));
  if(!isAbsolute(rel)&&rel!=='..'&&!rel.startsWith('..'+sep))throw Error('请将输入稿和数据库保存在仓库外。');
}
export function importDraft({draft,revision=0},catalog,store){
  external(store);
  const parsed=checkArticleDraft(draft,catalog);
  const {meta}=parsed;
  if(parsed.issues.length)throw Error(parsed.issues.join('；'));
  const html=renderReview({...parsed,meta});
  const drafts=articleDrafts(store,slug=>catalog.hasSlug(slug)||existsSync(join(root,'guides',slug))||existsSync(join(root,'content','articles',slug)));
  try{
    const saved=drafts.request({op:'saveDraft',draft:{...draft,meta},revision}).draft;
    const previewFile=join(mkdtempSync(join(store,'agent-preview-')),'index.html');
    writeFileSync(previewFile,html,{flag:'wx',mode:0o600});
    return {slug:saved.slug,revision:saved.revision,status:saved.status,previewFile};
  }finally{drafts.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  try{
    const file=process.argv[2];
    if(!file||process.argv.length!==3)throw Error('npm run agent:import -- <仓库外的中文草稿.json>');
    external(file);
    const stat=statSync(file);
    if(!stat.isFile()||stat.size>1024*1024)throw Error('仅接受不超过 1 MB 的 JSON 文件。');
    const data=JSON.parse(readFileSync(file,'utf8').replace(/^\uFEFF/,''));
    const {articleCatalog}=await import('../article-catalog.mjs');
    const store=workbenchStore();mkdirSync(store,{recursive:true});
    console.log(JSON.stringify(importDraft(data,articleCatalog(),store),null,2));
  }catch(e){console.error(e instanceof SyntaxError?'输入不是有效的 JSON。':e.message);process.exitCode=1;}
}
