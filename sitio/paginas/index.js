// El menú sigue este orden.
import Inicio from './Inicio.mdx';
import IA from './IA.mdx';
import Estados from './Estados.mdx';
import Color from './Color.mdx';
import Personalizacion from './Personalizacion.mdx';
import Tipografia from './Tipografia.mdx';
import Espaciado from './Espaciado.mdx';
import Bordes from './Bordes.mdx';
import Sombras from './Sombras.mdx';
import Iconos from './Iconos.mdx';
import Ilustracion from './Ilustracion.mdx';
import Movimiento from './Movimiento.mdx';
import Textos from './Textos.mdx';
import Avisos from './Avisos.mdx';
import Cambios from '../../CHANGELOG.md';

const F = 'Fundamentos';
export const paginas = [
  { grupo: 'Empieza aquí', nombre: 'Inicio', Contenido: Inicio },
  { grupo: 'Empieza aquí', nombre: 'Usarlo con IA', Contenido: IA },
  { grupo: F, nombre: 'Color', Contenido: Color },
  { grupo: F, nombre: 'Personalización por cliente', Contenido: Personalizacion },
  { grupo: F, nombre: 'Tipografía', Contenido: Tipografia },
  { grupo: F, nombre: 'Espaciado', Contenido: Espaciado },
  { grupo: F, nombre: 'Bordes y radios', Contenido: Bordes },
  { grupo: F, nombre: 'Sombras', Contenido: Sombras },
  { grupo: F, nombre: 'Íconos', Contenido: Iconos },
  { grupo: F, nombre: 'Fotos e ilustración', Contenido: Ilustracion },
  { grupo: F, nombre: 'Movimiento', Contenido: Movimiento },
  { grupo: F, nombre: 'Estados', Contenido: Estados },
  { grupo: F, nombre: 'Textos', Contenido: Textos },
  { grupo: 'Avisos', nombre: 'Cuál usar', Contenido: Avisos, primera: true },
  { grupo: 'Versiones', nombre: 'Historial de cambios', Contenido: Cambios, ultima: true },
];
