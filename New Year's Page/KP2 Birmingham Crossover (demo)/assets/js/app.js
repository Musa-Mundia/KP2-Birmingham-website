/* ==========================================================================
   Crossover page logic — adapted from the KP2 Romford Apps Script page.

   • Inside Google Apps Script  → uses google.script.run (real bookings).
   • Opened as a plain file     → DEMO MODE: bookings are faked in the browser,
                                  nothing is saved or emailed.

   Sections:  0 helpers (toast, confetti) · 1 config binding · 2 photos
              3 views/routing · 4 gate slider · 5 countdown · 6 sign-up form
              7 tickets · 8 email · 10 share + calendar · 11 the 2027 wall
              12 photo lightbox · 9 boot
   ========================================================================== */
var MAX_GUESTS = CONFIG.maxGuests || 5;
var hasRun = !!(window.google && google.script && google.script.run);
var BOOT = window.BOOT || { bookingId: '', view: '' };   // Apps Script injects BOOT server-side

function $(id){ return document.getElementById(id); }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function store(k, v){ try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

/* 0 ── Helpers: localStorage, toast, confetti ──────────────────────────── */
var reduceMotion = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
function lsGet(k, d){ try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
function lsSet(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

var toastTimer;
function toast(msg){
  var t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove('show'); }, 3000);
}

/* confetti({x, y, n, spread, angle, power}): a burst of brand-coloured confetti.
   Draws on one shared full-screen canvas and does nothing under reduced motion. */
var confettiCv = null, confettiCtx = null, confettiBits = [], confettiOn = false;
function confetti(o){
  if (reduceMotion) return;
  o = o || {};
  if (!confettiCv) {
    confettiCv = document.createElement('canvas');
    confettiCv.className = 'confetti';
    confettiCv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(confettiCv);
    confettiCtx = confettiCv.getContext('2d');
    window.addEventListener('resize', function(){ if (confettiOn) sizeConfetti(); });
  }
  if (!confettiOn) { sizeConfetti(); confettiCv.style.display = 'block'; }
  var cols = ['#FFC93C', '#FF3E8A', '#3A5BFF', '#2EC4A0', '#FFFFFF'];
  var n = o.n || 80, spread = o.spread || 70, angle = o.angle == null ? -90 : o.angle, power = o.power || 1;
  for (var i = 0; i < n; i++) {
    var a = (angle + (Math.random() - 0.5) * spread) * Math.PI / 180, sp = (6 + Math.random() * 9) * power;
    confettiBits.push({ x: o.x, y: o.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
      s: 8 + Math.random() * 8, c: cols[i % cols.length], kind: Math.random() < 0.15 ? 2 : Math.random() < 0.3 ? 1 : 0, life: 320 });
  }
  if (!confettiOn) { confettiOn = true; requestAnimationFrame(drawConfetti); }
}
function sizeConfetti(){
  var dpr = Math.min(2, window.devicePixelRatio || 1);
  confettiCv.width = innerWidth * dpr; confettiCv.height = innerHeight * dpr;
  confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function drawConfetti(){
  var ctx = confettiCtx;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  confettiBits = confettiBits.filter(function(p){ return p.y < innerHeight + 40 && --p.life > 0; });
  confettiBits.forEach(function(p){
    p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.32; p.x += p.vx; p.y += p.vy; p.r += p.vr;
    ctx.save();
    ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, 0.25 + Math.abs(Math.cos(p.r * 1.7)) * 0.75);   // flutter
    ctx.fillStyle = p.c; ctx.strokeStyle = '#1B1035'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (p.kind === 1) ctx.arc(0, 0, p.s * 0.45, 0, Math.PI * 2);
    else if (p.kind === 2) {   // little four-point sparkle, like the page's stars
      var s = p.s * 0.8, k = s * 0.22;
      ctx.moveTo(0, -s); ctx.lineTo(k, -k); ctx.lineTo(s, 0); ctx.lineTo(k, k); ctx.lineTo(0, s); ctx.lineTo(-k, k); ctx.lineTo(-s, 0); ctx.lineTo(-k, -k); ctx.closePath();
    } else ctx.rect(-p.s / 2, -p.s / 3, p.s, p.s / 1.5);
    ctx.fill(); ctx.stroke();
    ctx.restore();
  });
  if (confettiBits.length) requestAnimationFrame(drawConfetti);
  else { confettiOn = false; confettiCv.style.display = 'none'; }
}
function celebrate(){
  var w = innerWidth, h = innerHeight;
  confetti({ x: 0, y: h, n: 90, spread: 30, angle: -62, power: 1.6 });
  confetti({ x: w, y: h, n: 90, spread: 30, angle: -118, power: 1.6 });
  setTimeout(function(){ confetti({ x: w / 2, y: h * 0.35, n: 110, spread: 360, power: 0.9 }); }, 280);
}

/* 1 ── Fill every [data-cfg] / [data-cfg-href] element from CONFIG ───────── */
CONFIG.churchUpper = CONFIG.church.toUpperCase();
document.querySelectorAll('[data-cfg]').forEach(function(el){
  var v = CONFIG[el.getAttribute('data-cfg')];
  if (v != null) el.textContent = v;
});
document.querySelectorAll('[data-cfg-href]').forEach(function(el){
  var v = CONFIG[el.getAttribute('data-cfg-href')];
  if (v) el.href = v;
});
if (!hasRun) $('demoBar').classList.remove('hidden');

/* 2 ── Photos ──────────────────────────────────────────────────────────── */
document.querySelectorAll('img[data-photo]').forEach(function(img){
  var url = (CONFIG.photos || {})[img.getAttribute('data-photo')];
  if (!url) { img.parentNode.style.background = '#E7EBFF'; img.style.display = 'none'; return; }
  img.loading = 'lazy';
  img.decoding = 'async';
  img.onerror = function(){ img.style.display = 'none'; };   // leaves the coloured frame
  img.src = url;
});

/* 3 ── Views & routing ─────────────────────────────────────────────────── */
function show(view){
  ['gate','home','signup'].forEach(function(v){ $(v).classList.toggle('hidden', v !== view); });
  if (view === 'home') $('home').classList.add('reveal');
  window.scrollTo(0, 0);
}
function go(view, params){
  if (view === 'signup' && !currentBooking) showForm();
  show(view);
  if (hasRun && google.script.history) google.script.history.push({ v: view }, params || (view === 'signup' ? { view: 'signup' } : {}));
}
document.addEventListener('click', function(e){
  var a = e.target.closest('[data-go]');
  if (!a) return;
  e.preventDefault();
  go(a.getAttribute('data-go'));
});
if (hasRun && google.script.history) {
  google.script.history.setChangeHandler(function(e){
    var p = (e.location && e.location.parameter) || {};
    if (p.booking) { loadBooking(p.booking); show('signup'); }
    else if (p.view === 'signup') { currentBooking = null; showForm(); show('signup'); }
    else show('home');
  });
}

/* 4 ── Gate: "slide to cross over" ─────────────────────────────────────── */
var slide = $('slide');
function paintGate(p){
  var after = p >= 50, fade = 0.25 + Math.abs(p - 50) / 50 * 0.75, dawn = 140 + p * 10;
  var y = $('gateYear');
  y.textContent = after ? CONFIG.newYear : CONFIG.oldYear;
  y.style.color = after ? '#FFC93C' : '#FFFFFF';
  y.style.opacity = fade.toFixed(2);
  y.style.transform = 'translateY(' + (after ? (100 - p) * 0.4 : -p * 0.4).toFixed(1) + 'px) scale(' + (0.9 + fade * 0.1).toFixed(3) + ')';
  $('gateLine').textContent = after ? 'All things are become new.' : 'Old things are passed away…';
  var d = $('dawn');
  d.style.width = d.style.height = dawn + 'px';
  d.style.bottom = (-dawn / 2) + 'px';
  d.style.opacity = (0.18 + p / 250).toFixed(2);
  $('slideFill').style.width = 'calc(70px + (100% - 76px) * ' + (p / 100).toFixed(3) + ')';
  $('slideHint').style.opacity = Math.max(0, 1 - p / 45).toFixed(2);
}
function crossOver(){ store('crossed', '1'); go('home', {}); }
var crossing = false;
slide.addEventListener('input', function(){
  var v = Number(slide.value);
  paintGate(v);
  if (v >= 96 && !crossing) {
    crossing = true;
    slide.value = 100; paintGate(100);
    celebrate();
    setTimeout(function(){ crossing = false; crossOver(); }, 250);
  }
});
['pointerup','touchend','mouseup'].forEach(function(ev){
  slide.addEventListener(ev, function(){ if (Number(slide.value) < 96) { slide.value = 0; paintGate(0); } });
});
$('skipBtn').addEventListener('click', crossOver);
$('replayBtn').addEventListener('click', function(){ slide.value = 0; paintGate(0); show('gate'); });
paintGate(0);

/* 5 ── Countdown ───────────────────────────────────────────────────────────
   "pre":  counts down to the service (CONFIG.startUTC)
   "live": once the service has started, it carries on counting to midnight
   "done": Happy New Year. Confetti fires if the page is open as a phase ends.
   Digits roll like a flip clock, tiles bounce when their number changes, each
   tile has a draining bar, and the last 60 seconds make the tiles shake.
   Preview: add ?cdtest=15 to the address to start 15 s before the service,
   or ?cdtest=m15 to start 15 s before midnight. */
var cdTest = /[?&]cdtest=(m?)(\d+)/.exec(location.search);
var clockSkew = cdTest ? (cdTest[1] ? CONFIG.midnightUTC : CONFIG.startUTC) - Number(cdTest[2]) * 1000 - Date.now() : 0;
function now(){ return Date.now() + clockSkew; }
var CD_TEXT = {
  pre:  ['The countdown is on', 'until the service starts · ' + CONFIG.dateShort + ', ' + CONFIG.service],
  live: ['We’re live! Next stop: ' + CONFIG.newYear, 'until midnight · praying into the new year together'],
  done: ['Happy New Year! Welcome to ' + CONFIG.newYear, 'We’ve crossed over. Old things are passed away; behold, all things are become new.']
};
var cdPhase = null;
function pad(n){ return String(n).padStart(2, '0'); }

// Puts each digit in its own slot. When a digit changes, the old one drops out and the new one rolls in.
function rollDigits(el, str){
  var prev = el.getAttribute('data-v');
  if (prev === str) return false;
  el.setAttribute('data-v', str);
  if (prev === null || prev.length !== str.length || reduceMotion) {
    el.innerHTML = str.split('').map(function(c){ return '<span class="dg"><span>' + c + '</span></span>'; }).join('');
    return prev !== null;
  }
  for (var i = 0; i < str.length; i++) {
    if (prev.charAt(i) === str.charAt(i)) continue;
    var slot = el.children[i];
    while (slot.children.length > 1) slot.removeChild(slot.firstChild);
    var old = slot.firstChild, fresh = document.createElement('span');
    old.className = 'out';
    fresh.className = 'in';
    fresh.textContent = str.charAt(i);
    slot.appendChild(fresh);
    setTimeout(function(o){ if (o.parentNode) o.parentNode.removeChild(o); }, 600, old);
  }
  return true;
}
function bump(el){ el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
function setBar(id, frac){
  var el = $(id), old = Number(el.getAttribute('data-f') || 0);
  el.style.transition = frac > old ? 'none' : '';   // snap back up when it wraps (e.g. 00 → 59 secs)
  el.style.width = (frac * 100).toFixed(2) + '%';
  el.setAttribute('data-f', frac);
}

function tick(){
  var t = now();
  var phase = t < CONFIG.startUTC ? 'pre' : t < CONFIG.midnightUTC ? 'live' : 'done';
  var total = Math.floor(Math.max(0, (phase === 'pre' ? CONFIG.startUTC : CONFIG.midnightUTC) - t) / 1000);
  var d = Math.floor(total / 86400), h = Math.floor(total % 86400 / 3600), m = Math.floor(total % 3600 / 60), s = total % 60;
  var count = $('count');

  if (phase !== cdPhase) {
    if (cdPhase) celebrate();
    cdPhase = phase;
    var title = $('cdTitle');
    title.textContent = CD_TEXT[phase][0];
    $('cdNote').textContent = CD_TEXT[phase][1];
    title.classList.remove('pop'); void title.offsetWidth; title.classList.add('pop');
    count.classList.toggle('over', phase === 'done');
  }

  [['cdD', String(d)], ['cdH', pad(h)], ['cdM', pad(m)], ['cdS', pad(s)]].forEach(function(x){
    var el = $(x[0]);
    if (rollDigits(el, x[1])) bump(el);
  });
  setBar('cdDb', Math.min(1, d / 365)); setBar('cdHb', h / 24); setBar('cdMb', m / 60); setBar('cdSb', s / 60);
  count.classList.toggle('final', phase !== 'done' && total <= 60);
  count.setAttribute('aria-label', phase === 'done' ? CD_TEXT.done[0]
    : d + ' days, ' + h + ' hours, ' + m + ' minutes and ' + s + ' seconds ' + CD_TEXT[phase][1].split(' · ')[0]);

  // "2026 is 85.12345% done"
  var y = new Date(t).getUTCFullYear(), a = Date.UTC(y, 0, 1), frac = (t - a) / (Date.UTC(y + 1, 0, 1) - a);
  $('ybYear').textContent = y;
  $('ybPct').textContent = (frac * 100).toFixed(5) + '%';
  $('ybFill').style.width = (frac * 100).toFixed(3) + '%';
}
function cdLoop(){ tick(); setTimeout(cdLoop, 1000 - (now() % 1000) + 15); }   // lands on each whole second
cdLoop();

// Tiles drop in the first time the countdown scrolls into view. Tapping a tile pops some confetti.
if ('IntersectionObserver' in window) {
  var cdIO = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if (en.isIntersecting) { en.target.classList.add('go'); cdIO.unobserve(en.target); } });
  }, { threshold: 0.3 });
  cdIO.observe($('count'));
} else $('count').classList.add('go');
$('count').addEventListener('click', function(e){
  var c = e.target.closest('.cd');
  if (!c) return;
  var r = c.getBoundingClientRect();
  confetti({ x: r.left + r.width / 2, y: r.top + r.height / 3, n: 36, spread: 80, power: 0.8 });
});

