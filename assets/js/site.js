/* Menu mobile e anno nel footer (prima erano script inline nel layout). */
(function () {
  const burger = document.getElementById('burger');
  const navlinks = document.getElementById('navlinks');
  if (burger && navlinks) {
    const root = document.documentElement;
    const setMenu = (open) => {
      navlinks.classList.toggle('open', open);
      root.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    };
    burger.addEventListener('click', () => setMenu(!navlinks.classList.contains('open')));
    navlinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navlinks.classList.contains('open')) { setMenu(false); burger.focus(); }
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
  }
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

/* Pallino WhatsApp: si nasconde quando la sezione Contatti entra nello schermo. */
(function () {
  const fab = document.querySelector('.wa-float');
  const contatti = document.getElementById('contatti');
  if (!fab || !contatti || !('IntersectionObserver' in window)) return;
  new IntersectionObserver((entries) => {
    entries.forEach((e) => fab.classList.toggle('is-hidden', e.isIntersecting));
  }, { threshold: 0.2 }).observe(contatti);
})();

/* Tracciamento clic di contatto (telefono, WhatsApp, email, Google Maps):
   invia eventi senza cookie a GoatCounter e, quando configurato in _config.yml,
   richiama l'hook di conversione Google Ads (window.fpTrackConversion). */
(function () {
  const detectChannel = (a) => {
    const explicit = a.getAttribute('data-track');
    if (explicit) return explicit;
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (href.startsWith('tel:')) return 'phone';
    if (href.startsWith('https://wa.me/')) return 'whatsapp';
    if (href.startsWith('mailto:')) return 'email';
    if (href.includes('google.com/maps')) return 'maps';
    return '';
  };

  document.addEventListener('click', (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    const channel = detectChannel(a);
    if (!channel) return;

    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({
        path: 'event/click-' + channel,
        title: 'Click ' + channel + ' (' + window.location.pathname + ')',
        event: true
      });
    }
    if (typeof window.fpTrackConversion === 'function') {
      window.fpTrackConversion(channel);
    }
  });
})();
