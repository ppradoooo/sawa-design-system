import type { Ficha } from '../tipos';
import { botonAyuda } from '../../src/index';

export default {
  nombre: 'Botón de ayuda',
  grupo: 'Navegación',
  funcion: 'botonAyuda',
  resumen: 'Abre la ayuda desde cualquier pantalla del celular.',
  pantallas: ['Inicio', 'en celular'],
  usar: ['Flotando abajo a la derecha, sobre la barra celular.'],
  evitar: ['En computador: la ayuda está en el menú.'],
  propiedades: {},
  ejemplo: { nombre: 'Ejemplo', datos: {} },
  estados: [
    { nombre: 'Normal', detalle: 'Círculo blanco con sombra.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
    { nombre: 'Ayuda abierta', detalle: 'Falta diseñar el chat.', situacion: 'por hacer' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 200, piezas: () => [['Normal', botonAyuda()], ['Foco', `<style>.foco-ayuda button{outline:2px solid currentColor;outline-offset:3px}</style><div class="foco-ayuda">${botonAyuda()}</div>`]] },
  ],
  medidas: [['Tamaño', '54 px'], ['Ícono', '24 px']],
  accesibilidad: ['Lleva la etiqueta «Abrir ayuda».'],
} satisfies Ficha;
