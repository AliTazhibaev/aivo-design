// Aivo Design: «живой» слой поверх js/motion.js. Ничего из прежнего не переписывает.
// Мышь: курсор-след, магнитные кнопки, наклон телефона с бликом.
// Касание: волна от нажатия. Первый экран: поле цвета за росписью плывёт, идёт за мышью
// и меняет цвет по приложениям, экраны в росписи дышат. Прокрутка: полоса прогресса,
// линия шагов «Заказать», цифры «Обо мне», наклон телефонов на узком экране.
// При «меньше движения» остаются только полоса прогресса и готовый вид линии шагов.
(() => {
  const d = document, root = d.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = !reduce && matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wide = matchMedia('(min-width: 900px)');
  const $ = (s, r = d) => r.querySelector(s);
  const $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const far = (a, b, eps) => Math.abs(a - b) > eps;
  const hasIO = 'IntersectionObserver' in window;
  const make = (tag, cls) => { const el = Object.assign(d.createElement(tag), { className: cls }); el.setAttribute('aria-hidden', 'true'); return el; };

  root.classList.add('al');
  if (!reduce) root.classList.add('al-move');
  if (fine) root.classList.add('al-fine');

  // ── Цвет: один на всё живое (полоса, свечение, курсор), меняется по приложениям и разделам
  const C = { scan: '#00D4AA', diary: '#7FB2EE', quran: '#D9B45F', pro: '#F1F0EC', cut: '#F0956A', meter: '#FFC714' };
  const ORDER = ['scan', 'quran', 'diary', 'pro', 'cut'];
  const RAIL = [C.scan, C.diary, C.quran, C.cut];            // цвета шагов «Заказать», как у их заголовков
  const tinted = [];
  let color = C.scan;
  const tint = (el) => { el.style.setProperty('--al-c', color); tinted.push(el); return el; };
  let lockKey = null, zoneC = C.scan;                         // lockKey: цвет сайта, выбранный человеком (js/alive2.js)
  const paint = (c) => { if (lockKey) c = C[lockKey]; if (c === color) return; color = c; tinted.forEach((el) => el.style.setProperty('--al-c', c)); };

  // ── Полоса прогресса по нижнему краю шапки
  const top = $('.top');
  const prog = top ? tint(make('span', 'al-prog')) : null;
  if (prog) top.append(prog);

  // ── Первый экран: поле цвета за росписью
  const hero = $('.hero'), htext = $('.hero .htext'), hmark = $('.hero .hmark'), mbox = $('.mbox');
  let aura = null;
  if (hero) {
    const sky = make('div', 'al-sky');
    aura = tint(make('div', 'al-aura'));
    sky.append(aura);
    hero.prepend(sky);
  }

  // роспись пишется, когда человек до неё доходит, а не пока она за краем экрана
  if (mbox) {
    if (reduce || !hasIO) mbox.classList.add('seen');
    else { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { mbox.classList.add('seen'); io.disconnect(); } }, { threshold: .45 }); io.observe(mbox); }
  }

  let heroKey = 'scan', inHeroZone = true, heroVis = true, hovering = false, auraPin = null;
  const setHeroKey = (k) => {
    heroKey = k;
    if (mbox && !reduce) mbox.dataset.al = k;
    if (inHeroZone) paint(C[k]);
  };
  setHeroKey('scan');

  if (hero && hasIO) new IntersectionObserver(([e]) => {
    heroVis = e.isIntersecting;
    root.classList.toggle('al-hero-off', !heroVis);
  }).observe(hero);

  // роспись сама показывает приложения по очереди, неспешно; не при скрытой вкладке,
  // не когда первый экран за краем и не когда человек сам навёл на подпись
  if (!reduce && mbox) {
    let ci = 0;
    setInterval(() => {
      if (d.hidden || !heroVis || hovering || lockKey) return;
      ci = (ci + 1) % ORDER.length;
      setHeroKey(ORDER[ci]);
    }, 5200);
  }
  // наведение или фокус на подпись: цвет и свет переходят к этому приложению
  $$('.mbox .lb').forEach((a) => {
    const on = () => { hovering = true; setHeroKey(a.dataset.k); auraPin = a; kick(); };
    const off = () => { hovering = false; auraPin = null; if (lockKey) setHeroKey(lockKey); kick(); };
    a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
    a.addEventListener('mouseleave', off); a.addEventListener('blur', off);
  });

  // ── Разделы задают цвет: приложение в «Приложениях», шаги в «Заказать»
  const zones = new Map();
  if (hero) zones.set(hero, null);
  $$('.apps .step').forEach((s) => zones.set(s, C[s.id.replace('app-', '')] || C.scan));
  const show = $('.show'); if (show) zones.set(show, C.scan);
  const about = $('.about'); if (about) zones.set(about, C.quran);
  $$('.osteps li').forEach((li, i) => zones.set(li, RAIL[i % RAIL.length]));
  const contact = $('.contact'); if (contact) zones.set(contact, C.scan);
  if (hasIO) {
    const zio = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      inHeroZone = e.target === hero;
      zoneC = zones.get(e.target) || C[heroKey];
      paint(zoneC);
    }), { rootMargin: '-50% 0px -50% 0px' });
    zones.forEach((_, el) => zio.observe(el));
  }

  // ── Курсор-след (только мышь)
  const cur = fine ? tint(make('div', 'al-cursor')) : null;
  if (cur) {
    cur.append(d.createElement('i'));
    d.body.append(cur);
    const LINK = 'a,button,[role="button"],label,summary,input,select,textarea';
    d.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') cur.classList.toggle('is-link', !!e.target.closest(LINK)); }, { passive: true });
    d.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') cur.classList.add('is-down'); }, { passive: true });
    d.addEventListener('pointerup', () => cur.classList.remove('is-down'), { passive: true });
    d.addEventListener('pointerout', (e) => { if (!e.relatedTarget) cur.classList.remove('on'); }, { passive: true });
    addEventListener('blur', () => cur.classList.remove('on'));
  }

  // ── Магнитные кнопки (только мышь), сдвиг не больше 6 px
  if (fine) $$('.btn').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = b.getBoundingClientRect();
      const x = clamp((e.clientX - r.left - r.width / 2) * 0.18, -6, 6);
      const y = clamp((e.clientY - r.top - r.height / 2) * 0.26, -4, 4);
      b.classList.add('al-mag');
      b.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    }, { passive: true });
    b.addEventListener('pointerleave', () => { b.classList.remove('al-mag'); b.style.translate = ''; });
  });

  // ── Волна от касания: палец и перо
  if (!reduce) d.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || !e.isPrimary) return;
    const t = e.target.closest && e.target.closest('.btn, .clinks a');
    if (!t) return;
    const r = t.getBoundingClientRect(), size = Math.max(r.width, r.height) * 2.2;
    const s = make('span', 'al-ripple');
    s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    t.append(s);
    const gone = () => s.remove();
    s.addEventListener('animationend', gone); setTimeout(gone, 1000);
  }, { passive: true });

  // ── Блик на телефонах в рамке
  const frame = $('.frame'), apps = $('.apps');
  if (fine && frame) $$('.fig > .phone-frame, .fig > .soon', frame).forEach((p) => p.append(make('span', 'al-glare')));

  // ── Один цикл кадров для всего, что идёт за мышью; засыпает, когда всё догнало цель
  const P = { x: 0, y: 0, seen: false };
  const T = { x: 0, y: 0, until: 0 };            // последнее касание первого экрана
  const S = { cx: 0, cy: 0, ax: 0, ay: 0, tx: 0, ty: 0, mx: 0, my: 0, rx: 0, ry: 0, gx: 50, gy: 30 };
  let loopOn = false, tiltEl = null;
  function kick() { if (!reduce && !loopOn && !d.hidden) { loopOn = true; requestAnimationFrame(loop); } }

  function heroFrame() {
    if (!hero || !heroVis) return false;
    let moving = false;
    const now = performance.now();
    const hr = hero.getBoundingClientRect();
    const fx = wide.matches ? 0.62 : 0.5, fy = wide.matches ? 0.5 : 0.26;
    const rx = hr.left + hr.width * fx, ry = hr.top + hr.height * fy;
    // куда тянется свет: к подписи под мышью или фокусом, к мыши над первым экраном, к последнему касанию
    let ax = 0, ay = 0;
    if (auraPin) { const r = auraPin.getBoundingClientRect(); ax = (r.left + r.width / 2 - rx) * 0.7; ay = (r.top + r.height / 2 - ry) * 0.7; }
    else if (fine && P.seen && P.y >= hr.top && P.y <= hr.bottom) { ax = (P.x - rx) * 0.6; ay = (P.y - ry) * 0.6; }
    else if (now < T.until) { ax = (T.x - rx) * 0.6; ay = (T.y - ry) * 0.6; moving = true; }
    S.ax = lerp(S.ax, ax, 0.05); S.ay = lerp(S.ay, ay, 0.05);
    if (aura) aura.style.translate = `${S.ax.toFixed(1)}px ${S.ay.toFixed(1)}px`;
    if (far(S.ax, ax, 0.5) || far(S.ay, ay, 0.5)) moving = true;
    // лёгкий параллакс слов и росписи за мышью (большой экран); гаснет, как только начали листать,
    // чтобы не сбить полёт росписи к знаку в шапке
    if (fine && wide.matches && htext && hmark) {
      const k = clamp(1 - scrollY / 160, 0, 1);
      const nx = P.seen ? P.x / innerWidth - 0.5 : 0, ny = P.seen ? P.y / innerHeight - 0.5 : 0;
      const tx = -nx * 8 * k, ty = -ny * 6 * k, mx = nx * 14 * k, my = ny * 10 * k;
      S.tx = lerp(S.tx, tx, 0.08); S.ty = lerp(S.ty, ty, 0.08); S.mx = lerp(S.mx, mx, 0.08); S.my = lerp(S.my, my, 0.08);
      htext.style.translate = `${S.tx.toFixed(2)}px ${S.ty.toFixed(2)}px`;
      hmark.style.translate = `${S.mx.toFixed(2)}px ${S.my.toFixed(2)}px`;
      if (far(S.tx, tx, 0.05) || far(S.ty, ty, 0.05) || far(S.mx, mx, 0.05) || far(S.my, my, 0.05)) moving = true;
    }
    return moving;
  }

  function tiltFrame() {
    if (!fine || !frame || !apps || !wide.matches) return false;
    const el = $('.fig.on > .phone-frame, .fig.on > .soon', frame);
    if (el !== tiltEl) { if (tiltEl) tiltEl.style.transform = ''; tiltEl = el; S.rx = S.ry = 0; }
    if (!el) return false;
    const ar = apps.getBoundingClientRect(), r = el.getBoundingClientRect();
    const inside = P.seen && P.y >= ar.top && P.y <= ar.bottom && P.x >= ar.left && P.x <= ar.right;
    let rx = 0, ry = 0, gx = 50, gy = 30;
    if (inside) {
      const nx = clamp((P.x - (r.left + r.width / 2)) / (r.width * 1.6), -1, 1);
      const ny = clamp((P.y - (r.top + r.height / 2)) / (r.height * 0.9), -1, 1);
      ry = nx * 8; rx = -ny * 6; gx = 50 + nx * 45; gy = 40 + ny * 40;
    }
    S.rx = lerp(S.rx, rx, 0.1); S.ry = lerp(S.ry, ry, 0.1); S.gx = lerp(S.gx, gx, 0.12); S.gy = lerp(S.gy, gy, 0.12);
    frame.classList.toggle('al-lit', inside);
    el.style.transform = `perspective(1100px) rotateX(${S.rx.toFixed(2)}deg) rotateY(${S.ry.toFixed(2)}deg)`;
    el.style.setProperty('--gx', `${S.gx.toFixed(1)}%`); el.style.setProperty('--gy', `${S.gy.toFixed(1)}%`);
    return far(S.rx, rx, 0.02) || far(S.ry, ry, 0.02) || far(S.gx, gx, 0.2) || far(S.gy, gy, 0.2);
  }

  function loop() {
    let moving = false;
    if (cur && P.seen) {
      S.cx = lerp(S.cx, P.x, 0.25); S.cy = lerp(S.cy, P.y, 0.25);
      cur.style.transform = `translate3d(${S.cx.toFixed(1)}px,${S.cy.toFixed(1)}px,0)`;
      if (far(S.cx, P.x, 0.3) || far(S.cy, P.y, 0.3)) moving = true;
    }
    if (heroFrame()) moving = true;
    if (tiltFrame()) moving = true;
    if (moving && !d.hidden) requestAnimationFrame(loop); else loopOn = false;
  }

  if (!reduce) {
    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (!P.seen) { S.cx = e.clientX; S.cy = e.clientY; }
      P.x = e.clientX; P.y = e.clientY; P.seen = true;
      if (cur) cur.classList.add('on');
      kick();
    }, { passive: true });
    // касание первого экрана: свет перетекает к пальцу и через пару секунд возвращается
    if (hero) hero.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      T.x = e.clientX; T.y = e.clientY; T.until = performance.now() + 2400; kick();
    }, { passive: true });
  }

  // ── Прокрутка: полоса, линия шагов, цифры, наклон телефонов на узком экране.
  // Сначала все чтения размеров, потом все записи, чтобы не заставлять браузер пересчитывать вёрстку.
  const ol = $('.osteps'), lis = ol ? $$('li', ol) : [];
  const figs = $$('.fig3 li');
  const phones = $$('.apps .step > .fig > .phone-frame, .apps .step > .fig > .soon');
  const seen = new Set();
  let dotsAt = null, railC = null, railR = -1;
  if (!reduce && hasIO) {
    const pio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); }));
    phones.forEach((p) => pio.observe(p));
    const fio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('al-in'); fio.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    figs.forEach((f) => fio.observe(f));
  } else figs.forEach((f) => f.classList.add('al-in'));

  let sTick = false;
  function scrollFrame() {
    sTick = false;
    const vh = innerHeight, y = scrollY, narrow = !wide.matches;
    // чтения
    const max = root.scrollHeight - vh;
    let rail = null;
    if (!reduce && ol) {
      const r = ol.getBoundingClientRect();
      if (r.bottom > -vh && r.top < vh * 2) {
        if (!dotsAt) dotsAt = lis.map((li) => li.offsetTop + (li.firstElementChild ? li.firstElementChild.offsetHeight * 0.45 : 0));
        const reach = vh * 0.6 - r.top;
        let last = -1;
        dotsAt.forEach((at, i) => { if (reach >= at) last = i; });
        rail = { r: clamp(reach / r.height, 0, 1), last };
      }
    }
    const late = reduce ? [] : figs.filter((f) => !f.classList.contains('al-in') && f.getBoundingClientRect().top < vh * 0.9);
    const turns = !reduce && narrow ? [...seen].map((p) => { const r = p.getBoundingClientRect(); return [p, clamp((r.top + r.height / 2 - vh / 2) / (vh / 2), -1, 1)]; }) : [];
    const heroH = hero && narrow && !reduce ? hero.offsetHeight : 0;
    // записи
    if (prog) prog.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1).toFixed(4) : 0})`;
    if (rail) {
      if (Math.abs(rail.r - railR) > 0.0005) { railR = rail.r; ol.style.setProperty('--al-r', rail.r.toFixed(4)); }
      lis.forEach((li, i) => li.classList.toggle('al-hit', i <= rail.last));
      const fc = rail.last >= 0 ? RAIL[rail.last % RAIL.length] : '';
      if (fc !== railC) { railC = fc; ol.style.setProperty('--al-fc', fc); }
    }
    late.forEach((f) => f.classList.add('al-in'));
    turns.forEach(([p, t]) => { p.style.transform = `perspective(1000px) rotateX(${(t * 6).toFixed(2)}deg)`; });
    // узкий экран: роспись уходит вверх чуть быстрее слов
    const hy = heroH ? y - hero.offsetTop : 0;
    if (heroH && hmark && hy < heroH + 200) hmark.style.translate = `0 ${(-Math.max(0, hy) * 0.08).toFixed(1)}px`;
    if (fine) kick();
  }
  const onScroll = () => { if (!sTick) { sTick = true; requestAnimationFrame(scrollFrame); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { dotsAt = null; onScroll(); }, { passive: true });
  addEventListener('load', () => { dotsAt = null; onScroll(); });
  d.addEventListener('visibilitychange', () => { if (!d.hidden) kick(); });
  wide.addEventListener('change', () => {
    [htext, hmark].forEach((el) => { if (el) el.style.translate = ''; });
    phones.forEach((p) => { p.style.transform = ''; });
    if (tiltEl) { tiltEl.style.transform = ''; tiltEl = null; }
    S.tx = S.ty = S.mx = S.my = 0;
    dotsAt = null;
    onScroll();
  });
  onScroll();

  // Для js/alive2.js: закрепить цвет сайта за приложением (или вернуть «авто») и узнать текущий цвет
  window.AivoAlive = {
    colors: C,
    lock(k) {
      lockKey = C[k] ? k : null;
      color = null;                                   // перекрасить заново, даже если цвет совпал
      if (lockKey) setHeroKey(lockKey);
      paint(lockKey ? C[lockKey] : (inHeroZone ? C[heroKey] : zoneC));
    },
    color: () => color || C.scan,
  };
})();
