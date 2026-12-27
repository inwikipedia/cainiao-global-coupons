import {articlePairs} from './article-folders.mjs';
import {shippingGuide} from './shipping-guide.mjs';
import zhOriginals0 from './zh-originals-0.mjs';
import zhOriginals5 from './zh-originals-5.mjs';
import zhOriginals10 from './zh-originals-10.mjs';
import zhOriginals15 from './zh-originals-15.mjs';
import zhUnboxing from './zh-unboxing.mjs';
import zhCompare from './zh-compare.mjs';
import zhReverse from './zh-reverse.mjs';
import zhTutorial from './zh-tutorial.mjs';
import zhBlackfriday from './zh-blackfriday.mjs';
import enUnboxing from './en-unboxing.mjs';
import enCompare from './en-compare.mjs';
import enReverse from './en-reverse.mjs';
import enTutorial from './en-tutorial.mjs';
import enBlackfriday from './en-blackfriday.mjs';
import enOriginals from './en-cost.mjs';
import { ZH_FESTIVALS, EN_FESTIVALS, festivalFiles } from './festivals/index.mjs';
import { GUIDE_SOURCES } from './sources.mjs';

// Keep provenance out of the serialized article, translation hashes and rendered copy.
export const guideFiles = new Map();
function register(guides, name, transform = g => g) {
  return guides.map(raw => {
    const guide = transform(raw);
    const file = name === 'articles' ? `content/articles/${guide.slug}/${guide.lang}.json` : name ? `content/${name}.mjs` : festivalFiles.get(raw);
    const key = `${guide.lang}:${guide.slug}`;
    if (!file || guideFiles.has(key)) throw Error(`Invalid source registration: ${key}`);
    guideFiles.set(key, file);
    return {...guide, sources: guide.sources || GUIDE_SOURCES[guide.slug] || []};
  });
}
export const ZH_GUIDES = [
  ...register(zhUnboxing,'zh-unboxing',shippingGuide),
  ...register(zhCompare,'zh-compare'),
  ...register(zhReverse,'zh-reverse'),
  ...register(articlePairs.map(p=>p.zh),'articles'),
  ...register(zhTutorial,'zh-tutorial'),
  ...register(zhBlackfriday,'zh-blackfriday'),
  ...register(ZH_FESTIVALS),
  ...register(zhOriginals0,'zh-originals-0'), ...register(zhOriginals5,'zh-originals-5'),
  ...register(zhOriginals10,'zh-originals-10'), ...register(zhOriginals15,'zh-originals-15')
];
export const EN_TRANSLATIONS = [
  ...register(enUnboxing,'en-unboxing'),
  ...register(enCompare,'en-compare'),
  ...register(enReverse,'en-reverse'),
  ...register(articlePairs.map(p=>p.en),'articles'),
  ...register(enTutorial,'en-tutorial'),
  ...register(enBlackfriday,'en-blackfriday'),
  ...register(EN_FESTIVALS)
];
export const EN_ORIGINALS = register(enOriginals,'en-cost');
export const GUIDES = [...ZH_GUIDES, ...EN_TRANSLATIONS, ...EN_ORIGINALS];
export default GUIDES;
