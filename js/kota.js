const ARAH = 0.5;
function PEMANDANGAN(sc, taruh, tanah, bukit) {
  const T = window.THREE, { k } = Balok, ux = -Math.sin(ARAH), uz = -Math.cos(ARAH), J = 3450, R = 8200, di = (maju, samping, dy = 0) => [ux * maju - uz * samping, dy, uz * maju + ux * samping], g = new T.Mesh(new T.CylinderGeometry(R, R, 60, 160), new T.MeshLambertMaterial({ color: tanah })), p = di(J - R, 0);
  g.position.set(p[0], -33, p[2]);
  g.receiveShadow = true;
  sc.add(g);
  const datar = (c) => new T.MeshBasicMaterial({ color: c, fog: false }), sil = [datar("#a9d8f8"), datar("#86b9e6"), datar("#6f9fd2")];
  sc.siluet = sil;
  const kotak = new T.BoxGeometry(1, 1, 1);
  const L = [[], [], []], o = new T.Object3D(), tegak = (m, l, w, h) => L[m].push([m, l, w, h]);
  for (let m = 0; m < 3; m++) for (let i = 0; i < 26; i++) tegak(m, -600 + i * 190 + m * 60, 130 + (i * 47 + m * 31) % 90, 760 + (m === 2 ? 130 : 330 + (i * 137 + m * 89) % 420 - Math.abs(i - 13) * 18));
  for (let i = 0; i < 64; i++) tegak(2, -8300 + i * 260, 300, 800 + i * 71 % 120);
  L.forEach((q, m) => {
    const n = new T.InstancedMesh(kotak, sil[m], q.length);
    q.forEach(([, l, w, h], i) => {
      const [x, , z] = di(J + 500 + (2 - m) * 260, l);
      o.position.set(x, h / 2 - 760, z);
      o.scale.set(w, h, 60);
      o.rotation.set(0, ARAH, 0);
      o.updateMatrix();
      n.setMatrixAt(i, o.matrix);
    });
    n.frustumCulled = false;
    sc.add(n);
  });
  if (bukit) [[-3010, -1640, 860, 190, 420], [-1570, -1700, 880, 250, 480], [-1500, -1800, 560, 380, 300]].forEach(([x, z, w, h, d], i) => taruh("kbukit" + i, () => k(-w / 2, -h, w, h + 20, d, i % 2 ? "#9fd67f" : bukit, 0, { r: 90 }), x, -3, z));
}
const Kota = (() => {
  const T = window.THREE, V = (x, y, z) => new T.Vector3(x, y, z), { k, muka } = Balok, U = 90;
  let PULAU = [
    { n: "rumah", nama: "Rumah", x: -1500, z: 700, a: 540, b: 420, h: 70, g: "b_rumah", s: 1.3 },
    { n: "eskrim", nama: "Toko Es Krim", x: -1750, z: -380, a: 480, b: 400, h: 130, g: "b_eskrim", s: 1.25 },
    { n: "salon", nama: "Salon", x: -680, z: -1e3, a: 520, b: 390, h: 210, g: "b_salon", s: 1.25 },
    { n: "mall", nama: "Mall", x: 0, z: 130, a: 700, b: 500, h: 100, g: "b_mall", s: 1.45 },
    { n: "toko", nama: "Toko", x: 760, z: -1e3, a: 500, b: 390, h: 170, g: "b_toko", s: 1.25 },
    { n: "taman", nama: "Taman", x: 1830, z: -400, a: 540, b: 430, h: 120, g: "b_taman", s: 1.35 },
    { n: "klinik", nama: "Dokter Hewan", x: 1650, z: 740, a: 500, b: 410, h: 70, g: "b_klinik", s: 1.25, kunci: 1 },
    { n: "resto", nama: "Restoran", x: 330, z: 1210, a: 500, b: 370, h: 50, g: "b_resto", s: 1.2, kunci: 1 }
  ], JEMBATAN = [[0, 1], [1, 2], [0, 3], [2, 3], [2, 4], [3, 4], [4, 5], [5, 6], [6, 7], [7, 3]];
  const jauhSemua = () => (W.kavling ? 7600 : 7300) * Math.min(1.3, Math.max(1, 1.7 / (innerWidth / innerHeight)));
  const riak = (a, i) => 1 + Math.sin(a * 3 + i * 1.7) * 0.045 + Math.sin(a * 5 + i) * 0.035;
  const petakDi = (x, z) => {
    const u = Math.round(x / U) * U, w = Math.round(z / U) * U;
    return PULAU.findIndex((p, i) => {
      const dx = (u - p.x) / p.a, dz = (w - p.z) / p.b;
      return Math.hypot(dx, dz) < riak(Math.atan2(dz, dx), i) * 0.97;
    });
  };
  const BENTANG = JEMBATAN.map(([a, b]) => {
    const A = PULAU[a], B = PULAU[b], L = Math.hypot(B.x - A.x, B.z - A.z), ux = (B.x - A.x) / L, uz = (B.z - A.z) / L;
    let p = 0, q = L;
    while (petakDi(A.x + ux * p, A.z + uz * p) === a) p += 10;
    while (petakDi(A.x + ux * q, A.z + uz * q) === b) q -= 10;
    p -= 50;
    q += 50;
    return { x: A.x + ux * p, z: A.z + uz * p, ux, uz, L: q - p, a: A.h, b: B.h };
  });
  const tinggiJ = (j, u) => j.a + (j.b - j.a) * u + Math.sin(u * Math.PI) * 34;
  let tinggi = tinggiPulau;
  function tinggiPulau(x, z) {
    const i = petakDi(x, z);
    if (i >= 0) return PULAU[i].h;
    for (const j of BENTANG) {
      const dx = x - j.x, dz = z - j.z, l = dx * j.ux + dz * j.uz, s = Math.abs(dx * j.uz - dz * j.ux);
      if (l >= 0 && l <= j.L && s < 52) return tinggiJ(j, l / j.L);
    }
    return null;
  }
  let HALANG = [];
  const pohonDi = [], batuDi = [];
  PULAU.forEach((p, i) => {
    p.gz = p.z - p.b * 0.3;
    p.tz = p.gz + 110 * p.s + 105;
    p.tx = p.x;
    const w = (p.n === "mall" ? 225 : p.n === "taman" ? 165 : 155) * p.s;
    HALANG.push([p.x - w, p.x + w, p.gz - 90 * p.s, p.gz + 88 * p.s]);
    [[-0.72, -0.2], [0.74, -0.16], [-0.62, 0.5], [0.66, 0.5]].forEach(([a, b], q) => {
      const x = p.x + a * p.a, z = p.z + b * p.b;
      if (petakDi(x, z) !== i || BENTANG.some((j) => {
        const dx = x - j.x, dz = z - j.z, l = dx * j.ux + dz * j.uz;
        return l > -260 && l < j.L + 260 && Math.abs(dx * j.uz - dz * j.ux) < 125;
      })) return;
      (q % 2 === i % 2 ? pohonDi : batuDi).push([x, z, p.h]);
      HALANG.push([x - 42, x + 42, z - 40, z + 40]);
    });
  });
  const bebas = (x, z) => {
    const h = tinggi(x, z);
    if (h === null || HALANG.some((q) => x > q[0] - 24 && x < q[1] + 24 && z > q[2] - 20 && z < q[3] + 20)) return null;
    return h;
  };
  let sc, cam, laut, surya, langit, titik = [], aku = null, kunciAku = "", warga = [], perahu = [], aktif = false, P = { x: 0, z: 0, h: 0, r: 0 }, jalur = [], fokus = V(0, 0, 0), jauh = 7e3, semua = 0, tL = 0, dekat = null, diTas = null;
  const taruh = (kc, f, x, y, z, s = 1, r = 0) => {
    const g = TIGA.model("kt" + kc, f);
    g.position.set(x, y, z);
    g.scale.setScalar(s);
    g.rotation.y = r;
    sc.add(g);
    return g;
  };
  const cemara = () => {
    k(-13, -40, 26, 44, 26, "#8a5a3f", 0, { r: 5 });
    [[120, -92], [94, -138], [66, -182], [34, -218]].forEach(([w, y], i) => k(-w / 2, y, w, 58, w, ["#2f9c84", "#37ad90", "#44bd9b", "#5accaa"][i], 0, { r: 14, ry: i * 9 }));
    muka(0, -70, 60, 1.4);
  };
  const batu = () => {
    k(-52, -62, 88, 66, 80, "#e58fa0", 0, { r: 16, rz: 4 });
    k(4, -40, 56, 44, 60, "#d67a90", 26, { r: 13, rz: -7 });
    k(-34, -84, 50, 34, 48, "#f2aab4", -8, { r: 12 });
  };
  function angka(n, kunci) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d");
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.lineJoin = "round";
    x.font = '400 92px "Lilita One",sans-serif';
    x.lineWidth = 16;
    x.strokeStyle = kunci ? "#5b5570" : "#8c1fa0";
    x.strokeText(n, 64, 70);
    x.fillStyle = "#fff";
    x.fillText(n, 64, 70);
    const m = new T.Mesh(new T.PlaneGeometry(96, 96), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false }));
    m.material.map.colorSpace = T.SRGBColorSpace;
    m.rotation.set(-Math.PI / 2, 0, ARAH);
    return m;
  }
  function matahari() {
    const g = new T.Group(), s = new T.Group(), b = new T.Group(), gb = (f, u) => {
      const c = document.createElement("canvas");
      c.width = c.height = 256;
      f(c.getContext("2d"));
      const m2 = new T.CanvasTexture(c);
      m2.colorSpace = T.SRGBColorSpace;
      return new T.Mesh(new T.PlaneGeometry(u, u), new T.MeshBasicMaterial({ map: m2, transparent: true, depthWrite: false, fog: false }));
    };
    const wajah = (x, w) => {
      x.fillStyle = w;
      [[92, 118], [150, 118]].forEach(([a, c]) => x.fillRect(a, c, 16, 24));
      x.fillStyle = "#ffffff";
      [[95, 121], [153, 121]].forEach(([a, c]) => x.fillRect(a, c, 6, 7));
      x.fillStyle = "#ff9f9f";
      [[70, 146], [166, 146]].forEach(([a, c]) => x.fillRect(a, c, 22, 11));
      x.strokeStyle = w;
      x.lineWidth = 7;
      x.lineCap = "round";
      x.beginPath();
      x.arc(129, 146, 13, 0.25, Math.PI - 0.25);
      x.stroke();
    }, bulat = (x, a, r, w) => {
      x.fillStyle = w;
      x.beginPath();
      x.roundRect ? x.roundRect(128 - a, 128 - a, a * 2, a * 2, r) : x.rect(128 - a, 128 - a, a * 2, a * 2);
      x.fill();
    };
    const sn = gb((x) => {
      x.translate(128, 128);
      for (let i = 0; i < 16; i++) {
        x.rotate(Math.PI / 8);
        x.fillStyle = i % 2 ? "#fff7cfcc" : "#ffffff99";
        x.beginPath();
        x.moveTo(-9, -62);
        x.lineTo(0, i % 2 ? -124 : -100);
        x.lineTo(9, -62);
        x.fill();
      }
    }, 1900);
    s.sinar = sn;
    s.add(sn);
    const m = gb((x) => {
      bulat(x, 82, 40, "#ffb92e");
      bulat(x, 76, 36, "#ffd94a");
      wajah(x, "#5a3a1a");
    }, 980);
    m.position.z = 5;
    s.add(m);
    b.add(gb((x) => {
      bulat(x, 82, 40, "#e8d48a");
      bulat(x, 76, 36, "#fff3c4");
      wajah(x, "#5a4a6a");
    }, 860));
    g.add(s, b);
    g.siang = s;
    g.bulan = b;
    return g;
  }
  function pasangTitik(p, i) {
    taruh("g" + p.g, () => Balok.di(-150, -254, 0, 1, () => PB[p.g]()), p.x, p.h, p.gz, p.s);
    rendah.push({ g: sc.children[sc.children.length - 1], x: p.x, z: p.gz, w: (p.n === "mall" ? 225 : 155) * p.s, t: 254 * p.s, s: p.s, u: 1 });
    const g = new T.Group();
    g.add(TIGA.model("kttitik" + (p.kunci ? "k" : ""), () => {
      const [a, b, c] = p.kunci ? ["#6f6985", "#a39db8", "#8b85a2"] : ["#7a2391", "#e24bdc", "#c936c6"];
      k(-62, -12, 124, 18, 82, a, 0, { r: 8 });
      k(-44, -12, 88, 18, 118, a, 0, { r: 8 });
      k(-52, -20, 104, 14, 70, b, 0, { r: 7 });
      k(-37, -20, 74, 14, 100, c, 0, { r: 7 });
    }));
    const m = angka(i + 1, p.kunci);
    m.position.y = 23;
    g.add(m);
    g.position.set(p.tx, p.h, p.tz);
    sc.add(g);
    titik.push(g);
    if (p.kunci) taruh("gembok", () => {
      k(-30, -40, 60, 46, 26, "#ffcf3d", 0, { r: 9 });
      k(-22, -72, 10, 36, 12, "#d8d3e8", 0, { r: 4 });
      k(12, -72, 10, 36, 12, "#d8d3e8", 0, { r: 4 });
      k(-22, -78, 44, 12, 12, "#d8d3e8", 0, { r: 4 });
      k(-5, -26, 10, 18, 6, "#7a5a12", 13, { r: 3 });
    }, p.tx + 105, p.h + 6, p.tz);
  }
  const DUNIA = { pulau: {
    PULAU,
    HALANG,
    tinggi: tinggiPulau,
    warnaLangit: [["#8fd2fb", "#f2fbff"], ["#141d4a", "#4a4f96"]],
    warga: [[3, -330, 330], [0, 300, 210], [2, -300, 180], [4, 290, 190], [5, -290, 200], [6, 260, 200], [7, 270, 130]].map(([p, x, z]) => [PULAU[p].x + x, PULAU[p].z + z]),
    jauhi: null,
    kena: null,
    get mancing() {
      const p = PULAU[0], x = -1690;
      let z = p.tz;
      while (petakDi(x, z) === 0) z += 5;
      return { x, z: z - 55, ax: x + 40, az: z + 170, ah: 2, px: x + 105, pz: z - 85, ph: p.h };
    },
    lapak() {
      const q = cariTitik("rumah", 200, 130);
      return { ...q, sx: q.x, sz: q.z + 52 };
    },
    pijak(rc) {
      for (const h of [...new Set(PULAU.map((p) => p.h))].sort((a, b) => b - a)) {
        const q = rc.ray.intersectPlane(new T.Plane(V(0, 1, 0), -h), V(0, 0, 0)), i = q ? petakDi(q.x, q.z) : -1;
        if (i >= 0 && PULAU[i].h === h) return [q.x, q.z];
      }
      return null;
    },
    gerak(t) {
      perahu.forEach((g, i) => {
        g.position.y = Math.sin(t / 900 + i) * 6;
        g.rotation.z = Math.sin(t / 1100 + i * 2) * 0.05;
      });
    },
    bangun: isiPulau
  } };
  let rendah = [];
  let W = DUNIA.pulau;
  const mana = () => S.petaKini === "pulau" ? "pulau" : "kota";
  function pakai(n) {
    const w = DUNIA[n] || (DUNIA[n] = KotaBesar(T));
    if (w === W && sc) return;
    if (sc) {
      if (aku) aku.forEach((g) => sc.remove(g));
      warga.forEach((o) => sc.remove(o.g));
    }
    aku = null;
    kunciAku = "";
    warga = [];
    dekat = null;
    W = w;
    PULAU = w.PULAU;
    HALANG = w.HALANG;
    tinggi = w.tinggi;
    if (w.sc) {
      ({ sc, langit, surya, titik, rendah } = w);
      return;
    }
    titik = [];
    rendah = [];
    sc = null;
    bangunPeta();
    Object.assign(w, { sc, langit, surya, titik, rendah });
  }
  function bangunPeta() {
    sc = new T.Scene();
    cam = cam || new T.PerspectiveCamera(30, 1, 100, 24e3);
    langit = new T.HemisphereLight("#ffffff", "#b98fc4", 2);
    surya = new T.DirectionalLight("#fff0d4", 2.1);
    surya.castShadow = true;
    surya.shadow.mapSize.set(2048, 2048);
    surya.shadow.bias = -8e-4;
    surya.shadow.normalBias = 4;
    sc.add(langit, surya, surya.target);
    {
      const c = document.createElement("canvas");
      c.width = 4;
      c.height = 256;
      sc.langit = new T.CanvasTexture(c);
      sc.langit.colorSpace = T.SRGBColorSpace;
      sc.background = sc.langit;
    }
    sc.add(cam);
    sc.matahari = matahari();
    W.bangun(sc, taruh);
    if (W !== DUNIA.pulau) PULAU.forEach(pasangTitik);
  }
  function isiPulau() {
    PEMANDANGAN(sc, taruh, "#4fcbdc");
    laut = taruh("laut", () => {
      for (let i = 0; i < 70; i++) {
        const x = i * 1327 % 7200 - 3600, z = i * 911 % 5200 - 2600, w = 200 + i * 53 % 330;
        k(x, -2, w, 6, 90 + i * 31 % 120, i % 3 ? "#41c4d6" : "#4a9fd8", z, { r: 3 });
      }
      for (let i = 0; i < 60; i++) k(i * 1733 % 6600 - 3300, -5, 70 + i * 17 % 70, 6, 10, "#c9f4f4", i * 1181 % 4600 - 2300, { r: 3 });
    }, 0, -2, 0);
    PULAU.forEach((p, i) => {
      taruh("pulau" + i, () => {
        const ada = (u, w) => petakDi(u, w) === i;
        for (let u = Math.floor((p.x - p.a * 1.1) / U) * U; u <= p.x + p.a * 1.1; u += U) for (let w = Math.floor((p.z - p.b * 1.1) / U) * U; w <= p.z + p.b * 1.1; w += U) {
          if (!ada(u, w)) continue;
          const q = Math.abs(Math.round(u / U) * 7 + Math.round(w / U) * 3), tepi = !ada(u + U, w) || !ada(u - U, w) || !ada(u, w + U) || !ada(u, w - U), x = u - p.x, z = w - p.z;
          k(x - 45, 0, 90, 46, 90, tepi ? q % 2 ? "#f6dcae" : "#efd09c" : q % 5 < 2 ? "#a9dc8c" : q % 2 ? "#ffe9c2" : "#f9dfb3", z, { r: 7 });
          if (tepi) {
            const g = q * 13 % 16;
            k(x - 49, 36, 98, p.h * 0.55 + 8, 98, q % 2 ? "#c07f98" : "#b57390", z, { r: 12, ry: g - 8 });
            k(x - 54, 30 + p.h * 0.55, 108, p.h * 0.45 + 40, 108, q % 2 ? "#94557f" : "#8a4d78", z, { r: 14, ry: 8 - g });
            k(x - 72, p.h + 3, 144, 6, 144, "#bdf0ee", z, { r: 4 });
          }
        }
        for (let q = 0; q < 3; q++) k(-34 + q % 2 * 12, -7, 62, 12, 34, "#fff6e2", p.gz - p.z + 100 * p.s + q * 34, { r: 6 });
        [[-0.3, 0.62], [0.34, 0.66], [-0.5, 0.1], [0.46, 0.2]].forEach(([a, b], q) => {
          const x = a * p.a, z = b * p.b;
          k(x - 3, -26, 6, 28, 6, "#4fa85a", z, { r: 1 });
          k(x - 13, -40, 26, 20, 26, ["#ff8fc4", "#ffffff", "#b48cff", "#ffcf3d"][(q + i) % 4], z, { r: 7 });
        });
      }, p.x, p.h, p.z);
      pasangTitik(p, i);
    });
    BENTANG.forEach((j, i) => taruh("jbt" + i, () => {
      const n = Math.round(j.L / 40);
      for (let q = 0; q <= n; q++) {
        const u = q / n, y = -tinggiJ(j, u);
        k(-56, y, 112, 13, j.L / n - 5, q % 2 ? "#f2b25a" : "#e39f45", u * j.L, { r: 4 });
        if (q % 2 === 0) [-60, 50].forEach((x) => {
          k(x, y - 40, 11, 48, 11, "#c67f34", u * j.L, { r: 3 });
        });
        if (q < n) [-58, 51].forEach((x) => k(x, y - 36, 7, 7, j.L / n + 6, "#fff3d6", (u + 0.5 / n) * j.L, { r: 2 }));
      }
    }, j.x, 0, j.z, 1, Math.atan2(j.ux, j.uz)));
    pohonDi.forEach(([x, z, h], i) => taruh("cemara", cemara, x, h, z, 1 + i % 3 * 0.14));
    batuDi.forEach(([x, z, h], i) => taruh("batu", batu, x, h, z, 0.85 + i % 3 * 0.12, i));
    [[-2700, -1250, 1.5], [-1500, -1750, 1.2], [60, -1900, 1.4], [1700, -1650, 1.3], [2850, -900, 1.5], [2750, 600, 1.1], [-2750, 250, 1.1], [-2350, 1500, 1.2], [-560, 1750, 1], [1250, 1750, 1.1], [2600, 1600, 1.3]].forEach(([x, z, s], i) => taruh("hias" + i % 2, () => {
      const h = (x2, y, w, t, d, z2) => {
        k(x2, y, w, t, d, "#a9688c", z2, { r: 18 });
        k(x2 - 10, 20 - 40, w + 20, 40, d + 20, "#8a4d78", z2, { r: 14 });
      };
      if (i % 2) {
        h(-190, -230, 110, 240, 130, 0);
        h(80, -190, 120, 200, 140, 0);
        k(-190, -270, 380, 80, 130, "#a9688c", 0, { r: 20 });
        [[-170, 170], [-20, 190]].forEach(([q, w]) => k(q, -318, w, 66, 150, "#a5cf4f", 0, { r: 24 }));
      } else {
        h(-110, -170, 220, 180, 170, 0);
        h(70, -100, 120, 110, 130, 60);
        k(-124, -214, 244, 62, 190, "#a5cf4f", 0, { r: 24 });
        k(-70, -248, 130, 52, 120, "#b9dd62", 0, { r: 20 });
      }
    }, x, -6, z, s, (i % 3 - 1) * 0.3));
    [[-900, 1250], [980, 760], [-1080, -420]].forEach(([x, z], i) => perahu.push(taruh("perahu", () => PB.perahu(), x, 0, z, 1.05, i * 1.3)));
  }
  function wargaBaru() {
    titikPakai.length = 0;
    warga.forEach((w) => sc.remove(w.g));
    warga = WARGA.map((q) => {
      const o = rupaWarga(q), t = cariTitik(...q.di), g = TIGA.orang(o, "lambai");
      titikPakai.push(t);
      g.position.set(t.x, t.h, t.z);
      g.scale.setScalar(0.6 * SKALA[o.u]);
      sc.add(g);
      return { o, g, h: t.h, wg: q.wg, asal: t };
    });
  }
  const titikPakai = [];
  function cariTitik(n, dx, dz, rapat) {
    const p = PULAU.find((q) => q.n === n), sah = (x, z, m) => {
      const h = bebas(x, z);
      if (h === null || W.jalan && W.jalan(x, z) || W.larang && W.larang(x, z)) return null;
      for (const [a, b] of [[45, 0], [-45, 0], [0, 45], [0, -45]]) if (bebas(x + a, z + b) !== h) return null;
      if (!rapat && PULAU.some((q) => Math.hypot(q.tx - x, q.tz - z) < 125)) return null;
      return titikPakai.some((q) => Math.hypot(q.x - x, q.z - z) < m) ? null : h;
    };
    for (const m of rapat ? [0] : [110, 70, 0]) for (let r = 0; r <= 480; r += 30) for (let i = 0; i < (r ? 16 : 1); i++) {
      const x = p.tx + dx + Math.cos(i / 8 * Math.PI) * r, z = p.tz + dz + Math.sin(i / 8 * Math.PI) * r, h = sah(x, z, m);
      if (h !== null) return { x, z, h };
    }
    return { x: p.tx, z: p.tz + 60, h: p.h };
  }
  const MINTA = [
    ["donat", "#ff9fcb", "donat", "Bulat, manis, dan bolong di tengah."],
    ["burger", , "burger", "Roti bertumpuk berisi daging dan sayur."],
    ["pizza", , "pizza", "Dipotong segitiga dan banyak kejunya."],
    ["apel", , "apel", "Buah merah yang renyah."],
    ["pisang", , "pisang", "Buah kuning panjang kesukaan monyet."],
    ["bola", , "bola", "Bulat dan suka ditendang."],
    ["beruang", "#ff9fcb", "boneka", "Empuk, berbulu, dan enak dipeluk."],
    ["mobil", "#58b4f2", "mobil", "Rodanya empat, tapi muat di tanganmu."],
    ["kue", , "kue", "Manis, lembut, dan ada krimnya."],
    ["pesawat", , "pesawat", "Punya sayap, tapi bukan burung."],
    ["kamera", , "kamera", "Bisa menyimpan senyummu."],
    ["buku", , "buku", "Banyak halaman dan banyak ceritanya."],
    ["bantal", "#ffd257", "bantal", "Tempat kepala saat tidur."],
    ["bebek", , "bebek mainan", "Kuning dan suka ikut mandi."],
    ["susu", , "susu", "Putih, diminum pagi hari."],
    ["roti", , "roti", "Dipanggang, enak diberi selai."],
    ["piano", , "piano", "Hitam putih, berbunyi kalau ditekan."],
    ["wortel", , "wortel", "Oranye, kesukaan kelinci."],
    ["sup", , "sup", "Hangat, dimakan pakai sendok."]
  ];
  const BUKAN = ["mamat", "arif"];
  const peminta = () => {
    const w = S.misi && warga.find((w2) => w2.o.id === S.misi.o);
    return w && !Cerita.sasaranWarga(w.wg) && !Cerita.pesta() ? w : null;
  };
  function misiBaru() {
    const lama = S.misi && S.misi.j, b = warga.filter((w2) => !BUKAN.includes(w2.wg)), a = b.filter((w2) => !S.misi || w2.o.id !== S.misi.o), w = pilih(a.length ? a : b);
    if (!w) {
      S.misi = null;
      return;
    }
    const l = Level.hitung().l, n = l < 3 ? 1 : l < 6 ? 2 : l < 20 ? 3 : l < 35 ? 4 : 5, a2 = MINTA.slice(0, l < 2 ? 9 : 99).filter((q) => q[0] !== lama), L = [];
    while (L.length < n) L.push(a2.splice(Math.floor(Math.random() * a2.length), 1)[0]);
    S.misi = { o: w.o.id, ...isiMisi(L[0], l), sisa: L.slice(1).map((q) => q[0]), ke: 1, dari: n };
    simpan();
  }
  const isiMisi = (m, l) => ({ j: m[0], p: m[1], t: m[2], teka: l >= 2 && Math.random() < (l < 20 ? 0.5 : l < 35 ? 0.75 : 1) ? m[3] : "" }), IKON_TANYA = '<svg viewBox="0 0 48 48"><path d="M14,17 Q14,7 24,7 Q35,7 35,16 Q35,23 27,26 Q24,27 24,32" fill="none" stroke="#a57cf0" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="42" r="4.500" fill="#a57cf0"/></svg>';
  function gambarMinta() {
    const e = $("#minta"), h = S.misi ? (S.misi.teka ? IKON_TANYA : svgBenda(S.misi.j, S.misi.p)) + (S.misi.dari > 1 ? `<b>${S.misi.ke}/${S.misi.dari}</b>` : "") : "", u = /href="([^"]+)"/.exec(h), no = gambarMinta.no = (gambarMinta.no || 0) + 1;
    e.innerHTML = "";
    const isi = () => {
      if (no === gambarMinta.no) e.innerHTML = h;
    };
    if (!u) isi();
    else {
      const muat = (n) => {
        const i = new Image();
        i.onload = isi;
        i.onerror = () => {
          if (no === gambarMinta.no && n < 5) setTimeout(muat, 1200, n + 1);
        };
        i.src = u[1];
      };
      muat(0);
    }
    $("#minta").setAttribute("aria-label", S.misi ? S.misi.teka ? "Teka-teki: " + S.misi.teka : "Warga ingin " + S.misi.t : "");
  }
  function punya() {
    if (!S.misi) return null;
    const o = S.orang.find((q) => q.utama), i = o ? (o.pg || []).findIndex((b) => b && b.j === S.misi.j) : -1;
    if (i >= 0) return () => {
      const a = [...o.pg];
      a[i] = null;
      o.pg = a;
    };
    const t = S.tas.findIndex((b) => b.j === S.misi.j);
    return t >= 0 ? () => {
      S.tas.splice(t, 1);
      UI.tas();
    } : null;
  }
  function beri(w) {
    const ambil = punya();
    if (!ambil) {
      Suara.main("hai");
      return Koin.kabar(S.misi.teka ? `Tebak, aku ingin apa? ${S.misi.teka} Carikan, ya!` : `Aku ingin ${S.misi.t}. Carikan di Mall atau Toko, ya!`);
    }
    ambil();
    const M = S.misi, u = hargaBenda({ j: M.j }) + 20 + (M.teka ? 10 : 0);
    Koin.ubah(u);
    w.senang = performance.now();
    if (M.sisa && M.sisa.length) {
      const m = MINTA.find((q) => q[0] === M.sisa[0]);
      Object.assign(M, isiMisi(m, Level.hitung().l));
      M.sisa = M.sisa.slice(1);
      M.ke++;
      Suara.main("senang");
      Koin.kabar(`Terima kasih, ${u} koin untukmu! ` + (M.teka ? `Sekarang tebak: ${M.teka}` : `Sekarang aku ingin ${M.t}.`));
      gambarMinta();
      return simpan();
    }
    const b = M.dari > 1 ? M.dari * 15 : 0;
    if (b) Koin.ubah(b);
    S.misiSelesai = (S.misiSelesai || 0) + 1;
    Suara.main("hore");
    Koin.kabar(b ? `Semua lengkap! Kamu dapat ${u} koin dan bonus ${b} koin.` : `Terima kasih! Kamu dapat ${u} koin`);
    Level.tambah(10 + (M.dari || 1) * 10 + Level.hitung().l);
    Level.catat("warga");
    misiBaru();
    gambarMinta();
    simpan();
  }
  function cariJalan(x, z) {
    const C = 45, a = [Math.round(P.x / C), Math.round(P.z / C)], b = [Math.round(x / C), Math.round(z / C)], kc = (i, j) => i * 1e3 + j, dari = /* @__PURE__ */ new Map([[kc(...a), null]]), antre = [a];
    let akhir = null, jd = Infinity;
    for (let n = 0; n < antre.length && n < 12e3; n++) {
      const [i, j] = antre[n], d = Math.hypot(i - b[0], j - b[1]);
      if (d < jd) {
        jd = d;
        akhir = [i, j];
        if (!d) break;
      }
      const h = n ? bebas(i * C, j * C) : P.h;
      for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const u = i + p, v = j + q;
        if (dari.has(kc(u, v)) || W.jauhi && W.jauhi(u * C, v * C) && !W.jauhi(i * C, j * C)) continue;
        const g = bebas(u * C, v * C);
        if (g === null || Math.abs(g - h) > 45 || p && q && (bebas(u * C, j * C) === null || bebas(i * C, v * C) === null)) continue;
        dari.set(kc(u, v), [i, j]);
        antre.push([u, v]);
      }
    }
    const r = [];
    for (let c = akhir; c && dari.get(kc(...c)); c = dari.get(kc(...c))) r.unshift([c[0] * C, c[1] * C]);
    if (jd < 1) r.push([x, z]);
    return r;
  }
  let terhalang = 0, tunggu = 0;
  function geserAku(dx, dz) {
    const ke = (x, z) => {
      const h = bebas(x, z);
      if (h === null || Math.abs(h - P.h) > 32) return false;
      if (W.kena) {
        const d = W.kena(x, z);
        if (d < 1e9 && d < W.kena(P.x, P.z)) {
          terhalang = performance.now();
          return false;
        }
      }
      P.x = x;
      P.z = z;
      P.h = h;
      return true;
    };
    return ke(P.x + dx, P.z + dz) || Math.abs(dx) > 0.5 && ke(P.x + dx, P.z) || Math.abs(dz) > 0.5 && ke(P.x, P.z + dz);
  }
  function layar(p) {
    const q = p.clone().project(cam);
    return [(q.x + 1) / 2 * innerWidth, (1 - q.y) / 2 * innerHeight];
  }
  function ketuk(e) {
    if (!aktif || e.button || Cerita.sibuk() || Level.ketuk(e.clientX, e.clientY)) return;
    const rc = new T.Raycaster();
    rc.setFromCamera(new T.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), cam);
    semua = 0;
    let t = null, jd = 60;
    PULAU.forEach((p) => {
      for (const y of [10, 130 * p.s]) {
        const [a, b] = layar(V(p.tx, p.h + y, y > 10 ? p.gz : p.tz)), d = Math.hypot(a - e.clientX, b - e.clientY);
        if (d < jd) {
          jd = d;
          t = [p.tx, p.tz];
        }
      }
    });
    warga.forEach((w) => {
      const [a, b] = layar(V(w.g.position.x, w.h + 110, w.g.position.z)), d = Math.hypot(a - e.clientX, b - e.clientY);
      if (d < Math.min(jd, 46)) {
        jd = d;
        t = [w.g.position.x, w.g.position.z + 75];
      }
    });
    if (!t) t = W.pijak(rc);
    if (t) {
      jalur = cariJalan(...t);
      Suara.main("klik");
    }
  }
  let aksiKini = null, sapaKini = null;
  function tombol() {
    const bt = $("#masuk");
    aksiKini = sapaKini = null;
    if (Cerita.sibuk() || Level.memasang()) {
      bt.hidden = true;
      dekat = null;
      return;
    }
    const ak = Cerita.aksi(P) || !Level.memasang() && (Kurir.aksi(P) || Mancing.aksi(P) || Level.aksi(P));
    if (ak) {
      if (ak.otomatis) return ak.jalan();
      aksiKini = ak;
      dekat = null;
      bt.hidden = false;
      bt.classList.remove("kunci");
      if (bt.textContent !== ak.teks) bt.textContent = ak.teks;
      return;
    }
    const b = $("#masuk"), w = peminta(), dw = w && Math.hypot(w.g.position.x - P.x, w.g.position.z - P.z) < 165;
    dekat = dw ? w : PULAU.find((p) => Math.hypot(p.tx - P.x, p.tz - P.z) < 105) || null;
    if (!dekat) {
      let d0 = 150;
      warga.forEach((q) => {
        const d = Math.hypot(q.g.position.x - P.x, q.g.position.z - P.z);
        if (d < d0) {
          d0 = d;
          sapaKini = q;
        }
      });
      if (sapaKini) {
        const t2 = "Sapa " + sapaKini.o.nama;
        b.hidden = false;
        b.classList.remove("kunci");
        if (b.textContent !== t2) b.textContent = t2;
        return;
      }
    }
    b.hidden = !dekat;
    if (!dekat) return;
    const t = dw ? punya() ? "Beri " + S.misi.t : "Tanya" : dekat.kunci ? dekat.nama + " segera dibuka" : "Masuk " + dekat.nama;
    if (b.textContent !== t) b.textContent = t;
    b.classList.toggle("kunci", !dw && !!dekat.kunci);
  }
  function masukKe(p) {
    if (p.kunci) {
      Suara.main("puk");
      return Koin.kabar(p.nama + " sedang disiapkan. Tunggu, ya!");
    }
    const o = S.orang.find((q) => q.utama);
    if (o) Object.assign(o, { tempat: p.n, kursi: null, tidur: false, pose: "berdiri", x: 430 + Mabar.urutan() % 3 * 125, y: 862 - Math.floor(Mabar.urutan() / 3) * 50 });
    S.diPeta = p.n;
    tutup();
    Suara.main("buka");
    $("#peta").classList.remove("on");
    $("#kontrol").hidden = false;
    masuk(p.n);
  }
  function bingkai(t, gl) {
    const dt = Math.min(0.05, (t - tL) / 1e3);
    tL = t;
    const o = S.orang.find((q) => q.utama), kc = o ? JSON.stringify({ ...o, x: 0, y: 0, pg: 0, tempat: 0, pose: 0, kursi: 0, tidur: 0, dk: 0 }) : "";
    if (kc !== kunciAku) {
      if (aku) aku.forEach((g) => sc.remove(g));
      kunciAku = kc;
      aku = o ? ["berdiri", "jalan0", "jalan1"].map((q) => {
        const g = TIGA.orang({ ...o, pg: [] }, q);
        g.scale.setScalar(0.72 * SKALA[o.u]);
        sc.add(g);
        return g;
      }) : null;
    }
    let [x, y] = $("#dandan").classList.contains("on") || Cerita.sibuk() || Level.memasang() ? [0, 0] : Analog.arah(), jl = 0;
    const v = 560 * dt;
    if (x || y) {
      [x, y] = [x * Math.cos(ARAH) + y * Math.sin(ARAH), y * Math.cos(ARAH) - x * Math.sin(ARAH)];
      jalur = [];
      semua = 0;
      P.r = Math.atan2(x, y);
      jl = 1;
      geserAku(x * v, y * v);
    } else if (jalur.length) {
      let s2 = v;
      while (s2 > 0 && jalur.length) {
        const [a2, b2] = jalur[0], dx = a2 - P.x, dz = b2 - P.z, d = Math.hypot(dx, dz);
        if (d < 2) {
          jalur.shift();
          continue;
        }
        const l = Math.min(s2, d);
        P.r = Math.atan2(dx, dz);
        if (!geserAku(dx / d * l, dz / d * l)) {
          if (performance.now() - terhalang > 50 || (tunggu += dt) > 4) {
            jalur = [];
            tunggu = 0;
          }
          break;
        }
        tunggu = 0;
        s2 -= l;
      }
      jl = 1;
    }
    if (aku) aku.forEach((g, i) => {
      g.visible = jl ? i === 1 + Math.floor(t / 160) % 2 : !i;
      g.position.set(P.x, P.h + (jl ? Math.abs(Math.sin(t / 160 * Math.PI)) * 8 : 0), P.z);
      const d = (jl || lawanDi ? P.r : ARAH) - g.rotation.y;
      g.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * (jl ? 14 : 3));
    });
    Level.gerak(t, dt, P);
    Mancing.gerak(t);
    Kurir.gerak();
    Cerita.gerak(t, dt, P);
    Mabar.gerak(t, dt, P);
    const ps = Cerita.pesta();
    warga.forEach((w2, i) => {
      var _a;
      if (((_a = Cerita.langkah()) == null ? void 0 : _a.ikut) === w2.wg) return;
      const s2 = t - (w2.senang || -9e9) < 2600 || ps && Math.hypot(w2.g.position.x - ps.x, w2.g.position.z - ps.z) < 420 || cakap === w2.wg;
      const rk = w2 === lawan ? Math.atan2(P.x - w2.g.position.x, P.z - w2.g.position.z) * 0.75 + ARAH * 0.25 : ARAH;
      w2.g.rotation.y += (rk - w2.g.rotation.y) * Math.min(1, dt * 7);
      w2.g.position.y = w2.h + Math.max(0, Math.sin(t / (s2 ? 110 : 430) + i * 1.4)) * (s2 ? 46 : 9);
    });
    W.gerak(t, dt, P);
    titik.forEach((g, i) => {
      const d = dekat === PULAU[i];
      g.scale.setScalar(d ? 1.12 + Math.sin(t / 160) * 0.05 : 1);
    });
    const tegak = innerHeight > innerWidth, ke = semua ? V(W.kavling ? 60 : 0, W.kavling ? 60 : 330, W.kavling ? 130 : 40) : V(P.x, P.h + 60, P.z - 40), jk = semua ? jauhSemua() : 2700, s = Math.min(1, dt * 3.2);
    fokus.lerp(ke, s);
    jauh += (jk - jauh) * s;
    const bc = lawan || cakap;
    if (bc && lawanDi) {
      fokus.lerp(V((P.x + lawanDi.x) / 2, P.h + 40, Math.max(P.z, lawanDi.z) + 60), Math.min(1, dt * 5));
      jauh += (1250 - jauh) * Math.min(1, dt * 4);
    } else if (intip && t < intip.t) {
      fokus.lerp(V(intip.x, 60, intip.z), Math.min(1, dt * 6));
    }
    sudut += ((bc ? 0.5 : semua ? 0.5 : 0.6) - sudut) * Math.min(1, dt * 4);
    const a = ARAH, n = sudut;
    const sa = Math.sin(a), ca = Math.cos(a), rl = dt * 7;
    rendah.forEach((q) => {
      const dx = q.x - P.x, dz = q.z - P.z, m2 = dx * sa + dz * ca, l = Math.abs(dx * ca - dz * sa), tutup2 = !semua && m2 > 60 && m2 < q.t / Math.tan(n) + 130 && l < q.w + 60;
      q.u += ((tutup2 ? 0.28 : 1) - q.u) * Math.min(1, rl);
      q.g.scale.y = q.s * q.u;
    });
    cam.aspect = innerWidth / innerHeight;
    cam.position.set(fokus.x + Math.sin(a) * Math.cos(n) * jauh, fokus.y + Math.sin(n) * jauh, fokus.z + Math.cos(a) * Math.cos(n) * jauh);
    cam.lookAt(fokus);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    const m = S.malam, R = Math.min(4600, jauh * 0.72);
    langit.intensity = m ? 0.9 : 2;
    langit.color.set(m ? "#8f9aff" : "#ffffff");
    surya.intensity = m ? 0.7 : 2.1;
    surya.color.set(m ? "#a9b4ff" : "#fff0d4");
    if (sc.malam !== m) {
      sc.malam = m;
      const c = sc.langit.image, x2 = c.getContext("2d"), g = x2.createLinearGradient(0, 0, 0, 150);
      W.warnaLangit[m ? 1 : 0].forEach((q, i) => g.addColorStop(i, q));
      x2.fillStyle = g;
      x2.fillRect(0, 0, 4, 256);
      sc.langit.needsUpdate = true;
      ["#a9d8f8", "#86b9e6", "#6f9fd2"].forEach((q, i) => sc.siluet[i].color.set(m ? ["#39427f", "#2f3770", "#272e60"][i] : q));
      sc.matahari.siang.visible = !m;
      sc.matahari.bulan.visible = !!m;
    }
    if (sc.matahari.parent !== cam) {
      cam.children.slice().forEach((q) => cam.remove(q));
      cam.add(sc.matahari);
    }
    sc.matahari.position.set(cam.aspect * 1480, 2010 + Math.sin(t / 1400) * 26, -11e3);
    sc.matahari.children.forEach((q) => {
      if (q.sinar) q.sinar.rotation.z = t / 9e3;
    });
    surya.position.set(fokus.x - 1500, 3200, fokus.z + 1500);
    surya.target.position.copy(fokus);
    if (Math.abs((surya.R || 0) - R) > 60) {
      surya.R = R;
      Object.assign(surya.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 100, far: 11e3 });
      surya.shadow.camera.updateProjectionMatrix();
    }
    penunjuk(t);
    if (kertas) kertas = kertas.filter((q) => {
      q.u += dt / 2.6;
      q.g.position.set(q.x, q.h + Math.sin(Math.min(1, q.u * 1.4) * Math.PI * 0.75) * 420, q.z);
      q.g.position.x += Math.cos(q.a) * q.u * 420;
      q.g.position.z += Math.sin(q.a) * q.u * 300;
      q.g.rotation.set(t / 200 + q.a, t / 300, 0);
      if (q.u < 1) return true;
      sc.remove(q.g);
      return false;
    });
    tombol();
    const w = peminta(), b = $("#minta");
    b.hidden = !w || !b.firstChild || Cerita.sibuk();
    if (w) {
      const [p, q] = layar(V(w.g.position.x, w.h + 290 * SKALA[w.o.u] * 0.85, w.g.position.z));
      b.style.left = p + "px";
      b.style.top = q + "px";
    }
    gl.render(sc, cam);
  }
  let lawan = null, lawanDi = null, cakap = null, sudut = 0.5, intip = null, kertas = null, tanda = null;
  function hadap(q) {
    lawan = q.n || null;
    lawanDi = { x: q.x, z: q.z };
    P.r = Math.atan2(q.x - P.x, q.z - P.z);
    jalur = [];
    semua = 0;
    Analog.henti();
  }
  function pindahWarga(n, q) {
    n.h = q.h;
    n.g.position.set(q.x, q.h, q.z);
  }
  function penunjuk(t) {
    if (!tanda || tanda.parent !== sc) {
      tanda = TIGA.model("kt-tanda", () => {
        k(-17, -86, 34, 46, 26, "#ffcf3d", 0, { r: 7, e: 0.35 });
        [[42, -44], [30, -30], [16, -16]].forEach(([w, y2]) => k(-w, y2, w * 2, 17, 26, "#ffcf3d", 0, { r: 6, e: 0.35 }));
      });
      sc.add(tanda);
    }
    const q = Cerita.sibuk() ? null : Cerita.terdekat(), e = $("#panah");
    tanda.visible = !!q;
    e.hidden = true;
    $("#tujuan").classList.toggle("sembunyi", Cerita.sibuk());
    if (!q) return;
    const tg = q.w ? q.w === "mochi" ? 130 : 330 * SKALA[q.n && q.n.o.u || 0] : 110, s = Math.max(1, jauh / 3e3);
    tanda.position.set(q.x, q.h + tg + Math.sin(t / 230) * 14, q.z);
    tanda.scale.setScalar(s);
    tanda.rotation.y = ARAH + Math.sin(t / 500) * 0.35;
    const [x, y] = layar(V(q.x, q.h + 60, q.z)), m = 74;
    if (x > 20 && x < innerWidth - 20 && y > 60 && y < innerHeight - 10) return;
    const cx = innerWidth / 2, cy = innerHeight / 2, dx = x - cx, dy = y - cy, f = Math.min((cx - m) / Math.abs(dx || 1), (cy - m) / Math.abs(dy || 1));
    e.hidden = false;
    e.style.transform = `translate(${cx + dx * f - 30}px,${cy + dy * f - 30}px) rotate(${Math.atan2(dy, dx)}rad)`;
  }
  function keluarkan(q) {
    if (Math.abs(P.x - q.x) < 210 && P.z > q.gz - 145 && P.z < q.gz + 150) {
      P.x = q.tx;
      P.z = q.tz;
      P.h = q.h;
    }
  }
  function rayakan(D = P) {
    const C = ["#ff5f8f", "#ffcf3d", "#5fcb62", "#3fb0f7", "#a57cf0", "#ff9f3d"];
    kertas = Array.from({ length: 48 }, (_, i) => {
      const g = TIGA.model("kt-kertas" + i % 6, () => k(-9, -9, 18, 18, 8, C[i % 6], 0, { r: 3, e: 0.4 }));
      sc.add(g);
      return { g, u: -(i % 6) * 0.05, a: i * 2.4, x: D.x, z: D.z, h: D.h };
    });
  }
  function buka() {
    if (!TIGA.on) return false;
    pakai(mana());
    $("#bganti").classList.toggle("kepulau", mana() === "kota");
    $("#bganti").setAttribute("aria-label", mana() === "kota" ? "Pindah ke peta pulau" : "Pindah ke peta kota");
    const p = PULAU.find((q) => q.n === (S.diPeta || S.kini)) || PULAU[0];
    P = { x: p.tx, z: p.tz, h: p.h, r: 0 };
    jalur = [];
    Analog.henti();
    wargaBaru();
    if (!S.misi || !warga.some((w) => w.o.id === S.misi.o && !BUKAN.includes(w.wg))) misiBaru();
    gambarMinta();
    Level.pasang();
    Mancing.pasang();
    Cerita.pasang();
    if (!aktif) {
      fokus.set(0, 400, 40);
      jauh = jauhSemua();
    }
    semua = 1;
    clearTimeout(buka.t);
    buka.t = setTimeout(() => {
      semua = 0;
    }, 1500);
    aktif = true;
    TIGA.adegan = bingkai;
    document.body.classList.add("dikota");
    $("#kontrol").hidden = false;
    $("#kmulai").hidden = true;
    Koin.gambar();
    return true;
  }
  function tutup() {
    if (!aktif) return;
    aktif = false;
    Cerita.batal();
    Mancing.selesai();
    Level.batal();
    Level.tutup();
    $("#panah").hidden = $("#tujuan").hidden = $("#paket").hidden = true;
    lawan = lawanDi = cakap = null;
    clearTimeout(buka.t);
    if (TIGA.adegan === bingkai) TIGA.adegan = null;
    document.body.classList.remove("dikota");
    $("#masuk").hidden = $("#minta").hidden = true;
    Analog.henti();
  }
  $("#tiga").addEventListener("pointerdown", ketuk);
  $("#masuk").onclick = () => {
    if (aksiKini) return aksiKini.jalan();
    if (sapaKini) {
      hadap({ x: sapaKini.g.position.x, z: sapaKini.g.position.z, n: sapaKini });
      return Cerita.sapa(sapaKini.wg);
    }
    if (!dekat) return;
    dekat.g && dekat.o ? beri(dekat) : masukKe(dekat);
  };
  $("#bsemua").onclick = () => {
    clearTimeout(buka.t);
    semua = semua ? 0 : 1;
    Suara.main("klik");
  };
  $("#bganti").onclick = () => {
    S.petaKini = mana() === "kota" ? "pulau" : "kota";
    S.diPeta = dekat && dekat.n || S.diPeta;
    Suara.main("buka");
    simpan();
    buka();
  };
  const punyaAlat = { adegan: () => sc, npc: (w) => warga.find((q) => q.wg === w), titik: cariTitik, aku: () => ({ ...P }), pindahWarga, asli: () => warga.forEach((w) => pindahWarga(w, w.asal)), bicara(w) {
    cakap = w;
    if (!w) {
      lawan = lawanDi = null;
    }
  }, hadap, rayakan, keluarkan, lihat(q) {
    intip = { x: q.x, z: q.z, t: performance.now() + 1500 };
    semua = 0;
  } };
  return { ...punyaAlat, buka, tutup, masukKe, aktif: () => aktif, get PULAU() {
    return PULAU;
  }, get W() {
    return W;
  }, mana, bebas, cariJalan, keadaan: () => ({ P, dekat, jalur, warga }), pindah(x, z) {
    var _a;
    P.x = x;
    P.z = z;
    P.h = (_a = bebas(x, z)) != null ? _a : P.h;
    jalur = [];
  }, layar, peminta, semua: (v) => {
    semua = v;
    clearTimeout(buka.t);
  } };
})();
