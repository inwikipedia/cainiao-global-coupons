(() => {
  function init() {
    const root = document.querySelector('.help-center');
    if (!root) return;
    const controls = root.querySelector('.hc-search');
    const input = controls.querySelector('input');
    const status = controls.querySelector('[role="status"]');
    const en = root.lang === 'en';
    const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]+/gu, ' ').trim();
    const entries = Array.from(root.querySelectorAll('details[data-keywords]'), item => ({
      item, text: normalize(item.dataset.keywords),
    }));

    function filter() {
      const words = normalize(input.value).split(' ');
      let count = 0;
      for (const { item, text } of entries) {
        item.hidden = !words.every(word => text.includes(word));
        if (!item.hidden) count++;
      }
      status.textContent = count
        ? (en ? `Showing ${count} of ${entries.length}` : `显示 ${count} / ${entries.length} 条`)
        : (en ? 'No matches. Try a shorter term or clear the search.' : '没有匹配项，请缩短关键词或清空搜索。');
    }

    input.addEventListener('input', filter);
    controls.querySelector('button').addEventListener('click', () => {
      input.value = '';
      filter();
      input.focus();
    });
    filter();
    controls.hidden = false;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
