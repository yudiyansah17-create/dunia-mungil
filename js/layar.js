// Layar depan, tombol, laci karakter & tas, dan layar dandan.
const IK = (isi) => `<svg viewBox="0 0 48 48" aria-hidden="true">${isi}</svg>`;
const g5 = d => L(d, '#fff', 5);
const IKON = {
  peta: IK(g5('M8,24 L24,9 L40,24 M13,22 L13,39 L35,39 L35,22')), orang: IK(C(24, 16, 8, '#fff') + P('M8,42 Q8,27 24,27 Q40,27 40,42Z', '#fff')),
  tas: IK(P('M9,20 L39,20 L42,42 L6,42Z', '#fff', 'stroke="#fff" stroke-width="3" stroke-linejoin="round"') + g5('M16,20 Q16,7 24,7 Q32,7 32,20')), bulan: IK(P('M30,7 A18,18 0 1 0 41,31 A15,15 0 0 1 30,7Z', '#fff')),
  matahari: IK(C(24, 24, 9, '#fff') + g5('M24,5 L24,8 M24,40 L24,43 M5,24 L8,24 M40,24 L43,24 M11,11 L13,13 M35,35 L37,37 M37,11 L35,13 M13,35 L11,37')), kuas: IK(R(8, 8, 28, 13, 4, '#fff') + g5('M36,14 L41,14 L41,25 L24,25 L24,31') + R(20, 30, 8, 13, 3, '#fff')),
  gerigi: IK(g5('M8,14 L40,14 M8,24 L40,24 M8,34 L40,34')), suara: IK(P('M8,18 L16,18 L26,9 L26,39 L16,30 L8,30Z', '#fff') + g5('M32,17 Q37,24 32,31')), bisu: IK(P('M8,18 L16,18 L26,9 L26,39 L16,30 L8,30Z', '#fff') + g5('M32,19 L41,29 M41,19 L32,29')),
  musik: IK(g5('M17,35 L17,12 L36,8 L36,30') + C(12, 35, 6, '#fff') + C(31, 31, 6, '#fff')), musikmati: IK(g5('M17,35 L17,12 L36,8 L36,30') + C(12, 35, 6, '#fff') + C(31, 31, 6, '#fff') + L('M8,8 L41,41', '#ff6f7d', 5)),
  sapu: IK(g5('M37,7 L23,24') + P('M23,20 L30,27 L20,42 L6,32Z', '#fff')), penuh: IK(g5('M8,18 L8,8 L18,8 M30,8 L40,8 L40,18 M40,30 L40,40 L30,40 M18,40 L8,40 L8,30')), cek: IK(L('M10,26 L20,36 L39,13', '#fff', 7)), silang: IK(L('M12,12 L36,36 M36,12 L12,36', '#fff', 7)),
  dadu: IK(R(7, 7, 34, 34, 9, '#fff') + [[16, 16], [32, 16], [24, 24], [16, 32], [32, 32]].map(p => C(p[0], p[1], 3.6, '#ff8fc4')).join('')), hapus: IK(g5('M9,14 L39,14 M19,8 L29,8') + P('M12,17 L36,17 L34,42 L14,42Z', '#fff')), pensil: IK(P('M8,40 L11,29 L32,8 L40,16 L19,37Z', '#fff', 'stroke="#fff" stroke-width="2" stroke-linejoin="round"')), tambah: IK(L('M24,10 L24,38 M10,24 L38,24', '#fff', 7)),
};
document.querySelectorAll('[data-ikon]').forEach(b => { b.innerHTML = IKON[b.dataset.ikon]; });

