(() => {
  const { k, muka } = Balok, rak = (asal, baru, isi) => {
    PERABOT[baru] = { ...PERABOT[asal], isi };
    PB[baru] = PB[asal];
  };
  rak("gantungan", "gantungan2", [["baju", 70, 146, "hati|#ff9fcb|#ffffff"], ["baju", 170, 146, "overall|#5a78e8|#ffd257"], ["baju", 270, 146, "garis|#ffffff|#ff6f7d"], ["baju", 370, 146, "kemeja|#8ed46b|#ffffff"], ["topi", 74, 262, "pita|#a57cf0"], ["topi", 180, 262, "pet|#ff6f7d"], ["topi", 284, 262, "kelinci|#ff9fcb"], ["kaca", 380, 262, "bintang|#58b4f2"]]);
  rak("rakmain", "rakmain2", [["pesawat", 80, 140], ["kamera", 200, 140], ["beruang", 320, 140, "#8fd4f7"], ["piano", 80, 272], ["buku", 200, 272], ["mobil", 330, 272, "#8ed46b"], ["hp", 50, 398], ["bantal", 150, 398, "#ffd257"], ["bola", 262, 398], ["bebek", 360, 398]]);
  rak("raksnack", "rakmakan", [["burger", 56, 116], ["pizza", 160, 116], ["donat", 262, 116, "#ff9fcb"], ["kue", 358, 116], ["nasigoreng", 66, 228], ["miegoreng", 180, 228], ["ayamgoreng", 294, 228], ["susu", 380, 228], ["sup", 66, 340], ["roti", 176, 340], ["jus", 270, 340, "#ffb347"], ["jus", 350, 340, "#ff8fae"]]);
  rak("rakmain", "rakhewan", [["kucing", 84, 140], ["kelinci", 210, 140], ["anjing", 336, 140], ["kucing", 84, 272, "#fff"], ["bola", 210, 272], ["ikan", 330, 272], ["bantal", 90, 398, "#ff9fcb"], ["wortel", 210, 398], ["susu", 320, 398]]);
  PERABOT.airmancur = { w: 280, h: 230, tap: "cipak", g: () => "" };
  PB.airmancur = () => Balok.di(140, 230, 0, 1.5, () => PB.air_mancur());
  PERABOT.konteres = { w: 460, h: 190, tap: "kerja", alas: [[330, 450, 20]], g: () => "" };
  PB.konteres = () => {
    k(0, 60, 460, 130, 110, "#ff9fcb", 0, { r: 10 });
    for (let i = 0; i < 9; i++) k(8 + i * 50, 74, 44, 104, 8, i % 2 ? "#ffc4de" : "#fff3f8", 56, { r: 5 });
    k(-8, 46, 476, 20, 128, "#ffffff", 0, { r: 7 });
    ["#ff8fbf", "#fff0b8", "#6fdcc4", "#8a5432", "#a57cf0"].forEach((c, i) => {
      k(14 + i * 62, 26, 56, 24, 84, "#e9f4ff", 0, { r: 5 });
      k(19 + i * 62, 18, 46, 14, 70, c, 0, { r: 6 });
    });
    k(350, 2, 74, 46, 50, "#7fe0d0", 0, { r: 8 });
    k(362, 10, 50, 20, 6, "#3a4a6a", 26, { r: 3 });
    muka(230, 128, 61, 2.4);
  };
  TEMPAT.mall = {
    warna: "#a57cf0",
    bayar: 1,
    ruang: [{ n: "atrium", w: 1500, tema: 4, motif: "bintang", ubin: 1 }, { n: "baju", w: 1500, tema: 0, motif: "hati" }, { n: "mainan", w: 1500, tema: 1, motif: "bintang" }, { n: "hewan", w: 1400, tema: 2, motif: "bunga" }, { n: "makan", w: 1900, tema: 5, motif: "titik", ubin: 1 }],
    perabot: [
      ["w1", "airmancur", 760, 790],
      ["w2", "sofa", 380, 710],
      ["w3", "sofa", 1150, 710],
      ["w4", "bendera", 380, 190],
      ["w5", "bendera", 1130, 190],
      ["w10", "gantungan", 1800, 700],
      ["w11", "gantungan2", 2300, 700],
      ["w12", "cermin", 2700, 430],
      ["w13", "karpet", 2160, 850],
      ["w14", "kursisalon", 2720, 730],
      ["w20", "rakmain", 3300, 705],
      ["w21", "rakmain2", 3790, 705],
      ["w22", "bendera", 4210, 190],
      ["w23", "karpet", 3600, 850],
      ["w24", "nakas", 4240, 700],
      ["w30", "rakhewan", 4830, 705],
      ["w31", "akuarium", 5240, 710],
      ["w32", "jendela", 5570, 330],
      ["w33", "karpet", 5050, 850],
      ["w34", "sofa", 5600, 720],
      ["w40", "rakmakan", 6220, 705],
      ["w41", "raksnack", 6690, 705],
      ["w42", "kursi", 7050, 740, { c: "#ff9f5a" }],
      ["w43", "kursi", 7390, 740, { c: "#46c7b0" }],
      ["w44", "mejamakan", 7220, 790],
      ["w45", "tongsampah", 7600, 720],
      ["w46", "bendera", 7240, 190]
    ],
    benda: [["tanaman", 80, 730], ["tanaman", 1410, 730], ["balon", 560, 720, "#ff6f7d"], ["balon", 960, 720, "#58b4f2"], ["kelinci", 5050, 840]]
  };
  TEMPAT.eskrim = {
    warna: "#ff9fcb",
    ruang: [{ n: "eskrim", w: 1900, tema: 0, motif: "titik", ubin: 1 }],
    perabot: [["e1", "konteres", 760, 770], ["e2", "jendela", 380, 330], ["e3", "bendera", 900, 170], ["e4", "jendela", 1420, 330], ["e5", "kursi", 1330, 740, { c: "#ff9fcb" }], ["e6", "kursi", 1670, 740, { c: "#46c7b0" }], ["e7", "mejamakan", 1500, 790], ["e8", "kulkas", 170, 710]],
    benda: [["tanaman", 1830, 730], ["balon", 1200, 720, "#ff9fcb"]]
  };
})();
const HARGA = { makan: 5, mainan: 15, baju: 20, topi: 15, kaca: 15, rumah: 12, hewan: 40, alat: 8 }, HARGA_KHUSUS = { permen: 2, lolipop: 3, balon: 5, kueultah: 25, piano: 30, kamera: 25, hp: 25, robot: 20, burger: 8, pizza: 8, nasigoreng: 10, miegoreng: 10, ayamgoreng: 10 };
const hargaBenda = (b) => HARGA_KHUSUS[b.j] || HARGA[BENDA[b.j].k] || 5;
