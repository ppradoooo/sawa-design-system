/** Muestran un estado sin tocar la pieza. Solo para este sitio. */
export const conFoco = (html: string): string => `<div class="sw-simula-foco">${html}</div>`;
export const conCursor = (html: string): string => `<div class="sw-simula-encima">${html}</div>`;
export const conPresion = (html: string): string => `<div class="sw-simula-presion">${html}</div>`;
