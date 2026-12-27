import {lstatSync, realpathSync} from 'node:fs';
import path from 'node:path';
import {DatabaseSync} from 'node:sqlite';

const limits = {title: 160, description: 500, keyword: 100, body: 30000};
const unsafe = /[<>\p{Cf}\p{Cs}\p{Cc}\u2028\u2029]/u;
const markup = /\b(?:javascript|vbscript|data)\s*:|```|\]\s*\(|&(?:lt|gt|#(?:x0*3[ce]|0*6[02]));/i;

function validate(draft) {
  if (!draft || typeof draft !== 'object' || Array.isArray(draft) ||
      Object.keys(draft).some(key => key !== 'slug' && !Object.hasOwn(limits, key))) {
    throw Error('文章草稿字段无效。');
  }
  const {slug} = draft;
  if (typeof slug !== 'string' || slug.length > 96 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
      /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(slug)) throw Error('文章 slug 无效。');
  for (const [field, limit] of Object.entries(limits)) {
    const value = draft[field];
    if (typeof value !== 'string' || value.length > limit) throw Error(`${field} 必须是 ${limit} 字以内的文本。`);
    const line = field === 'body' ? value.replace(/\r?\n/g, '') : value;
    if (unsafe.test(line) || markup.test(line)) throw Error(`${field} 只能使用安全的纯文本。`);
  }
  if (!draft.title.trim() || !/\p{Script=Han}/u.test(draft.body)) throw Error('请填写标题和中文正文。');
}

export function articleDrafts(store, slugExists) {
  if (typeof slugExists !== 'function') throw TypeError('需要提供 slug 冲突检查。');
  const directory = realpathSync(store);
  const relative = path.relative(realpathSync(path.resolve(import.meta.dirname, '../..')), directory);
  if (!path.isAbsolute(relative) && relative !== '..' && !relative.startsWith('..' + path.sep)) {
    throw Error('草稿目录必须位于项目之外。');
  }
  const file = path.join(directory, 'article-drafts.sqlite');
  const existing = lstatSync(file, {throwIfNoEntry: false});
  if (existing && (!existing.isFile() || existing.nlink !== 1)) throw Error('草稿数据库必须是独立文件。');
  const db = new DatabaseSync(file);
  try {
    db.exec(`PRAGMA busy_timeout=5000;
      CREATE TABLE IF NOT EXISTS drafts (
        slug TEXT PRIMARY KEY, title TEXT NOT NULL, description TEXT NOT NULL,
        keyword TEXT NOT NULL, body TEXT NOT NULL, revision INTEGER NOT NULL, updatedAt INTEGER NOT NULL
      ) STRICT`);
    // Compare and write in one statement, including when another connection creates the slug.
    const create = db.prepare(`INSERT INTO drafts (title,description,keyword,body,updatedAt,slug,revision)
      VALUES (?,?,?,?,?,?,1) ON CONFLICT(slug) DO NOTHING RETURNING *`);
    const update = db.prepare(`UPDATE drafts SET title=?,description=?,keyword=?,body=?,updatedAt=?,revision=revision+1
      WHERE slug=? AND revision=? RETURNING *`);
    const list = db.prepare('SELECT * FROM drafts ORDER BY updatedAt DESC, slug');

    function request({op, draft, revision}) {
      if (op === 'drafts') return {drafts: list.all().map(row => ({...row}))};
      if (op !== 'saveDraft') throw Error('不支持的草稿操作。');
      if (!Number.isSafeInteger(revision) || revision < 0) throw Error('草稿版本无效。');
      validate(draft);
      const {slug, title, description, keyword, body} = draft;
      if (slugExists(slug)) throw Error('文章 slug 与已发布文章冲突。');
      const args = [title, description, keyword, body, Date.now(), slug];
      const row = revision === 0 ? create.get(...args) : update.get(...args, revision);
      if (!row) throw Error('草稿版本冲突，请刷新后重试。');
      return {draft: {...row}};
    }
    return {request, close: () => db.close()};
  } catch (error) {
    db.close();
    throw error;
  }
}
