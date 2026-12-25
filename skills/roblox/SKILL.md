---
name: roblox
description: Todo lo acumulado para hacer juegos de Roblox con Claude, en un solo lugar - trabajar con Rojo y Studio (qué ve y qué no ve Claude, cómo testear), mapas y assets que no parezcan hechos con IA, game feel/"juice" (recetas de ataque, contador de monedas, cofre, moderación), lanzamiento (salir del gate 16+ sin pagar el fast review), ads del Creator Hub, las 8 señales del algoritmo "Recommended for You", thumbnails/títulos y game passes que se vendan. Use when el usuario trabaja en cualquier cosa de un juego de Roblox (código Luau, Rojo, mapa, efectos, UI del juego, lanzamiento, ads, algoritmo, tienda, game passes), escribe /roblox, o pide que un efecto/recompensa de cualquier juego o app gamificada "se sienta" mejor. Para micro-interacciones de una web o app que no es juego, usá `web-app-animations`.
---

# Roblox: hacer, pulir, lanzar y monetizar un juego

Todo lo que se juntó de reels guardados de devs de Roblox y de juegos, más lo aprendido trabajando en el proyecto propio con Rojo. Reemplaza a las skills viejas `roblox-growth` y `game-feel-juice`.

Antes de arrancar, ubicá en qué etapa está el pedido y andá directo a esa sección:

| El pedido es sobre… | Sección |
|---|---|
| Código, scripts, Rojo, testear en Studio | 1 |
| Mapa, modelos, texturas, que no parezca IA | 2 |
| Que un efecto, ataque, recompensa o contador "se sienta" bien | 3 |
| Publicar el juego, gate 16+ | 4 |
| Ads en Roblox | 5 |
| Por qué no aparece en la home / no crece | 6 |
| Thumbnail y título | 7 |
| Tienda, game passes, monetización | 8 |

Los números de costos, umbrales y tiempos de las secciones 4 a 8 son casos reportados por los autores de los reels, no garantías: las reglas de Roblox cambian seguido (el umbral del gate ya cambió tres veces). Presentalos así y pedí confirmar el valor vigente en el Creator Hub.

## 1. Trabajar con Claude + Rojo + Studio
- Rojo (`rojo serve` + el plugin de Studio) solo sincroniza archivos del disco hacia Studio. Claude NO tiene acceso visual ni de ejecución a Studio: no ve el viewport, no toca el Explorer, no puede darle Play, no lee el Output en vivo, no coloca ni mueve Parts.
- Claude edita los `.lua`/`.luau` en el disco (ej. `src/ServerScriptService/`) y se sincronizan solos mientras `rojo serve` corre y el plugin dice Connected.
- Lo que se arma a mano en Studio (modelos, Parts, Attributes, plots del mapa, carpetas de `ServerStorage` con ítems) NO se declara en `default.project.json`: no se puede representar limpio como archivos y Rojo lo borraría al sincronizar. Eso lo construye y edita el usuario en Studio.
- Para verificar que algo funciona, el usuario tiene que darle Play en Studio y pasar lo que vio y el texto literal del panel Output (o un screenshot). Dejá `print`/`warn` con prefijo `[DEBUG]` en los puntos clave para que el Output diga qué pasó.
- Sin ese reporte, Claude solo puede hacer revisión estática (leer el código y seguir la lógica): nunca dar por "arreglado" algo que no se probó en Play.
- Memoria entre sesiones: una bóveda de Obsidian (notas en markdown que Claude lee y escribe) sirve como memoria externa del agente para no perder el progreso del juego entre sesiones — post #156, Chippy.
- Trucos de Studio — post #199, agilebot_dev: si no sabés para dónde mira un asiento, ponele un decal en la cara Front; si un cilindro no se deja escalar en un eje, clic derecho → Union y escalalo libre; para alargar piezas sin deformarlas hay plugins de resize (revisalos antes de instalar).

- **Repartirse el trabajo** — post #211, Tuff Labs (dos chicos de 16): uno construye el juego y el otro hace todo lo de alrededor (videos, comunidad, marca, historia). Buscar a quien hace lo que uno no puede, no a alguien igual.
- **Revisión en frío** — post #169, Colton Dean: que un agente nuevo, sin el historial del chat, lea los scripts y busque fallas. En un juego, lo primero es lo que el cliente le manda al servidor. *(Lo segundo es criterio propio.)*

