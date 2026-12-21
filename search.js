/* Results page: /search.html?q=word. Shows matching items, or a clean "not found" message with a WhatsApp button. */
(function(){
  const root=document.getElementById('search-root');
  const raw=(new URLSearchParams(location.search).get('q')||'').trim();
  ['#search-input','#search-input-inline'].forEach(s=>{const i=document.querySelector(s);if(i)i.value=raw});
  const cfg=window.SAMPRADAYA_PUBLIC||{};
  const WA=window.SampradayaWA||{};
  const money=n=>'\u20b9'+n.toLocaleString('en-IN');
  const found=window.SampradayaSearch.find(raw);
  if(found.length){
    document.title='Results for \u201c'+raw+'\u201d | Sampradaya Foods';
    const h=document.createElement('h1');h.className='page-title';h.textContent='Results for \u201c'+raw+'\u201d';
    const list=document.createElement('div');list.className='menu-group search-results';
    list.innerHTML=found.map(p=>'<div class="menu-row"><div class="menu-name"><a href="'+p.id+'.html">'+p.name+'</a><span class="telugu">'+p.te+'</span></div>'+(cfg.showPrices?(window.SampradayaPrice.has(p)?'<span class="menu-price">'+money(p.price)+' <small>/ '+window.SampradayaPrice.unit(p)+'</small></span>':'<span class="menu-price menu-price-ask">Ask for price</span>'):'')+'<a class="row-wa" data-wa="Hello Sampradaya Foods! I\u2019d like to place an order.\nItems: '+p.name+'\nQuantity: \nNeeded by: \nDelivery area (city and locality): " aria-label="Order '+p.name+' on WhatsApp">'+(WA.icon||'')+'<span>Order</span></a></div>').join('');
    root.append(h,list);
    if(WA.bind)WA.bind(document);
  }else{
    document.title='Sorry, no match | Sampradaya Foods';
    const msg=raw?'Hello Sampradaya Foods! I was looking for \u201c'+raw+'\u201d on your website. Could you help me?':'Hello Sampradaya Foods! I\u2019d like to place an order.\nItems: \nQuantity: \nNeeded by: \nDelivery area (city and locality): ';
    root.innerHTML='<div class="search-empty search-none"><p>Sorry, we could not find your requested item in our menu at the moment. Why don\u2019t you message us so we can understand your requirements better?</p><a class="button button-wa" target="_blank" rel="noopener noreferrer" href="'+(WA.link?WA.link(msg):'#')+'">'+(WA.icon||'')+'<span>Chat on WhatsApp</span></a></div>';
  }
})();
