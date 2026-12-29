import type { Ficha } from '../tipos';
import { codigo } from '../../src/index';

export default {
  nombre: 'Código',
  grupo: 'Base',
  funcion: 'codigo',
  directo: 'numeros',
  ancho: 461,
  resumen: 'Muestra los seis números del código de ingreso.',
  pantallas: ['Código'],
  usar: ['Al entrar, después de pedir el correo o el celular.'],
  evitar: ['Usarlo como campo: por ahora solo muestra números.'],
  propiedades: { numeros: { descripcion: 'Los números ya escritos, hasta seis.', tipo: 'texto', obligatoria: true } },
  ejemplo: { nombre: 'Ejemplo', datos: { numeros: '482913' } },
  estados: [
    { nombre: 'Completo', detalle: 'Seis números.', situacion: 'listo' },
    { nombre: 'Incompleto', detalle: 'Las casillas que faltan quedan vacías.', situacion: 'listo' },
    { nombre: 'Escribiendo', detalle: 'Falta diseñarlo.', situacion: 'por hacer' },
    { nombre: 'Código equivocado', detalle: 'Falta diseñarlo.', situacion: 'por hacer' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 320, piezas: () => [['Completo', codigo('482913')], ['Incompleto', codigo('482')]] },
  ],
  medidas: [
    ['Alto de la casilla', '64 px'],
    ['Espacio', '8 px'],
    ['Radio', '8 px'],
    ['Letra', 'Lato en negrita, 24 px'],
  ],
  accesibilidad: ['Se lee como un solo grupo.', 'Falta construir la escritura y el pegado del código.'],
} satisfies Ficha;
