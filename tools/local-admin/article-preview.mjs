const guideToken = /(?<!\{)\{\{guide:([a-z0-9]+(?:-[a-z0-9]+)*)\}\}(?!\})/g;
const bold = /\*\*([^*]+)\*\*/g;

export function previewDraft(draft, resolveGuide) {
  if(!draft||typeof draft!=='object'||Array.isArray(draft)||
    ['slug','title','description','keyword','body'].some(k=>draft[k]!==undefined&&typeof draft[k]!=='string')||
    (draft.body?.length??0)>30000) throw Error('请使用文本草稿，正文不能超过 30,000 字符。');
  const issues = [];
  function plain(value, label) {
    const text = value?.trim() ?? '';
    if (!/[<>]/.test(text)) return text;
    issues.push(`${label}不支持 HTML，请使用纯文本。`);
    return '';
  }
  const slug = plain(draft.slug, '文章标识');
  const title = plain(draft.title, '标题');
  const desc = plain(draft.description, '描述');
  const keyword = plain(draft.keyword, '关键词');
  const sections = [], faq = [], lead = [], links = [];
  const resolved = new Map(), contextual = new Set();
  let hasBold = false, hasKeyword = false;

  // Preserve inline source in the article; resolve each destination only once.
  function inspect(text, label, inParagraph) {
    const copy = text.replace(guideToken, (_, target) => {
      if (!resolved.has(target)) {
        const guide = target === slug ? null : resolveGuide(target);
        resolved.set(target, guide);
        if (guide) links.push({slug: target, title: guide.title, url: guide.url});
        else if (target === slug) issues.push(`${label}不能链接到文章自身：${target}。`);
        else issues.push(`${label}指南不存在：${target}。`);
      }
      if (inParagraph && resolved.get(target)) contextual.add(target);
      return ' ';
    });
    if (/[{}]/.test(copy)) issues.push(`${label}指南链接格式错误，请使用 {{guide:slug}}。`);
    const rest = text.replace(bold, (match, inner) => {
      if (!inner.trim()) return match;
      if (inParagraph) hasBold = true;
      return '';
    });
    if (rest.includes('*')) issues.push(`${label}加粗格式错误，请使用 **文字**。`);
    if (inParagraph && copy.replace(bold, '$1').toLowerCase().includes(keyword.toLowerCase())) hasKeyword = true;
  }

  let section, question, inFaq = false;
  for (const [index, raw] of (draft.body ?? '').split(/\r\n?|\n/).entries()) {
    const label = `第 ${index + 1} 行：`;
    const line = plain(raw, label);
    if (!line) continue;
    const heading = /^(#{2,3})\s+(.+)$/.exec(line);
    const text = heading ? heading[2] : line;
    if ((!heading && line.startsWith('#')) || /^(?:[-+] |\d+[.)] |~~~)|`|\]\s*\(|__/.test(text)) {
      issues.push(`${label}不支持此格式，标题请使用 ## 或 ### 后加空格和文字。`);
      continue;
    }
    inspect(text, label, !heading && !!section);
    if (heading?.[1] === '##') {
      question = null;
      inFaq = text === '常见问题';
      section = inFaq ? null : {h: text, p: []};
      if (section) sections.push(section);
    } else if (heading) {
      if (inFaq) {
        question = {q: text, a: ''};
        faq.push(question);
      } else if (section) {
        section.p.push(`**${text.replace(bold, '$1')}**`);
      } else {
        issues.push(`${label}三级标题前缺少 ## 二级标题。`);
      }
    } else if (inFaq) {
      if (!question) issues.push(`${label}常见问题的答案前缺少 ### 问题。`);
      else question.a += (question.a ? ' ' : '') + text;
    } else if (section) section.p.push(text);
    else lead.push(text);
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length>96) issues.push('请填写有效的路径标识。');
  if (!title) issues.push('请填写文章标题。');
  if (!keyword) issues.push('请填写关键词。');
  else if (!hasKeyword) issues.push(`正文未包含关键词「${keyword}」。`);
  if (desc.length < 40 || desc.length > 100) issues.push('描述长度应为 40–100 字。');
  if (!lead.length) issues.push('请在首个二级标题前添加导语。');
  if (!sections.length) issues.push('正文缺少 ## 二级标题。');
  for (const {h, p} of sections) if (!p.length) issues.push(`章节「${h}」缺少正文。`);
  if (!hasBold) issues.push('请使用 **加粗** 标出正文重点。');
  for (const {q, a} of faq) if (!a) issues.push(`问题「${q}」缺少答案。`);
  if(new Set(faq.map(item=>item.q)).size!==faq.length) issues.push('常见问题的标题不能重复。');
  if (faq.filter(item => item.a).length < 3) issues.push('常见问题至少需要 3 组完整问答。');
  if (contextual.size < 2) issues.push('正文段落中至少需要 2 个不同的有效指南链接。');

  const article = {slug, lang: 'zh', title, h1: title, desc, keyword, lead: lead.join(' '), sections, faq};
  return {article, issues, links};
}
