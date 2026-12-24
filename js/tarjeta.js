/* ===================================================================
   TARJETA DIGITAL (tarjeta.html)
   Los datos (nombre, teléfono, correo, redes, formulario) salen de config.js.
   El archivo de contacto que se descarga es contacto.vcf (en la raíz del sitio).
   =================================================================== */
(function(){
  let wired = false;
  const msgWa = () => P('Hola David, vi tu tarjeta y quiero cotizar un servicio de fotografía.', 'Hi David, I saw your card and I’d like a quote for a photography service.');

  function quickBtn(href, icon, label, extra){
    return `<a href="${esc(href)}" ${extra||''} aria-label="${esc(label)}" title="${esc(label)}">${ico(icon)}</a>`;
  }
  function linkBtn(href, icon, text, cls, extra){
    return `<li><a class="${cls||''}" href="${esc(href)}" ${extra||''}>${ico(icon)}<span>${esc(text)}</span></a></li>`;
  }

  window.pageRender = function(){
    document.documentElement.lang = LANG === 'en' ? 'en' : 'es-CR';
    $('#yr').textContent = new Date().getFullYear();
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === LANG)));

    $('#tcName').textContent = SITE.nombreCompleto;
    $('#tcRole').textContent = P('Fotógrafo y videógrafo · Bodas, XV años y eventos', 'Photographer & videographer · Weddings, XV and events');
    $('#tcMeta').innerHTML = `<a href="tel:+${SITE.whatsapp}">${esc(SITE.whatsappVisible)}</a><br><a href="mailto:${esc(SITE.correo)}">${esc(SITE.correo)}</a>`;

    $('#tcQuick').innerHTML =
      quickBtn(wa(msgWa()), 'whatsapp', 'WhatsApp', 'target="_blank" rel="noopener"') +
      quickBtn('tel:+' + SITE.whatsapp, 'phone', P('Llamar', 'Call')) +
      quickBtn('mailto:' + SITE.correo, 'mail', P('Correo', 'Email')) +
      quickBtn('contacto.vcf', 'userplus', P('Guardar contacto', 'Save contact'), 'download="David-Benavides-Eznoor.vcf" class="primary"');

    const base = LINKS.inicio;
    const form = SITE.formulario || (base + '#contacto');
    $('#tcLinks').innerHTML =
      linkBtn(wa(msgWa()), 'whatsapp', P('Cotizar por WhatsApp', 'Quote via WhatsApp'), 'solid', 'target="_blank" rel="noopener"') +
      linkBtn(form, 'form', P('Formulario de cotización', 'Quote form'), '', SITE.formulario ? 'target="_blank" rel="noopener"' : '') +
      linkBtn(SITE.sitio, 'globe', P('Sitio web', 'Website'), '') +
      linkBtn(base + '#paquetes', 'tag', P('Precios y paquetes', 'Pricing and packages'), '') +
      linkBtn(SITE.instagram, 'instagram', 'Instagram', '', 'target="_blank" rel="noopener"') +
      linkBtn(SITE.facebook, 'facebook', 'Facebook', '', 'target="_blank" rel="noopener"') +
      (SITE.resena ? linkBtn(SITE.resena, 'star', P('Déjanos una reseña', 'Leave us a review'), '', 'target="_blank" rel="noopener"') : '');

    $('#tcg').textContent = P('Portafolio', 'Portfolio');
    $('#tcStrip').innerHTML = SITE.destacadas.slice(0, 8).map((p, n) => {
      const label = P('Destacada', 'Featured') + ' ' + (n + 1) + ' · ' + p[0].split('/').pop();
      return `<a class="shot" href="${base}#portafolio" data-label="${esc(label)}" aria-label="${esc(L(p[1]))}"><img loading="lazy" src="${esc(p[0])}" alt="${esc(L(p[1]))}" draggable="false"></a>`;
    }).join('');
    document.body.classList.toggle('hide-empty', !!SITE.ocultarVacias);
    $$('#tcStrip .shot').forEach(a => handleMissing($('img', a), a, 'empty'));

    $('#tcq').textContent = P('Comparte esta tarjeta', 'Share this card');
    $('#tcQr').alt = P('Código QR de la tarjeta de David Benavides', 'QR code for David Benavides’s card');
    $('#tcUrl').textContent = SITE.tarjetaUrl.replace('https://', '');

    const full = $('#tcFull'); full.textContent = P('Ver el sitio completo →', 'See the full website →'); full.href = LINKS.inicio;
    const sh = $('#tcShare');
    sh.textContent = P('Compartir', 'Share');
    if (navigator.share) {
      sh.hidden = false;
      if (!wired) sh.addEventListener('click', () => navigator.share({title: SITE.nombreCompleto + ' · Eznoor Photography', url: SITE.tarjetaUrl}).catch(() => {}));
    }
    // foto de perfil: si no existe, se muestran las iniciales
    const ph = $('#tcPhoto');
    if (!wired) {
      const im = $('img', ph);
      im.addEventListener('error', () => ph.classList.add('empty'));
      if (im.complete && im.naturalWidth === 0) ph.classList.add('empty');
      const lg = $('#tcLogo'); lg.addEventListener('error', () => { lg.outerHTML = '<p class="tc-logotxt">EZNOOR.</p>'; });
    }
    wired = true;
  };
})();
