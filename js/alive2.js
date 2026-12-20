// Aivo Design: второй «живой» слой поверх js/alive.js.
// 1) Перо: за курсором на первом экране тянется чернильный след цветом текущего приложения.
// 2) Цвет сайта: человек выбирает приложение, сайт перекрашивается; выбор хранится только в localStorage
//    этого браузера и только после нажатия.
// 3) Конструктор заказа: для чего, где, языки, пара слов о задаче; кнопка WhatsApp получает готовое сообщение.
// 4) Подвал: буквы «Aivo Design» поднимаются под мышью, волной от касания.
// 5) Звук щелчков: выключен, пока человек сам не включит.
// 6) Пасхалка: код Konami или пять щелчков по знаку в шапке, роспись расписывается заново.
(() => {
  const d = document, root = d.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = !reduce && matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, r = d) => r.querySelector(s);
  const $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const A = () => window.AivoAlive;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* без хранилища просто не запоминаем */ } },
  };
  root.classList.add('al2');

  const KEYS = ['scan', 'quran', 'diary', 'pro', 'cut'];
  const NAMES = { scan: 'Aivo Scan', quran: 'Aivo Quran', diary: 'Aivo Diary', pro: 'Aivo Pro', cut: 'Aivo Cut' };
  const COL = { scan: '#00D4AA', diary: '#7FB2EE', quran: '#D9B45F', pro: '#F1F0EC', cut: '#F0956A' };

  // ── 5) Звук щелчков: короткий тихий тон, собирается в браузере, без файлов
  let sound = store.get('aivo-sound') === 'on', ctx = null;
  function tick(pitch = 1) {
    if (!sound) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(1700 * pitch, t);
      o.frequency.exponentialRampToValueAtTime(850 * pitch, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.045, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.08);
    } catch (e) { /* звук не обязателен */ }
  }
  d.addEventListener('pointerdown', (e) => {
    if (!sound || e.button > 0) return;
    const t = e.target.closest && e.target.closest('a, button, .al2-chip');
    if (t && !t.classList.contains('al2-sw') && !t.classList.contains('al2-chip')) tick(1);
  }, { passive: true });
  const legal = $('.foot .legal');
  if (legal) {
    const b = Object.assign(d.createElement('button'), { type: 'button', className: 'al2-snd' });
    const show = () => { b.textContent = sound ? 'Звук щелчков: включён' : 'Звук щелчков: выключен'; b.setAttribute('aria-pressed', String(sound)); };
    show();
    b.addEventListener('click', () => { sound = !sound; store.set('aivo-sound', sound ? 'on' : null); show(); tick(1.2); });
    const top = legal.querySelector('a[href="#top"]');
    legal.insertBefore(b, top || null);
  }

  // ── 2) Цвет сайта
  let tint = KEYS.includes(store.get('aivo-tint')) ? store.get('aivo-tint') : null;
  const applyTint = (k) => {
    tint = k;
    if (k) root.dataset.tint = k; else delete root.dataset.tint;
    if (A()) A().lock(k);
    $$('.al2-tint [data-k]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.k || null) === k)));
  };
  const acts = $('.hero .acts');
  if (acts) {
    const box = d.createElement('div');
    box.className = 'al2-tint';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-labelledby', 'al2-tint-t');
    box.dataset.load = '';
    box.style.setProperty('--d', '420ms');
    const label = Object.assign(d.createElement('span'), { className: 'al2-tint__t', id: 'al2-tint-t', textContent: 'Цвет сайта' });
    const auto = Object.assign(d.createElement('button'), { type: 'button', className: 'al2-auto', textContent: 'Авто' });
    auto.dataset.k = '';
    auto.setAttribute('aria-label', 'Авто: цвет меняется по приложениям');
    box.append(label, auto);
    KEYS.forEach((k, i) => {
      const b = Object.assign(d.createElement('button'), { type: 'button', className: 'al2-sw' });
      b.dataset.k = k;
      b.style.setProperty('--sw', COL[k]);
      b.setAttribute('aria-label', `Цвет ${NAMES[k]}`);
      b.addEventListener('click', () => { tick(0.8 + i * 0.12); });
      box.append(b);
    });
    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-k]');
      if (!b) return;
      const k = b.dataset.k || null;
      applyTint(k);
      store.set('aivo-tint', k);
    });
    acts.after(box);
  }
  applyTint(tint);

  // ── 1) Перо за курсором на первом экране (мышь и перо планшета)
  const hero = $('.hero');
  if (hero && !reduce && matchMedia('(any-pointer: fine)').matches && 'HTMLCanvasElement' in window) {
    const cv = d.createElement('canvas');
    cv.className = 'al2-ink';
    cv.setAttribute('aria-hidden', 'true');
    const sky = $('.al-sky', hero);
    if (sky) sky.after(cv); else hero.prepend(cv);
    const g = cv.getContext('2d');
    const pts = [];
    const LIFE = 900;
    let W = 0, H = 0, dpr = 1, on = false, vis = true;
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    };
    size();
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(hero); else addEventListener('resize', size);
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { vis = e.isIntersecting; }).observe(hero);
    const frame = () => {
      const now = performance.now();
      while (pts.length && now - pts[0].t > LIFE) pts.shift();
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, cv.width, cv.height);
      if (pts.length > 1) {
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.lineCap = 'round'; g.lineJoin = 'round';
        g.strokeStyle = A() ? A().color() : COL.scan;
        for (let i = 1; i < pts.length; i++) {
          const a = pts[i - 1], b = pts[i];
          const life = 1 - (now - b.t) / LIFE;
          if (life <= 0) continue;
          g.globalAlpha = 0.55 * life;
          g.lineWidth = b.w * (0.35 + 0.65 * life);
          g.beginPath();
          const ma = i > 1 ? { x: (pts[i - 2].x + a.x) / 2, y: (pts[i - 2].y + a.y) / 2 } : a;
          g.moveTo(ma.x, ma.y);
          g.quadraticCurveTo(a.x, a.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
          g.stroke();
        }
        g.globalAlpha = 1;
      }
      if (pts.length && !d.hidden) requestAnimationFrame(frame); else { on = false; g.clearRect(0, 0, cv.width, cv.height); }
    };
    hero.addEventListener('pointermove', (e) => {
      if ((e.pointerType !== 'mouse' && e.pointerType !== 'pen') || !vis) return;
      const r = cv.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top, last = pts[pts.length - 1];
      const now = performance.now();
      // перо: медленно толще, быстро тоньше, как у росписи
      const v = last ? Math.hypot(x - last.x, y - last.y) / Math.max(1, now - last.t) : 0;
      if (last && Math.hypot(x - last.x, y - last.y) < 2) return;
      pts.push({ x, y, t: now, w: clamp(11 - v * 3.2, 2.5, 11) });
      if (pts.length > 48) pts.shift();
      if (!on) { on = true; requestAnimationFrame(frame); }
    }, { passive: true });
  }

  // ── 3) Конструктор заказа: готовое сообщение в WhatsApp
  const ohead = $('.order .ohead');
  const waBtns = $$('.order .ohead .btn, .order .btn2');
  if (ohead && waBtns.length) {
    const WA = 'https://wa.me/996990551884?text=';
    const form = d.createElement('form');
    form.className = 'al2-build';
    form.setAttribute('aria-label', 'Собрать заявку на приложение');
    const group = (legend, name, type, items) => {
      const fs = d.createElement('fieldset');
      fs.append(Object.assign(d.createElement('legend'), { textContent: legend }));
      const wrap = Object.assign(d.createElement('div'), { className: 'al2-chips' });
      items.forEach(([value, text]) => {
        const l = Object.assign(d.createElement('label'), { className: 'al2-chip' });
        const i = Object.assign(d.createElement('input'), { type, name, value });
        l.append(i, Object.assign(d.createElement('span'), { textContent: text }));
        wrap.append(l);
      });
      fs.append(wrap);
      return fs;
    };
    form.append(
      group('Для чего', 'for', 'radio', [['для бизнеса', 'Для бизнеса'], ['для себя', 'Для себя или семьи']]),
      group('Где', 'where', 'checkbox', [['iPhone', 'iPhone'], ['Android', 'Android'], ['браузер', 'Браузер']]),
      group('Языки', 'lang', 'checkbox', [['русский', 'Русский'], ['кыргызский', 'Кыргызский'], ['турецкий', 'Турецкий']]),
    );
    const tl = Object.assign(d.createElement('label'), { className: 'al2-lbl', htmlFor: 'al2-task', textContent: 'Коротко о задаче' });
    const task = Object.assign(d.createElement('input'), { type: 'text', id: 'al2-task', name: 'task', maxLength: 160, autocomplete: 'off', placeholder: 'Например, учёт заказов цеха' });
    const tw = d.createElement('div'); tw.append(tl, task);
    const msg = Object.assign(d.createElement('p'), { className: 'al2-msg' });
    form.append(tw, msg);
    form.addEventListener('submit', (e) => e.preventDefault());

    const text = () => {
      const fd = new FormData(form);
      const forWhat = fd.get('for'), where = fd.getAll('where'), langs = fd.getAll('lang');
      const t = String(fd.get('task') || '').trim();
      let s = 'Здравствуйте! Хочу приложение' + (forWhat ? ` ${forWhat}` : '') + '.';
      if (where.length) s += ` Где: ${where.join(', ')}.`;
      if (langs.length) s += ` Языки: ${langs.join(', ')}.`;
      if (t) s += ` Задача: ${t.replace(/[.\s]+$/, '')}.`;
      return s;
    };
    const update = () => {
      const s = text();
      msg.replaceChildren('Сообщение: ', Object.assign(d.createElement('b'), { textContent: s }));
      waBtns.forEach((b) => { b.href = WA + encodeURIComponent(s); });
    };
    form.addEventListener('change', (e) => { if (e.target.closest('.al2-chip')) tick(e.target.checked ? 1.25 : 0.9); update(); });
    form.addEventListener('input', update);
    const p = $('p', ohead);
    if (p) p.after(form); else ohead.append(form);
    update();
  }

  // ── 4) Буквы подвала
  const name = $('.foot .name'), foot = $('.foot');
  let letters = [];
  if (name && !reduce) {
    const txt = name.textContent;
    name.replaceChildren(...[...txt].map((ch, i) => {
      if (ch === ' ') return d.createTextNode(' ');
      const s = Object.assign(d.createElement('span'), { className: 'al2-l', textContent: ch });
      s.style.setProperty('--i', i);
      return s;
    }));
    letters = $$('.al2-l', name);
  }
  const wave = () => {
    if (!name || reduce) return;
    name.classList.remove('al2-wave'); void name.offsetWidth; name.classList.add('al2-wave');
    setTimeout(() => name.classList.remove('al2-wave'), 1600);
  };
  if (letters.length) {
    name.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') wave(); }, { passive: true });
    if (fine && foot) {
      let em = 100, cx = [], lift = letters.map(() => 0), target = letters.map(() => 0), run = false, px = -1e4, py = -1e4, inside = false;
      const measure = () => { em = parseFloat(getComputedStyle(name).fontSize) || 100; cx = letters.map((l) => { const r = l.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width]; }); };
      const step = () => {
        let moving = false;
        letters.forEach((l, i) => {
          const [x, y, w] = cx[i] || [0, 0, 1];
          const dx = px - x, dy = py - y;
          const f = inside ? Math.exp(-(dx * dx) / (2 * (w * 1.1) ** 2)) * clamp(1 - Math.abs(dy) / (em * 1.6), 0, 1) : 0;
          target[i] = -f * em * 0.12;
          lift[i] += (target[i] - lift[i]) * 0.16;
          if (Math.abs(target[i] - lift[i]) > 0.1) moving = true;
          l.style.translate = `0 ${lift[i].toFixed(1)}px`;
        });
        if (moving && !d.hidden) requestAnimationFrame(step); else run = false;
      };
      const go = () => { if (!run) { run = true; requestAnimationFrame(step); } };
      foot.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { inside = true; measure(); } }, { passive: true });
      foot.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; if (!inside) { inside = true; measure(); } px = e.clientX; py = e.clientY; go(); }, { passive: true });
      foot.addEventListener('pointerleave', () => { inside = false; go(); }, { passive: true });
      addEventListener('scroll', () => { if (inside) measure(); }, { passive: true });
    }
  }

  // ── 6) Пасхалка
  const toast = Object.assign(d.createElement('div'), { className: 'al2-toast' });
  toast.setAttribute('role', 'status');
  d.body.append(toast);
  let partyOn = false;
  function party() {
    if (partyOn) return;
    partyOn = true;
    const toTop = () => { if (window.Stage && Stage.lenis) Stage.lenis.scrollTo(0); else scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); };
    if (scrollY > 10) toTop();
    toast.textContent = 'Пять приложений, одна роспись. Её ставит сам Али.';
    requestAnimationFrame(() => toast.classList.add('on'));
    tick(1.5);
    if (!reduce) {
      root.classList.add('al2-party');
      let n = 0;
      const spin = setInterval(() => {
        if (A()) A().lock(KEYS[n % KEYS.length]);
        tick(0.8 + (n % KEYS.length) * 0.12);
        if (++n >= 10) { clearInterval(spin); applyTint(tint); }
      }, 260);
      const mbox = $('.mbox');
      setTimeout(() => {
        if (mbox) { mbox.classList.remove('al2-redraw'); void mbox.offsetWidth; mbox.classList.add('al2-redraw'); setTimeout(() => mbox.classList.remove('al2-redraw'), 1800); }
        wave();
      }, scrollY > 10 ? 900 : 0);
    }
    setTimeout(() => { toast.classList.remove('on'); root.classList.remove('al2-party'); partyOn = false; }, 4200);
  }
  const CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
  let at = 0;
  addEventListener('keydown', (e) => {
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    at = e.code === CODE[at] ? at + 1 : (e.code === CODE[0] ? 1 : 0);
    if (at === CODE.length) { at = 0; party(); }
  });
  const wm = $('.top .wm');
  if (wm) {
    let clicks = [];
    wm.addEventListener('click', () => {
      const now = Date.now();
      clicks = clicks.filter((t) => now - t < 2000); clicks.push(now);
      if (clicks.length >= 5) { clicks = []; party(); }
    });
  }
})();
