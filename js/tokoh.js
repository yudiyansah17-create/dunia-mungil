const Tokoh = (() => {
  const { k, pola, huruf, A, B } = Balok, G = (c, t = 0.16) => gelap(c, t), Z = 56, KP = 1.1;
  const f = (x, y, w, h, c, z = 27, d = 3, o) => k(x, y, w, h, d, c, z, { r: 1.2, ...o });
  const dua = (fn) => {
    fn((x) => x, 1);
    fn((x) => 240 - x, -1);
  };
  const kx = (s, x, y, w, h, d, c, z, o = {}) => k(s > 0 ? x : 240 - x - w, y, w, h, d, c, z, { ...o, rz: (o.rz || 0) * s, ry: (o.ry || 0) * s, p: o.p && [s > 0 ? o.p[0] : 240 - o.p[0], o.p[1]] });
  const tutup = (c, sisi, blk, o = {}) => {
    k(41, 26, 158, 30, 124, c, -2, { r: 9 });
    if (blk) k(43, 34, 154, blk - 34, 24, G(c, 0.1), -56, { r: 8 });
    if (sisi) dua((x, s) => {
      var _a;
      return kx(s, 38, 40, 18, sisi - 40, o.d || 88, c, (_a = o.z) != null ? _a : -14, { r: 6 });
    });
  };
  const poni = (c, t) => t.forEach((h, i) => {
    const w = 150 / t.length;
    if (h) k(45 + i * w, 34, w + 0.5, h, 16, i % 2 ? c : terang(c, 0.07), 57 + i % 2 * 2, { r: 5 });
  });
  const RATA = [44, 47, 44, 47, 44], SAMPING = [54, 48, 40, 32, 24], TENGAH = [58, 38, 22, 22, 38, 58], PENDEK = [32, 24, 30, 22, 28];
  const RAMBUT3 = {
    botak: () => {
    },
    cepak: (c) => {
      k(43, 30, 154, 20, 122, c, -2, { r: 8 });
      dua((x, s) => kx(s, 42, 40, 10, 50, 96, c, -10, { r: 4 }));
      k(46, 36, 148, 70, 14, c, -56, { r: 5 });
    },
    pendek: (c) => {
      tutup(c, 100, 150);
      poni(c, PENDEK);
      k(70, 16, 60, 22, 70, terang(c, 0.07), 6, { r: 8 });
    },
    jabrik: (c) => {
      tutup(c, 96, 140);
      poni(c, [26, 34, 24, 34, 26]);
      [[50, 20, -20], [80, 6, -10], [112, -2, 0], [144, 6, 10], [168, 20, 20]].forEach(([x, y, r], i) => {
        k(x - 2, y, 28, 40, 40, i % 2 ? terang(c, 0.1) : c, 24, { r: 6, rz: r });
        k(x, y + 4, 26, 36, 40, c, -26, { r: 6, rz: r });
      });
    },
    klimis: (c) => {
      tutup(c, 98, 140);
      poni(c, [38, 32, 24, 18]);
      k(46, 14, 120, 24, 100, terang(c, 0.08), 2, { r: 10, rz: -4 });
    },
    mohawk: (c) => {
      k(46, 34, 148, 14, 112, G(c, 0.1), -2, { r: 5 });
      [[-52, 26, 44], [-26, 44, 40], [0, 52, 40], [28, 46, 42], [52, 32, 34]].forEach(([z, h], i) => k(102, 38 - h, 36, h + 8, 26, i % 2 ? terang(c, 0.14) : c, z, { r: 6 }));
    },
    kribo: (c) => {
      k(14, 4, 212, 132, 116, c, -26, { r: 22 });
      k(34, -20, 172, 60, 112, c, -10, { r: 18 });
      const t = terang(c, 0.1);
      [[8, 20], [0, 56], [6, 92], [30, -14], [68, -30], [108, -36], [148, -28], [184, -12], [204, 22], [210, 58], [202, 94]].forEach(([x, y], i) => k(x, y, 34, 34, 60, i % 2 ? t : c, 4 + i % 3 * 6, { r: 11 }));
      [[42, 26], [70, 18], [100, 22], [130, 18], [160, 26]].forEach(([x, y], i) => k(x, y, 36, 40, 26, i % 2 ? t : c, 54, { r: 11 }));
    },
    bob: (c) => {
      tutup(c, 194, 206, { d: 104, z: -6 });
      poni(c, RATA);
      dua((x, s) => kx(s, 34, 158, 24, 42, 100, terang(c, 0.06), -6, { r: 9 }));
    },
    panjang: (c) => {
      tutup(c, 176, 286);
      poni(c, TENGAH);
      dua((x, s) => {
        kx(s, 34, 120, 24, 156, 62, c, -28, { r: 9 });
        kx(s, 40, 268, 22, 26, 52, terang(c, 0.08), -30, { r: 7 });
      });
    },
    poni: (c) => {
      tutup(c, 176, 282);
      poni(c, RATA);
      dua((x, s) => kx(s, 35, 120, 22, 164, 62, c, -28, { r: 7 }));
    },
    ikal: (c) => {
      tutup(c, 150, 270);
      poni(c, SAMPING);
      dua((x, s) => [[24, 104], [16, 142], [24, 180], [14, 218], [26, 252]].forEach(([p, y], i) => kx(s, p, y, 40, 42, 66, i % 2 ? terang(c, 0.09) : c, -20, { r: 12 })));
    },
    kuncirdua: (c) => {
      tutup(c, 116, 160);
      poni(c, RATA);
      dua((x, s) => {
        kx(s, 26, 74, 18, 22, 34, "#ff6f9f", -6, { r: 5 });
        kx(s, -8, 66, 38, 60, 44, c, -8, { r: 11, rz: 6 });
        kx(s, -14, 118, 34, 54, 40, terang(c, 0.08), -8, { r: 11 });
        kx(s, -6, 164, 26, 38, 32, c, -8, { r: 9, rz: -10 });
      });
    },
    kuncirkuda: (c) => {
      tutup(c, 104, 150);
      poni(c, SAMPING);
      k(150, 8, 34, 26, 34, "#58c4e8", -34, { r: 6 });
      k(166, -22, 58, 50, 48, c, -40, { r: 13 });
      k(196, 14, 42, 74, 44, terang(c, 0.08), -42, { r: 12 });
      k(202, 80, 34, 66, 38, c, -42, { r: 11, rz: -6 });
    },
    cepol: (c) => {
      tutup(c, 104, 150);
      poni(c, SAMPING);
      k(88, 16, 64, 14, 60, "#ff9f5a", -6, { r: 5 });
      k(80, -36, 80, 56, 70, c, -6, { r: 18 });
      k(92, -44, 56, 14, 48, terang(c, 0.1), -6, { r: 6 });
    },
    cepoldua: (c) => {
      tutup(c, 110, 156);
      poni(c, TENGAH);
      dua((x, s) => {
        kx(s, 22, -14, 56, 52, 56, c, -4, { r: 16 });
        kx(s, 30, -21, 38, 12, 38, terang(c, 0.14), -4, { r: 5 });
        kx(s, 34, 30, 36, 9, 42, "#ffd257", -4, { r: 4 });
      });
    },
    kepang: (c) => {
      tutup(c, 150, 190);
      poni(c, TENGAH);
      dua((x, s) => {
        [168, 194, 220, 246].forEach((y, i) => kx(s, 26 + i * 1.5, y, 34 - i * 2, 30, 32, i % 2 ? terang(c, 0.12) : c, 26, { r: 10 }));
        kx(s, 33, 272, 24, 10, 26, "#ffd257", 26, { r: 3 });
        kx(s, 32, 280, 26, 18, 26, c, 26, { r: 6 });
      });
    },
    hijab: (c) => {
      k(36, 20, 168, 34, 134, c, 0, { r: 13 });
      k(38, 34, 164, 176, 34, G(c, 0.08), -56, { r: 12 });
      dua((x, s) => kx(s, 32, 40, 24, 150, 128, c, 2, { r: 10 }));
      k(42, 36, 156, 24, 18, terang(c, 0.1), 60, { r: 7 });
      k(40, 170, 160, 28, 122, c, 4, { r: 11 });
      k(58, 190, 124, 40, 78, G(c, 0.06), 4, { r: 12 });
      k(74, 220, 92, 20, 72, c, 5, { r: 9 });
      pola("bunga", 164, 206, 8.5, { "#": "#ffffff", o: "#ffd257" }, 48, 5);
    }
  };
  const TOPI3 = {
    tanpa: () => {
    },
    pet: (c, g) => {
      k(37, 4, 166, 46, 132, c, 0, { r: 14 });
      k(56, -8, 128, 20, 100, terang(c, 0.1), 0, { r: 8 });
      k(58, 38, 124, 11, 46, g, 84, { r: 5 });
      k(110, -14, 20, 9, 20, g, 0);
      pola("bintang", 120, 24, 4.6, "#ffffff", 67, 4);
    },
    ultah: (c) => {
      [[40, 30], [31, 8], [22, -14], [13, -36]].forEach(([w, y], i) => k(120 - w, y - 4, w * 2, 23, w * 2, i % 2 ? "#ffffff" : c, 0, { r: 6 }));
      k(107, -58, 26, 24, 26, "#ffd257", 0, { r: 8 });
    },
    mahkota: (c) => {
      const e = "#ffcf45";
      k(56, 8, 128, 24, 100, e, 0, { r: 5 });
      [56, 88, 120, 152].forEach((x, i) => {
        k(x + (i ? 0 : 0), -18, 32, 30, 14, e, 44, { r: 4 });
      });
      [62, 104, 146].forEach((x, i) => k(x, -34 - (i === 1 ? 8 : 0), 32, 40, 14, terang(e, 0.15), 45, { r: 4 }));
      dua((x, s) => kx(s, 56, -22, 14, 40, 90, e, 0, { r: 4 }));
      [[70, "#58c4e8"], [109, c], [148, "#58c4e8"]].forEach(([x, w]) => k(x, 10, 22, 16, 8, w, 53, { r: 4 }));
    },
    kucing: (c, g) => {
      k(42, 20, 156, 12, 26, c, 6, { r: 4 });
      dua((x, s) => {
        kx(s, 46, -14, 48, 38, 22, c, 6, { r: 6 });
        kx(s, 46, -36, 28, 30, 22, c, 6, { r: 6 });
        kx(s, 56, -8, 26, 28, 4, "#ffc4d8", 18, { r: 3 });
      });
    },
    kelinci: (c) => {
      k(42, 20, 156, 12, 26, c, 6, { r: 4 });
      dua((x, s) => {
        kx(s, 62, -66, 34, 92, 22, c, 6, { r: 10, rz: -6 });
        kx(s, 71, -54, 16, 66, 4, "#ffc4d8", 18, { r: 3, rz: -6 });
      });
    },
    pita: (c, g) => {
      dua((x, s) => {
        kx(s, 62, -22, 50, 50, 26, c, 18, { r: 11 });
        kx(s, 70, -10, 24, 26, 8, g, 30, { r: 5 });
      });
      k(103, -10, 34, 30, 32, terang(c, 0.22), 20, { r: 8 });
    },
    bunga: (c) => [[52, 34], [86, 24], [120, 18], [154, 24], [188, 34]].forEach(([x, y], i) => pola("bunga", x, y, 11, { "#": i % 2 ? "#ffffff" : c, o: i % 2 ? "#ffd257" : "#fff3b0" }, 58, 12)),
    koki: () => {
      k(62, 6, 116, 34, 96, "#eef0f8", 0, { r: 6 });
      k(44, -44, 152, 58, 116, "#ffffff", 0, { r: 20 });
      k(72, -62, 96, 28, 84, "#ffffff", 0, { r: 12 });
    },
    kupluk: (c, g) => {
      k(40, -12, 160, 58, 128, c, 0, { r: 18 });
      k(32, 26, 176, 28, 144, g, 0, { r: 10 });
      [56, 88, 120, 152].forEach((x) => k(x, 30, 14, 20, 3, terang(g, 0.16), 73, { r: 1 }));
      k(100, -40, 40, 36, 40, "#ffffff", 0, { r: 13 });
    },
    jerami: (c) => {
      const e = "#f5d183";
      k(6, 24, 228, 13, 196, e, 0, { r: 6 });
      k(60, -18, 120, 46, 100, terang(e, 0.15), 0, { r: 12 });
      k(57, 10, 126, 16, 106, c, 0, { r: 4 });
    },
    peci: () => {
      k(56, -8, 128, 46, 106, "#38334a", 0, { r: 7 });
      k(62, -13, 116, 10, 94, "#4b4561", 0, { r: 4 });
    },
    helm: (c) => {
      k(32, -2, 176, 50, 144, c, 0, { r: 20 });
      dua((x, s) => kx(s, 30, 34, 20, 74, 104, c, -10, { r: 8 }));
      [70, 113, 156].forEach((x) => k(x, -9, 14, 12, 108, "#ffffff", 0, { r: 4 }));
      k(48, 40, 144, 9, 12, "#ffffff", 72, { r: 3 });
    }
  };
  const torso = (c, y2 = 292) => k(82, 188, 76, y2 - 188, 52, c, 0, { r: 7 });
  const gaun = (c, h, t = [92, 112, 134]) => {
    const a = 246, q2 = (h - a) / 3;
    k(83, 188, 74, 64, 52, c, 0, { r: 7 });
    t.forEach((w, i) => k(120 - w / 2, a + i * q2, w, q2 + 4, 58 + i * 11, terang(c, i * 0.07), 0, { r: 7 }));
  };
  const BAJU3 = {
    kaos: (c) => torso(c),
    garis: (c, g, a) => {
      torso(c);
      [206, 232, 258].forEach((y) => k(80, y, 80, 13, 56, a, 0, { r: 3 }));
    },
    hati: (c, g, a) => {
      torso(c);
      pola("hati", 120, 236, 6, a, 27, 5);
    },
    bintang: (c, g, a) => {
      torso(c);
      pola("bintang", 120, 236, 6, a, 27, 5);
      k(80, 280, 80, 13, 56, g, 0, { r: 3 });
    },
    hoodie: (c, g, a) => {
      torso(c);
      k(74, 184, 92, 20, 66, terang(c, 0.14), 0, { r: 8 });
      f(103, 204, 5, 24, "#ffffff", 29);
      f(132, 204, 5, 24, "#ffffff", 29);
      f(96, 250, 48, 28, g, 28, 5, { r: 3 });
    },
    kemeja: (c, g, a) => {
      torso(c);
      f(118, 200, 4, 90, g);
      [216, 238, 260].forEach((y) => f(115, y, 9, 9, a, 29));
      f(94, 190, 25, 17, terang(c, 0.5), 29, 4, { rz: 18 });
      f(121, 190, 25, 17, terang(c, 0.5), 29, 4, { rz: -18 });
    },
    batik: (c, g, a) => {
      torso(c);
      [[100, 214], [140, 220], [102, 250], [140, 262]].forEach(([x, y]) => pola("bunga", x, y, 6, { "#": a, o: g }, 27, 3));
      k(80, 184, 80, 12, 56, g, 0, { r: 3 });
    },
    overall: (c, g, a) => {
      torso(a);
      k(80, 246, 80, 48, 57, c, 0, { r: 6 });
      f(96, 218, 48, 34, c, 28, 7, { r: 3 });
      f(94, 190, 10, 32, c, 28, 6);
      f(136, 190, 10, 32, c, 28, 6);
      f(95, 220, 9, 9, "#ffd257", 33);
      f(136, 220, 9, 9, "#ffd257", 33);
      f(108, 234, 24, 17, terang(c, 0.25), 32, 4);
    },
    jaket: (c, g, a) => {
      torso(a);
      dua((x, s) => {
        kx(s, 79, 187, 29, 108, 58, c, 0, { r: 6 });
        kx(s, 104, 190, 5, 102, 5, g, 29, { r: 1 });
      });
    },
    bola: (c, g, a) => {
      torso(c);
      dua((x, s) => kx(s, 80, 190, 9, 100, 56, a, 0, { r: 3 }));
      huruf("7", 121, 238, 9, a, 27, 5);
    },
    piyama: (c, g, a) => {
      torso(c);
      f(118, 200, 4, 90, g);
      [[98, 212], [138, 222], [100, 244], [140, 256], [102, 274]].forEach(([x, y]) => f(x - 5, y - 5, 10, 10, a, 27, 4, { r: 3 }));
      k(80, 184, 80, 12, 56, a, 0, { r: 4 });
    },
    gaun: (c, g, a, h) => {
      gaun(c, h);
      k(80, 240, 80, 11, 58, a, 0, { r: 4 });
      pola("hati", 120, 218, 4, "#ffffff", 27, 4);
      k(52, h - 6, 136, 8, 82, a, 0, { r: 3 });
    },
    putri: (c, g, a, h) => {
      gaun(g, h, [98, 130, 160]);
      k(74, 252, 92, h - 248, 10, terang(c, 0.55), 40, { r: 4 });
      k(80, 240, 80, 11, 60, "#ffd257", 0, { r: 4 });
      pola("bintang", 120, 214, 4, "#ffd257", 27, 4);
      dua((x, s) => {
        kx(s, 62, 186, 32, 28, 40, c, 0, { r: 11 });
        kx(s, 50, h - 22, 9, 9, 4, "#ffffff", 42);
      });
    },
    polkadot: (c, g, a, h) => {
      gaun(c, h);
      [[100, 214, 27], [138, 226, 27], [92, 262, 31], [138, 258, 31], [114, 288, 36], [78, 316, 42], [120, 322, 42], [158, 312, 42]].forEach(([x, y, z]) => f(x - 6, Math.min(y, h - 10) - 6, 12, 12, a, z, 4, { r: 4 }));
      k(80, 183, 80, 13, 56, "#ffffff", 0, { r: 5 });
    }
  };
  const ROK3 = {
    rok: (c, g, h) => {
      k(78, 266, 84, 14, 58, g, 0, { r: 4 });
      [96, 116].forEach((w, i) => k(120 - w / 2, 276 + i * (h - 276) / 2, w, (h - 276) / 2 + 3, 62 + i * 10, terang(c, i * 0.1), 0, { r: 6 }));
    },
    tutu: (c, g, h) => {
      k(79, 266, 82, 12, 57, g, 0, { r: 4 });
      [[150, 0], [170, 14], [142, 28]].forEach(([w, y], i) => k(120 - w / 2, 276 + y, w, 16, 96 - i * 8, i === 1 ? terang(c, 0.5) : c, 0, { r: 7 }));
    },
    sarung: (c, g, h) => {
      k(77, 266, 86, h - 250, 60, c, 0, { r: 6 });
      [282, h - 2].forEach((y) => k(76, y, 88, 6, 62, "#ffffff", 0, { r: 2 }));
      [92, 136].forEach((x) => f(x, 270, 10, h - 256, g, 31));
    }
  };
  const SEPATU3 = {
    tanpa: (s, X, Y, z, c, g, kl) => k(X - 17, Y - 14, 34, 14, 46, kl, z + 5, { r: 5 }),
    sneaker: (s, X, Y, z, c, g) => {
      k(X - 18, Y - 24, 36, 21, 52, c, z + 7, { r: 7 });
      k(X - 19, Y - 8, 38, 9, 54, "#ffffff", z + 7, { r: 3 });
      k(X - 9, Y - 24, 18, 5, 14, "#ffffff", z + 14, { r: 2 });
    },
    boots: (s, X, Y, z, c, g) => {
      k(X - 18, Y - 46, 36, 42, 38, c, z, { r: 6 });
      k(X - 18, Y - 22, 36, 20, 52, c, z + 7, { r: 7 });
      k(X - 20, Y - 50, 40, 12, 42, terang(c, 0.25), z, { r: 4 });
      k(X - 19, Y - 7, 38, 8, 54, g, z + 7, { r: 3 });
    },
    flat: (s, X, Y, z, c, g) => {
      k(X - 18, Y - 15, 36, 15, 50, c, z + 6, { r: 6 });
      k(X - 7, Y - 14, 14, 8, 8, "#ffffff", z + 30, { r: 3 });
    },
    sandal: (s, X, Y, z, c, g, kl) => {
      k(X - 19, Y - 7, 38, 7, 54, g, z + 6, { r: 3 });
      k(X - 16, Y - 17, 32, 12, 44, kl, z + 5, { r: 5 });
      k(X - 18, Y - 18, 36, 13, 14, c, z + 14, { r: 5 });
    },
    kaoskaki: (s, X, Y, z, c, g) => {
      k(X - 17, Y - 36, 34, 32, 37, "#ffffff", z, { r: 5 });
      k(X - 17, Y - 16, 34, 16, 48, "#ffffff", z + 5, { r: 6 });
      k(X - 18, Y - 34, 36, 7, 38, c, z, { r: 2 });
      k(X - 16, Y - 12, 32, 12, 10, c, z + 27, { r: 4 });
    }
  };
  function lengan(s, bahu, tgn, warna, kulit, l, z = 4) {
    const dx = tgn[0] - bahu[0], dy = tgn[1] - bahu[1], n = Math.hypot(dx, dy), r = -Math.atan2(dx, dy) * 180 / Math.PI, [X, Y] = bahu, p = [X, Y];
    kx(s, X - 11, Y - 10, 22, n + 10, 24, kulit, z, { r: 5, rz: r, p });
    kx(s, X - 14, Y + n - 14, 28, 26, 30, kulit, z, { r: 8, rz: r, p });
    if (l) kx(s, X - 15, Y - 14, 30, 14 + n * Math.min(l, 0.84), 32, warna, z, { r: 6, rz: r, p });
  }
  function bangun(o, pose, tanpaTanah) {
    const kl = KULIT[o.kulit], at = ATASAN[o.atas], bw = BAWAHAN[o.bawah], duduk = pose === "duduk", angkat = pose === "angkat", h = duduk ? 312 : 336, pg = o.pg || [], ps = POSE[pose] || POSE.berdiri, jl = /^jalan/.test(pose) ? pose === "jalan0" ? 1 : -1 : 0;
    if (!duduk && !angkat && !tanpaTanah) Balok.tanah(390, 84, 156, -14, 34, 24);
    dua((x, s) => {
      const cl2 = !at.gaun && bw.t ? o.wb : 0, sp = SEPATU3[o.sepatu] || SEPATU3.tanpa, g = gelap(o.ws, 0.28);
      if (duduk) {
        kx(s, 84, 280, 34, 28, 74, kl, 30, { r: 6 });
        kx(s, 86, 288, 30, 50, 28, kl, 54, { r: 5 });
        sp(s, s > 0 ? 101 : 139, 350, 52, o.ws, g, kl);
        if (cl2) {
          kx(s, 82, 278, 38, 32, 78 * Math.min(1, bw.t * 1.7), cl2, 30 - 39 * (1 - Math.min(1, bw.t * 1.7)), { r: 6 });
          if (bw.t > 0.5) kx(s, 84, 288, 34, 50 * bw.t, 33, cl2, 54, { r: 5 });
        }
      } else {
        const r = angkat ? 9 : 0, p = [102, 286], zz = jl * s * 17, yy = zz > 0 ? 8 : 0;
        kx(s, 87, 282, 30, 96 - yy, 32, kl, zz, { r: 5, rz: r, p });
        const fx = angkat ? 102 - 15 : 102;
        sp(s, s > 0 ? fx : 240 - fx, angkat ? 386 : 390 - yy, zz, o.ws, g, kl);
        if (cl2) {
          kx(s, 84, 282, 36, 96 * bw.t - yy, 38, cl2, zz, { r: 5, rz: r, p });
          if (bw.lipat) kx(s, 82, 280 + 96 * bw.t - 10 - yy, 40, 13, 42, terang(cl2, 0.4), zz, { r: 4, rz: r, p });
        }
      }
    });
    if (!at.gaun) bw.rok ? ROK3[o.bawah](o.wb, gelap(o.wb), h - 6) : k(81, 264, 78, 34, 54, o.wb, 0, { r: 6 });
    k(104, 176, 32, 20, 32, gelap(kl, 0.12), 0);
    BAJU3[o.atas](o.wa, gelap(o.wa), o.wx, h);
    const cl = o.atas === "overall" ? o.wx : o.wa;
    [0, 1].forEach((i) => {
      const q2 = pg[i] && !angkat ? POSE.pegang.l : pose === "lambai" && !i ? POSE.berdiri.l : ps.l;
      lengan(i ? -1 : 1, duduk && !pg[i] ? [73, 206] : [72, 206], q2[2], gelap(cl, 0.05), kl, at.l, duduk ? 14 : 6 - (i ? -1 : 1) * jl * 12);
    });
    Balok.di(120 - 120 * KP, 186 - 186 * KP, 0, KP, () => {
      k(48, 40, 144, 144, 112, kl, 0, { r: 15 });
      if (o.rambut !== "hijab") dua((x, s) => kx(s, 36, 106, 18, 34, 30, kl, 2, { r: 7 }));
      (RAMBUT3[o.rambut] || RAMBUT3.botak)(o.wr);
      const b = o.busa || 0;
      if (b) [[96, -6, 48], [58, 12, 40], [146, 12, 40], [28, 50, 32], [180, 50, 32], [76, -22, 30], [134, -24, 32]].slice(0, 1 + b * 2).forEach(([x, y, w], i) => k(x, y, w, w * 0.84, w, i % 2 ? "#dff1ff" : "#ffffff", 20, { r: w * 0.28 }));
      const t = TOPI3[o.topi];
      if (t && o.topi !== "tanpa") t(o.wt, gelap(o.wt));
    });
  }
  const q = (x, y, w, h, c, r = 3, a = "") => R(x, y, w, h, r, c, a);
  const MATA3 = {
    bulat: (c) => q(-11, -16, 22, 30, c, 7) + q(-7, -12, 9, 10, "#fff", 3) + q(3, 4, 5, 5, "#fff", 2, 'opacity=".85"'),
    besar: (c) => q(-17, -20, 34, 38, "#fff", 9) + q(-12, -17, 26, 33, c, 8) + q(-6, -8, 14, 18, "#2a2030", 5) + q(-9, -13, 11, 11, "#fff", 4) + q(5, 6, 6, 6, "#fff", 2),
    lentik: (c) => q(-12, -17, 24, 32, c, 8) + q(-6, -4, 13, 15, "#2a2030", 4, 'opacity=".55"') + q(-8, -13, 10, 11, "#fff", 3) + q(3, 5, 6, 6, "#fff", 2) + q(-19, -18, 12, 5, "#3b2a33", 2) + q(-17, -10, 8, 4.5, "#3b2a33", 2),
    kucing: (c) => q(-15, -15, 30, 28, "#fff", 8) + q(-9, -14, 18, 26, c, 5) + q(-3, -12, 6, 22, "#2a2030", 3) + q(-7, -10, 7, 8, "#fff", 3) + q(-20, -19, 32, 6, "#3b2a33", 3),
    kalem: (c) => q(-11, -7, 22, 21, c, 7) + q(-7, -4, 8, 8, "#fff", 3) + q(-15, -11, 30, 6, "#3b2a33", 3),
    senyum: () => L("M-13,4 L-13,-3 L-6,-9 L6,-9 L13,-3 L13,4", "#3b2a33", 6.5)
  };
  const garisB = (b, d) => L(d, b || "#8c3a4c", 6);
  const MULUT3 = {
    senyum: (b) => garisB(b, "M106,158 L106,162 L112,168 L128,168 L134,162 L134,158"),
    ketawa: (b) => q(102, 156, 36, 24, "#8c2f42", 8, b ? `stroke="${b}" stroke-width="4"` : "") + q(106, 156, 28, 6, "#fff", 2) + q(110, 171, 20, 8, "#ff8a94", 4),
    kecil: (b) => garisB(b, "M113,162 L117,166 L123,166 L127,162"),
    kucing: (b) => garisB(b, "M104,158 L104,163 L109,167 L115,167 L120,162 L125,167 L131,167 L136,163 L136,158"),
    melet: (b) => garisB(b, "M104,158 L108,163 L132,163 L136,158") + q(113, 163, 15, 16, "#ff7f8c", 5),
    oo: (b) => q(111, 155, 18, 20, "#8c2f42", 7, b ? `stroke="${b}" stroke-width="4"` : ""),
    sedih: (b) => garisB(b, "M106,170 L111,164 L129,164 L134,170")
  };
  const hatiK = (x, y, s, c) => {
    let t = "";
    ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"].forEach((r, j) => [...r].forEach((v, i) => {
      if (+v) t += `M${x + (i - 3.5) * s},${y + (j - 3) * s}h${s + 0.2}v${s + 0.2}h-${s + 0.2}z`;
    }));
    return P(t, c);
  };
  const RIAS3 = {
    tanpa: () => q(56, 148, 20, 11, "#ff8d9d", 4, 'opacity=".4"') + q(164, 148, 20, 11, "#ff8d9d", 4, 'opacity=".4"'),
    pipi: () => q(53, 145, 26, 15, "#ff6f88", 5, 'opacity=".6"') + q(161, 145, 26, 15, "#ff6f88", 5, 'opacity=".6"'),
    bintik: () => [[56, 146], [66, 154], [76, 146], [158, 146], [168, 154], [178, 146]].map((p) => q(p[0], p[1], 6, 6, "#b0623f", 1, 'opacity=".6"')).join(""),
    kumis: () => [146, 158].map((y) => q(50, y, 26, 4, "#4a3a48", 2) + q(164, y, 26, 4, "#4a3a48", 2)).join("") + q(113, 143, 14, 9, "#ff8fa8", 3),
    hati: () => hatiK(66, 153, 3.4, "#ff5f88") + hatiK(174, 153, 3.4, "#ff5f88"),
    bintang: () => [66, 174].map((x) => q(x - 3.5, 142, 7, 21, "#ffc23d", 2) + q(x - 10.5, 149, 21, 7, "#ffc23d", 2)).join(""),
    pelangi: () => ["#ff6f7d", "#ffd257", "#58c4e8"].map((c, i) => q(52, 142 + i * 7, 24, 6, c, 1) + q(164, 142 + i * 7, 24, 6, c, 1)).join("")
  };
  const KACA3 = {
    tanpa: () => "",
    bulat: (c) => [88, 152].map((x) => q(x - 25, 103, 50, 48, "#ffffff", 12, `fill-opacity=".22" stroke="${c}" stroke-width="6"`)).join("") + q(112, 122, 16, 6, c, 2),
    hitam: () => q(56, 106, 60, 38, "#38334a", 9) + q(124, 106, 60, 38, "#38334a", 9) + q(110, 112, 20, 7, "#38334a", 2) + q(64, 112, 16, 7, "#fff", 2, 'opacity=".55"') + q(132, 112, 16, 7, "#fff", 2, 'opacity=".55"'),
    hati: (c) => q(108, 122, 24, 6, c, 2) + [88, 152].map((x) => hatiK(x, 128, 8.4, c) + q(x - 18, 112, 9, 7, "#fff", 2, 'opacity=".6"')).join(""),
    bintang: (c) => q(108, 124, 24, 6, c, 2) + [88, 152].map((x) => q(x - 11, 98, 22, 62, c, 4) + q(x - 31, 114, 62, 22, c, 4) + q(x - 21, 106, 42, 44, c, 5) + q(x - 14, 110, 10, 9, "#fff", 2, 'opacity=".6"')).join("")
  };
  function wajah(o, datar) {
    const cm = o.wm, mt = MATA3[o.mata] || MATA3.bulat, al = o.rambut === "hijab" ? "#6b4a40" : campur(gelap(o.wr, 0.22), "#3b2a33", 0.3);
    return (datar ? "<g>" : `<g transform="translate(${120 - 120 * KP - A * Z * KP} ${186 - 186 * KP + (B * Z - 14) * KP}) scale(${KP})">`) + (RIAS3[o.riasan] || RIAS3.tanpa)() + `<g class="buka">${T(88, 126, mt(cm))}${T(152, 126, mt(cm), o.mata === "bulat" || o.mata === "besar" ? "" : "scale(-1 1)")}</g><g class="merem">${L("M76,126 L80,131 L96,131 L100,126 M140,126 L144,131 L160,131 L164,126", "#3b2a33", 6)}</g><g class="mulut">${(MULUT3[o.mulut] || MULUT3.senyum)(o.bibir)}</g><g class="nganga">${q(105, 152, 30, 28, "#8c2f42", 9)}${q(110, 168, 20, 10, "#ff8a94", 5)}</g><g opacity=".7">${q(79, 98, 19, 5, al, 2, "")}${q(142, 98, 19, 5, al, 2, "")}</g>` + (KACA3[o.kaca] || KACA3.tanpa)(o.wk || "#ff6f9f") + "</g>";
  }
  const simpanan = /* @__PURE__ */ new Map(), KOTAK = [-44, -122, 300, 418];
  function gambar(o, pose, kecil, tanpaTanah) {
    const pg = o.pg || [], kunci = [pose, kecil ? 1 : 0, tanpaTanah ? 1 : 0, o.kulit, o.rambut, o.wr, o.atas, o.wa, o.wx, o.bawah, o.wb, o.sepatu, o.ws, o.topi, o.wt, o.busa || 0, pg[0] ? 1 : 0, pg[1] ? 1 : 0].join();
    let g = simpanan.get(kunci);
    if (g) {
      simpanan.delete(kunci);
      simpanan.set(kunci, g);
      return g;
    }
    g = Balok.potret(() => bangun(o, pose, tanpaTanah), kecil ? 1 : 1.6, KOTAK);
    if (!g) return null;
    simpanan.set(kunci, g);
    if (simpanan.size > 260) simpanan.delete(simpanan.keys().next().value);
    return g;
  }
  function svg(o, pose, opsi) {
    const g = gambar(o, pose, opsi.kecil, opsi.bayangan === false);
    if (!g) return null;
    return `<image href="${g.u}" x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" style="pointer-events:none"/><path d="M68,190 H172 V386 H68Z" fill="transparent"/><g class="kepala"><path d="M26,14 H210 V204 H26Z" fill="transparent"/>${wajah(o)}</g>`;
  }
  return { svg, bangun, wajahDatar: (o) => wajah(o, 1), RAMBUT3, TOPI3, BAJU3, KACA3 };
})();
