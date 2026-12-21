/* Draws the photo cards and the price list from catalogue.js.
   [data-featured]       photo cards for items that have an image (data-featured="home" = only items marked home:true; or data-featured="Sweets")
   [data-menu-list="X"]  price-list rows for category X */
(function(){
  const cfg=window.SAMPRADAYA_PUBLIC||{};
  const icon=(window.SampradayaWA&&window.SampradayaWA.icon)||'';
  const products=Object.values(window.SAMPRADAYA_PRODUCTS||{});
  const money=n=>'\u20b9'+n.toLocaleString('en-IN');
  const msg=p=>"Hello Sampradaya Foods! I'd like to place an order.\nItems: "+p.name+"\nQuantity: \nNeeded by: \nDelivery area (city and locality): ";
  const SP=window.SampradayaPrice;
  const price=p=>cfg.showPrices?(SP.has(p)?`<span class="menu-price">${money(p.price)} <small>/ ${SP.unit(p)}</small></span>`:`<span class="menu-price menu-price-ask">Ask for price</span>`):'';
  const card=p=>`<article class="product-card"><a href="${p.id}.html" class="product-image-wrap"><img src="${p.image}" alt="${p.name}, ${p.te}" loading="lazy"></a><div class="product-info"><h3><a href="${p.id}.html">${p.name}</a></h3><p class="telugu">${p.te}</p><p class="product-blurb">${p.description||''}</p>${cfg.showPrices?(SP.has(p)?`<p class="price">${money(p.price)} <small>/ ${SP.unit(p)}</small></p>`:`<p class="price">Ask for price</p>`):''}<a class="card-wa" data-wa="${msg(p)}">${icon}<span>Order on WhatsApp</span></a></div></article>`;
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

})();
