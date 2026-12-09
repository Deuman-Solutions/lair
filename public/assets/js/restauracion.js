// Comportamiento de la página restauracion.html (antes estaba en línea en el HTML).
// Control de comparadores Antes / Después
document.querySelectorAll('.range-slider').forEach(slider => {
  slider.addEventListener('input', function() {
    const container = this.closest('.comparison-container');
    const beforeLayer = container.querySelector('.comparison-before');
    const handle = container.querySelector('.comparison-handle');
    const val = this.value;
    
    beforeLayer.style.clipPath = `polygon(0 0, ${val}% 0, ${val}% 100%, 0 100%)`;
    handle.style.left = `${val}%`;
  });
});

// Acordeón interactivo para FAQ
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', function() {
    const content = this.querySelector('.faq-content');
    const icon = this.querySelector('.faq-icon');
    const isHidden = content.classList.contains('hidden');
    
    // Cerrar otros
    document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
    document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = 'rotate(0deg)');

    if (isHidden) {
      content.classList.remove('hidden');
      icon.style.transform = 'rotate(180deg)';
    }
  });
});
