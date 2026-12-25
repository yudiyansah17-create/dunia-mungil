// Layar penuh dan posisi landscape, dengan jalan lain untuk Safari yang memakai nama lama atau tidak punya layar penuh.
const Layar = (() => {
  const d = document, h = d.documentElement, minta = h.requestFullscreen || h.webkitRequestFullscreen, keluar = d.exitFullscreen || d.webkitExitFullscreen, sedang = () => d.fullscreenElement || d.webkitFullscreenElement;
  const terpasang = () => matchMedia('(display-mode: fullscreen)').matches && !sedang() || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true, sentuh = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 1;
  const kunci = () => { try { const p = screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape'); if (p && p.catch) p.catch(() => {}); } catch (e) { /* tidak semua browser bisa mengunci */ } };
  function penuh() { if (!minta) return Promise.resolve(false); try { const p = minta.call(h, { navigationUI: 'hide' }); return Promise.resolve(p).then(() => { kunci(); return true; }, () => false); } catch (e) { return Promise.resolve(false); } }
  function tekan() { if (sedang()) { try { const p = keluar.call(d); if (p && p.catch) p.catch(() => {}); } catch (e) { /* */ } } else if (minta) penuh(); else $('#pasang').classList.add('on'); }
  // dipanggil dari ketukan "Mulai Main" di HP dan tablet
  const mulai = () => { if (sentuh && minta && !sedang() && !terpasang()) penuh(); else kunci(); };
  $('#bpenuh').onclick = $('#spenuh').onclick = tekan; $('#bpenuh').hidden = $('#spenuh').hidden = terpasang() && !minta; $('#pasang button').onclick = () => $('#pasang').classList.remove('on');
  if (!sentuh) $('#putar p').textContent = 'Lebarkan jendelanya, yuk!'; $('#putar button').hidden = !(sentuh && minta); $('#putar button').onclick = penuh;
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(n => d.addEventListener(n, () => { if (sedang()) kunci(); dispatchEvent(new Event('resize')); })); addEventListener('orientationchange', () => setTimeout(() => dispatchEvent(new Event('resize')), 350));
  // cubitan dan ketuk dua kali tidak memperbesar halaman di Safari
  ['gesturestart', 'gesturechange'].forEach(n => d.addEventListener(n, e => e.preventDefault(), { passive: false })); let akhir = 0; d.addEventListener('touchend', e => { const t = Date.now(); if (t - akhir < 320 && e.cancelable && !e.target.closest('input,button')) e.preventDefault(); akhir = t; }, { passive: false });
  return { penuh, tekan, mulai, bisa: !!minta, terpasang, sedang };
})();
