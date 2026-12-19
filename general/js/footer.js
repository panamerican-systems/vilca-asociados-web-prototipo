/* ==========================================================================
   FOOTER COMPARTIDO + BOTÓN FLOTANTE WHATSAPP — VILCA & ASOCIADOS
   Solo sede Arequipa + correo oficial + ruta base automática
   ========================================================================== */
(function () {
  const scriptSrc = document.currentScript ? document.currentScript.src : '';
  const basePath = scriptSrc ? new URL('../../', scriptSrc).pathname : '/';
  const toUrl = (slug) => (slug ? `${basePath}${slug}/` : basePath);

  const footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.className = 'site-footer';
    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <h4 class="footer-title">Vilca &amp; Asociados</h4>
            <p style="font-size:0.94rem; max-width:42ch; margin-bottom:1rem;">
              Estudio jurídico e inmobiliario en Arequipa enfocado en brindar seguridad legal en cada operación patrimonial, proceso judicial y remate.
            </p>
            <p style="font-size:0.9rem;">Av. La Paz 409-A, 3er piso, oficina 301 — Cercado de Arequipa</p>
            <p style="font-size:0.9rem; margin-top:0.35rem;">
              Tel: <a href="tel:+51958504445" style="color:var(--color-accent);">958 504 445</a>
              &nbsp;|&nbsp;
              <a href="mailto:estudiojuridicovilcayasociados@gmail.com" style="color:var(--color-accent);">estudiojuridicovilcayasociados@gmail.com</a>
            </p>
          </div>

          <div>
            <h4 class="footer-title">Enlaces Rápidos</h4>
            <ul class="footer-links">
              <li><a href="${toUrl('nosotros')}">Nosotros</a></li>
              <li><a href="${toUrl('zoema')}">Zoema Inmobiliaria</a></li>
              <li><a href="${toUrl('remates-judiciales')}">Remates Judiciales</a></li>
              <li><a href="${toUrl('capacitaciones')}">Capacitaciones</a></li>
              <li><a href="${toUrl('contactanos')}">Contáctanos</a></li>
            </ul>
          </div>

          <div>
            <h4 class="footer-title">Legal</h4>
            <ul class="footer-links">
              <li><a href="${toUrl('politica-de-privacidad')}">Política de Privacidad</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>&copy; 2026 Vilca y Asociados. Todos los derechos reservados.</span>
          <span>Arequipa, Perú</span>
        </div>
      </div>
    `;
  }

  // Botón flotante nativo de WhatsApp
  if (!document.querySelector('.wa-float')) {
    const waLink = document.createElement('a');
    waLink.href = 'https://api.whatsapp.com/send/?phone=51958504445&text=Hola%2C%20bienvenido%20a%20Vilca%20y%20Asociados.%20Quisiera%20hacer%20una%20consulta.';
    waLink.className = 'wa-float';
    waLink.target = '_blank';
    waLink.rel = 'noopener';
    waLink.setAttribute('aria-label', 'Escribir por WhatsApp');
    waLink.innerHTML = '<svg width="30" height="30" viewBox="0 0 32 32" fill="currentColor"><path d="M16.004 3C8.82 3 3 8.82 3 16.004c0 2.293.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.004 29C23.18 29 29 23.18 29 16.004 29 8.82 23.18 3 16.004 3zm7.62 18.29c-.32.9-1.88 1.72-2.6 1.82-.68.1-1.52.14-2.46-.16-.57-.18-1.3-.42-2.23-.82-3.92-1.69-6.48-5.65-6.68-5.91-.2-.26-1.6-2.13-1.6-4.06 0-1.93 1.01-2.88 1.37-3.27.36-.39.79-.49 1.05-.49h.76c.24 0 .56-.09.88.67.32.77 1.1 2.67 1.2 2.86.1.2.16.42.03.68-.13.26-.2.42-.39.65-.2.23-.41.51-.59.68-.2.2-.4.41-.17.8.23.39 1.02 1.68 2.2 2.72 1.51 1.35 2.78 1.77 3.18 1.97.39.2.62.16.85-.1.23-.26.98-1.14 1.24-1.53.26-.39.52-.33.88-.2.36.13 2.28 1.08 2.67 1.27.39.2.65.29.75.46.1.16.1.94-.22 1.84z"/></svg>';
    document.body.appendChild(waLink);
  }
})();