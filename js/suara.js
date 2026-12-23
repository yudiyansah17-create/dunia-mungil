// Semua suara dibuat langsung oleh browser, tidak ada file audio.
const Suara = (() => {
  let ac, induk, musikGain, jadwal, langkah = 0, waktu = 0;
  function siap() {
    if (!ac) {
      const K = window.AudioContext || window.webkitAudioContext;
      if (!K) return false;
      ac = new K(); induk = ac.createGain(); induk.gain.value = .5; induk.connect(ac.destination);
      musikGain = ac.createGain(); musikGain.gain.value = .16; musikGain.connect(induk);
    }
    if (ac.state === 'suspended') ac.resume();
    return true;
  }
  function nada(f, d = .15, o = {}) {
    const t = (o.w || ac.currentTime) + (o.t || 0), os = ac.createOscillator(), g = ac.createGain();
    os.type = o.j || 'sine'; os.frequency.setValueAtTime(f, t);
    if (o.ke) os.frequency.exponentialRampToValueAtTime(o.ke, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(o.v || .25, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    os.connect(g); g.connect(o.ke2 || induk); os.start(t); os.stop(t + d + .03);
  }
  function desis(d = .2, f = 1200, v = .2, t0 = 0, j = 'bandpass') {
    const t = ac.currentTime + t0, n = ac.sampleRate * d, b = ac.createBuffer(1, n, ac.sampleRate), a = b.getChannelData(0);
    for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1;
    const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = b; fl.type = j; fl.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(fl); fl.connect(g); g.connect(induk); s.start(t);
  }
  const D = {
    ambil: () => nada(420, .09, { ke: 720, v: .16 }), taruh: () => nada(330, .1, { ke: 190, v: .2 }), klik: () => nada(660, .07, { ke: 880, v: .16 }),
    kriuk: () => [0, .1, .2].forEach(t => desis(.07, 1900, .3, t)), teguk: () => [0, .14, .28].forEach(t => nada(260, .1, { ke: 420, t, v: .25 })),
    senang: () => [523, 659, 784].forEach((f, i) => nada(f, .16, { t: i * .07, j: 'triangle' })), hore: () => [523, 659, 784, 1047, 1319].forEach((f, i) => nada(f, .25, { t: i * .08, j: 'triangle' })),
    tawa: () => [0, 1, 2, 3].forEach(i => nada(620 - i * 40, .09, { ke: 820 - i * 40, t: i * .11, v: .16, j: 'triangle' })), hai: () => { nada(480, .14, { ke: 700, j: 'triangle' }); nada(700, .2, { ke: 520, t: .15, j: 'triangle' }); },
    wii: () => nada(400, .9, { ke: 1300, v: .18, j: 'triangle' }), cit: () => nada(900, .12, { ke: 1500, v: .16 }), boing: () => nada(160, .3, { ke: 460, v: .3 }), puk: () => desis(.12, 300, .5),
    tin: () => [0, .16].forEach(t => { nada(440, .12, { t, j: 'square', v: .09 }); nada(554, .12, { t, j: 'square', v: .09 }); }), robot: () => [300, 500, 380, 640].forEach((f, i) => nada(f, .08, { t: i * .09, j: 'square', v: .09 })), tok: () => nada(520, .06, { ke: 300, v: .3 }),
    kwek: () => [0, .17].forEach(t => nada(520, .12, { ke: 300, t, j: 'sawtooth', v: .12 })), meong: () => { nada(560, .22, { ke: 900, j: 'triangle' }); nada(900, .32, { ke: 480, t: .2, j: 'triangle' }); }, guk: () => [0, .2].forEach(t => { nada(320, .11, { ke: 160, t, j: 'sawtooth', v: .18 }); desis(.06, 700, .2, t); }),
    wus: () => desis(.6, 700, .3), buku: () => desis(.15, 3000, .14), gitar: () => [196, 247, 294, 392].forEach((f, i) => nada(f, .8, { t: i * .06, j: 'triangle' })), piano: () => nada(pilih([262, 294, 330, 392, 440, 523]), .6, { j: 'triangle', v: .3 }),
    kring: () => [0, .08, .16, .24, .32, .4].forEach((t, i) => nada(i % 2 ? 1500 : 1300, .07, { t, v: .12 })), hp: () => [784, 988, 784, 1175].forEach((f, i) => nada(f, .11, { t: i * .11, v: .14 })), cekrek: () => { desis(.04, 3500, .4); desis(.05, 2500, .3, .09); }, koin: () => { nada(988, .08); nada(1319, .3, { t: .08 }); },
    bip: () => nada(1200, .12, { j: 'square', v: .08 }), gunting: () => [0, .12].forEach(t => desis(.05, 5000, .3, t, 'highpass')), semprot: () => desis(.35, 4000, .14, 0, 'highpass'), busa: () => [0, .06, .13].forEach(t => nada(500 + Math.random() * 500, .06, { ke: 1200, t, v: .1 })),
    air: () => desis(.8, 1500, .18), siram: () => { desis(1.3, 700, .4); nada(400, 1.1, { ke: 90, v: .1 }); }, angin: () => desis(.4, 900, .16), sihir: () => [784, 988, 1175, 1568, 1976].forEach((f, i) => nada(f, .22, { t: i * .06, v: .13 })), desis: () => desis(1.6, 5000, .13, 0, 'highpass'),
    blender: () => { nada(150, 1.4, { ke: 240, j: 'sawtooth', v: .1 }); desis(1.4, 900, .13); }, buka: () => nada(240, .15, { ke: 360, v: .2 }), tutup: () => nada(320, .13, { ke: 170, v: .24 }), lampu: () => nada(1000, .04, { v: .15 }), buang: () => { nada(300, .2, { ke: 110, v: .25 }); desis(.12, 600, .3, .12); },
    ngorok: () => nada(130, .6, { ke: 95, v: .1, j: 'triangle' }),
  };
  // Musik kotak musik sederhana
  const AKOR = [[262, 330, 392], [220, 262, 330], [175, 220, 262], [196, 247, 294]], LAGU = [784, 0, 659, 0, 784, 880, 784, 0, 659, 0, 523, 0, 587, 659, 523, 0, 698, 0, 659, 0, 587, 0, 523, 0, 587, 0, 494, 0, 392, 0, 0, 0];
  function putarMusik() {
    if (jadwal) return;
    waktu = ac.currentTime + .1;
    jadwal = setInterval(() => {
      if (document.hidden) { waktu = ac.currentTime + .2; return; }
      if (waktu < ac.currentTime) waktu = ac.currentTime + .1;
      while (waktu < ac.currentTime + .5) {
        const i = langkah % 32, a = AKOR[Math.floor(i / 8)];
        if (LAGU[i]) nada(LAGU[i], .5, { w: waktu, v: .3, ke2: musikGain, j: 'triangle' });
        if (i % 2 === 0) nada(a[(i / 2) % 3], .45, { w: waktu, v: .24, ke2: musikGain });
        waktu += .25; langkah++;
      }
    }, 150);
  }
  return {
    main(n) { try { if (S.suara && D[n] && siap()) D[n](); } catch (e) { /* suara tidak wajib */ } },
    musik(on) { try { if (on && siap()) putarMusik(); else if (jadwal) { clearInterval(jadwal); jadwal = null; } } catch (e) { /* suara tidak wajib */ } },
  };
})();
