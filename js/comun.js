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
  pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'
};
const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

const TITLES = {
  home: ['Eznoor Photography | Fotógrafo de bodas, XV años y eventos en Costa Rica', 'Eznoor Photography | Wedding, quinceañera and event photographer in Costa Rica'],
  nombre: ['El nombre | Eznoor Photography', 'The name | Eznoor Photography'],
  politicas: ['Política de reservas y pagos | Eznoor Photography', 'Booking and payment policy | Eznoor Photography']
};

function redes(){
  return [['instagram','Instagram',SITE.instagram], ['facebook','Facebook',SITE.facebook], ['whatsapp','WhatsApp',wa(tx('wa.generic'))]];
}

function renderChrome(){
  const home = document.body.dataset.page === 'home';
  const base = home ? '' : LINKS.inicio;
  const nav = [
    ['nav.about', base + '#sobre-nosotros'], ['nav.portfolio', base + '#portafolio'], ['nav.prices', base + '#paquetes'],
    ['nav.book', base + '#reservar'], ['nav.contact', base + '#contacto'], ['nav.name', LINKS.nombre, 'nombre']
  ];
  $('#hdr').innerHTML = `<header class="site"><div class="wrap">
    <a class="brand" href="${home ? '#inicio' : LINKS.inicio}" aria-label="Eznoor Photography"><img src="images/logo.png" alt="" onerror="this.style.display='none'"><span>EZNOOR.</span></a>
    <div class="hright">
      <nav class="main" id="nav" aria-label="${esc(P('Principal','Main'))}">
        ${nav.map(n => `<a href="${n[1]}"${document.body.dataset.page===n[2] ? ' aria-current="page"' : ''}>${esc(tx(n[0]))}</a>`).join('')}
        <a class="btn small" href="${wa(tx('wa.generic'))}" target="_blank" rel="noopener">${esc(tx('nav.quote'))}</a>
      </nav>
      <div class="lang" role="group" aria-label="Idioma / Language">
        <button type="button" data-l="es" aria-pressed="${LANG==='es'}">ESP</button>
        <button type="button" data-l="en" aria-pressed="${LANG==='en'}">ENG</button>
      </div>
      <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="nav" aria-label="${esc(tx('menu'))}"><span></span><span></span><span></span></button>
    </div></div></header>`;
  $('#ftr').innerHTML = `<footer class="site"><div class="wrap">
    <div class="row"><a class="brand" href="${home ? '#inicio' : LINKS.inicio}"><span>EZNOOR.</span></a>
    <div class="icons">${redes().concat([['mail', tx('contact.email'), 'mailto:' + SITE.correo]]).map(r => `<a href="${esc(r[2])}" ${r[0]==='mail' ? '' : 'target="_blank" rel="noopener"'} aria-label="${esc(r[1])}">${ico(r[0])}</a>`).join('')}</div></div>
    <div class="flinks"><a href="${LINKS.politicas}">${esc(tx('foot.policy'))}</a></div>
    <small>© ${new Date().getFullYear()} Eznoor Photography · ${esc(L(SITE.ubicacion))}</small></div></footer>`;
  const fab = $('#fab'); fab.href = wa(tx('wa.generic')); fab.textContent = tx('wa.btn');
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
