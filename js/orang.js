// Alat gambar dasar + gambar karakter. Semua gambar adalah teks SVG.
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
const R = (x, y, w, h, r, f, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
const E = (x, y, rx, ry, f, a = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${a}/>`;
const C = (x, y, r, f, a = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`;
const L = (d, s, w, a = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const T = (x, y, isi, a = '') => `<g transform="translate(${x} ${y}) ${a}">${isi}</g>`;
const HATI = (x, y, s, f) => T(x, y, P('M0,9 C-14,-1 -10,-12 -4,-11 C-1,-11 0,-8 0,-7 C0,-8 1,-11 4,-11 C10,-12 14,-1 0,9Z', f), `scale(${s})`);
const BINTANG = (x, y, s, f) => T(x, y, P('M0,-11 L3,-4 L11,-3 L5,2 L7,10 L0,6 L-7,10 L-5,2 L-11,-3 L-3,-4Z', f, `stroke="${f}" stroke-width="3" stroke-linejoin="round"`), `scale(${s})`);
const BUNGA = (x, y, s, f, t = '#ffd54a') => T(x, y, [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-7" rx="5" ry="6.5" fill="${f}" transform="rotate(${a})"/>`).join('') + C(0, 0, 4, t), `scale(${s})`);

function campur(a, b, t) {
  const h = c => (c.length === 4 ? [1, 2, 3].map(i => parseInt(c[i] + c[i], 16)) : [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)));
  const p = h(a), q = h(b);
  return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
const gelap = (c, t = .18) => campur(c, '#3a1f4d', t);
const terang = (c, t = .3) => campur(c, '#ffffff', t);

const KULIT = ['#ffe3cf', '#fbd0ae', '#f0b98d', '#dc9c6c', '#b97a4e', '#8d5836', '#64402b', '#b9e6a5', '#b5d3ff', '#e3c1ff'];
const WARNA_RAMBUT = ['#2e2430', '#55352a', '#8a5432', '#c8803f', '#f3c95f', '#fbeecb', '#d9492f', '#ff7fb0', '#b07cf2', '#5aa8f5', '#3fc9b4', '#8ed154', '#c4c6d3', '#ffffff'];
const WARNA = ['#ff6f7d', '#ff9f5a', '#ffd257', '#8ed46b', '#46c7b0', '#58b4f2', '#5a78e8', '#a57cf0', '#ff8fc4', '#ffffff', '#b98a63', '#4a4763'];
const WARNA_MATA = ['#3b2a33', '#7a4a2a', '#3f8fd9', '#37a877', '#8d62d6', '#e0699b', '#e09a2d'];

/* ---------- Lengan & kaki: kurva yang bisa dipotong untuk lengan baju / celana ---------- */
const titik = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function kurva(p0, p1, p2, t = 1) {
  const a = titik(p0, p1, t), b = titik(p1, p2, t), c = titik(a, b, t);
  return `M${p0} Q${a} ${c}`;
}
const POSE = {
  berdiri: { l: [[86, 218], [66, 246], [62, 282]], k: [[103, 288], [101, 330], [101, 366]] },
  pegang: { l: [[86, 218], [58, 262], [40, 256]], k: [[103, 288], [101, 330], [101, 366]] },
  angkat: { l: [[86, 218], [44, 224], [30, 188]], k: [[103, 288], [92, 326], [84, 358]] },
  lambai: { l: [[86, 218], [44, 224], [26, 182]], k: [[103, 288], [101, 330], [101, 366]] },
  duduk: { l: [[86, 218], [66, 246], [70, 278]], k: [[101, 290], [88, 304], [90, 342]] },
};
const cermin = p => [240 - p[0], p[1]];
// Posisi tangan (kiri = 0, kanan = 1) untuk pose tertentu
function tangan(o, sisi) {
  const p = o.pg && o.pg[sisi] ? (o.pose === 'angkat' ? POSE.angkat : POSE.pegang) : POSE[o.pose] || POSE.berdiri;
  return sisi ? cermin(p.l[2]) : p.l[2];
}

/* ---------- Rambut ---------- */
const PONI = {
  rata: 'M34,134 C25,62 66,28 120,28 C174,28 215,62 206,134 C203,118 199,108 193,99 C172,90 150,106 120,106 C90,106 68,90 47,99 C41,108 37,118 34,134Z',
  samping: 'M34,132 C25,60 68,26 122,26 C182,26 215,60 206,132 C202,104 192,86 170,74 C150,94 100,110 54,94 C44,104 38,116 34,132Z',
  tengah: 'M33,140 C24,60 70,26 120,26 C170,26 216,60 207,140 C201,112 168,98 126,60 L120,50 L114,60 C72,98 39,112 33,140Z',
  pendek: 'M35,126 C27,60 68,26 122,26 C178,26 213,60 205,126 C201,112 196,101 188,92 C176,98 164,92 158,80 C146,98 120,102 104,84 C92,100 70,102 57,91 C46,100 39,112 35,126Z',
};
const kilau = L('M66,62 Q88,42 116,40', '#ffffff', 8, 'opacity=".28"');
const BOB = 'M30,120 C22,50 70,26 120,26 C170,26 218,50 210,120 C216,160 214,190 206,208 C180,220 150,206 120,206 C90,206 60,220 34,208 C26,190 24,160 30,120Z';
const PANJANG = 'M30,120 C22,50 70,26 120,26 C170,26 218,50 210,120 C218,180 218,246 208,286 C182,302 150,290 120,290 C90,290 58,302 32,286 C22,246 22,180 30,120Z';
const IKAL = 'M30,110 C22,48 70,24 120,24 C170,24 218,48 210,110 C230,126 224,150 214,160 C234,176 230,202 216,212 C232,230 224,258 206,262 C200,290 168,292 156,276 C140,288 100,288 84,276 C72,292 40,290 34,262 C16,258 8,230 24,212 C10,202 6,176 26,160 C16,150 10,126 30,110Z';
const RAMBUT = {
  botak: {},
  cepak: { d: (c, g) => P('M39,112 C36,62 72,36 120,36 C168,36 204,62 201,112 C194,92 180,80 162,76 C134,70 106,70 78,76 C60,80 46,92 39,112Z', c) },
  pendek: { d: c => P(PONI.pendek, c) + kilau },
  jabrik: { d: c => P('M35,126 L42,96 L24,86 L48,68 L40,42 L72,44 L82,16 L106,34 L126,6 L142,32 L172,16 L174,44 L204,44 L194,68 L218,86 L199,96 L205,126 C198,106 190,96 180,89 L160,98 L146,83 L122,100 L104,83 L84,98 L64,88 C48,97 41,109 35,126Z', c, `stroke="${c}" stroke-width="6" stroke-linejoin="round"`) + kilau },
  klimis: { d: (c, g) => P(PONI.samping, c) + L('M170,74 Q150,50 118,42', g, 4, 'opacity=".5"') + kilau },
  mohawk: { b: c => P('M92,60 L84,18 L104,28 L110,-8 L126,14 L146,-6 L144,28 L164,20 L150,60Z', c, `stroke="${c}" stroke-width="10" stroke-linejoin="round"`), d: (c, g) => P('M94,84 C86,50 100,34 120,34 C140,34 154,50 146,84 C138,94 128,84 120,96 C112,84 102,94 94,84Z', c) },
  kribo: { b: c => [[120, 14, 52], [60, 34, 46], [180, 34, 46], [22, 84, 42], [218, 84, 42], [18, 136, 36], [222, 136, 36], [120, 80, 96]].map(a => C(a[0], a[1], a[2], c)).join(''), d: (c, g) => P('M36,122 C34,60 74,36 120,36 C166,36 206,60 204,122 C196,104 186,98 176,92 C168,98 158,96 152,88 C142,98 128,98 120,88 C112,98 98,98 88,88 C82,96 72,98 64,92 C54,98 44,104 36,122Z', c) + [[40, 40], [90, 6], [150, 4], [204, 44], [10, 100], [230, 100]].map(a => L(`M${a[0] - 10},${a[1]} q10,-12 20,0`, g, 4, 'opacity=".35"')).join('') },
  bob: { b: (c, g) => P(BOB, g), d: c => P(PONI.rata, c) + kilau },
  panjang: { b: (c, g) => P(PANJANG, g), d: c => P(PONI.tengah, c) + kilau },
  poni: { b: (c, g) => P(PANJANG, g), d: c => P(PONI.rata, c) + kilau },
  ikal: { b: (c, g) => P(IKAL, g), d: c => P(PONI.samping, c) + kilau },
  kuncirdua: { b: (c, g) => [0, 1].map(s => T(s ? 240 : 0, 0, P('M42,88 C-4,72 -24,140 -2,204 C8,224 28,210 34,190 C46,160 56,120 42,88Z', c) + L('M14,110 Q0,150 10,190', g, 4, 'opacity=".5"'), s ? 'scale(-1 1)' : '')).join(''), d: c => P(PONI.rata, c) + kilau + C(38, 92, 12, '#ff6f9f') + C(202, 92, 12, '#ff6f9f') },
  kuncirkuda: { b: (c, g) => P('M140,36 C160,-30 250,-12 242,72 C240,120 224,146 236,190 C196,184 184,130 196,92 C194,56 168,44 140,48Z', c) + L('M206,20 Q226,60 214,130', g, 4, 'opacity=".5"'), d: c => P(PONI.samping, c) + kilau + E(164, 30, 15, 11, '#58c4e8', 'transform="rotate(25 164 30)"') },
  cepol: { b: (c, g) => C(120, 8, 38, c) + L('M100,2 Q120,-22 140,4 Q128,24 108,14', g, 4, 'opacity=".5"'), d: c => P(PONI.samping, c) + kilau + R(94, 26, 52, 12, 6, '#ff9f5a') },
  cepoldua: { b: (c, g) => [52, 188].map(x => C(x, 30, 34, c) + L(`M${x - 14},26 q14,-20 26,2 q-8,16 -20,8`, g, 4, 'opacity=".5"')).join(''), d: c => P(PONI.tengah, c) + kilau },
  kepang: { b: (c, g) => P(BOB, g), d: c => P(PONI.tengah, c) + kilau, a: (c, g) => [36, 204].map(x => [196, 218, 240, 260].map((y, i) => E(x, y, 16 - i, 14, i % 2 ? c : campur(c, g, .5))).join('') + R(x - 9, 268, 18, 9, 4, '#ffd257') + P(`M${x - 8},276 L${x + 8},276 L${x + 11},292 L${x - 11},292Z`, c)).join('') },
  hijab: { a: (c, g) => P('M120,20 C50,20 22,70 25,132 C27,184 42,222 66,246 C92,266 148,266 174,246 C198,222 213,184 215,132 C218,70 190,20 120,20Z M120,62 C76,62 52,88 52,128 C52,170 84,192 120,192 C156,192 188,170 188,128 C188,88 164,62 120,62Z', c, 'fill-rule="evenodd"') + L('M52,176 Q84,226 150,224', g, 5, 'opacity=".4"') + L('M66,196 Q100,244 168,236', g, 4, 'opacity=".3"') + L('M58,84 Q82,50 122,48', '#fff', 7, 'opacity=".25"') + BUNGA(172, 206, 1.1, '#fff') },
};
// Rantai gunting (memendek) dan ramuan (memanjang)
const PENDEKKAN = { ikal: 'panjang', panjang: 'bob', poni: 'bob', kepang: 'bob', kuncirdua: 'bob', kuncirkuda: 'bob', cepol: 'bob', cepoldua: 'bob', kribo: 'pendek', bob: 'pendek', klimis: 'cepak', jabrik: 'cepak', pendek: 'cepak', mohawk: 'cepak', cepak: 'botak' };
const PANJANGKAN = { botak: 'cepak', cepak: 'pendek', pendek: 'bob', klimis: 'bob', jabrik: 'bob', mohawk: 'jabrik', bob: 'poni', kribo: 'ikal', poni: 'ikal', panjang: 'ikal', cepol: 'panjang', cepoldua: 'panjang', kuncirdua: 'panjang', kuncirkuda: 'panjang', kepang: 'panjang' };

/* ---------- Topi & kacamata (digambar di koordinat kepala) ---------- */
const TOPI = {
  tanpa: () => '',
  pet: (c, g) => P('M42,76 C44,24 82,8 120,8 C158,8 196,24 198,76 Q120,56 42,76Z', c) + P('M44,74 Q120,48 196,74 Q214,92 190,94 Q120,72 50,94 Q26,92 44,74Z', g) + C(120, 9, 7, g) + BINTANG(120, 42, 1.4, '#fff'),
  ultah: (c, g) => P('M78,56 L120,-46 L162,56 Q120,70 78,56Z', c) + L('M92,28 Q120,40 148,28', '#fff', 7) + L('M104,-4 Q120,4 136,-4', '#fff', 7) + C(120, -48, 13, '#ffd257'),
  mahkota: c => P('M66,56 L58,2 L88,26 L120,-12 L152,26 L182,2 L174,56 Q120,70 66,56Z', '#ffd257', 'stroke="#ffd257" stroke-width="6" stroke-linejoin="round"') + P('M66,44 Q120,58 174,44 L174,58 Q120,72 66,58Z', '#f2b23a') + C(120, 34, 8, c) + C(88, 38, 5, '#58c4e8') + C(152, 38, 5, '#58c4e8'),
  kucing: (c, g) => L('M44,70 Q120,-6 196,70', c, 12) + P('M48,54 L46,-4 L92,24Z', c, `stroke="${c}" stroke-width="10" stroke-linejoin="round"`) + P('M192,54 L194,-4 L148,24Z', c, `stroke="${c}" stroke-width="10" stroke-linejoin="round"`) + P('M56,40 L55,12 L78,26Z', '#ffc4d8') + P('M184,40 L185,12 L162,26Z', '#ffc4d8'),
  kelinci: (c, g) => L('M44,70 Q120,-6 196,70', c, 12) + E(84, -14, 17, 48, c, 'transform="rotate(-10 84 -14)"') + E(156, -14, 17, 48, c, 'transform="rotate(10 156 -14)"') + E(84, -12, 8, 34, '#ffc4d8', 'transform="rotate(-10 84 -12)"') + E(156, -12, 8, 34, '#ffc4d8', 'transform="rotate(10 156 -12)"'),
  pita: (c, g) => P('M120,30 C92,-8 60,4 66,34 C60,62 94,66 120,38 C146,66 180,62 174,34 C180,4 148,-8 120,30Z', c) + L('M84,24 L104,32 M156,24 L136,32', g, 4) + C(120, 33, 12, g),
  bunga: c => [[52, 74], [78, 48], [120, 36], [162, 48], [188, 74]].map((p, i) => BUNGA(p[0], p[1], 2.1, i % 2 ? '#fff' : c)).join(''),
  koki: () => P('M74,60 L70,12 C30,10 38,-36 76,-28 C88,-58 152,-58 164,-28 C202,-36 210,10 170,12 L166,60 Q120,72 74,60Z', '#fff') + P('M73,44 Q120,58 167,44 L166,62 Q120,76 74,62Z', '#e6e8f2') + L('M100,18 L102,40 M140,18 L138,40', '#e1e3ee', 4),
  kupluk: (c, g) => P('M42,72 C44,20 80,0 120,0 C160,0 196,20 198,72Z', c) + L('M88,14 L78,60 M120,4 L120,60 M152,14 L162,60', g, 4, 'opacity=".5"') + R(34, 56, 172, 28, 14, g) + C(120, -6, 18, '#fff'),
  jerami: (c, g) => E(120, 66, 118, 22, '#f0c978') + P('M64,64 C64,10 88,-4 120,-4 C152,-4 176,10 176,64 Q120,78 64,64Z', '#f7d88f') + P('M64,44 Q120,58 176,44 L176,62 Q120,77 64,62Z', c),
  peci: () => P('M62,60 L70,4 Q120,-8 170,4 L178,60 Q120,42 62,60Z', '#38334a') + L('M70,8 Q120,-3 170,8', '#5a5474', 5),
  helm: (c, g) => P('M30,104 C22,34 66,4 120,4 C174,4 218,34 210,104 L188,104 C186,78 160,68 120,68 C80,68 54,78 52,104Z', c) + L('M120,8 L120,62 M82,14 L74,68 M158,14 L166,68', '#fff', 7, 'opacity=".6"'),
};
const KACAMATA = {
  tanpa: () => '',
  bulat: c => L('M112,130 Q120,124 128,130 M64,128 L42,122 M176,128 L198,122', c, 5) + C(88, 131, 24, '#fff', `fill-opacity=".25" stroke="${c}" stroke-width="5"`) + C(152, 131, 24, '#fff', `fill-opacity=".25" stroke="${c}" stroke-width="5"`),
  hitam: c => L('M40,120 L200,120', c, 5) + R(60, 114, 56, 36, 15, '#38334a') + R(124, 114, 56, 36, 15, '#38334a') + L('M72,124 L84,122 M136,124 L148,122', '#fff', 5, 'opacity=".5"'),
  hati: c => L('M40,122 L200,122', c, 5) + HATI(88, 134, 2.5, c) + HATI(152, 134, 2.5, c) + HATI(88, 133, 1.7, '#ffffff66') + HATI(152, 133, 1.7, '#ffffff66'),
  bintang: c => L('M40,122 L200,122', c, 5) + BINTANG(88, 132, 2.5, c) + BINTANG(152, 132, 2.5, c),
};

/* ---------- Mata, mulut, riasan ---------- */
const MATA = {
  bulat: c => E(0, 0, 11, 14.5, c) + C(-3.5, -5, 4.4, '#fff') + C(3.5, 5, 2, '#fff'),
  besar: c => E(0, 0, 18, 20, '#fff') + E(0, 1, 13, 15.5, c) + E(0, 2, 7, 9, '#2a2030') + C(-4, -5, 5, '#fff') + C(5, 7, 2.4, '#fff'),
  lentik: c => E(0, 0, 12, 15, c) + C(-3.5, -5, 4.6, '#fff') + C(4, 5, 2.2, '#fff') + L('M-12,-9 L-19,-14 M-8,-14 L-12,-21', '#3b2a33', 4),
  kucing: c => P('M-19,-6 Q-2,-22 18,0 Q0,18 -19,-6Z', '#fff') + E(0, -1, 8.5, 12, c) + C(-3, -5, 3.4, '#fff') + L('M-22,-10 Q-2,-24 18,0', '#3b2a33', 4),
  kalem: c => E(0, 2, 11, 12, c) + C(-3.5, -1, 3.8, '#fff') + L('M-15,-7 Q0,-14 14,-7', '#3b2a33', 5),
  senyum: () => L('M-13,4 Q0,-14 13,4', '#3b2a33', 6),
};
const MULUT = {
  senyum: (b) => L('M104,164 Q120,178 136,164', b || '#a5414f', 5.5),
  ketawa: (b) => P('M100,160 Q120,166 140,160 Q138,186 120,186 Q102,186 100,160Z', '#8c2f42') + E(120, 180, 10, 6, '#ff8a94') + (b ? L('M100,160 Q120,166 140,160 Q138,186 120,186 Q102,186 100,160Z', b, 4) : ''),
  kecil: (b) => L('M112,168 Q120,174 128,168', b || '#a5414f', 5.5),
  kucing: (b) => L('M104,164 Q112,174 120,165 Q128,174 136,164', b || '#a5414f', 5),
  melet: (b) => P('M112,169 L130,169 Q132,186 121,186 Q111,186 112,169Z', '#ff7f8c') + L('M104,164 Q120,174 136,164', b || '#a5414f', 5.5),
  oo: (b) => E(120, 170, 8, 9.5, '#8c2f42', b ? `stroke="${b}" stroke-width="4"` : ''),
  sedih: (b) => L('M106,174 Q120,162 134,174', b || '#a5414f', 5.5),
};
const RIASAN = {
  tanpa: () => '',
  pipi: () => E(66, 157, 13, 8.5, '#ff7f93', 'opacity=".45"') + E(174, 157, 13, 8.5, '#ff7f93', 'opacity=".45"'),
  bintik: () => [[60, 152], [70, 159], [79, 151], [161, 151], [170, 159], [180, 152]].map(p => C(p[0], p[1], 2.7, '#b0623f', 'opacity=".55"')).join(''),
  kumis: () => L('M70,154 L44,149 M70,161 L45,165 M170,154 L196,149 M170,161 L195,165', '#4a3a48', 3.5) + E(120, 153, 6.5, 4.5, '#ff8fa8'),
  hati: () => HATI(66, 158, .95, '#ff6f93') + HATI(174, 158, .95, '#ff6f93'),
  bintang: () => BINTANG(66, 157, .7, '#ffbf3d') + BINTANG(174, 157, .7, '#ffbf3d'),
  pelangi: () => ['#ff6f7d', '#ffd257', '#58c4e8'].map((c, i) => L(`M${54 + i},${151 + i * 6} L76,${151 + i * 6}`, c, 5) + L(`M164,${151 + i * 6} L${186 - i},${151 + i * 6}`, c, 5)).join(''),
};

/* ---------- Baju ---------- */
const BADAN = 'M87,203 Q120,192 153,203 L163,290 Q120,301 77,290Z';
const kiriX = y => 87 - (y - 203) * .115;
const garis = (y, c, w) => L(`M${kiriX(y) + w / 2},${y} Q120,${y + 9} ${240 - kiriX(y) - w / 2},${y}`, c, w, 'stroke-linecap="butt"');
const GAUN = (h) => `M87,203 Q120,192 153,203 L158,252 Q180,${h - 32} 188,${h} Q120,${h + 18} 52,${h} Q60,${h - 32} 82,252Z`;
const kerah = c => P('M100,199 Q120,214 140,199 Q120,190 100,199Z', c);
const ATASAN = {
  kaos: { l: .45, g: (c, g) => P(BADAN, c) },
  garis: { l: .45, g: (c, g, a) => P(BADAN, c) + [222, 246, 270].map(y => garis(y, a, 11)).join('') },
  hati: { l: .45, g: (c, g, a) => P(BADAN, c) + HATI(120, 246, 2, a) },
  bintang: { l: .9, g: (c, g, a) => P(BADAN, c) + BINTANG(120, 246, 1.8, a) + garis(285, g, 9) },
  hoodie: { l: .9, g: (c, g, a) => P(BADAN, c) + P('M80,206 Q120,236 160,206 Q152,192 120,192 Q88,192 80,206Z', g) + L('M110,222 L110,242 M130,222 L130,242', '#fff', 4) + P('M96,262 Q120,256 144,262 L150,284 Q120,292 90,284Z', g, 'opacity=".55"') },
  kemeja: { l: .9, g: (c, g, a) => P(BADAN, c) + L('M120,206 L120,294', g, 4) + [226, 248, 270].map(y => C(120, y, 4, a)).join('') + P('M120,210 L98,198 L92,214 L106,222Z M120,210 L142,198 L148,214 L134,222Z', terang(c, .45)) },
  batik: { l: .5, g: (c, g, a) => P(BADAN, c) + [[100, 220], [140, 220], [120, 238], [96, 254], [144, 254], [120, 272]].map(p => BUNGA(p[0], p[1], 1, a, g)).join('') + kerah(g) },
  overall: { l: .45, g: (c, g, a) => P(BADAN, a) + P('M96,232 Q120,238 144,232 L148,254 L160,258 L163,290 Q120,301 77,290 L80,258 L92,254Z', c) + L('M98,234 L94,202 M142,234 L146,202', c, 9) + C(99, 236, 5, '#ffd257') + C(141, 236, 5, '#ffd257') + R(106, 252, 28, 20, 6, g, 'opacity=".6"') },
  jaket: { l: .92, g: (c, g, a) => P(BADAN, a) + P('M87,203 Q100,196 110,196 L108,298 Q90,296 77,290Z', c) + P('M153,203 Q140,196 130,196 L132,298 Q150,296 163,290Z', c) + L('M108,200 L106,296 M132,200 L134,296', g, 4) },
  bola: { l: .5, g: (c, g, a) => P(BADAN, c) + L('M90,206 L82,288 M150,206 L158,288', a, 7) + `<text x="120" y="266" font-size="46" font-weight="900" text-anchor="middle" fill="${a}" font-family="Verdana,sans-serif">7</text>` },
  piyama: { l: .9, g: (c, g, a) => P(BADAN, c) + [[98, 222], [140, 226], [104, 256], [142, 258], [118, 280]].map(p => C(p[0], p[1], 5, a)).join('') + L('M120,206 L120,294', g, 3) + kerah(a) },
  gaun: { l: .4, gaun: 1, g: (c, g, a, h) => P(GAUN(h), c) + L('M83,250 Q120,260 157,250', a, 9) + HATI(120, 254, 1, '#fff') + L(`M56,${h - 4} Q120,${h + 13} 184,${h - 4}`, a, 6) },
  putri: { l: .3, gaun: 1, g: (c, g, a, h) => P(`M82,250 Q50,280 34,${h + 6} Q56,${h + 16} 76,${h + 8} Q98,${h + 20} 120,${h + 12} Q142,${h + 20} 164,${h + 8} Q184,${h + 16} 206,${h + 6} Q190,280 158,250Z`, c) + P(`M100,252 Q92,290 86,${h + 10} Q120,${h + 20} 154,${h + 10} Q148,290 140,252Z`, terang(c, .5)) + P('M87,203 Q120,192 153,203 L158,254 Q120,264 82,254Z', g) + BINTANG(120, 232, 1, '#ffd257') + [[58, 300], [182, 300], [120, 300]].map(p => BINTANG(p[0], p[1], .6, '#fff')).join('') },
  polkadot: { l: 0, gaun: 1, g: (c, g, a, h) => P(GAUN(h), c) + [[104, 224], [138, 232], [98, 276], [140, 272], [76, 312], [118, 304], [162, 314]].map(p => C(p[0], p[1], 6.5, a)).join('') + kerah('#fff') },
};
const BAWAHAN = {
  panjang: { t: .93, g: '' }, pendek: { t: .42, g: '' }, legging: { t: .97, w: -3, g: '' },
  jeans: { t: .8, lipat: 1 },
  rok: { t: 0, rok: (c, g, h) => P(`M80,270 Q120,282 160,270 L178,${h} Q120,${h + 14} 62,${h}Z`, c) + L(`M100,284 L94,${h + 4} M140,284 L146,${h + 4} M120,286 L120,${h + 6}`, g, 4, 'opacity=".4"') },
  tutu: { t: 0, rok: (c, g, h) => P(`M80,272 Q40,284 38,${h - 6} Q56,${h + 8} 72,${h} Q90,${h + 12} 106,${h + 3} Q120,${h + 14} 134,${h + 3} Q150,${h + 12} 168,${h} Q184,${h + 8} 202,${h - 6} Q200,284 160,272Z`, terang(c, .45)) + P(`M82,272 Q58,286 58,${h - 14} Q90,${h} 120,${h - 6} Q150,${h} 182,${h - 14} Q182,286 158,272Z`, c) },
  sarung: { t: 0, rok: (c, g, h) => P(`M79,270 Q120,282 161,270 L166,${h + 18} Q120,${h + 30} 74,${h + 18}Z`, c) + L(`M96,280 L92,${h + 22} M144,280 L148,${h + 22}`, g, 5, 'opacity=".6"') + L(`M78,300 Q120,311 162,300 M76,${h + 2} Q120,${h + 13} 164,${h + 2}`, '#fff', 4, 'opacity=".55"') },
};
const SEPATU = {
  tanpa: (c, g, k) => E(-3, 0, 17, 10, k),
  sneaker: (c, g) => P('M-22,8 C-24,-8 -12,-16 6,-15 C16,-14 16,0 14,8Z', c) + R(-24, 5, 40, 8, 4, '#fff') + L('M-10,-6 L-3,-10 M-13,0 L-5,-4', '#fff', 3),
  boots: (c, g) => P('M-22,8 C-24,-6 -14,-10 -14,-14 L-15,-36 L15,-36 L14,8Z', c) + R(-24, 5, 40, 8, 4, g) + R(-17, -40, 34, 9, 4, g),
  flat: (c, g) => P('M-22,10 C-24,-4 -12,-10 6,-9 C16,-8 16,2 14,10Z', c) + HATI(-10, -2, .6, '#fff'),
  sandal: (c, g, k) => E(-3, 2, 17, 9, k) + R(-22, 5, 37, 7, 3.5, g) + L('M-14,4 Q-6,-12 6,3', c, 6),
  kaoskaki: (c, g) => P('M-20,9 C-22,-6 -14,-8 -13,-14 L-14,-28 L14,-28 L13,9Z', '#fff') + L('M-13,-22 L13,-22', c, 5) + E(-12, 4, 9, 6, c, 'opacity=".7"'),
};

/* ---------- Gambar satu karakter utuh (kotak 240 x 400, telapak kaki di y=390) ---------- */
function gambarOrang(o, pose = 'berdiri', opsi = {}) {
  const k = KULIT[o.kulit], kg = gelap(k, .16), cr = o.wr, gr = gelap(cr, .22);
  const r = RAMBUT[o.rambut] || {}, at = ATASAN[o.atas], bw = BAWAHAN[o.bawah];
  const ps = POSE[pose] || POSE.berdiri, duduk = pose === 'duduk', h = duduk ? 316 : 336;
  const pg = o.pg || [];
  const bagian = (sisi, isi) => sisi ? `<g transform="translate(240 0) scale(-1 1)">${isi}</g>` : isi;
  let s = opsi.bayangan === false ? '' : `<ellipse class="bayangan" cx="120" cy="${duduk ? 350 : 388}" rx="62" ry="10" fill="#40205a" opacity="${duduk || pose === 'angkat' ? 0 : .16}"/>`;
  s += r.b ? `<g class="rambut">${r.b(cr, gr)}</g>` : '';
  // kaki
  const cb = o.wb, gb = gelap(cb);
  [0, 1].forEach(i => {
    const q = ps.k, f = q[2];
    let t = L(kurva(...q), k, 25);
    if (!at.gaun && bw.t) {
      t += L(kurva(q[0], q[1], q[2], bw.t), cb, 31 + (bw.w || 0), 'style="stroke-linecap:butt"');
      if (bw.lipat) { const u = kurva(q[0], q[1], q[2], bw.t).split(' ').pop().split(','); t += R(u[0] - 17, u[1] - 6, 34, 11, 5, terang(cb, .4)); }
    }
    t += T(f[0], f[1] + 11, SEPATU[o.sepatu](o.ws, gelap(o.ws, .3), k));
    s += bagian(i, t);
  });
  // badan
  s += R(107, 184, 26, 26, 8, kg);
  if (!at.gaun) s += bw.rok ? bw.rok(cb, gb, h - 6) : P('M80,268 L160,268 L163,298 Q120,308 77,298Z', cb);
  s += at.g(o.wa, gelap(o.wa), o.wx, h);
  // lengan (yang terangkat digambar paling depan, supaya tidak tertutup rambut)
  let depan = '';
  [0, 1].forEach(i => {
    const angkat = pg[i] && pose !== 'angkat' ? POSE.pegang.l : (pose === 'lambai' && !i ? POSE.berdiri.l : ps.l);
    let t = L(kurva(...angkat), i ? k : k, 21) + C(angkat[2][0], angkat[2][1], 12.5, k);
    const cl = o.atas === 'overall' ? o.wx : (o.atas === 'putri' ? gelap(o.wa) : o.wa);
    if (at.l) t += L(kurva(angkat[0], angkat[1], angkat[2], at.l), gelap(cl, .07), 27);
    const lg = `<g class="lengan${i}">${bagian(i, t)}</g>`;
    if (pose === 'angkat' || (pose === 'lambai' && i && !pg[i])) depan += lg; else s += lg;
  });
  // kepala
  const hijab = o.rambut === 'hijab';
  let m = hijab ? '' : C(38, 134, 15, k) + C(202, 134, 15, k) + C(38, 135, 7.5, kg, 'opacity=".6"') + C(202, 135, 7.5, kg, 'opacity=".6"');
  m += P('M38,118 C38,66 74,42 120,42 C166,42 202,66 202,118 C202,172 168,199 120,199 C72,199 38,172 38,118Z', k);
  m += (RIASAN[o.riasan] || RIASAN.tanpa)();
  const mt = MATA[o.mata], cm = o.wm;
  m += `<g class="buka">${T(88, 132, mt(cm))}${T(152, 132, mt(cm), 'scale(-1 1)')}</g>`;
  m += `<g class="merem">${L('M75,133 Q88,143 101,133 M139,133 Q152,143 165,133', '#3b2a33', 5.5)}</g>`;
  if (o.riasan !== 'kumis') m += E(120, 151, 5.5, 3.8, kg);
  m += `<g class="mulut">${MULUT[o.mulut](o.bibir)}</g>`;
  m += `<g class="nganga">${E(120, 172, 15, 15, '#8c2f42')}${E(120, 180, 9, 6, '#ff8a94')}</g>`;
  const alis = L('M75,107 Q87,99 100,104 M165,107 Q153,99 140,104', o.rambut === 'hijab' ? '#4a3430' : campur(gr, '#3b2a33', .3), 5);
  m += hijab ? alis : '';
  if (r.d) m += `<g class="rambut">${r.d(cr, gr)}</g>`;
  if (r.a) m += r.a(cr, gr);
  m += hijab ? '' : `<g opacity=".75">${alis}</g>`;
  m += (KACAMATA[o.kaca] || KACAMATA.tanpa)(o.wk || '#ff6f9f');
  const busa = o.busa || 0;
  if (busa) m += [[120, 26, 34], [76, 40, 28], [164, 40, 28], [44, 78, 22], [196, 78, 22], [98, 8, 20], [146, 6, 22]].slice(0, 1 + busa * 2).map(b => C(b[0], b[1], b[2], '#fff') + C(b[0], b[1], b[2], '#d8ecff', 'opacity=".5"') + C(b[0] - 5, b[1] - 6, b[2] * .72, '#fff')).join('');
  if (o.topi && o.topi !== 'tanpa') m += TOPI[o.topi](o.wt, gelap(o.wt));
  return s + `<g class="kepala">${m}</g>` + depan;
}
const SKALA = [.62, .78, .92];
const pilih = a => a[Math.floor(Math.random() * a.length)];
function orangAcak() {
  const k = Object.keys;
  return {
    kulit: Math.floor(Math.random() * 7), rambut: pilih(k(RAMBUT).filter(x => x !== 'botak')), wr: pilih(WARNA_RAMBUT), mata: pilih(k(MATA)), wm: pilih(WARNA_MATA), mulut: pilih(['senyum', 'ketawa', 'kecil', 'kucing', 'melet']), bibir: '',
    riasan: pilih(k(RIASAN)), atas: pilih(k(ATASAN)), wa: pilih(WARNA), wx: pilih(WARNA), bawah: pilih(k(BAWAHAN)), wb: pilih(WARNA), sepatu: pilih(k(SEPATU)), ws: pilih(WARNA),
    topi: Math.random() < .35 ? pilih(k(TOPI)) : 'tanpa', wt: pilih(WARNA), kaca: Math.random() < .25 ? pilih(k(KACAMATA)) : 'tanpa', wk: pilih(WARNA), u: Math.floor(Math.random() * 3),
  };
}
