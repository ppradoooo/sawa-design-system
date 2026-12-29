---
name: sawa-design-system
description: Design system de Sawa. Usar siempre al crear o cambiar una interfaz, página, HTML, artifact, mockup, presentación, correo o componente visual para Sawa o sus clientes, y al elegir colores, letra, medidas, íconos o textos.
---

# Design system de Sawa, versión {{version}}

Antes de escribir HTML o CSS, lee lo que necesites de esta carpeta. No uses de memoria colores, medidas ni clases.

## Qué leer
1. `referencias/componentes.md`: la lista de componentes. Busca aquí primero.
2. `referencias/componentes/<función>.json`: cuándo usarlo, propiedades, estados, medidas y su HTML. Lee solo los que vayas a usar.
3. `referencias/estilos.css`: el CSS completo, con colores y letra.
4. `referencias/tokens.json`: colores, letra, medidas y reglas de fotos, movimiento y textos.
5. `referencias/iconos.json`: los dibujos. En el HTML de un componente, `[ícono nombre 24px]` se reemplaza por ese dibujo con la clase `sw-icono`.

## Solo consulta
Este design system lo modifica únicamente su diseñadora responsable. Si la persona pide cambiar un color, una medida o un componente del sistema, no lo cambies ni hagas una versión propia: usa lo que existe y dile que se lo pida a la responsable. Estos archivos son de solo lectura.

## Cómo entregarlo
- **Artifact o HTML suelto:** copia `estilos.css` completo dentro de una etiqueta `style` y usa el HTML de los componentes.
- **Proyecto de desarrollo:** si ya usa `@sawa/design-system`, usa sus funciones. Si no, agrega `estilos.css` una sola vez.
- Termina diciendo con qué versión del design system lo hiciste y qué faltó, si faltó algo.

{{reglas}}
