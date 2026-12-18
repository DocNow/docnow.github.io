'use strict';
// Local-only controls. No URL-derived selectors, network requests or HTML insertion.
(() => {
  const nav = document.querySelector('.navbar');
  const menu = document.getElementById('bs-example-navbar-collapse-1');
  const toggle = document.querySelector('.navbar-toggle');
  function setMenu(open) {
    if (!menu || !toggle) return;
    menu.classList.toggle('in', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  if (toggle && menu) {
    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('in')));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  }
  const carousel = document.getElementById('carousel');
  if (carousel) {
    const slides = [...carousel.querySelectorAll('.carousel-inner > .item')];
    let index = Math.max(0, slides.findIndex(s => s.classList.contains('active')));
    function show(step) {
      if (!slides.length) return;
      index = (index + step + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === index));
    }
    carousel.querySelectorAll('[data-slide]').forEach(a => a.addEventListener('click', e => {
      e.preventDefault(); show(a.dataset.slide === 'prev' ? -1 : 1);
    }));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!reduced.matches) window.setInterval(() => {
      if (!document.hidden && !carousel.matches(':hover') && !carousel.contains(document.activeElement)) show(1);
    }, 5000);
    const updateNav = () => { if (nav) nav.classList.toggle('home-scrolled', window.scrollY > 100); };
    window.addEventListener('scroll', updateNav, {passive:true}); updateNav();
  }
  const zine = [...document.querySelectorAll('#zine .mySlides')];
  if (zine.length) {
    let current = 0;
    function render() {zine.forEach((s,i) => {s.hidden = i !== current;});}
    document.querySelectorAll('[data-zine-step]').forEach(b => b.addEventListener('click', () => {
      current = (current + (b.dataset.zineStep === '-1' ? -1 : 1) + zine.length) % zine.length; render();
    }));
    render();
  }
})();