/* 6 ── Sign-up form ────────────────────────────────────────────────────── */
var guests = [];
var currentBooking = null;
function phoneOk(p){ p = String(p || '').trim(); return p.replace(/\D/g, '').length === 11 && !/[^\d ]/.test(p); }

function renderGuests(){
  var box = $('guests');
  box.innerHTML = guests.map(function(g, i){
    return '<div class="guest" role="group" aria-label="Guest ' + (i + 1) + '">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><strong style="font-size:17px">Guest ' + (i + 1) + '</strong>' +
      '<button type="button" class="btn btn-white" data-remove="' + i + '" aria-label="Remove guest ' + (i + 1) + '" style="min-height:44px;padding:0 14px;font-size:14px">Remove</button></div>' +
      '<div class="row">' +
      field('g' + i + 'f', 'First name *', 'first', g.first, 'text', 'Required', i) +
      field('g' + i + 'l', 'Last name *', 'last', g.last, 'text', 'Required', i) +
      field('g' + i + 'p', 'Phone number *', 'phone', g.phone, 'tel', 'Must be 11 digits', i) +
      '</div>' +
      '<label class="check"><input type="checkbox" data-g="' + i + '" data-k="firstTime"' + (g.firstTime ? ' checked' : '') + '><span>First time at ' + esc(CONFIG.church) + '</span></label>' +
      '</div>';
  }).join('');
  var n = guests.length;
  $('partyLabel').textContent = n === 0 ? 'Just me' : 'You + ' + n + (n === 1 ? ' guest' : ' guests');
  var add = $('addGuest');
  add.disabled = n >= MAX_GUESTS;
  add.textContent = n >= MAX_GUESTS ? 'Maximum of ' + MAX_GUESTS + ' guests reached' : (n === 0 ? '+ Add a guest to my booking' : '+ Add another guest (' + n + ' of ' + MAX_GUESTS + ')');
}
function field(id, label, key, val, type, err, i){
  return '<div class="field"><label for="' + id + '">' + label + '</label>' +
    '<input id="' + id + '" type="' + type + '"' + (key === 'phone' ? ' inputmode="numeric" placeholder="07123 456789"' : '') + ' maxlength="' + (key === 'phone' ? 14 : 60) + '" value="' + esc(val) + '" data-g="' + i + '" data-k="' + key + '">' +
    '<span class="err hidden" data-gerr="' + i + key + '">' + err + '</span></div>';
}
function onGuestInput(e){
  var t = e.target;
  if (t.dataset && t.dataset.g != null) guests[Number(t.dataset.g)][t.dataset.k] = t.type === 'checkbox' ? t.checked : t.value;
}
$('guests').addEventListener('input', onGuestInput);
$('guests').addEventListener('change', onGuestInput);
$('guests').addEventListener('click', function(e){
  var b = e.target.closest('[data-remove]');
  if (!b) return;
  guests.splice(Number(b.dataset.remove), 1);
  renderGuests();
});
$('addGuest').addEventListener('click', function(){
  if (guests.length >= MAX_GUESTS) return;
  guests.push({ first: '', last: '', phone: '', firstTime: false });
  renderGuests();
  var el = $('g' + (guests.length - 1) + 'f'); if (el) el.focus();
});

