(function(){
  'use strict';
  var input=document.getElementById('country-search');
  var cards=Array.from(document.querySelectorAll('.country-card'));
  var empty=document.getElementById('no-results');
  if (input) {
    // Match a full destination inside a question, or a partial code as the user types.
    // Keep short country aliases separate: “US” should not match “Australia”.
    const normalize = text => text.normalize('NFKC').toLowerCase()
      .replace(/[\s.,?!，。？！/·-]+/g, ' ').trim();
    const entries = cards.map(card => ({
      card,
      names: card.dataset.search.split('|').map(normalize),
      code: normalize(card.querySelector('code').textContent)
    }));
    const update = () => {
      const raw = input.value.normalize('NFKC').trim();
      const q = normalize(raw);
      const exact = entries.filter(({code,names}) => code === q || names.includes(q));
      const codes = entries.filter(({code}) => q.includes(code));
      const matches = codes.length ? codes : exact.length ? exact : entries.filter(({names}) =>
        names.some(name => {
          if (name.includes(q)) return true;
          if (/^[a-z]{2}$/.test(name)) {
            const parts = raw.split(/[^a-zA-Z]+/);
            return name === 'my' || name === 'us'
              ? parts.includes(name.toUpperCase()) || q.includes('cainiao '+name+' ')
              : parts.some(part => part.toLowerCase() === name);
          }
          if (/^[a-z ]+$/.test(name)) return ` ${q} `.includes(` ${name} `);
          return q.includes(name);
        })
      );
      for (const entry of entries) entry.card.hidden = !matches.includes(entry);
      if (empty) empty.style.display = matches.length ? 'none' : 'block';
    };
    input.addEventListener('input',update);
    update();
  }
  var toast=document.getElementById('toast');
  var timeout;
  function notify(s){if(!toast)return;toast.textContent=s;toast.classList.add('show');clearTimeout(timeout);timeout=setTimeout(function(){toast.classList.remove('show');},1900);}
  function legacyCopy(value){var ta=document.createElement('textarea');ta.value=value;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand('copy');}catch(e){}ta.remove();return ok;}
  document.querySelectorAll('[data-copy]').forEach(function(button){button.addEventListener('click',async function(){var val=button.getAttribute('data-copy');var success=false;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(val);success=true;}else{success=legacyCopy(val);}}catch(e){success=legacyCopy(val);}if(success){button.classList.add('copied');notify(document.body.getAttribute('data-copied')+' '+val);setTimeout(function(){button.classList.remove('copied');},1500);}else{notify(document.body.getAttribute('data-copy-failed')+' '+val);}});});
})();
