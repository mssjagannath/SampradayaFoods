(function(){
  const cfg=window.SAMPRADAYA_PUBLIC||{};
  const id=document.body.dataset.product;
  const p=window.SAMPRADAYA_PRODUCTS?.[id];
  if(!p)return;
  const q=s=>document.querySelector(s);
  q('[data-product-image]').src=p.image;
  q('[data-product-image]').alt=p.name+', '+p.te;
  q('[data-product-name]').textContent=p.name;
  q('[data-product-te]').textContent=p.te;
  q('[data-product-description]').textContent=p.description;
  q('[data-product-price]').textContent=cfg.showPrices?'\u20b9'+p.price.toLocaleString('en-IN')+' / '+p.pack:'Message us for prices and pack sizes';
  q('[data-product-pack]').textContent=cfg.showPrices?p.pack:'Ask us';
  q('[data-wa-product]').dataset.wa="Hello Sampradaya Foods! I'd like to order "+p.name+" ("+p.te+").\nQuantity: \nNeeded by: ";
  if(window.SampradayaWA)window.SampradayaWA.bind();
})();
