// Aivo Cut: живые экраны ролей. Под каждым лежит настоящий снимок приложения: он остаётся без скрипта,
// без WebGL, при «меньше движения» и экономии трафика. Живёт только один экран — тот, что сейчас перед глазами.
(() => {
  const d = document;
  const figs = [...d.querySelectorAll('.role .ph')];
  const links = [...d.querySelectorAll('.jump a')];
  if (!figs.length || !('IntersectionObserver' in window)) return;

  // какая роль на экране — видно в ряду ролей
  const mark = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => {
      const on = a.hash === '#' + e.target.id;
      a.classList.toggle('on', on);
      if (on) { a.setAttribute('aria-current', 'true'); a.parentElement.scrollTo({ left: a.offsetLeft - 16, behavior: 'auto' }); } else a.removeAttribute('aria-current');
    });
  }), { rootMargin: '-35% 0px -60% 0px' });
  d.querySelectorAll('.role').forEach((r) => mark.observe(r));

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const net = navigator.connection;
  const probe = d.createElement('canvas').getContext('webgl');
  if (!probe || (net && net.saveData)) return;
  const lose = probe.getExtension('WEBGL_lose_context');
  if (lose) lose.loseContext();

  const seen = new Map();
  let now = null, timer = 0;
  const fit = (f) => { const b = f.parentElement; f.style.transform = `scale(${b.clientWidth / 390})`; };
  const stop = () => {
    if (!now) return;
    const f = now.querySelector('iframe');
    if (f) f.remove();
    now.classList.remove('is-live');
    now.querySelector('figcaption').hidden = true;
    now = null;
  };
  const start = (fig) => {
    stop();
    now = fig;
    const f = d.createElement('iframe');
    f.title = 'Aivo Cut, живой экран: ' + fig.dataset.name;
    f.src = 'screen.html#' + fig.dataset.role;
    fig.querySelector('.shots').append(f);
    fit(f);
  };
  const pick = () => {
    if (calm.matches || d.hidden) return stop();
    let best = null, most = .45;
    seen.forEach((v, k) => { if (v > most) { most = v; best = k; } });
    if (best && best !== now) start(best);
    else if (!best && now && !(seen.get(now) > .1)) stop();
  };
  const later = () => { clearTimeout(timer); timer = setTimeout(pick, 250); };
  const io = new IntersectionObserver((es) => { es.forEach((e) => seen.set(e.target, e.intersectionRatio)); later(); }, { threshold: [0, .1, .3, .5, .7, .9] });
  figs.forEach((f) => io.observe(f));
  addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.data !== 'cut-ready' || !now) return;
    const f = now.querySelector('iframe');
    if (!f || e.source !== f.contentWindow) return;
    f.classList.add('on');
    now.classList.add('is-live');
    now.querySelector('figcaption').hidden = false;
  });
  addEventListener('resize', () => { const f = now && now.querySelector('iframe'); if (f) fit(f); });
  d.addEventListener('visibilitychange', later);
  calm.addEventListener('change', pick);
})();
