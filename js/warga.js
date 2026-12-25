const WARGA = [
  { wg: "melati", nama: "Bu Melati", suka: "suka memasak", di: ["rumah", 250, 0], sapa: ["Sudah makan belum?", "Hari ini aku memasak sup hangat.", "Hati-hati di jalan, ya!"] },
  { wg: "raka", nama: "Pak Raka", suka: "suka kopi dan koran", di: ["mall", 300, 10], sapa: ["Pagi yang cerah, ya!", "Aku sedang mencari sepatu baru.", "Kamu rajin sekali berjalan-jalan."] },
  { wg: "bimo", nama: "Bimo", suka: "jago main bola", di: ["taman", 300, 0], sapa: ["Ayo main bola!", "Tadi aku mencetak tiga gol!", "Lariku cepat, lho!"] },
  { wg: "kiki", nama: "Kak Kiki", suka: "penata rambut", di: ["salon", 250, 10], sapa: ["Rambutmu bagus sekali!", "Mau warna pelangi? Datang ke salon, ya!", "Hari ini aku pakai warna merah muda."] },
  { wg: "jojo", nama: "Kak Jojo", suka: "penemu dan tukang", di: ["toko", -250, 10], sapa: ["Aku sedang membuat robot kecil.", "Semua barang bisa diperbaiki!", "Kamu melihat obengku?"] },
  { wg: "sari", nama: "Nenek Sari", suka: "sayang kucing", di: ["rumah", -250, 10], ting: ["rumah", 0, 0.8], u: 1, kulit: 2, rambut: "cepol", wr: "#d9d4e2", mata: "kalem", kaca: "bulat", wk: "#a57cf0", atas: "batik", wa: "#a57cf0", wx: "#ffd257", bawah: "sarung", wb: "#8a5a83", sepatu: "sandal", ws: "#b98a63", sapa: ["Halo, cucuku!", "Mochi suka tidur di pangkuanku.", "Dulu di sini banyak pohon mangga."] },
  { wg: "tejo", nama: "Kakek Tejo", suka: "pandai bercerita", di: ["taman", -270, 20], ting: ["taman", 0, 0.55], u: 2, kulit: 3, rambut: "cepak", wr: "#e5e1ec", mata: "senyum", riasan: "kumis", topi: "peci", atas: "batik", wa: "#b98a63", wx: "#ffffff", bawah: "panjang", wb: "#4a4763", sepatu: "sandal", ws: "#8a5836", sapa: ["Mau dengar cerita zaman dulu?", "Burung-burung bernyanyi pagi ini.", "Duduk dulu, istirahat."] },
  { wg: "lala", nama: "Dokter Lala", suka: "merawat hewan", di: ["klinik", 250, 0], ting: ["mall", 3, 0.6], u: 1, kulit: 4, rambut: "kuncirkuda", wr: "#4a2f24", mata: "lentik", atas: "jaket", wa: "#ffffff", wx: "#6fdcc4", bawah: "panjang", wb: "#46c7b0", sepatu: "flat", ws: "#ffffff", sapa: ["Klinikku sebentar lagi buka!", "Kelinci suka sekali wortel.", "Elus hewan dengan lembut, ya."] },
  { wg: "beni", nama: "Koki Beni", suka: "raja dapur", di: ["resto", -250, 0], ting: ["mall", 4, 0.7], u: 2, kulit: 1, rambut: "klimis", wr: "#6b3f2a", mulut: "ketawa", riasan: "kumis", topi: "koki", atas: "kemeja", wa: "#ffffff", wx: "#ff6f7d", bawah: "panjang", wb: "#4a4763", sepatu: "sneaker", ws: "#4a4763", sapa: ["Hmm, wangi sekali!", "Rahasianya: masak sambil tersenyum.", "Restoranku sebentar lagi buka!"] },
  { wg: "ara", nama: "Kak Ara", suka: "suka es krim mint", di: ["eskrim", 250, 0], ting: ["eskrim", 0, 0.85], u: 1, kulit: 0, rambut: "bob", wr: "#46c7b0", mata: "besar", wm: "#2f9c84", topi: "pita", wt: "#ff8fc4", atas: "polkadot", wa: "#ff8fc4", wx: "#ffffff", bawah: "rok", wb: "#ff8fc4", sepatu: "flat", ws: "#ffffff", sapa: ["Es krim bikin hati senang!", "Kamu tim stroberi atau cokelat?", "Mau membantu di toko es krim?"] },
  { wg: "budi", nama: "Pak Budi", suka: "sopir bus", di: ["mall", -330, 20], u: 2, kulit: 3, rambut: "pendek", wr: "#2e2430", topi: "pet", wt: "#ff9f5a", atas: "kemeja", wa: "#ff9f5a", wx: "#ffffff", bawah: "panjang", wb: "#5a5478", sepatu: "sneaker", ws: "#4a4763", sapa: ["Brum brum! Naik bus, yuk!", "Pakai sabuk pengaman, ya.", "Busku warna-warni, lho."] },
  { wg: "tono", nama: "Pak Tono", suka: "penjaga jalan", di: ["toko", 270, 20], u: 2, kulit: 5, rambut: "cepak", wr: "#2e2430", topi: "pet", wt: "#5a78e8", atas: "kemeja", wa: "#5a78e8", wx: "#ffd257", bawah: "panjang", wb: "#3c4486", sepatu: "boots", ws: "#4a4763", sapa: ["Lihat kiri dan kanan sebelum menyeberang!", "Menyeberang di zebra cross, ya.", "Jalanan aman hari ini!"] },
  { wg: "rara", nama: "Rara", suka: "kembaran Riri", di: ["eskrim", -250, 10], ting: ["taman", 0, 0.8], u: 0, kulit: 1, rambut: "kuncirdua", wr: "#ff9f5a", mata: "besar", riasan: "bintik", mulut: "ketawa", atas: "overall", wa: "#ff6f7d", wx: "#ffffff", bawah: "pendek", wb: "#ff6f7d", sepatu: "sneaker", ws: "#ffd257", sapa: ["Aku Rara. Bukan Riri!", "Riri selalu meniru aku.", "Ayo lompat bersama!"] },
  { wg: "riri", nama: "Riri", suka: "kembaran Rara", di: ["eskrim", -370, 60], ting: ["taman", 0, 0.86], u: 0, kulit: 1, rambut: "kuncirdua", wr: "#ff9f5a", mata: "besar", riasan: "bintik", mulut: "melet", atas: "overall", wa: "#58b4f2", wx: "#ffffff", bawah: "pendek", wb: "#58b4f2", sepatu: "sneaker", ws: "#8ed46b", sapa: ["Aku Riri. Bukan Rara!", "Rara yang meniru aku, tahu!", "Bajuku biru. Mudah, kan?"] },
  { wg: "mimi", nama: "Mimi", suka: "pura-pura jadi kucing", di: ["klinik", -250, 10], ting: ["mall", 2, 0.5], u: 0, kulit: 2, rambut: "poni", wr: "#4a4763", mata: "kucing", wm: "#e0a63b", mulut: "kucing", topi: "kucing", wt: "#4a4763", atas: "hoodie", wa: "#ffd257", wx: "#ff9f5a", bawah: "tutu", wb: "#ffd257", sepatu: "kaoskaki", ws: "#ffffff", sapa: ["Meong! Aku kucing, lho.", "Purr... elus kepalaku!", "Kucing suka tidur siang."] },
  { wg: "wati", nama: "Bu Wati", suka: "tukang kebun", di: ["resto", 260, 10], u: 1, kulit: 5, rambut: "kepang", wr: "#3b2a33", topi: "jerami", wt: "#8ed46b", atas: "garis", wa: "#ffffff", wx: "#8ed46b", bawah: "jeans", wb: "#5a78e8", sepatu: "boots", ws: "#ff6f7d", sapa: ["Bungaku mekar hari ini!", "Jangan lupa menyiram tanaman.", "Wangi mawar ini enak sekali."] },
  { wg: "dodo", nama: "Dodo", suka: "ingin jadi astronot", di: ["mall", 420, 40], ting: ["mall", 0, 0.8], u: 0, kulit: 6, rambut: "mohawk", wr: "#5a78e8", mata: "bulat", kaca: "bintang", wk: "#ffd257", topi: "helm", wt: "#ffffff", atas: "bintang", wa: "#5a78e8", wx: "#ffd257", bawah: "jeans", wb: "#5a78e8", sepatu: "boots", ws: "#ffffff", sapa: ["Lima, empat, tiga, dua, satu... Wuss!", "Suatu hari aku pergi ke bulan.", "Bulan itu bisa tersenyum, lho!"] },
  { wg: "mamat", nama: "Pak Mamat", suka: "penjual ikan", di: ["taman", 200, 150], u: 2, kulit: 4, rambut: "cepak", wr: "#2e2430", mulut: "ketawa", riasan: "kumis", topi: "jerami", wt: "#58b4f2", atas: "overall", wa: "#2f8fd0", wx: "#ffffff", bawah: "jeans", wb: "#2f8fd0", sepatu: "boots", ws: "#ffd257", sapa: ["Ikan segar! Ikan segar!", "Mancing itu harus sabar.", "Bawa ikanmu ke sini, ya!"] },
  { wg: "yuni", nama: "Bu Yuni", suka: "suka mengajar", di: ["salon", -250, 20], ting: ["mall", 2, 0.2], u: 1, kulit: 3, rambut: "hijab", wr: "#46c7b0", mata: "kalem", kaca: "bulat", wk: "#4a4763", atas: "kemeja", wa: "#ffffff", wx: "#46c7b0", bawah: "rok", wb: "#3c4486", sepatu: "flat", ws: "#4a4763", sapa: ["Selamat datang di kelas kota!", "Dua tambah dua berapa, hayo?", "Membaca itu petualangan."] },
  { wg: "gita", nama: "Kak Gita", suka: "suka menyanyi", di: ["salon", 390, 70], ting: ["salon", 0, 0.7], u: 1, kulit: 4, rambut: "ikal", wr: "#7a3f8f", mata: "lentik", bibir: "#ff4f7d", mulut: "ketawa", riasan: "bintang", atas: "bintang", wa: "#a57cf0", wx: "#ffd257", bawah: "tutu", wb: "#ff8fc4", sepatu: "boots", ws: "#a57cf0", sapa: ["La la la... Suaramu juga merdu!", "Ayo bernyanyi bersama!", "Aku latihan tiap sore."] },
  { wg: "oka", nama: "Oka", suka: "suka melukis", di: ["klinik", 390, 70], ting: ["taman", 0, 0.3], u: 0, kulit: 1, rambut: "bob", wr: "#3b2a33", mata: "besar", wm: "#2f8fd0", topi: "kupluk", wt: "#ff6f7d", atas: "overall", wa: "#ffb13d", wx: "#ffffff", bawah: "jeans", wb: "#ffb13d", sepatu: "sneaker", ws: "#46c7b0", sapa: ["Aku sedang melukis awan.", "Merah dan kuning jadi jingga!", "Boleh aku lukis wajahmu?"] },
  { wg: "arif", nama: "Pak Arif", suka: "tukang pos", di: ["toko", -400, 70], u: 2, kulit: 2, rambut: "pendek", wr: "#4a2f24", mata: "senyum", topi: "pet", wt: "#ff6f7d", atas: "jaket", wa: "#ff6f7d", wx: "#ffffff", bawah: "panjang", wb: "#4a4763", sepatu: "sneaker", ws: "#ffffff", sapa: ["Paket! Paket!", "Aku hafal semua alamat di kota.", "Hujan atau panas, paket harus sampai."] },
  { wg: "zaki", nama: "Zaki", suka: "suka layang-layang", di: ["rumah", 390, 80], ting: ["taman", 0, 0.66], u: 0, kulit: 5, rambut: "cepak", wr: "#2e2430", mulut: "ketawa", kaca: "hitam", wk: "#ff9f5a", atas: "kaos", wa: "#8ed46b", wx: "#ffffff", bawah: "panjang", wb: "#b98a63", sepatu: "sandal", ws: "#ff6f7d", sapa: ["Anginnya bagus hari ini!", "Layang-layangku setinggi awan.", "Tarik, ulur, tarik, ulur!"] },
  { wg: "nina", nama: "Nina", suka: "suka menjelajah", di: ["resto", -390, 70], u: 0, kulit: 2, rambut: "kepang", wr: "#c96a2b", mata: "bulat", wm: "#2f9c84", riasan: "bintik", topi: "jerami", wt: "#b98a63", atas: "kemeja", wa: "#d9b87a", wx: "#8a5836", bawah: "jeans", wb: "#5f8a4a", sepatu: "boots", ws: "#8a5836", sapa: ["Aku punya peta rahasia!", "Petualangan menunggu kita!", "Sudah ke pulau seberang?"] }
];
const wargaDari = (wg) => WARGA.find((q) => q.wg === wg);
const rupaWarga = (q) => {
  const o = S.orang.find((p) => p.wg === q.wg) || { mata: "bulat", mulut: "senyum", topi: "tanpa", kaca: "tanpa", riasan: "tanpa", bibir: "", wm: "#3b2a33", wk: "#ff6f9f", wt: "#ff6f7d", ...q };
  const { id, tempat, x, y, kursi, tidur, pose, dk, sapa, di, ting, suka, ...r } = o;
  return { ...r, nama: q.nama, pg: [], id: "kw-" + q.wg };
};
function lengkapiWarga(s) {
  if (s.wargaKe === 3) return s;
  const dari = s.wargaKe;
  s.wargaKe = 3;
  const LAMA = ["hijab", "pendek", "jabrik", "cepoldua", "kribo"];
  let i = 0;
  if (dari !== 2) LAMA.forEach((r, n) => {
    const o = s.orang.find((q) => !q.utama && !q.wg && q.rambut === r);
    if (o) {
      o.wg = WARGA[n].wg;
      o.nama = o.nama || WARGA[n].nama;
    }
  });
  WARGA.slice(dari === 2 ? 18 : 5).filter((q) => !s.orang.some((o) => o.wg === q.wg)).forEach((q) => {
    const { sapa, di, ting, suka, ...r } = q, a = ting && TEMPAT[ting[0]], b = a && (a.ruang[ting[1]] || a.ruang[0]);
    s.orang.push({ id: `w${Date.now().toString(36)}${i++}`, tempat: b ? ting[0] : null, x: b ? b.x + b.w * ting[2] : 0, y: 858, pose: "berdiri", pg: [null, null], bibir: "", riasan: "tanpa", mata: "bulat", wm: "#3b2a33", mulut: "senyum", topi: "tanpa", wt: "#ff6f7d", kaca: "tanpa", wk: "#ff6f9f", ...r });
  });
  return s;
}
