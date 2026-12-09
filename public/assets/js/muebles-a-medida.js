// Comportamiento de la página muebles-a-medida.html (antes estaba en línea en el HTML).
    // State management for Portfolio Filters
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        // Toggle active visual class
        filterButtons.forEach(b => {
          b.classList.remove('bg-[#00122a]', 'text-[#f3bd7b]', 'border-[#00122a]', 'font-semibold');
          b.classList.add('bg-[#fff8f5]', 'text-[#221a13]', 'border-[#c4c6ce]/60');
        });
        btn.classList.add('bg-[#00122a]', 'text-[#f3bd7b]', 'border-[#00122a]', 'font-semibold');
        btn.classList.remove('bg-[#fff8f5]', 'text-[#221a13]', 'border-[#c4c6ce]/60');

        // Filter cards
        projectCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category.includes(filter)) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

    // Project modal logic
    function openModal(title, wood, dims, desc, loc) {
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-wood').textContent = wood;
      document.getElementById('modal-dims').textContent = dims;
      document.getElementById('modal-desc').textContent = desc;
      document.getElementById('modal-loc').textContent = loc;
      
      const modal = document.getElementById('project-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeModal() {
      const modal = document.getElementById('project-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    // Interactive Estimator Calculation Engine
    let selectedFurniture = { name: 'Mesa de Comedor', basePrice: 650000 };
    let selectedWood = { name: 'Roble', factor: 1.25 };
    
    const furnitureButtons = document.querySelectorAll('.furniture-opt');
    furnitureButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        furnitureButtons.forEach(b => {
          b.classList.remove('bg-[#132742]', 'text-white', 'border-[#f3bd7b]');
          b.classList.add('bg-[#fff1e7]', 'text-[#00122a]', 'border-[#e6d7cc]');
          const title = b.querySelector('.font-headline-sm');
          if (title) title.classList.remove('text-[#f3bd7b]');
          const desc = b.querySelector('.font-body-sm');
          if (desc) desc.classList.remove('text-[#d5e3ff]/80');
        });
        btn.classList.remove('bg-[#fff1e7]', 'text-[#00122a]', 'border-[#e6d7cc]');
        btn.classList.add('bg-[#132742]', 'text-white', 'border-[#f3bd7b]');
        const activeTitle = btn.querySelector('.font-headline-sm');
        if (activeTitle) activeTitle.classList.add('text-[#f3bd7b]');
        const activeDesc = btn.querySelector('.font-body-sm');
        if (activeDesc) activeDesc.classList.add('text-[#d5e3ff]/80');

        selectedFurniture = {
          name: btn.querySelector('.font-headline-sm').textContent.trim(),
          basePrice: parseFloat(btn.getAttribute('data-base'))
        };
        recalculate();
      });
    });

    const woodButtons = document.querySelectorAll('.wood-opt');
    woodButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        woodButtons.forEach(b => {
          b.classList.remove('bg-[#132742]', 'text-white', 'border-[#f3bd7b]');
          b.classList.add('bg-[#fff1e7]', 'text-[#00122a]', 'border-[#e6d7cc]');
          const title = b.querySelector('.font-headline-sm');
          if (title) title.classList.remove('text-[#f3bd7b]');
          const desc = b.querySelector('.font-body-sm');
          if (desc) desc.classList.remove('text-[#d5e3ff]/80');
        });
        btn.classList.remove('bg-[#fff1e7]', 'text-[#00122a]', 'border-[#e6d7cc]');
        btn.classList.add('bg-[#132742]', 'text-white', 'border-[#f3bd7b]');
        const activeTitle = btn.querySelector('.font-headline-sm');
        if (activeTitle) activeTitle.classList.add('text-[#f3bd7b]');
        const activeDesc = btn.querySelector('.font-body-sm');
        if (activeDesc) activeDesc.classList.add('text-[#d5e3ff]/80');

        selectedWood = {
          name: btn.querySelector('.font-headline-sm').textContent.trim(),
          factor: parseFloat(btn.getAttribute('data-factor'))
        };
        recalculate();
      });
    });

    // Inputs listener
    const largoInput = document.getElementById('dim-largo');
    const anchoInput = document.getElementById('dim-ancho');
    const altoInput = document.getElementById('dim-alto');
    const finishRadios = document.querySelectorAll('input[name="finish"]');
    const srvInstall = document.getElementById('srv-install');
    const srvRender = document.getElementById('srv-render');
    const srvHardware = document.getElementById('srv-hardware');

    [largoInput, anchoInput, altoInput].forEach(inp => {
      inp.addEventListener('input', recalculate);
    });

    finishRadios.forEach(radio => {
      radio.addEventListener('change', recalculate);
    });

    [srvInstall, srvRender, srvHardware].forEach(chk => {
      chk.addEventListener('change', recalculate);
    });

    function formatCLP(num) {
      return '$ ' + Math.round(num).toLocaleString('es-CL');
    }

    function recalculate() {
      const largo = parseFloat(largoInput.value) || 200;
      const ancho = parseFloat(anchoInput.value) || 90;
      const alto = parseFloat(altoInput.value) || 76;

      const benchmarkArea = 200 * 90;
      const currentArea = largo * ancho;
      const sizeMultiplier = Math.max(0.7, Math.min(2.5, currentArea / benchmarkArea));

      let finishAdd = 0;
      let finishName = 'Natural Mate';
      finishRadios.forEach(r => {
        if (r.checked) {
          finishAdd = parseFloat(r.value);
          const parentLabel = r.closest('label');
          if (parentLabel) {
            finishName = parentLabel.querySelector('.font-body-md').textContent.trim();
          }
        }
      });

      let servicesAdd = 0;
      let serviceNames = [];
      if (srvInstall.checked) {
        servicesAdd += parseFloat(srvInstall.value);
        serviceNames.push('Instalación');
      }
      if (srvRender.checked) {
        servicesAdd += parseFloat(srvRender.value);
        serviceNames.push('Renders 3D');
      }
      if (srvHardware.checked) {
        servicesAdd += parseFloat(srvHardware.value);
        serviceNames.push('Herrajes Blum');
      }

      const calculatedMid = (selectedFurniture.basePrice * selectedWood.factor * sizeMultiplier) + finishAdd + servicesAdd;
      const lower = calculatedMid * 0.92;
      const upper = calculatedMid * 1.08;

      document.getElementById('summary-furniture').textContent = selectedFurniture.name;
      document.getElementById('summary-wood').textContent = selectedWood.name;
      document.getElementById('summary-dims').textContent = `${largo} x ${ancho} x ${alto} cm`;
      document.getElementById('summary-finish').textContent = finishName;
      document.getElementById('summary-services').textContent = serviceNames.length > 0 ? serviceNames.join(', ') : 'Ninguno';
      document.getElementById('summary-price-range').textContent = `${formatCLP(lower)} — ${formatCLP(upper)}`;
    }

    // Set Initial Active State on first buttons
    if (furnitureButtons[0]) {
      furnitureButtons[0].classList.remove('bg-[#fff1e7]', 'border-[#e6d7cc]');
      furnitureButtons[0].classList.add('bg-[#132742]', 'text-white', 'border-[#f3bd7b]');
      const t = furnitureButtons[0].querySelector('.font-headline-sm');
      if (t) t.classList.add('text-[#f3bd7b]');
      const d = furnitureButtons[0].querySelector('.font-body-sm');
      if (d) d.classList.add('text-[#d5e3ff]/80');
    }
    if (woodButtons[0]) {
      woodButtons[0].classList.remove('bg-[#fff1e7]', 'border-[#e6d7cc]');
      woodButtons[0].classList.add('bg-[#132742]', 'text-white', 'border-[#f3bd7b]');
      const t = woodButtons[0].querySelector('.font-headline-sm');
      if (t) t.classList.add('text-[#f3bd7b]');
      const d = woodButtons[0].querySelector('.font-body-sm');
      if (d) d.classList.add('text-[#d5e3ff]/80');
    }
    recalculate();

    // WhatsApp Direct Action
    document.getElementById('btn-whatsapp').addEventListener('click', () => {
      const name = document.getElementById('cust-name').value.trim() || 'Cliente';
      const loc = document.getElementById('cust-location').value.trim() || 'comuna sin indicar';
      const furniture = document.getElementById('summary-furniture').textContent;
      const wood = document.getElementById('summary-wood').textContent;
      const dims = document.getElementById('summary-dims').textContent;
      const finish = document.getElementById('summary-finish').textContent;
      const services = document.getElementById('summary-services').textContent;
      const price = document.getElementById('summary-price-range').textContent;

      const message = `Hola LAIR Carpintería de Autor, mi nombre es ${name} (${loc}).
He generado una cotización desde su web para un proyecto a medida:
- Tipo: ${furniture}
- Madera: ${wood}
- Dimensiones: ${dims}
- Acabado: ${finish}
- Servicios: ${services}
- Rango referencial estimado: ${price}

Me gustaría coordinar una visita técnica o revisar planos preliminares.`;
      LAIR.openWhatsApp(message, document.getElementById('quote-feedback'));
    });

    // Email Direct Action
    document.getElementById('btn-email').addEventListener('click', () => {
      const name = document.getElementById('cust-name').value.trim() || 'Cliente';
      const loc = document.getElementById('cust-location').value.trim() || 'comuna sin indicar';
      const furniture = document.getElementById('summary-furniture').textContent;
      const subject = `Solicitud Cotización Mueble a Medida: ${furniture} - ${name}`;
      const body = `Estimado Taller LAIR Carpintería de Autor,

Deseo solicitar información y agendar revisión de mi proyecto:
- Cliente: ${name} (${loc})
- Tipo: ${furniture}
- Madera: ${document.getElementById('summary-wood').textContent}
- Dimensiones: ${document.getElementById('summary-dims').textContent}
- Acabado: ${document.getElementById('summary-finish').textContent}
- Servicios: ${document.getElementById('summary-services').textContent}
- Rango referencial estimado: ${document.getElementById('summary-price-range').textContent}

Favor responder con disponibilidad y pasos siguientes.`;
      LAIR.openEmail(subject, body, document.getElementById('quote-feedback'));
    });
