---
name: web-app-animations
description: Principios, timing exacto, código listo y checklist de qué evitar para animar una página web o app real (micro-interacciones, transiciones entre pantallas, loading states y velocidad percibida, botones, contadores, formularios, carruseles). Use when el usuario pide revisar, mejorar o agregar animaciones/micro-interacciones a un sitio o app ya existente, pide que una interfaz "se sienta premium" o "menos genérica" en su movimiento, pide diseñar una animación de UI nueva, o pregunta qué easing/timing/efecto usar para un elemento de interfaz. No cubre motion graphics de VIDEO (para eso ver `hyperframes`/`motion-effects`) ni seguridad/legal (ver `vibecoding-launch-checklist`).
---

# Animaciones y micro-interacciones de interfaz (web/apps)

Principios acumulados de varios reels guardados sobre qué hace que la animación de una web o app real se sienta "viva" y premium en vez de genérica o robótica. Es sobre código real que corre en el navegador/app (CSS, JS, Framer Motion, SwiftUI, etc.), no sobre motion graphics de video.

## Las 3 cosas que más cambian la percepción (de genérico a premium)
Con la misma app y las mismas pantallas, solo cambiando el movimiento: (1) **Easing** — lineal se siente robótico, un spring se siente vivo; (2) **Stagger** — no mover todo a la vez, que cada elemento llegue en su propio tiempo; (3) **Detalles chicos** — un poco de overshoot, un toque de motion blur, y un sonido que cae justo con el movimiento — post #143, Gamitofx.

## Timing y easing (valores concretos, no "que se vea fluido")
- Para todo lo que **entra** en pantalla: `ease-out` (llega rápido y frena progresivo). Para todo lo que **sale**: `ease-in` (arranca lento y acelera). Para elementos de interfaz (botones, cards, paneles): efecto **spring** — se pasa levemente de su posición final y asienta — post #28, Ugoki AI. Ojo: el post #182 (Charles Liu, vía Emil Kowalski) usa `ease-out` también para lo que **sale**, para que se sienta ágil — contradice el `ease-in` de salida; testear cuál se siente mejor en cada caso.
- Reemplazar las animaciones stock de cada componente por **una sola curva de easing** para todo el sitio, con desaceleración natural (ease-out) — post #190, lepadatu.dev.
- Hover con escala: ~2% es el punto justo; 5% en 300ms ya es demasiado — post #182, Charles Liu (vía Emil Kowalski).
- Doherty threshold: la respuesta a una acción debe sentirse en **menos de 400ms**. Timing de animaciones de UI: **menos de 300ms**. "Slow in / slow out" (acelerar y frenar) para que no se vea robótico — post #137.
- Dropdowns: 150–250ms. Stagger de filas de una lista: cada 30ms. Botones al presionar: `scale(0.97)`. Salidas ~20% más cortas que las entradas. Popovers: inician en `scale(0.95)`. Nunca usar "spring"/bounce en transiciones de UI cotidianas (reservarlo para lo que realmente lo amerita) — post #84, Charles Liu.
- Confirmar una acción con un pulso visual ("pulse to confirm"), no solo un texto tipo "guardado" — la gente tiene que *sentir* el éxito, no solo leerlo. Al cambiar el valor de un elemento (ej. un ícono), crossfade con blur en vez de corte seco: un cambio brusco se lee como glitch, un blur se lee como morph. Al llegar a un límite de scroll/drag, resistencia que crece (rubber band) en vez de parar en seco — post #149, David Feldman.

