/* treść widoczna od razu po wejściu — bez ponownego „odsłaniania” po przejściu strony */
(function () {
  var h = window.innerHeight, root = document.documentElement;
  root.classList.add('instant');
  document.querySelectorAll('.rv').forEach(function (el) { if (el.getBoundingClientRect().top < h * 0.94) el.classList.add('in'); });
  document.querySelectorAll('.draw').forEach(function (el) { if (el.getBoundingClientRect().top < h * 0.88) el.classList.add('drawn'); });
  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove('instant'); }); });
})();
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
    try { sessionStorage.setItem('pt', '1'); } catch (er) {}
    if (document.documentElement.classList.contains('vt')) return; // przeglądarka zrobi płynne przejście sama
    e.preventDefault();
    try { sessionStorage.setItem('pt', '1'); } catch (er) {}
    document.body.classList.add('leaving');
    setTimeout(function () { location.href = href; }, 520);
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

/* galeria inwestycji */
(function () {
  var works = [].slice.call(document.querySelectorAll('.works .work'));
  if (!works.length) return;
  var en = document.documentElement.lang === 'en';
  var items = works.map(function (w) {
    var img = w.querySelector('.ph img');
    return { src: img && img.getAttribute('src'), n: (w.querySelector('.cap .mono') || {}).textContent || '',
             t: (w.querySelector('.cap h3') || {}).textContent || '', a: (w.querySelector('.cap .addr') || {}).textContent || '' };
  });
  var lb = document.createElement('div');
  lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<div class="lb-top"><span class="lb-count"></span><button class="lb-close" type="button">' + (en ? 'Close' : 'Zamknij') + ' ✕</button></div>' +
    '<div class="lb-stage"><button class="lb-prev" type="button" aria-label="' + (en ? 'Previous' : 'Poprzednie') + '">←</button><img alt=""><button class="lb-next" type="button" aria-label="' + (en ? 'Next' : 'Następne') + '">→</button></div>' +
    '<div class="lb-cap"><span class="n"></span><span class="t"></span><span class="a"></span></div>';
  document.body.appendChild(lb);
  var im = lb.querySelector('img'), cur = 0, last = null;
  function show(i) {
    cur = (i + items.length) % items.length;
    var it = items[cur];
    im.classList.add('fade');
    setTimeout(function () {
      im.src = it.src; im.alt = it.t;
      lb.querySelector('.n').textContent = it.n;
      lb.querySelector('.t').textContent = it.t;
      lb.querySelector('.a').textContent = it.a;
      lb.querySelector('.lb-count').textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
      im.onload = function () { im.classList.remove('fade'); };
      if (im.complete) im.classList.remove('fade');
    }, lb.classList.contains('open') ? 200 : 0);
  }
  function open(i) {
    last = document.activeElement;
    var src = works[i].querySelector('.ph img'), from = src && src.getBoundingClientRect();
    show(i); lb.classList.add('open'); document.body.classList.add('lb-on'); lb.querySelector('.lb-close').focus();
    if (!from || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    im.classList.remove('fade'); im.src = items[i].src;
    requestAnimationFrame(function () {
      var to = im.getBoundingClientRect(); if (!to.width) return;
      var sx = from.width / to.width, sy = from.height / to.height, s = Math.max(sx, sy);
      im.style.transformOrigin = '0 0';
      im.style.transform = 'translate(' + (from.left - to.left) + 'px,' + (from.top - to.top) + 'px) scale(' + s + ')';
      im.style.clipPath = 'inset(0 ' + Math.max(0, (1 - sx / s) * 100) + '% ' + Math.max(0, (1 - sy / s) * 100) + '% 0)';
      void im.offsetWidth;
      im.classList.add('fly');
      im.style.transition = 'transform .7s cubic-bezier(.2,.75,.15,1), clip-path .7s cubic-bezier(.2,.75,.15,1)';
      im.style.transform = ''; im.style.clipPath = '';
      setTimeout(function () { im.classList.remove('fly'); im.style.transition = ''; im.style.transformOrigin = ''; }, 750);
    });
  }
  function close() { lb.classList.remove('open'); document.body.classList.remove('lb-on'); if (last) last.focus(); }
  works.forEach(function (w, i) {
    var ph = w.querySelector('.ph'); if (!ph) return;
    ph.setAttribute('role', 'button'); ph.setAttribute('tabindex', '0');
    ph.setAttribute('aria-label', (en ? 'Open gallery: ' : 'Otwórz galerię: ') + items[i].t);
    ph.addEventListener('click', function () { open(i); });
    ph.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
  });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(cur - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-stage')) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') show(cur + 1); else if (e.key === 'ArrowLeft') show(cur - 1);
  });
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
  });
})();

