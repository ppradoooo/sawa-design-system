import type { Ficha } from '../tipos';
import { interruptor } from '../../src/index';
import { conFoco } from '../ayuda';

export default {
  nombre: 'Interruptor',
  grupo: 'Base',
  funcion: 'interruptor',
  ancho: 480,
  resumen: 'Enciende o apaga una preferencia al instante.',
  pantallas: ['Mis datos'],
  usar: ['Cuando el cambio se guarda de inmediato.'],
  evitar: ['Si la persona debe confirmar con un botón.'],
  propiedades: {
    texto: { descripcion: 'Qué se enciende o apaga.', tipo: 'texto', obligatoria: true },
    activo: { descripcion: 'Si parte encendido.', tipo: 'sí o no', porDefecto: 'no' },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { texto: 'Canjear con un toque', activo: true } },
  estados: [
    { nombre: 'Encendido', detalle: 'Fondo azul, círculo a la derecha.', situacion: 'listo' },
    { nombre: 'Apagado', detalle: 'Fondo gris, círculo a la izquierda.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
    { nombre: 'Deshabilitado', detalle: 'Fondo gris y texto suave. No se puede tocar.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 260, piezas: () => [['Encendido', interruptor({ texto: 'Avisos', activo: true })], ['Apagado', interruptor({ texto: 'Avisos' })], ['Foco', conFoco(interruptor({ texto: 'Avisos', activo: true }))], ['Deshabilitado', interruptor({ texto: 'Avisos', deshabilitado: true })]] },
  ],
  medidas: [
    ['Alto para tocar', '56 px'],
    ['Interruptor', '48 x 28 px'],
    ['Círculo', '24 px'],
    ['Letra', 'Lato, 16 px'],
  ],
  accesibilidad: ['Usa `role="switch"` y avisa si está encendido.', 'Al cambiar envía `sw-cambio` con verdadero o falso.'],
} satisfies Ficha;
