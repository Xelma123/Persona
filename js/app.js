/* Sunumun beyni: giriş, menü, sahneler, geçişler, dokunmatik + klavye.
   Akıllı tahtaların eski tarayıcılarında da çalışsın diye yeni JS
   özelliklerinden (?. ?? replaceChildren vb.) kaçınıldı. */
(function () {
  'use strict';
  var D = window.SUNUM || { bolumler: [] };
  var B = D.bolumler || [];
  var E = D.etiket || {};
  var G = D.giris || {};

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pad(n) { n = String(n); return n.length < 2 ? '0' + n : n; }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function rn(t, o) { return RN.build(t, o); }
  function kids(el) { while (el.firstChild) el.removeChild(el.firstChild); for (var i = 1; i < arguments.length; i++) if (arguments[i]) el.appendChild(arguments[i]); }
  function fill(t) { return String(t == null ? '' : t).replace(/\{sunan\}/g, D.sunan || '[adın]'); }
  function restartClass(el, c) { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); }

  /* Web Animations yoksa ya da "finished" desteklenmiyorsa süre kadar bekler */
  function anim(el, frames, opt) {
    var total = (opt.duration || 0) + (opt.delay || 0) + 40;
    if (!el.animate) return sleep(total);
    var a = el.animate(frames, opt);
    return new Promise(function (res) {
      var done = false;
      function fin() { if (!done) { done = true; res(a); } }
      a.onfinish = fin;
      setTimeout(fin, total + 120);
    });
  }

  /* ---------------------------------------------- ölçekleme */
  var stage = $('#stage');
  var SCALE = 1;
  function fit() {
    var w = window.innerWidth || document.documentElement.clientWidth;
    var h = window.innerHeight || document.documentElement.clientHeight;
    if (!w || !h) { requestAnimationFrame(fit); return; }
    SCALE = Math.min(w / 1920, h / 1080);
    stage.style.transform = 'translate(-50%,-50%) scale(' + SCALE + ')';
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', fit);
  window.addEventListener('load', fit);
  fit();

  /* ---------------------------------------------- yükleyici
     İnternetten açılınca yüzlerce kare aynı anda istenirse hepsi birlikte geç iner.
     Kareler sunum sırasına göre (önce menü açılışı, sonra 1., 2. bölüm…) aynı anda
     6 tane indirilir; girişte yüzde görünür, her şey inince SUNUMA BAŞLA açılır. */
  var LOADER = { q: [], total: 0, done: 0, busy: 0, finished: false };
  function want(url, prio) {
    var im = new Image();
    LOADER.q.push({ im: im, url: url, prio: prio });
    LOADER.total++;
    return im;
  }
  function loaderPump() {
    while (LOADER.busy < 6 && LOADER.q.length) {
      (function (it) {
        LOADER.busy++;
        var fin = function () { LOADER.busy--; LOADER.done++; loaderUI(); loaderPump(); };
        it.im.onload = function () { predecode(it.im); fin(); };
        it.im.onerror = fin;
        it.im.src = it.url;
      })(LOADER.q.shift());
    }
    if (!LOADER.q.length && !LOADER.busy && !LOADER.finished) { LOADER.finished = true; loaderUI(); }
  }
  function loaderGo() {
    LOADER.q.sort(function (a, b) { return a.prio - b.prio; });
    loaderUI(); loaderPump();
  }
  function loaderUI() {
    var h = $('#iHint'), b = $('#iStart');
    if (!h || !b) return;
    if (LOADER.finished) { h.textContent = G.ipucu || 'DOKUN ya da ENTER'; b.classList.remove('loading'); return; }
    h.textContent = 'YÜKLENİYOR %' + Math.floor(LOADER.done * 100 / Math.max(1, LOADER.total));
    b.classList.add('loading');
  }

  var st = { scr: 'intro', mode: 'menu', sel: 0, sec: 0, busy: false, notes: false, t0: 0 };
  function show(id) {
    $$('.screen').forEach(function (s) { s.classList.toggle('active', s.id === id); });
    st.scr = id;
  }

  /* ================================================ GİRİŞ */
  (function buildIntro() {
    var still = $('#iStill'), vid = $('#iVid');
    still.onerror = function () { still.style.display = 'none'; };
    still.src = G.logo || 'assets/menu/intro-still.jpg';
    if (G.video) {
      vid.muted = true;
      vid.setAttribute('muted', '');
      vid.addEventListener('playing', function () { vid.classList.add('ready'); });
      vid.addEventListener('error', function () { vid.style.display = 'none'; });
      vid.src = G.video;
      var p = vid.play(); if (p && p.catch) p.catch(function () {});
    }
    var tag = $('#iTag');
    if (D.sinav) tag.insertAdjacentHTML('beforeend', '<span class="tg">' + esc(D.sinav) + '</span>');
    if (D.sunan) tag.insertAdjacentHTML('beforeend', '<span class="tg w">SUNAN: ' + esc(D.sunan) + '</span>');
    $('#iStart').appendChild(rn(G.buton || 'SUNUMA BAŞLA', { mode: 'box', seed: 'start', rot: 8, mixCase: false }));
    $('#iHint').textContent = G.ipucu || 'DOKUN ya da ENTER';
    $('#intro').addEventListener('click', start);
  })();

  function start() {
    if (st.scr !== 'intro' || st.busy) return;
    /* kareler inmeden başlarsa geçişler oynamaz: yükleme bitene kadar bekle */
    if (!LOADER.finished) { toast('YÜKLENİYOR %' + Math.floor(LOADER.done * 100 / Math.max(1, LOADER.total)) + ' · BİRAZ BEKLE'); return; }
    st.busy = true;
    SFX.unlock();
    SFX.play('baslat');
    if (D.tamEkran !== false) goFull();
    $('#intro').classList.add('go');
    sleep(380).then(function () {
      st.t0 = Date.now();
      if (seqReady('open')) {
        return playSeq('open', { full: true, swap: function () { show('main'); enterMenu(); var iv = $('#iVid'); if (iv.pause) iv.pause(); } })
      }
      return wipe($('#wipe'), function () { show('main'); enterMenu(); });
    }).then(function () { SFX.startMusic(); st.busy = false; });
  }

  /* ================================================ ANA EKRAN */
  /* Sol panelin sağ kenarı (sahne koordinatları) */
  var EDGE = [[1060, 0], [1040, 190], [1130, 230], [1130, 330], [1080, 390], [1030, 560], [1000, 770], [930, 1080]];
  /* Menü yazılarının sağ kenarı ve satırı */
  var POS = [[990, 96], [1046, 190], [1066, 284], [1030, 378], [990, 472], [966, 566], [952, 660], [930, 754]];
  function posOf(i) { return POS[i] || [930, 96 + i * 94]; }

  (function buildMain() {
    $('#pEdge1').setAttribute('points', EDGE.map(function (p) { return p.join(','); }).join(' '));
    $('#pEdge2').setAttribute('points', EDGE.map(function (p) { return (p[0] + 18) + ',' + p[1]; }).join(' '));
    $('#bgFb').innerHTML = ART.emblem();
    $('#bgShot').onerror = function () { this.style.display = 'none'; };
    /* sağ taraf oyundaki hâliyle kalır; Türkçe kutular yalnız istenirse */
    if (!D.menuYazilari) $('#main').classList.add('orig');

    kids($('#oS1'), rn(E.ust1 || 'BU SUNUM', { mode: 'ink', seed: 'o1', rot: 6, mixCase: false }));
    kids($('#oS2'), rn(E.ust2 || 'KALBİNİZİ ÇALACAK', { mode: 'ink', seed: 'o2', rot: 6, mixCase: false }));
    $('#oPh').textContent = E.ekip || 'KALP HIRSIZLARI';

    var items = $('#pItems');
    var fs = B.length > 8 ? Math.round(78 * 8 / B.length) : 78;
    B.forEach(function (b, i) {
      var p = posOf(i);
      var mi = document.createElement('div');
      mi.className = 'mi';
      mi.style.cssText = 'width:' + (p[0] - 40) + 'px;top:' + p[1] + 'px;--i:' + i + ';font-size:' + fs + 'px';
      var inn = document.createElement('div');
      inn.className = 'mi-in';
      inn.appendChild(rn(b.ad, { mode: 'out', seed: 'menu' + i, rot: 6 }));
      mi.appendChild(inn);
      mi.addEventListener('mouseenter', function () { if (st.scr === 'main' && st.mode === 'menu' && !st.busy && !touchMode) select(i); });
      mi.addEventListener('click', function (e) {
        e.stopPropagation();
        if (st.scr !== 'main' || st.mode !== 'menu' || st.busy) return;
        if (i !== st.sel) { select(i); st.busy = true; sleep(230).then(function () { st.busy = false; openScene(i); }); }
        else openScene(i);
      });
      items.appendChild(mi);
    });

    $('#pTimeL').textContent = E.sure || 'SÜRE';
    if (D.sureGoster === false) $('#pTime').classList.add('off');

    $('#oPrev').addEventListener('click', function (e) { e.stopPropagation(); goPrev(); });
    $('#oNext').addEventListener('click', function (e) { e.stopPropagation(); goNext(); });

    var lastWheel = 0;
    $('#main').addEventListener('wheel', function (e) {
      if (st.scr !== 'main' || st.mode !== 'menu' || st.busy) return;
      var now = Date.now();
      if (now - lastWheel < 90) return;
      lastWheel = now;
      select(st.sel + (e.deltaY > 0 ? 1 : -1));
    }, { passive: true });

    /* kaydırma (swipe): sola kaydır = ileri, sağa kaydır = geri */
    var tx = 0, ty = 0, tt = 0;
    $('#main').addEventListener('touchstart', function (e) { var t = e.changedTouches[0]; tx = t.clientX; ty = t.clientY; tt = Date.now(); }, { passive: true });
    $('#main').addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty;
      if (Date.now() - tt > 700 || Math.abs(dx) < 90 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      if (dx < 0) goNext(); else goPrev();
    }, { passive: true });
  })();

  var touchMode = false;
  window.addEventListener('touchstart', function () { touchMode = true; }, { passive: true });

  function setOverlays() {
    var menu = st.mode === 'menu';
    var i = menu ? st.sel : st.sec, b = B[i] || {};
    $('#oT1').textContent = menu ? (E.menu || 'MENÜ') : ('SAHNE ' + pad(i + 1) + '/' + pad(B.length));
    $('#oT2').textContent = menu ? (E.menuAlt || 'BİR SAHNE SEÇ') : b.ad;
    restartClass($('#oTag'), 'flip');
    kids($('#oNum'), rn(pad(i + 1), { mode: 'out', seed: 'num' + i, rot: 8, mixCase: false, cls: 'pop' }));
    kids($('#oC1'), rn(E.komut || 'SAHNE', { mode: 'out', seed: 'cmd', rot: 5, cls: menu ? '' : 'pop' }));
    $('#oC2').textContent = b.aciklama || '';
    if (!menu) {
      $('#oH1').textContent = 'SAHNE ' + pad(i + 1) + ' / ' + pad(B.length);
      kids($('#oH2'), rn(b.ad, { mode: 'out', seed: 'head' + i, rot: 5, cls: 'pop' }));
    }
    restartClass($('#oC2'), 'flip');
    $('#pMark').textContent = pad(i + 1);
    $('#oPrev').style.visibility = (menu && st.sel === 0) ? 'hidden' : '';
    if (st.notes) updateNotes();
  }

  function select(i, silent) {
    if (!B.length) return;
    i = (i + B.length) % B.length;
    if (i === st.sel && W.cur) return;
    st.sel = i;
    $$('.mi').forEach(function (m, k) { m.classList.toggle('sel', k === i); });
    if (!silent) SFX.play('imlec');
    setOverlays();
    wedgeTo(i);
  }

  /* ---- boştaki arka plan: ileri-geri döngü (titremesiz)
     Kareler 0 → son → 0 gider; uçlarda hız sıfıra inip yön yumuşakça döner,
     ara konumlarda iki komşu kare harmanlanır. Ana menüde ve her alt menüde kullanılır. */
  function loadFrames(dir, n, prio) {
    var arr = [];
    for (var q = 1; q <= n; q++) arr.push(want(dir + pad(q) + '.jpg', prio));
    return arr;
  }
  function makeLoop(cvSel, isActive) {
    var L = { frames: null, raf: 0, t0: 0, last: 0, T: 2600 };
    function tick(now) {
      if (!L.frames || !isActive()) { L.raf = 0; return; }
      L.raf = requestAnimationFrame(tick);
      if (now - L.last < 32 || !framesReady(L.frames)) return;
      L.last = now;
      var cv = $(cvSel), ctx = cv.getContext('2d'), N = L.frames.length;
      var ph = ((now - L.t0) % L.T) / L.T;
      var pos = (1 - Math.cos(ph * 2 * Math.PI)) / 2 * (N - 1);
      var i = Math.floor(pos), f = pos - i, j = Math.min(N - 1, i + 1);
      ctx.globalAlpha = 1;
      ctx.drawImage(L.frames[i], 0, 0, 1920, 1080);
      if (f > 0.02) { ctx.globalAlpha = f; ctx.drawImage(L.frames[j], 0, 0, 1920, 1080); ctx.globalAlpha = 1; }
      if (!cv.classList.contains('on')) cv.classList.add('on');
    }
    L.start = function (frames) {
      if (!frames || frames.length < 2) return;
      L.frames = frames;
      /* yavaş, yumuşak salınım: kare sayısına göre süre (en az 2,4 sn) */
      L.T = Math.max(2400, (frames.length - 1) * 33.37 * 2 * 2.6);
      L.t0 = performance.now();
      if (!L.raf) L.raf = requestAnimationFrame(tick);
    };
    L.stop = function () { L.frames = null; $(cvSel).classList.remove('on'); };
    return L;
  }
  /* bölümün menüdeki sırası (yükleme önceliği için) */
  function secIdx(alt) { for (var i = 0; i < B.length; i++) if (B[i].alt === alt) return i; return 9; }
  var IDLE_MAIN = loadFrames('assets/menu/idle/', 20, 1);
  var mainLoop = makeLoop('#bgCv', function () { return st.scr === 'main'; });
  var subLoop = makeLoop('#subCv', function () { return st.scr === 'sub'; });
  var IDLE_SUB = {};
  Object.keys(window.SAHNELER || {}).forEach(function (k) {
    var sc = window.SAHNELER[k];
    if (sc.idle) IDLE_SUB[k] = loadFrames('assets/menu/idle/' + k + '/', sc.idle, 11 + secIdx(k) * 3);
  });
  function startIdle() { if (!mainLoop.raf) mainLoop.start(IDLE_MAIN); }

  function enterMenu() {
    startIdle();
    st.mode = 'menu';
    $('#panel').classList.remove('scene'); $('#main').classList.remove('scene');
    $('#wedge').classList.remove('off');
    $$('.mi').forEach(function (m, k) { m.classList.toggle('sel', k === st.sel); m.classList.remove('go'); restartClass(m, 'mi'); });
    setOverlays();
    W.cur = null;
    wedgeTo(st.sel, 260);
    SFX.duck(false);
  }

  /* ------------------------------------------------ kırmızı imleç */
  var W = { svg: $('#wedge'), polys: $$('#wedge polygon'), cur: null, from: null, to: null, t0: 0, jit: null, jt: 0, raf: 0 };
  function easeOutBack(t) { var c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  function wedgeGeom(i) {
    var m = $$('.mi')[i];
    if (!m) return null;
    var inn = m.querySelector('.mi-in');
    var R = m.offsetLeft + m.offsetWidth, w = inn.offsetWidth, cy = m.offsetTop + m.offsetHeight / 2;
    var L = R - w * 1.15;
    return [
      [[L - 70, cy + 8], [1290, 300], [1240, 560]],
      [[L - 22, cy + 6], [1190, 360], [1160, 500]],
      [[L - 104, cy - 24], [L - 44, cy - 2], [L - 90, cy + 24]]
    ];
  }
  function wedgeTo(i, delay) {
    var g = wedgeGeom(i);
    if (!g) return;
    W.from = W.cur ? W.cur.map(function (t) { return t.map(function (p) { return p.slice(); }); })
                   : g.map(function (t) { return t.map(function (p) { return [p[0] + 700, p[1] - 120]; }); });
    W.to = g;
    W.t0 = performance.now() + (delay || 0);
    if (!W.raf) W.raf = requestAnimationFrame(wedgeLoop);
  }
  function wedgeLoop(now) {
    if (st.scr !== 'main' || st.mode !== 'menu') { W.raf = 0; return; }
    var t = Math.max(0, Math.min(1, (now - W.t0) / 170)), e = easeOutBack(t);
    if (!W.jit || now - W.jt > 90) {
      W.jt = now;
      W.jit = W.to.map(function (tri, a) { return tri.map(function () { var k = a === 2 ? 3 : 6; return [(Math.random() * 2 - 1) * k, (Math.random() * 2 - 1) * k]; }); });
    }
    W.cur = W.to.map(function (tri, a) { return tri.map(function (p, b) { var f = W.from[a][b]; return [f[0] + (p[0] - f[0]) * e, f[1] + (p[1] - f[1]) * e]; }); });
    W.polys.forEach(function (poly, a) {
      poly.setAttribute('points', W.cur[a].map(function (p, b) { return (p[0] + W.jit[a][b][0]).toFixed(1) + ',' + (p[1] + W.jit[a][b][1]).toFixed(1); }).join(' '));
    });
    W.raf = requestAnimationFrame(wedgeLoop);
  }

  /* ------------------------------------------------ geçişler */
  function wipe(host, swap) {
    host.classList.add('on');
    var bands = $$('.b', host), sk = ' skewX(-16deg)', made = [];
    return Promise.all(bands.map(function (b, i) {
      return anim(b, [{ transform: 'translateX(-140%)' + sk }, { transform: 'translateX(0)' + sk }],
        { duration: 280, delay: i * 55, easing: 'cubic-bezier(.75,0,.25,1)', fill: 'both' }).then(function (a) { made.push(a); });
    })).then(function () {
      if (swap) swap();
      return sleep(60);
    }).then(function () {
      return Promise.all(bands.map(function (b, i) {
        return anim(b, [{ transform: 'translateX(0)' + sk }, { transform: 'translateX(140%)' + sk }],
          { duration: 300, delay: (bands.length - 1 - i) * 55, easing: 'cubic-bezier(.75,0,.25,1)', fill: 'both' }).then(function (a) { made.push(a); });
      }));
    }).then(function () {
      host.classList.remove('on');
      made.forEach(function (a) { if (a && a.cancel) a.cancel(); });
    });
  }

  /* ------------------------------------------------ oyunun gerçek geçişleri (kare kare) */
  /* n: kare sayısı, at: arkadaki ekranın değiştiği kare.
     open/enter: "at" karesine kadar TAM EKRAN, sonra yalnız sağ tarafta biter.
     back: baştan sona yalnız sağ tarafta oynar. */
  var SEQ = { open: { n: 19, at: 10 }, enter: { n: 14, at: 7 }, back: { n: 9, at: 5 } };
  var FR = {};
  Object.keys(SEQ).forEach(function (k) {
    FR[k] = [];
    for (var n = 1; n <= SEQ[k].n; n++) FR[k].push(want('assets/menu/seq/' + k + '/' + pad(n) + '.jpg', k === 'open' ? 0 : 90));
  });
  function seqReady(k) { return FR[k] && FR[k].every(function (im) { return im.complete && im.naturalWidth > 0; }); }

  function playSeq(k, o) {
    o = o || {};
    var frames = FR[k], n = frames.length, at = SEQ[k].at;
    var full = $('#fx'), right = $('#fxRight');
    var fctx = full.getContext('2d'), rctx = right.getContext('2d');
    var swapped = false, inFull = !!o.full;
    right.style.opacity = '1';
    if (inFull) { full.style.opacity = '1'; full.classList.add('on'); }
    else right.classList.add('on');
    return new Promise(function (res) {
      var t0 = 0, last = -1;
      function draw(f) {
        if (inFull) fctx.drawImage(frames[f], 0, 0, 1920, 1080);
        else rctx.drawImage(frames[f], 0, 0, 1920, 1080);
      }
      function tick(now) {
        if (!t0) t0 = now;
        var f = Math.min(n - 1, Math.floor((now - t0) / 33.37));
        if (f !== last) {
          if (!swapped && f >= at) {
            swapped = true;
            if (inFull) { rctx.drawImage(frames[f], 0, 0, 1920, 1080); right.classList.add('on'); }
            if (o.swap) o.swap();
            if (inFull) { inFull = false; full.classList.remove('on'); }
          }
          draw(f); last = f;
        }
        if (now - t0 < n * 33.37) requestAnimationFrame(tick);
        else {
          if (!swapped && o.swap) o.swap();
          anim(right, [{ opacity: 1 }, { opacity: 0 }], { duration: o.fade || 220, easing: 'ease-out', fill: 'forwards' })
            .then(function (a) { right.classList.remove('on'); if (a && a.cancel) a.cancel(); right.style.opacity = ''; res(true); });
        }
      }
      requestAnimationFrame(tick);
    });
  }

  /* ================================================ ALT MENÜ SAHNELERİ */
  var SC = window.SAHNELER || {};
  var SCF = {};
  B.forEach(function (b) {
    var sc = SC[b.alt];
    if (!sc || SCF[b.alt]) return;
    var arr = [];
    var pr = 10 + secIdx(b.alt) * 3;
    for (var n = 1; n <= sc.n; n++) arr.push(want('assets/menu/sc/' + sc.seq + '/' + pad(n) + '.jpg', pr));
    SCF[b.alt] = arr;
    want(sc.bg, pr);
    /* sahnedeki fotoğraflar (videoların yedek kareleri dahil) */
    (sc.els || []).forEach(function (e) {
      if (e[0] === 'foto' && e[6] && e[6].src) want(e[6].src.replace(/\.mp4$/i, '.jpg'), pr + 1);
    });
  });
  loaderGo();
  /* kareler ilk geçişte takılmasın diye önceden çözülür */
  function predecode(im) {   /* yüklendikten sonra çağrılır */
    if (im.decode) { im.decode().catch(function () {}); return; }
    try { var c = document.createElement('canvas'); c.width = c.height = 2; c.getContext('2d').drawImage(im, 0, 0, 2, 2); } catch (e) {}
  }
  function framesReady(arr) { return arr && arr.every(function (im) { return im.complete && im.naturalWidth > 0; }); }

  /* kareleri bir tuvalde 30 fps oynatır: from→to (tersten de olabilir).
     onFrame(k): o an gösterilen karenin sırası */
  function playFrames(arr, o) {
    var c = o.canvas, ctx = c.getContext('2d');
    var a = o.from != null ? o.from : 0, b = o.to != null ? o.to : arr.length - 1;
    var dir = b >= a ? 1 : -1, n = Math.abs(b - a) + 1;
    return new Promise(function (res) {
      var t0 = 0, last = -1;
      function tick(now) {
        if (!t0) t0 = now;
        var step = Math.min(n - 1, Math.floor((now - t0) / 33.37));
        if (step !== last) {
          var k = a + dir * step;
          ctx.drawImage(arr[k], 0, 0, 1920, 1080);
          last = step;
          if (o.onFrame) o.onFrame(k);
        }
        if (now - t0 < n * 33.37) requestAnimationFrame(tick); else res();
      }
      requestAnimationFrame(tick);
    });
  }
  function fadeFx(ms) {
    var c = $('#fx');
    return anim(c, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'ease-out', fill: 'forwards' })
      .then(function (a) { c.classList.remove('on'); if (a && a.cancel) a.cancel(); c.style.opacity = ''; });
  }

  /* ---- sahne öğelerini çiz */
  function fitText(el, min) {
    var fs = parseFloat(el.style.fontSize) || parseFloat(getComputedStyle(el).fontSize);
    for (var g = 0; g < 16 && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1) && fs > (min || 14); g++) {
      fs *= 0.92; el.style.fontSize = fs + 'px';
    }
  }
  function ovEl(spec, k, ctx) {
    var t = spec[0], x = spec[1], y = spec[2], w = spec[3], h = spec[4], r = spec[5], o = spec[6] || {};
    var d = document.createElement('div');
    d.className = 'ov';
    d.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;--r:' + (r || 0) + 'deg;--i:' + k;
    if (o.bg) d.style.background = o.bg;
    if (o.fg) d.style.color = o.fg;
    if (o.clip) { d.style.clipPath = o.clip; d.style.webkitClipPath = o.clip; }
    if (t === 'b') {
      if (o.f) d.classList.add('f-' + o.f);
      if (o.it) d.classList.add('it');
      if (o.a === 'l') d.classList.add('l');
      if (o.r) d.classList.add('pill');
      if (o.s) d.style.fontSize = o.s + 'px';
      if (o.t) d.textContent = o.t;
    } else if (t === 'pr') {
      d.classList.add('pr');
      if (o.bg && o.bg !== '#000') d.classList.add('red');
      d.innerHTML = '<span class="sub">' + esc(o.sub) + '</span><span class="main">' + esc(o.t) + '</span>';
    } else if (t === 'row') {
      d.classList.add('row');
      if (o.bg && o.bg !== '#000') d.classList.add('red');
      d.innerHTML = '<span class="stamp">' + esc(o.stamp) + '</span><span class="txt">' + esc(o.t) + '</span><span class="grade">' + esc(o.grade || '') + '</span>';
    } else if (t === 'panel') {
      d.classList.add('panel');
      var html = '';
      if (o.title) html += '<div class="p-title"></div>';
      if (o.ill) html += '<div class="p-ill">' + ART.scene(o.ill) + (ctx.gorsel ? '<img src="' + esc(ctx.gorsel) + '" alt="" onerror="this.parentNode.removeChild(this)">' : '') + '</div>';
      if (o.t) html += '<div class="p-txt">' + esc(o.t) + '</div>';
      d.innerHTML = html;
      if (o.title) d.querySelector('.p-title').appendChild(rn(o.title, { mode: 'box', seed: 'pt' + o.title, rot: 7, mixCase: false }));
    } else if (t === 'ill') {
      d.classList.add('ill');
      d.innerHTML = '<div class="in">' + ART.scene(o.key) + (ctx.gorsel ? '<img src="' + esc(ctx.gorsel) + '" alt="" onerror="this.parentNode.removeChild(this)">' : '') + '</div>';
    } else if (t === 'sahne') {
      d.classList.add('sahne');
      /* sade: büyük SAHNE + tek satır "06 / 08 · KALP HIRSIZLARI" (yorum cümlesi yok) */
      d.innerHTML = '<div class="s-big"></div><div class="s-no">' + esc(pad(ctx.i + 1) + ' / ' + pad(B.length) + ' · ' + ctx.b.ad) + '</div>';
      d.querySelector('.s-big').appendChild(rn(E.komut || 'SAHNE', { mode: 'out', seed: 'cmd', rot: 5 }));
    } else if (t === 'rn') {
      d.classList.add('rnw');
      if (o.sel) d.classList.add('sel');
      /* al:'l' → x sol kenardır (varsayılan: x sağ kenar); pop → harfler tek tek düşer */
      d.style.cssText = (o.al === 'l' ? 'left:' + x : 'right:' + (1920 - x)) + 'px;top:' + y + 'px;--r:' + (r || 0) + 'deg;--i:' + k +
        ';font-size:' + (o.s || 80) + 'px' + (o.pop ? ';--d0:' + (o.pop | 0) + 'ms' : '');
      d.appendChild(rn(o.t, { mode: o.mode || 'out', seed: 'sys' + o.t, rot: 6, cls: o.pop ? 'pop' : '' }));
    } else if (t === 'foto') {
      /* oyundaki ekran görüntüsü kartları gibi: beyaz çerçeve, siyah kontur, gölge.
         .mp4 ise sessiz döngüde oynar; dosya yoksa kartta hangi dosyanın konacağı yazar */
      d.classList.add('foto');
      var isVid = /\.mp4$/i.test(o.src || '');
      var media = isVid
        ? '<video src="' + esc(o.src) + '" poster="' + esc(o.src.replace(/\.mp4$/i, '.jpg')) + '" muted loop autoplay playsinline preload="auto"></video>'
        : '<img src="' + esc(o.src) + '" alt="">';
      d.innerHTML = '<div class="in">' + media + '<div class="yok-t">GÖRSEL EKLE<br><span>' + esc(o.src) + '</span></div></div>' +
        (o.cap || o.not ? '<div class="cap">' + (o.cap ? '<b>' + esc(o.cap) + '</b>' : '') +
          (o.not ? '<span>' + esc(o.not) + '</span>' : '') + '</div>' : '');
      var m = d.querySelector('img,video');
      m.addEventListener('error', function () { d.classList.add('yok'); });
      if (isVid) {
        m.muted = true;
        var p = m.play && m.play(); if (p && p.catch) p.catch(function () {});
      }
    }
    if (t === 'sahne') d.classList.add('cov');
    return d;
  }
  function renderSub(i) {
    var b = B[i], sc = SC[b.alt];
    st.sec = i; st.mode = 'scene';
    var slide = (b.slaytlar && b.slaytlar[0]) || {};
    $('#subBg').src = sc.bg;
    var host = $('#subOv');
    kids(host);
    $('#sub').classList.remove('leaving', 'snap');
    var ctx = { i: i, b: b, gorsel: slide.gorsel };
    sc.els.forEach(function (spec, k) { host.appendChild(ovEl(spec, k, ctx)); });
    $$('.ov', host).forEach(function (el) {
      if (el.classList.contains('f-imp') || el.classList.contains('f-body')) fitText(el);
    });
    /* SAHNE panelindeki tek satır panele sığmazsa küçülür */
    $$('.ov.sahne .s-no', host).forEach(function (no) {
      var max = no.parentNode.clientWidth - 110, fs = parseFloat(getComputedStyle(no).fontSize);
      for (var g = 0; g < 14 && no.offsetWidth > max; g++) { fs *= 0.92; no.style.fontSize = fs + 'px'; }
    });
    $('#subNext').disabled = i >= B.length - 1;
    SFX.duck(true);
    if (st.notes) updateNotes();
  }

  /* Sahneye giriş: o butonun geçişi baştan sona oynar; menü öğeleri yerine
     oturduğu karede Türkçe örtüler bir anda üstlerine yerleşir. */
  function openScene(i) {
    if (st.busy || st.scr !== 'main' || !B[i]) return Promise.resolve();
    var sc = SC[B[i].alt];
    if (!sc) return Promise.resolve();
    st.busy = true;
    SFX.play('sec');
    var m = $$('.mi')[i];
    m.classList.add('go');
    var fr = SCF[B[i].alt];
    return sleep(130).then(function () {
      m.classList.remove('go');
      if (!framesReady(fr)) return wipe($('#wipe'), function () { show('sub'); renderSub(i); });
      var sub = $('#sub'), cv = $('#subFx'), covered = false;
      cv.getContext('2d').drawImage(fr[0], 0, 0, 1920, 1080);
      cv.classList.add('on');
      sub.classList.add('pre');
      show('sub');
      renderSub(i);
      return playFrames(fr, {
        canvas: cv,
        onFrame: function (k) {
          if (!covered && k >= sc.cover) {
            covered = true; sub.classList.remove('pre');
            /* giris:'kay' → altında örtülecek yazı yok; öğeler kayarak / harf harf girer */
            if (sc.giris !== 'kay') restartClass(sub, 'snap');
          }
        }
      }).then(function () { sub.classList.remove('pre'); subLoop.start(IDLE_SUB[B[i].alt]); cv.classList.remove('on'); });
    }).then(function () { st.busy = false; }, function () { st.busy = false; });
  }

  /* Alt menüden çıkış: Türkçe örtüler çekilir, geçiş menünün oturduğu kareden
     başlayarak tersten oynar, ana menü gelir */
  function leaveSub(after) {
    var b = B[st.sec], sc = SC[b.alt], fr = SCF[b.alt];
    var sub = $('#sub'), cv = $('#subFx');
    subLoop.stop();
    sub.classList.add('leaving');
    if (!framesReady(fr)) return sleep(150).then(function () { return wipe($('#wipe'), after); });
    cv.getContext('2d').drawImage(fr[sc.cover], 0, 0, 1920, 1080);
    cv.classList.add('on');
    return playFrames(fr, { canvas: cv, from: sc.cover, to: 0 }).then(function () {
      var fx = $('#fx');
      fx.getContext('2d').drawImage(fr[0], 0, 0, 1920, 1080);
      fx.style.opacity = '1';
      fx.classList.add('on');
      cv.classList.remove('on');
      after();
      return fadeFx(220);
    });
  }
  function backToMenu(sel) {
    if (st.busy || st.scr !== 'sub') return Promise.resolve();
    st.busy = true;
    SFX.play('geri');
    return leaveSub(function () { st.sel = sel; show('main'); enterMenu(); })
      .then(function () { st.busy = false; }, function () { st.busy = false; });
  }
  /* Sonraki sahne: oyundaki gibi ana menüye dönülür, imleç kayar, sonraki alt menü açılır */
  function nextScene() {
    if (st.busy || st.scr !== 'sub') return;
    var n = st.sec + 1;
    if (n >= B.length) return;
    st.busy = true;
    SFX.play('geri');
    leaveSub(function () { st.sel = st.sec; show('main'); enterMenu(); }).then(function () {
      return sleep(180);
    }).then(function () {
      select(n);
      return sleep(320);
    }).then(function () {
      st.busy = false;
      return openScene(n);
    }, function () { st.busy = false; });
  }
  function goNext() {
    if (st.scr === 'intro') return start();
    if (st.busy) return;
    if (st.scr === 'main') openScene(st.sel);
    else if (st.scr === 'sub') nextScene();
  }
  function goPrev() {
    if (st.busy) return;
    if (st.scr === 'sub') backToMenu(st.sec);
    else if (st.scr === 'main') select(st.sel - 1);
  }

  /* ------------------------------------------------ sahne çizimi */
  function renderScene(i) {
    st.mode = 'scene'; st.sec = i;
    var b = B[i], s = (b.slaytlar && b.slaytlar[0]) || {};
    var host = $('#pScene');
    var who = (s.kisiler || []).map(function (k, j) {
      return '<div class="sc-who st" style="--i:' + (3 + j) + '"><b>' + esc(k.ad) + '</b><span>' + esc(k.rol || '') + '</span></div>';
    }).join('');
    var sema = (s.sema || []).map(function (x, j, arr) {
      var p = String(x).indexOf('|'), h = p >= 0 ? x.slice(0, p) : x, sub = p >= 0 ? x.slice(p + 1) : '';
      return '<div class="sm-box ' + (j % 2 ? 'w' : '') + '"><b>' + esc(h) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</div>' + (j < arr.length - 1 ? '<div class="sm-arrow">▶</div>' : '');
    }).join('');
    host.innerHTML =
      '<div class="sc-head"><div class="sc-no" id="scNo"></div><div class="sc-title" id="scTitle"></div></div>' +
      '<div class="sc-shadow st" style="--i:0"></div>' +
      '<div class="sc-fig st" style="--i:0"><div class="in">' + (s.cizim ? ART.scene(s.cizim) : '') +
        (s.gorsel ? '<img src="' + esc(s.gorsel) + '" alt="" onerror="this.parentNode.removeChild(this)">' : '') +
        '</div></div><div class="sc-whos">' + who + '</div><div class="sc-end" id="scEnd"></div>' +
      '<div class="sc-lines">' + (s.satirlar || []).map(function (t, j) {
        return '<div class="sc-line st" style="--i:' + (1 + j) + ';transform:rotate(' + [-1, .8, -.6][j % 3] + 'deg)">' + esc(t) + '</div>';
      }).join('') + (sema ? '<div class="sc-sema st" style="--i:4">' + sema + '</div>' : '') + '</div>' +
      '<div class="sc-nav">' +
        '<button type="button" class="sc-btn prev" id="scPrev">◀ GERİ</button>' +
        '<button type="button" class="sc-btn menu" id="scMenu">MENÜ</button>' +
        '<button type="button" class="sc-btn next" id="scNext"' + (i >= B.length - 1 ? ' disabled' : '') + '>' + (i >= B.length - 1 ? 'SON' : 'İLERİ ▶') + '</button>' +
      '</div>';
    kids($('#scNo'), rn(pad(i + 1), { mode: 'out', seed: 'scn' + i, rot: 8, mixCase: false, cls: 'pop' }));
    kids($('#scTitle'), rn(s.baslik || b.ad, { mode: 'box', seed: 'sct' + i, rot: 6, cls: 'pop' }));
    if (s.son) kids($('#scEnd'), rn(s.son, { mode: 'box', seed: 'end', rot: 7, mixCase: false, cls: 'pop' }));
    /* başlık panele sığmazsa küçült */
    var t = $('#scTitle'), maxW = 1000 - $('#scNo').offsetWidth - 120, f = 74;
    for (var g = 0; g < 10 && t.scrollWidth > maxW; g++) { f *= 0.9; t.style.fontSize = f + 'px'; }
    $('#scPrev').addEventListener('click', function (e) { e.stopPropagation(); goPrev(); });
    $('#scMenu').addEventListener('click', function (e) { e.stopPropagation(); backToMenu(st.sec); });
    $('#scNext').addEventListener('click', function (e) { e.stopPropagation(); goNext(); });
    $('#panel').classList.add('scene'); $('#main').classList.add('scene');
    setOverlays();
    SFX.duck(true);
  }

  $('#subPrev').addEventListener('click', function (e) { e.stopPropagation(); goPrev(); });
  $('#subNext').addEventListener('click', function (e) { e.stopPropagation(); goNext(); });
  (function () {
    var tx = 0, ty = 0, tt = 0, el = $('#sub');
    el.addEventListener('touchstart', function (e) { var t = e.changedTouches[0]; tx = t.clientX; ty = t.clientY; tt = Date.now(); }, { passive: true });
    el.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty;
      if (Date.now() - tt > 700 || Math.abs(dx) < 90 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      if (dx < 0) goNext(); else goPrev();
    }, { passive: true });
  })();

  /* ================================================ NOTLAR / YARDIM / SÜRE */
  function fmtTime() {
    if (!st.t0) return '00:00';
    var s = Math.floor((Date.now() - st.t0) / 1000);
    return pad(Math.floor(s / 60)) + ':' + pad(s % 60);
  }
  setInterval(function () {
    $('#pTimeV').textContent = fmtTime();
    var nt = $('#notes .n-time');
    if (nt) nt.textContent = fmtTime();
  }, 500);

  function updateNotes() {
    var n = $('#notes');
    if (!st.notes) { n.classList.remove('on'); return; }
    var i = st.mode === 'scene' ? st.sec : st.sel, b = B[i] || {}, s = (b.slaytlar && b.slaytlar[0]) || {};
    var head = st.scr === 'intro' ? 'GİRİŞ EKRANI' : (pad(i + 1) + ' · ' + b.ad + (st.mode === 'menu' ? ' (menüde seçili)' : ''));
    var body = st.scr === 'intro' ? 'Sunuma başlamak için dokun ya da ENTER\'a bas.' : s.not;
    n.innerHTML = '<div class="n-head"><span>KONUŞMA NOTU · ' + esc(head) + '</span><span class="n-time">' + fmtTime() + '</span></div><div class="n-body">' + esc(fill(body || '—')) + '</div>';
    n.classList.add('on');
  }
  $('#notes').addEventListener('click', function (e) { e.stopPropagation(); st.notes = false; updateNotes(); });

  $('#help').innerHTML = '<div class="h-box"><h3></h3>' +
    '<div class="h-row"><b>DOKUN</b>Menüde sahneye dokun → sahne açılır</div>' +
    '<div class="h-row"><b>İLERİ / GERİ</b>Ekrandaki büyük butonlar ya da sola/sağa kaydır</div>' +
    '<div class="h-row"><b>ENTER / → / BOŞLUK</b>İleri (klavye ya da sunum kumandası)</div>' +
    '<div class="h-row"><b>← / ESC</b>Geri · menüye dön</div>' +
    '<div class="h-row"><b>↑ ↓ · 1–8</b>Menüde gez · sahneye atla</div>' +
    '<div class="h-row"><b>N · F · M</b>Not · tam ekran · ses</div>' +
    '<div class="h-row"><b>SAĞ ÜST DÜĞME</b>Tam ekrana gir / çık (dokununca görünür)</div></div>';
  $('#help h3').appendChild(rn('KISAYOLLAR', { mode: 'box', seed: 'help' }));
  $('#help').addEventListener('click', function (e) { e.stopPropagation(); $('#help').classList.remove('on'); });

  var toastT = 0;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('on'); }, 1400);
  }

  /* ================================================ TAM EKRAN */
  function goFull() {
    var el = document.documentElement;
    var req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (document.fullscreenElement || document.webkitFullscreenElement || !req) return;
    try {
      var p = req.call(el);
      if (p && p.then) p.then(function () {
        if (navigator.keyboard && navigator.keyboard.lock) navigator.keyboard.lock(['Escape']).catch(function () {});
      }).catch(function () {});
    } catch (e) {}
  }
  function toggleFull() {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      var ex = document.exitFullscreen || document.webkitExitFullscreen;
      if (ex) { var p = ex.call(document); if (p && p.catch) p.catch(function () {}); }
    } else goFull();
  }
  /* sağ üstteki tam ekran düğmesi: fare oynayınca ya da dokununca 3 sn görünür */
  var fsBtn = $('#fsBtn'), fsT = 0;
  function isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function syncFs() {
    var f = isFull();
    fsBtn.classList.toggle('is-full', f);
    fsBtn.title = f ? 'Tam ekrandan çık' : 'Tam ekran';
    fsBtn.setAttribute('aria-label', fsBtn.title);
  }
  function pokeFs() {
    fsBtn.classList.add('show');
    clearTimeout(fsT);
    fsT = setTimeout(function () { fsBtn.classList.remove('show'); }, 3000);
  }
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (ev) {
    document.addEventListener(ev, function () { syncFs(); pokeFs(); });
  });
  window.addEventListener('mousemove', pokeFs, { passive: true });
  window.addEventListener('touchstart', pokeFs, { passive: true });
  fsBtn.addEventListener('click', function (e) { e.stopPropagation(); toggleFull(); pokeFs(); });
  fsBtn.addEventListener('touchend', function (e) { e.stopPropagation(); }, { passive: true });
  syncFs();

  /* uzun basınca açılan menüleri engelle */
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });

  /* ================================================ KLAVYE */
  var NEXT = ['Enter', ' ', 'ArrowRight', 'PageDown'];
  window.addEventListener('keydown', function (e) {
    var k = e.key;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    var low = k && k.length === 1 ? k.toLocaleLowerCase('tr') : k;
    if (low === 'f') { toggleFull(); return; }
    if (low === 'm') { toast(SFX.toggleMute() ? 'SES KAPALI' : 'SES AÇIK'); return; }
    if (low === 'n') { st.notes = !st.notes; updateNotes(); return; }
    if (low === 'h' || k === '?') { $('#help').classList.toggle('on'); return; }
    if ($('#help').classList.contains('on') && k === 'Escape') { $('#help').classList.remove('on'); return; }
    if (NEXT.indexOf(k) >= 0 || k.indexOf('Arrow') === 0 || k === 'PageUp') e.preventDefault();
    if (st.busy || e.repeat) return;

    if (st.scr === 'intro') { if (NEXT.indexOf(k) >= 0 || k === 'ArrowDown') start(); return; }
    if (st.scr === 'sub') {
      if (NEXT.indexOf(k) >= 0 || k === 'ArrowDown') nextScene();
      else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'ArrowUp' || k === 'Escape' || k === 'Backspace') backToMenu(st.sec);
      return;
    }
    if (st.mode === 'menu') {
      if (k === 'ArrowUp' || low === 'w') select(st.sel - 1);
      else if (k === 'ArrowDown' || low === 's') select(st.sel + 1);
      else if (NEXT.indexOf(k) >= 0) openScene(st.sel);
      else if (k === 'ArrowLeft' || k === 'PageUp') select(st.sel - 1);
      else if (/^[1-9]$/.test(k) && +k <= B.length) select(+k - 1);
    } else {
      if (NEXT.indexOf(k) >= 0 || k === 'ArrowDown') nextScene();
      else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'ArrowUp' || k === 'Escape' || k === 'Backspace') backToMenu(st.sec);
    }
  });

  /* Test için: adres sonuna #menu ya da #s4 (4. sahne) */
  (function deepLink() {
    var h = location.hash, m = h.match(/^#s(\d+)$/);
    if (h === '#menu' || m) { st.t0 = Date.now(); show('main'); enterMenu(); }
    if (m && B[+m[1] - 1]) { st.sel = +m[1] - 1; show('sub'); renderSub(+m[1] - 1); subLoop.start(IDLE_SUB[B[+m[1] - 1].alt]); }
  })();
})();