function setErr(el, errEl, bad){
  el.setAttribute('aria-invalid', bad ? 'true' : 'false');
  errEl.classList.toggle('hidden', !bad);
  return bad;
}
function validate(){
  var bad = false, firstBad = null;
  function chk(id, test){
    var el = $(id), b = setErr(el, document.querySelector('[data-err="' + id + '"]'), !test(el.value));
    if (b && !firstBad) firstBad = el;
    bad = bad || b;
  }
  chk('first', function(v){ return v.trim(); });
  chk('last', function(v){ return v.trim(); });
  chk('phone', phoneOk);
  chk('inviter', function(v){ return v.trim(); });
  guests.forEach(function(g, i){
    [['first', 'f', function(v){ return v.trim(); }], ['last', 'l', function(v){ return v.trim(); }], ['phone', 'p', phoneOk]].forEach(function(x){
      var el = $('g' + i + x[1]);
      var b = setErr(el, document.querySelector('[data-gerr="' + i + x[0] + '"]'), !x[2](g[x[0]] || ''));
      if (b && !firstBad) firstBad = el;
      bad = bad || b;
    });
  });
  if (firstBad) firstBad.focus();
  return !bad;
}

/* Demo stand-in for the server's submitBooking() — builds tickets in the browser. */
function demoBooking(p){
  var code = function(){ return 'KP2B-' + Math.random().toString(36).slice(2, 6).toUpperCase(); };
  var people = [{ name: p.first + ' ' + p.last, role: 'Lead booker' }].concat(
    p.guests.map(function(g, i){ return { name: g.first + ' ' + g.last, role: 'Guest ' + (i + 1) }; }));
  return { bookingId: 'DEMO', first: p.first, tickets: people.map(function(x){ return { name: x.name, role: x.role, code: code(), qr: '' }; }) };
}

