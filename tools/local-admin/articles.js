function setupArticles(){
  const articles=(op,data={})=>api('/api/articles',{op,...data});
  const search=$('articleSearch'), list=$('articleList'), page=$('articlePage');
  const prev=$('articlePrev'), next=$('articleNext'), limit=20;
  let filters={query:'',lang:''}, start=0, request=0;

  let selectedArticle=null;
  const frame=$('readingFrame'),desk=$('readingDesk');
  function displayMode(draft,compare=false){
    $('originalFrame').hidden=!compare;desk.classList.toggle('comparing',compare);
    $('compareDraft').setAttribute('aria-pressed',String(compare));
    $('articleSignals').hidden=draft&&!compare;
    $('readPublished').setAttribute('aria-pressed',String(!draft));
    $('readDraft').setAttribute('aria-pressed',String(draft&&!compare));
    $('onlineArticle').hidden=$('openArticleSource').hidden=draft;
  }
  function selectArticle(item){
    selectedArticle=item;inspect(item.url);
    frame.removeAttribute('srcdoc');frame.src=snapshot.origin+item.url;
    $('readingInfo').textContent=`${item.lang} · 本地静态页 · ${item.updated}`;
    $('onlineArticle').href=snapshot.siteOrigin+item.url;
    for(const el of list.children)el.setAttribute('aria-current',String(el.dataset.url===item.url));
    displayMode(false);buttons();
  }
  $('openArticleSource').onclick=()=>selectedArticle&&showArticle(selectedArticle.url);
  $('readPublished').onclick=()=>selectedArticle&&selectArticle(selectedArticle);
  $('readDraft').onclick=()=>$('articlePreview').click();
  $('compareDraft').onclick=()=>run(async()=>{
    const result=await articles('previewDraft',{draft:value()});
    if(!result.html){renderPreview(result);return;}
    $('originalFrame').src=snapshot.origin+selectedArticle.url;
    frame.srcdoc=result.html;displayMode(true,true);
    $('readingInfo').textContent=`原文：${selectedArticle.title}  /  草稿：${result.article.title}`;
  });
  for(const id of ['readDesktop','readMobile']) $(id).onclick=()=>{
    desk.classList.toggle('phone',id==='readMobile');
    for(const other of ['readDesktop','readMobile'])$(other).setAttribute('aria-pressed',String(id===other));
  };
  $('readWide').onclick=()=>{
    const focus=desk.classList.toggle('focus');$('readWide').textContent=focus?'退出全屏':'全屏';
  };
  window.addEventListener('keydown',e=>{if(e.key==='Escape'&&desk.classList.contains('focus')&&!$('reader').open)$('readWide').click();});
  async function showArticle(url){
    const box=reader('文章源稿 · 读取中…');
    const pending=node('p',url);
    box.append(pending);
    try{
      const {item}=await articles('detail',{url});
      if(!box.contains(pending))return;
      const {title,content,dependencies,editions,...meta}=item;
      box.replaceChildren(node('h2',title),node('small','文章源稿 · 只读'),
        node('pre',JSON.stringify(meta,null,2)),node('h3','依赖文件'),
        node('pre',dependencies.join('\n')||'无'),node('h3','语言版本'),
        node('pre',editions.map(e=>`${e.lang} · ${e.url}`).join('\n')||'无'),
        node('h3','源稿内容'),node('pre',typeof content==='string'?content:JSON.stringify(content,null,2)));
    }catch(error){if(box.contains(pending))box.replaceChildren(node('p',error.message));}
  }
  async function loadArticles(offset){
    const id=++request;
    prev.disabled=next.disabled=true;
    list.replaceChildren();
    page.textContent='读取中…';
    try{
      const {items,total}=await articles('insightList',{...filters,offset,limit});
      if(id!==request)return;
      start=offset;
      for(const item of items){
        const row=node('button');row.className='shelf-entry';row.dataset.url=item.url;
        row.append(node('span',item.title),node('small',`${item.lang}  ·  ${item.updated}  ·  文章入链 ${item.peerIn}  ·  关联词 ${item.linkedTerms}`));
        row.setAttribute('aria-current',String(item.url===selectedArticle?.url));
        row.onclick=()=>selectArticle(item);list.append(row);
      }
      $('shelfCount').textContent=total.toLocaleString();
      if(items.length)selectArticle(items[0]);
      else{page.textContent='没有匹配的文章';list.append(node('small','右侧保留上一次预览。'));}
      page.textContent=total?`${offset/limit+1} / ${Math.ceil(total/limit)}`:'没有匹配的文章';
      prev.disabled=!offset;
      next.disabled=offset+limit>=total;
    }catch(error){if(id===request)page.textContent=error.message;}
  }
  search.onsubmit=event=>{
    event.preventDefault();
    filters={query:search.elements.query.value.trim(),lang:search.elements.lang.value.trim().toLowerCase(),sort:$('articleOrder').value,filter:$('articleFilter').value};
    loadArticles(0);
  };
  $('articleOrder').onchange=$('articleFilter').onchange=()=>search.requestSubmit();
  prev.onclick=()=>loadArticles(start-limit);
  next.onclick=()=>loadArticles(start+limit);

  const pickedTerms=new Set(),termMarket=$('termMarket'),termIntent=$('termIntent'),termFind=$('termFind');
  let vocabulary,report,activeInsight=0;
  const panels={articles:$('shelfArticles'),terms:$('shelfTerms'),links:$('shelfLinks'),drafts:$('shelfDrafts')};
  function shelf(key){
    for(const [k,panel] of Object.entries(panels))panel.hidden=k!==key;
    for(const el of $('shelfViews').children)el.setAttribute('aria-pressed',String(el.dataset.shelf===key));
  }
  for(const el of $('shelfViews').children)el.onclick=()=>shelf(el.dataset.shelf);
  function addButton(parent,text,fn){
    const btn=node('button',text);btn.type='button';btn.onclick=fn;parent.append(btn);return btn;
  }
  function selectedTerms(){return [...pickedTerms];}
  function openTerm(term){
    shelf('terms');termMarket.value=termIntent.value='';$('termState').value='all';termFind.value=term;displayTerms();
  }
  async function inspect(url){
    const request=++activeInsight,signals=$('articleSignals'),target=$('linkContext');
    signals.textContent='正在读取站内关系…';target.replaceChildren();
    try{
      const {item,links,terms}=await articles('insightPage',{url});
      if(request!==activeInsight)return;
      signals.replaceChildren();
      if(item){
        signals.append(node('span',`首发 ${item.published} · 更新 ${item.updated}`));
        addButton(signals,`长尾词 ${item.linkedTerms}`,()=>{shelf('terms');termFind.value=item.slug;termMarket.value=termIntent.value='';$('termState').value='all';displayTerms();});
      }
      for(const [k,label] of [['incoming','正文入链'],['outgoing','正文出链'],['reciprocal','互链'],['broken','断链']]){
        const group=node('details');group.append(node('summary',`${label} · ${links[k].length}`));
        const btn=addButton(signals,`${label} ${links[k].length}`,()=>{shelf('links');group.open=true;group.scrollIntoView({block:'nearest'});});
        if(k==='broken'&&links[k].length)btn.className='bad-signal';
        for(const entry of links[k]){
          if(typeof entry==='string'){group.append(node('p',entry));continue;}
          if(entry.article){const link=addButton(group,entry.title,async()=>{
            const {item}=await articles('insightPage',{url:entry.url});selectArticle(item);
          });link.title=entry.url;}
          else {const link=node('a',entry.url+' ↗');link.href=snapshot.siteOrigin+entry.url;link.rel='noopener noreferrer';link.target='_blank';group.append(link);}
        }
        target.append(group);
      }
      target.prepend(node('p',item?.title??url),node('small',`全部入口 ${links.allIncoming} · 全部出链 ${links.allOutgoing} · 来自其他文章 ${item?.peerIn??'—'}`));
      target.append(node('small','按来源页去重。正文口径排除导航、页脚、相关文章卡片等；目录与工具入口另计。没有互链不一定需要补链。'));
      if(terms.length){target.append(node('h4','关联或原句出现的选题'));for(const t of terms)addButton(target,t.term,()=>openTerm(t.term));}
    }catch(error){if(request===activeInsight)signals.textContent=error.message;}
  }
  function download(name,text){
    const link=node('a');link.download=name;link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
  $('agentTask').onclick=()=>{
    const box=reader('本地 Agent 任务单'), action=node('select'),instruction=node('textarea'),msg=node('p'),result=node('div');
    action.setAttribute('aria-label','任务类型');instruction.setAttribute('aria-label','任务说明');
    for(const [id,label] of [['create','新增页面'],['update','更新当前文章'],['links','分析并修复内链']])action.add(new Option(label,id));
    action.value=pickedTerms.size?'create':!panels.links.hidden?'links':'update';
    instruction.placeholder='补充目标读者、使用场景或需要解决的问题…';instruction.maxLength=4000;
    box.append(node('p',`当前文章：${selectedArticle?.title??'未选择'} · 新增任务只使用选词与需求`),node('p',`已选词：${selectedTerms().join('；')||'无'}`),action,instruction);
    const create=addButton(box,'生成任务说明',async()=>{
      result.replaceChildren();create.disabled=true;
      try{
        const {markdown}=await articles('brief',{action:action.value,url:selectedArticle?.url,instruction:instruction.value,terms:selectedTerms()});
        msg.textContent='复制或下载后交给本地 Agent。这里不发起模型调用、不自动写入网站。';
        addButton(result,'复制任务单',async()=>{try{await navigator.clipboard.writeText(markdown);msg.textContent='已复制，可粘贴至本地 Agent。';}catch{msg.textContent='剪贴板不可用，请下载或手动复制。';}});
        addButton(result,'下载 Markdown',()=>download('article-task.md',markdown));result.append(node('pre',markdown));
      }catch(e){msg.textContent=e.message;}finally{create.disabled=false;}
    });
    action.onchange=instruction.oninput=()=>{result.replaceChildren();msg.textContent='';};
    box.append(msg,result);
  };
  $('siteReport').onclick=()=>{
    if(!report)return;
    const box=reader('全站链接与选题 · 本地快照'),s=report.summary;
    box.append(node('p',`${s.pages} 个页面 · ${s.edges} 条去重正文出链 · ${s.reciprocalPairs} 对正文互链`),
      node('p',`缺失目标 ${s.broken} 条 · 全站无入口 ${s.orphans} 页 · 无其他文章正文引入 ${s.noPeerIn} 篇`),
      node('p',`${s.terms} 条简中选题 · ${s.matched} 条在简中正文整句出现。分词命中只供选题复核，不表示内容缺失、排名或搜索量。`),
      node('small','扫描 Sitemap 内的本地 HTML，不检查外链、片段或线上响应。网站首页、聚合目录也纳入全站口径。'));
    addButton(box,'查看缺少文章引入的页面',()=>{$('reader').close();shelf('articles');search.reset();$('articleFilter').value='noPeer';search.requestSubmit();});
    addButton(box,'导出本地检查结果',()=>download('site-insights.json',JSON.stringify(report,null,2)));
    for(const row of report.broken)box.append(node('p',`${row.url} → ${row.targets.join('、')}`));
    for(const url of report.orphans)box.append(node('p',`无入口：${url}`));
  };
  async function totals(refresh=false){
    $('scanSite').disabled=$('siteReport').disabled=true;
    try{
      if(refresh){$('auditTotals').textContent='正在重新扫描…';await articles('refreshInsights');}
      report=await articles('insightReport');const s=report.summary;
      $('auditTotals').textContent=`${s.pages.toLocaleString()} 页 · ${s.broken} 条断链 · ${s.orphans} 个无入口页面`;
      if(vocabulary)displayTerms();if(refresh)await loadArticles(0);
    }catch(e){$('auditTotals').textContent=e.message;}finally{$('scanSite').disabled=false;$('siteReport').disabled=!report;}
  }
  $('scanSite').onclick=()=>totals(true);
  function displayTerms(){
    if(!vocabulary)return;
    const query=termFind.value.trim().toLowerCase(), dest=termMarket.value;
    const evidence=new Map((report?.phrases??[]).map(t=>[t.term,t]));
    const state=$('termState').value;
    function matchState(row){
      const t=evidence.get(row.term);
      if(state==='all')return true;
      if(!t)return false;
      if(state==='exact')return t.matches.length>0;
      if(state==='weak')return !t.found.length;
      if(state==='complete')return t.words.length>0&&t.found.length===t.words.length;
      return t.found.length>0&&t.found.length<t.words.length;
    }
    const hits=vocabulary.rows.filter(matchState).filter(r=>(!dest||(r.market||'general')===dest)&&(!termIntent.value||termIntent.value===r.intent)&&
      `${r.term} ${r.title} ${r.guide}`.toLowerCase().includes(query));
    $('termCount').textContent=`${hits.length} / ${vocabulary.rows.length}`;
    const rows=$('termList');rows.replaceChildren();
    for(const item of hits){
      const row=node('div'),label=node('label'),check=node('input'),link=node('button','看关联文');
      check.type='checkbox';check.checked=pickedTerms.has(item.term);
      check.onchange=()=>{
        const other=vocabulary.rows.find(t=>t.market&&pickedTerms.has(t.term)&&t.market!==item.market);
        const err=check.checked&&pickedTerms.size>=5?'最多选择 5 个词。':check.checked&&item.market&&other?'请先清空其他目的地的选词。':'';
        $('termStatus').textContent=err;
        if(err){check.checked=false;return;}
        if(check.checked)pickedTerms.add(item.term);else pickedTerms.delete(item.term);
        selectionSummary();
      };
      link.title=item.title;link.onclick=async()=>{const {item:article}=await articles('insightPage',{url:item.url});selectArticle(article);};
      label.append(check,node('span',item.term));row.append(label,node('small',`${item.intent} · ${item.market?vocabulary.markets.find(d=>d.id===item.market).label:'通用'}`),link);const hit=evidence.get(item.term);
      if(hit){const note=node('small',`关联文片段 ${hit.found.length}/${hit.words.length} · 整句出现 ${hit.matches.length} 篇`);note.className='term-proof';note.title=`已见：${hit.found.join('、')||'无'}；未见：${hit.words.filter(w=>!hit.found.includes(w)).join('、')||'无'}`;row.append(note);}
      rows.append(row);
    }
    if(!hits.length)rows.textContent='没有匹配词，请更换筛选条件。';
    rows.scrollTop=0;
  }
  function selectionSummary(){
    $('termPickedCount').textContent=`已选 ${pickedTerms.size} / 5`;
    $('termSelected').replaceChildren();
    for(const term of pickedTerms){
      const button=node('button',term+' ×');button.title='移除长尾词';
      button.onclick=()=>{pickedTerms.delete(term);$('termStatus').textContent='';selectionSummary();displayTerms();};
      $('termSelected').append(button);
    }
  }
  async function loadTerms(){
    try{
      vocabulary=await articles('longtails');
      for(const d of vocabulary.markets)termMarket.add(new Option(d.label,d.id));
      termMarket.add(new Option('通用','general'));
      for(const intent of vocabulary.intents)termIntent.add(new Option(intent,intent));
      termMarket.onchange=termIntent.onchange=$('termState').onchange=termFind.oninput=displayTerms;
      $('termClear').onclick=()=>{pickedTerms.clear();selectionSummary();displayTerms();$('termStatus').textContent='';};
      displayTerms();buttons();
    }catch(error){$('termStatus').textContent=error.message;}
  }
  const form=$('articleDraftForm'), picker=$('articleDrafts'), reload=$('articleReload');
  const info=$('articleDraftInfo'), status=$('articleSaveStatus'), body=form.elements.body;
  const names={draft:'草稿',review:'待审核',approved:'已通过'};
  const pillar=$('draftPillar'),topic=$('draftTopic'),market=$('draftMarket');
  const cover=$('draftCover'),inside=$('draftInline'),sources=$('draftSources');
  let options;
  const value=()=>({...Object.fromEntries(new FormData(form)),meta:{
    pillar:pillar.value,topic:topic.value,market:market.value,cover:cover.value,inlineImage:inside.value,
    keywords:$('draftKeywords').value.split(/[,，、]/).map(k=>k.trim()).filter(Boolean),
    sources:[...sources.querySelectorAll('input:checked')].map(el=>el.value)
  }});
  function choices(el,items,selected,empty){
    el.replaceChildren(...(empty?[new Option(empty,'')]:[]),...items.map(item=>new Option(item.label,item.id)));
    if(selected&&items.some(t=>t.id===selected))el.value=selected;
  }
  function topics(selected){choices(topic,options.topics.filter(t=>t.pillar===pillar.value),selected||pillar.value);}
  function media(meta={}){
    const dest=options.markets.find(d=>d.id===market.value);
    $('draftCode').textContent=dest?.code||'不关联';
    const images=options.images.filter(i=>i.market===market.value).map(i=>({...i,label:i.label+' · 结算图'}));
    choices(cover,images,meta.cover,'不使用');choices(inside,images,meta.inlineImage,'不使用');
  }
  function configure(meta={}){
    if(!options)return;
    choices(pillar,options.pillars,meta.pillar||'tutorial');topics(meta.topic);
    choices(market,options.markets,meta.market,'通用指南');media(meta);
    $('draftKeywords').value=(meta.keywords||[]).join('，');
    sources.replaceChildren();
    for(const source of options.sources){
      const label=node('label'),input=node('input'),link=node('a','原文 ↗');
      input.type='checkbox';input.value=source.id;input.checked=meta.sources?.includes(source.id)??false;
      link.href=source.url;link.target='_blank';link.rel='noopener noreferrer';
      label.append(input,node('span',source.label+' · '+source.checked),link);sources.append(label);
    }
    sourceCount();
  }
  function sourceCount(){$('draftSourceCount').textContent=`参考来源 · 已选 ${sources.querySelectorAll('input:checked').length} 条`;}
  pillar.onchange=()=>topics();market.onchange=()=>media();sources.onchange=sourceCount;
  cover.onchange=()=>{if(cover.value===inside.value)inside.value='';};
  inside.onchange=()=>{if(inside.value===cover.value)cover.value='';};
  const ref=()=>({slug:current.slug,revision:current.revision});
  let drafts=[], current=null, dirty=false, busy=false, initialized=false;
  function buttons(){

    const state=current?.status??'draft', locked=state!=='draft';
    for(const field of form.querySelectorAll('input,textarea'))field.readOnly=busy||locked||(field.name==='slug'&&!!current);
    $('draftMeta').disabled=busy||locked||!options;
    for(const tool of form.querySelectorAll('.editor-tools button'))tool.disabled=busy||locked;
    picker.disabled=reload.disabled=$('articleNew').disabled=$('articlePreview').disabled=busy;
    $('articleHistory').disabled=busy||!current;
    $('readDraft').disabled=busy||(!current&&!dirty);
    $('compareDraft').disabled=$('readDraft').disabled||!selectedArticle;
    $('articleSave').disabled=busy||locked||!dirty;
    $('submitReview').hidden=locked;
    $('submitReview').disabled=busy||dirty||!current;
    $('approveDraft').hidden=state!=='review';
    $('reopenDraft').hidden=!locked;
    $('stageDraft').hidden=$('exportDraft').hidden=state!=='approved';
    for(const button of $('draftActions').querySelectorAll('button:not(#submitReview)'))button.disabled=busy;
    $('draftStats').textContent=`正文 ${body.value.length.toLocaleString()} 字符 · 描述 ${form.elements.description.value.trim().length} / 40–100 字`;
  }
  function renderDrafts(){
    picker.replaceChildren(new Option('新建中文源稿',''),...drafts.map(d=>new Option(`[${names[d.status]}] ${d.title} · ${d.slug}`,d.slug)));
    picker.value=current?.slug||'';
    info.textContent=current?`${names[current.status]} · 版本 ${current.revision} · ${when(current.updatedAt)}`:`本地共 ${drafts.length} 份草稿`;
    buttons();
  }
  function editDraft(draft){
    if(dirty&&!confirm('放弃尚未保存的修改？')){picker.value=current?.slug||'';return;}
    current=draft;
    for(const name of ['slug','title','description','keyword','body'])form.elements[name].value=draft?.[name]??'';
    configure(draft?.meta);
    dirty=false;status.textContent='';renderDrafts();
    if(!draft&&selectedArticle)selectArticle(selectedArticle);
  }
  async function run(fn){
    if(busy)return;
    busy=true;buttons();
    try{await fn();}catch(error){status.textContent=error.message;}
    finally{busy=false;buttons();}
  }
  function loadDrafts(){return run(async()=>{
    if(!options){options=await articles('articleOptions');configure();}
    ({drafts}=await articles('drafts'));
    const latest=current&&drafts.find(d=>d.slug===current.slug);
    if(latest&&latest.revision!==current.revision)editDraft(latest);
    renderDrafts();
  });}
  function change(op,data,message){return run(async()=>{
    const {draft}=await articles(op,data);
    drafts=[draft,...drafts.filter(d=>d.slug!==draft.slug)];
    dirty=false;editDraft(draft);status.textContent=message;
  });}
  picker.onchange=()=>{editDraft(drafts.find(d=>d.slug===picker.value));if(current&&!dirty)$('articlePreview').click();};
  $('articleNew').onclick=()=>{editDraft(null);$('manualEditor').open=true;form.elements.slug.focus();};
  reload.onclick=loadDrafts;
  form.oninput=()=>{dirty=true;status.textContent='有未保存的修改';buttons();};
  window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});
  form.onsubmit=e=>{
    e.preventDefault();if($('articleSave').disabled)return;
    change('saveDraft',{draft:value(),revision:current?.revision??0},'已保存到本地');
  };
  function insert(text,start=body.selectionStart,end=body.selectionEnd){
    if(body.readOnly)return;
    if(body.value.length-(end-start)+text.length>body.maxLength){status.textContent='插入后将超过 30,000 字符上限';return;}
    body.setRangeText(text,start,end,'end');body.focus();body.dispatchEvent(new Event('input',{bubbles:true}));
  }
  for(const tool of form.querySelectorAll('[data-insert]'))tool.onclick=()=>{
    const selected=body.value.slice(body.selectionStart,body.selectionEnd);
    const newline=body.selectionStart&&body.value[body.selectionStart-1]!=='\n'?'\n':'';
    const formats={h2:`${newline}## ${selected||'章节标题'}\n`,h3:`${newline}### ${selected||'小节标题'}\n`,
      bold:`**${selected||'重点文字'}**`,faq:`${newline}${/^## 常见问题\s*$/m.test(body.value)?'':'## 常见问题\n'}### ${selected||'问题'}\n`};
    insert(formats[tool.dataset.insert]);
  };
  $('insertGuide').onclick=()=>{
    const start=body.selectionStart,end=body.selectionEnd;
    const box=reader('插入简体中文指南'), input=node('input'), results=node('div');
    input.placeholder='搜索标题或路径';input.type='search';input.setAttribute('aria-label','查找引用文章');
    box.append(input,results);input.focus();let seq=0;
    async function find(){
      const id=++seq;
      try{
        const {items}=await articles('list',{lang:'zh',query:input.value.trim(),limit:20});
        if(id!==seq)return;
        results.replaceChildren();
        for(const g of items.filter(g=>g.url.startsWith('/guides/'))){
          const button=node('button',g.title);button.className='guide-choice';
          button.onclick=()=>{$('reader').close();insert(`{{guide:${g.slug}}}`,start,end);};results.append(button);
        }
        if(!results.childElementCount)results.textContent='未找到可引用的指南';
      }catch(error){results.textContent=error.message;}
    }
    input.oninput=find;find();
  };
  function renderPreview({article,issues,links,meta,code,html}){
    if(html){
      frame.srcdoc=html;displayMode(true);
      $('readingInfo').textContent=`中文草稿 · ${article.title} · 未发布`;
      status.textContent='基础检查通过，仍需核对事实与来源。';return;
    }
    const box=reader('文章预览 · 未发布'), view=node('article');view.className='draft-preview';
    const checks=node('ul');checks.className='draft-checks';
    for(const issue of issues)checks.append(node('li',issue));
    box.append(node('strong',issues.length?`送审前还需处理 ${issues.length} 项`:'基础检查通过，仍需核对事实与来源'),checks,view);
    view.append(node('small',[pillar.selectedOptions[0]?.text,topic.selectedOptions[0]?.text,code,meta.keywords.join(' · ')].filter(Boolean).join(' / ')));
    const targets=new Map(links.map(g=>[g.slug,g]));
    function inline(tag,text){
      const block=node(tag);
      for(const [i,part] of text.split('**').entries()){
        const el=i%2?node('strong'):block;
        for(const [j,segment] of part.split(/\{\{guide:([a-z0-9-]+)\}\}/g).entries()){
          const target=j%2&&targets.get(segment);
          if(target){const label=node('span',target.title);label.className='draft-link';label.title=target.url;el.append(label);}
          else el.append(j%2?`{{guide:${segment}}}`:segment);
        }
        if(el!==block)block.append(el);
      }
      view.append(block);
    }
    view.append(node('h2',article.h1||'未命名文章'),node('small',article.desc));inline('p',article.lead);
    for(const section of article.sections){inline('h3',section.h);for(const p of section.p)inline('p',p);}
    if(article.faq.length)view.append(node('h3','常见问题'));
    for(const {q,a} of article.faq){inline('h4',q);inline('p',a);}
    for(const id of meta.sources){
      const source=options.sources.find(s=>s.id===id);
      view.append(node('p',`来源：${source.label} · ${source.checked}`));
    }
  }
  $('articlePreview').onclick=()=>run(async()=>renderPreview(await articles('previewDraft',{draft:value()})));
  $('articleHistory').onclick=()=>run(async()=>{
    const {versions}=await articles('draftHistory',ref());const box=reader('版本记录 · '+current.title);
    for(const version of versions){
      const row=node('details');row.append(node('summary',`版本 ${version.revision} · ${names[version.status]} · ${when(version.updatedAt)}`),
        node('h3',version.title),node('p',`${version.keyword} · ${version.description}`),node('small',JSON.stringify(version.meta??{})),node('pre',version.body));
      if(!dirty&&current.status==='draft'&&version.revision<current.revision){
        const restore=node('button','恢复为新版本');restore.onclick=()=>{
          if(!confirm(`将版本 ${version.revision} 的内容恢复为新草稿？当前版本仍会保留。`))return;
          $('reader').close();change('restoreDraft',{...ref(),fromRevision:version.revision},'已恢复为新版本');
        };row.append(restore);
      }
      box.append(row);
    }
  });
  function transition(state,message){
    if(!current||dirty)return;
    if(state==='approved'&&!confirm('确认已核对文章内容、来源和费用示例？仅通过本地审核，不会发布。'))return;
    change('transitionDraft',{...ref(),status:state},message);
  }
  $('submitReview').onclick=()=>transition('review','已提交审核，正文已锁定');
  $('approveDraft').onclick=()=>transition('approved','已通过本地审核，尚未发布');
  $('reopenDraft').onclick=()=>transition('draft','已退回编辑');
  $('stageDraft').onclick=()=>run(async()=>{
    const result=await articles('stageDraft',ref());
    const box=reader('已生成本地源稿目录 · 未发布');
    box.append(node('p','复制下方路径到资源管理器，打开 preview.html 查看文章。'),node('pre',result.directory),
      node('p','目录包含 article.json、zh.json、preview.html 和 review.json。'),node('h3','正式登记前还需要'));
    const todo=node('ul');for(const text of result.pending)todo.append(node('li',text));
    box.append(todo,node('p',`待准备语种：${result.missingLanguages.join('、')}`));
  });
  $('exportDraft').onclick=()=>run(async()=>{
    const result=await articles('exportDraft',ref());
    const link=node('a');link.download=`${current.slug}-zh-review-v${current.revision}.json`;
    link.href=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)+'\n'],{type:'application/json'}));
    link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  });
  function init(){
    if(initialized||$('articlePanel').hidden)return;
    initialized=true;buttons();loadArticles(0);loadDrafts();loadTerms();totals();
  }
  window.addEventListener('hashchange',init);init();
}
