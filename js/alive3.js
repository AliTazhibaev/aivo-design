// Aivo Design: третий слой, для заказчика.
// 1) «Соберите своё приложение»: человек выбирает, для чего приложение, разделы, название, цвет,
//    телефоны и языки; в рамке iPhone на глазах собирается пример экрана, кнопка WhatsApp получает готовое описание.
//    Цифры на примере экрана выдуманы только как пример и подписаны так под телефоном.
// 2) Телефон: нижняя полоса «Написать Али», когда на экране нет своей кнопки WhatsApp.
(() => {
  const d = document;
  const $ = (s, r = d) => r.querySelector(s);
  const $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const e = d.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const WA = 'https://wa.me/996990551884?text=';

  // ── 1) Конструктор
  const sec = $('#build'), box = $('#build [data-build]');
  const IND = {
    furniture: { label: 'Мебельный цех', of: 'мебельного цеха', name: 'Цех', card: ['Заказы в работе', '8'], feats: [
      ['Заказы', 'Кухня 3,2 м: распил'], ['Детали по QR', 'Наведите камеру на этикетку'], ['Склад', 'ЛДСП белый: 14 листов'], ['Сборщики', 'Сегодня 2 выезда'], ['Деньги', 'Предоплаты и долги']] },
    shop: { label: 'Магазин', of: 'магазина', name: 'Магазин', card: ['Продажи сегодня', '23'], feats: [
      ['Товары', 'Поиск по названию и коду'], ['Продажи', 'Чек за пару касаний'], ['Склад', 'Что заканчивается'], ['Клиенты', 'История покупок'], ['Доставка', 'Адрес и статус']] },
    service: { label: 'Запись на услуги', of: 'записи клиентов', name: 'Запись', card: ['Записей на сегодня', '6'], feats: [
      ['Запись', 'Свободное время на неделю'], ['Мастера', 'График каждого'], ['Клиенты', 'Телефон и история'], ['Напоминания', 'Клиенту за день до визита'], ['Касса', 'Оплаты за день']] },
    self: { label: 'Для себя', of: 'себя', name: 'Мои дела', card: ['Потрачено за неделю', '4 200 с'], feats: [
      ['Запись голосом', 'Скажите «600 за еду»'], ['Деньги', 'Траты по категориям'], ['Дела', 'Список на сегодня'], ['Цели', 'Копим на отпуск'], ['Семья', 'Общий бюджет']] },
  };
  const COLS = { scan: ['#00D4AA', '#04231C', 'Бирюзовый'], diary: ['#7FB2EE', '#08172E', 'Голубой'], quran: ['#D9B45F', '#0B3324', 'Золотой'], cut: ['#F0956A', '#1F0D04', 'Терракота'], pro: ['#2A2A2E', '#F2F2F0', 'Графит'] };

  if (sec && box) {
    const S = { ind: 'furniture', feats: new Set([0, 1, 2]), name: '', col: COLS[d.documentElement.dataset.tint] ? d.documentElement.dataset.tint : 'scan' };
    let uid = 0;
    const chip = (type, name, value, text, checked, extra) => {
      const l = el('label', 'b-chip' + (extra ? ' ' + extra : ''));
      const i = el('input'); i.type = type; i.name = name; i.value = value; i.checked = !!checked;
      const s = el('span', '', text);
      l.append(i, s);
      return l;
    };
    const group = (legend, items) => {
      const fs = el('fieldset');
      fs.append(el('legend', '', legend));
      const w = el('div', 'b-chips'); w.append(...items); fs.append(w);
      return fs;
    };

    // форма
    const form = el('form', 'b-form');
    form.setAttribute('aria-label', 'Соберите своё приложение');
    const gInd = group('Для чего', Object.entries(IND).map(([k, v]) => chip('radio', 'ind', k, v.label, k === S.ind, 'b-big')));
    const gFeat = group('Что внутри', []);
    const nameId = 'b-name-' + (++uid);
    const gName = el('div');
    const nl = el('label', 'b-lbl', 'Название, можно позже'); nl.htmlFor = nameId;
    const ni = el('input'); ni.type = 'text'; ni.id = nameId; ni.name = 'name'; ni.maxLength = 28; ni.autocomplete = 'off';
    gName.append(nl, ni);
    const gCol = group('Цвет', Object.entries(COLS).map(([k, v]) => {
      const c = chip('radio', 'col', k, '', k === S.col, 'b-sw');
      c.style.setProperty('--c', v[0]);
      c.querySelector('input').setAttribute('aria-label', v[2]);
      return c;
    }));
    const gWhere = group('Где', [['iPhone', 1], ['Android', 1], ['браузер', 0]].map(([v, on]) => chip('checkbox', 'where', v, v === 'браузер' ? 'Браузер' : v, on)));
    const gLang = group('Языки', [['русский', 1], ['кыргызский', 0], ['турецкий', 0]].map(([v, on]) => chip('checkbox', 'lang', v, v[0].toUpperCase() + v.slice(1), on)));
    const send = el('div', 'b-send');
    const cta = $('.btn', box) || el('a', 'btn');
    cta.textContent = 'Отправить в WhatsApp';
    const msg = el('p', 'b-msg');
    send.append(cta, msg);
    form.append(gInd, gFeat, gName, gCol, gWhere, gLang, send);
    form.addEventListener('submit', (e) => e.preventDefault());
    box.replaceChildren(form);

    // телефон: рамка как у Aivo Pro (светлый экран), внутри макет
    const fig = el('figure', 'bphone');
    const src = $('#app-pro .fig .phone-frame') || $('.step .fig .phone-frame');
    const shell = src ? src.cloneNode(true) : el('div', 'phone-frame lt');
    shell.removeAttribute('data-ui');
    $$('.al-glare', shell).forEach((g) => g.remove());
    const shots = $('.shots', shell) || shell;
    const app = el('div', 'a3-app');
    app.setAttribute('aria-hidden', 'true');
    const top = el('div', 'a3-top');
    const ico = el('span', 'a3-ico');
    ico.innerHTML = '<svg class="sig" aria-hidden="true"><use href="#s"/></svg>';
    const tt = el('div'); const nm = el('b', 'a3-name'); const sb = el('span', 'a3-sub'); tt.append(nm, sb);
    top.append(ico, tt);
    const card = el('div', 'a3-card'); const cs = el('span'); const cb = el('b'); card.append(cs, cb);
    const rows = el('div', 'a3-rows');
    const tabs = el('div', 'a3-tabs');
    app.append(top, card, rows, tabs);
    shots.replaceChildren(app);
    shell.setAttribute('role', 'img');
    fig.append(shell, el('figcaption', '', 'Пример экрана. Настоящий рисую под вашу задачу.'));
    sec.append(fig);

    const fillFeats = () => {
      const w = $('.b-chips', gFeat);
      w.replaceChildren(...IND[S.ind].feats.map(([t], i) => chip('checkbox', 'feat', String(i), t, S.feats.has(i))));
    };
    let shown = new Map();                          // строка макета по номеру раздела
    const paintPhone = (pop) => {
      const v = IND[S.ind], c = COLS[S.col];
      sec.style.setProperty('--acc', c[0]); sec.style.setProperty('--acc-ink', c[1]);
      const title = S.name || v.name;
      nm.textContent = title;
      const where = [...form.querySelectorAll('input[name="where"]:checked')].map((i) => i.value === 'браузер' ? 'Браузер' : i.value);
      sb.textContent = where.length ? where.join(', ') : v.label;
      cs.textContent = v.card[0]; cb.textContent = v.card[1];
      const want = [...S.feats].sort((a, b) => a - b);
      const next = new Map();
      const kids = want.map((i) => {
        let r = shown.get(i);
        if (!r) {
          const [t, s] = v.feats[i];
          r = el('div', 'a3-row new');
          const ic = el('i', '', t[0]); const tx = el('div'); tx.append(el('b', '', t), el('small', '', s));
          r.append(ic, tx);
          r.addEventListener('animationend', () => r.classList.remove('new'), { once: true });
        }
        next.set(i, r);
        return r;
      });
      rows.replaceChildren(...(kids.length ? kids : [el('p', 'a3-empty', 'Выберите разделы')]));
      shown = next;
      // нижняя панель вкладок, как в настоящем приложении: до четырёх выбранных разделов
      tabs.replaceChildren(...want.slice(0, 4).map((i, n) => {
        const tb = el('span', n === 0 ? 'on' : '');
        tb.append(el('i', '', v.feats[i][0][0]), el('small', '', v.feats[i][0].split(' ')[0]));
        return tb;
      }));
      shell.setAttribute('aria-label', `Пример экрана приложения «${title}»: ${want.map((i) => v.feats[i][0]).join(', ') || 'разделы не выбраны'}`);
      if (pop) { card.classList.remove('a3-pop'); void card.offsetWidth; card.classList.add('a3-pop'); }
    };
    const text = () => {
      const v = IND[S.ind];
      const fd = new FormData(form);
      const feats = [...S.feats].sort((a, b) => a - b).map((i) => v.feats[i][0]);
      const lines = ['Здравствуйте! Собрал приложение на aivodesign.site.', `Название: ${S.name || v.name}.`, `Для: ${v.of}.`];
      if (feats.length) lines.push(`Разделы: ${feats.join(', ')}.`);
      const where = fd.getAll('where'); if (where.length) lines.push(`Где: ${where.join(', ')}.`);
      const langs = fd.getAll('lang'); if (langs.length) lines.push(`Языки: ${langs.join(', ')}.`);
      return lines.join('\n');
    };
    const update = (pop) => {
      paintPhone(pop);
      const s = text();
      msg.replaceChildren('Уйдёт сообщение:\n', el('b', '', s));
      cta.href = WA + encodeURIComponent(s);
    };
    form.addEventListener('change', (e) => {
      const t = e.target;
      if (t.name === 'ind') { S.ind = t.value; S.feats = new Set([0, 1, 2]); shown = new Map(); ni.placeholder = IND[S.ind].name; fillFeats(); update(true); return; }
      if (t.name === 'feat') { const i = +t.value; if (t.checked) S.feats.add(i); else S.feats.delete(i); }
      if (t.name === 'col') S.col = t.value;
      update(t.name === 'col');
    });
    ni.addEventListener('input', () => { S.name = ni.value.trim(); update(false); });
    ni.placeholder = IND[S.ind].name;
    fillFeats();
    update(false);

    // цвет сайта из js/alive2.js подхватываем, пока человек сам не выбрал цвет здесь
    let ownCol = false;
    gCol.addEventListener('change', () => { ownCol = true; });
    new MutationObserver(() => {
      const k = d.documentElement.dataset.tint;
      if (ownCol || !COLS[k]) return;
      S.col = k; const r = form.querySelector(`input[name="col"][value="${k}"]`); if (r) r.checked = true;
      update(true);
    }).observe(d.documentElement, { attributes: true, attributeFilter: ['data-tint'] });
  }

  // ── 2) Нижняя полоса «Написать» на телефоне
  const hero = $('.hero');
  if (hero && 'IntersectionObserver' in window) {
    const bar = el('a', 'a3-bar');
    bar.href = WA + encodeURIComponent('Здравствуйте, пишу с сайта Aivo Design');
    const t = el('span'); t.append(el('b', '', 'Написать Али'), d.createTextNode('Отвечаю сам, по-русски и по-кыргызски'));
    bar.append(t, el('em', '', 'WhatsApp'));
    bar.setAttribute('aria-label', 'Написать Али в WhatsApp');
    d.body.append(bar);
    const busy = new Set();
    let heroOn = true, inBuild = false;
    const plain = bar.href, bt = t.firstChild, bs = t.lastChild, be = bar.lastChild;
    const sync = () => {
      bar.classList.toggle('on', !heroOn && busy.size === 0);
      // внутри конструктора полоса отправляет собранное описание: кнопка внизу формы далеко
      bt.textContent = inBuild ? 'Собрали? Отправьте' : 'Написать Али';
      bs.textContent = inBuild ? 'Описание уйдёт в WhatsApp как есть' : 'Отвечаю сам, по-русски и по-кыргызски';
      be.textContent = inBuild ? 'Отправить' : 'WhatsApp';
      bar.setAttribute('aria-label', inBuild ? 'Отправить собранное описание в WhatsApp' : 'Написать Али в WhatsApp');
    };
    const sendCta = $('#build .b-send .btn');
    bar.addEventListener('click', () => { bar.href = inBuild && sendCta ? sendCta.href : plain; });
    const bsec = $('#build');
    if (bsec) new IntersectionObserver(([e]) => { inBuild = e.isIntersecting; sync(); }, { rootMargin: '-30% 0px -30% 0px' }).observe(bsec);
    new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; sync(); }).observe(hero);
    // там, где есть своя кнопка WhatsApp, полоса уходит
    const own = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) busy.add(e.target); else busy.delete(e.target); }); sync(); });
    $$('#build .b-send, .order, .contact, .foot').forEach((x) => own.observe(x));
  }
})();