## 2. Mapas y assets que no parezcan "AI slop"
Un mapa generado con IA se delata en 3 capas; revisalo en 3 pasadas separadas — post #197, rxz:
1. **Modelos 3D**: reemplazá formas toscas o genéricas por modelos con detalle.
2. **Recorrido**: que el jugador pueda llegar caminando o saltando a todas las piezas, sin huecos ni zonas muertas, y que la distribución no se vea al azar.
3. **Texturas**: según el autor, lo que más rápido delata la IA. Usá materiales y texturas coherentes entre sí.

Recursos:
- **Polyhaven**: modelos 3D, texturas y otros assets de alta calidad y gratis — post #156, Chippy.
- **Rig Directors**: genera animaciones de personaje con una sola frase (emotes, hero landing, movimientos de boxeo) — post #156, Chippy.
- Las skills de "anti-slop" del autor del post #197 (modelos, mapa, texturas) y la checklist de tienda del post #160 están gateadas por Discord/DM: no verificadas ni instaladas. No instalar skills de terceros sin revisarlas antes (ver `vibecoding-launch-checklist`, sección de supply chain).

**Primero cajas grises (blockout)** — post #200, yorusdevs: pedí un plan, corregilo y recién ahí dale el OK. El primer hito va sin modelos ni texturas, solo el juego andando. Si con cajas no es divertido, con arte tampoco. Después van los modelos zona por zona y las texturas al final.

**Estilo «stud» para describirle a la IA** — posts #206 y #207, Leonix: criaturas de bloques con relieve de studs, contorno negro grueso, un color dominante + dorado + un acento que brilla, base circular decorada y pocas partículas. Usá las mismas reglas en toda la familia de assets: la coherencia es lo que se ve profesional. El plugin del autor es pago y no está verificado.

- **Familia con un tema** — Lucas Miller (en «Otros guardados»): 15 mascotas con un solo tema (piratas) y un color dominante cada una. Elegir el tema antes que las criaturas.
- **Nombres de estilo para pedirle a la IA** — post #204, AI Sensei: cel-shaded 3D, mundo voxel, low-poly de los 90, indie pintado, estrategia isométrica. Elegir uno y usarlo en todo el juego.
- **Términos 3D, cada uno con su lugar** — posts #290, Prompting Atlas, y #319, ali: nombrar el efecto solo no alcanza, hay que decir dónde va (desgaste en los bordes de las tablas, niebla en el fondo del pozo). La lista está en `cosas-para-tener-en-cuenta.md`; vienen de Three.js, así que en Studio hay que buscar el equivalente.
- **Modelos con Blender** — post #60, Nick Saraev: un paquete de 94 skills para que Claude maneje Blender. Se ofrece por mensaje y no se verificó: no instalarlo sin revisar.

- **Orden para un mapa grande** — post #291, Kintsukuroi (hecho en Minecraft, el orden sirve igual): relieve → recorrerlo vacío dentro del juego → biomas por altura y zona → agua → pueblos y caminos al final.
- **Dos ideas de mapa** — moldr (en «Otros guardados»): una paleta por zona con el destino final asomando a lo lejos; o un pozo con niveles que bajan (pradera, jardín, mina, cristales) y se ven todos desde arriba, unidos por cascadas y puentes.
- **Molde de historia en video** — post #272, LegendRBX: regla del mundo en la primera frase, objeto que revela el secreto, detalle plantado al principio que cambia de sentido, plazo, falsa derrota y final de una frase.

## 3. Game feel / "juice"
Un efecto que "funciona pero no se siente nada" se arregla apilando capas de feedback, una a la vez, no con un solo efecto más grande.

### 3.1 El patrón general
- Todo efecto jugoso sigue la misma secuencia: anticipación → acción escalonada → impacto (flash/freeze + sacudida) → resolución → residuo ambiental — post #162, Egor; post #164, Egor.
- Agregá las capas de a una y compará contra la versión sin juice — post #163, nib_studios.
- El mismo evento (ej. agarrar un corazón que cura) se puede comunicar de muchas formas: prototipá varias variantes y compará antes de elegir — post #157, Game Feel Prompts.
- Vocabulario para pedirlo con precisión: anticipation (envión antes de la acción), squash and stretch, exaggeration, follow-through (los detalles siguen moviéndose un instante después de que frena lo principal), secondary action (un detalle que acompaña la acción principal), arcs (moverse en arco), slow in / slow out, peak-end rule (se recuerda el mejor momento y el final) — post #137, bendoescareer.

