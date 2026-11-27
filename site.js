(function () {
  var hdr = document.querySelector('.hdr');
  var px = document.querySelectorAll('[data-parallax]');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function onScroll() {
    if (hdr) hdr.classList.toggle('solid', (window.scrollY || 0) > 40);
    if (reduce) return;
    px.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      el.style.transform = 'translate3d(0,' + (-r.top * 0.12).toFixed(1) + 'px,0)';
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });
})();
(function () {
  var s = document.querySelectorAll('.pano .slide');
  if (s.length < 2) return;
  var STEP = 6500, i = 0, bar = document.querySelector('.pano-bar i');
  var pano = document.querySelector('.pano');
  if (bar) bar.style.setProperty('--cycle', (STEP * s.length / 1000) + 's');
  function run() { if (!bar) return; bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run'); }
  function go() {
    s[i].classList.remove('on');
    i = (i + 1) % s.length;
    s[i].classList.add('on');
    if (pano) pano.classList.add('started');
    if (i === 0) run();
  }
  requestAnimationFrame(function () { requestAnimationFrame(function () { s[0].classList.add('on'); s[0].classList.remove('first'); }); });
  run();
  setInterval(go, STEP);
})();

(function(){var a=document.querySelector('.about-img');if(!a)return;
if(!('IntersectionObserver' in window)){a.classList.add('in');return;}
var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){a.classList.add('in');o.disconnect();}},{threshold:.15});o.observe(a);})();
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var fine = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  // kursor
  if (fine) {
    var c = document.createElement('div'); c.className = 'cursor'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = '<span>' + (document.documentElement.lang === 'en' ? 'View' : 'Zobacz') + '</span>';
    document.body.appendChild(c); document.documentElement.classList.add('has-cursor');
    var x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('mousemove', function (e) { x = e.clientX; y = e.clientY; c.classList.remove('hide'); }, { passive: true });
    document.addEventListener('mouseleave', function () { c.classList.add('hide'); });
    (function loop() { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; c.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)'; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', function (e) {
      var t = e.target;
      var big = t.closest && t.closest('.work .ph, .pano');
      var lnk = !big && t.closest && t.closest('a, button');
      if (big) { var w = big.closest('.work'); var h = w && w.querySelector('h3'); c.firstChild.textContent = h ? h.textContent : (document.documentElement.lang === 'en' ? 'Projects' : 'Inwestycje'); }
      c.classList.toggle('big', !!big); c.classList.toggle('link', !!lnk);
    });
  }

  // hero: ruch za myszą
  var pano = document.querySelector('.hero-full .pano');

  // przejścia między stronami: delikatne wygaszenie
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^(mailto:|tel:|https?:)/.test(href) || a.target === '_blank' || e.metaKey || e.ctrlKey) return;
    if (href.split('#')[0] === location.pathname.split('/').pop()) return;
    e.preventDefault();
    try { sessionStorage.setItem('pt', '1'); } catch (er) {}
    document.body.classList.add('leaving');
    setTimeout(function () { location.href = href; }, 380);
  });
  addEventListener('pageshow', function (e) { if (e.persisted) document.body.classList.remove('leaving'); });
})();

(function () {
  var hdr = document.querySelector('.hdr'); if (!hdr) return;
  var last = window.scrollY || 0;
  addEventListener('scroll', function () {
    var y = window.scrollY || 0;
    hdr.classList.toggle('stuck', y > 80);
    hdr.classList.toggle('hide', y > last && y > 160);
    last = y;
  }, { passive: true });
})();

/* mapa: podświetlanie punktu i listy */
(function () {
  var svg = document.querySelector('.map-svg'); if (!svg) return;
  var items = document.querySelectorAll('.map-pt, .map-list a');
  function set(n) {
    items.forEach(function (el) { el.classList.toggle('on', el.getAttribute('data-n') === n); });
    svg.classList.toggle('has-on', !!n);
  }
  document.querySelectorAll('.map-pt').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var t = document.getElementById('w' + el.getAttribute('data-n'));
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  items.forEach(function (el) {
    el.addEventListener('mouseenter', function () { set(el.getAttribute('data-n')); });
    el.addEventListener('mouseleave', function () { set(null); });
    el.addEventListener('focus', function () { set(el.getAttribute('data-n')); });
    el.addEventListener('blur', function () { set(null); });
  });
})();
