(function(){
  const q=s=>document.querySelector(s);const qa=s=>[...document.querySelectorAll(s)];
  q('#menu-button')?.addEventListener('click',()=>{const n=q('#main-nav'),open=n.classList.toggle('is-open');q('#menu-button').setAttribute('aria-expanded',open)});
  qa('#main-nav a').forEach(a=>a.addEventListener('click',()=>q('#main-nav')?.classList.remove('is-open')));
  q('#search-button')?.addEventListener('click',()=>{const p=q('#search-panel');p.hidden=!p.hidden;if(!p.hidden)q('#search-input')?.focus()});
  q('#search-input')?.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.value.trim())location.href='index.html?search='+encodeURIComponent(e.target.value.trim())});
  q('#language-toggle')?.addEventListener('click',()=>{const next=document.documentElement.lang!=='te';document.documentElement.lang=next?'te':'en';localStorage.setItem('sampradaya-language',next?'te':'en');q('#language-toggle').innerHTML=next?'తెలుగు <span>/</span> EN':'EN <span>/</span> <b>తెలుగు</b>';q('#language-status')?.replaceChildren(document.createTextNode(next?'తెలుగు ఎంచుకున్నారు':'English selected'))});
  if(localStorage.getItem('sampradaya-language')==='te')document.documentElement.lang='te';
  window.addEventListener('scroll',()=>q('#site-header')?.classList.toggle('scrolled',scrollY>20),{passive:true});
  qa('form[data-static-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(!form.checkValidity()){form.reportValidity();return}q('[data-form-status]',form).textContent='Thank you — your enquiry is ready to be reviewed. We will be in touch using the details provided.';form.reset()}));
})();
