(() => {
  const menu = document.querySelector('.locale-menu');
  if (!menu) return;
  const picker = menu.querySelector('details');
  const trigger = picker.querySelector('summary');
  const row = menu.querySelector('.locale-shortcuts');
  // Wrapped shortcuts are visually clipped. Keep them out of the tab order as well.
  function fit() {
    const top = row.firstElementChild.offsetTop;
    for (const link of row.children) link.inert = link.offsetTop !== top;
  }
  fit();
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(row);
  else window.addEventListener('resize', fit);
  document.fonts?.ready.then(fit);
  document.addEventListener('pointerdown', event => {
    if (picker.open && !picker.contains(event.target)) picker.open = false;
  });
  document.addEventListener('focusin', event => {
    if (picker.open && !picker.contains(event.target)) picker.open = false;
  });
  document.addEventListener('keydown', event => {
    if (picker.open && event.key === 'Escape') {
      picker.open = false;
      trigger.focus({preventScroll:true});
    }
  });
})();