### 3.2 Caja de herramientas (las capas)
- **Anticipación / carga**: juntar energía antes de la acción y que explote al soltarla (magia en la mano; cofre que tiembla cada vez más rápido) — posts #162 y #164, Egor.
- **Squash & stretch con resorte**: aplastar al impactar y estirar en el movimiento, con rebote para que cada cosa "aterrice" — post #163, nib_studios; post #164, Egor.
- **Hit-stop**: congelar unos frames en el momento del golpe — post #164, Egor.
- **Camera shake**: en el clímax o el golpe — posts #162 y #164, Egor.
- **Flash + glow**: flash blanco rápido con un glow suave detrás — post #163, nib_studios; post #162, Egor.
- **Shockwave**: anillo de luz que sale desde el punto de impacto — post #164, Egor.
- **Shine**: un brillo que barre el elemento (ej. los dígitos de un contador) — post #163, nib_studios.
- **Empuje direccional + wobble**: un empujoncito desde el lado de donde vino el estímulo y un mini bamboleo — post #163, nib_studios.
- **Partículas que viajan desde el origen**: lo ganado (monedas) vuela desde donde se ganó hasta el contador — post #163, nib_studios.
- **Reacción del entorno**: grietas en el piso y debris alrededor del objetivo — post #162, Egor.
- **Residuo ambiental**: partículas que quedan flotando (nieve, niebla, sparkles, polvo mágico que sube) — posts #162 y #164, Egor.
- **Escalada / combo**: si el jugador sigue ganando, el combo cuenta para arriba y cambia de color (dorado) — post #163, nib_studios.

### 3.3 Recetas paso a paso
**A. Ataque (ej. de hielo), 8 capas** — post #162, Egor
1. Carga: juntá magia en la mano y que explote al lanzar.
2. Púas: en vez de un solo proyectil, que salgan púas del piso.
3. Crecer: cada púa más grande cuanto más cerca del enemigo.
4. Abanico: púas más chicas a los costados, inclinadas hacia afuera.
5. Romper el piso: grietas alrededor del enemigo y pedacitos que se levantan.
6. Gran final: un racimo enorme alrededor del enemigo, con flash y camera shake.
7. Destrozo: derretí las púas desde arriba y rompelas en esquirlas.
8. Residuo: nieve, niebla y brillitos en el aire.

Para que se pueda esquivar: marcar antes el lugar con un círculo en el piso, y recién después el golpe con escombros y destello — moldr (en «Otros guardados»).

**B. Contador de monedas / puntos, 8 capas** — post #163, nib_studios
1. El número rueda hacia arriba en vez de saltar.
2. Squash & stretch con resorte, para que cada moneda "aterrice".
3. Empujoncito desde el lado de donde vino la moneda + mini wobble.
4. Pop del ícono y del número.
5. Flash blanco rápido + glow suave detrás.
6. Shine que barre los dígitos.
7. Monedas que vuelan desde donde las ganaste.
8. Combo: si seguís ganando, cuenta para arriba y se pone dorado.
Sonido: un solo pop suave, no uno por moneda (ver 3.4).

**C. Apertura de cofre / momento de recompensa, 7 capas** — post #164, Egor
1. Bamboleo cada vez más rápido y después squash.
2. Stretch: salta alto como un resorte y vuelve.
3. Golpe: la tapa se abre de golpe, hit-stop de unos frames y camera shake.
4. Luz desde adentro con rayos que giran lento.
5. Shockwave: un anillo de luz en el golpe.
6. Estrellas grandes que explotan como burbujas.
7. Polvo mágico que sigue flotando hacia arriba.
Sirve de plantilla para cualquier recompensa (logro, level up, compra exitosa de un game pass).

### 3.4 Moderación: el juice ayuda, no grita
- El feedback tiene que ayudar al jugador, no gritarle: los testers de un autor silenciaron su juego porque cada moneda tenía su propio sonido; lo cambió por un solo pop suave — post #163, nib_studios.
- Cuanto más frecuente es una acción, menos animación debería tener: reservá hit-stop, shake y shockwave para los momentos pico — post #137, bendoescareer.
- Poné el máximo de capas en el mejor momento y en el final (peak-end rule) — post #137, bendoescareer.
- En la UI del juego (menús, tienda): responder en menos de 400 ms, animaciones de menos de 300 ms e interrumpibles — post #137, bendoescareer.

