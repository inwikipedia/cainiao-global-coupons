// Build-time only. See THIRD_PARTY_NOTICES.md for the vendored Tabler outlines.
import { readFileSync } from 'node:fs';
import { articles, countries, topics } from '../content/art/recipes.mjs';

const catalogs = new Map([['article', articles], ['topic', topics], ['country', countries]]);
const ink = '#123e78', blue = '#0764ce', sky = '#399af7', ice = '#a4d6ff', mist = '#e0f1ff';
const gold = '#ffae32', sun = '#ffda83', white = '#fff';
const path = (fill, d) => `<path fill="${fill}" d="${d}"/>`;
const line = (stroke, width, d) => `<path fill="none" stroke="${stroke}" stroke-width="${width}" d="${d}"/>`;
const rect = (fill, x, y, w, h, r = 0) => `<rect fill="${fill}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const dot = (fill, x, y, r) => `<circle fill="${fill}" cx="${x}" cy="${y}" r="${r}"/>`;
const group = (transform, body) => `<g transform="${transform}">${body}</g>`;
const at = (x, y, scale, body) => group(`translate(${x} ${y}) scale(${scale})`, body);
const tilt = (angle, x, y, body) => group(`rotate(${angle} ${x} ${y})`, body);

// Accept only the exact static outline format we vendor. Never copy SVG markup,
// arbitrary attributes, CSS, references or entities into the generated document.
const outlines = new Map();
function outline(name) {
  if (outlines.has(name)) return outlines.get(name);
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error('Invalid icon name');
  const source = readFileSync(new URL(`../content/art/tabler/${name}.svg`, import.meta.url), 'utf8').trim().replaceAll('\r\n', '\n');
  const header = `<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-${name}"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
