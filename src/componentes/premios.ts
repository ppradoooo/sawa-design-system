import { barra, boton, botonTexto } from './base';
import { cl, esc, icono, imagen, miles, type Foto } from './util';

export interface TarjetaProducto {
  nombre: string; categoria: string; puntos: number; puntosAntes?: number; descuento?: number;
  nota?: string; avance: number; favorito?: boolean; foto: Foto;
  /** Sin estado muestra el botón Canjear. Con estado muestra el texto: «Falta poco», «A un desafío», «Llevas 547». */
  estado?: string;
}
export const tarjetaProducto = (p: TarjetaProducto): string => {
  const n = esc(p.nombre);
  return `<article class="sw-producto">${p.descuento ? `<span class="sw-producto__descuento">−${p.descuento}%</span>` : ''}<button type="button" class="sw-producto__ver"><span class="sw-producto__foto">${imagen(p.foto)}</span><strong>${n}</strong><span class="sw-producto__datos"><span>${esc(p.categoria)}</span>${p.nota ? `<span class="sw-producto__nota">${icono('estrella', 16)}<b>${esc(p.nota)}</b></span>` : '<span>Nuevo</span>'}</span></button>${barra({ avance: p.avance, tamano: 'fina' })}<div class="sw-producto__pie"><span class="sw-producto__puntos">${miles(p.puntos)} pts${p.puntosAntes ? ` <s>${miles(p.puntosAntes)}</s>` : ''}</span>${p.estado
    ? `<span class="sw-producto__estado">${esc(p.estado)}</span>`
    : boton({ texto: 'Canjear', tamano: 'compacto', icono: 'canjear', etiqueta: `Canjear ${p.nombre} por ${miles(p.puntos)} puntos` })}</div><button type="button" class="sw-favorito" data-sw="favorito" aria-pressed="${!!p.favorito}" aria-label="Favorito: ${n}">${icono('favorito', 24)}</button></article>`;
};

export interface PremioElegido {
  nombre: string; avance: number; mensaje: string; detalle: string; fondo?: 'durazno' | 'celeste'; foto: Foto;
  /** Ya le alcanza: agrega el botón Canjear. */
  yaAlcanza?: boolean;
}
export const premioElegido = ({ nombre, avance, mensaje, detalle, fondo = 'durazno', foto, yaAlcanza }: PremioElegido): string =>
  `<div class="sw-elegido"><button type="button" class="sw-elegido__ver"><span class="${cl('sw-elegido__foto', `sw-elegido__foto--${fondo}`)}">${imagen(foto)}</span><strong>${esc(nombre)}</strong>${barra({ avance })}<b>${esc(mensaje)}</b><span>${esc(detalle)}</span></button>${yaAlcanza ? boton({ texto: 'Canjear', ancho: true, etiqueta: `Canjear ${nombre}` }) : ''}</div>`;

export interface ElegidosEnInicio { premios: PremioElegido[] }
/** Sección de Inicio. Sin premios, invita a elegir uno. */
export const elegidosEnInicio = ({ premios }: ElegidosEnInicio): string =>
  `<section class="sw-elegidos-inicio"><h2>Tus premios elegidos</h2>${premios.length
    ? `<div>${premios.slice(0, 2).map((p, i) => premioElegido({ fondo: i ? 'celeste' : 'durazno', ...p })).join('')}</div>`
    : `<p>Elige el premio que quieres ganar y te mostraremos cómo llegar.</p>${boton({ texto: 'Elegir un premio', tipo: 'borde', tamano: 'grande' })}`}</section>`;

export interface PremioFijado { nombre: string; avance: number; mensaje: string; foto: Foto }
export interface PremiosElegidos {
  /** Hasta tres. */
  elegidos: PremioFijado[];
  /** Premio que se propone en el primer espacio libre. */
  propuesto?: PremioFijado & { pregunta: string; origen: string };
}
const pin = (nombre: string, puesto: boolean) =>
  `<button type="button" class="sw-pin" data-sw="pin" data-premio="${esc(nombre)}" aria-pressed="${puesto}" aria-label="${puesto ? 'Quitar de mis premios elegidos' : 'Quiero este premio'}: ${esc(nombre)}">${icono('pin', 24)}</button>`;
/** Los premios que la persona eligió, dentro de Favoritos. */
export const premiosElegidos = ({ elegidos, propuesto }: PremiosElegidos): string => {
  const lista = elegidos.slice(0, 3), n = lista.length;
  const fijo = (p: PremioFijado) => `<li class="sw-fijado">${imagen(p.foto)}<strong>${esc(p.nombre)}</strong>${barra({ avance: p.avance, sobreColor: true })}<span>${esc(p.mensaje)}</span>${pin(p.nombre, true)}</li>`;
  const libre = propuesto
    ? `<li class="sw-fijado sw-fijado--propuesto">${imagen(propuesto.foto)}<small>${esc(propuesto.origen)}</small><strong>${esc(propuesto.pregunta)}</strong>${barra({ avance: propuesto.avance })}<span>${esc(propuesto.mensaje)}</span>${botonTexto({ texto: 'Ver otro' })}${pin(propuesto.nombre, false)}</li>`
    : `<li class="sw-fijado--agregar"><button type="button" data-sw="agregar-premio">${icono('agregar', 32)}Agregar otro</button></li>`;
  const silueta = (i: number) => `<li class="${cl('sw-fijado sw-fijado--vacio', (n > 0 || i > 0) && 'sw-fijado--web')}" aria-hidden="true"><b>${icono('premios', 40)}</b><i></i><i></i><i></i></li>`;
  return `<section class="sw-elegidos"><header><h2>Tus premios elegidos</h2><small>${n} de 3</small></header><p>${n ? 'Los premios por los que vas. Se completan con tus puntos.' : `Toca el pin ${icono('pin', 20)} de un premio y aquí verás cuánto avanzas.`}</p><ul data-cantidad="${n}">${lista.map(fijo).join('')}${n < 3 ? libre + Array.from({ length: 2 - n }, (_, i) => silueta(i)).join('') : ''}</ul></section>`;
};
