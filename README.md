# LAIR

Sitio de descubrimiento para el taller LAIR Carpintería de Autor. Es un sitio estático (HTML, CSS y JS), listo para publicarse en Vercel. Node.js solo se usa en desarrollo, para generar el CSS de Tailwind y para la vista previa local.

## Estructura

```
├── public/                       Lo que se publica (Vercel sirve esta carpeta tal cual)
│   ├── index.html                Inicio
│   ├── muebles-a-medida.html     Catálogo y cotizador
│   ├── melamina-y-otros.html     Línea accesible (melamina, MDF, terciado) y su cotizador
│   ├── restauracion.html         Restauración de muebles antiguos
│   ├── 404.html                  Página de error (Vercel la muestra sola)
│   ├── robots.txt
│   └── assets/
│       ├── css/
│       │   ├── site.css          Estilos propios (se edita a mano)
│       │   └── generado/         CSS de Tailwind de cada página (lo crea npm run build:css; no editar)
│       ├── js/
│       │   ├── site.js           Común: datos de contacto, menú móvil y formularios
│       │   └── <página>.js       Comportamiento propio de cada página (cotizadores, galería, comparadores)
│       ├── img/
│       │   ├── marca/            Logos de LAIR y de Deuman Solutions
│       │   └── <página>/         Fotos de cada página
│       └── icons/                Favicons y manifest
├── tailwind/                     Tema de Tailwind de cada página y el script que genera el CSS
├── design/                       Material de trabajo; el sitio no lo usa y no está en git
│   └── fotos-originales/         Fotos originales de trabajos entregados (versión web en public/assets/img)
├── package.json                  Herramientas de desarrollo (Tailwind y servidor local)
└── vercel.json                   Carpeta publicada, URLs limpias, caché y cabeceras de seguridad
```

## Desarrollo

Requiere Node.js. La primera vez, instala las herramientas:

```
npm install
```

- **Vista previa local:** `npm run dev` y abre http://localhost:8080. Usa URLs limpias (`/restauracion`), igual que Vercel.
- **Después de cambiar clases** en un `.html` o en un `.js`, regenera el CSS y súbelo junto con el cambio:

  ```
  npm run build:css
  ```

  El script genera un CSS por página en `public/assets/css/generado/`, con solo las clases que esa página usa (en su HTML, en `site.js` y en su propio `.js`). También actualiza el `?v=` de las referencias a CSS y JS en los `.html`, para que los visitantes reciban la versión nueva aunque su navegador tenga la anterior en caché.

- **Colores, tipografías y tamaños** del tema están en `tailwind/*.config.js`: `inicio` para la portada y la 404, `catalogo` para Muebles a Medida y Melamina, y `restauracion` para Restauración. Si cambias uno, ejecuta `npm run build:css`.
- **Fotos nuevas:** guárdalas en `public/assets/img/<página>/` con un nombre que diga qué muestran (por ejemplo `cocina-nogal.jpg`). El original va en `design/fotos-originales/`.

## Publicar en Vercel

1. En Vercel, **Add New → Project** e importa el repositorio de GitHub.
2. Deja **Framework Preset: Other**. `vercel.json` ya indica que se publica la carpeta `public/`, y no hay paso de build.
3. **Deploy.** Cada push a `main` vuelve a publicar el sitio.
4. Cuando tengas el dominio, agrégalo en **Settings → Domains** y añade la línea `Sitemap:` en `public/robots.txt`.

## Cambiar los datos de contacto

Actualiza `public/assets/js/site.js` y busca y reemplaza el teléfono o correo en los `.html` de `public/` (incluido `404.html`). Después ejecuta `npm run build:css` para actualizar la versión de `site.js`.
