/* =========================================================
   PULSE+ · chatbot.js — Coach Pulse (ES / EN)
   Chatbot local: entiende intención, extrae datos (tiempo,
   objetivo, nivel), arma rutinas, recomienda productos,
   agrega al carrito, aplica cupones y cambia de idioma.
   ========================================================= */
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const P = window.Pulse, I = window.I18N, S = window.Shop;
  const { norm, pick, esc } = P;
  const tx = (a, b) => I.tx(a, b);

  const chat = $('#chat'), body = $('#chatBody'), chipsBox = $('#chatChips'), input = $('#chatText');
  let started = false, busy = false, chipActs = [];
  let ctx = { pending: null, slots: {}, askedLevel: false, lastGoal: null, last: null };

  /* ---------- Chips (botones rápidos) ---------- */
  const C = {
    routine: () => [tx('Arma mi rutina', 'Build my workout'), () => startRoutine()],
    challenges: () => [tx('Retos', 'Challenges'), () => R.retos()],
    points: () => [tx('Mis puntos', 'My points'), () => R.puntos()],
    what: () => [tx('¿Qué es Pulse+?', 'What is Pulse+?'), () => R.que_es()],
    deals: () => [tx('🔥 Ofertas', '🔥 Deals'), () => R.ofertas()],
    shoes: () => [tx('👟 Sneakers Nike', '👟 Nike sneakers'), () => R.nike('')],
    cart: () => [tx('🛍️ Ver carrito', '🛍️ View cart'), () => { S.openCart(); }],
    lang: () => [I.lang === 'en' ? 'Español 🇲🇽' : 'English 🇺🇸', () => switchLang(I.lang === 'en' ? 'es' : 'en')],
    lapsed: () => [tx('Llevo días sin entrenar', 'Haven’t trained in days'), () => R.abandono()],
    express: () => [tx('Sí, 10 min', 'Yes, 10 min'), () => routineFlow({ goal: ctx.lastGoal || 'quemar', minutes: 10, level: 'principiante' })],
    mobility10: () => [tx('Movilidad suave 10 min', 'Gentle mobility 10 min'), () => routineFlow({ goal: 'movilidad', minutes: 10, level: 'principiante' })],
    another: () => [tx('Otra rutina', 'Another workout'), () => startRoutine()],
    harder: () => [tx('Más difícil', 'Harder'), () => { const l = ctx.last; if (l) routineFlow({ goal: l.goal, minutes: l.minutes, level: l.level === 'principiante' ? 'intermedio' : 'avanzado' }); }],
    shorter: () => [tx('Más corta', 'Shorter'), () => { const l = ctx.last; if (l) routineFlow({ goal: l.goal, minutes: Math.max(5, Math.round(l.minutes / 2)), level: l.level }); }],
    gearFor: () => [tx('Equipo para esta rutina', 'Gear for this workout'), () => R.productos('', { goal: ctx.lastGoal })],
    coupon: () => [tx('Cupones', 'Coupons'), () => R.cupon('')],
    shop: () => [tx('Ir a la tienda', 'Go to shop'), () => { close(); location.hash = '#tienda'; }],
    data: () => [tx('Resultados de la campaña', 'Campaign results'), () => R.datos()],
    ai: () => [tx('¿Cómo usas la IA?', 'How do you use AI?'), () => R.ia()],
    controls: () => [tx('Ir a controles', 'Go to controls'), () => { close(); location.hash = '#responsable'; }],
    pose: () => [tx('Ver demo de postura', 'See form demo'), () => { close(); location.hash = '#ia'; document.querySelector('[data-tab="dl"]').click(); }],
    retention: () => [tx('¿Cómo mejorar la retención?', 'How to improve retention?'), () => R.retencion()],
    goal: (g) => [P.goalTxt(g), () => routineFlow({ goal: g })],
    mins: (m) => [m + ' min', () => routineFlow({ minutes: m })],
    level: (l) => [P.levelTxt(l).replace(/^./, (c) => c.toUpperCase()), () => routineFlow({ level: l })],
    join: (c) => [tx('Unirme: ', 'Join: ') + P.cName(c), () => { P.joinChallenge(c.id); bot(tx('¡Listo! Te uní a <b>', 'Done! You joined <b>') + P.cName(c) + '</b> ' + c.emo + tx('. Cada rutina que completes cuenta.', '. Every workout you finish counts.'), ['routine', 'challenges']); }]
  };
  const DEFAULT = ['routine', 'shoes', 'deals', 'challenges', 'points', 'lang'];

  /* ---------- UI ---------- */
  function open(prompt) {
    chat.classList.add('open'); chat.setAttribute('aria-hidden', 'false'); document.body.classList.add('chat-open');
    $('#fabBadge').classList.add('hide');
    if (!started) { started = true; welcome(); }
    if (prompt) setTimeout(() => send(prompt), 350);
    setTimeout(() => input.focus({ preventScroll: true }), 300);
  }
  function close() { document.body.classList.remove('chat-open'); chat.classList.remove('open'); chat.setAttribute('aria-hidden', 'true'); }
  function scroll() { body.scrollTop = body.scrollHeight; }
  function addMsg(html, who, wide) {
    const d = document.createElement('div');
    d.className = 'msg ' + who + (wide ? ' wide' : ''); d.innerHTML = html; body.appendChild(d); scroll(); return d;
  }
  function setChips(list) {
    chipActs = (list || []).map((c) => (Array.isArray(c) ? C[c[0]](c[1]) : typeof c === 'string' ? C[c]() : c));
    chipsBox.innerHTML = chipActs.map((c, i) => '<button type="button" data-chip="' + i + '">' + esc(c[0]) + '</button>').join('');
  }
  function bot(parts, chips) {
    parts = Array.isArray(parts) ? parts : [parts];
    busy = true; setChips([]);
    const typing = addMsg('<div class="typing"><i></i><i></i><i></i></div>', 'bot');
    typing.style.padding = '0';
    let i = 0;
    (function nextPart() {
      const p = parts[i], txt = typeof p === 'string' ? p : '';
      setTimeout(() => {
        typing.remove();
        if (typeof p === 'string') addMsg(p, 'bot'); else addMsg(p.html, 'bot', p.wide);
        i++;
        if (i < parts.length) { body.appendChild(typing); scroll(); nextPart(); }
        else { busy = false; setChips(chips || DEFAULT); }
      }, Math.min(1100, 360 + txt.length * 5));
    })();
  }
  function welcome() {
    const st = P.state;
    const back = st.workouts > 0 ? tx('¡Qué bueno verte de vuelta! Llevas <b>' + st.workouts + '</b> entrenos y <b>' + st.points + ' pts</b>. ', 'Great to see you back! You have <b>' + st.workouts + '</b> workouts and <b>' + st.points + ' pts</b>. ') : '';
    bot([tx('Hola 👋 Soy <b>Coach Pulse</b>, tu entrenador con IA. ', 'Hi 👋 I’m <b>Coach Pulse</b>, your AI trainer. ') + back,
      tx('Puedo armarte rutinas, recomendarte productos con descuento, agregarlos a tu carrito y mucho más. Ej.: <i>“Tengo 20 min y quiero correr”</i>.',
        'I can build workouts, recommend discounted gear, add it to your cart and more. E.g.: <i>“I have 20 min and want to run”</i>.')]);
  }
  function switchLang(l) {
    I.set(l);
    bot(l === 'en' ? 'Switched to English 🇺🇸. How can I help you train today?' : 'Listo, cambié a español 🇲🇽. ¿En qué te ayudo hoy?');
  }

  /* ---------- Intenciones (es + en) ---------- */
  const has = (s, arr) => arr.some((w) => (' ' + s + ' ').includes(' ' + w + ' '));
  const nkList = (list) => ({ html: list.map(S.nkMini).join(''), wide: true });
  const INTENTS = [
    ['idioma', ['ingles', 'english', 'in english', 'espanol', 'spanish', 'en espanol', 'idioma', 'language', 'habla ingles', 'speak english', 'speak spanish']],
    ['nike', ['air force', 'af1', 'jordan', 'jordans', 'air max', 'huarache', 'huaraches', 'pegasus', 'nike reales', 'tenis nike', 'nike de verdad', 'real nike', 'nike shoes', 'nike sneakers', 'sneakers nike', 'clasicos', 'classics']],
    ['lesion', ['dolor', 'duele', 'me duele', 'lesion', 'lesionado', 'lesionada', 'lastime', 'mareo', 'mareado', 'esguince', 'pain', 'hurts', 'hurt', 'injury', 'injured', 'dizzy', 'sprain']],
    ['agregar', ['agrega', 'agregar', 'agregame', 'anade', 'anadir', 'mete', 'pon en el carrito', 'add', 'add to cart', 'put in cart']],
    ['carrito', ['carrito', 'mi carrito', 'cart', 'my cart', 'bolsa', 'checkout', 'pagar', 'pay']],
    ['cupon', ['cupon', 'cupones', 'codigo', 'descuento extra', 'coupon', 'coupons', 'promo code', 'code', 'discount code', 'pulse10', 'bienvenida', 'welcome', 'ebc20']],
    ['ofertas', ['oferta', 'ofertas', 'descuento', 'descuentos', 'rebaja', 'rebajas', 'barato', 'baratos', 'black friday', 'promocion', 'promociones', 'deal', 'deals', 'sale', 'discount', 'discounts', 'cheap', 'offers']],
    ['envio', ['envio', 'envios', 'entrega', 'shipping', 'delivery', 'devolucion', 'devoluciones', 'cambio', 'cambios', 'return', 'returns', 'exchange']],
    ['tallas', ['talla', 'tallas', 'medida', 'size', 'sizes', 'sizing', 'que talla']],
    ['precio', ['precio', 'cuanto cuesta', 'cuesta', 'cuanto vale', 'price', 'how much', 'cost', 'costs']],
    ['productos', ['comprar', 'compra', 'buy', 'lo quiero', 'tenis', 'zapatos', 'zapatillas', 'ropa', 'producto', 'productos', 'playera', 'short', 'shorts', 'leggings', 'calcetas', 'tienda', 'sudadera', 'gorra', 'mochila', 'botella', 'tapete', 'pulsera', 'outfit', 'recomiendas', 'shoes', 'sneakers', 'clothes', 'gear', 'product', 'products', 'shop', 'store', 'hoodie', 'cap', 'backpack', 'bottle', 'mat', 'socks', 'band', 'recommend']],
    ['datos', ['resultados', 'campana', 'metricas', 'kpi', 'kpis', 'cpa', 'conversion', 'retencion', 'sem', 'redes sociales', 'funnel', 'embudo', 'simulacion', 'roi', 'results', 'campaign', 'metrics', 'retention', 'social media', 'simulation']],
    ['privacidad', ['privacidad', 'mis datos', 'datos personales', 'seguridad', 'consentimiento', 'desactivar', 'notificaciones', 'privacy', 'my data', 'personal data', 'security', 'consent', 'notifications']],
    ['ia', ['inteligencia artificial', 'ia', 'ai', 'machine learning', 'deep learning', 'postura', 'camara', 'eres un bot', 'algoritmo', 'red neuronal', 'artificial intelligence', 'form', 'camera', 'are you a bot', 'algorithm', 'neural network']],
    ['puntos', ['puntos', 'pts', 'nivel', 'recompensa', 'recompensas', 'premio', 'premios', 'racha', 'progreso', 'historial', 'points', 'level', 'reward', 'rewards', 'streak', 'progress']],
    ['abandono', ['dias sin entrenar', 'semanas sin entrenar', 'deje de entrenar', 'volver a entrenar', 'retomar', 'sin entrenar', 'llevo dias', 'havent trained', 'haven t trained', 'stopped training', 'get back', 'days off', 'without training']],
    ['retos', ['reto', 'retos', 'desafio', 'desafios', 'challenge', 'challenges', 'competir', 'compete']],
    ['motivacion', ['motivacion', 'motivame', 'flojera', 'no tengo ganas', 'cansado', 'cansada', 'desmotivado', 'desmotivada', 'animo', 'pereza', 'motivation', 'motivate', 'lazy', 'tired', 'unmotivated', 'dont feel like']],
    ['nutricion', ['comer', 'comida', 'dieta', 'proteina', 'agua', 'hidratacion', 'desayuno', 'nutricion', 'suplementos', 'eat', 'food', 'diet', 'protein', 'water', 'hydration', 'breakfast', 'nutrition']],
    ['calentar', ['calentar', 'calentamiento', 'warm up', 'warmup', 'warm-up']],
    ['que_es', ['que es pulse', 'pulse', 'que haces', 'como funciona', 'super app', 'superapp', 'para que sirve', 'que puedes hacer', 'ayuda', 'help', 'what is pulse', 'what can you do', 'how does it work']],
    ['equipo', ['quien te hizo', 'quien hizo', 'creadores', 'escuela', 'ebc', 'proyecto', 'docente', 'profesor', 'who made', 'creators', 'school', 'project', 'team']],
    ['gracias', ['gracias', 'muchas gracias', 'genial', 'perfecto', 'excelente', 'chido', 'thanks', 'thank you', 'great', 'awesome', 'perfect', 'cool']],
    ['adios', ['adios', 'bye', 'nos vemos', 'hasta luego', 'goodbye', 'see you']],
    ['rutina', ['rutina', 'rutinas', 'entrenar', 'entreno', 'entrenamiento', 'ejercicio', 'ejercicios', 'plan', 'armame', 'arma', 'workout', 'workouts', 'exercise', 'train', 'training', 'routine', 'session', 'sesion', 'empezar', 'start']],
    ['saludo', ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches', 'hey', 'que onda', 'que tal', 'hi', 'hello', 'good morning', 'whats up', 'sup']]
  ];
  function detect(s, slots) {
    for (const [name, words] of INTENTS) {
      if (name === 'rutina' && (slots.goal || slots.minutes)) return 'rutina';
      if (has(s, words)) {
        if ((name === 'que_es' || name === 'ia') && (slots.minutes)) return 'rutina';
        if (name === 'agregar') return S.find(s) ? 'agregar' : 'productos';
        if (name === 'que_es' && S.findExact(s)) return 'precio';
        return name;
      }
    }
    if (slots.goal || slots.minutes || slots.level) return 'rutina';
    if (S.find(s)) return 'precio';
    return 'fallback';
  }

  /* ---------- Rutina con llenado de datos ---------- */
  function startRoutine() { ctx.pending = 'rutina'; ctx.slots = {}; ctx.askedLevel = false; routineFlow({}); }
  function routineFlow(slots, s) {
    ctx.pending = 'rutina'; Object.assign(ctx.slots, slots);
    if (s && /da igual|lo que sea|sorprendeme|tu elige|cualquiera|no se|whatever|surprise me|you choose|any|dont know/.test(s)) {
      ctx.slots.goal = ctx.slots.goal || ctx.lastGoal || 'correr'; ctx.slots.minutes = ctx.slots.minutes || 20; ctx.slots.level = ctx.slots.level || 'principiante';
    }
    const sl = ctx.slots;
    if (!sl.goal) return bot(tx('¡Va! ¿Qué quieres lograr hoy?', 'Let’s go! What do you want to work on today?'), P.GOALS.map((g) => ['goal', g]));
    if (!sl.minutes) return bot(tx('Perfecto, <b>' + P.goalTxt(sl.goal).toLowerCase() + '</b>. ¿Cuánto tiempo tienes?', 'Nice, <b>' + P.goalTxt(sl.goal).toLowerCase() + '</b>. How much time do you have?'), [10, 15, 20, 30, 45].map((m) => ['mins', m]));
    if (!sl.level && !ctx.askedLevel) { ctx.askedLevel = true; return bot(tx('¿Cómo describirías tu nivel?', 'How would you describe your level?'), ['principiante', 'intermedio', 'avanzado'].map((l) => ['level', l])); }
    sl.level = sl.level || 'principiante';
    const r = P.generateRoutine(sl);
    ctx = { pending: null, slots: {}, askedLevel: false, lastGoal: sl.goal, last: r };
    const tip = sl.level === 'principiante' ? tx('Tip: si algo se siente muy pesado, baja el ritmo, no te detengas. Lo importante hoy es terminar.', 'Tip: if something feels too hard, slow down instead of stopping. Today the goal is to finish.')
      : sl.level === 'avanzado' ? tx('Tip: en los bloques intensos busca un esfuerzo de 8/10. Si la técnica se rompe, baja la intensidad.', 'Tip: aim for 8/10 effort in hard blocks. If your form breaks, lower the intensity.')
      : tx('Tip: controla la respiración en los descansos para llegar fuerte al final.', 'Tip: control your breathing during rest to finish strong.');
    bot([pick(tx('Listo, aquí está tu rutina 💪|Hecho. Esto es lo que vamos a hacer:|¡Rutina generada! Ajustada a tu tiempo y nivel:', 'Done, here’s your workout 💪|Here’s the plan:|Workout ready! Tuned to your time and level:').split('|')),
      { html: P.routineHTML(r), wide: true }, tip + tx(' Al terminar sumas <b>+', ' You’ll earn <b>+') + r.points + ' pts</b>.'],
      ['another', 'harder', 'shorter', 'gearFor', 'challenges']);
  }

  /* ---------- Respuestas ---------- */
  const prodList = (list) => ({ html: list.map(S.miniHTML).join(''), wide: true });
  const R = {
    saludo() { bot(pick(tx('¡Hey! 👋 ¿Entrenamos hoy?|¡Hola! Listo para moverte. ¿Cuánto tiempo tienes?|¿Qué onda? Dime tu objetivo y armamos algo.', 'Hey! 👋 Training today?|Hi! Ready to move. How much time do you have?|What’s up? Tell me your goal and let’s build something.').split('|'))); },
    gracias() { bot(pick(tx('¡A ti! Nos vemos en el siguiente entreno 🔥|Para eso estoy. Constancia > perfección.|¡Con gusto! ¿Algo más?', 'Anytime! See you next workout 🔥|That’s what I’m here for. Consistency > perfection.|My pleasure! Anything else?').split('|'))); },
    adios() { bot(tx('¡Nos vemos! El mejor entrenamiento es el que sí haces. 👊', 'See you! The best workout is the one you actually do. 👊'), ['routine']); },
    idioma(s) {
      const toEn = /ingles|english/.test(s), toEs = /espanol|spanish/.test(s);
      if (toEn || toEs) return switchLang(toEn ? 'en' : 'es');
      bot(tx('Puedo hablar español o inglés. ¿Cuál prefieres?', 'I can speak Spanish or English. Which do you prefer?'), ['lang']);
    },
    lesion() {
      bot([tx('Ojo con eso 🩹 Si sientes <b>dolor agudo, mareo o presión en el pecho, detente</b> de inmediato.', 'Careful 🩹 If you feel <b>sharp pain, dizziness or chest pressure, stop</b> right away.'),
        tx('No puedo diagnosticar lesiones; lo mejor es consultar a un médico o fisioterapeuta. Si te lo aprueban, puedo armarte algo suave de movilidad.', 'I can’t diagnose injuries; please see a doctor or physical therapist. If they clear you, I can build a gentle mobility session.')], ['mobility10', 'routine']);
    },
    productos(s, slots) {
      const named = s ? S.findExact(s) : null;
      if (named && !slots.goal) return R.precio(s);
      const g = slots.goal || (s && /tenis|shoes|sneakers|correr|run/.test(s) ? 'correr' : null) || ctx.lastGoal;
      if (!P.state.consents.reco) return bot([tx('Tienes las recomendaciones personalizadas apagadas, así que te muestro lo más vendido:', 'Personalized recommendations are off, so here are our best sellers:'), prodList(S.PRODUCTS.slice().sort((a, b) => b.rev - a.rev).slice(0, 3))], ['deals', 'shop']);
      const list = S.recommend(g, 3);
      bot([tx('Según lo que entrenas' + (g ? ' (<b>' + P.goalTxt(g).toLowerCase() + '</b>)' : '') + ', te recomiendo:', 'Based on how you train' + (g ? ' (<b>' + P.goalTxt(g).toLowerCase() + '</b>)' : '') + ', I recommend:'),
        prodList(list), tx('Toca <b>Agregar</b> y lo mando a tu carrito. Recuerda: 100 pts = $10 de descuento.', 'Tap <b>Add</b> and I’ll put it in your cart. Remember: 100 pts = $10 off.')],
        ['cart', 'deals', 'coupon', 'shop']);
    },
    nike(s) {
      const n = S.findNike(s);
      if (n) return bot([tx('<b>' + n.name + '</b> — ' + (n.price ? 'precio de referencia en nike.com/mx: <b>' + S.money(n.price) + ' MXN</b>.' : 'consulta el precio actual en Nike.com.'), '<b>' + n.name + '</b> — ' + (n.price ? 'reference price on nike.com/mx: <b>' + S.money(n.price) + ' MXN</b>.' : 'check the current price on Nike.com.')),
        nkList([n]), tx('La compra se hace directo en la tienda oficial de Nike. 👟', 'You buy it directly on Nike’s official store. 👟')], ['shoes', 'deals', 'shop']);
      const g = ctx.lastGoal;
      const list = S.NIKE.slice().sort((a, b) => (b.goals.includes(g) ? 1 : 0) - (a.goals.includes(g) ? 1 : 0)).slice(0, 4);
      bot([tx('Estos son los sneakers Nike reales que tenemos en Pulse+' + (g ? ', ordenados para ' + P.goalTxt(g).toLowerCase() : '') + ':', 'Here are the real Nike sneakers on Pulse+' + (g ? ', sorted for ' + P.goalTxt(g).toLowerCase() : '') + ':'), nkList(list),
        tx('Toca <b>Nike.com ↗</b> para verlos en la tienda oficial.', 'Tap <b>Nike.com ↗</b> to see them on the official store.')], ['shoes', 'shop']);
    },
    ofertas() {
      const list = S.PRODUCTS.filter((p) => p.off).sort((a, b) => b.off - a.off).slice(0, 4);
      bot([tx('🔥 Black Friday Pulse+ — las mejores ofertas de hoy:', '🔥 Pulse+ Black Friday — today’s best deals:'), prodList(list),
        tx('Y con el cupón <b>PULSE10</b> te llevas 10% extra en todo el carrito.', 'Plus, coupon <b>PULSE10</b> takes an extra 10% off your whole cart.')], ['cart', 'coupon', 'shop']);
    },
    agregar(s) {
      const p = S.find(s);
      if (!p) return R.productos(s, P.parseSlots(s));
      S.add(p.id);
      const T = S.totals();
      bot([tx('Listo ✅ Agregué <b>' + p.name + '</b> a tu carrito (' + S.money(p.price) + ').', 'Done ✅ I added <b>' + p.name + '</b> to your cart (' + S.money(p.price) + ').'),
        tx('Llevas <b>' + T.count + '</b> artículo(s) por ' + S.money(T.sub) + '. ' + (T.sub >= 1499 ? '¡Ya tienes envío gratis! 🚚' : 'Te faltan ' + S.money(1499 - T.sub) + ' para envío gratis.'),
          'You have <b>' + T.count + '</b> item(s) for ' + S.money(T.sub) + '. ' + (T.sub >= 1499 ? 'You’ve got free shipping! 🚚' : S.money(1499 - T.sub) + ' away from free shipping.'))],
        ['cart', 'coupon', 'deals']);
    },
    carrito() {
      const T = S.totals();
      if (!T.count) return bot(tx('Tu carrito está vacío por ahora. ¿Te enseño las ofertas?', 'Your cart is empty for now. Want to see the deals?'), ['deals', 'shoes', 'shop']);
      const items = P.state.cart.map((l) => '<li>' + esc(S.byId(l.id).name) + ' ×' + l.qty + (l.size ? ' (' + l.size + ')' : '') + '</li>').join('');
      bot([tx('Esto llevas en tu carrito:', 'Here’s what’s in your cart:') + '<ul>' + items + '</ul>' + tx('Subtotal: <b>', 'Subtotal: <b>') + S.money(T.sub) + '</b>' + (T.saved ? tx(' · ahorras ', ' · you save ') + S.money(T.saved) : ''),
        tx('¿Lo abro para que finalices la compra?', 'Want me to open it so you can check out?')], ['cart', 'coupon', 'deals']);
    },
    cupon(s) {
      const code = Object.keys(S.COUPONS).find((c) => (s || '').includes(c.toLowerCase()));
      if (code) { S.applyCoupon(code); return bot(tx('Apliqué el cupón <b>' + code + '</b> (−' + S.COUPONS[code].pct + '%) a tu carrito 🎉', 'Applied coupon <b>' + code + '</b> (−' + S.COUPONS[code].pct + '%) to your cart 🎉'), ['cart', 'deals']); }
      bot(tx('Cupones activos:<ul><li><b>PULSE10</b> — 10% extra en todo</li><li><b>BIENVENIDA</b> — 15% en tu primera compra</li></ul>Escribe “aplica PULSE10” o ponlo en el carrito. También puedes pagar con Pulse Points (100 pts = $10).',
        'Active coupons:<ul><li><b>PULSE10</b> — extra 10% off everything</li><li><b>WELCOME</b> — 15% off your first order</li></ul>Type “apply PULSE10” or enter it in the cart. You can also pay with Pulse Points (100 pts = $10).'), ['cart', 'deals']);
    },
    envio() { bot(tx('🚚 Envío gratis desde $1,499 (si no, $99). Llega en 2–5 días hábiles. ↩️ Tienes 30 días para cambios y devoluciones. <i>(Políticas ilustrativas del concepto.)</i>', '🚚 Free shipping over $1,499 (otherwise $99). Arrives in 2–5 business days. ↩️ 30 days for exchanges and returns. <i>(Illustrative concept policies.)</i>'), ['deals', 'cart']); },
    tallas() { bot(tx('📏 Tenis en talla MX (25–29). Si estás entre dos, elige la mayor para correr. Ropa en CH, M, G y XG. Puedes cambiar la talla desde el carrito o la vista del producto.', '📏 Shoes come in MX sizes (25–29); if you’re between two, go up for running. Apparel in S, M, L, XL (CH/M/G/XG). You can change the size in the cart or product view.'), ['shoes', 'cart']); },
    precio(s) {
      const p = S.find(s);
      if (!p) return R.productos(s, P.parseSlots(s));
      bot([tx('<b>' + p.name + '</b> cuesta ' + S.money(p.price) + (p.old ? ', antes ' + S.money(p.old) + ' (−' + p.off + '%) 🔥' : '.'), '<b>' + p.name + '</b> costs ' + S.money(p.price) + (p.old ? ', was ' + S.money(p.old) + ' (−' + p.off + '%) 🔥' : '.')),
        prodList([p])], ['cart', 'coupon', 'deals']);
    },
    datos() {
      bot([tx('📊 Campaña simulada de 30 días:<ul><li><b>520</b> visitas → <b>392</b> registros → <b>335</b> primer entreno → <b>140</b> regresaron</li><li>Conversión <b>64.4%</b> · Retención <b>41.8%</b></li><li>CPA <b>$35.82</b> (meta ≤ $40 ✓)</li></ul>',
        '📊 Simulated 30-day campaign:<ul><li><b>520</b> visits → <b>392</b> sign-ups → <b>335</b> first workouts → <b>140</b> returned</li><li>Conversion <b>64.4%</b> · Retention <b>41.8%</b></li><li>CPA <b>$35.82</b> (goal ≤ $40 ✓)</li></ul>'),
        tx('SEM consiguió más entrenamientos (205) a $40.98 c/u; redes logró 130 a $27.69. El reto: que más gente regrese.', 'SEM drove more workouts (205) at $40.98 each; social got 130 at $27.69. The challenge: getting more people to return.')], ['retention', 'what', 'routine']);
    },
    retencion() { bot(tx('Según el análisis: hacer fácil elegir rutina desde el inicio (eso hago yo 😎), mostrar un reto alcanzable al terminar el primer entreno, premiar con puntos canjeables en la tienda y enviar mensajes útiles solo con permiso.', 'From the analysis: make choosing a workout effortless (that’s me 😎), show an achievable challenge after the first workout, reward with points redeemable in the shop, and send helpful messages only with consent.'), ['challenges', 'routine']); },
    privacidad() { bot(tx('🔒 Tú decides: consentimiento explícito, solo los datos necesarios, el video de la cámara se procesa en tu celular y puedes apagar recomendaciones y mensajes. Pruébalo en <b>Uso responsable</b>. Tu progreso se guarda solo en este navegador.', '🔒 You decide: explicit consent, only necessary data, camera video processed on your phone, and you can turn off recommendations and messages. Try it in <b>Responsible use</b>. Your progress stays in this browser only.'), ['controls', 'routine']); },
    ia() {
      bot([tx('Uso tres tipos de IA 🧠:<ul><li><b>IA generativa</b>: armo tu rutina a partir de lo que me escribes.</li><li><b>Machine learning</b>: detecto patrones para recomendarte retos y productos.</li><li><b>Deep learning</b>: con la cámara analizaría tu postura en vivo.</li></ul>',
        'I use three types of AI 🧠:<ul><li><b>Generative AI</b>: I build your workout from what you type.</li><li><b>Machine learning</b>: I spot patterns to recommend challenges and products.</li><li><b>Deep learning</b>: the camera would check your form live.</li></ul>'),
        tx('En esta demo funciono dentro de tu navegador, sin enviar nada a internet.', 'In this demo I run inside your browser, without sending anything online.')], ['pose', 'routine']);
    },
    puntos() {
      const st = P.state, ti = P.tierInfo(st.points);
      const next = ti.next ? tx('Te faltan <b>' + (ti.next.min - st.points) + ' pts</b> para <b>' + ti.next.name + '</b>.', '<b>' + (ti.next.min - st.points) + ' pts</b> to reach <b>' + ti.next.name + '</b>.') : tx('¡Nivel máximo! 🏆', 'Max level! 🏆');
      bot([tx('Tu progreso:', 'Your progress:') + '<ul><li>Pulse Points: <b>' + st.points + '</b> (= ' + S.money(Math.floor(st.points / 100) * 10) + tx(' en la tienda', ' in the shop') + ')</li><li>' + tx('Nivel', 'Level') + ': <b>' + ti.cur.name + '</b></li><li>' + tx('Racha', 'Streak') + ': <b>' + st.streak + '</b></li><li>' + tx('Entrenos', 'Workouts') + ': <b>' + st.workouts + '</b> · ' + st.minutes + ' min</li></ul>', next],
        ['challenges', 'routine', 'deals']);
    },
    retos() {
      const st = P.state;
      const list = P.CHALLENGES.map((c) => { const s = st.challenges[c.id]; return '<li>' + c.emo + ' <b>' + P.cName(c) + '</b> (+' + c.reward + ' pts) ' + (s ? (s.done ? '✅' : '⏳ ' + s.progress + '/' + c.goal) : '') + '</li>'; }).join('');
      const avail = P.CHALLENGES.filter((c) => !st.challenges[c.id]);
      bot([tx('Retos de esta semana:', 'This week’s challenges:') + '<ul>' + list + '</ul>', avail.length ? tx('¿Te unes a alguno?', 'Want to join one?') : tx('Ya estás en todos. ¡A completarlos!', 'You’re in all of them. Let’s finish them!')],
        avail.length ? avail.map((c) => ['join', c]).concat(['routine']) : ['express', 'points']);
    },
    abandono() { bot([tx('Pasa, no pasa nada 🙌 Lo importante es regresar, y lo más fácil es empezar con algo corto.', 'It happens 🙌 What matters is coming back, and the easiest way is something short.'), tx('¿Hacemos un <b>reto express de 10 minutos</b>?', 'How about a <b>10-minute express challenge</b>?')], ['express', 'mobility10']); },
    motivacion() { bot([pick(tx('No necesitas ganas, necesitas empezar. Las ganas llegan en el minuto 3. 😉|Hoy no tiene que ser perfecto, solo tiene que pasar.|Tu yo de mañana te va a agradecer estos 10 minutos.', 'You don’t need motivation, you need to start. It shows up around minute 3. 😉|Today doesn’t have to be perfect, it just has to happen.|Tomorrow-you will thank you for these 10 minutes.').split('|')), tx('¿Te armo algo de 10 minutos?', 'Want a 10-minute session?')], ['express', 'mobility10']); },
    nutricion() { bot(tx('Bases generales 🥤:<ul><li>Hidrátate antes, durante y después.</li><li>Si entrenas temprano, algo ligero 30–60 min antes.</li><li>Después: proteína + carbohidrato.</li></ul>Para un plan personalizado, consulta a un nutriólogo.', 'General basics 🥤:<ul><li>Hydrate before, during and after.</li><li>Training early? Something light 30–60 min before.</li><li>After: protein + carbs.</li></ul>For a personalized plan, see a nutritionist.'), ['routine']); },
    calentar() { bot(tx('Calentar 5 minutos baja el riesgo de lesión. Todas mis rutinas ya incluyen calentamiento y enfriamiento ✓', 'A 5-minute warm-up lowers injury risk. All my workouts already include warm-up and cool-down ✓'), ['routine']); },
    que_es() {
      bot([tx('<b>Nike Pulse+</b> es una súper app que une todo lo que te mueve: entrenamiento, retos, comunidad, tienda y recompensas.', '<b>Nike Pulse+</b> is a super app that brings together everything that moves you: training, challenges, community, shop and rewards.'),
        tx('La meta no es que la descargues: es que entrenes y vuelvas. Yo te armo rutinas, te recomiendo equipo y te acompaño (solo con tu permiso).', 'The goal isn’t the download: it’s that you train and come back. I build your workouts, recommend gear and keep you going (only with your consent).')], ['routine', 'deals', 'ai']);
    },
    equipo() { bot(tx('Nike Pulse+ es un concepto académico de <b>Consumidor Digital</b> (EBC), por Nicholas Yael Acosta Jaime, Fernando González López, Tanya Fernanda Salgado Cuenca y Zyanya Yarethzi García Cruz. 🎓', 'Nike Pulse+ is an academic concept for <b>Digital Consumer</b> (EBC), by Nicholas Yael Acosta Jaime, Fernando González López, Tanya Fernanda Salgado Cuenca and Zyanya Yarethzi García Cruz. 🎓'), ['what', 'data']); },
    fallback() { bot(tx('Mmm, no te entendí del todo 🤔 Puedo armarte rutinas (dime tiempo y objetivo), mostrarte ofertas, agregar productos al carrito, tus puntos o retos.', 'Hmm, I didn’t quite get that 🤔 I can build workouts (tell me time and goal), show deals, add products to your cart, check your points or challenges.')); }
  };

  /* ---------- Envío de mensajes ---------- */
  function send(text) {
    text = (text || '').trim();
    if (!text) return;
    if (busy) { input.value = ''; setTimeout(() => send(text), 300); return; }
    addMsg(esc(text), 'user'); input.value = '';
    const s = norm(text), slots = P.parseSlots(text);
    if (ctx.pending === 'rutina' && (slots.goal || slots.minutes || slots.level || /da igual|lo que sea|sorprendeme|cualquiera|whatever|surprise me|you choose/.test(s))) return routineFlow(slots, s);
    const intent = detect(s, slots);
    if (intent !== 'rutina') ctx.pending = null;
    if (intent === 'rutina') { if (!ctx.pending) { ctx.slots = {}; ctx.askedLevel = false; } return routineFlow(slots, s); }
    (R[intent] || R.fallback)(s, slots);
  }
  function runChip(i) {
    const c = chipActs[i]; if (!c || busy) return;
    addMsg(esc(c[0]), 'user'); setChips([]); c[1]();
    if (!busy && !chipsBox.children.length) setChips(DEFAULT);
  }

  /* ---------- Eventos ---------- */
  $('#chatForm').addEventListener('submit', (e) => { e.preventDefault(); send(input.value); });
  chipsBox.addEventListener('click', (e) => { const b = e.target.closest('[data-chip]'); if (b) runChip(+b.dataset.chip); });
  $('#chatFab').addEventListener('click', () => (chat.classList.contains('open') ? close() : open()));
  $('#chatClose').addEventListener('click', close);
  $('#chatClear').addEventListener('click', () => { body.innerHTML = ''; ctx = { pending: null, slots: {}, askedLevel: false, lastGoal: null, last: null }; busy = false; welcome(); });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-open-chat]');
    if (b) { e.preventDefault(); open(b.dataset.promptKey ? I.t(b.dataset.promptKey) : b.dataset.prompt); }
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && chat.classList.contains('open') && !$('#player').classList.contains('open')) close(); });
  window.addEventListener('pulse:lang', () => { if (!busy) setChips(chipActs.length ? DEFAULT : []); });

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) {
    const mic = $('#micBtn'); mic.hidden = false;
    const rec = new SR(); rec.interimResults = false;
    rec.onresult = (e) => send(e.results[0][0].transcript);
    rec.onend = () => mic.classList.remove('rec');
    rec.onerror = () => { mic.classList.remove('rec'); toast(tx('No pude escucharte. Revisa el permiso del micrófono.', 'I couldn’t hear you. Check microphone permission.')); };
    mic.addEventListener('click', () => { try { rec.lang = I.lang === 'en' ? 'en-US' : 'es-MX'; mic.classList.add('rec'); rec.start(); } catch (err) { mic.classList.remove('rec'); } });
  }

  setTimeout(() => { if (!started) toast(I.t('t.invite')); }, 9000);
  window.PulseChat = { open, close, send };
})();
