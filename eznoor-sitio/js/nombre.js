/* Página "El nombre": todo el texto viene de textos.js */
window.pageRender = function(){
  const b = $('#backLink'); if (b) b.href = LINKS.inicio;
  const logo = $('#nameLogo');
  if (logo && !logo.dataset.w) { logo.dataset.w = 1; logo.addEventListener('error', () => { logo.style.display = 'none'; }); }
};
