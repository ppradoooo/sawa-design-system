// Revisa que la versión y el historial digan lo mismo. En GitHub, además, que un cambio en el sistema traiga versión nueva.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const version = JSON.parse(readFileSync('package.json', 'utf8')).version;
const ultima = readFileSync('CHANGELOG.md', 'utf8').match(/^## (\d+\.\d+\.\d+)/m)?.[1];
const falla = (t) => { console.error(t); process.exit(1); };
if (version !== ultima) falla(`package.json dice ${version} y CHANGELOG.md dice ${ultima}. Usa "npm run cambio".`);
const base = process.env.BASE;
if (base) {
  const git = (...a) => execFileSync('git', a, { encoding: 'utf8' });
  const tocados = git('diff', '--name-only', `${base}...HEAD`).split('\n').filter((a) => /^(src|sitio\/(fichas|paginas)|AGENTS\.md)/.test(a));
  if (tocados.length && JSON.parse(git('show', `${base}:package.json`)).version === version) falla(`Cambiaron ${tocados.length} archivos sin registrar el cambio. Usa "npm run cambio".`);
}
console.log(`Versión ${version}, registrada en el historial.`);
