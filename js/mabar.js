const Mabar = (() => {
  const T = window.THREE, { k } = Balok, DASAR = "blokaworld/v3/", el = $("#mabar"), acak = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => b.toString(16).padStart(2, "0")).join(""), AKU = acak(6), LOKAL = /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && location.search.includes("mabarlokal");
  function mqtt(url, topik2, terima) {
    let w = null, buf = new Uint8Array(0), siap = false, tutup = false, ping = 0, ulang = 0;
    const E = new TextEncoder(), D = new TextDecoder(), str = (s) => {
      const b = E.encode(s);
      return [b.length >> 8, b.length & 255, ...b];
    };
    const paket = (tipe, isi2) => {
      const p2 = [];
      let n = isi2.length;
      do {
        let b = n % 128;
        n = n >> 7;
        p2.push(n ? b | 128 : b);
      } while (n);
      return new Uint8Array([tipe, ...p2, ...isi2]);
    }, kirimMentah = (d) => {
      try {
        if (w && w.readyState === 1) w.send(d);
      } catch (e) {
      }
    }, langgan2 = (t) => kirimMentah(paket(130, [0, 1, ...str(t), 0]));
    function baca() {
      for (; ; ) {
        if (buf.length < 2) return;
        let n = 0, g = 0, i = 1, b;
        do {
          if (i >= buf.length || i > 4) {
            if (i > 4) w.close();
            return;
          }
          b = buf[i++];
          n += (b & 127) << g;
          g += 7;
        } while (b & 128);
        if (n > 4e4) return w.close();
        if (buf.length < i + n) return;
        const tipe = buf[0] >> 4, d = buf.slice(i, i + n);
        buf = buf.slice(i + n);
        if (tipe === 2) {
          if (d[1]) return w.close();
          siap = true;
          topik2.forEach(langgan2);
        } else if (tipe === 3) {
          const l = d[0] << 8 | d[1];
          terima(D.decode(d.slice(2, 2 + l)), D.decode(d.slice(2 + l)));
        }
      }
    }
    function sambung() {
      if (tutup) return;
      siap = false;
      buf = new Uint8Array(0);
      try {
        w = new WebSocket(url, "mqtt");
      } catch (e) {
        return;
      }
      w.binaryType = "arraybuffer";
      w.onopen = () => kirimMentah(paket(16, [...str("MQTT"), 4, 2, 0, 60, ...str("blk" + acak(8))]));
      w.onmessage = (e) => {
        const a = new Uint8Array(e.data), b = new Uint8Array(buf.length + a.length);
        b.set(buf);
        b.set(a, buf.length);
        buf = b;
        baca();
      };
      w.onclose = () => {
        siap = false;
        clearTimeout(ulang);
        if (!tutup) ulang = setTimeout(sambung, 2500);
      };
      w.onerror = () => {
      };
    }
    sambung();
    ping = setInterval(() => kirimMentah(new Uint8Array([192, 0])), 25e3);
    return { siap: () => siap, langgan: langgan2, kirim: (t, s) => {
      if (siap) kirimMentah(paket(48, [...str(t), ...E.encode(s)]));
    }, tutup() {
      tutup = true;
      clearInterval(ping);
      clearTimeout(ulang);
      try {
        w.close();
      } catch (e) {
      }
    } };
  }
  function lokal(url, topik2, terima) {
    const c = new BroadcastChannel("mabar-uji");
    c.onmessage = (e) => {
      if (topik2.has(e.data[0])) terima(...e.data);
    };
    return { siap: () => true, langgan() {
    }, kirim: (t, s) => c.postMessage([t, s]), tutup: () => c.close() };
  }
  let jalur = [], topik = /* @__PURE__ */ new Set(), urut = 0, lihatPesan = /* @__PURE__ */ new Set();
  function sambungkan() {
    if (jalur.length) return;
    topik = /* @__PURE__ */ new Set();
    const m = LOKAL ? lokal : mqtt;
    jalur = (LOKAL ? ["x"] : ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"]).map((u) => m(u, topik, masuk));
  }
  function putuskan() {
    jalur.forEach((j) => j.tutup());
    jalur = [];
    topik = /* @__PURE__ */ new Set();
    lihatPesan.clear();
  }
  const tersambung = () => jalur.some((j) => j.siap()), langgan = (t) => {
    if (topik.has(t)) return;
    topik.add(t);
    jalur.forEach((j) => j.langgan(t));
  }, kirim = (t, isi2) => {
    const s = JSON.stringify({ i: AKU, n: ++urut, ...isi2 });
    jalur.forEach((j) => j.kirim(t, s));
  };
  const SU = crypto.subtle, b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))), ub64 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0)), AAD = (t) => new TextEncoder().encode(t);
  let pasangan = null, umum = "", rahasia = null, rahasiaTeks = "", pamit = "";
  async function siapkanKunci() {
    if (umum) return;
    pasangan = await SU.generateKey({ name: "ECDH", namedCurve: "P-256" }, false, ["deriveKey"]);
    umum = b64(await SU.exportKey("raw", pasangan.publicKey));
  }
  const kunciDengan = async (pub) => SU.deriveKey({ name: "ECDH", public: await SU.importKey("raw", ub64(pub), { name: "ECDH", namedCurve: "P-256" }, false, []) }, pasangan.privateKey, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  async function gembok(k2, isi2, aad) {
    const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await SU.encrypt({ name: "AES-GCM", iv, additionalData: AAD(aad) }, k2, new TextEncoder().encode(JSON.stringify(isi2)))), a = new Uint8Array(12 + c.length);
    a.set(iv);
    a.set(c, 12);
    return b64(a);
  }
  async function bukaGembok(k2, t, aad) {
    const a = ub64(t);
    return JSON.parse(new TextDecoder().decode(await SU.decrypt({ name: "AES-GCM", iv: a.slice(0, 12), additionalData: AAD(aad) }, k2, a.slice(12))));
  }
  async function pakaiRahasia(t) {
    rahasiaTeks = t;
    rahasia = await SU.importKey("raw", ub64(t), "AES-GCM", false, ["encrypt", "decrypt"]);
    const n = 1e9 + Math.floor(Math.random() * 1e9);
    pamit = JSON.stringify({ i: AKU, n, e: await gembok(rahasia, { t: "dadah" }, AKU + n) });
  }
  async function kirimSesi(isi2) {
    const n = ++urut, t = sesi(), j = jalur, k2 = rahasia;
    if (!k2) return;
    const s = JSON.stringify({ i: AKU, n, e: await gembok(k2, isi2, AKU + n) });
    j.forEach((q) => q.kirim(t, s));
  }
  const kirimPamit = () => {
    if (pamit) jalur.forEach((q) => q.kirim(sesi(), pamit));
  };
  async function dariSesi(m) {
    const k2 = rahasia;
    if (!k2 || typeof m.e !== "string") return;
    let isi2;
    try {
      isi2 = await bukaGembok(k2, m.e, m.i + m.n);
    } catch (e) {
      return;
    }
    if (k2 === rahasia && isi2 && typeof isi2 === "object") diSesi({ ...isi2, i: m.i, n: m.n });
  }
  const namaSah = (t) => typeof t === "string" ? [...t.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff]/g, "").trim()].slice(0, 14).join("") : "", namaku = () => namaSah((S.orang.find((q) => q.utama) || {}).nama || "");
  const ruang = () => DASAR + "r/" + kode, sesi = () => DASAR + "s/" + kunci, tunggu = (ms) => new Promise((r) => setTimeout(r, ms));
  function masuk(t, s) {
    let m;
    if (s.length > 24e3) return;
    try {
      m = JSON.parse(s);
    } catch (e) {
      return;
    }
    if (!m || typeof m !== "object" || typeof m.i !== "string" || !/^[0-9a-f]{12}$/.test(m.i) || m.i === AKU || !Number.isInteger(m.n)) return;
    const c = m.i + m.n;
    if (lihatPesan.has(c)) return;
    lihatPesan.add(c);
    if (lihatPesan.size > 600) lihatPesan = new Set([...lihatPesan].slice(-300));
    if (peran && t === ruang()) diRuang(m);
    else if (kunci && t === sesi()) dariSesi(m);
  }
  const PIL = { rambut: RAMBUT, mata: MATA, mulut: MULUT, riasan: RIASAN, atas: ATASAN, bawah: BAWAHAN, sepatu: SEPATU, topi: TOPI, kaca: KACAMATA }, punya = (o, q) => typeof q === "string" && Object.prototype.hasOwnProperty.call(o, q), warna = (v) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v), angka = (v, m) => Number.isFinite(v) ? Math.max(-m, Math.min(m, v)) : 0;
  function rupaSah(r) {
    const o = { ...Sampul.BAWAAN, pg: [] };
    if (!r || typeof r !== "object") return o;
    for (const q in PIL) if (punya(PIL[q], r[q])) o[q] = r[q];
    ["wr", "wm", "wa", "wx", "wb", "ws", "wt", "wk", "bibir"].forEach((q) => {
      if (warna(r[q])) o[q] = r[q];
    });
    if (Number.isInteger(r.kulit) && KULIT[r.kulit]) o.kulit = r.kulit;
    if ([0, 1, 2].includes(r.u)) o.u = r.u;
    return o;
  }
  function kotaSah(q) {
    const r = {};
    if (q && typeof q === "object") {
      for (let i = 0; i < 40; i++) if (KATALOG.some((b) => b.id === q[i])) r[i] = q[i];
    }
    return r;
  }
  const rupaku = () => {
    const o = S.orang.find((q) => q.utama) || Sampul.BAWAAN, r = {};
    [...Object.keys(PIL), "wr", "wm", "wa", "wx", "wb", "ws", "wt", "wk", "bibir", "kulit", "u"].forEach((q) => {
      r[q] = o[q];
    });
    return r;
  };
  const MAKS = 5;
  let peran = null, kode = "", kunci = "", tuan = "", calon = null, ditolak = /* @__PURE__ */ new Set(), setuju = /* @__PURE__ */ new Set(), jam = 0, giliran = 0, petaAsal = null, tahap = "awal", dijawab = false, adaLain = false, denyut = 0, pubTuan = "";
  const teman = /* @__PURE__ */ new Map(), bersama = () => peran === "tamu" ? !!tuan : teman.size > 0, daftar = () => [...teman.values()], tutupPanel = () => el.classList.remove("on");
  function diRuang(m) {
    if (peran === "tuan") {
      if (m.t === "cek") return kirim(ruang(), { t: "ada", ke: m.i });
      if (m.t === "ada" && m.ke === AKU) {
        adaLain = true;
        return;
      }
      if (m.t === "batal" && calon && calon.i === m.i) return lupakanCalon();
      if (m.t !== "minta" || !kode) return;
      if (teman.has(m.i)) return kirimYa(m.i, teman.get(m.i).pub);
      if (ditolak.has(m.i)) return kirim(ruang(), { t: "tidak", ke: m.i });
      if (teman.size >= MAKS) return kirim(ruang(), { t: "penuh", ke: m.i });
      if (typeof m.p !== "string" || m.p.length !== 88) return;
      kirim(ruang(), { t: "tunggu", ke: m.i, p: umum });
      if (!calon) {
        calon = { i: m.i, pub: m.p, nama: "", o: { ...rupaSah(m.r), id: "mb-" + m.i } };
        layar("tanya");
        el.classList.add("on");
        Suara.main("kring");
      }
      if (calon.i === m.i) {
        calon.lihat = performance.now();
        if (m.e && !calon.nama) {
          const c = calon;
          kunciDengan(c.pub).then((k2) => bukaGembok(k2, m.e, m.i)).then((q) => {
            c.nama = namaSah(q.nama);
            if (calon === c && c.nama && tahap === "tanya") layar("tanya");
          }).catch(() => {
          });
        }
      }
      return;
    }
    if (m.ke !== AKU || peran !== "tamu" || tuan) return;
    if (m.t === "tunggu") {
      if (typeof m.p === "string" && m.p.length === 88) pubTuan = m.p;
      if (!dijawab) {
        dijawab = true;
        layar("izin");
      }
    } else if (m.t === "tidak") gagal("Temanmu belum bisa menerima tamu.");
    else if (m.t === "penuh") gagal("Kota itu sudah penuh.");
    else if (m.t === "ya" && typeof m.e === "string" && m.p === pubTuan && pubTuan) terimaYa(m).catch(() => {
    });
  }
  async function terimaYa(m) {
    const g = giliran, q = await bukaGembok(await kunciDengan(m.p), m.e, m.i + AKU);
    if (g !== giliran || tuan || !/^[0-9a-f]{32}$/.test(q.k)) return;
    await pakaiRahasia(q.a);
    if (g !== giliran || tuan) return;
    kunci = q.k;
    tuan = m.i;
    petaAsal = S.petaKini || null;
    window.KOTA_TAMU = {};
    mulai(m.i, rupaSah(q.r), namaSah(q.nama));
  }
  async function kirimYa(i, pub) {
    try {
      kirim(ruang(), { t: "ya", ke: i, p: umum, e: await gembok(await kunciDengan(pub), { k: kunci, a: rahasiaTeks, r: rupaku(), nama: namaku() }, AKU + i) });
    } catch (e) {
    }
  }
  function lupakanCalon() {
    calon = null;
    if (tahap !== "tanya") return;
    layar(teman.size ? "bersama" : "kode");
    if (teman.size) tutupPanel();
  }
  async function bukaKota() {
    if (!SU) return gagal("Buka game ini dari alamat https, ya.");
    peran = "tuan";
    layar("sambung");
    const g = ++giliran;
    await siapkanKunci();
    if (g !== giliran) return;
    sambungkan();
    for (let i = 0; i < 50 && !tersambung(); i++) {
      await tunggu(200);
      if (g !== giliran) return;
    }
    if (!tersambung()) return gagal("Belum tersambung ke internet.");
    for (let i = 0; i < 6; i++) {
      kode = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e4).padStart(4, "0");
      adaLain = false;
      langgan(ruang());
      await tunggu(500);
      kirim(ruang(), { t: "cek" });
      await tunggu(900);
      if (g !== giliran) return;
      if (!adaLain) {
        await pakaiRahasia(b64(crypto.getRandomValues(new Uint8Array(32))));
        if (g !== giliran) return;
        kunci = acak(16);
        return layar("kode");
      }
    }
    gagal("Coba lagi sebentar, ya.");
  }
  async function masukKota(q) {
    if (!/^\d{4}$/.test(q)) return;
    if (!SU) return gagal("Buka game ini dari alamat https, ya.");
    peran = "tamu";
    kode = q;
    dijawab = false;
    pubTuan = "";
    layar("cari");
    const g = ++giliran;
    await siapkanKunci();
    if (g !== giliran) return;
    sambungkan();
    for (let i = 0; i < 50 && !tersambung(); i++) {
      await tunggu(200);
      if (g !== giliran) return;
    }
    if (!tersambung()) return gagal("Belum tersambung ke internet.");
    langgan(ruang());
    await tunggu(400);
    const mulaiMinta = performance.now();
    while (g === giliran && !tuan) {
      kirim(ruang(), { t: "minta", r: rupaku(), p: umum, ...pubTuan ? { e: await gembok(await kunciDengan(pubTuan), { nama: namaku() }, AKU) } : {} });
      await tunggu(dijawab ? 1500 : 700);
      if (g !== giliran || tuan) return;
      const l = performance.now() - mulaiMinta;
      if (!dijawab && l > 9e3) return gagal("Kota dengan kode itu tidak ada.");
      if (l > 18e4) return gagal("Temanmu belum menjawab.");
    }
  }
  function izinkan(v) {
    const c = calon;
    calon = null;
    if (!c) return;
    if (!v) {
      ditolak.add(c.i);
      kirim(ruang(), { t: "tidak", ke: c.i });
      Suara.main("tutup");
      layar(teman.size ? "bersama" : "kode");
      if (teman.size) tutupPanel();
      return;
    }
    kirimYa(c.i, c.pub);
    mulai(c.i, c.o, c.nama, c.pub);
  }
  function mulai(i, o, nama, pub) {
    const pertama = !document.body.classList.contains("mabar");
    tambah(i, o, nama, pub);
    if (pertama) {
      langgan(sesi());
      document.body.classList.add("mabar");
      clearInterval(jam);
      jam = setInterval(detak, 150);
      if (peran === "tuan") rondeBaru();
    }
    layar("bersama");
    tutupPanel();
    Suara.main("hore");
    Koin.kabar(peran === "tuan" ? (nama || "Temanmu") + " sudah datang. Selamat bermain!" : "Kamu sudah di kota temanmu. Selamat bermain!");
    if (Kota.aktif()) Kota.rayakan();
  }
  function tambah(i, o, nama, pub) {
    const e = document.createElement("div"), l = document.createElement("div");
    e.className = "balon bt";
    l.className = "nama nt";
    l.textContent = nama || "";
    e.hidden = l.hidden = true;
    $("#kontrol").append(l, e);
    teman.set(i, { i, nama: nama || "", pub, label: l, o: { ...o, id: "mb-" + i }, x: 0, z: 0, r: 0, peta: "", d: "", ada: false, np: 0, dengar: performance.now(), lambat: false, balon: { e, t: 0 }, g: null, joran: null, k: null });
    denyut = 0;
    segarPil();
  }
  function hapus(i) {
    const q = teman.get(i);
    if (!q) return;
    buangModel(q);
    tutupKeluar(q);
    tutupMasuk(q);
    bisu.delete(i);
    q.balon.e.remove();
    q.label.remove();
    teman.delete(i);
    segarPil();
    if (tahap === "bersama") layar("bersama");
  }
  function gagal(p2) {
    akhiri(false);
    layar("gagal", p2);
    el.classList.add("on");
    Suara.main("puk");
  }
  function akhiri(selesai = true) {
    giliran++;
    if (bersama()) kirimPamit();
    else if (peran === "tamu" && kode) kirim(ruang(), { t: "batal" });
    peran = null;
    kode = kunci = tuan = rahasiaTeks = pamit = "";
    rahasia = null;
    umum = "";
    calon = null;
    ditolak.clear();
    setuju.clear();
    berhenti();
    petaAsal = null;
    const j = jalur;
    jalur = [];
    setTimeout(() => j.forEach((q) => q.tutup()), 400);
    topik = /* @__PURE__ */ new Set();
    if (selesai) layar("awal");
  }
  function berhenti() {
    matikanMik();
    bisu.clear();
    dibisukan = false;
    setujuMik = false;
    segarMik();
    const tamu = !!window.KOTA_TAMU;
    [...teman.keys()].forEach(hapus);
    buangBintang();
    clearInterval(jam);
    window.KOTA_TAMU = null;
    document.body.classList.remove("mabar");
    bikut.hidden = true;
    $("#obrolan").hidden = true;
    bAku.t = 0;
    bAku.e.hidden = labelku.hidden = true;
    if (tamu) {
      if (petaAsal !== null) S.petaKini = petaAsal;
      if (Kota.aktif()) Kota.buka();
    }
  }
  function pergi(i, p2) {
    Koin.kabar(p2);
    Suara.main("tutup");
    if (peran === "tamu" && i === tuan) return akhiri();
    hapus(i);
    if (peran === "tuan") {
      denyut = 0;
      if (!teman.size) {
        berhenti();
        layar(calon ? "tanya" : "kode");
      }
    }
  }
  function keluarkan(i) {
    if (peran !== "tuan" || !teman.has(i)) return;
    ditolak.add(i);
    kirimSesi({ t: "keluar", ke: i });
    pergi(i, (teman.get(i).nama || "Temanmu") + " sudah keluar dari kota.");
  }
  let kirimTerakhir = "";
  function detak() {
    if (!bersama()) return;
    const n = performance.now(), P = Kota.aku(), a = Kota.aktif(), i = { x: Math.round(P.x), z: Math.round(P.z), r: +(P.r || 0).toFixed(2), j: n - jalanKu < 200 ? 1 : 0, m: a && Mancing.sibuk() ? 1 : 0, mk: mik ? 1 : 0, p: Kota.mana(), d: a ? "" : kini || "awal", ...a ? {} : { dl: letakDalam() } }, s = JSON.stringify(i), b = n - denyut > 1500;
    if (s !== kirimTerakhir || b) {
      kirimTerakhir = s;
      if (b) denyut = n;
      kirimSesi({ t: "p", ...i, ...b ? { o: rupaku(), nama: namaku() } : {}, ...b && peran === "tuan" ? { k: st(), s: [...teman.keys()], bi: [...bisu], b: bintang && { no: bintang.no, l: bintang.l, a: [...bintang.a] } } : {} });
    }
    for (const q of daftar()) {
      const l = n - q.dengar;
      if (l > 45e3 && (peran === "tuan" || q.i === tuan)) {
        pergi(q.i, (q.nama || "Temanmu") + " terputus.");
        if (!bersama()) return;
        continue;
      }
      if (q.lambat !== l > 7e3) {
        q.lambat = l > 7e3;
        segarPil();
      }
    }
    segarIkut();
    if (n - (detak.s || 0) > 1e3) {
      detak.s = n;
      jagaSuara();
    }
    if (peran === "tuan" && bintang && bintang.selesai && n - bintang.selesai > 25e3) rondeBaru();
  }
  const st = () => {
    var _a;
    (_a = S.kota) != null ? _a : S.kota = {};
    return S.kota;
  };
  function letakDalam() {
    const o = kini && S.orang.find((q) => q.utama), g = o && o.tempat === kini && TIGA.on && TIGA.isi.get(o.id);
    if (!g) return null;
    const L = TIGA.jalan.get(o.id), p2 = g.g.position;
    return { x: Math.round(p2.x), y: Math.round(p2.y), z: Math.round(p2.z), r: +g.g.rotation.y.toFixed(2), j: L && L.gerak ? 1 : 0, s: o.tidur ? 2 : o.pose === "duduk" ? 1 : 0, pg: (o.pg || []).map((b) => b ? [b.j, b.p || ""] : 0) };
  }
  const bendaSah = (b) => Array.isArray(b) && typeof b[0] === "string" && Object.prototype.hasOwnProperty.call(BENDA, b[0]) && MODEL.M[b[0]] && (!b[1] || typeof b[1] === "string" && /^[#\w|]{1,40}$/.test(b[1])) ? [b[0], b[1] || void 0] : null;
  const dalamSah = (m) => m && typeof m === "object" ? { x: angka(m.x, 12e3), y: angka(m.y, 900), z: angka(m.z, 1200), r: angka(m.r, 7), j: m.j === 1, s: m.s === 1 || m.s === 2 ? m.s : 0, pg: Array.isArray(m.pg) ? m.pg.slice(0, 2).map(bendaSah) : [] } : null;
  function diSesi(m) {
    const dariTuan = peran === "tamu" && m.i === tuan;
    if (dariTuan && m.t === "keluar") {
      if (m.ke === AKU) {
        pamit = "";
        akhiri();
        Koin.kabar("Kamu sudah pulang dari kota temanmu.");
      }
      return;
    }
    if (!teman.has(m.i)) {
      if (peran === "tamu" && setuju.has(m.i) && teman.size < MAKS && m.t === "p" && m.o) tambah(m.i, rupaSah(m.o), namaSah(m.nama));
      else return;
    }
    const q = teman.get(m.i);
    q.dengar = performance.now();
    if (m.t === "dadah") return pergi(m.i, dariTuan ? "Kota temanmu sudah tutup. Dadah!" : (q.nama || "Satu teman") + " pulang dulu. Dadah!");
    if (m.t === "p") {
      if (m.n < q.np) return;
      q.np = m.n;
      if (m.nama !== void 0) {
        const a = namaSah(m.nama);
        if (a !== q.nama) {
          q.nama = a;
          q.label.textContent = a;
          segarPil();
        }
      }
      const d = typeof m.d === "string" && m.d.length < 20 ? m.d : "", p2 = m.p === "pulau" ? "pulau" : "kota", baru = !q.ada;
      Object.assign(q, { x: angka(m.x, 9e3), z: angka(m.z, 9e3), r: angka(m.r, 7), j: m.j === 1, m: m.m === 1, peta: p2, ada: true });
      if (q.mk !== (m.mk === 1)) {
        q.mk = m.mk === 1;
        segarMik();
      }
      q.dl = d ? dalamSah(m.dl) : null;
      if (q.d !== d || baru) {
        q.d = d;
        segarPil();
        if (!baru && namaTempat(d) && d !== kini) {
          Suara.main("kring");
          Koin.kabar(`${q.nama || "Temanmu"} masuk ke ${namaTempat(d)}. Ikut, yuk!`);
        }
      }
      if (dariTuan) {
        if (Array.isArray(m.s)) {
          setuju = new Set(m.s.slice(0, MAKS).filter((i) => typeof i === "string" && i !== AKU));
          [...teman.keys()].forEach((i) => {
            if (i !== tuan && !setuju.has(i)) hapus(i);
          });
        }
        if (m.k) {
          const r = kotaSah(m.k);
          if (JSON.stringify(r) !== JSON.stringify(window.KOTA_TAMU)) {
            window.KOTA_TAMU = r;
            if (Kota.aktif() && Kota.mana() === "kota") {
              Level.pasang();
              Mancing.pasang();
            }
          }
        }
        if (Kota.mana() !== p2) {
          S.petaKini = p2;
          if (Kota.aktif()) Kota.buka();
        }
        if (Array.isArray(m.bi) && [...bisu].join() !== m.bi.join()) aturBisu(m.bi.slice(0, MAKS).filter((i) => typeof i === "string"));
        if (m.b) terimaBintang(m.b);
        if (baru && Kota.aktif() && !d) {
          const a0 = Math.random() * 6.28;
          for (let i = 0; i < 16; i++) {
            const a = a0 + i * 0.785, R = i < 8 ? 95 : 140, x = q.x + Math.cos(a) * R, z = q.z + Math.sin(a) * R;
            if (Kota.bebas(x, z) !== null && !(Kota.W.jalan && Kota.W.jalan(x, z))) {
              Kota.pindah(x, z);
              break;
            }
          }
        }
      }
      return;
    }
    if (m.t === "v") return pesanSuara(q, m);
    if (m.t === "e" && Number.isInteger(m.e) && EMO[m.e]) return gelembung(q.balon, EMO[m.e](), "", 1);
    if (m.t === "s" && Number.isInteger(m.s) && SAPAAN[m.s]) return gelembung(q.balon, null, SAPAAN[m.s], 1);
    if (m.t === "i" && TANGKAPAN.some((a) => a.j === m.j)) {
      gelembung(q.balon, svgBenda(m.j), "", 1);
      return Koin.kabar((q.nama || "Temanmu") + " dapat " + TANGKAPAN.find((a) => a.j === m.j).nama + "!");
    }
    if (m.t === "a" && peran === "tuan" && bintang && m.no === bintang.no && Number.isInteger(m.a) && bintang.l[m.a]) ambil(m.a, false);
  }
  const ES = { iceServers: [{ urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }] }, bmik = $("#bmik"), bisu = /* @__PURE__ */ new Set();
  let mik = null, dibisukan = false, setujuMik = false, mintaMik = 0;
  function segarMik() {
    bmik.classList.toggle("nyala", !!mik);
    bmik.classList.toggle("kunci", dibisukan);
    bmik.setAttribute("aria-pressed", mik ? "true" : "false");
    bmik.setAttribute("aria-label", mik ? "Matikan mikrofon" : "Nyalakan mikrofon");
    labelku.classList.toggle("mik", !!mik);
    teman.forEach((q) => q.label.classList.toggle("mik", !!q.mk && !bisu.has(q.i)));
  }
  const tutupPc = (a) => {
    if (!a) return;
    try {
      a.pc.ontrack = null;
      a.pc.close();
    } catch (e) {
    }
    if (a.audio) {
      a.audio.srcObject = null;
    }
  }, tutupKeluar = (q) => {
    tutupPc(q.keluar);
    q.keluar = null;
  }, tutupMasuk = (q) => {
    tutupPc(q.masuk);
    q.masuk = null;
  };
  async function nyalakanMik() {
    if (mik || dibisukan) return;
    const no = ++mintaMik;
    if (!navigator.mediaDevices || !window.RTCPeerConnection) return Koin.kabar("Perangkat ini belum bisa memakai mikrofon.");
    let a;
    try {
      a = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    } catch (e) {
      return Koin.kabar("Mikrofon belum diizinkan di perangkat ini.");
    }
    if (no !== mintaMik || !bersama() || dibisukan) return a.getTracks().forEach((t) => t.stop());
    mik = a;
    a.getAudioTracks()[0].onended = matikanMik;
    segarMik();
    denyut = 0;
    jagaSuara();
    Suara.main("bip");
    Koin.kabar("Mikrofon menyala. Temanmu bisa mendengarmu.");
  }
  function matikanMik() {
    mintaMik++;
    if (mik) {
      mik.getTracks().forEach((t) => {
        t.onended = null;
        t.stop();
      });
      mik = null;
      denyut = 0;
    }
    teman.forEach(tutupKeluar);
    segarMik();
  }
  const lengkap = (pc) => new Promise((r) => {
    if (pc.iceGatheringState === "complete") return r();
    const t = setTimeout(r, 2500);
    pc.addEventListener("icegatheringstatechange", () => {
      if (pc.iceGatheringState === "complete") {
        clearTimeout(t);
        r();
      }
    });
  });
  async function panggil(q) {
    tutupKeluar(q);
    const a = q.keluar = { pc: new RTCPeerConnection(ES), id: acak(4), sejak: performance.now() };
    try {
      mik.getAudioTracks().forEach((t) => a.pc.addTrack(t, mik));
      await a.pc.setLocalDescription(await a.pc.createOffer());
      await lengkap(a.pc);
      if (q.keluar === a) kirimSesi({ t: "v", ke: q.i, a: "o", id: a.id, d: a.pc.localDescription.sdp });
    } catch (e) {
      if (q.keluar === a) tutupKeluar(q);
    }
  }
  function jagaSuara() {
    const n = performance.now();
    teman.forEach((q) => {
      if (mik) {
        const a = q.keluar, k2 = a && a.pc.connectionState;
        if (!a || k2 === "failed" || k2 === "closed" || k2 !== "connected" && n - a.sejak > 12e3) panggil(q);
      }
      if (q.masuk && (!q.mk || bisu.has(q.i)) && n - q.masuk.sejak > 4e3) tutupMasuk(q);
    });
  }
  async function pesanSuara(q, m) {
    if (m.ke !== AKU || typeof m.d !== "string" || m.d.length > 15e3 || typeof m.id !== "string" || /m=(video|application)/.test(m.d)) return;
    if (m.a === "j") {
      const a2 = q.keluar;
      if (a2 && a2.id === m.id && a2.pc.signalingState === "have-local-offer") try {
        await a2.pc.setRemoteDescription({ type: "answer", sdp: m.d });
      } catch (e) {
        tutupKeluar(q);
      }
      return;
    }
    if (m.a !== "o" || bisu.has(q.i) || !window.RTCPeerConnection) return;
    tutupMasuk(q);
    const a = q.masuk = { pc: new RTCPeerConnection(ES), sejak: performance.now(), audio: new Audio() };
    a.audio.autoplay = true;
    a.pc.ontrack = (e) => {
      if (e.track.kind !== "audio") return;
      a.audio.srcObject = e.streams[0] || new MediaStream([e.track]);
      putarSuara(a.audio);
    };
    try {
      await a.pc.setRemoteDescription({ type: "offer", sdp: m.d });
      await a.pc.setLocalDescription(await a.pc.createAnswer());
      await lengkap(a.pc);
      if (q.masuk === a) kirimSesi({ t: "v", ke: q.i, a: "j", id: m.id, d: a.pc.localDescription.sdp });
    } catch (e) {
      if (q.masuk === a) tutupMasuk(q);
    }
  }
  const putarSuara = (a) => {
    const p2 = a.play();
    if (p2 && p2.catch) p2.catch(() => addEventListener("pointerdown", () => {
      if (a.srcObject) a.play().catch(() => {
      });
    }, { once: true }));
  };
  function aturBisu(L) {
    bisu.clear();
    L.forEach((i) => bisu.add(i));
    const a = bisu.has(AKU);
    if (a !== dibisukan) {
      dibisukan = a;
      if (a) matikanMik();
      Koin.kabar(a ? "Pemilik kota mematikan mikrofonmu." : "Mikrofonmu boleh dinyalakan lagi.");
    }
    teman.forEach((q) => {
      if (bisu.has(q.i)) tutupMasuk(q);
    });
    segarMik();
  }
  bmik.onclick = () => {
    if (dibisukan) {
      Suara.main("puk");
      return Koin.kabar("Mikrofonmu sedang dimatikan pemilik kota.");
    }
    if (mik) {
      matikanMik();
      Suara.main("klik");
      return Koin.kabar("Mikrofon mati.");
    }
    if (setujuMik) return nyalakanMik();
    layar("mik");
    el.classList.add("on");
    Suara.main("klik");
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && mik) {
      matikanMik();
      Koin.kabar("Mikrofon dimatikan karena game ditinggal.");
    }
  });
  const muka = (a, b) => `<path d="M10,4 H38 Q44,4 44,10 V38 Q44,44 38,44 H10 Q4,44 4,38 V10 Q4,4 10,4Z" fill="#ffd257" stroke="#f2a93b" stroke-width="2.5"/>${a}${b}`, mt = '<rect x="13" y="16" width="6" height="9" rx="3" fill="#40305e"/><rect x="29" y="16" width="6" height="9" rx="3" fill="#40305e"/>', sv = (s) => `<svg viewBox="0 0 48 48">${s}</svg>`, mj = (d, x = "") => `<path d="${d}" fill="none" stroke="#40305e" stroke-width="3.4" stroke-linecap="round" ${x}/>`;
  const EMO = [() => sv(muka(mt, '<path d="M14,29 H34 Q33,38 24,38 Q15,38 14,29Z" fill="#c2405a"/>')), () => sv(muka(mj("M11,22 Q16,15 20,22 M28,22 Q32,15 37,22"), '<path d="M12,27 H36 Q35,39 24,39 Q13,39 12,27Z" fill="#c2405a"/><path d="M6,24 q-4,7 1,9 q5,-1 2,-9Z M42,24 q4,7 -1,9 q-5,-1 -2,-9Z" fill="#58b4f2"/>')), () => sv(muka(mt, '<ellipse cx="24" cy="34" rx="5" ry="6" fill="#c2405a"/>')), () => sv(muka(mt, mj("M16,36 Q24,28 32,36") + '<path d="M34,26 q-4,7 1,8 q5,-1 -1,-8Z" fill="#58b4f2"/>')), () => sv('<path d="M24,42 L7,25 Q2,16 9,9 Q17,4 24,13 Q31,4 39,9 Q46,16 41,25Z" fill="#ff5f8f"/>'), () => sv('<path d="M24,4 L30,17 44,18.500 33.500,28 36.500,42 24,35 11.500,42 14.500,28 4,18.500 18,17Z" fill="#ffcf3d" stroke="#f2a93b" stroke-width="2.5" stroke-linejoin="round"/>')], NAMA = ["Senang", "Tertawa", "Kaget", "Sedih", "Hati", "Bintang"];
  const SAPAAN = ["Halo!", "Ikut aku, yuk!", "Tunggu aku!", "Ayo mancing!", "Cari bintang, yuk!", "Kamu hebat!", "Terima kasih!", "Dadah!"];
  const bAku = { e: $("#baku"), t: 0 }, labelku = $("#namaku");
  function gelembung(b, gb, teks, bunyi) {
    b.e.innerHTML = gb || "";
    if (teks) b.e.textContent = teks;
    b.e.classList.toggle("teks", !!teks);
    b.t = performance.now() + 4e3;
    b.e.uk = "";
    b.e.style.animation = "none";
    b.e.offsetWidth;
    b.e.style.animation = "";
    if (bunyi) Suara.main("hai");
  }
  let kirimEmo = 0;
  function ucap(t, i) {
    if (!bersama() || performance.now() - kirimEmo < 700) return;
    kirimEmo = performance.now();
    kirimSesi(t === "e" ? { t, e: i } : { t, s: i });
    gelembung(bAku, t === "e" ? EMO[i]() : null, t === "s" ? SAPAAN[i] : "");
    Suara.main("klik");
    $("#obrolan").hidden = true;
  }
  {
    const o = $("#obrolan"), a = document.createElement("div"), b = document.createElement("div");
    a.className = "emo";
    b.className = "kata";
    EMO.forEach((f, i) => {
      const q = document.createElement("button");
      q.innerHTML = f();
      q.setAttribute("aria-label", NAMA[i]);
      q.onclick = () => ucap("e", i);
      a.append(q);
    });
    SAPAAN.forEach((t, i) => {
      const q = document.createElement("button");
      q.textContent = t;
      q.onclick = () => ucap("s", i);
      b.append(q);
    });
    o.append(a, b);
    $("#bobrol").onclick = () => {
      o.hidden = !o.hidden;
      Suara.main("klik");
    };
    $("#tiga").addEventListener("pointerdown", () => {
      o.hidden = true;
    });
  }
  let bintang = null, gBintang = [], ronde = 0;
  const kabarBintang = (n) => Koin.kabar(`Misi bareng: cari ${n} bintang bersama temanmu!`);
  function rondeBaru() {
    if (peran !== "tuan") return;
    buangBintang();
    const l = [], P = Kota.PULAU, mau = Math.min(18, 8 + teman.size * 2);
    if (!Kota.aktif() || !P) return;
    for (let i = 0; i < 140 && l.length < mau; i++) {
      const p2 = P[i % P.length], q = Kota.titik(p2.n, (Math.random() - 0.5) * 850, (Math.random() - 0.5) * 750);
      if (l.some(([x, z]) => Math.hypot(x - q.x, z - q.z) < (i < 60 ? 230 : 170))) continue;
      const j = Kota.cariJalan(q.x, q.z), e = j[j.length - 1];
      if (e && Math.hypot(e[0] - q.x, e[1] - q.z) < 60) l.push([Math.round(q.x), Math.round(q.z)]);
    }
    bintang = l.length ? { no: ++ronde, l, a: /* @__PURE__ */ new Set(), peta: Kota.mana() } : null;
    denyut = 0;
    segarPil();
    if (bintang) kabarBintang(l.length);
  }
  function terimaBintang(b) {
    if (!Number.isInteger(b.no) || !Array.isArray(b.l) || b.l.length > 18 || !Array.isArray(b.a)) return;
    if (!bintang || bintang.no !== b.no) {
      buangBintang();
      bintang = { no: b.no, l: b.l.map((q) => [angka(q && q[0], 9e3), angka(q && q[1], 9e3)]), a: /* @__PURE__ */ new Set(), peta: teman.get(tuan).peta };
      if (b.a.length >= b.l.length) {
        bintang.a = new Set(b.l.keys());
        bintang.selesai = 1;
      } else kabarBintang(b.l.length);
      segarPil();
    }
    b.a.slice(0, 18).forEach((i) => {
      if (Number.isInteger(i) && bintang.l[i]) ambil(i, false);
    });
  }
  function ambil(i, aku) {
    if (!bintang || bintang.a.has(i)) return;
    bintang.a.add(i);
    const g = gBintang[i];
    if (g && g.parent) g.parent.remove(g);
    if (aku) {
      if (peran === "tamu") {
        const no = bintang.no;
        let u = 0;
        const f = () => {
          if (bersama() && bintang && bintang.no === no && u++ < 3) {
            kirimSesi({ t: "a", no, a: i });
            setTimeout(f, 700);
          }
        };
        f();
      }
    }
    if (peran === "tuan") denyut = 0;
    Suara.main(aku ? "bip" : "kring");
    segarPil();
    if (bintang.a.size === bintang.l.length && !bintang.selesai) {
      bintang.selesai = performance.now();
      Koin.ubah(30);
      Level.tambah(10);
      Suara.main("hore");
      if (Kota.aktif()) Kota.rayakan();
      Koin.kabar("Hebat! Semua bintang ketemu. Kalian dapat 30 koin!");
      simpan();
    }
  }
  function buangBintang() {
    gBintang.forEach((g) => g && g.parent && g.parent.remove(g));
    gBintang = [];
    bintang = null;
  }
  const SELA = [[-42, 12], [42, 12], [-34, 74], [34, 74], [0, 112]];
  let jalanKu = 0, akuL = { x: 0, z: 0 };
  function buangDalam(q) {
    if (q.gd) {
      if (q.gd.g.parent) q.gd.g.parent.remove(q.gd.g);
      q.gd = null;
    }
  }
  function dalam(t, dt) {
    if (!bersama()) return;
    const sc = TIGA.panggung(), ku = S.orang.find((q) => q.utama);
    kotak = [];
    kotakNama = [];
    const a = namaku();
    if (labelku.textContent !== a) labelku.textContent = a;
    const L0 = ku && ku.tempat === kini && TIGA.isi.get(ku.id), pk = L0 ? { x: L0.g.position.x, h: L0.g.position.y, z: L0.g.position.z } : null;
    letakNama(labelku, pk, ku ? ku.u : 0, TIGA.layar, 402);
    letakBalon(bAku, pk, ku ? ku.u : 0, TIGA.layar, 430);
    teman.forEach((q) => {
      const D = q.d === kini ? q.dl : null;
      if (!D) {
        buangDalam(q);
        letakNama(q.label, null);
        letakBalon(q.balon, null);
        return;
      }
      if (!q.gd) {
        q.gd = { g: new T.Group(), m: {}, x: D.x, y: D.y, z: D.z, r: D.r, kp: "" };
        sc.add(q.gd.g);
      }
      const K = q.gd, s = SKALA[q.o.u];
      if (Math.hypot(K.x - D.x, K.z - D.z) > 900) {
        K.x = D.x;
        K.z = D.z;
      }
      const e = Math.min(1, dt * 9), jl = !D.s && (D.j || Math.hypot(D.x - K.x, D.z - K.z) > 14);
      K.x += (D.x - K.x) * e;
      K.y += (D.y - K.y) * e;
      K.z += (D.z - K.z) * e;
      const dr = D.r - K.r;
      K.r += Math.atan2(Math.sin(dr), Math.cos(dr)) * Math.min(1, dt * 11);
      const pose = D.s === 1 ? "duduk" : jl ? "jalan" + Math.floor(t / 170) % 2 : "berdiri";
      if (!K.m[pose]) {
        K.m[pose] = TIGA.orang(q.o, pose);
        K.g.add(K.m[pose]);
      }
      Object.keys(K.m).forEach((k2) => {
        K.m[k2].visible = k2 === pose;
      });
      K.g.scale.setScalar(s);
      const d = K.m[pose].children[0];
      if (D.s === 2) {
        K.g.rotation.y = Math.PI / 2;
        d.rotation.x = -Math.PI / 2;
        d.position.set(-120, 44 / s, -200);
      } else {
        K.g.rotation.y = K.r;
        d.rotation.x = 0;
        d.position.set(-120, 390, 0);
      }
      K.g.position.set(K.x, K.y + (jl ? Math.abs(Math.sin(t / 170 * Math.PI)) * 9 : 0), K.z);
      const kp = JSON.stringify(D.pg);
      if (kp !== K.kp) {
        K.kp = kp;
        (K.pg || []).forEach((g) => K.g.remove(g));
        K.pg = [];
        D.pg.forEach((b, i) => {
          if (!b) return;
          try {
            const m = BENDA[b[0]], g = TIGA.benda(...b), kk = Math.min(1.05, 110 / Math.max(m.h, m.w)) / s, p2 = tangan({ ...q.o, pose: "berdiri" }, i);
            g.scale.setScalar(kk);
            g.position.set(p2[0] - 120 - m.w / 2 * kk, 390 - p2[1] + m.h * (m.terbang ? 0.97 : 0.62) * kk, 34);
            K.pg.push(g);
            K.g.add(g);
          } catch (x) {
          }
        });
      }
      (K.pg || []).forEach((g) => {
        g.visible = D.s !== 2;
      });
      const w = { x: K.x, h: K.y, z: K.z };
      letakNama(q.label, w, q.o.u, TIGA.layar, 402);
      letakBalon(q.balon, w, q.o.u, TIGA.layar, 430);
    });
  }
  window.Mabar0 = dalam;
  const urutan = () => bersama() ? [AKU, ...teman.keys()].sort().indexOf(AKU) : 0;
  const bikut = $("#ikutteman");
  let keIkut = null;
  let diLama;
  function segarIkut() {
    const di = Kota.aktif() ? "" : kini;
    if (di !== diLama) {
      diLama = di;
      segarPil();
    }
    const q = bersama() && TIGA.on ? daftar().find((q2) => q2.d && q2.d !== kini && !q2.lambat && (Kota.PULAU || []).some((p2) => p2.n === q2.d && !p2.kunci)) : null;
    keIkut = q ? q.d : null;
    bikut.hidden = !q;
    if (q) {
      const s = `Ikut ${q.nama || "teman"} ke ${namaTempat(q.d)}`;
      if (bikut.textContent !== s) bikut.textContent = s;
    }
  }
  bikut.onclick = () => {
    const p2 = keIkut && Kota.PULAU.find((q) => q.n === keIkut);
    if (p2) Kota.masukKe(p2);
    segarIkut();
  };
  function buangModel(q) {
    buangDalam(q);
    if (q.g) q.g.forEach((g) => g.parent && g.parent.remove(g));
    if (q.joran && q.joran.parent) q.joran.parent.remove(q.joran);
    q.g = q.joran = null;
  }
  const modelJoran = () => TIGA.model("mc-joran", () => {
    for (let i = 0; i < 7; i++) k(-5 + i * 0.5, -(i + 1) * 30, 10 - i, 32, 10 - i, i < 2 ? "#a86a3c" : i % 2 ? "#ffcf3d" : "#ff8f4a", 0, { r: 2 });
    k(-9, -46, 18, 14, 18, "#58b4f2", 8, { r: 5 });
  });
  function gerakTeman(q, t, dt, P, sc, sela) {
    var _a;
    if (!q.g || q.g[0].parent !== sc) {
      buangModel(q);
      q.g = ["berdiri", "jalan0", "jalan1"].map((a) => {
        const g = TIGA.orang(q.o, a);
        g.scale.setScalar(0.72 * SKALA[q.o.u]);
        g.visible = false;
        sc.add(g);
        return g;
      });
      q.joran = modelJoran();
      q.joran.visible = false;
      sc.add(q.joran);
    }
    const di = q.ada && !q.d && q.peta === Kota.mana(), h = di ? (_a = Kota.bebas(q.x, q.z)) != null ? _a : P.h : 0, tx = q.x + sela[0], tz = q.z + sela[1];
    if (di && (!q.k || Math.hypot(q.k.x - tx, q.k.z - tz) > 700)) q.k = { x: tx, z: tz, h };
    if (!di) q.k = null;
    const K = q.k;
    let jl = false;
    if (K) {
      const s = Math.min(1, dt * 9), dx = tx - K.x, dz = tz - K.z;
      jl = q.j || Math.hypot(dx, dz) > 12;
      K.x += dx * s;
      K.z += dz * s;
      K.h += (h - K.h) * s;
    }
    q.g.forEach((g, i) => {
      g.visible = !!K && (jl ? i === 1 + Math.floor(t / 160) % 2 : !i);
      if (!K) return;
      g.position.set(K.x, K.h + (jl ? Math.abs(Math.sin(t / 160 * Math.PI)) * 8 : 0), K.z);
      const d = (jl || q.m ? q.r : ARAH) - g.rotation.y;
      g.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 12);
    });
    q.joran.visible = !!K && q.m;
    if (q.joran.visible) {
      const ux = Math.sin(q.r), uz = Math.cos(q.r), m = 0.75 + Math.sin(t / 700 + sela[0]) * 0.05;
      q.joran.position.set(K.x + uz * 24 + ux * 16, K.h + 62, K.z - ux * 24 + uz * 16);
      q.joran.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(ux * Math.sin(m), Math.cos(m), uz * Math.sin(m)).normalize());
    }
  }
  const ukur = (e, k2) => {
    if (e.uk !== k2) {
      e.uk = k2;
      e.uw = e.offsetWidth;
      e.uh = e.offsetHeight;
    }
    return [e.uw, e.uh];
  };
  let kotakNama = [];
  function letakNama(e, q, u, lay = Kota.layar, tg = 285) {
    const v = q && e.textContent && !Cerita.sibuk();
    e.hidden = !v;
    if (!v) return;
    let [x, y] = lay(new T.Vector3(q.x, q.h + tg * SKALA[u], q.z));
    if (x < -40 || x > innerWidth + 40 || y < 0 || y > innerHeight + 30) {
      e.hidden = true;
      return;
    }
    const [w, h] = ukur(e, e.textContent + e.classList.contains("mik") + innerHeight);
    for (let i = 0; i < 8; i++) {
      const k2 = kotakNama.find((k3) => Math.abs(k3[0] - x) < (k3[2] + w) / 2 + 2 && y - h < k3[1] && y > k3[1] - k3[3]);
      if (!k2) break;
      y = k2[1] - k2[3] - 2;
    }
    kotakNama.push([x, y, w, h]);
    e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`;
  }
  let kotak = [];
  function letakBalon(b, q, u, lay = Kota.layar, tg = 298) {
    const v = performance.now() < b.t && q && !Cerita.sibuk();
    b.e.hidden = !v;
    if (!v) return;
    const [x, y] = lay(new T.Vector3(q.x, q.h + tg * SKALA[u], q.z)), [w, h] = ukur(b.e, b.t + "|" + innerHeight), jepit = (v2, a, z) => Math.max(a, Math.min(z, v2)), px = jepit(x, w / 2 + 8, innerWidth - w / 2 - 8), py = jepit(y - 26, h + 8, innerHeight - 20);
    let c = null, jd = 1e9;
    const muat = (X, Y) => !kotak.some((k2) => Math.abs(k2[0] - X) < (k2[2] + w) / 2 + 2 && Y - h < k2[1] + 2 && Y > k2[1] - k2[3] - 2);
    if (muat(px, py)) c = [px, py];
    else for (let dy = -6; dy <= 4; dy++) for (let dx = -8; dx <= 8; dx++) {
      const X = px + dx * 38, Y = py + dy * 34, d = Math.hypot(dx * 38, dy * 40);
      if (d < jd && X > w / 2 + 6 && X < innerWidth - w / 2 - 6 && Y > h + 6 && Y < innerHeight - 10 && muat(X, Y)) {
        jd = d;
        c = [X, Y];
      }
    }
    c = c || [px, py];
    kotak.push([c[0], c[1], w, h]);
    b.e.style.left = c[0] + "px";
    b.e.style.top = c[1] + "px";
  }
  function gerak(t, dt, P) {
    if (Math.hypot(P.x - akuL.x, P.z - akuL.z) > 0.5) jalanKu = performance.now();
    akuL = { x: P.x, z: P.z };
    if (!bersama()) return;
    const sc = Kota.adegan(), n = performance.now();
    let im = 0;
    kotak = [];
    kotakNama = [];
    const ku = S.orang.find((q) => q.utama);
    {
      const a = namaku();
      if (labelku.textContent !== a) labelku.textContent = a;
    }
    letakNama(labelku, P, ku ? ku.u : 0);
    letakBalon(bAku, P, ku ? ku.u : 0);
    teman.forEach((q) => {
      gerakTeman(q, t, dt, P, sc, q.m ? SELA[im++ % 5] : [0, 0]);
      letakNama(q.label, q.k, q.o.u);
      letakBalon(q.balon, q.k, q.o.u);
    });
    if (peran === "tuan" && (!bintang || bintang.peta !== Kota.mana()) && n - (rondeBaru.t || 0) > 3e3) {
      rondeBaru.t = n;
      rondeBaru();
    }
    if (bintang && bintang.peta === Kota.mana()) bintang.l.forEach(([x, z], i) => {
      var _a;
      if (bintang.a.has(i)) return;
      let g = gBintang[i];
      if (!g || g.parent !== sc) {
        g = gBintang[i] = TIGA.model("mb-bintang", () => {
          k(-15, -36, 30, 30, 22, "#ffcf3d", 0, { r: 7, e: 0.55 });
          for (let j = 0; j < 5; j++) {
            const a = (j * 72 - 90) * Math.PI / 180;
            [[17, 24, 20], [31, 16, 18], [42, 9, 16]].forEach(([d, w, z2]) => k(Math.cos(a) * d - w / 2, -21 + Math.sin(a) * d - 8, w, 16, z2, "#ffcf3d", 0, { r: 4, rz: j * 72, e: 0.55 }));
          }
          k(-10, -27, 6, 10, 3, "#40305e", 13, { r: 2 });
          k(4, -27, 6, 10, 3, "#40305e", 13, { r: 2 });
        });
        g.scale.setScalar(1.6);
        g.position.set(x, 0, z);
        g.h = (_a = Kota.bebas(x, z)) != null ? _a : P.h;
        sc.add(g);
      }
      g.position.y = g.h + 38 + Math.sin(t / 300 + i) * 12;
      g.rotation.y = ARAH + Math.sin(t / 600 + i) * 0.6;
      if (Math.hypot(P.x - x, P.z - z) < 85) ambil(i, true);
    });
  }
  const pil = $("#teman"), namaTempat = (d) => {
    const p2 = (Kota.PULAU || []).find((q) => q.n === d);
    return p2 ? p2.nama : "";
  };
  let lihatKe = 0;
  function segarPil() {
    if (!teman.size) return;
    const D = daftar(), q = D[0], w = pil.querySelector(".wajah");
    D.forEach((a) => {
      let e = w.querySelector(`[data-i="${a.i}"]`);
      if (!e) {
        e = document.createElement("i");
        e.dataset.i = a.i;
        e.innerHTML = svgMuka(a.o);
        w.append(e);
      }
      e.classList.toggle("redup", a.lambat || a.d !== (Kota.aktif() ? "" : kini));
    });
    [...w.children].forEach((e) => {
      if (!teman.has(e.dataset.i)) e.remove();
    });
    pil.querySelector("b").textContent = D.length > 1 ? D.length + 1 + " pemain" : q.lambat ? "Menunggu temanmu..." : !q.ada ? "Temanmu datang..." : q.d ? namaTempat(q.d) ? "Di " + namaTempat(q.d) : (q.nama || "Temanmu") + " istirahat" : "Main bareng";
    const u = pil.querySelector("u");
    u.hidden = !bintang;
    if (bintang) u.innerHTML = EMO[5]() + bintang.a.size + "/" + bintang.l.length;
  }
  pil.onclick = () => {
    if (kini) {
      const D2 = daftar().filter((q) => q.gd);
      if (D2.length) {
        laju = 0;
        geser(D2[lihatKe++ % D2.length].gd.x - innerWidth / skala / 2 - kam);
      }
      return Suara.main("klik");
    }
    const D = daftar().filter((q) => q.k);
    if (D.length) {
      const q = D[lihatKe++ % D.length];
      Kota.lihat({ x: q.k.x, z: q.k.z });
    }
    Suara.main("klik");
  };
  const isi = el.querySelector(".isi"), tb = (t, f, c = "") => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tk " + c;
    b.textContent = t;
    b.onclick = f;
    return b;
  }, p = (t) => {
    const e = document.createElement("p");
    e.textContent = t;
    return e;
  }, kecil = (t) => {
    const e = p(t);
    e.className = "kecil";
    return e;
  }, putar = () => {
    const e = document.createElement("div");
    e.className = "putar";
    e.innerHTML = EMO[5]();
    return e;
  };
  function layar(q, pesan) {
    tahap = q;
    isi.innerHTML = "";
    $("#kabar").classList.remove("on");
    const j = el.querySelector("h2"), baris = (...a) => {
      const d = document.createElement("div");
      d.className = "mbaris";
      d.append(...a);
      return d;
    };
    j.textContent = { awal: "Main Bareng", sambung: "Membuka kotamu...", kode: "Kode Kotamu", ketik: "Ketik Kode Temanmu", cari: "Mencari kota temanmu...", izin: "Tok tok tok!", tanya: "Ada teman mau masuk!", gagal: "Yah, belum bisa", mik: "Nyalakan mikrofon?", bersama: "Kalian main bareng!" }[q];
    if (q === "awal") isi.append(p("Main bareng sampai 6 orang di satu kota."), kecil("Nama karaktermu terlihat oleh teman sekota. Pakai nama panggilan saja, ya."), baris(tb("Buka Kotaku", () => {
      Suara.main("klik");
      bukaKota();
    }, "jingga"), tb("Masuk ke Kota Teman", () => {
      Suara.main("klik");
      layar("ketik");
    }, "biru")));
    if (q === "sambung" || q === "cari") isi.append(putar(), tb("Batal", () => akhiri(), "abu"));
    if (q === "izin") isi.append(putar(), p("Tunggu temanmu membuka pintu, ya."), tb("Batal", () => akhiri(), "abu"));
    if (q === "kode") {
      const d = document.createElement("div");
      d.className = "kode";
      [...kode].forEach((c) => {
        const s = document.createElement("span");
        s.textContent = c;
        d.append(s);
      });
      isi.append(d, p("Beri tahu kode ini hanya ke teman yang kamu kenal."), baris(tb("Tutup Kota", () => akhiri(), "abu"), tb("Main sambil menunggu", () => {
        el.classList.remove("on");
        Suara.main("klik");
      }, "jingga")));
    }
    if (q === "ketik") {
      let s = "";
      const d = document.createElement("div"), a = document.createElement("div");
      d.className = "kode";
      a.className = "angka";
      const g = () => {
        d.innerHTML = "";
        for (let i = 0; i < 4; i++) {
          const e = document.createElement("span");
          e.textContent = s[i] || "";
          d.append(e);
        }
      };
      g();
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].forEach((n) => a.append(tb(String(n), () => {
        if (s.length > 3) return;
        s += n;
        g();
        Suara.main("klik");
        if (s.length === 4) setTimeout(() => tahap === "ketik" && masukKota(s), 250);
      })));
      const h = tb("Hapus", () => {
        s = s.slice(0, -1);
        g();
      }, "hps");
      a.append(h);
      isi.append(d, a);
    }
    if (q === "tanya") {
      const f = document.createElement("div");
      f.className = "tamu";
      f.innerHTML = svgMuka(calon.o);
      isi.append(f, p(calon.nama ? `Kamu kenal ${calon.nama}? Boleh masuk ke kotamu?` : "Kamu kenal? Boleh dia masuk ke kotamu?"), baris(tb("Tidak", () => izinkan(false), "abu"), tb("Boleh", () => izinkan(true), "hijau")));
    }
    if (q === "mik") isi.append(p("Suaramu akan terdengar oleh semua teman di kota ini."), kecil("Tanya ayah atau ibu dulu, ya. Kamu bisa mematikannya kapan saja."), baris(tb("Tidak jadi", () => {
      tutupPanel();
      Suara.main("tutup");
    }, "abu"), tb("Nyalakan", () => {
      setujuMik = true;
      tutupPanel();
      nyalakanMik();
    }, "hijau")));
    if (q === "gagal") isi.append(p(pesan), tb("Coba lagi", () => {
      Suara.main("klik");
      layar("awal");
    }, "jingga"));
    if (q === "bersama") {
      const d = document.createElement("div");
      d.className = "rombongan";
      teman.forEach((a) => {
        const e = document.createElement("div");
        e.innerHTML = svgMuka(a.o);
        const l = document.createElement("span");
        l.textContent = a.nama || "Teman";
        e.append(l);
        if (peran === "tuan") {
          const x = document.createElement("button");
          x.type = "button";
          x.textContent = "Keluarkan";
          x.onclick = () => keluarkan(a.i);
          const y = document.createElement("button");
          y.type = "button";
          const g = () => {
            y.textContent = bisu.has(a.i) ? "Boleh bicara" : "Bisukan";
          };
          g();
          y.onclick = () => {
            const L = [...bisu];
            aturBisu(bisu.has(a.i) ? L.filter((i) => i !== a.i) : [...L, a.i]);
            denyut = 0;
            g();
            Suara.main("klik");
          };
          e.append(y, x);
        }
        d.append(e);
      });
      isi.append(d, p(peran === "tamu" ? "Kamu sedang di kota temanmu." : teman.size < MAKS ? `Kode kotamu ${kode}. Masih bisa ${MAKS - teman.size} teman lagi.` : "Kotamu sudah penuh. Seru sekali!"), baris(tb(peran === "tuan" ? "Tutup Kota" : "Selesai", () => {
        akhiri();
        tutupPanel();
        Suara.main("tutup");
      }, "abu"), tb("Lanjut main", () => {
        tutupPanel();
        Suara.main("klik");
      }, "jingga")));
    }
  }
  $("#bmabar").onclick = () => {
    layar(calon ? "tanya" : bersama() ? "bersama" : peran === "tuan" && kunci ? "kode" : "awal");
    el.classList.add("on");
    Suara.main("buka");
  };
  $("#mbtutup").onclick = () => {
    if (tahap === "tanya") return izinkan(false);
    if (["sambung", "cari", "izin"].includes(tahap)) akhiri();
    el.classList.remove("on");
    Suara.main("tutup");
  };
  setInterval(() => {
    if (calon && performance.now() - calon.lihat > 9e3) lupakanCalon();
  }, 2e3);
  addEventListener("pagehide", () => {
    if (bersama()) kirimPamit();
  });
  return { gerak, urutan, ikan: (j) => {
    if (bersama()) kirimSesi({ t: "i", j });
  }, bersama, tamu: () => !!window.KOTA_TAMU, akhiri, keadaan: () => {
    var _a;
    return { peran, kode, tahap, semua: daftar(), teman: daftar()[0], kabur: (_a = daftar()[0]) == null ? void 0 : _a.k, bintang, tersambung: jalur.map((j) => j.siap()) };
  }, rupaSah, ucap, suara: () => ({ mik: !!mik, dibisukan, keluar: daftar().map((q) => q.keluar && q.keluar.pc), masuk: daftar().map((q) => q.masuk && q.masuk.pc) }) };
})();
