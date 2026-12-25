const Mancing = (() => {
  const T = window.THREE, { k } = Balok, el = $("#mancing"), b1 = $("#mlempar"), kartu = $("#dapat");
  let aktif = false, tahap = "", tunda = 0, alat = null, tMulai = 0, hasil = null, lapak = null;
  const W = () => Kota.W.mancing, dagang = (q) => TANGKAPAN.find((a) => a.j === q.j), penuh = () => S.tas.length >= 24;
  const teks = (t) => {
    el.querySelector("p").textContent = t;
  }, tombol = (t, k2 = "") => {
    b1.textContent = t;
    b1.className = k2;
    b1.disabled = !t;
  };
  function siapkanAlat() {
    if (alat && alat.sc === Kota.adegan()) return;
    if (alat) alat.g.forEach((q) => q.parent && q.parent.remove(q));
    const sc = Kota.adegan();
    const joran = TIGA.model("mc-joran", () => {
      for (let i = 0; i < 7; i++) k(-5 + i * 0.5, -(i + 1) * 30, 10 - i, 32, 10 - i, i < 2 ? "#a86a3c" : i % 2 ? "#ffcf3d" : "#ff8f4a", 0, { r: 2 });
      k(-9, -46, 18, 14, 18, "#58b4f2", 8, { r: 5 });
    }), apung = TIGA.model("mc-apung", () => {
      k(-13, -20, 26, 20, 26, "#ffffff", 0, { r: 9 });
      k(-13, -38, 26, 22, 26, "#ff4f5f", 0, { r: 9 });
      k(-3, -54, 6, 18, 6, "#ffcf3d", 0, { r: 2 });
    }), seru = TIGA.model("mc-seru", () => {
      k(-10, -80, 20, 46, 20, "#ff4f5f", 0, { r: 7, e: 0.5 });
      k(-10, -26, 20, 20, 20, "#ff4f5f", 0, { r: 7, e: 0.5 });
    }), riak = new T.Mesh(new T.RingGeometry(26, 33, 28), new T.MeshBasicMaterial({ color: "#ffffff", transparent: true, depthWrite: false })), tali = new T.Line(new T.BufferGeometry().setAttribute("position", new T.BufferAttribute(new Float32Array(36), 3)), new T.LineBasicMaterial({ color: "#ffffff" }));
    riak.rotation.x = -Math.PI / 2;
    tali.frustumCulled = false;
    alat = { sc, joran, apung, seru, riak, tali, g: [joran, apung, seru, riak, tali] };
    sc.add(...alat.g);
    tampil(false);
  }
  const tampil = (v) => {
    if (alat) alat.g.forEach((q) => {
      q.visible = v;
    });
  };
  function mulai() {
    if (penuh()) return Koin.kabar("Tasmu penuh. Jual ikannya ke Pak Mamat dulu, yuk!");
    const q = W();
    aktif = true;
    hasil = null;
    Kota.pindah(q.x, q.z);
    Kota.hadap({ x: q.ax, z: q.az });
    Kota.bicara("mancing");
    siapkanAlat();
    alat.joran.visible = true;
    document.body.classList.add("memancing");
    kartu.hidden = true;
    siap();
    Suara.main("hai");
  }
  function siap() {
    tahap = "siap";
    clearTimeout(tunda);
    tampil(false);
    alat.joran.visible = true;
    teks("Lempar kailnya ke air!");
    tombol("Lempar");
  }
  function lempar() {
    tahap = "terbang";
    tMulai = performance.now();
    tombol("");
    tampil(true);
    alat.seru.visible = alat.riak.visible = false;
    teks("Wuss!");
    Suara.main("wus");
    tunda = setTimeout(() => {
      Suara.main("busa");
      tunggu();
    }, 620);
  }
  function tunggu(t = "Tunggu pelampungnya bergoyang...") {
    tahap = "tunggu";
    alat.seru.visible = false;
    alat.riak.visible = true;
    teks(t);
    tombol("Tarik");
    tunda = setTimeout(gigit, 1300 + Math.random() * 2600);
  }
  function gigit() {
    tahap = "gigit";
    tMulai = performance.now();
    alat.seru.visible = true;
    teks("Ada yang menggigit!");
    tombol("Tarik!", "ayo");
    Suara.main("kring");
    tunda = setTimeout(() => tunggu("Ikannya masih malu. Tunggu lagi, ya."), Level.hitung().l >= 35 ? 1200 : Math.max(1500, 4300 - Level.hitung().l * 180));
  }
  function tarik() {
    var _a;
    if (tahap === "tunggu") {
      teks("Sabar... tunggu sampai bergoyang.");
      Suara.main("klik");
      return;
    }
    if (tahap !== "gigit") return;
    clearTimeout(tunda);
    tahap = "dapat";
    let r = Math.random() * TANGKAPAN.reduce((a, q) => a + q.banyak, 0);
    hasil = TANGKAPAN.find((q) => (r -= q.banyak) < 0) || TANGKAPAN[0];
    (_a = S.tangkap) != null ? _a : S.tangkap = {};
    const pertama = !S.tangkap[hasil.j];
    S.tangkap[hasil.j] = (S.tangkap[hasil.j] || 0) + 1;
    S.tas.push({ id: idBaru(), j: hasil.j });
    UI.tas();
    Mabar.ikan(hasil.j);
    tampil(false);
    alat.joran.visible = true;
    Suara.main("air");
    setTimeout(() => Suara.main(hasil.nilai > 20 ? "hore" : "senang"), 250);
    if (hasil.nilai > 20) Kota.rayakan();
    teks("");
    tombol("");
    kartu.hidden = false;
    kartu.querySelector("i").innerHTML = svgBenda(hasil.j);
    kartu.querySelector("b").textContent = hasil.nama + "!";
    kartu.querySelector("p").textContent = (pertama ? "Tangkapan baru! " : "") + `Masuk tas. Harga jualnya ${hasil.nilai} koin.`;
    Level.tambah(4 + Math.floor(Level.hitung().l / 4));
    Level.catat("ikan");
  }
  function selesai() {
    if (!aktif) return;
    aktif = false;
    tahap = "";
    clearTimeout(tunda);
    tampil(false);
    kartu.hidden = true;
    document.body.classList.remove("memancing");
    Kota.bicara(null);
    simpan();
  }
  b1.onclick = () => tahap === "siap" ? lempar() : tarik();
  $("#mselesai").onclick = () => {
    selesai();
    Suara.main("tutup");
  };
  $("#mlagi").onclick = () => {
    if (penuh()) {
      selesai();
      return Koin.kabar("Tasmu penuh. Jual ikannya ke Pak Mamat dulu, yuk!");
    }
    kartu.hidden = true;
    siap();
    Suara.main("klik");
  };
  $("#mcukup").onclick = () => {
    selesai();
    Suara.main("tutup");
  };
  function gerak(t) {
    if (!aktif || !alat) return;
    const q = W(), P = Kota.aku(), n = performance.now(), dx = q.ax - q.x, dz = q.az - q.z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, ayun = tahap === "terbang" ? Math.sin(Math.min(1, (n - tMulai) / 420) * Math.PI) * 0.9 : tahap === "gigit" ? -0.25 + Math.sin(t / 45) * 0.06 : 0, m = 0.75 + ayun * 0.5;
    const J = alat.joran, x0 = P.x - uz * -24 + ux * 16, z0 = P.z + ux * -24 + uz * 16, y0 = P.h + 62;
    J.position.set(x0, y0, z0);
    J.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(ux * Math.sin(m), Math.cos(m), uz * Math.sin(m)).normalize());
    const uj = new T.Vector3(x0 + ux * Math.sin(m) * 208, y0 + Math.cos(m) * 208, z0 + uz * Math.sin(m) * 208);
    if (!alat.apung.visible) return;
    const u = tahap === "terbang" ? Math.min(1, (n - tMulai) / 600) : 1, A = alat.apung, by = tahap === "gigit" ? -16 + Math.sin(t / 55) * 11 : Math.sin(t / 420) * 4;
    A.position.set(uj.x + (q.ax - uj.x) * u, uj.y + (q.ah + by - uj.y) * u + Math.sin(u * Math.PI) * 90, uj.z + (q.az - uj.z) * u);
    A.rotation.z = tahap === "gigit" ? Math.sin(t / 70) * 0.4 : 0;
    alat.seru.position.set(q.ax, q.ah + 70 + Math.abs(Math.sin(t / 120)) * 18, q.az);
    alat.seru.rotation.y = ARAH;
    const s = t % 1100 / 1100;
    alat.riak.position.set(q.ax, q.ah + 3, q.az);
    alat.riak.scale.setScalar(0.6 + s * (tahap === "gigit" ? 3 : 1.6));
    alat.riak.material.opacity = (1 - s) * 0.8;
    const p = alat.tali.geometry.attributes.position;
    for (let i = 0; i < 12; i++) {
      const v = i / 11;
      p.setXYZ(i, uj.x + (A.position.x - uj.x) * v, uj.y + (A.position.y + 44 - uj.y) * v - Math.sin(v * Math.PI) * (tahap === "gigit" ? 4 : 34), uj.z + (A.position.z - uj.z) * v);
    }
    p.needsUpdate = true;
  }
  const bentukLapak = () => {
    k(-74, -52, 148, 52, 60, "#7cc4ef", 0, { r: 7 });
    k(-80, -62, 160, 14, 72, "#ffffff", 0, { r: 6 });
    k(-70, -68, 140, 10, 56, "#d8f3ff", 2, { r: 4 });
    [-74, 64].forEach((x) => k(x, -196, 9, 140, 9, "#ffffff", -26, { r: 3 }));
    for (let i = 0; i < 7; i++) k(-84 + i * 24, -212, 24.5, 28, 86, i % 2 ? "#ffffff" : "#2f8fd0", -4, { r: 5 });
    [["ikan", -50], ["ikanmas", -4], ["kepiting", 42]].forEach(([j, x]) => Balok.di(x - 24, -98, 10, 0.46, () => MODEL.M[j]()));
    k(-46, -40, 92, 26, 6, "#ffffff", 31, { r: 6 });
    Balok.di(-19, -39, 35, 0.36, () => MODEL.M.ikan());
  };
  const lapakDi = () => {
    const i = Level.di("pasar"), q = (Kota.W.kavling || [])[i];
    return q ? { x: q.x + 112, z: q.gz + 162, h: q.h, sx: q.x + 112, sz: q.gz + 214 } : Kota.W.lapak();
  };
  function pasang() {
    siapkanAlat();
    if (lapak && lapak.parent) lapak.parent.remove(lapak);
    const q = lapakDi(), n = Kota.npc("mamat");
    lapak = TIGA.model("mc-lapak", bentukLapak);
    lapak.position.set(q.sx, q.h, q.sz);
    Kota.adegan().add(lapak);
    if (n) {
      n.asal = { x: q.x, z: q.z, h: q.h };
      Kota.pindahWarga(n, q);
    }
    if (!Kota.W.papan) {
      Kota.W.papan = 1;
      const w = W(), g = TIGA.model("mc-papan", () => {
        k(-5, -96, 10, 96, 10, "#a86a3c", 0, { r: 3 });
        k(-46, -150, 92, 62, 13, "#2f8fd0", 0, { r: 9 });
        Balok.di(-30, -139, 9, 0.6, () => MODEL.M.ikan());
      });
      g.position.set(w.px, w.ph, w.pz);
      g.rotation.y = 0.3;
      Kota.adegan().add(g);
    }
  }
  function jual() {
    const el2 = $("#bangun"), d = el2.querySelector(".dagang"), isi = TANGKAPAN.map((q) => [q, S.tas.filter((b) => b.j === q.j).length]).filter((q) => q[1]);
    el2.querySelector("h2").textContent = "Jual ke Pak Mamat";
    el2.classList.add("toko", "on");
    d.innerHTML = "";
    if (!isi.length) {
      const p = document.createElement("p");
      p.className = "kosongan";
      p.textContent = "Belum ada ikan di tasmu. Ayo mancing dulu!";
      d.append(p);
      return;
    }
    const lepas = (j, semua) => {
      let n = 0;
      S.tas = S.tas.filter((b) => {
        if (b.j !== j || n && !semua) return true;
        n++;
        return false;
      });
      return n;
    };
    isi.forEach(([q, n]) => {
      const b = document.createElement("button");
      b.innerHTML = `<i>${svgBenda(q.j)}</i><b></b><u>${IKON_KOIN}${q.nilai}</u>`;
      b.querySelector("b").textContent = q.nama + (n > 1 ? " x" + n : "");
      b.onclick = () => {
        lepas(q.j);
        Koin.ubah(q.nilai);
        UI.tas();
        jual();
      };
      d.append(b);
    });
    const a = document.createElement("button"), J = isi.reduce((s, [q, n]) => s + q.nilai * n, 0);
    a.className = "semua";
    a.innerHTML = `Jual semua <u>${IKON_KOIN}${J}</u>`;
    a.onclick = () => {
      isi.forEach(([q]) => lepas(q.j, true));
      Koin.ubah(J);
      UI.tas();
      Level.tutup();
      Suara.main("hore");
      Kota.rayakan();
      Koin.kabar(`Laris manis! Kamu dapat ${J} koin.`);
      simpan();
    };
    d.prepend(a);
  }
  function aksi(P) {
    const q = W(), l = lapakDi();
    if (Math.hypot(q.x - P.x, q.z - P.z) < 95) return { teks: "Mancing", jalan: mulai };
    if (Math.hypot(l.sx - P.x, l.sz + 50 - P.z) < 92) return { teks: "Jual ikan", jalan() {
      Suara.main("hai");
      const c = Cerita.st();
      if (!c.kenal.includes("mamat")) {
        const n = Kota.npc("mamat");
        Kota.hadap({ x: l.x, z: l.z, n });
        return Cerita.bicara([["mamat", "Ikan segar! Ikan segar! Aku Pak Mamat."], ["mamat", "Punya ikan hasil mancing? Aku beli semuanya!"]], jual);
      }
      jual();
    } };
    return null;
  }
  return { mulai, selesai, gerak, aksi, pasang, jual, lapakDi, sibuk: () => aktif, tahap: () => tahap, lempar, tarik };
})();
