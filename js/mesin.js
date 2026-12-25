const $ = (q) => document.querySelector(q);
const KUNCI = "dunia-mungil-1", KUNCI_LAMA = "dunia-mungil-1";
const elD = $("#dunia"), elG = $("#geser"), elS = $("#skala");
let S, kini = null, kam = 0, laju = 0, skala = 1, lebar = 0, idTerakhir = 0;
const jari = /* @__PURE__ */ new Map();
let perabot = [], elB = /* @__PURE__ */ new Map(), elO = /* @__PURE__ */ new Map();
const idBaru = () => "x" + Date.now().toString(36) + (idTerakhir++).toString(36);
document.addEventListener("error", (e) => {
  var _a;
  const t = e.target, k = t.tagName === "IMG" ? "src" : "href", u = t.getAttribute && t.getAttribute(k), c = +(((_a = t.dataset) == null ? void 0 : _a.coba) || 0);
  if (!u || !u.startsWith("aset/") || c > 6) return;
  t.dataset.coba = c + 1;
  setTimeout(() => t.setAttribute(k, u.split("&")[0] + "&c=" + (c + 1)), 500 * 2 ** c);
}, true);
function svgBenda(j, p) {
  const b = BENDA[j];
  return `<svg class="g" width="${b.w}" height="${b.h}" viewBox="0 0 ${b.w} ${b.h}">${b.g(p)}</svg>`;
}
const svgOrang = (o, pose, kotak = "0 0 240 400", a = "") => `<svg class="g" viewBox="${kotak}" ${a}>${gambarOrang(o, pose)}</svg>`;
const svgMuka = (o) => `<svg viewBox="-14 -58 268 268">${gambarOrang({ ...o, pg: [] }, "berdiri", { bayangan: false })}</svg>`;
function dunaAwal() {
  const o = (x) => ({ id: idBaru(), nama: "", tempat: null, x: 0, y: 800, pose: "berdiri", pg: [null, null], bibir: "", riasan: "tanpa", mata: "bulat", wm: "#3b2a33", mulut: "senyum", topi: "tanpa", wt: "#ff6f7d", kaca: "tanpa", wk: "#ff6f9f", ...x });
  return lengkapiWarga({
    v: 1,
    suara: true,
    musik: true,
    malam: false,
    tema: {},
    tas: [],
    benda: {},
    st: {},
    orang: [
      o({ u: 1, tempat: "rumah", x: 5330, y: 850, kulit: 1, rambut: "hijab", wr: "#a57cf0", mata: "lentik", bibir: "#d9506f", atas: "batik", wa: "#ffd257", wx: "#ffffff", bawah: "sarung", wb: "#a57cf0", sepatu: "flat", ws: "#ffffff" }),
      o({ u: 2, tempat: "rumah", x: 3560, y: 850, kulit: 2, rambut: "pendek", wr: "#2e2430", atas: "kemeja", wa: "#58b4f2", wx: "#ffffff", bawah: "panjang", wb: "#4a4763", sepatu: "sneaker", ws: "#ff9f5a" }),
      o({ u: 0, tempat: "taman", x: 900, y: 860, kulit: 2, rambut: "jabrik", wr: "#2e2430", mulut: "melet", atas: "bola", wa: "#ff6f7d", wx: "#ffffff", bawah: "pendek", wb: "#5a78e8", sepatu: "sneaker", ws: "#8ed46b" }),
      o({ u: 1, tempat: "salon", x: 1200, y: 860, kulit: 0, rambut: "cepoldua", wr: "#ff7fb0", mata: "besar", wm: "#8d62d6", atas: "overall", wa: "#46c7b0", wx: "#ffffff", bawah: "jeans", wb: "#46c7b0", sepatu: "boots", ws: "#ffd257" }),
      o({ u: 2, tempat: "toko", x: 2290, y: 850, kulit: 4, rambut: "kribo", wr: "#2e2430", mulut: "ketawa", atas: "garis", wa: "#ffffff", wx: "#46c7b0", bawah: "jeans", wb: "#5a78e8", sepatu: "sneaker", ws: "#ff6f7d" })
    ]
  });
}
const SLOT = [KUNCI, KUNCI + "-b", KUNCI + "-c"], KUNCI_SLOT = "bloka-slot";
let slot = 0;
function bacaSlot(i) {
  try {
    const s = JSON.parse(localStorage.getItem(SLOT[i]) || (i ? "null" : localStorage.getItem(KUNCI_LAMA)));
    if (!s || s.v !== 1 || !s.orang) return null;
    s.orang = s.orang.filter((o) => !o.tamu);
    return lengkapiWarga(s);
  } catch (e) {
    return null;
  }
}
function muat() {
  try {
    slot = +localStorage.getItem(KUNCI_SLOT) || 0;
  } catch (e) {
  }
  if (!SLOT[slot]) slot = 0;
  S = bacaSlot(slot) || dunaAwal();
}
let tundaSimpan;
function simpan() {
  clearTimeout(tundaSimpan);
  tundaSimpan = setTimeout(simpanKini, 500);
}
function simpanKini() {
  try {
    localStorage.setItem(SLOT[slot], JSON.stringify(S));
    localStorage.setItem(KUNCI_SLOT, slot);
  } catch (e) {
  }
}
window.addEventListener("pagehide", simpanKini);
const daftar = () => S.benda[kini];
const diSini = () => S.orang.filter((o) => o.tempat === kini);
function bendaAwal(t) {
  const b = TEMPAT[t].benda.map(([j, x, y, p]) => ({ id: idBaru(), j, x, y, p }));
  TEMPAT[t].perabot.forEach(([id, j, x, y]) => {
    const f = PERABOT[j];
    (f.isi || []).forEach(([n, ix, iy, p]) => b.push({ id: idBaru(), j: n, p, x: x - f.w / 2 + ix, y: y - f.h + iy, d: id }));
  });
  return b;
}
function masuk(t) {
  Kota.tutup();
  kini = t;
  S.kini = t;
  elS.innerHTML = "";
  elB.clear();
  elO.clear();
  jari.clear();
  const baru = !S.benda[t];
  if (baru) S.benda[t] = bendaAwal(t);
  const T0 = TEMPAT[t];
  lebar = 0;
  T0.ruang.forEach((r, i) => {
    const d = buat("ruang");
    d.style.left = lebar + "px";
    d.dataset.r = i;
    r.x = lebar;
    r.el = d;
    lebar += r.w;
    gambarRuang(r);
    elS.append(d);
    if (i) {
      const s = buat("sekat");
      s.style.left = r.x - 20 + "px";
      elS.append(s);
    }
  });
  perabot = T0.perabot.map(([id, j, x, y2, st]) => {
    const m = PERABOT[j], f = { id, j, m, x, y: y2, kiri: x - m.w / 2, atas: y2 - m.h, st: Object.assign({}, st, S.st[id]) };
    if (m.pintu) f.st.buka = !!(S.st[id] && S.st[id].buka);
    f.z = m.dinding ? 2 : m.lantai ? 4 : f.st.diatas ? 7102 : y2 * 10;
    f.el = buat("perabot");
    f.el.dataset.f = id;
    f.el.style.cssText = `left:${f.kiri}px;top:${f.atas}px;width:${m.w}px;height:${m.h}px;z-index:${f.z}`;
    elS.append(f.el);
    if (m.depan) {
      f.dpn = buat("perabot depan");
      f.dpn.dataset.f = id;
      f.dpn.style.cssText = f.el.style.cssText + `;z-index:${f.z + 6}`;
      elS.append(f.dpn);
    }
    if (m.cahaya) {
      f.chy = buat("cahaya");
      f.chy.style.left = f.kiri + m.cahaya[0] + "px";
      f.chy.style.top = f.atas + m.cahaya[1] + "px";
      elS.append(f.chy);
    }
    return f;
  });
  const g = buat("malamnya");
  g.style.width = lebar + "px";
  elS.append(g);
  daftar().forEach((b) => pasangBenda(b));
  if (baru) daftar().forEach((b) => {
    if (!b.d) jatuhkan(b, true);
  });
  diSini().forEach((o) => pasangOrang(o));
  perabot.forEach(gambarPerabot);
  ukur();
  const y = diSini().find((o) => o.utama) || diSini()[0];
  kam = y ? y.x - innerWidth / skala / 2 : 0;
  geser(0);
  UI.ruang();
  Kerja.pindahTempat();
  simpan();
}
function buat(k, isi = "") {
  const d = document.createElement("div");
  d.className = k;
  d.innerHTML = isi;
  return d;
}
function gambarRuang(r) {
  var _a;
  const tema = (_a = S.tema[r.n]) != null ? _a : r.tema;
  r.el.style.width = r.w + "px";
  r.el.innerHTML = `<svg width="${r.w}" height="900" viewBox="0 0 ${r.w} 900">` + (r.luar ? latarTaman(r.w) : latarRuang(r.w, tema, r.motif, r.ubin)) + "</svg>";
}
function gambarPerabot(f) {
  const m = f.m, sv = (i) => `<svg class="g" width="${m.w}" height="${m.h}" viewBox="0 0 ${m.w} ${m.h}">${i}</svg>`;
  f.el.innerHTML = sv(m.g(f.st));
  if (f.dpn) f.dpn.innerHTML = sv(m.depan(f.st));
  if (f.chy) f.chy.classList.toggle("on", !!f.st.nyala);
  if (m.pintu) daftar().forEach((b) => {
    if (b.d === f.id && elB.get(b.id)) elB.get(b.id).style.display = f.st.buka ? "" : "none";
  });
}
function ingat(f, k) {
  S.st[f.id] = { ...S.st[f.id], [k]: f.st[k] };
  simpan();
}
function zBenda(b) {
  if (BENDA[b.j].terbang) return 9e3;
  const f = b.d && perabot.find((q) => q.id === b.d);
  return (f ? f.m.dinding ? 3 : f.z + 3 : Math.round(b.y * 10) + 5) + (b.t || 0);
}
function pasangBenda(b) {
  const m = BENDA[b.j];
  if (!m) return;
  const el = buat("benda " + (m.terbang ? "apung " : "") + m.k);
  el.dataset.b = b.id;
  el.style.width = m.w + "px";
  el.style.height = m.h + "px";
  const l = Math.max(0, (76 - m.w) / 2), v = Math.max(0, (70 - m.h) / 2);
  el.innerHTML = `<i class="kena" style="top:${-v}px;bottom:${-v}px;left:${-l}px;right:${-l}px"></i><div class="isi">${svgBenda(b.j, b.p)}</div>`;
  elB.set(b.id, el);
  elS.append(el);
  letakBenda(b);
  return el;
}
function letakBenda(b) {
  const e = elB.get(b.id), m = BENDA[b.j];
  if (!e) return;
  e.style.transform = `translate(${b.x - m.w / 2}px,${b.y - m.h}px)`;
  e.style.zIndex = zBenda(b);
}
function hapusBenda(b) {
  const a = daftar(), i = a.indexOf(b);
  if (i >= 0) a.splice(i, 1);
  const e = elB.get(b.id);
  if (e) e.remove();
  elB.delete(b.id);
}
function tambahBenda(j, x, y, p, d) {
  const b = { id: idBaru(), j, x, y, p };
  if (d) b.d = d;
  daftar().push(b);
  pasangBenda(b);
  if (daftar().length > 170) {
    const t = daftar().find((q) => !q.d && BENDA[q.j].k === "makan" && q !== b);
    if (t) hapusBenda(t);
  }
  return b;
}
function pasangOrang(o) {
  const el = buat("orang");
  el.dataset.o = o.id;
  elO.set(o.id, el);
  elS.append(el);
  gambarO(o);
  letakOrang(o);
  return el;
}
function gambarO(o) {
  const el = elO.get(o.id);
  if (!el) return;
  el.innerHTML = `<div class="isi">${svgOrang(o, o.pose)}</div>`;
  el.classList.toggle("tidur", o.pose !== "angkat" && !!o.tidur);
  const s = SKALA[o.u];
  (o.pg || []).forEach((b, i) => {
    if (!b) return;
    const m = BENDA[b.j], t = tangan(o, i), e = buat("benda dipegang"), k = Math.min(1.05, 110 / Math.max(m.h, m.w)) / s;
    e.dataset.b = b.id;
    e.dataset.tangan = i;
    e.style.cssText = `width:${m.w}px;height:${m.h}px;transform:translate(${t[0] - m.w / 2}px,${t[1] - m.h * (m.terbang ? 0.97 : 0.62)}px) scale(${k});transform-origin:50% ${m.terbang ? 97 : 62}%`;
    e.innerHTML = `<i class="kena" style="top:-8px;right:-8px;bottom:-8px;left:-8px"></i><div class="isi">${svgBenda(b.j, b.p)}</div>`;
    el.firstChild.append(e);
  });
}
function letakOrang(o, sudut = 0) {
  const el = elO.get(o.id);
  if (!el) return;
  const s = SKALA[o.u], rebah = o.tidur && o.pose !== "angkat";
  el.style.transform = rebah ? `translate(${o.x - 120}px,${o.y - 200}px) rotate(-90deg) scale(${s})` : `translate(${o.x - 120}px,${o.y - 390}px) rotate(${sudut}deg) scale(${s})`;
  el.style.transformOrigin = rebah ? "120px 200px" : "120px 390px";
  const f = o.kursi && perabot.find((q) => q.id === o.kursi);
  el.style.zIndex = o.pose === "angkat" ? 99e3 : f ? f.z + 4 : Math.round(o.y * 10) + 5;
}
const lokal = (o, x, y) => [(x - o.x) / SKALA[o.u] + 120, (y - o.y) / SKALA[o.u] + 390];
const dunia = (o, x, y) => [(x - 120) * SKALA[o.u] + o.x, (y - 390) * SKALA[o.u] + o.y];
function ukur() {
  skala = innerHeight / TINGGI;
  geser(0);
}
function geser(d) {
  kam = Math.max(0, Math.min(lebar - innerWidth / skala, kam + d));
  elG.style.transform = `translate3d(${-kam * skala}px,0,0)`;
  elS.style.transform = `scale(${skala})`;
}
const TIGAon = (e) => window.TIGA && TIGA.on && !(e && e._tiga);
const kedunia = (e) => TIGAon(e) ? TIGA.titik(e) : [e.clientX / skala + kam, e.clientY / skala];
function percik(x, y, jenis = "hati", n = 5) {
  const G = { hati: () => HATI(20, 20, 1.5, pilih(["#ff6f93", "#ff9fcb"])), bintang: () => BINTANG(20, 20, 1.2, pilih(["#ffd257", "#ffb13d"])), nada: () => L("M14,28 L14,10 L28,6 L28,24", pilih(WARNA), 4) + C(10, 28, 5, "#a57cf0") + C(24, 24, 5, "#a57cf0"), air: () => P("M20,6 C28,18 30,22 30,26 A10,10 0 0 1 10,26 C10,22 12,18 20,6Z", "#7fd0ff"), busa: () => C(20, 20, 13, "#e3f5ff") + C(16, 16, 5, "#fff"), pita: () => R(12, 14, 16, 9, 3, pilih(WARNA)), zz: () => `<text x="8" y="30" font-size="30" font-weight="900" fill="#8f7bd6" font-family="Verdana,sans-serif">z</text>`, asap: () => C(20, 20, 13, "#ffffff", 'opacity=".8"'), koin: () => C(20, 20, 13, "#ffd257") + C(20, 20, 8, "#f2b23a"), kupu: () => P("M20,20 C4,2 0,20 12,24 C4,32 14,38 20,24 C26,38 36,32 28,24 C40,20 36,2 20,20Z", pilih(WARNA)) }[jenis];
  const w3 = TIGAon();
  if (w3) [x, y] = TIGA.tempat(x, y);
  for (let i = 0; i < n; i++) {
    const e = buat("percik", `<svg width="40" height="40">${G()}</svg>`);
    e.style.left = x - 20 + "px";
    e.style.top = y - 20 + "px";
    (w3 ? $("#lapis3") : elS).append(e);
    const a = Math.random() * 6.28, r = 40 + Math.random() * 80;
    const dx = Math.cos(a) * r, dy = jenis === "air" ? 60 + r : -Math.abs(Math.sin(a) * r) - 50;
    e.animate([{ transform: "scale(.3)", opacity: 1 }, { transform: `translate(${dx * 0.7}px,${dy * 0.8}px) scale(1.2)`, opacity: 1, offset: 0.6 }, { transform: `translate(${dx}px,${dy}px) scale(.6)`, opacity: 0 }], { duration: 900 + Math.random() * 500, easing: "ease-out" }).onfinish = () => e.remove();
  }
}
let goyangKe = null;
const goyang = (el, k) => goyangKe ? goyangKe(el, k) : goyangIsi(el, k);
const goyangIsi = (el, k) => {
  const i = el && el.querySelector(".isi");
  if (!i) return;
  i.classList.remove("lompat", "joget", "gulir", "angin");
  void i.offsetWidth;
  i.classList.add(k);
};
function animasi(ms, tiap, selesai) {
  const t0 = performance.now(), di = kini;
  (function f(t) {
    if (kini !== di) return;
    const k = Math.min(1, Math.max(0, (t - t0) / ms));
    tiap(k);
    if (k < 1) requestAnimationFrame(f);
    else if (selesai) selesai();
  })(t0);
}
function permukaan(kec) {
  const a = [];
  perabot.forEach((f) => {
    if (f.m.alas && !(f.m.pintu && !f.st.buka)) f.m.alas.forEach((q) => a.push({ x1: f.kiri + q[0], x2: f.kiri + q[1], y: f.atas + q[2], f }));
  });
  daftar().forEach((b) => {
    if (b !== kec && BENDA[b.j].tumpuk && !b.angkat) a.push({ x1: b.x - 34, x2: b.x + 34, y: b.y - BENDA[b.j].h + 1, b });
  });
  return a;
}
function lantaiDi(x, y, tinggi = 60) {
  y = Math.max(LANTAI + 40, Math.min(888, y));
  perabot.forEach((f) => {
    if (!f.m.dinding && !f.m.lantai && !f.st.diatas && x > f.kiri - 10 && x < f.kiri + f.m.w + 10 && f.y > y - 4 && f.atas < y) y = Math.min(888, f.y + 12);
  });
  return y;
}
function jatuhkan(b, diam) {
  const m = BENDA[b.j];
  b.x = Math.max(30, Math.min(lebar - 30, b.x));
  delete b.d;
  delete b.t;
  delete b.atas;
  b.angkat = 0;
  delete b.angkat;
  const el = elB.get(b.id);
  if (m.terbang) {
    b.y = Math.max(170, Math.min(860, b.y));
    letakBenda(b);
    return simpan();
  }
  let ke = null;
  permukaan(b).forEach((p) => {
    if (b.x > p.x1 && b.x < p.x2 && p.y >= b.y - 34 && (!ke || p.y < ke.y)) ke = p;
  });
  const dari = b.y, y = ke ? ke.y : lantaiDi(b.x, b.y);
  b.y = y;
  if (ke && ke.f) b.d = ke.f.id;
  if (ke && ke.b) {
    b.atas = ke.b.id;
    b.t = (ke.b.t || 0) + 1;
    if (ke.b.d) b.d = ke.b.d;
  }
  const j = y - dari;
  if (el && j > 4 && !diam) {
    el.style.zIndex = zBenda(b);
    animasi(Math.min(520, 160 + j * 0.8), (k) => {
      const q = k < 0.7 ? (k / 0.7) ** 2 : 1 - Math.sin((k - 0.7) / 0.3 * Math.PI) * 0.08;
      if (!b.angkat) el.style.transform = `translate(${b.x - m.w / 2}px,${dari + j * q - m.h}px)`;
    }, () => {
      if (!b.angkat) letakBenda(b);
      Suara.main(m.lompat ? "boing" : "taruh");
    });
  } else {
    letakBenda(b);
    if (!diam) Suara.main("taruh");
  }
  simpan();
}
function taruhOrang(o) {
  const s = SKALA[o.u], px = o.x, py = o.y - 94 * s;
  o.kursi = null;
  o.tidur = false;
  let dekat = null, jd = 150;
  for (const f of perabot) {
    if (window.TIGA && TIGA.jauh && TIGA.jauh(o, f)) continue;
    if (f.m.luncur && px < f.kiri + 230 && px > f.kiri - 60 && o.y < f.y + 30) return luncur(o, f);
    if (f.m.tidur && px > f.kiri + 30 && px < f.kiri + 470 && o.y > f.atas - 20 && o.y < f.y - 10 && !diSini().some((q) => q !== o && q.kursi === f.id)) {
      o.pose = "berdiri";
      o.tidur = true;
      o.kursi = f.id;
      o.x = f.kiri + 30 + 200 * s;
      o.y = f.atas + f.m.tidur[1];
      f.st.tidur = 1;
      gambarPerabot(f);
      Suara.main("ngorok");
      return selesaiTaruh(o);
    }
    (f.m.duduk || f.m.ayun || []).forEach((k, i) => {
      if (diSini().some((q) => q !== o && q.kursi === f.id && q.dk === i)) return;
      const j = Math.hypot(f.kiri + k[0] - px, (f.atas + k[1] - py) * 0.8);
      if (j < jd) {
        jd = j;
        dekat = [f, k, i];
      }
    });
  }
  if (dekat) {
    const [f, k, i] = dekat;
    o.pose = "duduk";
    o.kursi = f.id;
    o.dk = i;
    o.x = f.kiri + k[0];
    o.y = f.atas + k[1] + 94 * s;
    Suara.main(f.m.ayun ? "wii" : "puk");
    if (f.j === "bak" && f.st.penuh) {
      Suara.main("busa");
      percik(o.x, o.y - 160, "busa", 6);
    }
    return selesaiTaruh(o);
  }
  o.pose = "berdiri";
  const dari = o.y, y = lantaiDi(o.x, o.y);
  o.y = y;
  selesaiTaruh(o, true);
  const el = elO.get(o.id);
  if (y - dari > 5) animasi(Math.min(420, 140 + (y - dari) * 0.7), (k) => {
    if (o.pose === "berdiri" && !o.angkat) {
      o.y = dari + (y - dari) * k * k;
      letakOrang(o);
      el.style.zIndex = Math.round(y * 10) + 5;
    }
  }, () => {
    if (!o.angkat) {
      o.y = y;
      letakOrang(o);
      goyang(el, "lompat");
      Suara.main("taruh");
      simpan();
    }
  });
  else Suara.main("taruh");
}
function selesaiTaruh(o) {
  gambarO(o);
  letakOrang(o);
  simpan();
}
function luncur(o, f) {
  const s = SKALA[o.u], t = f.m.luncur;
  o.pose = "duduk";
  gambarO(o);
  Suara.main("wii");
  const di = kini;
  animasi(1500, (k) => {
    if (o.angkat) return;
    const q = k < 0.2 ? k * 1.2 : 0.24 + (k - 0.2) * 0.95, u = Math.min(t.length - 1.001, q * (t.length - 1)), i = Math.floor(u), p = titik(t[i], t[i + 1], u - i);
    o.x = f.kiri + p[0];
    o.y = f.atas + p[1] + 94 * s;
    letakOrang(o, k > 0.25 && k < 0.75 ? 14 : 0);
    elO.get(o.id).style.zIndex = f.z + 4;
  }, () => {
    if (o.angkat || kini !== di) return;
    o.pose = "berdiri";
    o.x = f.kiri + 580;
    o.y = Math.min(885, f.y + 40);
    selesaiTaruh(o);
    reaksi(o, "tawa");
  });
}
function bangun(o) {
  const f = perabot.find((q) => q.id === o.kursi);
  o.kursi = null;
  o.tidur = false;
  if (f && f.m.tidur) {
    f.st.tidur = 0;
    gambarPerabot(f);
  }
}
function reaksi(o, bunyi) {
  const el = elO.get(o.id);
  if (!el) return;
  if (o.tidur) {
    bangun(o);
    o.y += 60;
    o.pose = "berdiri";
    o.y = lantaiDi(o.x, o.y);
    selesaiTaruh(o);
    Suara.main("hai");
    return;
  }
  const m = pilih([["tawa", "hati"], ["hai", "bintang"], ["tawa", "nada"], ["senang", "hati"]]);
  Suara.main(bunyi || m[0]);
  goyang(el, pilih(["lompat", "joget"]));
  const [x, y] = dunia(o, 120, 30);
  percik(x, y, m[1], 4);
  if (o.pose === "berdiri" && !(o.pg[0] && o.pg[1])) {
    const e = el.querySelector(".isi>svg");
    if (e) e.innerHTML = gambarOrang(o, "lambai");
    setTimeout(() => {
      if (o.pose === "berdiri" && elO.get(o.id) === el) gambarO(o);
    }, 900);
  }
}
function ubahO(o, d) {
  Object.assign(o, d);
  gambarO(o);
  simpan();
}
function kepalaKena(x, y, jr = 95) {
  let k = null, m = jr;
  diSini().forEach((o) => {
    if (o.tidur) return;
    const [lx, ly] = lokal(o, x, y), j = Math.hypot(lx - 120, ly - 130);
    if (j < m) {
      m = j;
      k = o;
    }
  });
  return k;
}
function makan(b, x, y, el, siap) {
  const m = BENDA[b.j], e = elB.get(b.id), n = m.gigit || 3;
  let i = 0;
  const a = daftar(), q = a.indexOf(b);
  if (q >= 0) a.splice(q, 1);
  elB.delete(b.id);
  e.style.zIndex = 99500;
  e.style.pointerEvents = "none";
  const di = kini;
  (function gigit() {
    if (kini !== di) return;
    el.classList.add("nganga");
    e.style.transform = `translate(${x - m.w / 2}px,${y - m.h / 2 + 6}px) scale(${0.9 * (1 - i / n)})`;
    Suara.main(m.minum ? "teguk" : "kriuk");
    setTimeout(() => el.classList.remove("nganga"), 160);
    if (++i < n) setTimeout(gigit, 340);
    else setTimeout(() => {
      e.remove();
      siap();
    }, 260);
  })();
  simpan();
}
function lepasBenda(b, ev) {
  if (Koin.bayar(b)) return;
  const m = BENDA[b.j], cx = b.x, cy = b.y - m.h / 2;
  if (ev && UI.kenaTas(ev)) {
    if (S.tas.length < 24) {
      hapusBenda(b);
      S.tas.push({ id: b.id, j: b.j, p: b.p });
      Suara.main("tutup");
      UI.tas();
      return simpan();
    }
  }
  if (m.k === "makan") {
    const o = kepalaKena(cx, cy, 80);
    if (o) {
      const [x, y] = dunia(o, 120, 172), el = elO.get(o.id);
      return makan(b, x, y, el, () => {
        Suara.main("senang");
        goyang(el, "lompat");
        percik(x, y - 60, "hati", 4);
      });
    }
    const h = daftar().find((q) => q !== b && BENDA[q.j].k === "hewan" && Math.hypot(q.x - cx, q.y - BENDA[q.j].h * 0.6 - cy) < 70);
    if (h) {
      const el = elB.get(h.id);
      return makan(b, h.x, h.y - BENDA[h.j].h * 0.5, el, () => {
        Suara.main(BENDA[h.j].bunyi);
        goyang(el, "lompat");
        percik(h.x, h.y - 110, "hati", 4);
      });
    }
  }
  if (m.k === "topi" || m.k === "kaca") {
    const o = kepalaKena(cx, cy + 20, 120);
    if (o) {
      const [j, c] = b.p.split("|"), lama = m.k === "topi" ? [o.topi, o.wt] : [o.kaca, o.wk];
      hapusBenda(b);
      ubahO(o, m.k === "topi" ? { topi: j, wt: c } : { kaca: j, wk: c });
      pakai(o);
      if (lama[0] && lama[0] !== "tanpa") jatuhkan(tambahBenda(m.k, o.x + 90, o.y - 120, lama.join("|")));
      return;
    }
  }
  let dekat = null, jd = 62;
  for (const o of diSini()) {
    if (o.tidur) continue;
    const [lx, ly] = lokal(o, cx, cy);
    if (m.k === "baju" && Math.abs(lx - 120) < 80 && ly > 170 && ly < 340) {
      const [j, c, x] = b.p.split("|"), lama = [o.atas, o.wa, o.wx].join("|");
      hapusBenda(b);
      ubahO(o, { atas: j, wa: c, wx: x });
      pakai(o);
      jatuhkan(tambahBenda("baju", o.x + 100, o.y - 80, lama));
      return;
    }
    [0, 1].forEach((i) => {
      if (o.pg[i]) return;
      const t = i ? [195, 262] : [45, 262];
      const j = Math.min(Math.hypot(lx - t[0], ly - t[1]), Math.abs(lx - 120) < 90 && ly > 205 && ly < 330 ? 50 + Math.abs(lx - t[0]) / 20 : 999);
      if (j < jd) {
        jd = j;
        dekat = [o, i];
      }
    });
  }
  if (dekat) {
    const [o, i] = dekat;
    hapusBenda(b);
    const isi = [...o.pg];
    isi[i] = { id: b.id, j: b.j, p: b.p };
    ubahO(o, { pg: isi });
    Suara.main("ambil");
    return;
  }
  for (const f of perabot) {
    const lx = cx - f.kiri, ly = b.y - f.atas;
    if (lx < -10 || lx > f.m.w + 10 || ly < -90 || ly > f.m.h) continue;
    if (f.m.sampah) {
      hapusBenda(b);
      Suara.main("buang");
      percik(f.x, f.atas, "bintang", 3);
      return simpan();
    }
    if (f.m.blender && m.jus && !f.st.blender) {
      hapusBenda(b);
      f.st.isi = m.jus;
      f.st.blender = 1;
      gambarPerabot(f);
      Suara.main("blender");
      const di = kini;
      setTimeout(() => {
        if (kini !== di) return;
        f.st.isi = null;
        f.st.blender = 0;
        gambarPerabot(f);
        const g = tambahBenda("jus", f.x + 82, f.y - 10, m.jus);
        jatuhkan(g);
        Suara.main("hore");
        percik(g.x, g.y - 80, "bintang", 5);
      }, 1500);
      return simpan();
    }
    if (f.m.masak && m.masak && !f.st.masak && lx < 190 && ly < 60) {
      b.x = f.kiri + f.m.masak[0];
      b.y = f.atas + 16;
      b.d = f.id;
      letakBenda(b);
      f.st.masak = 1;
      f.st.n = 1;
      gambarPerabot(f);
      Suara.main("desis");
      percik(b.x, b.y - 40, "asap", 4);
      const di = kini;
      setTimeout(() => {
        if (kini === di) percik(f.kiri + 104, f.atas - 30, "asap", 4);
      }, 800);
      setTimeout(() => {
        if (kini !== di) return;
        f.st.masak = 0;
        f.st.n = -1;
        gambarPerabot(f);
        if (!daftar().includes(b) || b.angkat || b.d !== f.id) return;
        const { x, y } = b;
        hapusBenda(b);
        const g = tambahBenda(m.masak, x, y, void 0, f.id);
        goyang(elB.get(g.id), "lompat");
        Suara.main("hore");
        percik(x, y - 60, "bintang", 6);
        simpan();
      }, 1900);
      return simpan();
    }
    if (f.m.kasir && lx < 310 && ly < 90) {
      setTimeout(() => {
        Suara.main("bip");
        f.st.bip = 1;
        gambarPerabot(f);
        percik(f.kiri + 150, f.atas - 40, "koin", 3);
        setTimeout(() => {
          f.st.bip = 0;
          if (f.el.isConnected) gambarPerabot(f);
        }, 400);
      }, 250);
    }
    if (f.j === "akuarium" && m.k === "makan") {
      hapusBenda(b);
      Suara.main("busa");
      percik(f.x, f.atas + 40, "hati", 4);
      return simpan();
    }
  }
  jatuhkan(b);
}
function pakai(o) {
  Suara.main("sihir");
  goyang(elO.get(o.id), "joget");
  const [x, y] = dunia(o, 120, 120);
  percik(x, y, "bintang", 7);
}
const ALAT = {
  gunting: (o) => {
    const b = PENDEKKAN[o.rambut];
    if (!b) return;
    ubahO(o, { rambut: b });
    Suara.main("gunting");
    return "pita";
  },
  panjang: (o) => {
    const b = PANJANGKAN[o.rambut];
    if (!b) return;
    ubahO(o, { rambut: b });
    Suara.main("sihir");
    return "bintang";
  },
  cat: (o, b) => {
    ubahO(o, { wr: b.p });
    Suara.main("semprot");
    return "bintang";
  },
  sisir: () => {
    Suara.main("sihir");
    return "bintang";
  },
  busa: (o) => {
    if ((o.busa || 0) < 3) ubahO(o, { busa: (o.busa || 0) + 1 });
    Suara.main("busa");
    return "busa";
  },
  bilas: (o) => {
    if (o.busa) ubahO(o, { busa: o.busa - 1 });
    Suara.main("air");
    return "air";
  },
  angin: (o) => {
    goyang(elO.get(o.id), "angin");
    Suara.main("angin");
    return "asap";
  },
  bibir: (o, b) => {
    ubahO(o, { bibir: b.p || "#ff4f7d" });
    Suara.main("sihir");
    return "hati";
  },
  pipi: (o) => {
    ubahO(o, { riasan: "pipi" });
    Suara.main("sihir");
    return "hati";
  },
  gosok: (o) => {
    ubahO(o, { mulut: "ketawa" });
    Suara.main("busa");
    return "busa";
  }
};
const SEKALI = { gunting: 1, panjang: 1, cat: 1, bibir: 1, pipi: 1 };
function saatDiseret(J) {
  const b = J.o, m = BENDA[b.j], x = b.x, y = b.y - m.h / 2, o = kepalaKena(x, y, m.k === "makan" ? 130 : 105);
  if (m.k === "makan") {
    if (J.lihat && J.lihat !== o) {
      const e2 = elO.get(J.lihat.id);
      if (e2) e2.classList.remove("nganga");
    }
    if (o) elO.get(o.id).classList.add("nganga");
    J.lihat = o;
    return;
  }
  if (m.k !== "alat") return;
  if (!o) {
    J.kena = null;
    return;
  }
  const t = performance.now();
  if (SEKALI[m.aksi] ? J.kena === o.id : t - (J.t || 0) < 480) return;
  J.kena = o.id;
  J.t = t;
  const e = ALAT[m.aksi](o, b);
  if (e) {
    const [px, py] = dunia(o, 120, 80);
    percik(px, py, e, 5);
  }
  goyang(elB.get(b.id), "gulir");
}
function ketukBenda(b, diTangan) {
  const m = BENDA[b.j], el = diTangan || elB.get(b.id);
  if (m.kado && !diTangan) {
    const h = pilih(KADO);
    Suara.main("hore");
    percik(b.x, b.y - 60, "pita", 16);
    const { x, y } = b;
    hapusBenda(b);
    const n = tambahBenda(h[0], x, y - 60, h[1]);
    jatuhkan(n);
    return;
  }
  Suara.main(m.bunyi || "klik");
  goyang(el, m.k === "hewan" ? "lompat" : m.lompat ? "lompat" : "gulir");
  if (!diTangan) {
    if (m.k === "hewan") percik(b.x, b.y - m.h, "hati", 3);
    if (["gitar", "piano"].includes(b.j)) percik(b.x, b.y - m.h, "nada", 4);
  }
}
function ketukPerabot(f, x) {
  const m = f.m, st = f.st, di = kini, nanti = (ms, fn) => setTimeout(() => {
    if (kini === di) fn();
  }, ms);
  const gb = () => gambarPerabot(f);
  if (m.pintu) {
    st.buka = !st.buka;
    Suara.main(st.buka ? "buka" : "tutup");
    if (st.buka) isiUlang(f);
    gb();
    return ingat(f, "buka");
  }
  if (m.sumber) return isiUlang(f, true);
  switch (m.tap) {
    case "nyala":
      st.nyala = !st.nyala;
      Suara.main("lampu");
      gb();
      return ingat(f, "nyala");
    case "saluran":
      st.saluran = ((st.saluran || 0) + 1) % 4;
      Suara.main("klik");
      gb();
      return ingat(f, "saluran");
    case "air":
      if (f.j === "bak") {
        if (st.penuh) {
          st.penuh = st.air = 0;
          Suara.main("siram");
        } else {
          st.air = 1;
          Suara.main("air");
          nanti(900, () => {
            st.penuh = 1;
            st.air = 0;
            gb();
            Suara.main("busa");
            percik(f.x, f.atas + 90, "busa", 8);
          });
        }
      } else {
        st.air = !st.air;
        if (st.air) {
          Suara.main("air");
          nanti(3e3, () => {
            st.air = 0;
            gb();
          });
        }
      }
      return gb();
    case "kerja":
      return Kerja.mulai();
    case "siram":
      Suara.main("siram");
      return percik(f.x, f.atas + 160, "air", 4);
    case "putar":
      if (st.putar) return;
      st.putar = 1;
      Suara.main("blender");
      gb();
      return nanti(2600, () => {
        st.putar = 0;
        gb();
        Suara.main("senang");
      });
    case "nasi":
      Suara.main("senang");
      percik(f.x, f.atas, "asap", 3);
      return jatuhkan(tambahBenda("nasi", f.x + 110, f.y - 20));
    case "eskrim":
      Suara.main("senang");
      return jatuhkan(tambahBenda("eskrim", f.kiri + 40 + Math.random() * 220, f.atas + 160, pilih(["#ff9fcb", "#fff3d6", "#a9e8dc", "#8a5432", "#cdb4ff"])));
    case "apel":
      Suara.main("wus");
      return jatuhkan(tambahBenda("apel", f.kiri + 60 + Math.random() * 220, f.atas + 260));
    case "dorong":
      f.dorong = 1.6;
      return Suara.main("wus");
    case "cipak":
      Suara.main("kwek");
      return percik(x, f.y - 70, "busa", 5);
    case "ikan":
      Suara.main("busa");
      return percik(f.x, f.atas + 40, "busa", 6);
    case "kupu":
      Suara.main("sihir");
      return percik(f.x, f.atas + 20, "kupu", 5);
  }
  if (f.j === "jendela") UI.malam();
}
function isiUlang(f, bunyi) {
  let n = 0;
  (f.m.isi || []).forEach(([j, ix, iy, p]) => {
    const x = f.kiri + ix, y = f.atas + iy;
    if (!daftar().some((b) => b.d === f.id && Math.abs(b.x - x) < 34 && Math.abs(b.y - y) < 20)) {
      const b = tambahBenda(j, x, y, p, f.id);
      goyang(elB.get(b.id), "lompat");
      n++;
    }
  });
  if (bunyi && n) Suara.main("senang");
  if (n) simpan();
}
elD.addEventListener("pointerdown", (e) => {
  if (!kini || jari.size > 5) return;
  try {
    elD.setPointerCapture(e.pointerId);
  } catch (x) {
  }
  UI.tutupPanel();
  const t = e.target, q = (s) => t.closest(s), [wx, wy] = kedunia(e), J = { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, wx, wy };
  const eb = q("[data-b]"), eo = q("[data-o]"), ef = q("[data-f]");
  if (eb) {
    if (eb.dataset.tangan !== void 0) {
      J.pemilik = S.orang.find((o) => o.id === eo.dataset.o);
      J.i = +eb.dataset.tangan;
      J.o = J.pemilik.pg[J.i];
      J.el = eb;
    } else J.o = daftar().find((b) => b.id === eb.dataset.b);
    J.n = "benda";
  } else if (eo) {
    J.n = "orang";
    J.o = S.orang.find((o) => o.id === eo.dataset.o);
  } else if (ef) {
    J.n = "perabot";
    J.o = perabot.find((f) => f.id === ef.dataset.f);
  } else J.n = "pan";
  if (!J.o && J.n !== "pan") J.n = "pan";
  if (J.o && J.n !== "perabot" && [...jari.values()].some((k) => k.o === J.o)) return;
  laju = 0;
  jari.set(e.pointerId, J);
});
function mulaiSeret(J) {
  J.seret = true;
  if (J.n === "benda") {
    let b = J.o;
    if (J.pemilik) {
      const o = J.pemilik, isi = [...o.pg];
      isi[J.i] = null;
      ubahO(o, { pg: isi });
      const m = BENDA[b.j];
      b.x = J.wx;
      b.y = J.wy + m.h / 2;
      daftar().push(b);
      pasangBenda(b);
      J.pemilik = null;
    } else {
      const f = b.d && perabot.find((q) => q.id === b.d);
      Koin.diambil(b, f);
      if (f && f.m.sumber) {
        const s = (f.m.isi || []).find(([j, ix, iy]) => j === b.j && Math.abs(f.kiri + ix - b.x) < 34 && Math.abs(f.atas + iy - b.y) < 20);
        if (s) {
          const di = kini;
          setTimeout(() => {
            if (kini === di) isiUlang(f);
          }, 900);
        }
      }
    }
    b.angkat = 1;
    delete b.d;
    daftar().filter((q) => q.atas === b.id).forEach((q) => setTimeout(() => {
      if (!q.angkat) jatuhkan(q);
    }, 60));
    J.dx = b.x - J.wx;
    J.dy = b.y - J.wy;
    elB.get(b.id).classList.add("seret");
  } else if (J.n === "orang") {
    const o = J.o;
    if (o.kursi) {
      const r = o.tidur;
      bangun(o);
      if (r) o.y = J.wy + 120;
    }
    o.pose = "angkat";
    o.angkat = 1;
    gambarO(o);
    J.dx = o.x - J.wx;
    J.dy = o.y - J.wy;
    elO.get(o.id).classList.add("seret");
    if (Math.abs(J.dx) > 100) J.dx = 0;
  }
  Suara.main("ambil");
}
function pindah(J) {
  if (!J.seret || J.n === "pan") return;
  const wx = J.x / skala + kam, wy = J.y / skala, o = J.o;
  o.x = Math.max(20, Math.min(lebar - 20, wx + J.dx));
  o.y = Math.max(60, Math.min(930, wy + J.dy));
  if (J.n === "benda") {
    Koin.label(o, J.ev);
    letakBenda(o);
    elB.get(o.id).style.zIndex = 99500;
    saatDiseret(J);
  } else letakOrang(o, Math.max(-16, Math.min(16, (J.vx || 0) * 0.8)));
}
elD.addEventListener("pointermove", (e) => {
  const J = jari.get(e.pointerId);
  if (!J) return;
  const dx = e.clientX - J.x;
  J.vx = (J.vx || 0) * 0.6 + dx * 0.4;
  J.x = e.clientX;
  J.y = e.clientY;
  J.ev = e;
  if (!J.seret && Math.hypot(J.x - J.x0, J.y - J.y0) > 9) {
    if (J.n === "perabot") J.n = "pan";
    if (J.n === "pan") J.seret = true;
    else mulaiSeret(J);
  }
  if (!J.seret) return;
  if (J.n === "pan") {
    geser(-dx / skala);
    laju = -dx / skala;
  } else pindah(J);
});
function lepas(e) {
  var _a, _b;
  const J = jari.get(e.pointerId);
  if (!J) return;
  jari.delete(e.pointerId);
  if (!J.seret) {
    if (e.type === "pointercancel") return;
    if (J.n === "orang") {
      reaksi(J.o);
      UI.pensil(J.o);
    } else if (J.n === "benda") ketukBenda(J.o, J.el);
    else if (J.n === "perabot") ketukPerabot(J.o, J.wx);
    return;
  }
  if (J.n === "benda") {
    (_a = elB.get(J.o.id)) == null ? void 0 : _a.classList.remove("seret");
    delete J.o.angkat;
    if (J.lihat) (_b = elO.get(J.lihat.id)) == null ? void 0 : _b.classList.remove("nganga");
    lepasBenda(J.o, e);
  } else if (J.n === "orang") {
    const o = J.o;
    delete o.angkat;
    elO.get(o.id).classList.remove("seret");
    if (UI.kenaOrang(e)) {
      o.tempat = null;
      o.pose = "berdiri";
      elO.get(o.id).remove();
      elO.delete(o.id);
      Suara.main("tutup");
      UI.orang();
      return simpan();
    }
    taruhOrang(o);
  }
}
elD.addEventListener("pointerup", lepas);
elD.addEventListener("pointercancel", lepas);
document.addEventListener("contextmenu", (e) => e.preventDefault());
document.addEventListener("gesturestart", (e) => e.preventDefault());
let tLalu = 0;
function putaran(t) {
  requestAnimationFrame(putaran);
  const dt = Math.min(0.05, (t - tLalu) / 1e3);
  tLalu = t;
  if (!kini) return;
  if (Math.abs(laju) > 0.3 && ![...jari.values()].some((J) => J.n === "pan")) {
    geser(laju);
    laju *= 0.93;
  }
  if (!TIGAon()) jari.forEach((J) => {
    if (!J.seret || J.n === "pan") return;
    const p = Math.min(90, innerWidth * 0.1), d = J.x < p ? J.x - p : J.x > innerWidth - p ? J.x - innerWidth + p : 0;
    if (d) {
      geser(d / p * 900 * dt);
      pindah(J);
    }
  });
  perabot.forEach((f) => {
    if (!f.m.ayun) return;
    f.A = f.A || [0, 0];
    f.dorong = Math.max(0, (f.dorong || 0) - dt * 0.5);
    f.m.ayun.forEach((k, i) => {
      const o = diSini().find((q) => q.kursi === f.id && q.dk === i), A = o ? 16 : f.dorong * 9;
      f.A[i] += (A - f.A[i]) * dt * 1.5;
      const a = Math.sin(t / 480 + i * 0.7) * f.A[i], g = f.el.querySelector(".tali" + i);
      if (g) g.style.transform = `rotate(${a}deg)`;
      if (o && !o.angkat) {
        const r = a * Math.PI / 180, l = k[1] - 14, s = 94 * SKALA[o.u];
        o.x = f.kiri + k[0] - Math.sin(r) * (l + s);
        o.y = f.atas + 14 + Math.cos(r) * (l + s);
        letakOrang(o, a);
      }
    });
  });
}
requestAnimationFrame(putaran);
setInterval(() => {
  if (!kini || document.hidden) return;
  [...elO.values(), ...elS.querySelectorAll(".hewan")].forEach((el) => {
    if (Math.random() < 0.35) {
      el.classList.add("kedip");
      setTimeout(() => el.classList.remove("kedip"), 150);
    }
  });
  diSini().forEach((o) => {
    if (o.tidur && Math.random() < 0.5) percik(o.x - 120 * SKALA[o.u], o.y - 90, "zz", 1);
  });
}, 1300);
window.addEventListener("resize", () => {
  if (kini) ukur();
});
