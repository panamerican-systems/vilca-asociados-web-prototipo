/* ==========================================================================
   JAVASCRIPT EXCLUSIVO DE CONTÁCTANOS
   Validación de formulario, conversión Google Ads y envío a WhatsApp
   ========================================================================== */
(function () {
  const PHONE_BY_SPECIALTY = {
      'Remates Judiciales e Inversiones': '51958504445',
      'Zoema Inmobiliaria (Comprar / Vender)': '51958504445',
      'Capacitaciones / Cursos': '51958504445',
      'Derecho Civil': '51958504445',
      'Derecho Penal': '51958504445',
      'Derecho Inmobiliario': '51958504445',
      'Derecho Administrativo': '51958504445',
      'No estoy seguro / Otro tema legal': '51958504445'
    };
  const form = document.getElementById('contactWaForm');
  if (!form) return;

  const nombreInput = document.getElementById('va-nombre');
  const contactoInput = document.getElementById('va-contacto');
  const espSelect = document.getElementById('va-especialidad');
  const casoTextarea = document.getElementById('va-caso');

  const nombreMsg = document.getElementById('va-nombre-msg');
  const espMsg = document.getElementById('va-esp-msg');
  const casoMsg = document.getElementById('va-caso-msg');

  const nameRegex = /^[\p{L}\s'-]{2,}$/u;
  const urlRegex = /(https?:\/\/|www\.|[a-z0-9-]+\.(com|pe|net|org|io|me|ly)\b)/i;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const nombre = nombreInput.value.trim();
    const contacto = contactoInput.value.trim();
    const especialidad = espSelect.value;
    const caso = casoTextarea.value.trim();

    if (!nameRegex.test(nombre)) {
      nombreMsg.textContent = 'Ingresa un nombre válido (solo letras y espacios).';
      nombreMsg.hidden = false;
      isValid = false;
    } else {
      nombreMsg.hidden = true;
    }

    if (!especialidad) {
      espMsg.textContent = 'Selecciona una especialidad para dirigir tu consulta.';
      espMsg.hidden = false;
      isValid = false;
    } else {
      espMsg.hidden = true;
    }

    if (caso.length < 10) {
      casoMsg.textContent = 'Cuéntanos brevemente tu caso (mínimo 10 caracteres).';
      casoMsg.hidden = false;
      isValid = false;
    } else if (urlRegex.test(caso)) {
      casoMsg.textContent = 'Por seguridad no pegues enlaces en el mensaje. Los documentos los revisamos en el chat.';
      casoMsg.hidden = false;
      isValid = false;
    } else {
      casoMsg.hidden = true;
    }

    if (!isValid) return;

    if (typeof gtag === 'function') {
      gtag('event', 'conversion', {
        send_to: 'AW-18534528147/bM8kCOS0mMYdEJPp-YVF'
      });
    }

    const phone = PHONE_BY_SPECIALTY[especialidad] || '51958504445';
    const lines = [
      `Hola, soy *${nombre}*.`,
      `*Especialidad:* ${especialidad}`,
      contacto ? `*Contacto alternativo:* ${contacto}` : null,
      `*Mi caso:* ${caso}`
    ].filter(Boolean).join('\n');

    window.open(`https://api.whatsapp.com/send/?phone=${phone}&text=${encodeURIComponent(lines)}`, '_blank', 'noopener');
    form.reset();
  });
})();