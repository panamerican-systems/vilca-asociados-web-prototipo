/* ==========================================================================
   JAVASCRIPT EXCLUSIVO DE HOME (video bajo demanda + modales + WhatsApp)
   El menú móvil ya se gestiona en general/js/header.js
   ========================================================================== */
(function () {
  // 1. Carga de video bajo demanda
  const videoBox = document.getElementById('videoBox');
  const videoLoadBtn = document.getElementById('videoLoadBtn');
  if (videoBox && videoLoadBtn) {
    videoLoadBtn.addEventListener('click', () => {
      const ytId = videoBox.dataset.youtubeId;
      if (!ytId) return;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1`;
      iframe.title = '¿Por qué no dejar de invertir en Remates Judiciales?';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      videoBox.innerHTML = '';
      videoBox.appendChild(iframe);
    });
  }

  // 2. Datos de las 4 especialidades
  const SPECIALTY_DATA = {
    'Derecho Civil': {
      phone: '51958504445',
      img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80',
      desc: 'Asesoría y patrocinio en conflictos civiles, elaboración de contratos, protección patrimonial y procesos judiciales.',
      points: [
        'Redacción y revisión de contratos civiles y comerciales.',
        'Procesos de desalojo, reivindicación y otorgamiento de escritura pública.',
        'Sucesiones intestadas, partición de herencias y ejecución de garantías.'
      ]
    },
    'Derecho Penal': {
      phone: '51958504445',
      img: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=900&q=80',
      desc: 'Defensa técnica responsable y estrategia procesal desde la investigación preliminar hasta juicio oral.',
      points: [
        'Representación ante comisarías, Ministerio Público y Poder Judicial.',
        'Defensa en delitos patrimoniales, estafas inmobiliarias y usurpación.',
        'Evaluación de riesgos legales y presentación de denuncias penales.'
      ]
    },
    'Derecho Inmobiliario': {
      phone: '51958504445',
      img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80',
      desc: 'Blindaje legal para compradores, propietarios e inversionistas en operaciones de bienes raíces y remates.',
      points: [
        'Estudio de títulos, cargas, gravámenes y partidas registrales (SUNARP).',
        'Asesoría en compra antes de remate y Remates Judiciales (REMAJU).',
        'Saneamiento físico-legal de terrenos, departamentos y edificaciones.'
      ]
    },
    'Derecho Administrativo': {
      phone: '51958504445',
      img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=80',
      desc: 'Acompañamiento técnico en procedimientos frente a municipalidades y entidades del Estado.',
      points: [
        'Descargos, apelaciones y recursos administrativos.',
        'Licencias, regularizaciones y defensa ante sanciones administrativas.',
        'Procesos contencioso-administrativos.'
      ]
    }
  };

  // 3. Control del Modal
  const modal = document.getElementById('specialtyModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalHeroImg = document.getElementById('modalHeroImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalPoints = document.getElementById('modalPoints');
  const modalFormSpecialtyName = document.getElementById('modalFormSpecialtyName');

  const form = document.getElementById('modalWaForm');
  const nombreInput = document.getElementById('va-nombre');
  const contactoInput = document.getElementById('va-contacto');
  const casoTextarea = document.getElementById('va-caso');
  const nombreMsg = document.getElementById('va-nombre-msg');
  const casoMsg = document.getElementById('va-caso-msg');

  let activeSpecialty = '';

  function openModal(specialtyName) {
    const info = SPECIALTY_DATA[specialtyName];
    if (!info) return;
    activeSpecialty = specialtyName;

    modalHeroImg.src = info.img;
    modalHeroImg.alt = specialtyName;
    modalTitle.textContent = specialtyName;
    modalDesc.textContent = info.desc;
    modalFormSpecialtyName.textContent = specialtyName;

    modalPoints.innerHTML = info.points.map((pt) =>
      `<li>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        <span>${pt}</span>
      </li>`
    ).join('');

    nombreMsg.hidden = true;
    casoMsg.hidden = true;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openModal));
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) closeModal();
  });

  // 4. Validación y envío a WhatsApp + conversión Google Ads
  if (!form) return;
  const nameRegex = /^[\p{L}\s'-]{2,}$/u;
  const urlRegex = /(https?:\/\/|www\.|[a-z0-9-]+\.(com|pe|net|org|io|me|ly)\b)/i;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const nombre = nombreInput.value.trim();
    const contacto = contactoInput.value.trim();
    const caso = casoTextarea.value.trim();

    if (!nameRegex.test(nombre)) {
      nombreMsg.textContent = 'Ingresa un nombre válido (solo letras y espacios).';
      nombreMsg.hidden = false;
      isValid = false;
    } else {
      nombreMsg.hidden = true;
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

    const phone = (SPECIALTY_DATA[activeSpecialty] && SPECIALTY_DATA[activeSpecialty].phone) || '51958504445';
    const lines = [
      `Hola, soy *${nombre}*.`,
      `*Especialidad:* ${activeSpecialty}`,
      contacto ? `*Contacto alternativo:* ${contacto}` : null,
      `*Mi caso:* ${caso}`
    ].filter(Boolean).join('\n');

    window.open(`https://api.whatsapp.com/send/?phone=${phone}&text=${encodeURIComponent(lines)}`, '_blank', 'noopener');
    form.reset();
    closeModal();
  });
})();