// Koin dan profesi. Profesi pertama: penjaga toko es krim. Tidak ada batas waktu dan tidak bisa kalah.
const IKON_KOIN = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="3" y="4" width="34" height="34" rx="11" fill="#d9920f"/><rect x="3" y="1" width="34" height="34" rx="11" fill="#ffcf3d"/><rect x="10" y="8" width="20" height="20" rx="6" fill="none" stroke="#d9920f" stroke-width="4"/></svg>';
const Koin = {
  isi: () => S.koin ??= 100,
  ubah(n) { S.koin = Math.max(0, Koin.isi() + n); Koin.gambar(); const e = $('#koin'); e.classList.remove('naik', 'turun'); void e.offsetWidth; e.classList.add(n > 0 ? 'naik' : 'turun'); Suara.main('koin'); simpan(); },
  gambar() { $('#koin b').textContent = Koin.isi(); },
  kabar(t) { const e = $('#kabar'); e.textContent = t; e.classList.add('on'); clearTimeout(Koin.t); Koin.t = setTimeout(() => e.classList.remove('on'), 2600); },
  // label harga yang mengikuti jari selama barang belum dibayar
  label(b, e) { const l = $('#harga'); if (!b || !b.harga) { l.hidden = true; return; } l.hidden = false; l.classList.toggle('kurang', Koin.isi() < b.harga); l.querySelector('b').textContent = b.harga; const a = e && (e._asli || e); if (a) l.style.transform = `translate(${Math.min(innerWidth - 100, a.clientX + 26)}px,${Math.max(8, a.clientY - 74)}px)`; },
  diambil(b, f) { if (!TEMPAT[kini].bayar || !f || !f.m.isi) return; const s = f.m.isi.find(([j, ix, iy]) => j === b.j && Math.abs(f.kiri + ix - b.x) < 34 && Math.abs(f.atas + iy - b.y) < 20); if (s) { b.harga = hargaBenda(b); b.rak = f.id; } },
  // true = tidak jadi dibeli
  bayar(b) {
    if (!b.harga) return false; const h = b.harga, f = perabot.find(q => q.id === b.rak), a = window.TIGA && TIGA.on && TIGA.akhir; delete b.harga; delete b.rak; $('#harga').hidden = true;
    const diRak = a ? (a.n === 'perabot' && a.o === f) || (a.n === 'benda' && a.o.d === f.id) : f && b.x > f.kiri && b.x < f.kiri + f.m.w && b.y > f.atas && b.y < f.y + 6, kurang = Koin.isi() < h;
    if (!diRak && !kurang) { Koin.ubah(-h); return false; }
    hapusBenda(b); if (f) setTimeout(() => { if (perabot.includes(f)) isiUlang(f); }, 60);
    if (kurang && !diRak) { Suara.main('puk'); Koin.kabar(`Harganya ${h} koin. Kumpulkan koin di toko es krim, yuk!`); } else Suara.main('taruh'); simpan(); return true;
  },
};
const Kerja = (() => {
  const RASA = [['#ff8fbf', 'stroberi'], ['#fff0b8', 'vanila'], ['#6fdcc4', 'mint'], ['#8a5432', 'cokelat'], ['#a57cf0', 'anggur']], bar = $('#kerja'), balon = $('#pesan');
  let aktif = false, tamu = null, pesan = [], buatan = [], sibuk = false, kerjaKe = 0;
  const svgEs = es => `<svg viewBox="0 0 100 ${96 + 34 * 3}" aria-hidden="true"><g transform="translate(0 ${34 * 3})"><rect x="24" y="24" width="52" height="24" rx="6" fill="#f0b768"/><rect x="31" y="46" width="38" height="22" rx="6" fill="#e2a452"/><rect x="39" y="66" width="22" height="22" rx="6" fill="#d39243"/>${es.map((c, i) => `<rect x="${16 + i * 4}" y="${-8 - i * 34}" width="${68 - i * 8}" height="38" rx="13" fill="${c}" stroke="#4a2f8633" stroke-width="3"/><rect x="${26 + i * 4}" y="${-2 - i * 34}" width="16" height="8" rx="4" fill="#fff" opacity=".6"/>`).join('')}</g></svg>`;
  function gambar() { bar.querySelector('.contong').innerHTML = svgEs(buatan); bar.querySelector('.beri').disabled = !buatan.length || sibuk; $('#kulang').disabled = !buatan.length; }
  function jalankan(o, ke, selesai) { const dari = o.x, ms = Math.abs(ke - dari) * 2.2, n = kerjaKe; if (window.TIGA && TIGA.jalan) TIGA.jalan.set(o.id, { gerak: 1, h: ke > dari ? 1.2 : -1.2, t: 0 }); animasi(ms, k => { if (n !== kerjaKe) return; o.x = dari + (ke - dari) * k; letakOrang(o); }, () => { const L = TIGA.jalan.get(o.id); if (L) L.gerak = 0; if (n === kerjaKe) selesai(); }); }
  function tamuBaru() {
    const f = perabot.find(q => q.j === 'konteres'); S.pekerjaan ??= {}; const ke = S.pekerjaan.eskrim || 0, n = ke < 2 ? 1 : ke < 6 ? 2 : 1 + Math.ceil(Math.random() * 2);
    pesan = Array.from({ length: n }, () => pilih(RASA)[0]); buatan = []; sibuk = true; gambar();
    tamu = { ...orangAcak(), id: idBaru(), nama: '', tamu: 1, tempat: kini, pose: 'berdiri', pg: [null, null], x: f.x + 1050, y: 800 }; S.orang.push(tamu); pasangOrang(tamu);
    jalankan(tamu, f.x + 345, () => { sibuk = false; balon.innerHTML = svgEs(pesan); balon.setAttribute('aria-label', 'Pesanan: ' + pesan.map(c => RASA.find(r => r[0] === c)[1]).join(', ')); balon.hidden = false; Suara.main('hai'); gambar(); });
  }
  function buang(o) { S.orang = S.orang.filter(q => q !== o); elO.get(o.id)?.remove(); elO.delete(o.id); if (window.TIGA && TIGA.jalan) TIGA.jalan.delete(o.id); }
  function tambah(c) { if (sibuk) return; if (buatan.length >= 3) return Suara.main('puk'); buatan.push(c); Suara.main('taruh'); gambar(); }
  function beri() {
    if (sibuk || !tamu || !buatan.length) return; const el = elO.get(tamu.id), [x, y] = dunia(tamu, 120, 60);
    if (buatan.join() !== pesan.join()) { goyang(el, 'angin'); Suara.main('puk'); balon.classList.remove('salah'); void balon.offsetWidth; balon.classList.add('salah'); buatan = []; gambar(); return; }
    sibuk = true; balon.hidden = true; ubahO(tamu, { pg: [{ id: idBaru(), j: 'eskrim', p: pesan[pesan.length - 1] }, null] }); goyang(el, 'lompat'); percik(x, y, 'hati', 6); const n = ++S.pekerjaan.eskrim, upah = 5 + pesan.length * 5; Koin.ubah(upah); Level.tambah(6);
    if (n % 5 === 0) { Koin.ubah(25); Suara.main('hore'); percik(x, y, 'pita', 14); Koin.kabar(`Sudah ${n} pembeli senang! Bonus 25 koin`); } else Suara.main('senang');
    buatan = []; gambar(); const o = tamu, m = kerjaKe; setTimeout(() => { if (m !== kerjaKe) return; jalankan(o, o.x + 900, () => { buang(o); tamuBaru(); }); }, 900);
  }
  function mulai() {
    const f = perabot.find(q => q.j === 'konteres'); if (aktif || !f) return; aktif = true; kerjaKe++; UI.tutupPanel(); S.pekerjaan ??= {}; S.pekerjaan.eskrim ??= 0; document.body.classList.add('kerja');
    const o = S.orang.find(q => q.utama); if (o) { if (o.tempat === kini) { if (o.kursi) bangun(o); elO.get(o.id)?.remove(); } Object.assign(o, { tempat: kini, kursi: null, tidur: false, pose: 'berdiri', x: f.x - 20, y: 708 }); pasangOrang(o); TIGA.jalan.delete(o.id); }
    laju = 0; kam = f.x + 130 - innerWidth / skala / 2; geser(0); if (TIGA.on) TIGA.set(.25, .5, innerHeight > innerWidth ? 1.25 : .78, innerHeight > innerWidth ? 520 : 440); Suara.main('hore'); tamuBaru();
  }
  function selesai() { if (!aktif) return; aktif = false; kerjaKe++; if (tamu) buang(tamu); tamu = null; balon.hidden = true; document.body.classList.remove('kerja'); if (TIGA.on) TIGA.set(.6, .6, 1); const o = kini && S.orang.find(q => q.utama); if (o && o.tempat === kini) { o.y = 860; o.x -= 330; letakOrang(o); } simpan(); }
  RASA.forEach(([c, n]) => { const b = document.createElement('button'); b.style.setProperty('--w', c); b.setAttribute('aria-label', n); b.onclick = () => tambah(c); bar.querySelector('.rasa').append(b); });
  bar.querySelector('.beri').onclick = beri; $('#kulang').onclick = () => { if (sibuk) return; buatan = []; Suara.main('buang'); gambar(); }; $('#kselesai').onclick = () => { Suara.main('tutup'); selesai(); }; $('#kmulai').onclick = mulai;
  (function ikut() { requestAnimationFrame(ikut); if (balon.hidden || !tamu || !kini) return; let q = TIGAon() && TIGA.kepala(tamu); if (!q) { const [x, y] = dunia(tamu, 210, 0); q = [(x - kam) * skala, y * skala]; } balon.style.left = Math.max(60, Math.min(innerWidth - 70, q[0] + 34)) + 'px'; balon.style.top = Math.max(150, q[1]) + 'px'; })();
  return { mulai, selesai, tambah, beri, keadaan: () => ({ aktif, tamu, pesan, buatan, sibuk }), pindahTempat() { selesai(); $('#kmulai').hidden = kini !== 'eskrim'; Koin.gambar(); } };
})();
document.querySelectorAll('#koin i,#harga i').forEach(e => { e.innerHTML = IKON_KOIN; });