### 3.5 Pulido rápido: 5 cosas que hacen ver barato un juego
Post #202, SoySauce Dev:
1. Dos piezas en el mismo lugar que parpadean (z-fighting): corré una 0,1 studs.
2. UI armada con formas sueltas o emojis: usá íconos de verdad.
3. Brillos hechos con rectángulos blancos: usá partículas y beams.
4. Tutorial de diapositivas: cuatro palabras y flechas que salen del jugador hacia el objetivo.
5. Acciones sin reacción: cada clic con un sonido, un pop y una sacudida chica (sin pasarse, ver 3.4).

## 4. Lanzamiento: salir del gate 16+
- Todo juego nuevo arranca en una prueba donde solo lo juegan mayores de 16 con edad verificada (ni chicos de 5 a 8 ni "Select" de 9 a 15). No es un bug ni un ban, es la línea de largada — post #159, Oksitaine.
- El fast review de 50.000 Robux (bloqueados 90 días) no hace falta: el autor sacó dos juegos sin pagarlo — post #159, Oksitaine.
- "Highly engaged" no es una visita: Roblox chequea cuenta con historial real, tiempo real jugado en tu juego y una compra en cualquier parte de Roblox en los últimos 60 días; solo cuentan jugadores verificados 16+ — post #159, Oksitaine.
- El umbral fue bajando: 500 (verano) → 250 (desde agosto) → 100 (anunciado para noviembre), según el autor — post #159, Oksitaine.

