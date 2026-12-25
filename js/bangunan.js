const KATALOG = (() => {
  const { k, muka } = Balok, benda = (j, x, y, z, s, p) => Balok.di(x - BENDA[j].w / 2 * s, y - BENDA[j].h * s, z, s, () => MODEL.M[j](p));
  const kanopi = (x, y, w, z, a, b = "#ffffff", d = 56) => {
    const n = Math.max(4, Math.round(w / 26)), u = w / n;
    for (let i = 0; i < n; i++) k(x - w / 2 + i * u, y, u + 0.5, 30, d, i % 2 ? b : a, z, { r: 5 });
  };
  const jendela = (x, y, w, h, z, c = "#bdeaff") => {
    k(x - w / 2 - 6, y - 6, w + 12, h + 12, 8, "#ffffff", z, { r: 5 });
    k(x - w / 2, y, w, h, 8, c, z + 3, { r: 4 });
  }, pintu = (x, w, h, z, c) => {
    k(x - w / 2 - 7, -h - 7, w + 14, h + 7, 10, "#ffffff", z, { r: 5 });
    k(x - w / 2, -h, w, h, 10, c, z + 3, { r: 4 });
    k(x + w / 2 - 14, -h / 2, 7, 9, 8, "#ffcf3d", z + 8, { r: 3 });
  };
  const rumah = (w, h, d, c, atap, g = "#fff6e6") => {
    k(-w / 2 - 6, -14, w + 12, 14, d + 12, "#d9cbe6", 0, { r: 5 });
    k(-w / 2, -h, w, h, d, c, 0, { r: 9 });
    k(-w / 2 - 12, -h - 20, w + 24, 30, d + 24, atap, 0, { r: 11 });
    k(-w / 2 + 14, -h - 28, w - 28, 14, d - 26, g, 0, { r: 6 });
  };
  const kios = (x, z, a, isi) => {
    k(x - 52, -46, 104, 46, 54, "#d99a5c", z, { r: 6 });
    k(x - 56, -54, 112, 12, 60, "#f0c088", z, { r: 5 });
    [-50, 42].forEach((q) => k(x + q, -138, 8, 100, 8, "#ffffff", z + 18, { r: 3 }));
    kanopi(x, -154, 124, z + 4, a, "#ffffff", 82);
    isi.forEach((j, i) => benda(j, x - 32 + i * 32, -54, z + 6, 0.34));
  };
  const lampion = (x1, x2, y, z, n = 9) => {
    for (let i = 0; i <= n; i++) k(x1 + (x2 - x1) * i / n - 7, y + Math.sin(i / n * Math.PI) * 16, 14, 14, 14, ["#ffe066", "#ff7f9c", "#7fe0ff", "#9cf08a"][i % 4], z, { r: 6, e: 0.9 });
  };
  const M = {
    buah: () => {
      rumah(250, 130, 130, "#ffe28a", "#5fc46a");
      kanopi(0, -118, 262, 84, "#5fc46a");
      pintu(78, 52, 86, 66, "#c97b3e");
      jendela(-40, -96, 130, 46, 66);
      [["apel", -100], ["jeruk", -62], ["pisang", -24], ["semangka", 18]].forEach(([j, x]) => {
        k(x - 20, -34, 40, 34, 34, "#d99a5c", 104, { r: 5 });
        benda(j, x, -30, 106, 0.42);
      });
      benda("semangka", 0, -154, 0, 1.25);
    },
    bunga: () => {
      rumah(230, 136, 130, "#ffd3e3", "#ff7fae");
      kanopi(0, -122, 242, 84, "#ff7fae");
      pintu(-62, 52, 88, 66, "#a57cf0");
      jendela(42, -98, 104, 50, 66);
      [[-6, "#ff6f7d"], [30, "#ffcf3d"], [66, "#a57cf0"], [102, "#ffffff"], [-108, "#58b4f2"]].forEach(([x, c]) => {
        k(x - 14, -24, 28, 24, 28, "#c9764a", 100, { r: 5 });
        k(x - 4, -48, 8, 28, 8, "#4fa85a", 100, { r: 2 });
        [[-14, -58], [2, -62], [-6, -72]].forEach(([a, b]) => k(x + a, b, 18, 18, 18, c, 100, { r: 7 }));
      });
      [[-52, 0], [52, 0], [0, -48], [0, 48], [-38, -36], [38, -36], [-38, 36], [38, 36]].forEach(([a, b]) => k(a - 24, -224 + b - 24, 48, 48, 26, "#ff9fc4", 10, { r: 18 }));
      k(-26, -250, 52, 52, 36, "#ffcf3d", 14, { r: 18 });
      muka(0, -226, 33, 0.9);
    },
    roti: () => {
      rumah(250, 140, 136, "#f7dcb4", "#b9713c");
      kanopi(0, -126, 262, 86, "#d98a4a");
      pintu(0, 54, 90, 69, "#8a5432");
      jendela(-80, -100, 74, 50, 69, "#ffe9b0");
      jendela(80, -100, 74, 50, 69, "#ffe9b0");
      benda("roti", -80, -50, 76, 0.5);
      benda("donat", 80, -50, 76, 0.45);
      benda("roti", 0, -164, 0, 1.5);
      k(80, -214, 34, 60, 34, "#c9764a", -30, { r: 6 });
      k(82, -240, 30, 24, 30, "#ffffff", -30, { r: 11 });
    },
    pasar: () => {
      k(-178, -8, 356, 10, 220, "#e8c791", 0, { r: 6 });
      [-150, 142].forEach((x) => [-84, 76].forEach((z) => k(x, -176, 10, 170, 10, "#a86a3c", z, { r: 3 })));
      [[-1, "#e0705c"], [1, "#c95a48"]].forEach(([s, c]) => {
        for (let i = 0; i < 5; i++) k(-172, -184 - i * 15, 344, 18, 30, i % 2 ? "#e8806c" : c, s * (100 - i * 22), { r: 5 });
      });
      k(-174, -262, 348, 16, 26, "#fff0d0", 0, { r: 6 });
      k(-90, -236, 180, 48, 12, "#7a4a2a", 118, { r: 7 });
      benda("wortel", -48, -192, 126, 0.42);
      benda("tomat", 0, -192, 126, 0.42);
      benda("ayam", 48, -192, 126, 0.38);
      kios(-106, 40, "#ff9f3d", ["wortel", "brokoli", "tomat"]);
      kios(8, 40, "#5fc46a", ["pisang", "jeruk", "apel"]);
      kios(120, 40, "#58b4f2", ["telur", "ayam", "keju"]);
      [[-150, "#ffe28a"], [148, "#c98a5a"]].forEach(([x, c]) => {
        k(x - 20, -34, 40, 36, 36, c, 100, { r: 13 });
      });
    },
    ikan: () => {
      rumah(250, 134, 134, "#bfeaff", "#2f8fd0");
      kanopi(0, -120, 262, 86, "#2f8fd0");
      pintu(84, 50, 86, 68, "#1f6fb2");
      jendela(-34, -98, 140, 52, 68, "#7fd6f5");
      benda("ikan", -64, -50, 76, 0.4);
      benda("ikan", -4, -58, 76, 0.34);
      k(-104, -30, 130, 30, 44, "#ffffff", 104, { r: 6 });
      k(-98, -36, 118, 10, 36, "#d8f3ff", 104, { r: 4 });
      benda("ikan", -68, -32, 106, 0.36);
      benda("ikan", -14, -32, 106, 0.36);
      benda("ikan", 0, -156, 0, 1.6);
    },
    binatang: () => {
      rumah(256, 144, 140, "#d9f5c8", "#ff9f3d");
      kanopi(0, -130, 268, 88, "#ff9f3d");
      pintu(0, 54, 90, 71, "#8a5432");
      jendela(-84, -104, 76, 58, 71);
      jendela(84, -104, 76, 58, 71);
      benda("kucing", -84, -46, 78, 0.42);
      benda("kelinci", 84, -46, 78, 0.42);
      benda("anjing", 0, -168, 0, 1.25);
      [[-112, "#ff6f7d"], [112, "#58b4f2"]].forEach(([x, c]) => {
        k(x - 20, -14, 40, 14, 30, c, 106, { r: 6 });
        k(x - 14, -18, 28, 6, 20, "#a8693f", 106, { r: 3 });
      });
    },
    basket: () => {
      k(-180, -6, 360, 8, 230, "#f0a35c", 0, { r: 6 });
      k(-168, -8, 336, 6, 6, "#ffffff", -104, { r: 1 });
      k(-168, -8, 336, 6, 6, "#ffffff", 104, { r: 1 });
      k(-3, -8, 6, 6, 208, "#ffffff", 0, { r: 1 });
      k(-34, -8, 68, 5, 68, "#ffffff", 0, { r: 28 });
      k(-28, -9, 56, 5, 56, "#f0a35c", 0, { r: 24 });
      [-1, 1].forEach((s) => {
        k(s * 162 - 6, -176, 12, 172, 12, "#6f6985", 0, { r: 4 });
        k(s * 148 - 5, -192, 10, 68, 100, "#ffffff", 0, { r: 5 });
        k(s * 126 - 18, -136, 36, 7, 36, "#ff5f4a", 0, { r: 3 });
        k(s * 126 - 13, -128, 26, 26, 26, "#fff6e6", 0, { r: 8 });
      });
      benda("bola", 40, -8, 50, 0.5);
    },
    buku: () => {
      rumah(270, 170, 140, "#e6d8ff", "#7a5cc9");
      pintu(0, 60, 96, 71, "#8a5432");
      [-90, 90].forEach((x) => {
        jendela(x, -140, 60, 90, 71, "#ffe9b0");
      });
      [-128, -46, 34, 116].forEach((x) => k(x, -164, 14, 158, 20, "#ffffff", 80, { r: 6 }));
      [["#ff6f7d", 0, 150], ["#58b4f2", 26, 130], ["#ffcf3d", 52, 144]].forEach(([c, y, w]) => {
        k(-w / 2, -224 - y, w, 26, 90, c, 0, { r: 6 });
        k(-w / 2 + 6, -219 - y, w - 6, 16, 92, "#ffffff", 2, { r: 3 });
      });
    },
    malam: () => {
      k(-184, -8, 368, 10, 236, "#6a5aa8", 0, { r: 8 });
      kios(-118, 66, "#ff5f8f", ["sate", "permen", "lolipop"]);
      kios(116, 66, "#a57cf0", ["balon", "beruang", "robot"]);
      [-172, 164].forEach((x) => k(x, -196, 9, 190, 9, "#ffffff", 108, { r: 3 }));
      lampion(-168, 168, -196, 108, 12);
      lampion(-168, 168, -160, -100, 10);
      [-60, 48].forEach((x, i) => {
        k(x, -250, 12, 250, 14, "#ffcf3d", -60, { r: 4, rz: i ? -11 : 11 });
      });
      k(-20, -20, 40, 20, 40, "#ff9f3d", 60, { r: 6 });
    },
    renang: () => {
      k(-182, -10, 364, 12, 236, "#ffe9c2", 0, { r: 8 });
      k(-150, -15, 260, 10, 150, "#ffffff", 10, { r: 12 });
      k(-140, -18, 240, 8, 130, "#3fc4ea", 10, { r: 10 });
      [-90, -30, 40].forEach((x, i) => k(x, -20, 44, 4, 7, "#c9f4ff", -10 + i * 22, { r: 2 }));
      benda("bebek", -60, -20, 40, 0.5);
      k(118, -128, 50, 128, 60, "#ff9fcb", -50, { r: 7 });
      for (let i = 0; i < 7; i++) k(84 - i * 14, -122 + i * 16, 24, 14, 46, i % 2 ? "#ffcf3d" : "#ffdf6b", -50, { r: 5 });
      [[-150, "#ff6f7d"], [146, "#58b4f2"]].forEach(([x, c]) => {
        k(x - 3, -110, 6, 104, 6, "#ffffff", 90, { r: 2 });
        k(x - 44, -122, 88, 16, 88, c, 90, { r: 14 });
        k(x - 24, -132, 48, 14, 48, "#ffffff", 90, { r: 10 });
      });
    },
    damkar: () => {
      rumah(280, 160, 144, "#ff8f86", "#d8412f");
      [-68, 68].forEach((x) => {
        k(x - 54, -116, 108, 116, 10, "#ffffff", 73, { r: 6 });
        for (let i = 0; i < 5; i++) k(x - 46, -108 + i * 21, 92, 17, 8, i % 2 ? "#d9d3e6" : "#ece7f4", 78, { r: 3 });
      });
      k(70, -300, 74, 150, 74, "#ff8f86", -20, { r: 9 });
      k(62, -316, 90, 24, 90, "#d8412f", -20, { r: 9 });
      k(94, -272, 26, 30, 6, "#ffcf3d", 19, { r: 5 });
      k(-46, -146, 92, 20, 8, "#ffcf3d", 74, { r: 5 });
      k(-26, -206, 52, 26, 40, "#3fa9f5", 0, { r: 9, e: 0.5 });
    },
    sekolah: () => {
      rumah(320, 150, 140, "#ffe9a8", "#e0705c");
      k(-56, -232, 112, 232, 150, "#fff3cf", 4, { r: 8 });
      k(-68, -252, 136, 28, 170, "#e0705c", 4, { r: 10 });
      k(-28, -222, 56, 56, 8, "#ffffff", 80, { r: 20 });
      k(-3, -212, 6, 22, 6, "#4a4763", 86, { r: 2 });
      k(-3, -196, 20, 6, 6, "#4a4763", 86, { r: 2 });
      pintu(0, 58, 92, 80, "#5a78e8");
      [-124, -84, 84, 124].forEach((x) => jendela(x, -112, 26, 50, 71));
      k(134, -240, 7, 240, 7, "#ffffff", 96, { r: 2 });
      k(141, -240, 54, 17, 5, "#ff3b4a", 96, { r: 2 });
      k(141, -223, 54, 17, 5, "#ffffff", 96, { r: 2 });
    },
    bioskop: () => {
      rumah(290, 176, 146, "#6a4fc0", "#4a2f8a", "#8b6fe0");
      k(-120, -170, 240, 58, 20, "#fff6e6", 78, { r: 8 });
      [-104, -68, -32, 4, 40, 76].forEach((x, i) => k(x, -160, 28, 38, 8, ["#ff6f7d", "#ffcf3d", "#58b4f2"][i % 3], 88, { r: 6 }));
      lampion(-124, 124, -106, 92, 10);
      [-46, 46].forEach((x) => pintu(x, 62, 84, 74, "#ff5f8f"));
      k(-52, -282, 104, 100, 70, "#ffffff", 0, { r: 10 });
      [-34, 0, 34].forEach((x) => k(x - 9, -280, 18, 96, 72, "#ff5f6d", 0, { r: 4 }));
      [[-40, -300], [-6, -314], [28, -298]].forEach(([x, y]) => k(x - 22, y, 50, 36, 56, "#fff0b8", 0, { r: 15 }));
    },
    akuarium: () => {
      rumah(300, 160, 150, "#8fe0ee", "#1f8fb8");
      k(-124, -138, 160, 96, 12, "#ffffff", 76, { r: 10 });
      k(-114, -128, 140, 76, 10, "#2fa8e0", 82, { r: 8 });
      benda("ikan", -78, -74, 90, 0.5);
      benda("ikan", -14, -92, 90, 0.38);
      pintu(92, 60, 96, 76, "#1f6fb2");
      k(-92, -258, 184, 84, 104, "#4a9fe0", 0, { r: 32 });
      k(74, -262, 66, 26, 40, "#4a9fe0", 0, { r: 10, rz: -24 });
      k(112, -300, 30, 46, 54, "#3f8fd0", 0, { r: 10 });
      k(-84, -204, 150, 32, 96, "#e8f7ff", 4, { r: 14 });
      muka(-20, -222, 53, 1.7);
      k(-14, -292, 14, 34, 14, "#c9f4ff", 0, { r: 5 });
      k(-32, -304, 50, 16, 18, "#c9f4ff", 0, { r: 7 });
    },
    jam: () => {
      k(-90, -20, 180, 22, 180, "#d9cbe6", 0, { r: 8 });
      k(-62, -330, 124, 320, 124, "#ffe0b8", 0, { r: 9 });
      [-240, -150].forEach((y) => k(-68, y, 136, 14, 136, "#ffffff", 0, { r: 5 }));
      k(-74, -430, 148, 110, 148, "#fff3dc", 0, { r: 10 });
      k(-46, -420, 92, 92, 8, "#ffffff", 75, { r: 32 });
      k(-4, -408, 8, 40, 6, "#4a4763", 81, { r: 2 });
      k(-4, -378, 30, 8, 6, "#4a4763", 81, { r: 2 });
      k(-86, -450, 172, 26, 172, "#58b4f2", 0, { r: 9 });
      [[64, -486], [44, -520], [24, -552]].forEach(([w, y]) => k(-w, y, w * 2, 40, w * 2, "#58b4f2", 0, { r: 11 }));
      k(-10, -584, 20, 36, 20, "#ffcf3d", 0, { r: 7 });
      pintu(0, 50, 80, 63, "#a86a3c");
    },
    roket: () => {
      k(-180, -10, 360, 12, 236, "#b9b3cf", 0, { r: 8 });
      k(-70, -26, 140, 20, 140, "#8b86a8", 0, { r: 9 });
      k(-50, -330, 100, 290, 100, "#ffffff", 0, { r: 22 });
      k(-42, -392, 84, 76, 84, "#ff5f6d", 0, { r: 22 });
      k(-24, -430, 48, 50, 48, "#ff7f8c", 0, { r: 17 });
      k(-28, -290, 56, 56, 10, "#ffcf3d", 48, { r: 20 });
      k(-21, -283, 42, 42, 10, "#8fdcff", 52, { r: 15 });
      muka(0, -200, 51, 1.5);
      [-1, 1].forEach((s) => {
        k(s * 62 - 17, -130, 34, 106, 40, "#ff5f6d", 0, { r: 10 });
      });
      k(-52, -110, 104, 20, 104, "#58b4f2", 0, { r: 6 });
      k(116, -330, 18, 322, 18, "#ff9f3d", -40, { r: 4 });
      [-300, -220, -140].forEach((y) => k(48, y, 78, 10, 14, "#ff9f3d", -30, { r: 3 }));
      k(-160, -84, 84, 80, 84, "#e8e2f2", 20, { r: 10 });
      k(-166, -98, 96, 20, 96, "#7a5cc9", 20, { r: 7 });
      jendela(-118, -66, 44, 28, 63);
    }
  };
  return [
    { id: "buah", nama: "Toko Buah", lv: 1, hg: 40, jual: ["apel", "pisang", "jeruk", "semangka", "stroberi", "anggur"] },
    { id: "bunga", nama: "Toko Bunga", lv: 2, hg: 50, jual: ["vas", "tanaman"] },
    { id: "roti", nama: "Toko Roti", lv: 3, hg: 60, jual: ["roti", ["donat", "#ff9fcb"], "kue", "kueultah", "susu"] },
    { id: "pasar", nama: "Pasar Tradisional", lv: 4, hg: 80, jual: ["wortel", "brokoli", "tomat", "telur", "ayam", "nasi", "keju", "pisang"] },
    { id: "ikan", nama: "Toko Ikan", lv: 5, hg: 80, jual: ["ikan", "ikangoreng", "sup"] },
    { id: "binatang", nama: "Toko Binatang", lv: 6, hg: 100, jual: ["kucing", "anjing", "kelinci"] },
    { id: "basket", nama: "Lapangan Basket", lv: 7, hg: 90, main: "Main basket", bunyi: "boing" },
    { id: "malam", nama: "Pasar Malam", lv: 8, hg: 130, jual: ["sate", "lolipop", "permen", "burger", ["balon", "#ff6f7d"], ["beruang", "#ff9fcb"], "robot"], main: 1, bunyi: "sihir" },
    { id: "buku", nama: "Perpustakaan", lv: 9, hg: 120, main: "Baca buku", bunyi: "buku" },
    { id: "renang", nama: "Kolam Renang", lv: 10, hg: 130, main: "Berenang", bunyi: "air" },
    { id: "damkar", nama: "Pemadam Kebakaran", lv: 11, hg: 140, main: "Bunyikan sirene", bunyi: "kring" },
    { id: "sekolah", nama: "Sekolah", lv: 12, hg: 150, main: "Bunyikan bel", bunyi: "kring" },
    { id: "bioskop", nama: "Bioskop", lv: 13, hg: 170, main: "Nonton film", bunyi: "tawa" },
    { id: "akuarium", nama: "Akuarium", lv: 14, hg: 190, main: "Lihat ikan paus", bunyi: "busa" },
    { id: "jam", nama: "Menara Jam", lv: 15, hg: 200, main: "Bunyikan jam", bunyi: "piano" },
    { id: "roket", nama: "Stasiun Roket", lv: 16, hg: 260, main: "Hitung mundur", bunyi: "wii" }
  ].map((q) => ({ ...q, model: M[q.id], t: { jam: 590, roket: 430, malam: 300, akuarium: 300, damkar: 320, bioskop: 310 }[q.id] || 250 }));
})();
