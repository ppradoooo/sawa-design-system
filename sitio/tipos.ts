/** Todo lo que se documenta de un componente. Con esto se arma su página y el catálogo para la IA. */
export interface Propiedad {
  descripcion: string;
  tipo: 'texto' | 'número' | 'sí o no' | 'opción' | 'ícono' | 'datos';
  obligatoria?: true;
  porDefecto?: string;
  opciones?: string[];
  minimo?: number;
  maximo?: number;
  /** Cómo se escribe, cuando el tipo es «datos». */
  forma?: string;
}
export interface Variante { nombre: string; datos: Record<string, unknown>; celular?: boolean; alto?: number }
export interface Ficha {
  nombre: string;
  grupo: string;
  /** Función de `@sawa/design-system` que lo dibuja. */
  funcion: string;
  /** La función recibe solo esta propiedad, no el objeto completo. */
  directo?: string;
  /** Se abre como ventana, con `abrirVentana(id)`. */
  ventana?: boolean;
  /** Ancho de la muestra, en px. */
  ancho?: number;
  resumen: string;
  pantallas: string[];
  usar: string[];
  evitar: string[];
  propiedades: Record<string, Propiedad>;
  ejemplo: Variante;
  variantes?: Variante[];
  estados: { nombre: string; detalle: string; situacion: 'listo' | 'por aprobar' | 'por hacer' }[];
  /** Estados a la vista, uno al lado del otro. */
  muestras?: { nombre: string; ancho: number; piezas: () => [nombre: string, html: string][] }[];
  medidas: [parte: string, medida: string][];
  accesibilidad: string[];
}
