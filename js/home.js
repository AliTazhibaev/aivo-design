// Aivo Design, главная: корешки первого экрана, меню на телефоне, появление разделов, полоса «Написать».
// Без скрипта страница читается целиком: раскрыт первый корешок, всё остальное стоит на месте.
(() => {
  const d = document, $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IO = 'IntersectionObserver' in window;

  // ── Корешки: нажали — раскрылся. Пока не трогали, раскрываются сами по очереди
  const wall = $('.wall'), sp = $$('.sp', wall);
  const open = (n) => sp.forEach((s, i) => { s.classList.toggle('on', i === n); $('.tab', s).setAttribute('aria-expanded', String(i === n)); });
  const now = () => sp.findIndex((s) => s.classList.contains('on'));
  let auto = !calm, seen = true;
  const stop = () => { auto = false; };
  sp.forEach((s, i) => $('.tab', s).addEventListener('click', () => { stop(); open(i); }));
  wall.addEventListener('focusin', stop);
  wall.addEventListener('pointerdown', stop, { passive: true });
  wall.addEventListener('keydown', (e) => {
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k || !e.target.matches('.tab')) return;
    e.preventDefault(); const n = (sp.indexOf(e.target.parentNode) + k + sp.length) % sp.length; open(n); $('.tab', sp[n]).focus();
  });
  // смахивание в сторону: следующая программа
  let x = 0, y = 0;
  wall.addEventListener('touchstart', (e) => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  wall.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    open(Math.max(0, Math.min(sp.length - 1, now() + (dx < 0 ? 1 : -1))));
  }, { passive: true });
  if (IO) new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: .5 }).observe(wall);
  let hover = false;
  wall.addEventListener('pointerenter', (e) => { hover = e.pointerType === 'mouse'; }); wall.addEventListener('pointerleave', () => { hover = false; });
  try { if (localStorage.getItem('aivo-screens') === 'off') stop(); } catch (e) { /* без хранилища */ }
  d.addEventListener('aivo-still', (e) => { if (e.detail) stop(); });
  let t = 0;
  const tick = setInterval(() => {
    if (!auto) { clearInterval(tick); return; }
    if (!seen || hover || d.hidden) return;
    if (++t % 6 === 0) open((now() + 1) % sp.length);
  }, 1000);

  // ── Меню на телефоне
  const pm = $('.pm');
  $$('a', pm).forEach((a) => a.addEventListener('click', () => { pm.open = false; }));
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pm.open) { pm.open = false; $('summary', pm).focus(); } });
  d.addEventListener('click', (e) => { if (pm.open && !pm.contains(e.target)) pm.open = false; });

  // ── Появление частей разделов и роспись
  const parts = [...$$('.rise'), $('.pen')];
  if (calm || !IO) parts.forEach((e) => e.classList.add('in'));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    parts.forEach((e) => io.observe(e));
  }

  // ── Полоса «Написать» на телефоне: внутри примерки отправляет собранное описание
  if (!IO) return;
  const own = $('.contact .btn[href^="https://wa.me"]'), send = $('#build .btn');
  const bar = Object.assign(d.createElement('a'), { className: 'bar-wa', href: own.href });
  const say = (b, s, e) => { const q = d.createElement('span'), h = d.createElement('b'), g = d.createElement('em'); h.textContent = b; g.textContent = e; q.append(h, s); bar.replaceChildren(q, g); };
  d.body.append(bar);
  const busy = new Set(); let inBuild = null;
  const sync = (b) => {
    bar.classList.toggle('on', !busy.size);
    if (b === inBuild) return; inBuild = b;
    b ? say('Собрали? Отправьте', 'Описание уйдёт в WhatsApp', 'Отправить') : say('Написать Али', 'Отвечаю сам', 'WhatsApp');
  };
  sync(false);
  bar.addEventListener('click', () => { bar.href = inBuild ? send.href : own.href; });
  new IntersectionObserver(([e]) => sync(e.isIntersecting), { rootMargin: '-35% 0px -35% 0px' }).observe($('#build'));
  const hide = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? busy.add(e.target) : busy.delete(e.target))); sync(inBuild); });
  $$('.open, #build .m-phone, #build .m-b, .mk-own, .contact, .foot').forEach((e) => hide.observe(e));
})();
