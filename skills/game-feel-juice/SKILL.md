---
name: game-feel-juice
description: Cómo hacer que efectos, recompensas, contadores, ataques o UI de un juego (o de una app gamificada) se sientan "jugosos": capas de feedback (squash & stretch, hit-stop, camera shake, partículas, flash, shockwave), recetas paso a paso para ataque, contador de monedas y apertura de cofre, reglas de moderación y recursos de assets/animación. Use when el usuario pide que una acción, efecto o recompensa de su juego "se sienta" mejor, tenga más impacto o "game feel", pide diseñar un momento de recompensa/logro/level up, o arma gamificación (puntos, monedas, combos) en una app. Para micro-interacciones de una web o app que no es un juego, usá `web-app-animations`.
---

# Game feel / juice

Recetas acumuladas de varios reels guardados de devs de juegos. La idea central: un efecto que "funciona pero no se siente nada" se arregla apilando capas de feedback, una a la vez, no con un solo efecto más grande.

## 1. El patrón general
- Todo efecto jugoso sigue la misma secuencia: anticipación → acción escalonada → impacto (flash/freeze + sacudida) → resolución → residuo ambiental — post #162, Egor; post #164, Egor.
- Agregá las capas de a una y compará contra la versión sin juice: el autor arma el contador truco por truco y al final los muestra uno arriba del otro — post #163, nib_studios.
- El mismo evento (ej. agarrar un corazón que cura) se puede comunicar de muchas formas: prototipá varias variantes y compará antes de elegir — post #157, Game Feel Prompts.
- Vocabulario para pedírselo a un agente con precisión: anticipation (envión antes de la acción), squash and stretch, exaggeration (exagerar el feedback del momento), follow-through (los detalles siguen moviéndose un instante después de que frena lo principal), secondary action (un detalle que acompaña la acción principal), arcs (moverse en arco, no en línea recta), slow in / slow out, peak-end rule (se recuerda el mejor momento y el final) — post #137, bendoescareer.

## 2. Caja de herramientas (las capas)
- **Anticipación / carga**: juntar energía antes de la acción y que explote al soltarla (magia en la mano; cofre que tiembla cada vez más rápido) — post #162, Egor; post #164, Egor.
- **Squash & stretch con resorte**: aplastar al impactar y estirar en el movimiento, con rebote de spring para que cada cosa "aterrice" — post #163, nib_studios; post #164, Egor.
- **Hit-stop**: congelar unos frames en el momento del golpe — post #164, Egor.
- **Camera shake**: sacudir la cámara en el clímax o el golpe — post #162, Egor; post #164, Egor.
- **Flash + glow**: flash blanco rápido con un glow suave detrás; flash en el gran final — post #163, nib_studios; post #162, Egor.
- **Shockwave**: anillo de luz que sale disparado desde el punto de impacto — post #164, Egor.
- **Shine**: un brillo que barre el elemento (ej. los dígitos de un contador) — post #163, nib_studios.
- **Empuje direccional + wobble**: el elemento recibe un empujoncito desde el lado de donde vino el estímulo y hace un mini bamboleo — post #163, nib_studios.
- **Partículas que viajan desde el origen**: lo ganado (monedas) vuela desde donde se ganó hasta el contador — post #163, nib_studios.
- **Reacción del entorno**: grietas en el piso y debris que se levanta alrededor del objetivo — post #162, Egor.
- **Residuo ambiental**: partículas que quedan flotando después del evento (nieve, niebla, sparkles, polvo mágico que sube) — post #162, Egor; post #164, Egor.
- **Escalada / combo**: si el jugador sigue ganando, el combo cuenta para arriba y cambia de color (dorado) — post #163, nib_studios.

## 3. Recetas paso a paso

### A. Ataque (ej. ataque de hielo) — 8 capas (post #162, Egor)
1. **Carga**: juntá magia en la mano y que explote al lanzar.
2. **Púas**: en vez de un solo proyectil (un carámbano), que salgan púas del piso.
3. **Crecer**: cada púa más grande cuanto más cerca está del enemigo.
4. **Abanico**: púas más chicas a los costados, inclinadas hacia afuera.
5. **Romper el piso**: agrietá el suelo alrededor del enemigo y levantá pedacitos.
6. **Gran final**: un racimo enorme alrededor del enemigo, con flash y camera shake.
7. **Destrozo**: derretí las púas desde arriba y rompelas en esquirlas.
8. **Residuo**: nieve, niebla y brillitos chiquitos en el aire.

