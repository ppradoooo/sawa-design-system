import { avatar, contador, botonTexto } from './base';
import { cl, esc, icono, ilustracion, miles, type NombreIcono, type NombreIlustracion } from './util';

export type Seccion = 'Inicio' | 'Desafíos' | 'Premios' | 'Novedades' | 'Ayuda';
const ICONO: Record<Seccion, NombreIcono> = { Inicio: 'inicio', 'Desafíos': 'desafios', Premios: 'premios', Novedades: 'novedades', Ayuda: 'ayuda' };

export interface MenuWeb {
  activa?: Seccion; abierto?: boolean; sinLeer?: number; puntos: number; puedeCanjear?: boolean;
  persona: string; iniciales: string; cliente: string;
  /** Dirección del logo del cliente. Sin logo queda un espacio marcado. */
  logo?: string;
  /** Blanco por defecto. Con marca usa el color principal del cliente. */
  fondo?: 'blanco' | 'marca';
}
export const menuWeb = (m: MenuWeb): string => {
  const { activa = 'Inicio', abierto = false, sinLeer = 0 } = m;
  const op = (s: Seccion) => `<button type="button" class="sw-menu__opcion"${s === activa ? ' aria-current="page"' : ''}>${icono(ICONO[s], 24)}<span>${s}</span></button>`;
  return `<nav class="${cl('sw-menu', m.fondo === 'marca' && 'sw-menu--marca')}" aria-label="Principal" data-abierto="${abierto}">
  <div class="sw-menu__marca">${m.logo ? `<img src="${esc(m.logo)}" alt="${esc(m.cliente)}">` : '<span class="sw-menu__logo" aria-hidden="true">Logo</span>'}<span><strong>${esc(m.cliente)}</strong><small>by Sawa</small></span></div>
  <div class="sw-menu__lista">${(Object.keys(ICONO) as Seccion[]).map(op).join('')}</div>
  <button type="button" class="sw-menu__opcion sw-menu__avisos"><span class="sw-menu__campana">${icono('notificaciones', 24)}${contador(sinLeer)}</span><span>Notificaciones${sinLeer ? `<span class="sw-oculto">, ${sinLeer} sin leer</span>` : ''}</span></button>
  <button type="button" class="sw-menu__puntos"><strong>${miles(m.puntos)}</strong> <span>puntos</span>${m.puedeCanjear ? '<small>¡Ya puedes canjear!</small>' : ''}</button>
  <button type="button" class="sw-menu__perfil">${avatar({ iniciales: m.iniciales, tipo: 'menu' })}<span><strong>${esc(m.persona)}</strong>Mi perfil</span></button>
  <button type="button" class="sw-menu__abrir" data-sw="menu" aria-expanded="${abierto}" aria-label="${abierto ? 'Cerrar' : 'Abrir'} menú"><span>${icono('adelante', 20)}</span></button>
</nav>`;
};

export const barraCelular = ({ activa = 'Inicio' as Seccion } = {}): string =>
  `<nav class="sw-barra-celular" aria-label="Principal">${(['Inicio', 'Desafíos', 'Premios', 'Novedades'] as Seccion[])
    .map((s) => `<button type="button"${s === activa ? ' aria-current="page"' : ''}>${icono(ICONO[s], 24)}${s}</button>`).join('')}</nav>`;

export const botonAyuda = (): string => `<button type="button" class="sw-ayuda" aria-label="Abrir ayuda">${icono('chat', 24)}</button>`;

export interface Saludo {
  nombre: string; mensaje: string; accion?: string;
  medallas?: { nombre: string; dibujo: NombreIlustracion }[]; resumen?: string; ultima?: string;
}
export const saludo = ({ nombre, mensaje, accion, medallas = [], resumen = '', ultima = '' }: Saludo): string =>
  `<section class="sw-saludo" aria-label="Tu saludo y tus logros"><div><h1>Hola, ${esc(nombre)}</h1><p>${esc(mensaje)}${accion ? ` ${botonTexto({ texto: accion })}` : ''}</p></div>${medallas.length
    ? `<div class="sw-saludo__logros"><p><strong>${esc(resumen)}</strong>${esc(ultima)}</p><div class="sw-saludo__medallas">${medallas.map((m, i) => `<span role="img" aria-label="${esc(m.nombre)}" class="${cl(i === medallas.length - 1 && 'ultima')}">${ilustracion(m.dibujo)}</span>`).join('')}</div>${botonTexto({ texto: 'Ver todo' })}</div>` : ''}</section>`;
