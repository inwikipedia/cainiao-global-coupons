(() => {
  for (const root of document.querySelectorAll('[data-local-help]')) {
    const controls = root.querySelector('.hc-search');
    if (!controls.hidden) continue;
    const field = controls.querySelector('input');
    const status = controls.querySelector('[role="status"]');
    const number = new Intl.NumberFormat(root.lang);
    // Keep vowel signs in Indic and Southeast Asian scripts when folding accents.
    function normalize(value) {
      return value.normalize('NFKC').toLocaleLowerCase(root.lang)
        .normalize('NFD').replace(/(\p{Script=Latin})\p{M}+/gu, '$1')
        .replace(/[\u0640\u064b-\u065f\u200b]/gu, '').normalize('NFC')
        .replace(/[\p{P}\s]+/gu, ' ').trim();
    }
    const entries = Array.from(root.querySelectorAll('details'), element => ({
      element, text: normalize(element.textContent),
    }));
    function update() {
      const words = normalize(field.value).split(' ');
      let count = 0;
      for (const { element, text } of entries) {
        element.hidden = !words.every(word => text.includes(word));
        if (!element.hidden) count++;
      }
      status.textContent = `${number.format(count)} / ${number.format(entries.length)}`;
    }
    field.addEventListener('input', update);
    controls.querySelector('button').addEventListener('click', () => {
      field.value = '';
      update();
      field.focus();
    });
    update();
    controls.hidden = false;
  }
})();
