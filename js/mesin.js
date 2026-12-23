// Mesin main: menaruh benda, menyeret, duduk, makan, memasak, menyimpan.
const $ = q => document.querySelector(q);
const KUNCI = 'dunia-mungil-1';
const elD = $('#dunia'), elG = $('#geser'), elS = $('#skala');
let S, kini = null, kam = 0, laju = 0, skala = 1, lebar = 0, idTerakhir = 0;
const jari = new Map();          // jari yang sedang menyentuh layar
let perabot = [], elB = new Map(), elO = new Map();
const idBaru = () => 'x' + Date.now().toString(36) + (idTerakhir++).toString(36);

/* ---------- Aset gambar dari luar (Gemini). Kalau tidak ada, dipakai gambar kode ---------- */
const ASET = window.ASET || {};
Object.entries(window.UKURAN || {}).forEach(([n, [w, h]]) => { // bentuk benda mengikuti gambarnya
  const b = BENDA[n.slice(6)]; if (!b) return;
  const s = Math.max(b.w, b.h) / Math.max(w, h); b.w = Math.round(w * s); b.h = Math.round(h * s * (n === 'benda_ceplok' ? .45 : 1)); // telur ceplok rebah
});
// perabot bergambar memakai ukuran yang sesuai bentuk gambarnya; titik duduk dan alas ikut diskalakan
Object.entries({ sofa: [540, 302], toilet: [146, 287], lampu: [140, 410], tongsampah: [92, 135], pohon: [400, 452], gerobakes: [350, 396] }).forEach(([j, [w, h]]) => {
  const m = PERABOT[j]; if (!ASET['perabot_' + j]) return;
  const a = w / m.w, b = h / m.h; m.w = w; m.h = h;
  if (m.duduk) m.duduk = m.duduk.map(d => [d[0] * a, d[1] * b]);
  if (m.alas) m.alas = m.alas.map(d => [d[0] * a, d[1] * a, d[2] * b]);
  if (m.cahaya) m.cahaya = [m.cahaya[0] * a, m.cahaya[1] * b];
});
const foto = (n, x, y, w, h, a = 'none', f = '') => `<image href="aset/${n}.webp?v=${ASET[n]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${a}" ${f}/>`;
// latar dari Gemini diulang bolak-balik (dicerminkan) supaya sambungannya tidak terlihat
function latarFoto(n, w) {
  let s = ubinFoto(n, w);
  if (n === 'latar_taman') { // siang: satu matahari saja; malam: langit gelap, bulan, bintang
    if (ASET.latar_taman_matahari) s += `<g class="siang">${foto('latar_taman_matahari', 0, 0, 1602, 900, 'xMidYMid slice')}</g>`;
    s += `<g class="gelap"><defs><linearGradient id="lm" x2="0" y2="1"><stop offset=".45" stop-color="#2f3a86"/><stop offset="1" stop-color="#2f3a86" stop-opacity="0"/></linearGradient></defs>${R(0, 0, w, 520, 0, 'url(#lm)', 'opacity=".85"')}${C(1190, 160, 56, '#fff3b8')}`;
    for (let i = 0; i < 46; i++) s += BINTANG((i * 397) % w, 30 + (i * 83) % 260, .3 + (i % 3) * .15, '#fff3b8');
    s += '</g>';
  }
  return s;
}
function ubinFoto(n, w) { let s = ''; for (let i = 0; i * 1600 < w; i++) s += i % 2 ? `<g transform="translate(${(i + 1) * 1600 + 1} 0) scale(-1 1)">${foto(n, 0, 0, 1602, 900, 'xMidYMid slice')}</g>` : foto(n, i * 1600, 0, 1602, 900, 'xMidYMid slice'); return s; }
// rambut & baju dari Gemini berwarna abu-abu, lalu diwarnai di sini
const defs = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
defs.setAttribute('style', 'position:absolute;width:0;height:0'); document.body.append(defs);
function warnai(c) {
  const id = 'w' + c.slice(1);
  if (!defs.querySelector('#' + id)) {
    const m = [0, 1, 2].map(i => { const v = (c.length === 4 ? parseInt(c[i + 1] + c[i + 1], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16)) / 255 * 1.2; return `${.3 * v} ${.59 * v} ${.11 * v} 0 .02`; }).join(' ');
    defs.insertAdjacentHTML('beforeend', `<filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix values="${m} 0 0 0 1 0"/></filter>`);
  }
  return `filter="url(#${id})"`;
}
const ukuran = {};
function kotakGambar(k, isi) {
  if (!ukuran[k]) { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = isi; defs.append(g); const b = g.getBBox(); g.remove(); ukuran[k] = [b.x - 3, b.y - 3, b.width + 6, b.height + 6]; }
  return ukuran[k];
}
// Rambut dan baju bergambar baru dipakai setelah gambarnya siap; sebelum itu memakai gambar kode, jadi tokoh tidak pernah botak.
const siap = {};
let tundaSiap;
function siapkan(n, coba = 0) {
  if (!ASET[n]) return;
  const i = new Image();
  i.onload = () => { siap[n] = i; clearTimeout(tundaSiap); tundaSiap = setTimeout(() => S && S.orang.forEach(o => elO.has(o.id) && gambarO(o)), 80); };
  i.onerror = () => { if (coba < 7) setTimeout(siapkan, 500 * 2 ** coba, n, coba + 1); };
  i.src = `aset/${n}.webp?v=${ASET[n]}`;
}
Object.keys(ASET).filter(n => /^(rambut|baju)_/.test(n)).forEach(n => siapkan(n));
// gambar lain yang gagal dimuat dicoba lagi
document.addEventListener('error', e => {
  const t = e.target, k = t.tagName === 'IMG' ? 'src' : 'href', u = t.getAttribute && t.getAttribute(k), c = +(t.dataset?.coba || 0);
  if (!u || !u.startsWith('aset/') || c > 6) return;
  t.dataset.coba = c + 1; setTimeout(() => t.setAttribute(k, u.split('&')[0] + '&c=' + (c + 1)), 500 * 2 ** c);
}, true);
// letak tiap rambut di kepala: x, y, lebar, tinggi, lalu 1 = punya bagian belakang (digambar di belakang badan)
const LETAK_RAMBUT = {
  panjang: [-1, 24, 241, 271, 1], poni: [11, 24, 220, 270, 1], ikal: [-11, 22, 264, 274, 1], kuncirdua: [-46, 24, 331, 212], bob: [7, 24, 226, 185], kepang: [20, 22, 200, 270],
  pendek: [10, 24, 218, 131], jabrik: [3, 12, 231, 144], klimis: [11, 24, 218, 132], kribo: [-18, -10, 276, 236], cepoldua: [-6, 8, 250, 188], kuncirkuda: [21, 8, 244, 191],
};
defs.insertAdjacentHTML('beforeend', '<clipPath id="rambutDepan"><path d="M-80,-80 H320 V190 H-80Z"/></clipPath>');
Object.keys(LETAK_RAMBUT).forEach(k => {
  const n = 'rambut_' + k, lama = RAMBUT[k], [x, y, w, h, blk] = LETAK_RAMBUT[k]; if (!ASET[n]) return;
  const g = c => foto(n, x, y, w, h, 'none', warnai(c));
  const isi = k === 'kribo' ? (c, d) => E(120, 128, 108, 84, d) : undefined; // isi sela di balik telinga
  const baru = isi ? { b: isi, a: g } : blk ? { b: g, a: c => `<g clip-path="url(#rambutDepan)">${g(c)}</g>` } : { a: g };
  RAMBUT[k] = {};
  ['a', 'b', 'd'].forEach(q => Object.defineProperty(RAMBUT[k], q, { get: () => (siap[n] ? baru : lama)[q] }));
});
Object.keys(ATASAN).forEach(k => {
  const n = 'baju_' + k, f = ATASAN[k].g; if (!ASET[n]) return;
  ATASAN[k].g = (c, g, a, h) => {
    if (!siap[n]) return f(c, g, a, h);
    const kt = kotakGambar(n + h, f('#888888', '#666666', '#999999', h)), x = n + '_aksen';
    return foto(n, ...kt, 'none', warnai(c)) + (siap[x] ? foto(x, ...kt, 'none', warnai(a)) : '');
  };
});
function svgBenda(j, p) {
  const b = BENDA[j], n = 'benda_' + j;
  return `<svg class="g" width="${b.w}" height="${b.h}" viewBox="0 0 ${b.w} ${b.h}">` + (ASET[n] ? foto(n, 0, 0, b.w, b.h) : b.g(p)) + '</svg>';
}
const svgOrang = (o, pose, kotak = '0 0 240 400', a = '') => `<svg class="g" viewBox="${kotak}" ${a}>${gambarOrang(o, pose)}</svg>`;
const svgMuka = o => `<svg viewBox="-14 -58 268 268">${gambarOrang({ ...o, pg: [] }, 'berdiri', { bayangan: false })}</svg>`;

