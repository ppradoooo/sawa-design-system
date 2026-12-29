import { cl, esc, icono, pct, type NombreIcono } from './util';

export type TamanoBoton = 'compacto' | 'normal' | 'grande';
export interface Boton {
  texto: string;
  /** principal: azul. borde: blanco con borde. Para el botón de texto usa botonTexto. */
  tipo?: 'principal' | 'borde';
  /** compacto 40, normal 44, grande 52 px de alto. */
  tamano?: TamanoBoton;
  ancho?: boolean;
  icono?: NombreIcono;
  etiqueta?: string;
  deshabilitado?: boolean;
  /** Muestra un círculo que gira y evita que se toque dos veces. */
  cargando?: boolean;
}
export const boton = ({ texto, tipo = 'principal', tamano = 'normal', ancho, icono: ic, etiqueta, deshabilitado, cargando }: Boton): string =>
  `<button type="button" class="${cl('sw-boton', `sw-boton--${tipo}`, tamano !== 'normal' && `sw-boton--${tamano}`, ancho && 'sw-boton--ancho')}"${etiqueta ? ` aria-label="${esc(etiqueta)}"` : ''}${deshabilitado || cargando ? ' disabled' : ''}${cargando ? ' aria-busy="true"' : ''}>${cargando ? '<span class="sw-giro" aria-hidden="true"></span>' : ''}${esc(texto)}${ic && !cargando ? icono(ic, 16) : ''}</button>`;

export interface BotonTexto {
  texto: string;
  /** normal: subrayado. flecha: lleva a un detalle. discreto: gris, para lo menos importante. volver: regresa a la pantalla anterior. */
  forma?: 'normal' | 'flecha' | 'discreto' | 'volver';
  etiqueta?: string;
  deshabilitado?: boolean;
}
export const botonTexto = ({ texto, forma = 'normal', etiqueta, deshabilitado }: BotonTexto): string =>
  `<button type="button" class="${cl('sw-boton-texto', forma !== 'normal' && `sw-boton-texto--${forma}`)}"${etiqueta ? ` aria-label="${esc(etiqueta)}"` : ''}${deshabilitado ? ' disabled' : ''}>${forma === 'volver' ? icono('volver', 24) : ''}<span>${esc(texto)}</span>${forma === 'flecha' ? icono('flecha-derecha', 20) : ''}</button>`;

export interface BotonIcono {
  icono: NombreIcono;
  /** Obligatoria: es lo único que escucha quien usa un lector de pantalla. */
  etiqueta: string;
  /** Círculo blanco, para usar sobre una foto. */
  sobreFoto?: boolean;
  deshabilitado?: boolean;
}
export const botonIcono = ({ icono: ic, etiqueta, sobreFoto, deshabilitado }: BotonIcono): string =>
  `<button type="button" class="${cl('sw-boton-icono', sobreFoto && 'sw-boton-icono--sobre-foto')}" aria-label="${esc(etiqueta)}"${deshabilitado ? ' disabled' : ''}>${icono(ic, 24)}</button>`;

interface DatosCampo { id: string; etiqueta: string; valor?: string; ejemplo?: string; ayuda?: string; error?: string; deshabilitado?: boolean }
const partes = ({ id, ayuda, error, deshabilitado }: DatosCampo) => ({
  atributos: `id="${esc(id)}"${error || ayuda ? ` aria-describedby="${esc(id)}-nota"` : ''}${error ? ' aria-invalid="true"' : ''}${deshabilitado ? ' disabled' : ''}`,
  nota: error ? `<p class="sw-campo__error" id="${esc(id)}-nota" role="alert">${esc(error)}</p>` : ayuda ? `<p class="sw-campo__ayuda" id="${esc(id)}-nota">${esc(ayuda)}</p>` : '',
});
export interface Campo extends DatosCampo { tipo?: 'text' | 'email' | 'tel' }
export const campo = (d: Campo): string => {
  const { atributos, nota } = partes(d);
  return `<div class="sw-campo"><label for="${esc(d.id)}">${esc(d.etiqueta)}</label><input ${atributos} type="${d.tipo ?? 'text'}" value="${esc(d.valor ?? '')}" placeholder="${esc(d.ejemplo ?? '')}">${nota}</div>`;
};
export interface AreaTexto extends DatosCampo { lineas?: number }
export const areaTexto = (d: AreaTexto): string => {
  const { atributos, nota } = partes(d);
  return `<div class="sw-campo"><label for="${esc(d.id)}">${esc(d.etiqueta)}</label><textarea ${atributos} rows="${d.lineas ?? 2}" placeholder="${esc(d.ejemplo ?? '')}">${esc(d.valor ?? '')}</textarea>${nota}</div>`;
};

