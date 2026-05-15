const $ = (sel, root=document)=>root.querySelector(sel);
const $$ = (sel, root=document)=>Array.from(root.querySelectorAll(sel));

function setupNav(){
  const btn = $('.nav-toggle');
  const nav = $('#nav');
  if(!btn || !nav) return;

  btn.addEventListener('click', ()=>{
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
  });

  // close on link click
  $$('#nav a').forEach(a=>a.addEventListener('click', ()=>{
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded','false');
  }));
}

function setupStickyYear(){
  const y = $('#year');
  if(y) y.textContent = String(new Date().getFullYear());
}

function setupForms(){
  const formIds = ['bookingForm','contactForm'];
  formIds.forEach(id => {
    const form = document.getElementById(id);
    if(!form) return;

    form.addEventListener('submit', (e)=>{
      e.preventDefault();

      // Basic validation is handled by HTML required attributes.
      const note = document.getElementById(id === 'bookingForm' ? 'formNote' : 'contactNote');
      if(note){
        note.textContent = 'Thanks! Your request has been captured (demo).';
      }
      form.reset();
    });
  });
}

function setupSmoothScroll(){
  document.addEventListener('click', (e)=>{
    const a = e.target.closest('a[href^="#"]');
    if(!a) return;
    const id = a.getAttribute('href');
    if(!id || id === '#') return;
    const el = document.querySelector(id);
    if(!el) return;
    e.preventDefault();
    el.scrollIntoView({behavior:'smooth', block:'start'});
  });
}

setupNav();
setupStickyYear();
setupForms();
setupSmoothScroll();

