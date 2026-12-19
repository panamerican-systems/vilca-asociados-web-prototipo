(function () {
  const WHATSAPP_PHONE = '51958504445';

  // Carga bajo demanda del iframe de YouTube para no frenar la carga inicial
  const ytBox = document.getElementById('ytContainer');
  const ytBtn = document.getElementById('ytLoadBtn');
  if (ytBox && ytBtn) {
    ytBtn.addEventListener('click', () => {
      const ytId = ytBox.dataset.youtubeId;
      if (!ytId) return;

      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1`;
      iframe.title = '¿Por qué no dejar de invertir en Remates Judiciales?';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';

      ytBox.innerHTML = '';
      ytBox.appendChild(iframe);
    });
  }

  // Pestañas de formularios inteligentes
  const tabRemate = document.getElementById('tabRemate');
  const tabJunta = document.getElementById('tabJunta');
  const formRemate = document.getElementById('formRemate');
  const formJunta = document.getElementById('formJunta');

  function switchTab(isRemate) {
    if (!tabRemate || !tabJunta || !formRemate || !formJunta) return;
    tabRemate.setAttribute('aria-selected', String(isRemate));
    tabJunta.setAttribute('aria-selected', String(!isRemate));
    formRemate.hidden = !isRemate;
    formJunta.hidden = isRemate;
  }

  tabRemate?.addEventListener('click', () => switchTab(true));
  tabJunta?.addEventListener('click', () => switchTab(false));

  // Campo condicional: link o código del remate
  const remDetalleWrap = document.getElementById('remDetalleWrap');
  document.querySelectorAll('input[name="rem-visto"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!remDetalleWrap) return;
      const show = document.querySelector('input[name="rem-visto"]:checked')?.value === 'si';
      remDetalleWrap.hidden = !show;
    });
  });

  function openWhatsApp(lines) {
    const text = encodeURIComponent(lines.filter(Boolean).join('\n'));
    window.open(`https://api.whatsapp.com/send/?phone=${WHATSAPP_PHONE}&text=${text}`, '_blank', 'noopener');
  }

  // Envío Formulario 1: Asesoría para un remate
  formRemate?.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = document.getElementById('remError');
    const nombre = document.getElementById('rem-nombre')?.value.trim() || '';
    const contacto = document.getElementById('rem-contacto')?.value.trim() || '';
    const yaVio = document.querySelector('input[name="rem-visto"]:checked')?.value === 'si';
    const link = document.getElementById('rem-link')?.value.trim() || '';
    const codigo = document.getElementById('rem-codigo')?.value.trim() || '';
    const dudas = document.getElementById('rem-dudas')?.value.trim() || '';

    if (nombre.length < 2) {
      if (err) {
        err.textContent = 'Por favor, ingresa tu nombre para continuar.';
        err.hidden = false;
      }
      return;
    }

    if (yaVio && !link && !codigo) {
      if (err) {
        err.textContent = 'Indica el enlace o el código del remate para ubicarlo en la página.';
        err.hidden = false;
      }
      return;
    }

    if (err) err.hidden = true;

    openWhatsApp([
      `Hola, soy *${nombre}*. Nos encantaría coordinar y me gustaría *asesoría para un remate judicial*.`,
      contacto ? `• Contacto alternativo: ${contacto}` : null,
      yaVio ? '• ¿Ya vio un remate en la página?: Sí' : '• ¿Ya vio un remate en la página?: No, aún estoy buscando',
      yaVio && link ? `• Enlace del remate: ${link}` : null,
      yaVio && codigo ? `• Código del remate: ${codigo}` : null,
      dudas ? `• Mis dudas o preguntas: ${dudas}` : null
    ]);
  });

  // Envío Formulario 2: Junta de capitales
  formJunta?.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = document.getElementById('junError');
    const nombre = document.getElementById('jun-nombre')?.value.trim() || '';
    const contacto = document.getElementById('jun-contacto')?.value.trim() || '';
    const dudas = document.getElementById('jun-dudas')?.value.trim() || '';

    if (nombre.length < 2 || dudas.length < 5) {
      if (err) {
        err.textContent = 'Ingresa tu nombre y escribe al menos una duda o pregunta.';
        err.hidden = false;
      }
      return;
    }

    if (err) err.hidden = true;

    openWhatsApp([
      `Hola, soy *${nombre}*. Me gustaría recibir *información sobre la junta de capitales*.`,
      contacto ? `• Contacto alternativo: ${contacto}` : null,
      `• Mis dudas o preguntas: ${dudas}`
    ]);
  });
})();