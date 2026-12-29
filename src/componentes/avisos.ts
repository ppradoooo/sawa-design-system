import { botonIcono, botonTexto } from './base';
import { notificaciones, type Notificacion } from './perfil';
import { cl, esc, icono, type NombreIcono } from './util';

const conAccion = (html: string, accion: string) => html.replace('<button ', `<button data-sw="${accion}" `);

export interface PanelNotificaciones { lista: Notificacion[] }
/** En web flota junto al menú. En celular sube desde abajo. */
export const panelNotificaciones = ({ lista }: PanelNotificaciones): string => {
  const n = lista.filter((x) => x.sinLeer).length;
  return `<section class="sw-panel" role="dialog" aria-label="Notificaciones"><div class="sw-panel__cabeza"><div><h2>Notificaciones</h2><p>${n ? `${n} sin leer` : 'Estás al día'}</p></div>${conAccion(botonIcono({ icono: 'cerrar', etiqueta: 'Cerrar notificaciones' }), 'cerrar')}</div>${notificaciones(lista)}<div class="sw-panel__pie">${botonTexto({ texto: 'Ver todas' })}${n ? conAccion(botonTexto({ texto: 'Marcar como leídas' }), 'leidas') : ''}</div></section>`;
};

const ALERTA = { informacion: 'informacion', listo: 'listo', advertencia: 'advertencia', problema: 'problema' } as const satisfies Record<string, NombreIcono>;
export interface Alerta { tipo?: keyof typeof ALERTA; titulo: string; texto?: string; accion?: string; cerrar?: boolean }
/** Queda en la página, junto a lo que explica, hasta que se resuelve o se cierra. */
export const alerta = ({ tipo = 'informacion', titulo, texto, accion, cerrar }: Alerta): string =>
  `<div class="${cl('sw-alerta', tipo !== 'informacion' && `sw-alerta--${tipo}`)}" role="${tipo === 'problema' ? 'alert' : 'status'}">${icono(ALERTA[tipo], 24)}<div class="sw-alerta__texto"><strong>${esc(titulo)}</strong>${texto ? `<p>${esc(texto)}</p>` : ''}${accion ? botonTexto({ texto: accion }) : ''}</div>${cerrar ? conAccion(botonIcono({ icono: 'cerrar', etiqueta: 'Cerrar aviso' }), 'cerrar') : ''}</div>`;

export interface MensajeBreve { texto: string; accion?: string }
export const mensajeBreve = ({ texto, accion }: MensajeBreve): string =>
  `<div class="sw-mensaje" role="status"><span>${esc(texto)}</span>${accion ? `<button type="button">${esc(accion)}</button>` : ''}</div>`;

let reloj: ReturnType<typeof setTimeout> | undefined;
/** Muestra el mensaje abajo y lo quita solo: a los 3,2 segundos, u 8 si tiene acción. */
export const mostrarMensaje = (datos: MensajeBreve, alTocar?: () => void): void => {
  clearTimeout(reloj);
  document.querySelector('.sw-mensaje-lugar')?.remove();
  const lugar = document.createElement('div');
  lugar.className = 'sw-mensaje-lugar';
  lugar.innerHTML = mensajeBreve(datos);
  lugar.querySelector('button')?.addEventListener('click', () => { lugar.remove(); alTocar?.(); });
  document.body.append(lugar);
  reloj = setTimeout(() => lugar.remove(), datos.accion ? 8000 : 3200);
};

export interface Vacio { titulo: string; texto?: string; accion?: string }
export const vacio = ({ titulo, texto, accion }: Vacio): string =>
  `<div class="sw-vacio"><h3>${esc(titulo)}</h3>${texto ? `<p>${esc(texto)}</p>` : ''}${accion ? botonTexto({ texto: accion }) : ''}</div>`;

export interface Cargando { forma?: 'tarjeta' | 'lista' | 'texto'; etiqueta?: string }
export const cargando = ({ forma = 'tarjeta', etiqueta = 'Cargando' }: Cargando = {}): string => {
  const linea = (ancho: number) => `<i style="width:${ancho}%"></i>`;
  const dentro = forma === 'tarjeta' ? `<b></b>${linea(70)}${linea(45)}${linea(90)}`
    : forma === 'lista' ? Array.from({ length: 3 }, (_, i) => `<div><b></b><span>${linea(60 - i * 8)}${linea(90 - i * 10)}</span></div>`).join('')
      : `${linea(90)}${linea(100)}${linea(60)}`;
  return `<div class="sw-cargando sw-cargando--${forma}" role="status"><span class="sw-oculto">${esc(etiqueta)}</span>${dentro}</div>`;
};