/* ---------- Simpan & muat ---------- */
function dunaAwal() {
  const o = (x) => ({ id: idBaru(), nama: '', tempat: null, x: 0, y: 800, pose: 'berdiri', pg: [null, null], bibir: '', riasan: 'tanpa', mata: 'bulat', wm: '#3b2a33', mulut: 'senyum', topi: 'tanpa', wt: '#ff6f7d', kaca: 'tanpa', wk: '#ff6f9f', ...x });
  return {
    v: 1, suara: true, musik: true, malam: false, tema: {}, tas: [], benda: {}, st: {},
    orang: [
      o({ nama: '', utama: 1, u: 0, tempat: 'rumah', x: 640, y: 845, kulit: 1, rambut: 'panjang', wr: '#55352a', mata: 'lentik', wm: '#7a4a2a', mulut: 'ketawa', riasan: 'pipi', atas: 'gaun', wa: '#ff8fc4', wx: '#ffffff', bawah: 'rok', wb: '#ff8fc4', sepatu: 'flat', ws: '#ff6f7d', topi: 'pita', wt: '#ff6f7d' }),
      o({ u: 1, tempat: 'rumah', x: 5330, y: 850, kulit: 1, rambut: 'hijab', wr: '#a57cf0', mata: 'lentik', bibir: '#d9506f', atas: 'batik', wa: '#ffd257', wx: '#ffffff', bawah: 'sarung', wb: '#a57cf0', sepatu: 'flat', ws: '#ffffff' }),
      o({ u: 2, tempat: 'rumah', x: 3560, y: 850, kulit: 2, rambut: 'pendek', wr: '#2e2430', atas: 'kemeja', wa: '#58b4f2', wx: '#ffffff', bawah: 'panjang', wb: '#4a4763', sepatu: 'sneaker', ws: '#ff9f5a' }),
      o({ u: 0, tempat: 'taman', x: 900, y: 860, kulit: 2, rambut: 'jabrik', wr: '#2e2430', mulut: 'melet', atas: 'bola', wa: '#ff6f7d', wx: '#ffffff', bawah: 'pendek', wb: '#5a78e8', sepatu: 'sneaker', ws: '#8ed46b' }),
      o({ u: 1, tempat: 'salon', x: 1200, y: 860, kulit: 0, rambut: 'cepoldua', wr: '#ff7fb0', mata: 'besar', wm: '#8d62d6', atas: 'overall', wa: '#46c7b0', wx: '#ffffff', bawah: 'jeans', wb: '#46c7b0', sepatu: 'boots', ws: '#ffd257' }),
      o({ u: 2, tempat: 'toko', x: 2290, y: 850, kulit: 4, rambut: 'kribo', wr: '#2e2430', mulut: 'ketawa', atas: 'garis', wa: '#ffffff', wx: '#46c7b0', bawah: 'jeans', wb: '#5a78e8', sepatu: 'sneaker', ws: '#ff6f7d' }),
    ],
  };
}
function muat() {
  try { S = JSON.parse(localStorage.getItem(KUNCI)); } catch (e) { S = null; }
  if (!S || S.v !== 1 || !S.orang) S = dunaAwal();
}
let tundaSimpan;
function simpan() { clearTimeout(tundaSimpan); tundaSimpan = setTimeout(simpanKini, 500); }
function simpanKini() { try { localStorage.setItem(KUNCI, JSON.stringify(S)); } catch (e) { /* penyimpanan penuh / dimatikan */ } }
window.addEventListener('pagehide', simpanKini);