Receta para abrir el juego a todas las edades (post #159, Oksitaine):
1. Verificá la cuenta y activá 2FA.
2. Respondé el cuestionario de contenido completo, no solo la primera pregunta.
3. Depositá 1.000 Robux (reembolsables), o nada si tuviste Roblox Plus o Premium dos meses.
4. Conseguí N jugadores "highly engaged" en 60 días (N = umbral vigente).
5. Seguí el progreso en Creator Hub → Publish settings → Manage audience (se actualiza cada hora).

## 5. Ads en Roblox
Receta de campaña (post #159, Oksitaine):
1. Creator Hub → Ads Manager → crear campaña.
2. Objetivo: salteá "Plays" y elegí "Qualify for Kids and Select" (antes "Engagement"): muestra el ad a jugadores que cuentan para la meta del gate. Cada play sale más caro; está bien.
3. Presupuesto de prueba: ~USD 20 por día.
4. Creatividades: cargá todos tus thumbnails (hasta 10) y mirá cuál funciona.
5. Aprovechá los jugadores reales que entran cada día para arreglar el juego antes de que se abra la puerta.

- Caso del autor: ads desde el 24 de octubre, 49/250 a los 5 días, 290 el 5 de noviembre, USD 177 en total; su segundo juego ~USD 100, otros devs ~USD 60; con umbral de 100 estima ~USD 70 — post #159, Oksitaine.
- Según el autor, palabras "calientes" en el título (ej. "egg") encarecen los ads; es su explicación, no un dato oficial — post #159, Oksitaine.
- Sin presupuesto: traer jugadores reales 16+ vos mismo (amigos, un Discord, un video). Más lento pero gratis — post #159, Oksitaine.
- Los ads no alimentan el algoritmo de recomendación: solo hacen que Roblox pruebe tu juego antes; cuando dejás de pagar, dejan de venir jugadores — post #165, Oksitaine.

## 6. Algoritmo: "Recommended for You"
- Más del 90% del tráfico de Roblox pasa por la home, y la fila "Recommended for You" manda jugadores nuevos gratis todos los días: es el objetivo real, por encima de los ads — post #165, Oksitaine.
- Solo cuentan los jugadores que llegaron desde la home; los de ads, búsqueda o TikTok no suman a las señales — post #165, Oksitaine.
- Todo se mide como promedio por jugador: un juego chico que los jugadores aman le puede ganar a uno gigante — post #165, Oksitaine.
- La plata (señales 7 y 8) no está en el grupo más importante: Roblox premia juegos a los que la gente vuelve — post #165, Oksitaine.

Las 8 señales oficiales, de mayor a menor peso (post #165, Oksitaine):
1. **Clic desde la home** = thumbnail + título. Sin thumbnail personalizado, Roblox no te recomienda.
2. **Abandono temprano**: irse antes de 1 minuto cuenta en contra, y antes de 3 también. La diversión empieza en los primeros segundos.
3. **Retorno**: días en que vuelven (día 1, primera semana, hasta el día 28). Dales una razón para volver mañana.
4. **Tiempo jugado**: con tope de 60 min por día; 10 horas de AFK cuentan como una.
5. **Amigos**: en cuántos días vuelve con un amigo (unirse, invitar, servidor privado). Hacé el juego mejor con amigos.
6. **Sesiones reales**: misclicks o entrar y salir no cuentan. Un thumbnail mentiroso da clics, no sesiones.
7. **Días con gasto**: cuenta en cuántos días gastan, no cuánto. Vendé algo que se compre de nuevo.
8. **Robux promedio por jugador**: el que no gasta también entra en el promedio.

Tres circuitos para la señal 3 (retorno), del caso Grow a Garden — post #203, Yelik Dev: algo crece mientras el jugador no está; la tienda rota y se renueva; otros te pueden sacar lo tuyo y hay que cuidarlo. Pregunta de control: ¿qué cambió en el juego mientras no estaba? Si la respuesta es «nada», no tiene motivo para volver.

## 7. Thumbnail y título
- El thumbnail personalizado es obligatorio para entrar a recomendados; thumbnail + título son la señal #1 — post #165, Oksitaine.
- No prometas en el thumbnail algo que el juego no da: da clics sin sesiones y pega en las señales 2 y 6 — post #165, Oksitaine.
- Testeá thumbnails con los ads: hasta 10 creatividades, quedate con el que funciona — post #159, Oksitaine.
- Revisá el título antes de pautar: palabras muy competidas encarecen cada play, según el autor — post #159, Oksitaine.

## 8. Monetización con game passes
Las 4 reglas para que un pass venda (post #160, Yelik Dev):
1. **Visible para los demás**: un trail, una corona, una mascota que te sigue. Si nadie lo ve, nadie lo quiere.
2. **Prueba gratis que se retira**: 30 segundos y desaparece; ahora saben lo que se pierden.
3. **Vendé la sensación, no el número**: "botas relámpago", no "+10% de velocidad".
4. **Botón de compra al lado de la envidia**: cuando un jugador pasa al lado de alguien con el item, mostrale "Conseguilo".

- **La economía primero** — Karl Estampador (en «Otros guardados») recomienda el video de YouTube «How Video Game Economies are Designed», de Game Maker's Toolkit, para pensar cómo entra y cómo sale la plata del juego antes de ponerle precio a nada.
- Auditoría de la tienda: "un pass que nadie ve es solo un ajuste" — post #160, Yelik Dev.
- Sumá algo que se compre más de una vez (consumibles): el algoritmo premia los días con gasto, no el monto — post #165, Oksitaine.
- Para que el efecto visible del pass (trail, corona, aura) se sienta valioso, aplicá la sección 3; el momento de compra es una recompensa (receta 3.3 C).
- Tienda — post #208, Yelik Dev: un pack de arranque barato (99 Robux), porque la primera compra es la más difícil; el pack más grande marcado como «mejor valor»; oferta con temporizador y precio tachado, solo si el plazo y el precio anterior son reales.

## Cómo usarlo
1. Código o bug: trabajá según la sección 1. Editá archivos, dejá `[DEBUG]` en los puntos clave y pedí al usuario que le dé Play y pegue el Output antes de dar algo por resuelto.
2. Mapa o assets: pasá el resultado por las 3 pasadas de la sección 2.
3. Efecto o recompensa: elegí la receta más cercana (3.3) o armala con el patrón (3.1) y las capas (3.2), implementá capa por capa y cerrá revisando la moderación (3.4). Pedilo con el vocabulario de 3.1, no con "que se vea más jugoso".
4. Juego nuevo: requisitos 1 a 3 de la sección 4 antes de pautar; definí con el usuario si va por ads (5) o jugadores propios. Antes de prender ads: thumbnails listos (7) y primeros minutos divertidos (señal 2).
5. Juego abierto que no crece: diagnosticá con las 8 señales en orden de peso (6) y atacá la primera floja, no la monetización.
6. Tienda: pasá cada game pass por las 4 reglas de la sección 8.

Fuente: análisis de reels guardados en `~/Downloads/reels-analysis/DOCUMENTO.md` (posts #60, #137, #156, #157, #159, #160, #162, #163, #164, #165, #169, #197, #199, #200, #202, #203, #204, #206, #207, #208, #211, #272, #290, #291, #319 y «Otros guardados») y la memoria del proyecto Roblox Tycoon sobre el flujo con Rojo.