`;
  const footer = '\n</svg>';
  if (!source.startsWith(header) || !source.endsWith(footer)) throw new Error(`Unexpected SVG wrapper: ${name}`);
  const strokes = [], fills = [];
  for (const part of source.slice(header.length, -footer.length).split('\n')) {
    const match = part.match(/^  <path d="(M[MLHVCSQTAZmlhvcsqtaz0-9., -]+)"( fill="currentColor")? \/>$/);
    if (!match) throw new Error(`Unsafe or unsupported icon geometry: ${name}`);
    (match[2] ? fills : strokes).push(match[1]);
  }
  const result = [strokes.join(''), fills.join('')];
  outlines.set(name, result);
  return result;
}

// Icon coordinates are centers; each scale unit spans 24 px.
function icon(name, x, y, size, color = ink) {
  const [stroke, fill] = outline(name);
  return at(x - 12 * size, y - 12 * size, size,
    line(color, 1.8, stroke) + (fill ? path(color, fill) : ''));
}
const badge = (name, x, y) => dot(white,x,y,31) + dot(gold,x,y,27) + icon(name,x,y,1.6);
const plate = (name, x, y, color = blue) => rect(ice,x-45,y-39,90,90,18) + rect(white,x-45,y-45,90,90,18) + icon(name,x,y,2.8,color);
const stamp = (code, x, y) => rect(ink,x-33,y-14,66,28,8) +
  `<text x="${x}" y="${y+7}" font-family="Arial,sans-serif" font-weight="bold" font-size="19" text-anchor="middle" fill="white">${code}</text>`;

// Box origin is the top left of its 140 x 130 bounding box.
const faces = path(blue,'M0 28l70 28v74L0 101z') + path(sky,'M70 56l70-28v73l-70 29z') +
  path(white,'M12 54l39 16v25L12 79z') + line(ink,3,'M20 65l22 9m-22-1 13 5');
const parcel = faces + path(ice,'M0 28L70 0l70 28-70 28z') + path(sun,'M26 18l18-8 70 28-18 8z') + path(gold,'M96 46l18-8v25l-18 8z');
const box = (x, y, scale = 1) => at(x,y,scale,parcel);
const ground = `<ellipse fill="${mist}" cx="180" cy="193" rx="137" ry="18"/>`;
const flight = `<path fill="none" stroke="#6ba9e7" stroke-width="2.5" stroke-dasharray="5 7" d="M27 156C5 35 110 18 192 63S301 83 323 34"/>` +
  path(blue,'M305 31l29-15-9 31-6-13z') + path(sky,'M319 34l15-18-10 21z');
const sparkle = path(gold,'M54 72q2 12 13 14-11 2-13 14-2-12-13-14 11-2 13-14M274 28q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10');
const backdrop = ground + dot(mist,172,111,98) + flight + sparkle;

// Reusable physical props. Their contents sit on the screen, page or label,
// rather than being separate floating icons with arbitrary positions.
function phone(a) {
  return tilt(-8,132,114,rect(ink,80,29,104,164,18) + rect(white,87,36,90,150,12) +
    rect(ink,115,40,34,6,3) + icon(a,132,98,2.7,blue) + rect(ice,101,140,62,6,3) + rect(gold,101,155,62,16,6));
}
function sheet(a) {
  return rect(ice,110,48,128,151,12) + rect(white,104,42,128,151,12) + rect(ink,137,32,62,22,7) +
    icon(a,168,98,2.8,blue) + line(ice,7,'M125 145h84m-84 17h59m-59 16h40');
}
function ticket(a) {
  return tilt(-12,214,146,path(gold,'M132 100h164v32a13 13 0 0 0 0 26v32H132v-32a13 13 0 0 0 0-26z') +
    path(sun,'M132 100h37v90h-37v-32a13 13 0 0 0 0-26z') +
    `<path stroke="white" stroke-width="4" stroke-dasharray="6 6" d="M169 101v88"/>` + icon(a,232,145,2.8));
}
function calendar(a, b, code) {
  return rect(ice,89,53,182,143,16) + rect(white,84,47,182,143,16) +
    path(blue,'M84 85V62q0-15 15-15h152q15 0 15 15v23z') + line(ink,11,'M119 34v28m56-28v28m56-28v28') +
    icon(a,143,136,3.3,blue) + (code ? stamp(code,222,114) : line(ice,7,'M195 108h48m-48 16h33')) + badge(b,253,167);
}
function globe() {
  return dot(sky,161,110,84) + line(ice,3,'M77 110h168M161 26v168M92 63q69 30 138 0M92 157q69-30 138 0M161 26c-58 23-58 145 0 168 58-23 58-145 0-168');
}
function depot(a) {
  return rect(sky,75,80,190,110,4) + path(blue,'M75 80l95-53 95 53z') + line(ink,11,'M64 85l106-60 106 60') +
    rect(ink,92,109,94,81) + line(ice,5,'M94 110h90m-90 10h90m-90 10h90') + rect(white,195,96,62,65,8) + icon(a,226,129,2.3,blue);
}
const belt = rect(ink,48,174,264,24,12) + line(ice,9,'M62 186h1m25 0h1m25 0h1m25 0h1m25 0h1m25 0h1m25 0h1m25 0h1m25 0h1m25 0h1');
const ruler = tilt(-20,209,174,rect(gold,118,159,182,31,5) + line(ink,3,'M130 160v16m14-16v8m14-8v8m14-8v16m14-16v8m14-8v8m14-8v16m14-16v8m14-8v8m14-8v16m14-16v8m14-8v8'));
const wheels = [108,253].map(x=>dot(ink,x,179,23)+dot(ice,x,179,10)).join('');
const arrows = line(ink,5,'M151 96h58l-11-11m11 43h-58l11 11');
const pin = (a,x,y) => at(x,y,1,path(blue,'M0 49Q-38 8-38-9a38 38 0 1 1 76 0Q38 8 0 49') + dot(white,0,-9,30) + icon(a,0,-9,2));
const lens = (a, left = false) => line(ink,18,left ? 'M173 143l-45 42' : 'M241 143l45 42') + dot(ink,207,108,53) + dot(white,207,108,45) + icon(a,207,108,3,blue);

const scenes = {
  reveal: (a,b) => path(ink,'M104 104l72-30 72 30-72 42z') +
    path(ice,'M104 104L72 76l72-30 32 28 32-28 72 30-32 28-72-30z') +
    tilt(-8,174,72,plate(a,174,72)) + at(106,76,1,faces) +
    path(sun,'M106 104l70 28-30 31-70-28z') + path(gold,'M176 132l70-28 30 31-70 28z') + badge(b,264,83),
  calendar,
  passport: (a,b,code) => globe() + box(58,109,.74) +
    tilt(11,231,113,rect(ink,179,38,108,152,13) + rect(white,180,38,101,146,11) +
      dot(mist,230,96,40) + icon(a,230,96,2.9,blue) + stamp(code,230,156)) + badge(b,118,65),
  routes: (a,b,code) => line(blue,5,'M90 151C55 18 174 19 228 70M90 151Q185 217 251 112') +
    box(56,116,.62) + pin(a,250,77) + stamp(code,251,151) + badge(b,129,53),
  journey: (a,b,code) => globe() + box(72,97,.84) + pin(a,241,79) + stamp(code,241,157) + badge(b,98,72),
  border: (a,b,code) => rect(blue,175,51,99,138,7) + rect(ink,164,43,121,18,6) +
    rect(white,185,70,79,75,6) + icon(a,225,107,2.7,blue) + (code ? stamp(code,225,168) : line(ice,5,'M193 163h62m-62 12h41')) +
    box(55,100,.73) + tilt(-18,145,145,rect(gold,45,138,136,15,5) + path(white,'M61 138h15l-9 15H52zm37 0h15l-9 15H89zm37 0h15l-9 15h-15z')) + badge(b,91,63),
  versus: (a,b) => tilt(-8,94,103,plate(a,94,103)) + tilt(8,266,103,plate(b,266,103,ink)) + arrows + box(146,144,.49),
  marine: (a,b) => path(ink,'M60 143h236l-32 42H95z') + rect(sky,108,104,120,39,3) +
    path(blue,'M229 147V89h42v58z') + line(white,6,'M240 104h18') + box(76,78,.53) + box(152,78,.53) +
    line(sky,7,'M52 185q16 15 32 0t32 0 32 0 32 0 32 0 32 0 32 0 32 0') + tilt(-15,151,51,icon(a,151,51,3.4,blue)) + badge(b,265,150),
  inspect: (a,b) => box(74,61,1.04) + lens(a) + badge(b,105,66),
  pallet: (a,b) => rect(ink,68,170,217,22,4) + line(gold,9,'M65 169h224M85 189h22m56 0h22m56 0h22') +
    rect(sky,79,62,184,102,5) + rect(white,111,68,120,89,5) + line(sun,10,'M95 62v101m151-101v101') + icon(a,171,112,3.6) + badge(b,265,65),
  manual: (a,b) => path(blue,'M47 60l133 15 133-15v126l-133 13-133-13z') +
    path(white,'M53 45q70-15 127 16 57-31 127-16v126q-70-15-127 16-57-31-127-16z') +
    line(ice,4,'M180 62v121M72 137h83m-83 13h54m80-13h83m-83 13h54') + icon(a,116,94,3,blue) + icon(b,242,94,3) +
    path(gold,'M261 124h22v66l-11-9-11 9z'),
  phone: (a,b) => phone(a) + box(166,102,.82) + badge(b,243,69),
  depot: (a,b) => depot(a) + box(85,126,.54) + box(154,145,.42) + badge(b,268,164),
  store: (a,b) => rect(blue,74,67,208,124,5) + rect(white,87,91,106,85,5) + rect(ink,205,93,64,98) +
    path(gold,'M84 39h188l24 44H60z') + path(white,'M122 39h38l-4 44h-48zM198 39h38l12 44h-46z') +
    [84,131,178,225,272].map((x,i)=>dot(i%2?white:gold,x,81,23)).join('') + icon(a,140,139,2.7,blue) + box(209,132,.55) + badge(b,289,126),
  payment: (a,b) => phone(a) + tilt(10,219,146,rect(blue,142,97,157,100,12) + rect(ink,142,114,157,17) +
    rect(sun,157,143,31,23,5) + line(ice,5,'M158 180h65') + icon(b,260,162,2.4,white)),
  address: (a,b) => rect(ice,62,75,217,120,9) + path(white,'M62 78l108 74L279 78z') +
    path(sky,'M62 190l80-64 28 19 29-19 80 64z') + pin(a,170,83) + badge(b,266,159),
  ban: (a,b) => box(74,61,1.08) + plate(a,218,100) + icon(b,218,100,5.3,'#f58419'),
  return: (a,b) => line(blue,10,'M80 87C113 1 297 7 284 131M57 51l20 41 43-18') +
    box(75,91,.86) + tilt(10,219,115,plate(a,219,115)) + badge(b,268,168),
  list: (a,b) => tilt(-9,168,120,sheet(a)) + box(205,117,.68) + badge(b,260,77),
  luggage: (a,b) => line(ink,10,'M137 81V35h62v46M106 182v15m123-15v15') +
    rect(blue,75,69,185,120,19) + line(sun,12,'M103 70v118M232 70v118') + dot(white,168,128,45) + icon(a,168,128,3) + badge(b,263,83),
  safe: (a,b) => box(68,74,.98) + path(ink,'M218 47l62 23v55q-2 48-62 76-60-28-62-76V70z') +
    path(white,'M218 58l52 19v48q-2 41-52 64-50-23-52-64V77z') + icon(a,218,118,3.6,blue) + badge(b,98,69),
  lens: (a,b) => box(68,110,.69) + ticket(b) + at(-35,-20,.9,lens(a,true)),
  budget: (a,b) => tilt(-10,165,112,sheet(a)) + tilt(9,237,139,rect(ink,190,79,98,124,11) +
    rect(white,201,90,76,30,5) + line(ice,11,'M208 137h1m22 0h1m-24 24h1m22 0h1m-24 24h1m22 0h1') + line(gold,13,'M263 137v48')) + badge(b,98,139),
  freight: (a,b) => belt + box(55,113,.49) + box(135,45,1) + badge(a,77,84) + badge(b,267,68),
  merge: (a,b) => belt + box(58,73,.38) + box(58,124,.38) + line(gold,6,'M118 119h43l-13-13m13 13-13 13') +
    box(171,69,.8) + badge(a,145,62) + badge(b,282,145),
  weigh: (a,b) => box(118,32,.9) + rect(ink,82,148,196,52,13) + rect(sky,73,142,214,14,6) +
    rect(white,139,164,82,27,4) + line(blue,4,'M155 171h10v13h-10zm22 0h10v13h-10zm22 0h5v13h-5z') + badge(a,85,96) + badge(b,265,86),
  measure: (a,b) => box(94,57,1.08) + line(ink,3,'M79 94v77m-7-70 7-7 7 7m-14 63 7 7 7-7M98 73l70-29m-66 20-4 9 10 2m50-33 10 2-4 9') +
    ruler + badge(a,229,59) + badge(b,281,119),
  tracking: (a,b) => path(ice,'M43 71l90-26 88 27 87-27v128l-87 26-88-26-90 26z') + path(white,'M133 45l88 27v127l-88-26z') +
    line(blue,5,'M83 156q20-60 74-24t96-24') + pin(b,255,75) + box(57,116,.64) + badge(a,151,71),
  papers: (a,b) => tilt(11,174,112,rect(blue,116,41,137,148,9)) + tilt(-8,174,112,sheet(a)) + badge(b,242,153),
  van: (a,b) => path(sky,'M205 82h57l40 48v50h-97z') + path(white,'M230 94h27l26 33h-53z') +
    rect(blue,56,54,164,126,9) + line(ice,6,'M38 100h38m-49 18h38m-21 18h32') + icon(a,145,113,3.7,white) + wheels + badge(b,259,66),
  wrap: (a,b) => box(80,54,1.14) + line(sun,9,'M90 128l70 29 71-29M124 105v82m76-83v81') + badge(a,243,143) + badge(b,106,57),
  split: (a,b) => belt + box(62,83,.7) + box(211,83,.7) + line(blue,5,'M179 60v26l-38 17m38-17 38 17') + badge(a,179,49) + badge(b,179,156),
  checkout: (a,b) => phone(a) + at(32,18,.91,ticket(b)),
  sale: (a,b) => rect(ink,82,67,175,129,12) + line(gold,9,'M133 83V60a36 36 0 0 1 72 0v23') + icon(a,169,137,3.6,white) + badge(b,258,136),
  voucher: (a,b) => box(67,59,1.04) + ticket(a) + badge(b,240,63),
};

// Exact assignments take precedence. Future articles get a topic fallback until curated.
function inferTopic(slug) {
  const patterns = [
    [/unboxing/, 'unboxing'], [/customs|duties|prohibited|sensitive/, 'customs'],
    [/warehouse|packing|repack|combine-parcels/, 'warehouse'], [/tracking|delivery|claim/, 'delivery'],
    [/volumetric|weight|price|cost|fee|promo|discount/, 'cost'], [/comparison|versus|-vs-/, 'compare'],
    [/festival|friday|calendar|sale/, 'events'], [/shop|taobao|1688/, 'reverse']
  ];
  return patterns.find(([pattern])=>pattern.test(slug))?.[1] ?? 'tutorial';
}
export function articleArt(slug, kind = 'article') {
  const recipe = catalogs.get(kind)?.get(slug) ?? (kind==='article' && topics.get(inferTopic(slug)));
  if (!recipe) throw new Error(`Missing ${kind} artwork: ${slug}`);
  const [scene, main, detail, code] = recipe;
  if (code && !/^(?:[A-Z]{2}|11\.11|6\.18)$/.test(code)) throw new Error(`Invalid stamp: ${slug}`);
  const body = backdrop + scenes[scene](main, detail, code);
  // Only inert vector primitives; no scripts, resource URLs or active attributes.
  if (/<(?!\/?(?:g|path|rect|circle|ellipse|text)\b)|\bon\w+\s*=|href|url\s*\(|:|&/i.test(body)) {
    throw new Error(`Unsafe SVG artwork: ${slug}`);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 224" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  return `<img class="article-art" alt="" width="360" height="224" src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}">`;
}
