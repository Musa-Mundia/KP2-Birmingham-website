/* ==========================================================================
   Crossover 2027 — motion layer.  Loaded AFTER app.js and never changes it.
   It reuses app.js globals: $, CONFIG, now(), pad(), toast(), confetti(),
   copyText(), reduceMotion.

   1 scroll reveals · 2 hero title letters · 3 stars + fireworks canvas
   4 polaroid parallax · 5 mini countdown + dock + progress bar
   6 run-of-show line · 7 card tilt · 8 map tabs + postcode copy
   9 scripture words · 10 button sparkles
   ========================================================================== */
(function(){
  'use strict';
  var all = function(s, r){ return [].slice.call((r || document).querySelectorAll(s)); };
  var home = $('home');
  var homeShown = function(){ return !home.classList.contains('hidden'); };

  /* 1 ── Scroll reveals: [data-r] gets .in the first time it is seen.
          style="--d:2" delays it by two beats so groups arrive one by one. */
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (!en.isIntersecting) return;
        var el = en.target, d = Number(getComputedStyle(el).getPropertyValue('--d')) || 0;
        setTimeout(function(){ el.classList.add('in'); }, d * 90);
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    all('[data-r]').forEach(function(el){ io.observe(el); });
  } else all('[data-r]').forEach(function(el){ el.classList.add('in'); });

  /* 2 ── Hero title: every letter springs in on its own (and wiggles on hover) */
  all('.x-title .w').forEach(function(w, wi){
    var text = w.textContent;
    w.setAttribute('aria-hidden', 'true');
    w.innerHTML = text.split('').map(function(c, i){ return '<span class="l" style="--i:' + (wi * 8 + i) + '">' + c + '</span>'; }).join('');
  });

  /* twinkling stars for the gate and the hero */
  all('.stars').forEach(function(box){
    for (var i = 0; i < 46; i++) {
      var s = document.createElement('i');
      s.style.cssText = 'left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 78).toFixed(1) + '%;--s:' + (1.5 + Math.random() * 3).toFixed(1) +
        'px;--t:' + (2 + Math.random() * 3).toFixed(1) + 's;--dl:-' + (Math.random() * 5).toFixed(1) + 's';
      box.appendChild(s);
    }
  });

  /* 3 ── Fireworks behind the hero. Only runs while the hero is on screen. */
  (function(){
    var cv = $('sky');
    if (!cv || reduceMotion) return;
    var ctx = cv.getContext('2d'), W = 0, H = 0, bits = [], rockets = [], seen = false, raf = 0, last = 0;
    var COLS = ['#FFC93C', '#FF3E8A', '#3A5BFF', '#2EC4A0', '#FFFFFF'];
    function size(){
      var dpr = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function launch(){
      var x = W * (0.12 + Math.random() * 0.76);
      rockets.push({ x: x, y: H * 0.95, ty: H * (0.12 + Math.random() * 0.4), c: COLS[Math.floor(Math.random() * COLS.length)] });
    }
    function burst(r){
      var n = 46 + Math.floor(Math.random() * 30), ring = Math.random() < 0.35;
      for (var i = 0; i < n; i++) {
        var a = Math.PI * 2 * i / n, sp = ring ? 4.2 : 1.5 + Math.random() * 4.2;
        bits.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c: Math.random() < 0.25 ? '#FFFFFF' : r.c });
      }
    }
    function frame(t){
      raf = 0;
      if (!seen || document.hidden || !homeShown()) return;
      ctx.globalCompositeOperation = 'destination-out';      // fade the last frame: leaves glowing trails
      ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      if (t - last > 1500 + Math.random() * 900) { last = t; launch(); if (Math.random() < 0.35) launch(); }
      rockets = rockets.filter(function(r){
        r.y -= 9;
        ctx.fillStyle = r.c; ctx.beginPath(); ctx.arc(r.x, r.y, 2.2, 0, 7); ctx.fill();
        if (r.y <= r.ty) { burst(r); return false; }
        return true;
      });
      bits = bits.filter(function(p){
        p.vx *= 0.975; p.vy = p.vy * 0.975 + 0.045; p.x += p.vx; p.y += p.vy; p.life -= 0.013;
        if (p.life <= 0) return false;
        ctx.globalAlpha = p.life; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.4 + p.life * 1.6, 0, 7); ctx.fill();
        return true;
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }
    function kick(){ if (!raf) raf = requestAnimationFrame(frame); }
    addEventListener('resize', size);
    document.addEventListener('visibilitychange', kick);
    new IntersectionObserver(function(e){
      seen = e[0].isIntersecting;
      if (seen) { size(); kick(); }
    }).observe(cv);
    // a click anywhere on the hero sky sets one off right there
    cv.parentNode.addEventListener('click', function(e){
      if (e.target.closest('a,button')) return;
      var r = cv.getBoundingClientRect();
      burst({ x: e.clientX - r.left, y: e.clientY - r.top, c: COLS[Math.floor(Math.random() * 4)] });
      kick();
    });
  })();

  /* 4 ── Polaroids drift away from the pointer */
  var hero = document.querySelector('.x-hero'), pols = all('.pol');
  if (hero && !reduceMotion && matchMedia('(hover:hover)').matches) {
    hero.addEventListener('pointermove', function(e){
      var x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      pols.forEach(function(p, i){
        var k = (i % 2 ? 26 : -34);
        p.style.setProperty('--px', (x * k).toFixed(1) + 'px');
        p.style.setProperty('--py', (y * k).toFixed(1) + 'px');
      });
    });
  }

  /* 5 ── Mini countdown (top bar + phone dock), progress bar, dock visibility */
  var minis = all('[data-mini]');
  function mini(){
    var t = now(), target = t < CONFIG.startUTC ? CONFIG.startUTC : CONFIG.midnightUTC;
    var s = Math.floor(Math.max(0, target - t) / 1000);
    var txt = t >= CONFIG.midnightUTC ? 'Happy New Year!'
      : Math.floor(s / 86400) + 'd ' + pad(Math.floor(s % 86400 / 3600)) + 'h ' + pad(Math.floor(s % 3600 / 60)) + 'm ' + pad(s % 60) + 's';
    minis.forEach(function(el){ el.textContent = txt; });
  }
  mini(); setInterval(mini, 1000);

  var bar = $('progress'), dock = $('dock'), run = $('run'), bigpic = document.querySelector('.bigpic img');
  function onScroll(){
    if (!homeShown()) { bar.style.transform = 'scaleX(0)'; return; }
    var max = document.documentElement.scrollHeight - innerHeight, y = scrollY;
    bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0).toFixed(4) + ')';
    dock.classList.toggle('show', y > 620 && y < max - 520);

    /* 6 ── Run of show: the line fills and each stop lights up as you scroll past */
    var vh = innerHeight;
    if (run) {
    var r = run.getBoundingClientRect();
    var across = matchMedia('(min-width:861px)').matches;
    var p = across ? (vh * 0.9 - r.top) / (vh * 0.55) : (vh * 0.7 - r.top) / r.height;
    p = Math.max(0, Math.min(1, p));
    run.style.setProperty('--p', p.toFixed(3));
    var stops = run.children.length - 1;   // last child is the fill bar
    for (var i = 0; i < stops; i++) run.children[i].classList.toggle('on', reduceMotion || p >= (i + 0.35) / stops);
    }

    // big church photo drifts a little slower than the page
    if (bigpic && !reduceMotion) {
      var b = bigpic.parentNode.getBoundingClientRect();
      if (b.bottom > 0 && b.top < vh) bigpic.style.transform = 'translateY(' + (-(b.top + b.height / 2 - vh / 2) * 0.12 - b.height * 0.1).toFixed(1) + 'px)';
    }
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  document.addEventListener('click', function(){ setTimeout(onScroll, 60); });   // view switches
  onScroll();

  /* 7 ── "What's on" cards lean towards the pointer */
  if (!reduceMotion && matchMedia('(hover:hover)').matches) {
    all('.act').forEach(function(el){
      el.addEventListener('pointermove', function(e){
        var r = el.getBoundingClientRect();
        el.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 12).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((0.5 - (e.clientY - r.top) / r.height) * 12).toFixed(2) + 'deg');
      });
      el.addEventListener('pointerleave', function(){ el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); });
    });
  }

  /* 8 ── Map: switch between the drawn map and a live Google map; copy the postcode */
  var tabs = all('.map-tabs button'), live = $('liveMap'), drawn = $('drawnMap');
  tabs.forEach(function(b){
    b.addEventListener('click', function(){
      var showLive = b.getAttribute('data-map') === 'live';
      tabs.forEach(function(x){ x.setAttribute('aria-pressed', x === b); });
      if (showLive && !live.src) live.src = 'https://www.google.com/maps?q=' + encodeURIComponent(CONFIG.venue + ', ' + CONFIG.area + ' ' + CONFIG.postcode) + '&z=13&output=embed';
      live.classList.toggle('hidden', !showLive);
      drawn.style.visibility = showLive ? 'hidden' : '';
    });
  });
  $('pcBtn').addEventListener('click', function(){
    copyText(CONFIG.postcode).then(function(){ toast('Postcode copied: ' + CONFIG.postcode + ' 📍'); }, function(){ toast('The postcode is ' + CONFIG.postcode); });
  });

  /* 9 ── Scripture: words light up one after another */
  var q = $('verseText');
  if (q) {
    var n = 0;
    q.innerHTML = q.innerHTML.split(/(<[^>]+>[^<]*<\/[^>]+>|\s+)/).map(function(part){
      if (!part || /^\s+$/.test(part)) return part;
      if (part.charAt(0) === '<') return part.replace(/class="/, 'style="--i:' + (n++) + '" class="wd ');
      return '<span class="wd" style="--i:' + (n++) + '">' + part + '</span>';
    }).join('');
  }

  /* 10 ── A little burst of confetti from every ticket button (they open TicketSource in a new tab) */
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-ticket]');
    if (!b) return;
    var r = b.getBoundingClientRect();
    confetti({ x: r.left + r.width / 2, y: r.top + r.height / 2, n: 34, spread: 360, power: 0.7 });
  }, true);
})();
