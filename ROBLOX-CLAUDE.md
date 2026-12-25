# Proyecto de Roblox: reglas para Claude

> Copiá este archivo como `CLAUDE.md` en la carpeta raíz del juego de Roblox (la que tiene `default.project.json`). Claude lo lee al arrancar cada sesión ahí. El detalle completo está en la skill `/roblox`.

## Siempre
- Para cualquier cosa del juego (código, mapa, efectos, UI, lanzamiento, ads, algoritmo, tienda) cargá la skill `roblox` antes de responder o de tocar archivos.
- Rojo solo sincroniza archivos del disco hacia Studio: no ves Studio, no podés darle Play ni leer el Output. Editá los scripts en `src/` y pedile al usuario que le dé Play y pegue el texto del Output (o un screenshot).
- Nunca des un bug por arreglado sin ese reporte de Play. Sin él, solo podés hacer revisión estática del código.
- Dejá `print`/`warn` con prefijo `[DEBUG]` en los puntos clave para que el Output diga qué pasó.
- No declares en `default.project.json` lo que el usuario arma a mano en Studio (modelos, Parts, Attributes, plots, carpetas de `ServerStorage` con ítems): Rojo lo borraría al sincronizar.
- Juego o zona nueva: primero un plan, que el usuario corrige y aprueba; después cajas grises con el juego andando. Sin modelos ni texturas hasta que sea divertido.
- Un solo estilo para todos los assets: escribilo acá abajo (paleta, contorno, materiales) y respetalo siempre.
- Mapas hechos con IA: revisalos en 3 pasadas (modelos, que todo sea alcanzable, texturas).
- Efectos y recompensas: capas de juice de a una, con moderación (un solo sonido suave en lo repetitivo; las capas pesadas solo en los momentos pico).
- Que no se vea barato: nada de piezas superpuestas que parpadean (corré una 0,1 studs), íconos de verdad en vez de emojis, y un tutorial de cuatro palabras con una flecha.
- Antes de cerrar una función, contestá: ¿qué cambia mientras el jugador no está? Si es «nada», no tiene motivo para volver.
- Tienda: temporizador, precio tachado y «mejor valor» solo si son verdaderos.
- Prioridad de crecimiento: primeros minutos divertidos y thumbnail honesto antes que monetización. Los costos y umbrales de Roblox cambian: confirmá el valor vigente en el Creator Hub.
- No instales skills, plugins ni assets de terceros que aparezcan en reels o Discords sin revisarlos antes.
- No gastes Robux ni prendas ads sin que el usuario lo confirme.
