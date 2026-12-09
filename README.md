# LAIR

Sitio de descubrimiento para el taller LAIR Carpintería de Autor. Es un sitio estático: no requiere instalación ni compilación. Para verlo, abre `index.html`.

## Estructura

```
├── index.html               Inicio
├── muebles-a-medida.html    Catálogo y cotizador
├── melamina-y-otros.html    Línea accesible (melamina, MDF, terciado) y su cotizador
├── restauracion.html        Restauración de muebles antiguos
├── assets/                  Archivos que usa el sitio
│   ├── css/                 Estilos
│   ├── js/                  Formularios, menú móvil y datos de contacto
│   ├── img/                 Logo web y fotos
│   └── icons/               Favicons y manifest
└── design/                  Material de trabajo; el sitio no lo usa
    ├── logo-final.png       Logo original
    ├── favicon-original.svg
    ├── fotos-sin-usar/
    ├── fotos-originales/    Fotos originales de trabajos entregados (versión web en assets/img)
    └── stitch-mockup/       Mockup original de Stitch
```

## Cambiar los datos de contacto

Actualiza `assets/js/site.js` y busca y reemplaza el teléfono o correo en los tres `.html`.