/* ---------- Membangun tempat ---------- */
const daftar = () => S.benda[kini];
const diSini = () => S.orang.filter(o => o.tempat === kini);
function bendaAwal(t) {
  const b = TEMPAT[t].benda.map(([j, x, y, p]) => ({ id: idBaru(), j, x, y, p }));
  TEMPAT[t].perabot.forEach(([id, j, x, y]) => { const f = PERABOT[j]; (f.isi || []).forEach(([n, ix, iy, p]) => b.push({ id: idBaru(), j: n, p, x: x - f.w / 2 + ix, y: y - f.h + iy, d: id })); });
  return b;
}
function masuk(t) {
  kini = t; S.kini = t; elS.innerHTML = ''; elB.clear(); elO.clear(); jari.clear();
  const baru = !S.benda[t]; if (baru) S.benda[t] = bendaAwal(t);
  const T0 = TEMPAT[t]; lebar = 0;
  T0.ruang.forEach((r, i) => {
    const d = buat('ruang'); d.style.left = lebar + 'px'; d.dataset.r = i; r.x = lebar; r.el = d; lebar += r.w;
    gambarRuang(r); elS.append(d);
    if (i) { const s = buat('sekat'); s.style.left = r.x - 20 + 'px'; elS.append(s); }
  });
  perabot = T0.perabot.map(([id, j, x, y, st]) => {
    const m = PERABOT[j], f = { id, j, m, x, y, kiri: x - m.w / 2, atas: y - m.h, st: Object.assign({}, st, S.st[id]) };
    if (m.pintu) f.st.buka = !!(S.st[id] && S.st[id].buka);
    f.z = m.dinding ? 2 : m.lantai ? 4 : f.st.diatas ? 7102 : y * 10;
    f.el = buat('perabot'); f.el.dataset.f = id; f.el.style.cssText = `left:${f.kiri}px;top:${f.atas}px;width:${m.w}px;height:${m.h}px;z-index:${f.z}`; elS.append(f.el);
    if (m.depan) { f.dpn = buat('perabot depan'); f.dpn.dataset.f = id; f.dpn.style.cssText = f.el.style.cssText + `;z-index:${f.z + 6}`; elS.append(f.dpn); }
    if (m.cahaya) { f.chy = buat('cahaya'); f.chy.style.left = f.kiri + m.cahaya[0] + 'px'; f.chy.style.top = f.atas + m.cahaya[1] + 'px'; elS.append(f.chy); }
    return f;
  });
  const g = buat('malamnya'); g.style.width = lebar + 'px'; elS.append(g);
  daftar().forEach(b => pasangBenda(b));
  if (baru) daftar().forEach(b => { if (!b.d) jatuhkan(b, true); });
  diSini().forEach(o => pasangOrang(o));
  perabot.forEach(gambarPerabot);
  ukur();
  const y = diSini().find(o => o.utama) || diSini()[0];
  kam = y ? y.x - innerWidth / skala / 2 : 0; geser(0);
  if (window.UI) UI.ruang();
  simpan();
}
function buat(k, isi = '') { const d = document.createElement('div'); d.className = k; d.innerHTML = isi; return d; }
function gambarRuang(r) {
  const tema = S.tema[r.n] ?? r.tema, n = 'latar_' + r.n;
  r.el.style.width = r.w + 'px';
  r.el.innerHTML = `<svg width="${r.w}" height="900" viewBox="0 0 ${r.w} 900">` + (ASET[n] && S.tema[r.n] === undefined ? latarFoto(n, r.w) : r.luar ? latarTaman(r.w) : latarRuang(r.w, tema, r.motif, r.ubin)) + '</svg>';
}
function gambarPerabot(f) {
  const m = f.m, sv = i => `<svg class="g" width="${m.w}" height="${m.h}" viewBox="0 0 ${m.w} ${m.h}">${i}</svg>`, n = 'perabot_' + f.j;
  f.el.innerHTML = sv(ASET[n] ? foto(n, 0, 0, m.w, m.h) : m.g(f.st));
  if (f.dpn) f.dpn.innerHTML = sv(m.depan(f.st));
  if (f.chy) f.chy.classList.toggle('on', !!f.st.nyala);
  if (m.pintu) daftar().forEach(b => { if (b.d === f.id && elB.get(b.id)) elB.get(b.id).style.display = f.st.buka ? '' : 'none'; });
}
function ingat(f, k) { S.st[f.id] = { ...S.st[f.id], [k]: f.st[k] }; simpan(); }

/* ---------- Benda & orang di layar ---------- */
function zBenda(b) {
  if (BENDA[b.j].terbang) return 9000;
  const f = b.d && perabot.find(q => q.id === b.d);
  return (f ? (f.m.dinding ? 3 : f.z + 3) : Math.round(b.y * 10) + 5) + (b.t || 0);
}
function pasangBenda(b) {
  const m = BENDA[b.j]; if (!m) return;
  const el = buat('benda ' + (m.terbang ? 'apung ' : '') + m.k); el.dataset.b = b.id;
  el.style.width = m.w + 'px'; el.style.height = m.h + 'px';
  const l = Math.max(0, (76 - m.w) / 2), v = Math.max(0, (70 - m.h) / 2);
  el.innerHTML = `<i class="kena" style="inset:${-v}px ${-l}px"></i><div class="isi">${svgBenda(b.j, b.p)}</div>`;
  elB.set(b.id, el); elS.append(el); letakBenda(b); return el;
}
function letakBenda(b) { const e = elB.get(b.id), m = BENDA[b.j]; if (!e) return; e.style.transform = `translate(${b.x - m.w / 2}px,${b.y - m.h}px)`; e.style.zIndex = zBenda(b); }
function hapusBenda(b) { const a = daftar(), i = a.indexOf(b); if (i >= 0) a.splice(i, 1); const e = elB.get(b.id); if (e) e.remove(); elB.delete(b.id); }
function tambahBenda(j, x, y, p, d) {
  const b = { id: idBaru(), j, x, y, p }; if (d) b.d = d;
  daftar().push(b); pasangBenda(b);
  if (daftar().length > 170) { const t = daftar().find(q => !q.d && BENDA[q.j].k === 'makan' && q !== b); if (t) hapusBenda(t); }
  return b;
}
function pasangOrang(o) {
  const el = buat('orang'); el.dataset.o = o.id; elO.set(o.id, el); elS.append(el); gambarO(o); letakOrang(o); return el;
}
function gambarO(o) {
  const el = elO.get(o.id); if (!el) return;
  el.innerHTML = `<div class="isi">${svgOrang(o, o.pose)}</div>`;
  el.classList.toggle('tidur', o.pose !== 'angkat' && !!o.tidur);
  const s = SKALA[o.u];
  (o.pg || []).forEach((b, i) => {
    if (!b) return;
    const m = BENDA[b.j], t = tangan(o, i), e = buat('benda dipegang'), k = Math.min(1.05, 110 / Math.max(m.h, m.w)) / s;
    e.dataset.b = b.id; e.dataset.tangan = i; e.style.cssText = `width:${m.w}px;height:${m.h}px;transform:translate(${t[0] - m.w / 2}px,${t[1] - m.h * (m.terbang ? .97 : .62)}px) scale(${k});transform-origin:50% ${m.terbang ? 97 : 62}%`;
    e.innerHTML = `<i class="kena" style="inset:-8px"></i><div class="isi">${svgBenda(b.j, b.p)}</div>`;
    el.firstChild.append(e);
  });
}
function letakOrang(o, sudut = 0) {
  const el = elO.get(o.id); if (!el) return;
  const s = SKALA[o.u], rebah = o.tidur && o.pose !== 'angkat';
  el.style.transform = rebah ? `translate(${o.x - 120}px,${o.y - 200}px) rotate(-90deg) scale(${s})` : `translate(${o.x - 120}px,${o.y - 390}px) rotate(${sudut}deg) scale(${s})`;
  el.style.transformOrigin = rebah ? '120px 200px' : '120px 390px';
  const f = o.kursi && perabot.find(q => q.id === o.kursi);
  el.style.zIndex = o.pose === 'angkat' ? 99000 : f ? f.z + 4 : Math.round(o.y * 10) + 5;
}
// titik dunia -> koordinat gambar orang
const lokal = (o, x, y) => [(x - o.x) / SKALA[o.u] + 120, (y - o.y) / SKALA[o.u] + 390];
const dunia = (o, x, y) => [(x - 120) * SKALA[o.u] + o.x, (y - 390) * SKALA[o.u] + o.y];

