const Analog = (() => {
  const el = $("#analog"), kn = el.firstElementChild, tekan = /* @__PURE__ */ new Set(), PINTU = [350, 620];
  let id = null, vx = 0, vy = 0, jalan = null;
  const tokoh = () => S.orang.find((o) => o.utama);
  function atur(e) {
    const r = el.getBoundingClientRect(), m = r.width * 0.36;
    let x = (e.clientX - r.left - r.width / 2) / m, y = (e.clientY - r.top - r.height / 2) / m;
    const n = Math.hypot(x, y);
    if (n > 1) {
      x /= n;
      y /= n;
    }
    vx = n < 0.16 ? 0 : x;
    vy = n < 0.16 ? 0 : y;
    kn.style.transform = `translate(${x * m}px,${y * m}px)`;
  }
  function lepas() {
    id = null;
    vx = vy = 0;
    kn.style.transform = "";
    el.classList.remove("on");
  }
  el.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (id !== null) return;
    id = e.pointerId;
    try {
      el.setPointerCapture(id);
    } catch (x) {
    }
    el.classList.add("on");
    UI.tutupPanel();
    atur(e);
  });
  el.addEventListener("pointermove", (e) => {
    if (e.pointerId === id) atur(e);
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((n) => el.addEventListener(n, (e) => {
    if (e.pointerId === id) lepas();
  }));
  const TOMBOL = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] };
  addEventListener("keydown", (e) => {
    if (!TOMBOL[e.code] || !kini && !Kota.aktif() || !TIGA.on || /INPUT|TEXTAREA/.test(e.target.tagName) || $("#dandan").classList.contains("on")) return;
    e.preventDefault();
    tekan.add(e.code);
  });
  addEventListener("keyup", (e) => tekan.delete(e.code));
  addEventListener("blur", () => {
    tekan.clear();
    lepas();
  });
  function siapkan(o) {
    if (o.tempat !== kini) {
      o.tempat = kini;
      o.kursi = null;
      o.tidur = false;
      o.pose = "berdiri";
      o.x = kam + innerWidth / skala / 2;
      o.y = 800;
      pasangOrang(o);
      Suara.main("wus");
    }
    if (o.kursi || o.tidur) {
      bangun(o);
      o.pose = "berdiri";
      o.y = lantaiDi(o.x, Math.max(740, o.y));
      gambarO(o);
      letakOrang(o);
    }
  }
  function terhalang(x, z, R) {
    const T0 = TEMPAT[kini];
    if (!T0.luar) {
      for (const r of T0.ruang.slice(1)) if (Math.abs(x - r.x) < 42 && (z < PINTU[0] || z > PINTU[1])) return r;
    }
    return perabot.find((f) => !f.m.dinding && !f.m.lantai && !f.st.diatas && f.z3 !== void 0 && x > f.kiri - 26 && x < f.kiri + f.m.w + 26 && z > f.z3 - f.zd3 - R && z < f.z3 + f.zd3 + R);
  }
  function langkah(dt) {
    let x = vx, y = vy;
    tekan.forEach((k2) => {
      x += TOMBOL[k2][0];
      y += TOMBOL[k2][1];
    });
    const n = Math.hypot(x, y);
    if (n > 1) {
      x /= n;
      y /= n;
    }
    const o = tokoh();
    if (!n || !o || !kini || o.angkat || $("#dandan").classList.contains("on")) {
      if (jalan) {
        const L2 = TIGA.jalan.get(jalan.id);
        if (L2) L2.gerak = 0;
        if (jalan.tempat === kini) letakOrang(jalan);
        jalan = null;
        simpan();
      }
      return;
    }
    if (o.tempat === kini && o.pose === "duduk" && !o.kursi) return;
    if (jalan !== o) {
      siapkan(o);
      jalan = o;
      const z = Math.max(204, TIGA.zLantai(o.x, o.y, 42 * SKALA[o.u]));
      TIGA.jalan.set(o.id, { x: o.x, z });
    }
    const L = TIGA.jalan.get(o.id), a = TIGA.sudut(), c = Math.cos(a), s = Math.sin(a), v = 540 * dt, R = 42 * SKALA[o.u] + 6, dx = (x * c + y * s) * v, dz = (y * c - x * s) * v;
    const dalam = terhalang(L.x, L.z, R), boleh = (p, q) => {
      const h = terhalang(p, q, R);
      return !h || h === dalam;
    };
    const nx = Math.max(40, Math.min(lebar - 40, L.x + dx)), nz = Math.max(204, Math.min(760, L.z + dz));
    if (boleh(nx, nz)) {
      L.x = nx;
      L.z = nz;
    } else if (boleh(nx, L.z) && Math.abs(dx) > v * 0.25) L.x = nx;
    else if (boleh(L.x, nz) && Math.abs(dz) > v * 0.25) L.z = nz;
    if (Math.abs(dx) > v * 0.35 && L.x !== nx) {
      const h = terhalang(nx, L.z, R);
      if (h && h.w) {
        const q = L.z + Math.sign(485 - L.z) * v * 0.9;
        if (boleh(L.x, q)) L.z = q;
      }
    }
    L.h = Math.atan2(dx, dz);
    L.gerak = 1;
    L.t = performance.now();
    o.x = L.x;
    o.y = TIGA.gi(L.z);
    letakOrang(o);
    $("#pensil").hidden = true;
    laju = 0;
    const k = Math.min(1, dt * 4);
    geser((o.x - innerWidth / skala / 2 - kam) * k);
    TIGA.ikut(L.z - 90, k);
  }
  return { langkah, henti() {
    tekan.clear();
    lepas();
    jalan = null;
  }, arah() {
    let x = vx, y = vy;
    tekan.forEach((k) => {
      x += TOMBOL[k][0];
      y += TOMBOL[k][1];
    });
    const n = Math.hypot(x, y);
    return n > 1 ? [x / n, y / n] : [x, y];
  } };
})();
window.Analog0 = Analog.langkah;