$('bookForm').addEventListener('submit', function(e){
  e.preventDefault();
  var fe = $('formError');
  fe.classList.add('hidden');
  if (!validate()) { fe.textContent = 'Please fill in every field above, including your guests.'; fe.classList.remove('hidden'); return; }
  var btn = $('submitBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Saving your spot…';
  var payload = {
    first: $('first').value, last: $('last').value, phone: $('phone').value, inviter: $('inviter').value,
    firstTime: $('firstTime').checked,
    guests: guests.map(function(g){ return { first: g.first, last: g.last, phone: g.phone, firstTime: !!g.firstTime }; }),
    website: $('website').value
  };
  if (!hasRun) { setTimeout(function(){ resetSubmit(); showTickets(demoBooking(payload), true); }, 700); return; }
  google.script.run
    .withSuccessHandler(function(res){
      resetSubmit();
      showTickets(res, true);
      if (google.script.history) google.script.history.push({ v: 'signup' }, { booking: res.bookingId });
    })
    .withFailureHandler(function(err){
      resetSubmit();
      fe.textContent = (err && err.message) || 'Something went wrong. Please try again.';
      fe.classList.remove('hidden');
    })
    .submitBooking(payload);
});
function resetSubmit(){
  var btn = $('submitBtn');
  btn.disabled = false;
  btn.innerHTML = 'I’m crossing over <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
}
function showForm(){
  currentBooking = null;
  $('formView').classList.remove('hidden');
  $('ticketsView').classList.add('hidden');
  $('loadingView').classList.add('hidden');
}

/* 7 ── Tickets ─────────────────────────────────────────────────────────── */
var STUBS = [['#FFC93C', '#1B1035'], ['#FF3E8A', '#FFFFFF'], ['#3A5BFF', '#FFFFFF'], ['#2EC4A0', '#1B1035']];
function showTickets(b, fresh){
  currentBooking = b;
  $('formView').classList.add('hidden');
  $('loadingView').classList.add('hidden');
  $('ticketsView').classList.remove('hidden');
  $('tkTitle').textContent = fresh ? 'You’re in, ' + b.first + '!' : 'Your tickets, ' + b.first;
  $('tkLine').textContent = (b.tickets.length > 1
    ? 'You’ve booked ' + b.tickets.length + ' tickets for Crossover ' + CONFIG.newYear + ' with ' + CONFIG.church + '.'
    : 'Your ticket for Crossover ' + CONFIG.newYear + ' with ' + CONFIG.church + ' is ready.') + ' Show each QR code at the door on the night.';
  $('tickets').innerHTML = b.tickets.map(function(t, i){
    var c = STUBS[i % STUBS.length];
    return '<article class="tk"><div class="stub" style="background:' + c[0] + ';color:' + c[1] + '">' +
      '<span style="font-weight:800;font-size:13px;letter-spacing:.2em;text-transform:uppercase">Admit one · ' + esc(t.role) + '</span>' +
      '<span style="font-weight:800;font-size:28px;line-height:1.05;letter-spacing:-.02em">' + esc(t.name) + '</span>' +
      '<span style="font-size:16px;font-weight:600;line-height:1.45">Crossover ' + CONFIG.oldYear + ' → ' + CONFIG.newYear + '<br>' +
        esc(CONFIG.dateShort) + ' · Doors ' + esc(CONFIG.doors) + '<br>' + esc(CONFIG.venue) + ', ' + esc(CONFIG.postcode) + '</span></div>' +
      '<div class="qr">' + (t.qr ? '<img src="' + esc(t.qr) + '" alt="QR code for ticket ' + esc(t.code) + '">' : '<div data-qr="' + esc(t.code) + '" role="img" aria-label="QR code for ticket ' + esc(t.code) + '"></div>') +
      '<span class="mono" style="font-size:17px">' + esc(t.code) + '</span></div></article>';
  }).join('');
  // Demo: draw QR codes locally (the live Apps Script version returns t.qr from the server)
  document.querySelectorAll('[data-qr]').forEach(function(el){
    if (window.QRCode) new QRCode(el, { text: el.getAttribute('data-qr'), width: 170, height: 170, colorDark: '#1B1035', colorLight: '#FFFFFF' });
  });
  if (b.emailedTo) emailSent(b.emailedTo, true);
  else { $('emailForm').classList.remove('hidden'); $('emailDone').classList.add('hidden'); }
  if (fresh) celebrate();
}

/* 8 ── Email tickets ───────────────────────────────────────────────────── */
function emailSent(addr, earlier){
  $('emailForm').classList.add('hidden');
  $('emailDone').classList.remove('hidden');
  $('emailDoneText').innerHTML = '<strong>' + (earlier ? 'Already emailed' : 'Sent!') + '</strong> Your tickets ' + (earlier ? 'were sent' : 'are on their way') + ' to ' + esc(addr) + '. Check your spam folder if you can’t see it.' +
    (hasRun ? '' : ' <em>(Demo mode — no email was actually sent.)</em>');
}
$('emailForm').addEventListener('submit', function(e){
  e.preventDefault();
  var addr = $('email').value.trim(), errEl = $('emailErr');
  errEl.classList.add('hidden');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(addr)) { errEl.textContent = 'Please enter a valid email address'; errEl.classList.remove('hidden'); return; }
  if (!hasRun) { emailSent(addr); return; }
  var btn = $('emailBtn'); btn.disabled = true; btn.textContent = 'Sending…';
  google.script.run
    .withSuccessHandler(function(){ btn.disabled = false; btn.textContent = 'Send confirmation'; emailSent(addr); })
    .withFailureHandler(function(err){ btn.disabled = false; btn.textContent = 'Send confirmation'; errEl.textContent = (err && err.message) || 'Could not send. Please try again.'; errEl.classList.remove('hidden'); })
    .sendTicketsEmail(currentBooking.bookingId, addr);
});
$('anotherBtn').addEventListener('click', function(){
  ['first','last','phone','inviter','email'].forEach(function(id){ $(id).value = ''; });
  $('firstTime').checked = false;
  guests = []; renderGuests(); showForm(); window.scrollTo(0, 0);
  if (hasRun && google.script.history) google.script.history.push({ v: 'signup' }, { view: 'signup' });
});

