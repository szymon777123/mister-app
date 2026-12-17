# Míster

La libreta del entrenador de fútbol: entrenamientos por partes, biblioteca de ejercicios con diseñador de tareas, alineaciones (F5, F7, F8, F11), convocatorias y minutos de cada jugador.

- `index.html`: la app (un solo archivo).
- `build.py`: genera la versión web instalable en `docs/` (la carpeta que publica GitHub Pages) (manifiesto, iconos, modo sin conexión y copia de seguridad).
- `icons/`: iconos de la app.

Los datos se guardan en el dispositivo de cada persona (sin cuentas). Desde Equipo → «Tus datos» se puede descargar y restaurar una copia.

```bash
python3 build.py
```
