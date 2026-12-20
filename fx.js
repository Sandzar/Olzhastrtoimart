/* =====================================================================
   Анимации и UX-функции сайта «Олжа»
   - Плашка преимуществ под кнопками в шапке (только проверенные факты)
   - Мобильная панель быстрых действий «Позвонить / WhatsApp» при прокрутке
   - Кнопка быстрого копирования адреса в контактах + уведомление (.fx-toast)
   - Уменьшенный визуальный шум на главном экране (лёгкая работа на телефонах)
   - Прогресс прокрутки сверху и круговой индикатор на кнопке «Наверх»
   - Подсветка и 3D-наклон карточек, ripple на кнопках, плавное проявление фото
   - Полная совместимость с OLZHA_FX.splitHeadline для i18n.js
   ===================================================================== */
(function () {
  'use strict';

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  const css = `
  /* фон главного экрана */
  .band-hero::before { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .34; mix-blend-mode: luminosity;
         background: url("images/bg-hero.jpg") center / cover no-repeat; filter: saturate(1.15) contrast(1.06); }
  .band-hero::after { content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 0;
         background: linear-gradient(155deg, rgba(6, 11, 22, .82) 0%, rgba(13, 26, 54, .62) 56%, rgba(255, 106, 0, .14) 130%); }
  .band-dark::before { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .05;
         background: url("images/bg-dark.jpg") center / cover no-repeat; }
  .band-hero, .band-dark, .band-black, .band-steel, .band-sand { overflow: hidden; overflow: clip; }
  .band > .wrap { position: relative; z-index: 2; }

  /* деликатные световые сферы (только 2, без перегруза) */
  .fx-orbs { position: absolute; inset: 0; pointer-events: none; z-index: 1; overflow: hidden; }
  .fx-orb { position: absolute; border-radius: 50%; filter: blur(80px); will-change: transform; opacity: .38; }
  .fx-orb.a { width: 380px; height: 380px; background: rgba(255, 106, 0, .38); right: -80px; top: -90px; animation: orbDriftA 16s ease-in-out infinite alternate; }
  .fx-orb.b { width: 320px; height: 320px; background: rgba(45, 118, 255, .32); left: -90px; bottom: -70px; animation: orbDriftB 20s ease-in-out infinite alternate; }
  @keyframes orbDriftA { from { transform: translate(0, 0) scale(1); } to { transform: translate(-45px, 35px) scale(1.1); } }
  @keyframes orbDriftB { from { transform: translate(0, 0) scale(1); } to { transform: translate(55px, -30px) scale(1.1); } }

  /* лёгкие амбиентные искры (только на широких экранах) */
  .fx-sparks { position: absolute; inset: 0; pointer-events: none; z-index: 1; overflow: hidden; }
  .fx-spark {
    position: absolute; bottom: -14px; border-radius: 50%;
    background: radial-gradient(circle, #ffe3b0 0%, #ff7a1a 65%, transparent 100%);
    opacity: 0; will-change: transform, opacity;
    animation: sparkRise var(--dur, 12s) linear infinite;
    animation-delay: var(--dl, 0s);
  }
  @keyframes sparkRise {
    0% { transform: translate3d(0, 0, 0) scale(.6); opacity: 0; }
    15% { opacity: var(--op, .55); }
    80% { opacity: var(--op, .45); }
    100% { transform: translate3d(var(--dx, 24px), -100vh, 0) scale(.2); opacity: 0; }
  }
  .fx-sparks.fx-paused *, .fx-orbs.fx-paused *, .fx-layer.fx-paused * { animation-play-state: paused !important; }

  /* картинки между секциями */
  .fx-divider { position: relative; height: 0; z-index: 6; pointer-events: none; }
  .dv-row { position: absolute; left: 50%; top: 0; width: min(1200px, calc(100vw - 48px)); transform: translate(-50%, -50%);
         display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; }
  .dv { margin: 0; display: flex; opacity: 0; visibility: hidden;
         transition: opacity .85s ease, transform 1.15s cubic-bezier(.2, .85, .3, 1.2); }
  .dv-left { justify-self: start; transform: translateX(-90px) rotate(-10deg); }
  .dv-center { justify-self: center; transform: translateY(-40px) scale(.75); transition-delay: .15s; }
  .dv-right { justify-self: end; transform: translateX(90px) rotate(10deg); transition-delay: .3s; }
  .dv.ok { visibility: visible; }
  .fx-divider.in .dv.ok { opacity: 1; transform: none; }
  .dv img { display: block; width: auto; height: auto; max-height: 146px; max-width: 28vw;
         filter: drop-shadow(0 12px 16px rgba(10, 16, 32, .2)); animation: dvSway 6.6s ease-in-out infinite alternate; }
  .dv-center img { max-height: 120px; max-width: min(420px, 44vw); animation-duration: 7.8s; animation-direction: alternate-reverse; }
  @keyframes dvSway { from { transform: translateY(-4px) rotate(-1.3deg); } to { transform: translateY(4px) rotate(1.3deg); } }
  @media (max-width: 700px) {
    .dv-row { width: calc(100vw - 32px); gap: 8px; }
    .dv img { max-height: 80px; }
    .dv-center img { max-height: 68px; }
  }

  /* инструменты на светлых блоках */
  .fx-deco { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
  .fx-d { position: absolute; width: 144px; color: var(--navy, #0a1020); opacity: .05; will-change: transform; }
  .fx-d.o { color: var(--accent, #ff6a00); opacity: .15; }
  .fx-d svg { display: block; width: 100%; height: auto; fill: currentColor; animation: fxFloat 7s ease-in-out infinite alternate; }
  .fx-d.tr svg, .fx-d.bl svg { animation-duration: 8.2s; animation-direction: alternate-reverse; }
  .fx-d.tl { left: 2%; top: 9%; } .fx-d.tr { right: 2%; top: 7%; }
  .fx-d.bl { left: 2%; bottom: 7%; } .fx-d.br { right: 2%; bottom: 8%; }
  @keyframes fxFloat { from { transform: translateY(-8px) rotate(-6deg); } to { transform: translateY(8px) rotate(6deg); } }
  @media (max-width: 1299px) { .fx-deco { display: none; } }

  /* анимированные значки в карточках контактов */
  .pn-ico { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 15px; margin-bottom: 14px;
         background: linear-gradient(135deg, #fff2e6, #ffe3c7); color: #c2410c; box-shadow: inset 0 0 0 1px rgba(255, 106, 0, .22); }
  .pn-ico svg { width: 25px; height: 25px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .pn-hours .mn { transform-box: view-box; transform-origin: 12px 12px; animation: fxSpin 6s linear infinite; }
  .pn-hours .hr { transform-box: view-box; transform-origin: 12px 12px; animation: fxSpin 72s linear infinite; }
  .pn-contacts svg { animation: fxRing 3.8s ease-in-out infinite; transform-origin: 50% 50%; }
  .pn-address svg { animation: fxPin 2.2s cubic-bezier(.3, 0, .3, 1) infinite; }
  @keyframes fxSpin { to { transform: rotate(360deg); } }
  @keyframes fxRing { 0%, 60%, 100% { transform: rotate(0); } 8% { transform: rotate(-14deg); } 16% { transform: rotate(14deg); } 24% { transform: rotate(-10deg); } 32% { transform: rotate(10deg); } 40% { transform: rotate(-5deg); } 48% { transform: rotate(4deg); } }
  @keyframes fxPin { 0%, 100% { transform: translateY(0); } 45% { transform: translateY(-5px); } 70% { transform: translateY(0); } 82% { transform: translateY(-2px); } }

  /* появление волной, звёзды, подчёркивание заголовков */
  @keyframes fxReveal { from { opacity: 0; transform: translateY(26px) scale(.975); } to { opacity: 1; transform: none; } }
  .fx-ready .reveal.in { animation: fxReveal .7s cubic-bezier(.16, 1, .3, 1) var(--rd, 0ms) backwards; }
  .fx-ready .reveal h2::after { transform: scaleX(0); transform-origin: 0 50%; transition: transform .8s .22s cubic-bezier(.16, 1, .3, 1); }
  .fx-ready .reveal.in h2::after { transform: none; }
  .stars i { display: inline-block; font-style: normal; }
  .fx-ready .review:not(.pop) .stars i { opacity: 0; transform: scale(0); }
  .review.pop .stars i { animation: fxStar .55s cubic-bezier(.3, 1.8, .5, 1) backwards; animation-delay: calc(var(--n) * 95ms); }
  @keyframes fxStar { from { opacity: 0; transform: scale(0) rotate(-50deg); } to { opacity: 1; transform: none; } }

  /* слой инструментов в шапке (приглушённый, чтобы не спорить с текстом) */
  .fx-layer { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 1; }
  .fx-tool { position: absolute; will-change: transform; opacity: 0; animation: fxIn 1.2s ease forwards; animation-delay: var(--dl, .2s); }
  .fx-tool svg { display: block; width: 100%; height: auto; fill: currentColor; }
  .fx-crane  { --o: .13; --dl: .2s; right: 1%; top: 72px; width: 320px; color: #fff; }
  .fx-roller { --o: .42; --dl: .5s; left: 1%; bottom: 6%; width: 300px; color: #fff; }
  .fx-hammer { --o: .36; --dl: .8s; right: 38%; top: 15%; width: 96px; color: #ff7a1a; }
  .fx-wrench { --o: .12; --dl: 1.1s; right: 29%; bottom: 8%; width: 150px; color: #fff; }
  .fx-hat    { --o: .34; --dl: 1.4s; left: 39%; bottom: 5%; width: 96px; color: #ff7a1a; }
  @keyframes fxIn { from { opacity: 0; } to { opacity: var(--o, .14); } }

  .fx-hammer svg { transform-origin: 50% 94%; animation: fxSwing 2.8s ease-in-out infinite alternate; }
  @keyframes fxSwing { from { transform: rotate(-16deg); } to { transform: rotate(20deg); } }
  .fx-wrench svg { animation: fxWrench 6s ease-in-out infinite alternate; }
  @keyframes fxWrench { from { transform: rotate(-30deg) translateY(0); } to { transform: rotate(-20deg) translateY(-8px); } }
  .fx-hat svg { transform-origin: 50% 100%; animation: fxHat 3.8s ease-in-out infinite alternate; }
  @keyframes fxHat { from { transform: rotate(-6deg) translateY(0); } to { transform: rotate(6deg) translateY(-6px); } }
  .fx-trolley { animation: fxTrolley 10s ease-in-out infinite alternate; }
  @keyframes fxTrolley { from { transform: translateX(-64px); } to { transform: translateX(64px); } }
  .fx-hoist { animation: fxHoist 4.2s ease-in-out infinite alternate; }
  @keyframes fxHoist { from { transform: translateY(-6px); } to { transform: translateY(64px); } }

  .fx-r-head { animation: fxRoll 8s linear infinite; }
  .fx-r-stripe { transform-box: fill-box; transform-origin: 0 50%; animation: fxPaint 8s linear infinite; }
  @keyframes fxRoll {
    0% { transform: translateX(0); opacity: 0; } 6% { opacity: 1; }
    72% { transform: translateX(250px); opacity: 1; } 92% { transform: translateX(250px); opacity: 1; }
    100% { transform: translateX(250px); opacity: 0; } }
  @keyframes fxPaint {
    0% { transform: scaleX(.11); opacity: 0; } 6% { opacity: 1; }
    72% { transform: scaleX(1); opacity: 1; } 92% { transform: scaleX(1); opacity: 1; }
    100% { transform: scaleX(1); opacity: 0; } }

  /* заголовок по словам */
  .fx-split .fx-word { display: inline-block; opacity: 0; transform: translateY(.52em);
         animation: fxRise .72s cubic-bezier(.16, 1, .3, 1) forwards; animation-delay: calc(80ms + var(--i) * 75ms); }
  @keyframes fxRise { to { opacity: 1; transform: none; } }
  .fx-split .fx-word mark { background-size: 0% 100%; background-repeat: no-repeat;
         animation: fxMark .7s cubic-bezier(.6,0,.2,1) forwards; animation-delay: calc(80ms + var(--i) * 75ms + 300ms); }
  @keyframes fxMark { to { background-size: 100% 100%; } }

  /* стена */
  .fx-wall { position: absolute; left: 0; right: 0; top: 0; height: 69px; overflow: hidden; pointer-events: none; z-index: 0; }
  .fx-row { display: flex; height: 23px; }
  .fx-row:nth-child(even) { margin-left: -32px; }
  .fx-brick { flex: 0 0 64px; height: 23px; background: hsl(16 70% var(--l, 42%)); box-shadow: inset 0 0 0 1.5px rgba(0,0,0,.3);
         border-radius: 2px; opacity: 0; }
  .fx-wall.built .fx-brick { animation: fxDrop .6s cubic-bezier(.2,.8,.3,1.25) forwards; animation-delay: calc(var(--d) * 1ms); }
  @keyframes fxDrop { from { opacity: 0; transform: translateY(-70px) rotate(var(--r, 8deg)); } to { opacity: 1; transform: none; } }

  /* чертёж */
  .fx-blueprint { position: absolute; right: 4%; bottom: 36px; width: 380px; opacity: .48; pointer-events: none; z-index: 0; color: #3d5a80; }
  .fx-blueprint svg { display: block; width: 100%; height: auto; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .fx-blueprint path, .fx-blueprint circle { stroke-dasharray: 1; stroke-dashoffset: 1; }
  .fx-blueprint text { fill: currentColor; stroke: none; font: 600 11px monospace; opacity: 0; transition: opacity 1s 2s; }
  .fx-blueprint.draw path, .fx-blueprint.draw circle { animation: fxDraw 2.6s cubic-bezier(.4,0,.2,1) forwards; animation-delay: calc(var(--k) * 140ms); }
  .fx-blueprint.draw text { opacity: 1; }
  @keyframes fxDraw { to { stroke-dashoffset: 0; } }

  /* бегущая строка */
  .fx-marquee-wrap { overflow: hidden; padding: 30px 0; position: relative; z-index: 3; margin: -26px 0 -26px; pointer-events: none; }
  .fx-marquee { transform: rotate(-1.3deg); width: 104%; margin-left: -2%;
         background: linear-gradient(90deg, #ff6a00, #ffa43b, #ff6a00); color: #0a1020;
         box-shadow: 0 14px 36px rgba(10, 16, 32, .28); overflow: hidden; }
  .fx-track { display: flex; align-items: center; gap: 36px; width: max-content; padding: 15px 0; animation: fxMarquee 36s linear infinite; }
  .fx-track span { font: 700 26px/1 var(--head, sans-serif); text-transform: uppercase; white-space: nowrap; letter-spacing: .03em; }
  .fx-track i { flex: 0 0 12px; height: 12px; background: #0a1020; transform: rotate(45deg); }
  @keyframes fxMarquee { to { transform: translateX(-50%); } }

  /* На телефонах убираем лишний декор в шапке ради скорости и читаемости */
  @media (max-width: 1100px) { .fx-blueprint { display: none; } }
  @media (max-width: 860px) {
    .fx-layer, .fx-sparks { display: none; }
    .fx-track span { font-size: 20px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .fx-layer *, .fx-tool, .fx-track, .fx-orb, .fx-spark { animation: none !important; }
    .fx-sparks { display: none; }
    .fx-tool { opacity: var(--o, .14); }
    .fx-r-stripe, .fx-r-head { opacity: 1; }
    .fx-split .fx-word { opacity: 1; transform: none; animation: none; }
    .fx-split .fx-word mark { background-size: 100% 100%; animation: none; }
    .fx-brick { opacity: 1; animation: none !important; }
    .fx-blueprint path, .fx-blueprint circle { stroke-dashoffset: 0; animation: none !important; }
    .fx-blueprint text { opacity: 1; transition: none; }
    .dv { transition: none; }
    .dv.ok { opacity: 1; transform: none; }
    .dv img { animation: none; }
    .fx-d svg, .pn-ico svg, .pn-ico .mn, .pn-ico .hr { animation: none !important; }
    .fx-ready .review:not(.pop) .stars i { opacity: 1; transform: none; }
    .fx-ready .reveal.in { animation: none; }
    .fx-ready .reveal h2::after { transform: none; transition: none; }
  }
  `;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- SVG инструментов ---------- */
  function craneSvg() {
    let lat = '';
    for (let y = 500; y > 90; y -= 36) lat += 'M165 ' + y + 'L195 ' + (y - 36) + 'M195 ' + y + 'L165 ' + (y - 36) + 'M165 ' + y + 'H195';
    let jib = '';
    for (let x = 36; x < 330; x += 30) jib += 'M' + x + ' 76L' + (x + 30) + ' 60M' + (x + 30) + ' 76L' + x + ' 60';
    return '<svg viewBox="0 0 360 520" aria-hidden="true"><defs><clipPath id="fxClip"><rect x="-40" y="86" width="80" height="600"/></clipPath></defs>' +
      '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M165 500V76M195 500V76"/><path stroke-width="2" d="' + lat + '"/>' +
        '<path d="M30 60H350M30 76H350M350 60V76M30 60V76"/><path stroke-width="2" d="' + jib + '"/>' +
        '<path d="M165 60L180 18L195 60"/><path stroke-width="2" d="M180 18L350 60M180 18L30 60"/>' +
        '<path d="M130 516H230"/>' +
      '</g>' +
      '<rect x="22" y="78" width="46" height="36" rx="3"/><rect x="198" y="78" width="32" height="26" rx="3" opacity=".7"/>' +
      '<g transform="translate(250 0)"><g class="fx-trolley"><rect x="-13" y="76" width="26" height="9" rx="2"/>' +
        '<g clip-path="url(#fxClip)"><g class="fx-hoist">' +
          '<path d="M0 -300V190" fill="none" stroke="currentColor" stroke-width="2.5"/>' +
          '<path d="M0 196L-15 208M0 196L15 208" fill="none" stroke="currentColor" stroke-width="2"/>' +
          '<rect x="-20" y="208" width="40" height="17" rx="2" fill="#ff7a1a"/>' +
        '</g></g>' +
      '</g></g></svg>';
  }
  const hammerSvg = '<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="91" y="62" width="18" height="134" rx="9"/>' +
    '<path d="M46 30h92a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8H46a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8z"/>' +
    '<path d="M42 34C22 34 8 46 2 68c16-8 28-10 40-8z"/></svg>';
  const wrenchSvg = '<svg viewBox="0 0 220 90" aria-hidden="true"><defs><mask id="fxWm"><rect width="220" height="90" fill="#fff"/><rect x="0" y="34" width="50" height="22" fill="#000"/></mask></defs>' +
    '<circle cx="52" cy="45" r="38" mask="url(#fxWm)"/><rect x="80" y="35" width="130" height="20" rx="10"/><circle cx="200" cy="45" r="14"/></svg>';
  const hatSvg = '<svg viewBox="0 0 200 140" aria-hidden="true"><path d="M24 104a76 76 0 0 1 152 0z"/><rect x="8" y="102" width="184" height="18" rx="9"/>' +
    '<rect x="88" y="26" width="24" height="78" rx="8" fill="#fff" opacity=".5"/></svg>';
  const rollerSvg = '<svg viewBox="0 0 360 130" aria-hidden="true">' +
    '<rect class="fx-r-stripe" x="10" y="20" width="280" height="30" rx="15" fill="#ff7a1a"/>' +
    '<g class="fx-r-head"><rect x="10" y="14" width="62" height="42" rx="12"/>' +
      '<path d="M72 35H96V76H50V96" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="42" y="96" width="16" height="32" rx="8"/></g></svg>';


  /* ---------- Локализация элементов fx.js (RU / KK / EN) ---------- */
  const FX_LANG = {
    ru: {
      delivery: 'Есть доставка по Косшы и Астане',
      hours: 'Ежедневно 09:00–21:00',
      help: 'Поможем с подбором в WhatsApp',
      copy: 'Скопировать адрес',
      copied: 'Адрес скопирован!',
      call: 'Позвонить',
      wa: 'WhatsApp',
      top: 'Наверх'
    },
    kk: {
      delivery: 'Қосшы мен Астана бойынша жеткізу бар',
      hours: 'Күн сайын 09:00–21:00',
      help: 'WhatsApp-та таңдауға көмектесеміз',
      copy: 'Мекенжайды көшіру',
      copied: 'Мекенжай көшірілді!',
      call: 'Қоңырау шалу',
      wa: 'WhatsApp',
      top: 'Жоғарыға'
    },
    en: {
      delivery: 'Delivery in Kosshy & Astana',
      hours: 'Daily 09:00–21:00',
      help: 'Advice & selection on WhatsApp',
      copy: 'Copy address',
      copied: 'Address copied!',
      call: 'Call',
      wa: 'WhatsApp',
      top: 'Back to top'
    }
  };
  function curLang() {
    const l = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
    if (FX_LANG[l]) return l;
    try {
      const s = localStorage.getItem('olzha_lang');
      if (FX_LANG[s]) return s;
    } catch (e) {}
    return 'ru';
  }
  function fxT(key) { return (FX_LANG[curLang()] || FX_LANG.ru)[key]; }
  function applyFxLang() {
    document.querySelectorAll('[data-fx-t]').forEach(el => { el.textContent = fxT(el.getAttribute('data-fx-t')); });
    document.querySelectorAll('[data-fx-aria]').forEach(el => { el.setAttribute('aria-label', fxT(el.getAttribute('data-fx-aria'))); });
  }

  /* ---------- Уведомление (тост) ---------- */
  let toastEl = null, toastTimer = 0;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'fx-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ---------- Плашка преимуществ под кнопками в шапке (главная) ---------- */
  function buildTrustStrip() {
    const cta = document.querySelector('.hero .hero-cta');
    if (!cta || document.querySelector('.fx-trust-strip')) return;
    const strip = document.createElement('div');
    strip.className = 'fx-trust-strip';
    strip.innerHTML =
      '<span class="fx-trust-item"><svg viewBox="0 0 24 24"><path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7z"/><circle cx="7" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/></svg><span data-fx-t="delivery">Есть доставка по Косшы и Астане</span></span>' +
      '<span class="fx-trust-item"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span data-fx-t="hours">Ежедневно 09:00–21:00</span></span>' +
      '<span class="fx-trust-item"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span data-fx-t="help">Поможем с подбором в WhatsApp</span></span>';
    cta.parentNode.insertBefore(strip, cta.nextSibling);
  }

  /* ---------- Кнопка копирования адреса в контактах ---------- */
  function buildCopyAddress() {
    const addr = document.getElementById('address');
    if (!addr || addr.querySelector('.fx-copy-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fx-copy-btn';
    btn.innerHTML = '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><span data-fx-t="copy">Скопировать адрес</span>';
    btn.addEventListener('click', () => {
      const text = 'ул. Кобыланды батыра, 81, Косшы';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(fxT('copied')), () => showToast(text));
      } else {
        showToast(text);
      }
    });
    const links = addr.querySelector('.links');
    if (links) addr.insertBefore(btn, links);
    else addr.appendChild(btn);
  }

  /* ---------- Мобильная панель быстрых действий ---------- */
  let mbar = null;
  function buildMobileBar() {
    if (document.querySelector('.fx-mbar')) return;
    mbar = document.createElement('div');
    mbar.className = 'fx-mbar';
    mbar.innerHTML =
      '<a class="m-call" href="tel:+77754479913"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg><span data-fx-t="call">Позвонить</span></a>' +
      '<a class="m-wa" href="https://wa.me/77754479913" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.5 14.1c-.2.6-1.3 1.2-1.8 1.3-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-5-4.3-5.1-4.5-.2-.2-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.3.8-.3h.6c.2 0 .5 0 .7.5.2.6.8 2 .9 2.2.1.2.1.4 0 .6-.1.2-.2.4-.3.5l-.5.5c-.2.2-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.3.7-.2.3.1 1.7.8 2 .9.3.1.5.2.6.3.1.2.1.9-.1 1.5z"/></svg><span data-fx-t="wa">WhatsApp</span></a>';
    document.body.appendChild(mbar);
  }

  /* ---------- Прогресс прокрутки и кнопка «Наверх» ---------- */
  let progressBar = null, topBtn = null, topRing = null;
  const RING_LEN = 2 * Math.PI * 23;
  function buildScrollUI() {
    if (!document.querySelector('.fx-progress')) {
      progressBar = document.createElement('div');
      progressBar.className = 'fx-progress';
      progressBar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(progressBar);
    }
    if (!document.querySelector('.fx-top')) {
      topBtn = document.createElement('button');
      topBtn.type = 'button';
      topBtn.className = 'fx-top';
      topBtn.setAttribute('aria-label', fxT('top')); topBtn.setAttribute('data-fx-aria', 'top');
      topBtn.innerHTML =
        '<svg class="ring" viewBox="0 0 52 52" aria-hidden="true">' +
          '<circle class="bg" cx="26" cy="26" r="23"/>' +
          '<circle class="fg" cx="26" cy="26" r="23"/>' +
        '</svg>' +
        '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
      topRing = topBtn.querySelector('.fg');
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
      document.body.appendChild(topBtn);
    }
  }

  /* ---------- Главный экран ---------- */
  const tools = [];
  function buildHeroLayer() {
    const hero = document.querySelector('.band-hero');
    if (!hero) return;

    let orbs = hero.querySelector('.fx-orbs');
    if (!orbs && !reduce) {
      orbs = document.createElement('div');
      orbs.className = 'fx-orbs';
      orbs.setAttribute('aria-hidden', 'true');
      orbs.innerHTML = '<div class="fx-orb a"></div><div class="fx-orb b"></div>';
      hero.insertBefore(orbs, hero.firstChild);
    }

    let sparks = hero.querySelector('.fx-sparks');
    if (!sparks && !reduce && innerWidth >= 860) {
      sparks = document.createElement('div');
      sparks.className = 'fx-sparks';
      sparks.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 8; i++) {
        const sp = document.createElement('span');
        sp.className = 'fx-spark';
        const size = (2.5 + Math.random() * 3).toFixed(1);
        sp.style.width = sp.style.height = size + 'px';
        sp.style.left = (Math.random() * 100).toFixed(1) + '%';
        sp.style.setProperty('--dur', (10 + Math.random() * 8).toFixed(1) + 's');
        sp.style.setProperty('--dl', (-Math.random() * 14).toFixed(1) + 's');
        sp.style.setProperty('--dx', (Math.random() * 60 - 30).toFixed(0) + 'px');
        sp.style.setProperty('--op', (0.35 + Math.random() * 0.35).toFixed(2));
        sparks.appendChild(sp);
      }
      hero.insertBefore(sparks, hero.firstChild);
    }

    if (hero.querySelector('.fx-layer')) return;
    const layer = document.createElement('div');
    layer.className = 'fx-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML =
      '<div class="fx-tool fx-crane" data-amp="8" data-scroll=".05">' + craneSvg() + '</div>' +
      '<div class="fx-tool fx-roller" data-amp="14" data-scroll=".07">' + rollerSvg + '</div>' +
      '<div class="fx-tool fx-hammer" data-amp="22" data-scroll=".13">' + hammerSvg + '</div>' +
      '<div class="fx-tool fx-wrench" data-amp="18" data-scroll=".10">' + wrenchSvg + '</div>' +
      '<div class="fx-tool fx-hat" data-amp="24" data-scroll=".15">' + hatSvg + '</div>';
    hero.insertBefore(layer, hero.firstChild);
    layer.querySelectorAll('.fx-tool').forEach(el => tools.push({ el: el, amp: +el.dataset.amp, k: +el.dataset.scroll }));

    new IntersectionObserver(es => es.forEach(e => {
      layer.classList.toggle('fx-paused', !e.isIntersecting);
      if (orbs) orbs.classList.toggle('fx-paused', !e.isIntersecting);
      if (sparks) sparks.classList.toggle('fx-paused', !e.isIntersecting);
    }), { threshold: 0 }).observe(hero);
  }

  /* ---------- Прокрутка и параллакс ---------- */
  const decos = [];
  const narrow = matchMedia('(max-width: 1299px)');
  const navbar = document.querySelector('.navbar');
  let mx = 0, my = 0, tx = 0, ty = 0, sy = 0, raf = 0;

  function updateScrollEffects() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, sy / max)) : 0;
    if (progressBar) progressBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    if (topRing) topRing.style.strokeDashoffset = (RING_LEN * (1 - p)).toFixed(2);
    if (navbar) navbar.classList.toggle('scrolled', sy > 36);
    if (topBtn) topBtn.classList.toggle('show', sy > 380);
    if (mbar) mbar.classList.toggle('show', sy > 260);
  }

  function frame() {
    raf = 0;
    updateScrollEffects();
    if (!reduce) {
      mx += (tx - mx) * .08;
      my += (ty - my) * .08;
      if (tools.length && innerWidth >= 860) {
        const hero = document.querySelector('.band-hero');
        const limit = hero ? hero.offsetHeight : 800;
        const s = Math.min(sy, limit);
        tools.forEach(t => {
          t.el.style.transform = 'translate3d(' + (mx * t.amp).toFixed(1) + 'px,' + (my * t.amp - s * t.k).toFixed(1) + 'px,0)';
        });
      }
      if (!narrow.matches) {
        decos.forEach(d => {
          const r = d.band.getBoundingClientRect();
          if (r.bottom < -300 || r.top > innerHeight + 300) return;
          const c = r.top + r.height / 2 - innerHeight / 2;
          d.items.forEach(i => { i.el.style.transform = 'translate3d(0,' + (c * i.speed).toFixed(1) + 'px,0)'; });
        });
      }
      if (Math.abs(tx - mx) > .002 || Math.abs(ty - my) > .002) schedule();
    }
  }
  function schedule() { if (!raf) raf = requestAnimationFrame(frame); }

  function setupParallax() {
    if (!reduce && fine && tools.length) {
      window.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        tx = (e.clientX / innerWidth - .5) * 2;
        ty = (e.clientY / innerHeight - .5) * 2;
        schedule();
      }, { passive: true });
    }
    window.addEventListener('scroll', () => { sy = window.scrollY; schedule(); }, { passive: true });
    window.addEventListener('resize', schedule);
    sy = window.scrollY;
    schedule();
  }

  /* ---------- Инструменты на светлых блоках ---------- */
  const wrenchSvg2 = wrenchSvg.replace(/fxWm/g, 'fxWm2');
  const bucketSvg = '<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M44 74h112l-14 100a8 8 0 0 1-8 7H66a8 8 0 0 1-8-7z"/>' +
    '<path d="M36 74h128" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>' +
    '<path d="M58 74c0-52 84-52 84 0" fill="none" stroke="currentColor" stroke-width="7"/></svg>';
  const tapeSvg = '<svg viewBox="0 0 200 200" aria-hidden="true"><path fill-rule="evenodd" d="M62 60h76a22 22 0 0 1 22 22v56a22 22 0 0 1-22 22H62a22 22 0 0 1-22-22V82a22 22 0 0 1 22-22zM100 88a26 26 0 1 0 0 52a26 26 0 1 0 0-52z"/>' +
    '<rect x="150" y="124" width="42" height="12" rx="3"/></svg>';
  const screwdriverSvg = '<svg viewBox="0 0 200 200" aria-hidden="true"><g transform="rotate(-35 100 100)"><rect x="14" y="82" width="64" height="36" rx="16"/>' +
    '<rect x="78" y="95" width="92" height="10" rx="4"/><path d="M170 92l22 8-22 8z"/></g></svg>';
  const trowelSvg = '<svg viewBox="0 0 200 200" aria-hidden="true"><g transform="rotate(-30 100 100)"><rect x="12" y="88" width="62" height="24" rx="12"/>' +
    '<path d="M74 100h34" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><path d="M106 62l82 38-82 38c-12-24-12-52 0-76z"/></g></svg>';
  const decoSvg = { hammer: hammerSvg, wrench: wrenchSvg2, hat: hatSvg, bucket: bucketSvg, tape: tapeSvg, screwdriver: screwdriverSvg, trowel: trowelSvg };
  const decoMap = {
    'band-dark':   [['bucket', 'tl', 'o', .10], ['trowel', 'br', '', -.08]],
    'band-sand':   [['tape', 'tr', '', .08], ['screwdriver', 'bl', 'o', -.07]],
    'band-steel':  [['hammer', 'tl', '', .07], ['hat', 'br', 'o', -.08]],
    'band-accent': [['wrench', 'tr', '', .08], ['trowel', 'bl', '', -.07]]
  };
  function buildDecos() {
    document.querySelectorAll('.band').forEach(band => {
      const key = Object.keys(decoMap).find(k => band.classList.contains(k));
      if (!key || band.querySelector('.fx-deco')) return;
      const layer = document.createElement('div');
      layer.className = 'fx-deco';
      layer.setAttribute('aria-hidden', 'true');
      const items = [];
      decoMap[key].forEach(def => {
        const d = document.createElement('div');
        d.className = 'fx-d ' + def[1] + (def[2] ? ' ' + def[2] : '');
        d.innerHTML = decoSvg[def[0]];
        layer.appendChild(d);
        items.push({ el: d, speed: def[3] });
      });
      band.insertBefore(layer, band.firstChild);
      decos.push({ band: band, items: items });
    });
  }

  /* ---------- Картинки между секциями ---------- */
  function setupDividers() {
    const io = new IntersectionObserver((es, o) => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); }
    }), { rootMargin: '0px 0px -22% 0px' });
    let n = 0;
    document.querySelectorAll('main > .band').forEach(band => {
      if (band.classList.contains('band-hero') || band.classList.contains('band-black')) return;
      const prev = band.previousElementSibling;
      if (!prev || prev.classList.contains('fx-marquee-wrap') || prev.classList.contains('fx-divider')) return;
      n++;
      const div = document.createElement('div');
      div.className = 'fx-divider';
      div.setAttribute('aria-hidden', 'true');
      div.innerHTML = '<div class="dv-row">' + ['left', 'center', 'right'].map(pos =>
        '<figure class="dv dv-' + pos + '"><img alt="" src="images/divider/' + pos + '-' + n + '.png" data-imgs="' + pos + '"></figure>').join('') + '</div>';
      band.parentNode.insertBefore(div, band);
      div.querySelectorAll('img').forEach(im => {
        im.addEventListener('load', () => { if (im.naturalWidth > 0) im.parentNode.classList.add('ok'); });
        im.addEventListener('error', () => { if (window.__imgFail) window.__imgFail(im); });
      });
      io.observe(div);
    });
  }

  /* ---------- Значки в карточках контактов ---------- */
  const PANEL_ICONS = {
    hours: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path class="hr" d="M12 12V8"/><path class="mn" d="M12 12h5"/></svg>',
    contacts: '<svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    address: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
  };
  function decoratePanels() {
    Object.keys(PANEL_ICONS).forEach(id => {
      const p = document.getElementById(id);
      if (!p || !p.classList.contains('panel') || p.querySelector('.pn-ico')) return;
      const s = document.createElement('span');
      s.className = 'pn-ico pn-' + id;
      s.setAttribute('aria-hidden', 'true');
      s.innerHTML = PANEL_ICONS[id];
      p.insertBefore(s, p.firstChild);
    });
  }

  /* ---------- Звёзды отзывов ---------- */
  function setupStars() {
    document.querySelectorAll('.review .stars').forEach(s => {
      if (s.dataset.fx) return;
      s.dataset.fx = '1';
      const t = s.textContent.trim();
      s.textContent = '';
      Array.from(t).forEach((ch, i) => {
        const e = document.createElement('i');
        e.textContent = ch;
        e.style.setProperty('--n', i);
        s.appendChild(e);
      });
    });
    const io = new IntersectionObserver((es, o) => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('pop'); o.unobserve(e.target); }
    }), { threshold: .5 });
    document.querySelectorAll('.review').forEach(r => io.observe(r));
  }

  /* ---------- Волна появления в сетках ---------- */
  function staggerGrids() {
    ['.cards', '.products', '.steps', '.faq', '.info', '.reviews'].forEach(sel => {
      document.querySelectorAll(sel).forEach(g => {
        Array.from(g.children).forEach((c, i) => {
          if (c.classList.contains('reveal')) c.style.setProperty('--rd', Math.min(i, 8) * 60 + 'ms');
        });
      });
    });
  }

  /* ---------- Заголовок по словам ---------- */
  function splitHeadline(force) {
    const h1 = document.querySelector('.hero h1');
    if (!h1 || (h1.dataset.fx && !force)) return;
    h1.dataset.fx = '1';
    h1.classList.remove('fx-split');
    const frag = document.createDocumentFragment();
    let i = 0;
    const word = node => {
      const s = document.createElement('span');
      s.className = 'fx-word';
      s.style.setProperty('--i', i++);
      s.appendChild(node);
      frag.appendChild(s);
    };
    [...h1.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(' '));
          else word(document.createTextNode(part));
        });
      } else word(n.cloneNode(true));
    });
    h1.textContent = '';
    h1.appendChild(frag);
    h1.classList.add('fx-split');
  }
  window.OLZHA_FX = { splitHeadline: function () { if (!reduce) splitHeadline(true); } };

  /* ---------- Кирпичная стена ---------- */
  function buildWall() {
    const band = document.querySelector('.band-black');
    if (!band || band.querySelector('.fx-wall')) return;
    const wall = document.createElement('div');
    wall.className = 'fx-wall';
    wall.setAttribute('aria-hidden', 'true');
    const cols = Math.ceil(Math.max(innerWidth, 400) / 64) + 2;
    let seed = 7;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (let r = 0; r < 3; r++) {
      const row = document.createElement('div');
      row.className = 'fx-row';
      for (let c = 0; c < cols; c++) {
        const b = document.createElement('i');
        b.className = 'fx-brick';
        b.style.setProperty('--l', (36 + rnd() * 12).toFixed(0) + '%');
        b.style.setProperty('--r', (rnd() * 24 - 12).toFixed(0) + 'deg');
        b.style.setProperty('--d', ((2 - r) * 160 + c * 18 + rnd() * 60).toFixed(0));
        row.appendChild(b);
      }
      wall.appendChild(row);
    }
    band.insertBefore(wall, band.firstChild);
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { wall.classList.add('built'); o.disconnect(); } }), { threshold: .3 }).observe(wall);
  }

  /* ---------- Чертёж ---------- */
  function buildBlueprint() {
    const band = document.querySelector('.band-steel');
    if (!band || band.querySelector('.fx-blueprint')) return;
    const paths = [
      'M30 40H350V260H30Z', 'M190 40V150', 'M30 150H110M140 150H350', 'M250 150V260',
      'M110 150V120M110 120A30 30 0 0 1 140 150', 'M70 36H130M70 44H130', 'M260 36H320M260 44H320', 'M346 190V232M354 190V232',
      'M30 18H350M30 12V24M350 12V24', 'M10 40V260M4 40H16M4 260H16', 'M50 60H130V120H50Z', 'M215 190H235V230H215Z'
    ];
    const wrap = document.createElement('div');
    wrap.className = 'fx-blueprint';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = '<svg viewBox="0 0 380 300">' +
      paths.map((d, k) => '<path pathLength="1" style="--k:' + k + '" d="' + d + '"/>').join('') +
      '<circle pathLength="1" style="--k:12" cx="270" cy="100" r="22"/><circle pathLength="1" style="--k:13" cx="290" cy="215" r="14"/>' +
      '<text x="170" y="10">12 000</text><text x="14" y="154" transform="rotate(-90 14 154)">8 000</text></svg>';
    band.insertBefore(wrap, band.firstChild);
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { wrap.classList.add('draw'); o.disconnect(); } }), { threshold: .25 }).observe(band);
  }

  /* ---------- Аккуратный наклон и подсветка карточек ---------- */
  function setupTiltAndSpotlight() {
    if (reduce || !fine) return;
    document.querySelectorAll('.card, .product, .rent, .panel, .review').forEach(el => {
      const canTilt = el.classList.contains('card') || el.classList.contains('panel');
      el.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
        if (canTilt) {
          const x = (e.clientX - r.left) / r.width - .5;
          const y = (e.clientY - r.top) / r.height - .5;
          el.style.transition = 'transform .12s ease-out, box-shadow .3s ease, border-color .3s ease';
          el.style.transform = 'perspective(900px) rotateX(' + (-y * 4.5).toFixed(2) + 'deg) rotateY(' + (x * 5.5).toFixed(2) + 'deg) translateY(-4px)';
        }
      });
      if (canTilt) {
        el.addEventListener('pointerleave', () => {
          el.style.transition = 'transform .45s cubic-bezier(.16, 1, .3, 1), box-shadow .3s ease, border-color .3s ease';
          el.style.transform = '';
          setTimeout(() => { el.style.transition = ''; }, 460);
        });
      }
    });
  }

  /* ---------- Волна при клике ---------- */
  function setupRipples() {
    if (reduce) return;
    document.addEventListener('pointerdown', e => {
      const btn = e.target.closest('.btn, .wa-btn, .cart-add, .rent-add, .chip');
      if (!btn || btn.disabled) return;
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const wave = document.createElement('span');
      wave.className = 'fx-ripple';
      wave.style.width = wave.style.height = size + 'px';
      wave.style.left = (e.clientX - r.left - size / 2) + 'px';
      wave.style.top = (e.clientY - r.top - size / 2) + 'px';
      btn.appendChild(wave);
      setTimeout(() => wave.remove(), 660);
    }, { passive: true });
  }

  /* ---------- Плавное проявление фото ---------- */
  function setupImageFade() {
    if (reduce) return;
    document.querySelectorAll('.thumb img, .slide img, .gh-img img').forEach(im => {
      if (im.complete) {
        if (im.naturalWidth > 0) im.classList.add('fx-img-ready');
        return;
      }
      im.classList.add('fx-img-fade');
      im.addEventListener('load', () => im.classList.add('fx-img-ready'), { once: true });
      im.addEventListener('error', () => im.classList.add('fx-img-ready'), { once: true });
    });
  }

  /* ---------- Лента партнёров ---------- */
  function setupPartners() {
    const track = document.getElementById('partnersTrack');
    if (!track) return;
    const box = track.parentNode;
    const slots = Array.from(track.querySelectorAll('.partner'));
    const settled = p => p.classList.contains('ok') || !p.querySelector('img');
    let waited = 0;

    function finish() {
      const ok = slots.filter(p => p.classList.contains('ok'));
      if (ok.length) slots.forEach(p => { if (!ok.includes(p)) p.remove(); });
      const set = Array.from(track.querySelectorAll('.partner'));
      if (set.length && !reduce) {
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        const first = set[0].offsetLeft;
        const last = set[set.length - 1];
        const shift = last.offsetLeft + last.offsetWidth + gap - first;
        if (shift > 0) {
          const clone = () => set.forEach(p => {
            const c = p.cloneNode(true);
            c.setAttribute('aria-hidden', 'true');
            const im = c.querySelector('img');
            if (im) { im.removeAttribute('onerror'); im.removeAttribute('onload'); im.removeAttribute('loading'); }
            track.appendChild(c);
          });
          let total = 1;
          while (shift * total < innerWidth * 2 + shift && total < 10) { clone(); total++; }
          clone();
          track.style.setProperty('--shift', shift + 'px');
          track.style.setProperty('--dur', Math.max(20, shift / 45).toFixed(1) + 's');
          track.classList.add('run');
        }
      }
      box.classList.add('ready');
    }

    function check() {
      if (slots.every(settled) || waited >= 9000) { finish(); return; }
      waited += 250;
      setTimeout(check, 250);
    }
    if (document.readyState === 'complete') check(); else window.addEventListener('load', check);
  }


  /* ---------- Авто-подхват расширения favicon (png/jpg/webp/svg) из логотипа ---------- */
  function syncFavicon() {
    const logoImg = document.querySelector('.brand-icon img');
    if (!logoImg) return;
    const apply = () => {
      if (logoImg.naturalWidth > 0 && logoImg.currentSrc) {
        let link = document.querySelector('link[rel="icon"]');
        if (!link) {
          link = document.createElement('link');
          link.rel = 'icon';
          document.head.appendChild(link);
        }
        link.removeAttribute('type');
        link.href = logoImg.currentSrc;
      }
    };
    if (logoImg.complete) apply();
    logoImg.addEventListener('load', apply);
  }

  /* ---------- Запуск ---------- */
  function init() {
    document.documentElement.classList.add('fx-ready');
    const steps = [
      syncFavicon,
      buildTrustStrip,
      buildCopyAddress,
      buildMobileBar,
      buildScrollUI,
      buildHeroLayer,
      () => { if (!reduce) splitHeadline(); },
      buildDecos, setupParallax, setupDividers, buildWall, buildBlueprint,
      decoratePanels, setupStars, staggerGrids, setupTiltAndSpotlight,
      setupRipples, setupImageFade, setupPartners
    ];
    steps.forEach(fn => { try { fn(); } catch (e) { if (window.console) console.error('fx:', e); } });
    applyFxLang();
    new MutationObserver(applyFxLang).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();