// BUMIRA website interactions - resilient initialization
(function(){
  const $ = (s, root=document) => root.querySelector(s);
  // Navigation is optional; don't let missing menu elements break other features.
  const menuToggle = $('.menu-toggle'), nav = $('.nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.textContent = open ? '✕' : '☰';
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false'); menuToggle.textContent='☰';
    }));
  }
  const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
  document.querySelectorAll('[data-scroll-footer]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault(); const footer = document.getElementById('hubungi-kami-footer');
    if (footer) footer.scrollIntoView({behavior:'smooth', block:'start'});
    nav?.classList.remove('open'); if (menuToggle) {menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';}
  }));
})();
