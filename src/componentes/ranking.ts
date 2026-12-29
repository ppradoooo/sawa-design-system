import { avatar, barra } from './base';
import { cl, esc } from './util';

const LUGAR = [
  { cinta: '#C9774A', disco: '#F2C14E' }, { cinta: '#8DB7DB', disco: '#BCC7D2' }, { cinta: '#B4C6D8', disco: '#D08E5B' },
];
/** Medalla del 1.º, 2.º o 3.º lugar. */
export const medallaLugar = (lugar: 1 | 2 | 3, ancho = 30): string => {
  const c = LUGAR[lugar - 1];
  return `<svg class="sw-lugar" width="${ancho}" height="${Math.round(ancho * 1.2)}" viewBox="0 0 30 36" aria-hidden="true"><path d="M8 20l-3 14 6-3 3 4 3-13zM22 20l3 14-6-3-3 4-3-13z" fill="${c.cinta}"/><circle cx="15" cy="14" r="13" fill="${c.disco}"/><circle cx="15" cy="14" r="9.5" fill="none" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="1.5"/><text x="15" y="19" text-anchor="middle" font-size="14" font-weight="700" fill="#12304F">${lugar}</text></svg>`;
};
const medalla = (l: number, ancho?: number) => (l <= 3 ? medallaLugar(l as 1 | 2 | 3, ancho) : '');

export interface Escalera { lugar: number; total: number; avance: number }
export const escalera = ({ lugar, total, avance }: Escalera): string =>
  `<div class="sw-escalera" role="img" aria-label="Vas ${lugar}.º de ${total}, con ${avance}%">${Array.from({ length: total }, (_, i) => {
    const l = total - i, yo = l === lugar;
    return `<div class="${cl('sw-escalera__lugar', yo && 'propio')}"><span>${yo ? '<strong>Tú</strong>' : ''}${medalla(l, 20)}</span><b style="height:${36 + i * 16}px">${l}.º</b></div>`;
  }).join('')}</div>`;

export interface PersonaRanking { nombre: string; iniciales: string; avance: number; propia?: boolean }
export const listaRanking = (personas: PersonaRanking[]): string =>
  `<ol class="sw-ranking">${personas.map((p, i) => `<li class="${cl(p.propia && 'propia')}"><span class="sw-ranking__lugar">${i < 3 ? `<span class="sw-oculto">${i + 1}</span>${medalla(i + 1)}` : i + 1}</span>${avatar({ iniciales: p.iniciales, tipo: p.propia ? 'propio' : 'normal' })}<span class="sw-ranking__persona">${esc(p.nombre)}${barra({ avance: p.avance, tamano: 'fina', otros: !p.propia })}</span><strong>${p.avance}%</strong></li>`).join('')}</ol>`;
