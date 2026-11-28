/* =========================================================
   PULSE+ · main.js — interacciones del sitio
   ========================================================= */
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const P = window.Pulse, I = window.I18N, t = I.t;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast ---------- */
  let toastT;
  window.toast = function (msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2800);
  };

  /* ---------- Nav ---------- */
  const nav = $('#nav');
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), { passive: true });
  $('#burger').addEventListener('click', () => $('#navLinks').classList.toggle('open'));
  $$('#navLinks a').forEach((a) => a.addEventListener('click', () => $('#navLinks').classList.remove('open')));
  const secObs = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (e.isIntersecting) $$('#navLinks a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach((s) => secObs.observe(s));

  /* ---------- Cursor ---------- */
  const cur = $('.cursor');
  if (matchMedia('(pointer:fine)').matches) {
    let x = 0, y = 0, cx = 0, cy = 0;
    addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; });
    (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; cur.style.left = cx + 'px'; cur.style.top = cy + 'px'; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', (e) => cur.classList.toggle('big', !!e.target.closest('a,button,input,select,label')));
  }

  /* ---------- Línea de pulso del hero ---------- */
  const cv = $('#ecg'), ctx = cv.getContext('2d');
  let W, H, pts = [], head = 0, bpm = 128;
  function size() { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); pts = new Array(Math.ceil(W / 4)).fill(0); }
  size(); addEventListener('resize', size);
  const beat = [0, 0, -.06, -.1, -.06, 0, 0, .12, -1, .55, .1, 0, 0, -.12, -.2, -.16, -.08, 0];
  let bi = -1, frame = 0;
  function ecg() {
    frame++;
    if (frame % Math.round(7200 / bpm) === 0) bi = 0;
    let v = 0;
    if (bi >= 0) { v = beat[bi] || 0; bi++; if (bi >= beat.length) bi = -1; }
    pts[head] = v + (Math.random() - .5) * .015; head = (head + 1) % pts.length;
    ctx.clearRect(0, 0, W, H);
    const mid = H * .5, amp = Math.min(H * .2, 140);
    for (let k = 0; k < 2; k++) {
      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) { const px = i * 4, py = mid + pts[(head + i) % pts.length] * amp; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      if (k === 0) { ctx.strokeStyle = 'rgba(223,255,79,.18)'; ctx.lineWidth = 10; ctx.filter = 'blur(6px)'; } else { ctx.strokeStyle = 'rgba(223,255,79,.85)'; ctx.lineWidth = 2; ctx.filter = 'none'; }
      ctx.stroke();
    }
    requestAnimationFrame(ecg);
  }
  if (!reduce) ecg();
  setInterval(() => { bpm = 118 + Math.round(Math.random() * 24); $('#bpm').textContent = bpm; }, 2400);

  /* ---------- Teléfono 3D ---------- */
  const phone = $('#phone'), pw = $('#phoneWrap');
  if (matchMedia('(pointer:fine)').matches && innerWidth > 900) {
    pw.addEventListener('mousemove', (e) => {
      const r = pw.getBoundingClientRect();
      phone.style.transform = 'rotateY(' + (((e.clientX - r.left) / r.width - .5) * 24) + 'deg) rotateX(' + (((e.clientY - r.top) / r.height - .5) * -16) + 'deg)';
    });
    pw.addEventListener('mouseleave', () => phone.style.transform = '');
  }

  /* ---------- Aparición al hacer scroll ---------- */
  $$('.h2,.lead,.kicker,.pcard,.feat li,.app-photo,.ai-tabs,.builder-grid,.level-card,.kpi,.chart-card,.persona-card,.step,.toggle,.merge-stage,.sale-banner,.team-grid div').forEach((el) => el.classList.add('reveal'));
  const rObs = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rObs.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 60 + 'ms'; rObs.observe(el); });

  /* ---------- Unir apps ---------- */
  let merged = false;
  function mergeLabels() {
    $('#mergeLabel').textContent = merged ? t('prob.label1') : t('prob.label0');
    $('#mergeBtn').textContent = merged ? t('prob.btn1') : t('prob.btn');
  }
  $('#mergeBtn').addEventListener('click', () => { merged = !merged; $('#mergeStage').classList.toggle('merged', merged); mergeLabels(); });

  /* ---------- Tabs IA ---------- */
  $$('.ai-tab').forEach((tb) => tb.addEventListener('click', () => {
    $$('.ai-tab').forEach((x) => x.classList.toggle('active', x === tb));
    $$('.ai-panel').forEach((p) => p.classList.toggle('active', p.id === 'panel-' + tb.dataset.tab));
  }));

  /* ---------- Demo IA generativa ---------- */
  function runGen(text) {
    const out = $('#genOut'), s = P.parseSlots(text), assumed = [];
    if (!s.minutes) { s.minutes = 20; assumed.push('20 min'); }
    if (!s.goal) { s.goal = 'correr'; assumed.push(P.goalTxt('correr')); }
    if (!s.level) { s.level = 'principiante'; assumed.push(P.levelTxt('principiante')); }
    const lines = [t('gen.understood') + ': ' + s.minutes + ' min · ' + P.goalTxt(s.goal) + ' · ' + P.levelTxt(s.level) + (assumed.length ? '  (' + t('gen.assumed') + ': ' + assumed.join(', ') + ')' : ''), t('gen.adjust'), t('gen.ready')];
    out.innerHTML = '<div class="typing-out" id="tout"></div>';
    const tout = $('#tout'); let li = 0, ci = 0;
    (function type() {
      if (li >= lines.length) { out.insertAdjacentHTML('beforeend', '<div style="margin-top:14px">' + P.routineHTML(P.generateRoutine(s)) + '</div>'); return; }
      if (ci === 0 && li > 0) tout.insertAdjacentHTML('beforeend', '<br>');
      tout.insertAdjacentText('beforeend', lines[li][ci]); ci++;
      if (ci >= lines[li].length) { li++; ci = 0; setTimeout(type, 220); } else setTimeout(type, 12);
    })();
  }
  $('#genBtn').addEventListener('click', () => runGen($('#genInput').value));
  $('#genInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') runGen(e.target.value); });
  $$('[data-gen-key]').forEach((b) => b.addEventListener('click', () => { const v = t(b.dataset.genKey); $('#genInput').value = v; runGen(v); }));

  /* ---------- Demo machine learning ---------- */
  const FAV_PRODUCT = { correr: 'run-flow', fuerza: 'court-pulse', core: 'mat', movilidad: 'mat' };
  function runML() {
    const d = +$('#mlDays').value, s = +$('#mlSessions').value, fav = $('#mlFav').value, g = P.goalTxt(fav).toLowerCase();
    $('#dOut').textContent = d; $('#sOut').textContent = s;
    const box = $('#recoBox');
    if (!P.state.consents.reco) {
      $('#gaugeFill').style.width = '0%'; $('#riskTxt').textContent = t('ml.off');
      box.innerHTML = '<small>' + t('ml.offT') + '</small><b>' + t('ml.offB') + '</b><p>' + t('ml.offP') + '</p>';
      $('#mlConsent').textContent = ''; return;
    }
    const risk = 1 / (1 + Math.exp(-(d * 0.5 - s * 0.22 - 0.4)));
    $('#gaugeFill').style.width = Math.round(Math.max(.06, risk) * 100) + '%';
    const lvl = risk < .33 ? 'low' : risk < .66 ? 'mid' : 'high';
    $('#riskTxt').textContent = t('ml.' + lvl) + ' · ' + Math.round(risk * 100) + '%';
    const mins = lvl === 'low' ? 30 : lvl === 'mid' ? 15 : 10;
    const title = t('ml.' + lvl + 'T', { g }), why = t('ml.' + lvl + 'W', { d }), prompt = t('ml.p.' + lvl, { g });
    let html = '<small>' + t('ml.reco') + '</small><b>' + title + '</b><p>' + why + '</p>';
    if (P.state.consents.msg && lvl !== 'low') html += '<div class="msg">' + t('ml.msg', { m: mins, g }) + '</div>';
    const prod = window.Shop && Shop.byId(FAV_PRODUCT[fav]);
    if (prod) html += '<div class="ml-prod" data-qv="' + prod.id + '"><img src="' + prod.img + '" alt=""><div><small>' + t('ml.prod') + '</small><b>' + prod.name + '</b><span>' + Shop.money(prod.price) + (prod.old ? ' <s>' + Shop.money(prod.old) + '</s>' : '') + '</span></div></div>';
    html += '<button class="btn btn-volt btn-sm" style="margin-top:14px" data-open-chat data-prompt="' + P.esc(prompt) + '">' + t('ml.open') + '</button>';
    box.innerHTML = html;
    $('#mlConsent').textContent = P.state.consents.msg ? t('ml.sent') : t('ml.nomsg');
  }
  ['#mlDays', '#mlSessions', '#mlFav'].forEach((id) => $(id).addEventListener('input', runML));

  /* ---------- Demo deep learning (postura) ---------- */
  const A = { x: 165, y: 285 }, LN = { shin: 70, thigh: 75, torso: 85 };
  const rad = (d) => d * Math.PI / 180;
  const step = (p, len, deg) => ({ x: p.x + len * Math.sin(rad(deg)), y: p.y - len * Math.cos(rad(deg)) });
  const setL = (id, a, b) => { const l = document.getElementById(id); l.setAttribute('x1', a.x); l.setAttribute('y1', a.y); l.setAttribute('x2', b.x); l.setAttribute('y2', b.y); };
  const setC = (id, p) => { const c = document.getElementById(id); c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); };
  const depths = [0.55, 0.95, 0.92, 0.6, 1.0, 0.9];
  let rep = 0, tPose = 0, repsDone = 0, lastBottom = false;
  function pose(dd) {
    const knee = step(A, LN.shin, 35 * dd), hip = step(knee, LN.thigh, -75 * dd), sh = step(hip, LN.torso, 42 * dd);
    const head = step(sh, 22, 42 * dd), hand = step(sh, 58, 180 - 92 * dd);
    setL('bShin', A, knee); setL('bThigh', knee, hip); setL('bTorso', hip, sh); setL('bArm', sh, hand); setL('bFoot', A, { x: A.x + 28, y: A.y });
    setC('jAnkle', A); setC('jKnee', knee); setC('jHip', hip); setC('jShoulder', sh); setC('jHead', head); setC('jHand', hand);
    const v1 = { x: hip.x - knee.x, y: hip.y - knee.y }, v2 = { x: A.x - knee.x, y: A.y - knee.y };
    const ang = Math.round(Math.acos((v1.x * v2.x + v1.y * v2.y) / (Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y))) * 180 / Math.PI);
    const a1 = Math.atan2(v1.y, v1.x), a2 = Math.atan2(v2.y, v2.x), r = 22;
    document.getElementById('kneeArc').setAttribute('d', 'M' + (knee.x + r * Math.cos(a2)) + ' ' + (knee.y + r * Math.sin(a2)) + ' A' + r + ' ' + r + ' 0 0 ' + (a1 > a2 ? 1 : 0) + ' ' + (knee.x + r * Math.cos(a1)) + ' ' + (knee.y + r * Math.sin(a1)));
    const tt = $('#angleTxt'); tt.setAttribute('x', knee.x + 18); tt.setAttribute('y', knee.y + 30); tt.textContent = ang + '°';
    return ang;
  }
  function poseLoop() {
    const stage = $('#poseStage'), fb = $('#feedback');
    if (!P.state.consents.cam) { stage.classList.add('off'); fb.textContent = t('dl.camOff'); fb.className = 'feedback'; setTimeout(() => requestAnimationFrame(poseLoop), 400); return; }
    stage.classList.remove('off');
    tPose += 0.018;
    const maxD = depths[rep % depths.length], ph = (1 - Math.cos(tPose * Math.PI)) / 2;
    const ang = pose(ph * maxD);
    $('#hudKnee').textContent = ang + '°'; $('#hudDepth').textContent = Math.round(ph * maxD * 100) + '%';
    if (ph > 0.97 && !lastBottom) {
      lastBottom = true;
      if (ang > 100) { fb.textContent = t('dl.low'); fb.className = 'feedback warn'; } else { fb.textContent = t('dl.good'); fb.className = 'feedback good'; }
    }
    if (ph < 0.05 && lastBottom) {
      lastBottom = false; repsDone++; rep++; $('#hudReps').textContent = repsDone;
      if (fb.classList.contains('good')) fb.textContent = t('dl.chest');
    }
    if (tPose >= 2) tPose = 0;
    requestAnimationFrame(poseLoop);
  }
  pose(0); poseLoop();

  /* ---------- Constructor de rutina ---------- */
  const sel = { time: '20', goal: 'correr', level: 'principiante' };
  $$('.opts').forEach((g) => g.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', g).forEach((x) => x.classList.toggle('on', x === b)); sel[g.dataset.key] = b.dataset.v;
  }));
  $('#buildBtn').addEventListener('click', () => { $('#buildOut').innerHTML = P.routineHTML(P.generateRoutine({ minutes: sel.time, goal: sel.goal, level: sel.level })); });

  /* ---------- Retos ---------- */
  const U = (id) => 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=700&q=70';
  function renderRetos() {
    const st = P.state, en = I.lang === 'en' ? 1 : 0;
    $('#retosGrid').innerHTML = P.CHALLENGES.map((c) => {
      const s = st.challenges[c.id], pct = s ? Math.round(s.progress / c.goal * 100) : 0;
      const cls = s ? (s.done ? 'reto done' : 'reto joined') : 'reto';
      const btn = !s ? '<button class="btn btn-volt" data-join="' + c.id + '">' + t('r.join') + '</button>'
        : s.done ? '<button class="btn btn-ghost" disabled style="border-color:#0A0A0A;color:#0A0A0A">' + t('r.done') + '</button>'
        : '<button class="btn btn-ghost" data-train="' + c.id + '">' + t('r.train') + '</button>';
      return '<div class="' + cls + '"><div class="reto-img"><img src="' + c.img + '" data-remote="' + U(c.remote) + '" alt="" loading="lazy" onerror="imgFallback(this)"><span class="emo">' + c.emo + '</span></div>' +
        '<h4>' + c.name[en] + '</h4><p>' + c.desc[en] + '</p>' +
        '<div class="meta"><span>' + (s ? s.progress : 0) + ' / ' + c.goal + ' ' + c.unit[en] + '</span><b>+' + c.reward + ' pts</b></div>' +
        '<div class="bar"><i style="--p:' + pct + '%"></i></div>' + btn + '</div>';
    }).join('');
  }
  $('#retosGrid').addEventListener('click', (e) => {
    const j = e.target.closest('[data-join]'), tr = e.target.closest('[data-train]');
    if (j) { P.joinChallenge(j.dataset.join); toast(t('r.joined')); }
    if (tr) {
      const id = tr.dataset.train;
      P.startWorkout(P.generateRoutine(id === 'express' ? { minutes: 10, goal: 'quemar', level: 'principiante' } : { minutes: id === 'min60' ? 30 : 15, goal: 'fuerza', level: 'principiante' }));
    }
  });

  /* ---------- Estado → interfaz ---------- */
  let lastPts = null;
  function renderState(st) {
    const ti = P.tierInfo(st.points);
    $('#navPoints').textContent = st.points;
    $('#phonePoints').textContent = st.points + ' pts';
    $('#phoneStreak').textContent = st.streak;
    $('#phoneRing').style.strokeDashoffset = 314 * (1 - Math.min(1, st.streak / 7 || 0.04));
    $('#levelName').textContent = ti.cur.name;
    $('#levelNext').textContent = ti.next ? t('lvl.next', { p: st.points, n: ti.next.min, t: ti.next.name }) : t('lvl.max', { p: st.points });
    $('#levelFill').style.width = Math.max(2, ti.overall * 100) + '%';
    if (lastPts !== null && st.points > lastPts) { const pp = $('.points-pill'); pp.classList.remove('bump'); void pp.offsetWidth; pp.classList.add('bump'); }
    lastPts = st.points;
    ['reco', 'msg', 'cam', 'data'].forEach((k) => { const el = $('#t' + k[0].toUpperCase() + k.slice(1)); if (el) el.checked = st.consents[k]; });
    renderRetos(); runML();
  }
  P.onChange(renderState);
  window.addEventListener('pulse:lang', () => { renderState(P.state); mergeLabels(); $('#plPlay').textContent = t('pl.pause'); });
  window.addEventListener('pulse:workout', (e) => {
    const f = e.detail.finished;
    toast(f.length ? t('t.chDone', { c: f.map((c) => P.cName(c)).join(', ') }) : t('t.pts', { p: e.detail.routine.points }));
  });

  /* ---------- Contadores y embudo ---------- */
  const cObs = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (!e.isIntersecting) return;
    cObs.unobserve(e.target);
    if (e.target.id === 'funnel') { e.target.classList.add('in'); return; }
    const b = e.target, to = +b.dataset.count, dec = +(b.dataset.dec || 0), pre = b.dataset.prefix || '', suf = b.dataset.suffix || '';
    const t0 = performance.now();
    (function tick(now) { const p = Math.min(1, (now - t0) / 1600), v = to * (1 - Math.pow(1 - p, 4)); b.textContent = pre + v.toFixed(dec) + suf; if (p < 1) requestAnimationFrame(tick); })(t0);
  }), { threshold: .4 });
  $$('[data-count]').forEach((b) => cObs.observe(b));
  cObs.observe($('#funnel'));

  /* ---------- Privacidad ---------- */
  const map = { tReco: 'reco', tMsg: 'msg', tCam: 'cam', tData: 'data' };
  Object.keys(map).forEach((id) => $('#' + id).addEventListener('change', (e) => {
    P.state.consents[map[id]] = e.target.checked; P.save();
    toast((e.target.checked ? t('t.on') : t('t.off')) + e.target.closest('label').querySelector('b').textContent);
  }));

  /* ---------- Registro ---------- */
  $('#joinForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#joinEmail').value.trim(), msg = $('#joinMsg');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { msg.textContent = t('join.bad'); return; }
    if (!P.state.email) P.state.points += 50;
    P.state.email = v; P.save();
    msg.textContent = t('join.ok'); $('#joinEmail').value = '';
  });
  $('#resetBtn').addEventListener('click', () => { P.reset(); toast(t('t.reset')); });

  /* ---------- Reproductor ---------- */
  $('#playerClose').addEventListener('click', P.closePlayer);
  $('#plDoneBtn').addEventListener('click', P.closePlayer);
  $('#plSkip').addEventListener('click', P.next);
  $('#plPrev').addEventListener('click', P.prev);
  $('#plPlay').addEventListener('click', P.togglePause);
  addEventListener('keydown', (e) => {
    if (!$('#player').classList.contains('open')) return;
    if (e.key === 'Escape') P.closePlayer();
    if (e.key === ' ' && !$('#player').classList.contains('finished')) { e.preventDefault(); P.togglePause(); }
  });
})();
