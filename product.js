(function(){
  const cfg=window.SAMPRADAYA_PUBLIC||{};
  const id=document.body.dataset.product;
  const p=window.SAMPRADAYA_PRODUCTS?.[id];
  if(!p)return;
  const q=s=>document.querySelector(s);
  q('[data-product-image]').src=p.image||'assets/placeholder.webp';
  q('[data-product-image]').alt=p.name+', '+p.te;
  q('[data-product-name]').textContent=p.name;
  q('[data-product-te]').textContent=p.te;
  q('[data-product-description]').textContent=p.description||'';
  const SP=window.SampradayaPrice;
  q('[data-product-price]').textContent=cfg.showPrices&&SP.has(p)?SP.money(p.price)+' per '+SP.unit(p):'Message us for the price';
  q('[data-wa-product]').dataset.wa="Hello Sampradaya Foods! I'd like to place an order.\nItems: "+p.name+"\nQuantity: \nNeeded by: \nDelivery area (city and locality): ";
  if(window.SampradayaWA)window.SampradayaWA.bind();
})();
