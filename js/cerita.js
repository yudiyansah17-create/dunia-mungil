const Cerita = (() => {
  const T = window.THREE, { k } = Balok, C = $("#cakap"), HEWAN = { mochi: { nama: "Mochi", j: "kucing" } };
  let baris = [], kini1 = null, usai = null, ketik = 0, penuh = "", kunci = false, propKunci = "", prop = [], ikutG = null, pesta = null;
  const st = () => {
    var _a, _b, _c, _d, _e, _f, _g;
    const c = (_a = S.cerita) != null ? _a : S.cerita = {};
    (_b = c.bab) != null ? _b : c.bab = 0;
    (_c = c.n) != null ? _c : c.n = 0;
    (_d = c.ada) != null ? _d : c.ada = [];
    (_e = c.tamat) != null ? _e : c.tamat = [];
    (_f = c.kenal) != null ? _f : c.kenal = [];
    (_g = c.pilih) != null ? _g : c.pilih = {};
    return c;
  };
  const bab = () => NASKAH[st().bab], langkah = () => bab() && bab().langkah[st().n];
  const namaku = () => {
    const o = S.orang.find((q) => q.utama);
    return o && o.nama || "Teman";
  }, isiNama = (t) => t.replace(/\{aku\}/g, () => namaku());
  const orangnya = (w) => w === "aku" ? S.orang.find((q) => q.utama) : rupaWarga(wargaDari(w)), namanya = (w) => w === "aku" ? namaku() : HEWAN[w] ? HEWAN[w].nama : wargaDari(w).nama;
  const muka = (w) => HEWAN[w] ? svgBenda(HEWAN[w].j) : orangnya(w) ? svgMuka({ ...orangnya(w), pg: [] }) : "";
  function bicara(d, selesai) {
    baris = [...d];
    usai = selesai;
    document.body.classList.add("cakap");
    C.hidden = false;
    $("#kabar").classList.remove("on");
    lanjut();
  }
  function lanjut() {
    clearInterval(ketik);
    ketik = 0;
    const q = baris.shift();
    if (!q) return tutup();
    kini1 = q;
    const P = C.querySelector(".jawab");
    P.innerHTML = "";
    C.classList.toggle("memilih", !!(q.pilih || q.kuis));
    if (q.kuis) {
      tampil(q.w, q.kuis, true);
      [...q.jawab].sort(() => Math.random() - 0.5).forEach((t) => {
        const e = document.createElement("button");
        e.textContent = t;
        e.onclick = (ev) => {
          ev.stopPropagation();
          const ok = t === q.jawab[0];
          Suara.main(ok ? "senang" : "puk");
          if (ok) {
            if (!q.pernah) Level.tambah(5);
            baris = [["aku", t], [q.w, "Benar! Kamu pintar."], ...baris];
          } else {
            q.pernah = 1;
            baris = [["aku", t], [q.w, q.salah], q, ...baris];
          }
          lanjut();
        };
        P.append(e);
      });
      return;
    }
    if (q.pilih) {
      tampil("aku", "Kamu jawab apa?", true);
      q.pilih.forEach(([t, b, nilai]) => {
        const e = document.createElement("button");
        e.textContent = t;
        e.onclick = (ev) => {
          ev.stopPropagation();
          if (nilai) st().pilih[st().bab] = nilai;
          Suara.main("klik");
          baris = [["aku", t], ...b, ...baris];
          lanjut();
        };
        P.append(e);
      });
      return;
    }
    tampil(...q);
  }
  function tampil(w, t, langsung) {
    if (wargaDari(w) && !st().kenal.includes(w)) {
      st().kenal.push(w);
      Level.tambah(5);
    }
    C.classList.toggle("aku", w === "aku");
    C.querySelector(".foto").innerHTML = muka(w);
    C.querySelector(".siapa").textContent = namanya(w);
    const e = C.querySelector(".kata");
    penuh = isiNama(t);
    C.querySelector(".baca").textContent = namanya(w) + ": " + penuh;
    Kota.bicara(w);
    if (langsung) {
      e.textContent = penuh;
      return;
    }
    Suara.main(w === "mochi" ? "meong" : "hai");
    let i = 0;
    e.textContent = "";
    ketik = setInterval(() => {
      i += 1;
      e.textContent = penuh.slice(0, i);
      if (i >= penuh.length) {
        clearInterval(ketik);
        ketik = 0;
      }
    }, 24);
  }
  function maju() {
    if (C.hidden || kini1 && (kini1.pilih || kini1.kuis)) return;
    if (ketik) {
      clearInterval(ketik);
      ketik = 0;
      C.querySelector(".kata").textContent = penuh;
      return;
    }
    Suara.main("klik");
    lanjut();
  }
  function tutup() {
    C.hidden = true;
    document.body.classList.remove("cakap");
    Kota.bicara(null);
    const f = usai;
    usai = null;
    kini1 = null;
    if (f) f();
  }
  function batal() {
    clearInterval(ketik);
    ketik = 0;
    baris = [];
    usai = null;
    if (!C.hidden) tutup();
  }
  C.onclick = maju;
  addEventListener("keydown", (e) => {
    if (!C.hidden && (e.code === "Space" || e.code === "Enter") && e.target.tagName !== "BUTTON") {
      e.preventDefault();
      maju();
    }
  });
  const MODELNYA = {
    jejak: () => TIGA.model("cr-jejak", () => {
      [[-22, 14, 0], [16, -26, 1], [-14, -66, 0]].forEach(([x, z]) => {
        k(x - 13, -5, 26, 6, 22, "#c0562a", z, { r: 6 });
        [-14, 0, 14].forEach((q, i) => k(x + q - 5, -5, 10, 6, 11, "#c0562a", z - 19 - (i === 1 ? 4 : 0), { r: 4 }));
      });
    }),
    baut: () => TIGA.model("cr-baut", () => {
      k(-26, -86, 52, 22, 46, "#ffcf3d", 0, { r: 7 });
      k(-12, -68, 24, 60, 24, "#f2b21f", 0, { r: 4 });
      [-54, -38, -22].forEach((y) => k(-15, y, 30, 7, 30, "#ffe07a", 0, { r: 3 }));
    }),
    stroberi: () => benda("stroberi", 1.15),
    kunci: () => TIGA.model("cr-kunci", () => {
      k(-24, -96, 48, 46, 16, "#ffcf3d", 0, { r: 16 });
      k(-10, -84, 20, 20, 18, "#a86a1c", 0, { r: 8 });
      k(-7, -54, 14, 54, 14, "#ffcf3d", 0, { r: 4 });
      [-20, -38].forEach((y) => k(4, y, 20, 10, 12, "#f2b21f", 0, { r: 3 }));
    }),
    peti: () => TIGA.model("cr-peti", () => {
      k(-56, -50, 112, 50, 74, "#a8683a", 0, { r: 7 });
      k(-60, -84, 120, 38, 80, "#c07d48", 0, { r: 14 });
      [-44, 28].forEach((x) => k(x, -86, 16, 86, 84, "#ffcf3d", 0, { r: 4 }));
      k(-14, -60, 28, 28, 10, "#ffcf3d", 40, { r: 6 });
    }),
    botol: () => TIGA.model("cr-botol", () => {
      k(-17, -58, 34, 58, 34, "#8fe0f0", 0, { r: 11 });
      k(-18, -42, 36, 20, 36, "#ffffff", 0, { r: 8 });
      k(-9, -76, 18, 20, 18, "#8fe0f0", 0, { r: 5 });
      k(-11, -88, 22, 14, 22, "#ff6f7d", 0, { r: 4 });
    }),
    lampion: () => TIGA.model("cr-lampion", () => {
      k(-30, -86, 60, 62, 60, "#ff7f5c", 0, { r: 22, e: 0.5 });
      k(-20, -96, 40, 14, 40, "#ffcf3d", 0, { r: 5, e: 0.3 });
      k(-20, -28, 40, 12, 40, "#ffcf3d", 0, { r: 5, e: 0.3 });
      k(-4, -18, 8, 20, 8, "#ffcf3d", 0, { r: 2 });
    })
  };
  function benda(j, s = 1, p) {
    const g = new T.Group(), d = TIGA.benda(j, p);
    d.position.set(-BENDA[j].w / 2 * s, BENDA[j].h * s, 0);
    d.scale.setScalar(s);
    g.add(d);
    return g;
  }
  const bentukBus = (c) => () => {
    k(-62, -150, 124, 130, 300, c, 0, { r: 16 });
    k(-64, -132, 128, 50, 250, "#bdeaff", -8, { r: 6 });
    for (let i = -1; i <= 2; i++) k(-65, -134, 130, 54, 12, c, i * 62 - 40, { r: 2 });
    k(-50, -136, 100, 56, 8, "#bdeaff", 149, { r: 7 });
    k(-65, -62, 130, 14, 304, "#ffffff", 0, { r: 3 });
    [-44, 44].forEach((x) => {
      k(x - 13, -52, 26, 20, 8, "#fff6c9", 151, { r: 7 });
      [-92, 92].forEach((z) => k(x + Math.sign(x) * 12 - 11, -44, 22, 44, 46, "#4a4763", z, { r: 12 }));
    });
    Balok.muka(0, -46, 152, 0.9);
  };
  const taruh = (sc, g, q, dy = 0, s = 1, r = 0) => {
    g.position.set(q.x, q.h + dy, q.z);
    g.scale.setScalar(s);
    g.rotation.y = r;
    sc.add(g);
    prop.push(g);
    return g;
  };
  function pasang() {
    prop.forEach((g) => g.parent && g.parent.remove(g));
    prop = [];
    ikutG = null;
    pesta = null;
    const l = langkah(), sc = Kota.adegan(), c = st();
    if (!sc) return;
    Kota.asli();
    if (l && !kunci && (l.t === "cari" && c.ada.length >= l.titik.length || l.t === "temui" && c.ada.length >= l.w.length)) return berikut();
    if (c.bab === 2 && l || c.tamat.includes(2)) {
      const w = c.tamat.includes(2) || c.bab === 2 && c.n >= 5 ? c.pilih[2] || "#ff9f5a" : "#ff9f5a";
      taruh(sc, TIGA.model("cr-bus" + w, bentukBus(w)), Kota.titik("mall", -470, 60), 0, 0.95, 0.5).bus = 1;
    }
    if (l) {
      if (l.muncul) {
        const q = Kota.titik(...l.muncul), g = taruh(sc, benda("kucing", 1.25), q);
        g.npc = { wg: "mochi", x: q.x, z: q.z, h: q.h };
      }
      if (l.di) {
        const n = Kota.npc(l.w);
        if (n) Kota.pindahWarga(n, Kota.titik(...l.di));
      }
      if (l.t === "cari") l.titik.forEach((t, i) => {
        if (c.ada.includes(i)) return;
        const q = Kota.titik(...t), g = taruh(sc, MODELNYA[l.model](), q, l.model === "jejak" ? 3 : 14);
        g.cari = { i, x: q.x, z: q.z, h: q.h };
      });
      if (l.ikut) {
        if (HEWAN[l.ikut]) {
          ikutG = { g: taruh(sc, benda("kucing", 1.25), Kota.aku()), hewan: 1 };
        } else {
          const n = Kota.npc(l.ikut);
          if (n) {
            ikutG = { g: n.g, n };
            Kota.pindahWarga(n, Kota.aku());
          }
        }
        if (ikutG) ikutG.jejak = [];
      }
      if (l.pesta) {
        const a = Kota.titik("taman", 0, 40), v = c.pilih[1] || "balon";
        taruh(sc, TIGA.model("cr-meja", () => {
          k(-90, -58, 180, 14, 92, "#ff8fc4", 0, { r: 6 });
          k(-94, -50, 188, 22, 96, "#ffffff", 0, { r: 6 });
          [-72, 56].forEach((x) => k(x, -46, 16, 46, 60, "#c9a7ff", 0, { r: 4 }));
        }), { ...a, z: a.z - 105 });
        taruh(sc, benda("kueultah", 1.2), { ...a, z: a.z - 105 }, 58);
        [[-190, -90], [190, -90], [-240, 70], [240, 70]].forEach(([x, z], i) => taruh(sc, benda(v === "balon" ? "balon" : i % 2 ? v : "balon", v === "kado" && i % 2 ? 1.4 : 1.15), { ...a, x: a.x + x, z: a.z + z }, i % 2 && v !== "balon" ? 0 : 60).ayun = i);
        [["rara", -300, -60], ["riri", -215, 0], ["jojo", 300, -60], ["kiki", 215, 0], ["tejo", -90, -190], ["beni", 90, -190]].forEach(([w, x, z]) => {
          const n = Kota.npc(w), q = Kota.titik("taman", x, 40 + z, 1);
          if (n) Kota.pindahWarga(n, q);
        });
        pesta = { x: a.x, z: a.z, h: a.h };
      }
    }
    tujuan();
  }
  function sasaran() {
    const l = langkah();
    if (!l) return [];
    const orang = (w) => {
      if (HEWAN[w]) {
        const g = prop.find((q) => q.npc);
        return g ? [{ ...g.npc, w }] : [];
      }
      const n = Kota.npc(w);
      return n ? [{ w, x: n.g.position.x, z: n.g.position.z, h: n.h, n }] : [];
    };
    if (l.t === "bicara") return orang(l.w);
    if (l.t === "temui") return l.w.filter((w) => !st().ada.includes(w)).flatMap(orang);
    const a = prop.filter((q) => q.cari).map((q) => q.cari);
    return l.urut ? a.slice(0, 1) : a;
  }
  function tujuan() {
    const l = langkah(), e = $("#tujuan"), n = l && (l.t === "cari" ? l.titik.length : l.t === "temui" ? l.w.length : 0);
    e.hidden = !l;
    if (!l) return;
    e.querySelector("i").innerHTML = svgBenda(bab().ikon);
    e.classList.toggle("rahasia", !!l.rahasia);
    e.querySelector("b").textContent = l.tujuan + (n ? ` ${st().ada.length}/${n}` : "");
  }
  function berikut() {
    const c = st(), b = bab();
    c.n++;
    c.ada = [];
    if (c.n < b.langkah.length) {
      simpan();
      pasang();
      const l = langkah();
      Suara.main("senang");
      if (l) Koin.kabar(l.tujuan);
      return;
    }
    const ke = c.bab, baru = !c.tamat.includes(ke);
    if (baru) c.tamat.push(ke);
    Kota.rayakan();
    Suara.main("hore");
    c.n = 0;
    const lanjutKe = NASKAH.findIndex((_, i) => !c.tamat.includes(i));
    c.bab = lanjutKe < 0 ? NASKAH.length : lanjutKe;
    if (baru) {
      Koin.ubah(b.hadiah);
      Level.tambah(60);
    }
    simpan();
    tujuan();
    kunci = true;
    setTimeout(() => {
      kunci = false;
      if (Kota.aktif()) {
        hadiah(ke, baru);
        pasang();
      }
    }, 1900);
  }
  function hadiah(i, baru) {
    const e = $("#tamat"), b = NASKAH[i];
    e.querySelector(".ikon").innerHTML = svgBenda(b.ikon);
    e.querySelector("h2").textContent = "Bab " + (i + 1) + " selesai!";
    e.querySelector("p").textContent = b.judul + (baru ? `. Kamu dapat stiker dan ${b.hadiah} koin!` : ". Seru, ya, main lagi!");
    e.classList.add("on");
  }
  $("#tamat button").onclick = () => {
    $("#tamat").classList.remove("on");
    Suara.main("klik");
  };
  function aksi(P) {
    if (kunci) return null;
    const l = langkah();
    if (!l) return null;
    const q = sasaran().find((a) => Math.hypot(a.x - P.x, a.z - P.z) < (l.t === "cari" ? 95 : 175));
    if (!q) return null;
    if (l.t === "cari") return { teks: "Lihat", otomatis: 1, jalan() {
      const c = st(), g = prop.find((a) => a.cari === q);
      if (g) {
        g.parent.remove(g);
        prop = prop.filter((a) => a !== g);
      }
      Suara.main("koin");
      Koin.kabar(l.kata[Math.min(c.ada.length, l.kata.length - 1)]);
      c.ada.push(q.i);
      simpan();
      tujuan();
      if (c.ada.length === l.titik.length) {
        kunci = true;
        setTimeout(() => {
          kunci = false;
          if (Kota.aktif()) berikut();
        }, 1100);
      }
    } };
    return { teks: (l.bawa ? "Beri ke " : "Bicara dengan ") + namanya(q.w), jalan() {
      Kota.hadap(q);
      bicara(l.t === "temui" ? l.d[q.w] : l.d, () => {
        if (l.t === "temui") {
          st().ada.push(q.w);
          simpan();
          tujuan();
          if (st().ada.length < l.w.length) {
            Suara.main("senang");
            return;
          }
        }
        berikut();
      });
    } };
  }
  function sapa(w) {
    const q = wargaDari(w), t = q.sapa[(sapa.n = (sapa.n || 0) + 1) % q.sapa.length];
    bicara([[w, t]], () => simpan());
  }
  function gerak(t, dt, P) {
    prop.forEach((g, i) => {
      var _a, _b;
      if (g.cari) {
        g.children.length && (g.position.y = g.cari.h + (((_a = langkah()) == null ? void 0 : _a.model) === "jejak" ? 3 : 16 + Math.sin(t / 260 + i) * 9));
        if (((_b = langkah()) == null ? void 0 : _b.model) !== "jejak") g.rotation.y = t / 700;
        else g.visible = sasaran()[0] === g.cari || !langkah().urut;
      } else if (g.ayun !== void 0) g.rotation.z = Math.sin(t / 500 + g.ayun) * 0.09;
    });
    if (ikutG) {
      const J = ikutG.jejak, a = J[J.length - 1];
      if (!a || Math.hypot(a.x - P.x, a.z - P.z) > 12) J.push({ x: P.x, z: P.z, h: P.h });
      while (J.length > 10) {
        const q = J.shift(), g = ikutG.g, dx = q.x - g.position.x, dz = q.z - g.position.z;
        if (Math.hypot(dx, dz) > 0.5) g.rotation.y = Math.atan2(dx, dz);
        g.position.set(q.x, q.h + Math.abs(Math.sin(t / 110)) * 7, q.z);
        if (ikutG.n) ikutG.n.h = q.h;
      }
    }
  }
  function buku() {
    const c = st(), e = $("#buku"), a = e.querySelector(".bab"), b = e.querySelector(".teman");
    a.innerHTML = b.innerHTML = "";
    {
      const g = e.querySelector(".tugas"), h = Level.hitung(), T0 = Level.tantangan(), puncak = h.l >= Level.MAKS, baris2 = (kls, judul, ada, n) => {
        const d = document.createElement("div");
        d.className = kls + (ada >= n ? " ok" : "");
        d.innerHTML = "<b></b><span><i></i></span><u></u>";
        d.querySelector("b").textContent = judul;
        d.querySelector("i").style.width = Math.round(ada / n * 100) + "%";
        d.querySelector("u").textContent = `${ada}/${n}`;
        g.append(d);
      };
      g.innerHTML = "";
      e.querySelector(".h3naik").textContent = puncak ? `Level ${h.l}, level tertinggi! Gelarmu: ${Level.gelar(h.l)}` : `Syarat naik ke Level ${h.l + 1} (${Level.gelar(h.l)})`;
      if (!puncak) {
        baris2("syarat", "Kumpulkan bintang", h.x, h.dari);
        T0.forEach((q) => baris2("syarat", q.teks, q.ada, q.n));
      }
      const p = document.createElement("h3");
      p.textContent = "Misi hari ini";
      g.append(p);
      Level.harian().forEach((q) => baris2("hari", q.teks, q.ada, q.n));
    }
    NASKAH.forEach((n, i) => {
      const sls = c.tamat.includes(i), kn = c.bab === i, buka = sls || kn, d = document.createElement("button");
      d.disabled = !buka;
      d.className = sls ? "sudah" : kn ? "kini" : "";
      d.innerHTML = `<i>${svgBenda(n.ikon)}</i><span><b></b><u></u></span>`;
      d.querySelector("b").textContent = `Bab ${i + 1}: ${n.judul}`;
      d.querySelector("u").textContent = kn ? sls ? "Sedang diulang" : `Langkah ${c.n + 1} dari ${n.langkah.length}` : sls ? "Selesai, main lagi" : "Selesaikan bab sebelumnya";
      d.onclick = () => {
        if (!kn) {
          c.bab = i;
          c.n = 0;
          c.ada = [];
          simpan();
          pasang();
        }
        tutupBuku();
        Koin.kabar(langkah().tujuan);
      };
      a.append(d);
    });
    WARGA.forEach((w) => {
      const kn = c.kenal.includes(w.wg), d = document.createElement("div");
      d.className = kn ? "" : "belum";
      d.innerHTML = `<i>${svgMuka(rupaWarga(w))}</i><b></b><u></u>`;
      d.querySelector("b").textContent = kn ? w.nama : "???";
      d.querySelector("u").textContent = kn ? w.suka : "Ajak bicara dulu";
      b.append(d);
    });
    const tk = S.tangkap || {}, f = e.querySelector(".ikanku");
    f.innerHTML = "";
    TANGKAPAN.forEach((q) => {
      const d = document.createElement("div"), n = tk[q.j] || 0;
      d.className = n ? "" : "belum";
      d.innerHTML = `<i>${svgBenda(q.j)}</i><b></b><u></u>`;
      d.querySelector("b").textContent = n ? q.nama : "???";
      d.querySelector("u").textContent = n ? "Tertangkap " + n : "Belum tertangkap";
      f.append(d);
    });
    e.querySelector("h3 b").textContent = `${c.kenal.length}/${WARGA.length}`;
    e.classList.add("on");
    Suara.main("buku");
  }
  function tutupBuku() {
    $("#buku").classList.remove("on");
    Suara.main("tutup");
  }
  $("#bbuku").onclick = buku;
  $("#btutup").onclick = tutupBuku;
  $("#tujuan").onclick = () => {
    Suara.main("klik");
    petunjuk = performance.now() + 7e3;
    const q = terdekat();
    if (q) Kota.lihat(q);
  };
  let petunjuk = 0;
  const terdekat = (paksa) => {
    const { P } = Kota.keadaan(), l = langkah();
    if (l && l.rahasia && !paksa && performance.now() > petunjuk) return void 0;
    return sasaran().sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z))[0];
  };
  return { bicara, st, bab, langkah, pasang, sasaran, terdekat, aksi, sapa, gerak, batal, maju, buku, sibuk: () => Level.sibuk() || Mancing.sibuk() || !C.hidden || kunci || $("#buku").classList.contains("on") || $("#tamat").classList.contains("on"), sasaranWarga: (w) => sasaran().some((q) => q.w === w), pesta: () => pesta, baris: () => kini1 };
})();