const UI = window.UI = (() => {
  const di = (e, el) => { const r = el.getBoundingClientRect(); return e.clientX > r.left - 14 && e.clientX < r.right + 14 && e.clientY > r.top - 14 && e.clientY < r.bottom + 14; };
  let panel = null;
  const laci = $('#laci');
  function tutupPanel() { panel = null; laci.classList.remove('on'); $('#menu').classList.remove('on'); $('#pensil').hidden = true; }
  function kartu(isi, label) { const b = document.createElement('button'); b.className = 'kartu'; b.innerHTML = isi; if (label) { const s = document.createElement('span'); s.textContent = label; b.append(s); } return b; }
  // kartu bisa diketuk atau ditarik ke atas menjadi benda/karakter di ruangan
  function bisaTarik(b, ambil) {
    b.addEventListener('pointerdown', e => {
      const y0 = e.clientY, id = e.pointerId; let sudah = false;
      const mv = q => {
        if (q.pointerId !== id || sudah || y0 - q.clientY < 22) return; sudah = true; bersih();
        const J = ambil(...kedunia(q)); if (!J) return;
        try { elD.setPointerCapture(id); } catch (x) { /* pointer sudah lepas */ }
        Object.assign(J, { x0: q.clientX, y0: q.clientY, x: q.clientX, y: q.clientY, wx: q.clientX / skala + kam, wy: q.clientY / skala }); jari.set(id, J); mulaiSeret(J); pindah(J);
      };
      const up = q => { if (q.pointerId !== id) return; bersih(); if (!sudah && q.type === 'pointerup' && Math.abs(q.clientX - e.clientX) < 12) { const J = ambil(kam + innerWidth / skala / 2 + (Math.random() - .5) * 160, 720); if (J) J.n === 'orang' ? taruhOrang(J.o) : jatuhkan(J.o); } };
      const bersih = () => { removeEventListener('pointermove', mv, true); removeEventListener('pointerup', up, true); removeEventListener('pointercancel', up, true); };
      addEventListener('pointermove', mv, true); addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true);
    });
  }
  function orang() {
    if (panel !== 'orang') return; laci.innerHTML = '';
    const t = kartu(IKON.tambah); t.classList.add('baru'); t.setAttribute('aria-label', 'Karakter baru'); t.onclick = () => { tutupPanel(); Dandan.buka(null); }; laci.append(t);
    [...S.orang].sort((a, b) => (b.utama || 0) - (a.utama || 0)).forEach(o => {
      const b = kartu(svgMuka(o), o.nama); if (o.tempat === kini) b.classList.add('ada'); laci.append(b);
      bisaTarik(b, (x, y) => {
        if (o.angkat) return null;
        if (o.tempat === kini) { bangun(o); elO.get(o.id)?.remove(); }
        o.tempat = kini; o.kursi = null; o.tidur = false; o.pose = 'berdiri'; o.x = x; o.y = y + 120; pasangOrang(o); tutupPanel(); return { n: 'orang', o };
      });
    });
  }
  function tas() {
    $('#btas').dataset.n = S.tas.length || ''; if (panel !== 'tas') return; laci.innerHTML = '';
    if (!S.tas.length) laci.append(buat('kosong', 'Tarik benda ke tas untuk dibawa ke tempat lain'));
    S.tas.forEach(q => { const b = kartu(svgBenda(q.j, q.p).replace(/width="[\d.]+" height="[\d.]+"/, '')); laci.append(b); bisaTarik(b, (x, y) => { S.tas = S.tas.filter(z => z !== q); const o = { id: q.id, j: q.j, p: q.p, x, y: y + 30 }; daftar().push(o); pasangBenda(o); tutupPanel(); tas(); return { n: 'benda', o }; }); });
  }
  function buka(n) { const sama = panel === n; tutupPanel(); if (sama) return; panel = n; laci.classList.add('on'); laci.scrollLeft = 0; n === 'orang' ? orang() : tas(); Suara.main('klik'); }
  function malam() { S.malam = !S.malam; Suara.main('lampu'); terapkan(); simpan(); }
  function terapkan() {
    document.body.classList.toggle('malam', !!S.malam); $('#bmalam').innerHTML = S.malam ? IKON.matahari : IKON.bulan;
    $('#bsuara').innerHTML = S.suara ? IKON.suara : IKON.bisu; $('#bmusik').innerHTML = S.musik ? IKON.musik : IKON.musikmati;
  }
  function ruang() {
    const r = $('#ruang'), a = TEMPAT[kini].ruang; r.innerHTML = ''; $('#bkuas').hidden = !!TEMPAT[kini].luar; if (a.length < 2) return;
    const wakil = { kamar: 'kasur', mandi: 'bak', tamu: 'sofa', dapur: 'kulkas' };
    a.forEach(q => { const m = PERABOT[wakil[q.n]], b = document.createElement('button'); b.setAttribute('aria-label', q.n); b.innerHTML = `<svg viewBox="0 0 ${m.w} ${m.h}">${m.g({})}${m.depan ? m.depan({}) : ''}</svg>`; b.onclick = () => { Suara.main('wus'); const dari = kam, ke = Math.max(0, Math.min(lebar - innerWidth / skala, q.x + q.w / 2 - innerWidth / skala / 2)); laju = 0; animasi(500, k => { kam = dari + (ke - dari) * (1 - (1 - k) ** 3); geser(0); }); }; r.append(b); });
  }
  let tp;
  function pensil(o) {
    const b = $('#pensil'), [x, y] = dunia(o, 120, -40); b.hidden = false; b.style.left = Math.max(44, Math.min(innerWidth - 44, (x - kam) * skala + 100 * SKALA[o.u] * skala)) + 'px'; b.style.top = Math.max(100, y * skala + 20) + 'px';
    b.onclick = () => { b.hidden = true; Dandan.buka(o); }; clearTimeout(tp); tp = setTimeout(() => { b.hidden = true; }, 3500);
  }
  function tanya(teks, ya) { const t = $('#tanya'); t.querySelector('p').textContent = teks; t.classList.add('on'); $('#tya').onclick = () => { t.classList.remove('on'); ya(); }; $('#ttidak').onclick = () => t.classList.remove('on'); }
  return { tutupPanel, orang, tas, malam, ruang, pensil, buka, terapkan, tanya, kenaTas: e => di(e, $('#btas')), kenaOrang: e => di(e, $('#borang')) };
})();

