import { build } from 'esbuild';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const {
  outputFiles: [file],
} = await build({
  entryPoints: ['src/App.tsx'],
  bundle: true,
  write: false,
  minify: true,
  legalComments: 'inline',
  define: { 'process.env.NODE_ENV': '"production"' },
});
const js = file.text.trim(),
  css = (await readFile('src/style.css', 'utf8')).replaceAll('\r\n', '\n');
const hash = (s) => "'sha256-" + createHash('sha256').update(s).digest('base64') + "'";
const policy =
  "default-src 'none'; script-src " +
  hash(js) +
  '; style-src ' +
  hash(css) +
  "; img-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'";
const notices = (await readFile('THIRD_PARTY_NOTICES.txt', 'utf8'))
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;');
const html = `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="${policy}"><title>NutriSmart AI · Menú interactivo</title><style>${css}</style><body><main id="root"></main><script>${js}</script><pre hidden>${notices}</pre></body></html>`;
await mkdir('dist', { recursive: true });
await writeFile('dist/NutriSmart.html', html);
