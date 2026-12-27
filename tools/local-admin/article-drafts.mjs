import {lstatSync, realpathSync} from 'node:fs';
import path from 'node:path';
import {DatabaseSync} from 'node:sqlite';

const limits = {title: 160, description: 500, keyword: 100, body: 30000};
const unsafe = /[<>\p{Cf}\p{Cs}\p{Cc}\u2028\u2029]/u;
const markup = /\b(?:javascript|vbscript|data)\s*:|```|\]\s*\(|&(?:lt|gt|#(?:x0*3[ce]|0*6[02]));/i;

function validateSlug(slug) {
  if (typeof slug !== 'string' || slug.length > 96 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
      /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(slug)) throw Error('文章 slug 无效。');
}

function encodeMeta(meta) {
  if (meta === undefined) return null;
  if (!meta || typeof meta !== 'object' || ![Object.prototype, null].includes(Object.getPrototypeOf(meta))) {
    throw Error('meta 必须是对象。');
  }
  const result = {};
  for (const [key, value] of Object.entries(meta)) {
    const multiple = key === 'keywords' || key === 'sources';
    if (!multiple && !['pillar', 'topic', 'market', 'cover', 'inlineImage'].includes(key)) {
      throw Error('meta 字段无效。');
    }
    if (multiple && (!Array.isArray(value) || value.length > 100)) throw Error(`meta.${key} 列表无效。`);
    const ids = multiple ? Array.from(value) : [value];
    for (const id of ids) {
      if (typeof id !== 'string' || id.length > 160 || unsafe.test(id) || markup.test(id)) {
        throw Error(`meta.${key} 必须使用安全的短文本。`);
      }
    }
    result[key] = multiple ? ids : value;
  }
  return JSON.stringify(result);
}

function decodeDraft({meta, ...draft}) {
  if (meta !== null) draft.meta = JSON.parse(meta);
  return draft;
}

function validate(draft) {
  if (!draft || typeof draft !== 'object' || Array.isArray(draft) ||
      Object.keys(draft).some(key => key !== 'slug' && key !== 'meta' && !Object.hasOwn(limits, key))) {
    throw Error('文章草稿字段无效。');
  }
  validateSlug(draft.slug);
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
      BEGIN IMMEDIATE;
      CREATE TABLE IF NOT EXISTS drafts (
        slug TEXT PRIMARY KEY, title TEXT NOT NULL, description TEXT NOT NULL,
        keyword TEXT NOT NULL, body TEXT NOT NULL, revision INTEGER NOT NULL, updatedAt INTEGER NOT NULL
      ) STRICT`);
    if (!db.prepare('PRAGMA table_info(drafts)').all().some(column => column.name === 'status')) {
      db.exec(`ALTER TABLE drafts ADD COLUMN status TEXT NOT NULL DEFAULT 'draft'
        CHECK(status IN ('draft','review','approved'))`);
    }
    // Archive the previous row in the same statement as each successful change.
    // The live row supplies the newest version, including for pre-migration drafts.
    db.exec(`CREATE TABLE IF NOT EXISTS draft_versions (
        slug TEXT NOT NULL, title TEXT NOT NULL, description TEXT NOT NULL,
        keyword TEXT NOT NULL, body TEXT NOT NULL, revision INTEGER NOT NULL,
        updatedAt INTEGER NOT NULL, status TEXT NOT NULL, PRIMARY KEY(slug,revision)
      ) STRICT`);
    for (const table of ['drafts', 'draft_versions']) {
      if (!db.prepare(`PRAGMA table_info(${table})`).all().some(column => column.name === 'meta')) {
        db.exec(`DROP TRIGGER IF EXISTS archive_draft;
          ALTER TABLE ${table} ADD COLUMN meta TEXT`);
      }
    }
    db.exec(`CREATE TRIGGER IF NOT EXISTS archive_draft AFTER UPDATE ON drafts BEGIN
        INSERT INTO draft_versions (slug,title,description,keyword,body,revision,updatedAt,status,meta)
        VALUES (OLD.slug,OLD.title,OLD.description,OLD.keyword,OLD.body,OLD.revision,OLD.updatedAt,OLD.status,OLD.meta);
      END;
      COMMIT`);
    const create = db.prepare(`INSERT INTO drafts (title,description,keyword,body,meta,updatedAt,slug,revision)
      VALUES (?,?,?,?,?,?,?,1) ON CONFLICT(slug) DO NOTHING RETURNING *`);
    const update = db.prepare(`UPDATE drafts SET title=?,description=?,keyword=?,body=?,meta=?,updatedAt=?,revision=revision+1
      WHERE slug=? AND revision=? AND status='draft' RETURNING *`);
    const transition = db.prepare(`UPDATE drafts SET status=$status,updatedAt=$now,revision=revision+1
      WHERE slug=$slug AND revision=$revision AND (
        (status='draft' AND $status='review') OR
        (status='review' AND $status IN ('approved','draft')) OR
        (status='approved' AND $status='draft')
      ) RETURNING *`);
    const list = db.prepare('SELECT * FROM drafts ORDER BY updatedAt DESC, slug');
    const history = db.prepare(`SELECT * FROM drafts WHERE slug=? UNION ALL
      SELECT * FROM draft_versions WHERE slug=? ORDER BY revision DESC`);
    const source = db.prepare(`SELECT slug,title,description,keyword,body,meta FROM draft_versions
      WHERE slug=? AND revision=?`);

    function request({op, draft, slug, revision, status, fromRevision}) {
      if (op === 'drafts') return {drafts: list.all().map(decodeDraft)};
      if (op === 'draftHistory') {
        validateSlug(slug);
        return {versions: history.all(slug, slug).map(decodeDraft)};
      }
      if (!['saveDraft', 'transitionDraft', 'restoreDraft'].includes(op)) throw Error('不支持的草稿操作。');
      if (!Number.isSafeInteger(revision) || revision < (op === 'saveDraft' ? 0 : 1)) throw Error('草稿版本无效。');
      if (op === 'saveDraft') {
        validate(draft);
        slug = draft.slug;
      } else {
        validateSlug(slug);
      }
      if (slugExists(slug)) throw Error('文章 slug 与已发布文章冲突。');
      let row;
      if (op === 'transitionDraft') {
        if (!['draft', 'review', 'approved'].includes(status)) throw Error('草稿状态无效。');
        row = transition.get({slug, revision, status, now: Date.now()});
      } else {
        if (op === 'restoreDraft') {
          if (!Number.isSafeInteger(fromRevision) || fromRevision < 1 || fromRevision >= revision) {
            throw Error('历史版本无效。');
          }
          draft = source.get(slug, fromRevision);
          if (!draft) throw Error('历史版本不存在。');
          draft = decodeDraft(draft);
          validate(draft);
        }
        const {title, description, keyword, body} = draft;
        const args = [title, description, keyword, body, encodeMeta(draft.meta), Date.now(), slug];
        row = revision === 0 ? create.get(...args) : update.get(...args, revision);
      }
      if (!row) throw Error('草稿版本冲突或状态不允许此操作，请刷新后重试。');
      return {draft: decodeDraft(row)};
    }
    return {request, close: () => db.close()};
  } catch (error) {
    db.close();
    throw error;
  }
}