/* ---------- Layar dandan ---------- */
const Dandan = (() => {
  let o, asli, tab = 'rambut';
  const muka = '-14 -58 268 268', badan = '10 170 220 230', kakiK = '40 262 160 145', semua = '-20 -60 280 470';
  // tiap tab: daftar pilihan + warna yang bisa diatur
  const TAB = {
    tubuh: { ik: x => ({ ...x }), kotak: semua, pilihan: () => SKALA.map((s, i) => ({ u: i })), sama: d => o.u === d.u, warna: [['kulit', KULIT, 1]] },
    rambut: { kotak: '-14 -58 268 290', pilihan: () => Object.keys(RAMBUT).map(k => ({ rambut: k })), warna: [['wr', WARNA_RAMBUT]] },
    mata: { kotak: '50 88 140 80', pilihan: () => Object.keys(MATA).map(k => ({ mata: k })), warna: [['wm', WARNA_MATA]] },
    mulut: { kotak: '60 130 120 70', pilihan: () => Object.keys(MULUT).map(k => ({ mulut: k })), warna: [['bibir', ['', '#ff4f7d', '#d9506f', '#ff8f7a', '#b0487f', '#a57cf0']]] },
    riasan: { kotak: '30 80 180 125', pilihan: () => Object.keys(RIASAN).map(k => ({ riasan: k })), warna: [] },
    atas: { kotak: badan, pilihan: () => Object.keys(ATASAN).map(k => ({ atas: k })), warna: [['wa', WARNA], ['wx', WARNA]] },
    bawah: { kotak: '30 255 180 145', pilihan: () => Object.keys(BAWAHAN).map(k => ({ bawah: k, atas: ATASAN[o.atas].gaun ? 'kaos' : o.atas })), sama: d => o.bawah === d.bawah && !ATASAN[o.atas].gaun, warna: [['wb', WARNA]] },
    sepatu: { kotak: '60 310 120 95', pilihan: () => Object.keys(SEPATU).map(k => ({ sepatu: k })), warna: [['ws', WARNA]] },
    topi: { kotak: muka, pilihan: () => Object.keys(TOPI).map(k => ({ topi: k })), warna: [['wt', WARNA]] },
    kaca: { kotak: '20 60 200 145', pilihan: () => Object.keys(KACAMATA).map(k => ({ kaca: k })), warna: [['wk', WARNA]] },
  };
  const lihat = (d, k) => `<svg viewBox="${k}">${gambarOrang({ ...o, pg: [], busa: 0, ...d }, 'berdiri', { bayangan: false })}</svg>`;
  const contohTab = { tubuh: {}, rambut: { rambut: 'kuncirdua', topi: 'tanpa' }, mata: { mata: 'besar', kaca: 'tanpa' }, mulut: { mulut: 'ketawa' }, riasan: { riasan: 'hati' }, atas: { atas: 'hati' }, bawah: { bawah: 'rok', atas: 'kaos' }, sepatu: { sepatu: 'sneaker' }, topi: { topi: 'mahkota' }, kaca: { kaca: 'hati' } };
  function pratinjau(joget) { const e = $('#boneka'); e.innerHTML = `<div class="isi">${svgOrang({ ...o, pg: [] }, joget ? 'lambai' : 'berdiri', '-40 -80 320 490')}</div>`; e.style.setProperty('--u', .82 + o.u * .09); if (joget) goyang(e, pilih(['joget', 'lompat'])); }
  function gambarTab() { const t = $('#tabs'); t.innerHTML = ''; Object.keys(TAB).forEach(k => { const b = document.createElement('button'); b.className = k === tab ? 'on' : ''; b.setAttribute('aria-label', k); b.innerHTML = lihat(contohTab[k], TAB[k].kotak); b.onclick = () => { tab = k; Suara.main('klik'); gambarTab(); gambarPilihan(); $('#pilihan').scrollTop = 0; }; t.append(b); }); }
  function gambarPilihan() {
    const q = TAB[tab], p = $('#pilihan'), w = $('#warna'), gulir = p.scrollTop; p.innerHTML = ''; w.innerHTML = '';
    const buang = { rambut: { topi: 'tanpa' }, mata: { kaca: 'tanpa' }, riasan: { kaca: 'tanpa' } }[tab] || {};
    q.pilihan().forEach(d => {
      const b = document.createElement('button'), k = Object.keys(d)[0]; b.className = (q.sama ? q.sama(d) : o[k] === d[k]) ? 'on' : ''; b.setAttribute('aria-label', `${k} ${d[k]}`);
      b.innerHTML = lihat({ ...buang, ...d }, q.kotak); if (tab === 'tubuh') b.firstChild.style.transform = `scale(${.6 + d.u * .2})`;
      b.onclick = () => { Object.assign(o, d); Suara.main('taruh'); pratinjau(1); gambarPilihan(); }; p.append(b);
    });
    q.warna.forEach(([k, daftarW, idx]) => { const r = buat('baris'); daftarW.forEach((c, i) => { const b = document.createElement('button'), v = idx ? i : c; b.style.background = c || '#a5414f'; b.className = o[k] === v ? 'on' : ''; b.setAttribute('aria-label', 'warna ' + (i + 1)); b.onclick = () => { o[k] = v; Suara.main('klik'); pratinjau(); gambarPilihan(); }; r.append(b); }); w.append(r); });
    p.scrollTop = gulir;
  }
  function segarkan() { pratinjau(1); gambarTab(); gambarPilihan(); }
  function buka(x) {
    asli = x; o = x ? { ...x } : { id: idBaru(), nama: '', tempat: null, x: 0, y: 800, pose: 'berdiri', pg: [null, null], ...orangAcak() }; tab = 'rambut';
    $('#nama').value = o.nama || ''; $('#dhapus').hidden = !x || !!x.utama; $('#dandan').classList.add('on'); segarkan(); Suara.main('sihir');
  }
  $('#boneka').onclick = () => { Suara.main('tawa'); pratinjau(1); };
  $('#dacak').onclick = () => { Object.assign(o, orangAcak(), { u: o.u }); Suara.main('hore'); segarkan(); };
  $('#dbatal').onclick = () => { $('#dandan').classList.remove('on'); Suara.main('tutup'); };
  $('#dhapus').onclick = () => UI.tanya('Hapus karakter ini?', () => { if (asli.kursi) bangun(asli); (asli.pg || []).forEach(b => { if (b && S.tas.length < 24) S.tas.push(b); }); S.orang = S.orang.filter(q => q !== asli); elO.get(asli.id)?.remove(); elO.delete(asli.id); $('#dandan').classList.remove('on'); UI.tas(); simpan(); });
  $('#dok').onclick = () => {
    o.nama = $('#nama').value.trim(); $('#nama').blur(); $('#dandan').classList.remove('on');
    if (asli) { const { x, y, pose, pg, kursi, dk, tidur, tempat } = asli; Object.assign(asli, o, { x, y, pose, pg, kursi, dk, tidur, tempat }); if (kursi && pose === 'duduk') { const f = perabot.find(q => q.id === kursi), k = f && (f.m.duduk || f.m.ayun)[dk]; if (k) asli.y = f.atas + k[1] + 94 * SKALA[o.u]; } gambarO(asli); letakOrang(asli); pakai(asli); }
    else { S.orang.push(o); if (kini) { o.tempat = kini; o.x = kam + innerWidth / skala / 2; o.y = 840; pasangOrang(o); taruhOrang(o); pakai(o); } }
    simpan();
  };
  return { buka };
})();

