// Agentik Software SPA - small interactions
(() => {
  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header scroll state
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link, .nav-menu .btn');

  const setMenu = (open) => {
    if (!toggle || !menu) return;
    toggle.classList.toggle('active', open);
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.body.classList.toggle('nav-open', open);
  };

  if (toggle) {
    toggle.addEventListener('click', () => {
      const isOpen = menu && menu.classList.contains('open');
      setMenu(!isOpen);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  // Close menu on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!menu || !toggle) return;
    if (!menu.classList.contains('open')) return;
    const within = menu.contains(e.target) || toggle.contains(e.target);
    if (!within) setMenu(false);
  });

  // Contact form: enhance mailto fallback with subject/body
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      // For static hosting, build a mailto link so it works without a backend.
      e.preventDefault();
      const name = (document.getElementById('name') || {}).value || '';
      const email = (document.getElementById('email') || {}).value || '';
      const message = (document.getElementById('message') || {}).value || '';
      const subject = encodeURIComponent('Nuevo contacto desde agentik.cl');
      const body = encodeURIComponent(
        `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}\n`
      );
      window.location.href = `mailto:contacto@agentik.cl?subject=${subject}&body=${body}`;
    });
  }
})();