export interface Buscador { id: string; etiqueta: string; ejemplo: string }
export const buscador = ({ id, etiqueta, ejemplo }: Buscador): string =>
  `<div class="sw-buscador"><label class="sw-oculto" for="${esc(id)}">${esc(etiqueta)}</label>${icono('buscar', 20)}<input id="${esc(id)}" type="search" placeholder="${esc(ejemplo)}"></div>`;

export interface Ordenar { etiqueta: string; opciones: string[]; elegida?: number }
export const ordenar = ({ etiqueta, opciones, elegida = 0 }: Ordenar): string =>
  `<label class="sw-ordenar" data-sw="ordenar"><span>${esc(etiqueta)}</span><strong>${esc(opciones[elegida])}</strong>${icono('desplegar', 20)}<select aria-label="${esc(etiqueta)}">${opciones.map((o, i) => `<option${i === elegida ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;

/** Muestra los seis números del código. */
export const codigo = (numeros: string): string =>
  `<div class="sw-codigo" role="img" aria-label="Código de seis números">${Array.from({ length: 6 }, (_, i) => `<span>${esc(numeros[i] ?? '')}</span>`).join('')}</div>`;

export interface Opciones { etiqueta: string; opciones: string[]; elegida?: number; deshabilitado?: boolean }
const grupo = (clase: string, { etiqueta, opciones, elegida = 0, deshabilitado }: Opciones): string =>
  `<div class="${clase}" role="group" aria-label="${esc(etiqueta)}" data-sw="elegir">${opciones.map((o, i) => `<button type="button" aria-pressed="${i === elegida}"${deshabilitado ? ' disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
export const filtros = (o: Opciones): string => grupo('sw-filtros', o);
export const pestanas = (o: Opciones): string => grupo('sw-pestanas', o);
export const segmentado = (o: Opciones): string => grupo('sw-segmentado', o);
export const apariencia = (o: Opciones): string => grupo('sw-apariencia', o);

export interface Interruptor { texto: string; activo?: boolean; deshabilitado?: boolean }
export const interruptor = ({ texto, activo = false, deshabilitado }: Interruptor): string =>
  `<button type="button" role="switch" class="sw-interruptor" aria-checked="${activo}" data-sw="interruptor"${deshabilitado ? ' disabled' : ''}><strong>${esc(texto)}</strong><span class="sw-interruptor__via"><span></span></span></button>`;

export interface Etiqueta { texto: string; chica?: boolean }
export const etiqueta = ({ texto, chica }: Etiqueta): string =>
  `<span class="${cl('sw-etiqueta', chica && 'sw-etiqueta--chica')}">${esc(texto)}</span>`;

export interface Avatar { iniciales: string; tipo?: 'normal' | 'menu' | 'propio' }
export const avatar = ({ iniciales, tipo = 'normal' }: Avatar): string =>
  `<span class="${cl('sw-avatar', tipo !== 'normal' && `sw-avatar--${tipo}`)}">${esc(iniciales)}</span>`;

export const contador = (n: number): string => (n > 0 ? `<span class="sw-contador" aria-hidden="true">${n}</span>` : '');

export interface Desplegable { titulo: string; detalle?: string; contenido: string; abierto?: boolean }
export const desplegable = ({ titulo, detalle = '', contenido, abierto }: Desplegable): string =>
  `<details class="sw-desplegable"${abierto ? ' open' : ''}><summary><span>${esc(titulo)}</span><small>${esc(detalle)}</small>${icono('desplegar', 24)}</summary><div>${esc(contenido)}</div></details>`;

export interface Barra {
  avance: number;
  /** fina 6, en tarjetas y ranking. normal 8. gruesa 12, en el detalle. */
  tamano?: 'fina' | 'normal' | 'gruesa';
  /** Pista blanca, para usar sobre un fondo de color. */
  sobreColor?: boolean;
  otros?: boolean;
}
/** Decorativa: el avance siempre va también en un texto. */
export const barra = ({ avance, tamano = 'normal', sobreColor, otros }: Barra): string =>
  `<span class="${cl('sw-barra', tamano !== 'normal' && `sw-barra--${tamano}`, sobreColor && 'sw-barra--sobre-color', otros && 'sw-barra--otros')}" aria-hidden="true"><span style="width:${pct(avance)}%"></span></span>`;

export interface PuntosClientes { hechos: number; total: number }
export const puntosClientes = ({ hechos, total }: PuntosClientes): string =>
  `<span class="sw-clientes" aria-hidden="true">${Array.from({ length: total }, (_, i) => `<span${i < hechos ? ' class="hecho"' : ''}></span>`).join('')}</span>`;
