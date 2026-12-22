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

Todos los colores usan `light-dark(claro, oscuro)`.

| Grupo | Token | Claro · Oscuro |
|---|---|---|
| Capas | `--l0` (fondo) → `--l4` (pulsado) | `#F6F6F4 → #E3E3DE` · `#09090B`, `#111114`, `#17171B`, `#1D1D22`, `#25252B` |
| | `--bg` / `--card` / `--soft` / `--sk` | alias de `--l0` / `--l1` / `--l2` / `--l4` |
| Texto | `--ink` / `--ink2` / `--mut` | `#0B0B0C`, `#3B3B40`, `#6B6B70` · `#ECECEF`, `#BABAC2`, `#86868F` |
| Bordes (hairline, 1 px) | `--line` / `--line2` / `--line3` | tinta al 7 / 10 / 18 % · blanco al 5,5 / 8,5 / 15 % |
| Acento | `--red` · `--red2` (texto) · `--red3` (hover) · `--redbg` | solo marca, error y alertas reales |
| Métricas | `--meter` (asistencia, minutos, progreso) · `--meter-n` (barra neutra) | verde sobrio `#3D8A62` · `#4F9A72`; gris `#C4C4C8` · `#3A3A41` |
| Estado | `--ok` / `--okbg` · `--warnc` / `--warnbg` | `#2A7A4F` · `#5AA97C` |
| Barra lateral | `--side` · `--side-ink` | `#0E0E10` · `#A1A1AA` (igual en los dos temas) |
| Tipo | `--f` · `--tnum` | Inter · `tabular-nums lining-nums` en toda la app |
| Radios | `--r1` / `--r2` / `--r3` | 8 / 10 / 14 px · tarjetas 16 px |
| Elevación | `--e1` / `--e2` / `--e3` | en oscuro la profundidad la dan las capas; la sombra (negra) solo asienta |
| Movimiento | `--t1` / `--t2` / `--t3` · `--ease` · `--spring` | 150 / 220 / 320 ms |

## Jerarquía de las tarjetas (v3)

- **Un dato dominante arriba:** etiqueta en mayúsculas (`.kh .ey`), cifra grande (`.kv b`, 40 px) y una línea de contexto (`.ks`). Sesiones, Asistencia, Temas, Minutos y Plantilla siguen el mismo patrón.
- **Menos píldoras:** las etiquetas de los ejercicios son texto separado por «·»; los filtros son pestañas sin borde.
- **Acciones secundarias en «⋯»:** componente `.pop` (`[data-pop]` abre `.popm`). En móvil el menú sale como hoja inferior. `data-autoclose` lo cierra al elegir y `data-keep` lo mantiene abierto (para confirmar un borrado).
- **Pizarra:** una barra de herramientas, debajo los pasos de la jugada con los ajustes (Campo, Equipos, Plantilla, Guardar) en desplegables, y las fichas en un carril junto al campo. El material va en su propio desplegable.
- **Aviso de ejemplo:** vive en la barra superior, no como banda sobre el contenido.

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
