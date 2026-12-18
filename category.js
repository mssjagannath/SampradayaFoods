(function(){
  const cfg=window.SAMPRADAYA_PUBLIC||{};
  const icon=(window.SampradayaWA&&window.SampradayaWA.icon)||'';
  window.sampradayaCard=function(p){
    const price=cfg.showPrices?`<p class="price">\u20b9${p.price.toLocaleString('en-IN')} <small>/ ${p.pack}</small></p>`:'';
    const msg=`Hello Sampradaya Foods! I'd like to order ${p.name} (${p.te}).`;
    return `<article class="product-card"><a href="${p.id}.html" class="product-image-wrap"><img src="${p.image}" alt="${p.name}, ${p.te}" loading="lazy"></a><div class="product-info"><h3><a href="${p.id}.html">${p.name}</a></h3><p class="telugu">${p.te}</p><p class="product-blurb">${p.description}</p>${price}<a class="card-wa" data-wa="${msg}">${icon}<span>Order on WhatsApp</span></a></div></article>`;
  };
})();
(function(){
  const category=document.body.dataset.category;
  const products=window.SAMPRADAYA_PRODUCTS||{};
  const list=Object.values(products).filter(p=>!category||p.category===category);
  const root=document.querySelector('[data-category-grid]');
  if(!root)return;
  root.innerHTML=list.map(window.sampradayaCard).join('')||'<p>New items are coming soon. Message us to ask what we can make for you.</p>';
  if(window.SampradayaWA)window.SampradayaWA.bind(root);
})();
