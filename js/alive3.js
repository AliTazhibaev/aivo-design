// Aivo Design: нижняя полоса «Написать Али» на телефоне, когда на экране нет своей кнопки WhatsApp.
// Конструктор приложения переехал в js/mine.js.
(() => {
  const d = document;
  const $ = (s, r = d) => r.querySelector(s);
  const $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const e = d.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const WA = 'https://wa.me/996990551884?text=';

  // ── 2) Нижняя полоса «Написать» на телефоне
  const hero = $('.m-head');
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
    const sendCta = $('#build .m-acts .btn, #build .m-b .btn');
    bar.addEventListener('click', () => { bar.href = inBuild && sendCta ? sendCta.href : plain; });
    const bsec = $('#build');
    if (bsec) new IntersectionObserver(([e]) => { inBuild = e.isIntersecting; sync(); }, { rootMargin: '-30% 0px -30% 0px' }).observe(bsec);
    new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; sync(); }).observe(hero);
    // там, где есть своя кнопка WhatsApp, полоса уходит
    const own = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) busy.add(e.target); else busy.delete(e.target); }); sync(); });
    $$('#build .m-phone, #build .m-b, .contact, .foot').forEach((x) => own.observe(x));
  }
})();
