import type { Ficha } from '../tipos';

export default {
  nombre: 'Contador',
  grupo: 'Base',
  funcion: 'contador',
  directo: 'cantidad',
  resumen: 'Avisa cuántas novedades hay sin leer.',
  pantallas: ['Menú'],
  usar: ['Sobre la campana de notificaciones.'],
  evitar: ['Para mostrar puntos u otros números.'],
  propiedades: {
    cantidad: { descripcion: 'Cuántos avisos hay sin leer. Con 0 no se muestra.', tipo: 'número', obligatoria: true },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { cantidad: 2 } },
  estados: [
    { nombre: 'Con avisos', detalle: 'Muestra la cantidad.', situacion: 'listo' },
    { nombre: 'Sin avisos', detalle: 'No se muestra.', situacion: 'listo' },
  ],
  medidas: [['Alto', '20 px'], ['Letra', 'Lato en negrita, 14 px']],
  accesibilidad: ['El número se oculta a lectores de pantalla: el botón que lo contiene dice «2 sin leer».'],
} satisfies Ficha;
