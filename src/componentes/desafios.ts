import { barra, boton, botonTexto, puntosClientes } from './base';
import { esc, icono, imagen, miles, type Foto } from './util';

export interface Banner {
  tipo?: 'desafio' | 'premio';
  antetitulo: string;
  /** Primera línea: texto normal y luego en negrita. */
  titulo: string; destacado: string;
  segundaLinea?: string; segundoDestacado?: string;
  avance?: number; datos?: string[]; detalle?: string; accion: string; enlace?: string; foto?: Foto;
}
export const banner = (b: Banner): string => {
  const premio = b.tipo === 'premio';
  const titulo = premio
    ? `${esc(b.titulo)} <strong>${esc(b.destacado)}</strong>${b.segundaLinea ? ` ${esc(b.segundaLinea)}` : ''}`
    : `${esc(b.titulo)} <strong>${esc(b.destacado)}</strong>${b.segundaLinea ? `<span>${esc(b.segundaLinea)} <strong class="acento">${esc(b.segundoDestacado ?? '')}</strong></span>` : ''}`;
  return `<section class="sw-banner sw-banner--${premio ? 'premio' : 'desafio'}">${imagen(b.foto)}<div class="sw-banner__velo"></div><div class="sw-banner__texto"><div><p class="sw-banner__tipo">${icono(premio ? 'premio-ganado' : 'desafio-tipo', 20)}${esc(b.antetitulo)}</p><h2>${titulo}</h2>${b.avance === undefined ? '' : `<div class="sw-banner__avance">${barra({ avance: b.avance, sobreColor: true })}<p>${(b.datos ?? []).map((d) => `<span>${esc(d)}</span>`).join('')}</p></div>`}${b.detalle ? `<p class="sw-banner__detalle">${esc(b.detalle)}</p>` : ''}</div><div class="sw-banner__acciones">${boton({ texto: b.accion })}${b.enlace ? botonTexto({ texto: b.enlace }) : ''}</div></div></section>`;
};

export interface TarjetaDesafio {
  titulo: string; puntos: number; datos: [string, string]; accion?: string; foto?: Foto;
  avance?: number; clientes?: { hechos: number; total: number };
}
export const tarjetaDesafio = ({ titulo, puntos, datos, accion = 'Cómo lograrlo', foto, avance, clientes }: TarjetaDesafio): string =>
  `<article class="sw-desafio"><span class="sw-desafio__foto">${imagen(foto)}</span><div class="sw-desafio__texto"><h3><span>${esc(titulo)}</span><span>+${miles(puntos)} <span class="sw-solo-web">puntos</span><span class="sw-solo-celular">pts</span></span></h3><div>${clientes ? puntosClientes(clientes) : barra({ avance: avance ?? 0 })}<p>${datos.map((d) => `<span>${esc(d)}</span>`).join('')}</p></div>${botonTexto({ texto: accion, forma: 'flecha' })}</div></article>`;

export interface AvanceDesafio { titulo: string; plazo: string; avance: number; detalle: string }
export const avanceDesafio = ({ titulo, plazo, avance, detalle }: AvanceDesafio): string =>
  `<section class="sw-avance"><div><h3>${esc(titulo)}</h3><span>${esc(plazo)}</span></div>${barra({ avance, tamano: 'gruesa', sobreColor: true })}<p>${esc(detalle)}</p></section>`;

export const pasos = (lista: { titulo: string; texto: string }[]): string =>
  `<ol class="sw-pasos">${lista.map((p, i) => `<li><span aria-hidden="true">${i + 1}</span><div><strong>${esc(p.titulo)}</strong><p>${esc(p.texto)}</p></div></li>`).join('')}</ol>`;

export interface Carrusel { banners: Banner[]; etiqueta?: string; pausado?: boolean }
/** Banners que avanzan solos cada 6 segundos. El movimiento lo pone `iniciar()`. */
export const carrusel = ({ banners, etiqueta = 'Destacados', pausado = false }: Carrusel): string => {
  const n = banners.length;
  return `<section class="sw-carrusel" data-sw="carrusel" data-pausado="${pausado}" aria-roledescription="carrusel" aria-label="${esc(etiqueta)}"><div class="sw-carrusel__pista">${banners.map((b, i) => `<div role="group" aria-roledescription="lámina" aria-label="${i + 1} de ${n}">${banner(b)}</div>`).join('')}</div>${n > 1 ? `<div class="sw-carrusel__controles"><div role="group" aria-label="Elegir banner">${banners.map((b, i) => `<button type="button" data-sw="lamina" data-lamina="${i}" aria-pressed="${i === 0}" aria-label="Banner ${i + 1}: ${esc(b.antetitulo)}"><span></span></button>`).join('')}</div><button type="button" class="sw-carrusel__pausa" data-sw="pausar" aria-pressed="${pausado}" aria-label="Pausar el movimiento">${icono('pausa', 20)}${icono('reproducir', 20)}</button></div>` : ''}</section>`;
};