/* ---------- Kamera ---------- */
function ukur() { skala = innerHeight / TINGGI; geser(0); }
function geser(d) {
  kam = Math.max(0, Math.min(lebar - innerWidth / skala, kam + d));
  elG.style.transform = `translate3d(${-kam * skala}px,0,0)`; elS.style.transform = `scale(${skala})`;
}
const kedunia = e => [e.clientX / skala + kam, e.clientY / skala];

/* ---------- Efek kecil ---------- */
function percik(x, y, jenis = 'hati', n = 5) {
  const G = { hati: () => HATI(20, 20, 1.5, pilih(['#ff6f93', '#ff9fcb'])), bintang: () => BINTANG(20, 20, 1.2, pilih(['#ffd257', '#ffb13d'])), nada: () => L('M14,28 L14,10 L28,6 L28,24', pilih(WARNA), 4) + C(10, 28, 5, '#a57cf0') + C(24, 24, 5, '#a57cf0'), air: () => P('M20,6 C28,18 30,22 30,26 A10,10 0 0 1 10,26 C10,22 12,18 20,6Z', '#7fd0ff'), busa: () => C(20, 20, 13, '#e3f5ff') + C(16, 16, 5, '#fff'), pita: () => R(12, 14, 16, 9, 3, pilih(WARNA)), zz: () => `<text x="8" y="30" font-size="30" font-weight="900" fill="#8f7bd6" font-family="Verdana,sans-serif">z</text>`, asap: () => C(20, 20, 13, '#ffffff', 'opacity=".8"'), koin: () => C(20, 20, 13, '#ffd257') + C(20, 20, 8, '#f2b23a'), kupu: () => P('M20,20 C4,2 0,20 12,24 C4,32 14,38 20,24 C26,38 36,32 28,24 C40,20 36,2 20,20Z', pilih(WARNA)) }[jenis];
  for (let i = 0; i < n; i++) {
    const e = buat('percik', `<svg width="40" height="40">${G()}</svg>`); e.style.left = x - 20 + 'px'; e.style.top = y - 20 + 'px'; elS.append(e);
    const a = Math.random() * 6.28, r = 40 + Math.random() * 80;
    const dx = Math.cos(a) * r, dy = jenis === 'air' ? 60 + r : -Math.abs(Math.sin(a) * r) - 50;
    e.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: `translate(${dx * .7}px,${dy * .8}px) scale(1.2)`, opacity: 1, offset: .6 }, { transform: `translate(${dx}px,${dy}px) scale(.6)`, opacity: 0 }], { duration: 900 + Math.random() * 500, easing: 'ease-out' }).onfinish = () => e.remove();
  }
}
const goyang = (el, k) => { const i = el && el.querySelector('.isi'); if (!i) return; i.classList.remove('lompat', 'joget', 'gulir', 'angin'); void i.offsetWidth; i.classList.add(k); };
function animasi(ms, tiap, selesai) {
  const t0 = performance.now(), di = kini;
  (function f(t) { if (kini !== di) return; const k = Math.min(1, Math.max(0, (t - t0) / ms)); tiap(k); if (k < 1) requestAnimationFrame(f); else if (selesai) selesai(); })(t0);
}

/* ---------- Mendarat ---------- */
function permukaan(kec) {
  const a = [];
  perabot.forEach(f => { if (f.m.alas && !(f.m.pintu && !f.st.buka)) f.m.alas.forEach(q => a.push({ x1: f.kiri + q[0], x2: f.kiri + q[1], y: f.atas + q[2], f })); });
  daftar().forEach(b => { if (b !== kec && BENDA[b.j].tumpuk && !b.angkat) a.push({ x1: b.x - 34, x2: b.x + 34, y: b.y - BENDA[b.j].h + 1, b }); });
  return a;
}
function lantaiDi(x, y, tinggi = 60) {
  y = Math.max(LANTAI + 40, Math.min(888, y));
  perabot.forEach(f => { if (!f.m.dinding && !f.m.lantai && !f.st.diatas && x > f.kiri - 10 && x < f.kiri + f.m.w + 10 && f.y > y - 4 && f.atas < y) y = Math.min(888, f.y + 12); });
  return y;
}
function jatuhkan(b, diam) {
  const m = BENDA[b.j];
  b.x = Math.max(30, Math.min(lebar - 30, b.x)); delete b.d; delete b.t; delete b.atas; b.angkat = 0; delete b.angkat;
  const el = elB.get(b.id);
  if (m.terbang) { b.y = Math.max(170, Math.min(860, b.y)); letakBenda(b); return simpan(); }
  let ke = null;
  permukaan(b).forEach(p => { if (b.x > p.x1 && b.x < p.x2 && p.y >= b.y - 34 && (!ke || p.y < ke.y)) ke = p; });
  const dari = b.y, y = ke ? ke.y : lantaiDi(b.x, b.y);
  b.y = y;
  if (ke && ke.f) b.d = ke.f.id;
  if (ke && ke.b) { b.atas = ke.b.id; b.t = (ke.b.t || 0) + 1; if (ke.b.d) b.d = ke.b.d; }
  const j = y - dari;
  if (el && j > 4 && !diam) {
    el.style.zIndex = zBenda(b);
    animasi(Math.min(520, 160 + j * .8), k => { const q = k < .7 ? (k / .7) ** 2 : 1 - Math.sin((k - .7) / .3 * Math.PI) * .08; if (!b.angkat) el.style.transform = `translate(${b.x - m.w / 2}px,${dari + j * q - m.h}px)`; }, () => { if (!b.angkat) letakBenda(b); Suara.main(m.lompat ? 'boing' : 'taruh'); });
  } else { letakBenda(b); if (!diam) Suara.main('taruh'); }
  simpan();
}

