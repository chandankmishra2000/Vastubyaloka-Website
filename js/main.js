// // Shared header/footer for inner pages (index.html keeps its own)
// const NAV = [['home','index.html','Home'],['about','about.html','About'],['services','services.html','Services'],
//   ['numerology','numerology-complete.html','Numerology'],['vastu','vastu.html','Vastu'],
//   ['testimonials','testimonials.html','Testimonials'],['contact','contact.html','Contact']];
// const hdr = document.getElementById('site-header');
// if (hdr) {
//   const page = document.body.dataset.page;
//   hdr.outerHTML = `<header><div class="container nav">
//     <a href="index.html" class="logo">Vastu<span>byaloka</span></a>
//     <button class="burger" aria-label="Menu">☰</button>
//     <nav><ul>${NAV.map(n => `<li><a href="${n[1]}" class="${n[0]===page?'active':''}">${n[2]}</a></li>`).join('')}</ul></nav>
//   </div></header>`;
// }
// const ftr = document.getElementById('site-footer');
// if (ftr) {
//   ftr.outerHTML = `<footer>
//     <div class="socials">
//       <a href="https://www.instagram.com/vastubyaloka" target="_blank" rel="noopener" aria-label="Instagram">
//         <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
//       </a>
//       <a href="https://www.facebook.com/vastubyaloka" target="_blank" rel="noopener" aria-label="Facebook">
//         <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
//       </a>
//     </div>
//     <p>© 2026 Vastubyaloka · Begumpet, Hyderabad · Website by Siddharth Web World</p>
//   </footer>
//   <a class="wa" href="https://wa.me/918488072694" target="_blank" rel="noopener">💬 WhatsApp</a>`;
// }

// // Splash: show once per browser session
// const splash = document.getElementById('splash');
// if (splash) {
//   if (sessionStorage.getItem('splashSeen')) splash.remove();
//   else setTimeout(() => {
//     splash.classList.add('hide');
//     sessionStorage.setItem('splashSeen', '1');
//     setTimeout(() => splash.remove(), 800);
//   }, 2400);
// }
// // Mobile menu
// const burger = document.querySelector('.burger'), nav = document.querySelector('nav');
// burger?.addEventListener('click', () => nav.classList.toggle('open'));
// nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
// // Scroll reveal
// const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('show')), {threshold:.15});
// document.querySelectorAll('.reveal').forEach(el => io.observe(el));
// // Enquiry form -> opens WhatsApp with the details filled in
// document.getElementById('enquiryForm')?.addEventListener('submit', e => {
//   e.preventDefault();
//   const f = new FormData(e.target);
//   const msg = `Hello Vastubyaloka, I'm ${f.get('name')} (${f.get('phone')}). Service: ${f.get('service')}. ${f.get('message')}`;
//   window.open('https://wa.me/919951522575?text=' + encodeURIComponent(msg), '_blank');
// });
// ===== Splash: show once per browser session =====
const splash = document.getElementById('splash');
if (splash) {
  let seen = false;
  try { seen = sessionStorage.getItem('splashSeen'); } catch (e) {}
  if (seen) {
    splash.remove();
  } else {
    setTimeout(() => {
      splash.classList.add('hide');
      try { sessionStorage.setItem('splashSeen', '1'); } catch (e) {}
      setTimeout(() => splash.remove(), 800);
    }, 2400);
  }
}

// ===== Mobile menu =====
const burger = document.querySelector('.burger');
const nav = document.querySelector('nav');
burger?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => nav.classList.remove('open'))
);

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('show');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('show'));
}

// ===== Enquiry form -> opens WhatsApp with the details filled in =====
document.getElementById('enquiryForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Hello Vastubyaloka, I'm ${f.get('name')} (${f.get('phone')}). Service: ${f.get('service')}. ${f.get('message') || ''}`;
  window.open('https://wa.me/919951522575?text=' + encodeURIComponent(msg), '_blank');
});

// ===== Catalogue: cards with multiple images =====
// Add more <img> tags inside a card's .pimg and this turns it into a slider (arrows, dots, swipe).
document.querySelectorAll('.pimg').forEach(box => {
  if (box.querySelectorAll('img').length < 2) return;
  let i = 0, built = false, prev, next, dots, count, x0 = null;
  const imgs = () => Array.from(box.querySelectorAll('img'));
  const mk = (tag, cls, html) => { const n = document.createElement(tag); n.className = cls; if (html) n.innerHTML = html; return n; };

  function build() {
    prev = mk('button', 'gbtn prev', '&#8249;'); prev.type = 'button'; prev.setAttribute('aria-label', 'Previous image');
    next = mk('button', 'gbtn next', '&#8250;'); next.type = 'button'; next.setAttribute('aria-label', 'Next image');
    dots = mk('div', 'gdots'); count = mk('span', 'gcount');
    prev.addEventListener('click', () => go(i - 1));
    next.addEventListener('click', () => go(i + 1));
    box.append(prev, next, dots, count);
    box.addEventListener('keydown', ev => {
      if (ev.key === 'ArrowLeft') go(i - 1);
      if (ev.key === 'ArrowRight') go(i + 1);
    });
    box.addEventListener('touchstart', ev => { x0 = ev.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', ev => {
      if (x0 === null) return;
      const dx = ev.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
    });
    built = true;
  }
  function teardown() {
    [prev, next, dots, count].forEach(n => n && n.remove());
    built = false; box.classList.remove('has-gallery');
    imgs().forEach(im => im.classList.remove('is-active'));
  }
  function go(n) { const len = imgs().length; i = (n + len) % len; sync(); }
  function sync() {
    const list = imgs();
    if (list.length < 2) { if (built) teardown(); return; }   // a missing photo was removed
    if (!built) build();
    box.classList.add('has-gallery');
    i = Math.min(i, list.length - 1);
    list.forEach((im, k) => im.classList.toggle('is-active', k === i));
    dots.innerHTML = '';
    list.forEach((im, k) => {
      const d = mk('button', k === i ? 'on' : ''); d.type = 'button'; d.setAttribute('aria-label', 'Show image ' + (k + 1));
      d.addEventListener('click', () => go(k)); dots.appendChild(d);
    });
    count.textContent = (i + 1) + ' / ' + list.length;
  }
  box.addEventListener('error', () => setTimeout(sync, 0), true);   // images that fail to load get removed by onerror
  sync();
});
