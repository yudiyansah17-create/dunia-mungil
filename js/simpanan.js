const Simpanan = (() => {
  const el = $("#simpanan"), utama = (s) => s && s.orang && s.orang.find((o) => o.utama), isiSlot = () => SLOT.map((_, i) => bacaSlot(i));
  let kembaliKe = 0;
  function pindah(i) {
    simpanKini();
    const { suara, musik, tiga } = S;
    slot = i;
    S = bacaSlot(i) || { ...dunaAwal(), suara, musik, tiga };
    simpanKini();
    UI.terapkan();
    UI.tas();
    if (window.TIGA && TIGA.jalan) TIGA.jalan.clear();
  }
  function buka() {
    simpanKini();
    gambar();
    el.classList.add("on");
    Suara.main("klik");
  }
  const tutup = () => el.classList.remove("on");
  function gambar() {
    const k = el.querySelector(".kartu3");
    k.innerHTML = "";
    isiSlot().forEach((s, i) => {
      const o = utama(s), d = buat("slot" + (o ? "" : " kosong") + (o && i === slot ? " kini" : "")), b = document.createElement("button");
      b.className = "pilih";
      if (o) {
        b.innerHTML = svgOrang({ ...o, pg: [] }, "lambai", "-34 -70 300 476") + "<b></b><i>Main</i>";
        b.querySelector("b").textContent = o.nama || "Tanpa nama";
        b.setAttribute("aria-label", "Main dengan " + (o.nama || "karakter " + (i + 1)));
        b.onclick = () => {
          if (i !== slot) pindah(i);
          tutup();
          Sampul.main();
        };
        const h = document.createElement("button");
        h.className = "tb buang";
        h.style.setProperty("--w", "#ff7f8c");
        h.innerHTML = IKON.hapus;
        h.setAttribute("aria-label", "Hapus " + (o.nama || "karakter"));
        h.onclick = () => UI.tanya(`Hapus ${o.nama || "karakter ini"} dan dunianya? Tidak bisa dikembalikan.`, () => hapus(i));
        d.append(b, h);
      } else {
        b.innerHTML = "<u>+</u><b>Karakter baru</b>";
        b.onclick = () => {
          kembaliKe = slot;
          if (i !== slot) pindah(i);
          tutup();
          Sampul.main();
        };
        d.append(b);
      }
      k.append(d);
    });
  }
  function hapus(i) {
    clearTimeout(tundaSimpan);
    try {
      localStorage.removeItem(SLOT[i]);
      if (!i) localStorage.removeItem(KUNCI_LAMA);
    } catch (e) {
    }
    if (i === slot) {
      const { suara, musik, tiga } = S, n = isiSlot().findIndex(utama);
      slot = n < 0 ? 0 : n;
      S = bacaSlot(slot) || { ...dunaAwal(), suara, musik, tiga };
      simpanKini();
      UI.terapkan();
      UI.tas();
    }
    Suara.main("buang");
    gambar();
    Sampul.segar();
  }
  const bisaBatal = () => isiSlot().some((s, i) => i !== slot && utama(s));
  function batal() {
    const a = isiSlot(), n = utama(a[kembaliKe]) ? kembaliKe : a.findIndex(utama);
    if (n >= 0) pindah(n);
    Sampul.buka();
    buka();
  }
  $("#stutup").onclick = () => {
    tutup();
    Suara.main("tutup");
  };
  $("#ssimpan").onclick = buka;
  return { buka, tutup, pindah, hapus, batal, bisaBatal, utama };
})();
