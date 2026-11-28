/* =========================================================
   PULSE+ · shop.js — tienda: catálogo, filtros, carrito,
   cupones, canje de puntos y compra demo. Bilingüe.
   ========================================================= */
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const P = window.Pulse, I = window.I18N;
  const tx = (a, b) => I.tx(a, b);
  const esc = P.esc;
  const money = (n) => '$' + Math.round(n).toLocaleString('es-MX');
  const IMG = (id) => 'assets/img/productos/' + id + '.jpg';

  /* ---------------- Catálogo (precios ilustrativos en MXN) ---------------- */
  const SHOE = ['25', '25.5', '26', '26.5', '27', '27.5', '28', '29'];
  const WEAR = ['CH', 'M', 'G', 'XG'];
  const PRODUCTS = [
    { id: 'run-flow', name: 'Pulse Run Flow', cat: 'running', price: 2889, old: 3399, rating: 4.8, rev: 412, sizes: SHOE, goals: ['correr'], colors: ['#111', '#DFFF4F'],
      tag: ['Más vendido', 'Best seller'], desc: ['Amortiguación reactiva para tus intervalos diarios. Ligero, transpirable y con suela de alta tracción.', 'Responsive cushioning for your daily intervals. Light, breathable and high-traction outsole.'] },
    { id: 'run-flow-volt', name: 'Pulse Run Flow Volt', cat: 'running', price: 2549, old: 3399, rating: 4.7, rev: 198, sizes: SHOE, goals: ['correr'], colors: ['#DFFF4F', '#fff'],
      tag: ['-25% hoy', '-25% today'], desc: ['La edición Volt que se ve a un kilómetro. Misma amortiguación, más actitud.', 'The Volt edition you can see a mile away. Same cushioning, more attitude.'] },
    { id: 'velo-racer', name: 'Pulse Velo Racer', cat: 'running', price: 3799, old: null, rating: 4.9, rev: 87, sizes: SHOE, goals: ['correr'], colors: ['#FF5A1F', '#fff'],
      tag: ['Nuevo', 'New'], desc: ['Para tus días de récord: placa de propulsión y espuma ultraligera para 5K y 10K.', 'For your PR days: propulsion plate and ultralight foam for 5K and 10K.'] },
    { id: 'trail-grip', name: 'Pulse Trail Grip', cat: 'running', price: 2999, old: 3749, rating: 4.6, rev: 154, sizes: SHOE, goals: ['correr'], colors: ['#46563A', '#FF5A1F'],
      tag: ['Trail', 'Trail'], desc: ['Tacos profundos y protección en la punta para correr en el Ajusco o el Desierto de los Leones.', 'Deep lugs and toe protection for trail runs on any terrain.'] },
    { id: 'court-pulse', name: 'Pulse Court Trainer', cat: 'training', price: 2209, old: 2599, rating: 4.7, rev: 233, sizes: SHOE, goals: ['fuerza', 'quemar', 'core'], colors: ['#fff', '#8B7CFF'],
      tag: ['Training', 'Training'], desc: ['Base plana y estable para sentadillas, saltos y HIIT. Soporte lateral firme.', 'Flat, stable base for squats, jumps and HIIT. Firm lateral support.'] },
    { id: 'hoodie', name: 'Pulse Tech Hoodie', cat: 'ropa', price: 1499, old: 1899, rating: 4.8, rev: 321, sizes: WEAR, goals: ['correr', 'movilidad'], colors: ['#111'],
      tag: ['Favorito', 'Favorite'], desc: ['Tejido técnico térmico para entrenar temprano. Bolsillo canguro y capucha ajustable.', 'Thermal tech fabric for early sessions. Kangaroo pocket and adjustable hood.'] },
    { id: 'tee', name: 'Pulse Dry Tee', cat: 'ropa', price: 549, old: 699, rating: 4.6, rev: 502, sizes: WEAR, goals: ['correr', 'fuerza', 'quemar'], colors: ['#fff', '#111'],
      tag: ['Dry-fit', 'Dry-fit'], desc: ['Playera que expulsa el sudor y seca rápido. Corte atlético.', 'Sweat-wicking, quick-dry tee. Athletic fit.'] },
    { id: 'shorts', name: 'Pulse Stride Shorts', cat: 'ropa', price: 699, old: null, rating: 4.5, rev: 140, sizes: WEAR, goals: ['correr', 'quemar'], colors: ['#1f2a44'],
      tag: ['Running', 'Running'], desc: ['Shorts ligeros con licra interior y bolsillo para el celular.', 'Light shorts with inner liner and phone pocket.'] },
    { id: 'leggings', name: 'Pulse Sculpt Leggings', cat: 'ropa', price: 899, old: 1199, rating: 4.8, rev: 276, sizes: WEAR, goals: ['fuerza', 'core', 'movilidad'], colors: ['#111', '#FF5A8A'],
      tag: ['-25% hoy', '-25% today'], desc: ['Tiro alto, compresión media y cero transparencias en sentadilla.', 'High rise, medium compression and squat-proof.'] },
    { id: 'bottle', name: 'Pulse Hydro 1L', cat: 'accesorios', price: 349, old: null, rating: 4.9, rev: 610, sizes: null, goals: ['correr', 'fuerza', 'quemar', 'core', 'movilidad'], colors: ['#111'],
      tag: ['Esencial', 'Essential'], desc: ['Botella térmica de 1 litro. Frío por 24 h.', 'Insulated 1-liter bottle. Cold for 24 h.'] },
    { id: 'cap', name: 'Pulse Aero Cap', cat: 'accesorios', price: 449, old: 549, rating: 4.4, rev: 98, sizes: null, goals: ['correr'], colors: ['#FF5A1F'],
      tag: ['Ligera', 'Lightweight'], desc: ['Gorra transpirable con banda anti-sudor para correr bajo el sol.', 'Breathable cap with sweatband for sunny runs.'] },
    { id: 'backpack', name: 'Pulse Gym Pack', cat: 'accesorios', price: 1199, old: 1499, rating: 4.7, rev: 189, sizes: null, goals: ['fuerza', 'quemar'], colors: ['#30304a'],
      tag: ['20 L', '20 L'], desc: ['Mochila de 20 L con compartimento ventilado para tenis.', '20 L backpack with ventilated shoe compartment.'] },
    { id: 'mat', name: 'Pulse Flow Mat', cat: 'accesorios', price: 799, old: 999, rating: 4.8, rev: 145, sizes: null, goals: ['movilidad', 'core'], colors: ['#8B7CFF'],
      tag: ['Yoga', 'Yoga'], desc: ['Tapete antiderrapante de 6 mm. Ideal para core y movilidad.', '6 mm non-slip mat. Perfect for core and mobility.'] },
    { id: 'socks', name: 'Pulse Run Socks ×3', cat: 'accesorios', price: 329, old: null, rating: 4.6, rev: 330, sizes: ['CH', 'M', 'G'], goals: ['correr'], colors: ['#fff'],
      tag: ['3 pares', '3 pairs'], desc: ['Calcetas técnicas con zonas acolchadas. Adiós ampollas.', 'Technical socks with cushioned zones. No more blisters.'] },
    { id: 'band', name: 'Pulse Band', cat: 'accesorios', price: 1899, old: 2499, rating: 4.7, rev: 221, sizes: null, goals: ['correr', 'quemar', 'fuerza'], colors: ['#DFFF4F', '#111'],
      tag: ['-24% hoy', '-24% today'], desc: ['Pulsera de actividad: ritmo cardiaco, pasos y sincronización con el Coach IA.', 'Activity band: heart rate, steps and sync with the AI Coach.'] }
  ];
  PRODUCTS.forEach((p) => { p.off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0; p.img = IMG(p.id); });
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const L = (arr) => arr[I.lang === 'en' ? 1 : 0];
  const catName = (c) => I.t('cat.' + c);


  /* ---------------- Sneakers Nike reales (precio de referencia nike.com/mx, nov 2026) ---------------- */
  const UNS = (id, w) => 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 900) + '&q=78';
  const NIKE = [
    { id: 'af1', name: "Nike Air Force 1 '07", cat: ['Lifestyle · Hombre', 'Lifestyle · Men'], price: 2599, photo: '1580906853149-f82f7601d205', illus: false, goals: ['fuerza', 'movilidad'],
      url: 'https://www.nike.com/mx/t/calzado-air-force-1-07-rWtqPn', tag: ['Ícono', 'Icon'],
      desc: ['El clásico del básquetbol de 1982: cuero, amortiguación Nike Air y estilo para todo el día.', 'The 1982 basketball classic: leather, Nike Air cushioning and all-day style.'] },
    { id: 'pegasus41', name: 'Nike Pegasus 41', cat: ['Running · Hombre', 'Running · Men'], price: 2999, photo: '1460353581641-37baddab0fa2', illus: true, goals: ['correr', 'quemar'],
      url: 'https://www.nike.com/mx/t/tenis-de-correr-en-pavimento-pegasus41-2dfn48', tag: ['Recomendado por el Coach', 'Coach pick'],
      desc: ['El tenis de running diario: espuma ReactX y unidades Air Zoom. Ideal para tus intervalos con Pulse+.', 'The everyday running shoe: ReactX foam and Air Zoom units. Perfect for your Pulse+ intervals.'] },
    { id: 'aj1', name: 'Air Jordan 1 Mid', cat: ['Jordan · Hombre', 'Jordan · Men'], price: 3299, photo: '1559478293-ed32557862a5', illus: false, goals: ['fuerza'],
      url: 'https://www.nike.com/mx/t/tenis-air-jordan-1-mid-f8W9ns', tag: ['Leyenda', 'Legend'],
      desc: ['Inspirado en el AJ1 original de 1985, con cuero y amortiguación Nike Air.', 'Inspired by the original 1985 AJ1, with leather and Nike Air cushioning.'] },
    { id: 'am97', name: 'Nike Air Max 97', cat: ['Lifestyle', 'Lifestyle'], price: null, photo: '1579446650032-86effeeb3389', illus: false, goals: ['correr'],
      url: 'https://www.nike.com/mx/w?q=air%20max%2097', tag: ['“Silver Bullet”', '“Silver Bullet”'],
      desc: ['Max Air de talón a punta y líneas inspiradas en el agua. En la foto, el colorway Silver Bullet.', 'Full-length Max Air and water-ripple lines. Pictured: the Silver Bullet colorway.'] },
    { id: 'huarache', name: 'Nike Air Huarache', cat: ['Lifestyle', 'Lifestyle'], price: null, photo: '1465877783223-4eba513e27c6', illus: false, goals: ['correr', 'movilidad'],
      url: 'https://www.nike.com/mx/t/calzado-air-huarache-kbDR5S/DD1068-108', tag: ['Clásico 90s', '90s classic'],
      desc: ['Nacido en 1991 para running: ajuste tipo neopreno y clip en el talón.', 'Born in 1991 for running: neoprene-like fit and heel clip.'] }
  ];
  NIKE.forEach((n) => { n.local = 'assets/img/nike/' + n.id + '.jpg'; n.remote = UNS(n.photo); });
  const nkPrice = (n) => n.price ? money(n.price) + ' <small>MXN</small>' : '<span class="nk-ask">' + tx('Ver precio en Nike.com', 'See price on Nike.com') + '</span>';
  function nkCard(n) {
    return '<article class="nk">' +
      '<a class="nk-img" href="' + n.url + '" target="_blank" rel="noopener"><img src="' + n.local + '" data-remote="' + n.remote + '" alt="' + esc(n.name) + '" loading="lazy" onerror="imgFallback(this)">' +
      '<span class="pc-badge">' + esc(L(n.tag)) + '</span>' + (n.illus ? '<span class="nk-illus">' + tx('Foto ilustrativa', 'Illustrative photo') + '</span>' : '') + '</a>' +
      '<div class="nk-body"><p class="nk-cat">' + esc(L(n.cat)) + '</p><h4>' + esc(n.name) + '</h4><p class="nk-desc">' + esc(L(n.desc)) + '</p>' +
      '<div class="nk-foot"><p class="nk-price">' + nkPrice(n) + '</p>' +
      '<a class="btn btn-black btn-sm" href="' + n.url + '" target="_blank" rel="noopener">' + tx('Comprar en Nike.com ↗', 'Buy on Nike.com ↗') + '</a></div></div></article>';
  }
  function nkMini(n) {
    return '<div class="mini-prod"><img src="' + n.local + '" data-remote="' + n.remote + '" alt="" onerror="imgFallback(this)"><div><b>' + esc(n.name) + '</b><span><span class="price">' + (n.price ? money(n.price) : tx('Ver precio', 'See price')) + '</span></span></div>' +
      '<a class="btn btn-volt btn-sm" href="' + n.url + '" target="_blank" rel="noopener">Nike.com ↗</a></div>';
  }
  function renderNike() { const g = $('#nkGrid'); if (g) g.innerHTML = NIKE.map(nkCard).join(''); }
  function findNike(text) {
    const s = ' ' + P.norm(text) + ' ';
    const keys = { af1: ['air force', 'af1', 'force 1', 'forces'], pegasus41: ['pegasus', 'pegaso'], aj1: ['jordan', 'aj1', 'jordans'], am97: ['air max', '97', 'airmax'], huarache: ['huarache', 'huaraches'] };
    for (const id in keys) if (keys[id].some((k) => s.includes(k))) return NIKE.find((n) => n.id === id);
    return null;
  }

  /* ---------------- Render de tarjetas ---------------- */
  const stars = (r) => '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r));
  const priceHTML = (p) => '<span class="price">' + money(p.price) + '</span>' + (p.old ? '<span class="old">' + money(p.old) + '</span><span class="off">-' + p.off + '%</span>' : '');
  function cardHTML(p) {
    const fav = P.state.favs.includes(p.id);
    return '<article class="pc" data-id="' + p.id + '">' +
      '<div class="pc-img" data-qv="' + p.id + '"><img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy">' +
      (p.off ? '<span class="pc-badge sale">-' + p.off + '%</span>' : '<span class="pc-badge">' + esc(L(p.tag)) + '</span>') +
      '<button class="fav' + (fav ? ' on' : '') + '" data-fav="' + p.id + '" aria-label="Favorito">♥</button>' +
      '<button class="quick" data-add="' + p.id + '">' + tx('+ Agregar al carrito', '+ Add to cart') + '</button></div>' +
      '<div class="pc-body"><p class="pc-tag">' + esc(L(p.tag)) + '</p><h4 data-qv="' + p.id + '">' + esc(p.name) + '</h4>' +
      '<p class="pc-cat">' + esc(catName(p.cat)) + ' · <span class="stars">' + stars(p.rating) + '</span> ' + p.rating + ' (' + p.rev + ')</p>' +
      '<div class="pc-colors">' + p.colors.map((c) => '<i style="background:' + c + '"></i>').join('') + '</div>' +
      '<p class="pc-price">' + priceHTML(p) + '</p></div></article>';
  }
  function miniHTML(p) {
    return '<div class="mini-prod"><img src="' + p.img + '" alt=""><div><b>' + esc(p.name) + '</b><span>' + priceHTML(p) + '</span></div>' +
      '<button class="btn btn-volt btn-sm" data-add="' + p.id + '">' + tx('Agregar', 'Add') + '</button></div>';
  }

  let filter = 'all', sort = 'rel', query = '';
  function renderGrid() {
    let list = PRODUCTS.slice();
    if (filter === 'ofertas') list = list.filter((p) => p.off > 0);
    else if (filter !== 'all') list = list.filter((p) => p.cat === filter);
    if (query) { const q = P.norm(query); list = list.filter((p) => P.norm(p.name + ' ' + catName(p.cat) + ' ' + p.desc.join(' ') + ' ' + p.tag.join(' ')).includes(q)); }
    if (sort === 'asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'off') list.sort((a, b) => b.off - a.off);
    const promo = filter === 'all' && !query ? '<a class="pc promo-tile" href="#retos"><small>PULSE POINTS</small><b>' + tx('Entrena.<br>Gana.<br>Canjea.', 'Train.<br>Earn.<br>Redeem.') + '</b><span>' + tx('100 pts = $10 de descuento en cualquier producto.', '100 pts = $10 off any product.') + '</span><i>' + tx('Ver retos →', 'See challenges →') + '</i></a>' : '';
    $('#shopGrid').innerHTML = list.length ? list.map(cardHTML).join('') + promo : '<p class="empty-shop">' + tx('No encontramos productos con esa búsqueda.', 'No products match your search.') + '</p>';
  }

  /* ---------------- Carrito ---------------- */
  const SHIP_FREE = 1499, SHIP = 99;
  const COUPONS = { PULSE10: { pct: 10 }, BIENVENIDA: { pct: 15 }, WELCOME: { pct: 15 }, EBC20: { pct: 20 } };
  let coupon = null;
  try { coupon = sessionStorage.getItem('pulse_coupon'); } catch (e) {}

  function add(id, size, qty) {
    const p = byId(id); if (!p) return false;
    size = size || (p.sizes ? (p.sizes.includes('27') ? '27' : p.sizes.includes('M') ? 'M' : p.sizes[0]) : null);
    const cart = P.state.cart;
    const line = cart.find((l) => l.id === id && l.size === size);
    if (line) line.qty = Math.min(9, line.qty + (qty || 1)); else cart.push({ id, size, qty: qty || 1 });
    P.save();
    window.toast && toast('🛍️ ' + p.name + ' — ' + tx('agregado al carrito', 'added to cart'));
    bump();
    return true;
  }
  function bump() { const c = $('#cartBtn'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  function totals() {
    const cart = P.state.cart;
    const sub = cart.reduce((a, l) => a + byId(l.id).price * l.qty, 0);
    const saved = cart.reduce((a, l) => { const p = byId(l.id); return a + (p.old ? (p.old - p.price) * l.qty : 0); }, 0);
    const cDisc = coupon && COUPONS[coupon] ? Math.round(sub * COUPONS[coupon].pct / 100) : 0;
    const maxPts = Math.floor(Math.min(P.state.points, (sub - cDisc) * 0.3 * 10) / 100) * 100;
    const usePts = $('#redeemPts') && $('#redeemPts').checked ? maxPts : 0;
    const pDisc = usePts / 10;
    const ship = sub === 0 || sub - cDisc >= SHIP_FREE ? 0 : SHIP;
    const total = Math.max(0, sub - cDisc - pDisc + ship);
    const count = cart.reduce((a, l) => a + l.qty, 0);
    return { sub, saved, cDisc, maxPts, usePts, pDisc, ship, total, count };
  }
  function renderCart() {
    const T = totals(), cart = P.state.cart;
    $('#cartCount').textContent = T.count; $('#cartCount').classList.toggle('show', T.count > 0);
    const left = SHIP_FREE - (T.sub - T.cDisc);
    $('#shipTxt').innerHTML = T.sub === 0 ? tx('Envío gratis en compras desde <b>$1,499</b>', 'Free shipping on orders over <b>$1,499</b>')
      : left > 0 ? tx('Te faltan <b>' + money(left) + '</b> para envío gratis 🚚', '<b>' + money(left) + '</b> away from free shipping 🚚') : tx('🎉 ¡Tienes envío gratis!', '🎉 You get free shipping!');
    $('#shipFill').style.width = Math.min(100, (T.sub - T.cDisc) / SHIP_FREE * 100) + '%';
    if (!cart.length) {
      $('#cartItems').innerHTML = '<div class="cart-empty"><span>🛍️</span><p>' + tx('Tu carrito está vacío.', 'Your cart is empty.') + '</p><a href="#tienda" class="btn btn-black btn-sm" data-close-cart>' + tx('Ir a la tienda', 'Go to shop') + '</a></div>';
      $('#cartFoot').style.display = 'none';
      return;
    }
    $('#cartFoot').style.display = '';
    $('#cartItems').innerHTML = cart.map((l, i) => {
      const p = byId(l.id);
      const sizeSel = p.sizes ? '<select data-size="' + i + '" aria-label="Talla">' + p.sizes.map((s) => '<option' + (s === l.size ? ' selected' : '') + '>' + s + '</option>').join('') + '</select>' : '';
      return '<div class="ci"><img src="' + p.img + '" alt=""><div class="ci-b"><b>' + esc(p.name) + '</b><span class="ci-cat">' + esc(catName(p.cat)) + '</span>' +
        '<div class="ci-row">' + (sizeSel ? '<label>' + tx('Talla', 'Size') + ' ' + sizeSel + '</label>' : '') +
        '<div class="qty"><button data-q="' + i + '" data-d="-1">−</button><span>' + l.qty + '</span><button data-q="' + i + '" data-d="1">+</button></div></div>' +
        '<button class="rm" data-rm="' + i + '">' + tx('Eliminar', 'Remove') + '</button></div>' +
        '<div class="ci-p"><b>' + money(p.price * l.qty) + '</b>' + (p.old ? '<s>' + money(p.old * l.qty) + '</s>' : '') + '</div></div>';
    }).join('');
    const pts = P.state.points;
    $('#redeemPts').disabled = T.maxPts < 100;
    $('#redeemTxt').innerHTML = T.maxPts >= 100
      ? tx('Usar <b>' + T.maxPts + ' Pulse Points</b> (−' + money(T.maxPts / 10) + ')', 'Use <b>' + T.maxPts + ' Pulse Points</b> (−' + money(T.maxPts / 10) + ')')
      : tx('Tienes ' + pts + ' pts. Junta 100 entrenando para canjear.', 'You have ' + pts + ' pts. Earn 100 by training to redeem.');
    $('#couponMsg').textContent = coupon ? tx('Cupón ' + coupon + ' aplicado: −' + COUPONS[coupon].pct + '%', 'Coupon ' + coupon + ' applied: −' + COUPONS[coupon].pct + '%') : '';
    $('#couponMsg').className = 'coupon-msg' + (coupon ? ' ok' : '');
    const row = (a, b, cls) => '<div class="' + (cls || '') + '"><span>' + a + '</span><b>' + b + '</b></div>';
    $('#cartSum').innerHTML =
      row(tx('Subtotal', 'Subtotal'), money(T.sub)) +
      (T.saved ? row(tx('Ahorro en ofertas', 'Sale savings'), '−' + money(T.saved), 'save') : '') +
      (T.cDisc ? row(tx('Cupón', 'Coupon') + ' ' + coupon, '−' + money(T.cDisc), 'save') : '') +
      (T.pDisc ? row('Pulse Points', '−' + money(T.pDisc), 'save') : '') +
      row(tx('Envío', 'Shipping'), T.ship ? money(T.ship) : tx('Gratis', 'Free')) +
      row('Total', money(T.total), 'total') +
      '<p class="earn">+' + Math.floor(T.total / 10) + ' ' + tx('Pulse Points con esta compra', 'Pulse Points with this order') + '</p>';
  }
  function openCart() { $('#cart').classList.add('open'); $('#scrim').classList.add('show'); $('#cart').setAttribute('aria-hidden', 'false'); renderCart(); }
  function closeCart() { $('#cart').classList.remove('open'); if (!$('.modal.open')) $('#scrim').classList.remove('show'); $('#cart').setAttribute('aria-hidden', 'true'); }

  function applyCoupon(code) {
    code = (code || '').trim().toUpperCase();
    if (COUPONS[code]) { coupon = code; try { sessionStorage.setItem('pulse_coupon', code); } catch (e) {} renderCart(); return true; }
    $('#couponMsg').textContent = tx('Cupón no válido. Prueba PULSE10.', 'Invalid coupon. Try PULSE10.'); $('#couponMsg').className = 'coupon-msg bad';
    return false;
  }

  /* ---------------- Vista rápida ---------------- */
  function openQV(id) {
    const p = byId(id); if (!p) return;
    let size = p.sizes ? (p.sizes.includes('27') ? '27' : p.sizes.includes('M') ? 'M' : p.sizes[0]) : null;
    const related = PRODUCTS.filter((x) => x.id !== p.id && x.goals.some((g) => p.goals.includes(g))).slice(0, 3);
    $('#qvBox').innerHTML = '<button class="chat-x qv-x" data-close-modal aria-label="Cerrar">✕</button>' +
      '<div class="qv-img"><img src="' + p.img + '" alt="' + esc(p.name) + '">' + (p.off ? '<span class="pc-badge sale">-' + p.off + '%</span>' : '') + '</div>' +
      '<div class="qv-info"><p class="pc-tag">' + esc(L(p.tag)) + ' · ' + esc(catName(p.cat)) + '</p><h3>' + esc(p.name) + '</h3>' +
      '<p class="pc-cat"><span class="stars">' + stars(p.rating) + '</span> ' + p.rating + ' · ' + p.rev + ' ' + tx('reseñas', 'reviews') + '</p>' +
      '<p class="qv-price">' + priceHTML(p) + '</p><p class="qv-desc">' + esc(L(p.desc)) + '</p>' +
      (p.sizes ? '<p class="qv-l">' + tx('Elige tu talla', 'Select size') + (p.sizes === SHOE ? ' (MX)' : '') + '</p><div class="sizes">' + p.sizes.map((s) => '<button data-sz="' + s + '"' + (s === size ? ' class="on"' : '') + '>' + s + '</button>').join('') + '</div>' : '') +
      '<button class="btn btn-black btn-block" id="qvAdd">' + tx('Agregar al carrito', 'Add to cart') + ' · ' + money(p.price) + '</button>' +
      '<p class="qv-perks">🚚 ' + tx('Envío gratis desde $1,499', 'Free shipping over $1,499') + ' · ↩️ ' + tx('30 días para cambios', '30-day returns') + ' · ⚡ +' + Math.floor(p.price / 10) + ' pts</p>' +
      (related.length ? '<p class="qv-l">' + tx('Combínalo con', 'Pair it with') + '</p><div class="qv-rel">' + related.map((r) => '<button data-qv="' + r.id + '"><img src="' + r.img + '" alt=""><span>' + esc(r.name) + '</span><b>' + money(r.price) + '</b></button>').join('') + '</div>' : '') +
      '</div>';
    $$('#qvBox [data-sz]').forEach((b) => b.addEventListener('click', () => { size = b.dataset.sz; $$('#qvBox [data-sz]').forEach((x) => x.classList.toggle('on', x === b)); }));
    $('#qvAdd').addEventListener('click', () => { add(p.id, size); closeModal(); openCart(); });
    openModal('#qv');
  }
  function openModal(sel) { $(sel).classList.add('open'); $(sel).setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function closeModal() { $$('.modal.open').forEach((m) => { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); }); document.body.style.overflow = ''; }

  /* ---------------- Compra demo ---------------- */
  function checkout() {
    const T = totals(); if (!T.count) return;
    const earned = Math.floor(T.total / 10);
    P.state.points = P.state.points - T.usePts + earned;
    P.state.orders += 1;
    const items = P.state.cart.map((l) => byId(l.id).name + ' ×' + l.qty).join(', ');
    P.state.cart = []; coupon = null; try { sessionStorage.removeItem('pulse_coupon'); } catch (e) {}
    $('#redeemPts').checked = false;
    P.save(); closeCart();
    const order = 'NP-' + String(Date.now()).slice(-6);
    $('#okBox').innerHTML = '<div class="ok-ic">✓</div><p class="kicker">' + tx('PEDIDO CONFIRMADO (DEMO)', 'ORDER CONFIRMED (DEMO)') + '</p>' +
      '<h3>' + tx('¡Gracias por tu compra!', 'Thanks for your order!') + '</h3>' +
      '<p class="ok-num">' + order + '</p><p>' + esc(items) + '</p>' +
      '<div class="ok-sum"><div><span>Total</span><b>' + money(T.total) + '</b></div><div><span>' + tx('Ahorraste', 'You saved') + '</span><b>' + money(T.saved + T.cDisc + T.pDisc) + '</b></div><div><span>Pulse Points</span><b>+' + earned + '</b></div></div>' +
      '<p class="fine">' + tx('Simulación académica: no se realizó ningún cobro ni envío.', 'Academic simulation: no charge or shipment was made.') + '</p>' +
      '<button class="btn btn-black" data-close-modal>' + tx('Seguir comprando', 'Keep shopping') + '</button><canvas id="okConfetti"></canvas>';
    openModal('#okModal');
    P.confetti($('#okConfetti'));
  }

  /* ---------------- Recomendaciones (para chatbot y ML) ---------------- */
  function recommend(goal, n) {
    const list = PRODUCTS.filter((p) => !goal || p.goals.includes(goal));
    return list.sort((a, b) => (b.off - a.off) || (b.rating - a.rating)).slice(0, n || 3);
  }
  function find(text) {
    const s = P.norm(text);
    const STOP = ['pulse', 'para', 'con', 'los', 'las', 'una', 'uno', 'the', 'for', 'and', 'que', 'quiero', 'agrega', 'agregar', 'add', 'cart', 'carrito', 'precio', 'cuesta', 'cuanto', 'how', 'much', 'price', 'del', 'por', 'mas', 'more', 'want'];
    const words = s.split(' ').filter((w) => w.length > 2 && !STOP.includes(w));
    let best = null, score = 0;
    PRODUCTS.forEach((p) => {
      const hay = P.norm(p.name + ' ' + p.id.replace(/-/g, ' ') + ' ' + p.tag.join(' ') + ' ' + p.desc.join(' '));
      let sc = 0; words.forEach((w) => { if (P.norm(p.name).includes(w)) sc += 3; else if (hay.includes(w)) sc += 1; });
      if (sc > score) { score = sc; best = p; }
    });
    return score >= 2 ? best : null;
  }
  const ALIASES = [
    [['tenis', 'zapatos', 'zapatillas', 'shoes', 'sneakers', 'trainers'], 'run-flow'], [['sudadera', 'hoodie', 'chamarra'], 'hoodie'],
    [['playera', 'camiseta', 'tee', 'shirt', 't-shirt'], 'tee'], [['short', 'shorts'], 'shorts'], [['leggings', 'mallas', 'licra'], 'leggings'],
    [['botella', 'termo', 'bottle'], 'bottle'], [['gorra', 'cap', 'hat'], 'cap'], [['mochila', 'backpack', 'bag'], 'backpack'],
    [['tapete', 'mat', 'yoga mat'], 'mat'], [['calcetas', 'calcetines', 'socks'], 'socks'], [['pulsera', 'reloj', 'band', 'watch', 'smartwatch'], 'band']
  ];
  function findLoose(text) {
    const exact = find(text); if (exact) return exact;
    const s = ' ' + P.norm(text) + ' ';
    for (const [words, id] of ALIASES) if (words.some((w) => s.includes(' ' + w + ' '))) return byId(id);
    return null;
  }

  /* ---------------- Cuenta regresiva ---------------- */
  function countdown() {
    const now = new Date(), end = new Date(now); end.setHours(23, 59, 59, 999);
    let d = Math.max(0, Math.floor((end - now) / 1000));
    $('#cdH').textContent = String(Math.floor(d / 3600)).padStart(2, '0'); d %= 3600;
    $('#cdM').textContent = String(Math.floor(d / 60)).padStart(2, '0');
    $('#cdS').textContent = String(d % 60).padStart(2, '0');
  }
  countdown(); setInterval(countdown, 1000);

  /* ---------------- Eventos ---------------- */
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    filter = b.dataset.f; $$('#filters button').forEach((x) => x.classList.toggle('on', x === b)); renderGrid();
  });
  $('#shopSort').addEventListener('change', (e) => { sort = e.target.value; renderGrid(); });
  $('#shopSearch').addEventListener('input', (e) => { query = e.target.value; renderGrid(); });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); e.stopPropagation(); add(a.dataset.add); return; }
    const f = e.target.closest('[data-fav]');
    if (f) { e.stopPropagation(); const id = f.dataset.fav, favs = P.state.favs; const i = favs.indexOf(id); i >= 0 ? favs.splice(i, 1) : favs.push(id); P.save(); return; }
    const q = e.target.closest('[data-qv]');
    if (q) { openQV(q.dataset.qv); return; }
    if (e.target.closest('[data-close-modal]') || e.target.classList.contains('modal')) closeModal();
    if (e.target.closest('[data-close-cart]')) closeCart();
  });
  $('#cartBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  $('#scrim').addEventListener('click', closeCart);
  $('#cartItems').addEventListener('click', (e) => {
    const q = e.target.closest('[data-q]'), r = e.target.closest('[data-rm]'), cart = P.state.cart;
    if (q) { const l = cart[+q.dataset.q]; l.qty = Math.max(1, Math.min(9, l.qty + +q.dataset.d)); P.save(); }
    if (r) { cart.splice(+r.dataset.rm, 1); P.save(); }
  });
  $('#cartItems').addEventListener('change', (e) => {
    const s = e.target.closest('[data-size]'); if (!s) return;
    P.state.cart[+s.dataset.size].size = s.value; P.save();
  });
  $('#couponBtn').addEventListener('click', () => applyCoupon($('#couponInput').value));
  $('#couponInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') applyCoupon(e.target.value); });
  $('#redeemPts').addEventListener('change', renderCart);
  $('#checkoutBtn').addEventListener('click', checkout);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); closeCart(); } });

  P.onChange(() => { renderGrid(); renderCart(); });
  renderNike();
  window.addEventListener('pulse:lang', () => { renderGrid(); renderCart(); renderNike(); });

  window.Shop = { NIKE, findNike, nkMini, PRODUCTS, byId, add, findExact: find, openCart, closeCart, openQV, recommend, find: findLoose, miniHTML, money, totals, applyCoupon, COUPONS, catName, L };
})();
