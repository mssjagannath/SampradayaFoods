const products=[{id:'janthikalu',name:'Janthikalu',te:'జంతికలు',price:220,image:'assets/janthikalu.webp',pack:'250 g'},{id:'ariselu',name:'Ariselu',te:'అరిసెలు',price:260,image:'assets/ariselu.webp',pack:'250 g'},{id:'chegodilu',name:'Chegodilu',te:'చేగోడీలు',price:210,image:'assets/chegodilu.webp',pack:'250 g'},{id:'sunnundalu',name:'Sunnundalu',te:'సున్నుండలు',price:240,image:'assets/sunnundalu.webp',pack:'250 g'}];
const state={cart:JSON.parse(localStorage.getItem('sampradaya-cart')||'[]'),telugu:false};
const $=s=>document.querySelector(s);const money=n=>`₹${n.toLocaleString('en-IN')}`;
function renderProducts(){ $('#product-grid').innerHTML=products.map(p=>`<article class="product-card"><div class="product-image-wrap"><img src="${p.image}" alt="${p.name}, ${p.te}" loading="lazy"><button class="wishlist" type="button" aria-label="Add ${p.name} to wishlist">♡</button></div><div class="product-info"><h3>${p.name}</h3><p class="telugu">${p.te}</p><div class="product-bottom"><span class="price">${money(p.price)} <small>/ ${p.pack}</small></span><button class="add-button" data-add="${p.id}" type="button" aria-label="Add ${p.name} to bag">+</button></div></div></article>`).join('');}
function save(){localStorage.setItem('sampradaya-cart',JSON.stringify(state.cart));renderCart();}
function renderCart(){const count=state.cart.reduce((n,i)=>n+i.qty,0);$('#bag-count').textContent=count;const wrap=$('#cart-items');if(!state.cart.length){wrap.innerHTML='<p class="empty-state">Your bag is waiting for something delicious.</p>';$('#cart-total').textContent='₹0';return;}wrap.innerHTML=state.cart.map(i=>`<div class="cart-line"><img src="${i.image}" alt=""><div><h3>${i.name}</h3><small>${i.pack} · ${money(i.price)}</small><div class="cart-qty"><button data-qty="${i.id}" data-delta="-1" type="button" aria-label="Decrease ${i.name}">−</button><span>${i.qty}</span><button data-qty="${i.id}" data-delta="1" type="button" aria-label="Increase ${i.name}">+</button></div></div><button data-remove="${i.id}" type="button">Remove</button></div>`).join('');$('#cart-total').textContent=money(state.cart.reduce((n,i)=>n+i.price*i.qty,0));}
function toast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
function openCart(){ $('#cart-drawer').classList.add('is-open');$('#cart-drawer').setAttribute('aria-hidden','false');$('#drawer-scrim').hidden=false;$('#cart-close').focus();}
function closeCart(){ $('#cart-drawer').classList.remove('is-open');$('#cart-drawer').setAttribute('aria-hidden','true');$('#drawer-scrim').hidden=true;}
document.addEventListener('click',e=>{const add=e.target.closest('[data-add]');if(add){const p=products.find(x=>x.id===add.dataset.add);const existing=state.cart.find(x=>x.id===p.id);if(existing)existing.qty++;else state.cart.push({...p,qty:1});save();toast(`${p.name} added to your bag`);return;}const qty=e.target.closest('[data-qty]');if(qty){const i=state.cart.find(x=>x.id===qty.dataset.qty);i.qty+=Number(qty.dataset.delta);if(i.qty<1)state.cart=state.cart.filter(x=>x.id!==i.id);save();return;}const remove=e.target.closest('[data-remove]');if(remove){state.cart=state.cart.filter(x=>x.id!==remove.dataset.remove);save();return;}});
$('#cart-button').addEventListener('click',openCart);$('#cart-close').addEventListener('click',closeCart);$('#drawer-scrim').addEventListener('click',closeCart);$('#checkout-button').addEventListener('click',()=>{if(!state.cart.length){toast('Add something delicious first');return;}toast('Checkout is ready for payment configuration');});
$('#menu-button').addEventListener('click',()=>{const n=$('#main-nav');const open=n.classList.toggle('is-open');$('#menu-button').setAttribute('aria-expanded',open)});document.querySelectorAll('#main-nav a').forEach(a=>a.addEventListener('click',()=>$('#main-nav').classList.remove('is-open')));
$('#search-button').addEventListener('click',()=>{const p=$('#search-panel');p.hidden=!p.hidden;if(!p.hidden)$('#search-input').focus()});$('#search-input').addEventListener('input',e=>{const q=e.target.value.toLowerCase().trim();document.querySelectorAll('.product-card').forEach(card=>{card.hidden=!!q&&!card.textContent.toLowerCase().includes(q)})});
function applyLanguage(){const te=state.telugu;const copy={
  '#main-nav a':['అన్ని రుచులు','స్వీట్లు','కారాలు','పచ్చళ్ళు','కానుకలు','మన కథ'],
  '.lang-switch':te?'తెలుగు / EN':'EN / తెలుగు',
  '.hero h1':te?'ఆంధ్ర రుచి,\nఇంకాస్త దగ్గరగా.':'A taste of Andhra,<br><em>a little closer.</em>',
  '.hero .button':'స్నాక్స్ చూడండి →',
  '.favourites h2':'ఇంటి ఇష్టాలు <span class="flower">✾</span>',
  '.favourites .text-link':'అన్నీ చూడండి <span>→</span>',
  '.categories h2':'మన సంప్రదాయ రుచులు',
  '.story-copy h2':te?'ఇంటి రుచి.\nఆంధ్ర సంప్రదాయం.':'The taste of home.<br><em>The tradition of Andhra.</em>',
  '.story-copy .text-link':'మన కథ తెలుసుకోండి <span>→</span>',
  '.festival h2':'పంచుకోవడానికి చేసినవి',
  '.festival .text-link':'గిఫ్ట్ ఆర్డర్ ప్లాన్ చేయండి <span>→</span>',
  '.trust-inner h2':'మంచి ఆహారం అంటే అందులో ఏముందో తెలుసుకోవడం.',
  '.enquiry-copy h2':'మీ వేడుకకు సిద్ధమా?',
  '.faq h2':'మీకు కలిగే కొన్ని ప్రశ్నలు'
};const nav=document.querySelectorAll('#main-nav a');const navEn=['Shop All','Sweets','Savouries','Pickles','Gift Boxes','Our Story'];nav.forEach((el,i)=>el.textContent=te?copy['#main-nav a'][i]:navEn[i]);Object.entries(copy).forEach(([selector,value])=>{if(selector==='#main-nav a')return;const el=document.querySelector(selector);if(el)el.innerHTML=Array.isArray(value)?value.join(' · '):value});}
$('#language-toggle').addEventListener('click',()=>{state.telugu=!state.telugu;document.documentElement.lang=state.telugu?'te':'en';applyLanguage();toast(state.telugu?'తెలుగు ఎంచుకున్నారు':'English selected');});
$('#enquiry-form').addEventListener('submit',e=>{e.preventDefault();if(!e.target.checkValidity()){e.target.reportValidity();return;}$('#form-status').textContent='Thank you — your enquiry is ready to be reviewed. We will be in touch using the details provided.';e.target.reset();});
window.addEventListener('scroll',()=>$('#site-header').classList.toggle('scrolled',scrollY>20),{passive:true});renderProducts();renderCart();
