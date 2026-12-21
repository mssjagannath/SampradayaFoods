/* Draws the photo cards and the price list from catalogue.js.
   [data-featured]       photo cards for items that have an image (data-featured="home" = only items marked home:true; or data-featured="Sweets")
   [data-menu-list="X"]  price-list rows for category X */
(function(){
  const cfg=window.SAMPRADAYA_PUBLIC||{};
  const icon=(window.SampradayaWA&&window.SampradayaWA.icon)||'';
  const products=Object.values(window.SAMPRADAYA_PRODUCTS||{});
  const money=n=>'\u20b9'+n.toLocaleString('en-IN');
  const msg=p=>"Hello Sampradaya Foods! I'd like to order "+p.name+".";
  const price=p=>cfg.showPrices?`<span class="menu-price">${money(p.price)} <small>/ kg</small></span>`:'';
  const card=p=>`<article class="product-card"><a href="${p.id}.html" class="product-image-wrap"><img src="${p.image}" alt="${p.name}, ${p.te}" loading="lazy"></a><div class="product-info"><h3><a href="${p.id}.html">${p.name}</a></h3><p class="telugu">${p.te}</p><p class="product-blurb">${p.description||''}</p>${cfg.showPrices?`<p class="price">${money(p.price)} <small>/ kg</small></p>`:''}<a class="card-wa" data-wa="${msg(p)}">${icon}<span>Order on WhatsApp</span></a></div></article>`;
  const row=p=>`<div class="menu-row"><div class="menu-name"><a href="${p.id}.html">${p.name}</a><span class="telugu">${p.te}</span></div>${price(p)}<a class="row-wa" data-wa="${msg(p)}" aria-label="Order ${p.name} on WhatsApp">${icon}<span>Order</span></a></div>`;
  document.querySelectorAll('[data-featured]').forEach(root=>{
    const c=root.dataset.featured||document.body.dataset.category;
    const home=c==='home';
    root.innerHTML=products.filter(p=>p.image&&(home?p.home:(!c||p.category===c))).map(card).join('');
  });
  document.querySelectorAll('[data-menu-list]').forEach(root=>{
    root.innerHTML=products.filter(p=>p.category===root.dataset.menuList).map(row).join('');
  });
  if(window.SampradayaWA)window.SampradayaWA.bind(document);

  /* Search on the full-menu page: filters the list as you type. Other pages send the search here. */
  if(document.body.hasAttribute('data-menu-search')){
    const inputs=[...document.querySelectorAll('#search-input,#search-input-inline')];
    const desktop=window.matchMedia('(min-width:1051px)');
    let empty=null,emptyLink=null;
    function ensureEmpty(){
      if(empty)return;
      empty=document.createElement('div');empty.className='search-empty';
      empty.innerHTML='<p>Sorry, we could not find your requested item in our menu at the moment. Why don\u2019t you message us so we can understand your requirements better?</p><a class="button button-wa" target="_blank" rel="noopener noreferrer">'+((window.SampradayaWA||{}).icon||'')+'<span>Chat on WhatsApp</span></a>';
      emptyLink=empty.querySelector('a');
      document.querySelector('.menu-columns').parentNode.insertBefore(empty,document.querySelector('.menu-columns'));
    }
    function run(value,from){
      inputs.forEach(i=>{if(i!==from)i.value=value});
      const q=value.toLowerCase().trim();let shown=0;
      document.querySelectorAll('.menu-row').forEach(r=>{const hit=!q||r.querySelector('.menu-name').textContent.toLowerCase().includes(q);r.hidden=!hit;if(hit)shown++});
      document.querySelectorAll('.menu-group').forEach(g=>{g.hidden=!!q&&![...g.querySelectorAll('.menu-row')].some(r=>!r.hidden)});
      if(q&&!shown){
        ensureEmpty();empty.hidden=false;
        if(window.SampradayaWA)emptyLink.href=window.SampradayaWA.link('Hello Sampradaya Foods! I was looking for \u201c'+value.trim()+'\u201d on your website. Could you help me?');
      }else if(empty)empty.hidden=true;
    }
    inputs.forEach(i=>{i.addEventListener('input',()=>run(i.value,i));i.addEventListener('keydown',e=>{if(e.key==='Enter')e.preventDefault()})});
    const initial=new URLSearchParams(location.search).get('search');
    if(initial){if(!desktop.matches){const p=document.querySelector('#search-panel');if(p)p.hidden=false}run(initial,null)}
  }
})();
