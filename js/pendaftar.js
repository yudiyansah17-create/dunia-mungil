const Pendaftar = /* @__PURE__ */ (() => {
  const ALAMAT = "";
  let alamat = ALAMAT, sedang = false;
  async function kirim() {
    const o = S.orang.find((q) => q.utama), nama = o && (o.nama || "").trim();
    if (!alamat || !nama || S.terdaftar || sedang) return false;
    const s = S;
    sedang = true;
    try {
      await fetch(alamat, { method: "POST", mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ nama }) });
      s.terdaftar = 1;
      if (s === S) simpan();
      return true;
    } catch (e) {
      return false;
    } finally {
      sedang = false;
    }
  }
  return { kirim, aktif: () => !!alamat, uji: (a) => {
    alamat = a;
  } };
})();