/* ---------- Orang: taruh, duduk, tidur, luncur ---------- */
function taruhOrang(o) {
  const s = SKALA[o.u], px = o.x, py = o.y - 94 * s; // titik pinggul
  o.kursi = null; o.tidur = false; let dekat = null, jd = 150;
  for (const f of perabot) {
    if (f.m.luncur && px < f.kiri + 230 && px > f.kiri - 60 && o.y < f.y + 30) return luncur(o, f);
    if (f.m.tidur && px > f.kiri + 30 && px < f.kiri + 470 && o.y > f.atas - 20 && o.y < f.y - 10 && !diSini().some(q => q !== o && q.kursi === f.id)) {
      o.pose = 'berdiri'; o.tidur = true; o.kursi = f.id; o.x = f.kiri + 30 + 200 * s; o.y = f.atas + f.m.tidur[1]; f.st.tidur = 1; gambarPerabot(f); Suara.main('ngorok'); return selesaiTaruh(o);
    }
    (f.m.duduk || f.m.ayun || []).forEach((k, i) => {
      if (diSini().some(q => q !== o && q.kursi === f.id && q.dk === i)) return;
      const j = Math.hypot(f.kiri + k[0] - px, (f.atas + k[1] - py) * .8); if (j < jd) { jd = j; dekat = [f, k, i]; }
    });
  }
  if (dekat) {
    const [f, k, i] = dekat; o.pose = 'duduk'; o.kursi = f.id; o.dk = i; o.x = f.kiri + k[0]; o.y = f.atas + k[1] + 94 * s; Suara.main(f.m.ayun ? 'wii' : 'puk');
    if (f.j === 'bak' && f.st.penuh) { Suara.main('busa'); percik(o.x, o.y - 160, 'busa', 6); }
    return selesaiTaruh(o);
  }
  o.pose = 'berdiri'; const dari = o.y, y = lantaiDi(o.x, o.y); o.y = y;
  selesaiTaruh(o, true);
  const el = elO.get(o.id);
  if (y - dari > 5) animasi(Math.min(420, 140 + (y - dari) * .7), k => { if (o.pose === 'berdiri' && !o.angkat) { o.y = dari + (y - dari) * k * k; letakOrang(o); el.style.zIndex = Math.round(y * 10) + 5; } }, () => { if (!o.angkat) { o.y = y; letakOrang(o); goyang(el, 'lompat'); Suara.main('taruh'); simpan(); } });
  else Suara.main('taruh');
}
function selesaiTaruh(o) { gambarO(o); letakOrang(o); simpan(); }
function luncur(o, f) {
  const s = SKALA[o.u], t = f.m.luncur; o.pose = 'duduk'; gambarO(o); Suara.main('wii');
  const di = kini;
  animasi(1500, k => {
    if (o.angkat) return;
    const q = k < .2 ? k * 1.2 : .24 + (k - .2) * .95, u = Math.min(t.length - 1.001, q * (t.length - 1)), i = Math.floor(u), p = titik(t[i], t[i + 1], u - i);
    o.x = f.kiri + p[0]; o.y = f.atas + p[1] + 94 * s; letakOrang(o, k > .25 && k < .75 ? 14 : 0); elO.get(o.id).style.zIndex = f.z + 4;
  }, () => { if (o.angkat || kini !== di) return; o.pose = 'berdiri'; o.x = f.kiri + 580; o.y = Math.min(885, f.y + 40); selesaiTaruh(o); reaksi(o, 'tawa'); });
}
function bangun(o) {
  const f = perabot.find(q => q.id === o.kursi);
  o.kursi = null; o.tidur = false;
  if (f && f.m.tidur) { f.st.tidur = 0; gambarPerabot(f); }
}
function reaksi(o, bunyi) {
  const el = elO.get(o.id); if (!el) return;
  if (o.tidur) { bangun(o); o.y += 60; o.pose = 'berdiri'; o.y = lantaiDi(o.x, o.y); selesaiTaruh(o); Suara.main('hai'); return; }
  const m = pilih([['tawa', 'hati'], ['hai', 'bintang'], ['tawa', 'nada'], ['senang', 'hati']]);
  Suara.main(bunyi || m[0]); goyang(el, pilih(['lompat', 'joget']));
  const [x, y] = dunia(o, 120, 30); percik(x, y, m[1], 4);
  if (o.pose === 'berdiri' && !(o.pg[0] && o.pg[1])) { const e = el.querySelector('.isi>svg'); if (e) e.innerHTML = gambarOrang(o, 'lambai'); setTimeout(() => { if (o.pose === 'berdiri' && elO.get(o.id) === el) gambarO(o); }, 900); }
}
function ubahO(o, d) { Object.assign(o, d); gambarO(o); simpan(); }

