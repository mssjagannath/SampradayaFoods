(function(){
  const q=s=>document.querySelector(s);const qa=s=>[...document.querySelectorAll(s)];
  q('#menu-button')?.addEventListener('click',()=>{const n=q('#main-nav'),open=n.classList.toggle('is-open');q('#menu-button').setAttribute('aria-expanded',open)});
  qa('#main-nav a').forEach(a=>a.addEventListener('click',()=>q('#main-nav')?.classList.remove('is-open')));
  const desktop=window.matchMedia('(min-width:1051px)');
  q('#search-button')?.addEventListener('click',()=>{if(desktop.matches){q('#search-input-inline')?.focus();return}const p=q('#search-panel');p.hidden=!p.hidden;if(!p.hidden)q('#search-input')?.focus()});
  qa('#search-input,#search-input-inline').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(document.body.hasAttribute('data-menu-search'))return;const v=e.target.value.trim();if(v)location.href='menu.html?search='+encodeURIComponent(v)}}));
  window.addEventListener('scroll',()=>q('#site-header')?.classList.toggle('scrolled',scrollY>20),{passive:true});
  qa('form[data-static-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(!form.checkValidity()){form.reportValidity();return}q('[data-form-status]',form).textContent='Thank you — your enquiry is ready to be reviewed. We will be in touch using the details provided.';form.reset()}));
})();
