/* ==========================================================================
   HEAD COMPARTIDO — VILCA & ASOCIADOS
   Inyecta solo etiquetas 100% coincidentes entre todas las páginas
   ========================================================================== */
(function () {
  const head = document.head;

  function addMeta(name, content) {
    if (head.querySelector(`meta[name="${name}"]`)) return;
    const meta = document.createElement('meta');
    meta.name = name;
    meta.content = content;
    head.appendChild(meta);
  }

  function addLink(attrs) {
    const selector = attrs.href
      ? `link[rel="${attrs.rel}"][href="${attrs.href}"]`
      : `link[rel="${attrs.rel}"]`;
    if (head.querySelector(selector)) return;
    const link = document.createElement('link');
    Object.entries(attrs).forEach(([key, value]) => link.setAttribute(key, value));
    head.appendChild(link);
  }

  // Metadatos comunes
  addMeta('author', 'Panamerican Systems');
  addMeta('robots', 'max-image-preview:large');

  // Favicons
  addLink({
    rel: 'icon',
    href: 'https://vilcayasociados.com/wp-content/uploads/2025/06/cropped-vilca-y-asociados-Artguru-32x32.png',
    sizes: '32x32'
  });
  addLink({
    rel: 'apple-touch-icon',
    href: 'https://vilcayasociados.com/wp-content/uploads/2025/06/cropped-vilca-y-asociados-Artguru-180x180.png'
  });

  // Google Fonts optimizadas
  addLink({ rel: 'preconnect', href: 'https://fonts.googleapis.com' });
  addLink({ rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' });
  addLink({
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap'
  });

  // Google tag (gtag.js) - Analytics & Google Ads preservados
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('set', 'linker', { domains: ['vilcayasociados.com'] });
  window.gtag('config', 'G-J165W24NZ8');
  window.gtag('config', 'AW-18534528147');

  const gtagSrc = 'https://www.googletagmanager.com/gtag/js?id=G-J165W24NZ8';
  if (!head.querySelector(`script[src="${gtagSrc}"]`)) {
    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = gtagSrc;
    head.appendChild(gtagScript);
  }
})();