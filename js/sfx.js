/* Ses motoru.
   assets/ses/ klasörüne şu adlarla .mp3 ya da .wav koyarsan onları çalar:
     imlec  (menüde gezinme)   sec    (seçme)      geri  (geri dönme)
     gecis  (ekran geçişi)     sayfa  (slayt)      baslat (sunuma başla)
     muzik  (arka plan müziği, döngü — .mp3)
   Dosya yoksa sesleri tarayıcı içinde kendisi üretir. */
window.SFX = (() => {
  // Videodan temiz çıkarılabilen sesler; diğerleri (geri, baslat...) müziksiz sentez
  const NAMES = ['imlec', 'sec'];
  const files = {};
  let ctx = null, out = null, noiseBuf = null, muted = false;
  let music = null, musicOn = false, musicTarget = 0, fadeT = 0;
  const MUSIC_MENU = 0.38, MUSIC_TALK = 0.1;

  function probe(base, exts, cb) {
    let i = 0;
    const next = () => {
      if (i >= exts.length) return;
      const a = new Audio();
      a.preload = 'auto';
      a.addEventListener('canplaythrough', () => cb(a), { once: true });
      a.addEventListener('error', next, { once: true });
      a.src = `${base}.${exts[i++]}`;
    };
    next();
  }
  NAMES.forEach(n => probe('assets/ses/' + n, ['mp3', 'wav'], a => { files[n] = a; }));
  probe('assets/ses/muzik', ['mp3', 'ogg'], a => {
    music = a; music.loop = true; music.volume = 0;
    if (musicOn) startMusic();
  });

  function unlock() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      ctx = new C();
      const comp = ctx.createDynamicsCompressor();
      out = ctx.createGain();
      out.gain.value = 0.6;
      out.connect(comp); comp.connect(ctx.destination);
      const len = ctx.sampleRate;
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
  }

  function tone(type, f0, f1, t0, dur, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t0);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(out);
    o.start(t0); o.stop(t0 + dur + 0.03);
  }
  function noise(t0, dur, vol, type, f0, f1, q) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf;
    f.type = type; f.Q.value = q || 1;
    f.frequency.setValueAtTime(f0, t0);
    if (f1) f.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(f); f.connect(g); g.connect(out);
    s.start(t0, Math.random() * 0.5); s.stop(t0 + dur + 0.03);
  }

  const SYN = {
    imlec(t) {            // keskin "çık"
      noise(t, 0.045, 0.55, 'highpass', 3500, null, 0.8);
      tone('square', 2100, 1500, t, 0.045, 0.07);
      tone('triangle', 3400, 2800, t + 0.005, 0.05, 0.08);
    },
    sec(t) {              // parlak "şiiing"
      tone('sine', 170, 55, t, 0.22, 0.55);
      noise(t, 0.14, 0.45, 'bandpass', 2200, 7000, 1.8);
      tone('sawtooth', 700, 1400, t, 0.08, 0.08);
      tone('triangle', 1400, 1400, t + 0.05, 0.42, 0.16);
      tone('triangle', 2100, 2100, t + 0.07, 0.36, 0.09);
      tone('sine', 2800, 2800, t + 0.09, 0.3, 0.06);
    },
    sec2(t) { SYN.sec(t); },
    geri(t) {             // aşağı inen "tık-tuk"
      tone('square', 1100, 420, t, 0.11, 0.08);
      noise(t, 0.09, 0.35, 'bandpass', 2400, 700, 2);
    },
    gecis(t) {            // "vuuş"
      noise(t, 0.42, 0.55, 'bandpass', 300, 5000, 1.4);
      tone('sine', 90, 45, t + 0.05, 0.3, 0.3);
    },
    sayfa(t) {            // kısa kağıt "fıışt"
      noise(t, 0.2, 0.4, 'bandpass', 1500, 6000, 1.1);
      tone('square', 1600, 1100, t, 0.035, 0.05);
    },
    baslat(t) {           // büyük vuruş + metalik çınlama
      tone('sine', 150, 38, t, 0.6, 0.8);
      noise(t, 0.7, 0.55, 'lowpass', 9000, 250, 0.6);
      [1, 2.76, 5.4, 8.93].forEach((m, i) => tone('sine', 480 * m, 480 * m, t + 0.02, 1.4 / (i + 1), 0.14 / (i + 1)));
      noise(t + 0.08, 0.55, 0.4, 'bandpass', 500, 7000, 1.2);
    }
  };

  function play(name) {
    if (muted) return;
    const f = files[name];
    if (f) {
      const a = f.cloneNode();
      a.volume = 0.85;
      a.play().catch(() => {});
      return;
    }
    unlock();
    if (!ctx || !SYN[name]) return;
    SYN[name](ctx.currentTime + 0.005);
  }

  function fadeMusic() {
    if (!music) return;
    clearInterval(fadeT);
    fadeT = setInterval(() => {
      const target = muted ? 0 : musicTarget;
      const v = music.volume + (target - music.volume) * 0.12;
      music.volume = Math.max(0, Math.min(1, Math.abs(target - v) < 0.005 ? target : v));
      if (music.volume === target) clearInterval(fadeT);
    }, 40);
  }
  function startMusic() {
    musicOn = true;
    if (!music) return;
    musicTarget = MUSIC_MENU;
    music.play().then(fadeMusic).catch(() => {});
  }
  function duck(talking) {
    musicTarget = talking ? MUSIC_TALK : MUSIC_MENU;
    fadeMusic();
  }
  function toggleMute() {
    muted = !muted;
    if (out) out.gain.value = muted ? 0 : 0.6;
    fadeMusic();
    return muted;
  }

  return { unlock, play, startMusic, duck, toggleMute, get muted() { return muted; } };
})();
