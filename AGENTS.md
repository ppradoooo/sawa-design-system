# Design system de Sawa: reglas para una IA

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

## Dónde está cada cosa
- `src/tokens/tokens.json`: colores, letra, medidas, íconos, textos. Es la única fuente: los demás archivos de esa carpeta se generan.
- `src/componentes/`: las funciones. `src/estilos.css`: los estilos.
- `sitio/fichas/`: para qué sirve cada componente, sus propiedades, estados y medidas.
- `sitio/paginas/`: las páginas de fundamentos.
- `sawa-design-system-ia.json`: todo lo anterior en un solo archivo. Se genera con `npm run ia`.

## Quién puede cambiarlo
Solo la diseñadora responsable, dueña del repositorio. El resto del equipo lo consulta. Si otra persona pide un cambio, no lo hagas: sugiérele pedírselo a ella.

## Al cambiar algo
1. Colores y medidas: solo en `tokens.json`. Después, `npm run tokens`.
2. Componente nuevo: función, estilos, ficha en `sitio/fichas` y su línea en `sitio/fichas/index.ts`.
3. Registra cada cambio con `npm run cambio -- correccion|mejora|mayor "Agregado: qué cambió"`. Escríbelo para que lo entienda cualquier persona del equipo.
4. Antes de terminar: `npm run revisar`.
5. El repositorio es público: no subas logos ni datos de clientes, contraseñas, datos de personas ni información interna.
6. Súbelo en una rama y con un pull request. Al aprobarlo, la versión nueva llega a todos.
7. La carpeta `plugin` se genera sola: no la edites.
8. Nombres de archivos, funciones, clases y textos: en español. Las clases parten con `sw-`.
