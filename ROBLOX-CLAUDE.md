# Proyecto de Roblox: reglas para Claude

> Copiá este archivo como `CLAUDE.md` en la carpeta raíz del juego de Roblox (la que tiene `default.project.json`). Claude lo lee al arrancar cada sesión ahí. El detalle completo está en la skill `/roblox`.

## Siempre
- Para cualquier cosa del juego (código, mapa, efectos, UI, lanzamiento, ads, algoritmo, tienda) cargá la skill `roblox` antes de responder o de tocar archivos.
- Rojo solo sincroniza archivos del disco hacia Studio: no ves Studio, no podés darle Play ni leer el Output. Editá los scripts en `src/` y pedile al usuario que le dé Play y pegue el texto del Output (o un screenshot).
- Nunca des un bug por arreglado sin ese reporte de Play. Sin él, solo podés hacer revisión estática del código.
- Dejá `print`/`warn` con prefijo `[DEBUG]` en los puntos clave para que el Output diga qué pasó.
- No declares en `default.project.json` lo que el usuario arma a mano en Studio (modelos, Parts, Attributes, plots, carpetas de `ServerStorage` con ítems): Rojo lo borraría al sincronizar.
- Mapas hechos con IA: revisalos en 3 pasadas (modelos, que todo sea alcanzable, texturas).
- Efectos y recompensas: capas de juice de a una, con moderación (un solo sonido suave en lo repetitivo; las capas pesadas solo en los momentos pico).
- Prioridad de crecimiento: primeros minutos divertidos y thumbnail honesto antes que monetización. Los costos y umbrales de Roblox cambian: confirmá el valor vigente en el Creator Hub.
- No instales skills, plugins ni assets de terceros que aparezcan en reels o Discords sin revisarlos antes.
- No gastes Robux ni prendas ads sin que el usuario lo confirme.
