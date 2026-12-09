// Comportamiento de la página melamina-y-otros.html (antes estaba en línea en el HTML).
    // Visor de la galería de trabajos entregados
    const viewer = document.getElementById('gallery-viewer');
    document.querySelectorAll('.gallery-open').forEach(btn => {
      btn.addEventListener('click', () => {
        const img = btn.querySelector('img');
        document.getElementById('gallery-img').src = img.src;
        document.getElementById('gallery-img').alt = img.alt;
        document.getElementById('gallery-caption').textContent = btn.dataset.caption;
        viewer.showModal();
      });
    });
    document.getElementById('gallery-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });

    // Cotizador de Melamina y Otros
    let selectedFurniture = null;
    let selectedWood = null;

    const largoInput = document.getElementById('dim-largo');
    const anchoInput = document.getElementById('dim-ancho');
    const altoInput = document.getElementById('dim-alto');
    const finishRadios = document.querySelectorAll('input[name="finish"]');
    const services = [
      { el: document.getElementById('srv-install'), name: 'Instalación' },
      { el: document.getElementById('srv-render'), name: 'Diseño 3D' },
      { el: document.getElementById('srv-hardware'), name: 'Cierre suave' },
    ];

    const ACTIVE = ['bg-[#132742]', 'text-white', 'border-[#f3bd7b]'];
    const IDLE = ['bg-[#fff1e7]', 'text-[#00122a]', 'border-[#e6d7cc]'];
    function setActive(group, btn) {
      group.forEach(b => {
        const on = b === btn;
        b.classList.remove(...(on ? IDLE : ACTIVE));
        b.classList.add(...(on ? ACTIVE : IDLE));
        b.setAttribute('aria-pressed', String(on));
        b.querySelector('.font-headline-sm').classList.toggle('text-[#f3bd7b]', on);
        b.querySelector('.font-body-sm').classList.toggle('text-[#d5e3ff]/80', on);
      });
    }

    const furnitureButtons = [...document.querySelectorAll('.furniture-opt')];
    function selectFurniture(btn) {
      setActive(furnitureButtons, btn);
      // Medidas típicas del tipo elegido: también sirven de referencia para el precio base.
      selectedFurniture = {
        name: btn.querySelector('.font-headline-sm').textContent.trim(),
        basePrice: parseFloat(btn.dataset.base),
        l: parseFloat(btn.dataset.l), w: parseFloat(btn.dataset.w), h: parseFloat(btn.dataset.h),
      };
      largoInput.value = btn.dataset.l;
      anchoInput.value = btn.dataset.w;
      altoInput.value = btn.dataset.h;
      recalculate();
    }
    furnitureButtons.forEach(btn => btn.addEventListener('click', () => selectFurniture(btn)));

    const woodButtons = [...document.querySelectorAll('.wood-opt')];
    function selectWood(btn) {
      setActive(woodButtons, btn);
      selectedWood = {
        name: btn.querySelector('.font-headline-sm').textContent.trim(),
        factor: parseFloat(btn.dataset.factor),
      };
      recalculate();
    }
    woodButtons.forEach(btn => btn.addEventListener('click', () => selectWood(btn)));

    // Los botones del catálogo abren el cotizador con el tipo ya elegido.
    document.querySelectorAll('.quote-this').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = furnitureButtons.find(b => b.dataset.val === btn.dataset.target);
        if (target) selectFurniture(target);
        document.getElementById('cotizador-interactivo').scrollIntoView({ behavior: 'smooth' });
      });
    });

    [largoInput, anchoInput, altoInput].forEach(inp => inp.addEventListener('input', recalculate));
    finishRadios.forEach(radio => radio.addEventListener('change', recalculate));
    services.forEach(s => s.el.addEventListener('change', recalculate));

    function formatCLP(num) {
      return '$ ' + Math.round(num).toLocaleString('es-CL');
    }

    function recalculate() {
      const f = selectedFurniture;
      const largo = parseFloat(largoInput.value) || f.l;
      const ancho = parseFloat(anchoInput.value) || f.w;
      const alto = parseFloat(altoInput.value) || f.h;

      // En tableros el costo crece con la superficie frontal; la profundidad influye menos.
      const frontal = (largo * alto) / (f.l * f.h);
      const depth = 0.8 + 0.2 * (ancho / f.w);
      const sizeMultiplier = Math.max(0.5, Math.min(3, frontal * depth));

      const finish = [...finishRadios].find(r => r.checked);
      const finishAdd = parseFloat(finish.value);
      const finishName = finish.closest('label').querySelector('.font-body-md').textContent.trim();

      const chosen = services.filter(s => s.el.checked);
      const servicesAdd = chosen.reduce((sum, s) => sum + parseFloat(s.el.value), 0);

      const mid = f.basePrice * selectedWood.factor * sizeMultiplier + finishAdd + servicesAdd;

      document.getElementById('summary-furniture').textContent = f.name;
      document.getElementById('summary-wood').textContent = selectedWood.name;
      document.getElementById('summary-dims').textContent = `${largo} x ${ancho} x ${alto} cm`;
      document.getElementById('summary-finish').textContent = finishName;
      document.getElementById('summary-services').textContent = chosen.length ? chosen.map(s => s.name).join(', ') : 'Ninguno';
      document.getElementById('summary-price-range').textContent = `${formatCLP(mid * 0.9)} — ${formatCLP(mid * 1.1)}`;
    }

    selectedWood = { name: woodButtons[0].querySelector('.font-headline-sm').textContent.trim(), factor: parseFloat(woodButtons[0].dataset.factor) };
    setActive(woodButtons, woodButtons[0]);
    selectFurniture(furnitureButtons[0]);

    function quoteLines() {
      const get = id => document.getElementById(id).textContent;
      return `- Tipo: ${get('summary-furniture')}
- Material: ${get('summary-wood')}
- Medidas: ${get('summary-dims')}
- Cantos y tiradores: ${get('summary-finish')}
- Servicios: ${get('summary-services')}
- Rango referencial estimado: ${get('summary-price-range')}`;
    }
    function customer() {
      return {
        name: document.getElementById('cust-name').value.trim() || 'Cliente',
        loc: document.getElementById('cust-location').value.trim() || 'comuna sin indicar',
      };
    }

    document.getElementById('btn-whatsapp').addEventListener('click', () => {
      const { name, loc } = customer();
      const message = `Hola LAIR Carpintería de Autor, mi nombre es ${name} (${loc}).
He generado una cotización desde su web para un mueble de la línea Melamina y Otros:
${quoteLines()}

Me gustaría coordinar la medición o recibir una propuesta.`;
      LAIR.openWhatsApp(message, document.getElementById('quote-feedback'));
    });

    document.getElementById('btn-email').addEventListener('click', () => {
      const { name, loc } = customer();
      const subject = `Cotización Melamina y Otros: ${document.getElementById('summary-furniture').textContent} - ${name}`;
      const body = `Estimado Taller LAIR Carpintería de Autor,

Deseo solicitar una cotización de la línea Melamina y Otros:
- Cliente: ${name} (${loc})
${quoteLines()}

Favor responder con disponibilidad y pasos siguientes.`;
      LAIR.openEmail(subject, body, document.getElementById('quote-feedback'));
    });
