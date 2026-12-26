(()=>{'use strict';const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];const nav=$('header'),menu=$('#menu'),mobile=$('#mobile-menu');mobile?.addEventListener('click',()=>{let open=menu.classList.toggle('open');mobile.setAttribute('aria-expanded',String(open));mobile.textContent=open?'×':'☰'});$$('.menu a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');mobile?.setAttribute('aria-expanded','false');if(mobile)mobile.textContent='☰'}));const onScroll=()=>nav.classList.toggle('scrolled',window.scrollY>30);onScroll();window.addEventListener('scroll',onScroll,{passive:true});const observer='IntersectionObserver' in window?new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:.07,rootMargin:'0px 0px -25px 0px'}):null;$$('.reveal').forEach(el=>observer?observer.observe(el):el.classList.add('visible'));$$('.filter').forEach(btn=>btn.addEventListener('click',()=>{$$('.filter').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn))});let cat=btn.dataset.category;$$('.project-card').forEach(card=>{card.hidden=cat!=='الكل'&&card.dataset.category!==cat})}));const modal=$('#detail-modal'),modalImage=$('#modal-image'),modalTitle=$('#modal-title'),modalCategory=$('#modal-category'),modalDesc=$('#modal-desc'),modalLink=$('#modal-link');let previousFocus=null;function close(){if(!modal?.classList.contains('open'))return;modal.classList.remove('open');document.body.style.overflow='';previousFocus?.focus()}$$('.card-open').forEach(btn=>btn.addEventListener('click',()=>{const card=btn.closest('.project-card');previousFocus=document.activeElement;modalTitle.textContent=$('h3',card).textContent;modalCategory.textContent=$('.card-category',card).textContent;modalDesc.textContent=$('p',card).textContent;modalImage.src=card.dataset.image;modalImage.alt=modalTitle.textContent;modalLink.href='https://wa.me/'+document.body.dataset.whatsapp+'?text='+encodeURIComponent((document.documentElement.lang==='ar'?'أود الاستفسار عن تصميم مشابه لقسم ':'I would like a similar website design for ')+modalTitle.textContent);modal.classList.add('open');document.body.style.overflow='hidden';$('.modal-close')?.focus()}));$('.modal-close')?.addEventListener('click',close);modal?.addEventListener('click',e=>{if(e.target===modal)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Tab'&&modal?.classList.contains('open')){let els=$$('a,button,[tabindex]:not([tabindex="-1"])',modal).filter(x=>!x.disabled);if(!els.length)return;let first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){last.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===last){first.focus();e.preventDefault()}}});const lang=$('#language-toggle');const contacts = $$('a[href^="https://wa.me/"]:not(#modal-link)');
contacts.forEach(a => a.dataset.original = a.href);
function refresh(){
  const ar = document.documentElement.lang === 'ar';
  const setLabel = (selector, arabic, english) => $(selector).setAttribute('aria-label', ar ? arabic : english);
  setLabel('#mobile-menu','القائمة','Menu');
  setLabel('#menu','التنقل الرئيسي','Main navigation');
  setLabel('.filters','تصفية المحتوى','Filter items');
  setLabel('.modal-close','إغلاق','Close');
  setLabel('.floating-contact','تواصل مع المطور عبر واتساب','Contact developer on WhatsApp');
  setLabel('#language-toggle','Switch to English','التبديل إلى العربية');
  $$('.project-card').forEach(card => {
    const title = $('h3',card).textContent;
    $('img',card).alt = title;
    $('button',card).setAttribute('aria-label', (ar?'اكتشف التفاصيل، ':'Explore details, ')+title);
  });
  contacts.forEach(a => a.href = ar ? a.dataset.original : a.dataset.original.split('?')[0]+'?text='+encodeURIComponent('I am interested in a website like '+$('.brand').getAttribute('aria-label')));
}
refresh();
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && menu.classList.contains('open')){
    mobile.click();
    mobile.focus();
  }
});
document.addEventListener('click', e => {
  if(menu.classList.contains('open') && !nav.contains(e.target)) mobile.click();
});

lang?.addEventListener('click',()=>{let current=document.documentElement.lang;const next=current==='ar'?'en':'ar';document.documentElement.lang=next;document.documentElement.dir=next==='ar'?'rtl':'ltr';lang.textContent=next==='ar'?'EN':'عربي';$$('[data-ar][data-en]').forEach(el=>{el.textContent=el.dataset[next]});$$('[data-ar-placeholder][data-en-placeholder]').forEach(el=>{el.placeholder=el.dataset[next+'Placeholder']});refresh()});})();