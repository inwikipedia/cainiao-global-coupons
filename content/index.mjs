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
import { ZH_FESTIVALS, EN_FESTIVALS } from './festivals/index.mjs';
import { GUIDE_SOURCES } from './sources.mjs';

const withSources = (guides) => guides.map(guide => ({
  ...guide,
  sources: guide.sources || GUIDE_SOURCES[guide.slug] || []
}));

export const ZH_GUIDES = withSources([
  ...zhUnboxing,
  ...zhCompare,
  ...zhReverse,
  ...zhTutorial,
  ...zhBlackfriday,
  ...ZH_FESTIVALS
]);
export const EN_TRANSLATIONS = withSources([
  ...enUnboxing,
  ...enCompare,
  ...enReverse,
  ...enTutorial,
  ...enBlackfriday,
  ...EN_FESTIVALS
]);
export const EN_ORIGINALS = withSources(enOriginals);
export const GUIDES = [...ZH_GUIDES, ...EN_TRANSLATIONS, ...EN_ORIGINALS];

export default GUIDES;
