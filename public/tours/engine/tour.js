// One player for every guided tour. A tour page holds its own screens (#screens) and passes
// its definition here; this file builds the intro (context first) and the 3D corridor
// (screens after) around them. Chapters and rooms are data: a new tour is a definition.
//
// It runs two ways. Standalone (public/<project>/index.html): it takes the whole document and
// routes by location.hash (#intro-1, #sala-2). Inside the portfolio app (src/components/Tour):
// the app passes opts.root, an element inside a shadow root so neither side's CSS leaks into
// the other, opts.router (the step lives in the app's own hash route) and opts.onExit; the
// returned destroy() stops every loop and listener when the app closes the tour.
import { createCorridor } from './corridor.js';
import { createFigure } from './figure.js';

const UI = {
  es: {
    guided: 'Visita guiada',
    skip: 'Saltar al recorrido',
    enter: 'Entrar al recorrido',
    rooms: (n) => `${n} salas en 3D`,
    intro: 'Introducción',
    overview: 'Vista general',
    tour: 'Recorrido',
    room: (i, n) => `Sala <b>${i}</b> / ${n}`,
    hint: '◀ ▶ o flechas · acércate a leer',
    pending: 'Texto pendiente',
    pendingBy: 'lo completa Eduardo',
    photo: 'Foto',
    prev: 'Anterior',
    next: 'Siguiente',
    chapters: 'Capítulos',
    play: 'Jugar',
    auto: 'Auto',
    playHint: 'toca la pantalla de enfrente · ◀ ▶ para moverte',
    rotate: 'Gira tu celular',
    rotateSub: 'El recorrido en 3D está hecho para verse en horizontal.',
    exit: 'Volver al portafolio',
    language: 'Idioma',
  },
  en: {
    guided: 'Guided tour',
    skip: 'Skip to the tour',
    enter: 'Enter the tour',
    rooms: (n) => `${n} rooms in 3D`,
    intro: 'Introduction',
    overview: 'Overview',
    tour: 'Tour',
    room: (i, n) => `Room <b>${i}</b> / ${n}`,
    hint: '◀ ▶ or arrow keys · come closer to read',
    pending: 'Text pending',
    pendingBy: 'Eduardo fills this in',
    photo: 'Photo',
    prev: 'Previous',
    next: 'Next',
    chapters: 'Chapters',
    play: 'Play',
    auto: 'Auto',
    playHint: 'tap the screen in front · ◀ ▶ to move',
    rotate: 'Turn your phone',
    rotateSub: 'The 3D tour is made to be seen in landscape.',
    exit: 'Back to the portfolio',
    language: 'Language',
  },
  pt: {
    guided: 'Visita guiada',
    skip: 'Pular para o tour',
    enter: 'Entrar no tour',
    rooms: (n) => `${n} salas em 3D`,
    intro: 'Introdução',
    overview: 'Visão geral',
    tour: 'Tour',
    room: (i, n) => `Sala <b>${i}</b> / ${n}`,
    hint: '◀ ▶ ou setas · aproxime-se para ler',
    pending: 'Texto pendente',
    pendingBy: 'Eduardo preenche depois',
    photo: 'Foto',
    prev: 'Anterior',
    next: 'Próximo',
    chapters: 'Capítulos',
    play: 'Jogar',
    auto: 'Auto',
    playHint: 'toque na tela à frente · ◀ ▶ para mover',
    rotate: 'Gire o celular',
    rotateSub: 'O tour em 3D foi feito para ser visto na horizontal.',
    exit: 'Voltar ao portfólio',
    language: 'Idioma',
  },
  fr: {
    guided: 'Visite guidée',
    skip: 'Passer à la visite',
    enter: 'Entrer dans la visite',
    rooms: (n) => `${n} salles en 3D`,
    intro: 'Introduction',
    overview: 'Vue d’ensemble',
    tour: 'Visite',
    room: (i, n) => `Salle <b>${i}</b> / ${n}`,
    hint: '◀ ▶ ou flèches · approchez-vous pour lire',
    pending: 'Texte à venir',
    pendingBy: 'Eduardo le complétera',
    photo: 'Photo',
    prev: 'Précédent',
    next: 'Suivant',
    chapters: 'Chapitres',
    play: 'Jouer',
    auto: 'Auto',
    playHint: 'touchez l’écran devant · ◀ ▶ pour vous déplacer',
    rotate: 'Tournez votre téléphone',
    rotateSub: 'La visite en 3D est conçue pour être vue en mode paysage.',
    exit: 'Retour au portfolio',
    language: 'Langue',
  },
  de: {
    guided: 'Geführte Tour',
    skip: 'Zur Tour springen',
    enter: 'Tour betreten',
    rooms: (n) => `${n} Räume in 3D`,
    intro: 'Einführung',
    overview: 'Überblick',
    tour: 'Tour',
    room: (i, n) => `Raum <b>${i}</b> / ${n}`,
    hint: '◀ ▶ oder Pfeiltasten · näher kommen zum Lesen',
    pending: 'Text folgt',
    pendingBy: 'Eduardo ergänzt das',
    photo: 'Foto',
    prev: 'Zurück',
    next: 'Weiter',
    chapters: 'Kapitel',
    play: 'Spielen',
    auto: 'Auto',
    playHint: 'tippe auf den Bildschirm vorn · ◀ ▶ zum Bewegen',
    rotate: 'Dreh dein Handy',
    rotateSub: 'Die 3D-Tour ist für die Querformat-Ansicht gemacht.',
    exit: 'Zurück zum Portfolio',
    language: 'Sprache',
  },
};

