// Aivo Design: раздел «Примерьте на своё дело».
// Человек выбирает, что сделать (приложение или сайт), дело и название, и в телефоне работает ЕГО пример: всё нажимается.
// Пока его не тронули, телефон один раз показывает себя сам. Выбор хранится только в адресе после # (на сервер не уходит).
(() => {
  const d = document, $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const el = (t, c, x) => { const e = d.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const sec = $('#build'), src = $('.card.k-pro .phone-frame'); if (!sec || !src) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, WA = 'https://wa.me/996990551884?text=';
  const P = { // значки: одна линия, одна толщина
    home: 'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z', list: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01', scan: 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 12h8',
    box: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8', people: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20c0-3.5 2.500-6 6-6s6 2.500 6 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3 2.800 3 5.500', money: 'M4 7h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 7l11-3v3M16 13h.01',
    cal: 'M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM4 11h16M8 3v4M16 3v4', bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4', mic: 'M12 4a2.500 2.500 0 0 1 2.500 2.500v5a2.500 2.500 0 0 1-5 0v-5A2.500 2.500 0 0 1 12 4zM6 11.500a6 6 0 0 0 12 0M12 17.500V21', goal: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    truck: 'M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', cup: 'M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 5h-2M8 3v2M12 3v2', lock: 'M7 11h10a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', plus: 'M12 5v14M5 12h14', check: 'M5 12.500l4.500 4.500L19 7.500'
  };
  const ic = (n) => { const s = d.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = d.createElementNS(s.namespaceURI, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', P[n]); s.append(p); return s; };
  const COLS = { scan: ['#00D4AA', '#04231C', 'Бирюзовый'], diary: ['#7FB2EE', '#08172E', 'Голубой'], quran: ['#D9B45F', '#23190A', 'Золотой'], cut: ['#F0956A', '#1F0D04', 'Терракота'], pro: ['#2A2A2E', '#F2F2F0', 'Графит'] };
  // раздел: [название, короткое имя вкладки, значок, вид экрана, данные]
  const WEEK = [['Пн', 38], ['Вт', 54], ['Ср', 31], ['Чт', 72], ['Пт', 88], ['Сб', 64], ['Вс', 20]];
  const IND = {
    furniture: { label: 'Мебельный цех', of: 'мебельного цеха', name: 'Кухни Асан', col: 'scan', card: ['Заказы в работе', 8, 'Два сдаём на этой неделе'], feats: [
      ['Заказы', 'Заказы', 'list', 'list', { st: ['Замер', 'Распил', 'Сборка', 'Готово'], rows: [['Кухня, 3,2 м', 'Айгуль', 1], ['Шкаф-купе', 'Марат', 2], ['Детская', 'Нурлан', 0], ['Прихожая', 'Елена', 2]], add: ['Гардеробная', 'Новый клиент'] }],
      ['Детали по QR', 'Детали', 'scan', 'scan', {}],
      ['Склад', 'Склад', 'box', 'stock', [['ЛДСП белый', 14, 'листов', 40], ['ЛДСП дуб', 5, 'листов', 40], ['Петли', 120, 'шт', 200], ['Кромка', 60, 'м', 300]]],
      ['Сборщики', 'Люди', 'people', 'people', { on: 'На выезде', off: 'В цехе', rows: [['Бакыт', 'Сборщик', 1], ['Тимур', 'Сборщик', 0], ['Эрлан', 'Распил', 0], ['Данияр', 'Установка', 1]] }],
      ['Деньги', 'Деньги', 'money', 'money', { k: 1000, rows: [['Предоплата, кухня', '+45 000'], ['ЛДСП, 10 листов', '−38 000'], ['Доплата, шкаф', '+22 000']] }]] },
    shop: { label: 'Магазин', of: 'магазина', name: 'Лавка', col: 'diary', card: ['Продажи сегодня', 23, 'На 18 400 сом'], feats: [
      ['Заказы', 'Заказы', 'list', 'list', { st: ['Новый', 'Собран', 'В пути', 'Вручён'], rows: [['Заказ № 214', 'Бекзат, 3 товара', 0], ['Заказ № 213', 'Алина, 1 товар', 2], ['Заказ № 212', 'Руслан, 5 товаров', 1], ['Заказ № 211', 'Жанара, 2 товара', 2]], add: ['Заказ № 215', 'Новый покупатель'] }],
      ['Товары и остатки', 'Товары', 'box', 'stock', [['Чай чёрный', 32, 'пачек', 60], ['Мёд горный', 6, 'банок', 40], ['Орехи', 18, 'кг', 30], ['Курага', 9, 'кг', 30]]],
      ['Доставка', 'Доставка', 'truck', 'people', { on: 'Везёт заказ', off: 'Свободен', rows: [['Азамат', 'Центр', 1], ['Илья', 'Юг', 0], ['Самат', 'Восток', 1]] }],
      ['Касса', 'Касса', 'money', 'money', { k: 100, rows: [['Продажа, 3 товара', '+1 450'], ['Продажа, чай', '+320'], ['Поставщик', '−6 000']] }],
      ['Напоминания', 'Сигналы', 'bell', 'toggles', [['Товар заканчивается', 'Когда осталось меньше пяти', 1], ['Новый заказ', 'Сразу на телефон', 1], ['Итоги дня', 'Каждый вечер в 21:00', 0]]]] },
    service: { label: 'Салон', of: 'салона и записи клиентов', name: 'Салон Айпери', col: 'cut', card: ['Записей сегодня', 6, 'Ближайшая в 11:30'], feats: [
      ['Запись', 'Запись', 'cal', 'slots', {}],
      ['Мастера', 'Мастера', 'people', 'people', { on: 'Занята', off: 'Свободна', rows: [['Айпери', 'Стрижка', 1], ['Диана', 'Маникюр', 0], ['Нургуль', 'Окрашивание', 1]] }],
      ['Клиенты', 'Клиенты', 'list', 'list', { st: ['Записан', 'Пришёл', 'Оплатил'], rows: [['Мээрим', 'Стрижка, 11:30', 0], ['Ольга', 'Маникюр, 12:00', 0], ['Сезим', 'Окрашивание, 10:00', 1]], add: ['Новый клиент', 'Укладка, 16:00'] }],
      ['Напоминания', 'Сигналы', 'bell', 'toggles', [['За день до визита', 'Сообщение клиенту', 1], ['За час до визита', 'Сообщение клиенту', 0], ['Отмена записи', 'Сразу мастеру', 1]]],
      ['Касса', 'Касса', 'money', 'money', { k: 100, rows: [['Стрижка', '+900'], ['Маникюр', '+1 200'], ['Краска', '−2 400']] }]] },
    cafe: { label: 'Кафе', of: 'кафе', name: 'Кофейня', col: 'quran', card: ['Заказов на кухне', 5, 'Самый долгий ждёт 9 минут'], feats: [
      ['Заказы', 'Заказы', 'cup', 'list', { st: ['Принят', 'Готовим', 'Готов', 'Отдан'], rows: [['Стол 4', 'Лагман, чай', 1], ['Стол 2', 'Капучино, чизкейк', 2], ['С собой', 'Два латте', 0], ['Стол 7', 'Плов, салат', 1]], add: ['Стол 5', 'Американо'] }],
      ['Брони', 'Брони', 'cal', 'slots', {}],
      ['Продукты', 'Продукты', 'box', 'stock', [['Зерно', 7, 'кг', 20], ['Молоко', 24, 'л', 40], ['Мука', 15, 'кг', 50], ['Сахар', 4, 'кг', 25]]],
      ['Смена', 'Смена', 'people', 'people', { on: 'На смене', off: 'Выходной', rows: [['Кубат', 'Повар', 1], ['Вера', 'Бариста', 1], ['Адель', 'Официант', 0]] }],
      ['Касса', 'Касса', 'money', 'money', { k: 100, rows: [['Стол 4', '+780'], ['Два латте', '+360'], ['Молоко', '−1 900']] }]] },
    self: { label: 'Для себя', of: 'себя', name: 'Мои дела', col: 'pro', card: ['Потрачено за неделю, сом', 4200, 'Меньше, чем на прошлой'], feats: [
      ['Запись голосом', 'Голос', 'mic', 'voice', [['600 за еду', 'Еда', '600'], ['150 на такси', 'Такси', '150'], ['1 200 за интернет', 'Интернет', '1 200']]],
      ['Дела', 'Дела', 'list', 'list', { st: ['Надо', 'Сделано'], rows: [['Позвонить маме', 'Сегодня', 0], ['Оплатить свет', 'До пятницы', 0], ['Купить подарок', 'Выходные', 1]], add: ['Новое дело', 'Завтра'] }],
      ['Деньги', 'Деньги', 'money', 'money', { k: 10, rows: [['Еда', '−600'], ['Такси', '−150'], ['Зарплата', '+48 000']] }],
      ['Цели', 'Цели', 'goal', 'goals', [['Отпуск', 62, 'сом', 100], ['Новый телефон', 35, 'сом', 100]]],
      ['Напоминания', 'Сигналы', 'bell', 'toggles', [['Лекарство', 'Каждый день в 9:00', 1], ['Полить цветы', 'По субботам', 1], ['Итоги месяца', 'Первого числа', 0]]]] }
  };
  // тот же выбор дела, но сайт: заголовок, подпись, кнопка, карточки [имя, подпись, значок], ответ на заявку, вопросы, о нас, пять разделов
  const SITE = {
    furniture: { h: 'Кухни и шкафы на заказ', p: 'Приедем на замер, нарисуем проект и соберём.', go: 'Оставить заявку', ok: 'Заявка принята', secs: ['Наши работы', 'Заявка', 'Вопросы', 'О нас', 'Адрес'], items: [['Кухня', 'Угловая, до потолка', 'cup'], ['Шкаф-купе', 'В прихожую', 'box'], ['Детская', 'Кровать и стол', 'home'], ['Гардеробная', 'Открытые полки', 'list']], qa: [['Приедете на замер?', 'Да, выберите удобный день в заявке.'], ['Можно по своему эскизу?', 'Да, пришлите фото или рисунок.']], about: 'Делаем мебель под размер вашей комнаты: от замера до установки.' },
    shop: { h: 'Мёд, чай и орехи с доставкой', p: 'Выберите товары и оставьте заказ.', go: 'Заказать', ok: 'Заказ принят', secs: ['Товары', 'Заказ', 'Вопросы', 'О нас', 'Адрес'], items: [['Чай чёрный', 'Листовой', 'cup'], ['Мёд горный', 'Банка', 'box'], ['Орехи', 'На вес', 'goal'], ['Курага', 'На вес', 'goal']], qa: [['Как получить заказ?', 'Курьером или забрать самому.'], ['Можно вернуть товар?', 'Напишите нам, и мы всё решим.']], about: 'Небольшая лавка: привозим то, что едим сами.' },
    service: { h: 'Стрижка, маникюр, окрашивание', p: 'Выберите услугу и запишитесь за минуту.', go: 'Записаться', ok: 'Вы записаны', secs: ['Услуги', 'Запись', 'Вопросы', 'Мастера', 'Адрес'], items: [['Стрижка', 'Айпери', 'people'], ['Маникюр', 'Диана', 'goal'], ['Окрашивание', 'Нургуль', 'cup'], ['Укладка', 'Айпери', 'people']], qa: [['Можно перенести запись?', 'Да, напишите нам до визита.'], ['Нужно приходить раньше?', 'Нет, приходите ко времени записи.']], about: 'Айпери стрижёт, Диана делает маникюр, Нургуль отвечает за цвет.' },
    cafe: { h: 'Кофе, завтраки и плов по пятницам', p: 'Посмотрите меню и займите стол.', go: 'Забронировать стол', ok: 'Стол за вами', secs: ['Меню', 'Бронь', 'Вопросы', 'О нас', 'Адрес'], items: [['Капучино', 'На двойном эспрессо', 'cup'], ['Лагман', 'Лапша тянется вручную', 'goal'], ['Плов', 'По пятницам', 'goal'], ['Чизкейк', 'Печём сами', 'box']], qa: [['Можно с собой?', 'Да, любое блюдо упакуем.'], ['Есть детское меню?', 'Да, спросите у официанта.']], about: 'Кофейня, где утром варят кофе, а вечером собираются семьёй.' },
    self: { name: 'Моя страница', h: 'Привет, это моя страница', p: 'Здесь мои работы и способ написать мне.', go: 'Написать мне', ok: 'Сообщение ушло', secs: ['Мои работы', 'Написать', 'Вопросы', 'Обо мне', 'Где я'], items: [['Фотографии', 'Горы и город', 'scan'], ['Тексты', 'Заметки', 'list'], ['Проекты', 'Сделано за год', 'check'], ['Планы', 'Что дальше', 'cal']], qa: [['Берёте заказы?', 'Да, напишите, что нужно.'], ['Как быстрее связаться?', 'Через кнопку на этой странице.']], about: 'Пара слов о себе, чтобы человек понял, к кому пришёл.' }
  };
  const isSite = () => S.kind === 'site', secName = (i) => isSite() ? SITE[S.ind].secs[i] : IND[S.ind].feats[i][0], defName = () => (isSite() && SITE[S.ind].name) || IND[S.ind].name;
  const KEYS = Object.keys(IND), copy = (x) => JSON.parse(JSON.stringify(x)), num = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
  const S = { kind: 'app', ind: 'furniture', feats: new Set([0, 1, 2, 3, 4]), name: '', col: '', where: new Set(['iPhone', 'Android']), lang: new Set(['русский']), tab: -1 };
  // ссылка на собранное: #app=дело.разделы.цвет.название, для сайта #site=…
  const read = () => { const m = /^#(app|site)=([a-z]+)\.(\d*)\.([a-z]+)\.(.*)$/.exec(location.hash); if (!m || !IND[m[2]] || !COLS[m[4]]) return false; S.kind = m[1]; S.ind = m[2]; S.feats = new Set([...m[3]].map(Number).filter((i) => i < 5)); S.col = m[4]; try { S.name = decodeURIComponent(m[5]).slice(0, 24); } catch (e) { S.name = ''; } return true; };
  const link = () => 'https://aivodesign.site/#' + S.kind + '=' + [S.ind, [...S.feats].sort().join(''), S.col || IND[S.ind].col, encodeURIComponent(S.name).replace(/[.!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16))].join('.');
  const shared = read();
  let data = {}, live = false;                       // data: что человек натыкал на экранах
  const D = (i) => data[S.ind + i] || (data[S.ind + i] = copy(IND[S.ind].feats[i][4]));

  /* ── форма ── */
  const chip = (type, name, value, text, on, cls) => { const l = el('label', 'm-chip' + (cls ? ' ' + cls : '')), i = el('input'); i.type = type; i.name = name; i.value = value; i.checked = on; l.append(i, el('span', '', text)); return l; };
  const group = (legend, items, cls) => { const f = el('fieldset', cls || ''), w = el('div', 'm-chips'); w.append(...items); f.append(el('legend', '', legend), w); return f; };
  const A = $('.m-a', sec), B = $('.m-b', sec);
  const gKind = group('Что сделать', [['app', 'Приложение'], ['site', 'Сайт']].map(([k, t]) => chip('radio', 'm-kind', k, t, k === S.kind)), 'm-kind');
  const gInd = group('Ваше дело', KEYS.map((k) => chip('radio', 'm-ind', k, IND[k].label, k === S.ind)), 'm-ind');
  const nameL = el('label', 'm-name'), nameI = el('input'); nameI.type = 'text'; nameI.maxLength = 24; nameI.autocomplete = 'organization'; nameI.value = S.name; nameL.append(el('span', '', 'Как называется'), nameI);
  A.append(gKind, nameL, gInd);
  const gFeat = group('Что внутри', []);
  const gCol = group('Цвет', Object.entries(COLS).map(([k, v]) => { const c = chip('radio', 'm-col', k, '', false, 'm-sw'); c.style.setProperty('--c', v[0]); $('input', c).setAttribute('aria-label', v[2]); return c; }), 'm-col');
  const more = el('details', 'm-more'), mb = el('div'); mb.append(group('Телефоны', ['iPhone', 'Android', 'браузер'].map((v) => chip('checkbox', 'm-where', v, v === 'браузер' ? 'Браузер' : v, S.where.has(v)))), group('Языки', ['русский', 'кыргызский', 'турецкий'].map((v) => chip('checkbox', 'm-lang', v, v[0].toUpperCase() + v.slice(1), S.lang.has(v))))); const moreT = el('summary', '', 'Телефоны и языки'); more.append(moreT, mb);
  const send = $('.btn', B), acts = el('div', 'm-acts'), share = el('button', 'm-share', 'Показать другому'); share.type = 'button'; acts.append(send, share);
  const said = el('p', 'm-said'); said.setAttribute('role', 'status');
  B.prepend(gFeat, gCol, more); B.append(acts, said);

  /* ── телефон ── */
  const fig = $('.m-phone', sec), shell = src.cloneNode(true); shell.removeAttribute('data-ui'); $$('.al-glare', shell).forEach((g) => g.remove());
  const app = el('div', 'ap'), top = el('div', 'ap-top'), view = el('div', 'ap-view'), tabs = el('div', 'ap-tabs'), splash = el('div', 'ap-splash'), finger = el('div', 'ap-finger');
  splash.setAttribute('aria-hidden', 'true'); finger.setAttribute('aria-hidden', 'true');
  app.append(top, view, tabs, splash, finger); app.setAttribute('role', 'group');
  $('.shots', shell).replaceChildren(app); $('.shots', shell).classList.remove('pad'); fig.prepend(shell);
  const btn = (cls, ...kids) => { const b = el('button', cls); b.type = 'button'; b.append(...kids); return b; };
  const title = () => S.name || defName(), letter = () => (title().match(/[\p{L}\p{N}]/u) || ['A'])[0].toUpperCase();
  const count = (node, to) => { const id = node._n = (node._n || 0) + 1; if (reduce) { node.textContent = num(to); return; } const t0 = performance.now(); (function f(t) { if (node._n !== id) return; const k = Math.max(0, Math.min(1, (t - t0) / 700)), e = 1 - Math.pow(1 - k, 3); node.textContent = num(Math.round(to * e)); if (k < 1) requestAnimationFrame(f); })(t0); };
  const tx = (a, b) => { const t = el('div', 'tx'); t.append(el('b', '', a), el('small', '', b)); return t; };
  const V = {
    list(x, i) { const w = el('div', 'ap-list');
      const row = (r) => { const p = el('i', 'dots'), s = el('em', '', x.st[r[2]]); const draw = () => { p.replaceChildren(...x.st.map((_, n) => el('u', n <= r[2] ? 'on' : ''))); s.textContent = x.st[r[2]]; b.classList.toggle('done', r[2] === x.st.length - 1); }; const b = btn('ap-row', tx(r[0], r[1]), s, p); b.onclick = () => { r[2] = (r[2] + 1) % x.st.length; draw(); s.classList.remove('hit'); void s.offsetWidth; s.classList.add('hit'); }; draw(); return b; };
      w.append(...x.rows.map(row)); const add = btn('ap-fab', ic('plus')); add.setAttribute('aria-label', 'Добавить'); add.onclick = () => { if (x.rows.length > 5) x.rows.pop(); const r = [...x.add, 0]; x.rows.unshift(r); const n = row(r); n.classList.add('new'); w.prepend(n); while (w.children.length > 6) w.lastChild.remove(); }; return [w, add]; },
    stock(x) { return [el('div', 'ap-list')].map((w) => { w.append(...x.map((r) => { const q = el('strong'), bar = el('i', 'bar'), f = el('u'); bar.append(f); const c = el('div', 'ap-cell'), low = el('small'); const draw = () => { q.textContent = r[1]; f.style.transform = `scaleX(${Math.min(1, r[1] / r[3])})`; const l = r[1] / r[3] < .2; c.classList.toggle('low', l); low.textContent = l ? 'Пора заказать' : 'Осталось, ' + r[2]; }; const m = btn('stp', '−'), p = btn('stp', '+'); m.setAttribute('aria-label', r[0] + ', меньше'); p.setAttribute('aria-label', r[0] + ', больше'); const step = r[3] > 100 ? 10 : 1; m.onclick = () => { r[1] = Math.max(0, r[1] - step); draw(); }; p.onclick = () => { r[1] += step; draw(); }; const t = el('div', 'tx'); t.append(el('b', '', r[0]), low); c.append(t, m, q, p, bar); draw(); return c; })); return w; }); },
    people(x) { const w = el('div', 'ap-list'); w.append(...x.rows.map((r) => { const a = el('i', 'ava', r[0][0]), s = el('em'); const b = btn('ap-row pe', a, tx(r[0], r[1]), s); const draw = () => { s.textContent = r[2] ? x.on : x.off; b.classList.toggle('act', !!r[2]); }; b.onclick = () => { r[2] = r[2] ? 0 : 1; draw(); }; draw(); return b; })); return [w]; },
    toggles(x) { const w = el('div', 'ap-list'); w.append(...x.map((r) => { const b = btn('ap-row tg', tx(r[0], r[1]), el('i', 'sw')); b.setAttribute('role', 'switch'); const draw = () => b.setAttribute('aria-checked', r[2] ? 'true' : 'false'); b.onclick = () => { r[2] = r[2] ? 0 : 1; draw(); }; draw(); return b; })); return [w]; },
    money(x) { const c = el('div', 'ap-sum'), b = el('b'), s = el('small', '', 'Приход, пятница, сом'), ch = el('div', 'ap-chart'), FULL = ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье']; c.append(s, b); const bars = WEEK.map(([n, v], i) => { const u = el('u'); u.style.setProperty('--v', v / 100); u.style.setProperty('--i', i); const k = btn('', u, el('small', '', n)); k.setAttribute('aria-label', FULL[i]); k.onclick = () => { bars.forEach((q) => q.classList.toggle('on', q === k)); s.textContent = `Приход, ${FULL[i]}, сом`; count(b, v * x.k); }; return k; }); bars[4].classList.add('on'); count(b, 88 * x.k); ch.append(...bars); const w = el('div', 'ap-list'); w.append(...x.rows.map((r) => { const q = el('div', 'ap-cell mo'); q.append(el('b', '', r[0]), el('strong', r[1][0] === '+' ? 'in' : '', r[1])); return q; })); return [c, ch, w]; },
    slots(x) { x.b = x.b || [1, 4]; const w = el('div', 'ap-slots'), n = el('div', 'ap-note', 'Нажмите на свободное время'); ['10:00', '11:30', '12:00', '13:30', '14:00', '15:30', '16:00', '17:30', '18:00'].forEach((t, i) => { const s = el('small'), b = btn('', el('b', '', t), s); const draw = () => { const on = x.b.includes(i); b.classList.toggle('on', on); s.textContent = on ? 'Занято' : 'Свободно'; }; b.onclick = () => { if (x.b.includes(i)) { x.b = x.b.filter((q) => q !== i); n.textContent = `${t} снова свободно`; } else { x.b.push(i); n.textContent = `Записали на ${t}`; } draw(); }; draw(); w.append(b); }); return [n, w]; },
    voice(x) { const w = el('div', 'ap-voice'), q = el('p', '', 'Нажмите и скажите'), wave = el('div', 'wave'); for (let i = 0; i < 17; i++) { const u = el('u'); u.style.setProperty('--i', i); wave.append(u); } const m = btn('mic', ic('mic')); m.setAttribute('aria-label', 'Сказать'); const l = el('div', 'ap-list'); let n = 0, busy = false; m.onclick = () => { if (busy) return; busy = true; const [s, what, sum] = x[n++ % x.length]; w.classList.add('rec'); q.textContent = ''; let k = 0; const type = () => { if (!w.isConnected) return; q.textContent = '«' + s.slice(0, ++k) + '»'; if (k < s.length) setTimeout(type, 55); else setTimeout(() => { w.classList.remove('rec'); busy = false; const r = el('div', 'ap-cell mo new'); r.append(el('b', '', what), el('strong', '', '−' + sum)); l.prepend(r); while (l.children.length > 3) l.lastChild.remove(); }, 450); }; setTimeout(type, 350); }; w.append(q, wave, m); return [w, l]; },
    goals(x) { return x.map((r) => { const g = el('div', 'ap-goal'), ring = el('div', 'ring'), p = el('b'); ring.append(p); const draw = () => { ring.style.setProperty('--p', r[1]); p.textContent = r[1] + '%'; s.textContent = r[1] >= 100 ? 'Накопили!' : 'Копим дальше'; }; const s = el('small'), t = el('div', 'tx'); t.append(el('b', '', r[0]), s); const a = btn('put', 'Отложить'); a.onclick = () => { r[1] = Math.min(100, r[1] + 7); draw(); }; draw(); g.append(ring, t, a); return g; }); },
    scan() { const parts = [['A-01', 'Левый бок', '580 × 2100', 6, 6, 5, 148], ['A-07', 'Полка', '560 × 860', 13, 58, 62, 5], ['A-02', 'Правый бок', '580 × 2100', 129, 6, 5, 148], ['A-11', 'Фасад ящика', '176 × 420', 78, 108, 49, 20], ['A-05', 'Стойка', '560 × 2070', 73, 12, 4, 136]]; const w = el('div', 'ap-scan'), box = d.createElementNS('http://www.w3.org/2000/svg', 'svg'); box.setAttribute('viewBox', '0 0 140 160'); box.setAttribute('aria-hidden', 'true'); const R = (x, y, W, H, c) => { const r = d.createElementNS(box.namespaceURI, 'rect'); Object.entries({ x, y, width: W, height: H, rx: 1, class: c || '' }).forEach(([k, v]) => r.setAttribute(k, v)); box.append(r); return r; }; R(6, 6, 128, 148, 'back'); [[11, 6, 118, 5], [11, 149, 118, 5], [13, 32, 62, 5], [13, 84, 62, 5], [78, 130, 49, 17], [78, 86, 49, 20], [84, 20, 38, 2]].forEach((a) => R(...a)); const rs = parts.map((p) => R(p[3], p[4], p[5], p[6])); const beam = el('i', 'beam'), pic = el('div', 'pic'); pic.append(box, beam); const inf = el('div', 'ap-cell mo'), n = el('b', '', 'Наведите на этикетку'), z = el('strong', '', ''); inf.append(n, z); let k = 0, busy = false; const go = btn('put big', 'Сканировать'); go.onclick = () => { if (busy) return; busy = true; rs.forEach((r) => r.classList.remove('hit')); pic.classList.add('run'); n.textContent = 'Ищу деталь'; z.textContent = ''; setTimeout(() => { const i = k++ % parts.length; pic.classList.remove('run'); rs[i].classList.add('hit'); n.textContent = parts[i][1]; z.textContent = parts[i][2]; busy = false; }, reduce ? 0 : 750); }; w.append(pic, inf, go); return [w]; }
  };
  const want = () => [...S.feats].sort((a, b) => a - b);
  // страница сайта; still: неподвижная копия для «Как я работаю»
  function sitePage(still) {
    const v = SITE[S.ind], ids = want(), out = [], secs = {}, H = el('div', 'sw-hero'), logo = el('div', 'sw-logo'), nav = el('div', 'sw-nav'), picked = new Set();
    const go = (i) => { const s = secs[i]; if (s && !still) view.scrollTo({ top: s.offsetTop - nav.offsetHeight, behavior: reduce ? 'auto' : 'smooth' }); };
    logo.append(el('i', '', letter()), el('span', '', title())); const cta = btn('sw-go', v.go); cta.onclick = () => go(ids.includes(1) ? 1 : ids[0]);
    H.append(logo, el('b', '', v.h), el('p', '', v.p), cta); out.push(H);
    if (ids.length) { nav.append(...ids.map((i) => { const b = btn('', v.secs[i]); b.dataset.t = i; b.onclick = () => go(i); return b; })); out.push(nav); }
    let sel; const MAKE = [
      () => { const g = el('div', 'sw-items'); g.append(...v.items.map((r) => { const t = tx(r[0], r[1]), b = btn('sw-item', ic(r[2]), t), sm = t.lastChild; b.setAttribute('aria-pressed', 'false'); b.onclick = () => { const on = !picked.has(r[0]); on ? picked.add(r[0]) : picked.delete(r[0]); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); sm.textContent = on ? 'Выбрано' : r[1]; if (sel) sel.textContent = picked.size ? [...picked].join(', ') : 'Что выбрали'; }; return b; })); return [g]; },
      () => { const f = el('div', 'sw-form'), b = btn('sw-go', v.go); sel = el('u', '', 'Что выбрали'); b.onclick = () => { b.textContent = v.ok; setTimeout(() => { b.textContent = v.go; }, 2600); }; f.append(sel, el('u', '', 'Ваше имя'), el('u', '', 'Телефон'), b); return [f]; },
      () => v.qa.map(([q, a]) => { const b = btn('sw-q', el('b', '', q), el('small', '', a)); b.setAttribute('aria-expanded', 'false'); b.onclick = () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'); return b; }),
      () => [el('p', '', v.about)],
      () => { const m = el('div', 'sw-map'); m.append(el('i')); return [m, el('p', '', 'Ваш адрес и часы работы')]; }
    ];
    ids.forEach((i) => { const s = secs[i] = el('div', 'sw-sec'); s.append(el('b', '', v.secs[i]), ...MAKE[i]()); out.push(s); });
    if (!ids.length) { const s = el('div', 'sw-sec'); s.append(el('p', '', 'Выберите, что будет внутри')); out.push(s); }
    return out;
  }
  const siteStatic = () => { const w = el('div', 'st-site'); w.inert = true; w.append(...sitePage(true)); return w; };
  const bar = () => { const b = el('div', 'sw-bar'); b.append(ic('lock'), el('span', '', 'адрес вашего сайта')); return b; };
  app.prepend(bar());
  function open(tab, how) {
    if (isSite()) { const y = how === 'keep' ? view.scrollTop : 0; S.tab = -1; tabs.replaceChildren(); view.replaceChildren(...sitePage()); view.classList.remove('go'); if (how !== 'keep') { void view.offsetWidth; view.classList.add('go'); } view.scrollTop = y; return; }
    const v = IND[S.ind], ids = want(); if (tab >= 0 && !S.feats.has(tab)) tab = -1; S.tab = tab;
    let kids;
    if (tab < 0) {
      const c = el('div', 'ap-card'), b = el('b'); c.append(el('span', '', v.card[0]), b, el('small', '', v.card[2])); if (how === 'keep') b.textContent = num(v.card[1]); else count(b, v.card[1]);
      const g = el('div', 'ap-tiles'); g.append(...ids.map((i) => { const t = btn('', ic(v.feats[i][2]), el('b', '', v.feats[i][0])); t.dataset.t = i; t.onclick = () => open(i); return t; }));
      kids = [c, ids.length ? g : el('p', 'ap-note', 'Выберите, что будет внутри')];
      const li = ids.find((i) => v.feats[i][3] === 'list');
      if (li != null) { const x = D(li), w = el('div', 'ap-list'); w.append(...x.rows.slice(0, 3).map((r) => { const b = btn('ap-row', tx(r[0], r[1]), el('em', '', x.st[r[2]])); b.classList.toggle('done', r[2] === x.st.length - 1); b.onclick = () => open(li); return b; })); kids.push(el('div', 'ap-sub', 'Сегодня'), w); }
    } else { const f = v.feats[tab]; kids = [el('div', 'ap-h', f[0]), ...V[f[3]](D(tab), tab)]; }
    view.replaceChildren(...kids); view.classList.remove('go'); if (how !== 'keep') { void view.offsetWidth; view.classList.add('go'); } view.scrollTop = 0;
    const T = [[-1, 'Главная', 'home'], ...ids.slice(0, 4).map((i) => [i, v.feats[i][1], v.feats[i][2]])];
    tabs.replaceChildren(...T.map(([i, t, n]) => { const b = btn(i === tab ? 'on' : '', ic(n), el('small', '', t)); b.dataset.t = i; if (i === tab) b.setAttribute('aria-current', 'page'); b.onclick = () => open(i); return b; }));
  }
  const hour = new Date().getHours(), hello = hour < 5 ? 'Доброй ночи' : hour < 12 ? 'Доброе утро' : hour < 18 ? 'Добрый день' : 'Добрый вечер';
  function head() { const i = el('i', 'ap-ico'); i.append(el('span', '', letter())); const t = el('div', 'tx'); t.append(el('b', '', title()), el('small', '', hello)); top.replaceChildren(i, t); const si = el('i'); si.append(el('span', '', letter())); splash.replaceChildren(si, el('b', '', title())); if (isSite()) { const l = $('.sw-logo', view); if (l) { l.firstChild.textContent = letter(); l.lastChild.textContent = title(); } } }
  function paint() { const c = COLS[S.col || IND[S.ind].col]; sec.style.setProperty('--acc', c[0]); sec.style.setProperty('--acc-ink', c[1]); sec.dataset.dark = (S.col || IND[S.ind].col) === 'pro' ? '1' : ''; const r = $(`input[value="${S.col || IND[S.ind].col}"]`, gCol); if (r) r.checked = true; }
  function text() { const v = IND[S.ind], L = [`Здравствуйте! Собрал ${isSite() ? 'сайт' : 'приложение'} на aivodesign.site.`, `Название: ${S.name || 'пока не решил'}.`, `Для: ${v.of}.`]; if (S.feats.size) L.push(`Разделы: ${want().map(secName).join(', ')}.`); if (S.where.size && !isSite()) L.push(`Где: ${[...S.where].join(', ')}.`); if (S.lang.size) L.push(`Языки: ${[...S.lang].join(', ')}.`); L.push(`Посмотреть: ${link()}`); return L.join('\n'); }
  function kindUI() { const s = isSite(); app.classList.toggle('site', s); view.toggleAttribute('data-lenis-prevent', s); app.setAttribute('aria-label', `Пример вашего ${s ? 'сайта' : 'приложения'}. Кнопки внутри нажимаются`); $(`input[value="${S.kind}"]`, gKind).checked = true; $('fieldset', mb).hidden = s; moreT.textContent = s ? 'Языки' : 'Телефоны и языки'; send.textContent = s ? 'Хочу такой сайт' : 'Хочу такое приложение'; }
  const upd = () => { send.href = WA + encodeURIComponent(text()); story(); };
  function setInd(k, quiet) { S.ind = k; S.feats = new Set([0, 1, 2, 3, 4]); $(`input[value="${k}"]`, gInd).checked = true; nameI.placeholder = defName(); kindUI(); fillFeats(); paint(); head(); if (!quiet && !reduce) { splash.classList.remove('go'); void splash.offsetWidth; splash.classList.add('go'); } open(-1); upd(); }
  function fillFeats() { $('.m-chips', gFeat).replaceChildren(...IND[S.ind].feats.map((f, i) => chip('checkbox', 'm-feat', String(i), secName(i), S.feats.has(i)))); }

  /* ── то же приложение дальше по странице: «Как я работаю» и «Связаться» ── */
  const stages = [], frame = $('.oview'), lis = $$('.osteps li'), my = $('.mycard');
  const ava = (cls) => { const i = el('i', cls); i.append(el('span', '', letter())); return i; };
  const bub = (me, s) => el('div', me ? 'bub me' : 'bub', s);
  const homeStatic = () => { const v = IND[S.ind], ids = want(), w = el('div', 'st-home'), h = el('div', 'ap-top'), c = el('div', 'ap-card'), g = el('div', 'ap-tiles'), n = el('div', 'tx'); n.append(el('b', '', title()), el('small', '', hello)); h.append(ava('ap-ico'), n); c.append(el('span', '', v.card[0]), el('b', '', num(v.card[1])), el('small', '', v.card[2])); g.append(...ids.map((i) => { const t = el('div', 'tile'); t.append(ic(v.feats[i][2]), el('b', '', v.feats[i][0])); return t; })); const tb = el('div', 'ap-tabs'); tb.append(...['home', ...ids.slice(0, 4).map((i) => v.feats[i][2])].map((q, i) => { const s = el('span', i ? '' : 'on'); s.append(ic(q)); return s; })); const li = ids.find((i) => v.feats[i][3] === 'list'), l = el('div', 'ap-list'); if (li != null) l.append(...v.feats[li][4].rows.slice(0, 2).map((r) => { const b = el('div', 'ap-row'); b.append(tx(r[0], r[1]), el('em', '', v.feats[li][4].st[r[2]])); return b; })); w.append(h, c, g, l, tb); return w; };
  const DRAW = [
    () => { const w = el('div', 'st-chat'), v = IND[S.ind]; w.append(el('div', 'who', 'Али'), bub(1, `Здравствуйте! Хочу ${isSite() ? 'сайт' : 'приложение'} для ${v.of}${S.name ? `, название «${S.name}»` : ''}.`), bub(0, 'Здравствуйте! Кто будет им пользоваться?'), bub(1, S.ind === 'self' ? (isSite() ? 'Друзья и заказчики.' : 'Я и семья.') : isSite() ? 'Мои клиенты, с телефонов.' : 'Я и сотрудники, с телефонов.'), bub(0, 'Понял. Что нужно в первую очередь?'), bub(1, (want().slice(0, 2).map(secName).join(' и ') || 'Пока думаю') + '.'), bub(0, 'Хорошо. Нарисую экраны и покажу.')); return [w]; },
    () => { const h = isSite() ? siteStatic() : homeStatic(); h.classList.add('wire'); return [...(isSite() ? [bar()] : []), h, el('div', 'pin', 'Эту кнопку повыше')]; },
    () => isSite() ? [bar(), siteStatic()] : [homeStatic()],
    () => { if (isSite()) { const s = el('div', 'sheet'), n = el('div', 'tx'); n.append(el('b', '', title()), el('small', '', 'Сайт открыт для всех')); s.append(ava('ap-ico'), n); return [bar(), siteStatic(), s]; } const w = el('div', 'st-desk'), g = el('div', 'grid'), a = el('div', 'one'), s = el('div', 'sheet'), n = el('div', 'tx'); for (let i = 0; i < 11; i++) g.append(el('u')); a.append(ava('ap-ico'), el('small', '', title())); g.append(a); n.append(el('b', '', title()), el('small', '', 'Установлено')); s.append(ava('ap-ico'), n, el('em', '', 'Открыть')); w.append(g, s); return [w]; }
  ];
  function mkShell() { const s = src.cloneNode(true), a = el('div', 'ap st'); s.removeAttribute('data-ui'); s.removeAttribute('style'); $$('.al-glare', s).forEach((g) => g.remove()); const q = $('.shots', s); q.classList.remove('pad'); q.replaceChildren(a); return [s, a]; }
  if (frame && lis.length === 4) {
    lis.forEach((li, i) => { const [s1, a1] = mkShell(), [s2, a2] = mkShell(), m = el('div', 'omini'); m.setAttribute('aria-hidden', 'true'); m.append(s1); li.append(m); s2.classList.toggle('on', !i); frame.append(s2); stages.push([i, a1], [i, a2]); });
    if ('IntersectionObserver' in window) { const so = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const n = lis.indexOf(e.target); [...frame.children].forEach((c, k) => { c.classList.toggle('on', k === n); c.classList.toggle('past', k < n); }); }), { rootMargin: '-49% 0px -49% 0px' }); lis.forEach((l) => so.observe(l)); }
    $('.order').classList.add('has-view');
  }
  let touched = shared, storyT = 0;
  function story() { clearTimeout(storyT); storyT = setTimeout(() => {
    const c = COLS[S.col || IND[S.ind].col], R = d.documentElement.style; R.setProperty('--my', c[0]); R.setProperty('--my-ink', c[1]);
    stages.forEach(([i, a]) => { a.classList.toggle('site', isSite() && i > 0); a.replaceChildren(...DRAW[i]()); });
    if (my) { my.hidden = !touched; if (touched) { const n = el('div', 'tx'), go = el('a', 'btn', 'Отправить Али'), back = el('a', 'link', 'Изменить'); go.href = send.href; back.href = '#build'; n.append(el('b', '', title()), el('span', '', want().map(secName).join(', ') || 'Разделы не выбраны')); const ac = el('div', 'acts'); ac.append(go, back); my.replaceChildren(ava('ap-ico'), n, ac); } }
  }, 120); }

  if (shared) addEventListener('load', () => sec.scrollIntoView({ behavior: 'instant' }));
  const f0 = new Set(S.feats); setInd(S.ind, true); S.feats = f0; fillFeats(); open(-1); upd();

  sec.addEventListener('change', (e) => { touched = true; const t = e.target, v = t.value, sw = (set) => { t.checked ? set.add(v) : set.delete(v); };
    if (t.name === 'm-ind') setInd(v); if (t.name === 'm-kind') { S.kind = v; setInd(S.ind); }
    if (t.name === 'm-feat') { t.checked ? S.feats.add(+v) : S.feats.delete(+v); open(S.tab < 0 ? -1 : S.tab, 'keep'); if (S.tab < 0 && t.checked) { const n = $(`.ap-tiles [data-t="${v}"]`, view); if (n) n.classList.add('new'); } }
    if (t.name === 'm-col') { S.col = v; paint(); }
    if (t.name === 'm-where') sw(S.where); if (t.name === 'm-lang') sw(S.lang); upd(); });
  nameI.addEventListener('input', () => { touched = true; S.name = nameI.value.trim().replace(/\s+/g, ' '); head(); upd(); });
  sec.addEventListener('submit', (e) => e.preventDefault());
  share.addEventListener('click', async () => { const url = link(); try { if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: title(), text: `${isSite() ? 'Сайт' : 'Приложение'} «${title()}», пример`, url }); return; } await navigator.clipboard.writeText(url); said.textContent = 'Ссылка скопирована. По ней откроется ваш пример.'; } catch (e) { if (e && e.name === 'AbortError') return; said.textContent = url; } });
  addEventListener('hashchange', () => { if (!read()) return; stop(); touched = true; const f = new Set(S.feats); nameI.value = S.name; setInd(S.ind); S.feats = f; fillFeats(); open(-1); upd(); sec.scrollIntoView(); });

  // «Примерить сайт / приложение» из раздела «Что делаю на заказ»: название и дело не теряются
  $$('[data-make]').forEach((a) => a.addEventListener('click', () => { stop(); touched = true; if (S.kind !== a.dataset.make) { S.kind = a.dataset.make; setInd(S.ind); } }));

  /* ── телефон чуть поворачивается за мышью ── */
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)').matches) sec.addEventListener('pointermove', (e) => { const r = sec.getBoundingClientRect(), inside = shell.contains(e.target); shell.style.transform = inside ? 'none' : `perspective(1400px) rotateY(${(-16 + (e.clientX - r.left) / r.width * 18).toFixed(1)}deg) rotateX(${(5 - (e.clientY - r.top) / r.height * 8).toFixed(1)}deg)`; });

  /* ── сам показывает себя один раз, пока человек не вмешался ── */
  let dead = reduce || shared, seen = true; const wait = (ms) => new Promise((ok) => { let left = ms; const t = setInterval(() => { if (dead) { clearInterval(t); ok(); } else if (seen && !d.hidden && (left -= 50) <= 0) { clearInterval(t); ok(); } }, 50); });
  function stop() { dead = true; finger.classList.remove('on'); }
  ['pointerdown', 'keydown', 'focusin', 'touchstart'].forEach((n) => sec.addEventListener(n, (e) => { if (e.isTrusted) stop(); }, { passive: true }));
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: .15 }).observe(shell);
  const tap = async (q) => { if (dead) return; const b = $(q, app); if (!b) return; let x = b.offsetWidth / 2, y = b.offsetHeight / 2; for (let n = b; n && n !== app; n = n.offsetParent) { x += n.offsetLeft - (n.scrollLeft || 0); y += n.offsetTop - (n !== b && n.scrollTop || 0); } finger.classList.add('on'); finger.style.translate = `${x}px ${y}px`; await wait(650); if (dead) return; finger.classList.remove('tap'); void finger.offsetWidth; finger.classList.add('tap'); await wait(140); if (!dead && b.isConnected) b.click(); await wait(850); };
  const PLAY = { furniture: ['.ap-tiles [data-t="1"]', '.put', '.put', '.ap-tabs [data-t="0"]', '.ap-row:nth-child(2)', '.ap-fab'], shop: ['.ap-tiles [data-t="0"]', '.ap-row', '.ap-tabs [data-t="3"]', '.ap-chart button:nth-child(4)'], service: ['.ap-tiles [data-t="0"]', '.ap-slots button:nth-child(3)', '.ap-slots button:nth-child(6)'], cafe: ['.ap-tiles [data-t="0"]', '.ap-row:nth-child(3)', '.ap-fab', '.ap-tabs [data-t="2"]', '.stp:nth-of-type(2)'], self: ['.ap-tiles [data-t="0"]', '.mic'] };
  const SHOW = ['app furniture', 'site cafe', 'app shop', 'site service', 'app self'], PLAY_SITE = ['.sw-nav button', '.sw-item:nth-child(2)', '.sw-nav button:nth-child(2)', '.sw-form .sw-go'];
  (async () => { await wait(1800); for (const [n, step] of SHOW.entries()) { const [kind, k] = step.split(' '); if (dead) return; if (n) { S.kind = kind; setInd(k); await wait(1500); } for (const q of kind === 'site' ? PLAY_SITE : PLAY[k]) { await tap(q); if (dead) return; } await wait(k === 'self' ? 2600 : 900); finger.classList.remove('on'); } if (!dead) { S.kind = 'app'; setInd('furniture'); } })();
  window.__mine = { S, open, setInd, link, text, stop, dead: () => dead };
})();
