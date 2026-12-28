/* ==========================================================================
   Crossover 2027. The page reads fine without this file.
   1 countdown · 2 banner + sky + pause · 3 crossing over · 4 film + map
   5 photo viewer · 6 calendar + sharing · 7 invitation · 8 dock
   ========================================================================== */
(function(){
  'use strict';

  /* 🎨 CUSTOMIZE: the facts the script needs. The words on the page are in index.html. */
  var CONFIG = {
    title    : 'Crossover 2027 · KP2 Birmingham',
    where    : 'Erdington Methodist Church, Wesley Road, Erdington, Birmingham B23 6TX',
    startUTC : Date.UTC(2026, 11, 31, 21, 0, 0),    // 9 PM. UK time is the same as UTC in December
    midnight : Date.UTC(2027, 0, 1, 0, 0, 0),       // calendar entries end here until a finish time is confirmed
    shareUrl : 'https://kharis-phase-2-birmingham.netlify.app/New%20Year\'s%20Page/',
    shareText: 'Cross over into 2027 with me at KP2 Birmingham! New Year\'s Eve, Thu 31 Dec, 9 PM. Free entry. Sign up here:'
  };

  var $ = function(id){ return document.getElementById(id); };
  var all = function(s, r){ return [].slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var toastTimer;
  function toast(m, ms){ var t = $('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(function(){ t.classList.remove('show'); }, ms || 3200); }

  /* 1 ── Countdown. Add ?cdtest=15 to start 15 s before the service, ?cdtest=m15 for 15 s before midnight. */
  var test = /[?&]cdtest=(m?)(\d+)/.exec(location.search);
  var skew = test ? (test[1] ? CONFIG.midnight : CONFIG.startUTC) - test[2] * 1000 - Date.now() : 0;
  var TEXT = {
    pre : ['The countdown is on', 'until the service starts: Thursday 31 December, 9 PM'],
    live: ['We’ve started. Next stop: 2027', 'until midnight'],
    done: ['Happy New Year! Welcome to 2027', 'Old things are passed away; behold, all things are become new.']
  }, phase = '';
  function digits(el, v){
    if (el.dataset.v === v) return;
    var old = el.dataset.v || ''; el.dataset.v = v;
    if (old.length !== v.length) { el.innerHTML = v.split('').map(function(c){ return '<span class="dg"><i>' + c + '</i></span>'; }).join(''); return; }
    v.split('').forEach(function(c, i){ if (c !== old[i]) { var n = document.createElement('i'); n.textContent = c; el.children[i].replaceChildren(n); } });
  }
  var two = function(n){ return String(n).padStart(2, '0'); };
  function tick(){
    var t = Date.now() + skew, p = t < CONFIG.startUTC ? 'pre' : t < CONFIG.midnight ? 'live' : 'done';
    var s = Math.max(0, Math.floor(((p === 'pre' ? CONFIG.startUTC : CONFIG.midnight) - t) / 1000));
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    if (p !== phase) {
      if (phase) party();
      phase = p; $('cdTitle').textContent = TEXT[p][0]; $('cdNote').textContent = TEXT[p][1];
      if (p === 'done') {   // the page turns into an invitation to Sunday: data-done swaps the words, data-pre hides the block
        all('[data-ticket]').forEach(function(a){ a.href = '/Index.html'; a.removeAttribute('target'); a.textContent = 'Come this Sunday'; });
        all('[data-done]').forEach(function(x){ x.textContent = x.dataset.done; });
        all('[data-pre]').forEach(function(x){ x.hidden = true; });
      }
    }
    digits($('cdD'), String(d)); digits($('cdH'), two(h)); digits($('cdM'), two(m)); digits($('cdS'), two(s % 60));
    $('count').setAttribute('aria-label', p === 'done' ? TEXT.done[0] : d + ' days, ' + h + ' hours and ' + m + ' minutes ' + TEXT[p][1]);
    setTimeout(tick, 1000 - ((Date.now() + skew) % 1000) + 15);
  }

  /* 2 ── The banner fills itself: 2 x 16 copies, so the loop has no visible join.
          One button stops the banner and the fireworks together. */
  var run = $('run'), unit = run.firstElementChild, stopped = false;
  for (var n = 1; n < 32; n++) run.appendChild(unit.cloneNode(true));
  $('still').addEventListener('click', function(){
    stopped = !stopped;
    document.body.classList.toggle('stopped', stopped);
    this.querySelector('span').textContent = stopped ? 'Play movement' : 'Pause movement';
    this.setAttribute('aria-label', stopped ? 'Play movement' : 'Pause movement');
    if (!stopped) kick();
  });

  var COLS = ['#FFC93C', '#FF3E8A', '#8EA0FF', '#2EC4A0', '#FFFFFF'];
  var cv = $('sky'), cx = cv.getContext('2d'), W = 0, H = 0, bits = [], rockets = [], stars = [], seen = false, raf = 0, last = 0;
  function size(){
    var r = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * r; cv.height = H * r; cx.setTransform(r, 0, 0, r, 0, 0);
    stars = []; for (var i = 0; i < 70; i++) stars.push([Math.random() * W, Math.random() * H * .8, .6 + Math.random() * 1.3, .25 + Math.random() * .6]);
    paint();
  }
  function paint(){
    cx.clearRect(0, 0, W, H);
    stars.forEach(function(s){ cx.globalAlpha = s[3]; cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(s[0], s[1], s[2], 0, 7); cx.fill(); });
    bits.forEach(function(p){ cx.globalAlpha = p.l; cx.strokeStyle = p.c; cx.lineWidth = 2.2; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.vx * 4, p.y - p.vy * 4); cx.stroke(); });
    rockets.forEach(function(r){ cx.globalAlpha = 1; cx.fillStyle = r.c; cx.beginPath(); cx.arc(r.x, r.y, 2.2, 0, 7); cx.fill(); });
    cx.globalAlpha = 1;
  }
  function burst(x, y, c){ for (var i = 0; i < 54; i++) { var a = Math.PI * 2 * i / 54, v = 1.6 + Math.random() * 3.6; bits.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c: c }); } }
  function frame(t){
    raf = 0; if (!seen || stopped || document.hidden) return;
    if (t - last > 2400) { last = t; var side = Math.random() < .5 ? .06 + Math.random() * .22 : .72 + Math.random() * .22; rockets.push({ x: W * side, y: H, to: H * (.14 + Math.random() * .4), c: COLS[Math.floor(Math.random() * 5)] }); }
    rockets = rockets.filter(function(r){ r.y -= 9; if (r.y <= r.to) { burst(r.x, r.y, r.c); return false; } return true; });
    bits = bits.filter(function(p){ p.vx *= .975; p.vy = p.vy * .975 + .045; p.x += p.vx; p.y += p.vy; p.l -= .014; return p.l > 0; });
    paint(); raf = requestAnimationFrame(frame);
  }
  function kick(){ if (!raf && !calm) raf = requestAnimationFrame(frame); }
  size(); addEventListener('resize', size); document.addEventListener('visibilitychange', kick);
  new IntersectionObserver(function(e){ seen = e[0].isIntersecting; if (seen) kick(); }).observe(cv);

  /* confetti: only when someone crosses over, or the clock does */
  function party(){
    if (calm || stopped) return;
    var c = document.createElement('canvas'); c.className = 'confetti'; c.setAttribute('aria-hidden', 'true'); c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
    var x = c.getContext('2d'), P = [];
    for (var i = 0; i < 170; i++) { var left = i % 2, a = (left ? -62 : -118) + (Math.random() - .5) * 34, v = 11 + Math.random() * 13; a *= Math.PI / 180; P.push({ x: left ? 0 : c.width, y: c.height, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, s: 7 + Math.random() * 8, c: COLS[i % 5] }); }
    (function go(){
      x.clearRect(0, 0, c.width, c.height);
      P = P.filter(function(p){ p.vx *= .985; p.vy = p.vy * .985 + .32; p.x += p.vx; p.y += p.vy; p.r += .12; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.scale(1, .3 + Math.abs(Math.cos(p.r * 1.7)) * .7); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 3, p.s, p.s / 1.5); x.restore(); return p.y < c.height + 30; });
      if (P.length) requestAnimationFrame(go); else c.remove();
    })();
  }

  /* 3 ── Crossing over: the slider moves the line between the two years */
  var slide = $('slide'), cross = $('cross'), crossed = false;
  function line(){
    var p = slide.value / 100, end = p >= .97;
    cross.style.setProperty('--p', end ? 1 : p);
    slide.setAttribute('aria-valuetext', p < .5 ? '2026. Old things are passed away.' : '2027. Behold, all things are become new.');
    $('slideTxt').textContent = p < .08 ? 'Slide to cross over' : end ? 'Welcome to 2027' : '';
    slide.parentNode.classList.toggle('done', end);
    if (end && !crossed) { crossed = true; party(); }
    if (p < .5) crossed = false;
  }
  /* it never rests half way: let go and it finishes the crossing, and one arrow key press crosses */
  var rest = 0, held = false, glide = 0;
  function settle(to){
    cancelAnimationFrame(glide); rest = to; var from = +slide.value, t0 = 0;
    if (calm) { slide.value = to; line(); return; }
    (function step(t){ if (t && !t0) t0 = t; var k = t ? Math.min(1, (t - t0) / 420) : 0; slide.value = from + (to - from) * (1 - Math.pow(1 - k, 3)); line(); if (k < 1) glide = requestAnimationFrame(step); })(0);
  }
  slide.addEventListener('pointerdown', function(){ held = true; cancelAnimationFrame(glide); });
  slide.addEventListener('input', line);
  slide.addEventListener('change', function(){ var v = +slide.value; settle(held ? (v >= 50 ? 100 : 0) : v > rest ? 100 : v < rest ? 0 : rest); held = false; });
  slide.addEventListener('pointercancel', function(){ held = false; settle(slide.value >= 50 ? 100 : 0); });
  slide.addEventListener('keydown', function(ev){
    var to = /^(ArrowRight|ArrowUp|PageUp|End)$/.test(ev.key) ? 100 : /^(ArrowLeft|ArrowDown|PageDown|Home)$/.test(ev.key) ? 0 : -1;
    if (to >= 0) { ev.preventDefault(); held = false; if (!ev.repeat) settle(to); }
  });
  slide.value = 0; line();

  /* 3b ── The photo booth prints its strip once, when it comes into view */
  var booth = $('booth');
  if (!calm) {
    booth.classList.add('wait');
    new IntersectionObserver(function(x, io){ if (x[0].isIntersecting) { io.disconnect(); booth.classList.remove('wait'); } }, { threshold: .35 }).observe(booth);
  }

  /* 4 ── The film loads only when someone presses play. The live map does the same. */
  $('filmBtn').addEventListener('click', function(){
    var v = document.createElement('video'); v.controls = true; v.playsInline = true; v.src = this.dataset.src; v.setAttribute('aria-label', 'KP2 Birmingham welcome film');
    this.parentNode.replaceChildren(v); v.focus(); var p = v.play(); if (p && p.catch) p.catch(function(){});
  });
  all('[data-map]').forEach(function(b){
    b.addEventListener('click', function(){
      var live = b.dataset.map === 'live', f = $('liveMap');
      all('[data-map]').forEach(function(x){ x.setAttribute('aria-pressed', x === b); });
      if (live && !f.src) f.src = f.dataset.src;
      f.hidden = !live;
    });
  });

  var small = matchMedia('(max-width: 640px)'), dm = $('drawnMap'), wide = [dm.getAttribute('viewBox'), dm.getAttribute('aria-label')];
  function crop(){
    dm.parentNode.classList.toggle('close', small.matches);
    dm.setAttribute('viewBox', small.matches ? '170 304 340 272' : wide[0]);
    dm.setAttribute('aria-label', small.matches ? 'Illustrated map showing Erdington, north-east of Birmingham city centre, beside the M6' : wide[1]);
  }
  crop(); small.addEventListener('change', crop);

  /* 5 ── Photo viewer: a native dialog, so focus and Escape are handled by the browser */
  var lb = $('lb'), shots = all('.shots button'), at = 0;
  function show(i){ at = (i + shots.length) % shots.length; var im = shots[at].querySelector('img'); $('lbImg').src = im.src; $('lbImg').alt = im.alt; $('lbTxt').textContent = im.alt + ' · ' + (at + 1) + ' of ' + shots.length; }
  shots.forEach(function(b, i){ b.addEventListener('click', function(){ show(i); lb.showModal(); }); });
  $('lbX').addEventListener('click', function(){ lb.close(); });
  $('lbP').addEventListener('click', function(){ show(at - 1); });
  $('lbN').addEventListener('click', function(){ show(at + 1); });
  lb.addEventListener('click', function(e){ if (e.target === lb) lb.close(); });
  lb.addEventListener('close', function(){ shots[at].focus(); });
  lb.addEventListener('keydown', function(e){ if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });

  /* 6 ── Calendar and sharing */
  var e = encodeURIComponent, stamp = function(t){ return new Date(t).toISOString().replace(/[-:]|\.\d{3}/g, ''); };
  var about = 'New Year’s Eve service with KP2 Birmingham. Service starts at 9 PM and carries on past midnight, with free food and a photo booth afterwards. Free entry.\n' + CONFIG.shareUrl;
  all('[data-cal=google]').forEach(function(a){ a.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + e(CONFIG.title) + '&dates=' + stamp(CONFIG.startUTC) + '/' + stamp(CONFIG.midnight) + '&details=' + e(about) + '&location=' + e(CONFIG.where); });
  all('[data-cal=outlook]').forEach(function(a){ a.href = 'https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject=' + e(CONFIG.title) + '&startdt=' + e(new Date(CONFIG.startUTC).toISOString()) + '&enddt=' + e(new Date(CONFIG.midnight).toISOString()) + '&body=' + e(about) + '&location=' + e(CONFIG.where); });
  function save(blob, name){ var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(a.href); }, 5000); }
  all('[data-cal=file]').forEach(function(b){
    b.addEventListener('click', function(){
      var q = function(s){ return s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, '\\$&'); };
      save(new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//KP2 Birmingham//Crossover//EN', 'BEGIN:VEVENT', 'UID:crossover-2027@kp2-birmingham', 'DTSTAMP:' + stamp(Date.now()), 'DTSTART:' + stamp(CONFIG.startUTC), 'DTEND:' + stamp(CONFIG.midnight), 'SUMMARY:' + q(CONFIG.title), 'LOCATION:' + q(CONFIG.where), 'DESCRIPTION:' + q(about), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')], { type: 'text/calendar;charset=utf-8' }), 'crossover-2027.ics');
      toast('Calendar file saved. Open it to add the date.');
    });
  });
  document.addEventListener('click', function(ev){ all('details.cal[open],details.menu[open]').forEach(function(d){ if (!d.contains(ev.target) || ev.target.closest('a,.cal button')) d.open = false; }); });
  document.addEventListener('focusout', function(ev){ var d = ev.target.closest('details.cal[open],details.menu[open]'); if (d && ev.relatedTarget && !d.contains(ev.relatedTarget)) d.open = false; });
  document.addEventListener('keydown', function(ev){ if (ev.key === 'Escape') all('details.cal[open],details.menu[open]').forEach(function(d){ d.open = false; d.querySelector('summary').focus(); }); });

  $('wa').href = 'https://wa.me/?text=' + e(CONFIG.shareText + ' ' + CONFIG.shareUrl);
  function copy(text, ok){
    var old = function(){ var t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.appendChild(t); t.select(); var y = false; try { y = document.execCommand('copy'); } catch (x) {} t.remove(); toast(y ? ok : 'Couldn’t copy. Here it is: ' + text, y ? 0 : 15000); };
    if (navigator.clipboard && isSecureContext) navigator.clipboard.writeText(text).then(function(){ toast(ok); }, old); else old();
  }
  $('copyLink').addEventListener('click', function(){ copy(CONFIG.shareUrl, 'Link copied'); });
  $('copyPc').addEventListener('click', function(){ copy('B23 6TX', 'Postcode copied: B23 6TX'); });

  /* 7 ── Invitation: the official poster, with the name of the person being invited under it */
  var card = $('card'), c2 = card.getContext('2d'), art = new Image(), who = $('who');
  function invite(){
    var name = who.value.replace(/\s+/g, ' ').trim(), px = 104;
    c2.fillStyle = '#1B1035'; c2.fillRect(0, 0, 900, 1880); if (art.width) c2.drawImage(art, 0, 0, 900, 1600);
    c2.fillStyle = '#FFC93C'; c2.fillRect(0, 1600, 900, 280);
    c2.fillStyle = '#1B1035'; c2.textAlign = 'center'; c2.textBaseline = 'middle';
    var line = 'Come Crossover with me' + (name ? ',' : '!'), size = name ? 68 : 84;   // 🎨 CUSTOMIZE: the words on the flyer. They shrink to fit
    do { c2.font = '800 ' + size + 'px "Bricolage Grotesque",sans-serif'; size -= 2; } while (c2.measureText(line).width > 810 && size > 16);
    c2.fillText(line, 450, name ? 1682 : 1742);
    if (name) {
      do { c2.font = 'italic 500 ' + px + 'px Fraunces,Georgia,serif'; px -= 2; } while (c2.measureText(name + '!').width > 810 && px > 16);   // long names shrink to fit
      c2.fillText(name + '!', 450, 1792);
    }
    card.setAttribute('aria-label', 'Invitation preview: the Start 2027 poster. ' + line + (name ? ' ' + name + '!' : '') + ' Thursday 31 December, 9 PM, Erdington Methodist Church, Wesley Road, B23 6TX.');
  }
  art.onload = invite; invite();
  new IntersectionObserver(function(x, io){   // the poster is a big file, so it waits until someone is near it
    if (!x[0].isIntersecting) return; io.disconnect();
    var s = document.createElement('script'); s.src = 'poster-data.js'; s.onload = function(){ art.src = window.POSTER; }; document.body.appendChild(s);
  }, { rootMargin: '1500px' }).observe($('invite'));
  if (document.fonts) Promise.all([document.fonts.load('800 62px "Bricolage Grotesque"'), document.fonts.load('italic 500 66px Fraunces')]).then(invite, invite);
  who.addEventListener('input', invite);
  var png = function(fn){ card.toBlob(fn, 'image/jpeg', .9); };
  $('saveCard').addEventListener('click', function(){ png(function(b){ save(b, 'crossover-2027-invitation.jpg'); toast('Invitation saved'); }); });
  var shareBtn = $('shareCard'), probe = null;
  try { probe = new File([''], 'x.jpg', { type: 'image/jpeg' }); } catch (x) {}
  if (probe && navigator.canShare && navigator.canShare({ files: [probe] })) {
    shareBtn.hidden = false;
    shareBtn.addEventListener('click', function(){ png(function(b){ navigator.share({ files: [new File([b], 'crossover-2027.jpg', { type: 'image/jpeg' })], text: CONFIG.shareText + ' ' + CONFIG.shareUrl }).catch(function(x){ if (x.name !== 'AbortError') toast('Sharing isn’t available here. Save the image instead.'); }); }); });
  }

  /* 7b ── Lift requests go to Netlify Forms. When Netlify has connected the form it adds a hidden "form-name" field;
           without it nothing would arrive, so the visitor is told that instead of being thanked. */
  var pick = $('pickForm');
  pick.addEventListener('submit', function(ev){
    ev.preventDefault();
    var btn = pick.querySelector('[type=submit]'), msg = $('pickMsg'), say = function(t){ msg.textContent = t; msg.focus(); };
    var sorry = 'Sorry, that didn’t send. Please message us on Instagram at @KharisPhaseTwo and we’ll pick it up from there.';
    if (btn.disabled) return;
    if (!pick.querySelector('[name=form-name]')) { say(sorry); return; }
    btn.disabled = true; btn.textContent = 'Sending…';
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(pick)).toString() })
      .then(function(res){ if (!res.ok) throw new Error(res.status); pick.reset(); say('Thank you, we’ve got your request. Someone from the church will get in touch about your lift.'); })
      .catch(function(){ say(sorry); })
      .then(function(){ btn.disabled = false; btn.textContent = 'Request a lift'; });
  });

  /* 8 ── Phone dock: there between the first screen and the sign-up section */
  var dock = $('dock'), past = false, near = false, set = function(){ dock.classList.toggle('show', past && !near); };
  new IntersectionObserver(function(x){ past = !x[0].isIntersecting && x[0].boundingClientRect.top < 0; set(); }).observe($('heroCta'));
  new IntersectionObserver(function(x){ near = x[0].isIntersecting; set(); }).observe($('invite'));

  tick();
})();
