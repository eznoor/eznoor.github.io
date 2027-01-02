/* ===================================================================
   FUNCIONES COMUNES: idioma, menú, encabezado, pie de página.
   Normalmente no necesitas tocar este archivo.
   =================================================================== */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const KEYLANG = 'eznoor-lang';
let LANG = (function(){
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'es') return q;
    const s = localStorage.getItem(KEYLANG);
    if (s === 'en' || s === 'es') return s;
  } catch(e) {}
  return 'es';
})();
const ix = () => LANG === 'en' ? 1 : 0;
const tx = k => { const v = TX[k]; return v ? v[ix()] : k; };
const L = v => Array.isArray(v) ? v[ix()] : v;
const P = (es, en) => LANG === 'en' ? en : es;
const money = n => '₡' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const wa = msg => 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(msg);
const locale = () => LANG === 'en' ? 'en-US' : 'es-CR';

/* Enlaces entre páginas (en la vista previa se reemplazan) */
const LINKS = Object.assign({inicio:'index.html', nombre:'nombre.html', politicas:'politicas.html'}, window.PREVIEW_LINKS || {});

/* Iconos */
const ICONS = {
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
  camera:'<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',
  cloud:'<path d="M7 18h10.5a4 4 0 0 0 .5-7.97 5.5 5.5 0 0 0-10.4-1.2A4.5 4.5 0 0 0 7 18z"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8"/>',
  facebook:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
  whatsapp:'<path d="M3 21l1.6-4.8A9 9 0 1 1 8 19.6L3 21z"/><path d="M9 9c0 3 3 6 6 6l1-2-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2-2 1z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  userplus:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M19 8v6M16 11h6"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  doc:'<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  share:'<circle cx="6" cy="12" r="2.5"/><circle cx="17.5" cy="6" r="2.5"/><circle cx="17.5" cy="18" r="2.5"/><path d="M8.2 10.8l7.1-3.6M8.2 13.2l7.1 3.6"/>',
  form:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  rings:'<circle cx="8.5" cy="15" r="5"/><circle cx="15.5" cy="15" r="5"/><path d="M12 3.5l1.7 2.1L12 8 10.3 5.6z"/>',
  crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/><path d="M5.5 22h13"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9M7.5 8a2.5 2.5 0 1 1 4.5-1.5M16.5 8a2.5 2.5 0 1 0-4.5-1.5"/>',
  building:'<rect x="5" y="3" width="10" height="18" rx="1"/><path d="M15 9h4v12h-4M8.5 7h3M8.5 11h3M8.5 15h3M3 21h18"/>',
  box:'<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
  sparkle:'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'
};
const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
/* Logo de WhatsApp relleno (para el botón flotante) */
const WA_LOGO = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';
const camLogo = () => `<svg class="cam-logo" viewBox="0 0 24 24" aria-hidden="true">${ICONS.camera}</svg>`;
const waLogo = () => `<svg class="wa-logo" viewBox="0 0 24 24" aria-hidden="true"><path d="${WA_LOGO}"/></svg>`;

const TITLES = {
  home: ['Eznoor Photography | Fotógrafo de bodas, XV años y eventos en Costa Rica', 'Eznoor Photography | Wedding, XV and event photographer in Costa Rica'],
  nombre: ['El nombre | Eznoor Photography', 'The name | Eznoor Photography'],
  politicas: ['Política de reservas y pagos | Eznoor Photography', 'Booking and payment policy | Eznoor Photography'],
  tarjeta: ['David Benavides · Eznoor Photography', 'David Benavides · Eznoor Photography']
};

function redes(){
  return [['instagram','Instagram',SITE.instagram], ['facebook','Facebook',SITE.facebook], ['whatsapp','WhatsApp',wa(tx('wa.generic'))]];
}

