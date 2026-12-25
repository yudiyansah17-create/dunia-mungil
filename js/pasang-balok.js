// Menyambungkan model balok ke game. Gambar yang sudah dipotret dipakai dari aset/balok (window.GBR);
// pilihan warna lain dipotret langsung di perangkat. Kalau keduanya tidak bisa, gambar kode lama dipakai.
const GBR = window.GBR || {}, potretan = new Map();
// st yang memengaruhi gambar tiap perabot
const PAKAI_ST = { lemari: ['buka'], kulkas: ['buka'], nakas: ['nyala'], lampu: ['nyala'], cermin: ['nyala'], bak: ['air', 'penuh'], bak_depan: ['penuh'], kasur_depan: ['tidur'], wastafel: ['air'], dapur: ['air'], mesincuci: ['putar'], tv: ['saluran'], kompor: ['masak', 'n'], blender: ['isi'], kursi: ['c'], kursisalon: ['c'], kasir: ['bip'], ayunan_dudukan: ['i'] };
const kunciGbr = {
  benda: (j, p) => `b_${j}${p ? '_' + p : ''}`.replace(/[#]/g, '').replace(/\|/g, '-'),
  perabot: (j, st = {}) => 'p_' + j + (PAKAI_ST[j] || []).map(q => (st[q] ? `_${q}${st[q] === true ? 1 : st[q]}` : '')).join('').replace(/#/g, ''),
  latar: (n, o) => `l_${n}_${o.w}${n === 'ruang' ? `_${o.tema % DINDING.length}_${o.motif}${o.ubin ? '_ubin' : ''}` : ''}${o.i ?? ''}`,
};
const buatGbr = {
  benda: (j, p) => Balok.potret(() => MODEL.M[j](p), 2),
  perabot: (j, st) => Balok.potret(() => PB[j](st || {}), j.startsWith('b_') ? 2 : 1.5),
  latar: (n, o) => Balok.potret(() => PB[n](o), 1.2, n === 'awan' ? undefined : n === 'kota' ? (o.tegak ? [-500, 60, 1400, 1400] : [-320, 260, 1920, 900]) : [0, n === 'ruang' ? 0 : 300, o.w, 900]),
};
function ambilGbr(jenis, a, b) {
  const k = kunciGbr[jenis](a, b), s = GBR[k]; if (s) return { u: `aset/balok/${k}.webp?v=${GBR.v}`, x: s[0], y: s[1], w: s[2], h: s[3] };
  if (!potretan.has(k)) { const g = buatGbr[jenis](a, b); if (!g) return null; potretan.set(k, g); }
  return potretan.get(k);
}
const imgGbr = g => `<image href="${g.u}" x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" preserveAspectRatio="none" style="pointer-events:none"/>`;
const gbrBenda = (j, p) => { const g = MODEL.M[j] && ambilGbr('benda', j, p); return g ? imgGbr(g) + MODEL.lapis(j) : null; };
const gbrPerabot = (j, st) => { const g = ambilGbr('perabot', j, st); return g ? imgGbr(g) : null; };

Object.keys(BENDA).forEach(j => { const lama = BENDA[j].g; BENDA[j].g = p => gbrBenda(j, p) || lama(p); });
// lapisan bergerak yang digambar di belakang / di depan potret perabot
const LAPIS_BELAKANG = {
  jendela: () => `<g class="siang">${R(10, 10, 230, 200, 0, '#a9e2ff')}${R(168, 34, 44, 44, 10, '#ffdf6b')}${R(40, 62, 66, 22, 8, '#fff')}${R(54, 48, 36, 24, 8, '#fff')}${R(10, 160, 70, 50, 8, '#8fd77f')}${R(76, 176, 164, 34, 8, '#a5e092')}</g><g class="gelap">${R(10, 10, 230, 200, 0, '#3c4486')}${R(168, 34, 42, 42, 10, '#fff3b8')}${[[36, 40], [80, 70], [140, 32], [60, 130], [200, 130], [150, 100]].map(p => R(p[0], p[1], 7, 7, 2, '#fff3b8')).join('')}${R(10, 160, 70, 50, 8, '#4a7a78')}${R(76, 176, 164, 34, 8, '#568a80')}</g>`,
};
const LAPIS_DEPAN = {
  mesincuci: st => `<g class="${st.putar ? 'putar' : ''}" style="transform-origin:100px 167px">${R(62, 160, 38, 34, 9, '#ff9fcb') + R(96, 150, 34, 36, 9, '#ffd257') + R(80, 180, 40, 26, 8, '#8ed46b')}</g>${R(66, 126, 30, 9, 4, '#fff', 'opacity=".8"')}`,
  akuarium: () => `<g class="renang">${T(110, 66, BENDA.ikan.g(), 'scale(.6)')}</g><g class="renang2">${T(158, 112, `<g transform="scale(-.42 .42)">${BENDA.ikan.g()}</g>`)}</g>` + (gbrPerabot('akuarium_depan') || ''),
  kolam: () => `<g class="renang">${T(236, 2, BENDA.bebek.g())}</g>`,
  ayunan: () => [140, 320].map((x, i) => `<g class="tali${i}" style="transform-origin:${x}px 14px">${T(x - 50, 0, gbrPerabot('ayunan_dudukan', { i }) || '')}</g>`).join(''),
};
Object.keys(PERABOT).forEach(j => {
  const m = PERABOT[j], g = m.g, d = m.depan;
  m.g = (st = {}) => { const s = gbrPerabot(j, st); return s ? (LAPIS_BELAKANG[j] ? LAPIS_BELAKANG[j](st) : '') + s + (LAPIS_DEPAN[j] ? LAPIS_DEPAN[j](st) : '') + R(0, 0, m.w, m.h, 0, 'transparent') : g(st); };
  if (d) m.depan = (st = {}) => gbrPerabot(j + '_depan', st) || d(st);
});
{ const lr = latarRuang, lt = latarTaman;
  latarRuang = (w, tema, motif, ubin) => { const g = ambilGbr('latar', 'ruang', { w, tema, motif, ubin }); return g ? imgGbr(g) : lr(w, tema, motif, ubin); };
  latarTaman = w => {
    const g = ambilGbr('latar', 'taman', { w }); if (!g) return lt(w);
    let s = `<defs><linearGradient id="ls" x2="0" y2="1"><stop stop-color="#86d3ff"/><stop offset="1" stop-color="#d8f3ff"/></linearGradient><linearGradient id="lm" x2="0" y2="1"><stop stop-color="#343d80"/><stop offset="1" stop-color="#6a6fc0"/></linearGradient></defs><g class="siang">${R(0, 0, w, 700, 0, 'url(#ls)')}${R(240, 70, 120, 120, 26, '#ffdf6b')}${R(222, 52, 156, 156, 38, '#ffdf6b', 'opacity=".3"')}</g><g class="gelap">${R(0, 0, w, 700, 0, 'url(#lm)')}${R(244, 74, 108, 108, 24, '#fff3b8')}${R(264, 96, 22, 22, 6, '#ead99a')}${R(312, 132, 18, 18, 5, '#ead99a')}`;
    for (let i = 0; i < 46; i++) { const q = 5 + (i % 3) * 2; s += R((i * 397) % w, 24 + (i * 83) % 330, q, q, 1.5, '#fff3b8'); } s += '</g>';
    for (let i = 0; i < w / 520; i++) s += `<g class="awan">${T(110 + i * 540, 80 + (i % 3) * 52, imgGbr(ambilGbr('latar', 'awan', { w: 0, i: i % 2 })))}</g>`;
    return s + imgGbr(g);
  };
}
{ const lama = gambarOrang; gambarOrang = (o, pose = 'berdiri', opsi = {}) => Tokoh.svg(o, pose, { ...opsi, kecil: opsi.bayangan === false }) || lama(o, pose, opsi); }
// daftar semua gambar yang dipotret lebih dulu (dipakai potret-balok.mjs)
function daftarPotret() {
  const h = new Map(), t = (j, a, b) => h.set(kunciGbr[j](a, b), [j, a, b]);
  Object.keys(BENDA).forEach(j => { if (!/^(topi|baju|kaca|balok)$/.test(j)) t('benda', j); });
  Object.values(PERABOT).forEach(m => (m.isi || []).forEach(q => t('benda', q[0], q[3])));
  Object.values(TEMPAT).forEach(q => { q.benda.forEach(b => t('benda', b[0], b[3])); q.perabot.forEach(p => t('perabot', p[1], p[4])); q.ruang.forEach(r => (r.luar ? t('latar', 'taman', { w: r.w }) : t('latar', 'ruang', r))); });
  KADO.forEach(q => t('benda', q[0], q[1]));
  [['#ff6f7d', 'A'], ['#58b4f2', 'B'], ['#8ed46b', 'C'], ['#ffb13d', 'D'], ['#a57cf0', 'E']].forEach(q => t('benda', 'balok', q.join('|')));
  ['#ff9fcb', '#fff3d6', '#a9e8dc', '#8a5432', '#cdb4ff'].forEach(c => t('benda', 'eskrim', c));
  Object.values(BENDA).forEach(m => { if (m.jus) t('benda', 'jus', m.jus); });
  Object.keys(PB).filter(j => !['ruang', 'taman', 'awan', 'kota', 'air_mancur', 'lampu_jalan', 'payung_pantai', 'perahu', 'palem', 'b_klinik', 'b_resto'].includes(j)).forEach(j => { t('perabot', j, {}); (PAKAI_ST[j] || []).forEach(q => { if (!['c', 'isi', 'n', 'masak'].includes(q)) for (const v of q === 'saluran' ? [1, 2, 3] : [1]) t('perabot', j, { [q]: v }); }); });
  [0, 1].forEach(i => t('latar', 'awan', { w: 0, i })); t('latar', 'kota', { w: 1600 }); t('latar', 'kota', { w: 900, tegak: 1 });
  return h;
}