function loadBooking(id){
  $('formView').classList.add('hidden');
  $('ticketsView').classList.add('hidden');
  $('loadingView').classList.remove('hidden');
  $('loadingView').textContent = 'Loading your tickets…';
  google.script.run
    .withSuccessHandler(function(b){ showTickets(b, false); })
    .withFailureHandler(function(err){
      $('loadingView').innerHTML = '<div class="alert">' + esc((err && err.message) || 'We could not find that booking.') + '</div>' +
        '<p><a href="#" data-go="signup">Make a new booking</a></p>';
    })
    .getBooking(id);
}

/* 10 ── Share + add to calendar ─────────────────────────────────────────────
   Fills every [data-share-slot] and [data-cal-slot] box. */
var ICONS = {
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  link:  '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  mail:  '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  cal:   '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'
};
function icon(n){ return '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + ICONS[n] + '</svg>'; }
// The public link. Apps Script runs the page in a Google iframe, so there it must come from CONFIG.shareUrl.
function pageUrl(){
  if (CONFIG.shareUrl) return CONFIG.shareUrl;
  return !hasRun && /^https?:/.test(location.href) ? location.href.split(/[?#]/)[0] : '';
}
var EVT = {
  title: 'Crossover ' + CONFIG.newYear + ' · ' + CONFIG.church,
  where: CONFIG.venue + ', ' + CONFIG.area + ' ' + CONFIG.postcode,
  details: 'New Year’s Eve with ' + CONFIG.church + '. Doors ' + CONFIG.doors + ', service ' + CONFIG.service + '. Free entry. Come as you are!'
};
function calStamp(t){ return new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }   // 20261231T200000Z

function buildShare(slot){
  var e = encodeURIComponent, url = pageUrl(), booked = slot.getAttribute('data-share-slot') === 'booked';
  var text = booked ? CONFIG.shareTextBooked : CONFIG.shareText, full = text + (url ? ' ' + url : '');
  slot.setAttribute('data-text', text);
  slot.innerHTML = '<span class="share-lbl">' + (booked ? 'Bring a friend' : 'Invite a friend') + '</span>' +
    (navigator.share ? '<button type="button" class="sh hot" data-share="native">' + icon('share') + 'Share</button>' : '') +
    '<a class="sh" target="_blank" rel="noopener" href="https://wa.me/?text=' + e(full) + '">WhatsApp</a>' +
    (url ? '<a class="sh" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + e(url) + '">Facebook</a>' : '') +
    '<a class="sh" target="_blank" rel="noopener" href="https://x.com/intent/tweet?text=' + e(text) + (url ? '&url=' + e(url) : '') + '&hashtags=' + e(CONFIG.hashtag) + '">X</a>' +
    '<a class="sh" target="_blank" rel="noopener" href="mailto:?subject=' + e(EVT.title) + '&body=' + e(full) + '">' + icon('mail') + 'Email</a>' +
    (url ? '<button type="button" class="sh" data-share="copy">' + icon('link') + 'Copy link</button>' : '');
}
function buildCal(slot){
  var e = encodeURIComponent, url = pageUrl(), details = EVT.details + (url ? '\n\nSign up: ' + url : '');
  var g = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + e(EVT.title) +
    '&dates=' + calStamp(CONFIG.doorsUTC) + '/' + calStamp(CONFIG.endUTC) + '&details=' + e(details) + '&location=' + e(EVT.where);
  var o = 'https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject=' + e(EVT.title) +
    '&startdt=' + e(new Date(CONFIG.doorsUTC).toISOString()) + '&enddt=' + e(new Date(CONFIG.endUTC).toISOString()) +
    '&body=' + e(details) + '&location=' + e(EVT.where);
  slot.innerHTML = '<span class="share-lbl">Add to calendar</span>' +
    '<a class="sh" target="_blank" rel="noopener" href="' + esc(g) + '">' + icon('cal') + 'Google</a>' +
    '<a class="sh" target="_blank" rel="noopener" href="' + esc(o) + '">Outlook</a>' +
    '<button type="button" class="sh" data-ics>Apple / .ics</button>';
}
function downloadIcs(){
  var url = pageUrl();
  var ice = function(s){ return String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, '\\$&'); };
  var fold = function(l){ var out = []; while (l.length > 73) { out.push(l.slice(0, 73)); l = ' ' + l.slice(73); } out.push(l); return out.join('\r\n'); };
  var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kharis Church//Crossover//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
    'UID:crossover-' + CONFIG.newYear + '-' + CONFIG.church.toLowerCase().replace(/\W+/g, '-') + '@kharis.org',
    'DTSTAMP:' + calStamp(Date.now()), 'DTSTART:' + calStamp(CONFIG.doorsUTC), 'DTEND:' + calStamp(CONFIG.endUTC),
    'SUMMARY:' + ice(EVT.title), 'LOCATION:' + ice(EVT.where), 'DESCRIPTION:' + ice(EVT.details + (url ? '\n\nSign up: ' + url : '')),
    url ? 'URL:' + url : '',
    'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:' + ice(EVT.title), 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).map(fold).join('\r\n');
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  a.download = 'crossover-' + CONFIG.newYear + '.ics';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){ URL.revokeObjectURL(a.href); }, 5000);
  toast('Calendar file downloaded. Open it to add the event 📅');
}
function copyText(s){
  var legacy = function(){
    var t = document.createElement('textarea');
    t.value = s; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.appendChild(t); t.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    t.remove();
    if (!ok) throw new Error('copy failed');
  };
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(s).catch(legacy);
  return new Promise(function(res){ legacy(); res(); });
}
document.querySelectorAll('[data-share-slot]').forEach(buildShare);
document.querySelectorAll('[data-cal-slot]').forEach(buildCal);
document.addEventListener('click', function(e){
  if (e.target.closest('[data-ics]')) { downloadIcs(); return; }
  var b = e.target.closest('[data-share]');
  if (!b) return;
  var url = pageUrl(), text = b.closest('[data-share-slot]').getAttribute('data-text');
  if (b.getAttribute('data-share') === 'native') {
    var data = { title: EVT.title, text: text };
    if (url) data.url = url;
    navigator.share(data).catch(function(err){
      if (!err || err.name !== 'AbortError') toast('Sharing isn’t available here. Try one of the other buttons.');
    });
  } else {
    copyText(url).then(function(){ toast('Link copied! Paste it anywhere 🔗'); }, function(){ toast('Couldn’t copy. The link is ' + url); });
  }
});

