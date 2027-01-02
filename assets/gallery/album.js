/* ==========================================================================
   KP2 BIRMINGHAM · album pages (shared by every restyled album)
   Each page declares one ALBUM object: { title, date, folder, files, zip }.
   Optional: thumbs, a folder of small copies with the same file names, used for the grid.
   An album whose zip already sits on the CDN links to it straight from the page with
   <a class="dl" href="...">, and needs none of the zip code below; one that has no
   #dlBtn at all simply offers the per-photo save in the viewer.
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
      /* `let`, not `var`: these handlers close over `job`, and a function-scoped
         binding would give every one of them the last job of the batch. */
      let job = waiting.shift(); busy++;
      job.img.onload = function(){ busy--; pump(); };
      /* a photo the CDN won't give us must look different from one still on its way,
         and must not open an empty viewer when it is tapped */
      job.img.onerror = function(){
        var img = job.img, tile = img.parentNode;
        var tries = Number(img.dataset.tries || 0) + 1;
        img.dataset.tries = tries;
        img.removeAttribute('src');
        if (tries < 2 && seen) {
          seen.observe(img);            /* one quiet retry when it next comes into view */
        } else if (tile) {
          /* aria-disabled, not disabled: a keyboard or screen-reader visitor must still
             reach it, hear that it failed, and be able to ask for it again */
          tile.classList.add('tile-missing');
          tile.setAttribute('aria-disabled', 'true');
          tile.setAttribute('aria-label', 'Photo ' + (job.i + 1) + ' could not be loaded. Activate to try again.');
        }
        busy--; pump();
      };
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
  /* the viewer announces the photo when it has actually arrived, not when asked for */
  lbImg.addEventListener('load', function(){
    lb.removeAttribute('aria-busy');
    $('live').textContent = 'Photo ' + (at + 1) + ' of ' + total;
  });
  lbImg.addEventListener('error', function(){
    lb.removeAttribute('aria-busy');
    $('live').textContent = 'Photo ' + (at + 1) + ' did not load. Try the next one, or reload the page.';
  });
  function show(i){
    at = (i + total) % total;
    lb.setAttribute('aria-busy', 'true');
    lbImg.src = url(at); lbImg.alt = altFor(at);
    $('lbCap').textContent = ALBUM.title + (ALBUM.date ? ' · ' + ALBUM.date : '');
    $('lbCount').textContent = (at + 1) + ' / ' + total;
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
    var t = e.target.closest('.tile'); if (!t) return;
    var i = Number(t.dataset.i);
    if (t.classList.contains('tile-missing')) {       /* ask the CDN for that one again */
      var img = t.querySelector('img');
      t.classList.remove('tile-missing');
      t.removeAttribute('aria-disabled');
      t.setAttribute('aria-label', 'Open photo ' + (i + 1) + ' of ' + total);
      img.dataset.tries = 0;
      $('live').textContent = 'Trying photo ' + (i + 1) + ' again…';
      waiting.push({ i: i, img: img }); pump();
      return;
    }
    openAt(i, t);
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

  /* ---- save the one photo you are looking at ----
     The photos live on another host, so a plain download link would only open them in
     a tab. The CDN allows cross-origin reads, so fetch the bytes and hand them to the
     browser under a name that says which album they came from. Albums whose page has
     no save button simply skip all of this. */
  var saveBtn = $('lbSave');
  if (saveBtn) {
    saveBtn.addEventListener('click', async function(){
      if (saveBtn.dataset.busy) return;
      saveBtn.dataset.busy = '1';
      var i = at;
      var ext = (files[i].match(/\.[a-z0-9]+$/i) || ['.jpg'])[0];
      var name = (ALBUM.zip || 'kp2-photo').replace(/\.zip$/i, '') + '-' + String(i + 1) + ext;
      $('live').textContent = 'Saving photo ' + (i + 1) + ' of ' + total + '…';
      try {
        var r = await fetch(url(i));
        if (!r.ok) throw new Error(r.status);
        var href = URL.createObjectURL(await r.blob());
        var a = document.createElement('a');
        a.href = href; a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function(){ URL.revokeObjectURL(href); }, 20000);
        $('live').textContent = 'Photo ' + (i + 1) + ' saved.';
      } catch (err) {
        console.error('Could not save photo:', files[i], err);
        window.open(url(i), '_blank', 'noopener');
        $('live').textContent = 'That photo could not be saved here, so it opened in a new tab. Press and hold it to save it.';
      } finally {
        delete saveBtn.dataset.busy;
      }
    });
  }

  var x0 = null;
  lb.addEventListener('touchstart', function(e){ x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  lb.addEventListener('touchend', function(e){
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ---- download all: the zip tools load on the first press only ---- */
  var btn = $('dlBtn'), lbl = $('dlLabel');
  if (!btn || !lbl) return;               /* an album may offer per-photo saving only */
  var idle = lbl.textContent;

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
