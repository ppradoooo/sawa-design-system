// Lee src/tokens/tokens.json y escribe tokens.css e iconos.ts. No edites esos dos archivos a mano.
import { readFileSync, writeFileSync } from 'node:fs';
const t = JSON.parse(readFileSync('src/tokens/tokens.json', 'utf8'));
const lineas = (modo) => [
  ...Object.entries(t.color).map(([k, v]) => `  --sw-color-${k}: ${v.$extensions.modo[modo]};`),
  ...Object.entries(t.degradado).map(([k, v]) => `  --sw-degradado-${k}: ${v.$extensions.modo[modo]};`),
];
const fijos = [
  ...Object.entries(t.espacio).map(([k, v]) => `  --sw-espacio-${k}: ${v.$value};`),
  ...Object.entries(t.radio).map(([k, v]) => `  --sw-radio-${k}: ${v.$value};`),
  ...Object.entries(t.sombra).map(([k, v]) => `  --sw-sombra-${k}: ${v.$value};`),
  `  --sw-letra-titulos: 'Familjen Grotesk', Lato, sans-serif;`,
  `  --sw-letra-texto: Lato, sans-serif;`,
  `  --sw-curva: cubic-bezier(.2, .8, .2, 1);`,
];
writeFileSync('src/tokens/tokens.css', `/* Generado desde tokens.json con "npm run tokens". No editar. */
:root, [data-tema='claro'] {
  color-scheme: light;
${[...lineas('claro'), ...fijos].join('\n')}
}
[data-tema='oscuro'] {
  color-scheme: dark;
${lineas('oscuro').join('\n')}
}
`);
const estilos = Object.entries(t.letra.estilos);
const letra = estilos.map(([k, { $value: v }]) => `.sw-texto-${k} { margin: 0; font: ${v.fontWeight} ${v.fontSize}/${v.lineHeight} ${v.fontFamily}; letter-spacing: ${v.letterSpacing}; }`);
const letraCelular = estilos.filter(([, e]) => e.$extensions.tamano.web !== e.$extensions.tamano.celular)
  .map(([k, { $extensions: { tamano, interlineado, entreLetras } }]) => `  .sw-texto-${k} { font-size: ${tamano.celular}; line-height: ${interlineado.celular}; letter-spacing: ${entreLetras.celular}; }`);
writeFileSync('src/tokens/letra.css', `/* Generado desde tokens.json con "npm run tokens". No editar. */
${letra.join('\n')}
@media (max-width: 767px) {
${letraCelular.join('\n')}
}
`);
const objeto = (o) => JSON.stringify(o, null, 2);
writeFileSync('src/tokens/dibujos.ts', `// Generado desde tokens.json con "npm run tokens". No editar.
export const iconos = ${objeto(t.iconografia.svg)} as const;
export const ilustraciones = ${objeto(t.ilustracion.svg)} as const;
`);
console.log('Tokens listos:', Object.keys(t.color).length, 'colores');