/* 11 ── The 2027 wall ───────────────────────────────────────────────────────
   Demo: notes live in this browser's localStorage (with a few example notes).
   Apps Script: uses the server functions getWall(), postWall(note), amenWall(id)
   from apps-script/Wall.gs. If they aren't there, the wall is hidden. */
var WALL_KEY = 'kp2b-wall', AMEN_KEY = 'kp2b-amens', WALL_PAGE = 12;
var wallLive = hasRun && typeof google.script.run.getWall === 'function';
var wall = [], wallShown = WALL_PAGE;
var PIN_COLS = [['#FFF1C9', '#FFC93C'], ['#FFE3EE', '#FF3E8A'], ['#E7EBFF', '#3A5BFF'], ['#DDF7EF', '#2EC4A0'], ['#FFFFFF', '#1B1035']];
function hashStr(s){ var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
function ago(ts){
  var s = (Date.now() - ts) / 1000;
  if (s < 60) return 'just now';
  if (s < 3600) return Math.floor(s / 60) + ' min ago';
  if (s < 86400) return Math.floor(s / 3600) + ' h ago';
  if (s < 604800) return Math.floor(s / 86400) + ' d ago';
  return new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}
function demoWall(){
  var saved = lsGet(WALL_KEY, null);
  if (saved) return saved;
  var t = Date.now();
  return [
    { id: 'ex1', ts: t - 6 * 60000,    name: 'Example', amens: 4, text: 'That 2027 would be the year my whole family comes to church together.' },
    { id: 'ex2', ts: t - 2 * 3600000,  name: '',        amens: 7, text: 'Peace of mind and a new job. Trusting God for both!' },
    { id: 'ex3', ts: t - 26 * 3600000, name: 'Example', amens: 2, text: 'To read my Bible every day this year, start to finish.' }
  ];
}
function renderWall(freshId){
  var mine = lsGet(AMEN_KEY, {}), box = $('wallNotes');
  box.innerHTML = wall.length ? wall.slice(0, wallShown).map(function(n, i){
    var c = PIN_COLS[hashStr(n.id) % PIN_COLS.length], r = (hashStr(n.id + 'r') % 7 - 3) * 0.8, on = !!mine[n.id];
    return '<article class="pin' + (n.id === freshId ? ' fresh' : '') + '" style="--bg:' + c[0] + ';--sh:' + c[1] + ';--r:' + r.toFixed(1) + 'deg;--k:' + Math.min(i, 11) + '">' +
      '<p>' + esc(n.text) + '</p>' +
      '<div class="pin-foot"><span><b>' + esc(n.name || 'Anonymous') + '</b> · <time data-ts="' + Number(n.ts) + '">' + ago(n.ts) + '</time></span>' +
      '<button type="button" class="amen' + (on ? ' on' : '') + '" data-amen="' + esc(n.id) + '" aria-pressed="' + on + '">🙏 Amen <b>' + (Number(n.amens) || 0) + '</b></button></div></article>';
  }).join('') : '<p class="pin-empty">Be the first to pin a prayer for ' + esc(CONFIG.newYear) + '.</p>';
  $('wallMore').classList.toggle('hidden', wall.length <= wallShown);
}
function loadWall(){
  if (!wallLive) { wall = demoWall(); renderWall(); return; }
  google.script.run.withSuccessHandler(function(list){ wall = list || []; renderWall(); }).withFailureHandler(function(){}).getWall();
}
function saveDemoWall(){ if (!wallLive) lsSet(WALL_KEY, wall); }

// If the wall <section> has been taken out of index.html, skip all of this.
// (Otherwise the first missing element would stop the script and the gate would never appear.)
var wallOnPage = !!($('wall') && $('wallForm') && $('wallNotes'));
if (!wallOnPage) { /* no wall on this page */ }
else if (hasRun && !wallLive) $('wall').classList.add('hidden');
else {
  loadWall();
  // The notes pop in one by one the first time the wall scrolls into view
  if ('IntersectionObserver' in window) {
    var wallIO = new IntersectionObserver(function(entries){
      if (!entries[0].isIntersecting) return;
      var box = $('wallNotes');
      box.classList.remove('wait'); box.classList.add('intro');
      setTimeout(function(){ box.classList.remove('intro'); }, 2000);
      wallIO.disconnect();
    }, { threshold: 0.15 });
    wallIO.observe($('wallNotes'));
  } else $('wallNotes').classList.remove('wait');

  // Live updates: refresh every 45 s while the home page is showing, and refresh the "5 min ago" labels every minute
  if (wallLive) setInterval(function(){ if (!document.hidden && !$('home').classList.contains('hidden')) loadWall(); }, 45000);
  setInterval(function(){
    document.querySelectorAll('#wallNotes time[data-ts]').forEach(function(t){ t.textContent = ago(Number(t.getAttribute('data-ts'))); });
  }, 60000);
  // Demo: a note posted in another tab appears here too
  window.addEventListener('storage', function(e){ if (e.key === WALL_KEY && !wallLive) loadWall(); });
}

if (wallOnPage) {
$('wallText').addEventListener('input', function(){ $('wallCount').textContent = $('wallText').value.length + ' / 140'; });
$('wallMore').addEventListener('click', function(){ wallShown += WALL_PAGE; renderWall(); });
$('wallForm').addEventListener('submit', function(e){
  e.preventDefault();
  var text = $('wallText').value.replace(/\s+/g, ' ').trim(), name = $('wallName').value.replace(/\s+/g, ' ').trim(), err = $('wallErr'), btn = $('wallBtn');
  err.classList.add('hidden');
  if (text.length < 3) { err.textContent = 'Write a few words first.'; err.classList.remove('hidden'); $('wallText').focus(); return; }
  btn.disabled = true;
  function done(n){
    btn.disabled = false;
    $('wallText').value = ''; $('wallCount').textContent = '0 / 140';
    if (n && n.pending) { toast('Thank you! Your note will appear once it has been approved 🙏'); return; }
    wall.unshift(n);
    renderWall(n.id);
    saveDemoWall();
    toast('Pinned to the wall 📌');
    var r = btn.getBoundingClientRect();
    confetti({ x: r.left + r.width / 2, y: r.top, n: 40, spread: 70, power: 0.8 });
  }
  if (!wallLive) { setTimeout(function(){ done({ id: 'd' + Date.now().toString(36), ts: Date.now(), name: name, text: text, amens: 0 }); }, 350); return; }
  google.script.run
    .withSuccessHandler(done)
    .withFailureHandler(function(er){ btn.disabled = false; err.textContent = (er && er.message) || 'Could not post. Please try again.'; err.classList.remove('hidden'); })
    .postWall({ text: text, name: name, website: $('wallWeb').value });
});
$('wallNotes').addEventListener('click', function(e){
  var b = e.target.closest('[data-amen]');
  if (!b) return;
  var id = b.getAttribute('data-amen'), mine = lsGet(AMEN_KEY, {}), n = null;
  if (mine[id]) { toast('You’ve already said Amen to this one 🙏'); return; }
  wall.forEach(function(x){ if (x.id === id) n = x; });
  if (!n) return;
  n.amens = (Number(n.amens) || 0) + 1;
  mine[id] = 1; lsSet(AMEN_KEY, mine);
  b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
  b.querySelector('b').textContent = n.amens;
  b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse');
  var plus = document.createElement('span');
  plus.className = 'plus1'; plus.textContent = '+1'; plus.setAttribute('aria-hidden', 'true');
  b.appendChild(plus);
  setTimeout(function(){ plus.remove(); }, 900);
  if (wallLive) google.script.run.withSuccessHandler(function(c){ if (typeof c === 'number') { n.amens = c; b.querySelector('b').textContent = c; } }).withFailureHandler(function(){}).amenWall(id);
  else saveDemoWall();
});
}   // end if (wallOnPage)

/* 12 ── Photo lightbox for the snapshots grid ───────────────────────────── */
var lbImgs = [].slice.call(document.querySelectorAll('#snapshots .photo img')), lbIdx = 0, lbReturn = null;
function lbUsable(img){ return img.src && img.style.display !== 'none'; }
function lbShow(i, dir){
  for (var tries = 0; tries < lbImgs.length; tries++) {   // skip any photo that failed to load
    lbIdx = (i + lbImgs.length) % lbImgs.length;
    if (lbUsable(lbImgs[lbIdx])) break;
    i += dir || 1;
  }
  var src = lbImgs[lbIdx], big = $('lbImg');
  big.classList.remove('in'); void big.offsetWidth; big.classList.add('in');
  big.src = src.currentSrc || src.src; big.alt = src.alt;
  $('lbCap').textContent = src.alt;
  $('lbNum').textContent = (lbIdx + 1) + ' / ' + lbImgs.length;
}
function openLb(i){
  if (!lbUsable(lbImgs[i])) return;
  lbReturn = document.activeElement;
  lbShow(i);
  $('lightbox').classList.remove('hidden');
  document.documentElement.style.overflow = 'hidden';
  $('lbClose').focus();
}
function closeLb(){
  $('lightbox').classList.add('hidden');
  document.documentElement.style.overflow = '';
  if (lbReturn && lbReturn.focus) lbReturn.focus();
}
lbImgs.forEach(function(img, i){
  var fig = img.parentNode;
  fig.classList.add('zoomable');
  fig.tabIndex = 0;
  fig.setAttribute('role', 'button');
  fig.setAttribute('aria-label', 'Open photo: ' + img.alt);
  fig.addEventListener('click', function(){ openLb(i); });
  fig.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(i); } });
});
$('lbClose').addEventListener('click', closeLb);
$('lbPrev').addEventListener('click', function(){ lbShow(lbIdx - 1, -1); });
$('lbNext').addEventListener('click', function(){ lbShow(lbIdx + 1, 1); });
$('lightbox').addEventListener('click', function(e){ if (e.target === this || e.target.classList.contains('lb-fig')) closeLb(); });
document.addEventListener('keydown', function(e){
  if ($('lightbox').classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLb();
  else if (e.key === 'ArrowLeft') lbShow(lbIdx - 1, -1);
  else if (e.key === 'ArrowRight') lbShow(lbIdx + 1, 1);
  else if (e.key === 'Tab') {   // keep focus inside the viewer
    var btns = [$('lbClose'), $('lbPrev'), $('lbNext')], at = btns.indexOf(document.activeElement);
    e.preventDefault();
    btns[(at + (e.shiftKey ? btns.length - 1 : 1)) % btns.length].focus();
  }
});
var lbTouchX = null;
$('lightbox').addEventListener('touchstart', function(e){ lbTouchX = e.touches[0].clientX; }, { passive: true });
$('lightbox').addEventListener('touchend', function(e){
  if (lbTouchX === null) return;
  var dx = e.changedTouches[0].clientX - lbTouchX;
  lbTouchX = null;
  if (Math.abs(dx) > 50) lbShow(lbIdx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
});

/* 9 ── Boot ────────────────────────────────────────────────────────────── */
renderGuests();
if (BOOT.bookingId && hasRun) { show('signup'); loadBooking(BOOT.bookingId); }
else if (BOOT.view === 'signup') { showForm(); show('signup'); }
else if (store('crossed')) show('home');
else show('gate');
