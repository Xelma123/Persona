/* Sitenin kendi (özgün) çizimleri: kağıt yırtığı, maske amblemi, yıldızlar,
   kıvılcımlar. Hepsi SVG olarak kodla üretilir. */
window.ART = (() => {
  const f1 = n => (+n).toFixed(1);

  function starPts(cx, cy, R, r, rot = 0, n = 5) {
    const p = [];
    for (let i = 0; i < n * 2; i++) {
      const a = rot + (Math.PI / n) * i - Math.PI / 2;
      const rr = i % 2 ? r : R;
      p.push(f1(cx + Math.cos(a) * rr) + ',' + f1(cy + Math.sin(a) * rr));
    }
    return p.join(' ');
  }

  /* Düzensiz dikenli patlama şekli */
  function burstPts(cx, cy, R, r, n, seed) {
    const rnd = RN.rng(seed);
    const p = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (Math.PI / n) * i + (rnd() - 0.5) * 0.18;
      const rr = (i % 2 ? r : R) * (0.82 + rnd() * 0.36);
      p.push(f1(cx + Math.cos(a) * rr) + ',' + f1(cy + Math.sin(a) * rr));
    }
    return p.join(' ');
  }

  /* Menü öğelerinin arkasındaki yırtık beyaz kağıt (sahne koordinatları 1920x1080) */
  function paper() {
    const pts = '430,175 560,120 700,150 760,96 905,140 1060,112 1078,230 1040,300 1102,388 1060,470 1110,560 1068,650 1120,760 1030,812 1062,905 880,880 760,940 640,890 520,930 470,820 402,760 446,650 380,560 432,470 372,388 430,300 388,230';
    return `
      <defs>
        <pattern id="ppDots" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <circle cx="7" cy="7" r="3.1" fill="#0a0a0a"/>
        </pattern>
        <linearGradient id="ppFade" x1="380" y1="0" x2="1120" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#000"/>
          <stop offset=".7" stop-color="#000"/><stop offset="1" stop-color="#fff"/>
        </linearGradient>
        <mask id="ppMask" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
          <polygon points="${pts}" fill="url(#ppFade)"/>
        </mask>
      </defs>
      <polygon points="${pts}" transform="translate(22 24)" fill="#0a0a0a"/>
      <polygon points="${pts}" fill="#f6f4ef" stroke="#0a0a0a" stroke-width="10" stroke-linejoin="miter"/>
      <rect width="1920" height="1080" fill="url(#ppDots)" mask="url(#ppMask)" opacity=".5"/>
      <path d="M470 250 L560 238 M980 330 L1040 318 M450 700 L540 716 M930 846 L1010 830" stroke="#0a0a0a" stroke-width="7" stroke-linecap="square"/>
      <polygon points="1000,150 1062,128 1050,178" fill="#e60012" stroke="#0a0a0a" stroke-width="6"/>
      <polygon points="410,812 470,830 430,868" fill="#0a0a0a"/>`;
  }

  /* Özgün amblem: dikenli patlama + siyah hırsız maskesi */
  function emblem() {
    const burst = burstPts(250, 250, 238, 150, 14, 77);
    const burst2 = burstPts(250, 250, 200, 128, 11, 1234);
    return `
    <svg class="emblem" viewBox="0 0 500 500" overflow="visible" aria-hidden="true">
      <defs>
        <pattern id="emDots" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
          <circle cx="6" cy="6" r="2.6" fill="#0a0a0a"/>
        </pattern>
      </defs>
      <g class="em-spin">
        <polygon points="${burst}" fill="#0a0a0a" transform="translate(16 18)"/>
        <polygon points="${burst}" fill="#fff" stroke="#0a0a0a" stroke-width="9" stroke-linejoin="miter"/>
        <polygon points="${burst2}" fill="url(#emDots)" opacity=".35"/>
      </g>
      <g class="em-mask" stroke-linejoin="round">
        <path d="M52 236 C96 176 176 168 226 206 C238 214 262 214 274 206 C324 168 404 176 448 236 C440 300 392 336 334 330 C298 326 276 300 250 300 C224 300 202 326 166 330 C108 336 60 300 52 236 Z"
              fill="#0a0a0a" stroke="#e60012" stroke-width="10"/>
        <path d="M96 240 C120 210 168 206 206 232 C176 262 130 268 96 240 Z" fill="#fff"/>
        <path d="M404 240 C380 210 332 206 294 232 C324 262 370 268 404 240 Z" fill="#fff"/>
        <path d="M120 238 C140 224 170 222 190 234 C168 250 140 252 120 238 Z" fill="#e60012"/>
        <path d="M380 238 C360 224 330 222 310 234 C332 250 360 252 380 238 Z" fill="#e60012"/>
        <path d="M60 220 L20 196 L46 236 Z M440 220 L480 196 L454 236 Z" fill="#0a0a0a"/>
        <path d="M150 196 L176 188 M322 188 L348 196" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  /* Sağdaki yıldız tarlası */
  function stars(list) {
    return list.map(([x, y, R, kind, spd], i) => {
      const w = kind === 'w';
      return `<polygon class="star" style="--spd:${spd || 40}s;--dir:${i % 2 ? -1 : 1}" points="${starPts(x, y, R, R * 0.45, (i * 0.37) % 1)}"
        fill="${w ? '#fff' : '#0a0a0a'}" stroke="${w ? '#0a0a0a' : '#fff'}" stroke-width="${Math.max(4, R * 0.09).toFixed(1)}" stroke-linejoin="miter"/>`;
    }).join('');
  }

  /* Giriş ekranı kıvılcımları (beyaz kağıt parçaları) */
  function sparks(n, seed) {
    const r = RN.rng(seed || 9);
    let s = '';
    for (let i = 0; i < n; i++) {
      const w = 8 + r() * 26, h = 5 + r() * 12;
      const x = r() * 60 - 30, y = r() * 120 - 60;
      const dx = 120 + r() * 340, dy = -160 + r() * 220;
      s += `<polygon class="spk" points="${f1(x)},${f1(y)} ${f1(x + w)},${f1(y - h * 0.4)} ${f1(x + w * 0.7)},${f1(y + h)}"
        style="--x:${f1(dx)}px;--y:${f1(dy)}px;--r:${f1(r() * 540 - 270)}deg;--d:${(r() * 0.5).toFixed(2)}s"/>`;
    }
    return s;
  }

  /* ---------------- Sahne çizimleri (özgün, sade piktogramlar) ---------------- */
  const INK = '#0a0a0a', RED = '#e60012', GOLD = '#ffcc1a';
  const xs = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function rays(cx, cy, n, c1, c2) {
    let s = `<rect width="960" height="520" fill="${c1}"/>`;
    for (let i = 0; i < n; i++) {
      const a1 = (i * 2) * Math.PI / n, a2 = (i * 2 + 1) * Math.PI / n, R = 1500;
      s += `<polygon points="${cx},${cy} ${f1(cx + Math.cos(a1) * R)},${f1(cy + Math.sin(a1) * R)} ${f1(cx + Math.cos(a2) * R)},${f1(cy + Math.sin(a2) * R)}" fill="${c2}"/>`;
    }
    return s;
  }
  function tag(x, y, text, o) {
    o = o || {};
    const fs = o.fs || 34, w = String(text).length * fs * 0.5 + 34, h = fs + 20;
    return `<g transform="translate(${x} ${y}) rotate(${o.r == null ? -3 : o.r})">
      <rect x="${f1(-w / 2 + 7)}" y="${f1(-h / 2 + 7)}" width="${f1(w)}" height="${h}" fill="rgba(0,0,0,.45)"/>
      <rect x="${f1(-w / 2)}" y="${f1(-h / 2)}" width="${f1(w)}" height="${h}" fill="${o.bg || INK}" stroke="${o.st || '#fff'}" stroke-width="4"/>
      <text x="0" y="${f1(fs * 0.36)}" text-anchor="middle" font-family="Impact, 'Arial Black', sans-serif" font-size="${fs}" fill="${o.fg || '#fff'}" letter-spacing="1">${xs(text)}</text></g>`;
  }
  function arrow(x1, y1, x2, y2, w) {
    w = w || 26;
    const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1), hd = w * 1.7;
    return `<g transform="translate(${x1} ${y1}) rotate(${f1(a)})"><polygon points="0,${-w / 2} ${f1(L - hd)},${-w / 2} ${f1(L - hd)},${f1(-w * 1.3)} ${L},0 ${f1(L - hd)},${f1(w * 1.3)} ${f1(L - hd)},${w / 2} 0,${w / 2}"
      fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`;
  }
  function phone(x, y, w, h) {
    return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.14}" fill="${INK}" stroke="#fff" stroke-width="7"/>
      <rect x="${x + w * 0.09}" y="${y + h * 0.1}" width="${w * 0.82}" height="${h * 0.78}" rx="6" fill="#fff"/>
      <rect x="${x + w * 0.32}" y="${y + h * 0.36}" width="${w * 0.36}" height="${w * 0.36}" rx="${w * 0.08}" fill="${RED}" stroke="${INK}" stroke-width="5"/>
      <text x="${x + w * 0.5}" y="${y + h * 0.36 + w * 0.29}" text-anchor="middle" font-family="Impact, sans-serif" font-size="${w * 0.3}" fill="#fff">?</text></g>`;
  }
  function person(cx, base, s, extra) {
    s = s || 1;
    const hy = base - 230 * s;
    return `<g stroke="#fff" stroke-width="6" stroke-linejoin="round">
      ${extra || ''}
      <path d="M${cx - 95 * s},${base} C${cx - 95 * s},${base - 120 * s} ${cx - 60 * s},${base - 150 * s} ${cx},${base - 150 * s} C${cx + 60 * s},${base - 150 * s} ${cx + 95 * s},${base - 120 * s} ${cx + 95 * s},${base} Z" fill="${INK}"/>
      <circle cx="${cx}" cy="${hy}" r="${58 * s}" fill="${INK}"/>
      <path d="M${cx - 50 * s},${hy - 6 * s} C${cx - 30 * s},${hy - 24 * s} ${cx - 8 * s},${hy - 16 * s} ${cx},${hy - 8 * s} C${cx + 8 * s},${hy - 16 * s} ${cx + 30 * s},${hy - 24 * s} ${cx + 50 * s},${hy - 6 * s} C${cx + 44 * s},${hy + 16 * s} ${cx + 16 * s},${hy + 18 * s} ${cx},${hy + 8 * s} C${cx - 16 * s},${hy + 18 * s} ${cx - 44 * s},${hy + 16 * s} ${cx - 50 * s},${hy - 6 * s} Z" fill="${RED}" stroke="${INK}" stroke-width="3"/>
      <circle cx="${cx - 24 * s}" cy="${hy - 2 * s}" r="${7 * s}" fill="#fff" stroke="none"/><circle cx="${cx + 24 * s}" cy="${hy - 2 * s}" r="${7 * s}" fill="#fff" stroke="none"/>
    </g>`;
  }
  function cat(cx, base) {
    return `<g stroke="#fff" stroke-width="6" stroke-linejoin="round">
      <path d="M${cx + 60},${base - 40} C${cx + 130},${base - 60} ${cx + 120},${base - 160} ${cx + 80},${base - 150}" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
      <path d="M${cx + 60},${base - 40} C${cx + 130},${base - 60} ${cx + 120},${base - 160} ${cx + 80},${base - 150}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".0"/>
      <ellipse cx="${cx}" cy="${base - 50}" rx="78" ry="52" fill="${INK}"/>
      <polygon points="${cx - 62},${base - 178} ${cx - 48},${base - 250} ${cx - 10},${base - 196}" fill="${INK}"/>
      <polygon points="${cx + 62},${base - 178} ${cx + 48},${base - 250} ${cx + 10},${base - 196}" fill="${INK}"/>
      <circle cx="${cx}" cy="${base - 160}" r="64" fill="${INK}"/>
      <path d="M${cx - 50},${base - 166} C${cx - 26},${base - 186} ${cx - 6},${base - 176} ${cx},${base - 168} C${cx + 6},${base - 176} ${cx + 26},${base - 186} ${cx + 50},${base - 166} C${cx + 42},${base - 146} ${cx + 14},${base - 144} ${cx},${base - 154} C${cx - 14},${base - 144} ${cx - 42},${base - 146} ${cx - 50},${base - 166} Z" fill="${RED}" stroke="${INK}" stroke-width="3"/>
      <circle cx="${cx - 24}" cy="${base - 164}" r="8" fill="#fff" stroke="none"/><circle cx="${cx + 24}" cy="${base - 164}" r="8" fill="#fff" stroke="none"/>
    </g>`;
  }
  function crown(cx, cy, s, rot) {
    s = s || 1;
    return `<g transform="translate(${cx} ${cy}) rotate(${rot || 0}) scale(${s})">
      <polygon points="-110,50 -120,-60 -60,-5 0,-85 60,-5 120,-60 110,50" fill="${GOLD}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
      <rect x="-112" y="40" width="224" height="40" fill="${GOLD}" stroke="${INK}" stroke-width="9"/>
      <circle cx="0" cy="60" r="12" fill="${RED}" stroke="${INK}" stroke-width="4"/>
      <circle cx="-60" cy="60" r="9" fill="${RED}" stroke="${INK}" stroke-width="4"/><circle cx="60" cy="60" r="9" fill="${RED}" stroke="${INK}" stroke-width="4"/>
      <circle cx="0" cy="-85" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/>
    </g>`;
  }
  const MASK = 'M52 236 C96 176 176 168 226 206 C238 214 262 214 274 206 C324 168 404 176 448 236 C440 300 392 336 334 330 C298 326 276 300 250 300 C224 300 202 326 166 330 C108 336 60 300 52 236 Z';
  function wrap(body) {
    return `<svg class="ill" viewBox="0 0 960 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;
  }

  const SCENES = {
    baslangic: () => wrap(`
      ${rays(250, 270, 16, '#7a000d', '#5c0009')}
      <g stroke-linecap="round" fill="none">
        <circle cx="170" cy="300" r="74" stroke="${INK}" stroke-width="44"/><circle cx="170" cy="300" r="74" stroke="#fff" stroke-width="26"/>
        <circle cx="330" cy="222" r="74" stroke="${INK}" stroke-width="44"/><circle cx="330" cy="222" r="74" stroke="#fff" stroke-width="26"/>
        <path d="M228 258 L272 236" stroke="${INK}" stroke-width="30"/><path d="M228 258 L272 236" stroke="#ccc" stroke-width="14"/>
      </g>
      ${arrow(430, 270, 600, 270)}
      ${tag(515, 205, '1 YIL', { fs: 36, bg: RED })}
      <g fill="${INK}" stroke="#fff" stroke-width="5">
        <rect x="622" y="300" width="64" height="150"/><rect x="694" y="236" width="70" height="214"/>
        <rect x="846" y="212" width="46" height="238"/><rect x="898" y="290" width="70" height="160"/>
        <polygon points="770,450 802,120 834,450"/><line x1="784" y1="300" x2="820" y2="300"/><line x1="778" y1="370" x2="826" y2="370"/>
      </g>
      <g fill="${RED}"><rect x="640" y="320" width="12" height="16"/><rect x="660" y="360" width="12" height="16"/><rect x="712" y="260" width="12" height="16"/><rect x="738" y="310" width="12" height="16"/><rect x="858" y="240" width="12" height="16"/><rect x="914" y="320" width="12" height="16"/></g>
      <rect x="600" y="448" width="400" height="12" fill="#fff"/>
      ${tag(200, 72, 'SABIKALI', { fs: 44, bg: RED, r: -5 })}
      ${tag(790, 490, 'TOKYO', { fs: 38 })}`),

    uygulama: () => wrap(`
      ${rays(320, 260, 16, '#1d1d1d', '#101010')}
      ${phone(220, 60, 210, 380)}
      <g stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M190 120 L160 100 M186 170 L150 170 M462 120 L492 100 M466 170 L502 170"/></g>
      ${tag(325, 480, 'SİLİNMİYOR!', { fs: 36, bg: RED })}
      <rect x="560" y="80" width="300" height="270" fill="#1b2a44" stroke="#fff" stroke-width="8"/>
      <circle cx="760" cy="160" r="46" fill="#fff"/><circle cx="782" cy="146" r="42" fill="#1b2a44"/>
      <g stroke="${INK}" stroke-width="16"><line x1="620" y1="80" x2="620" y2="350"/><line x1="680" y1="80" x2="680" y2="350"/><line x1="740" y1="80" x2="740" y2="350"/><line x1="800" y1="80" x2="800" y2="350"/></g>
      <rect x="560" y="80" width="300" height="270" fill="none" stroke="#fff" stroke-width="8"/>
      <text x="880" y="70" font-family="Impact, sans-serif" font-size="46" fill="#fff">Z<tspan font-size="34" dy="-20">z</tspan><tspan font-size="26" dy="-16">z</tspan></text>
      ${tag(710, 400, 'RÜYA', { fs: 38 })}
      ${tag(710, 466, '"FELAKET YAKLAŞIYOR"', { fs: 30, bg: '#fff', fg: INK, st: INK, r: 2 })}`),

    kamoshida: () => wrap(`
      <rect width="960" height="520" fill="#0a0a0a"/>
      <polygon points="0,0 560,0 430,520 0,520" fill="#f4f1ea"/>
      <polygon points="548,0 572,0 442,520 418,520" fill="${RED}"/>
      <polygon points="150,70 210,70 260,200 230,215" fill="${RED}" stroke="${INK}" stroke-width="6"/>
      <polygon points="330,70 270,70 220,200 250,215" fill="#fff" stroke="${INK}" stroke-width="6"/>
      <circle cx="240" cy="270" r="86" fill="${GOLD}" stroke="${INK}" stroke-width="10"/>
      <circle cx="240" cy="270" r="62" fill="none" stroke="${INK}" stroke-width="4"/>
      <text x="240" y="303" text-anchor="middle" font-family="Impact, sans-serif" font-size="92" fill="${INK}">1</text>
      <circle cx="96" cy="410" r="58" fill="#fff" stroke="${INK}" stroke-width="8"/>
      <path d="M52 372 C96 400 120 440 110 466 M70 362 C120 380 150 420 150 440 M40 420 C80 410 120 380 132 360" fill="none" stroke="${INK}" stroke-width="6"/>
      ${tag(240, 476, 'HERKESİN GÖZÜNDE', { fs: 32, r: -2 })}
      ${crown(735, 92, 0.62, 6)}
      <path d="M600 470 C600 380 650 340 735 340 C820 340 870 380 870 470 Z" fill="#222" stroke="${RED}" stroke-width="6"/>
      <circle cx="735" cy="245" r="96" fill="#222" stroke="${RED}" stroke-width="6"/>
      <polygon points="680,240 728,258 690,270" fill="${RED}"/><polygon points="790,240 742,258 780,270" fill="${RED}"/>
      <path d="M690 300 Q735 280 780 300" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>
      ${tag(735, 486, 'GERÇEKTE', { fs: 38, bg: RED })}`),

    sato: () => wrap(`
      ${rays(480, 300, 18, '#5c0009', '#3d0006')}
      <g stroke="${INK}" stroke-width="8">
        <rect x="56" y="210" width="270" height="230" fill="#fff"/>
        <rect x="150" y="160" width="82" height="60" fill="#fff"/>
      </g>
      <circle cx="191" cy="190" r="24" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M191 178 L191 190 L201 196" stroke="${INK}" stroke-width="5" fill="none"/>
      <g fill="${INK}">${[0, 1, 2, 3].map(c => [0, 1].map(r => `<rect x="${78 + c * 62}" y="${240 + r * 70}" width="38" height="42"/>`).join('')).join('')}</g>
      <rect x="170" y="390" width="42" height="50" fill="${RED}" stroke="${INK}" stroke-width="5"/>
      ${phone(428, 200, 104, 180)}
      ${arrow(332, 330, 420, 330, 20)}${arrow(540, 330, 626, 330, 20)}
      <g fill="${INK}" stroke="#fff" stroke-width="5">
        <rect x="660" y="250" width="240" height="200"/>
        <rect x="628" y="170" width="74" height="280"/><rect x="858" y="170" width="74" height="280"/>
        <rect x="738" y="110" width="84" height="160"/>
        ${[628, 650, 672].map(x => `<rect x="${x}" y="150" width="16" height="22"/>`).join('')}
        ${[858, 880, 902].map(x => `<rect x="${x}" y="150" width="16" height="22"/>`).join('')}
      </g>
      <polygon points="622,172 665,96 708,172" fill="${RED}" stroke="#fff" stroke-width="5"/>
      <polygon points="852,172 895,96 938,172" fill="${RED}" stroke="#fff" stroke-width="5"/>
      <polygon points="732,112 780,30 828,112" fill="${RED}" stroke="#fff" stroke-width="5"/>
      <path d="M752 450 L752 390 Q780 352 808 390 L808 450 Z" fill="${RED}" stroke="#fff" stroke-width="5"/>
      <g fill="${RED}"><rect x="658" y="230" width="12" height="34"/><rect x="890" y="230" width="12" height="34"/><rect x="774" y="160" width="12" height="34"/></g>
      ${tag(191, 72, 'GERÇEK DÜNYA', { fs: 34 })}${tag(780, 488, 'ZİHİN DÜNYASI', { fs: 34, bg: RED })}
      ${tag(191, 486, 'OKUL', { fs: 34, bg: '#fff', fg: INK, st: INK })}`),

    uyanis: () => wrap(`
      ${rays(480, 250, 20, '#e60012', '#b0000e')}
      <polygon points="${burstPts(480, 250, 270, 170, 15, 9)}" fill="#fff" stroke="${INK}" stroke-width="10"/>
      <polygon points="${burstPts(480, 250, 180, 120, 11, 31)}" fill="${INK}"/>
      <g transform="translate(270 40) scale(.84)">
        <g transform="translate(-26 -8) rotate(-6 250 250)"><clipPath id="mL"><rect x="0" y="0" width="250" height="500"/></clipPath><path d="${MASK}" clip-path="url(#mL)" fill="#fff" stroke="${RED}" stroke-width="12"/></g>
        <g transform="translate(26 8) rotate(6 250 250)"><clipPath id="mR"><rect x="250" y="0" width="250" height="500"/></clipPath><path d="${MASK}" clip-path="url(#mR)" fill="#fff" stroke="${RED}" stroke-width="12"/></g>
        <path d="M96 240 C120 210 168 206 206 232 C176 262 130 268 96 240 Z" fill="${INK}" transform="translate(-26 -8) rotate(-6 250 250)"/>
        <path d="M404 240 C380 210 332 206 294 232 C324 262 370 268 404 240 Z" fill="${INK}" transform="translate(26 8) rotate(6 250 250)"/>
      </g>
      <polygon points="480,70 470,150 492,190 466,250 494,300 472,360 486,430" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="bevel"/>
      <g fill="#fff" stroke="${INK}" stroke-width="4">
        <polygon points="300,120 330,96 322,138"/><polygon points="660,110 700,92 676,140"/><polygon points="250,330 276,350 236,360"/><polygon points="700,360 740,380 704,396"/>
      </g>
      ${tag(480, 470, 'PERSONA UYANIR!', { fs: 46, r: -3 })}`),

    ekip: () => wrap(`
      ${rays(480, 330, 18, '#1c1c1c', '#0c0c0c')}
      <polygon points="${burstPts(480, 300, 330, 230, 16, 55)}" fill="${RED}" opacity=".9"/>
      ${person(150, 440, 0.9)}
      ${person(360, 440, 1.0)}
      ${person(580, 440, 0.95, '<circle cx="512" cy="232" r="26" fill="#0a0a0a"/><circle cx="648" cy="232" r="26" fill="#0a0a0a"/>')}
      ${cat(800, 440)}
      ${tag(150, 476, 'JOKER', { fs: 32, bg: RED })}${tag(360, 484, 'RYUJI', { fs: 32 })}${tag(580, 476, 'ANN', { fs: 32 })}${tag(800, 484, 'MORGANA', { fs: 32 })}
      ${tag(480, 56, 'KALP HIRSIZLARI', { fs: 44, bg: '#fff', fg: RED, st: INK })}`),

    cagri: () => wrap(`
      ${rays(270, 260, 16, '#5c0009', '#3d0006')}
      <g transform="translate(250 250) rotate(-8)">
        <rect x="-176" y="-124" width="352" height="248" fill="rgba(0,0,0,.5)" transform="translate(12 12)"/>
        <rect x="-176" y="-124" width="352" height="248" fill="${RED}" stroke="${INK}" stroke-width="10"/>
        <polygon points="-176,-124 -96,-124 -176,-44" fill="${INK}"/><polygon points="176,124 96,124 176,44" fill="${INK}"/>
        <rect x="-140" y="-62" width="150" height="54" fill="#fff"/><text x="-65" y="-21" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="40" fill="${INK}">KALBİNİ</text>
        <rect x="-30" y="2" width="180" height="54" fill="${INK}"/><text x="60" y="42" text-anchor="middle" font-family="Impact, sans-serif" font-size="42" fill="#fff">ÇALACAĞIZ!</text>
      </g>
      ${arrow(450, 260, 590, 260)}
      <rect x="650" y="350" width="200" height="90" fill="${INK}" stroke="#fff" stroke-width="6"/>
      ${crown(750, 270, 0.9)}
      <g fill="#fff" stroke="${INK}" stroke-width="4">
        <polygon points="${starPts(640, 150, 26, 10)}"/><polygon points="${starPts(880, 180, 20, 8)}"/><polygon points="${starPts(860, 90, 14, 6)}"/>
      </g>
      ${tag(250, 474, 'ÇAĞRI KARTI', { fs: 36 })}${tag(750, 480, 'HAZİNE', { fs: 38, bg: RED })}`),

    itiraf: () => wrap(`
      ${rays(480, 230, 18, '#e60012', '#c2000f')}
      <path d="M466 300 L458 196" stroke="${INK}" stroke-width="10"/>
      <rect x="440" y="140" width="40" height="64" rx="20" fill="#ddd" stroke="${INK}" stroke-width="7"/>
      <polygon points="370,296 590,296 566,478 394,478" fill="${INK}" stroke="#fff" stroke-width="6"/>
      <rect x="352" y="282" width="256" height="30" fill="${INK}" stroke="#fff" stroke-width="6"/>
      <g transform="translate(150 410) rotate(-18)"><clipPath id="cL"><rect x="-140" y="-100" width="140" height="200"/></clipPath><g clip-path="url(#cL)">${crown(0, 0, 0.7)}</g></g>
      <g transform="translate(250 440) rotate(22)"><clipPath id="cR"><rect x="0" y="-100" width="140" height="200"/></clipPath><g clip-path="url(#cR)">${crown(0, 0, 0.7)}</g></g>
      <path d="M560 150 C560 90 640 60 740 60 C850 60 920 90 920 150 C920 210 850 238 740 238 C700 238 668 234 640 226 L560 270 L590 210 C570 196 560 174 560 150 Z" fill="#fff" stroke="${INK}" stroke-width="8"/>
      <text x="740" y="168" text-anchor="middle" font-family="Impact, sans-serif" font-size="58" fill="${INK}">SUÇLUYUM...</text>
      <g transform="translate(770 400) rotate(-10)">
        <rect x="-150" y="-50" width="300" height="100" fill="none" stroke="#fff" stroke-width="10"/>
        <rect x="-138" y="-38" width="276" height="76" fill="${INK}"/>
        <text x="0" y="18" text-anchor="middle" font-family="Impact, sans-serif" font-size="50" fill="#fff">GÖREV TAMAM</text>
      </g>`)
  };
  function scene(key) { return SCENES[key] ? SCENES[key]() : ''; }

  return { starPts, burstPts, paper, emblem, stars, sparks, scene };
})();
