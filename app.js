/* «Сердце ангела» — фан-игра. Без сборки, без внешних библиотек.
   Сцена → свайп → герои реагируют по очереди (тап) → следующая сцена.
   📎-факты и цитаты — data.js; сцены и реплики (фан-фантазия) — scenes.js; герои — chars.js. */
(() => {
  'use strict';

  const D = window.AngelData;
  const ST = window.AngelStage;
  const C = window.Chars;
  const STORE = 'day09_angel_v2';
  const SIDE_PER_RUN = 3;
  const K = ['h', 'v', 'n', 'l'];
  const KNAME = { h: 'Сердце', v: 'Просмотры', n: 'Нервы', l: 'Люкс' };
  const ico = (k) => `<svg class="mi mi-${k}" viewBox="0 0 24 24" aria-hidden="true"><use href="#m-${k}"/></svg>`;
  const NAMES = {
    igor: 'Игорь', sergei: 'Серёжа', kholodenko: 'Холоденко', oleg: 'Олег', maksim: 'Максим', nikita: 'Никита',
    bumchik: 'Бумчик', kesha: 'Кеша', ioann: 'Иоанн', mama: 'Мама Люба', astro: 'Астролог', lusya: 'Люся', net: 'Комменты', bober: 'Бобёр',
  };

  /* ---------- scenes: stage script + real facts ---------- */
  const OLD = {};
  D.SPINE.concat(D.SIDE).forEach((c) => { OLD[c.id] = c; });
  const LEAN = { left: { v: 3, n: -3 }, right: { v: -3, n: 3 } };

  function sceneData(id) {
    const s = ST.SCENES[id];
    const o = OLD[id] || {};
    const side = (k) => {
      const so = s[k]; const oo = o[k] || {};
      const fx = { ...(oo.fx || {}), ...(so.fx || {}) };
      if (o[k]) Object.entries(LEAN[k]).forEach(([m, d]) => { fx[m] = (fx[m] || 0) + d; if (!fx[m]) delete fx[m]; });
      if (oo.rose && fx.h > 6) fx.h = 6;
      return { ...oo, ...so, fx, beats: so.beats || s.beats || [] };
    };
    return { id, d: o.d || s.d || 0, ep: s.ep || o.ep || '', bg: s.bg, cast: s.cast, ask: s.ask, lusya: s.lusya, quote: o.quote || s.quote, truth: o.truth || s.truth, left: side('left'), right: side('right') };
  }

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
    stamp: $('stamp'), swipe: $('swipe-label'), hand: $('hand'), controls: $('controls'), dots: $('dots'), progress: $('progress-text'),
    factBtn: $('fact-btn'), makBtn: $('mak-btn'), makCount: $('mak-count'), roseChip: $('rose-chip'), roseCount: $('rose-count'),
    sound: $('sound-btn'), soundUse: $('sound-use'), intro: $('intro'), introCount: $('intro-count'), mak: $('mak'), makPic: $('mak-pic'),
    makQ: $('mak-q'), facts: $('facts'), ending: $('ending'), coll: $('coll'), toast: $('toast'), live: $('live'), meters: document.querySelector('.meters'),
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

  /* ---------- season ---------- */
  function buildDeck() {
    const ids = ST.SPINE_IDS.concat(shuffle(ST.SIDE_IDS.slice()).slice(0, SIDE_PER_RUN));
    const day = (id) => (OLD[id] ? OLD[id].d : ST.SCENES[id].d) || 0;
    return ids.sort((a, b) => day(a) - day(b)).concat(['finale']);
  }
  function freshState(deck, prologue) {
    return {
      deck, i: 0, m: { h: 50, v: 50, n: 50, l: 50 }, roses: [], flags: {}, mak: 3, makDeck: shuffle(D.MAK.slice()),
      revealed: false, phase: 'idle', bi: -1, beats: [], lusyaFound: 0, lusyaSeen: 0, prologue, busy: false,
    };
  }
  function newSeason() {
    state = freshState(buildDeck(), false);
    renderMeters(); renderRoses();
    showScene(true);
  }
  function startPrologue() {
    state = freshState(['hello'], true);
    renderMeters(); renderRoses();
    showScene(true);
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
  const scaled = (fx) => Object.fromEntries(Object.entries(fx).map(([k, v]) => [k, Math.round(v * (k === 'v' && v > 0 ? 1.3 : 1.55))]));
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
  const actors = {}; // id -> { node, face, opts }
  const SLOTS = { 1: [50], 2: [26, 74], 3: [19, 50, 81] };

  function actorNode(id, face, opts, x, extra = '') {
    const n = document.createElement('div');
    n.className = `actor a-${id} ${extra}`;
    n.dataset.id = id;
    n.style.setProperty('--x', x + '%');
    n.innerHTML = `<div class="actor-body"><div class="breathe" style="animation-delay:${(-Math.random() * 3).toFixed(2)}s">${C.svg(id, face, opts)}</div></div>`;
    return n;
  }
  function placeCast(cast, lusya) {
    el.cast.innerHTML = '';
    Object.keys(actors).forEach((k) => delete actors[k]);
    const xs = SLOTS[cast.length] || SLOTS[3];
    el.cast.dataset.n = String(cast.length);
    cast.forEach(([id, face, opts = {}], i) => {
      const n = actorNode(id, face, opts, xs[i], 'enter');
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
    b.classList.remove('hop', 'shake', 'bounce', 'spin', 'nod', 'lean'); void b.offsetWidth;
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

  /* ---------- bubbles & particles ---------- */
  function say(id, text) {
    el.bubbles.innerHTML = '';
    const a = actors[id]; if (!a || !text) return;
    const sw = el.scene.clientWidth; const sh = el.scene.clientHeight;
    const n = a.node;
    const cx = n.offsetLeft;
    const headTop = n.offsetTop + n.offsetHeight * (id === 'lusya' ? 0.05 : 0.06);
    const b = document.createElement('div');
    b.className = `bubble b-${id}`;
    b.innerHTML = `<b>${esc(NAMES[id] || '')}</b>${esc(text)}`;
    el.bubbles.appendChild(b);
    const bw = b.offsetWidth;
    const left = Math.max(8, Math.min(sw - bw - 8, cx - bw / 2));
    b.style.left = left + 'px';
    b.style.bottom = Math.min(sh - b.offsetHeight - 40, sh - headTop + 8) + 'px';
    b.style.setProperty('--tail', Math.max(18, Math.min(bw - 18, cx - left)) + 'px');
    announce(`${NAMES[id] || ''}: ${text}`);
  }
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
    const t = { mak: el.makBtn, meters: el.meters, lusya: $('lusya-btn'), facts: el.factBtn }[what];
    if (!t) return;
    t.classList.remove('hl'); void t.offsetWidth; t.classList.add('hl');
    setTimeout(() => t.classList.remove('hl'), 2600);
  }

  /* ---------- top bar ---------- */
  function renderTop() {
    const total = state.deck.length;
    el.dots.innerHTML = state.prologue ? '<span class="pro">пролог</span>' : state.deck.map((_, i) =>
      `<i class="${i < state.i ? 'done' : i === state.i ? 'now' : ''}${i === total - 1 ? ' fin' : ''}"></i>`).join('');
    el.progress.textContent = state.prologue ? 'Пролог' : `Сцена ${Math.min(state.i + 1, total)} из ${total}`;
    el.makCount.textContent = String(state.mak);
    el.makBtn.disabled = !(state.mak > 0 && !state.revealed && state.phase === 'ask');
    const sc = state.sc;
    el.factBtn.disabled = !(sc && (sc.truth || sc.quote || sc.id === 'hello'));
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

  /* ---------- scene flow ---------- */
  async function showScene(first) {
    const id = state.deck[state.i];
    if (!first) {
      el.scene.classList.add('out');
      await wait(330);
    }
    el.scene.classList.remove('out', 'in');
    void el.scene.offsetWidth;
    el.scene.classList.add('in');
    el.bubbles.innerHTML = ''; el.fx.innerHTML = ''; el.stamp.className = 'stamp';
    if (id === 'finale') return showFinale();
    const sc = sceneData(id);
    state.sc = sc; state.phase = 'ask'; state.revealed = false; state.bi = -1;
    el.bg.style.backgroundImage = `url('${artUrl(sc.bg)}')`;
    el.ep.textContent = sc.ep;
    const lusya = sc.lusya || (!state.prologue && !['hello'].includes(id) && Math.random() < 0.22);
    placeCast(sc.cast, lusya);
    renderChoices();
    renderTop();
    previewDots(null);
    await wait(520);
    if (state.sc !== sc || state.phase !== 'ask') return;
    const [who, text] = sc.ask;
    animate(who, 'nod');
    say(who, text);
    tone('next');
    if (!saved.handSeen) { el.hand.hidden = false; }
  }

  function lbl(o) { return o.flag === 'toy' && !state.roses.includes('maksim') ? 'Простить' : o.label; }
  function peek(fx) {
    if (!state.revealed) return '';
    return '<span class="peek">' + K.filter((k) => fx[k]).map((k) => `<span class="${fx[k] > 0 ? 'up' : 'down'}">${ico(k)}${fx[k] > 0 ? '↑' : '↓'}</span>`).join('') + '</span>';
  }
  function renderChoices() {
    const sc = state.sc;
    const tag = (o) => (o.rose ? '<span class="tag">🌹</span>' : o.drop && state.roses.includes(o.drop) ? '<span class="tag warn">−🌹</span>' : '');
    el.controls.innerHTML = `<div class="choice-row">
      <button type="button" class="choice l" id="ch-l"><span class="lbl"><span class="arr" aria-hidden="true">←</span>${esc(lbl(sc.left))}${tag(sc.left)}</span>${peek(sc.left.fx)}</button>
      <button type="button" class="choice r" id="ch-r"><span class="lbl">${tag(sc.right)}${esc(lbl(sc.right))}<span class="arr" aria-hidden="true">→</span></span>${peek(sc.right.fx)}</button>
    </div>`;
    $('ch-l').addEventListener('click', () => choose('left'));
    $('ch-r').addEventListener('click', () => choose('right'));
  }

  async function choose(side) {
    if (state.phase !== 'ask') return;
    const sc = state.sc; const opt = sc[side];
    state.phase = 'beats'; state.opt = opt;
    saved.handSeen = true; persist();
    el.hand.hidden = true;
    el.swipe.style.opacity = '0';
    el.scene.classList.remove('dragging');
    el.scene.style.transform = '';
    el.bubbles.innerHTML = '';
    previewDots(null);
    tone('swipe');
    // stamp the decision
    el.stamp.textContent = lbl(opt) + (opt.rose ? ' 🌹' : '');
    el.stamp.className = `stamp ${side}`; void el.stamp.offsetWidth; el.stamp.classList.add('show');
    // consequences
    bump(scaled(opt.fx));
    if (opt.rose && !state.roses.includes(opt.rose)) { state.roses.push(opt.rose); flyRose(); setTimeout(() => renderRoses(true), 650); tone('rose'); }
    if (opt.drop && state.roses.includes(opt.drop)) { state.roses = state.roses.filter((r) => r !== opt.drop); renderRoses(true); }
    if (opt.flag) state.flags[opt.flag] = true;
    state.beats = opt.beats;
    renderTop();
    el.controls.innerHTML = `<button type="button" class="btn tap" id="next-btn"><span>Дальше</span><span class="tri" aria-hidden="true">▸</span></button>`;
    $('next-btn').addEventListener('click', advance);
    await wait(560);
    playBeat(0);
  }

  function playBeat(i) {
    state.bi = i;
    const b = state.beats[i]; if (!b) return;
    const [who, face, anim, text, part, hl, opts] = b;
    clearCameos(who);
    if (!actors[who]) {
      if (who === 'lusya') { placeLusyaCameo(); } else addCameo(who, face, opts);
    }
    setFace(who, who === 'lusya' ? face || 'awake' : face, opts);
    animate(who, anim);
    setTimeout(() => say(who, text), anim === 'cameo' || !actors[who] ? 260 : 60);
    if (part) setTimeout(() => burst(who, part), 120);
    if (hl) highlight(hl);
    if (opts && opts.look) {
      setTimeout(() => Object.entries(actors).forEach(([aid, a]) => {
        if (aid === who) return;
        const body = a.node.querySelector('.actor-body');
        body.classList.remove('look'); void body.offsetWidth; body.classList.add('look');
      }), 250);
    }
    tone('beat');
    const last = i === state.beats.length - 1;
    const nb = $('next-btn');
    if (nb) {
      nb.querySelector('span').textContent = last ? (state.prologue ? 'Начать сезон' : state.phase === 'final' ? 'Концовка' : collapsed() ? 'Чем кончится…' : 'Следующая сцена') : 'Дальше';
      nb.classList.toggle('last', last);
    }
  }
  function placeLusyaCameo() {
    const b = document.createElement('div');
    b.className = 'actor lusya cameo-l';
    b.innerHTML = `<div class="actor-body">${C.lusya(true)}</div>`;
    el.cast.appendChild(b);
    actors.lusya = { node: b, face: 'awake', opts: {}, cameo: true };
  }

  function advance() {
    if (state.phase !== 'beats' && state.phase !== 'final') return;
    if (state.bi < state.beats.length - 1) return playBeat(state.bi + 1);
    if (state.phase === 'final') return finish(state.finalId);
    if (state.prologue) { saved.prologueDone = true; persist(); return newSeason(); }
    const col = collapsed();
    if (col) return finish(col);
    state.i++;
    showScene(false);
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
    if (id === 'maksim') return h < 60 ? 'toy' : 'maksim';
    return h < 40 ? 'noshow' : id;
  }
  function showFinale() {
    state.phase = 'finale'; state.sc = { id: 'finale', ep: 'Финал' };
    document.body.classList.add('calm-meters');
    el.bg.style.backgroundImage = `url('${artUrl('svg/rose-final.svg')}')`;
    el.ep.textContent = 'Финал';
    placeCast([['igor', 'neutral'], ['sergei', 'smug', { acc: ['rose'] }]], true);
    renderTop();
    el.controls.innerHTML = '<div class="rose-grid">' + finaleOptions().map((o) =>
      `<button type="button" class="rose-opt" data-final="${o.id}"><span class="rose-ico">${o.icon}</span>${esc(o.name)}</button>`).join('') + '</div>';
    el.controls.querySelectorAll('[data-final]').forEach((b) => b.addEventListener('click', () => pickFinal(b.dataset.final)));
    setTimeout(() => { animate('sergei', 'nod'); say('sergei', 'Кому последняя роза?'); }, 520);
  }
  function pickFinal(id) {
    if (state.phase !== 'finale') return;
    const res = resolveFinal(id);
    state.finalId = res; state.phase = 'final';
    const script = {
      toy: [['maksim', 'smug', 'cameo', 'Мне бывшая пишет…', '📱'], ['igor', 'cry', 'shake', 'Опять?!', '💔']],
      noshow: [['sergei', 'sad', 'nod', 'Он… не пришёл.'], ['igor', 'sad', 'lean', 'Ну и ладно.', '💧']],
      sergei: [['sergei', 'love', 'hop', 'Мне?!', '🤍'], ['lusya', 'awake', 'hop', 'Гав!', '❤️']],
      self: [['igor', 'love', 'spin', 'Себе! К Birkin!', '👜', '', { acc: ['birkin', 'rose'] }]],
      reboot: [['igor', 'smug', 'nod', 'Перезапуск, девочки!', '🔁'], ['ioann', 'shock', 'cameo', 'Опять почта…', '📨']],
    }[res] || [[id, 'love', 'cameo', 'Да! Да! Да!', '❤️'], ['igor', 'love', 'hop', 'Девочки, я плачу!', '💍']];
    state.beats = script;
    tone('rose');
    el.controls.innerHTML = '<button type="button" class="btn tap" id="next-btn"><span>Дальше</span><span class="tri" aria-hidden="true">▸</span></button>';
    $('next-btn').addEventListener('click', advance);
    playBeat(0);
  }

  /* ---------- Люся ---------- */
  function findLusya() {
    const b = $('lusya-btn');
    if (!b || b.classList.contains('found')) return;
    b.classList.add('found');
    setFace('lusya', 'awake');
    animate('lusya', 'hop');
    burst('lusya', '❤️', 5);
    state.lusyaFound++;
    if (!state.prologue) { saved.lusya++; persist(); }
    if (state.m.n < 90 && (state.phase === 'ask' || state.phase === 'beats')) bump({ n: 3 });
    tone('lusya');
    toast('Люся нашлась · Нервы ↑');
  }

  /* ---------- Холоденко's cards ---------- */
  function useMak() {
    if (!state.mak || state.revealed || state.phase !== 'ask') return;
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

  /* ---------- 📎 facts ---------- */
  const quoteBox = (q) => `<div class="real"><q>${esc(q.t)}</q><span class="src">${esc(q.by)} · ${esc(q.src)}</span></div>`;
  function openFacts() {
    const sc = state && state.sc; if (!sc) return;
    $('facts-ep').textContent = sc.ep || '';
    $('facts-body').innerHTML = sc.id === 'hello'
      ? '<p>В каждой сцене здесь лежит то, что было в шоу на самом деле: факты, даты и настоящие цитаты.</p>'
      : (sc.quote ? quoteBox(sc.quote) : '') + (sc.truth ? `<p>${esc(sc.truth)}</p>` : '');
    el.facts.hidden = false;
    $('facts-close').focus();
  }
  el.factBtn.addEventListener('click', openFacts);
  $('facts-close').addEventListener('click', () => { el.facts.hidden = true; });

  /* ---------- endings ---------- */
  function finish(id) {
    state.phase = 'end';
    const e = D.ENDINGS[id];
    const isNew = !saved.endings.includes(id);
    if (isNew) saved.endings.push(id);
    persist();
    state.endingId = id;
    tone(/\d/.test(id) || id === 'toy' || id === 'noshow' ? 'fail' : 'win');
    const ec = ST.ENDING_CAST[id] || [['igor', 'neutral'], ['sergei', 'neutral']];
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
    $('end-bubbles').innerHTML = `<div class="end-kh"><span class="mini-ava">${C.svg('kholodenko', 'smug')}</span><div class="kh-bubble"><b>Холоденко</b>${esc(e.kh)}</div></div>` + quoteBox(e.quote);
    const total = state.deck.length - 1;
    const played = Math.min(state.i + 1, total);
    const stat = (v, l) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`;
    $('end-stats').innerHTML = stat(`${played}/${total}`, 'сцен') + stat(String(state.roses.length), plural(state.roses.length, 'роза', 'розы', 'роз')) + stat(`${saved.endings.length}/${D.ENDING_ORDER.length}`, 'концовок');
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

  /* ---------- swipe the stage ---------- */
  (function setupSwipe() {
    let id = null; let x0 = 0; let y0 = 0; let dx = 0; let drag = false; let vert = false; let prevFace = null;
    const TH = 80;
    el.scene.addEventListener('pointerdown', (e) => {
      if (e.target.closest('#lusya-btn')) return;
      if (state && (state.phase === 'beats' || state.phase === 'final')) { advance(); return; }
      if (!state || state.phase !== 'ask' || (e.pointerType === 'mouse' && e.button !== 0)) return;
      id = e.pointerId; x0 = e.clientX; y0 = e.clientY; dx = 0; drag = false; vert = false;
    });
    el.scene.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id || vert || state.phase !== 'ask') return;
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
      const o = state.sc[side];
      el.swipe.textContent = lbl(o) + (o.rose ? ' 🌹' : '');
      el.swipe.className = 'swipe-label ' + side;
      el.swipe.style.opacity = String(Math.min(1, Math.abs(dx) / (TH * 0.8)));
      if (actors.igor && Math.abs(dx) > 30 && o.face && actors.igor.face !== o.face) setFace('igor', o.face);
      previewDots(Math.abs(dx) > 24 ? o.fx : null);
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

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { el.mak.hidden = true; el.facts.hidden = true; el.coll.hidden = true; return; }
    if (!state || !el.intro.hidden || !el.ending.hidden || !el.mak.hidden || !el.coll.hidden || !el.facts.hidden) return;
    if (state.phase === 'ask' && e.key === 'ArrowLeft') choose('left');
    else if (state.phase === 'ask' && e.key === 'ArrowRight') choose('right');
    else if ((state.phase === 'beats' || state.phase === 'final') && [' ', 'Enter', 'ArrowRight'].includes(e.key)) { e.preventDefault(); advance(); }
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
    const text = `«Сердце ангела»: моя концовка — «${e.title}». Роз: ${state.roses.length}, Люся найдена ${n} ${plural(n, 'раз', 'раза', 'раз')}, концовок собрано ${saved.endings.length} из ${D.ENDING_ORDER.length}.`;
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
  }

  $('start-btn').addEventListener('click', () => {
    el.intro.hidden = true; tone('rose');
    document.body.classList.remove('calm-meters');
    if (saved.prologueDone) newSeason(); else startPrologue();
  });
  $('howto-btn').addEventListener('click', () => { el.intro.hidden = true; document.body.classList.remove('calm-meters'); startPrologue(); });
  $('collection-btn').addEventListener('click', openCollection);
  $('end-coll-btn').addEventListener('click', openCollection);
  $('coll-close').addEventListener('click', () => { el.coll.hidden = true; });
  $('again-btn').addEventListener('click', () => { el.ending.hidden = true; document.body.classList.remove('calm-meters'); newSeason(); });
  $('copy-btn').addEventListener('click', copyTitle);

  renderSound();
  goTitle();
  let seen = false;
  try { seen = sessionStorage.getItem('angel-opening') === '1'; sessionStorage.setItem('angel-opening', '1'); } catch { /* no storage */ }
  if (!seen && !/[?&]noop\b/.test(location.search)) { el.intro.classList.add('behind'); playOpening(() => el.intro.classList.remove('behind')); }
  $('op-replay').addEventListener('click', () => playOpening(() => {}));
  state = freshState(buildDeck(), false);
  renderMeters();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  // test hook (harmless in production)
  window.__angel = { get state() { return state; }, ENDINGS: D.ENDINGS, SCENES: ST.SCENES, sceneData, SPINE_IDS: ST.SPINE_IDS, SIDE_IDS: ST.SIDE_IDS, scaled, resolveFinal, advance };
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