## Reglas y código listos para pegar en el `CLAUDE.md` de un proyecto
10 reglas con valores exactos y CSS/JS copiables, pensadas para que cualquier UI que genere el agente las respete sin tener que pedirlas cada vez (post #138, Charles Liu):
- Entradas: arrancar desde `scale(0.97)` + opacidad 0, nunca desde `scale(0)`.
- Botones: `button:active { scale: 0.97 }` con `transition: scale 150ms ease-out`.
- Contraseña/input incorrecto: shake del campo (`translateX` 0, -10, 10, -6, 6, -3, 0px en 360ms) además de ponerlo en rojo.
- Steppers/wizards: el paso siguiente desliza desde la dirección en la que se avanza, nunca crossfade.
- Acordeones: `:root { interpolate-size: allow-keywords }` para poder animar `height: auto` sin que salte.
- Cosas que se mueven: siempre animar `transform` (y `opacity`), nunca `top`/`left`/`width`/`margin` — ver más abajo por qué.
- Cambio de tema (dark/light): apagar transiciones durante el cambio con `.theme-switching * { transition: none !important }` para que no se vea glitcheado.
- Tooltips: demorar solo el primero; con uno ya abierto, los siguientes aparecen al instante.
- Flicks y drags: al soltar, pasar a un spring que conserve la velocidad del gesto (`animate(y, 0, { type: "spring", duration: 0.5, bounce: 0, velocity })`) en vez de una transición de duración fija.
- Carruseles: pasado cualquiera de los extremos, resistencia que crece cuanto más se tira ("rubber band"), y vuelta con spring al soltar.
- Botones: desactivar mientras se envía el request (y cambiar el label) para que un doble click no lo mande dos veces. Íconos chicos: hit area de 44px con `position: absolute; inset: -10px` sin agrandar el ícono visual. Dark mode: fijar el tema en un script bloqueante en el `<head>` para que no parpadee al refrescar. Imágenes: `aspect-ratio` siempre puesto, para que no salten al cargar. Inputs: envueltos en `<form onSubmit>` para que Enter los mande. Anchors: `scroll-margin-top` igual a la altura del header fijo para que el título no quede tapado. Validación: en blur/submit, nunca en cada tecla (revalidar en vivo recién después de que ya mostró un error). Error de request: estado de error + botón de reintentar, nunca un spinner infinito. Toasts: pausar el timer al hacer hover o si la pestaña está oculta — post #148, Charles Liu.
- Popups/modales: siempre 3 formas de cerrar — botón de cerrar visible y con área de toque real (no una cruz chica y tenue), tap fuera del popup, y swipe-down o botón "atrás" del sistema. "Un popup es un invitado: dale una salida" — post #154, The Glide Studio.
- Radios anidados: `radio_interior = radio_exterior − padding`. Si da ~0, dejar un radio mínimo chico (no 0) para que no parezca un cuadrado. Verificarlo con el padding más grande y el más chico del sistema — post #161, Arshan Adili.

## Performance: animar la propiedad correcta
Hay dos formas de mover algo que se ven iguales pero rinden distinto: animar la **posición** (`top`/`left`/`width`/`margin`) obliga al navegador a remedir (layout/reflow) y repintar todo 60 veces por segundo — un celular no llega a hacerlo en los ~10ms por frame disponibles, y eso es el "stutter"/freeze típico de animaciones vibe-codeadas que andan bien en desktop y traban en mobile. Animar con **`transform`/`opacity`** corre en su propio hilo (el compositor/GPU), sin reflow ni repaint, por lo que sigue fluido aunque el JS principal esté ocupado. Al revisar una animación generada por IA que tiembla o va lenta en mobile, lo primero a chequear es si está animando layout en vez de `transform` — post #4, NextWork.

## Micro-interacciones premium estilo iOS (6 detalles invisibles)
1. **Press feedback**: reaccionar al instante del touch (0ms), no al soltar.
2. **Springs**: animar con física de resorte (rápido al inicio, ~1.5% de overshoot, luego asienta) en vez de timers lineales.
3. **Momentum**: un flick/swipe debe seguir deslizando por inercia tras soltar el dedo (hasta ~1000px), desacelerando gradual, no detenerse en seco.
4. **Rubber band**: al hacer scroll/drag más allá del límite, estirar (ej. 200px de pull = 86px de stretch) y rebotar — indica visualmente que se llegó al borde.
5. **Interruptible motion**: cualquier animación debe poder revertirse a mitad de camino sin esperar a que termine.
6. **Continuous corners (squircles)**: esquinas redondeadas con curva continua que entra gradual, no un empalme abrupto entre línea recta y círculo.
— post #34, Motion Ui Interface.

Más detalles del sistema que se dan por hechos — post #287, Arshan Adili: triángulo de play apenas a la derecha del centro, última letra de la contraseña visible un segundo, tocar arriba de todo para subir, click al girar la rueda, volver deslizando desde el borde y poder deshacer un envío.

Con el nombre exacto en SwiftUI — post #308, Liam: esquinas `style: .continuous`; números con `.contentTransition(.numericText())`; ícono que se transforma con el efecto replace; vibración con `.sensoryFeedback`; media hoja con `.presentationDetents`; estilos de texto (`.headline`, `.body`) para que respeten el tamaño de letra del usuario; material detrás del texto sobre fotos.

## Micro-interacciones de botón, contadores y momentos de recompensa
- **Catálogo de botones**: acción async → el botón pasa a spinner y después a check; acción destructiva → hold-to-confirm (se llena mientras se mantiene presionado) o slide-to-confirm; código/input incorrecto → shake; like → corazón con "pop" + háptico; botón que crece y se transforma en la pantalla siguiente; "Copiar" → muestra "Copiado" ~1s y vuelve; botón "+" que despliega 3 acciones; switch con un rebote chico; botón liquid glass — post #166, Arshan Adili.
- **Contador numérico con "juice"** (saldo, puntos, stats): el número rueda en vez de saltar; squash & stretch con spring en cada incremento; empujón desde el lado de donde vino + mini wobble; pop del ícono y del número; flash blanco + glow suave; shine que barre los dígitos; partículas que vuelan desde el origen; combo acumulativo que se vuelve dorado — post #163, nib_studios.
- **Momentos de recompensa** (compra exitosa, logro, unboxing): anticipación (wobble/squash) → impacto (freeze de unos frames + shake) → revelación con luz/shockwave → partículas residuales que se quedan flotando — post #164, vasilev.yegor.
- **Transiciones que la IA no hace si no se las pedís**, con el detalle que las hace buenas — post #222, Charles Liu (inspirado en Jakub Antalik): número que entra con los dígitos escalonados; cambio de texto con blur suave; check de éxito con blur fuerte; checkbox que se dibuja; shake de error con la última sacudida más chica; grupo de avatares donde los vecinos también se levantan; skeleton → contenido con crossfade borroso; título con la segunda línea demorada; menú que crece desde el botón; «+» que se abre como líquido; like con partículas sueltas; borrar un input con disolución.
- **Mantener para confirmar**: el botón se llena mientras apretás y se cancela si soltás antes — post #224, Shiv (completa el catálogo del post #166).
- **Hover de botón con flecha (solo web con mouse)** — post #239, Kopp: la flecha se separa como una gota y vuelve apuntando adelante; salta de lado con rebote; se estira hasta llenar el botón; sale por la derecha y entra por la izquierda empujando el texto; crece desde el costado; encaja en la punta. También: relleno por píxeles, esquinas de visor de cámara, texto que rueda a una copia nueva. Elegir uno por sitio.

## Transiciones entre pantallas y estados
- **Origin awareness**: las cosas crecen/aparecen desde donde se hizo click o tap, nunca desde un centro arbitrario — esto vale tanto para modales y popovers como para transiciones de entrada/salida en general: deben salir del elemento que las dispara (el "trigger"), y al cerrarse volver a ese mismo trigger, nunca hacer fade al centro de la pantalla — posts #84 y #137.
- **Shared element transition**: reusar el mismo layout ID entre objetos compartidos en dos pantallas distintas para que la animación de layout entre ambas se sienta como una sola pieza continua, no un corte — post #84.
- **Staggering**: los elementos de una lista o grupo entran uno después del otro, nunca todos juntos — post #137.
- **Arcs**: el movimiento de un objeto debe seguir un arco, no una línea recta — post #84 y #137.
- **Cambio de tema**: el tema nuevo se abre desde el punto exacto donde tocaste. **Pasos de progreso**: cada paso completo se conecta con el siguiente. **Selección múltiple**: al arrastrar varios elementos se juntan en una pila. **Estado vacío**: cuando se va el último elemento, el estado vacío entra con naturalidad, sin salto — post #224, Shiv. El cambio de tema animado choca con la regla de apagar transiciones del post #138: o se hace un solo barrido controlado, o ninguna.
- **Más transiciones que hay que pedir** — post #262, David Feldman: texto que se descifra letra por letra hasta el titular; tarjeta que se levanta al arrastrar, con más sombra, mientras la lista le hace lugar; avisos que se comprimen en una pila y se abren; acciones de swipe que se estiran detrás de la fila; carrusel con las tarjetas de los costados más chicas y borrosas; fila borrada que se pliega y la lista cierra el hueco.
- **Otras 6** — post #271, Oloyede Emmanuel: la perilla del interruptor se estira al deslizar; en la pastilla de pestañas el borde de adelante llega antes que el de atrás; el brillo del esqueleto revela el contenido; el botón se vuelve la barra de progreso y vuelve; el buscador se despliega desde el ícono; lo que arrastrás se inclina según la velocidad.
- **Barras de pestañas por nombre** — posts #283, Stefan, y #284, Arshan Adili: pastilla flotante, punto que se desliza, vidrio, botón central, nombre que aparece, muesca curva, neón, emoji que rebota, número de avisos, mancha que se transforma. Elegir una.
- **Una forma que une pantallas** — post #292, DailyFlutterUI: la misma onda de color es fondo de la carga, encabezado del login y encabezado del registro; cambia de forma en vez de cambiar de pantalla.
- **Change blindness**: la gente no ve un cambio que no vio pasar. Si algo cambia por una acción en otra parte de la pantalla, animalo — post #213, bendoescareer.

## Loading states (nombrar el tipo exacto, no "un spinner")
8 tipos a conocer y cuándo usarlos: skeleton loader, barra de progreso, pull-to-refresh, spinner, loader pulsante, loader dentro del botón (el botón mismo muestra que está procesando — evita doble click mientras se envía un formulario o checkout), infinite scroll loader, loader de pantalla completa — post #140. Evitar un spinner genérico o una pantalla en blanco sin feedback: es una de las señales más típicas de "AI slop" (ver `vibecoding-launch-checklist`) — usar Skeleton Loaders en su lugar — post #30.

## Velocidad percibida (que se sienta rápida aunque el server tarde)
- Skeleton con la forma del contenido en vez de spinner, y **blur placeholder** en imágenes para que nada aparezca de golpe — posts #155 (lnunesdesigns) y #178 (Nuhu Shaik).
- Abrir la app mostrando los datos en caché de la última vez y revalidar en background — post #155.
- **Optimistic UI**: al tocar like/enviar, cambiar la UI (y animar la interacción) al instante y sincronizar con el server en background — posts #155 y #178.
- Disparar acciones en `pointerdown` en vez de `click`: ahorra ~100ms por tap — post #155.
- Prefetch de la siguiente pantalla/post en hover o `touchstart` — posts #155 y #178.
- Empezar el upload antes de que toquen "publicar"; no mostrar spinner en cargas rápidas; texto de estado específico en vez de "Cargando..."; búsqueda mientras se tipea; animaciones cortas; barra de progreso que acelera al final para sentirse más rápida — post #178, Nuhu Shaik.
- Más estados de carga — post #316, David Feldman: resultados que aparecen a medida que llegan; porcentaje real y no inventado; espacio reservado para que nada salte; cargar la tanda siguiente antes de llegar al final; reintento automático con cuenta regresiva; en tareas largas, dejar que se vaya y avisarle cuando esté.

## Vocabulario técnico para pedir animaciones precisas (en vez de "que se vea fluido")
Términos a usar literalmente en el prompt para que el agente entienda exactamente qué pedís: *origin-aware animation, stagger, interruptible animation, shared element transition, progressive disclosure, optimistic update, layout shift, touch target, affordance, safe area, line length, combo box, skeleton screen, empty state* — post #133.

19 principios de animación de UI (mezcla de los 12 principios clásicos de animación de Disney + leyes de UX, útiles como checklist de calidad): exaggeration, origin awareness, staggering, squash and stretch, rubber banding, Doherty threshold (<400ms), anticipation (un pequeño "envión" antes del movimiento principal), Fitts's law (targets grandes y cercanos), slow in/slow out, Hick's law (más opciones = decisión más lenta), follow-through (los detalles siguen moviéndose un instante después de que frena lo principal), arcs, Von Restorff effect (lo distinto se destaca), timing (<300ms), interruptible motion, secondary action, solid drawing (dar profundidad/volumen a lo plano), frequency of use (cuanto más se usa algo, menos animación debería tener), peak-end rule (se recuerda el mejor momento y el final) — post #137.

Reconocer antes que recordar: mostrar los atajos y las opciones en vez de esperar que se los acuerden — post #213, bendoescareer.

## Micro-interacciones en un componente interactivo, paso a paso (ejemplo real: age picker)
13 principios aplicados en capas, mostrando que "funciona" y "se siente bien" son etapas distintas del trabajo: Fitts's law, jerarquía visual (lo elegido es lo más grande), Von Restorff effect (un solo color de acento, en un solo lugar), object constancy (los números deslizan en vez de reemplazarse, para que el ojo los siga), snapping, motion blur al cambiar de valor, natural mapping (la dirección del gesto coincide con el resultado esperado), tabular figures (cada dígito con el mismo ancho, nada "salta"), animar solo el delta (solo se mueve lo que cambió), inercia, feedback multimodal (visual + sonoro), pistas de hover antes de interactuar, y skeuomorfismo cuando ayuda a que el control se entienda sin instrucciones — post #111, Charles Liu. Orden de capas para iterar un componente generado por IA: 1) draggable + arreglar jerarquía visual; 2) transición animada + snapping; 3) blur durante la animación + espaciado tipográfico consistente; 4) inercia + un "click" de feedback por cada valor; 5) curvarlo como rueda 3D — no parar cuando "funciona" — post #179, Charles Liu. El mismo tipo de capas aplica a un campo de contraseña: validación inline mientras se tipea (no esperar al envío), agrupar caracteres en chunks legibles, un indicador que se "cierra" visualmente al completarse en vez de una etiqueta "débil/fuerte", tipografía monoespaciada para que la transición entre caracteres no salte, y sonido sincronizado con cada acierto — post #124.

## Glassmorphism y shaders: cómo describirlo para que no quede un filtro plano
El error común es pedir "vidrio" y obtener un rectángulo blanco translúcido con blur — eso es solo un filtro, no vidrio real. Un vidrio real hace 3 cosas: **refracta** (lo que está detrás se magnifica en el centro y se dobla en los bordes), **capta la luz** (un borde delgado y brillante recorre su filo) y **refleja** (un destello se desliza mientras se mueve). Pedirle a la IA el shader nombrando explícitamente estos tres componentes — refracción, borde (rim light), reflejo — en vez de "transparente y borroso" — post #17, Ugoki AI.

## Catálogo de estilos visuales/de motion para pedirle a una IA
Nombrar el estilo exacto da resultados mucho más dirigidos que describir el efecto con palabras propias. Lista consolidada (varios creadores repiten la misma base): liquid morph, holographic foil/holographic, bauhaus shapes, neon glow, dithering, clay 3D, halftone dots, kinetic typography, particle swarm/particles, risograph print, glitch effect, topographic lines, glass morphism, paper cutout, vaporwave grid, flow fields, metaballs, pixel art, chalkboard/tiza, glow sketch, estilo PS2, comic art, flat vector, minimal line, CGI motion, Lego style, explainer 3D, wireframe 3D, isometric, gradient mesh, split flap display, retro VHS, blueprint, art deco, neo-brutalism, ASCII art, raymarched fractals — posts #8, #68, #54, #91.

Efectos de hero/portfolio por "manipulación directa" (la página se mueve cuando el usuario se mueve): **Dot Matrix Reveal** (grilla de puntos que se enfoca en el producto), **Liquid Distortion** (el cursor arrastra la imagen como líquido y vuelve), **Particle Morph** (proyectos de partículas que estallan y se rearman al scrollear), **Rift Transition** (la sección se rompe en grietas de píxeles hacia la siguiente), **Floral Scramble** (elementos delante/detrás del titular que huyen del cursor), **Grid Collage** (retrato en tiles que flipean a otros diseños), **Record Wall / Book Flip** (hover saca el objeto del estante, click lo abre), **Warped Grid** (wireframe que se curva como pozo de gravedad detrás del hero), **Walkthrough Zoom** (cámara que entra por una ventana; cada botón lleva al siguiente cuarto) — post #176, Charles Liu.

## Qué herramienta para qué
La lista es del post #300, Adam Hayes; el orden por uso es nuestro. Interfaz en React: Motion. Secuencias y scroll: GSAP, Lenis. Ilustraciones que reaccionan: Rive, Lottie. 3D: Three.js, React Three Fiber, Babylon.js, OGL, Spline (visual), Theatre.js (línea de tiempo). 2D con muchos elementos: PixiJS, p5.js. Componentes para copiar: shadcn/ui, Magic UI, Aceternity UI, React Bits. Si alcanza con CSS, no sumar ninguna.

## Qué evitar: señales de animación/UI genérica ("AI slop" de movimiento)
- Captions/texto sobre-animados palabra por palabra (pedir que anime de a 2-3 palabras).
- El "pop effect" por defecto en cada elemento que aparece — no todo necesita estar animado.
- Carruseles como formato por defecto: delatan edición/diseño hecho con IA sin criterio.
- Mezclar varios estilos de animación en un mismo proyecto en vez de mantener uno solo consistente ("kinetic movement" genérico por default).
- Fade-on-scroll aplicado a absolutamente todo, cursor con estela/beams, esquinas redondeadas puestas en todo por default sin motivo.
- Animaciones de entrada rebuscadas sobre capturas de pantalla o material real: ponerlas directo, sin animación de entrada innecesaria.
- Si un panel ya entra deslizándose, no animar también sus links/hijos: el peso extra molesta — post #182, Charles Liu (vía Emil Kowalski).
- Sonido en cada incremento repetido: los testers de nib_studios silenciaron el juego porque cada moneda tenía su sonido; quedó un solo pop suave. El feedback tiene que ayudar, no gritar. Matiza el "sonido sincronizado" de los posts #143 y #124: en acciones puntuales suma, en las repetitivas satura — testear — post #163.
— posts #89, #132, #75 (ver `vibecoding-launch-checklist` para el resto de señales de "AI slop" que no son de movimiento: copy genérico, paleta morado/azul, favicon, etc.).

## Sitios reales como referencia en vez de "que se vea premium"
Un LLM sin más contexto que "hazlo premium" promedia hacia lo genérico (gradiente grande, grid limpio, fade-in on scroll). Da mejor resultado nombrar un sitio real por aspecto puntual: **animaciones → apple.com**, diseño UI → linear.app, **micro-interacciones → framer.com**, onboarding → duolingo.com, dashboards → notion.com, layouts de landing → stripe.com, tipografía → pentagram.com, minimalismo → muji.com, búsqueda/filtros → airbnb.com, dirección de arte → aesop.com — pedirle a la IA que tome esos principios y los adapte a la marca propia, en vez de una descripción ambigua — posts #134 y #67 (este último, Textura, agrega que el "buen gusto" no se consigue con una sola frase: se arma guardando prompts de referencia ultra-detallados — layout exacto, timings de animación, jerarquía — de sitios que ya funcionan).

## Cómo usarlo
Para revisar o pedir animaciones de un proyecto propio: repasar primero "Las 3 cosas que más cambian la percepción" y el checklist de "Qué evitar", después aplicar el vocabulario y los valores de timing/easing de las secciones de arriba en vez de pedir "que se sienta fluido/premium" en genérico, y pegar las reglas con código de la sección 3 directo en el `CLAUDE.md` del proyecto para que se respeten por default en toda la UI que se genere después.

Fuente: análisis de reels guardados en `~/Downloads/reels-analysis/DOCUMENTO.md` (posts #4, #8, #17, #28, #30, #34, #54, #67, #68, #75, #84, #89, #91, #111, #124, #132, #133, #134, #137, #138, #140, #143, #148, #149, #154, #155, #161, #163, #164, #166, #176, #178, #179, #182, #190, #213, #222, #224, #239, #262, #271, #283, #284, #287, #292, #300, #308, #316 del documento).