function renderChrome(){
  document.title = TITLES[document.body.dataset.page][ix()];
  if (!$('#hdr')) return;   // la tarjeta digital no lleva encabezado
  const home = document.body.dataset.page === 'home';
  const base = home ? '' : LINKS.inicio;
  const nav = [
    ['nav.about', base + '#sobre-nosotros'], ['nav.portfolio', base + '#portafolio'], ['nav.prices', base + '#paquetes'],
    ['nav.book', base + '#reservar'], ['nav.contact', base + '#contacto'], ['nav.name', LINKS.nombre, 'nombre']
  ];
  $('#hdr').innerHTML = `<header class="site"><div class="wrap">
    <a class="brand" href="${home ? '#inicio' : LINKS.inicio}" aria-label="Eznoor Photography"><img src="images/logo.png" alt="" onload="this.parentNode.classList.add('has-logo')" onerror="this.remove()"><span>EZNOOR.</span></a>
    <div class="hright">
      <nav class="main" id="nav" aria-label="${esc(P('Principal','Main'))}">
        ${nav.map(n => `<a href="${n[1]}"${document.body.dataset.page===n[2] ? ' aria-current="page"' : ''}>${esc(tx(n[0]))}</a>`).join('')}
        <a class="btn small" href="${SITE.formulario || (base + '#contacto')}"${SITE.formulario ? ' target="_blank" rel="noopener"' : ''}>${esc(tx('nav.quote'))}</a>
      </nav>
      <div class="lang" role="group" aria-label="Idioma / Language">
        <button type="button" data-l="es" aria-pressed="${LANG==='es'}">ESP</button>
        <button type="button" data-l="en" aria-pressed="${LANG==='en'}">ENG</button>
      </div>
      <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="nav" aria-label="${esc(tx('menu'))}"><span></span><span></span><span></span></button>
    </div></div></header>`;
  $('#ftr').innerHTML = `<footer class="site"><div class="wrap">
    <div class="row"><a class="brand" href="${home ? '#inicio' : LINKS.inicio}" aria-label="Eznoor Photography"><img src="images/logo.png" alt="" onload="this.parentNode.classList.add('has-logo')" onerror="this.remove()"><span>EZNOOR.</span></a>
    <div class="icons">${redes().concat([['mail', tx('contact.email'), 'mailto:' + SITE.correo]]).map(r => `<a href="${esc(r[2])}" ${r[0]==='mail' ? '' : 'target="_blank" rel="noopener"'} aria-label="${esc(r[1])}">${ico(r[0])}</a>`).join('')}</div></div>
    <div class="flinks"><a href="${LINKS.politicas}">${esc(tx('foot.policy'))}</a></div>
    <small>© ${new Date().getFullYear()} Eznoor Photography · ${esc(L(SITE.ubicacion))}</small></div></footer>`;
  const fab = $('#fab'); fab.href = wa(tx('wa.generic')); fab.setAttribute('aria-label', 'WhatsApp'); fab.innerHTML = '<span class="fab-ic">' + waLogo() + camLogo() + '<i class="fab-glow"></i></span><span class="fab-tx">' + esc(tx('wa.btn')) + '</span>';
  document.title = TITLES[document.body.dataset.page][ix()];
}

function applyStatic(){
  $$('[data-i]').forEach(el => { el.textContent = tx(el.dataset.i); });
  $$('[data-ih]').forEach(el => { el.innerHTML = tx(el.dataset.ih); });
  $$('[data-ia]').forEach(el => el.dataset.ia.split(';').forEach(pair => { const [a, k] = pair.split(':'); el.setAttribute(a, tx(k)); }));
  $$('[data-wa]').forEach(a => { a.href = wa(tx(a.dataset.wa)); a.target = '_blank'; a.rel = 'noopener'; });
}

function handleMissing(img, box, cls){
  img.addEventListener('error', () => box.classList.add(cls));
  if (img.complete && img.naturalWidth === 0) box.classList.add(cls);
}

function setLang(l){
  LANG = l;
  try { localStorage.setItem(KEYLANG, l); } catch(e) {}
  document.documentElement.lang = l === 'en' ? 'en' : 'es-CR';
  renderChrome(); applyStatic();
  if (window.pageRender) window.pageRender();
}

document.addEventListener('click', e => {
  const lb = e.target.closest('[data-l]');
  if (lb) { setLang(lb.dataset.l); return; }
  const mb = e.target.closest('#menuBtn');
  if (mb) { const open = $('#nav').classList.toggle('open'); mb.setAttribute('aria-expanded', open); return; }
  if (e.target.closest('#nav a')) { const n = $('#nav'); if (n) n.classList.remove('open'); const b = $('#menuBtn'); if (b) b.setAttribute('aria-expanded', 'false'); }
});

function initReveal(){
  const rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
    rv.forEach(el => io.observe(el));
  } else { rv.forEach(el => el.classList.add('in')); }
}

function boot(){
  document.documentElement.lang = LANG === 'en' ? 'en' : 'es-CR';
  renderChrome(); applyStatic();
  if (window.pageRender) window.pageRender();
  initReveal();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