### B. Contador de monedas / puntos — 8 capas (post #163, nib_studios)
1. El número rueda hacia arriba (roll-up) en vez de saltar.
2. Squash & stretch con resorte, para que cada moneda se sienta que aterriza.
3. Empujoncito desde el lado de donde vino la moneda + mini wobble.
4. Pop del ícono de moneda y del número.
5. Flash blanco rápido + glow suave detrás.
6. Shine que barre los dígitos.
7. Monedas que vuelan desde donde las ganaste hasta el contador.
8. Combo: si seguís ganando, el combo cuenta para arriba y se pone dorado.
Sonido: un solo pop suave, no un sonido por moneda (ver sección 4).

### C. Apertura de cofre / momento de recompensa — 7 capas (post #164, Egor)
1. **Bamboleo y squash**: sacudilo cada vez más rápido y después aplastalo.
2. **Stretch**: que salte alto como un resorte y vuelva.
3. **Golpe**: abrí la tapa de un golpe, congelá unos frames (hit-stop) y sacudí la cámara.
4. **Luz**: iluminá el contenido desde adentro con rayos que giran lento.
5. **Shockwave**: un anillo de luz que sale disparado en el golpe.
6. **Estrellas**: estrellas grandes que explotan como burbujas.
7. **Polvo mágico**: chispitas que siguen flotando hacia arriba.
Sirve de plantilla para cualquier recompensa (logro desbloqueado, level up, compra exitosa); esta generalización es del análisis, no del autor — post #164, Egor.

## 4. Moderación: el juice ayuda, no grita
- El feedback tiene que ayudar al jugador, no gritarle. Caso reportado por el autor: sus testers silenciaron uno de sus juegos porque cada moneda tenía su propio sonido; lo cambió por un solo pop suave — post #163, nib_studios.
- Cuanto más frecuente es una acción, menos animación debería tener (frequency of use): reservá las capas pesadas (hit-stop, shake, shockwave) para los momentos pico y dejá lo repetitivo liviano — post #137, bendoescareer.
- Poné el máximo de capas en el mejor momento y en el final de la secuencia (peak-end rule) — post #137, bendoescareer.
- Si el juice va en UI de una app, respetá los tiempos de interfaz: responder en menos de 400 ms (Doherty threshold), animaciones de UI de menos de 300 ms y que sean interrumpibles — post #137, bendoescareer.

## 5. Recursos
- **Polyhaven**: modelos 3D, texturas y otros assets de alta calidad para el juego — post #156, Chippy.
- **Rig Directors**: genera animaciones de personaje a partir de una sola frase (emotes, hero landing, movimientos de boxeo) para juegos de Roblox — post #156, Chippy.

## Cómo usarlo
1. Identificá el evento a mejorar (ataque, recompensa, contador, pickup) y elegí la receta más cercana de la sección 3; si no hay una, armala con el patrón de la sección 1 y las capas de la sección 2.
2. Implementá capa por capa, revisando cada vez contra la versión anterior; si hay dudas entre variantes, prototipá 2 o 3 y que el usuario elija.
3. Antes de cerrar, pasá el resultado por la sección 4: qué tan seguido ocurre el evento, cuántos sonidos dispara, si tapa información que el jugador necesita.
4. Pedíselo al agente con el vocabulario de la sección 1 en vez de "que se vea más jugoso" (ej. "anticipación con wobble acelerado, hit-stop de unos frames en el impacto, camera shake corto, shockwave y partículas residuales que suben").
5. Si el pedido es una web o app que no es juego (botones, formularios, transiciones), usá `web-app-animations`; para monetización y crecimiento de un juego de Roblox, `roblox-growth`.

Fuente: análisis de reels guardados en `~/Downloads/reels-analysis/DOCUMENTO.md` (posts #137, #156, #157, #162, #163, #164, en orden).