/* ---------- Makan & pakai ---------- */
function kepalaKena(x, y, jr = 95) {
  let k = null, m = jr;
  diSini().forEach(o => { if (o.tidur) return; const [lx, ly] = lokal(o, x, y), j = Math.hypot(lx - 120, ly - 130); if (j < m) { m = j; k = o; } });
  return k;
}
function makan(b, x, y, el, siap) {
  const m = BENDA[b.j], e = elB.get(b.id), n = m.gigit || 3; let i = 0;
  const a = daftar(), q = a.indexOf(b); if (q >= 0) a.splice(q, 1); elB.delete(b.id);
  e.style.zIndex = 99500; e.style.pointerEvents = 'none';
  const di = kini;
  (function gigit() {
    if (kini !== di) return;
    el.classList.add('nganga'); e.style.transform = `translate(${x - m.w / 2}px,${y - m.h / 2 + 6}px) scale(${.9 * (1 - i / n)})`;
    Suara.main(m.minum ? 'teguk' : 'kriuk'); setTimeout(() => el.classList.remove('nganga'), 160);
    if (++i < n) setTimeout(gigit, 340); else setTimeout(() => { e.remove(); siap(); }, 260);
  })();
  simpan();
}
function lepasBenda(b, ev) {
  const m = BENDA[b.j], cx = b.x, cy = b.y - m.h / 2;
  if (ev && UI.kenaTas(ev)) { if (S.tas.length < 24) { hapusBenda(b); S.tas.push({ id: b.id, j: b.j, p: b.p }); Suara.main('tutup'); UI.tas(); return simpan(); } }
  // mulut & kepala
  if (m.k === 'makan') {
    const o = kepalaKena(cx, cy, 80);
    if (o) { const [x, y] = dunia(o, 120, 172), el = elO.get(o.id); return makan(b, x, y, el, () => { Suara.main('senang'); goyang(el, 'lompat'); percik(x, y - 60, 'hati', 4); }); }
    const h = daftar().find(q => q !== b && BENDA[q.j].k === 'hewan' && Math.hypot(q.x - cx, q.y - BENDA[q.j].h * .6 - cy) < 70);
    if (h) { const el = elB.get(h.id); return makan(b, h.x, h.y - BENDA[h.j].h * .5, el, () => { Suara.main(BENDA[h.j].bunyi); goyang(el, 'lompat'); percik(h.x, h.y - 110, 'hati', 4); }); }
  }
  if (m.k === 'topi' || m.k === 'kaca') {
    const o = kepalaKena(cx, cy + 20, 120);
    if (o) {
      const [j, c] = b.p.split('|'), lama = m.k === 'topi' ? [o.topi, o.wt] : [o.kaca, o.wk]; hapusBenda(b);
      ubahO(o, m.k === 'topi' ? { topi: j, wt: c } : { kaca: j, wk: c }); pakai(o);
      if (lama[0] && lama[0] !== 'tanpa') jatuhkan(tambahBenda(m.k, o.x + 90, o.y - 120, lama.join('|'))); return;
    }
  }
  let dekat = null, jd = 62;
  for (const o of diSini()) {
    if (o.tidur) continue;
    const [lx, ly] = lokal(o, cx, cy);
    if (m.k === 'baju' && Math.abs(lx - 120) < 80 && ly > 170 && ly < 340) {
      const [j, c, x] = b.p.split('|'), lama = [o.atas, o.wa, o.wx].join('|'); hapusBenda(b); ubahO(o, { atas: j, wa: c, wx: x }); pakai(o); jatuhkan(tambahBenda('baju', o.x + 100, o.y - 80, lama)); return;
    }
    [0, 1].forEach(i => { if (o.pg[i]) return; const t = i ? [195, 262] : [45, 262]; const j = Math.min(Math.hypot(lx - t[0], ly - t[1]), Math.abs(lx - 120) < 90 && ly > 205 && ly < 330 ? 50 + Math.abs(lx - t[0]) / 20 : 999); if (j < jd) { jd = j; dekat = [o, i]; } });
  }
  if (dekat) { const [o, i] = dekat; hapusBenda(b); const isi = [...o.pg]; isi[i] = { id: b.id, j: b.j, p: b.p }; ubahO(o, { pg: isi }); Suara.main('ambil'); return; }
  // alat dapur, kasir, tong sampah
  for (const f of perabot) {
    const lx = cx - f.kiri, ly = b.y - f.atas;
    if (lx < -10 || lx > f.m.w + 10 || ly < -90 || ly > f.m.h) continue;
    if (f.m.sampah) { hapusBenda(b); Suara.main('buang'); percik(f.x, f.atas, 'bintang', 3); return simpan(); }
    if (f.m.blender && m.jus && !f.st.blender) {
      hapusBenda(b); f.st.isi = m.jus; f.st.blender = 1; gambarPerabot(f); Suara.main('blender'); const di = kini;
      setTimeout(() => { if (kini !== di) return; f.st.isi = null; f.st.blender = 0; gambarPerabot(f); const g = tambahBenda('jus', f.x + 82, f.y - 10, m.jus); jatuhkan(g); Suara.main('hore'); percik(g.x, g.y - 80, 'bintang', 5); }, 1500); return simpan();
    }
    if (f.m.masak && m.masak && !f.st.masak && lx < 190 && ly < 60) {
      b.x = f.kiri + f.m.masak[0]; b.y = f.atas + 16; b.d = f.id; letakBenda(b); f.st.masak = 1; f.st.n = 1; gambarPerabot(f); Suara.main('desis'); percik(b.x, b.y - 40, 'asap', 4); const di = kini;
      setTimeout(() => { if (kini === di) percik(f.kiri + 104, f.atas - 30, 'asap', 4); }, 800);
      setTimeout(() => { if (kini !== di) return; f.st.masak = 0; f.st.n = -1; gambarPerabot(f); if (!daftar().includes(b) || b.angkat || b.d !== f.id) return; const { x, y } = b; hapusBenda(b); const g = tambahBenda(m.masak, x, y, undefined, f.id); goyang(elB.get(g.id), 'lompat'); Suara.main('hore'); percik(x, y - 60, 'bintang', 6); simpan(); }, 1900); return simpan();
    }
    if (f.m.kasir && lx < 310 && ly < 90) { setTimeout(() => { Suara.main('bip'); f.st.bip = 1; gambarPerabot(f); percik(f.kiri + 150, f.atas - 40, 'koin', 3); setTimeout(() => { f.st.bip = 0; if (f.el.isConnected) gambarPerabot(f); }, 400); }, 250); }
    if (f.j === 'akuarium' && m.k === 'makan') { hapusBenda(b); Suara.main('busa'); percik(f.x, f.atas + 40, 'hati', 4); return simpan(); }
  }
  jatuhkan(b);
}
function pakai(o) { Suara.main('sihir'); goyang(elO.get(o.id), 'joget'); const [x, y] = dunia(o, 120, 120); percik(x, y, 'bintang', 7); }

