/** Lista los colores que usa un componente, leídos de sus estilos. Así la documentación nunca queda atrás. */
import estilos from '../src/estilos.css?raw';
import tokens from '../src/tokens/tokens.json';
import * as piezas from '../src/index';

const clases = (t) => [...t.matchAll(/\.([\w-]+)/g)].map((m) => m[1]);
const nombres = (t) => [...t.matchAll(/--sw-color-([\w-]+)/g)].map((m) => m[1]);
const REGLAS = [...estilos.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)]
  .map(([, selector, cuerpo]) => ({ colores: nombres(cuerpo), selectores: selector.split(/,(?![^(]*\))/).filter((s) => !s.includes('sw-simula')).map((s) => {
    const sinNo = s.replace(/:not\([^)]*\)/g, '');
    return { todas: clases(sinNo.replace(/:is\([^)]*\)/g, '')), alguna: [...sinNo.matchAll(/:is\(([^)]*)\)/g)].map((m) => clases(m[1])).filter((a) => a.length) };
  }) })).filter((r) => r.colores.length);

const casos = (f) => [f.ejemplo.datos, ...(f.variantes ?? []).map((v) => ({ ...f.ejemplo.datos, ...v.datos }))];
export const htmlDeFicha = (f, datos = f.ejemplo.datos) => piezas[f.funcion](f.directo ? datos[f.directo] : datos);
export const coloresDe = (f) => {
  const html = casos(f).map((d) => htmlDeFicha(f, d)).join('') + (f.muestras ?? []).flatMap((m) => m.piezas().map((p) => p[1])).join('');
  const tiene = new Set([...html.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)));
  const usa = new Set(['texto', ...nombres(html)]);
  if (/<(button|a|input|textarea|select|summary)\b/.test(html)) usa.add('foco');
  REGLAS.forEach((r) => {
    if (r.selectores.some((s) => s.todas.length + s.alguna.length && s.todas.every((c) => tiene.has(c)) && s.alguna.every((a) => a.some((c) => tiene.has(c))))) r.colores.forEach((c) => usa.add(c));
  });
  return Object.keys(tokens.color).filter((c) => usa.has(c));
};
