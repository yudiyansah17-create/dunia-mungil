const Sampul = (() => {
  const T = window.THREE, el = $("#sampul");
  let sc, cam, atas, melayang = [], pita = [], hidup = [], tokoh, kunciTokoh, kilau, sorot, nyala = false;
  const BAWAAN = { kulit: 1, u: 0, rambut: "kuncirdua", wr: "#8a5230", mata: "besar", wm: "#7a4a2a", mulut: "ketawa", bibir: "", riasan: "pipi", atas: "hati", wa: "#ffd257", wx: "#ff6f9f", bawah: "jeans", wb: "#5a78e8", sepatu: "sneaker", ws: "#ff6f7d", topi: "pita", wt: "#ff6f7d", kaca: "tanpa", wk: "#ff6f9f", pg: [] };
  const TERBANG = [["beruang"], ["donat", "#ff9fcb"], ["mobil", "#ff6f7d"], ["balok", "#58b4f2|B"], ["eskrim", "#a9e8dc"], ["robot"], ["apel"], ["bola"], ["balok", "#ff6f7d|A"], ["pesawat"], ["stroberi"], ["bebek"], ["gitar"], ["kueultah"], ["balok", "#8ed46b|C"], ["burger"]];
  const { k, muka, pola } = Balok;
  function cahaya(w, s) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d"), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, w + "dd");
    g.addColorStop(0.35, w + "55");
    g.addColorStop(1, w + "00");
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    const p = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), blending: T.AdditiveBlending, depthWrite: false, transparent: true }));
    p.scale.set(s, s, 1);
    return p;
  }
  function siapkan() {
    if (sc) return;
    sc = new T.Scene();
    cam = new T.PerspectiveCamera(30, 1, 100, 6e3);
    sc.add(new T.HemisphereLight("#b9b4ff", "#8a5a94", 1.55));
    sorot = new T.DirectionalLight("#ffe0b0", 2.5);
    sorot.position.set(-650, 1250, 1100);
    sorot.target.position.set(400, 150, 0);
    sorot.castShadow = true;
    sorot.shadow.mapSize.set(2048, 2048);
    sorot.shadow.bias = -6e-4;
    sorot.shadow.normalBias = 3;
    Object.assign(sorot.shadow.camera, { left: -1100, right: 1100, top: 900, bottom: -700, near: 100, far: 3500 });
    sc.add(sorot, sorot.target);
    kilau = new T.PointLight("#ffc45a", 13e4, 1100, 2);
    kilau.position.set(430, 330, 130);
    sc.add(kilau);
    sc.add(TIGA.model("s-lantai", () => {
      for (let j = 0; j < 7; j++) for (let i = 0; i < 24; i++) k(-1600 + i * 150, (i * 7 + j * 3) % 4 ? 0 : -4, 150, 40, 100, ["#7fd07a", "#72c56f", "#8bdb84"][(i * 2 + j) % 3], -260 + j * 100, { r: 8 });
      for (let i = 0; i < 24; i++) {
        k(-1600 + i * 150, 34, 150, 90, 60, i % 2 ? "#a86d4c" : "#9c6345", 350, { r: 10 });
        k(-1600 + i * 150, 118, 150, 1300, 50, i % 2 ? "#6f4660" : "#673f59", 340, { r: 10 });
        if (i % 3 === 0) k(-1560 + i * 150, 60, 44, 28, 8, "#c08a63", 380, { r: 5 });
      }
      for (let i = 0; i < 9; i++) k(110 + i * 84, -9, 74, 14, 84, i % 2 ? "#ffe3b8" : "#f7d29c", 290 + i % 2 * 14, { r: 7 });
      [[-60, 300], [10, 40], [-170, 120], [-330, 260], [-520, 60], [-690, 280], [930, 90], [300, -200], [560, 330], [960, 300]].forEach(([x, z], i) => {
        k(x - 3, -34, 6, 36, 6, "#4fa85a", z, { r: 1 });
        pola("bunga", x, -40, 12, { "#": ["#ff8fc4", "#ffffff", "#ffcf3d", "#b48cff"][i % 4], o: "#fff3b0" }, z + 4, 9);
      });
    }));
    const kotak = TIGA.model("s-kotak", () => {
      k(-170, -190, 340, 190, 250, "#8d5fe6", 0, { r: 16 });
      k(-150, -196, 300, 12, 210, "#ffe27a", 0, { r: 4, e: 1 });
      k(-182, -206, 364, 34, 24, "#a57cf0", 118, { r: 9 });
      k(-182, -206, 364, 34, 24, "#a57cf0", -118, { r: 9 });
      [-182, 158].forEach((x) => k(x, -206, 24, 34, 250, "#a57cf0", 0, { r: 9 }));
      [-150, 114].forEach((x) => k(x, -176, 36, 176, 256, "#ffcf45", 0, { r: 6 }));
      muka(0, -96, 127, 3.6);
      k(-182, -330, 364, 150, 34, "#a57cf0", -150, { r: 14, rx: -14 });
      k(-150, -306, 300, 104, 8, "#ffcf45", -128, { r: 6, rx: -14 });
    });
    kotak.position.set(430, 0, 0);
    sc.add(kotak);
    TERBANG.forEach(([j, p], i) => {
      const m = BENDA[j], g = new T.Group(), d = TIGA.benda(j, p);
      d.position.set(-m.w / 2, m.h / 2, 0);
      g.add(d);
      sc.add(g);
      melayang.push({ g, u: i / TERBANG.length, s: 108 / Math.max(m.w, m.h), a: i * 2.4 });
    });
    for (let i = 0; i < 46; i++) {
      const c = ["#ff5f8f", "#ffcf3d", "#5fcb62", "#3fb0f7", "#a57cf0", "#ff9f3d"][i % 6], g = TIGA.model("s-pita" + i % 6, () => k(-9, -9, 18, 18, 18, c, 0, { r: 4, e: 0.55 }));
      sc.add(g);
      pita.push({ g, u: i * 0.618 % 1, a: i * 1.9, r: 0.5 + i * 0.37 % 0.9 });
    }
    const taruh = (g, x, z, s, ry) => {
      g.position.set(x, 0, z);
      g.scale.setScalar(s);
      g.rotation.y = ry;
      sc.add(g);
      hidup.push({ g, y: 0, f: x });
      return g;
    };
    const a = dunaAwal().orang;
    taruh(TIGA.orang(a[4], "lambai"), 815, -10, 0.84, -0.32);
    taruh(TIGA.orang(a[3], "angkat"), 690, -190, 0.95, -0.1);
    [["kucing", 232, 236, 1.35, 0.25], ["anjing", 668, 232, 1.35, -0.3], ["kelinci", 850, 250, 1.2, -0.35]].forEach(([j, x, z, s, r]) => {
      const g = new T.Group(), d = TIGA.benda(j);
      d.position.set(-BENDA[j].w / 2, BENDA[j].h, 0);
      g.add(d);
      taruh(g, x, z, s, r);
    });
    atas = new T.Group();
    sc.add(atas);
    const bulan = TIGA.model("s-bulan", () => {
      k(-74, -74, 148, 148, 60, "#ffe9a0", 0, { r: 34, e: 0.55 });
      k(-46, 34, 30, 24, 8, "#f7d678", 30, { r: 8, e: 0.55 });
      k(26, -52, 24, 22, 8, "#f7d678", 30, { r: 7, e: 0.55 });
      muka(0, -6, 31, 2.4);
    });
    bulan.position.set(-20, -150, -320);
    bulan.rotation.z = 0.12;
    atas.add(bulan);
    const gl = cahaya("#ffe08a", 640);
    gl.position.set(-20, -150, -380);
    atas.add(gl);
    [[-190, -215, 1], [150, -90, 0.7], [840, -250, 0.9]].forEach(([x, y, s]) => {
      const w = TIGA.model("s-awan", () => {
        k(-95, -10, 190, 44, 60, "#b9aef5", 0, { r: 18 });
        k(-62, -40, 76, 60, 56, "#cbc2fb", 0, { r: 18 });
        k(-4, -58, 82, 74, 60, "#c2b8f8", 0, { r: 20 });
      });
      w.position.set(x, y, -300);
      w.scale.setScalar(s);
      atas.add(w);
    });
    for (let i = 0; i < 13; i++) {
      const x = 250 + i * 66, y = -14 - Math.sin(i / 12 * Math.PI) * 62, c = ["#ff5f8f", "#ff9f3d", "#ffcf3d", "#5fcb62", "#3fb0f7", "#a57cf0"][i % 6], b = TIGA.model("s-bendera" + i % 6, () => {
        [[50, 0], [38, 16], [24, 32], [10, 48]].forEach(([w, q]) => k(-w / 2, q, w, 18, 12, c, 0, { r: 4, e: 0.3 }));
        k(-34, -6, 68, 7, 7, "#fff3dc", 0, { r: 2 });
      });
      b.position.set(x, y, 40);
      b.rotation.z = -Math.cos(i / 12 * Math.PI) * 0.24;
      atas.add(b);
    }
    const g2 = cahaya("#ffc650", 900);
    g2.position.set(430, 300, -60);
    sc.add(g2);
  }
  function bingkai(t, gl) {
    const L = innerWidth, H = innerHeight, tegak = H >= L;
    cam.aspect = L / H;
    const tinggi = tegak ? Math.max(1500, 1e3 / cam.aspect) : Math.max(1010, 1780 / cam.aspect), D = tinggi / 2 / Math.tan(15 * Math.PI / 180), cx = tegak ? 440 : 910 - tinggi * cam.aspect / 2, cy = tegak ? tinggi * (document.body.classList.contains("foto") ? 0.33 : 0.13) : tinggi * 0.5 - 215;
    cam.position.set(cx, cy + 130, D);
    cam.lookAt(cx, cy, 0);
    cam.updateProjectionMatrix();
    atas.position.set(tegak ? -190 : 0, cy + tinggi / 2 - 52, 0);
    const o = S.orang.find((q) => q.utama) || BAWAAN, kc = JSON.stringify({ ...o, x: 0, y: 0, pg: 0 });
    if (kc !== kunciTokoh) {
      if (tokoh) sc.remove(tokoh);
      tokoh = TIGA.orang({ ...o, pg: [] }, "lambai");
      kunciTokoh = kc;
      tokoh.position.set(70, 0, 130);
      tokoh.scale.setScalar(1.06);
      tokoh.rotation.y = 0.2;
      sc.add(tokoh);
    }
    const lompat = Math.max(0, Math.sin(t / 380)) * 16;
    tokoh.position.y = lompat;
    hidup.forEach((h, i) => {
      h.g.position.y = Math.max(0, Math.sin(t / 420 + i * 1.3)) * 12;
    });
    melayang.forEach((q) => {
      const u = (q.u + t / 26e3) % 1, a = q.a * 0 + u * 11.5 + 0.6, r = 50 + 265 * Math.sin(Math.min(1, u * 1.25) * Math.PI * 0.5), s = q.s * Math.min(1, u * 7) * Math.min(1, (1 - u) * 9) * (0.75 + u * 0.5);
      q.g.position.set(430 + Math.cos(a) * r, 215 + u * (tegak ? 330 : 640), Math.sin(a) * r * 0.55);
      q.g.scale.setScalar(Math.max(1e-3, s));
      q.g.rotation.set(Math.sin(t / 900 + q.a) * 0.25, Math.sin(t / 1300 + q.a) * 0.5, Math.sin(t / 1100 + q.a * 2) * 0.35);
    });
    pita.forEach((q) => {
      const u = (q.u + t / 15e3) % 1;
      q.g.position.set(430 + Math.cos(q.a + u * 6) * (60 + 430 * u * q.r), 220 + u * (tegak ? 380 : 700), Math.sin(q.a + u * 6) * 200 * u + 20);
      q.g.rotation.set(t / 500 + q.a, t / 700, 0);
      q.g.scale.setScalar(Math.min(1, u * 8) * Math.min(1, (1 - u) * 6) + 1e-3);
    });
    kilau.intensity = 13e4 * (1 + Math.sin(t / 260) * 0.08);
    gl.render(sc, cam);
  }
  function buka() {
    Kerja.selesai();
    Kota.tutup();
    if (kini) {
      simpanKini();
      kini = null;
    }
    UI.tutupPanel();
    $("#peta").classList.remove("on");
    $("#kontrol").hidden = true;
    el.classList.add("on");
    nyala = !!(window.TIGA && TIGA.siap && TIGA.siap());
    if (nyala) {
      siapkan();
      TIGA.adegan = bingkai;
      document.body.classList.add("disampul");
      el.querySelector(".latar").after($("#tiga"));
    }
    segar();
  }
  function tutup() {
    if (nyala) document.body.prepend($("#tiga"));
    el.classList.remove("on");
    if (window.TIGA) TIGA.adegan = null;
    document.body.classList.remove("disampul");
  }
  function segar() {
    $("#ssuara").innerHTML = S.suara ? IKON.suara : IKON.bisu;
    $("#stokoh span").textContent = S.orang.some((o) => o.utama) ? "Karakterku" : "Buat Karakter";
  }
  const mulai = () => {
    Layar.mulai();
    Suara.musik(S.musik);
    Suara.main("hore");
  };
  const main = () => {
    mulai();
    tutup();
    peta();
    Pendaftar.kirim();
  };
  $("#smain").onclick = main;
  $("#stokoh").onclick = () => {
    mulai();
    const o = S.orang.find((q) => q.utama);
    tutup();
    if (o) {
      peta();
      Dandan.buka(o);
    } else peta();
  };
  $("#smalam").onclick = () => {
    mulai();
    if (!S.malam) UI.malam();
    tutup();
    peta();
  };
  $("#ssuara").onclick = () => {
    S.suara = !S.suara;
    UI.terapkan();
    Suara.main("klik");
    segar();
    simpan();
  };
  return { buka, tutup, segar, main, BAWAAN };
})();
