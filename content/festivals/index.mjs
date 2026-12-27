import australia from './australia.mjs';
import unitedStates from './united-states.mjs';
import canada from './canada.mjs';
import japan from './japan.mjs';
import singapore from './singapore.mjs';
import thailand from './thailand.mjs';
import taiwan from './taiwan.mjs';
import malaysia from './malaysia.mjs';
import russia from './russia.mjs';
import globalCalendar from './global.mjs';
import dateRules from './date-rules.mjs';

const modules = {
  australia, 'united-states':unitedStates, canada, japan, singapore, thailand,
  taiwan, malaysia, russia, global:globalCalendar, 'date-rules':dateRules
};
const pairs = Object.values(modules);
export const festivalFiles = new Map(Object.entries(modules).flatMap(([name,pair]) =>
  [pair.zh,pair.en].map(guide => [guide,`content/festivals/${name}.mjs`])));
export const ZH_FESTIVALS = pairs.map(pair => pair.zh);
export const EN_FESTIVALS = pairs.map(pair => pair.en);
