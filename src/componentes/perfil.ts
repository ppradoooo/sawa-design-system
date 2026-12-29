import { botonTexto, etiqueta } from './base';
import { cl, esc, icono, ilustracion, imagen, miles, type Foto, type NombreIcono, type NombreIlustracion } from './util';

export interface TarjetaMedalla { nombre: string; texto: string; fecha?: string; dibujo: NombreIlustracion; porGanar?: boolean }
export const tarjetaMedalla = ({ nombre, texto, fecha, dibujo, porGanar }: TarjetaMedalla): string =>
  `<article class="${cl('sw-medalla', porGanar && 'sw-medalla--por-ganar')}">${ilustracion(dibujo)}<div><strong>${esc(nombre)}</strong><p>${esc(texto)}</p>${porGanar ? botonTexto({ texto: 'Ver cómo ganarla' }) : `<small>${esc(fecha ?? '')}</small>`}</div></article>`;

const PASOS = ['Ingresado', 'Confirmado', 'En ruta', 'Entregado'] as const;
export type PasoCanje = (typeof PASOS)[number];
export const pasosCanje = (actual: PasoCanje): string => {
  const a = PASOS.indexOf(actual);
  return `<ol class="sw-canje-pasos">${PASOS.map((p, i) => `<li class="${cl(i <= a && 'hecho', i < a && 'sigue')}"${i === a ? ' aria-current="step"' : ''}><span aria-hidden="true">${icono('listo', 16)}</span>${p}</li>`).join('')}</ol>`;
};

export interface TarjetaCanje { estado: string; titulo: string; texto: string; paso?: PasoCanje; destino?: { nombre: string; direccion: string }; accion?: string }
export const tarjetaCanje = ({ estado, titulo, texto, paso, destino, accion }: TarjetaCanje): string =>
  `<article class="sw-canje"><small>${esc(estado)}</small><h3>${esc(titulo)}</h3><p>${esc(texto)}</p>${paso ? pasosCanje(paso) : ''}${destino ? `<div class="sw-canje__destino">${icono('direccion', 24)}<span><small>Lo enviamos a ${esc(destino.nombre)}</small><strong>${esc(destino.direccion)}</strong></span></div>` : ''}${accion ? botonTexto({ texto: accion }) : ''}</article>`;

export interface Movimiento { titulo: string; detalle: string; puntos: number }
export const movimientos = (lista: Movimiento[]): string =>
  `<ul class="sw-movimientos">${lista.map((m) => `<li><span><strong>${esc(m.titulo)}</strong><small>${esc(m.detalle)}</small></span><b class="${cl(m.puntos > 0 && 'suma')}">${m.puntos > 0 ? '+' : m.puntos < 0 ? '−' : ''}${miles(m.puntos)}</b></li>`).join('')}</ul>`;

export interface Direccion { nombre: string; direccion: string; principal?: boolean }
export const direcciones = (lista: Direccion[]): string =>
  `<ul class="sw-direcciones">${lista.map((d) => `<li>${icono('direccion', 24)}<div><span>${esc(d.nombre)}${d.principal ? etiqueta({ texto: 'Principal', chica: true }) : ''}</span><strong>${esc(d.direccion)}</strong>${d.principal ? '' : botonTexto({ texto: 'Usar como principal' })}</div>${botonTexto({ texto: 'Editar' })}</li>`).join('')}</ul>`;

export interface Notificacion { titulo: string; fecha: string; texto: string; icono: NombreIcono; accion?: string; sinLeer?: boolean; problema?: boolean }
export const notificaciones = (lista: Notificacion[]): string =>
  `<ul class="sw-notificaciones">${lista.map((n) => `<li><span class="${cl('sw-notificaciones__icono', n.problema && 'problema')}">${icono(n.icono, 24)}</span><div><p><strong>${esc(n.titulo)}</strong><small>${esc(n.fecha)}</small></p><p>${esc(n.texto)}</p>${n.accion ? botonTexto({ texto: n.accion }) : ''}</div>${n.sinLeer ? '<span class="sw-notificaciones__punto" role="img" aria-label="Sin leer"></span>' : ''}</li>`).join('')}</ul>`;

export interface Publicacion { fecha: string; titulo: string; texto: string; meGusta: number; comentarios: number; accion?: string; foto?: Foto }
export const publicacion = (p: Publicacion): string =>
  `<article class="sw-publicacion"><div class="sw-publicacion__foto">${imagen(p.foto)}</div><div class="sw-publicacion__texto"><small>${esc(p.fecha)}</small><h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p><div><button type="button" data-sw="me-gusta" aria-pressed="false" aria-label="Me gusta, ${p.meGusta}">${icono('favorito', 20)}<span>${p.meGusta}</span></button><span>${icono('ayuda', 20)}<span class="sw-oculto">Comentarios: </span>${p.comentarios}</span>${p.accion ? botonTexto({ texto: p.accion }) : ''}</div></div></article>`;
