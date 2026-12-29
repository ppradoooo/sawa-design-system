import { barra, boton, botonTexto } from './base';
import { cl, esc, icono, imagen, miles, type Foto } from './util';

const CONFETI: [number, number, string, number, boolean?][] = [
  [8, 20, '#F5A463', 20, true], [17, 62, '#FFCDA2', -30], [24, 14, '#8DB7DB', 50], [12, 86, '#BDB1E6', 10, true], [30, 76, '#F5A463', -60], [35, 30, '#F5A463', 15],
  [66, 18, '#FFCDA2', -20, true], [72, 70, '#8DB7DB', 40], [78, 34, '#BDB1E6', 70], [86, 12, '#F5A463', -35, true], [90, 58, '#F5A463', 25], [82, 88, '#FFCDA2', -50],
];
export interface Celebracion {
  id: string; destacado: string; titulo: string; texto: string; accion: string; salida: string;
  /** Muestra una cifra de puntos o, si no hay, la foto del premio. */
  puntos?: number; foto?: Foto;
}
/** Se abre con abrirVentana(id). */
export const celebracion = (c: Celebracion): string =>
  `<dialog class="sw-ventana sw-ventana--celebracion" id="${esc(c.id)}" aria-labelledby="${esc(c.id)}-t"><div class="sw-celebra">${CONFETI.map(([x, y, color, giro, redondo]) => `<i style="left:${x}%;top:${y}%;background:${color};transform:rotate(${giro}deg)"${redondo ? ' class="redondo"' : ''}></i>`).join('')}<div class="sw-celebra__centro">${c.puntos ? `<strong>+${c.puntos}</strong><span>puntos</span>` : imagen(c.foto)}</div></div><h2 id="${esc(c.id)}-t"><strong>${esc(c.destacado)}</strong><br>${esc(c.titulo)}</h2><p>${esc(c.texto)}</p>${boton({ texto: c.accion, tamano: 'grande', ancho: true })}<span data-sw="cerrar">${botonTexto({ texto: c.salida })}</span></dialog>`;

export interface ConfirmarCanje { id: string; premio: string; detalle: string; lugar: string; direccion: string; ciudad: string; condiciones: string; foto: Foto }
export const confirmarCanje = (c: ConfirmarCanje): string =>
  `<dialog class="sw-ventana sw-ventana--tarea" id="${esc(c.id)}" aria-labelledby="${esc(c.id)}-t"><div class="sw-confirmar__premio"><span>${imagen(c.foto)}</span><div><h2 id="${esc(c.id)}-t">¿Canjear ${esc(c.premio)}?</h2><p>${esc(c.detalle)}</p></div></div><section class="sw-confirmar__destino" aria-label="Dirección de entrega"><p>${icono('direccion', 24)}<span>Lo enviamos a <strong>${esc(c.lugar)}</strong></span></p><strong>${esc(c.direccion)}</strong><span>${esc(c.ciudad)}</span>${boton({ texto: 'Cambiar o agregar dirección', tipo: 'borde', tamano: 'grande', ancho: true })}</section><p class="sw-confirmar__condiciones">${esc(c.condiciones)}</p>${boton({ texto: `Canjear y enviar a ${c.lugar}`, tamano: 'grande', ancho: true })}<span data-sw="cerrar">${boton({ texto: 'Seguir juntando', tipo: 'borde', tamano: 'grande', ancho: true })}</span></dialog>`;

