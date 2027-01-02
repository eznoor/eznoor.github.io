/* ===================================================================
   PÁGINA DE INICIO: arma las secciones con los datos de config.js
   y los textos de textos.js. Normalmente no necesitas tocar este archivo.
   =================================================================== */
(function(){
  let catP = 'all', catK = null, wired = false;

  const WHY = [
    ['clock', ['Respuesta rápida','Fast replies'], ['Te escribimos por WhatsApp y te enviamos tu cotización lo antes posible.','We reply on WhatsApp and send your quote as soon as possible.']],
    ['tag', ['Precios claros','Clear pricing'], ['Paquetes con duración, fotos y entregables definidos desde el inicio.','Packages with duration, photos and deliverables defined from the start.']],
    ['camera', ['Foto & Video','Photo & Video'], ['Cubrimos tu evento completo, en foto y en video (con drone*).','We cover your whole event, in photo and video (with drone*).']],
    ['cloud', ['Entrega en la nube**','Cloud delivery**'], ['Recibes tus fotos en alta definición, listas para descargar.','You receive your photos in high definition, ready to download.']],
    ['calendar', ['Reserva simple','Simple booking'], ['Apartas la fecha con un porcentaje del total y pagas el resto después del evento.','You secure your date with a deposit and pay the rest after the event.']]
  ];

  function shotHTML(p, i){
    const name = p[1].split('/').pop();
    return `<figure class="shot r${i % 4}" data-label="${esc(L(SITE.categoriasFotos[p[0]]))} · ${esc(name)}"><img loading="lazy" src="${esc(p[1])}" alt="${esc(L(p[2]))}"></figure>`;
  }
  function destHTML(p, i){
    return `<figure class="shot" data-label="${esc(P('Destacada','Featured'))} ${i + 1} · ${esc(p[0].split('/').pop())}"><img loading="lazy" src="${esc(p[0])}" alt="${esc(L(p[1]))}"></figure>`;
  }
  function bindShots(root){
    $$('.shot', root).forEach(f => {
      const img = $('img', f);
      handleMissing(img, f, 'empty');
      img.addEventListener('error', () => setTimeout(updateStripArrows, 0));
      f.addEventListener('click', () => { if (f.classList.contains('empty')) return; $('#lbImg').src = img.currentSrc || img.src; $('#lbImg').alt = img.alt; $('#lb').showModal(); });
    });
  }

  let edgePort, edgePkgTabs, edgePkgs;
  let calAPI = null;
  const CHEV = {l:'<path d="M15 5l-7 7 7 7"/>', r:'<path d="M9 5l7 7-7 7"/>'};
  /* Flechas sobre una sombra a los lados (solo en celular) para filas que se deslizan */
  function addEdges(el, cls){
    const box = document.createElement('div'); box.className = 'edge-box ' + (cls || '');
    el.parentNode.insertBefore(box, el); box.appendChild(el);
    box.insertAdjacentHTML('beforeend',
      '<span class="efade l" aria-hidden="true"></span><span class="efade r" aria-hidden="true"></span>' +
      '<button type="button" class="enav prev"><svg viewBox="0 0 24 24" aria-hidden="true">' + CHEV.l + '</svg></button>' +
      '<button type="button" class="enav next"><svg viewBox="0 0 24 24" aria-hidden="true">' + CHEV.r + '</svg></button>');
    const upd = () => {
      box.classList.toggle('no-scroll', el.scrollWidth <= el.clientWidth + 4);
      box.classList.toggle('at-start', el.scrollLeft < 8);
      box.classList.toggle('at-end', el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
      box.querySelector('.prev').setAttribute('aria-label', P('Anterior', 'Previous'));
      box.querySelector('.next').setAttribute('aria-label', P('Siguiente', 'Next'));
    };
    box.querySelector('.prev').addEventListener('click', () => el.scrollBy({left: -el.clientWidth * .6, behavior: 'smooth'}));
    box.querySelector('.next').addEventListener('click', () => el.scrollBy({left: el.clientWidth * .6, behavior: 'smooth'}));
    el.addEventListener('scroll', upd, {passive: true}); window.addEventListener('resize', upd);
    upd(); return upd;
  }
  /* En el celular, la tarjeta más elegida (la popular) queda en el centro */
  function centerPkgs(){
    const box = $('#pkgs'); if (!box) return;
    if (box.scrollWidth <= box.clientWidth + 4) { box.scrollLeft = 0; return; }
    const cards = [...box.children];
    const pop = cards.find(c => c.classList.contains('pop')) || cards[Math.floor((cards.length - 1) / 2)];
    if (pop) box.scrollLeft = pop.offsetLeft - (box.clientWidth - pop.offsetWidth) / 2;
  }
  /* Sonido de obturador sintetizado. Los navegadores solo dejan sonar el audio después de que la persona
     toca o hace clic en algo; por eso, al pasar el mouse, suena únicamente si ya hubo alguna interacción. */
  const audio = {ac: null, buf: null};
  /* Se crea el audio y se decodifica el sonido elegido en cuanto carga la página (queda en pausa hasta la primera interacción) */
  function prepareAudio(){
    if (audio.ac || SITE.sonidoCamara === false) return;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try {
      audio.ac = new AC();
      const b64 = (window.SONIDOS || {}).real; if (!b64) return;
      const bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
      audio.ac.decodeAudioData(bytes.buffer, buf => { audio.buf = buf; }, () => {});
    } catch (e) {}
  }
  function unlockAudio(){
    prepareAudio();
    if (audio.ac && audio.ac.state === 'suspended') audio.ac.resume();
  }
  function shutter(vol){
    if (SITE.sonidoCamara === false) return;
    const ac = audio.ac; if (!ac || !audio.buf || ac.state !== 'running') return;
    try {
      const s = ac.createBufferSource(); s.buffer = audio.buf;
      const g = ac.createGain(); g.gain.value = vol || 1;
      s.connect(g); g.connect(ac.destination); s.start();
    } catch (e) {}
  }
  /* "Blink": tintineo corto y brillante (tres notas rápidas) para el calendario */
  function blink(){
    const ac = audio.ac; if (!ac || ac.state !== 'running') return;
    try {
      const now = ac.currentTime;
      [[1568, 0, .20, .16], [2093, .075, .18, .20], [2637, .15, .12, .28]].forEach(([f, t, v, d]) => {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, now + t); g.gain.exponentialRampToValueAtTime(v, now + t + .012); g.gain.exponentialRampToValueAtTime(0.0001, now + t + d);
        o.connect(g); g.connect(ac.destination); o.start(now + t); o.stop(now + t + d + .02);
      });
    } catch (e) {}
  }
  /* Detalle escondido del botón flotante:
     - entre "Por qué Eznoor" y "Cómo reservar" el logo es una cámara; fuera de ahí, WhatsApp
     - al pasar el mouse se voltea al otro logo, con un destello en el ícono (sin sonido, salvo que sonidoAlPasarMouse sea true)
     - al tocarlo (en cualquier modo): destello, sonido de obturador y luego abre WhatsApp */
  function initEgg(){
    const fab = $('#fab'); if (!fab || !$('#por-que') || !$('#reservar')) return;
    let zoneCam = false, flip = false, shown = false, lastHover = 0;
    prepareAudio();
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const flashEl = document.createElement('div'); flashEl.className = 'flash'; flashEl.setAttribute('aria-hidden', 'true'); document.body.appendChild(flashEl);
    const bubble = document.createElement('div'); bubble.className = 'fab-bubble'; bubble.setAttribute('aria-hidden', 'true'); document.body.appendChild(bubble);
    const flash = () => { if (reduce) return; flashEl.classList.remove('go'); void flashEl.offsetWidth; flashEl.classList.add('go'); };
    const snap = () => { if (reduce) return; fab.classList.remove('snap'); void fab.offsetWidth; fab.classList.add('snap'); };
    const say = t => { bubble.textContent = t; bubble.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(() => bubble.classList.remove('on'), 2300); };
    const apply = () => fab.classList.toggle('cam', zoneCam !== flip);
    const setZone = on => {
      if (on === zoneCam) return; zoneCam = on; apply();
      if (on && !shown) { shown = true; flash(); say(P('¡Sonríe! 📸', 'Say cheese! 📸')); }
    };
    const inZone = () => { const y = window.scrollY + window.innerHeight * .6; return y >= $('#por-que').offsetTop && y < $('#reservar').offsetTop; };
    let tick = false;
    const onScroll = () => { if (tick) return; tick = true; requestAnimationFrame(() => { tick = false; setZone(inZone()); }); };
    window.addEventListener('scroll', onScroll, {passive: true}); window.addEventListener('resize', onScroll); onScroll();
    // el navegador exige una interacción previa para permitir audio
    ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, unlockAudio, {capture: true, passive: true}));
    // pasar el mouse: se voltea al otro logo con destello y clic suave
    fab.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return;
      flip = true; apply();
      const now = Date.now();
      if (now - lastHover > 900) { lastHover = now; snap(); if (SITE.sonidoAlPasarMouse) shutter(.45); }
    });
    fab.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse') return; flip = false; apply(); });
    // tocar: destello, obturador y luego WhatsApp
    fab.addEventListener('click', e => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); unlockAudio(); flash(); snap(); shutter(1);
      say(P('¡Clic! Abriendo WhatsApp…', 'Click! Opening WhatsApp…'));
      // espera a que termine casi todo el sonido antes de abrir WhatsApp
      const wait = Math.max(550, Math.min(800, (audio.buf ? audio.buf.duration * 1000 : 0) + 60));
      setTimeout(() => {
        const w = window.open(fab.href, '_blank');
        if (w) { try { w.opener = null; } catch (x) {} } else { location.href = fab.href; }
      }, wait);
    });
  }

  let galColsUsed = 0;
  const galCols = () => { const w = window.innerWidth; return w >= 1000 ? 4 : w >= 640 ? 3 : 2; };
  const moreHTML = () => `<a class="more" href="${esc(SITE.instagram)}" target="_blank" rel="noopener">${esc(tx('port.more'))} <span aria-hidden="true">→</span></a>`;
  let placeT;
  const schedulePlace = () => { cancelAnimationFrame(placeT); placeT = requestAnimationFrame(placeMore); };
  /* "Ver más" va debajo de la columna más corta y se estira hasta la altura de la foto más larga */
  function placeMore(){
    const g = $('#gallery'); if (!g) return;
    const cols = [...g.querySelectorAll('.gcol')]; if (!cols.length) return;
    const old = g.querySelector('.more'); if (old) old.remove();
    const tmp = document.createElement('div'); tmp.innerHTML = moreHTML(); const more = tmp.firstElementChild;
    const hs = cols.map(c => c.offsetHeight), max = Math.max(...hs), k = hs.indexOf(Math.min(...hs));
    cols[k].appendChild(more);
    more.style.aspectRatio = 'auto'; more.style.height = Math.max(max - hs[k] - 12, 72) + 'px';
  }
  /* Celular: el título FOTO/GRAFÍA se ajusta para cubrir todo el ancho del texto */
  function fitHero(){
    const h = $('#h1'), box = $('.hero-text'); if (!h || !box) return;
    h.style.fontSize = '';
    if (window.innerWidth > 760) return;
    try {
      const t1 = h.querySelector('[data-i="hero.t1"]'), t2 = h.querySelector('i'); if (!t1 || !t2) return;
      const rw = el => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().width; };
      const fs = parseFloat(getComputedStyle(h).fontSize), natural = Math.max(rw(t1), rw(t2) + .7 * fs);
      const target = box.clientWidth * .97;
      if (natural > 0 && target > 0) h.style.fontSize = Math.min(fs * target / natural, 104).toFixed(1) + 'px';
    } catch (e) {}
  }
  /* Celular: la tarjeta de precios que queda al centro se ve más grande */
  function updatePkgFocus(){
    const box = $('#pkgs'); if (!box) return;
    const mid = box.scrollLeft + box.clientWidth / 2;
    [...box.children].forEach(c => {
      const d = Math.min(1, Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) / (c.offsetWidth * .8));
      c.style.setProperty('--c', (1 - d).toFixed(3));
    });
  }

  function renderPort(){
    const keys = ['all', ...new Set(SITE.portafolio.map(p => p[0]))];
    $('#portChips').innerHTML = keys.map(k => `<button class="tab" type="button" data-c="${k}" aria-pressed="${k===catP}">${esc(k==='all' ? tx('port.all') : L(SITE.categoriasFotos[k]))}</button>`).join('');
    const list = SITE.portafolio.filter(p => catP === 'all' || p[0] === catP);
    const items = list.map(shotHTML);
    // Se reparten en columnas (4 en computadora, 3 en tablet, 2 en celular) para que siempre llenen todo el ancho
    const n = Math.max(1, Math.min(galCols(), items.length));
    galColsUsed = galCols();
    const cols = Array.from({length: n}, () => []);
    items.forEach((h, k) => cols[k % n].push(h));
    $('#gallery').innerHTML = cols.map(c => `<div class="gcol">${c.join('')}</div>`).join('');
    bindShots($('#gallery'));
    placeMore();
    $$('#gallery img').forEach(im => { im.addEventListener('load', schedulePlace, {once: true}); im.addEventListener('error', schedulePlace, {once: true}); });
    // En "Todas" la galería se corta a la mitad con un degradado y un botón "Ver más"
    const wrap = $('#galWrap'), collapse = catP === 'all' && items.length > 8;
    wrap.classList.toggle('collapsed', collapse);
    wrap.classList.toggle('expanded', false);
    wrap.classList.toggle('no-toggle', !collapse);
    $('#galToggle').textContent = tx('port.expand');
    if (edgePort) edgePort();
  }

  function renderQuotes(){
    $('#quotes').innerHTML = SITE.testimonios.map(t => `<figure class="quote"><header><div class="av" aria-hidden="true">${esc(t[2].trim().charAt(0))}</div><div><b>${esc(t[2])}</b><small>${esc(L(t[3]))}</small></div></header><p>${esc(LANG==='en' ? t[1] : t[0])}</p></figure>`).join('');
    updateQuoteArrows();
  }
  function updateQuoteArrows(){
    const tr = $('#quotes'); if (!tr) return;
    $('#qPrev').disabled = tr.scrollLeft < 8;
    $('#qNext').disabled = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 8;
  }

  function renderPkgs(){
    const cats = [...new Set(SITE.paquetes.map(p => p.cat))];
    if (!catK || !cats.includes(catK)) catK = cats[0];
    $('#pkgChips').innerHTML = cats.map(c => `<button class="tab" type="button" data-k="${c}" aria-pressed="${c===catK}">${esc(L(SITE.categoriasPaquetes[c]))}</button>`).join('');
    $('#pkgs').innerHTML = SITE.paquetes.filter(p => p.cat === catK).map(p => {
      if (p.custom) return `<article class="pkg"><h3>${esc(tx('pk.custom.t'))}</h3><div class="price" style="font-size:1.25rem;line-height:1.3">${esc(tx('pk.custom.price'))}</div><p style="text-align:center;color:var(--muted);font-size:.92rem;margin:0 0 22px">${esc(tx('pk.custom.txt'))}</p><div class="stack"><a class="btn solid" target="_blank" rel="noopener" href="${wa(tx('wa.custom'))}">${esc(tx('pk.btn.wa'))}</a><a class="btn formbtn" target="_blank" rel="noopener" href="#">${esc(tx('pk.btn.form'))}</a></div></article>`;
      const nombre = L(p.n);
      const msg = P(`Hola, me interesa el paquete ${nombre} (${money(p.price)}). ¿Tienen disponibilidad?`, `Hi, I’m interested in the ${nombre} package (${money(p.price)}). Is it available?`);
      return `<article class="pkg${p.pop ? ' pop' : ''}">
        ${p.pop ? `<span class="tag">${esc(tx('pk.popular'))}</span>` : ''}
        <h3>${esc(nombre)}</h3>
        <div class="price">${p.desde ? `<small>${esc(tx('pk.from'))} </small>` : ''}${money(p.price)}</div>
        <dl>
          <div><dt>${esc(tx('pk.dur'))}</dt><dd>${esc(L(p.dur))}</dd></div>
          <div><dt>${esc(tx('pk.photos'))}</dt><dd>${esc(L(p.fotos))}</dd></div>
          <div><dt>${esc(tx('pk.video'))}</dt><dd>${esc(L(p.video))}</dd></div>
        </dl>
        <ul>${p.inc.map(i => `<li>${esc(L(i))}</li>`).join('')}</ul>
        <a class="btn" target="_blank" rel="noopener" href="${wa(msg)}">${esc(tx('pk.book'))}</a>
      </article>`;
    }).join('');
    bindForm();
    centerPkgs(); updatePkgFocus();
    if (edgePkgTabs) edgePkgTabs(); if (edgePkgs) edgePkgs();
  }

  /* Botones del formulario de Google: si aún no pegaste el enlace en config.js, llevan a Contacto */
  function bindForm(){
    $$('.formbtn').forEach(a => {
      a.href = SITE.formulario || '#contacto';
      if (SITE.formulario) { a.target = '_blank'; a.rel = 'noopener'; } else { a.removeAttribute('target'); a.removeAttribute('rel'); }
    });
  }

  function renderBook(){
    const plazo = L(SITE.plazoEntrega);
    $('#stepReserva').textContent = P(
      `Una vez enviada tu cotización, apartamos tu fecha por ${SITE.horasVigencia} horas. Para confirmarla, realizas el depósito del ${SITE.reservaPct}% (o porcentaje acordado).`,
      `Once your quote is sent, we hold your date for ${SITE.horasVigencia} hours. To confirm it, you make the ${SITE.reservaPct}% deposit (or the agreed percentage).`);
    $('#stepEntrega').textContent = P(
      `Cubrimos tu evento, editamos tus fotografías y te las entregamos en la nube, en alta definición, en ${plazo}. El restante se paga posterior al evento.`,
      `We cover your event, edit your photographs and deliver them to the cloud, in high definition, within ${plazo}. The remaining balance is paid after the event.`);
    const ref = L(SITE.referidos);
    $('#ref').hidden = !ref; $('#ref').innerHTML = ref ? esc(ref) : '';
    $('#polLink').href = LINKS.politicas;
  }

  function renderFaq(){
    const plazo = L(SITE.plazoEntrega), pct = SITE.reservaPct, h = SITE.horasVigencia, km = SITE.kmGratis, w = SITE.semanasEnlace;
    const f = [
      ['¿Cuándo recibo mis fotos?', 'When will I receive my photos?',
       `Entregamos tus fotografías en ${plazo} después del evento, en la nube y en alta definición. También puedes incluir la compra de fotografías impresas e incluso marcos.`,
       `We deliver your photographs within ${plazo} after the event, to the cloud and in high definition. You can also add printed photographs and even frames.`],
      ['¿Por cuánto tiempo estará activo el enlace?', 'How long will the download link stay active?',
       `Al menos ${w} semanas. Te recomendamos descargar las fotografías y guardarlas en dos lugares, por ejemplo, tu computadora y un disco externo o la nube.`,
       `At least ${w} weeks. We recommend downloading the photographs and saving them in two places, for example, your computer and an external drive or the cloud.`],
      ['¿Cómo aparto mi fecha?', 'How do I secure my date?',
       `Con un depósito del ${pct}% (o según lo acordado en la cotización enviada por mensaje), mediante pago móvil o transferencia bancaria. Una vez realizada la cotización, te guardamos la fecha por ${h} horas; si el pago no se ha realizado en ese plazo, la fecha se libera.`,
       `With a ${pct}% deposit (or as agreed in the quote we send you by message), by mobile payment or bank transfer. Once the quote is sent, we hold your date for ${h} hours; if the payment has not been made within that time, the date is released.`],
      ['¿Con cuánta anticipación debo reservar?', 'How far in advance should I book?',
       'Mientras antes, mejor: tu fecha solo queda apartada cuando se realiza la reserva y se confirma el pago de dicha reserva.',
       'The sooner, the better: your date is only secured once the booking is made and the deposit payment has been confirmed.'],
      ['¿Cubren eventos en inglés?', 'Do you cover events in English?',
       'Sí. Atendemos bodas y eventos en español y en inglés.',
       'Yes. We cover weddings and events in both English and Spanish.'],
      ['¿Cubren eventos fuera de San José?', 'Do you cover events outside San José?',
       `Sí, en todo el país. Dentro de ${km} km no se cobra el traslado; posterior a ese rango se suman viáticos según la distancia, los cuales se detallan en la cotización.`,
       `Yes, all across the country. Within ${km} km there is no travel charge; beyond that range, travel expenses are added depending on the distance and detailed in your quote.`],
      ['¿Qué pasa si el evento dura más de lo planeado?', 'What happens if the event runs longer than planned?',
       'Desde un inicio te indicamos las horas de cobertura. Si el evento las excede, te consultamos si deseas continuar con horas extra, que se cotizan por aparte y se te informan antes de proceder.',
       'We tell you the coverage hours from the start. If the event goes over, we will ask whether you wish to continue with extra hours, which are quoted separately and communicated to you before we proceed.'],
      ['¿Incluyen video y drone?', 'Do you include video and drone?',
       'Sí, como extra o dentro de los paquetes que lo indican. Para grabar video normalmente sumamos un segundo fotógrafo (desde 1 hora), de modo que no se pierda ningún momento de las fotografías. El drone* se utiliza en espacios abiertos y con buen clima.',
       'Yes, as an extra or within the packages that include it. To record video we normally add a second photographer (from 1 hour), so that no photo moment is missed. The drone* is used in open spaces and in good weather.'],
      ['¿Hacen fotos impresas y cuadros?', 'Do you offer printed photos and framed pictures?',
       'Sí, imprimimos fotografías y armamos cuadros con marco en varios tamaños. Cuéntanos cuántas requieres y de qué tamaño, y te lo cotizamos.',
       'Yes, we print photographs and make framed pictures in several sizes. Tell us how many you need and what size, and we will quote it for you.'],
      ['¿Puedo pedir un paquete distinto?', 'Can I request a different package?',
       'Por supuesto. Cuéntanos qué necesitas y preparamos una cotización a tu medida.',
       'Of course. Tell us what you need and we will prepare a custom quote for you.']
    ];
    const item = x => `<details><summary>${esc(P(x[0], x[1]))}</summary><p>${esc(P(x[2], x[3]))}</p></details>`;
    const mid = Math.ceil(f.length / 2);
    $('#faq').innerHTML = `<div class="col">${f.slice(0, mid).map(item).join('')}</div><div class="col">${f.slice(mid).map(item).join('')}</div>`;
  }

  /* Calendario para escoger la fecha del evento (en lugar de escribirla) */
  function initCalendar(){
    const inp = $('#f-fecha'); if (!inp) return null;
    const fld = inp.closest('.fld'), ic = fld.querySelector('.fi'), dow = $('#fDow');
    const cal = document.createElement('div'); cal.className = 'cal'; cal.hidden = true; cal.setAttribute('role', 'dialog'); fld.appendChild(cal);
    const touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    if (touch) inp.readOnly = true;            // en celular se escoge con el calendario, sin abrir el teclado
    ic.style.pointerEvents = 'auto'; ic.style.cursor = 'pointer';
    let view = null, sel = null, open = false, stamping = false;
    const pad = n => String(n).padStart(2, '0'), cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const fmt = d => pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear();
    const noon = d => { const x = new Date(d); x.setHours(12, 0, 0, 0); return x; };
    const parse = s => { const m = (s || '').match(/^(\d{2})\/(\d{2})\/(\d{4})$/); if (!m) return null; const d = new Date(+m[3], +m[2] - 1, +m[1], 12); return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null; };
    const same = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    const long = d => cap(d.toLocaleDateString(locale(), {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'}));
    function showDow(bounce){
      const d = parse(inp.value);
      if (d && inp.validity.valid) { dow.textContent = cap(d.toLocaleDateString(locale(), {weekday: 'long'})); dow.classList.add('on'); if (bounce) { dow.classList.remove('pop'); void dow.offsetWidth; dow.classList.add('pop'); } }
      else { dow.textContent = ''; dow.classList.remove('on', 'pop'); }
    }
    function render(){
      const today = noon(new Date()), y = view.getFullYear(), m = view.getMonth();
      const first = new Date(y, m, 1, 12), lead = (first.getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
      const names = Array.from({length: 7}, (_, k) => cap(new Date(2024, 0, 1 + k, 12).toLocaleDateString(locale(), {weekday: 'short'}).replace('.', '')).slice(0, 2));
      const canPrev = y > today.getFullYear() || (y === today.getFullYear() && m > today.getMonth());
      let cells = '';
      for (let k = 0; k < lead; k++) cells += '<span class="e"></span>';
      for (let d = 1; d <= days; d++) {
        const dt = new Date(y, m, d, 12), past = dt < new Date(today.getFullYear(), today.getMonth(), today.getDate(), 0, 0, 0);
        const cls = ['d', same(dt, sel) ? 'sel' : '', same(dt, today) ? 'today' : '', (dt.getDay() === 0 || dt.getDay() === 6) ? 'we' : ''].filter(Boolean).join(' ');
        cells += `<button type="button" class="${cls}" data-d="${d}" ${past ? 'disabled' : ''} aria-label="${esc(long(dt))}" aria-pressed="${same(dt, sel)}">${d}</button>`;
      }
      cal.setAttribute('aria-label', tx('cal.label'));
      cal.innerHTML = `<div class="ch"><button type="button" class="cn" data-go="-1" ${canPrev ? '' : 'disabled'} aria-label="${esc(tx('cal.prev'))}">‹</button>
        <b>${esc(cap(view.toLocaleDateString(locale(), {month: 'long', year: 'numeric'})))}</b>
        <button type="button" class="cn" data-go="1" aria-label="${esc(tx('cal.next'))}">›</button></div>
        <div class="cw">${names.map(n => `<span>${n}</span>`).join('')}</div><div class="cg">${cells}</div>
        <div class="cf"><span class="cl">${sel ? esc(long(sel)) : esc(tx('cal.pick'))}</span><span class="ca"><button type="button" data-act="today">${esc(tx('cal.today'))}</button><button type="button" data-act="clear">${esc(tx('cal.clear'))}</button></span></div>`;
    }
    // Estampa 🎉 con confeti en los colores de Eznoor que "cae" sobre el calendario
    function stamp(d){
      const old = cal.querySelector('.stamp'); if (old) old.remove();
      const mon = d.toLocaleDateString(locale(), {month: 'short'}).replace('.', '').toUpperCase();
      const cols = ['#0B9FA0', '#5BD6CC', '#067C80', '#10171A', '#0B9FA0', '#5BD6CC'];
      let conf = '';
      for (let k = 0; k < 22; k++) { const an = Math.random() * Math.PI * 2, dist = 55 + Math.random() * 90; conf += `<i style="--dx:${(Math.cos(an) * dist).toFixed(0)}px;--dy:${(Math.sin(an) * dist * .9 - 18).toFixed(0)}px;--r:${(Math.random() * 720 - 360).toFixed(0)}deg;--c:${cols[k % cols.length]}"></i>`; }
      const st = document.createElement('div'); st.className = 'stamp';
      st.innerHTML = `<div class="confetti">${conf}</div><div class="seal"><span class="em">🎉</span><b>${d.getDate()}</b><small>${esc(mon)} · ${d.getFullYear()}</small></div>`;
      cal.appendChild(st);
    }
    function openCal(){
      if (open) return; open = true;
      const d = parse(inp.value) || noon(new Date()); sel = parse(inp.value) || sel;
      view = new Date(d.getFullYear(), d.getMonth(), 1, 12); render(); cal.hidden = false; cal.classList.add('in');
    }
    function closeCal(){ if (!open) return; open = false; cal.classList.remove('in'); cal.hidden = true; }
    function pick(d, btn){
      sel = noon(d); inp.value = fmt(sel); inp.dispatchEvent(new Event('input', {bubbles: true}));
      view = new Date(sel.getFullYear(), sel.getMonth(), 1, 12);
      if (btn) { cal.querySelectorAll('.d.sel').forEach(x => x.classList.remove('sel')); btn.classList.add('sel', 'boom'); const l = cal.querySelector('.cl'); if (l) { l.textContent = long(sel); l.classList.add('pop'); } }
      showDow(true);
      const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      stamp(sel); stamping = true;
      if (SITE.sonidoCalendario !== false && !calm) blink();
      setTimeout(() => { stamping = false; closeCal(); }, calm ? 350 : 1400);
    }
    // apertura
    inp.addEventListener('click', openCal);
    inp.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'Enter' && !inp.value) { e.preventDefault(); openCal(); } if (e.key === 'Escape') closeCal(); });
    ic.addEventListener('click', () => open ? closeCal() : (openCal(), inp.focus({preventScroll: true})));
    // se ejecuta después de la máscara DD/MM/AAAA y de su validación
    inp.addEventListener('input', () => setTimeout(() => { const d = parse(inp.value); if (d && inp.validity.valid) { sel = d; view = new Date(d.getFullYear(), d.getMonth(), 1, 12); if (open && !stamping) render(); } showDow(false); }, 0));
    // composedPath() guarda la ruta del clic tal como era al hacerlo: así un botón que se redibuja (flechas de mes) no cuenta como «clic afuera»
    document.addEventListener('click', e => { if (open && !(e.composedPath ? e.composedPath().includes(fld) : fld.contains(e.target))) closeCal(); });
    // dentro del calendario
    cal.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.go) { view = new Date(view.getFullYear(), view.getMonth() + +b.dataset.go, 1, 12); render(); return; }
      if (b.dataset.act === 'today') { pick(noon(new Date()), null); render(); const t = cal.querySelector('.d.today'); if (t) t.classList.add('sel', 'boom'); return; }
      if (b.dataset.act === 'clear') { sel = null; inp.value = ''; inp.dispatchEvent(new Event('input', {bubbles: true})); render(); return; }
      if (b.classList.contains('d')) pick(new Date(view.getFullYear(), view.getMonth(), +b.dataset.d, 12), b);
    });
    cal.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeCal(); inp.focus({preventScroll: true}); return; }
      const step = {ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7}[e.key]; if (!step) return;
      const b = document.activeElement; if (!b || !b.classList.contains('d')) return;
      e.preventDefault(); const n = cal.querySelector('.d[data-d="' + (+b.dataset.d + step) + '"]:not([disabled])'); if (n) n.focus();
    });
    return {refresh(){ if (open) render(); showDow(false); }};
  }

  /* Sugerencias de lugares mientras se escribe (Photon / OpenStreetMap). Siempre se puede escribir a mano. */
  function initPlaces(){
    const inp = $('#f-lugar'); if (!inp || SITE.buscadorLugares === false || !window.fetch) return;
    const fld = inp.closest('.fld'), box = document.createElement('div');
    box.className = 'sug'; box.hidden = true; box.setAttribute('role', 'listbox'); fld.appendChild(box);
    inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-expanded', 'false'); inp.setAttribute('aria-autocomplete', 'list');
    let timer = null, ctl = null, list = [], idx = -1; const cache = {};
    const parts = f => {
      const p = f.properties || {}, main = p.name || [p.street, p.housenumber].filter(Boolean).join(' ') || '';
      const sub = [p.district || p.locality, p.city, p.county || p.state].filter((v, k, ar) => v && v !== main && ar.indexOf(v) === k).slice(0, 2).join(', ');
      return {main, sub};
    };
    function close(){ box.hidden = true; inp.setAttribute('aria-expanded', 'false'); idx = -1; }
    function render(){
      if (!list.length) { close(); return; }
      box.innerHTML = list.map((f, k) => { const {main, sub} = parts(f); return `<button type="button" role="option" data-k="${k}"><b>${esc(main)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}</button>`; }).join('') + `<p class="at">${esc(tx('map.attr'))}</p>`;
      box.setAttribute('aria-label', tx('map.label')); box.hidden = false; inp.setAttribute('aria-expanded', 'true'); idx = -1;
    }
    function choose(k){
      const f = list[k]; if (!f) return; const {main, sub} = parts(f), c = (f.geometry || {}).coordinates || [];
      inp.value = main + (sub ? ', ' + sub : '');
      if (c.length === 2) { inp.dataset.lat = c[1]; inp.dataset.lon = c[0]; inp.dataset.txt = inp.value; }
      close(); inp.focus({preventScroll: true});
    }
    async function search(q){
      if (cache[q]) return cache[q];
      if (ctl) ctl.abort(); ctl = new AbortController();
      const url = 'https://photon.komoot.io/api/?q=' + encodeURIComponent(q) + '&limit=6&lat=9.93&lon=-84.08&bbox=-85.96,8.0,-82.5,11.25';
      const r = await fetch(url, {signal: ctl.signal}); if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      return cache[q] = (j.features || []).filter(f => f.properties && (!f.properties.countrycode || f.properties.countrycode === 'CR') && parts(f).main);
    }
    inp.addEventListener('input', () => {
      delete inp.dataset.lat; delete inp.dataset.lon; delete inp.dataset.txt;
      const q = inp.value.trim(); clearTimeout(timer);
      if (q.length < 3) { close(); return; }
      timer = setTimeout(async () => {
        try { const res = await search(q); if (inp.value.trim() !== q) return; list = res; render(); }
        catch (e) { if (e.name !== 'AbortError') close(); }
      }, 450);
    });
    box.addEventListener('mousedown', e => e.preventDefault());        // no pierde el foco del campo
    box.addEventListener('click', e => { const b = e.target.closest('button[data-k]'); if (b) choose(+b.dataset.k); });
    inp.addEventListener('keydown', e => {
      if (box.hidden) return;
      const n = box.querySelectorAll('button[data-k]').length;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + n) % n; box.querySelectorAll('button[data-k]').forEach((b, k) => b.classList.toggle('on', k === idx)); }
      else if (e.key === 'Enter' && idx >= 0) { e.preventDefault(); choose(idx); }
      else if (e.key === 'Escape') close();
    });
    document.addEventListener('click', e => { if (!box.hidden && !(e.composedPath ? e.composedPath().includes(fld) : fld.contains(e.target))) close(); });
    inp.addEventListener('blur', () => setTimeout(close, 150));
  }

  /* El ícono del tipo de evento cambia según lo que escoja la persona */
  const TIPO_IC = ['rings', 'crown', 'gift', 'building', 'camera', 'box', 'video', 'sparkle'];
  function setTipoIcon(){
    const sel = $('#f-tipo'), box = $('#tipoIc'); if (!sel || !box) return;
    const name = sel.selectedIndex > 0 ? TIPO_IC[sel.selectedIndex - 1] : 'sparkle';
    if (box.dataset.ic === name && box.innerHTML) return;
    box.dataset.ic = name; box.innerHTML = ico(name);
    box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
  }
  function renderContact(){
    $('#links').innerHTML = `
      <li>${ico('whatsapp')}<b>WhatsApp</b> <a target="_blank" rel="noopener" href="${wa(tx('wa.generic'))}">${esc(SITE.whatsappVisible)}</a></li>
      <li>${ico('mail')}<b>${esc(tx('contact.email'))}</b> <a href="mailto:${esc(SITE.correo)}">${esc(SITE.correo)}</a></li>
      <li>${ico('instagram')}<b>Instagram</b> <a target="_blank" rel="noopener" href="${esc(SITE.instagram)}">@${esc(SITE.instagram.replace(/\/$/,'').split('/').pop())}</a></li>
      <li>${ico('facebook')}<b>Facebook</b> <a target="_blank" rel="noopener" href="${esc(SITE.facebook)}">Eznoor</a></li>
      <li>${ico('pin')}<b>${esc(tx('contact.where'))}</b><span class="v">${esc(L(SITE.ubicacion))} · ${esc(tx('contact.cover'))}</span></li>`;
    const sel = $('#f-tipo'), keep = sel.selectedIndex;
    const tipos = [['Boda','Wedding'],['XV años','XV'],['Cumpleaños, bautizo o baby shower','Birthday, baptism or baby shower'],['Evento corporativo','Corporate event'],['Sesión de fotos','Photo session'],['Fotografía de producto','Product photography'],['Video o drone','Video or drone'],['Otro','Other']];
    sel.innerHTML = `<option value="" disabled>${esc(tx('contact.typeph'))}</option>` + tipos.map(t => `<option>${esc(P(t[0], t[1]))}</option>`).join('');
    sel.selectedIndex = keep > 0 ? keep : 0;
    $$('.fld .fi[data-ic]').forEach(s => { if (s.id !== 'tipoIc') s.innerHTML = ico(s.dataset.ic); });
    setTipoIcon();
  }

  /* Arrastrar con el mouse (en pantallas táctiles se desliza con el dedo) */
  function enableDrag(el){
    let down = false, sx = 0, sl = 0, moved = 0, dragged = false;
    el.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; sx = e.clientX; sl = el.scrollLeft; moved = 0; dragged = false;
    });
    window.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
      if (moved > 5) { dragged = true; el.classList.add('drag'); }
      if (dragged) el.scrollLeft = sl - dx;
    });
    const end = () => { if (!down) return; down = false; el.classList.remove('drag'); };
    window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
    el.addEventListener('click', e => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; } }, true);
    el.addEventListener('dragstart', e => e.preventDefault());
  }
  function updateStripArrows(){
    const s = $('#strip'); if (!s) return;
    const box = s.parentNode;
    const fits = s.scrollWidth <= s.clientWidth + 4;      // todas las fotos caben: no hacen falta flechas
    const atStart = s.scrollLeft < 8, atEnd = s.scrollLeft + s.clientWidth >= s.scrollWidth - 8;
    box.classList.toggle('no-scroll', fits);
    box.classList.toggle('at-start', atStart);
    box.classList.toggle('at-end', atEnd);
    s.classList.toggle('fits', fits);
    $('#prev').disabled = atStart; $('#next').disabled = atEnd;
  }

  function wire(){
    if (wired) return; wired = true;
    enableDrag($('#strip')); enableDrag($('#quotes'));
    edgePort = addEdges($('#portChips'), 'tabs-box'); edgePkgTabs = addEdges($('#pkgChips'), 'tabs-box'); edgePkgs = addEdges($('#pkgs'), 'pkgs-box');
    const faqOpen = () => { const s = $('#preguntas'), open = !s.classList.contains('faq-open'); s.classList.toggle('faq-open', open); $('#faqToggle').setAttribute('aria-expanded', String(open)); };
    $('#faqHead').addEventListener('click', e => { if (window.innerWidth <= 760) faqOpen(); });
    $('#pkgs').addEventListener('scroll', updatePkgFocus, {passive: true});
    let rsT; window.addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(() => { fitHero(); updatePkgFocus(); schedulePlace(); }, 120); });
    window.addEventListener('load', () => { fitHero(); schedulePlace(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fitHero(); schedulePlace(); });
    initEgg();
    $('#strip').addEventListener('scroll', updateStripArrows, {passive:true});
    window.addEventListener('resize', updateStripArrows);
    window.addEventListener('load', updateStripArrows);
    handleMissing($('#heroPhoto img'), $('#heroPhoto'), 'empty');
    handleMissing($('#portrait img'), $('#portrait'), 'empty');
    $('#galToggle').addEventListener('click', () => {
      const w = $('#galWrap'), wasCollapsed = w.classList.contains('collapsed');
      w.classList.toggle('collapsed', !wasCollapsed); w.classList.toggle('expanded', wasCollapsed);
      $('#galToggle').textContent = tx(wasCollapsed ? 'port.collapse' : 'port.expand');
      if (!wasCollapsed) $('#portafolio').scrollIntoView({behavior: 'smooth', block: 'start'});
    });
    $('#portChips').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { catP = b.dataset.c; renderPort(); } });
    $('#pkgChips').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { catK = b.dataset.k; renderPkgs(); } });
    $('#prev').addEventListener('click', () => $('#strip').scrollBy({left:-300, behavior:'smooth'}));
    $('#next').addEventListener('click', () => $('#strip').scrollBy({left:300, behavior:'smooth'}));
    const step = () => { const c = $('#quotes .quote'); return c ? c.getBoundingClientRect().width + 20 : 300; };
    $('#qPrev').addEventListener('click', () => $('#quotes').scrollBy({left:-step(), behavior:'smooth'}));
    $('#qNext').addEventListener('click', () => $('#quotes').scrollBy({left:step(), behavior:'smooth'}));
    $('#quotes').addEventListener('scroll', updateQuoteArrows, {passive:true});
    window.addEventListener('resize', updateQuoteArrows);
    window.addEventListener('resize', () => { if (galCols() !== galColsUsed) renderPort(); });
    $('#lbClose').addEventListener('click', () => $('#lb').close());
    $('#lb').addEventListener('click', e => { if (e.target === $('#lb')) $('#lb').close(); });
    $('#f-tipo').addEventListener('change', setTipoIcon);
    calAPI = initCalendar();
    initPlaces();
    const fd = $('#f-fecha');
    fd.addEventListener('input', () => {
      const d = fd.value.replace(/\D/g, '').slice(0, 8);
      fd.value = d.length > 4 ? d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4) : d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d;
      let msg = '';
      if (fd.value) {
        const m = fd.value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/), bad = P('Escribe la fecha como DD/MM/AAAA', 'Write the date as DD/MM/YYYY');
        if (!m) msg = bad; else {
          const dt = new Date(+m[3], +m[2] - 1, +m[1], 12), hoy = new Date(); hoy.setHours(0, 0, 0, 0);
          if (dt.getDate() !== +m[1] || dt.getMonth() !== +m[2] - 1) msg = bad; else if (dt < hoy) msg = P('Esa fecha ya pasó', 'That date is in the past');
        }
      }
      fd.setCustomValidity(msg);
    });
    $('#waForm').addEventListener('submit', e => {
      e.preventDefault();
      const f = e.target, v = n => f.elements[n].value.trim();
      const li = f.elements.lugar, mapa = (li.dataset.lat && li.dataset.txt === li.value.trim()) ? ' (' + tx('map.link') + ': https://www.google.com/maps/search/?api=1&query=' + li.dataset.lat + ',' + li.dataset.lon + ')' : '';
      let fecha = P('por definir', 'to be decided');
      if (v('fecha')) { const [dd, mm, yy] = v('fecha').split('/').map(Number); fecha = v('fecha') + ' (' + new Date(yy, mm - 1, dd, 12).toLocaleDateString(locale(), {weekday: 'long'}) + ')'; }
      const msg = P(
        ['Hola, soy ' + v('nombre') + '.', 'Quiero cotizar: ' + v('tipo') + '.', 'Fecha: ' + fecha + '.', 'Lugar: ' + (v('lugar') || 'por definir') + '.' + mapa, v('msg') ? 'Detalle: ' + v('msg') : ''],
        ['Hi, my name is ' + v('nombre') + '.', 'I’d like a quote for: ' + v('tipo') + '.', 'Date: ' + fecha + '.', 'Place: ' + (v('lugar') || 'to be decided') + '.' + mapa, v('msg') ? 'Details: ' + v('msg') : '']
      ).filter(Boolean).join('\n');
      window.open(wa(msg), '_blank', 'noopener');
    });
    $('#ld').textContent = JSON.stringify({
      '@context':'https://schema.org', '@type':'ProfessionalService', name:SITE.nombre,
      description:'Fotografía y video para bodas, XV años, eventos y sesiones en Costa Rica. Photography and video for weddings, XV and events in Costa Rica.',
      telephone:'+' + SITE.whatsapp, email:SITE.correo,
      address:{'@type':'PostalAddress', addressLocality:'San José', addressCountry:'CR'},
      areaServed:'Costa Rica', priceRange:'₡₡', knowsLanguage:['es','en'],
      sameAs:[SITE.instagram, SITE.facebook, SITE.flickr]
    });
  }

  window.pageRender = function(){
    wire();
    $('#stats').innerHTML = SITE.stats.map(s => `<div><b>${esc(L(s[0]))}</b><span>${esc(L(s[1]))}</span></div>`).join('');
    $('#strip').innerHTML = SITE.destacadas.map(destHTML).join('');
    document.body.classList.toggle('hide-empty', !!SITE.ocultarVacias);
    document.body.classList.toggle('arrows-box', SITE.estiloFlechas === 'cuadro');
    bindShots($('#strip'));
    updateStripArrows();
    renderPort();
    $('#feat').innerHTML = WHY.map(f => `<div class="f" tabindex="0">${ico(f[0])}<h3>${esc(L(f[1]))}</h3><p>${esc(L(f[2]))}</p></div>`).join('');
    renderQuotes();
    renderPkgs();
    renderBook();
    renderFaq();
    renderContact();
    bindForm();
    fitHero();
    if (calAPI) calAPI.refresh();
    $('#nameLink').href = LINKS.nombre;
    $('#rail').innerHTML = redes().map(r => `<a href="${esc(r[2])}" target="_blank" rel="noopener" aria-label="${esc(r[1])}">${ico(r[0])}</a>`).join('');
  };
})();
