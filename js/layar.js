const IK = (isi) => `<svg viewBox="0 0 48 48" aria-hidden="true">${isi}</svg>`;
const g5 = (d) => L(d, "#fff", 5);
const IKON = {
  simpanan: IK(R(7, 9, 34, 11, 4, "#fff") + R(10, 22, 28, 18, 4, "#fff") + R(18, 26, 12, 5, 2.5, "#6a5a94")),
  peta: IK(g5("M8,24 L24,9 L40,24 M13,22 L13,39 L35,39 L35,22")),
  orang: IK(C(24, 16, 8, "#fff") + P("M8,42 Q8,27 24,27 Q40,27 40,42Z", "#fff")),
  tas: IK(P("M9,20 L39,20 L42,42 L6,42Z", "#fff", 'stroke="#fff" stroke-width="3" stroke-linejoin="round"') + g5("M16,20 Q16,7 24,7 Q32,7 32,20")),
  bulan: IK(P("M30,7 A18,18 0 1 0 41,31 A15,15 0 0 1 30,7Z", "#fff")),
  matahari: IK(C(24, 24, 9, "#fff") + g5("M24,5 L24,8 M24,40 L24,43 M5,24 L8,24 M40,24 L43,24 M11,11 L13,13 M35,35 L37,37 M37,11 L35,13 M13,35 L11,37")),
  kuas: IK(R(8, 8, 28, 13, 4, "#fff") + g5("M36,14 L41,14 L41,25 L24,25 L24,31") + R(20, 30, 8, 13, 3, "#fff")),
  gerigi: IK(g5("M8,14 L40,14 M8,24 L40,24 M8,34 L40,34")),
  suara: IK(P("M8,18 L16,18 L26,9 L26,39 L16,30 L8,30Z", "#fff") + g5("M32,17 Q37,24 32,31")),
  bisu: IK(P("M8,18 L16,18 L26,9 L26,39 L16,30 L8,30Z", "#fff") + g5("M32,19 L41,29 M41,19 L32,29")),
  musik: IK(g5("M17,35 L17,12 L36,8 L36,30") + C(12, 35, 6, "#fff") + C(31, 31, 6, "#fff")),
  musikmati: IK(g5("M17,35 L17,12 L36,8 L36,30") + C(12, 35, 6, "#fff") + C(31, 31, 6, "#fff") + L("M8,8 L41,41", "#ff6f7d", 5)),
  sapu: IK(g5("M37,7 L23,24") + P("M23,20 L30,27 L20,42 L6,32Z", "#fff")),
  penuh: IK(g5("M8,18 L8,8 L18,8 M30,8 L40,8 L40,18 M40,30 L40,40 L30,40 M18,40 L8,40 L8,30")),
  cek: IK(L("M10,26 L20,36 L39,13", "#fff", 7)),
  silang: IK(L("M12,12 L36,36 M36,12 L12,36", "#fff", 7)),
  putarki: IK(g5("M12,30 A14,14 0 1 0 14,13 M14,5 L14,14 L23,14")),
  putarka: IK(g5("M36,30 A14,14 0 1 1 34,13 M34,5 L34,14 L25,14")),
  dekat: IK(L("M24,10 L24,38 M10,24 L38,24", "#fff", 6)),
  jauh: IK(L("M10,24 L38,24", "#fff", 6)),
  dadu: IK(R(7, 7, 34, 34, 9, "#fff") + [[16, 16], [32, 16], [24, 24], [16, 32], [32, 32]].map((p) => C(p[0], p[1], 3.6, "#ff8fc4")).join("")),
  hapus: IK(g5("M9,14 L39,14 M19,8 L29,8") + P("M12,17 L36,17 L34,42 L14,42Z", "#fff")),
  pensil: IK(P("M8,40 L11,29 L32,8 L40,16 L19,37Z", "#fff", 'stroke="#fff" stroke-width="2" stroke-linejoin="round"')),
  tambah: IK(L("M24,10 L24,38 M10,24 L38,24", "#fff", 7))
};
document.querySelectorAll("[data-ikon]").forEach((b) => {
  b.innerHTML = IKON[b.dataset.ikon];
});
const UI = window.UI = (() => {
  const di = (e, el) => {
    e = e._asli || e;
    const r = el.getBoundingClientRect();
    return e.clientX > r.left - 14 && e.clientX < r.right + 14 && e.clientY > r.top - 14 && e.clientY < r.bottom + 14;
  };
  let panel = null;
  const laci = $("#laci");
  function tutupPanel() {
    panel = null;
    laci.classList.remove("on");
    $("#menu").classList.remove("on");
    $("#pensil").hidden = true;
  }
  function kartu(isi, label) {
    const b = document.createElement("button");
    b.className = "kartu";
    b.innerHTML = isi;
    if (label) {
      const s = document.createElement("span");
      s.textContent = label;
      b.append(s);
    }
    return b;
  }
  function bisaTarik(b, ambil) {
    b.addEventListener("pointerdown", (e) => {
      const y0 = e.clientY, id = e.pointerId;
      let sudah = false;
      const mv = (q) => {
        if (q.pointerId !== id || sudah || y0 - q.clientY < 22) return;
        sudah = true;
        bersih();
        const J = ambil(...kedunia(q));
        if (!J) return;
        try {
          elD.setPointerCapture(id);
        } catch (x) {
        }
        Object.assign(J, { x0: q.clientX, y0: q.clientY, x: q.clientX, y: q.clientY, wx: q.clientX / skala + kam, wy: q.clientY / skala });
        jari.set(id, J);
        mulaiSeret(J);
        pindah(J);
      };
      const up = (q) => {
        if (q.pointerId !== id) return;
        bersih();
        if (!sudah && q.type === "pointerup" && Math.abs(q.clientX - e.clientX) < 12) {
          const J = ambil(kam + innerWidth / skala / 2 + (Math.random() - 0.5) * 160, 720);
          if (J) J.n === "orang" ? taruhOrang(J.o) : jatuhkan(J.o);
        }
      };
      const bersih = () => {
        removeEventListener("pointermove", mv, true);
        removeEventListener("pointerup", up, true);
        removeEventListener("pointercancel", up, true);
      };
      addEventListener("pointermove", mv, true);
      addEventListener("pointerup", up, true);
      addEventListener("pointercancel", up, true);
    });
  }
  function orang() {
    if (panel !== "orang") return;
    laci.innerHTML = "";
    const t = kartu(IKON.tambah);
    t.classList.add("baru");
    t.setAttribute("aria-label", "Karakter baru");
    t.onclick = () => {
      tutupPanel();
      Dandan.buka(null);
    };
    laci.append(t);
    [...S.orang].filter((o) => !o.tamu).sort((a, b) => (b.utama || 0) - (a.utama || 0)).forEach((o) => {
      const b = kartu(svgMuka(o), o.nama);
      if (o.tempat === kini) b.classList.add("ada");
      laci.append(b);
      bisaTarik(b, (x, y) => {
        var _a;
        if (o.angkat) return null;
        if (o.tempat === kini) {
          bangun(o);
          (_a = elO.get(o.id)) == null ? void 0 : _a.remove();
        }
        o.tempat = kini;
        o.kursi = null;
        o.tidur = false;
        o.pose = "berdiri";
        o.x = x;
        o.y = y + 120;
        pasangOrang(o);
        tutupPanel();
        return { n: "orang", o };
      });
    });
  }
  function tas() {
    $("#btas").dataset.n = S.tas.length || "";
    if (panel !== "tas") return;
    laci.innerHTML = "";
    if (!S.tas.length) laci.append(buat("kosong", "Tarik benda ke tas untuk dibawa ke tempat lain"));
    S.tas.forEach((q) => {
      const b = kartu(svgBenda(q.j, q.p).replace(/width="[\d.]+" height="[\d.]+"/, ""));
      laci.append(b);
      bisaTarik(b, (x, y) => {
        S.tas = S.tas.filter((z) => z !== q);
        const o = { id: q.id, j: q.j, p: q.p, x, y: y + 30 };
        daftar().push(o);
        pasangBenda(o);
        tutupPanel();
        tas();
        return { n: "benda", o };
      });
    });
  }
  function buka(n) {
    const sama = panel === n;
    tutupPanel();
    if (sama) return;
    panel = n;
    laci.classList.add("on");
    laci.scrollLeft = 0;
    n === "orang" ? orang() : tas();
    Suara.main("klik");
  }
  function malam() {
    S.malam = !S.malam;
    Suara.main("lampu");
    terapkan();
    simpan();
  }
  function terapkan() {
    document.body.classList.toggle("malam", !!S.malam);
    $("#bmalam").innerHTML = S.malam ? IKON.matahari : IKON.bulan;
    if (window.TIGA && TIGA.atur) TIGA.atur(S.tiga !== false);
    $("#b3d").textContent = S.tiga === false ? "2D" : "3D";
    $("#kamera").hidden = $("#analog").hidden = S.tiga === false;
    $("#bsuara").innerHTML = S.suara ? IKON.suara : IKON.bisu;
    $("#bmusik").innerHTML = S.musik ? IKON.musik : IKON.musikmati;
  }
  function ruang() {
    const r = $("#ruang"), a = TEMPAT[kini].ruang;
    r.innerHTML = "";
    $("#bkuas").hidden = !!TEMPAT[kini].luar;
    if (a.length < 2) return;
    const wakil = { kamar: "kasur", mandi: "bak", tamu: "sofa", dapur: "kulkas", atrium: "airmancur", baju: "gantungan", mainan: "rakmain", hewan: "rakhewan", makan: "rakmakan" };
    a.forEach((q) => {
      const m = PERABOT[wakil[q.n]], b = document.createElement("button");
      b.setAttribute("aria-label", q.n);
      b.innerHTML = `<svg viewBox="0 0 ${m.w} ${m.h}">${m.g({})}${m.depan ? m.depan({}) : ""}</svg>`;
      b.onclick = () => {
        Suara.main("wus");
        const dari = kam, ke = Math.max(0, Math.min(lebar - innerWidth / skala, q.x + q.w / 2 - innerWidth / skala / 2));
        laju = 0;
        animasi(500, (k) => {
          kam = dari + (ke - dari) * (1 - (1 - k) ** 3);
          geser(0);
        });
      };
      r.append(b);
    });
  }
  let tp;
  function pensil(o) {
    const b = $("#pensil"), [x, y] = dunia(o, 120, -40);
    b.hidden = false;
    b.style.left = Math.max(44, Math.min(innerWidth - 44, (x - kam) * skala + 100 * SKALA[o.u] * skala)) + "px";
    b.style.top = Math.max(100, y * skala + 20) + "px";
    const q = TIGAon() && TIGA.kepala(o);
    if (q) {
      b.style.left = Math.max(44, Math.min(innerWidth - 44, q[0])) + "px";
      b.style.top = Math.max(100, q[1]) + "px";
    }
    b.onclick = () => {
      b.hidden = true;
      Dandan.buka(o);
    };
    clearTimeout(tp);
    tp = setTimeout(() => {
      b.hidden = true;
    }, 3500);
  }
  function tanya(teks, ya) {
    const t = $("#tanya");
    t.querySelector("p").textContent = teks;
    t.classList.add("on");
    $("#tya").onclick = () => {
      t.classList.remove("on");
      ya();
    };
    $("#ttidak").onclick = () => t.classList.remove("on");
  }
  return { tutupPanel, orang, tas, malam, ruang, pensil, buka, terapkan, tanya, kenaTas: (e) => di(e, $("#btas")), kenaOrang: (e) => di(e, $("#borang")) };
})();
const Dandan = (() => {
  let o, asli, tab = "rambut";
  const muka = "-14 -58 268 268", badan = "10 170 220 230", kakiK = "40 262 160 145", semua = "-20 -60 280 470";
  const TAB = {
    tubuh: { ik: (x) => ({ ...x }), kotak: semua, pilihan: () => SKALA.map((s, i) => ({ u: i })), sama: (d) => o.u === d.u, warna: [["kulit", KULIT, 1]] },
    rambut: { kotak: "-14 -58 268 290", pilihan: () => Object.keys(RAMBUT).map((k) => ({ rambut: k })), warna: [["wr", WARNA_RAMBUT]] },
    mata: { kotak: "50 88 140 80", pilihan: () => Object.keys(MATA).map((k) => ({ mata: k })), warna: [["wm", WARNA_MATA]] },
    mulut: { kotak: "60 130 120 70", pilihan: () => Object.keys(MULUT).map((k) => ({ mulut: k })), warna: [["bibir", ["", "#ff4f7d", "#d9506f", "#ff8f7a", "#b0487f", "#a57cf0"]]] },
    riasan: { kotak: "30 80 180 125", pilihan: () => Object.keys(RIASAN).map((k) => ({ riasan: k })), warna: [] },
    atas: { kotak: badan, pilihan: () => Object.keys(ATASAN).map((k) => ({ atas: k })), warna: [["wa", WARNA], ["wx", WARNA]] },
    bawah: { kotak: "30 255 180 145", pilihan: () => Object.keys(BAWAHAN).map((k) => ({ bawah: k, atas: ATASAN[o.atas].gaun ? "kaos" : o.atas })), sama: (d) => o.bawah === d.bawah && !ATASAN[o.atas].gaun, warna: [["wb", WARNA]] },
    sepatu: { kotak: "60 310 120 95", pilihan: () => Object.keys(SEPATU).map((k) => ({ sepatu: k })), warna: [["ws", WARNA]] },
    topi: { kotak: muka, pilihan: () => Object.keys(TOPI).map((k) => ({ topi: k })), warna: [["wt", WARNA]] },
    kaca: { kotak: "20 60 200 145", pilihan: () => Object.keys(KACAMATA).map((k) => ({ kaca: k })), warna: [["wk", WARNA]] }
  };
  const lihat = (d, k) => `<svg viewBox="${k}">${gambarOrang({ ...o, pg: [], busa: 0, ...d }, "berdiri", { bayangan: false })}</svg>`;
  const contohTab = { tubuh: {}, rambut: { rambut: "kuncirdua", topi: "tanpa" }, mata: { mata: "besar", kaca: "tanpa" }, mulut: { mulut: "ketawa" }, riasan: { riasan: "hati" }, atas: { atas: "hati" }, bawah: { bawah: "rok", atas: "kaos" }, sepatu: { sepatu: "sneaker" }, topi: { topi: "mahkota" }, kaca: { kaca: "hati" } };
  function pratinjau(joget) {
    const e = $("#boneka");
    e.innerHTML = `<div class="isi">${svgOrang({ ...o, pg: [] }, joget ? "lambai" : "berdiri", "-40 -80 320 490")}</div>`;
    e.style.setProperty("--u", 0.82 + o.u * 0.09);
    if (joget) goyang(e, pilih(["joget", "lompat"]));
  }
  let antre = [], jalan = 0;
  const isi = (b, d, k, gaya) => {
    antre.push([b, d, k, gaya]);
    if (!jalan) {
      jalan = 1;
      requestAnimationFrame(kerja);
    }
  };
  function kerja() {
    const t = performance.now();
    while (antre.length && performance.now() - t < 14) {
      const [b, d, k, gaya] = antre.shift();
      if (!b.isConnected) continue;
      b.innerHTML = lihat(d, k);
      if (gaya) b.firstChild.style.transform = gaya;
    }
    if (antre.length) requestAnimationFrame(kerja);
    else jalan = 0;
  }
  let tabLama;
  function gambarTab() {
    const t = $("#tabs");
    t.innerHTML = "";
    Object.keys(TAB).forEach((k) => {
      const b = document.createElement("button");
      b.className = k === tab ? "on" : "";
      b.setAttribute("aria-label", k);
      isi(b, contohTab[k], TAB[k].kotak);
      b.onclick = () => {
        tab = k;
        Suara.main("klik");
        gambarTab();
        gambarPilihan();
        $("#pilihan").scrollTop = 0;
      };
      t.append(b);
    });
  }
  function gambarPilihan() {
    const q = TAB[tab], p = $("#pilihan"), w = $("#warna"), gulir = p.scrollTop, lama = tabLama === tab ? [...p.children].map((x) => x.innerHTML) : [];
    tabLama = tab;
    antre = antre.filter((x) => !p.contains(x[0]));
    p.innerHTML = "";
    w.innerHTML = "";
    const buang = { rambut: { topi: "tanpa" }, mata: { kaca: "tanpa" }, riasan: { kaca: "tanpa" }, atas: { rambut: "cepak", topi: "tanpa" } }[tab] || {};
    q.pilihan().forEach((d, no) => {
      const b = document.createElement("button"), k = Object.keys(d)[0];
      b.className = (q.sama ? q.sama(d) : o[k] === d[k]) ? "on" : "";
      b.setAttribute("aria-label", `${k} ${d[k]}`);
      b.innerHTML = lama[no] || "";
      isi(b, { ...buang, ...d }, q.kotak, tab === "tubuh" ? `scale(${0.6 + d.u * 0.2})` : "");
      b.onclick = () => {
        Object.assign(o, d);
        Suara.main("taruh");
        pratinjau(1);
        gambarPilihan();
      };
      p.append(b);
    });
    q.warna.forEach(([k, daftarW, idx]) => {
      const r = buat("baris");
      daftarW.forEach((c, i) => {
        const b = document.createElement("button"), v = idx ? i : c;
        b.style.background = c || "#a5414f";
        b.className = o[k] === v ? "on" : "";
        b.setAttribute("aria-label", "warna " + (i + 1));
        b.onclick = () => {
          o[k] = v;
          Suara.main("klik");
          pratinjau();
          gambarPilihan();
        };
        r.append(b);
      });
      w.append(r);
    });
    p.scrollTop = gulir;
  }
  function segarkan() {
    pratinjau(1);
    gambarTab();
    gambarPilihan();
  }
  function buka(x) {
    asli = x;
    o = x ? { ...x } : { id: idBaru(), nama: "", tempat: null, x: 0, y: 800, pose: "berdiri", pg: [null, null], ...orangAcak() };
    tab = "rambut";
    $("#nama").value = o.nama || "";
    $("#dhapus").hidden = !x || !!x.utama;
    $("#dandan").classList.add("on");
    segarkan();
    Suara.main("sihir");
  }
  let pertama = false;
  function awal() {
    pertama = true;
    asli = null;
    tab = "rambut";
    o = { id: idBaru(), nama: "", utama: 1, tempat: "rumah", x: 640, y: 845, pose: "berdiri", pg: [null, null], ...orangAcak(), u: 0, topi: "tanpa", kaca: "tanpa", mulut: "senyum", wx: "#ffffff" };
    $("#nama").value = "";
    $("#nama").placeholder = "Nama karakter";
    $("#dhapus").hidden = true;
    $("#dbatal").hidden = !Simpanan.bisaBatal();
    $("#catatan").textContent = "Pakai nama khayalan ya, bukan nama asli." + (Pendaftar.aktif() ? " Nama ini dikirim ke pembuat game." : "");
    $("#dandan").classList.add("on", "awal");
    segarkan();
  }
  $("#boneka").onclick = () => {
    Suara.main("tawa");
    pratinjau(1);
  };
  $("#dacak").onclick = () => {
    Object.assign(o, orangAcak(), { u: o.u });
    Suara.main("hore");
    segarkan();
  };
  $("#dbatal").onclick = () => {
    $("#dandan").classList.remove("on");
    if (pertama) {
      pertama = false;
      $("#dandan").classList.remove("awal");
      $("#nama").placeholder = "Nama";
      Simpanan.batal();
      return;
    }
    Suara.main("tutup");
  };
  $("#dhapus").onclick = () => UI.tanya("Hapus karakter ini?", () => {
    var _a;
    if (asli.kursi) bangun(asli);
    (asli.pg || []).forEach((b) => {
      if (b && S.tas.length < 24) S.tas.push(b);
    });
    S.orang = S.orang.filter((q) => q !== asli);
    (_a = elO.get(asli.id)) == null ? void 0 : _a.remove();
    elO.delete(asli.id);
    $("#dandan").classList.remove("on");
    UI.tas();
    simpan();
  });
  $("#dok").onclick = () => {
    o.nama = $("#nama").value.trim();
    $("#nama").blur();
    $("#dandan").classList.remove("on");
    if (pertama) {
      pertama = false;
      $("#dandan").classList.remove("awal");
      $("#nama").placeholder = "Nama";
      $("#dbatal").hidden = false;
      S.orang.unshift(o);
      simpanKini();
      Pendaftar.kirim();
      Suara.musik(S.musik);
      Suara.main("hore");
      peta();
      const e = $(".warga");
      if (e) setTimeout(() => goyang(e, "lompat"), 900);
      return;
    }
    if (asli) {
      const { x, y, pose, pg, kursi, dk, tidur, tempat } = asli;
      Object.assign(asli, o, { x, y, pose, pg, kursi, dk, tidur, tempat });
      if (kursi && pose === "duduk") {
        const f = perabot.find((q) => q.id === kursi), k = f && (f.m.duduk || f.m.ayun)[dk];
        if (k) asli.y = f.atas + k[1] + 94 * SKALA[o.u];
      }
      gambarO(asli);
      letakOrang(asli);
      pakai(asli);
    } else {
      S.orang.push(o);
      if (kini) {
        o.tempat = kini;
        o.x = kam + innerWidth / skala / 2;
        o.y = 840;
        pasangOrang(o);
        taruhOrang(o);
        pakai(o);
      }
    }
    simpan();
  };
  return { buka, awal };
})();
const BANGUNAN = ["rumah", "eskrim", "salon", "mall", "toko", "taman"];
const TATA = {
  datar: { w: 1600, h: 900, u: 0.7, b: [[140, 640], [390, 640], [640, 640], [945, 640], [1235, 640], [1480, 640]], o: [[800, 868, 330], [575, 872, 255], [1030, 872, 270], [390, 868, 225], [1215, 868, 240], [215, 872, 260]], a: [["kucing", 688, 878], ["anjing", 920, 882], ["kelinci", 1330, 874]] },
  tegak: { w: 900, h: 1400, u: 0.8, b: [[225, 560], [675, 560], [225, 830], [675, 830], [225, 1095], [675, 1095]], o: [[450, 1370, 360], [215, 1366, 270], [690, 1366, 290]], a: [["kucing", 325, 1376], ["anjing", 575, 1380]] }
};
let tataKini;
function tataPeta() {
  const tegak = innerHeight > innerWidth * 1.05, t = TATA[tegak ? "tegak" : "datar"], s = Math.min(innerWidth / t.w, innerHeight / t.h * (tegak ? 0.9 : 1)), K = $("#kota");
  K.style.cssText = `width:${t.w}px;height:${t.h}px;transform:scale(${s});left:${(innerWidth - t.w * s) / 2}px`;
  return [t, tegak];
}
function gambarKota() {
  const [t, tegak] = tataPeta(), K = $("#kota"), latar = ambilGbr("latar", "kota", { w: t.w, tegak: tegak ? 1 : void 0 });
  tataKini = tegak;
  K.innerHTML = latar ? `<svg class="tanah" width="${t.w}" height="${t.h}" viewBox="0 0 ${t.w} ${t.h}">${imgGbr(latar)}</svg>` : "";
  const aw = $(".langit"), g = [0, 1].map((i) => ambilGbr("latar", "awan", { w: 0, i }));
  if (g[0]) aw.innerHTML = [[4, 20, 0, 13], [76, 15, 1, 11], [88, 34, 0, 9], [15, 40, 1, 8]].map(([x, y, i, w], n) => `<svg class="awan ${n % 2 ? "b" : ""}" style="left:${x}%;top:${y}%;width:max(${w}vw,${w}vh)" viewBox="${g[i].x} ${g[i].y} ${g[i].w} ${g[i].h}">${imgGbr(g[i])}</svg>`).join("");
  const taruh = (kls, nama, x, y, w, h, isi, i) => {
    const b = document.createElement("button");
    b.className = kls;
    b.setAttribute("aria-label", nama);
    b.style.cssText = `left:${x - w / 2}px;top:${y - h}px;width:${w}px;height:${h}px;animation-delay:${i * 0.07}s`;
    b.innerHTML = isi;
    K.append(b);
    return b;
  };
  BANGUNAN.forEach((k, i) => {
    const b = taruh("gedung", k, ...t.b[i], 376 * t.u, 380 * t.u, `<svg viewBox="${k === "mall" || k === "eskrim" ? "-84 -86 468 382" : "-16 -44 336 340"}">${gbrPerabot("b_" + k) || ""}</svg>`, i);
    b.onclick = () => {
      Suara.musik(S.musik);
      Suara.main("buka");
      $("#peta").classList.remove("on");
      $("#kontrol").hidden = false;
      masuk(k);
    };
  });
  const orang = [...S.orang].sort((a, b) => (b.utama || 0) - (a.utama || 0)).slice(0, t.o.length);
  orang.forEach((o, i) => {
    const [x, y, h] = t.o[i], b = taruh("warga", o.nama || "tokoh", x, y + 14 * h / 476, h * 300 / 476, h, `<div class="isi">${svgOrang({ ...o, pg: [] }, i % 3 ? "berdiri" : "lambai", "-34 -70 300 476")}</div>`, 4 + i);
    b.onclick = () => {
      Suara.musik(S.musik);
      Suara.main("hai");
      goyang(b, pilih(["lompat", "joget"]));
    };
  });
  t.a.forEach(([j, x, y], i) => {
    const m = BENDA[j], b = taruh("warga hewan", j, x, y, m.w * 0.8, m.h * 0.8, `<div class="isi">${svgBenda(j)}</div>`, 9 + i);
    b.onclick = () => {
      Suara.main(m.bunyi);
      goyang(b, "lompat");
    };
  });
  if (!K.dataset.siap) {
    const u = [...new Set([...K.querySelectorAll("image")].map((q) => q.getAttribute("href")))], buka = () => {
      if (!K.dataset.siap) {
        K.dataset.siap = 1;
        K.classList.add("siap");
        setTimeout(muatSemua, 400);
      }
    };
    Promise.all(u.map((q) => {
      const m = new Image();
      m.src = q;
      return m.decode().catch(() => {
      });
    })).then(buka);
    setTimeout(buka, 4e3);
  }
}
function muatSemua() {
  const k = Object.keys(GBR).filter((q) => q !== "v");
  let i = 0;
  const urut = k.filter((q) => /^p_(kasur|bak|sofa|kulkas)(_depan)?$/.test(q)).concat(k.filter((q) => q[0] === "l")).concat(k.filter((q) => q[0] !== "l"));
  const satu = () => {
    if (i >= urut.length) return;
    const m = new Image();
    m.onload = m.onerror = satu;
    m.src = `aset/balok/${urut[i++]}.webp?v=${GBR.v}`;
  };
  satu();
  satu();
  satu();
}
$("#peta h1").onclick = () => {
  Suara.main("klik");
  Sampul.buka();
};
function peta() {
  Kerja.selesai();
  if (kini) {
    simpanKini();
    kini = null;
  }
  UI.tutupPanel();
  $("#peta").classList.add("on");
  $("#kontrol").hidden = true;
  gambarKota();
  if (!Kota.buka()) Kota.tutup();
  if (!S.orang.some((o) => o.utama)) Dandan.awal();
}
window.addEventListener("resize", () => {
  if (!kini) innerHeight > innerWidth * 1.05 === tataKini ? tataPeta() : gambarKota();
});
setInterval(() => {
  if (!kini && !document.hidden) document.querySelectorAll(".warga").forEach((e) => {
    if (Math.random() < 0.35) {
      e.classList.add("kedip");
      setTimeout(() => e.classList.remove("kedip"), 150);
    }
  });
}, 1300);
$("#bpeta").onclick = () => {
  Suara.main("klik");
  kini ? peta() : Sampul.buka();
};
$("#borang").onclick = () => UI.buka("orang");
$("#btas").onclick = () => UI.buka("tas");
$("#bmalam").onclick = UI.malam;
$("#bmenu").onclick = () => {
  const on = $("#menu").classList.contains("on");
  UI.tutupPanel();
  $("#menu").classList.toggle("on", !on);
};
$("#bsuara").onclick = () => {
  S.suara = !S.suara;
  UI.terapkan();
  Suara.main("klik");
  simpan();
};
$("#b3d").onclick = () => {
  S.tiga = S.tiga === false;
  Suara.main("klik");
  UI.terapkan();
  simpan();
  if (!kini) peta();
};
document.querySelectorAll("#kamera button").forEach((b) => {
  b.onclick = () => {
    const k = b.dataset.k;
    k === "ki" ? TIGA.putar(0.4) : k === "ka" ? TIGA.putar(-0.4) : TIGA.zoom(k === "dekat" ? 0.8 : 1.25);
    Suara.main("klik");
  };
});
$("#bmusik").onclick = () => {
  S.musik = !S.musik;
  Suara.musik(S.musik);
  UI.terapkan();
  simpan();
};
$("#bkuas").onclick = () => {
  var _a;
  const t = kam + innerWidth / skala / 2, r = TEMPAT[kini].ruang.find((q) => t < q.x + q.w) || TEMPAT[kini].ruang[0];
  S.tema[r.n] = (((_a = S.tema[r.n]) != null ? _a : r.tema) + 1) % DINDING.length;
  if (S.tema[r.n] === r.tema) delete S.tema[r.n];
  gambarRuang(r);
  Suara.main("sihir");
  simpan();
};
$("#bsapu").onclick = () => {
  UI.tutupPanel();
  UI.tanya("Rapikan tempat ini seperti semula?", () => {
    S.benda[kini] = bendaAwal(kini);
    TEMPAT[kini].perabot.forEach((p) => delete S.st[p[0]]);
    const k = kam;
    masuk(kini);
    kam = k;
    geser(0);
    Suara.main("hore");
  });
};
muat();
S.orang.forEach((o) => {
  delete o.angkat;
  if (o.pose === "angkat") o.pose = "berdiri";
});
Object.values(S.benda).forEach((a) => a.forEach((b) => delete b.angkat));
UI.terapkan();
UI.tas();
