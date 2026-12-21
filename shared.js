(function(){
  const q=(s,r)=>(r||document).querySelector(s);const qa=s=>[...document.querySelectorAll(s)];
  q('#menu-button')?.addEventListener('click',()=>{const n=q('#main-nav'),open=n.classList.toggle('is-open');q('#menu-button').setAttribute('aria-expanded',open)});
  qa('#main-nav a').forEach(a=>a.addEventListener('click',()=>q('#main-nav')?.classList.remove('is-open')));
  window.addEventListener('scroll',()=>q('#site-header')?.classList.toggle('scrolled',scrollY>20),{passive:true});
  qa('form[data-static-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(!form.checkValidity()){form.reportValidity();return}q('[data-form-status]',form).textContent='Thank you \u2014 your enquiry is ready to be reviewed. We will be in touch using the details provided.';form.reset()}));

  /* ---------- Search: suggestions while typing; Enter opens the results page ---------- */
  const desktop=window.matchMedia('(min-width:1051px)');
  const norm=s=>(s||'').toLowerCase().replace(/[^a-z0-9\u0c00-\u0c7f]+/g,' ').replace(/\s+/g,' ').trim();
  const squash=s=>norm(s).replace(/(.)\1+/g,'$1').replace(/ /g,'');   /* "kajjikayalu" and "kajikayalu" match */
  const showPrices=!!(window.SAMPRADAYA_PUBLIC||{}).showPrices;
  const money=n=>'\u20b9'+n.toLocaleString('en-IN');
  function find(raw){
    const text=norm(raw);if(!text)return[];
    const toks=text.split(' '),sq=squash(raw);
    const scored=[];
    Object.values(window.SAMPRADAYA_PRODUCTS||{}).forEach((p,i)=>{
      const hay=norm(p.name+' '+p.te+' '+p.id.replace(/-/g,' '));
      let s=0;
      if(toks.every(t=>hay.includes(t)))s=hay.startsWith(text)?4:(hay.split(' ').some(w=>w.startsWith(toks[0]))?3:2);
      else if(sq.length>=3&&squash(p.name+' '+p.te).includes(sq))s=2;
      else{const cat=norm(p.category);if(toks.every(t=>t.length>=4&&cat.startsWith(t.slice(0,5))))s=1}
      if(s)scored.push([s,i,p]);
    });
    return scored.sort((a,b)=>b[0]-a[0]||a[1]-b[1]).map(x=>x[2]);
  }
  window.SampradayaSearch={find,norm};
  let loading=null;
  function ensureCatalogue(cb){
    if(window.SAMPRADAYA_PRODUCTS)return cb();
    if(!loading){loading=[];const s=document.createElement('script');s.src='catalogue.js';s.onload=()=>{loading.splice(0).forEach(f=>f())};document.head.appendChild(s)}
    loading.push(cb);
  }
  function attach(input,host){
    if(!input||!host)return;
    const box=document.createElement('div');box.className='search-suggest';box.id=input.id+'-list';box.setAttribute('role','listbox');box.hidden=true;host.appendChild(box);
    input.setAttribute('role','combobox');input.setAttribute('aria-autocomplete','list');input.setAttribute('aria-controls',box.id);input.setAttribute('aria-expanded','false');
    let active=-1;
    const links=()=>[...box.querySelectorAll('.suggest-item')];
    const close=()=>{box.hidden=true;active=-1;input.setAttribute('aria-expanded','false')};
    const mark=n=>{const l=links();l.forEach((a,i)=>a.classList.toggle('is-active',i===n));active=n};
    function render(){
      const raw=input.value;if(!raw.trim()){close();return}
      const found=find(raw),top=found.slice(0,6);
      box.innerHTML=top.length
        ?top.map(p=>'<a class="suggest-item" role="option" href="'+p.id+'.html"><span class="s-name">'+p.name+'</span><span class="s-meta">'+p.category+(showPrices&&window.SampradayaPrice.has(p)?' \u00b7 '+money(p.price)+' / '+window.SampradayaPrice.unit(p):'')+'</span></a>').join('')+(found.length>top.length?'<a class="suggest-all" href="search.html?q='+encodeURIComponent(raw.trim())+'">See all '+found.length+' results \u2192</a>':'')
        :'<p class="suggest-none">No matching items. Press Enter and we\u2019ll help you.</p>';
      box.hidden=false;active=-1;input.setAttribute('aria-expanded','true');
    }
    input.addEventListener('input',()=>ensureCatalogue(render));
    input.addEventListener('focus',()=>{if(input.value.trim())ensureCatalogue(render)});
    input.addEventListener('keydown',e=>{
      const l=links();
      if(e.key==='ArrowDown'&&l.length){e.preventDefault();mark((active+1)%l.length)}
      else if(e.key==='ArrowUp'&&l.length){e.preventDefault();mark((active-1+l.length)%l.length)}
      else if(e.key==='Escape'){close()}
      else if(e.key==='Enter'){e.preventDefault();if(active>=0&&l[active]){location.href=l[active].getAttribute('href');return}const v=input.value.trim();if(v)location.href='search.html?q='+encodeURIComponent(v)}
    });
    box.addEventListener('mousedown',e=>e.preventDefault());
    document.addEventListener('click',e=>{if(!host.contains(e.target))close()});
  }
  attach(q('#search-input-inline'),q('.header-search'));
  attach(q('#search-input'),q('#search-panel'));
  q('#search-button')?.addEventListener('click',()=>{if(desktop.matches){q('#search-input-inline')?.focus();return}const p=q('#search-panel');p.hidden=!p.hidden;if(!p.hidden)q('#search-input')?.focus()});
})();
