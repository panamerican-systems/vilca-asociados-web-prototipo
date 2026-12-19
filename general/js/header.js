/* ==========================================================================
   HEADER COMPARTIDO — VILCA & ASOCIADOS
   Detecta la ruta base automáticamente (GitHub Pages, Vercel, dominio propio)
   ========================================================================== */
(function () {
  const headerEl = document.getElementById('site-header');
  if (!headerEl) return;

  const scriptSrc = document.currentScript ? document.currentScript.src : '';
  const basePath = scriptSrc ? new URL('../../', scriptSrc).pathname : '/';
  const toUrl = (slug) => (slug ? `${basePath}${slug}/` : basePath);

  headerEl.className = 'site-header';
  headerEl.innerHTML = `
    <div class="container header-inner">
      <a href="${toUrl('')}" class="brand">
        <img src="https://vilcayasociados.com/wp-content/uploads/2025/07/Diseno-sin-titulo-3-300x300.png" alt="Logo Vilca y Asociados" width="48" height="48">
        <span>Vilca &amp; Asociados</span>
      </a>

      <nav aria-label="Navegación principal">
        <ul class="nav-links" id="navLinks">
          <li><a href="${toUrl('')}">Inicio</a></li>
          <li><a href="${toUrl('nosotros')}">Nosotros</a></li>
          <li><a href="${toUrl('zoema')}">Zoema</a></li>
          <li><a href="${toUrl('remates-judiciales')}">Remates judiciales</a></li>
          <li><a href="${toUrl('capacitaciones')}">Capacitaciones</a></li>
          <li><a href="${toUrl('contactanos')}">Contáctanos</a></li>
        </ul>
      </nav>

      <a href="https://api.whatsapp.com/send/?phone=51958504445&text=Hola%2C%20deseo%20agendar%20una%20cita%20con%20Vilca%20y%20Asociados." target="_blank" rel="noopener" class="btn btn--accent header-cta">
        Agenda una cita
      </a>

      <button class="menu-toggle" id="menuToggle" aria-label="Abrir menú" aria-expanded="false">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
    </div>
  `;

  // Marcar enlace activo según la ruta actual
  const normalize = (path) => {
    const clean = (path || '/').replace(/index\.html$/i, '');
    return clean.endsWith('/') ? clean : `${clean}/`;
  };
  const activePath = normalize(window.location.pathname);

  headerEl.querySelectorAll('.nav-links a').forEach((link) => {
    if (normalize(link.getAttribute('href')) === activePath) {
      link.classList.add('active');
    }
  });

  // Menú móvil único (no repetir en cada página)
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }
})();