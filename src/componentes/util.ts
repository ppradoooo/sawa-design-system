import { iconos, ilustraciones } from '../tokens/dibujos';

export type NombreIcono = keyof typeof iconos;
export type NombreIlustracion = keyof typeof ilustraciones;

/** Evita que un texto se interprete como HTML. */
export const esc = (t: string | number): string =>
  String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Une clases y descarta las vacías. */
export const cl = (...c: (string | false | undefined)[]): string => c.filter(Boolean).join(' ');

/** Miles con punto: 1.120 */
export const miles = (n: number): string => String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const pct = (n: number): number => Math.max(0, Math.min(100, n));

let serie = 0;
/** Los degradados de un SVG usan id. Cada copia recibe uno propio para no chocar en la página. */
const unico = (svg: string): string => {
  const n = ++serie;
  return svg.replace(/id="([\w-]+)"/g, `id="$1-${n}"`).replace(/url\(#([\w-]+)\)/g, `url(#$1-${n})`)
    .replace(/href="#([\w-]+)"/g, `href="#$1-${n}"`);
};

/** Ícono de línea. Toma el color del texto que lo rodea. */
export const icono = (nombre: NombreIcono, tamano = 24, grosor?: number): string => {
  let s: string = iconos[nombre].replace('<svg ', `<svg class="sw-icono" width="${tamano}" height="${tamano}" aria-hidden="true" `);
  if (grosor) s = s.replace(/stroke-width="[\d.]+"/, `stroke-width="${grosor}"`);
  return s;
};

export const ilustracion = (nombre: NombreIlustracion): string =>
  unico(ilustraciones[nombre]).replace('<svg ', '<svg class="sw-ilustracion" aria-hidden="true" ');

/** Foto real. Los premios siempre llevan una: nunca un dibujo. */
export interface Foto {
  url: string;
  /** Otro encuadre para celular. Se usa en el banner. */
  urlCelular?: string;
  /** El producto solo, sin fondo. Se muestra completo, con aire alrededor. */
  recortada?: boolean;
}
export const imagen = (f?: Foto): string =>
  !f?.url ? '' : `<picture class="${cl('sw-foto', f.recortada && 'sw-foto--recortada')}">${f.urlCelular ? `<source media="(max-width: 767px)" srcset="${esc(f.urlCelular)}">` : ''}<img src="${esc(f.url)}" alt=""></picture>`;
