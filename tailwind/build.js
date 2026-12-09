// Genera el CSS de Tailwind de cada página: npm run build:css
// Ejecútalo después de cambiar clases en los .html o en los .js, y sube el CSS resultante.
const { execFileSync } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const site = path.join(__dirname, '..', 'public');
const outDir = path.join(site, 'assets', 'css', 'generado');

// página → tema (tailwind/<tema>.config.js). El CSS sale en assets/css/generado/<página>.css
const pages = {
  'index.html': 'inicio',
  '404.html': 'inicio',
  'muebles-a-medida.html': 'catalogo',
  'melamina-y-otros.html': 'catalogo',
  'restauracion.html': 'restauracion',
};
const cssName = (page) => (page === 'index.html' ? 'inicio' : page.replace('.html', '')) + '.css';

const cli = require.resolve('tailwindcss/lib/cli.js');
const input = path.join(__dirname, 'input.css');
fs.mkdirSync(outDir, { recursive: true });

for (const [page, theme] of Object.entries(pages)) {
  // Clases que usa la página: su HTML, el JS común y el JS propio de la página (si tiene).
  const content = [path.join(site, page), path.join(site, 'assets/js/site.js')];
  const pageJs = path.join(site, 'assets/js', page.replace('.html', '.js'));
  if (fs.existsSync(pageJs)) content.push(pageJs);

  const tmp = path.join(__dirname, `.tmp-${cssName(page)}.config.js`);
  fs.writeFileSync(tmp,
    `module.exports = ${JSON.stringify({ darkMode: 'class', content, ...require(`./${theme}.config.js`) })};\n` +
    `module.exports.plugins = [require('@tailwindcss/forms'), require('@tailwindcss/container-queries')];\n`);
  const out = path.join(outDir, cssName(page));
  try {
    execFileSync(process.execPath, [cli, '-c', tmp, '-i', input, '-o', out, '--minify'], { stdio: ['ignore', 'ignore', 'pipe'] });
  } finally {
    fs.unlinkSync(tmp);
  }
  console.log(`${page} → assets/css/generado/${cssName(page)} (${(fs.statSync(out).size / 1024).toFixed(1)} KB)`);
}

// Versiona CSS y JS en los .html (?v=<huella del contenido>): Vercel los guarda en caché por un año
// y, al cambiar el archivo, la huella cambia y los visitantes descargan la versión nueva.
const hashOf = (rel) => crypto.createHash('sha256').update(fs.readFileSync(path.join(site, rel))).digest('hex').slice(0, 10);
for (const page of Object.keys(pages)) {
  const file = path.join(site, page);
  const html = fs.readFileSync(file, 'utf8');
  const next = html.replace(/((?:href|src)=")(\/?)(assets\/(?:css|js)\/[^"?]+\.(?:css|js))(?:\?v=[0-9a-f]+)?"/g,
    (m, attr, slash, rel) => `${attr}${slash}${rel}?v=${hashOf(rel)}"`);
  if (next !== html) fs.writeFileSync(file, next);
}
console.log('Referencias a CSS y JS versionadas en los .html.');
