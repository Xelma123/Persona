/* Fidye-notu (ransom note) tarzı harf dizici.
   Her harf farklı yazı tipi / boyut / açıyla dizilir; aynı yazı her
   seferinde aynı görünür (tohumlu rastgelelik). */
window.RN = (() => {
  const FONTS = [
    ['Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif', 400, 'normal'],
    ['"Arial Black", "Arial Bold", Arial, sans-serif', 900, 'normal'],
    ['Georgia, "Times New Roman", serif', 700, 'italic'],
    ['"Times New Roman", Times, serif', 700, 'normal'],
    ['"Courier New", Courier, monospace', 700, 'normal'],
    ['"Trebuchet MS", Arial, sans-serif', 700, 'normal'],
    ['Bahnschrift, "Segoe UI", Arial, sans-serif', 700, 'normal'],
    ['"Franklin Gothic Medium", "Franklin Gothic", "Arial Narrow", sans-serif', 400, 'normal'],
    ['"Segoe UI Black", "Arial Black", sans-serif', 900, 'normal'],
    ['Impact, Haettenschweiler, sans-serif', 400, 'normal']
  ];
  const BOX = [
    ['#0a0a0a', '#fff'], ['#fff', '#0a0a0a'], ['#0a0a0a', '#fff'],
    ['#e60012', '#0a0a0a'], ['#fff', '#e60012'], ['#0a0a0a', '#ff2a3d'], ['#fff', '#0a0a0a']
  ];

  function hash(s) {
    let h = 2166136261;
    for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    let a = seed || 1;
    return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /* mode: 'out'  → beyaz harf, kalın siyah kontur (menü yazıları)
           'box'  → her harf ayrı kutuda (gazeteden kesilmiş gibi)
           'ink'  → siyah harf, bazıları ters kutu
           'word' → her KELİME ayrı kutuda (uzun metinler için) */
  function build(text, opt = {}) {
    const mode = opt.mode || 'out';
    const r = rng(hash(String(text) + '|' + (opt.seed || '')));
    const el = document.createElement('span');
    el.className = `rn rn-${mode}` + (opt.cls ? ' ' + opt.cls : '');
    const rot = opt.rot != null ? opt.rot : 7, dyMax = opt.dy != null ? opt.dy : 0.05, mix = opt.mixCase !== false;

    if (mode === 'word') {
      String(text).split(/\s+/).filter(Boolean).forEach((w, i) => {
        const s = document.createElement('span');
        const f = FONTS[Math.floor(r() * FONTS.length)];
        const p = (opt.palette || BOX)[Math.floor(r() * (opt.palette || BOX).length)];
        s.className = 'wd';
        s.textContent = w;
        s.style.cssText = `font-family:${f[0]};font-weight:${f[1]};font-style:${f[2]};--bg:${p[0]};--fg:${p[1]};` +
          `--rr:${((r() * 2 - 1) * (opt.rot != null ? opt.rot : 3)).toFixed(2)}deg;--dy:${((r() * 2 - 1) * 0.06).toFixed(3)}em;` +
          `--sc:${(0.92 + r() * 0.2).toFixed(3)};--i:${i}`;
        el.appendChild(s);
      });
      return el;
    }

    let n = 0;
    for (const c of String(text)) {
      if (c === ' ') { const s = document.createElement('span'); s.className = 'sp'; el.appendChild(s); continue; }
      const f = FONTS[Math.floor(r() * FONTS.length)];
      let ch = c;
      if (mix && n > 0 && /\p{L}/u.test(c) && r() < 0.26) ch = c.toLocaleLowerCase('tr');
      const sc = n === 0 ? 1.14 : 0.84 + r() * 0.3;
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = ch;
      s.dataset.c = ch;
      s.style.cssText = `font-family:${f[0]};font-weight:${f[1]};font-style:${f[2]};` +
        `--sc:${sc.toFixed(3)};--rr:${((r() * 2 - 1) * rot).toFixed(2)}deg;--dy:${((r() * 2 - 1) * dyMax).toFixed(3)}em;--i:${n}`;
      if (mode === 'box') {
        const pal = opt.palette || BOX;
        const p = pal[Math.floor(r() * pal.length)];
        s.style.setProperty('--bg', p[0]);
        s.style.setProperty('--fg', p[1]);
      }
      if (mode === 'ink' && r() < 0.22) s.classList.add('inv');
      el.appendChild(s);
      n++;
    }
    return el;
  }

  return { build, hash, rng };
})();
