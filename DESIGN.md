# Míster · sistema visual v2

## Arquitectura visual

**Por qué funciona**

- **Se entiende en 3 segundos.** Inicio responde a tres preguntas en este orden: qué toca hoy (frase de estado con datos reales), qué hago ahora (tarjeta «Entrenamiento de hoy» con un único botón principal) y qué viene después (el próximo partido con su cuenta atrás y la semana).
- **Bento con propósito.** La columna ancha es para trabajar (preparar → entrenar → valorar). La estrecha es contexto: partido, semana y último entrenamiento. En escritorio se queda fija al hacer scroll. Debajo van las métricas en una sola franja (no cuatro tarjetas iguales) y, después, el reparto de minutos y la biblioteca, que no son simétricos.
- **Un solo acento.** El rojo solo marca acciones principales y el estado activo. Todo lo demás es tinta sobre blanco roto, porque al sol, a pie de campo, el contraste alto se lee mejor que un tema oscuro.
- **El botón principal siempre visible.** La barra de acciones de la tarjeta de hoy es *sticky*: «Empezar entrenamiento» no se pierde aunque la sesión sea larga.
- **Modo ejemplo.** Si no hay datos, Inicio muestra un equipo ficticio (Alevín F7, 14 jugadores, 4 partidos y un mes de sesiones) en memoria, nunca guardado, con un aviso fijo y el botón «Empezar con mi equipo». Así nadie ve pantallas vacías la primera vez.

**Qué se ha quitado**

- La barra lateral roja: ahora es tinta (#0E0E10), coherente con el logo, y el rojo queda para lo importante.
- El borde superior grueso de 4 px de la tarjeta de hoy y las sombras difusas.
- La fila de 4 tarjetas de estadísticas idénticas: ahora es una franja con separadores finos.
- La promo grande de la IA en el primer pliegue: ahora es una fila discreta al final.
- «Vaciar» y «Pedir ideas a la IA» como botones visibles: pasan al menú «⋯». Vaciar pide confirmación.
- La asistencia desplegada por defecto: ahora está plegada y muestra el resumen (13/14).

## Tokens

| Grupo | Token | Valor |
|---|---|---|
| Color | `--bg` | `#F6F6F4` |
| | `--card` | `#FFFFFF` |
| | `--ink` / `--ink2` | `#0B0B0C` / `#3B3B40` |
| | `--mut` | `#6B6B70` |
| | `--line` / `--line2` / `--line3` | tinta al 8 % / 14 % / 26 % (bordes de 1 px) |
| | `--soft` | `#F2F2EF` (superficies hundidas) |
| | `--red` (acento) | `#E5383B` · texto `#C8262C` · hover `#D32F33` · fondo `#FDEEEE` |
| | `--ok` (semántico) | `#1D7F46` |
| | `--side` | `#0E0E10` · texto `#A1A1AA` |
| Tipo | familia | Inter (cv11, ss03), `tabular-nums` en cifras |
| | escala | 11.5 (etiquetas en mayúsculas, +0.07em) · 13 · 15 (base, lh 1.55) · 17 · 20 · 28–36 (métricas) · 28–40 (saludo, −0.035em) |
| Radios | `--r1` / `--r2` / `--r3` | 8 / 10 / 14 px · 999 px en píldoras |
| Elevación | `--e1` | `0 1px 0 rgb(11 11 12/.02)` (tarjetas) |
| | `--e2` | `0 1px 2px /.05, 0 8px 24px -12px /.12` |
| | `--e3` | `0 1px 2px /.08, 0 20px 40px -16px /.28` (menús, modales, toasts) |
| Movimiento | `--t1` / `--t2` / `--t3` | 150 / 220 / 320 ms |
| | `--ease` | `cubic-bezier(.2,.8,.2,1)` (deceleración) |
| | `--spring` | `cubic-bezier(.34,1.3,.5,1)` (muelle contenido) |

## Movimiento

- **Indicador deslizante** (equivalente a `layoutId`): un único elemento `.glide` que se desplaza con `transform` en el menú lateral, en los pasos Preparar/Entrenar/Valorar, en los selectores F5–F11 y en las pestañas de partes. Usa el muelle, dura 320 ms y recuerda su posición aunque el contenedor se vuelva a pintar.
- **Botones:** `scale(.97)` al pulsar, en 150 ms.
- **Pestañas:** entran con un fundido y un desplazamiento de 6 px (220 ms).
- **Menús:** `pop`, una escala de .98 con un desplazamiento de −4 px.
- **Modales:** entrada y salida con `@starting-style` y `display allow-discrete`. El fondo se funde y el panel sube 12 px con el muelle.
- **Toast:** sube con el muelle.
- **Barras:** las de minutos y la gráfica de asistencia crecen desde 0 con un pequeño escalonado.
- **Esqueletos:** brillo animado (*shimmer*) mientras se conecta con los datos dentro de Claude.
- **Movimiento reducido:** `prefers-reduced-motion: reduce` deja todas las animaciones y transiciones en 1 ms.

## Dónde está

Todo está en `index.html`: tokens en `:root`, capa visual en el bloque «Sistema visual v2» y lógica de Inicio en `header()`, `lede()`, `demoData()`, `enterDemo()`/`exitDemo()` y `glideAll()`.