/* delikatna paralaksa zdjęć przy przewijaniu */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var imgs = [].slice.call(document.querySelectorAll('.works .work .ph img, .a2-map .rmap-img'));
  if (!imgs.length) return;
  document.documentElement.classList.add('px-on');
  var ticking = false, vh = window.innerHeight;
  function upd() {
    ticking = false;
    imgs.forEach(function (im) {
      var r = im.parentNode.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var p = ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2); // -1..1
      p = Math.max(-1, Math.min(1, p));
      var s = im.classList.contains('rmap-img') ? 1.04 : 1.1;
      im.style.transform = 'translate3d(0,' + (p * -4).toFixed(2) + '%,0) scale(' + s + ')';
    });
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', function () { vh = window.innerHeight; req(); });
  upd();
})();

/* 4. rysowane linie sekcji */
(function () {
  var els = document.querySelectorAll('.draw');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('drawn'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('drawn'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px' });
  els.forEach(function (e) { io.observe(e); });
})();

/* 6. podgląd zdjęcia projektu po najechaniu na punkt mapy */
(function () {
  var map = document.querySelector('.rmap'); if (!map) return;
  var pre = location.pathname.indexOf('/en/') > -1 ? '../' : '';
  var IMG = { '01': 't17', '02': 'n75', '03': 'roosevelta-18', '04': 'wschodnia-19-realizacja', '05': 'lakowa-12', '06': 'pomorska-10', '07': 'lakowa-14', '08': '6-sierpnia-37' };
  var box = document.createElement('div'); box.className = 'rm-prev'; box.innerHTML = '<img alt="">';
  map.appendChild(box); var im = box.querySelector('img');
  map.querySelectorAll('.rm-pt').forEach(function (a) {
    var n = (a.getAttribute('href') || '').split('#w')[1];
    if (!IMG[n]) return;
    var pic = new Image(); pic.src = pre + 'img/' + IMG[n] + '.jpg';
    a.addEventListener('mouseenter', function () {
      im.src = pic.src;
      var mr = map.getBoundingClientRect(), r = a.querySelector('.rm-n').getBoundingClientRect();
      var x = r.left - mr.left + r.width / 2 - 90, y = r.top - mr.top - 135 - 10;
      if (y < 6) y = r.bottom - mr.top + 10;
      x = Math.max(6, Math.min(mr.width - 186, x));
      box.style.left = x + 'px'; box.style.top = y + 'px';
      box.classList.add('on');
    });
    a.addEventListener('mouseleave', function () { box.classList.remove('on'); });
  });
})();

/* 10. magnetyczne dane kontaktowe */
(function () {
  if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els = document.querySelectorAll('.ct-big'); if (!els.length) return;
  window.addEventListener('mousemove', function (e) {
    els.forEach(function (el) {
      var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = e.clientX - cx, dy = e.clientY - cy;
      var near = Math.abs(dx) < r.width / 2 + 60 && Math.abs(dy) < r.height / 2 + 40;
      el.style.transform = near ? 'translate(' + (dx * .12).toFixed(1) + 'px,' + (dy * .3).toFixed(1) + 'px)' : '';
    });
  }, { passive: true });
})();

/* 10. Łódź: godzina i temperatura w stopce */
(function () {
  var t = document.querySelectorAll('.lz-t'), w = document.querySelectorAll('.lz-w');
  if (!t.length) return;
  function tick() {
    var s; try { s = new Intl.DateTimeFormat('pl-PL', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Warsaw' }).format(new Date()); } catch (e) { return; }
    t.forEach(function (el) { el.textContent = s; });
  }
  tick(); setInterval(tick, 20000);
  var cached; try { cached = JSON.parse(sessionStorage.getItem('lzw') || 'null'); } catch (e) {}
  function show(v) { if (v === null || v === undefined || isNaN(v)) return; w.forEach(function (el) { el.textContent = (v > 0 ? '' : '') + v + '°C'; }); }
  if (cached && Date.now() - cached.at < 1800000) { show(cached.t); return; }
  if (!window.fetch) return;
  fetch('/api/weather').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    if (!j || j.t === null) return; show(j.t);
    try { sessionStorage.setItem('lzw', JSON.stringify({ t: j.t, at: Date.now() })); } catch (e) {}
  }).catch(function () {});
})();
