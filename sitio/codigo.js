/** Arma el HTML y el CSS de una pieza tal como se ve, para copiarlos sin TypeScript. */
import estilos from '../src/estilos.css?raw';
import colores from '../src/tokens/tokens.css?raw';

const FUENTES = "@import url('https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400;600;700&family=Lato:wght@400;700&display=swap');";
const limpio = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@import[^;]+;/g, '');

/** Separa el CSS en reglas, con las de adentro de cada @media. */
const leer = (css) => {
  const reglas = []; let i = 0;
  while (i < css.length) {
    const abre = css.indexOf('{', i);
    if (abre < 0) break;
    let nivel = 1, j = abre + 1;
    while (nivel) { if (css[j] === '{') nivel++; if (css[j] === '}') nivel--; j++; }
    const cabeza = css.slice(i, abre).trim(), cuerpo = css.slice(abre + 1, j - 1);
    reglas.push(/^@(media|container)/.test(cabeza) ? { cabeza, reglas: leer(cuerpo) } : { cabeza, cuerpo: cuerpo.trim() });
    i = j;
  }
  return reglas;
};
const partir = (texto) => {
  const partes = []; let nivel = 0, desde = 0;
  [...texto].forEach((c, k) => { if ('(['.includes(c)) nivel++; if (')]'.includes(c)) nivel--; if (c === ',' && !nivel) { partes.push(texto.slice(desde, k)); desde = k + 1; } });
  return [...partes, texto.slice(desde)].map((p) => p.trim());
};
const REGLAS = leer(limpio(estilos));
const VARIABLES = leer(limpio(colores));

/** Quita del selector lo que solo sirve en esta documentación. */
const sinSimular = (s) => s.replace(/, \.sw-simula-[\w-]+ \*/g, '').replace(/:is\((:[\w-]+)\)/g, '$1');
/** Deja el selector sin estados, para saber si la pieza podría usarlo. */
const enReposo = (s) => s
  .replace(/\[data-tema='oscuro'\] /, '')
  .replace(/:not\((:disabled|\[aria-|:hover)[^)]*\)/g, '')
  .replace(/\[(aria-pressed|aria-checked|aria-invalid|aria-busy|open|data-abierto)[^\]]*\]/g, '')
  .replace(/::[\w-]+/g, '')
  .replace(/:(hover|active|focus-visible|focus-within|disabled)(?![\w-])/g, ':where(*)');
const sirve = (caja, selector) => { try { return !!caja.querySelector(enReposo(selector)); } catch { return true; } };

const escribir = ({ cabeza, cuerpo }, s = '') => `${s}${cabeza} {\n${cuerpo.split(/;(?![^(]*\))/).map((d) => d.trim()).filter(Boolean).map((d) => `${s}  ${d};`).join('\n')}\n${s}}`;

export const cssDe = (html) => {
  const caja = document.createElement('div');
  caja.innerHTML = html;
  const elegir = (reglas) => reglas.flatMap((r) => {
    if (r.reglas) { const dentro = elegir(r.reglas); return dentro.length ? [{ ...r, reglas: dentro }] : []; }
    if (r.cabeza.startsWith('@')) return [r];
    const selectores = partir(r.cabeza).filter((s) => !/^\S*\.sw-simula|^\.sw-simula/.test(s)).map(sinSimular).filter((s) => sirve(caja, s));
    return selectores.length ? [{ cabeza: selectores.join(',\n'), cuerpo: r.cuerpo }] : [];
  });
  let usadas = elegir(REGLAS);
  const texto = JSON.stringify(usadas);
  usadas = usadas.filter((r) => !r.cabeza.startsWith('@keyframes') || new RegExp(`animation[^;]*${r.cabeza.split(' ')[1]}\\b`).test(texto));
  const variables = VARIABLES.map((r) => ({ cabeza: r.cabeza, lineas: r.cuerpo.split(';').map((l) => l.trim()).filter(Boolean) }));
  const nombres = new Set(JSON.stringify(usadas).match(/--sw-[\w-]+/g));
  for (let antes = -1; antes !== nombres.size;) {
    antes = nombres.size;
    variables.forEach((v) => v.lineas.forEach((l) => { const [n, ...valor] = l.split(':'); if (nombres.has(n)) (valor.join(':').match(/--sw-[\w-]+/g) ?? []).forEach((x) => nombres.add(x)); }));
  }
  const cabecera = variables.map((v) => ({ cabeza: v.cabeza, cuerpo: v.lineas.filter((l) => !l.startsWith('--') || nombres.has(l.split(':')[0])).join('; ') })).filter((v) => v.cuerpo);
  return [FUENTES, '/* Colores y medidas que usa esta pieza */', ...cabecera.map((r) => escribir(r)), '/* La pieza */',
    ...usadas.map((r) => (r.reglas ? `${r.cabeza} {\n${r.reglas.map((x) => escribir(x, '  ')).join('\n')}\n}` : /^@keyframes/.test(r.cabeza) ? `${r.cabeza} { ${r.cuerpo} }` : escribir(r)))].join('\n\n');
};

/** Ordena el HTML en líneas, sin agregar espacios donde cambiarían cómo se ve. */
const BLOQUES = new Set(['div', 'section', 'article', 'ul', 'ol', 'li', 'p', 'h1', 'h2', 'h3', 'nav', 'dialog', 'details', 'summary', 'label', 'input', 'textarea']);
export const htmlDe = (html) => {
  const caja = document.createElement('div');
  caja.innerHTML = html;
  const abrir = (e) => e.cloneNode(false).outerHTML.replace(new RegExp(`</${e.localName}>$`), '').replaceAll('=""', (m, k, t) => (/ (alt|value)$/.test(t.slice(0, k)) ? m : ''));
  const linea = (e, s) => {
    const hijos = [...e.childNodes], cerrar = `</${e.localName}>`;
    if (e.localName === 'svg' || !hijos.length) return s + e.outerHTML.replace(/ (hidden|disabled|open|required)=""/g, ' $1');
    if (hijos.some((h) => h.nodeType !== 1) || !hijos.some((h) => BLOQUES.has(h.localName) || h.children.length)) return s + abrir(e) + e.innerHTML + cerrar;
    return `${s}${abrir(e)}\n${hijos.map((h) => linea(h, `${s}  `)).join('\n')}\n${s}${cerrar}`;
  };
  return [...caja.children].map((e) => linea(e, '')).join('\n');
};
