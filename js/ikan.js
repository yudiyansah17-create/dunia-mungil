const TANGKAPAN = [
  { j: "ikan", nama: "Ikan Biru", nilai: 6, banyak: 28 },
  { j: "ikanmas", nama: "Ikan Mas", nilai: 9, banyak: 24 },
  { j: "ikanbuntal", nama: "Ikan Buntal", nilai: 14, banyak: 16 },
  { j: "kepiting", nama: "Kepiting", nilai: 16, banyak: 13 },
  { j: "gurita", nama: "Gurita", nilai: 22, banyak: 9 },
  { j: "ikanpelangi", nama: "Ikan Pelangi", nilai: 45, banyak: 4 },
  { j: "sepatubot", nama: "Sepatu Bot", nilai: 3, banyak: 6 }
];
{
  const { k } = Balok, mata = (x, y, z = 13) => {
    k(x, y, 13, 14, 3, "#ffffff", z, { r: 3 });
    k(x + 1, y + 3, 7, 9, 3, "#3b2a45", z + 2, { r: 2 });
  }, M = MODEL.M, b = (w, h, x) => ({ w, h, k: "makan", g: () => "", ...x });
  const badan = (c, s, t) => {
    k(8, 12, 60, 38, 26, c, 0, { r: 10 });
    k(2, 20, 16, 22, 20, terang(c, 0.25), 0, { r: 6 });
    k(66, 22, 14, 16, 14, s, 0, { r: 3 });
    k(78, 8, 18, 22, 12, s, 0, { r: 4 });
    k(78, 32, 18, 22, 12, s, 0, { r: 4 });
    k(32, 4, 24, 12, 10, s, 0, { r: 4 });
    t.forEach(([x, w]) => k(x, 14, 9, 34, 3, w, 13, { r: 2 }));
    mata(16, 20);
  };
  M.ikanmas = () => badan("#ff9a3d", "#ff7a2e", [[42, "#ffffff"], [56, "#ffcf3d"]]);
  M.ikanpelangi = () => {
    badan("#ff7fae", "#a57cf0", [[34, "#ffcf3d"], [43, "#6fd68a"], [52, "#58b4f2"], [61, "#a57cf0"]]);
    [[4, 2], [90, 0], [60, -4]].forEach(([x, y]) => k(x, y, 7, 7, 7, "#fff3b0", 14, { r: 3, e: 0.5 }));
  };
  M.ikanbuntal = () => {
    k(10, 6, 64, 56, 46, "#ffd766", 0, { r: 20 });
    k(18, 36, 48, 24, 48, "#fff6dc", 0, { r: 11 });
    [[2, 24], [22, -2], [44, -4], [62, 4], [20, 58], [50, 58]].forEach(([x, y]) => k(x, y, 11, 11, 11, "#f2a93b", 0, { r: 4 }));
    k(74, 24, 18, 22, 10, "#f2a93b", 0, { r: 5 });
    mata(20, 20, 23);
    mata(46, 20, 23);
    k(34, 40, 13, 9, 4, "#e0705c", 25, { r: 4 });
  };
  M.kepiting = () => {
    k(20, 20, 62, 36, 40, "#ff6a55", 0, { r: 13 });
    k(26, 40, 50, 14, 42, "#ff9c86", 0, { r: 6 });
    [30, 58].forEach((x) => {
      k(x + 3, 4, 7, 20, 7, "#ff6a55", 6, { r: 2 });
      mata(x, -4, 12);
    });
    [[-4, 1], [80, -1]].forEach(([x, s]) => {
      k(x, 12, 26, 24, 20, "#ff4f3d", 8, { r: 8 });
      k(x + (s > 0 ? 0 : 14), 2, 12, 14, 16, "#ff4f3d", 8, { r: 5 });
    });
    [22, 36, 58, 72].forEach((x) => k(x, 52, 8, 14, 8, "#d94838", 6, { r: 3 }));
  };
  M.gurita = () => {
    k(16, 0, 62, 54, 50, "#b58cf5", 0, { r: 21 });
    [4, 20, 38, 56, 72].forEach((x, i) => {
      k(x, 46, 18, 28, 20, i % 2 ? "#a274ea" : "#b58cf5", 6, { r: 8 });
      k(x + (i < 2 ? -6 : i > 2 ? 6 : 0), 66, 18, 12, 24, "#a274ea", 8, { r: 5 });
    });
    mata(28, 22, 25);
    mata(54, 22, 25);
    k(40, 38, 13, 6, 3, "#6a3fb0", 26, { r: 3 });
    [[20, 34], [66, 34]].forEach(([x, y]) => k(x, y, 9, 6, 3, "#ff9fc4", 25, { r: 2 }));
  };
  M.sepatubot = () => {
    k(14, 0, 36, 52, 34, "#6fd6a4", 0, { r: 7 });
    k(14, 36, 66, 26, 36, "#6fd6a4", 0, { r: 10 });
    k(10, -4, 44, 14, 40, "#ffffff", 0, { r: 5 });
    k(12, 58, 70, 9, 40, "#4a4763", 0, { r: 4 });
    k(56, 42, 10, 10, 4, "#ffffff", 18, { r: 3 });
  };
  Object.assign(BENDA, { ikanmas: b(100, 60, { masak: "ikangoreng" }), ikanpelangi: b(100, 60, { masak: "ikangoreng" }), ikanbuntal: b(94, 68), kepiting: b(104, 68), gurita: b(94, 80), sepatubot: { w: 90, h: 68, k: "mainan", bunyi: "puk", g: () => "" } });
  TANGKAPAN.forEach((q) => {
    if (q.j !== "ikan") HARGA_KHUSUS[q.j] = q.nilai;
  });
}
