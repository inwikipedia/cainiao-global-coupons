// Original vector artwork. Only the finished data URI ships with each page.
const box = `<path fill="#0060cf" d="M74 66l73 29v83l-73-32z"/><path fill="#3395fa" d="M147 95l76-31v82l-76 32z"/><path fill="#8dcaff" d="M74 66l76-29 73 27-76 31z"/>
<path fill="#ffd288" d="M102 55l18-7 75 28-18 7z"/><path fill="#ffaf45" d="M177 83l18-7v27l-18 8z"/>
<path fill="#e6f6ff" d="M87 94l37 15v24l-37-16z"/><path stroke="#2364a7" stroke-width="3" d="M92 102l22 9m-22-2l13 5"/>
<path fill="none" stroke="#b5ddff" stroke-width="3" d="M89 135v-11m8 14v-11m-11 0l3-3 3 5m2 1l3-3 3 5"/>`;
const pin = `<path fill="#ff9e25" d="M224 105q-31-34-31-54a31 31 0 0 1 62 0q0 20-31 54"/><circle cx="224" cy="51" r="12" fill="white"/>`;
const ruler = `<g transform="translate(162 159) rotate(-23)"><rect width="132" height="27" rx="4" fill="#ffc560"/><path stroke="#8a4a01" stroke-width="2" d="${Array.from({length:12},(_,i)=>`M${10+i*10} 0v${i%3?7:14}`).join('')}"/></g>`;
const paper = `<g transform="rotate(10 221 104)"><rect x="177" y="57" width="87" height="112" rx="9" fill="#fff" stroke="#144f9b" stroke-width="4"/><path stroke="#95bceb" stroke-width="6" d="M192 89h53m-53 14h43m-43 14h31"/><path stroke="#00776f" fill="none" stroke-width="7" d="M211 137l9 9 22-24"/><rect x="198" y="48" rx="5" width="44" height="18" fill="#ffae38"/></g>`;
const scale = `<rect x="166" y="126" width="111" height="49" rx="13" fill="#153f78"/><rect x="157" y="119" width="129" height="13" rx="6" fill="#80bfff"/><rect x="192" y="141" width="59" height="23" rx="4" fill="#bdfff0"/><path stroke="#0b695b" stroke-width="4" d="M212 147h6v10h-6zm14 0h6v10h-6z"/>`;
const coupon = `<g transform="rotate(-14 215 137)"><path fill="#ffad35" d="M151 99h130v26a12 12 0 0 0 0 24v26H151v-26a12 12 0 0 0 0-24z"/><path stroke="#fff" stroke-width="4" stroke-dasharray="5 5" d="M176 99v76"/><g fill="none" stroke="white" stroke-width="6"><circle cx="211" cy="123" r="8"/><circle cx="239" cy="150" r="8"/><path d="M208 158l34-43"/></g></g>`;
const measure = `<path stroke="#1458a7" fill="none" stroke-width="2.5" d="M58 65v79m-6-73l6-6 6 6m-12 67l6 6 6-6m91 55l79-33m-70 34l-9-1 5-8m65-25h9l-5 8"/>`;
const warn = `<path fill="#ffb435" stroke="white" stroke-width="5" d="M206 87q8-14 16 0l43 76q6 12-8 12h-86q-14 0-8-12z"/><path stroke="#613506" stroke-width="8" stroke-linecap="round" d="M214 115v20m0 19v1"/>`;
const lens = `<circle cx="209" cy="109" r="40" fill="#ffffffc9" stroke="#123e78" stroke-width="9"/><path stroke="#123e78" stroke-width="15" stroke-linecap="round" d="M240 139l34 34"/><path fill="none" stroke="#00776f" stroke-width="7" d="M190 109l13 12 24-27"/>`;
const calc = `<g transform="rotate(9 219 121)"><rect x="174" y="66" width="90" height="112" rx="12" fill="#113d79"/><rect x="185" y="77" width="68" height="22" rx="4" fill="#b1f9ea"/>${Array.from({length:9},(_,i)=>`<rect x="${185+i%3*24}" y="${108+Math.floor(i/3)*21}" width="18" height="15" rx="3" fill="${i%3===2?'#ffb436':'white'}"/>`).join('')}</g>`;
const smallBox = `<g transform="translate(137 75) scale(.62)">${box}</g>`;
const symbols = {
  tools: ruler+calc, guides: paper, help: lens, tracking: pin, problems: warn, restrictions: paper+warn,
  'shipping-calculator':calc, 'discount-calculator':coupon, 'consolidation-calculator': smallBox,
  'repacking-calculator':smallBox+ruler, 'volumetric-weight':measure, 'chargeable-weight':scale,
  'cbm-calculator':measure+smallBox, 'unit-converter':ruler
};
export function illustration(key) {
  if (!symbols[key]) throw new Error(`Missing illustration: ${key}`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 210"><ellipse cx="159" cy="166" rx="121" ry="19" fill="#dcecff"/><circle cx="150" cy="100" r="89" fill="#deefff"/><path stroke="#448ce1" stroke-width="2" stroke-dasharray="5 5" fill="none" d="M22 119C8 50 98 36 151 83S314 100 290 28"/><path fill="#0b61cc" d="M271 35l24-17-6 28-6-13z"/>${box}${symbols[key]}</svg>`;
  return `<img class="parcel-art" width="320" height="210" alt="" src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}">`;
}
export const searchAssets = '<link rel="stylesheet" href="/assets/site-search.css"><script defer src="/assets/search-index.js"></script><script defer src="/assets/site-search.js"></script>';

export function searchAssetsFor(key) {
  return ['zh','en'].includes(key) ? searchAssets : searchAssets.replace('search-index.js', `search/${key}.js`);
}
