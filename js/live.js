// Aivo Design: живые экраны в телефонах. Под каждым видео лежит его первый кадр (img), поэтому без скрипта,
// при «меньше движения», экономии трафика или сбое человек видит обычный снимок.
// Видео грузится, только когда телефон рядом с экраном, и идёт, только пока его видно.
(() => {
  const d = document;
  const vids = [...d.querySelectorAll('video[data-live]')];
  if (!vids.length || !('IntersectionObserver' in window)) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const net = navigator.connection;
  const KEY = 'aivo-screens';
  let off = false;
  try { off = localStorage.getItem(KEY) === 'off'; } catch (e) { /* без хранилища не запоминаем */ }
  const seen = new Set();
  // на первом экране открыта одна программа: живёт только её экран
  const shown = (v) => { const f = v.closest('.wall .sp'); return seen.has(v) && (!f || f.classList.contains('on')); };
  const sync = () => vids.forEach((v) => {
    const go = shown(v) && !off && !calm.matches && !(net && net.saveData) && !d.hidden;
    if (!go) { if (v.src && !v.paused) v.pause(); if ((off || calm.matches) && v.classList.contains('on')) v.classList.remove('on'); return; }
    if (!v.src) { v.muted = true; v.src = v.dataset.live; }
    if (v.paused) { const p = v.play(); if (p) p.catch(() => {}); }
  });
  vids.forEach((v) => v.addEventListener('playing', () => { if (!off) v.classList.add('on'); }));
  const io = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); }); sync(); }, { threshold: .15 });
  vids.forEach((v) => io.observe(v));
  const frame = d.querySelector('.wall');
  if (frame) new MutationObserver((ms) => { if (ms.some((m) => m.target.classList.contains('sp'))) sync(); }).observe(frame, { attributes: true, attributeFilter: ['class'], subtree: true });
  d.addEventListener('visibilitychange', sync);
  calm.addEventListener('change', sync);

  // Остановить движение может каждый: кнопка в подвале
  const legal = d.querySelector('.foot .legal');
  if (legal && !calm.matches) {
    const b = Object.assign(d.createElement('button'), { type: 'button', className: 'still' });
    const text = () => { b.textContent = off ? 'Экраны: стоят' : 'Экраны: движутся'; b.setAttribute('aria-pressed', String(!off)); };
    text();
    b.addEventListener('click', () => {
      off = !off;
      try { if (off) localStorage.setItem(KEY, 'off'); else localStorage.removeItem(KEY); } catch (e) { /* не запоминаем */ }
      text(); sync(); d.dispatchEvent(new CustomEvent('aivo-still', { detail: off }));
    });
    legal.insertBefore(b, legal.querySelector('a[href="#top"]'));
  }
})();
