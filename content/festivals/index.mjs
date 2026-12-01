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

const pairs = [
  australia,
  unitedStates,
  canada,
  japan,
  singapore,
  thailand,
  taiwan,
  malaysia,
  russia,
  globalCalendar,
  dateRules
];

export const ZH_FESTIVALS = pairs.map(pair => pair.zh);
export const EN_FESTIVALS = pairs.map(pair => pair.en);
