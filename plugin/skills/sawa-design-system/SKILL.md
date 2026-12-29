---
name: sawa-design-system
description: Design system de Sawa. Usar siempre al crear o cambiar una interfaz, página, HTML, artifact, mockup, presentación, correo o componente visual para Sawa o sus clientes, y al elegir colores, letra, medidas, íconos o textos.
---

# Design system de Sawa, versión 1.0.0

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

Este es el design system de la plataforma de incentivos de Sawa. Sirve para cualquier cliente. Responde y escribe siempre en español de Chile, de tú.

## Reglas
1. Usa solo los componentes, colores, letras, espacios, radios y sombras del sistema.
2. Si falta algo, dilo y pregunta. No lo inventes.
3. Nombra los colores con su variable, como `var(--sw-color-accion)`. Nunca escribas el código suelto: así funcionan el modo oscuro y los colores de cada cliente.
4. Todo en números pares y sin decimales. Las líneas de 1 px son la única excepción.
5. Letra: 14, 16, 20, 24, 28, 32, 48, 60 o 92 px. Espacios: 4, 8, 12, 16, 20, 24, 32, 40 o 64 px.
6. Contraste mínimo: 4,5 en textos y 3 en barras y bordes. Área para tocar: 44 px.
7. Un solo botón principal por bloque.
8. Los premios van siempre con foto real. Nunca un dibujo, un ícono ni un emoji. Si no tienes la foto, deja un espacio con el texto «Foto del premio».
9. No agregues nombres, productos ni temas de un cliente si la persona no lo pide. Usa «[Cliente] by Sawa».
10. No dibujes ni imites logos. Pide el archivo o deja un espacio marcado.
11. Las alertas llevan ícono y texto: verde listo, rojo problema, amarillo advertencia, celeste información. No cambian con el cliente.
12. De un cliente cambian dos colores, el logo, el nombre y las fotos. Fondos claros, textos, grises, letra, tamaños y alertas no cambian.
13. Usa los íconos y medallas tal como están. Si necesitas un ícono nuevo, sigue las reglas de iconografía y avisa que es nuevo.
14. No calcules colores oscuros: cada color ya trae el suyo.
15. Ancho de referencia: 390 px en celular y hasta 1256 px de contenido en web.
16. Los textos dicen lo que la persona logra: «Con 93 puntos más lo logras». Nunca «te falta» ni «no te alcanza».

## Cuando no hay nada que mostrar
- Movimientos: «Tienes 0 puntos por ahora», con «Ver desafíos».
- Notificaciones: «No tienes notificaciones», sin acción.
- Direcciones: «Agrega tu dirección», con «Agregar dirección».

## Cómo se usa
- HTML y CSS: carga `estilos.css` una vez y usa el HTML del componente.
- TypeScript: cada componente es una función que recibe datos y devuelve HTML.
- Modo oscuro: `data-tema="oscuro"` en la etiqueta `html`.
- Colores de un cliente: `aplicarMarca('nombre', { principal: '#FFC400', acento: '#0F5C63' })`.
- Comportamiento: `iniciar()` una vez por página. Los controles avisan con `sw-cambio`.
- Ventanas: `abrirVentana(id)`.
- Celular: los componentes cambian bajo 768 px.
