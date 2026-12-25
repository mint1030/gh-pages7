document.addEventListener('DOMContentLoaded',()=>{
 const lightbox=document.querySelector('.lightbox');
 document.querySelectorAll('.work-image').forEach(button=>button.addEventListener('click',()=>{
   if(!lightbox)return;const img=lightbox.querySelector('img');img.src=button.dataset.full;img.alt=button.querySelector('img').alt;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
 }));
 const close=()=>{if(!lightbox)return;lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';};
 document.querySelector('.lightbox-close')?.addEventListener('click',close);
 lightbox?.addEventListener('click',e=>{if(e.target===lightbox)close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 // Cards remain usable by keyboard; animation is driven by CSS hover/focus.
 document.querySelectorAll('.ride-card').forEach(card=>{card.addEventListener('focus',()=>card.classList.add('is-focused'));card.addEventListener('blur',()=>card.classList.remove('is-focused'));});
});