/* ---------- Layar depan (peta) ---------- */
const BANGUNAN = {
  rumah: () => P('M20,120 L150,18 L280,120Z', '#ff7f8c', 'stroke="#ff7f8c" stroke-width="16" stroke-linejoin="round"') + R(216, 30, 28, 60, 6, '#e8636f') + R(42, 112, 216, 142, 12, '#fff3dc') + R(124, 160, 56, 94, 14, '#58b4f2') + C(168, 208, 5, '#fff') + [64, 196].map(x => R(x, 146, 44, 46, 10, '#fff') + R(x + 5, 151, 34, 36, 6, '#a9e2ff') + R(x - 4, 190, 52, 12, 6, '#ffb57a')).join('') + HATI(151, 82, 2.4, '#fff'),
  salon: () => R(34, 70, 232, 184, 22, '#e3c8ff') + R(20, 50, 260, 50, 20, '#a57cf0') + R(56, 126, 90, 90, 14, '#fff') + R(64, 134, 74, 74, 9, '#cdefff') + R(172, 134, 60, 120, 14, '#ff8fc4') + C(184, 196, 5, '#fff') + T(118, 0, BENDA.gunting.g(), 'rotate(28) scale(.75)') + T(76, 142, `<svg width="54" height="62" viewBox="-14 -58 268 268">${gambarOrang(S.orang[0], 'berdiri', { bayangan: false })}</svg>`),
  toko: () => R(34, 80, 232, 174, 16, '#fff3dc') + R(20, 62, 260, 26, 12, '#ff9f5a') + [0, 1, 2, 3, 4, 5].map(i => P(`M${26 + i * 41.4},84 L${67.4 + i * 41.4},84 L${67.4 + i * 41.4},112 A20.7,18 0 0 1 ${26 + i * 41.4},112Z`, i % 2 ? '#fff' : '#ff9f5a')).join('') + R(54, 146, 106, 74, 10, '#a9e2ff') + T(66, 160, BENDA.apel.g(), 'scale(.6)') + T(110, 156, BENDA.beruang.g('#ff9fcb'), 'scale(.46)') + R(180, 142, 58, 112, 12, '#46c7b0') + C(192, 202, 5, '#fff') + T(118, 0, BENDA.donat.g(), 'scale(.8)'),
  taman: () => E(150, 238, 146, 30, '#7cc96c') + T(6, 40, PERABOT.pohon.g(), 'scale(.42)') + T(120, 84, PERABOT.perosotan.g(), 'scale(.34)') + BUNGA(150, 246, 1.6, '#fff') + BUNGA(236, 250, 1.6, '#ff8fc4'),
};
function peta() {
  if (kini) { simpanKini(); kini = null; }
  UI.tutupPanel(); $('#peta').classList.add('on'); $('#kontrol').hidden = true;
  $('#kota').innerHTML = '';
  Object.keys(BANGUNAN).forEach((k, i) => {
    const b = document.createElement('button'); b.className = 'gedung'; b.style.animationDelay = i * .12 + 's'; b.setAttribute('aria-label', k); b.innerHTML = `<svg viewBox="0 -10 300 276">${BANGUNAN[k]()}</svg>`;
    b.onclick = () => { Suara.musik(S.musik); Suara.main('buka'); $('#peta').classList.remove('on'); $('#kontrol').hidden = false; masuk(k); }; $('#kota').append(b);
  });
  const y = S.orang.find(o => o.utama) || S.orang[0];
  $('#jagoan').innerHTML = ASET.tokoh ? `<img src="aset/tokoh.webp?v=${ASET.tokoh}" alt="Tokoh utama">` : `<div class="isi">${svgOrang({ ...y, pg: [] }, 'lambai', '-10 -60 260 460')}</div>`;
}
$('#jagoan').onclick = () => { Suara.musik(S.musik); Suara.main('hai'); goyang($('#jagoan'), 'lompat'); };
$('#bpeta').onclick = () => { Suara.main('klik'); peta(); };
$('#borang').onclick = () => UI.buka('orang'); $('#btas').onclick = () => UI.buka('tas'); $('#bmalam').onclick = UI.malam;
$('#bmenu').onclick = () => { const on = $('#menu').classList.contains('on'); UI.tutupPanel(); $('#menu').classList.toggle('on', !on); };
$('#bsuara').onclick = () => { S.suara = !S.suara; UI.terapkan(); Suara.main('klik'); simpan(); };
$('#bmusik').onclick = () => { S.musik = !S.musik; Suara.musik(S.musik); UI.terapkan(); simpan(); };
$('#bkuas').onclick = () => {
  const t = kam + innerWidth / skala / 2, r = TEMPAT[kini].ruang.find(q => t < q.x + q.w) || TEMPAT[kini].ruang[0];
  S.tema[r.n] = ((S.tema[r.n] ?? r.tema) + 1) % DINDING.length; if (ASET['latar_' + r.n] && S.tema[r.n] === r.tema) delete S.tema[r.n]; gambarRuang(r); Suara.main('sihir'); simpan();
};
$('#bsapu').onclick = () => { UI.tutupPanel(); UI.tanya('Rapikan tempat ini seperti semula?', () => { S.benda[kini] = bendaAwal(kini); TEMPAT[kini].perabot.forEach(p => delete S.st[p[0]]); const k = kam; masuk(kini); kam = k; geser(0); Suara.main('hore'); }); };
$('#bpenuh').onclick = () => { const d = document; if (d.fullscreenElement) d.exitFullscreen(); else if (d.documentElement.requestFullscreen) d.documentElement.requestFullscreen().catch(() => {}); };
if (!document.documentElement.requestFullscreen) $('#bpenuh').hidden = true;

muat();
S.orang.forEach(o => { delete o.angkat; if (o.pose === 'angkat') o.pose = 'berdiri'; });
Object.values(S.benda).forEach(a => a.forEach(b => delete b.angkat));
UI.terapkan(); UI.tas(); peta();