/* ---------- Alat salon: bekerja saat digosokkan ke kepala ---------- */
const ALAT = {
  gunting: o => { const b = PENDEKKAN[o.rambut]; if (!b) return; ubahO(o, { rambut: b }); Suara.main('gunting'); return 'pita'; },
  panjang: o => { const b = PANJANGKAN[o.rambut]; if (!b) return; ubahO(o, { rambut: b }); Suara.main('sihir'); return 'bintang'; },
  cat: (o, b) => { ubahO(o, { wr: b.p }); Suara.main('semprot'); return 'bintang'; },
  sisir: () => { Suara.main('sihir'); return 'bintang'; },
  busa: o => { if ((o.busa || 0) < 3) ubahO(o, { busa: (o.busa || 0) + 1 }); Suara.main('busa'); return 'busa'; },
  bilas: o => { if (o.busa) ubahO(o, { busa: o.busa - 1 }); Suara.main('air'); return 'air'; },
  angin: o => { goyang(elO.get(o.id), 'angin'); Suara.main('angin'); return 'asap'; },
  bibir: (o, b) => { ubahO(o, { bibir: b.p || '#ff4f7d' }); Suara.main('sihir'); return 'hati'; },
  pipi: o => { ubahO(o, { riasan: 'pipi' }); Suara.main('sihir'); return 'hati'; },
  gosok: o => { ubahO(o, { mulut: 'ketawa' }); Suara.main('busa'); return 'busa'; },
};
const SEKALI = { gunting: 1, panjang: 1, cat: 1, bibir: 1, pipi: 1 };
function saatDiseret(J) {
  const b = J.o, m = BENDA[b.j], x = b.x, y = b.y - m.h / 2, o = kepalaKena(x, y, m.k === 'makan' ? 130 : 105);
  if (m.k === 'makan') {
    if (J.lihat && J.lihat !== o) { const e = elO.get(J.lihat.id); if (e) e.classList.remove('nganga'); }
    if (o) elO.get(o.id).classList.add('nganga'); J.lihat = o; return;
  }
  if (m.k !== 'alat') return;
  if (!o) { J.kena = null; return; }
  const t = performance.now();
  if (SEKALI[m.aksi] ? J.kena === o.id : t - (J.t || 0) < 480) return;
  J.kena = o.id; J.t = t;
  const e = ALAT[m.aksi](o, b); if (e) { const [px, py] = dunia(o, 120, 80); percik(px, py, e, 5); }
  goyang(elB.get(b.id), 'gulir');
}

/* ---------- Ketukan ---------- */
function ketukBenda(b, diTangan) {
  const m = BENDA[b.j], el = diTangan || elB.get(b.id);
  if (m.kado && !diTangan) {
    const h = pilih(KADO); Suara.main('hore'); percik(b.x, b.y - 60, 'pita', 16); const { x, y } = b; hapusBenda(b);
    const n = tambahBenda(h[0], x, y - 60, h[1]); jatuhkan(n); return;
  }
  Suara.main(m.bunyi || 'klik'); goyang(el, m.k === 'hewan' ? 'lompat' : m.lompat ? 'lompat' : 'gulir');
  if (!diTangan) { if (m.k === 'hewan') percik(b.x, b.y - m.h, 'hati', 3); if (['gitar', 'piano'].includes(b.j)) percik(b.x, b.y - m.h, 'nada', 4); }
}
function ketukPerabot(f, x) {
  const m = f.m, st = f.st, di = kini, nanti = (ms, fn) => setTimeout(() => { if (kini === di) fn(); }, ms);
  const gb = () => gambarPerabot(f);
  if (m.pintu) {
    st.buka = !st.buka; Suara.main(st.buka ? 'buka' : 'tutup');
    if (st.buka) isiUlang(f); gb(); return ingat(f, 'buka');
  }
  if (m.sumber) return isiUlang(f, true);
  switch (m.tap) {
    case 'nyala': st.nyala = !st.nyala; Suara.main('lampu'); gb(); return ingat(f, 'nyala');
    case 'saluran': st.saluran = ((st.saluran || 0) + 1) % 4; Suara.main('klik'); gb(); return ingat(f, 'saluran');
    case 'air':
      if (f.j === 'bak') {
        if (st.penuh) { st.penuh = st.air = 0; Suara.main('siram'); } else { st.air = 1; Suara.main('air'); nanti(900, () => { st.penuh = 1; st.air = 0; gb(); Suara.main('busa'); percik(f.x, f.atas + 90, 'busa', 8); }); }
      } else { st.air = !st.air; if (st.air) { Suara.main('air'); nanti(3000, () => { st.air = 0; gb(); }); } }
      return gb();
    case 'siram': Suara.main('siram'); return percik(f.x, f.atas + 160, 'air', 4);
    case 'putar': if (st.putar) return; st.putar = 1; Suara.main('blender'); gb(); return nanti(2600, () => { st.putar = 0; gb(); Suara.main('senang'); });
    case 'nasi': Suara.main('senang'); percik(f.x, f.atas, 'asap', 3); return jatuhkan(tambahBenda('nasi', f.x + 110, f.y - 20));
    case 'eskrim': Suara.main('senang'); return jatuhkan(tambahBenda('eskrim', f.kiri + 40 + Math.random() * 220, f.atas + 160, pilih(['#ff9fcb', '#fff3d6', '#a9e8dc', '#8a5432', '#cdb4ff'])));
    case 'apel': Suara.main('wus'); return jatuhkan(tambahBenda('apel', f.kiri + 60 + Math.random() * 220, f.atas + 260));
    case 'dorong': f.dorong = 1.6; return Suara.main('wus');
    case 'cipak': Suara.main('kwek'); return percik(x, f.y - 70, 'busa', 5);
    case 'ikan': Suara.main('busa'); return percik(f.x, f.atas + 40, 'busa', 6);
    case 'kupu': Suara.main('sihir'); return percik(f.x, f.atas + 20, 'kupu', 5);
  }
  if (f.j === 'jendela') UI.malam();
}
function isiUlang(f, bunyi) {
  let n = 0;
  (f.m.isi || []).forEach(([j, ix, iy, p]) => { const x = f.kiri + ix, y = f.atas + iy; if (!daftar().some(b => b.d === f.id && Math.abs(b.x - x) < 34 && Math.abs(b.y - y) < 20)) { const b = tambahBenda(j, x, y, p, f.id); goyang(elB.get(b.id), 'lompat'); n++; } });
  if (bunyi && n) Suara.main('senang'); if (n) simpan();
}

