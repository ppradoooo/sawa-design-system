// Prueba miles de pares de colores contra todos los fondos del sistema. Corre con "npm run probar", después de "npm run build".
import { readFileSync } from 'node:fs';
import { coloresMarca, contraste } from '../dist/index.js';
const { color } = JSON.parse(readFileSync('src/tokens/tokens.json', 'utf8'));
const FONDOS = ['pagina', 'superficie', 'superficie-suave', 'superficie-calida', 'celeste-suave', 'celeste-fuerte', 'alerta-listo', 'alerta-problema', 'alerta-advertencia', 'alerta-informacion'];
const PISTAS = ['barra-pista', 'superficie'];
const pasos = [0, 32, 64, 96, 128, 160, 192, 224, 255], h = (n) => n.toString(16).padStart(2, '0');
const lista = pasos.flatMap((r) => pasos.flatMap((g) => pasos.map((b) => `#${h(r)}${h(g)}${h(b)}`)));
const peor = {}; let n = 0;
const medir = (que, valor, minimo) => { if (valor < (peor[que]?.valor ?? 99)) peor[que] = { valor, minimo }; };
for (const principal of lista) for (const acento of lista) {
  n++;
  const c = coloresMarca({ principal, acento });
  for (const modo of ['claro', 'oscuro']) {
    const v = c[modo], de = (k) => color[k].$extensions.modo[modo];
    for (const k of ['accion', 'accion-encima', 'accion-presionado']) medir(`botón ${modo}`, contraste(v['sobre-accion'], v[k]), 4.5);
    for (const f of FONDOS) medir(`enlace ${modo}`, contraste(v['accion-texto'], de(f)), 4.5);
    for (const f of PISTAS) medir(`barra ${modo}`, contraste(v['naranja-claro'], de(f)), 3);
    medir(`borde ${modo}`, contraste(v['accion-borde'], de('superficie')), 3);
    medir(`menú ${modo}`, contraste(v['menu-celular-texto'] ?? de('menu-celular-texto'), v['menu-celular'] ?? de('menu-celular')), 4.5);
    medir(`menú, opción activa ${modo}`, contraste(v['accion-texto'], v['menu-celular-activo']), 4.5);
  }
}
console.log(`${n.toLocaleString('es-CL')} combinaciones`);
const mal = Object.entries(peor).filter(([que, { valor, minimo }]) => { console.log(`${valor >= minimo ? 'bien' : 'MAL '}  ${que}: ${valor.toFixed(2)} (mínimo ${minimo})`); return valor < minimo; });
process.exit(mal.length ? 1 : 0);
