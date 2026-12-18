/* Homepage behaviour: menu cards, search, mobile menu and the English / Telugu toggle. */
(function(){
  const products=Object.values(window.SAMPRADAYA_PRODUCTS||{});
  const $=s=>document.querySelector(s);
  const state={telugu:false};
  function renderProducts(){
    $('#product-grid').innerHTML=products.map(window.sampradayaCard).join('');
    if(window.SampradayaWA)window.SampradayaWA.bind($('#product-grid'));
  }
  function toast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
  $('#menu-button').addEventListener('click',()=>{const n=$('#main-nav');const open=n.classList.toggle('is-open');$('#menu-button').setAttribute('aria-expanded',open)});
  document.querySelectorAll('#main-nav a').forEach(a=>a.addEventListener('click',()=>$('#main-nav').classList.remove('is-open')));
  function filterProducts(value){
    const q=value.toLowerCase().trim();
    document.querySelectorAll('.product-card').forEach(card=>{card.hidden=!!q&&!card.textContent.toLowerCase().includes(q)});
  }
  $('#search-button').addEventListener('click',()=>{const p=$('#search-panel');p.hidden=!p.hidden;if(!p.hidden)$('#search-input').focus()});
  $('#search-input').addEventListener('input',e=>filterProducts(e.target.value));
  const initialSearch=new URLSearchParams(location.search).get('search');
  if(initialSearch){$('#search-panel').hidden=false;$('#search-input').value=initialSearch;filterProducts(initialSearch);}

  /* Telugu text for the homepage. The original English is remembered, so switching back restores it. */
  const te={
    '#main-nav a:nth-child(1)':'మా రుచులు',
    '#main-nav a:nth-child(2)':'స్వీట్లు',
    '#main-nav a:nth-child(3)':'కారాలు',
    '#main-nav a:nth-child(4)':'పండుగ ఆర్డర్లు',
    '#main-nav a:nth-child(5)':'ఎలా ఆర్డర్ చేయాలి',
    '#main-nav a:nth-child(6)':'మన కథ',
    '.hero h1':'ఆంధ్ర రుచి,<br><em>ఇంకాస్త దగ్గరగా.</em>',
    '.hero-note':'సంప్రదాయ ఆంధ్ర స్వీట్లు, కారాలు మా ఇంటి వంటగది నుంచి, ముందస్తు ఆర్డర్ మీద తయారు చేస్తాము. వాట్సాప్‌లో మాకు మెసేజ్ చేయండి.',
    '.hero .button-wa .wa-label':'వాట్సాప్‌లో ఆర్డర్ చేయండి',
    '.hero .button-ghost':'మా మెనూ చూడండి',
    '.favourites h2':'ఇంటి ఇష్టాలు <span class="flower">✾</span>',
    '.favourites .text-link':'వాట్సాప్‌లో ఆర్డర్ చేయండి <span>→</span>',
    '.categories h2':'మన సంప్రదాయ రుచులు',
    '.story-copy h2':'ఇంటి రుచి.<br><em>ఆంధ్ర సంప్రదాయం.</em>',
    '.story-copy .text-link':'మన కథ తెలుసుకోండి <span>→</span>',
    '.festival h2':'పంచుకోవడానికి చేసినవి',
    '.festival .text-link':'ఆర్డర్ ప్లాన్ చేయండి <span>→</span>',
    '.trust-inner h2':'మంచి ఆహారం అంటే అందులో ఏముందో తెలుసుకోవడం.',
    '.enquiry-copy h2':'ఆర్డర్ చేద్దామా?',
    '.faq h2':'మీకు కలిగే కొన్ని ప్రశ్నలు'
  };
  function applyLanguage(){
    Object.entries(te).forEach(([selector,value])=>{
      const el=document.querySelector(selector);if(!el)return;
      if(el.dataset.en===undefined)el.dataset.en=el.innerHTML;
      el.innerHTML=state.telugu?value:el.dataset.en;
    });
    $('.lang-switch').innerHTML=state.telugu?'తెలుగు <span>/</span> EN':'EN <span>/</span> <b>తెలుగు</b>';
  }
  $('#language-toggle').addEventListener('click',()=>{
    state.telugu=!state.telugu;
    document.documentElement.lang=state.telugu?'te':'en';
    applyLanguage();
    toast(state.telugu?'తెలుగు ఎంచుకున్నారు':'English selected');
  });
  window.addEventListener('scroll',()=>$('#site-header').classList.toggle('scrolled',scrollY>20),{passive:true});
  renderProducts();
})();
