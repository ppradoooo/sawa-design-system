import type { Ficha } from '../tipos';
import { botonIcono } from '../../src/index';
import { conCursor, conFoco, conPresion } from '../ayuda';

export default {
  nombre: 'Botón de ícono',
  grupo: 'Base',
  funcion: 'botonIcono',
  resumen: 'Una acción muy conocida que se entiende sin texto.',
  pantallas: ['Notificaciones', 'Confirmar', 'Catálogo', 'Bienvenida'],
  usar: ['Para cerrar, volver, enviar o guardar un favorito.', 'Con círculo blanco cuando va sobre una foto.'],
  evitar: ['Íconos que la persona tenga que adivinar: ahí va un botón de texto.'],
  propiedades: {
    icono: {
      descripcion: 'Cuál se muestra.',
      tipo: 'opción',
      opciones: ['cerrar', 'volver', 'favorito', 'enviar', 'pausa'],
      obligatoria: true,
    },
    etiqueta: { descripcion: 'Qué hace. No se ve, pero se escucha.', tipo: 'texto', obligatoria: true },
    sobreFoto: { descripcion: 'Agrega un círculo blanco.', tipo: 'sí o no', porDefecto: 'no' },
    deshabilitado: { descripcion: 'No se puede tocar.', tipo: 'sí o no', porDefecto: 'no' },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { icono: 'cerrar', etiqueta: 'Cerrar', sobreFoto: false, deshabilitado: false } },
  variantes: [
    {
      nombre: 'Sobre una foto',
      datos: { icono: 'favorito', etiqueta: 'Guardar en favoritos', sobreFoto: true },
    },
  ],
  estados: [
    { nombre: 'Normal', detalle: 'Ícono azul, sin fondo.', situacion: 'listo' },
    {
      nombre: 'Con el cursor encima',
      detalle: 'Fondo celeste; si está relleno, un azul más oscuro.',
      situacion: 'listo',
    },
    { nombre: 'Presionado', detalle: 'Un tono más fuerte que con el cursor encima.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
    { nombre: 'Deshabilitado', detalle: 'Atenuado.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 150, piezas: () => [['Normal', botonIcono({ icono: 'cerrar', etiqueta: 'Cerrar' })], ['Con el cursor encima', conCursor(botonIcono({ icono: 'cerrar', etiqueta: 'Cerrar' }))], ['Presionado', conPresion(botonIcono({ icono: 'cerrar', etiqueta: 'Cerrar' }))], ['Foco', conFoco(botonIcono({ icono: 'cerrar', etiqueta: 'Cerrar' }))], ['Deshabilitado', botonIcono({ icono: 'cerrar', etiqueta: 'Cerrar', deshabilitado: true })]] },
  ],
  medidas: [['Tamaño para tocar', '44 px'], ['Ícono', '24 px']],
  accesibilidad: ['La etiqueta es obligatoria.'],
} satisfies Ficha;