export interface PremioAgotado {
  id: string; titulo: string;
  /** Lo que la persona necesita saber primero: que no perdió sus puntos. */
  mensaje: string;
  etiqueta?: string;
  /** Foto del premio agotado. No se usa con `varios`. */
  foto?: Foto;
  /** Otros premios que le alcanzan, hasta tres. Cada uno lleva a confirmar su canje. */
  alcanzan?: { nombre: string; puntos: number; foto: Foto }[];
  /** Si no le alcanza ninguno: el más cercano. */
  cercano?: { nombre: string; avance: number; mensaje: string; foto: Foto };
  /** Si canjeaba varios: cuáles siguen y cuál se agotó. */
  varios?: { nombre: string; puntos: number; foto: Foto; agotado?: boolean }[];
  /** Si se agotó solo un color. */
  colores?: { nombre: string; muestra: string; agotado?: boolean }[];
  /** Botón principal. Con `alcanzan` no hace falta. */
  accion?: string;
  /** Texto del aviso antes y después de pedirlo. */
  aviso?: string; avisado?: string;
  salida: string;
}
/** Se abre con abrirVentana(id). Aparece al confirmar, si el premio ya no está. */
export const premioAgotado = (a: PremioAgotado): string => {
  const mini = (foto: Foto, agotado = false) => `<span class="${cl('sw-agotado__mini', agotado && 'sw-agotado--gris')}">${imagen(foto)}</span>`;
  const fila = (foto: Foto, dentro: string, agotado = false) => `<li class="${agotado ? 'agotado' : ''}">${mini(foto, agotado)}${dentro}</li>`;
  const detalle = a.alcanzan ? `<h3>Estos también te alcanzan</h3><ul>${a.alcanzan.slice(0, 3).map((p) => `<li><button type="button" aria-label="Canjear ${esc(p.nombre)} por ${miles(p.puntos)} puntos">${mini(p.foto)}<span><strong>${esc(p.nombre)}</strong><small>${miles(p.puntos)} puntos</small></span>${icono('adelante', 20)}</button></li>`).join('')}</ul>`
    : a.cercano ? `<h3>El más cercano para ti</h3><ul>${fila(a.cercano.foto, `<span><strong>${esc(a.cercano.nombre)}</strong>${barra({ avance: a.cercano.avance })}<small>${esc(a.cercano.mensaje)}</small></span>`)}</ul>`
      : a.varios ? `<ul>${a.varios.map((p) => fila(p.foto, `<span><strong>${esc(p.nombre)}</strong><small>${p.agotado ? 'Agotado' : 'Listo para canjear'}</small></span>${p.agotado ? `<s>${miles(p.puntos)}</s>` : `<strong>${miles(p.puntos)}</strong>`}`, p.agotado)).join('')}</ul>`
        : a.colores ? `<div class="sw-agotado__colores">${a.colores.map((c) => `<span class="${c.agotado ? 'agotado' : ''}"><i style="background:${esc(c.muestra)}"></i><strong>${esc(c.nombre)}</strong><small>${c.agotado ? 'Agotado' : 'Disponible'}</small></span>`).join('')}</div>` : '';
  const { aviso = 'Avísame cuando vuelva', avisado = 'Te avisaremos cuando vuelva' } = a;
  return `<dialog class="sw-ventana sw-ventana--tarea sw-agotado" id="${esc(a.id)}" aria-labelledby="${esc(a.id)}-t"><button type="button" class="sw-boton-icono sw-agotado__cerrar" data-sw="cerrar" aria-label="Cerrar">${icono('cerrar', 24)}</button>${a.foto && !a.varios ? `<span class="sw-agotado__foto sw-agotado--gris">${imagen(a.foto)}</span>` : ''}<span class="sw-etiqueta sw-etiqueta--chica">${esc(a.etiqueta ?? 'Agotado')}</span><h2 id="${esc(a.id)}-t">${esc(a.titulo)}</h2><p>${esc(a.mensaje)}</p>${detalle}${a.accion ? boton({ texto: a.accion, tamano: 'grande', ancho: true }) : ''}<button type="button" class="sw-boton sw-boton--borde sw-boton--ancho sw-aviso" data-sw="aviso" aria-pressed="false"><span>${esc(aviso)}</span><span>${icono('listo', 20)}${esc(avisado)}</span></button>${botonTexto({ texto: a.salida })}</dialog>`;
};

export const abrirVentana = (id: string): void => {
  const v = document.getElementById(id);
  if (v instanceof HTMLDialogElement && !v.open) v.showModal();
};
