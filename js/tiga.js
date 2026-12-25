const TIGA = window.TIGA = (() => {
  const T = window.THREE, api = { on: false, akhir: null };
  if (!T) return api;
  let gl, sc, cam, surya, langit, bias, lampuN = [], wadah, tempat = null, ruangKini = [], arah = 0.6, arahKe = 0.6, tunduk = 0.6, zum = 1, camZ = 250, lx0 = null;
  const isi = /* @__PURE__ */ new Map(), geo = /* @__PURE__ */ new Map(), kv = document.createElement("canvas"), lapis = document.createElement("div");
  kv.id = "tiga";
  lapis.id = "lapis3";
  document.body.prepend(kv);
  elD.after(lapis);
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const mPadat = new T.MeshLambertMaterial({ vertexColors: true }), mNyala = new T.MeshBasicMaterial({ vertexColors: true }), mKaca = new T.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: 0.4, depthWrite: false });
  function keGeo(a) {
    const n = a.length / 11, p = new Float32Array(n * 3), q = new Float32Array(n * 3), c = new Float32Array(n * 3);
    for (let t = 0; t < n; t += 3) {
      const A = t * 11, B = A + 11, C = A + 22, ux = a[B] - a[A], uy = a[A + 1] - a[B + 1], uz = a[B + 2] - a[A + 2], vx = a[C] - a[A], vy = a[A + 1] - a[C + 1], vz = a[C + 2] - a[A + 2];
      const s = (uy * vz - uz * vy) * (a[A + 3] + a[B + 3] + a[C + 3]) - (uz * vx - ux * vz) * (a[A + 4] + a[B + 4] + a[C + 4]) + (ux * vy - uy * vx) * (a[A + 5] + a[B + 5] + a[C + 5]);
      [A, s < 0 ? C : B, s < 0 ? B : C].forEach((o, i) => {
        const k2 = (t + i) * 3;
        p[k2] = a[o];
        p[k2 + 1] = -a[o + 1];
        p[k2 + 2] = a[o + 2];
        q[k2] = a[o + 3];
        q[k2 + 1] = -a[o + 4];
        q[k2 + 2] = a[o + 5];
        c[k2] = a[o + 6];
        c[k2 + 1] = a[o + 7];
        c[k2 + 2] = a[o + 8];
      });
    }
    const g2 = new T.BufferGeometry();
    g2.setAttribute("position", new T.BufferAttribute(p, 3));
    g2.setAttribute("normal", new T.BufferAttribute(q, 3));
    g2.setAttribute("color", new T.BufferAttribute(c, 3));
    g2.computeBoundingBox();
    g2.computeBoundingSphere();
    return g2;
  }
  function bentuk(kunci, bangun, simpan = true) {
    let g2 = geo.get(kunci);
    if (g2) {
      if (simpan) {
        geo.delete(kunci);
        geo.set(kunci, g2);
      }
      return g2;
    }
    const { v, kaca } = Balok.bentuk(bangun), padat = [], nyala = [];
    for (let i = 0; i < v.length; i += 33) {
      const t = v[i + 10] > 0.5 ? nyala : padat;
      for (let j = 0; j < 33; j++) t.push(v[i + j]);
    }
    g2 = [[padat, mPadat], [nyala, mNyala], [kaca, mKaca]].filter((q) => q[0].length).map(([a, m]) => [keGeo(a), m]);
    const b = new T.Box3();
    g2.forEach((q) => b.union(q[0].boundingBox));
    g2.batas = b;
    g2.alas = -b.min.y;
    g2.zd = b.max.z;
    g2.zb = b.min.z;
    geo.set(kunci, g2);
    if (geo.size > 420) {
      const k2 = geo.keys().next().value;
      const x = geo.get(k2);
      if (!x.dipakai) {
        x.forEach((q) => q[0].dispose());
        geo.delete(k2);
      }
    }
    return g2;
  }
  function pasang(grup, g2) {
    grup.children.filter((c) => c.userData.b).forEach((c) => grup.remove(c));
    g2.forEach(([q, m]) => {
      const s = new T.Mesh(q, m);
      s.userData.b = 1;
      s.castShadow = m === mPadat;
      s.receiveShadow = m === mPadat;
      s.renderOrder = m === mKaca ? 3 : 0;
      grup.add(s);
    });
    g2.dipakai = 1;
  }
  const bBenda = (j, p) => bentuk(kunciGbr.benda(j, p), () => {
    MODEL.M[j](p);
    const m = MODEL.MATAHEWAN[j];
    if (m) [m[0], m[1]].forEach((x) => {
      Balok.k(x - 7, m[2] - 10, 14, 19, 2, "#3b2a45", m[3] + 1, { r: 1 });
      Balok.k(x - 4, m[2] - 7, 6, 7, 1, "#ffffff", m[3] + 2.4, { r: 0.4, e: 1 });
    });
  });
  const { k } = Balok;
  const TAMBAH = {
    // bagian yang di tampilan datar digambar terpisah
    jendela: () => {
      const g2 = S.malam;
      k(8, 8, 234, 204, 3, g2 ? "#3c4486" : "#a9e2ff", -4, { e: 1, r: 1 });
      k(168, 34, 42, 42, 3, g2 ? "#fff3b8" : "#ffdf6b", -2, { e: 1, r: 1 });
      if (!g2) {
        k(40, 62, 66, 20, 3, "#ffffff", -2, { e: 1, r: 1 });
        k(54, 48, 36, 22, 3, "#ffffff", -2, { e: 1, r: 1 });
      } else [[36, 40], [80, 70], [140, 32], [60, 130], [200, 130]].forEach((q) => k(q[0], q[1], 7, 7, 3, "#fff3b8", -2, { e: 1, r: 1 }));
      k(10, 158, 90, 52, 3, g2 ? "#4a7a78" : "#8fd77f", -2, { e: 1, r: 1 });
      k(86, 176, 154, 34, 3, g2 ? "#568a80" : "#a5e092", -1, { e: 1, r: 1 });
    },
    mesincuci: () => {
      k(62, 160, 38, 34, 4, "#ff9fcb", 57, { r: 2 });
      k(96, 150, 34, 36, 4, "#ffd257", 57, { r: 2 });
      k(80, 180, 40, 24, 4, "#8ed46b", 58, { r: 2 });
    },
    akuarium: () => {
      Balok.di(74, 50, 0, 0.6, () => MODEL.M.ikan());
      Balok.di(140, 96, 14, 0.42, () => MODEL.M.ikan());
    },
    kolam: () => Balok.di(236, 0, 0, 1, () => MODEL.M.bebek())
  };
  const bPerabot = (f) => {
    const m = f.m;
    return bentuk(`3${kunciGbr.perabot(f.j, f.st)}${f.st.tidur ? "t" : ""}${f.st.penuh ? "p" : ""}${f.j === "jendela" && S.malam ? "m" : ""}`, () => {
      PB[f.j](f.st);
      if (TAMBAH[f.j]) TAMBAH[f.j](f.st);
      if (PB[f.j + "_depan"]) PB[f.j + "_depan"](f.st);
    });
  };
  const muka = /* @__PURE__ */ new Map(), pMuka = new T.PlaneGeometry(168 * 1.1, 150 * 1.1);
  function wajah(o, st) {
    const kc = [st, o.mata, o.wm, o.mulut, o.bibir, o.riasan, o.kaca, o.wk, o.rambut === "hijab", o.wr].join();
    let m = muka.get(kc);
    if (m) return m;
    const c = document.createElement("canvas");
    c.width = 448;
    c.height = 400;
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    m = new T.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false });
    muka.set(kc, m);
    const gaya = { buka: ".merem,.nganga{display:none}", merem: ".buka,.nganga{display:none}", nganga: ".merem,.mulut{display:none}" }[st];
    const i = new Image();
    i.onload = () => {
      c.getContext("2d").drawImage(i, 0, 0, 448, 400);
      t.needsUpdate = true;
    };
    i.src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="448" height="400" viewBox="36 40 168 150"><style>${gaya}</style>${Tokoh.wajahDatar(o)}</svg>`);
    if (muka.size > 90) {
      const [a, b] = muka.entries().next().value;
      muka.delete(a);
      b.map.dispose();
    }
    return m;
  }
  const g = (y) => y <= 700 ? Math.max(0, y - 640) * 2.17 : 130 + (y - 700) * 3.35, gi = (z) => z <= 130 ? 640 + z / 2.17 : 700 + (z - 130) / 3.35;
  const zLantai = (x, y, s) => {
    let z = g(y);
    perabot.forEach((f) => {
      if (f.m.dinding || f.m.lantai || f.st.diatas || x < f.kiri - 10 || x > f.kiri + f.m.w + 10 || y < f.y - 2) return;
      z = Math.max(z, f.z3 + f.zd3 + s + 5);
    });
    return Math.min(820, z);
  };
  function letakPerabot(f, q) {
    const b = q.bt;
    f.alas3 = b.alas;
    f.zd3 = b.zd;
    f.Y3 = 0;
    if (f.m.dinding) {
      f.z3 = -b.zb + 1;
      f.Y3 = 640 - f.atas - b.alas;
    } else if (f.st.diatas) {
      const d = perabot.find((p) => p !== f && !p.m.dinding && !p.m.lantai && !p.st.diatas && f.x > p.kiri && f.x < p.kiri + p.m.w), bd = d && isi.get(d.id);
      if (bd) {
        f.z3 = bd.g.position.z;
        f.Y3 = bd.bt.alas - (f.y - d.atas) + 2;
      }
    } else if (f.m.lantai || TEMPAT[kini].luar || f.y > 738 || /^kursi/.test(f.j)) f.z3 = g(f.y);
    else f.z3 = -b.zb + 6;
    q.g.position.set(f.x, f.Y3, f.z3);
  }
  const diPerabot = (f, x, y) => V(x, f.Y3 + f.alas3 - (y - f.atas), f.z3);
  function letakB(b, dalam = 0) {
    const m = BENDA[b.j], h = m.w / 4;
    const bw = b.atas && dalam < 6 && daftar().find((q) => q.id === b.atas);
    if (bw) {
      const p = letakB(bw, dalam + 1);
      return V(b.x, p.y + bw.y - b.y, p.z);
    }
    const f = b.d && perabot.find((q) => q.id === b.d);
    if (f && f.z3 !== void 0) {
      const p = diPerabot(f, b.x, b.y);
      p.z += f.m.dinding ? 0 : 8;
      return p;
    }
    if (m.terbang) return V(b.x, Math.max(20, (900 - b.y) * 0.8), 330);
    return V(b.x, 0, zLantai(b.x, b.y, h));
  }
  function buatRuang(r, i) {
    var _a;
    const w = r.w, tema = (_a = S.tema[r.n]) != null ? _a : r.tema, gr = new T.Group();
    gr.position.set(r.x, 640, 0);
    if (r.luar) pasang(gr, bentuk("3taman" + w, () => Balok.di(0, 12, 0, 1, () => PB.taman({ w }))));
    else pasang(gr, bentuk(`3ruang${r.n}${tema}${i}`, () => {
      const [a, b, c] = DINDING[tema % DINDING.length], s = 100, n = Math.round(w / s), kr = Balok.pola;
      for (let x = 0; x < n; x++) for (let j = 0; j < 7; j++) {
        if (r.ubin && j < 2) continue;
        const y = 640 - (j + 1) * s;
        k(x * s, y, s, s, 16, (x + j) % 2 ? a : campur(a, b, 0.38), -8, { r: 4 });
        if ((x * 2 + j * 3) % 5 === 0) r.motif === "titik" ? k(x * s + 34, y + 34, 32, 32, 6, b, 1, { r: 8 }) : kr(r.motif, x * s + 50, y + 50, r.motif === "bunga" ? 12 : 5.4, r.motif === "bunga" ? { "#": b, o: terang(a, 0.5) } : b, 1, 5);
      }
      if (r.ubin) {
        const m = Math.round(w / 60), l = w / m;
        for (let x = 0; x < m; x++) for (let j = 0; j < 5; j++) k(x * l, 640 - (j + 1) * 52, l, 52, 14, (x + j) % 2 ? "#ffffff" : campur(b, "#ffffff", 0.35), -6, { r: 6 });
        k(0, 368, w, 16, 24, "#ffffff", -2, { r: 5 });
      }
      k(0, -72, w, 14, 34, "#ffffff", -8, { r: 5 });
      k(0, 606, w, 34, 20, "#ffffff", 2, { r: 6 });
      const d = 100;
      for (let j = 0; j < 9; j++) {
        const L = r.ubin ? w / Math.round(w / 100) : 250, off = r.ubin || j % 2 === 0 ? 0 : L / 2;
        for (let x = -1; x * L < w; x++) {
          const p = Math.max(0, x * L + off), q = Math.min(w, x * L + off + L);
          if (q - p > 4) k(p, 640, q - p, 16, d, r.ubin ? (x + j) % 2 ? terang(c, 0.55) : terang(c, 0.3) : campur(c, x * 7 % 3 ? "#ffffff" : "#8a5a3a", [0.06, 0.13, 0.1][(x + j * 2 + 3) % 3]), d / 2 + j * d - 4, { r: 3 });
        }
      }
      k(0, 640, w, 34, 16, "#ffffff", 902, { r: 5 });
      const sk = (x, pintu) => {
        k(x - 13, -72, 26, 712, 96, "#fbf8ff", 34, { r: 6 });
        k(x - 13, 470, 26, 170, 190, "#fbf8ff", 170, { r: 6 });
        if (!pintu) return k(x - 13, 570, 26, 70, 650, "#fbf8ff", 580, { r: 6 });
        k(x - 13, 570, 26, 70, 70, "#fbf8ff", 292, { r: 6 });
        k(x - 13, 570, 26, 70, 250, "#fbf8ff", 780, { r: 6 });
      };
      if (i === 0) sk(-13);
      i === TEMPAT[kini].ruang.length - 1 ? sk(w + 13) : sk(w, 1);
    }));
    gr.userData.tema = tema;
    sc.add(gr);
    return gr;
  }
  function barang(id, jenis, asal, kunci, buat) {
    let q = isi.get(id);
    if (!q) {
      q = { id, jenis, g: new T.Group(), d: new T.Group(), baru: 1 };
      q.g.add(q.d);
      q.g.userData.q = q;
      sc.add(q.g);
      isi.set(id, q);
    }
    q.asal = asal;
    q.ada = 1;
    if (q.kunci !== kunci) {
      q.kunci = kunci;
      q.bt = buat();
      pasang(q.d, q.bt);
      q.ubah = 1;
    }
    return q;
  }
  function gerak(q, t) {
    const a = q.gy, d = q.d;
    d.rotation.z = 0;
    d.scale.set(1, 1, 1);
    d.position.y = q.dy || 0;
    if (!a) return;
    const u = (t - a[1]) / (a[0] === "joget" ? 700 : 480);
    if (u >= 1) {
      q.gy = null;
      return;
    }
    if (a[0] === "lompat") {
      d.position.y += Math.sin(Math.PI * u) * 46;
      const s = Math.sin(u * Math.PI * 3) * 0.07;
      d.scale.set(1 - s, 1 + s, 1 - s);
    } else d.rotation.z = Math.sin(u * Math.PI * (a[0] === "joget" ? 4 : 2)) * (a[0] === "angin" ? 0.05 : 0.14);
  }
  const seret = /* @__PURE__ */ new Map();
  function sinkron(t, dt) {
    if (tempat !== kini) {
      isi.forEach((q) => sc.remove(q.g));
      isi.clear();
      ruangKini.forEach((r) => sc.remove(r));
      seret.clear();
      tempat = kini;
      ruangKini = TEMPAT[kini].ruang.map(buatRuang);
      camZ = innerWidth < innerHeight ? 520 : 250;
    }
    TEMPAT[kini].ruang.forEach((r, i) => {
      var _a;
      if (!r.luar && ruangKini[i].userData.tema !== ((_a = S.tema[r.n]) != null ? _a : r.tema)) {
        sc.remove(ruangKini[i]);
        ruangKini[i] = buatRuang(r, i);
      }
    });
    isi.forEach((q) => {
      q.ada = 0;
    });
    const pasP = (f) => {
      const q = barang(f.id, "perabot", f, `${kunciGbr.perabot(f.j, f.st)}${f.st.tidur ? "t" : ""}${f.st.penuh ? "p" : ""}${f.j === "jendela" && S.malam}`, () => bPerabot(f));
      if (q.ubah) {
        q.ubah = 0;
        const gb = q.bt;
        q.d.position.x = -f.m.w / 2;
        q.dy = gb.alas;
      }
      letakPerabot(f, q);
      q.d.position.y = q.dy;
      q.d.rotation.z = f.st.putar ? Math.sin(t / 25) * 6e-3 : 0;
      return q;
    };
    perabot.filter((f) => !f.st.diatas).forEach(pasP);
    perabot.filter((f) => f.st.diatas).forEach(pasP);
    perabot.forEach((f) => {
      if (f.j !== "ayunan") return;
      [140, 320].forEach((x, i) => {
        const q = barang(f.id + "d" + i, "perabot", f, "d" + i, () => bentuk("3dudukan" + i, () => PB.ayunan_dudukan({ i })));
        q.d.position.set(-50, 14, 0);
        q.g.position.set(f.kiri + x, f.alas3 - 14, f.z3);
        q.sudut = Math.sin(t / 480 + i * 0.7) * (f.A || [0, 0])[i] * Math.PI / 180;
        q.g.rotation.x = q.sudut;
        q.tak = 1;
      });
    });
    const dekati = (q, p, cepat) => {
      if (q.baru) {
        q.g.position.copy(p);
        q.baru = 0;
      } else q.g.position.lerp(p, Math.min(1, dt * cepat));
    };
    daftar().forEach((b) => {
      const m = BENDA[b.j];
      if (!MODEL.M[b.j]) return;
      const f = b.d && perabot.find((q2) => q2.id === b.d);
      const q = barang(b.id, "benda", b, kunciGbr.benda(b.j, b.p), () => bBenda(b.j, b.p));
      if (q.ubah) {
        q.ubah = 0;
        q.d.position.x = -m.w / 2;
        q.dy = q.bt.alas;
      }
      q.g.visible = !(f && f.m.pintu && !f.st.buka);
      const s = seret.get(b.id);
      dekati(q, s && b.angkat ? s : letakB(b), s ? 24 : 13);
      if (!b.angkat) seret.delete(b.id);
      const w = elB.get(b.id);
      gerak(q, t);
      if (m.terbang) q.d.position.y += Math.sin(t / 480 + b.x) * 8;
      q.g.rotation.y = f ? 0 : arah * 0.55;
      if (w && m.k === "hewan") q.d.scale.y *= 1 + Math.sin(t / 420 + b.x) * 0.012;
    });
    diSini().forEach((o) => {
      var _a, _b;
      const s = SKALA[o.u], el = elO.get(o.id), lg = o.pose === "berdiri" && !o.kursi && !o.angkat && api.jalan.get(o.id), jl = lg && lg.gerak, pose = jl ? "jalan" + Math.floor(t / 170) % 2 : lambai.has(o.id) && o.pose === "berdiri" ? "lambai" : o.pose, pg = o.pg || [];
      const kc = [pose, o.kulit, o.rambut, o.wr, o.atas, o.wa, o.wx, o.bawah, o.wb, o.sepatu, o.ws, o.topi, o.wt, o.busa || 0, pg[0] ? 1 : 0, pg[1] ? 1 : 0].join();
      const q = barang(o.id, "orang", o, kc, () => bentuk("3o" + kc, () => Tokoh.bangun(o, pose, true)));
      if (q.ubah) {
        q.ubah = 0;
        q.d.position.x = -120;
        q.dy = 390;
      }
      if (!q.w) {
        q.w = new T.Mesh(pMuka);
        q.w.position.set(120, -(186 + (115 - 186) * 1.1 - 15.4), 57.2 * 1.1);
        q.w.renderOrder = 1;
        q.d.add(q.w);
        q.tg = [null, null];
      }
      const c = el ? el.classList : { contains: () => 0 };
      q.w.material = wajah(o, c.contains("nganga") ? "nganga" : o.tidur || c.contains("kedip") ? "merem" : "buka");
      [0, 1].forEach((i) => {
        const b = pg[i], kt = b ? kunciGbr.benda(b.j, b.p) : null;
        let h = q.tg[i];
        if ((h && h.kt) !== kt && (h || kt)) {
          if (h) q.d.remove(h.g);
          h = q.tg[i] = null;
          if (kt) {
            const m = BENDA[b.j], gr = new T.Group(), kk = Math.min(1.05, 110 / Math.max(m.h, m.w)) / s, p = m.terbang ? 0.97 : 0.62;
            pasang(gr, bBenda(b.j, b.p));
            gr.scale.setScalar(kk);
            gr.userData = { hx: m.w / 2 * kk, hy: m.h * p * kk, tangan: i, q };
            q.d.add(gr);
            h = q.tg[i] = { kt, g: gr };
          }
        }
        if (h) {
          const p = tangan(o, i);
          h.g.position.set(p[0] - h.g.userData.hx, -p[1] + h.g.userData.hy, 34);
        }
      });
      q.g.scale.setScalar(s);
      q.g.rotation.set(0, 0, 0);
      q.d.rotation.x = 0;
      gerak(q, t);
      q.d.rotation.x = 0;
      const f = o.kursi && perabot.find((x) => x.id === o.kursi), sr = seret.get(o.id);
      if (!o.angkat) seret.delete(o.id);
      if (sr && o.angkat) {
        dekati(q, sr, 22);
        q.g.rotation.y = arah * 0.6;
        q.g.rotation.z = Math.sin(t / 130) * 0.06;
      } else if (o.tidur && f) {
        q.g.rotation.set(0, Math.PI / 2, 0);
        q.d.rotation.x = -Math.PI / 2;
        q.d.position.set(-120, 44 / s + Math.sin(t / 700) * 1.5, 200 - 0);
        q.g.position.set(o.x, f.alas3 - 158, f.z3);
        q.d.position.z = -200;
        q.baru = 0;
      } else if (f && f.m.ayun) {
        const d = isi.get(f.id + "d" + (o.dk || 0)), a = d ? d.sudut : 0, L = f.m.ayun[o.dk || 0][1] - 14 + 94 * s;
        q.g.position.set(f.kiri + f.m.ayun[o.dk || 0][0], f.alas3 - 14 - Math.cos(a) * L, f.z3 - Math.sin(a) * L);
        q.g.rotation.x = a;
      } else if (f) {
        const p = diPerabot(f, o.x, o.y);
        p.z += 6;
        dekati(q, p, 16);
      } else if (o.pose === "duduk") {
        const l = perabot.find((x) => x.m.luncur);
        if (l) {
          q.g.position.copy(diPerabot(l, o.x, o.y));
          q.g.rotation.y = 0.9;
        }
      } else {
        dekati(q, V(o.x, 0, zLantai(o.x, o.y, 42 * s)), jl ? 30 : 13);
        if (jl) q.d.position.y += Math.abs(Math.sin(t / 170 * Math.PI)) * 9;
        const ke = lg && (jl || t - lg.t < 1400) ? lg.h : arah * 0.6;
        let d = ke - ((_a = q.hd) != null ? _a : ke);
        d = Math.atan2(Math.sin(d), Math.cos(d));
        q.hd = ((_b = q.hd) != null ? _b : ke) + d * Math.min(1, dt * 11);
        q.g.rotation.y = q.hd;
      }
    });
    gigitan.forEach((a, i) => {
      const u = (t - a.t0) / 340, q = barang("gigit" + a.id, "gigit", null, a.k, () => bBenda(a.b.j, a.b.p)), m = BENDA[a.b.j], o = isi.get(a.id);
      q.tak = 1;
      if (u > a.n || !o) {
        gigitan.splice(i, 1);
        return;
      }
      q.d.position.set(-m.w / 2, m.h / 2, 0);
      const p = a.orang ? o.d.localToWorld(V(120, -172, 78)) : o.g.position.clone().add(V(0, 60, 70));
      q.g.position.copy(p);
      q.g.scale.setScalar(0.9 * (1 - Math.floor(u) / a.n));
    });
    isi.forEach((q) => {
      if (!q.ada) {
        sc.remove(q.g);
        isi.delete(q.id);
      }
    });
  }
  const lambai = /* @__PURE__ */ new Set(), gigitan = [];
  function siap() {
    if (gl) return true;
    try {
      gl = new T.WebGLRenderer({ canvas: kv, antialias: true, alpha: true });
    } catch (e) {
      return false;
    }
    gl.setPixelRatio(Math.min(2, devicePixelRatio));
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = T.PCFSoftShadowMap;
    sc = new T.Scene();
    cam = new T.PerspectiveCamera(30, 1, 100, 9e3);
    langit = new T.HemisphereLight("#ffffff", "#cdbfe6", 2.1);
    sc.add(langit);
    surya = new T.DirectionalLight("#fff4e2", 1.9);
    surya.castShadow = true;
    surya.shadow.mapSize.set(2048, 2048);
    surya.shadow.bias = -6e-4;
    surya.shadow.normalBias = 3;
    surya.shadow.radius = 5;
    Object.assign(surya.shadow.camera, { left: -1500, right: 1500, top: 1200, bottom: -1100, near: 100, far: 4200 });
    sc.add(surya, surya.target);
    for (let i = 0; i < 2; i++) {
      const l = new T.PointLight("#ffd98a", 0, 900, 1.2);
      sc.add(l);
      lampuN.push(l);
    }
    return true;
  }
  const lebarLihat = () => innerWidth / skala;
  function ukuran() {
    const L = innerWidth, H = innerHeight, r = gl.getPixelRatio();
    if (kv.width !== Math.floor(L * r) || kv.height !== Math.floor(H * r)) gl.setSize(L, H);
    if (cam.aspect !== L / H) {
      cam.aspect = L / H;
      cam.updateProjectionMatrix();
    }
  }
  function kamera() {
    ukuran();
    const L = innerWidth, H = innerHeight;
    const x = kam + lebarLihat() / 2, D = 1830 * zum * (L < H ? 1.12 : 1), t = V(x, 210, camZ), c = Math.cos(tunduk);
    cam.position.set(t.x + Math.sin(arah) * c * D, t.y + Math.sin(tunduk) * D, t.z + Math.cos(arah) * c * D);
    cam.lookAt(t);
    cam.updateMatrixWorld();
    surya.position.set(x - 700, 1750, 1300);
    surya.target.position.set(x, 0, 330);
    const m = S.malam, luar = TEMPAT[kini].luar;
    langit.intensity = m ? 0.95 : 2.1;
    langit.color.set(m ? "#9aa4ff" : "#ffffff");
    surya.intensity = m ? 0.7 : 1.9;
    surya.color.set(m ? "#aab4ff" : "#fff4e2");
    sc.background = sc.background || new T.Color();
    sc.background.set(luar ? m ? "#343d80" : "#a6dfff" : m ? "#4b3f7a" : "#f6e9ff");
    const ny = perabot.filter((f) => f.st.nyala && f.m.cahaya);
    lampuN.forEach((l, i) => {
      const f = ny[i];
      l.intensity = f ? m ? 900 : 260 : 0;
      if (f) {
        l.position.copy(diPerabot(f, f.kiri + f.m.cahaya[0], f.atas + f.m.cahaya[1]));
        l.position.z += 90;
      }
    });
  }
  let tL = 0;
  function bingkai(t) {
    requestAnimationFrame(bingkai);
    const dt = Math.min(0.05, (t - tL) / 1e3);
    tL = t;
    if (api.adegan && !document.hidden) {
      ukuran();
      gl.setClearColor(0, 0);
      return api.adegan(t, gl);
    }
    if (!api.on || !kini || !siap()) return;
    arah += (arahKe - arah) * Math.min(1, dt * 9);
    if (window.Analog0) Analog0(dt);
    jejak.forEach((e, id) => {
      if (!jari.has(id)) {
        jejak.delete(id);
        return;
      }
      const J = jari.get(id);
      if (!J.seret) return;
      const p = Math.min(90, innerWidth * 0.1), d = e.clientX < p ? e.clientX - p : e.clientX > innerWidth - p ? e.clientX - innerWidth + p : 0;
      if (d) {
        geser(d / p * 900 * dt);
        kamera();
        bawa(e, J);
      }
    });
    kamera();
    sinkron(t, dt);
    if (window.Mabar0) Mabar0(t, dt);
    gl.render(sc, cam);
  }
  const rc = new T.Raycaster(), nd = new T.Vector2();
  function arahkan(e) {
    nd.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2);
    rc.setFromCamera(nd, cam);
    return rc.ray;
  }
  function sinar(e, buang = () => false) {
    const r = arahkan(e), p = V(0, 0, 0);
    let h = null;
    const a = [];
    isi.forEach((q) => {
      if (q.g.visible && !q.tak && !buang(q)) a.push(q.g);
    });
    const x = rc.intersectObjects(a, true).find((i) => i.object !== void 0 && i.object.material !== void 0);
    const tL2 = r.intersectPlane(new T.Plane(V(0, 1, 0), 0), p.clone()), tD = r.intersectPlane(new T.Plane(V(0, 0, 1), 0), p.clone());
    let jr = Infinity;
    if (tL2 && tL2.z > 0) {
      h = { n: "lantai", P: tL2 };
      jr = r.origin.distanceTo(tL2);
    }
    if (tD && r.origin.distanceTo(tD) < jr) {
      h = { n: "dinding", P: tD };
      jr = r.origin.distanceTo(tD);
    }
    if (x && x.distance < jr + 2) {
      let o = x.object, tg;
      while (o && !o.userData.q) o = o.parent;
      if (o.userData.tangan !== void 0) tg = o.userData.tangan;
      const q = o.userData.q, l = q.d.worldToLocal(x.point.clone());
      h = { n: q.jenis, q, o: q.asal, P: x.point, lx: l.x, ly: -l.y, tangan: tg };
    }
    return h;
  }
  function pilihAt(e) {
    let h = sinar(e);
    if (h && (h.n === "benda" || h.n === "orang")) return h;
    let jd = e.pointerType === "mouse" ? 16 : 34, k2 = null;
    isi.forEach((q) => {
      if (q.jenis !== "benda" || !q.g.visible) return;
      const m = BENDA[q.asal.j], p = q.g.position.clone();
      p.y += m.h / 2;
      if (h && cam.position.distanceTo(p) > cam.position.distanceTo(h.P) + 90) return;
      p.project(cam);
      const d = Math.hypot((p.x + 1) / 2 * innerWidth - e.clientX, (1 - p.y) / 2 * innerHeight - e.clientY);
      if (d < jd) {
        jd = d;
        k2 = q;
      }
    });
    return k2 ? { n: "benda", q: k2, o: k2.asal, P: k2.g.position.clone(), lx: BENDA[k2.asal.j].w / 2, ly: BENDA[k2.asal.j].h / 2 } : h;
  }
  function datar(h, J) {
    const o = J && J.o, m = J && J.n === "benda" ? BENDA[o.j] : null, s = J && J.n === "orang" ? SKALA[o.u] : 0;
    if (!h) return null;
    if (h.n === "dinding") return [h.P.x, 640 - h.P.y];
    if (h.n === "orang" && m && !h.o.tidur) {
      const c = m.k === "makan" ? [120, 140] : m.k === "topi" || m.k === "kaca" ? [120, 110] : m.k === "alat" ? [120, 115] : m.k === "baju" ? [120, 250] : [h.lx < 120 ? 48 : 192, 262], [x, y] = dunia(h.o, ...c);
      return [x, y + m.h / 2];
    }
    if (h.n === "benda" && m) {
      const b = h.o, n = BENDA[b.j];
      if (n.k === "hewan" && m.k === "makan") return [b.x, b.y - n.h * 0.6 + m.h / 2];
      if (n.tumpuk) return [b.x, b.y - n.h - 6];
      if (b.d) return [b.x + h.lx - n.w / 2, b.y - 6];
      return [h.P.x, Math.max(722, gi(h.P.z))];
    }
    if (h.n === "perabot" && !h.o.m.lantai) {
      const f = h.o, y = f.atas + h.ly;
      return [f.kiri + h.lx, s ? f.m.tidur ? Math.min(f.y - 14, y + 94 * s) : y + 94 * s : y - 6];
    }
    return [h.P.x, Math.max(722, gi(h.P.z))];
  }
  const kirim = (el, j, e, x, y) => {
    const q = new PointerEvent(j, { bubbles: true, pointerId: e.pointerId, clientX: (x - kam) * skala, clientY: y * skala, isPrimary: true });
    q._tiga = 1;
    q._asli = e;
    el.dispatchEvent(q);
  };
  const jejak = /* @__PURE__ */ new Map(), pan = /* @__PURE__ */ new Map();
  let bekasJarak = 0, bekasSudut = 0;
  function dekatTangan(e, h, makanan) {
    let jd = 36, k2 = h;
    isi.forEach((q) => {
      if (q.jenis !== "orang" || q.asal.tidur) return;
      [[42, 262], [198, 262], ...makanan ? [[120, 170]] : []].forEach(([x, y]) => {
        const p = q.d.localToWorld(V(x, -y, 40));
        if (cam.position.distanceTo(p) > cam.position.distanceTo(h.P) + 120) return;
        const [a, b] = layar(p), d = Math.hypot(a - e.clientX, b - e.clientY);
        if (d < jd) {
          jd = d;
          k2 = { n: "orang", q, o: q.asal, P: p, lx: x, ly: y };
        }
      });
    });
    return k2;
  }
  function bawa(e, J) {
    const o = J.o;
    let h = sinar(e, J.n === "orang" ? (q) => q.jenis !== "perabot" : (q) => q.id === o.id || q.jenis === "gigit" || q.asal && q.asal.atas === o.id);
    if (!h) return;
    if (J.n === "benda" && h.n !== "orang" && BENDA[o.j].k !== "topi" && BENDA[o.j].k !== "kaca") h = dekatTangan(e, h, BENDA[o.j].k === "makan");
    if (J.n === "orang") perabot.forEach((f) => (f.m.ayun || []).forEach((q) => {
      const p2 = rc.ray.intersectPlane(new T.Plane(V(0, 0, 1), -f.z3), V(0, 0, 0));
      if (!p2 || h.n === "perabot" && h.o === f && h.duduk || rc.ray.origin.distanceTo(p2) > rc.ray.origin.distanceTo(h.P) + 260) return;
      const lx = p2.x - f.kiri, ly = f.alas3 - p2.y;
      if (Math.abs(lx - q[0]) < 85 && Math.abs(ly - q[1]) < 150) h = { n: "perabot", o: f, P: p2, lx: q[0], ly: q[1], duduk: 1 };
    }));
    api.akhir = h;
    const [x, y] = datar(h, J);
    kirim(elD, "pointermove", e, x - (J.dx || 0), y - (J.dy || 0));
    const p = h.P.clone(), n = J.n === "orang" ? 24 : 16;
    if (h.n === "orang") {
      p.copy(h.q.g.position);
      p.y = h.P.y - BENDA[o.j].h / 2;
      p.z += 95;
    } else if (h.n === "dinding") {
      p.z += 60;
      p.y -= J.n === "orang" ? 200 * SKALA[o.u] : 0;
      p.y = Math.max(10, p.y);
    } else {
      if (h.n === "perabot" && h.ly > 60 && h.P.z > h.o.z3 + h.o.zd3 - 14 && !h.o.m.lantai) p.z += 46;
      p.y += n;
    }
    seret.set(o.id, p);
  }
  function tekan(e) {
    if (!kini) return;
    e.preventDefault();
    try {
      kv.setPointerCapture(e.pointerId);
    } catch (x) {
    }
    UI.tutupPanel();
    laju = 0;
    if (e.button === 2) {
      pan.set(e.pointerId, { x: e.clientX, y: e.clientY, putar: 1 });
      return;
    }
    const h = pan.size ? null : pilihAt(e);
    if (h && (h.n === "benda" || h.n === "orang")) {
      let el = h.n === "benda" ? elB.get(h.o.id) : elO.get(h.o.id), [x, y] = h.n === "benda" ? [h.o.x, h.o.y - 20] : [h.o.x, h.o.y - 100];
      if (h.tangan !== void 0) el = el.querySelector(`[data-tangan="${h.tangan}"]`) || el;
      if (el) {
        kirim(el, "pointerdown", e, x, y);
        const J = jari.get(e.pointerId);
        if (J) {
          jejak.set(e.pointerId, e);
          J.sx = e.clientX;
          J.sy = e.clientY;
          return;
        }
      }
    }
    pan.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, h });
    bekasJarak = 0;
  }
  function geserJari(e) {
    if (!api.on || !kini) return;
    const J = jari.get(e.pointerId), p = pan.get(e.pointerId);
    if (J) {
      e.stopImmediatePropagation();
      jejak.set(e.pointerId, e);
      if (!J.seret) {
        if (Math.hypot(e.clientX - J.sx, e.clientY - J.sy) < 8) return;
        J.x0 = -1e5;
        kirim(elD, "pointermove", e, J.wx, J.wy);
      }
      return bawa(e, J);
    }
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    if (p.putar) {
      putar(-dx * 6e-3);
      tunduk = Math.max(0.2, Math.min(1.05, tunduk + dy * 4e-3));
      return;
    }
    const a = [...pan.values()];
    if (a.length > 1) {
      a.forEach((q) => {
        q.jauh = 1;
      });
      const j = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), s2 = Math.atan2(a[1].y - a[0].y, a[1].x - a[0].x);
      if (bekasJarak) {
        zoom(bekasJarak / j);
        let d = s2 - bekasSudut;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        putar(d);
      }
      bekasJarak = j;
      bekasSudut = s2;
      return;
    }
    if (!p.jauh && Math.hypot(e.clientX - p.x0, e.clientY - p.y0) < 9) return;
    p.jauh = 1;
    const u = 1.12 * zum / skala, c = Math.cos(arah), s = Math.sin(arah), wx = -(dx * c + dy * 1.6 * s) * u;
    geser(wx);
    laju = wx;
    camZ = Math.max(40, Math.min(640, camZ - (dy * 1.6 * c - dx * s) * u));
  }
  function lepasJari(e) {
    if (!api.on) return;
    const J = jari.get(e.pointerId), p = pan.get(e.pointerId);
    if (J) {
      e.stopImmediatePropagation();
      jejak.delete(e.pointerId);
      if (J.seret && kini) bawa(e, J);
      kirim(elD, e.type, e, J.seret ? J.o.x - (J.dx || 0) : J.wx, J.seret ? J.o.y - (J.dy || 0) : J.wy);
      api.akhir = null;
      return;
    }
    if (!p) return;
    pan.delete(e.pointerId);
    bekasJarak = 0;
    if (p.putar || p.jauh || e.type === "pointercancel" || !kini) return;
    if (p.h && p.h.n === "perabot") {
      laju = 0;
      ketukPerabot(p.h.o, p.h.o.kiri + p.h.lx);
    }
  }
  const putar = (d) => {
    arahKe = Math.max(-0.85, Math.min(0.85, arahKe + d));
  }, zoom = (f) => {
    zum = Math.max(0.42, Math.min(1.35, zum * f));
  };
  kv.addEventListener("pointerdown", tekan);
  addEventListener("pointermove", (e) => {
    if (!e._tiga) geserJari(e);
  }, true);
  ["pointerup", "pointercancel"].forEach((n) => addEventListener(n, (e) => {
    if (!e._tiga) lepasJari(e);
  }, true));
  kv.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoom(1 + e.deltaY * 1e-3);
  }, { passive: false });
  const layar = (p) => {
    const q = p.clone().project(cam);
    return [(q.x + 1) / 2 * innerWidth, (1 - q.y) / 2 * innerHeight];
  };
  api.titik = (e) => {
    const h = sinar(e, (q) => q.jenis !== "perabot");
    return h ? datar(h, null) : [kam + lebarLihat() / 2, 760];
  };
  api.tempat = (x, y) => {
    let p = null;
    const o = diSini().find((q) => {
      const [lx, ly] = lokal(q, x, y);
      return lx > -30 && lx < 270 && ly > -90 && ly < 410;
    }), qo = o && isi.get(o.id);
    if (qo) {
      const [lx, ly] = lokal(o, x, y);
      p = qo.d.localToWorld(V(lx, -ly, 60));
    }
    if (!p) {
      const b = daftar().find((q) => Math.abs(q.x - x) < 60 && y < q.y + 10 && y > q.y - BENDA[q.j].h - 70), qb = b && isi.get(b.id);
      if (qb) p = qb.g.position.clone().add(V(x - b.x, b.y - y, 30));
    }
    if (!p) {
      const f = perabot.find((q) => !q.m.lantai && x > q.kiri - 10 && x < q.kiri + q.m.w + 10 && y > q.atas - 60 && y < q.y);
      if (f) {
        p = diPerabot(f, x, y);
        p.z += f.zd3;
      }
    }
    return layar(p || V(x, Math.max(0, 640 - y), g(y)));
  };
  api.kepala = (o) => {
    const q = isi.get(o.id);
    return q ? layar(q.d.localToWorld(V(230, 10, 40))) : null;
  };
  api.jauh = (o, f) => {
    const h = api.akhir;
    if (!api.on || !h) return false;
    if (h.n === "perabot" && !h.o.m.lantai && h.o.j !== "mejamakan") return h.o !== f;
    return h.P.x < f.kiri - 50 || h.P.x > f.kiri + f.m.w + 50 || Math.abs(h.P.z - f.z3) > f.zd3 + 100;
  };
  {
    const gl0 = goyangIsi;
    goyangKe = (el, k2) => {
      gl0(el, k2);
      const id = el && (el.dataset.b || el.dataset.o), q = id && isi.get(id);
      if (q) q.gy = [k2, performance.now()];
    };
  }
  {
    const r = reaksi;
    reaksi = (o, b) => {
      const tidur = o.tidur;
      r(o, b);
      if (!tidur && o.pose === "berdiri" && !(o.pg[0] && o.pg[1])) {
        lambai.add(o.id);
        setTimeout(() => lambai.delete(o.id), 900);
      }
    };
  }
  {
    const m = makan;
    makan = (b, x, y, el, siap2) => {
      const id = el.dataset.o || el.dataset.b;
      gigitan.push({ id, orang: !!el.dataset.o, b: { j: b.j, p: b.p }, k: kunciGbr.benda(b.j, b.p), n: BENDA[b.j].gigit || 3, t0: performance.now() });
      m(b, x, y, el, siap2);
    };
  }
  api.atur = (on) => {
    api.on = !!on && siap();
    document.body.classList.toggle("tiga", api.on);
  };
  api.jalan = /* @__PURE__ */ new Map();
  api.zLantai = zLantai;
  api.gi = gi;
  api.ikut = (z, k2) => {
    camZ += (Math.max(40, Math.min(640, z)) - camZ) * k2;
  };
  api.putar = (d) => putar(d);
  api.zoom = zoom;
  api.isi = isi;
  api.layar = layar;
  api.sudut = () => arah;
  api.info = () => gl.info.render;
  api.panggung = () => sc;
  api.siap = siap;
  api.adegan = null;
  api.model = (kunci, bangun) => {
    const q = new T.Group();
    pasang(q, bentuk(kunci, bangun));
    return q;
  };
  api.benda = (j, p) => {
    const q = new T.Group();
    pasang(q, bBenda(j, p));
    return q;
  };
  api.orang = (o, pose) => {
    const q = new T.Group(), d = new T.Group(), w = new T.Mesh(pMuka, wajah(o, "buka"));
    pasang(d, bentuk("3s" + pose + JSON.stringify({ ...o, x: 0, y: 0 }), () => Tokoh.bangun(o, pose, true)));
    w.position.set(120, -(186 + (115 - 186) * 1.1 - 15.4), 57.2 * 1.1);
    w.renderOrder = 1;
    d.add(w);
    d.position.set(-120, 390, 0);
    q.add(d);
    return q;
  };
  api.set = (a, t, z, cz) => {
    arah = arahKe = a;
    tunduk = t;
    zum = z;
    if (cz !== void 0) camZ = cz;
  };
  requestAnimationFrame(bingkai);
  return api;
})();
