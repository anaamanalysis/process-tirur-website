/* PROCESS – shared page script. Each part only runs if its section is on the page. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var wa = function (msg) { return 'https://wa.me/' + ((window.PROCESS && PROCESS.phone) || '919895431044') + '?text=' + encodeURIComponent(msg); };

  /* ---------- Category tiles (home) ---------- */
  var cats = $('#cats');
  if (cats && window.PROCESS) {
    PROCESS.categories.forEach(function (c) {
      var n = c.services.filter(function (s) { return s.available !== false; }).length;
      var a = document.createElement('a');
      a.className = 'cat rise'; a.href = 'category.html?c=' + c.id;
      a.innerHTML = '<img loading="lazy" alt=""><div class="cat__glass"><div><h3></h3><span class="cat__count"></span></div><span class="cat__go" aria-hidden="true">→</span></div>';
      a.querySelector('img').src = c.image + '-sm.jpg';
      a.querySelector('h3').textContent = c.name;
      a.querySelector('.cat__count').textContent = n + ' services';
      cats.appendChild(a);
    });
  }

  /* ---------- Phone menu ---------- */
  var menuBtn = $('.menu-btn'), menu = $('#menu');
  if (menuBtn && menu) {
    var menuCats = $('#menuCats');
    if (menuCats && window.PROCESS) PROCESS.categories.forEach(function (c) {
      var a = document.createElement('a'); a.href = 'category.html?c=' + c.id; a.textContent = c.name; menuCats.appendChild(a);
    });
    var setMenu = function (open) {
      document.body.classList.toggle('menu-open', open);
      menuBtn.setAttribute('aria-expanded', open);
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.setAttribute('aria-hidden', !open);
    };
    menuBtn.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  /* ---------- Reveal on scroll ---------- */
  var rises = $$('.rise');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rises.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
  } else rises.forEach(function (el) { el.classList.add('is-in'); });

  /* ---------- Scroll-driven motion ---------- */
  var nav = $('.top');
  var objs = $$('.obj');
  var words = $$('.words li');
  var reveal = $('.machines .reveal');
  var bandA = $('.band--a .band__track'), bandB = $('.band--b .band__track');
  var mx = 0, my = 0;
  var vh = window.innerHeight;

  function frame() {
    ticking = false;
    var y = window.scrollY;

    // nav: dark glass over dark sections, light glass over light ones
    if (nav) {
      var under = document.elementsFromPoint(window.innerWidth / 2, 70).filter(function (el) { return !nav.contains(el); })[0];
      var dark = under && under.closest('.hero, .dark, .cat-hero, footer, .online__panel');
      nav.classList.toggle('is-light', !dark);
    }
    if (reduce) return;

    // floating objects drift and turn as their section scrolls past
    objs.forEach(function (o) {
      var box = o.parentNode.getBoundingClientRect();
      if (box.bottom < -200 || box.top > vh + 200) return;
      // top-of-page objects start in place and move as you scroll down;
      // others move across their section as it passes through the screen
      var c = o.closest('.hero, .cat-hero') ? Math.min(1, y / vh)
        : (((vh - box.top) / (vh + box.height)) - 0.5) * 2;
      var ty = (parseFloat(o.dataset.y) || 0) * c;
      var r = (parseFloat(o.dataset.r) || 0) * c + (parseFloat(o.dataset.rot) || 0);
      var d = parseFloat(o.dataset.depth) || 0;
      o.style.transform = 'translate3d(' + (mx * d) + 'px,' + (ty + my * d) + 'px,0) rotate(' + r + 'deg)';
    });

    // tilted bands slide in opposite directions
    if (bandA) bandA.style.transform = 'translate3d(' + (-y * 0.35 % 2000) + 'px,0,0)';
    if (bandB) bandB.style.transform = 'translate3d(' + (-1000 + y * 0.3 % 1000) + 'px,0,0)';

    // big word list: light up the word in the middle of the screen
    if (words.length) {
      var mid = vh * 0.5, best = null, bestD = 1e9;
      words.forEach(function (w) {
        var r = w.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestD) { bestD = d; best = w; }
      });
      words.forEach(function (w) { w.classList.toggle('is-on', w === best && bestD < vh * 0.45); });
    }

    // machine photo opens up as it comes into view
    if (reveal) {
      var rr = reveal.getBoundingClientRect();
      var e = Math.min(1, Math.max(0, (vh - rr.top) / (vh * 0.85)));
      reveal.style.setProperty('--inset', (8 * (1 - e)).toFixed(2) + '%');
      reveal.style.setProperty('--zoom', (1.18 - 0.18 * e).toFixed(3));
    }
  }
  var ticking = false;
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', function () { vh = window.innerHeight; req(); });
  if (window.matchMedia('(hover: hover)').matches && !reduce) {
    window.addEventListener('mousemove', function (e) {
      mx = (e.clientX / window.innerWidth - 0.5) * 30;
      my = (e.clientY / window.innerHeight - 0.5) * 30;
      req();
    }, { passive: true });
  }
  req();

  /* ---------- Gallery viewer ---------- */
  var shots = $$('.shot'), box = $('#lightbox');
  if (shots.length && box) {
    var big = $('img', box), cap = $('p', box), i = 0;
    var show = function () {
      var img = $('img', shots[i]);
      big.src = img.src.replace('-sm.jpg', '.jpg'); big.alt = img.alt; cap.textContent = img.alt;
      box.classList.add('is-open');
    };
    var step = function (d) { i = (i + d + shots.length) % shots.length; show(); };
    var close = function () { box.classList.remove('is-open'); };
    shots.forEach(function (s, n) { s.addEventListener('click', function () { i = n; show(); }); });
    $('.lb-close', box).onclick = close;
    $('.lb-prev', box).onclick = function () { step(-1); };
    $('.lb-next', box).onclick = function () { step(1); };
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  /* ---------- Review rows ---------- */
  var rowA = $('#rowA');
  if (rowA && window.REVIEWS) {
    var colors = ['#1aa35a', '#e3262f', '#29a8e0', '#151a33'];
    var card = function (r, k) {
      var el = document.createElement('article');
      el.className = 'rv' + (r.big ? ' rv--big' : '');
      el.innerHTML = '<div class="rv__stars" aria-label="' + r.stars + ' out of 5 stars">' + '★'.repeat(r.stars) + '<i>' + '★'.repeat(5 - r.stars) + '</i></div>';
      var q = document.createElement('q'); q.textContent = r.text; el.appendChild(q);
      var who = document.createElement('div'); who.className = 'rv__who';
      var av = document.createElement('span'); av.className = 'rv__av'; av.style.background = colors[k % colors.length];
      av.textContent = r.name === 'Google reviewer' ? 'G' : r.name.charAt(0).toUpperCase();
      var nm = document.createElement('span'); nm.textContent = r.name;
      var sub = document.createElement('small'); sub.textContent = (r.guide ? 'Local Guide · ' : '') + 'Google review';
      nm.appendChild(sub); who.appendChild(av); who.appendChild(nm); el.appendChild(who);
      return el;
    };
    [['rowA', REVIEWS.slice(0, 10)], ['rowB', REVIEWS.slice(10)]].forEach(function (p, ri) {
      var row = document.getElementById(p[0]), track = $('.track', row);
      for (var copy = 0; copy < 2; copy++) p[1].forEach(function (r, k) {
        var c = card(r, k + ri);
        if (copy) c.setAttribute('aria-hidden', 'true');
        track.appendChild(c);
      });
      requestAnimationFrame(function () { track.style.setProperty('--speed', (track.scrollWidth / 2 / 40) + 's'); });
      row.addEventListener('click', function () {
        row.classList.toggle('is-paused');
        $('#marqueeHint').textContent = $('.row.is-paused') ? 'Paused · tap again to play' : 'Tap a row to pause';
      });
    });
  }

  /* ---------- Changing review card in the hero ---------- */
  var rot = $('#reviews.rot'), stage = $('#rotStage');
  if (rot && stage && window.REVIEWS && REVIEWS.length) {
    var items = REVIEWS.map(function (r) {
      var el = document.createElement('div'); el.className = 'rot__item';
      var top = document.createElement('div'); top.className = 'rot__top';
      top.innerHTML = '<span class="rv__stars" aria-label="' + r.stars + ' out of 5 stars">' + '★'.repeat(r.stars) + '<i>' + '★'.repeat(5 - r.stars) + '</i></span>';
      var nm = document.createElement('span'); nm.textContent = r.name;
      var sub = document.createElement('small'); sub.textContent = 'Google review';
      top.appendChild(nm); top.appendChild(sub);
      var q = document.createElement('q'); q.textContent = r.text;
      el.appendChild(top); el.appendChild(q); stage.appendChild(el);
      return el;
    });
    var bar = $('#rotBar'), cur = 0, elapsed = 0, last = null, paused = false;
    var D = 5000;   // ms each review stays on screen
    items[0].classList.add('is-on');
    var tick = function (t) {
      if (last !== null && !paused) elapsed += t - last;
      last = t;
      if (elapsed >= D) {
        items[cur].classList.remove('is-on');
        cur = (cur + 1) % items.length;
        items[cur].classList.add('is-on');
        elapsed = 0;
      }
      bar.style.width = (elapsed / D * 100) + '%';
      requestAnimationFrame(tick);
    };
    if (!reduce) requestAnimationFrame(tick);
    rot.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;        // the Google link still works
      paused = !paused; rot.classList.toggle('is-paused', paused);
    });
    document.addEventListener('visibilitychange', function () { last = null; });
  }

  /* ---------- Open now / closed (shop time in India) ---------- */
  var status = $('#openStatus');
  if (status) {
    var hours = { 0: [9 * 60, 22 * 60] };
    for (var d = 1; d <= 6; d++) hours[d] = [8 * 60 + 30, 22 * 60 + 30];
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    var get = function (t) { return parts.filter(function (p) { return p.type === t; })[0].value; };
    var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    var mins = parseInt(get('hour'), 10) % 24 * 60 + parseInt(get('minute'), 10);
    var fmt = function (m) { var h = Math.floor(m / 60); return ((h + 11) % 12 + 1) + ':' + String(m % 60).padStart(2, '0') + (h < 12 ? ' AM' : ' PM'); };
    var open = mins >= hours[day][0] && mins < hours[day][1];
    var label = open ? 'Open now · until ' + fmt(hours[day][1])
      : 'Closed · opens ' + fmt(mins < hours[day][0] ? hours[day][0] : hours[(day + 1) % 7][0]) + (mins < hours[day][0] ? '' : ' tomorrow');
    status.classList.add(open ? 'is-open' : 'is-closed');
    $('#openText').textContent = label;
    var chip = $('#heroStatus');
    if (chip) { chip.classList.add(open ? 'is-open' : 'is-closed'); chip.textContent = label; }
    $$('.visit__hours tr').forEach(function (row) {
      if (row.dataset.days.split(',').indexOf(String(day)) > -1) row.classList.add('is-today');
    });
  }

  /* ---------- Pause the video when it's off screen ---------- */
  var vid = $('.online__panel video');
  if (vid && 'IntersectionObserver' in window) {
    if (reduce) vid.removeAttribute('autoplay');
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && !reduce) vid.play().catch(function () {}); else vid.pause(); });
    }).observe(vid);
  }
})();
