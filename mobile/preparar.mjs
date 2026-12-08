// Monta a pasta www do app a partir dos mesmos arquivos publicados no site.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';

const site = '../public/acheiaventura-assets';
const www = 'www/acheiaventura-assets';
if (!existsSync(`${site}/app/navegar/mapas/serra.pmtiles`)) throw new Error('Falta o mapa serra.pmtiles (automação "Mapa offline").');

rmSync('www', { recursive: true, force: true });
mkdirSync(www, { recursive: true });
for (const item of ['achei-aventura-logo.png', 'style.css', 'malakoff', 'nove-colonias', 'routes', 'app'])
  cpSync(`${site}/${item}`, `${www}/${item}`, { recursive: true });
rmSync(`${www}/app/sw.js`);
rmSync(`${www}/app/navegar/sw.js`);

await build({ entryPoints: ['src/native.js'], bundle: true, minify: true, outfile: 'www/native.js',
  define: { __VERSAO__: JSON.stringify(String(Date.now())) } });

for (const pagina of ['app/index.html', 'app/navegar/index.html']) {
  const arquivo = `${www}/${pagina}`;
  const html = readFileSync(arquivo, 'utf8');
  const novo = html.replace('</head>', '<script src="/native.js"></script></head>');
  if (novo === html) throw new Error('Não achei </head> em ' + pagina);
  writeFileSync(arquivo, novo);
}
writeFileSync('www/index.html', '<!doctype html><meta charset="utf-8"><title>Achei Aventura</title><script>location.replace("/acheiaventura-assets/app/index.html")</script>');
console.log('www pronta');
