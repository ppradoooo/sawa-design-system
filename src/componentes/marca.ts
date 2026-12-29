/**
 * Colores del cliente. El cliente entrega dos y el sistema calcula el resto,
 * de modo que siempre se lea: 4,5 en textos y 3 en barras y bordes (WCAG 2.2 AA).
 * Fondos claros, textos, grises y alertas no cambian con ningún cliente.
 */
export interface Marca { principal: string; acento: string }

const BLANCO = '#FFFFFF', NEGRO = '#000000', TEXTO = '#12304F', TEXTO_OSCURO = '#EDF3F9';
/** El fondo claro y el oscuro más exigentes donde puede ir un enlace, y las pistas de las barras. */
const FONDO = '#D9E9F6', FONDO_OSCURO = '#27435F', PISTA = '#E1E7ED', PISTA_OSCURA = '#30445A', TARJETA_OSCURA = '#17263A';

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (v: number[]) => `#${v.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join('').toUpperCase()}`;
const luz = (h: string) => {
  const [r = 0, g = 0, b = 0] = rgb(h).map((x) => x / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contraste = (a: string, b: string): number => {
  const x = luz(a), y = luz(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const mezcla = (a: string, b: string, t: number) => { const y = rgb(b); return hex(rgb(a).map((x, i) => x + ((y[i] ?? 0) - x) * t)); };
const hasta = (color: string, hacia: string, fondo: string, minimo: number) => {
  let c = color;
  for (let t = 0; t <= 1 && contraste(c, fondo) < minimo; t += 0.02) c = mezcla(color, hacia, t);
  return c;
};
const limpio = (c: string) => {
  if (!/^#[0-9a-f]{6}$/i.test(c)) throw new Error(`Color no válido: ${c}. Usa seis dígitos, como #FFC400.`);
  return c.toUpperCase();
};

/** Todas las combinaciones que salen de los dos colores, para modo claro y oscuro. */
export const coloresMarca = (marca: Marca) => {
  const pedido = limpio(marca.principal), acento = limpio(marca.acento);
  let principal = pedido, sobre = BLANCO;
  if (contraste(BLANCO, pedido) < 4.5) {
    if (contraste(TEXTO, pedido) >= 4.5) sobre = TEXTO;
    else principal = hasta(pedido, NEGRO, BLANCO, 4.5);
  }
  const enlace = [acento, principal].find((c) => contraste(c, FONDO) >= 4.5) ?? TEXTO;
  const barra = [acento, principal].find((c) => contraste(c, PISTA) >= 3 && contraste(c, BLANCO) >= 3) ?? TEXTO;
  const hacia = sobre === BLANCO ? NEGRO : BLANCO;
  const boton = { accion: principal, 'sobre-accion': sobre, 'accion-encima': mezcla(principal, hacia, 0.18), 'accion-presionado': mezcla(principal, hacia, 0.32) };
  const enlaceOscuro = hasta(enlace, BLANCO, FONDO_OSCURO, 4.5), barraOscura = hasta(barra, BLANCO, PISTA_OSCURA, 3);
  return {
    claro: {
      ...boton, 'accion-texto': enlace, 'accion-borde': hasta(principal, NEGRO, BLANCO, 3), 'enlace-encima': TEXTO, foco: enlace,
      'naranja-claro': barra, 'naranja-fuerte': barra, medalla: enlace,
      'menu-celular': principal, 'menu-celular-texto': sobre, 'menu-celular-activo': BLANCO,
    },
    oscuro: {
      ...boton, 'accion-texto': enlaceOscuro, 'accion-borde': hasta(principal, BLANCO, TARJETA_OSCURA, 3), 'enlace-encima': TEXTO_OSCURO, foco: enlaceOscuro,
      'naranja-claro': barraOscura, 'naranja-fuerte': barraOscura, medalla: enlace,
      'menu-celular-activo': FONDO_OSCURO,
    },
  };
};

/** El CSS del cliente. Se carga después de estilos.css, con `data-cliente="nombre"` en la etiqueta html. */
export const cssMarca = (nombre: string, marca: Marca): string => {
  const { claro, oscuro } = coloresMarca(marca), id = nombre.replace(/[^\w-]/g, '-');
  const lineas = (c: Record<string, string>) => Object.entries(c).map(([k, v]) => `  --sw-color-${k}: ${v};`).join('\n');
  return `[data-cliente='${id}'] {\n${lineas(claro)}\n}\n[data-tema='oscuro'][data-cliente='${id}'], [data-tema='oscuro'] [data-cliente='${id}'] {\n${lineas(oscuro)}\n}\n`;
};

/** Pone los colores del cliente en toda la página. */
export const aplicarMarca = (nombre: string, marca: Marca): void => {
  let hoja = document.getElementById('sw-marca');
  if (!hoja) { hoja = document.createElement('style'); hoja.id = 'sw-marca'; document.head.append(hoja); }
  hoja.textContent = cssMarca(nombre, marca);
  document.documentElement.dataset.cliente = nombre.replace(/[^\w-]/g, '-');
};
