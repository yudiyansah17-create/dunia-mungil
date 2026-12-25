const KotaBesar = (T, alat) => {
  const { k, muka } = Balok, RX = [-2290, -850, 850, 2290], RZ = [-420, 480, 1440], J = 110, TR = 190, H = 17, dekat = (v, R, a, b) => R.some((q) => {
    const d = Math.abs(v - q);
    return d >= a && d < b;
  });
  const TEMPAT = [
    { n: "rumah", nama: "Rumah", x: -1720, gz: 30, g: "b_rumah", s: 1.25 },
    { n: "eskrim", nama: "Toko Es Krim", x: -1960, gz: -880, g: "b_eskrim", s: 1.2 },
    { n: "salon", nama: "Salon", x: -1330, gz: -880, g: "b_salon", s: 1.2 },
    { n: "mall", nama: "Mall", x: 0, gz: 10, g: "b_mall", s: 1.45 },
    { n: "toko", nama: "Toko", x: -330, gz: -880, g: "b_toko", s: 1.2 },
    { n: "taman", nama: "Taman", x: 0, gz: 1e3, g: "b_taman", s: 1.35 },
    { n: "klinik", nama: "Dokter Hewan", x: 1330, gz: 30, g: "b_klinik", s: 1.2, kunci: 1 },
    { n: "resto", nama: "Restoran", x: 1330, gz: -880, g: "b_resto", s: 1.2, kunci: 1 }
  ].map((p) => ({ ...p, h: H, z: p.gz, tx: p.x, tz: p.gz + 110 * p.s + 105 }));
  const HALANG = TEMPAT.map((p) => {
    const w = (p.n === "mall" ? 225 : p.n === "taman" ? 165 : 155) * p.s;
    return [p.x - w, p.x + w, p.gz - 90 * p.s, p.gz + 88 * p.s];
  });
  const kavling = [[330, -880], [1880, -880], [1880, 30], ...[-880, 30, 1e3].flatMap((z) => [-2740, -3220, 2740, 3220].map((x) => [x, z])), [-1880, 1e3], [-1280, 1e3]].map(([x, gz]) => ({ x, gz, h: H, tx: x, tz: gz + 215 }));
  const GEDUNG = [], WARNA = ["#ff9fb2", "#ffd166", "#7fd8c4", "#8fb8ff", "#c9a7ff", "#ffb27a", "#a8dc8c", "#f7f0ff"], diJalan = (x) => RX.some((q) => Math.abs(x - q) < 340);
  for (let i = -5; i <= 8; i++) for (let b = 0; b < 2; b++) {
    const x = i * 420 + b * 200, w = 270 + Math.abs(i * 37 + b * 53) % 80;
    if (!diJalan(x) && (x > -900 || !b)) GEDUNG.push([x, -1400 - b * 400, w, 300 + Math.abs(i * 211 + b * 167) % 300 + b * 160, 240]);
  }
  const POHON = [[-2060, 200], [-1330, -40], [-1190, 180], [-2010, -80], [-560, 230], [560, 230], [430, 860], [-560, 760], [560, 760], [520, 1200], [-1650, -700], [-20, -700], [1610, -720], [1610, 180], [-1580, 1160], [-2990, -700], [2980, -700], [-2980, 200], [2980, 200], [-2980, 1180], [2980, 1180]], HUTAN = [];
  POHON.forEach(([x, z]) => HALANG.push([x - 22, x + 22, z - 20, z + 20]));
  HALANG.push([-590, -330, 860, 1100], [1225, 1590, 720, 1130], [1690, 2065, 720, 1130], [1580, 1700, 720, 985], [1080, 1195, 1010, 1085]);
  const DASAR = HALANG.length;
  for (let i = 0; i < 150; i++) {
    const x = -4300 + i * 1373 % 8600, z = i % 3 ? 1850 + i * 719 % 900 : -1300 - i * 719 % 1e3;
    if (RX.some((q) => Math.abs(x - q) < 230) || z < 0 && x > -1500 || z < 0 && x < -3300) continue;
    HUTAN.push([x, z]);
  }
  for (let i = 0; i < 26; i++) HUTAN.push([(i % 2 ? 1 : -1) * (3750 + i * 97 % 330), -900 + i * 389 % 2700]);
  const jalan = (x, z) => dekat(x, RX, 0, J) || dekat(z, RZ, 0, J);
  function zebra(x, z) {
    const a = dekat(x, RX, 0, J), b = dekat(z, RZ, 0, J);
    return a !== b && (a ? dekat(z, RZ, J, TR) : dekat(x, RX, J, TR) || Math.abs(x) < 65);
  }
  const tinggi = (x, z) => Math.abs(x) > 3480 || z < -1060 || z > 1720 ? null : jalan(x, z) ? 0 : H;
  const mobil = [], BATAS = { x: 4e3, z: 2700 };
  let jam = 0;
  [...RZ.map((q) => ["x", q]), ...RX.map((q) => ["z", q])].forEach(([s, c], i) => [1, -1].forEach((a, q) => {
    for (let n = 0; n < 2; n++) {
      const jn = (i * 3 + q * 2 + n) % 6;
      mobil.push({ s, a, c: c + (s === "x" ? -a : a) * 55, p: -BATAS[s] * 0.9 + n * BATAS[s] + (i * 577 + q * 911) % 800, L: jn === 5 ? 270 : 165, jn, v: 0 });
    }
  }));
  const hijau = (s) => {
    const f = jam % 14;
    return s === "x" ? f < 4.2 : f >= 7 && f < 11.2;
  }, kuning = (s) => {
    const f = jam % 14;
    return s === "x" ? f >= 4.2 && f < 5.4 : f >= 11.2 && f < 12.4;
  };
  const G0 = 450, px = (m) => m.s === "x" ? m.p : m.c, pz = (m) => m.s === "x" ? m.c : m.p;
  function jalankan(dt, P) {
    jam += dt;
    const orang = P && jalan(P.x, P.z);
    for (const m of mobil) {
      const R = m.s === "x" ? RX : RZ, B = BATAS[m.s];
      let mau = 270;
      if (orang) {
        const l = Math.abs((m.s === "x" ? P.z : P.x) - m.c), d = ((m.s === "x" ? P.x : P.z) - m.p) * m.a;
        if (l < 135 && d > -m.L / 2 && d < m.L / 2 + 170) mau = 0;
      }
      for (const o of mobil) {
        if (o === m || o.s !== m.s || o.c !== m.c) continue;
        const d = ((o.p - m.p) * m.a % (2 * B) + 2 * B) % (2 * B);
        if (d < (o.L + m.L) / 2 + 80) mau = 0;
      }
      for (const r of R) {
        const d = (r - m.p) * m.a - TR - 15 - m.L / 2;
        if (d >= -6 && d < 45) {
          const sl = mobil.some((o) => o.s !== m.s && Math.abs(px(o) - (m.s === "x" ? r : m.c)) < (m.s === "x" ? J : TR) && Math.abs(pz(o) - (m.s === "x" ? m.c : r)) < TR + o.L / 2);
          if (!hijau(m.s) || sl) mau = 0;
        }
      }
      m.v += (mau - m.v) * Math.min(1, dt * (mau ? 2.5 : 14));
      if (!mau && m.v < 12) m.v = 0;
      m.p += m.a * m.v * dt;
      {
        const g = m.s === "z" ? G0 : 0;
        if ((m.p - g) * m.a > B) m.p -= 2 * B * m.a;
      }
    }
  }
  const kena = (x, z) => {
    let j = 1e9;
    for (const m of mobil) {
      const a = Math.abs((m.s === "x" ? x : z) - m.p), b = Math.abs((m.s === "x" ? z : x) - m.c);
      if (a < m.L / 2 + 22 && b < 62) j = Math.min(j, Math.hypot(a, b));
    }
    return j;
  };
  const bentukMobil = (jn, c) => () => {
    const bis = jn === 5, L = bis ? 270 : 165;
    k(-45, bis ? -118 : -62, 90, bis ? 104 : 44, L, c, 0, { r: 12 });
    if (bis) {
      k(-47, -104, 94, 38, L - 40, "#bdeaff", 0, { r: 5 });
      for (let i = -1; i <= 2; i++) k(-48.5, -106, 97, 42, 9, c, i * 60 - 30, { r: 2 });
      k(-38, -106, 76, 42, 8, "#bdeaff", L / 2 - 1, { r: 6 });
    } else {
      k(-39, -100, 78, 46, 88, jn === 1 ? "#fff6d8" : "#ffffff", -8, { r: 12 });
      k(-41, -92, 82, 26, 66, "#8fd4f7", -8, { r: 5 });
      k(-32, -92, 64, 28, 92, "#8fd4f7", -8, { r: 6 });
      if (jn === 1) k(-18, -116, 36, 18, 18, "#ffcf3d", -8, { r: 5 });
    }
    [-34, 34].forEach((x) => {
      k(x - 9, -50, 18, 16, 8, "#fff6c9", L / 2, { r: 6 });
      k(x - 9, -50, 18, 14, 8, "#ff5f6d", -L / 2, { r: 5 });
      [-L * 0.3, L * 0.3].forEach((z) => k(x + Math.sign(x) * 5 - 9, -34, 18, 34, 36, "#4a4763", z, { r: 9 }));
    });
    muka(0, -36, L / 2 + 1, 0.8);
  };
  const pohon = () => {
    k(-13, -70, 26, 74, 26, "#9a6a48", 0, { r: 6 });
    k(-62, -160, 124, 100, 116, "#6fc76b", 0, { r: 30 });
    k(-44, -206, 92, 74, 88, "#86d977", 0, { r: 26 });
    k(-56, -112, 20, 18, 14, "#ff8fa8", 58, { r: 7 });
    k(26, -140, 18, 18, 14, "#ff8fa8", 56, { r: 7 });
    muka(0, -98, 59, 1.3);
  };
  const banyak = (sc, kunci, f, L) => {
    const o = new T.Object3D();
    TIGA.model(kunci, f).traverse((m) => {
      if (!m.isMesh) return;
      const q = new T.InstancedMesh(m.geometry, m.material, L.length);
      L.forEach(([x, y, z, s = 1, r = 0], i) => {
        o.position.set(x, y, z);
        o.scale.setScalar(s);
        o.rotation.set(0, r, 0);
        o.updateMatrix();
        q.setMatrixAt(i, o.matrix);
      });
      q.castShadow = m.castShadow;
      q.receiveShadow = m.receiveShadow;
      q.customDepthMaterial = m.customDepthMaterial;
      q.frustumCulled = false;
      sc.add(q);
    });
  };
  const terowongan = () => {
    k(-260, -330, 520, 330, 300, "#8fcc72", 0, { r: 60 });
    k(-210, -390, 400, 110, 220, "#9bd67d", -10, { r: 46 });
    k(-150, -262, 300, 262, 26, "#b7b0c9", 146, { r: 40 });
    k(-118, -226, 236, 230, 20, "#3a3555", 154, { r: 34 });
    [-150, 112].forEach((x) => k(x, -90, 38, 90, 34, "#cfc9de", 148, { r: 8 }));
  };
  let jendela, sinar, lampu, model = [], gelap = null;
  const JD = [];
  function bangun(sc, taruh) {
    const petak = (a, b, c, d, y, h, w, r = 6) => k(a, -y, b - a, h, d - c, w, (c + d) / 2, { r }), sel = (R, a, b) => {
      const e = [a, ...R.flatMap((q) => [q - TR, q + TR]), b];
      return Array.from({ length: R.length + 1 }, (_, i) => [e[i * 2], e[i * 2 + 1]]);
    }, KX = sel(RX, -3560, 3560), KZ = sel(RZ, -1150, 1800);
    PEMANDANGAN(sc, taruh, "#97d178", "#8fcc72");
    taruh("kbtanah", () => {
      RZ.forEach((z) => petak(-4100, 4100, z - J - 4, z + J + 4, 0, 12, "#7f7c95", 1));
      RX.forEach((x) => petak(x - J - 4, x + J + 4, -2350, 3250, 0, 12, "#7f7c95", 1));
      const U = TR - J;
      KX.forEach(([a, b], i) => KZ.forEach(([c, d], j) => {
        petak(a - U, b + U, c - U, d + U, 14, 40, "#eadff0", 12);
        const pl = i === 2 && j === 1;
        petak(a, b, c, d, H, 30, pl ? "#ffe9c2" : "#a6db8a", 8);
        const x0 = a, x1 = b, z0 = c, z1 = d, nx = Math.round((x1 - x0) / 120), nz = Math.round((z1 - z0) / 120), sx = (x1 - x0) / nx, sz = (z1 - z0) / nz;
        for (let p = 0; p < nx; p++) for (let q = 0; q < nz; q++) if ((p + q) % 2) petak(x0 + p * sx + 2, x0 + (p + 1) * sx - 2, z0 + q * sz + 2, z0 + (q + 1) * sz - 2, H + 1.6, 6, pl ? "#f8dcae" : "#9bd280", 2);
        const ub = (x, z) => petak(x + 2, x + 78, z + 2, z + 78, 15.6, 6, "#dccbe4", 2);
        for (let x = x0, n = 0; x < x1 - 40; x += 80, n++) if (n % 2) {
          if (j > 0) ub(x, c - U);
          if (j < 3) ub(x, d);
        }
        for (let z = z0, n = 0; z < z1 - 40; z += 80, n++) if (n % 2) {
          if (i > 0) ub(a - U, z);
          if (i < 4) ub(b, z);
        }
      }));
      const putih = (x, z, w, d) => k(x - w / 2, -1.6, w, 5, d, "#ffffff", z, { r: 1 });
      RZ.forEach((z) => {
        for (let x = -3960; x <= 3960; x += 130) if (!dekat(x, RX, 0, 240) && Math.abs(x) > 110) putih(x, z, 64, 9);
        [-0, ...RX.flatMap((r) => [r - 150, r + 150])].forEach((x) => {
          for (let q = -2; q <= 2; q++) putih(x, z + q * 42, x ? 72 : 118, 22);
        });
      });
      RX.forEach((x) => {
        for (let z = -2200; z <= 3100; z += 130) if (!dekat(z, RZ, 0, 240)) putih(x, z, 9, 64);
        RZ.forEach((r) => [-150, 150].forEach((o2) => {
          for (let q = -2; q <= 2; q++) putih(x + q * 42, r + o2, 22, 72);
        }));
      });
      TEMPAT.forEach((p) => {
        for (let q = 0; q < 3; q++) k(p.x - 34 + q % 2 * 12, -H - 7, 62, 12, 34, "#fff6e2", p.gz + 100 * p.s + q * 34, { r: 6 });
      });
      for (let x = -3500; x <= 3500; x += 100) if (!dekat(x, RX, 0, 230)) [-1105, 1770].forEach((z) => k(x - 46, -H - 38, 92, 42, 40, x / 100 % 2 ? "#5fb862" : "#6cc46c", z, { r: 12 }));
      for (let z = -1100; z <= 1740; z += 100) if (!dekat(z, RZ, 0, 230)) [-3530, 3530].forEach((x) => k(x - 20, -H - 38, 40, 42, 92, z / 100 % 2 ? "#5fb862" : "#6cc46c", z, { r: 12 }));
    }, 0, 0, 0);
    taruh("kbgedung", () => GEDUNG.forEach(([x, z, w, h, d], i) => {
      const c = WARNA[(i * 5 + 1) % 8], y = -h - H;
      k(x - w / 2, y, w, h, d, c, z, { r: 14 });
      k(x - w / 2 - 9, y - 14, w + 18, 30, d + 18, "#ffffff", z, { r: 9 });
      k(x - w / 2 - 7, -H - 26, w + 14, 28, d + 14, "#d9cbe6", z, { r: 7 });
      if (i % 3 === 0) {
        k(x - 55, y - 74, 110, 66, 90, "#ffcf3d", z, { r: 12 });
        k(x - 4, y - 136, 8, 66, 8, "#9d97b5", z, { r: 2 });
        k(x - 11, y - 152, 22, 22, 22, "#ff6f7d", z, { r: 9 });
      } else if (i % 3 === 1) {
        k(x - 60, y - 60, 70, 50, 70, "#e8e2f2", z, { r: 8 });
        k(x + 30, y - 44, 50, 34, 50, "#b8e986", z, { r: 12 });
      } else {
        k(x - w * 0.32, y - 84, w * 0.64, 74, d * 0.62, c, z, { r: 12 });
        k(x - w * 0.35, y - 98, w * 0.7, 20, d * 0.68, "#ffffff", z, { r: 7 });
      }
      k(x - 34, -H - 74, 68, 74, 10, "#7a5cc9", z + d / 2, { r: 7 });
      k(x - 52, -H - 96, 104, 20, 40, "#ff8fa8", z + d / 2 + 14, { r: 7 });
      const n = Math.max(3, Math.floor((w - 40) / 72)), f = Math.floor((h - 150) / 74), s = x > 0 ? -1 : 1;
      for (let q = 0; q < f; q++) {
        for (let p = 0; p < n; p++) JD.push([x + (p - (n - 1) / 2) * ((w - 50) / n), H + 150 + q * 74, z + d / 2 + 2, 0]);
        for (let p = -1; p <= 1; p++) if (Math.abs(x) > 150) JD.push([x + s * (w / 2 + 2), H + 150 + q * 74, z + p * 68, s * Math.PI / 2]);
      }
    }), 0, 0, 0);
    jendela = new T.InstancedMesh(new T.PlaneGeometry(42, 46), new T.MeshBasicMaterial({ color: "#ffffff" }), JD.length);
    const o = new T.Object3D();
    JD.forEach(([x, y, z, r], i) => {
      o.position.set(x, y, z);
      o.rotation.y = r;
      o.updateMatrix();
      jendela.setMatrixAt(i, o.matrix);
    });
    jendela.frustumCulled = false;
    sc.add(jendela);
    banyak(sc, "kbpohon", pohon, [...POHON.map(([x, z], i) => [x, H, z, 0.95 + i % 4 * 0.1, 0.3]), ...HUTAN.map(([x, z], i) => [x, -3, z, 1 + i % 5 * 0.13, 0.2 + i % 3 * 0.2])]);
    banyak(sc, "kbterowongan", terowongan, [...RZ.flatMap((z) => [[-4080, -3, z, 1, Math.PI / 2], [4080, -3, z, 1, -Math.PI / 2]]), ...RX.map((x) => [x, -3, -2330, 1, 0])]);
    taruh("kbmancur", () => PB.air_mancur(), -460, H, 980, 1.1);
    const LP = [-3300, -1500, -500, 500, 1500, 3300].flatMap((x) => RZ.map((z) => [x, z - 150]));
    banyak(sc, "kblampu", () => PB.lampu_jalan(), LP.map(([x, z]) => [x, 14, z]));
    sinar = new T.InstancedMesh(new T.CircleGeometry(150, 28), new T.MeshBasicMaterial({ color: "#ffe08a", transparent: true, opacity: 0.28, depthWrite: false }), LP.length);
    o.rotation.set(-Math.PI / 2, 0, 0);
    LP.forEach(([x, z], i) => {
      o.position.set(x, 20.5, z + 20);
      o.updateMatrix();
      sinar.setMatrixAt(i, o.matrix);
    });
    sinar.frustumCulled = false;
    sc.add(sinar);
    [[-460, 1210, "#ffb35c"], [430, 960, "#8fb8ff"]].forEach(([x, z, c], i) => taruh("kbbangku" + i, () => {
      k(-70, -44, 140, 14, 46, c, 0, { r: 5 });
      k(-70, -84, 140, 34, 12, c, -22, { r: 5 });
      [-52, 40].forEach((q) => k(q, -32, 12, 34, 38, "#8a5a3f", 0, { r: 3 }));
    }, x, H, z));
    taruh("kbkolam", () => {
      k(-430, -12, 860, 14, 430, "#e8cf9a", 0, { r: 100 });
      k(-404, -14, 808, 12, 396, "#ffffff", 0, { r: 96 });
      k(-394, -15.5, 788, 12, 384, "#46bfe6", 0, { r: 92 });
      [[-250, -90, 150], [130, -110, 190], [-300, 60, 110], [210, 70, 120]].forEach(([x, z, w]) => k(x, -17, w, 4, 12, "#a6e6f7", z, { r: 2 }));
      [[-330, -30], [-290, -120], [310, -40], [270, 120]].forEach(([x, z], i) => {
        k(x - 32, -20, 64, 7, 52, "#6cc46c", z, { r: 22 });
        if (i % 2) k(x - 11, -36, 22, 18, 22, "#ff9fcb", z, { r: 8 });
      });
      for (let i = 0; i < 9; i++) k(-54, -30, 108, 11, 27, i % 2 ? "#c98a4e" : "#d99a5c", 48 + i * 29, { r: 4 });
      [[-54, 60], [42, 60], [-54, 190], [42, 190]].forEach(([x, z]) => k(x, -52, 13, 54, 13, "#a86a3c", z, { r: 4 }));
      [[-404, -160], [380, -170], [-390, 170], [396, 150]].forEach(([x, z], i) => {
        k(x - 30, -34, 60, 36, 52, "#b9b3cf", z, { r: 16 });
        if (i < 2) [0, 14, 28].forEach((q, n) => {
          k(x + q - 10, -92 + n * 12, 6, 70, 6, "#6cb85c", z + 32, { r: 2 });
          k(x + q - 13, -108 + n * 12, 12, 24, 12, "#a8693f", z + 32, { r: 5 });
        });
      });
    }, 1645, H, 925);
    const mt = () => ["#ff4d5e", "#ffc928", "#3ddc84"].map(() => new T.MeshBasicMaterial());
    lampu = { x: mt(), z: mt() };
    const bola = new T.SphereGeometry(13, 14, 10);
    const TI = { x: [], z: [] };
    RX.forEach((x) => RZ.forEach((z) => {
      TI.x.push([x - 135, 14, z + 135, 1.1, 0.3]);
      TI.z.push([x + 135, 14, z - 135, 1.1, 0.3]);
    }));
    banyak(sc, "kbtiang", () => {
      k(-6, -250, 12, 252, 12, "#6f6985", 0, { r: 4 });
      k(-14, -10, 28, 12, 28, "#6f6985", 0, { r: 4 });
      k(-24, -262, 48, 118, 30, "#4a4763", 4, { r: 11 });
    }, [...TI.x, ...TI.z]);
    for (const s of ["x", "z"]) lampu[s].forEach((m, i) => {
      const n = new T.InstancedMesh(bola, m, TI[s].length);
      TI[s].forEach(([x, y, z, u, r], q) => {
        o.position.set(x + Math.sin(r) * 22, y + (242 - i * 35) * u, z + Math.cos(r) * 22);
        o.rotation.set(0, 0, 0);
        o.scale.setScalar(u);
        o.updateMatrix();
        n.setMatrixAt(q, o.matrix);
      });
      n.frustumCulled = false;
      sc.add(n);
    });
    const C = ["#ff6f7d", "#ffcf3d", "#58b4f2", "#a57cf0", "#6fd6a4", "#ff9a3d"];
    mobil.forEach((m) => model.push(taruh("kbmobil" + m.jn, bentukMobil(m.jn, C[m.jn]), px(m), 0, pz(m), 1, m.s === "x" ? m.a * Math.PI / 2 : m.a > 0 ? 0 : Math.PI)));
  }
  function gerak(t, dt, P) {
    jalankan(dt, P);
    mobil.forEach((m, i) => {
      const g2 = model[i];
      g2.position.set(px(m), m.v > 20 ? Math.sin(t / 70 + i) * 1.4 : 0, pz(m));
      g2.scale.setScalar(Math.max(0.01, Math.min(1, (BATAS[m.s] - Math.abs(m.p - (m.s === "z" ? G0 : 0))) / 90)));
    });
    for (const s of ["x", "z"]) {
      const n = hijau(s) ? 2 : kuning(s) ? 1 : 0;
      lampu[s].forEach((m, i) => m.color.set(i === n ? ["#ff4d5e", "#ffc928", "#3ddc84"][i] : ["#6b3440", "#6b5a34", "#2f5a47"][i]));
    }
    const g = !!S.malam;
    if (g !== gelap) {
      gelap = g;
      const c = new T.Color();
      JD.forEach((_, i) => jendela.setColorAt(i, c.set(g ? i * 7919 % 11 < 6 ? ["#ffe08a", "#ffd166", "#fff0b8"][i % 3] : "#3d4a86" : ["#a9e2ff", "#c4ecff", "#96d6fa"][i * 13 % 3])));
      jendela.instanceColor.needsUpdate = true;
      sinar.visible = g;
    }
  }
  return { PULAU: TEMPAT, HALANG, tinggi, bangun, gerak, jauhi: (x, z) => jalan(x, z) && !zebra(x, z), jalan, zebra, kena, mobil, jalankan, kavling, DASAR, isiKavling(L) {
    HALANG.length = DASAR;
    kavling.forEach((q, i) => {
      q.b = L[i];
      if (L[i] && L[i].id !== "basket") HALANG.push([q.x - 185, q.x + 185, q.gz - 120, q.gz + 130]);
    });
  }, mancing: { x: 1640, z: 1050, ax: 1640, az: 880, ah: 6, px: 1500, pz: 1180, ph: H }, lapak: () => ({ x: 1138, z: 1e3, h: H, sx: 1138, sz: 1052 }), larang: (x, z) => x > 1040 && x < 2100 && z > 690 || kavling.some((q) => Math.abs(x - q.x) < 225 && z > q.gz - 150 && z < q.gz + 240), pijak(rc) {
    const q = rc.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), -H), new T.Vector3());
    return q && tinggi(q.x, q.z) !== null ? [q.x, q.z] : null;
  }, warnaLangit: [["#7cc4f7", "#e9f7ff"], ["#141d4a", "#4a4f96"]] };
};