// Endonyms for the in-tour language picker — each language shown in its own name.
const LANG_NAMES = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', de: 'Deutsch' };

// Same key the portfolio's language picker writes (src/i18n.ts).
function pickLanguage(supported, forced) {
  let lang = forced;
  if (lang && supported.includes(lang.slice(0, 2))) return lang.slice(0, 2);
  try {
    lang = localStorage.getItem('portfolio-language-choice');
  } catch {
    /* Storage is optional. */
  }
  lang = (new URLSearchParams(location.search).get('lang') || lang || navigator.language || 'en').slice(0, 2);
  return supported.includes(lang) ? lang : supported.includes('en') ? 'en' : supported[0];
}

// Standalone routing: the step is the whole hash.
const hashRouter = {
  get: () => location.hash.slice(1),
  set: (key) => (location.hash = key),
  replace: (key) => history.replaceState(null, '', `#${key}`),
  listen: (cb) => {
    addEventListener('hashchange', cb);
    return () => removeEventListener('hashchange', cb);
  },
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export function startTour(def, opts = {}) {
  const lang = pickLanguage(def.languages, opts.lang);
  const ui = UI[lang] ?? UI.en;
  const t = (v) => (v == null ? '' : typeof v === 'string' ? v : v[lang] ?? v.en ?? Object.values(v)[0]);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const embedded = !!opts.root;
  // host: where the tour's markup goes. state: the element carrying data-mode (tour.css keys on
  // [data-mode]). scope: where to look elements up (the shadow root when embedded).
  const host = opts.root || document.body;
  const state = embedded ? host : document.body;
  scope = host.getRootNode();
  const router = opts.router || hashRouter;
  const offs = [];
  const on = (target, type, fn, o) => {
    target.addEventListener(type, fn, o);
    offs.push(() => target.removeEventListener(type, fn, o));
  };
  if (!embedded) {
    document.documentElement.lang = lang;
    document.title = `${def.brand.name} · ${ui.guided}`;
  }
  for (const [k, v] of Object.entries(def.theme.css)) (embedded ? host : document.documentElement).style.setProperty(k, v);

  const chapters = def.intro;
  const screensRoot = opts.screensRoot || document.getElementById('screens');
  const playable = typeof def.play === 'function';
  // Fill the screens before anything clones them (the corridor and the chapter thumbnails).
  def.prepare?.(screensRoot, { lang, t });
  const brandHtml = `<span class="iso">${def.brand.markSvg}</span><span>${def.brand.wordmarkHtml} · ${esc(ui.tour.toLowerCase())}</span>`;

  host.insertAdjacentHTML(
    'afterbegin',
    `
    <div class="stage3d" aria-hidden="true"><canvas id="bg"></canvas><div id="css3d"></div></div>
    <div class="wash" aria-hidden="true"></div>
    <canvas id="fig" aria-hidden="true"></canvas>
    <header class="topbar">
      <a class="brand" href="#intro-1">${brandHtml}</a>
      <nav class="tabs" aria-label="${esc(ui.chapters)}">${chapters
        .map((c, i) => `<a href="#intro-${i + 1}"><b>${i + 1}</b>${esc(t(c.name))}</a>`)
        .join('')}</nav>
      <a class="skip" href="#sala-1">${esc(ui.skip)} →</a>
      <a class="back" href="#intro-1">← ${esc(ui.intro)}</a>
      ${opts.onExit ? `<button class="close" id="close" aria-label="${esc(opts.exitLabel || ui.exit)}" title="${esc(opts.exitLabel || ui.exit)}">✕</button>` : ''}
    </header>
    <main class="page" id="page" aria-live="polite"></main>
    <div class="roomlabel" aria-live="polite"><div class="k" id="rl-k"></div><h2 id="rl-t"></h2><p id="rl-p"></p><div class="count" id="rl-c"></div></div>
    <nav class="dock" aria-label="${esc(ui.chapters)}">
      ${playable ? `<div class="modeseg" id="modeseg"><button data-play="play" class="on">✦ ${esc(ui.play)}</button><button data-play="auto">▶ ${esc(ui.auto)}</button></div>` : ''}
      <button class="nav-btn" id="prev" aria-label="${esc(ui.prev)}">◀</button>
      <div class="dots" id="dots"></div>
      <button class="nav-btn" id="next" aria-label="${esc(ui.next)}">▶</button>
    </nav>
    <a class="enter" href="#sala-1">${esc(ui.enter)} <small>${esc(ui.rooms(def.rooms.length))}</small> <span aria-hidden="true">→</span></a>
    <div class="cue" id="cue" aria-live="polite"></div>
    <div class="hint">${esc(playable ? ui.playHint : ui.hint)}</div>
    ${opts.onExit ? `<button class="exit-home" id="exit-home" aria-label="${esc(opts.exitLabel || ui.exit)}"><span aria-hidden="true">←</span>${esc(opts.exitLabel || ui.exit)}</button>` : ''}
    ${def.languages && def.languages.length > 1 ? `<div class="langpick"><svg class="globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/></svg><select id="lang-select" aria-label="${esc(ui.language)}">${def.languages.map((l) => `<option value="${l}"${l === lang ? ' selected' : ''}>${esc(LANG_NAMES[l] || l.toUpperCase())}</option>`).join('')}</select><span class="caret" aria-hidden="true">▾</span></div>` : ''}
    <div class="rotate" role="status"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="15" y="6" width="18" height="30" rx="3"/><path d="M22 31h4"/><path d="M8 30a16 16 0 0 0 14 12"/><path d="m18 44 4-2-2-4"/></svg><b>${esc(ui.rotate)}</b><span>${esc(ui.rotateSub)}</span></div>`,
  );

  const page = byId('page');
  const dots = byId('dots');
  const tabs = [...scope.querySelectorAll('.tabs a')];
  if (opts.onExit) {
    host.querySelector('.topbar').classList.add('has-close');
    byId('close').onclick = () => opts.onExit();
    byId('exit-home').onclick = () => opts.onExit();
  }
  // In-tour language picker. Embedded (the portfolio app) hands the choice back through
  // opts.onLanguageChange, which changes the app's language and re-mounts the tour; standalone
  // persists the choice and reloads with ?lang, which pickLanguage reads on the way back up.
  const langSel = byId('lang-select');
  if (langSel) langSel.onchange = () => switchLang(langSel.value);
  function switchLang(next) {
    if (!next || next === lang) return;
    if (opts.onLanguageChange) return opts.onLanguageChange(next);
    try {
      localStorage.setItem('portfolio-language-choice', next);
    } catch {
      /* Storage is optional. */
    }
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    location.href = url.href;
  }
  const rl = { k: byId('rl-k'), t: byId('rl-t'), p: byId('rl-p'), c: byId('rl-c') };

  let mode = null;
  let chapter = 0;
  let play = 'play';
  let autoTimer = null;
  let triggers = [];

  const corridor = createCorridor({
    canvas: byId('bg'),
    cssHost: byId('css3d'),
    screensRoot,
    roomIds: def.rooms.map((r) => r.id),
    theme: def.theme.three,
    buildCenterpiece: def.centerpiece,
    reducedMotion,
    // Narrow layout (see tour.css @media max-width:900px): the cue sits under the header and the
    // room text above the dock, so the screen is framed in the band left between them.
    safeArea() {
      if (mode !== 'tour') return null;
      // Phone held sideways (tour.css @media max-height:500px landscape): the room text is a
      // narrow column on the left and the dock a slim bar at the bottom, so the screen takes
      // the box to the right of the one and above the other.
      if (matchMedia('(max-height: 500px) and (orientation: landscape)').matches) {
        const label = scope.querySelector('.roomlabel').getBoundingClientRect();
        const dock = scope.querySelector('.dock').getBoundingClientRect();
        const bar = scope.querySelector('.topbar').getBoundingClientRect();
        return { top: bar.bottom, bottom: dock.top - 6, left: label.right + 10, right: innerWidth - 10 };
      }
      if (innerWidth > 900) return null;
      const cueEl = byId('cue');
      const top = cueEl ? cueEl.offsetTop + cueEl.offsetHeight + 10 : 72;
      const label = scope.querySelector('.roomlabel').getBoundingClientRect();
      return { top, bottom: label.top - 10 };
    },
    onStation(i, st) {
      if (mode !== 'tour') return;
      if (st.overview) {
        rl.k.textContent = ui.tour;
        rl.t.textContent = t(def.overview.title);
        rl.p.textContent = t(def.overview.body);
        rl.c.textContent = ui.overview;
      } else {
        const r = def.rooms[st.room];
        rl.k.textContent = t(r.kicker);
        rl.t.textContent = t(r.title);
        rl.p.textContent = t(r.body);
        rl.c.innerHTML = ui.room(st.room + 1, def.rooms.length);
      }
      // Only the screen in front takes clicks, so you play the room you are looking at.
      corridor.screens?.forEach((el, k) => el.classList.toggle('active-room', !st.overview && k === st.room));
      armCue(st);
      scheduleAuto(i);
      // One piece stays behind the corridor; a list would change it per station.
      const look = def.figure?.wardrobe?.tour;
      figure?.place('tour', Array.isArray(look) ? look[i % look.length] : look);
      drawDots(corridor.count, i);
      if (router.get() !== `sala-${i}`) router.replace(`sala-${i}`);
    },
  });

  const cue = byId('cue');
  if (playable) {
    const ctx = {
      lang,
      t,
      kick: corridor.kick,
      repaint: corridor.repaint,
      screens: corridor.screens,
      // A room whose flow ends hands the visitor to the next one.
      next: () => mode === 'tour' && corridor.next(),
      prev: () => mode === 'tour' && corridor.prev(),
      // A room moves the pulse to the control its flow expects next (only in play mode).
      point: (el) => {
        scope.querySelectorAll('#css3d .pulse').forEach((e) => e.classList.remove('pulse'));
        if (el && mode === 'tour' && play === 'play') el.classList.add('pulse');
      },
    };
    triggers = corridor.screens.map((el, i) => def.play(el, def.rooms[i].id, ctx) || null);
    byId('modeseg').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      play = b.dataset.play;
      [...e.currentTarget.children].forEach((x) => x.classList.toggle('on', x === b));
      if (mode === 'tour') {
        armCue({ room: roomOf(corridor.index), overview: corridor.index === 0 });
        scheduleAuto(corridor.index);
      }
    });
  }
  function roomOf(i) {
    return i - 1;
  }
  function armCue(st) {
    scope.querySelectorAll('#css3d .pulse').forEach((e) => e.classList.remove('pulse'));
    if (!playable) return;
    cue.classList.remove('show');
    if (mode !== 'tour' || st.overview || play !== 'play') return;
    const trig = triggers[st.room];
    (typeof trig === 'function' ? trig() : trig)?.classList.add('pulse');
    const text = t(def.rooms[st.room].cue);
    if (text) {
      cue.textContent = text;
      cue.classList.add('show');
    }
  }
  function scheduleAuto(i) {
    clearTimeout(autoTimer);
    if (!playable || mode !== 'tour' || play !== 'auto') return;
    autoTimer = setTimeout(() => corridor.goTo(i + 1), i === 0 ? 3000 : 5200);
  }

  const figure = def.figure
    ? createFigure({
        canvas: byId('fig'),
        theme: def.theme.three,
        pieces: def.figure.pieces,
        placements: def.figure.placements,
        reducedMotion,
      })
    : null;

  function drawDots(n, on) {
    dots.innerHTML = Array.from(
      { length: n },
      (_, i) => `<button class="dot${i === on ? ' on' : ''}" data-i="${i}" aria-label="${i + 1}"></button>`,
    ).join('');
  }

  function showIntro(i) {
    chapter = Math.max(0, Math.min(chapters.length - 1, i));
    const c = chapters[chapter];
    mode = 'intro';
    clearTimeout(autoTimer);
    cue?.classList.remove('show');
    state.dataset.mode = 'intro';
    state.dataset.chapter = c.type;
    corridor.goTo(0, true);
    corridor.setResting(true);
    figure?.setRunning(true);
    figure?.place(c.type, def.figure?.wardrobe?.[c.type]);
    page.className = `page ch-${c.type}`;
    page.innerHTML = renderChapter(c);
    afterRender(c);
    tabs.forEach((a, k) => a.classList.toggle('on', k === chapter));
    drawDots(chapters.length, chapter);
  }

  function showTour(station) {
    mode = 'tour';
    state.dataset.mode = 'tour';
    delete state.dataset.chapter;
    figure?.setRunning(true);
    corridor.setResting(false);
    corridor.goTo(station, false);
  }

  function route() {
    const m = router.get().match(/^(intro|sala)-(\d+)$/);
    if (m && m[1] === 'sala') return showTour(+m[2]);
    if (m && m[1] === 'intro') return showIntro(+m[2] - 1);
    return chapters.length ? showIntro(0) : showTour(1);
  }

  const go = (hash) => {
    const key = hash.replace(/^#/, '');
    if (router.get() === key) route();
    else router.set(key);
  };
  // In-tour links (#intro-2, #sala-1) go through the router, so they also work inside the app,
  // where the page hash belongs to the app's own routes.
  on(host, 'click', (e) => {
    const a = e.target.closest?.('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    go(a.getAttribute('href'));
  });
  const step = (d) => {
    if (mode === 'tour') return d > 0 ? corridor.next() : corridor.prev();
    const n = chapter + d;
    if (n >= chapters.length) return go('#sala-1');
    if (n >= 0) go(`#intro-${n + 1}`);
  };

  byId('prev').onclick = () => step(-1);
  byId('next').onclick = () => step(1);
  dots.addEventListener('click', (e) => {
    const b = e.target.closest('.dot');
    if (!b) return;
    if (mode === 'tour') corridor.goTo(+b.dataset.i);
    else go(`#intro-${+b.dataset.i + 1}`);
  });
  on(window, 'keydown', (e) => {
    // Typing in a screen (the activity log's search) keeps its arrow keys.
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.composedPath?.()[0]?.tagName)) return;
    if (e.key === 'Escape' && mode === 'intro' && opts.onExit) return opts.onExit();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'Escape' && mode === 'tour' && chapters.length) go('#intro-1');
  });
  let touchX = null;
  on(window, 'touchstart', (e) => (touchX = e.touches[0].clientX), { passive: true });
  on(window, 'touchend', (e) => {
    if (touchX == null || mode !== 'tour') return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });
  offs.push(router.listen(route));
  on(window, 'resize', () => mode === 'intro' && fitThumbs());
  route();

  return {
    destroy() {
      clearTimeout(autoTimer);
      offs.forEach((off) => off());
      corridor.destroy();
      figure?.destroy();
    },
  };

  // ---------- chapter templates ----------

  function renderChapter(c) {
    const kicker = `<div class="k">${esc(ui.guided)} · <span>${esc(t(c.name))}</span></div>`;
    switch (c.type) {
      case 'company':
        return `
          ${kicker}
          <div class="mark-row"><div class="word">${def.brand.wordmarkHtml}</div><span class="iso big">${def.brand.markSvg}</span></div>
          <div class="under">
            <h2>${t(c.statement)}</h2>
            <div>
              <p class="lead">${t(c.lead)}</p>
              <dl>${c.facts.map((f) => `<div><dt>${esc(t(f.label))}</dt><dd>${esc(t(f.value))}</dd></div>`).join('')}</dl>
            </div>
          </div>`;
      case 'built':
        return `
          <div class="head">
            <div>${kicker}<h2>${t(c.title)}</h2></div>
            <p class="lead">${esc(t(c.lead))}</p>
          </div>
          <div class="strip">${c.pieces
            .map(
              (p, i) => `
            <figure class="shot">
              <div class="frame"><div class="thumb" data-room="${esc(p.room)}"></div></div>
              <figcaption><span class="n">${['i.', 'ii.', 'iii.', 'iv.', 'v.', 'vi.'][i]}</span><span class="t">${esc(t(p.title))}</span><span class="w">${esc(t(p.area))}</span></figcaption>
            </figure>`,
            )
            .join('')}</div>
          ${c.stack ? `<ul class="stack">${c.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}`;
      case 'founders': {
        const side = (who, title, text, cls) => `
          <div class="side ${cls}">
            <div class="who">${esc(t(who))}</div>
            <h3>${esc(t(title))}</h3>
            ${text ? `<p class="lead">${esc(t(text))}</p>` : bars([96, 88, 92, 46])}
          </div>`;
        const pending = !c.asked || !c.decided || !c.result;
        return `
          <div class="top">${kicker}<h2>${t(c.title)}</h2></div>
          <div class="talk">
            ${side(c.themLabel, c.askedTitle, c.asked, 'them')}
            <div class="amp" aria-hidden="true">&amp;</div>
            ${side(c.meLabel, c.decidedTitle, c.decided, 'me')}
          </div>
          <div class="out">
            <h3>${esc(t(c.resultTitle))}</h3>
            ${c.result ? `<p class="lead">${esc(t(c.result))}</p>` : bars([92, 64])}
            ${pending ? pendingNote() : ''}
          </div>`;
      }
      case 'testimonials': {
        const q = c.quotes;
        return `
          <div class="portrait" id="portrait"></div>
          <div>
            ${kicker}
            <h2>${t(c.title)}</h2>
            <div class="bigq" aria-hidden="true">“</div>
            <blockquote id="quote"></blockquote>
            <div class="by">
              <div id="who"></div>
              ${q.length > 1 ? `<button class="pager" id="pager"><span id="pg"></span><span class="av" id="pav"></span><span aria-hidden="true">→</span></button>` : ''}
            </div>
            ${q.some((x) => !x.quote || !x.photo) ? pendingNote() : ''}
          </div>`;
      }
      default:
        return kicker;
    }
  }

  function afterRender(c) {
    if (c.type === 'built') fitThumbs();
    if (c.type === 'testimonials') showQuote(c, 0);
  }

  function showQuote(c, i) {
    const q = c.quotes[i];
    const person =
      '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="14" r="7.5"/><path d="M4 40c1.6-9 7.6-14 16-14s14.4 5 16 14z"/></svg>';
    byId('portrait').innerHTML = q.photo
      ? `<img src="${esc(q.photo)}" alt="${esc(t(q.name))}">`
      : `<span class="chip">${esc(ui.photo)}</span>${person}`;
    byId('quote').innerHTML = q.quote ? `<p>${esc(t(q.quote))}</p>` : bars([100, 94, 97, 60]);
    byId('who').innerHTML = `<b>${esc(t(q.name))}</b><small>${esc(t(q.role))}</small>`;
    const pager = byId('pager');
    if (!pager) return;
    const nextI = (i + 1) % c.quotes.length;
    const nq = c.quotes[nextI];
    byId('pg').innerHTML = `<span class="cur">${String(i + 1).padStart(2, '0')}</span> / ${String(c.quotes.length).padStart(2, '0')}`;
    byId('pav').innerHTML = nq.photo ? `<img src="${esc(nq.photo)}" alt="">` : person;
    pager.onclick = () => showQuote(c, nextI);
  }

  // Thumbnails are the tour's own screens, cloned and scaled down: no screenshots to keep in sync.
  function fitThumbs() {
    page.querySelectorAll('.thumb').forEach((box) => {
      if (!box.firstChild) {
        const src = screensRoot.querySelector(`[data-room="${box.dataset.room}"]`);
        if (src) box.appendChild(src.cloneNode(true));
      }
      const s = box.clientWidth / 980;
      box.style.height = `${680 * s}px`;
      if (box.firstChild) box.firstChild.style.transform = `scale(${s})`;
    });
  }

  function bars(widths) {
    return `<div class="fill" aria-hidden="true">${widths.map((w) => `<i style="width:${w}%"></i>`).join('')}</div>`;
  }
  function pendingNote() {
    return `<p class="note"><b>${esc(ui.pending)}</b> · ${esc(ui.pendingBy)}</p>`;
  }
}

// Lookups go through the tour's root: the document standalone, the shadow root inside the app.
let scope = document;
function byId(id) {
  return scope.getElementById(id);
}
