// Registra un cambio: sube la versión y lo anota en CHANGELOG.md.
// Uso: npm run cambio -- correccion|mejora|mayor "Corregido: el botón…" "Agregado: …"
import { readFileSync, writeFileSync } from 'node:fs';
const [tipo, ...textos] = process.argv.slice(2);
const TIPOS = { mayor: 0, mejora: 1, correccion: 2 }, GRUPOS = ['Agregado', 'Cambiado', 'Corregido', 'Quitado'];
const cambios = textos.map((t) => t.match(/^(\S+):\s+(.+)$/));
if (!(tipo in TIPOS) || !cambios.length || cambios.some((c) => !c || !GRUPOS.includes(c[1]))) {
  console.error(`Escribe: npm run cambio -- correccion|mejora|mayor "Agregado: qué cambió"\nCada texto parte con ${GRUPOS.join(', ')}.`);
  process.exit(1);
}
const paquete = readFileSync('package.json', 'utf8'), actual = JSON.parse(paquete).version;
const n = actual.split('.').map(Number).map((v, i) => (i === TIPOS[tipo] ? v + 1 : i > TIPOS[tipo] ? 0 : v)).join('.');
const poner = (archivo, texto) => writeFileSync(archivo, texto.replaceAll(`"version": "${actual}"`, `"version": "${n}"`));
poner('package.json', paquete);
const candado = JSON.parse(readFileSync('package-lock.json', 'utf8'));
candado.version = n; candado.packages[''].version = n;
writeFileSync('package-lock.json', `${JSON.stringify(candado, null, 2)}\n`);
const fecha = new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Santiago' }).format(new Date());
const nuevo = `## ${n} · ${fecha}\n\n${GRUPOS.map((g) => [g, cambios.filter((c) => c[1] === g)]).filter(([, l]) => l.length).map(([g, l]) => `### ${g}\n\n${l.map((c) => `- ${c[2]}`).join('\n')}\n`).join('\n')}\n`;
const historial = readFileSync('CHANGELOG.md', 'utf8'), lugar = historial.indexOf('\n## ') + 1;
writeFileSync('CHANGELOG.md', historial.slice(0, lugar) + nuevo + historial.slice(lugar));
console.log(`Versión ${actual} → ${n}. Anotado en CHANGELOG.md.`);
