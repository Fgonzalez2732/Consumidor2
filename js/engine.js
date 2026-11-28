/* =========================================================
   PULSE+ · engine.js
   Estado, generador de rutinas, entendimiento de texto,
   reproductor de entrenamiento y retos. Bilingüe ES/EN.
   ========================================================= */
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const { t, tx } = window.I18N;
  const L = () => window.I18N.lang;
  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[¿?¡!.,;:]/g, ' ').replace(/\s+/g, ' ').trim();
  const fmt = (s) => { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const todayKey = (d = new Date()) => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------- Estado ---------------- */
  const KEY = 'pulseplus_state_v2';
  const defaults = () => ({
    points: 0, streak: 0, lastDay: null, workouts: 0, minutes: 0, history: [],
    challenges: {}, consents: { reco: true, msg: true, cam: true, data: true }, email: null,
    cart: [], favs: [], orders: 0
  });
  let state = defaults();
  try { const raw = localStorage.getItem(KEY); if (raw) state = Object.assign(defaults(), JSON.parse(raw)); } catch (e) {}
  const listeners = [];
  function save() {
    try { state.consents.data ? localStorage.setItem(KEY, JSON.stringify(state)) : localStorage.removeItem(KEY); } catch (e) {}
    listeners.forEach((fn) => fn(state));
  }
  function onChange(fn) { listeners.push(fn); fn(state); }
  function reset() { const c = state.consents; state = defaults(); state.consents = c; save(); }

  /* ---------------- Niveles ---------------- */
  const TIERS = [{ k: 'tier.0', min: 0 }, { k: 'tier.1', min: 300 }, { k: 'tier.2', min: 800 }, { k: 'tier.3', min: 1500 }];
  function tierInfo(points) {
    let i = 0; TIERS.forEach((x, k) => { if (points >= x.min) i = k; });
    const cur = TIERS[i], next = TIERS[i + 1];
    return { cur: { name: t(cur.k), min: cur.min }, next: next ? { name: t(next.k), min: next.min } : null, overall: Math.min(1, points / 1500) };
  }

  /* ---------------- Retos ---------------- */
  const IMG = (id) => 'assets/img/fotos/' + id + '.jpg';
  const CHALLENGES = [
    { id: 'first', img: IMG('retos'), remote: '1740226174906-7ada0fda7d96', emo: '🚀', name: ['Primer paso', 'First step'], desc: ['Completa tu primer entrenamiento en Pulse+.', 'Complete your first workout on Pulse+.'], goal: 1, unit: ['entreno', 'workout'], reward: 100, metric: 'workouts' },
    { id: 'express', img: IMG('app'), remote: '1532384748853-8f54a8f476e2', emo: '⚡', name: ['Reto express', 'Express challenge'], desc: ['Termina una rutina de 10 minutos o menos. Ideal si vas con prisa.', 'Finish a workout of 10 minutes or less. Perfect when you’re in a rush.'], goal: 1, unit: ['rutina corta', 'short workout'], reward: 120, metric: 'short' },
    { id: 'tres', img: IMG('hero'), remote: '1744060204728-f68e434a3edf', emo: '🔥', name: ['Semana on fire', 'Week on fire'], desc: ['Entrena 3 veces. Constancia > intensidad.', 'Train 3 times. Consistency > intensity.'], goal: 3, unit: ['entrenos', 'workouts'], reward: 250, metric: 'workouts' },
    { id: 'min60', img: IMG('banner'), remote: '1590333748338-d629e4564ad9', emo: '⏱️', name: ['60 minutos', '60 minutes'], desc: ['Acumula una hora de entrenamiento con el coach.', 'Log one hour of training with the coach.'], goal: 60, unit: ['min', 'min'], reward: 200, metric: 'minutes' }
  ];
  const cName = (c) => c.name[L() === 'en' ? 1 : 0];
  function joinChallenge(id) { if (!state.challenges[id]) state.challenges[id] = { progress: 0, done: false }; save(); }
  function progressChallenges(minutes) {
    const finished = [];
    CHALLENGES.forEach((c) => {
      const s = state.challenges[c.id];
      if (!s || s.done) return;
      if (c.metric === 'workouts') s.progress += 1;
      if (c.metric === 'minutes') s.progress += minutes;
      if (c.metric === 'short' && minutes <= 10) s.progress += 1;
      if (s.progress >= c.goal) { s.progress = c.goal; s.done = true; state.points += c.reward; finished.push(c); }
    });
    return finished;
  }

  /* ---------------- Biblioteca de ejercicios (es / en) ---------------- */
  const E = (n, cue, en, cueEn) => ({ n, cue, en, cueEn });
  const LIB = {
    warm: {
      correr: [E('Caminata rápida', 'Brazos activos, respira por la nariz', 'Brisk walk', 'Active arms, breathe through your nose'), E('Skipping suave', 'Rodillas a la cadera, apoyos ligeros', 'Easy skipping', 'Knees to hip height, light steps'), E('Movilidad de tobillo y cadera', 'Círculos controlados', 'Ankle & hip mobility', 'Controlled circles')],
      general: [E('Jumping jacks', 'Ritmo constante, aterriza suave', 'Jumping jacks', 'Steady pace, land softly'), E('Círculos de brazos', 'Grandes y controlados', 'Arm circles', 'Big and controlled'), E('Sentadilla al aire lenta', 'Activa glúteos y rodillas', 'Slow air squat', 'Wake up glutes and knees')],
      movilidad: [E('Respiración diafragmática', 'Inhala 4, exhala 6', 'Belly breathing', 'Inhale 4, exhale 6'), E('Gato-vaca', 'Mueve vértebra por vértebra', 'Cat-cow', 'Move one vertebra at a time')]
    },
    main: {
      fuerza: {
        principiante: [E('Sentadilla', 'Cadera atrás, pecho arriba', 'Squat', 'Hips back, chest up'), E('Lagartija en rodillas', 'Cuerpo en línea recta', 'Knee push-up', 'Body in a straight line'), E('Zancada alterna', 'Rodilla delantera sobre el tobillo', 'Alternating lunge', 'Front knee over ankle'), E('Remo con mochila', 'Aprieta escápulas', 'Backpack row', 'Squeeze shoulder blades'), E('Puente de glúteo', 'Sube y aprieta 1 segundo', 'Glute bridge', 'Lift and squeeze 1 second')],
        intermedio: [E('Sentadilla con pausa', '2 segundos abajo', 'Pause squat', '2 seconds at the bottom'), E('Lagartijas', 'Codos a 45°', 'Push-ups', 'Elbows at 45°'), E('Zancada búlgara', 'Pie trasero en silla', 'Bulgarian split squat', 'Back foot on a chair'), E('Fondos en silla', 'Hombros lejos de las orejas', 'Chair dips', 'Shoulders away from ears'), E('Peso muerto a una pierna', 'Espalda neutra', 'Single-leg deadlift', 'Neutral back')],
        avanzado: [E('Sentadilla con salto', 'Aterriza suave y amortigua', 'Jump squat', 'Land softly and absorb'), E('Lagartija diamante', 'Manos juntas bajo el pecho', 'Diamond push-up', 'Hands together under chest'), E('Zancada con salto', 'Alterna en el aire', 'Jump lunge', 'Switch in the air'), E('Pike push-up', 'Cadera alta, cabeza entre brazos', 'Pike push-up', 'Hips high, head between arms'), E('Sentadilla pistol asistida', 'Control total al bajar', 'Assisted pistol squat', 'Full control on the way down')]
      },
      quemar: {
        principiante: [E('Jumping jacks', 'Ritmo constante', 'Jumping jacks', 'Steady pace'), E('Rodillas al pecho', 'Marcha rápida en el lugar', 'Knee drives', 'Fast march in place'), E('Sentadilla', 'Cadera atrás', 'Squat', 'Hips back'), E('Escaladores lentos', 'Cadera estable', 'Slow mountain climbers', 'Stable hips'), E('Boxeo al aire', 'Gira el torso', 'Shadow boxing', 'Rotate your torso')],
        intermedio: [E('Burpee sin salto', 'Controla la bajada', 'No-jump burpee', 'Control the descent'), E('Escaladores', 'Rodillas rápidas al pecho', 'Mountain climbers', 'Fast knees to chest'), E('Sentadilla con salto', 'Aterriza suave', 'Jump squat', 'Land softly'), E('Skater jumps', 'Salta lateral y equilibra', 'Skater jumps', 'Jump sideways and balance'), E('High knees', 'Máxima velocidad', 'High knees', 'Max speed')],
        avanzado: [E('Burpees', 'Pecho al piso, salto arriba', 'Burpees', 'Chest to floor, jump up'), E('Escaladores cruzados', 'Rodilla al codo contrario', 'Cross-body climbers', 'Knee to opposite elbow'), E('Tuck jumps', 'Rodillas al pecho en el aire', 'Tuck jumps', 'Knees to chest in the air'), E('Sprint en el lugar', 'Todo lo que tengas', 'Sprint in place', 'Everything you’ve got'), E('Lagartija + salto', 'Explosivo', 'Push-up + jump', 'Explosive')]
      },
      core: {
        principiante: [E('Plancha en rodillas', 'Abdomen firme', 'Knee plank', 'Brace your core'), E('Dead bug', 'Espalda baja pegada al piso', 'Dead bug', 'Lower back on the floor'), E('Crunch', 'Barbilla lejos del pecho', 'Crunch', 'Chin away from chest'), E('Plancha lateral en rodillas', 'Cadera arriba', 'Knee side plank', 'Hips up')],
        intermedio: [E('Plancha', 'Glúteos y abdomen activos', 'Plank', 'Glutes and core on'), E('Bicicleta', 'Lento y controlado', 'Bicycle crunch', 'Slow and controlled'), E('Elevación de piernas', 'No arquees la espalda', 'Leg raises', 'Don’t arch your back'), E('Plancha lateral', 'Línea recta de cabeza a pies', 'Side plank', 'Straight line head to toe')],
        avanzado: [E('Plancha con toque de hombro', 'Cadera quieta', 'Shoulder-tap plank', 'Keep hips still'), E('V-ups', 'Toca los pies arriba', 'V-ups', 'Touch your feet at the top'), E('Hollow hold', 'Espalda baja al piso', 'Hollow hold', 'Lower back to the floor'), E('Plancha lateral con elevación', 'Pierna arriba', 'Side plank leg lift', 'Leg up')]
      },
      movilidad: {
        principiante: [E('Estiramiento de isquios', 'Sin rebotes', 'Hamstring stretch', 'No bouncing'), E('Apertura de cadera 90/90', 'Pecho alto', '90/90 hip opener', 'Chest tall'), E('Rotación torácica', 'Sigue la mano con la mirada', 'Thoracic rotation', 'Follow your hand with your eyes'), E('Postura del niño', 'Respira profundo', 'Child’s pose', 'Breathe deeply')],
        intermedio: [E('Saludo al sol', 'Fluye con la respiración', 'Sun salutation', 'Flow with your breath'), E('Paloma', 'Relaja la cadera', 'Pigeon pose', 'Relax your hips'), E('Lagartija con rotación', 'Abre el pecho', 'Lizard with rotation', 'Open your chest'), E('Puente de hombros', 'Empuja con talones', 'Shoulder bridge', 'Drive through your heels')],
        avanzado: [E('Flujo de cadera', 'Transiciones lentas', 'Hip flow', 'Slow transitions'), E('Sentadilla profunda con rotación', 'Talones al piso', 'Deep squat rotation', 'Heels down'), E('Puente completo asistido', 'Solo si no hay dolor', 'Assisted full bridge', 'Only if pain-free'), E('Cossack squat', 'Lateral y profundo', 'Cossack squat', 'Lateral and deep')]
      }
    },
    cool: [E('Caminata y respiración', 'Baja pulsaciones poco a poco', 'Walk & breathe', 'Bring your heart rate down'), E('Estiramiento de cuádriceps', '20 segundos por pierna', 'Quad stretch', '20 seconds per leg'), E('Estiramiento de espalda', 'Suelta la tensión', 'Back stretch', 'Release the tension')]
  };
  const exN = (e) => (L() === 'en' ? e.en : e.n);
  const exC = (e) => (L() === 'en' ? e.cueEn : e.cue);
  const GOALS = ['correr', 'fuerza', 'quemar', 'core', 'movilidad'];
  const LEVELS = ['principiante', 'intermedio', 'avanzado'];
  const goalTxt = (g) => t('goal.' + g);
  const levelTxt = (l) => t('lv.' + l);
  const LEVEL_PARAMS = { principiante: { work: 30, rest: 30, fast: 60, easy: 90 }, intermedio: { work: 40, rest: 20, fast: 90, easy: 60 }, avanzado: { work: 45, rest: 15, fast: 120, easy: 60 } };

  function generateRoutine(opts) {
    const minutes = Math.min(90, Math.max(5, Math.round(+opts.minutes || 20)));
    const goal = GOALS.includes(opts.goal) ? opts.goal : 'correr';
    const level = LEVELS.includes(opts.level) ? opts.level : 'principiante';
    const P = LEVEL_PARAMS[level];
    const total = minutes * 60;
    const warmT = Math.max(60, Math.round(total * 0.15 / 30) * 30);
    const coolT = Math.max(60, Math.round(total * 0.12 / 30) * 30);
    const mainT = total - warmT - coolT;
    const steps = [], display = [];

    const warmList = goal === 'correr' ? LIB.warm.correr : goal === 'movilidad' ? LIB.warm.movilidad : LIB.warm.general;
    const wEach = Math.round(warmT / warmList.length);
    warmList.forEach((e) => { steps.push({ phase: t('ph.warm'), name: exN(e), cue: exC(e), secs: wEach }); display.push({ ph: t('ph.warmS'), name: exN(e), d: fmt(wEach) }); });

    if (goal === 'correr') {
      const block = P.fast + P.easy;
      const reps = Math.max(1, Math.floor(mainT / block));
      const rest = mainT - reps * block;
      const fastN = tx('Ritmo rápido', 'Fast pace'), easyN = tx('Trote suave', 'Easy jog');
      for (let i = 0; i < reps; i++) {
        const ph = t('ph.int') + ' ' + (i + 1) + '/' + reps;
        steps.push({ phase: ph, name: fastN, cue: tx('Ritmo en el que no podrías platicar', 'A pace where you couldn’t chat'), secs: P.fast });
        steps.push({ phase: ph, name: easyN, cue: tx('Recupera, respira, relaja hombros', 'Recover, breathe, relax shoulders'), secs: P.easy });
      }
      if (rest >= 20) steps.push({ phase: t('ph.final'), name: tx('Trote continuo', 'Steady jog'), cue: tx('Mantén un ritmo cómodo', 'Keep a comfortable pace'), secs: rest });
      display.push({ ph: t('ph.main'), main: true, name: reps + ' × (' + fmt(P.fast) + ' ' + t('rt.fast') + ' + ' + fmt(P.easy) + ' ' + t('rt.easy') + ')', d: fmt(reps * block) });
      if (rest >= 20) display.push({ ph: t('ph.main'), main: true, name: tx('Trote continuo', 'Steady jog'), d: fmt(rest) });
    } else {
      const list = LIB.main[goal][level];
      const work = goal === 'movilidad' ? 45 : P.work;
      const rst = goal === 'movilidad' ? 15 : P.rest;
      const roundT = list.length * (work + rst);
      const rounds = Math.max(1, Math.floor(mainT / roundT));
      for (let r = 1; r <= rounds; r++) {
        list.forEach((e, i) => {
          const ph = t('ph.round') + ' ' + r + '/' + rounds;
          steps.push({ phase: ph, name: exN(e), cue: exC(e), secs: work });
          if (!(r === rounds && i === list.length - 1)) steps.push({ phase: ph, name: t('rt.rest'), cue: t('rt.nextEx') + exN(list[i + 1] || list[0]), secs: rst, rest: true });
        });
      }
      const left = mainT - rounds * roundT + rst;
      if (left >= 30) steps.push({ phase: t('ph.final'), name: goal === 'movilidad' ? tx('Respiración profunda', 'Deep breathing') : tx('Plancha final', 'Finisher plank'), cue: tx('Último esfuerzo', 'Last push'), secs: left });
      list.forEach((e) => display.push({ ph: t('ph.circuit'), main: true, name: exN(e), d: work + 's' }));
      display.push({ ph: t('ph.circuit'), main: true, name: t('rt.rounds', { r: rounds, s: rst }), d: fmt(rounds * roundT - rst) });
    }

    const cEach = Math.round(coolT / LIB.cool.length);
    LIB.cool.forEach((e) => { steps.push({ phase: t('ph.cool'), name: exN(e), cue: exC(e), secs: cEach }); display.push({ ph: t('ph.coolS'), name: exN(e), d: fmt(cEach) }); });

    const realMin = Math.round(steps.reduce((a, s) => a + s.secs, 0) / 60);
    return { id: Date.now() + Math.floor(Math.random() * 1000), goal, level, minutes: realMin,
      title: goalTxt(goal) + ' · ' + realMin + ' min', subtitle: t('rt.sub', { l: levelTxt(level) }), steps, display, points: realMin * 10 };
  }

  /* ---------------- Entendimiento de texto (es + en) ---------------- */
  const GOAL_WORDS = {
    correr: ['correr', 'corro', 'carrera', 'run', 'running', 'runner', 'trotar', 'trote', 'jog', 'jogging', 'cardio', '5k', '10k', 'maraton', 'marathon', 'resistencia', 'endurance', 'intervalos', 'intervals', 'sprint'],
    fuerza: ['fuerza', 'musculo', 'musculos', 'pesas', 'gym', 'gimnasio', 'piernas', 'brazos', 'pecho', 'tonificar', 'masa', 'fuerte', 'gluteo', 'gluteos', 'sentadilla', 'strength', 'muscle', 'muscles', 'weights', 'legs', 'arms', 'strong', 'tone', 'glutes', 'lift', 'lifting'],
    quemar: ['quemar', 'bajar de peso', 'adelgazar', 'grasa', 'calorias', 'hiit', 'sudar', 'perder peso', 'bajar peso', 'definir', 'burn', 'calories', 'fat', 'lose weight', 'weight loss', 'sweat', 'shred'],
    core: ['core', 'abdomen', 'abdominal', 'abdominales', 'abs', 'six pack', 'panza', 'plancha', 'cintura', 'belly', 'plank', 'waist'],
    movilidad: ['movilidad', 'flexibilidad', 'estirar', 'estiramiento', 'estiramientos', 'yoga', 'relajar', 'elasticidad', 'recuperacion', 'recuperar', 'mobility', 'flexibility', 'stretch', 'stretching', 'relax', 'recovery', 'recover']
  };
  const LEVEL_WORDS = {
    principiante: ['principiante', 'empiezo', 'empezando', 'nuevo', 'nueva', 'novato', 'novata', 'basico', 'facil', 'sedentario', 'beginner', 'begginer', 'new', 'easy', 'novice', 'basic', 'starting'],
    intermedio: ['intermedio', 'intermedia', 'medio', 'regular', 'moderado', 'intermediate', 'medium', 'moderate'],
    avanzado: ['avanzado', 'avanzada', 'pro', 'experto', 'experta', 'dificil', 'intenso', 'intensa', 'duro', 'atleta', 'advanced', 'expert', 'hard', 'intense', 'athlete', 'harder']
  };
  const hasAny = (s, words) => words.some((w) => new RegExp('(^|\\s)' + w + '(\\s|$)').test(s));
  function parseSlots(text) {
    const s = norm(text), out = {};
    const m = s.match(/(\d{1,3})\s*(m|min|mins|minuto|minutos|minute|minutes)\b/) || s.match(/\b(\d{1,3})\b(?!\s*(k|km|dias|dia|days|day|veces|times|anos|years|kg|lb|pts|puntos|points|%))/);
    if (m) { const v = +m[1]; if (v >= 5 && v <= 90) out.minutes = v; }
    if (/media hora|half an hour|half hour/.test(s)) out.minutes = 30;
    if (/una hora|1 hora|an hour|one hour|1 hour/.test(s)) out.minutes = 60;
    if (/cuarto de hora|quarter hour/.test(s)) out.minutes = 15;
    if (/poco tiempo|no tengo tiempo|rapido|rapida|express|quick|no time|short on time/.test(s) && !out.minutes) out.minutes = 10;
    for (const g in GOAL_WORDS) if (hasAny(s, GOAL_WORDS[g])) { out.goal = g; break; }
    for (const l in LEVEL_WORDS) if (hasAny(s, LEVEL_WORDS[l])) { out.level = l; break; }
    return out;
  }

  /* ---------------- Reproductor ---------------- */
  let P = null, audioCtx = null;
  function beep(freq = 880, dur = 0.12) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = freq; g.gain.setValueAtTime(0.15, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + dur);
    } catch (e) {}
  }
  function say(text) {
    try {
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text); u.lang = L() === 'en' ? 'en-US' : 'es-MX'; u.rate = 1.05;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function startWorkout(routine) {
    const el = $('#player');
    if (P) clearInterval(P.timer);
    P = { r: routine, i: 0, left: routine.steps[0].secs, paused: false, timer: null };
    el.classList.remove('finished'); el.classList.add('open'); el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    renderStep(true);
    P.timer = setInterval(tick, 1000);
    $('#plPlay').textContent = t('pl.pause');
  }
  function renderStep(announce) {
    const s = P.r.steps[P.i];
    $('#plPhase').textContent = s.phase.toUpperCase();
    $('#plName').textContent = s.name;
    $('#plName').style.color = s.rest ? 'var(--muted)' : '';
    $('#plCue').textContent = s.cue || '';
    const nx = P.r.steps[P.i + 1];
    $('#plNext').textContent = nx ? t('pl.next') + nx.name.toUpperCase() : t('pl.last');
    $('#plProg').style.width = (P.i / P.r.steps.length * 100) + '%';
    updateTime();
    if (announce) { say(s.name); beep(660, 0.18); }
  }
  function updateTime() {
    const s = P.r.steps[P.i];
    $('#plTime').textContent = fmt(P.left);
    $('#plRing').style.strokeDashoffset = 553 * (1 - P.left / s.secs);
  }
  function tick() {
    if (!P || P.paused) return;
    P.left -= 1;
    if (P.left <= 3 && P.left > 0) beep(880, 0.08);
    if (P.left <= 0) return next();
    updateTime();
  }
  function next() { if (!P) return; if (P.i >= P.r.steps.length - 1) return finish(); P.i += 1; P.left = P.r.steps[P.i].secs; renderStep(true); }
  function prev() { if (!P) return; if (P.i > 0) P.i -= 1; P.left = P.r.steps[P.i].secs; renderStep(true); }
  function togglePause() { if (!P) return; P.paused = !P.paused; $('#plPlay').textContent = P.paused ? t('pl.resume') : t('pl.pause'); }
  function closePlayer() {
    if (P) clearInterval(P.timer);
    try { speechSynthesis.cancel(); } catch (e) {}
    $('#player').classList.remove('open', 'finished'); $('#player').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; P = null;
  }
  function finish() {
    clearInterval(P.timer);
    const r = P.r, res = completeWorkout(r);
    $('#player').classList.add('finished');
    let txt = t('pl.doneTxt', { p: r.points, m: r.minutes, s: state.streak, d: state.streak === 1 ? t('pl.day') : t('pl.days') });
    if (res.finished.length) txt += t('pl.chal', { c: res.finished.map((c) => cName(c) + ' (+' + c.reward + ')').join(', ') });
    $('#plDoneTxt').textContent = txt;
    say(t('pl.say')); confetti();
  }
  function completeWorkout(r) {
    const tk = todayKey(), y = new Date(); y.setDate(y.getDate() - 1);
    if (state.lastDay !== tk) state.streak = state.lastDay === todayKey(y) ? state.streak + 1 : 1;
    state.lastDay = tk; state.workouts += 1; state.minutes += r.minutes; state.points += r.points;
    state.history.unshift({ t: r.title, d: tk, p: r.points }); state.history = state.history.slice(0, 20);
    const finished = progressChallenges(r.minutes);
    save();
    window.dispatchEvent(new CustomEvent('pulse:workout', { detail: { routine: r, finished } }));
    return { finished };
  }

  /* ---------------- Confeti ---------------- */
  function confetti(canvas) {
    const c = canvas || $('#confetti'); const ctx = c.getContext('2d');
    c.width = innerWidth; c.height = innerHeight;
    const colors = ['#DFFF4F', '#FF5A1F', '#F2F0EA', '#8B7CFF'];
    const parts = Array.from({ length: 160 }, () => ({ x: c.width / 2, y: c.height / 2, vx: (Math.random() - .5) * 18, vy: Math.random() * -18 - 4, s: Math.random() * 8 + 4, r: Math.random() * 6, vr: (Math.random() - .5) * .3, col: pick(colors) }));
    let f = 0;
    (function loop() {
      ctx.clearRect(0, 0, c.width, c.height);
      parts.forEach((p) => { p.vy += .45; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.vx *= .99; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.col; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); });
      if (++f < 180) requestAnimationFrame(loop); else ctx.clearRect(0, 0, c.width, c.height);
    })();
  }

  /* ---------------- Tarjeta de rutina ---------------- */
  const store = new Map();
  function routineHTML(r) {
    store.set(String(r.id), r);
    return '<div class="routine"><div class="routine-head"><div><h4>' + esc(r.title) + '</h4><p>' + esc(r.subtitle) + '</p>' +
      '<div class="tags"><span class="tag v">' + esc(goalTxt(r.goal)) + '</span><span class="tag">' + esc(levelTxt(r.level)) + '</span><span class="tag">' + r.steps.length + ' ' + t('rt.blocks') + '</span></div></div></div>' +
      '<ul class="ex-list">' + r.display.map((d, i) => '<li style="animation-delay:' + (i * 0.05) + 's"><span class="ph' + (d.main ? ' main' : '') + '">' + esc(d.ph) + '</span><span>' + esc(d.name) + '</span><span class="d">' + esc(d.d) + '</span></li>').join('') + '</ul>' +
      '<div class="routine-foot"><button class="btn btn-volt btn-sm" data-start="' + r.id + '">' + t('rt.start') + '</button><span class="pts">' + t('rt.pts', { p: r.points }) + '</span></div></div>';
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-start]'); if (!b) return;
    const r = store.get(b.dataset.start); if (r) startWorkout(r);
  });

  window.Pulse = {
    get state() { return state; }, save, onChange, reset, tierInfo, CHALLENGES, cName, joinChallenge,
    generateRoutine, parseSlots, norm, pick, fmt, esc, routineHTML, startWorkout, closePlayer, next, prev, togglePause,
    goalTxt, levelTxt, confetti, GOALS
  };
})();
