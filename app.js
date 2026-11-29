/* «Сердце ангела» — фан-игра. Без сборки, без внешних библиотек.
   Сезон идёт серия за серией (episodes.js): обложка → сцены → решения → 📎 «как было» с настоящей обложкой.
   Герои — chars.js, декорации и комнаты Холоденко — sets.js, факты и концовки — data.js. */
(() => {
  'use strict';

  const D = window.AngelData;
  const SE = window.AngelSeason;
  const C = window.Chars;
  const SETS = window.Sets;
  const EPS = SE.EPISODES;
  const STORE = 'day09_angel_v2';
  const K = ['h', 'v', 'n', 'l'];
  const KNAME = { h: 'Сердце', v: 'Просмотры', n: 'Нервы', l: 'Люкс' };
  const ico = (k) => `<svg class="mi mi-${k}" viewBox="0 0 24 24" aria-hidden="true"><use href="#m-${k}"/></svg>`;
  const NAMES = {
    igor: 'Игорь', sergei: 'Серёжа', kholodenko: 'Холоденко', oleg: 'Олег', maksim: 'Максим', nikita: 'Никита', teen: 'Кандидат, 19',
    bumchik: 'Бумчик', kesha: 'Кеша', ioann: 'Иоанн', mama: 'Мама Люба', astro: 'Астролог', lusya: 'Люся', net: 'Комменты',
    bober: 'Бобёр', perfumer: 'Парфюмер', runner: 'Кандидат',
  };
  const LEAN = { left: { v: 3, n: -3 }, right: { v: -3, n: 3 } };

  /* ---------- storage ---------- */
  const saved = (() => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } })();
  const persist = () => { try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch { /* private mode */ } };
  saved.endings = Array.isArray(saved.endings) ? saved.endings.filter((k) => D.ENDINGS[k]) : [];
  saved.lusya = saved.lusya | 0;
  let soundOn = !!saved.sound;
  let audio = null;
  let state = null;

  /* ---------- dom ---------- */
  const $ = (id) => document.getElementById(id);
  const el = {
    app: $('app'), stage: $('stage'), scene: $('scene'), bg: $('bg'), ep: $('ep-chip'), cast: $('cast'), fx: $('fx'), bubbles: $('bubbles'),
    cap: $('cap'), stamp: $('stamp'), swipe: $('swipe-label'), hand: $('hand'), game: $('game'), ov: $('ov'), controls: $('controls'),
    dots: $('dots'), progress: $('progress-text'), factBtn: $('fact-btn'), makBtn: $('mak-btn'), makCount: $('mak-count'),
    roseChip: $('rose-chip'), roseCount: $('rose-count'), sound: $('sound-btn'), soundUse: $('sound-use'), intro: $('intro'),
    introCount: $('intro-count'), mak: $('mak'), makPic: $('mak-pic'), makQ: $('mak-q'), facts: $('facts'), ending: $('ending'),
    coll: $('coll'), toast: $('toast'), live: $('live'), meters: document.querySelector('.meters'),
    room: $('room'), roomBg: $('room-bg'), roomActor: $('room-actor'), roomBubble: $('room-bubble'), roomTag: $('room-tag'),
  };
  const meterEls = {};
  document.querySelectorAll('.meter').forEach((m) => { meterEls[m.dataset.k] = { root: m, fill: m.querySelector('.m-fill'), dot: m.querySelector('.dot') }; });

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const artUrl = (a) => 'assets/' + a;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const plural = (n, one, few, many) => {
    const m10 = n % 10; const m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  };
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function announce(t) { el.live.textContent = ''; setTimeout(() => { el.live.textContent = t; }, 30); }
  const coverOf = (ep) => (ep.noCover ? null : artUrl(`eps/${ep.cover || ep.key}.jpg`));

  /* ---------- season state ---------- */
  function freshState() {
    return {
      epi: 0, queue: [], cur: null, m: { h: 50, v: 50, n: 50, l: 50 }, roses: [], flags: {}, mak: 3, makDeck: shuffle(D.MAK.slice()),
      revealed: false, phase: 'idle', lusyaFound: 0, lusyaSeen: 0, snap: null, setName: null,
    };
  }
  function snapshot() {
    return { epi: state.epi, m: { ...state.m }, roses: state.roses.slice(), flags: { ...state.flags }, mak: state.mak, lusyaFound: state.lusyaFound, lusyaSeen: state.lusyaSeen };
  }
  function restore(s) {
    state = freshState();
    Object.assign(state, { epi: s.epi, m: { ...s.m }, roses: s.roses.slice(), flags: { ...s.flags }, mak: s.mak, lusyaFound: s.lusyaFound | 0, lusyaSeen: s.lusyaSeen | 0 });
  }
  function newSeason() {
    state = freshState();
    delete saved.run; persist();
    renderMeters(); renderRoses();
    startEpisode(0);
  }
  function continueSeason() {
    restore(saved.run);
    renderMeters(); renderRoses();
    if (state.epi >= EPS.length) { state.snap = snapshot(); showFinale(); } else startEpisode(state.epi);
  }
  function startEpisode(i) {
    state.epi = i;
    state.snap = snapshot();
    saved.run = state.snap; persist();
    const ep = EPS[i];
    state.queue = [{ t: 'title', ep }, ...ep.steps, { t: 'end', ep }, ...(ep.after || []), { t: 'nextep' }];
    renderTop();
    next();
  }

  /* ---------- meters ---------- */
  function renderMeters(changed) {
    K.forEach((k) => {
      const v = state.m[k]; const me = meterEls[k];
      me.fill.setAttribute('y', String(24 - (24 * v) / 100));
      me.root.classList.toggle('danger', v <= 15 || v >= 85);
      me.root.setAttribute('aria-label', `${KNAME[k]}: ${v <= 15 ? 'почти пусто' : v >= 85 ? 'почти через край' : 'в норме'}`);
      if (!changed || !changed[k]) return;
      const f = document.createElement('span');
      f.className = `float ${changed[k] > 0 ? 'up' : 'down'}${Math.abs(changed[k]) >= 10 ? ' big' : ''}`;
      f.textContent = changed[k] > 0 ? '▲' : '▼';
      me.root.appendChild(f);
      setTimeout(() => f.remove(), 1300);
      me.root.classList.remove('up', 'down'); void me.root.offsetWidth;
      me.root.classList.add(changed[k] > 0 ? 'up' : 'down');
    });
  }
  function previewDots(fx) {
    K.forEach((k) => {
      const d = meterEls[k].dot; d.className = 'dot';
      const v = fx ? fx[k] || 0 : 0;
      if (!v) return;
      d.classList.add(Math.abs(v) >= 9 ? 'b' : 's');
      if (state.revealed) d.classList.add(v > 0 ? 'up' : 'down');
    });
  }
  const scaled = (fx) => Object.fromEntries(Object.entries(fx).map(([k, v]) => [k, Math.round(v * (k === 'v' && v > 0 ? 1.04 : 1.24))]));
  function leaned(opt, side) {
    const fx = { ...(opt.fx || {}) };
    Object.entries(LEAN[side]).forEach(([k, d]) => { fx[k] = (fx[k] || 0) + d; if (!fx[k]) delete fx[k]; });
    if (opt.rose && fx.h > 6) fx.h = 6;
    return fx;
  }
  function bump(fx) {
    const changed = {};
    K.forEach((k) => {
      if (!fx[k]) return;
      const before = state.m[k];
      state.m[k] = Math.max(0, Math.min(100, before + fx[k]));
      changed[k] = state.m[k] - before;
    });
    renderMeters(changed);
  }
  function collapsed() {
    let best = null; let bestScore = -1;
    for (const k of K) {
      const v = state.m[k];
      if (v > 0 && v < 100) continue;
      const id = k + (v <= 0 ? '0' : '100');
      const score = Math.abs(v - 50) + (saved.endings.includes(id) ? 0 : 0.5);
      if (score > bestScore) { best = id; bestScore = score; }
    }
    return best;
  }

  /* ---------- actors ---------- */
  const actors = {};
  const SLOTS = { 1: [50], 2: [26, 74], 3: [19, 50, 81] };
  function actorNode(id, face, opts, x, extra = '') {
    const n = document.createElement('div');
    n.className = `actor a-${id} ${extra}`;
    n.dataset.id = id;
    n.style.setProperty('--x', x + '%');
    n.innerHTML = `<div class="actor-body"><div class="breathe" style="animation-delay:${(-Math.random() * 3).toFixed(2)}s">${C.svg(id, face, opts)}</div></div>`;
    return n;
  }
  function placeCast(cast, lusya, quiet) {
    el.cast.innerHTML = '';
    Object.keys(actors).forEach((k) => delete actors[k]);
    const xs = SLOTS[cast.length] || SLOTS[3];
    el.cast.dataset.n = String(cast.length);
    cast.forEach(([id, face, opts = {}], i) => {
      const n = actorNode(id, face, opts, xs[i], quiet ? '' : 'enter');
      n.style.setProperty('--d', `${i * 110}ms`);
      el.cast.appendChild(n);
      actors[id] = { node: n, face, opts: { ...opts } };
    });
    if (lusya) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'actor lusya enter'; b.id = 'lusya-btn';
      b.setAttribute('aria-label', 'Кажется, тут кто-то спит');
      b.style.setProperty('--d', '420ms');
      b.innerHTML = `<div class="actor-body">${C.lusya(false)}</div>`;
      b.addEventListener('click', (e) => { e.stopPropagation(); findLusya(); });
      el.cast.appendChild(b);
      actors.lusya = { node: b, face: 'sleep', opts: {} };
      state.lusyaSeen++;
    }
  }
  function setFace(id, face, opts) {
    const a = actors[id]; if (!a) return;
    if (opts) a.opts = { ...a.opts, ...opts };
    if (face) a.face = face;
    const host = a.node.querySelector('.breathe') || a.node.querySelector('.actor-body');
    host.innerHTML = id === 'lusya' ? C.lusya(a.face !== 'sleep') : C.svg(id, a.face, a.opts);
  }
  function animate(id, anim) {
    const a = actors[id]; if (!a || !anim) return;
    const b = a.node.querySelector('.actor-body');
    b.classList.remove('hop', 'shake', 'bounce', 'spin', 'nod', 'lean', 'look'); void b.offsetWidth;
    if (anim === 'leave') { a.node.classList.add('leaving'); setTimeout(() => { a.node.remove(); delete actors[id]; }, 700); return; }
    if (anim !== 'cameo') b.classList.add(anim);
  }
  function addCameo(id, face, opts) {
    const free = el.cast.dataset.n === '2' ? 50 : el.cast.dataset.n === '1' ? 74 : 64;
    const n = actorNode(id, face, opts || {}, free, 'cameo');
    el.cast.appendChild(n);
    actors[id] = { node: n, face, opts: { ...(opts || {}) }, cameo: true };
  }
  function clearCameos(except) {
    Object.entries(actors).forEach(([id, a]) => {
      if (!a.cameo || id === except) return;
      a.node.classList.add('cameo-out');
      delete actors[id];
      setTimeout(() => a.node.remove(), 420);
    });
  }
  function placeLusyaCameo() {
    const b = document.createElement('div');
    b.className = 'actor lusya cameo-l';
    b.innerHTML = `<div class="actor-body">${C.lusya(true)}</div>`;
    el.cast.appendChild(b);
    actors.lusya = { node: b, face: 'awake', opts: {}, cameo: true };
  }
  function findLusya() {
    const b = $('lusya-btn');
    if (!b || b.classList.contains('found')) return;
    b.classList.add('found');
    setFace('lusya', 'awake'); animate('lusya', 'hop'); burst('lusya', '❤️', 5);
    state.lusyaFound++; saved.lusya++; persist();
    if (state.m.n < 90) bump({ n: 3 });
    tone('lusya');
    toast('Люся нашлась · Нервы ↑');
  }

  /* ---------- bubbles, captions, particles ---------- */
  function bubble(id, text, src) {
    el.bubbles.innerHTML = '';
    const a = actors[id]; if (!a || !text) return;
    const sw = el.scene.clientWidth; const sh = el.scene.clientHeight;
    const n = a.node; const cx = n.offsetLeft;
    const headTop = n.offsetTop + n.offsetHeight * 0.06;
    const b = document.createElement('div');
    b.className = `bubble b-${id}${src ? ' real' : ''}`;
    b.innerHTML = `<b>${esc(NAMES[id] || '')}</b>${esc(text)}${src ? `<span class="src">📎 ${esc(src)}</span>` : ''}`;
    el.bubbles.appendChild(b);
    const bw = b.offsetWidth;
    const left = Math.max(8, Math.min(sw - bw - 8, cx - bw / 2));
    b.style.left = left + 'px';
    b.style.bottom = Math.max(8, Math.min(sh - b.offsetHeight - 52, sh - headTop + 8)) + 'px';
    b.style.setProperty('--tail', Math.max(18, Math.min(bw - 18, cx - left)) + 'px');
    announce(`${NAMES[id] || ''}: ${text}`);
  }
  function showCap(text) {
    el.cap.innerHTML = `<span>${esc(text)}</span>`;
    el.cap.classList.remove('show'); void el.cap.offsetWidth; el.cap.classList.add('show');
    announce(text);
  }
  const hideCap = () => el.cap.classList.remove('show');
  function burst(id, emoji, count = 6) {
    const a = actors[id]; if (!a || !emoji) return;
    const n = a.node;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'particle'; p.textContent = emoji;
      p.style.left = n.offsetLeft + 'px';
      p.style.top = (n.offsetTop + n.offsetHeight * 0.2) + 'px';
      p.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 140)}px`);
      p.style.setProperty('--dy', `${Math.round(-60 - Math.random() * 90)}px`);
      p.style.setProperty('--r', `${Math.round((Math.random() - 0.5) * 60)}deg`);
      p.style.animationDelay = `${i * 45}ms`;
      el.fx.appendChild(p);
      setTimeout(() => p.remove(), 1500 + i * 45);
    }
  }
  function highlight(what) {
    const t = { mak: el.makBtn, meters: el.meters, facts: el.factBtn, roses: el.roseChip }[what];
    if (!t) return;
    t.classList.remove('hl'); void t.offsetWidth; t.classList.add('hl');
    setTimeout(() => t.classList.remove('hl'), 2600);
  }
  function setBackdrop(name) {
    if (name.startsWith('svg/')) { el.bg.innerHTML = ''; el.bg.style.backgroundImage = `url('${artUrl(name)}')`; el.bg.classList.add('img'); }
    else { el.bg.style.backgroundImage = ''; el.bg.classList.remove('img'); el.bg.innerHTML = SETS.SETS[name] || ''; }
    state.setName = name;
  }

  /* ---------- top bar & controls ---------- */
  function renderTop() {
    const total = EPS.length + 1;
    const cur = state.phase === 'finale' || state.phase === 'final' ? EPS.length : state.epi;
    el.dots.innerHTML = Array.from({ length: total }, (_, i) => `<i class="${i < cur ? 'done' : i === cur ? 'now' : ''}${i === total - 1 ? ' fin' : ''}"></i>`).join('');
    const ep = EPS[state.epi];
    el.progress.textContent = cur === EPS.length ? 'Финал' : `${ep.n}: ${ep.title}`;
    el.ep.textContent = cur === EPS.length ? 'Финал' : `${ep.n} · ${ep.date}`;
    el.makCount.textContent = String(state.mak);
    el.makBtn.disabled = !(state.mak > 0 && !state.revealed && state.phase === 'choice');
  }
  function renderRoses(pulse) {
    el.roseCount.textContent = String(state.roses.length);
    el.roseChip.setAttribute('aria-label', `Роз у кандидатов: ${state.roses.length}`);
    if (pulse) { el.roseChip.classList.remove('pulse'); void el.roseChip.offsetWidth; el.roseChip.classList.add('pulse'); }
  }
  function flyRose() {
    const r = document.createElement('span');
    r.className = 'rose-fly'; r.textContent = '🌹'; r.setAttribute('aria-hidden', 'true');
    el.roseChip.appendChild(r);
    setTimeout(() => r.remove(), 1000);
  }
  function showNext(label = 'Дальше', primary) {
    el.controls.innerHTML = `<button type="button" class="btn tap${primary ? ' last' : ''}" id="next-btn"><span>${esc(label)}</span><span class="tri" aria-hidden="true">▸</span></button>`;
    $('next-btn').addEventListener('click', advance);
  }
  const clearControls = () => { el.controls.innerHTML = '<div class="ctl-gap" aria-hidden="true"></div>'; };

  /* ---------- the step runner ---------- */
  function next() {
    if (!state || state.phase === 'end') return;
    const st = state.queue.shift();
    if (!st) return;
    state.cur = st;
    (RUN[st.t] || next)(st);
  }
  function waitTap(label, primary) { state.phase = 'tap'; showNext(label || 'Дальше', primary); }
  function advance() {
    if (!state) return;
    if (state.phase === 'tap') { state.phase = 'busy'; tone('beat'); el.bubbles.innerHTML = ''; hideCap(); next(); }
    else if (state.phase === 'kh' && state.khNext) { state.phase = 'busy'; tone('beat'); state.khNext(); }
  }

  const RUN = {
    title(st) {
      const ep = st.ep;
      state.phase = 'ov';
      document.body.classList.remove('calm-meters');
      el.bubbles.innerHTML = ''; hideCap(); el.game.hidden = true;
      sceneTransition(() => { setBackdrop(ep.titleSet); placeCast(ep.titleCast, false); });
      renderTop();
      const cover = coverOf(ep);
      el.scene.classList.add('titling');
      el.ov.className = `ov thumb${ep.red ? ' red' : ''}`;
      el.ov.innerHTML = `<div class="thumb-frame"><span class="tf-brand">GREY WIESE ${ep.flag || '🇫🇷'}</span>
          <div class="tf-text"><span class="tf-script">Сердце Ангела</span><h2 class="tf-title${ep.title.length > 22 ? ' xlong' : ep.title.length > 14 ? ' long' : ''}">${esc(ep.title)}</h2>${ep.sub ? `<span class="tf-sub">${esc(ep.sub)}</span>` : ''}</div>
          ${cover ? `<img class="tf-real" src="${cover}" alt="Настоящая обложка: ${esc(ep.title)}" hidden>` : ''}</div>
        <div class="thumb-meta"><b>${esc(ep.n)}</b> · ${esc(ep.date)}${ep.len ? ` · ${esc(ep.len)}` : ''}</div>`;
      el.ov.hidden = false;
      el.controls.innerHTML = `<div class="choice-row">${cover ? '<button type="button" class="choice l" id="cover-btn"><span class="lbl">📎 Настоящая обложка</span></button>' : '<span></span>'}
        <button type="button" class="choice r play" id="play-btn"><span class="lbl">Смотреть<span class="arr">▶</span></span></button></div>`;
      if (cover) {
        $('cover-btn').addEventListener('click', () => {
          const img = el.ov.querySelector('.tf-real'); img.hidden = !img.hidden;
          $('cover-btn').querySelector('.lbl').textContent = img.hidden ? '📎 Настоящая обложка' : '🎨 Наша версия';
        });
      }
      $('play-btn').addEventListener('click', () => { el.ov.hidden = true; el.scene.classList.remove('titling'); tone('next'); next(); });
      announce(`${ep.n}. ${ep.title}`);
    },
    set(st) {
      state.phase = 'busy';
      el.bubbles.innerHTML = ''; hideCap(); clearControls();
      const change = st.set !== state.setName;
      const go = () => { setBackdrop(st.set); placeCast(st.cast, st.lusya); };
      if (change) sceneTransition(go); else go();
      setTimeout(next, change ? 900 : 600);
    },
    cap(st) {
      showCap(st.text);
      if (st.hl) highlight(st.hl);
      waitTap();
    },
    say(st) {
      const { who } = st;
      clearCameos(who);
      let delay = 60;
      if (!actors[who]) {
        if (who === 'lusya') placeLusyaCameo(); else addCameo(who, st.face, st.opts);
        delay = 300;
      }
      setFace(who, st.face, st.opts);
      animate(who, st.anim);
      setTimeout(() => { if (state.cur === st) bubble(who, st.text, st.real); }, delay);
      if (st.part) setTimeout(() => burst(who, st.part), 120);
      if (st.look) setTimeout(() => Object.entries(actors).forEach(([aid, a]) => { if (aid !== who) { const b = a.node.querySelector('.actor-body'); b.classList.remove('look'); void b.offsetWidth; b.classList.add('look'); } }), 250);
      tone('beat');
      waitTap();
    },
    kh(st) { runKh(st); },
    still(st) {
      state.phase = 'ov';
      el.bubbles.innerHTML = ''; hideCap();
      el.ov.className = 'ov still';
      el.ov.innerHTML = `<figure class="polaroid"><img src="${artUrl(`eps/${st.img}.jpg`)}" alt=""><figcaption>${esc(st.text)}</figcaption><span class="pin">📎 кадр из серии</span></figure>`;
      el.ov.hidden = false;
      tone('next');
      const close = () => { if (state.phase !== 'ov') return; state.phase = 'busy'; el.ov.hidden = true; el.ov.onclick = null; next(); };
      showNext('Обратно в серию');
      $('next-btn').replaceWith($('next-btn').cloneNode(true));
      $('next-btn').addEventListener('click', close);
      el.ov.onclick = close;
    },
    profile(st) {
      state.phase = 'ov';
      el.bubbles.innerHTML = ''; hideCap();
      el.ov.className = 'ov dossier';
      el.ov.innerHTML = `<article class="dossier-card"><div class="d-top"><div class="d-ava">${C.svg(st.who, 'happy', {})}</div>
          <div><span class="d-kicker">досье кандидата</span><h3>${esc(st.name)}</h3><span class="d-age">${esc(st.age)}</span></div>
          ${st.still ? `<img class="d-real" src="${artUrl(`eps/${st.still}.jpg`)}" alt="Кадр из серии">` : ''}</div>
        <ul>${st.rows.map(([i, t], k) => `<li style="--k:${k}"><span>${i}</span>${esc(t)}</li>`).join('')}</ul>
        <p class="d-src">📎 ${esc(st.src)}</p></article>`;
      el.ov.hidden = false;
      tone('mak');
      showNext('Понятно');
      $('next-btn').replaceWith($('next-btn').cloneNode(true));
      $('next-btn').addEventListener('click', () => { el.ov.hidden = true; state.phase = 'busy'; next(); });
      const img = el.ov.querySelector('.d-real');
      if (img) img.addEventListener('click', (e) => { e.stopPropagation(); img.classList.toggle('big'); });
    },
    choice(st) {
      state.phase = 'choice'; state.revealed = false;
      clearCameos(st.who);
      if (!actors[st.who]) addCameo(st.who, 'neutral', {});
      animate(st.who, 'nod');
      bubble(st.who, st.ask);
      renderChoices();
      renderTop();
      if (!saved.handSeen) el.hand.hidden = false;
    },
    check() { const col = collapsed(); if (col) finish(col, true); else next(); },
    game(st) { state.phase = 'game'; el.bubbles.innerHTML = ''; hideCap(); clearControls(); GAMES[st.kind](st, () => { el.game.hidden = true; el.game.innerHTML = ''; state.phase = 'busy'; next(); }); },
    tg(st) { runTg(st); },
    end(st) { runEnd(st.ep); },
    nextep() { if (state.epi + 1 < EPS.length) startEpisode(state.epi + 1); else showFinale(); },
    finish(st) { finish(st.id); },
  };

  function sceneTransition(fn) {
    el.scene.classList.remove('out', 'in');
    el.scene.classList.add('out');
    setTimeout(() => { fn(); el.scene.classList.remove('out'); void el.scene.offsetWidth; el.scene.classList.add('in'); }, 320);
  }

  /* ---------- choices & swipe ---------- */
  function lbl(o) { return o.flag === 'toy' && !state.roses.includes('maksim') ? 'Простить' : o.drop && !state.roses.includes(o.drop) ? 'Выгнать' : o.label; }
  function peek(fx) {
    if (!state.revealed) return '';
    return '<span class="peek">' + K.filter((k) => fx[k]).map((k) => `<span class="${fx[k] > 0 ? 'up' : 'down'}">${ico(k)}${fx[k] > 0 ? '↑' : '↓'}</span>`).join('') + '</span>';
  }
  function renderChoices() {
    const st = state.cur;
    const tag = (o) => (o.rose ? '<span class="tag">🌹</span>' : o.drop && state.roses.includes(o.drop) ? '<span class="tag warn">−🌹</span>' : '');
    el.controls.innerHTML = `<div class="choice-row">
      <button type="button" class="choice l" id="ch-l"><span class="lbl"><span class="arr" aria-hidden="true">←</span>${esc(lbl(st.left))}${tag(st.left)}</span>${peek(leaned(st.left, 'left'))}</button>
      <button type="button" class="choice r" id="ch-r"><span class="lbl">${tag(st.right)}${esc(lbl(st.right))}<span class="arr" aria-hidden="true">→</span></span>${peek(leaned(st.right, 'right'))}</button>
    </div>`;
    $('ch-l').addEventListener('click', () => choose('left'));
    $('ch-r').addEventListener('click', () => choose('right'));
  }
  function choose(side) {
    if (state.phase !== 'choice') return;
    const st = state.cur; const opt = st[side];
    state.phase = 'busy';
    saved.handSeen = true; persist();
    el.hand.hidden = true;
    el.swipe.style.opacity = '0';
    el.scene.classList.remove('dragging');
    el.scene.style.transform = '';
    el.bubbles.innerHTML = '';
    previewDots(null);
    tone('swipe');
    el.stamp.textContent = lbl(opt) + (opt.rose ? ' 🌹' : '');
    el.stamp.className = `stamp ${side}`; void el.stamp.offsetWidth; el.stamp.classList.add('show');
    bump(scaled(leaned(opt, side)));
    if (opt.rose && !state.roses.includes(opt.rose)) { state.roses.push(opt.rose); flyRose(); setTimeout(() => renderRoses(true), 650); tone('rose'); }
    if (opt.drop && state.roses.includes(opt.drop)) { state.roses = state.roses.filter((r) => r !== opt.drop); renderRoses(true); }
    if (opt.flag) state.flags[opt.flag] = true;
    state.revealed = false;
    clearControls(); renderTop();
    state.queue.unshift(...(opt.then || []), { t: 'check' });
    setTimeout(next, 700);
  }
  (function setupSwipe() {
    let id = null; let x0 = 0; let y0 = 0; let dx = 0; let drag = false; let vert = false; let prevFace = null;
    const TH = 80;
    el.scene.addEventListener('pointerdown', (e) => {
      if (!state || e.target.closest('#lusya-btn') || e.target.closest('.game') || e.target.closest('.ov')) return;
      if (state.phase === 'tap' || state.phase === 'kh') { advance(); return; }
      if (state.phase !== 'choice' || (e.pointerType === 'mouse' && e.button !== 0)) return;
      id = e.pointerId; x0 = e.clientX; y0 = e.clientY; dx = 0; drag = false; vert = false;
    });
    el.scene.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id || vert || state.phase !== 'choice') return;
      const ddx = e.clientX - x0; const ddy = e.clientY - y0;
      if (!drag) {
        if (Math.abs(ddy) > 12 && Math.abs(ddy) > Math.abs(ddx)) { vert = true; id = null; return; }
        if (Math.abs(ddx) < 10) return;
        drag = true; el.hand.hidden = true;
        el.scene.classList.add('dragging');
        try { el.scene.setPointerCapture(id); } catch { /* synthetic */ }
        prevFace = actors.igor ? actors.igor.face : null;
      }
      dx = ddx;
      el.scene.style.transform = `translateX(${dx * 0.35}px) rotate(${Math.max(-5, Math.min(5, dx * 0.025))}deg)`;
      const side = dx < 0 ? 'left' : 'right';
      const o = state.cur[side];
      el.swipe.textContent = lbl(o) + (o.rose ? ' 🌹' : '');
      el.swipe.className = 'swipe-label ' + side;
      el.swipe.style.opacity = String(Math.min(1, Math.abs(dx) / (TH * 0.8)));
      if (actors.igor && Math.abs(dx) > 30 && o.face && actors.igor.face !== o.face) setFace('igor', o.face);
      previewDots(Math.abs(dx) > 24 ? leaned(o, side) : null);
    });
    function end(e) {
      if (e.pointerId !== id) return;
      id = null;
      if (!drag) return;
      drag = false;
      el.scene.classList.remove('dragging');
      if (Math.abs(dx) >= TH) { choose(dx < 0 ? 'left' : 'right'); return; }
      el.scene.style.transform = '';
      el.swipe.style.opacity = '0';
      if (prevFace && actors.igor) setFace('igor', prevFace);
      previewDots(null);
    }
    el.scene.addEventListener('pointerup', end);
    el.scene.addEventListener('pointercancel', end);
  })();

  /* ---------- Холоденко смотрит выпуск ---------- */
  async function runKh(st) {
    const room = SETS.ROOMS[st.room];
    state.phase = 'busy';
    el.bubbles.innerHTML = ''; hideCap(); clearControls();
    el.roomBg.innerHTML = room.svg;
    el.roomActor.style.left = room.x + '%';
    const draw = (face) => { el.roomActor.innerHTML = `<div class="actor-body">${C.svg('kholodenko', face, { outfit: room.outfit })}</div>`; };
    draw('neutral');
    el.roomBubble.className = 'room-bubble';
    if (!el.room.dataset.tap) { el.room.dataset.tap = '1'; el.room.addEventListener('click', () => { if (state.phase === 'kh') advance(); }); }
    el.room.hidden = false; void el.room.offsetWidth; el.room.classList.add('on');
    const W = el.stage.clientWidth; const H = el.stage.clientHeight;
    const s = room.screen.w / 100;
    el.scene.classList.add('tv');
    el.scene.style.transformOrigin = '0 0';
    el.scene.style.transform = `translate(${(W * room.screen.x) / 100}px, ${(H * room.screen.y) / 100}px) scale(${s})`;
    tone('mak');
    await wait(800);
    let i = 0;
    const show = () => {
      const [face, text, src] = st.lines[i];
      draw(face);
      const body = el.roomActor.querySelector('.actor-body'); body.classList.remove('hop', 'nod'); void body.offsetWidth; body.classList.add(i % 2 ? 'nod' : 'hop');
      el.roomBubble.innerHTML = `<b>Наталья Холоденко</b>${esc(text)}${src ? `<span class="src">📎 ${esc(src)}</span>` : ''}`;
      el.roomBubble.className = 'room-bubble'; void el.roomBubble.offsetWidth; el.roomBubble.classList.add('show');
      announce(`Холоденко: ${text}`);
      state.phase = 'kh';
      showNext(i === st.lines.length - 1 ? 'Обратно в серию' : 'Дальше');
    };
    state.khNext = async () => {
      i++;
      if (i < st.lines.length) { show(); return; }
      state.khNext = null;
      el.roomBubble.classList.remove('show');
      clearControls();
      el.scene.style.transform = '';
      el.room.classList.remove('on');
      await wait(720);
      el.room.hidden = true;
      el.scene.classList.remove('tv');
      el.scene.style.transformOrigin = '';
      next();
    };
    show();
  }

  /* ---------- Telegram «Синяк тут» ---------- */
  function runTg(st) {
    state.phase = 'ov';
    clearCameos();
    el.bubbles.innerHTML = ''; hideCap();
    el.ov.className = 'ov tg';
    el.ov.innerHTML = `<div class="tg-phone"><div class="tg-head"><span class="tg-ava">С</span><div><b>Синяк тут</b><small>канал · ${esc(st.date)}</small></div></div>
      <div class="tg-post">${esc(st.text).replace(/\n/g, '<br>')}<span class="tg-meta">📎 ${esc(st.src)}</span></div>
      <div class="tg-reply" id="tg-reply" hidden></div></div>`;
    el.ov.hidden = false;
    tone('next');
    el.controls.innerHTML = `<div class="choice-row"><button type="button" class="choice l" id="tg-l"><span class="lbl">${esc(st.left.label)}</span></button>
      <button type="button" class="choice r" id="tg-r"><span class="lbl">${esc(st.right.label)}</span></button></div>`;
    const pick = (side) => {
      const o = st[side];
      bump(scaled(o.fx));
      const r = $('tg-reply'); r.hidden = false;
      r.innerHTML = `<span class="tg-net">${C.svg('net', 'happy')}</span><div><b>Комменты</b>${esc(o.reply)}</div>`;
      tone('beat');
      showNext('Дальше');
      $('next-btn').replaceWith($('next-btn').cloneNode(true));
      $('next-btn').addEventListener('click', () => { el.ov.hidden = true; state.phase = 'busy'; state.queue.unshift({ t: 'check' }); next(); });
    };
    $('tg-l').addEventListener('click', () => pick('left'));
    $('tg-r').addEventListener('click', () => pick('right'));
  }

  /* ---------- end of episode: «как было на самом деле» ---------- */
  function runEnd(ep) {
    state.phase = 'ov';
    el.bubbles.innerHTML = ''; hideCap();
    const cover = coverOf(ep);
    const last = state.epi === EPS.length - 1;
    el.ov.className = 'ov endcard';
    el.ov.innerHTML = `<article class="ec"><p class="ec-kicker">📎 как было на самом деле</p>
      ${cover ? `<img class="ec-cover" src="${cover}" alt="Обложка: ${esc(ep.title)}">` : `<div class="ec-cover svg" style="background-image:url('${artUrl(ep.titleSet)}')"></div>`}
      <h3>${ep.n === ep.title ? '' : `${esc(ep.n)}: `}«${esc(ep.title)}»</h3>
      <p class="ec-meta">${esc(ep.date)} 2026 · ${esc(ep.len)} · 👁 ${esc(ep.views)}</p>
      <p class="ec-fact">${esc(ep.fact)}</p>
      ${ep.quote ? `<div class="real"><q>${esc(ep.quote.t)}</q><span class="src">${esc(ep.quote.by)} · ${esc(ep.quote.src)}</span></div>` : ''}
      ${ep.noCover ? '' : ['1', '2', '3'].map((n) => `<img class="ec-frame" src="${artUrl(`eps/${ep.cover || ep.key}-${n}.jpg`)}" alt="" onerror="this.remove()">`).join('')}
    </article>`;
    el.ov.hidden = false;
    el.ov.scrollTop = 0;
    tone('win');
    saved.run = { ...snapshot(), epi: state.epi + 1 }; persist();
    showNext(last ? 'К финальной розе 🌹' : 'Следующая серия', true);
    $('next-btn').replaceWith($('next-btn').cloneNode(true));
    $('next-btn').addEventListener('click', () => { el.ov.hidden = true; state.phase = 'busy'; next(); });
  }

  /* ---------- finale ---------- */
  function finaleOptions() {
    const opts = state.roses.map((r) => ({ id: r, name: D.SUITORS[r].name, icon: '🌹' }));
    opts.push({ id: 'sergei', name: 'Серёже и Люсе', icon: '🤍' });
    opts.push({ id: 'self', name: 'Себе', icon: '👜' });
    opts.push({ id: 'reboot', name: 'Перезапуск', icon: '🔁' });
    return opts;
  }
  function resolveFinal(id) {
    if (!D.SUITORS[id]) return id;
    const h = state.m.h;
    if (id === 'maksim') return h < 60 || state.flags.toy ? 'toy' : 'maksim';
    return h < 40 ? 'noshow' : id;
  }
  function showFinale() {
    state.phase = 'finale';
    state.epi = EPS.length - 1;
    document.body.classList.add('calm-meters');
    sceneTransition(() => {
      setBackdrop('svg/rose-final.svg');
      placeCast([['igor', 'neutral'], ['sergei', 'smug', { acc: ['rose'] }]], true);
    });
    renderTop();
    el.ep.textContent = 'Финал';
    el.controls.innerHTML = '<div class="rose-grid">' + finaleOptions().map((o) =>
      `<button type="button" class="rose-opt" data-final="${o.id}"><span class="rose-ico">${o.icon}</span>${esc(o.name)}</button>`).join('') + '</div>';
    el.controls.querySelectorAll('[data-final]').forEach((b) => b.addEventListener('click', () => pickFinal(b.dataset.final)));
    setTimeout(() => { if (state.phase !== 'finale') return; animate('sergei', 'nod'); bubble('sergei', 'Кому последняя роза?'); }, 900);
  }
  function pickFinal(id) {
    if (state.phase !== 'finale') return;
    const res = resolveFinal(id);
    const s = (who, face, anim, text, part, opts) => ({ t: 'say', who, face, anim, text, part, opts });
    const script = {
      toy: [s('maksim', 'smug', 'cameo', 'Мне бывшая пишет…', '📱'), s('igor', 'cry', 'shake', 'Опять?!', '💔')],
      noshow: [s('sergei', 'sad', 'nod', 'Он… не пришёл.'), s('igor', 'sad', 'lean', 'Ну и ладно.', '💧')],
      sergei: [s('sergei', 'love', 'hop', 'Мне?!', '🤍'), s('lusya', 'awake', 'hop', 'Гав!', '❤️')],
      self: [s('igor', 'love', 'spin', 'Себе! К Birkin!', '👜', { acc: ['birkin', 'rose'] })],
      reboot: [s('igor', 'smug', 'nod', 'Мы перезагружаем его!', '🔁'), s('ioann', 'shock', 'cameo', 'Опять почта…', '📨')],
      oleg: [s('oleg', 'love', 'cameo', 'Я забираю тебя на ужин!', '❤️'), s('igor', 'love', 'hop', 'Белый лабрадор, ты свидетель!', '🐶')],
      nikita: [s('nikita', 'love', 'cameo', 'Без «бы». Приглашаю.', '❤️'), s('sergei', 'happy', 'hop', 'Где тут загс?!', '💍')],
    }[res] || [s(id, 'love', 'cameo', 'Да! Да! Да!', '❤️'), s('igor', 'love', 'hop', 'Девочки, я плачу!', '💍')];
    tone('rose');
    state.phase = 'busy';
    clearControls();
    state.queue = [...script, { t: 'finish', id: res }];
    next();
  }

  /* ---------- endings ---------- */
  function finish(id, early) {
    state.phase = 'end';
    const e = D.ENDINGS[id];
    const isNew = !saved.endings.includes(id);
    if (isNew) saved.endings.push(id);
    if (!early) delete saved.run;
    persist();
    state.endingId = id;
    tone(/\d/.test(id) || id === 'toy' || id === 'noshow' ? 'fail' : 'win');
    const ec = SE.ENDING_CAST[id] || [['igor', 'neutral'], ['sergei', 'neutral']];
    const part = typeof ec[ec.length - 1] === 'string' ? ec[ec.length - 1] : '';
    const cast = ec.filter((x) => Array.isArray(x));
    const xs = SLOTS[cast.length];
    $('end-stage').style.backgroundImage = `url('${artUrl(e.art)}')`;
    $('end-stage').innerHTML = cast.map(([cid, f, o], i) =>
      `<div class="actor end-actor" style="--x:${xs[i]}%;--d:${200 + i * 140}ms"><div class="actor-body ${i === 0 ? 'hop-loop' : ''}"><div class="breathe">${C.svg(cid, f, o || {})}</div></div></div>`).join('') +
      (part ? `<div class="end-rain" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<span style="left:${5 + i * 9.5}%;animation-delay:${(i * 0.37) % 2.2}s">${part}</span>`).join('')}</div>` : '');
    $('end-kicker').textContent = e.kind + (isNew ? ' · новая!' : '');
    $('end-title').textContent = e.title;
    $('end-story').textContent = e.story;
    $('end-bubbles').innerHTML = `<div class="end-kh"><span class="mini-ava">${C.svg('kholodenko', 'smug', { outfit: 'salon' })}</span><div class="kh-bubble"><b>Холоденко</b>${esc(e.kh)}</div></div>` +
      `<div class="real"><q>${esc(e.quote.t)}</q><span class="src">${esc(e.quote.by)} · ${esc(e.quote.src)}</span></div>`;
    const stat = (v, l) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`;
    $('end-stats').innerHTML = stat(`${Math.min(state.epi + 1, EPS.length)}/${EPS.length}`, 'серий') + stat(String(state.roses.length), plural(state.roses.length, 'роза', 'розы', 'роз')) + stat(`${saved.endings.length}/${D.ENDING_ORDER.length}`, 'концовок');
    const replay = $('replay-btn');
    replay.hidden = !(early && state.snap);
    el.ending.hidden = false;
    el.ending.querySelector('.sheet').scrollTop = 0;
    $('copy-status').textContent = '';
    announce(`Концовка: ${e.title}`);
  }
  function slot(k) {
    const got = saved.endings.includes(k); const e = D.ENDINGS[k];
    return `<span class="coll-slot${got ? ' got' : ''}" style="${got ? `background-image:url('${artUrl(e.art)}')` : ''}">${got ? '' : '?'}</span>`;
  }
  function openCollection() {
    $('coll-grid').innerHTML = D.ENDING_ORDER.map((k) => {
      const got = saved.endings.includes(k);
      return `<div class="coll-item${got ? '' : ' locked'}">${slot(k)}<span>${got ? esc(D.ENDINGS[k].title) : '???'}<small>${esc(D.ENDINGS[k].kind)}</small></span></div>`;
    }).join('');
    $('coll-sum').textContent = `Собрано ${saved.endings.length} из ${D.ENDING_ORDER.length}. Люсю находили ${saved.lusya} ${plural(saved.lusya, 'раз', 'раза', 'раз')}.`;
    el.coll.hidden = false;
    $('coll-close').focus();
  }

  /* ---------- Холоденко: метафорические карты (подсказка) ---------- */
  function useMak() {
    if (!state.mak || state.revealed || state.phase !== 'choice') return;
    state.mak--; state.revealed = true;
    const card = state.makDeck.pop();
    el.makPic.innerHTML = D.MAK_PICS[card.pic];
    el.makQ.textContent = card.q;
    el.mak.hidden = false;
    tone('mak');
    renderChoices(); renderTop();
    $('mak-close').focus();
  }
  $('mak-close').addEventListener('click', () => { el.mak.hidden = true; });
  el.makBtn.addEventListener('click', useMak);

  /* ---------- 📎 facts of the current episode ---------- */
  function openFacts() {
    if (!state) return;
    const ep = EPS[state.epi];
    $('facts-ep').textContent = `${ep.n} · ${ep.date}`;
    const cover = coverOf(ep);
    $('facts-body').innerHTML = (cover ? `<img class="facts-cover" src="${cover}" alt="">` : '') +
      (ep.quote ? `<div class="real"><q>${esc(ep.quote.t)}</q><span class="src">${esc(ep.quote.by)} · ${esc(ep.quote.src)}</span></div>` : '') + `<p>${esc(ep.fact)}</p>`;
    el.facts.hidden = false;
    $('facts-close').focus();
  }
  el.factBtn.addEventListener('click', openFacts);
  $('facts-close').addEventListener('click', () => { el.facts.hidden = true; });

  /* =================== mini-games =================== */
  const GAMES = {
    /* «Тысяча анкет»: свайпай анкеты, в конце — «Вот же он!» */
    pile(st, done) {
      const cards = shuffle(SE.PILE.slice()).slice(0, 6).concat([SE.PILE_STAR]);
      let i = 0; let yes = 0;
      el.game.className = 'game pile'; el.game.hidden = false;
      el.game.innerHTML = `<div class="g-head"><span>📨 Анкет: <b id="pile-left">1000+</b></span><span>в папку: <b id="pile-yes">0</b></span></div>
        <div class="pile-stack" id="pile-stack"></div><div class="g-say" id="g-say"><span class="g-ava">${C.svg('igor', 'smug', { outfit: 'feathers' })}</span><p>Свайпни: вправо — в папку, влево — мимо.</p></div>`;
      el.controls.innerHTML = `<div class="choice-row"><button type="button" class="choice l" id="pl-n"><span class="lbl"><span class="arr">←</span>Мимо</span></button><button type="button" class="choice r" id="pl-y"><span class="lbl">В папку 📁<span class="arr">→</span></span></button></div>`;
      const stack = $('pile-stack');
      const say = (face, text, real) => { $('g-say').innerHTML = `<span class="g-ava">${C.svg('igor', face, { outfit: 'feathers' })}</span><p>${esc(text)}${real ? `<small>📎 ${esc(real)}</small>` : ''}</p>`; };
      const render = () => {
        const c = cards[i];
        stack.innerHTML = `<div class="app-card${c === SE.PILE_STAR ? ' star' : ''}" id="app-card"><div class="ac-photo" style="background:linear-gradient(${c.look[1]}33, ${c.look[1]}66)"><span class="ac-ava">${C.svg('anon', 'happy', { outfit: c.look.join('|') })}</span><span class="ac-icon">${c.icon}</span></div>
          <div class="ac-body"><b>${esc(c.name)}</b><small>📍 ${esc(c.city)}</small><p>«${esc(c.about.replace(/^«|»\.?$/g, ''))}»</p></div></div>` + (i < cards.length - 1 ? '<div class="app-card ghost"></div><div class="app-card ghost g2"></div>' : '');
        dragCard($('app-card'), (side) => pick(side));
      };
      const pick = (side) => {
        const c = cards[i]; const card = $('app-card');
        if (!card || card.dataset.gone) return;
        card.dataset.gone = '1';
        card.classList.add(side === 'right' ? 'fly-r' : 'fly-l');
        if (side === 'right') yes++;
        $('pile-yes').textContent = String(yes);
        $('pile-left').textContent = `${1000 - (i + 1) * 3}+`;
        say(c.igor[0], c.igor[1], c.real);
        tone(c === SE.PILE_STAR ? 'rose' : 'swipe');
        i++;
        setTimeout(() => {
          if (i < cards.length) { render(); return; }
          stack.innerHTML = '<div class="pile-done">ВОТ ЖЕ ОН!</div>';
          bump({ h: Math.min(8, yes * 2) });
          showNext('Дальше');
          $('next-btn').replaceWith($('next-btn').cloneNode(true));
          $('next-btn').addEventListener('click', done);
        }, 420);
      };
      $('pl-n').addEventListener('click', () => pick('left'));
      $('pl-y').addEventListener('click', () => pick('right'));
      render();
    },

    /* Астролог: выбери кандидата по дате рождения */
    zodiac(st, done) {
      const opts = [['Май', '♉', 'love', 'Майский! Идеально!'], ['Июнь', '♊', 'sad', 'Июньский… к сожалению.'], ['Октябрь', '♎', 'eyeroll', 'Весы. Будет думать до финала.']];
      el.game.className = 'game zodiac'; el.game.hidden = false;
      el.game.innerHTML = `<div class="g-head"><span>⭐ Выбери кандидата по звёздам</span></div><div class="z-row">${opts.map(([m, s], k) =>
        `<button type="button" class="z-card" data-k="${k}"><span class="z-ava">${C.svg('anon', 'happy', { outfit: ['#3A2620|#8DB6D9', '#B08A62|#C2343F', '#141214|#4E8A55'][k] })}</span><span class="z-sign">${s}</span><b>${m}</b></button>`).join('')}</div>
        <div class="g-say" id="g-say"><span class="g-ava">${C.svg('astro', 'smug', { outfit: 'blue' })}</span><p>У меня всё по натальной карте.</p></div>`;
      el.game.querySelectorAll('.z-card').forEach((b) => b.addEventListener('click', () => {
        if (el.game.dataset.done) return;
        el.game.dataset.done = '1';
        const [, , face, text] = opts[+b.dataset.k];
        b.classList.add('picked');
        $('g-say').innerHTML = `<span class="g-ava">${C.svg('astro', face, { outfit: 'blue' })}</span><p>${esc(text)}</p>`;
        state.flags.zodiac = +b.dataset.k;
        tone(face === 'love' ? 'rose' : 'beat');
        showNext('Дальше');
        $('next-btn').replaceWith($('next-btn').cloneNode(true));
        $('next-btn').addEventListener('click', () => { delete el.game.dataset.done; done(); });
      }));
    },

    /* Экстренный выпуск: переписка бывшей */
    chat(st, done) {
      const msgs = [
        { t: 'Привет. Я бывшая одного из ваших участников.' },
        { t: 'Смотри, что он мне пишет. Сразу после свидания с тобой 👇' },
        { img: true },
        { t: 'Предлагает «виртуальные делишки 18+».' },
        { me: true, t: '…' },
      ];
      let i = 0;
      el.game.className = 'game chat'; el.game.hidden = false;
      el.game.innerHTML = `<div class="phone"><div class="ph-head"><span class="ph-ava">?</span><b>Неизвестный номер</b></div><div class="ph-body" id="ph-body"></div>
        <p class="ph-src">📎 по пересказу обозревателей; скриншоты в эфире не показывали</p></div>`;
      const body = $('ph-body');
      const step = () => {
        const m = msgs[i++];
        const d = document.createElement('div');
        d.className = `msg${m.me ? ' me' : ''}${m.img ? ' img' : ''}`;
        d.innerHTML = m.img ? '<span>🔞</span><small>скриншот переписки</small>' : esc(m.t);
        body.appendChild(d);
        body.scrollTop = body.scrollHeight;
        tone('beat');
        if (i >= msgs.length) { showNext('Дальше'); $('next-btn').replaceWith($('next-btn').cloneNode(true)); $('next-btn').addEventListener('click', done); }
      };
      showNext('Следующее сообщение');
      $('next-btn').replaceWith($('next-btn').cloneNode(true));
      $('next-btn').addEventListener('click', () => { if (i < msgs.length) step(); });
      step();
    },

    /* Оценка свидания от 1 до 10 */
    rate(st, done) {
      let v = 7;
      el.game.className = 'game rate'; el.game.hidden = false;
      el.game.innerHTML = `<div class="g-head"><span>Оцени свидание: ${esc(NAMES[st.who])}</span></div><div class="r-ava">${C.svg(st.who, 'happy', {})}</div>
        <div class="r-num" id="r-num">7</div><input type="range" min="1" max="10" value="7" id="r-range" aria-label="Оценка от 1 до 10"><div class="r-real" id="r-real" hidden></div>`;
      const num = $('r-num'); const range = $('r-range');
      range.addEventListener('input', () => { v = +range.value; num.textContent = String(v); num.classList.remove('pop'); void num.offsetWidth; num.classList.add('pop'); });
      showNext('Поставить оценку');
      $('next-btn').replaceWith($('next-btn').cloneNode(true));
      $('next-btn').addEventListener('click', function once() {
        range.disabled = true;
        const r = $('r-real'); r.hidden = false;
        r.innerHTML = `<b>В шоу: ${st.real}</b>${esc(st.note)}`;
        tone(v === st.real ? 'rose' : 'beat');
        if (v === st.real) toast('Ты угадала оценку Игоря!');
        $('next-btn').removeEventListener('click', once);
        $('next-btn').querySelector('span').textContent = 'Дальше';
        $('next-btn').addEventListener('click', done);
      });
    },

    /* Парфюмер: собери аромат из трёх нот */
    perfume(st, done) {
      const notes = [
        { n: 'Лес', c: '#4E8A55', who: 'igor', f: 'happy', t: 'Хорошо, что не парк.', src: 'Серия 8, 19:48' },
        { n: 'Night Life', c: '#5A1530', who: 'igor', f: 'smug', t: 'Запах бара… виски какого-то грязного.', src: 'Серия 8, ~20:30' },
        { n: 'Ваниль · яблоко · корица', c: '#E2A65F', who: 'igor', f: 'love', t: 'Пирожки из Макдональдса!', src: 'Серия 8, ~22:00' },
        { n: 'Бергамот · зелёное яблоко', c: '#9BCB6A', who: 'nikita', f: 'happy', t: 'Мне нравится свежее.', src: 'Серия 8 (по смыслу)' },
        { n: 'Жасмин', c: '#F4E7C8', who: 'igor', f: 'eyeroll', t: 'Пахнет поликлиникой!', src: 'Серия 8, 13:40' },
        { n: 'Нота «ацетон»', c: '#BFD9EE', who: 'sergei', f: 'smug', t: 'Как минимум можно лак с ногтей снять.', src: 'Серия 8, 30:40' },
      ];
      const picked = [];
      el.game.className = 'game perfume'; el.game.hidden = false;
      el.game.innerHTML = `<div class="g-head"><span>🧪 Собери свой аромат: 3 ноты</span><span id="pf-n">0/3</span></div>
        <div class="pf-grid">${notes.map((o, k) => `<button type="button" class="pf-note" data-k="${k}" style="--c:${o.c}"><span class="pf-bottle"></span>${esc(o.n)}</button>`).join('')}</div>
        <div class="pf-flask"><div class="pf-fill" id="pf-fill"></div></div>
        <div class="g-say" id="g-say"><span class="g-ava">${C.svg('perfumer', 'smug')}</span><p>Не думайте — чувствуйте.<small>📎 Серия 8, 13:24</small></p></div>`;
      el.game.querySelectorAll('.pf-note').forEach((b) => b.addEventListener('click', () => {
        if (picked.length >= 3 || b.disabled) return;
        const o = notes[+b.dataset.k];
        b.disabled = true; b.classList.add('used');
        picked.push(o);
        $('pf-n').textContent = `${picked.length}/3`;
        $('pf-fill').innerHTML = picked.map((p) => `<i style="background:${p.c}"></i>`).join('');
        $('g-say').innerHTML = `<span class="g-ava">${C.svg(o.who, o.f)}</span><p>${esc(o.t)}<small>📎 ${esc(o.src)}</small></p>`;
        tone('beat');
        if (picked.length === 3) {
          el.game.querySelector('.pf-flask').classList.add('shake');
          showNext('Понюхать');
          $('next-btn').replaceWith($('next-btn').cloneNode(true));
          $('next-btn').addEventListener('click', done);
        }
      }));
    },

    /* Сбежал со свидания: попробуй поймать */
    catch(st, done) {
      let hits = 0; let over = false;
      el.game.className = 'game catch'; el.game.hidden = false;
      el.game.innerHTML = `<div class="g-head"><span>🏃 Не дай ему сбежать! Тапай по нему</span><span id="c-n">0/3</span></div><div class="c-field" id="c-field">${SETS.SETS.arcade}<button type="button" class="c-runner" id="c-runner">${C.svg('runner', 'shock')}</button></div>`;
      const r = $('c-runner'); const f = $('c-field');
      const move = () => {
        if (over) return;
        const fw = f.clientWidth; const fh = f.clientHeight;
        r.style.left = `${Math.random() * Math.max(0, fw - r.offsetWidth)}px`; r.style.top = `${Math.random() * Math.max(0, fh - r.offsetHeight)}px`;
      };
      const timer = setInterval(move, 900);
      move();
      const escape = (text) => {
        over = true; clearInterval(timer);
        r.classList.add('gone');
        f.insertAdjacentHTML('beforeend', `<div class="c-done">${esc(text)}</div>`);
        tone('fail');
        showNext('Дальше');
        $('next-btn').replaceWith($('next-btn').cloneNode(true));
        $('next-btn').addEventListener('click', done);
      };
      r.addEventListener('click', () => {
        if (over) return;
        hits++; $('c-n').textContent = `${hits}/3`;
        tone('beat'); move();
        if (hits >= 3) escape('Почти поймала… СБЕЖАЛ! 💨');
      });
      setTimeout(() => { if (!over) escape('СБЕЖАЛ СО СВИДАНИЯ 💨'); }, 9000);
    },

    /* Метафорические карты Холоденко */
    cards(st, done) {
      const deck = shuffle(D.MAK.slice()).slice(0, 3);
      el.game.className = 'game cards'; el.game.hidden = false;
      el.game.innerHTML = `<div class="g-head"><span>🃏 Вытяни одну карту</span></div><div class="mk-row">${deck.map((c, k) =>
        `<button type="button" class="mk" data-k="${k}"><span class="mk-back"></span><span class="mk-face">${D.MAK_PICS[c.pic]}</span></button>`).join('')}</div>
        <div class="g-say" id="g-say"><span class="g-ava">${C.svg('kholodenko', 'smug', { outfit: 'lace' })}</span><p>На каждой карте — вопрос. Котики, не бойтесь.<small>📎 по Telegram Холоденко</small></p></div>`;
      el.game.querySelectorAll('.mk').forEach((b) => b.addEventListener('click', () => {
        if (el.game.dataset.done) return;
        el.game.dataset.done = '1';
        b.classList.add('flip');
        el.game.querySelectorAll('.mk').forEach((x) => { if (x !== b) x.classList.add('dim'); });
        $('g-say').innerHTML = `<span class="g-ava">${C.svg('kholodenko', 'happy', { outfit: 'lace' })}</span><p>${esc(deck[+b.dataset.k].q)}</p>`;
        tone('mak');
        showNext('Дальше');
        $('next-btn').replaceWith($('next-btn').cloneNode(true));
        $('next-btn').addEventListener('click', () => { delete el.game.dataset.done; done(); });
      }));
    },

    /* Нейросеть рисует баронессу */
    ai(st, done) {
      const parts = [['пилотка', ['pilotka']], ['китель', ['pilotka', 'kitel']], ['медаль', ['pilotka', 'kitel', 'medal']]];
      let k = 0;
      el.game.className = 'game ai'; el.game.hidden = false;
      el.game.innerHTML = `<div class="g-head"><span>🤖 Нейросеть рисует портрет</span><span id="ai-n">0%</span></div>
        <div class="ai-frame" id="ai-frame"><div class="ai-pic" id="ai-pic">${C.svg('igor', 'neutral')}</div><div class="ai-noise"></div></div>
        <p class="ai-cap" id="ai-cap">Промпт: «Игорь, 1943, строгая дама, сепия»</p>`;
      showNext('Добавить деталь');
      $('next-btn').replaceWith($('next-btn').cloneNode(true));
      $('next-btn').addEventListener('click', function add() {
        if (k < parts.length) {
          const [name, acc] = parts[k++];
          $('ai-pic').innerHTML = C.svg('igor', k === 3 ? 'smug' : 'neutral', { acc });
          $('ai-n').textContent = `${Math.round((k / parts.length) * 100)}%`;
          $('ai-frame').style.setProperty('--noise', String(1 - k / parts.length));
          $('ai-cap').textContent = `+ ${name}`;
          tone('beat');
          if (k === parts.length) {
            $('ai-frame').classList.add('done');
            $('ai-cap').textContent = 'Баронесса-пулемётчица. 1943. Сепия.';
            $('next-btn').removeEventListener('click', add);
            $('next-btn').querySelector('span').textContent = 'Показать бабушке';
            $('next-btn').addEventListener('click', done);
          }
        }
      });
    },
  };

  /* drag a card left/right */
  function dragCard(card, onPick) {
    if (!card) return;
    let id = null; let x0 = 0; let dx = 0;
    card.addEventListener('pointerdown', (e) => { id = e.pointerId; x0 = e.clientX; dx = 0; card.classList.add('dragging'); try { card.setPointerCapture(id); } catch { /* */ } });
    card.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; dx = e.clientX - x0; card.style.transform = `translateX(${dx}px) rotate(${dx * 0.06}deg)`; card.dataset.lean = dx > 30 ? 'r' : dx < -30 ? 'l' : ''; });
    const end = (e) => { if (e.pointerId !== id) return; id = null; card.classList.remove('dragging'); if (Math.abs(dx) > 70) onPick(dx > 0 ? 'right' : 'left'); else { card.style.transform = ''; card.dataset.lean = ''; } };
    card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { el.mak.hidden = true; el.facts.hidden = true; el.coll.hidden = true; return; }
    if (!state || !el.intro.hidden || !el.ending.hidden || !el.mak.hidden || !el.coll.hidden || !el.facts.hidden) return;
    if (state.phase === 'choice' && e.key === 'ArrowLeft') choose('left');
    else if (state.phase === 'choice' && e.key === 'ArrowRight') choose('right');
    else if ([' ', 'Enter', 'ArrowRight'].includes(e.key)) { const b = $('next-btn') || $('play-btn'); if (b) { e.preventDefault(); b.click(); } }
  });

  /* ---------- sound (opt-in) ---------- */
  function tone(kind) {
    if (!soundOn) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      const seq = {
        swipe: [[520, .06]], next: [[660, .05]], beat: [[740, .04]], rose: [[660, .08], [880, .08], [1175, .14]],
        mak: [[392, .1], [523, .1], [659, .16]], lusya: [[988, .06], [1319, .1]],
        win: [[523, .12], [659, .12], [784, .12], [1047, .3]], fail: [[440, .14], [370, .14], [311, .3]],
      }[kind] || [[600, .05]];
      let t = audio.currentTime;
      seq.forEach(([f, d]) => {
        const o = audio.createOscillator(); const g = audio.createGain();
        o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d + 0.02);
        t += d * 0.9;
      });
    } catch { /* no audio */ }
    if (navigator.vibrate && (kind === 'rose' || kind === 'win' || kind === 'fail')) navigator.vibrate(18);
  }
  function renderSound() {
    el.sound.setAttribute('aria-pressed', String(soundOn));
    el.sound.setAttribute('aria-label', soundOn ? 'Выключить звук' : 'Включить звук');
    el.soundUse.setAttribute('href', soundOn ? '#i-sound-on' : '#i-sound-off');
  }
  el.sound.addEventListener('click', () => { soundOn = !soundOn; saved.sound = soundOn; persist(); renderSound(); tone('next'); });

  /* ---------- misc ---------- */
  let toastTimer = 0;
  function toast(msg) {
    el.toast.textContent = msg; el.toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2200);
  }
  function copyTitle() {
    const e = D.ENDINGS[state.endingId];
    const n = state.lusyaFound;
    const text = `«Сердце ангела»: моя концовка — «${e.title}». Серий: ${Math.min(state.epi + 1, EPS.length)}, роз: ${state.roses.length}, Люся найдена ${n} ${plural(n, 'раз', 'раза', 'раз')}, концовок собрано ${saved.endings.length} из ${D.ENDING_ORDER.length}.`;
    const done = (m) => { $('copy-status').textContent = m; };
    const fallback = () => {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done('Скопировано!'); } catch { done('Не получилось. Сделай скриншот!'); }
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => done('Скопировано!'), fallback);
    else fallback();
  }

  /* ---------- opening: a tiny show intro ---------- */
  function playOpening(done) {
    const op = $('opening'); const castEl = $('op-cast'); const bub = $('op-bubble');
    const timers = [];
    let finished = false;
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    const put = (id, face, x, opts, cls = '') => {
      const n = document.createElement('div');
      n.className = `op-actor ${cls}`; n.dataset.id = id; n.style.setProperty('--x', x + '%');
      n.innerHTML = `<div class="actor-body">${id === 'lusya' ? C.lusya(false) : C.svg(id, face, opts || {})}</div>${OP_TAGS[id] ? `<span class="op-tag"><b>${esc(OP_TAGS[id].split('|')[0])}</b>${esc(OP_TAGS[id].split('|')[1])}</span>` : ''}`;
      castEl.appendChild(n); return n;
    };
    const speak = (n, text) => {
      bub.textContent = text; bub.className = 'op-bubble';
      bub.style.setProperty('--bx', n.style.getPropertyValue('--x')); void bub.offsetWidth; bub.classList.add('show');
    };
    function end() {
      if (finished) return; finished = true;
      timers.forEach(clearTimeout);
      op.classList.add('leaving');
      setTimeout(() => { op.hidden = true; op.classList.remove('leaving'); done(); }, 420);
    }
    castEl.innerHTML = ''; bub.className = 'op-bubble'; op.className = 'overlay opening';
    op.hidden = false;
    op.onclick = end;
    at(150, () => op.classList.add('s1'));
    at(1100, () => { const n = put('sergei', 'happy', 24, { acc: ['mic'] }, 'from-l'); speak(n, 'Ну, наконец-то!'); tone('next'); });
    at(2300, () => { const n = put('igor', 'neutral', 52, { acc: ['mask'] }, 'drop'); speak(n, 'Ну-ка.'); tone('beat'); });
    at(3500, () => { const n = put('kholodenko', 'smug', 79, {}, 'from-r'); speak(n, 'Беріть валеріанку!'); tone('beat'); });
    at(4600, () => { put('lusya', 'sleep', 14, {}, 'lusya drop'); bub.className = 'op-bubble'; tone('lusya'); });
    at(5400, () => {
      const ig = castEl.querySelector('[data-id="igor"] .actor-body');
      if (ig) { ig.innerHTML = C.svg('igor', 'love'); ig.classList.add('hop'); }
      castEl.querySelectorAll('.op-tag').forEach((t) => t.classList.add('gone'));
      op.classList.add('s2'); tone('rose');
    });
    at(8200, end);
  }
  const OP_TAGS = { sergei: 'Серёжа|ведущий', igor: 'Игорь|Ангел', kholodenko: 'Холоденко|психолог', lusya: '' };

  function goTitle() {
    el.introCount.textContent = String(saved.endings.length);
    $('title-cast').innerHTML = [['igor', 'love', 'hop-loop'], ['sergei', 'happy', 'bob-loop']].map(([id, f, a]) =>
      `<div class="t-actor"><div class="${a}">${C.svg(id, f)}</div></div>`).join('') + `<div class="t-lusya">${C.lusya(false)}</div>`;
    const run = saved.run && saved.run.epi <= EPS.length ? saved.run : null;
    $('start-btn').textContent = run && run.epi > 0 ? `Продолжить · ${run.epi === EPS.length ? 'Финал' : EPS[run.epi].n}` : 'Начать сезон';
    $('howto-btn').hidden = !(run && run.epi > 0);
    $('howto-btn').nextElementSibling.hidden = $('howto-btn').hidden;
  }

  const leaveTitle = () => { el.intro.hidden = true; document.body.classList.remove('calm-meters'); tone('rose'); };
  $('start-btn').addEventListener('click', () => { leaveTitle(); if (saved.run && saved.run.epi > 0 && saved.run.epi <= EPS.length) continueSeason(); else newSeason(); });
  $('howto-btn').addEventListener('click', () => { leaveTitle(); newSeason(); });
  $('collection-btn').addEventListener('click', openCollection);
  $('end-coll-btn').addEventListener('click', openCollection);
  $('coll-close').addEventListener('click', () => { el.coll.hidden = true; });
  $('again-btn').addEventListener('click', () => { el.ending.hidden = true; document.body.classList.remove('calm-meters'); newSeason(); });
  $('replay-btn').addEventListener('click', () => { el.ending.hidden = true; document.body.classList.remove('calm-meters'); restore(state.snap); renderMeters(); renderRoses(); startEpisode(state.epi); });
  $('copy-btn').addEventListener('click', copyTitle);

  renderSound();
  goTitle();
  state = freshState();
  renderMeters();
  let seen = false;
  try { seen = sessionStorage.getItem('angel-opening') === '1'; sessionStorage.setItem('angel-opening', '1'); } catch { /* no storage */ }
  if (!seen && !/[?&]noop\b/.test(location.search)) { el.intro.classList.add('behind'); playOpening(() => el.intro.classList.remove('behind')); }
  $('op-replay').addEventListener('click', () => playOpening(() => {}));

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  // test hook (harmless in production)
  window.__angel = { get state() { return state; }, EPS, ENDINGS: D.ENDINGS, scaled, leaned, resolveFinal, advance, startEpisode, choose };
})();
/* Tablets: draw the phone-sized layout bigger instead of leaving a narrow column with empty space. */
(() => {
  const app = document.getElementById('app');
  function fit() {
    const w = window.innerWidth; const h = window.innerHeight;
    const z = w >= 700 && h >= 900 ? Math.min(w / 460, h / 845, 1.6) : 1;
    app.style.zoom = z > 1.05 ? z.toFixed(3) : '';
    app.style.height = z > 1.05 ? `${h / z}px` : '';
  }
  fit();
  window.addEventListener('resize', fit);
})();
