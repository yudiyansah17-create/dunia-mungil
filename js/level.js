const Level = (() => {
  const T = window.THREE, { k } = Balok, el = $("#bangun"), MAKS = 50, perlu = (l) => l <= 15 ? 50 + l * 35 : 575 + (l - 15) * 15, daftar = (id) => KATALOG.find((q) => q.id === id), gambar = /* @__PURE__ */ new Map();
  let sc = null, grup = [], pilihan = null, tanda = [], roda = null, tumbuh = null, main = null, kavTanda = null;
  const st = () => {
    var _a, _b, _c;
    (_a = S.xp) != null ? _a : S.xp = 0;
    (_b = S.kota) != null ? _b : S.kota = {};
    (_c = S.cat) != null ? _c : S.cat = {};
    if (S.lv === void 0) {
      let l = 1, x = S.xp;
      while (x >= 25 + l * 15) {
        x -= 25 + l * 15;
        l++;
      }
      S.lv = Math.min(MAKS, l);
      S.bt = x;
      S.dasar = { ...S.cat };
    }
    return S;
  };
  const JENIS = {
    warga: (n) => `Bantu ${n} warga`,
    ikan: (n) => `Tangkap ${n} ikan`,
    es: (n) => `Layani ${n} pembeli es krim`,
    kirim: (n) => `Antar ${n} paket Pak Arif`,
    beli: (n) => `Beli ${n} barang`,
    punya: (n) => `Punya ${n} bangunan`,
    kenal: (n) => `Kenalan dengan ${n} warga`,
    jenis: (n) => `Tangkap ${n} jenis ikan`,
    bab: (n) => `Tamatkan ${n} bab cerita`
  }, TETAP = { punya: () => Object.keys(S.kota).length, kenal: () => ((S.cerita || {}).kenal || []).length, jenis: () => Object.keys(S.tangkap || {}).length, bab: () => ((S.cerita || {}).tamat || []).length };
  const TANTANGAN = [["warga", 2], ["ikan", 3], ["punya", 2], ["es", 4], ["kenal", 12], ["kirim", 2], ["jenis", 4], ["bab", 1], ["punya", 6], ["es", 8], ["kirim", 4], ["kenal", 20], ["bab", 3], ["ikan", 12], ["punya", 12]], KHUSUS = { 18: ["kenal", 24], 20: ["bab", 6], 25: ["jenis", 7], 30: ["punya", 16] };
  const ULANG = [["warga", 4, 1], ["kirim", 3, 1], ["es", 8, 2], ["ikan", 8, 2], ["beli", 5, 1]], ulang = (l, geser) => {
    const [k2, n, tambah2] = ULANG[(l + geser) % 5];
    return [k2, n + Math.floor((l - 16) / 5) * tambah2];
  };
  const daftarT = (l) => l >= MAKS ? [] : l <= 15 ? [TANTANGAN[l - 1]] : l < 20 ? [KHUSUS[l] || ulang(l, 0)] : [KHUSUS[l] || ulang(l, 0), ulang(l, 2)];
  const GELAR = [[50, "Legenda Bloka"], [40, "Wali Kota Cilik"], [30, "Pahlawan Kota"], [20, "Sahabat Warga"], [10, "Penjelajah Kota"], [1, "Warga Baru"]], gelar = (l) => GELAR.find((q) => l >= q[0])[1];
  const buatTugas = (k2, n, dasar) => {
    const ada = Math.min(n, Math.max(0, TETAP[k2] ? TETAP[k2]() : (S.cat[k2] || 0) - (dasar[k2] || 0)));
    return { k: k2, n, teks: JENIS[k2](n), ada, ok: ada >= n };
  };
  const tantangan = () => daftarT(st().lv).map(([k2, n]) => buatTugas(k2, n, S.dasar || {})), kurang = () => tantangan().filter((q) => !q.ok).map((q) => q.teks).join(" dan ");
  const HARIAN = [["warga", 3], ["ikan", 4], ["es", 5], ["kirim", 2], ["beli", 3]];
  function harian() {
    st();
    const d = /* @__PURE__ */ new Date(), t = [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-");
    if (!S.harian || S.harian.t !== t) {
      const n = d.getDate() + d.getMonth() * 31;
      S.harian = { t, i: [0, 1, 2].map((q) => (n + q * 2) % 5), dasar: { ...S.cat }, sudah: [] };
    }
    return S.harian.i.map((i) => ({ ...buatTugas(...HARIAN[i], S.harian.dasar), i }));
  }
  function catat(k2, n = 1) {
    harian();
    S.cat[k2] = (S.cat[k2] || 0) + n;
    harian().forEach((q) => {
      if (!q.ok || S.harian.sudah.includes(q.i)) return;
      S.harian.sudah.push(q.i);
      setTimeout(() => {
        Koin.ubah(40);
        Koin.kabar(`Misi harian selesai: ${q.teks}. Kamu dapat 40 koin!`);
        Suara.main("hore");
      }, 1900);
    });
    periksa();
    simpan();
  }
  function periksa() {
    let naikKe = 0, hadiah = 0;
    while (st().lv < MAKS && S.bt >= perlu(S.lv) && !kurang()) {
      S.bt -= perlu(S.lv);
      S.lv++;
      S.dasar = { ...S.cat };
      naikKe = S.lv;
      hadiah += 20 + S.lv * 2;
    }
    segar();
    if (naikKe) {
      S.koin = Koin.isi() + hadiah;
      Koin.gambar();
      setTimeout(() => naik(naikKe, hadiah), 1300);
    } else if (S.lv < MAKS && S.bt >= perlu(S.lv) && S.ingat !== S.lv) {
      S.ingat = S.lv;
      setTimeout(() => kurang() && Koin.kabar("Bintangmu penuh! Untuk naik level: " + kurang() + "."), 2700);
    }
  }
  const kota = () => window.KOTA_TAMU || st().kota;
  function hitung() {
    const l = st().lv, dari = perlu(l);
    return { l, x: l >= MAKS ? dari : Math.min(S.bt, dari), dari };
  }
  const di = (id) => {
    const e = Object.entries(kota()).find(([, v]) => v === id);
    return e ? +e[0] : -1;
  }, bisa = (q) => q.lv <= hitung().l, baru = () => KATALOG.filter((q) => bisa(q) && di(q.id) < 0 && Koin.isi() >= q.hg).length;
  const foto = (q) => {
    if (!gambar.has(q.id)) {
      const g = Balok.potret(q.model, 0.9);
      gambar.set(q.id, g ? `<svg viewBox="${g.x} ${g.y} ${g.w} ${g.h}"><image href="${g.u}" x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}"/></svg>` : "");
    }
    return gambar.get(q.id);
  };
  function segar() {
    const { l, x, dari } = hitung();
    $("#level b").textContent = l;
    $("#level u").style.width = Math.round(x / dari * 100) + "%";
    $("#level").setAttribute("aria-label", `Level ${l}, ${x} dari ${dari} bintang. ${l < MAKS ? "Tantangan: " + tantangan().map((q) => q.teks).join(" dan ") : "Level tertinggi"}`);
    $("#level").classList.toggle("penuh", l < MAKS && x >= dari);
    $("#bbangun").classList.toggle("baru", baru() > 0);
  }
  function tambah(n) {
    st().xp += n;
    S.bt += n;
    periksa();
    simpan();
  }
  function naik(l, hadiah = 0) {
    if (!Kota.aktif() || Cerita.sibuk()) {
      naik.tunda = l;
      naik.hadiah = hadiah;
      return;
    }
    naik.tunda = 0;
    const q = KATALOG.filter((a) => a.lv === l)[0], e = $("#naik");
    e.querySelector("h2").textContent = "Naik ke Level " + l + "!";
    e.querySelector(".ikon").innerHTML = q ? foto(q) : ($("#level svg") || { outerHTML: "" }).outerHTML;
    e.querySelector("p").textContent = q ? `${q.nama} terbuka. Harganya ${q.hg} koin.` + (hadiah ? ` Hadiah ${hadiah} koin!` : "") : (l % 10 ? "Kamu hebat sekali!" : `Gelar barumu: ${gelar(l)}!`) + (hadiah ? ` Hadiah ${hadiah} koin!` : "");
    {
      const c = document.createElement("small");
      c.textContent = l < MAKS ? "Tantangan berikutnya: " + tantangan().map((q2) => q2.teks).join(" dan ") : "Semua level sudah tamat. Luar biasa!";
      e.querySelector("p").append(c);
    }
    e.classList.add("on");
    Suara.main("hore");
    Kota.rayakan();
  }
  $("#naik button").onclick = () => {
    $("#naik").classList.remove("on");
    Suara.main("klik");
  };
  function kav() {
    return Kota.W.kavling || [];
  }
  function pasang() {
    segar();
    $("#bbangun").hidden = !kav().length || !!window.KOTA_TAMU;
    if (!kav().length) {
      sc = null;
      return;
    }
    if (sc === Kota.adegan() && grup.kunci === JSON.stringify(kota())) return;
    grup.forEach((g) => g && g.parent && g.parent.remove(g));
    sc = Kota.adegan();
    grup = [];
    grup.kunci = JSON.stringify(kota());
    roda = null;
    kav().forEach((q, i) => {
      const b = daftar(kota()[i]), g = b ? TIGA.model("bg-" + b.id, b.model) : TIGA.model("bg-kosong", kosong);
      g.position.set(q.x, q.h, q.gz);
      g.scale.setScalar(b ? 1.12 : 1);
      if (b && b.id === "malam") {
        roda = bianglala();
        roda.position.set(0, 190, -60);
        g.add(roda);
      }
      sc.add(g);
      grup.push(g);
    });
    Kota.W.isiKavling(kav().map((_, i) => daftar(kota()[i]) || null));
  }
  const kosong = () => {
    k(-172, -5, 344, 8, 216, "#e3bd8a", 0, { r: 8 });
    k(-160, -7, 320, 6, 192, "#efd0a0", 0, { r: 6 });
    [[-172, -108], [160, -108], [-172, 96], [160, 96]].forEach(([x, z]) => k(x, -44, 12, 44, 12, "#ffffff", z + 6, { r: 4 }));
    [-46, 36].forEach((x) => k(x, -86, 10, 86, 10, "#a86a3c", 0, { r: 3 }));
    k(-66, -132, 132, 62, 14, "#58b4f2", 6, { r: 9 });
    k(-9, -122, 18, 42, 6, "#ffffff", 14, { r: 3 });
    k(-21, -110, 42, 18, 6, "#ffffff", 14, { r: 3 });
  };
  function bianglala() {
    const g = new T.Group(), r = TIGA.model("bg-roda", () => {
      for (let i = 0; i < 20; i++) {
        const a = i / 20 * 6.283;
        k(Math.cos(a) * 104 - 18, Math.sin(a) * 104 - 6, 36, 12, 16, i % 2 ? "#ffffff" : "#ff7fae", 0, { r: 4, rz: a * 57.3 + 90, e: 0.5 });
      }
      for (let i = 0; i < 4; i++) k(-104, -4, 208, 8, 8, "#ffe28a", 0, { r: 2, rz: i * 45 });
      k(-14, -14, 28, 28, 30, "#ffcf3d", 0, { r: 10 });
    });
    g.add(r);
    g.r = r;
    g.k = Array.from({ length: 8 }, (_, i) => {
      const q = TIGA.model("bg-kabin" + i % 4, () => {
        k(-17, 0, 34, 28, 30, ["#ff6f7d", "#58b4f2", "#ffcf3d", "#6fd6a4"][i % 4], 0, { r: 8 });
        k(-19, -12, 38, 10, 34, "#ffffff", 0, { r: 5 });
      });
      g.add(q);
      return q;
    });
    return g;
  }
  function gerak(t, dt, P) {
    if (naik.tunda && !Cerita.sibuk()) naik(naik.tunda, naik.hadiah);
    if (roda) {
      const a = t / 3800;
      roda.r.rotation.z = a;
      roda.k.forEach((q, i) => {
        const b = a + i * Math.PI / 4;
        q.position.set(Math.cos(b) * 104, Math.sin(b) * 104, 12);
      });
    }
    if (tumbuh) {
      tumbuh.u += dt / 0.9;
      const u = Math.min(1, tumbuh.u), s = 1.12 * (1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2));
      tumbuh.g.scale.set(1.12, Math.max(0.01, s), 1.12);
      if (u >= 1) tumbuh = null;
    }
    if (pilihan) tanda.forEach((g, i) => {
      g.position.y = 60 + Math.sin(t / 220 + i) * 14;
      g.rotation.y = ARAH;
    });
  }
  function pilih(q) {
    tutup();
    if (kavTanda !== null && !kota()[kavTanda]) return dirikan(q, kavTanda);
    pilihan = q;
    document.body.classList.add("memasang");
    $("#pasangkan b").textContent = di(q.id) < 0 ? `Ketuk tanah kosong untuk ${q.nama}` : `Pindahkan ${q.nama} ke tanah mana?`;
    Kota.semua(1);
    buangTanda();
    kav().forEach((a, i) => {
      if (kota()[i]) return;
      const g = TIGA.model("bg-panah", () => {
        k(-62, -170, 124, 116, 60, "#ff6f9f", 0, { r: 28, e: 0.4 });
        k(-30, -62, 60, 34, 40, "#ff6f9f", 0, { r: 13, e: 0.4 });
        k(-13, -34, 26, 24, 26, "#ff6f9f", 0, { r: 9, e: 0.4 });
        k(-11, -150, 22, 76, 10, "#ffffff", 30, { r: 5 });
        k(-38, -123, 76, 22, 10, "#ffffff", 30, { r: 5 });
      });
      g.position.set(a.x, 60, a.gz);
      g.scale.setScalar(1.5);
      sc.add(g);
      tanda.push(g);
    });
  }
  const buangTanda = () => {
    tanda.forEach((g) => g.parent && g.parent.remove(g));
    tanda = [];
  };
  function batal() {
    pilihan = null;
    kavTanda = null;
    buangTanda();
    document.body.classList.remove("memasang");
  }
  $("#pasangkan button").onclick = () => {
    batal();
    Kota.semua(0);
    Suara.main("tutup");
  };
  function dirikan(q, i) {
    if (window.KOTA_TAMU) return batal();
    const asal = di(q.id), pindah = asal >= 0;
    if (!pindah && Koin.isi() < q.hg) {
      batal();
      return Koin.kabar(`Harganya ${q.hg} koin. Bantu warga dulu, yuk!`);
    }
    if (pindah) delete S.kota[asal];
    else Koin.ubah(-q.hg);
    st().kota[i] = q.id;
    batal();
    pasang();
    Mancing.pasang();
    tumbuh = { g: grup[i], u: 0 };
    const a = kav()[i];
    Kota.lihat({ x: a.x, z: a.gz });
    Kota.rayakan({ x: a.x, z: a.gz, h: a.h });
    Suara.main("hore");
    Kota.keluarkan(a);
    Koin.kabar(pindah ? `${q.nama} sudah pindah!` : `${q.nama} jadi! Kotamu makin ramai.`);
    if (!pindah) tambah(15);
    simpan();
  }
  function ketuk(x, y) {
    if (!pilihan) return false;
    let i = -1, jd = 90;
    kav().forEach((a, n) => {
      if (kota()[n]) return;
      for (const h of [0, 130]) {
        const [p, q] = Kota.layar(new T.Vector3(a.x, a.h + h, a.gz)), d = Math.hypot(p - x, q - y);
        if (d < jd) {
          jd = d;
          i = n;
        }
      }
    });
    if (i >= 0) dirikan(pilihan, i);
    else Suara.main("puk");
    return true;
  }
  const tutup = () => el.classList.remove("on");
  function buka(i = null) {
    kavTanda = i;
    const { l } = hitung(), d = el.querySelector(".dagang");
    d.innerHTML = "";
    el.querySelector("h2").textContent = "Bangun Kotamu";
    el.classList.remove("toko");
    [...KATALOG].sort((a, b) => (di(a.id) >= 0) - (di(b.id) >= 0) || a.lv - b.lv).forEach((q) => {
      const ada = di(q.id) >= 0, b = document.createElement("button");
      b.className = bisa(q) ? ada ? "ada" : "" : "kunci";
      b.disabled = !bisa(q);
      b.innerHTML = `<i>${foto(q)}</i><b></b><u></u>`;
      b.querySelector("b").textContent = q.nama;
      const u = b.querySelector("u");
      if (!bisa(q)) u.textContent = "Level " + q.lv;
      else if (ada) u.textContent = "Pindahkan";
      else u.innerHTML = IKON_KOIN + q.hg;
      if (bisa(q) && !ada && Koin.isi() < q.hg) b.classList.add("kurang");
      b.onclick = () => {
        if (!ada && Koin.isi() < q.hg) {
          Suara.main("puk");
          tutup();
          return Koin.kabar(`Harganya ${q.hg} koin. Bantu warga dulu, yuk!`);
        }
        Suara.main("klik");
        pilih(q);
      };
      d.append(b);
    });
    el.classList.add("on");
    d.scrollTop = 0;
    Suara.main("buka");
    return l;
  }
  function belanja(q) {
    const d = el.querySelector(".dagang");
    d.innerHTML = "";
    el.querySelector("h2").textContent = q.nama;
    el.classList.add("toko");
    q.jual.forEach((a) => {
      const [j, p] = [].concat(a), hg = hargaBenda({ j }), b = document.createElement("button");
      b.innerHTML = `<i>${svgBenda(j, p)}</i><u>${IKON_KOIN}${hg}</u>`;
      b.setAttribute("aria-label", `${j}, ${hg} koin`);
      b.classList.toggle("kurang", Koin.isi() < hg);
      b.onclick = () => {
        if (Koin.isi() < hg) {
          Suara.main("puk");
          return Koin.kabar(`Koinmu kurang. Harganya ${hg} koin.`);
        }
        if (S.tas.length >= 24) {
          Suara.main("puk");
          return Koin.kabar("Tasmu penuh. Kosongkan dulu, ya!");
        }
        S.tas.push({ id: idBaru(), j, p });
        UI.tas();
        Koin.ubah(-hg);
        Koin.kabar("Masuk ke tasmu!");
        catat("beli");
        d.querySelectorAll("button").forEach((e, i) => e.classList.toggle("kurang", Koin.isi() < hargaBenda({ j: [].concat(q.jual[i])[0] })));
      };
      d.append(b);
    });
    el.classList.add("on");
    Suara.main("kring");
  }
  function aksi(P) {
    const i = kav().findIndex((a) => Math.hypot(a.tx - P.x, a.tz - P.z) < 125);
    if (i < 0) return null;
    const q = daftar(kota()[i]);
    if (!q && window.KOTA_TAMU) return null;
    if (!q) return { teks: "Bangun di sini", jalan: () => buka(i) };
    if (q.jual) return { teks: "Belanja di " + q.nama, jalan: () => belanja(q) };
    return { teks: q.main, jalan() {
      if (main && performance.now() - main < 1500) return;
      main = performance.now();
      Suara.main(q.bunyi);
      setTimeout(() => Suara.main("senang"), 500);
      Kota.rayakan();
      tumbuh = { g: grup[i], u: 0.45 };
      Koin.kabar({ basket: "Masuk! Dua angka!", buku: "Ceritanya seru sekali!", renang: "Byuur! Segarnya!", damkar: "Niu niu niu! Siap menolong!", sekolah: "Teng teng! Waktunya belajar!", bioskop: "Filmnya lucu sekali!", akuarium: "Wah, pausnya menyapamu!", jam: "Ding dong! Ding dong!", roket: "Tiga, dua, satu... Meluncur!" }[q.id]);
    } };
  }
  $("#bbangun").onclick = () => buka();
  $("#bgtutup").onclick = () => {
    tutup();
    kavTanda = null;
    Suara.main("tutup");
  };
  $("#level").onclick = () => {
    if (!Cerita.sibuk()) Cerita.buku();
  };
  return { st, hitung, tambah, catat, tantangan, daftarT, gelar, MAKS, harian, segar, pasang, gerak, aksi, ketuk, buka, batal, tutup, dirikan, daftar, di, foto, sibuk: () => el.classList.contains("on") || $("#naik").classList.contains("on"), memasang: () => !!pilihan, perlu };
})();
