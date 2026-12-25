// Level, membangun di kavling kosong, dan belanja di bangunan milik pemain.
const Level = (() => {
  const T = window.THREE, { k } = Balok, el = $('#bangun'), perlu = l => 25 + l * 15, daftar = id => KATALOG.find(q => q.id === id), gambar = new Map();
  let sc = null, grup = [], pilihan = null, tanda = [], roda = null, tumbuh = null, main = null, kavTanda = null;
  const st = () => { S.xp ??= 0; S.kota ??= {}; return S; };
  // saat main bareng sebagai tamu, yang terlihat adalah kota teman; simpanan sendiri tidak disentuh
  const kota = () => window.KOTA_TAMU || st().kota;
  function hitung(x = st().xp) { let l = 1; while (x >= perlu(l)) { x -= perlu(l); l++; } return { l, x, dari: perlu(l) }; }
  const di = id => { const e = Object.entries(kota()).find(([, v]) => v === id); return e ? +e[0] : -1; }, bisa = q => q.lv <= hitung().l, baru = () => KATALOG.filter(q => bisa(q) && di(q.id) < 0 && Koin.isi() >= q.hg).length;
  const foto = q => { if (!gambar.has(q.id)) { const g = Balok.potret(q.model, .9); gambar.set(q.id, g ? `<svg viewBox="${g.x} ${g.y} ${g.w} ${g.h}"><image href="${g.u}" x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}"/></svg>` : ''); } return gambar.get(q.id); };
  function segar() { const { l, x, dari } = hitung(); $('#level b').textContent = l; $('#level u').style.width = Math.round(x / dari * 100) + '%'; $('#level').setAttribute('aria-label', `Level ${l}, ${x} dari ${dari} bintang`); $('#bbangun').classList.toggle('baru', baru() > 0); }
  function tambah(n) { const a = hitung().l; st().xp += n; const b = hitung().l; segar(); simpan(); if (b > a) setTimeout(() => naik(b), 1300); }
  function naik(l) { if (!Kota.aktif() || Cerita.sibuk()) { naik.tunda = l; return; } naik.tunda = 0; const q = KATALOG.filter(a => a.lv === l)[0], e = $('#naik'); e.querySelector('h2').textContent = 'Naik ke Level ' + l + '!'; e.querySelector('.ikon').innerHTML = q ? foto(q) : ''; e.querySelector('p').textContent = q ? `${q.nama} terbuka. Harganya ${q.hg} koin.` : 'Kamu hebat sekali!'; e.classList.add('on'); Suara.main('hore'); Kota.rayakan(); }
  $('#naik button').onclick = () => { $('#naik').classList.remove('on'); Suara.main('klik'); };
  /* ---------- Kavling dan bangunan di peta ---------- */
  function kav() { return Kota.W.kavling || []; }
  function pasang() {
    segar(); $('#bbangun').hidden = !kav().length || !!window.KOTA_TAMU; if (!kav().length) { sc = null; return; } if (sc === Kota.adegan() && grup.kunci === JSON.stringify(kota())) return; grup.forEach(g => g && g.parent && g.parent.remove(g)); sc = Kota.adegan(); grup = []; grup.kunci = JSON.stringify(kota()); roda = null;
    kav().forEach((q, i) => { const b = daftar(kota()[i]), g = b ? TIGA.model('bg-' + b.id, b.model) : TIGA.model('bg-kosong', kosong); g.position.set(q.x, q.h, q.gz); g.scale.setScalar(b ? 1.12 : 1); if (b && b.id === 'malam') { roda = bianglala(); roda.position.set(0, 190, -60); g.add(roda); } sc.add(g); grup.push(g); }); Kota.W.isiKavling(kav().map((_, i) => daftar(kota()[i]) || null));
  }
  const kosong = () => { k(-172, -5, 344, 8, 216, '#e3bd8a', 0, { r: 8 }); k(-160, -7, 320, 6, 192, '#efd0a0', 0, { r: 6 }); [[-172, -108], [160, -108], [-172, 96], [160, 96]].forEach(([x, z]) => k(x, -44, 12, 44, 12, '#ffffff', z + 6, { r: 4 })); [-46, 36].forEach(x => k(x, -86, 10, 86, 10, '#a86a3c', 0, { r: 3 })); k(-66, -132, 132, 62, 14, '#58b4f2', 6, { r: 9 }); k(-9, -122, 18, 42, 6, '#ffffff', 14, { r: 3 }); k(-21, -110, 42, 18, 6, '#ffffff', 14, { r: 3 }); };
  function bianglala() { const g = new T.Group(), r = TIGA.model('bg-roda', () => { for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; k(Math.cos(a) * 104 - 18, Math.sin(a) * 104 - 6, 36, 12, 16, i % 2 ? '#ffffff' : '#ff7fae', 0, { r: 4, rz: a * 57.3 + 90, e: .5 }); } for (let i = 0; i < 4; i++) k(-104, -4, 208, 8, 8, '#ffe28a', 0, { r: 2, rz: i * 45 }); k(-14, -14, 28, 28, 30, '#ffcf3d', 0, { r: 10 }); }); g.add(r); g.r = r; g.k = Array.from({ length: 8 }, (_, i) => { const q = TIGA.model('bg-kabin' + i % 4, () => { k(-17, 0, 34, 28, 30, ['#ff6f7d', '#58b4f2', '#ffcf3d', '#6fd6a4'][i % 4], 0, { r: 8 }); k(-19, -12, 38, 10, 34, '#ffffff', 0, { r: 5 }); }); g.add(q); return q; }); return g; }
  function gerak(t, dt, P) {
    if (naik.tunda && !Cerita.sibuk()) naik(naik.tunda); if (roda) { const a = t / 3800; roda.r.rotation.z = a; roda.k.forEach((q, i) => { const b = a + i * Math.PI / 4; q.position.set(Math.cos(b) * 104, Math.sin(b) * 104, 12); }); }
    if (tumbuh) { tumbuh.u += dt / .9; const u = Math.min(1, tumbuh.u), s = 1.12 * (1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2)); tumbuh.g.scale.set(1.12, Math.max(.01, s), 1.12); if (u >= 1) tumbuh = null; }
    if (pilihan) tanda.forEach((g, i) => { g.position.y = 60 + Math.sin(t / 220 + i) * 14; g.rotation.y = ARAH; });
  }
  /* ---------- Memilih kavling ---------- */
  function pilih(q) {
    tutup(); if (kavTanda !== null && !kota()[kavTanda]) return dirikan(q, kavTanda); pilihan = q; document.body.classList.add('memasang'); $('#pasangkan b').textContent = di(q.id) < 0 ? `Ketuk tanah kosong untuk ${q.nama}` : `Pindahkan ${q.nama} ke tanah mana?`; Kota.semua(1); buangTanda();
    kav().forEach((a, i) => { if (kota()[i]) return; const g = TIGA.model('bg-panah', () => { k(-62, -170, 124, 116, 60, '#ff6f9f', 0, { r: 28, e: .4 }); k(-30, -62, 60, 34, 40, '#ff6f9f', 0, { r: 13, e: .4 }); k(-13, -34, 26, 24, 26, '#ff6f9f', 0, { r: 9, e: .4 }); k(-11, -150, 22, 76, 10, '#ffffff', 30, { r: 5 }); k(-38, -123, 76, 22, 10, '#ffffff', 30, { r: 5 }); }); g.position.set(a.x, 60, a.gz); g.scale.setScalar(1.5); sc.add(g); tanda.push(g); });
  }
  const buangTanda = () => { tanda.forEach(g => g.parent && g.parent.remove(g)); tanda = []; };
  function batal() { pilihan = null; kavTanda = null; buangTanda(); document.body.classList.remove('memasang'); }
  $('#pasangkan button').onclick = () => { batal(); Kota.semua(0); Suara.main('tutup'); };
  function dirikan(q, i) {
    if (window.KOTA_TAMU) return batal();    const asal = di(q.id), pindah = asal >= 0; if (!pindah && Koin.isi() < q.hg) { batal(); return Koin.kabar(`Harganya ${q.hg} koin. Bantu warga dulu, yuk!`); }
    if (pindah) delete S.kota[asal]; else Koin.ubah(-q.hg); st().kota[i] = q.id; batal(); pasang(); Mancing.pasang(); tumbuh = { g: grup[i], u: 0 }; const a = kav()[i]; Kota.lihat({ x: a.x, z: a.gz }); Kota.rayakan({ x: a.x, z: a.gz, h: a.h }); Suara.main('hore'); Kota.keluarkan(a); Koin.kabar(pindah ? `${q.nama} sudah pindah!` : `${q.nama} jadi! Kotamu makin ramai.`); if (!pindah) tambah(15); simpan();
  }
  // ketukan saat memilih tanah; true = sudah diurus
  function ketuk(x, y) { if (!pilihan) return false; let i = -1, jd = 90; kav().forEach((a, n) => { if (kota()[n]) return; for (const h of [0, 130]) { const [p, q] = Kota.layar(new T.Vector3(a.x, a.h + h, a.gz)), d = Math.hypot(p - x, q - y); if (d < jd) { jd = d; i = n; } } }); if (i >= 0) dirikan(pilihan, i); else Suara.main('puk'); return true; }
  /* ---------- Panel ---------- */
  const tutup = () => el.classList.remove('on');
  function buka(i = null) {
    kavTanda = i; const { l } = hitung(), d = el.querySelector('.dagang'); d.innerHTML = ''; el.querySelector('h2').textContent = 'Bangun Kotamu'; el.classList.remove('toko');
    [...KATALOG].sort((a, b) => (di(a.id) >= 0) - (di(b.id) >= 0) || a.lv - b.lv).forEach(q => { const ada = di(q.id) >= 0, b = document.createElement('button'); b.className = bisa(q) ? (ada ? 'ada' : '') : 'kunci'; b.disabled = !bisa(q); b.innerHTML = `<i>${foto(q)}</i><b></b><u></u>`; b.querySelector('b').textContent = q.nama; const u = b.querySelector('u'); if (!bisa(q)) u.textContent = 'Level ' + q.lv; else if (ada) u.textContent = 'Pindahkan'; else u.innerHTML = IKON_KOIN + q.hg; if (bisa(q) && !ada && Koin.isi() < q.hg) b.classList.add('kurang'); b.onclick = () => { if (!ada && Koin.isi() < q.hg) { Suara.main('puk'); tutup(); return Koin.kabar(`Harganya ${q.hg} koin. Bantu warga dulu, yuk!`); } Suara.main('klik'); pilih(q); }; d.append(b); });
    el.classList.add('on'); d.scrollTop = 0; Suara.main('buka'); return l;
  }
  function belanja(q) {
    const d = el.querySelector('.dagang'); d.innerHTML = ''; el.querySelector('h2').textContent = q.nama; el.classList.add('toko');
    q.jual.forEach(a => { const [j, p] = [].concat(a), hg = hargaBenda({ j }), b = document.createElement('button'); b.innerHTML = `<i>${svgBenda(j, p)}</i><u>${IKON_KOIN}${hg}</u>`; b.setAttribute('aria-label', `${j}, ${hg} koin`); b.classList.toggle('kurang', Koin.isi() < hg); b.onclick = () => { if (Koin.isi() < hg) { Suara.main('puk'); return Koin.kabar(`Koinmu kurang. Harganya ${hg} koin.`); } if (S.tas.length >= 24) { Suara.main('puk'); return Koin.kabar('Tasmu penuh. Kosongkan dulu, ya!'); } S.tas.push({ id: idBaru(), j, p }); UI.tas(); Koin.ubah(-hg); Koin.kabar('Masuk ke tasmu!'); d.querySelectorAll('button').forEach((e, i) => e.classList.toggle('kurang', Koin.isi() < hargaBenda({ j: [].concat(q.jual[i])[0] }))); }; d.append(b); });
    el.classList.add('on'); Suara.main('kring');
  }
  // tombol aksi di depan kavling
  function aksi(P) {
    const i = kav().findIndex(a => Math.hypot(a.tx - P.x, a.tz - P.z) < 125); if (i < 0) return null; const q = daftar(kota()[i]); if (!q && window.KOTA_TAMU) return null; if (!q) return { teks: 'Bangun di sini', jalan: () => buka(i) };
    if (q.jual) return { teks: 'Belanja di ' + q.nama, jalan: () => belanja(q) }; return { teks: q.main, jalan() { if (main && performance.now() - main < 1500) return; main = performance.now(); Suara.main(q.bunyi); setTimeout(() => Suara.main('senang'), 500); Kota.rayakan(); tumbuh = { g: grup[i], u: .45 }; Koin.kabar({ basket: 'Masuk! Dua angka!', buku: 'Ceritanya seru sekali!', renang: 'Byuur! Segarnya!', damkar: 'Niu niu niu! Siap menolong!', sekolah: 'Teng teng! Waktunya belajar!', bioskop: 'Filmnya lucu sekali!', akuarium: 'Wah, pausnya menyapamu!', jam: 'Ding dong! Ding dong!', roket: 'Tiga, dua, satu... Meluncur!' }[q.id]); } };
  }
  $('#bbangun').onclick = () => buka(); $('#bgtutup').onclick = () => { tutup(); kavTanda = null; Suara.main('tutup'); };
  return { st, hitung, tambah, segar, pasang, gerak, aksi, ketuk, buka, batal, tutup, dirikan, daftar, di, foto, sibuk: () => el.classList.contains('on') || $('#naik').classList.contains('on'), memasang: () => !!pilihan, perlu };
})();
