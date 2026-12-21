/* Homepage behaviour: menu cards, search and mobile menu. */
(function(){
  const products=Object.values(window.SAMPRADAYA_PRODUCTS||{});
  const $=s=>document.querySelector(s);
  $('#menu-button').addEventListener('click',()=>{const n=$('#main-nav');const open=n.classList.toggle('is-open');$('#menu-button').setAttribute('aria-expanded',open)});
  document.querySelectorAll('#main-nav a').forEach(a=>a.addEventListener('click',()=>$('#main-nav').classList.remove('is-open')));
  function filterProducts(value){
    const q=value.toLowerCase().trim();
    document.querySelectorAll('.product-card,.menu-row').forEach(card=>{card.hidden=!!q&&!card.textContent.toLowerCase().includes(q)});
  }
  /* Search: a text box in the header on large screens, a drop-down box on small ones. Both stay in step. */
  const inputs=[$('#search-input'),$('#search-input-inline')].filter(Boolean);
  const desktop=window.matchMedia('(min-width:1051px)');
  const empty=document.createElement('div');empty.className='search-empty';empty.hidden=true;
  empty.innerHTML='<p>Sorry, we could not find your requested item in our menu at the moment. Why don\u2019t you message us so we can understand your requirements better?</p><a class="button button-wa" target="_blank" rel="noopener noreferrer">'+((window.SampradayaWA||{}).icon||'')+'<span>Chat on WhatsApp</span></a>';
  const emptyLink=empty.querySelector('a');
  const grid=document.querySelector('#favourites .featured-grid');if(grid)grid.parentNode.insertBefore(empty,grid);
  function runSearch(value,from){
    inputs.forEach(i=>{if(i!==from)i.value=value});
    filterProducts(value);
    const q=value.trim();
    const shown=[...document.querySelectorAll('.product-card,.menu-row')].some(c=>!c.hidden);
    empty.hidden=!q||shown;
    if(q&&!shown&&window.SampradayaWA)emptyLink.href=window.SampradayaWA.link('Hello Sampradaya Foods! I was looking for \u201c'+q+'\u201d on your website. Could you help me?');
  }
  inputs.forEach(i=>{
    i.addEventListener('input',()=>runSearch(i.value,i));
    i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const t=$('#favourites');if(t)t.scrollIntoView({behavior:'smooth'})}});
  });
  $('#search-button').addEventListener('click',()=>{
    if(desktop.matches){$('#search-input-inline').focus();return}
    const p=$('#search-panel');p.hidden=!p.hidden;if(!p.hidden)$('#search-input').focus();
  });
  const initialSearch=new URLSearchParams(location.search).get('search');
  if(initialSearch){if(!desktop.matches)$('#search-panel').hidden=false;runSearch(initialSearch,null);const t=$('#favourites');if(t)setTimeout(()=>t.scrollIntoView(),50);}
  window.addEventListener('scroll',()=>$('#site-header').classList.toggle('scrolled',scrollY>20),{passive:true});
})();