/* ---------- Sentuhan ---------- */
elD.addEventListener('pointerdown', e => {
  if (!kini || jari.size > 5) return;
  try { elD.setPointerCapture(e.pointerId); } catch (x) { /* pointer sudah lepas */ }
  UI.tutupPanel();
  const t = e.target, q = s => t.closest(s), [wx, wy] = kedunia(e), J = { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, wx, wy };
  const eb = q('[data-b]'), eo = q('[data-o]'), ef = q('[data-f]');
  if (eb) {
    if (eb.dataset.tangan !== undefined) { J.pemilik = S.orang.find(o => o.id === eo.dataset.o); J.i = +eb.dataset.tangan; J.o = J.pemilik.pg[J.i]; J.el = eb; } else J.o = daftar().find(b => b.id === eb.dataset.b);
    J.n = 'benda';
  } else if (eo) { J.n = 'orang'; J.o = S.orang.find(o => o.id === eo.dataset.o); }
  else if (ef) { J.n = 'perabot'; J.o = perabot.find(f => f.id === ef.dataset.f); }
  else J.n = 'pan';
  if (!J.o && J.n !== 'pan') J.n = 'pan';
  if (J.o && J.n !== 'perabot' && [...jari.values()].some(k => k.o === J.o)) return;
  laju = 0; jari.set(e.pointerId, J);
});
function mulaiSeret(J) {
  J.seret = true;
  if (J.n === 'benda') {
    let b = J.o;
    if (J.pemilik) {
      const o = J.pemilik, isi = [...o.pg]; isi[J.i] = null; ubahO(o, { pg: isi });
      const m = BENDA[b.j]; b.x = J.wx; b.y = J.wy + m.h / 2; daftar().push(b); pasangBenda(b); J.pemilik = null;
    } else {
      const f = b.d && perabot.find(q => q.id === b.d);
      if (f && f.m.sumber) { // rak: barang yang diambil muncul lagi
        const s = (f.m.isi || []).find(([j, ix, iy]) => j === b.j && Math.abs(f.kiri + ix - b.x) < 34 && Math.abs(f.atas + iy - b.y) < 20);
        if (s) { const di = kini; setTimeout(() => { if (kini === di) isiUlang(f); }, 900); }
      }
    }
    b.angkat = 1; delete b.d;
    daftar().filter(q => q.atas === b.id).forEach(q => setTimeout(() => { if (!q.angkat) jatuhkan(q); }, 60));
    J.dx = b.x - J.wx; J.dy = b.y - J.wy; elB.get(b.id).classList.add('seret');
  } else if (J.n === 'orang') {
    const o = J.o; if (o.kursi) { const r = o.tidur; bangun(o); if (r) o.y = J.wy + 120; }
    o.pose = 'angkat'; o.angkat = 1; gambarO(o); J.dx = o.x - J.wx; J.dy = o.y - J.wy; elO.get(o.id).classList.add('seret');
    if (Math.abs(J.dx) > 100) J.dx = 0;
  }
  Suara.main('ambil');
}
function pindah(J) {
  if (!J.seret || J.n === 'pan') return;
  const wx = J.x / skala + kam, wy = J.y / skala, o = J.o;
  o.x = Math.max(20, Math.min(lebar - 20, wx + J.dx)); o.y = Math.max(60, Math.min(930, wy + J.dy));
  if (J.n === 'benda') { letakBenda(o); elB.get(o.id).style.zIndex = 99500; saatDiseret(J); } else letakOrang(o, Math.max(-16, Math.min(16, (J.vx || 0) * .8)));
}
elD.addEventListener('pointermove', e => {
  const J = jari.get(e.pointerId); if (!J) return;
  const dx = e.clientX - J.x; J.vx = (J.vx || 0) * .6 + dx * .4; J.x = e.clientX; J.y = e.clientY;
  if (!J.seret && Math.hypot(J.x - J.x0, J.y - J.y0) > 9) { if (J.n === 'perabot') J.n = 'pan'; if (J.n === 'pan') J.seret = true; else mulaiSeret(J); }
  if (!J.seret) return;
  if (J.n === 'pan') { geser(-dx / skala); laju = -dx / skala; } else pindah(J);
});
function lepas(e) {
  const J = jari.get(e.pointerId); if (!J) return; jari.delete(e.pointerId);
  if (!J.seret) {
    if (e.type === 'pointercancel') return;
    if (J.n === 'orang') { reaksi(J.o); UI.pensil(J.o); } else if (J.n === 'benda') ketukBenda(J.o, J.el); else if (J.n === 'perabot') ketukPerabot(J.o, J.wx);
    return;
  }
  if (J.n === 'benda') {
    elB.get(J.o.id)?.classList.remove('seret'); delete J.o.angkat; if (J.lihat) elO.get(J.lihat.id)?.classList.remove('nganga');
    lepasBenda(J.o, e);
  } else if (J.n === 'orang') {
    const o = J.o; delete o.angkat; elO.get(o.id).classList.remove('seret');
    if (UI.kenaOrang(e)) { o.tempat = null; o.pose = 'berdiri'; elO.get(o.id).remove(); elO.delete(o.id); Suara.main('tutup'); UI.orang(); return simpan(); }
    taruhOrang(o);
  }
}
elD.addEventListener('pointerup', lepas); elD.addEventListener('pointercancel', lepas);
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('gesturestart', e => e.preventDefault());

/* ---------- Putaran tiap bingkai ---------- */
let tLalu = 0;
function putaran(t) {
  requestAnimationFrame(putaran);
  const dt = Math.min(.05, (t - tLalu) / 1000); tLalu = t;
  if (!kini) return;
  if (Math.abs(laju) > .3 && ![...jari.values()].some(J => J.n === 'pan')) { geser(laju); laju *= .93; }
  jari.forEach(J => { // seret ke pinggir layar = kamera ikut
    if (!J.seret || J.n === 'pan') return; const p = Math.min(90, innerWidth * .1), d = J.x < p ? J.x - p : J.x > innerWidth - p ? J.x - innerWidth + p : 0;
    if (d) { geser(d / p * 900 * dt); pindah(J); }
  });
  perabot.forEach(f => {
    if (!f.m.ayun) return; f.A = f.A || [0, 0]; f.dorong = Math.max(0, (f.dorong || 0) - dt * .5);
    f.m.ayun.forEach((k, i) => {
      const o = diSini().find(q => q.kursi === f.id && q.dk === i), A = o ? 16 : f.dorong * 9; f.A[i] += (A - f.A[i]) * dt * 1.5;
      const a = Math.sin(t / 480 + i * .7) * f.A[i], g = f.el.querySelector('.tali' + i); if (g) g.style.transform = `rotate(${a}deg)`;
      if (o && !o.angkat) { const r = a * Math.PI / 180, l = k[1] - 14, s = 94 * SKALA[o.u]; o.x = f.kiri + k[0] - Math.sin(r) * (l + s); o.y = f.atas + 14 + Math.cos(r) * (l + s); letakOrang(o, a); }
    });
  });
}
requestAnimationFrame(putaran);
setInterval(() => { // berkedip & mengantuk
  if (!kini || document.hidden) return;
  [...elO.values(), ...elS.querySelectorAll('.hewan')].forEach(el => { if (Math.random() < .35) { el.classList.add('kedip'); setTimeout(() => el.classList.remove('kedip'), 150); } });
  diSini().forEach(o => { if (o.tidur && Math.random() < .5) percik(o.x - 120 * SKALA[o.u], o.y - 90, 'zz', 1); });
}, 1300);
window.addEventListener('resize', () => { if (kini) ukur(); });
