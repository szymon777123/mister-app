# Míster · sistema visual «Césped»

## Idea

La app se ve como un campo recién segado: cabecera verde a franjas, letra condensada de marcador y un único amarillo para lo que toca hacer ahora. Debajo, todo es blanco, con letra oscura y líneas finas, para que se lea bien al sol.

- **Inicio responde a tres preguntas en orden:** qué toca hoy (título grande y dibujo del ejercicio), con qué ejercicios (franja amarilla) y qué viene después (partido, semana y avisos).
- **Un solo botón amarillo:** «Empezar entrenamiento». El amarillo también marca los partidos en el calendario y nada más.
- **El editor no ocupa sitio:** se abre con «Cambiar ejercicios» o «Preparar entrenamiento» y se recuerda en `mister.fold`. Se abre solo al entrenar, al valorar y al editar una sesión guardada.
- **Modo ejemplo:** sin datos guardados se muestra un equipo ficticio en memoria, con aviso y el botón «Empezar con mi equipo».

## Estructura

| Ancho | Navegación | Cabecera |
|---|---|---|
| ≥ 700 px | `.side` es una barra superior fija; la pestaña activa lleva una pastilla blanca (`.glide`) | `.top`, banda verde con el título de la sección |
| < 700 px | `#tabbar` abajo (Inicio, Sesiones, Partidos, Pizarra, Más); «Más» (`#hb`) abre `.side` como cajón | `.top` compacta |

Inicio: `#hero` (`#welc`, `#hdate`, `#htitle`, `#hlede`, `#hbtn`, `#hart`) → `#hstrip` → `.hbody > .bento` (`.train`, `.b-row`, cifras, minutos, último entrenamiento y biblioteca). La franja `#hstrip` cambia el dibujo de `#hart`.

## Tokens

Los colores usan `light-dark(claro, oscuro)` y siguen el tema del dispositivo.

| Token | Uso |
|---|---|
| `--brand` / `--brand2` / `--brand3` / `--brandbg` | Verde `#0c6138`: acciones principales, enlaces y estado activo |
| `--g1` / `--g2` / `--gw` | Franjas del césped (`#0c6138`, `#0f6c40`) y su ancho: 160 px, 65 px en móvil |
| `--acc` / `--acc-ink` | Amarillo `#ffd91a` y su texto |
| `--bad` | Rojo solo para avisos, lesiones, errores y borrados |
| `--l0` → `--l4`, `--ink` / `--ink2` / `--mut`, `--line*` | Capas, texto y líneas |
| `--f` / `--fh` | Barlow para el texto, Barlow Condensed para títulos y cifras |
| `--gx` | Margen lateral de la página |
| `--t1` / `--t2` / `--t3`, `--ease`, `--spring` | Movimiento: 150 / 220 / 320 ms |

## Reglas

- Los títulos van en mayúscula inicial, sin versales ni letra espaciada.
- En Inicio los bloques no llevan caja: los separan el espacio y las líneas. En el resto, tarjetas con borde fino y sin sombra.
- Un dato dominante por tarjeta: `.kh .ey`, `.kv b` y `.ks`.
- Las acciones secundarias van en «⋯» (`.pop`, `[data-pop]`, `.popm`); en móvil salen como hoja inferior.
- Los dibujos de ejercicios, alineaciones y pizarra usan el césped `#16713f` / `#1a7b47`.

## Movimiento

- Portada con el logo al entrar y bienvenida con el balón rodando.
- `.glide` se desliza en el menú, los pasos, los selectores y las partes.
- Los ejercicios con pasos se reproducen en `#hart`, en la biblioteca y en la pizarra.
- Los botones encogen a `.97` al pulsar; pestañas, menús, modales y barras entran con una transición corta.
- `prefers-reduced-motion: reduce` deja las animaciones en 1 ms.

## Dónde está

Todo está en `index.html`. La capa «Césped» es el último bloque de `<style>`; la lógica de Inicio está en `lede()` y las funciones que la acompañan. `build.py` genera `docs/` para la web.
