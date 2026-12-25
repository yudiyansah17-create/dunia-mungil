const Kurir = (() => {
  const el = $("#paket");
  let tugas = null;
  const sisa = () => Math.max(0, Math.ceil((tugas.batas - performance.now()) / 1e3)), tujuan = () => tugas && wargaDari(tugas.w);
  function ambil() {
    const l = Level.hitung().l, P = Kota.aku(), jauh = (w2) => {
      const g = Kota.npc(w2.wg).g.position;
      return Math.hypot(g.x - P.x, g.z - P.z);
    };
    const a = WARGA.filter((w2) => {
      var _a;
      return !["arif", "mamat", ambil.lama].includes(w2.wg) && Kota.npc(w2.wg) && !Cerita.sasaranWarga(w2.wg) && ((_a = Cerita.langkah()) == null ? void 0 : _a.ikut) !== w2.wg && jauh(w2) > 650;
    });
    if (!a.length) return;
    const w = pilih(a);
    ambil.lama = w.wg;
    tugas = { w: w.wg, s: S, samar: l >= 3, batas: performance.now() + (18 + jauh(w) / 560 * (l < 3 ? 2.2 : l < 20 ? 3.2 : l < 35 ? 2.6 : 2.1)) * 1e3, upah: Math.min(80, 18 + l * 2) };
    gambar();
    Suara.main("ambil");
    Koin.kabar(tugas.samar ? `Paket ini untuk warga yang cirinya: ${w.suka}. Siapa, ya?` : `Antar paket ini ke ${w.nama}, ya!`);
  }
  function gambar() {
    const w = tujuan();
    el.querySelector("i").innerHTML = tugas.samar ? svgBenda("kado") : svgMuka(rupaWarga(w));
    el.querySelector("b").textContent = tugas.samar ? "Cari: " + w.suka : w.nama;
  }
  function selesai() {
    tugas = null;
    el.hidden = true;
  }
  function beri(n) {
    if (n.wg !== tugas.w) {
      tugas.batas -= 8e3;
      Suara.main("puk");
      return Koin.kabar(`${n.o.nama}: Itu bukan paketku. Coba cari lagi!`);
    }
    const cepat = sisa() > 0, u = tugas.upah + (cepat ? 20 : 0);
    selesai();
    n.senang = performance.now();
    Koin.ubah(u);
    Suara.main("hore");
    Kota.rayakan();
    Koin.kabar(cepat ? `Paket sampai, cepat sekali! Kamu dapat ${u} koin.` : `Paket sampai! Kamu dapat ${u} koin.`);
    Level.tambah((cepat ? 25 : 15) + Level.hitung().l);
    Level.catat("kirim");
  }
  function aksi(P) {
    const dekat = (n, r) => n && Math.hypot(n.g.position.x - P.x, n.g.position.z - P.z) < r;
    if (!tugas) {
      const n = Kota.npc("arif");
      if (!dekat(n, 150)) return null;
      return { teks: "Antar paket", jalan() {
        if (Cerita.st().kenal.includes("arif")) return ambil();
        Kota.hadap({ x: n.g.position.x, z: n.g.position.z, n });
        Cerita.bicara([["arif", "Halo! Aku Pak Arif, tukang pos."], ["arif", "Paketku banyak sekali. Mau membantu mengantar?"], ["arif", "Kalau cepat, ada bonus koin!"]], ambil);
      } };
    }
    let k = null, jd = 150;
    Kota.keadaan().warga.forEach((n) => {
      const d = Math.hypot(n.g.position.x - P.x, n.g.position.z - P.z);
      if (d < jd && !["mamat", "arif"].includes(n.wg)) {
        jd = d;
        k = n;
      }
    });
    return k ? { teks: "Beri paket ke " + k.o.nama, jalan: () => beri(k) } : null;
  }
  function gerak() {
    if (tugas && tugas.s !== S) selesai();
    const v = !!tugas && !Cerita.sibuk();
    if (el.hidden === v) el.hidden = !v;
    if (!v) return;
    const n = sisa(), t = n ? n + " dtk" : "Bonus habis";
    const u = el.querySelector("u");
    if (u.textContent !== t) u.textContent = t;
  }
  el.onclick = () => {
    Suara.main("klik");
    UI.tanya("Kembalikan paket ini ke Pak Arif?", selesai);
  };
  return { aksi, gerak, ambil, selesai, tugas: () => tugas };
})();
