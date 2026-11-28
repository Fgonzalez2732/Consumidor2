/* =========================================================
   PULSE+ · i18n.js — idiomas (ES / EN)
   - El texto en español vive en el HTML (data-i18n) y se guarda solo.
   - Aquí está la traducción al inglés del HTML y los textos de JS.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Traducciones del HTML al inglés ---------- */
  const EN = {
    'top.left': 'Academic project · Digital Consumer · EBC',
    'top.ship': 'Free shipping over $1,499', 'top.team': 'Team', 'top.help': 'Help',
    'nav.eco': 'Ecosystem', 'nav.ai': 'AI', 'nav.routine': 'Workout', 'nav.challenges': 'Challenges', 'nav.shop': 'Shop', 'nav.data': 'Data', 'nav.coach': 'AI Coach',
    'promo.b': 'Pulse+ Black Friday: up to 25% off', 'promo.t': '· Extra coupon', 'promo.a': 'Shop now',
    'hero.eyebrow': 'Nike Pulse+ · Super app', 'hero.l1': 'TRAIN.', 'hero.l2': 'RETURN.', 'hero.l3': 'REPEAT.',
    'hero.sub': 'Running, training, challenges, community, products and rewards in <strong>one single app</strong>, with an AI coach that builds your workout in seconds.',
    'hero.cta1': 'Build my workout', 'hero.cta2': 'Shop now', 'hero.s1': 'live BPM', 'hero.s2': 'AI branches', 'hero.s3': 'products',
    'marquee': '<span>TRAINING</span><i>✦</i><span>CHALLENGES</span><i>✦</i><span>COMMUNITY</span><i>✦</i><span>PRODUCTS</span><i>✦</i><span>REWARDS</span><i>✦</i><span>AI COACH</span><i>✦</i><span>TRAINING</span><i>✦</i><span>CHALLENGES</span><i>✦</i><span>COMMUNITY</span><i>✦</i><span>PRODUCTS</span><i>✦</i><span>REWARDS</span><i>✦</i><span>AI COACH</span><i>✦</i>',
    'prob.k': '01 — The problem', 'prob.h': 'Three apps.<br>Zero <span class="volt-txt">consistency.</span>',
    'prob.p': 'Run in one app, train in another, shop in another. Users get scattered and stop coming back. In our simulation, <strong class="hl">only 140 of 335 people</strong> came back after their first workout.',
    'prob.btn': 'Merge with Pulse+ ⚡', 'prob.run': 'Run', 'prob.train': 'Train', 'prob.shop': 'Shop', 'prob.label0': 'Today: fragmented experience',
    'eco.k': '02 — The value', 'eco.h': 'Everything that moves you,<br><span class="volt-txt">connected.</span>',
    'eco.p': 'One app that connects training, challenges, community, products and rewards. The goal is not the download: it is that you train and come back.',
    'eco.c1s': '01 · Training', 'eco.c1h': 'Workouts made for you', 'eco.c1b': 'Build yours',
    'eco.c2s': '02 · Challenges', 'eco.c2h': 'Weekly challenges', 'eco.c2b': 'Join',
    'eco.c3s': '03 · Community', 'eco.c3h': 'Train with your crew', 'eco.c3b': 'Meet them',
    'eco.c4s': '04 · Products', 'eco.c4h': 'Gear for what you do', 'eco.c4b': 'Shop',
    'eco.c5s': '05 · Rewards', 'eco.c5h': 'Earn Pulse Points', 'eco.c5b': 'My level',
    'ph.hi': 'Hi, Mateo 👋', 'ph.h': 'Your day on Pulse+', 'ph.streak': 'day streak', 'ph.today': 'AI COACH · TODAY', 'ph.plan': '20 min run · intervals', 'ph.go': 'Ready to start ▶', 'ph.ch': 'CHALLENGE', 'ph.pts': 'POINTS',
    'app.k': 'The app', 'app.h': 'Your coach.<br>Your pace.<br><span class="volt-txt">Your app.</span>',
    'app.f1b': 'Generative AI coach', 'app.f1': 'Tell it how much time you have and what you want. It builds the plan.',
    'app.f2b': 'Recommendations that help', 'app.f2': 'Machine learning suggests the right challenge at the right moment.',
    'app.f3b': 'Real-time form check', 'app.f3': 'The camera corrects you like a personal trainer, right on your phone.',
    'app.f4b': 'Connected shop', 'app.f4': 'Buy the gear you actually use and pay part of it with Pulse Points.',
    'app.btn': 'Meet the Coach',
    'ban.k': 'AI as a strategy', 'ban.h': 'IT’S NOT THE DOWNLOAD.<br>IT’S COMING BACK.', 'ban.btn': 'See how it works',
    'ai.k': '03 — AI as a strategy', 'ai.h': 'Three AI branches.<br>One mission: <span class="volt-txt">bring you back.</span>',
    'ai.t1s': 'Generative AI', 'ai.t1': 'Virtual coach', 'ai.t2': 'Recommendation', 'ai.t3': 'Live form check',
    'ai.branch': 'BRANCH', 'ai.func': 'FUNCTION', 'ai.use': 'BENEFIT',
    'ai.g1': 'Creates new content —text and plans— from what you ask.', 'ai.g2b': 'Pulse virtual coach', 'ai.g2': 'Chat that builds workouts by goal, level and time.',
    'ai.g3b': 'Frictionless start', 'ai.g3': 'From sign-up to first workout without having to decide what to do.',
    'ai.conv': 'CONVERSION', 'ai.convs': 'sign-up → 1st workout', 'ai.demo': 'LIVE DEMO — type as you would talk to the coach', 'ai.gen': 'Generate',
    'ai.m1': 'Learns patterns from the usage data of thousands of users.', 'ai.m2b': 'Smart recommendation', 'ai.m2': 'Suggests challenges, workouts and products; detects who is about to leave.',
    'ai.m3b': 'More users come back', 'ai.m3': 'Timely messages instead of mass notifications.', 'ai.loy': 'LOYALTY', 'ai.loys': 'retention today',
    'ai.d1': 'Neural networks that interpret images and movement.', 'ai.d2b': 'Form correction', 'ai.d2': 'The camera analyzes each exercise and gives real-time cues.',
    'ai.d3b': 'Safe, guided training', 'ai.d3': 'Fewer injuries, more confidence. Like a personal trainer.', 'ai.exp': 'EXPERIENCE', 'ai.exps': 'completed workouts',
    'chip.g1l': '15 min strength', 'chip.g2l': '30 min burn', 'chip.g3l': '10 min core', 'chip.g4l': '20 min mobility',
    'ml.sim': 'SIMULATE A USER', 'ml.days': 'Days without training', 'ml.sess': 'Workouts this month', 'ml.fav': 'Favorite activity', 'ml.model': 'MODEL · CHURN RISK',
    'g.correr': 'Running', 'g.fuerza': 'Strength', 'g.quemar': 'Burn', 'g.movilidad': 'Mobility',
    'l.principiante': 'Beginner', 'l.intermedio': 'Intermediate', 'l.avanzado': 'Advanced',
    'dl.off': '📷 Camera turned off in “Responsible use”', 'dl.k': 'REAL-TIME ANALYSIS · SQUAT', 'dl.knee': 'Knee angle', 'dl.depth': 'Depth', 'dl.reps': 'Reps',
    'dl.priv': '🔒 Video would be processed on your phone. Nothing leaves the device.',
    'b.k': '04 — Try it now', 'b.h': 'Your workout in <span class="volt-txt">3 taps.</span>', 'b.q1': 'How much time do you have?', 'b.q2': 'What do you want to achieve?', 'b.q3': 'Your level?',
    'b.btn': 'Generate workout ⚡', 'b.empty': 'Pick your options and generate your workout.<br>Then hit <b>Start</b> and train right here with a timer.',
    'r.k': '05 — Challenges & rewards', 'r.h': 'Earn points.<br>Level <span class="volt-txt">up.</span>', 'r.lvl': 'YOUR LEVEL',
    'tier.0': 'Bronze', 'tier.1': 'Silver', 'tier.2': 'Gold', 'tier.3': 'Elite', 'r.perk': '💡 Redeem your points in the shop: 100 pts = $10 MXN off.',
    'nk.k': '06 — Real Nike sneakers', 'nk.h': 'The classics.<br><span class="volt-txt">For real.</span>',
    'nk.p': 'Real Nike models with reference prices from nike.com/mx. Pulse+ recommends the pair for how you train and takes you straight to the official store.',
    'nk.note': 'Reference prices checked on nike.com/mx in November 2026; they may change. Real photos from Unsplash (free license); some are illustrative of the model. Purchases happen on Nike.com.',
    's.flash': '⚡ FLASH SALE', 's.h': 'Pulse+ Black Friday', 's.p': 'Up to 25% off + coupon <b>PULSE10</b> for an extra 10%. Free shipping over $1,499.',
    's.hrs': 'hours', 's.min': 'min', 's.sec': 'sec', 's.k': 'Pulse+ Collection · concept', 's.h2': 'Gear for<br>how you <span class="volt-txt">train.</span>', 's.search': 'Search',
    's.sort0': 'Featured', 's.sort1': 'Price: low to high', 's.sort2': 'Price: high to low', 's.sort3': 'Biggest discount',
    'cat.all': 'All', 'cat.running': 'Running', 'cat.training': 'Training', 'cat.ropa': 'Apparel', 'cat.accesorios': 'Accessories', 'cat.ofertas': '🔥 Deals',
    's.note': 'Products, images and prices are illustrative for an academic concept. Demo: no charges are made.',
    'd.k': '07 — Simulated campaign · 30 days', 'd.h': 'The numbers<br><span class="volt-txt">don’t lie.</span>',
    'd.p': 'Academic simulation of 520 fictional visitors (October 2026). Goal: 300 first workouts with max $12,000 and CPA ≤ $40. <strong class="hl">Goal achieved.</strong>',
    'd.v': 'Visits', 'd.r': 'Sign-ups', 'd.f': 'First workout', 'd.b': 'Returned', 'd.c': 'Conversion', 'd.journey': 'User journey',
    'd.s1': 'Discovery', 'd.s2': 'Consideration', 'd.s3': 'Conversion', 'd.s4': 'Loyalty',
    'd.ins1': '⚠️ The biggest drop is after the first workout: <b>58% don’t return</b>. That’s where the AI Coach and challenges step in.',
    'd.vs': 'SEM vs. Social media', 'd.tr': 'Trained', 'd.cost': 'Cost / workout', 'd.soc': 'SOCIAL · $3,600',
    'd.ins2': 'SEM brings more people who train; social does it cheaper. Both channels add something different.',
    'd.note': 'Made-up data for a school exercise. Not real Nike results.',
    'j.k': '08 — Meet Mateo', 'j.p': '22 · Mexico City · Trains several times a week, looks up sports info and shops on his phone.',
    'j.s1': 'Discovers', 'j.s1p': 'Searches “how to start training” and sees a Pulse+ ad.', 'j.s2': 'Considers', 'j.s2p': 'Visits the page, gets the value and signs up.',
    'j.s3': 'Converts', 'j.s3p': 'The AI Coach builds a 20-min run. He finishes his first workout.', 'j.s4': 'Returns', 'j.s4p': 'Gets (with consent) a short challenge, earns points and redeems them in the shop.',
    'j.team': 'Project team',
    'p.k': '09 — Responsible AI', 'p.h': 'You are<br>in <span class="volt-txt">control.</span>',
    'p.p': 'Explicit consent, only the data needed, and camera video processed on your phone. Try the controls: the site respects them live.',
    'p.t1': 'Personalized recommendations', 'p.t1s': 'Machine learning suggests challenges, workouts and products.', 'p.t2': 'Follow-up messages', 'p.t2s': 'At most one, only when it truly helps.',
    'p.t3': 'Camera form analysis', 'p.t3s': 'Processed on the device.', 'p.t4': 'Save my progress', 'p.t4s': 'Stored only in this browser.',
    'c.h': 'READY TO<br><span class="outline">NEVER STOP?</span>', 'c.ph': 'you@email.com', 'c.btn': 'Get early access',
    'f.p': 'Academic concept · Digital Consumer · Escuela Bancaria y Comercial · Professor: Joaquín Miranda Rojas · November 2026.',
    'f.ex': 'Explore', 'f.n': 'Notice', 'f.disc': 'School project with no official affiliation with Nike, Inc. Nike is a trademark of its owner. Products, prices and data are simulated. Photos: Unsplash.',
    'f.reset': 'Reset my progress',
    'cart.h': 'Your cart', 'cart.coupon': 'Coupon', 'cart.apply': 'Apply', 'cart.pay': 'Checkout', 'cart.demo': 'Academic demo: no charges are made.',
    'chat.online': 'AI online', 'chat.ph': 'E.g.: I have 20 min and want to run',
    'pl.done': 'WORKOUT COMPLETE', 'pl.yes': 'You did it!', 'pl.cont': 'Continue',
    'prompt.run20b': 'I have 20 min and want to run'
  };

  /* ---------- Textos usados desde JavaScript: [es, en] ---------- */
  const JS = {
    'prompt.run20': ['Tengo 20 minutos y quiero correr', 'I have 20 minutes and want to run'],
    'prompt.what': ['¿Qué es Pulse+?', 'What is Pulse+?'],
    'chip.g1': ['15 minutos de fuerza, soy principiante', '15 minutes of strength, beginner'],
    'chip.g2': ['30 min para quemar calorías nivel intermedio', '30 min to burn calories, intermediate'],
    'chip.g3': ['10 minutos de core avanzado', '10 minutes of core, advanced'],
    'chip.g4': ['movilidad 20 minutos', 'mobility 20 minutes'],
    'prob.label1': ['Con Pulse+: todo en un solo lugar', 'With Pulse+: everything in one place'],
    'prob.btn1': ['Separar de nuevo ↺', 'Split again ↺'],
    'gen.understood': ['› Entendí', '› Got it'], 'gen.assumed': ['supuse', 'assumed'],
    'gen.adjust': ['› Ajustando intensidad y descansos…', '› Adjusting intensity and rest…'], 'gen.ready': ['› Rutina lista ✓', '› Workout ready ✓'],
    'ml.low': ['Bajo', 'Low'], 'ml.mid': ['Medio', 'Medium'], 'ml.high': ['Alto', 'High'], 'ml.off': ['Off', 'Off'],
    'ml.offT': ['RECOMENDACIONES DESACTIVADAS', 'RECOMMENDATIONS OFF'], 'ml.offB': ['Respetamos tu decisión', 'We respect your choice'],
    'ml.offP': ['Desactivaste el control en “Uso responsable”. No se analiza tu actividad.', 'You turned it off in “Responsible use”. Your activity is not analyzed.'],
    'ml.reco': ['RECOMENDACIÓN DEL MODELO', 'MODEL RECOMMENDATION'],
    'ml.lowT': ['Sube el reto: “Semana on fire”', 'Level up: “Week on fire”'],
    'ml.lowW': ['Usuario constante. Le proponemos más intensidad para mantener la motivación.', 'Consistent user. We suggest more intensity to keep motivation high.'],
    'ml.midT': ['Rutina de 15 min de {g}', '15-min {g} workout'],
    'ml.midW': ['Su frecuencia está bajando. Una sesión corta de lo que más le gusta evita que se desconecte.', 'Frequency is dropping. A short session of what they love keeps them engaged.'],
    'ml.highT': ['Reto express: 10 min de {g}', 'Express challenge: 10 min of {g}'],
    'ml.highW': ['{d} días sin entrenar. Alta probabilidad de abandono: el modelo recomienda un reto corto y fácil de cumplir.', '{d} days without training. High churn risk: the model recommends a short, easy challenge.'],
    'ml.msg': ['💬 “Mateo, ¿te late {m} minutos hoy? Te armé algo corto de {g}.”', '💬 “Mateo, up for {m} minutes today? I made you a short {g} session.”'],
    'ml.open': ['Abrir en el Coach →', 'Open in Coach →'],
    'ml.prod': ['Producto sugerido', 'Suggested product'],
    'ml.sent': ['Mensaje enviado solo con permiso del usuario.', 'Message sent only with the user’s consent.'],
    'ml.nomsg': ['Mensajes desactivados: solo se muestra la recomendación en la app.', 'Messages off: the recommendation is only shown in the app.'],
    'ml.p.low': ['30 minutos de {g} nivel intermedio', '30 minutes of {g} intermediate'],
    'ml.p.mid': ['15 minutos de {g}', '15 minutes of {g}'],
    'ml.p.high': ['10 minutos de {g} principiante', '10 minutes of {g} beginner'],
    'dl.camOff': ['Cámara apagada', 'Camera off'], 'dl.low': ['↓ Baja más la cadera', '↓ Lower your hips'],
    'dl.good': ['✓ ¡Profundidad perfecta!', '✓ Perfect depth!'], 'dl.chest': ['Pecho arriba, sigue así', 'Chest up, keep going'],
    'lvl.next': ['{p} / {n} pts para {t}', '{p} / {n} pts to {t}'], 'lvl.max': ['{p} pts · nivel máximo 🏆', '{p} pts · max level 🏆'],
    'r.join': ['Unirme al reto', 'Join challenge'], 'r.done': ['✓ Completado', '✓ Completed'], 'r.train': ['Entrenar ahora', 'Train now'],
    'r.joined': ['¡Te uniste al reto! Completa rutinas para avanzar.', 'You joined the challenge! Complete workouts to progress.'],
    't.chDone': ['🏆 Reto completado: {c}', '🏆 Challenge completed: {c}'], 't.pts': ['🔥 +{p} Pulse Points', '🔥 +{p} Pulse Points'],
    't.on': ['✓ Activado: ', '✓ On: '], 't.off': ['✕ Desactivado: ', '✕ Off: '], 't.reset': ['Progreso reiniciado', 'Progress reset'],
    't.invite': ['💬 Coach Pulse: “¿Tienes 10 minutos? Te armo una rutina.”', '💬 Coach Pulse: “Got 10 minutes? I’ll build you a workout.”'],
    'join.bad': ['Escribe un correo válido, por ejemplo mateo@correo.com', 'Enter a valid email, e.g. mateo@email.com'],
    'join.ok': ['¡Listo! Estás en la lista. Te regalamos +50 Pulse Points 🎉', 'Done! You are on the list. Here are +50 Pulse Points 🎉'],
    'pl.pause': ['Pausa', 'Pause'], 'pl.resume': ['Seguir', 'Resume'], 'pl.next': ['SIGUIENTE → ', 'NEXT → '], 'pl.last': ['ÚLTIMO EJERCICIO', 'LAST EXERCISE'],
    'pl.doneTxt': ['+{p} Pulse Points · {m} min · racha de {s} {d}.', '+{p} Pulse Points · {m} min · {s}-{d} streak.'],
    'pl.day': ['día', 'day'], 'pl.days': ['días', 'days'], 'pl.chal': [' Reto completado: {c}.', ' Challenge completed: {c}.'],
    'pl.say': ['¡Lo lograste! Entrenamiento completado.', 'You did it! Workout complete.'],
    'rt.sub': ['Nivel {l} · generado por el Coach IA', '{l} level · generated by the AI Coach'],
    'rt.blocks': ['bloques', 'blocks'], 'rt.start': ['▶ Iniciar entrenamiento', '▶ Start workout'], 'rt.pts': ['+{p} pts al terminar', '+{p} pts when done'],
    'ph.warm': ['Calentamiento', 'Warm-up'], 'ph.cool': ['Enfriamiento', 'Cool-down'], 'ph.final': ['Final', 'Final'],
    'ph.int': ['Intervalos', 'Intervals'], 'ph.round': ['Ronda', 'Round'], 'ph.circuit': ['Circuito', 'Circuit'], 'ph.main': ['Principal', 'Main'],
    'ph.warmS': ['Calent.', 'Warm-up'], 'ph.coolS': ['Enfriar', 'Cool'],
    'rt.fast': ['rápido', 'fast'], 'rt.easy': ['suave', 'easy'], 'rt.rounds': ['{r} rondas · {s}s descanso', '{r} rounds · {s}s rest'],
    'rt.rest': ['Descanso', 'Rest'], 'rt.nextEx': ['Siguiente: ', 'Next: '],
    'goal.correr': ['Carrera', 'Running'], 'goal.fuerza': ['Fuerza', 'Strength'], 'goal.quemar': ['Quemar calorías', 'Calorie burn'], 'goal.core': ['Core', 'Core'], 'goal.movilidad': ['Movilidad', 'Mobility'],
    'lv.principiante': ['principiante', 'beginner'], 'lv.intermedio': ['intermedio', 'intermediate'], 'lv.avanzado': ['avanzado', 'advanced'],
    'tier.0': ['Bronce', 'Bronze'], 'tier.1': ['Plata', 'Silver'], 'tier.2': ['Oro', 'Gold'], 'tier.3': ['Élite', 'Elite']
  };

  /* ---------- Motor ---------- */
  const KEY = 'pulseplus_lang';
  let lang = 'es';
  try { lang = localStorage.getItem(KEY) || 'es'; } catch (e) {}
  const ES = {};

  function fill(str, vars) {
    return vars ? String(str).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m)) : str;
  }
  function t(key, vars) {
    const j = JS[key];
    if (j) return fill(j[lang === 'en' ? 1 : 0], vars);
    if (lang === 'en' && EN[key] !== undefined) return fill(EN[key], vars);
    if (ES[key] !== undefined) return fill(ES[key], vars);
    return key;
  }
  // Elige entre dos textos según el idioma
  function tx(es, en) { return lang === 'en' ? en : es; }

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (!(k in ES)) ES[k] = el.innerHTML;
      el.innerHTML = lang === 'en' && EN[k] !== undefined ? EN[k] : ES[k];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const k = el.getAttribute('data-i18n-ph');
      if (!(('ph:' + k) in ES)) ES['ph:' + k] = el.getAttribute('placeholder');
      el.setAttribute('placeholder', lang === 'en' && EN[k] ? EN[k] : ES['ph:' + k]);
    });
    document.querySelectorAll('[data-i18n-value]').forEach((el) => {
      const k = el.getAttribute('data-i18n-value');
      if (!(('v:' + k) in ES)) ES['v:' + k] = el.value;
      el.value = lang === 'en' && EN[k] ? EN[k] : ES['v:' + k];
    });
    document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
  }
  function set(l) {
    lang = l === 'en' ? 'en' : 'es';
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply();
    window.dispatchEvent(new CustomEvent('pulse:lang', { detail: lang }));
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lang]');
    if (b) set(b.dataset.lang);
  });

  window.I18N = { t, tx, set, apply, get lang() { return lang; } };
  apply();
})();
