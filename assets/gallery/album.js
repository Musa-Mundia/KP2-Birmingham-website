/* ==========================================================================
   KP2 BIRMINGHAM · album pages (shared by every restyled album)
   Each page declares one ALBUM object: { title, date, folder, files, zip }.
   Optional: thumbs, a folder of small copies with the same file names, used for the grid.
   This file builds the grid, the viewer and the "Download all photos" zip.
   After an edit, bump ?v= in the album pages so phones fetch the new copy.
   ========================================================================== */
(function(){
  'use strict';
  var CDN = 'https://kp2-website-pz.b-cdn.net/media/';
  var $ = function(id){ return document.getElementById(id); };
  var files = ALBUM.files, total = files.length;
  var inFolder = function(folder, i){ return CDN + (folder + '/' + files[i]).split('/').map(encodeURIComponent).join('/'); };
  var url = function(i){ return inFolder(ALBUM.folder, i); };                        /* viewer and download */
  var tileUrl = function(i){ return inFolder(ALBUM.thumbs || ALBUM.folder, i); };    /* grid */
  var where = ALBUM.title + (ALBUM.date ? ', ' + ALBUM.date : '');
  var altFor = function(i){ return where + ': photo ' + (i + 1) + ' of ' + total; };

  /* ---- grid: one <img> per photo, loaded as you scroll to it ----
     The photos are full size, so a phone can't fetch forty at once. Only tiles on or
     near the screen are asked for, four at a time, top of the screen first. */
  var MAX_AT_ONCE = 4, busy = 0, waiting = [];
  function pump(){
    while (busy < MAX_AT_ONCE && waiting.length) {
      waiting.sort(function(a, b){ return a.i - b.i; });
      var job = waiting.shift(); busy++;
      job.img.onload = job.img.onerror = function(){ busy--; pump(); };
      job.img.src = tileUrl(job.i);
      if (seen) seen.unobserve(job.img);
    }
  }
  var seen = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){
    es.forEach(function(e){
      var i = Number(e.target.dataset.n);
      waiting = waiting.filter(function(j){ return j.i !== i; });
      if (e.isIntersecting) waiting.push({ i: i, img: e.target });
    });
    pump();
  }, { rootMargin: '500px 0px' }) : null;
  var grid = $('grid'), frag = document.createDocumentFragment();
  files.forEach(function(_, i){
    var b = document.createElement('button'), img = document.createElement('img');
    b.type = 'button'; b.className = 'tile'; b.dataset.i = i;
    b.setAttribute('aria-label', 'Open photo ' + (i + 1) + ' of ' + total);
    img.decoding = 'async'; img.width = 800; img.height = 600;
    img.alt = altFor(i); img.dataset.n = i;
    if (!seen) { img.loading = 'lazy'; img.src = tileUrl(i); }
    b.appendChild(img); frag.appendChild(b);
  });
  grid.appendChild(frag);
  if (seen) grid.querySelectorAll('img').forEach(function(img){ seen.observe(img); });
  $('photoCount').textContent = total + ' photos';

  /* ---- viewer: one image element, neighbours fetched ahead ---- */
  var lb = $('lb'), lbImg = $('lbImg'), at = 0, opener = null;
  function preload(i){ new Image().src = url((i + total) % total); }
  function show(i){
    at = (i + total) % total;
    lbImg.src = url(at); lbImg.alt = altFor(at);
    $('lbCap').textContent = ALBUM.title + (ALBUM.date ? ' · ' + ALBUM.date : '');
    $('lbCount').textContent = (at + 1) + ' / ' + total;
    $('live').textContent = 'Photo ' + (at + 1) + ' of ' + total;
    preload(at + 1); preload(at - 1);
  }
  function openAt(i, from){
    opener = from; show(i);
    lb.setAttribute('open', ''); document.body.classList.add('lb-open'); $('lbClose').focus();
  }
  function closeLb(){
    lb.removeAttribute('open'); document.body.classList.remove('lb-open');
    lbImg.removeAttribute('src');
    if (opener) opener.focus();
  }
  grid.addEventListener('click', function(e){
    var t = e.target.closest('.tile'); if (t) openAt(Number(t.dataset.i), t);
  });
  $('lbClose').addEventListener('click', closeLb);
  $('lbPrev').addEventListener('click', function(){ show(at - 1); });
  $('lbNext').addEventListener('click', function(){ show(at + 1); });
  lb.addEventListener('click', function(e){ if (e.target === lb) closeLb(); });

  document.addEventListener('keydown', function(e){
    if (!lb.hasAttribute('open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeLb(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
    else if (e.key === 'Home') { e.preventDefault(); show(0); }
    else if (e.key === 'End') { e.preventDefault(); show(total - 1); }
    else if (e.key === 'Tab') {
      var f = lb.querySelectorAll('button'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  var x0 = null;
  lb.addEventListener('touchstart', function(e){ x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  lb.addEventListener('touchend', function(e){
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ---- download all: the zip tools load on the first press only ---- */
  var btn = $('dlBtn'), lbl = $('dlLabel'), idle = lbl.textContent;
  function script(src){
    return new Promise(function(res, rej){
      var s = document.createElement('script');
      s.src = src; s.onload = res; s.onerror = function(){ rej(new Error('Could not load ' + src)); };
      document.head.appendChild(s);
    });
  }
  btn.addEventListener('click', async function(){
    btn.disabled = true;
    try {
      lbl.textContent = 'Preparing…';
      if (!window.JSZip) await script('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
      if (!window.saveAs) await script('https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js');
      var zip = new JSZip(), ok = 0, failed = 0;
      for (var i = 0; i < total; i++) {
        lbl.textContent = 'Downloading ' + (i + 1) + ' of ' + total;
        try {
          var r = await fetch(url(i));
          if (!r.ok) throw new Error(r.status);
          zip.file(files[i], await r.blob()); ok++;
        } catch (err) { failed++; console.error('Photo skipped:', files[i], err); }
      }
      if (!ok) throw new Error('No photos could be downloaded');
      lbl.textContent = 'Zipping…';
      /* photos are already compressed, so storing them is quicker and no bigger */
      saveAs(await zip.generateAsync({ type: 'blob', compression: 'STORE' }), ALBUM.zip);
      lbl.textContent = failed ? ok + ' saved, ' + failed + ' skipped' : 'Saved';
    } catch (err) {
      lbl.textContent = 'Download failed. Try again'; console.error(err);
    } finally {
      setTimeout(function(){ lbl.textContent = idle; btn.disabled = false; }, 4000);
    }
  });
})();
