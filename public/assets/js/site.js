// Datos de contacto usados por los formularios y el cotizador.
// Si cambian, actualiza también los enlaces de los .html (buscar y reemplazar).
const LAIR = {
  whatsapp: '56999999999', // solo dígitos, con código de país
  email: 'contacto@laircarpinteria.cl',

  openWhatsApp(message, feedbackEl) {
    const url = `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(message)}`;
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else window.location.href = url; // ventana emergente bloqueada
    showFeedback(feedbackEl, 'Abrimos WhatsApp con tu mensaje. Revísalo y pulsa enviar para que nos llegue.');
  },

  openEmail(subject, body, feedbackEl) {
    const q = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = `mailto:${this.email}?${q}`;
    // Quien usa correo web no tiene app asociada a mailto: se le ofrece Gmail y la dirección.
    const gmail = `https://mail.google.com/mail/?view=cm&to=${this.email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showFeedback(feedbackEl, 'Abrimos tu aplicación de correo con el mensaje listo. Revísalo y pulsa enviar para que nos llegue.', {
      text: `¿No se abrió? Escríbelo en Gmail o envíalo a ${this.email}`,
      href: gmail,
    });
  },
};

function showFeedback(el, message, link) {
  if (!el) return;
  el.textContent = '';
  const p = document.createElement('p');
  p.textContent = message;
  el.appendChild(p);
  if (link) {
    const a = document.createElement('a');
    a.href = link.href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = link.text;
    a.className = 'underline block mt-2 break-words';
    el.appendChild(a);
  }
  el.classList.remove('hidden');
}

// Convierte los campos del formulario en un mensaje legible.
function formToLines(form) {
  const lines = [];
  form.querySelectorAll('[name]').forEach((field) => {
    if (field.type === 'radio' && !field.checked) return;
    let value = field.value.trim();
    if (!value) return;
    if (field.tagName === 'SELECT') value = field.selectedOptions[0].textContent.trim();
    if (field.type === 'radio') value = field.closest('label').textContent.trim();
    lines.push(`${field.dataset.label}: ${value}`);
  });
  return lines;
}

document.querySelectorAll('form[data-contact-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const feedback = form.querySelector('[data-form-feedback]');
    const lines = formToLines(form).join('\n');
    const intro = form.dataset.intro;
    if (event.submitter && event.submitter.dataset.channel === 'email') {
      LAIR.openEmail(form.dataset.subject, `${intro}\n\n${lines}`, feedback);
    } else {
      LAIR.openWhatsApp(`${intro}\n\n${lines}`, feedback);
    }
  });
});

// Menú móvil
const menuButton = document.getElementById('menu-button');
const mobileMenu = document.getElementById('mobile-menu');
if (menuButton && mobileMenu) {
  const setOpen = (open) => {
    mobileMenu.classList.toggle('hidden', !open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.querySelector('span').textContent = open ? 'close' : 'menu';
  };
  menuButton.addEventListener('click', () => setOpen(mobileMenu.classList.contains('hidden')));
  mobileMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
}

// La ficha de proyecto (Muebles a Medida) se cierra con Esc o clic fuera.
const projectModal = document.getElementById('project-modal');
if (projectModal) {
  projectModal.addEventListener('click', (event) => {
    if (event.target === projectModal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
}
