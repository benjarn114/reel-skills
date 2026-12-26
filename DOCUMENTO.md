# Análisis de Reels de Instagram — Documento final

377 reels guardados (323 con ficha completa y 54 en «Otros guardados», al final), analizados con `yt-dlp` (video/caption) + Groq Whisper (transcripción de audio). (3 posts no se pudieron descargar — borrados o privados: 2 de la Tanda 4, 1 de la Tanda 5 — ver `links.md`.)

---

### 1.
## thelandingweb — https://www.instagram.com/p/DcSfP2luzsy/

**Caption:** Comment "SEO" do you know exactly what to do after you publish your website #webdesign #businessowner #entrepreneur #webdesigner

**Transcripción:** 10 things you should do right after publishing your website: set up Google Search Console, submit your sitemap, set up Google Analytics, create a Google Business profile, add your keywords, fix your page titles and descriptions, make sure it looks good on mobile, check your website speed, start building backlinks, and keep your website updated.

**Qué dice / enseña:** Checklist de 10 pasos post-lanzamiento de un sitio web, enfocado en SEO técnico básico y presencia online (Search Console, Analytics, Google Business, sitemap, metadata, mobile, velocidad, backlinks, mantenimiento).

**Herramientas/skills que menciona:** Ninguna skill de IA/código — es un checklist de marketing/SEO manual, no hay comando ni herramienta de agente para "instalar".

**Cómo aplicarlo:** Si tenemos un sitio propio, usar esto como checklist de lanzamiento (no requiere ninguna skill nueva; son pasos manuales en Google Search Console / Analytics / Business Profile).

---

### 2.
## Arastoo — https://www.instagram.com/p/DfKPFDwz2aA/

**Caption:** Glassy Dashboard V8 Modern & Minimal UI ✨. A stunning glassmorphism dashboard featuring elegant translucent elements, smooth visuals, and a premium dark interface. 💎 Modern Glassmorphism Design, Premium Dark UI, Smooth Animations & Effects, Beautiful Blue Glow Accents, Responsive Layout. Built with React.js & CSS3. Comment "Code" to get the code link. #webdevelopment #reactjs #frontend #javascript #css

**Transcripción:** El audio detectado es solo una palabra suelta ("you"), sin contenido hablado real — el reel es puramente visual (showcase del dashboard).

**Qué dice / enseña:** Muestra (visualmente, sin narración) un dashboard con estética glassmorphism: elementos translúcidos, fondo oscuro premium, animaciones suaves y acentos de glow azul. Es una pieza de showcase/portfolio de UI, no un tutorial paso a paso en el propio video — el código se comparte por DM a quien comente "Code".

**Herramientas/skills que menciona:** React.js y CSS3 como stack de construcción. No menciona herramientas de IA ni comandos de agente; es diseño de interfaz hecho a mano/con código tradicional.

**Cómo aplicarlo:** Tomar como referencia visual de estilo (glassmorphism, dark UI, glow accents) para dashboards propios en React/CSS. Si se quiere reproducir, se puede pedir a un asistente de código que genere un dashboard con las mismas características (translucidez vía backdrop-filter, paleta oscura, acentos de color) en lugar de depender del código que regala el autor por DM.

---

### 3.
## CJ — https://www.instagram.com/p/DekASnnAK3z/

**Caption:** Some of my favourite visual hooks I've used this year! Cuando pensás en "hook" es fácil pensar automáticamente en algo verbal (una pregunta, afirmación, etc.) para detener el scroll, pero un hook es en realidad cualquier cosa que capture la atención del viewer lo suficiente para que se detenga en medio del scroll. Y los hooks son importantes, como seguro ya te dijeron hasta el perro. Pero lo que hacés después para que alguien quiera ver el resto del video es igual de importante. Así que divertite con los hooks, pero no gastes toda tu energía solo en ellos.

**Transcripción:** Post sin audio (carrusel de imágenes); se analiza solo con el caption.

**Qué dice / enseña:** Reflexión sobre "hooks" visuales (no solo verbales) en contenido de video corto: un hook es cualquier elemento que capture la atención y detenga el scroll (puede ser visual, no solo una frase o pregunta). Advierte no gastar toda la energía creativa en el gancho inicial — lo que sigue después también importa para retener la atención.

**Herramientas/skills que menciona:** Ninguna herramienta de IA/código — es consejo de creación de contenido/edición de video (técnica narrativa/visual), no técnico.

**Cómo aplicarlo:** Al armar reels o contenido corto, diseñar ganchos visuales (no solo texto o preguntas habladas) en los primeros segundos, y planificar también el desarrollo posterior del video para no depender únicamente del hook inicial.

---

### 4.
## NextWork | Learn AI — https://www.instagram.com/p/DbV3uAZiIxx/

**Caption:** CSS vs. Javascript 🫨. Follow and comment "projects" for hands-on projects to add to your resume (step-by-step guide included)! #ai #coding #vibecoding

**Transcripción:** Sketch de un "jefe" y un desarrollador sobre por qué una animación de menú (slide-in) hecha con "vibe coding" funciona bien en laptop pero traba en el celular. El punto técnico: no es un tema de CSS vs JavaScript como lenguaje, sino de *cómo* se anima. Hay dos formas de mover un elemento que se ven iguales en pantalla: animar la **posición** (cambiar dónde está ubicado realmente en la página) o animar con **transform** (desplazar visualmente el elemento ya pintado, sin mover su posición real). Al animar por posición, el browser tiene que volver a medir (layout) y repintar (paint) todo el layout 60 veces por segundo — algo que un celular no llega a hacer en los ~10ms por frame disponibles, lo que genera el "stutter"/freeze. Al usar `transform`, el navegador no tiene que remedir ni repintar: la GPU simplemente desliza la imagen ya pintada, por eso es mucho más fluido. También aclara que ahí sí importa el lenguaje: tu código JS, el layout y el paint comparten un mismo "carril" (el hilo principal) — si tu JS lo tapona, la animación se traba con él. En cambio, una animación CSS con `transform` corre en su propio carril (compositor), por lo que sigue fluida incluso si el JavaScript está bloqueado. Cierra invitando a crear un proyecto gratis en nextwork.ai con documentación del tema.

**Qué dice / enseña:** Explica la diferencia de performance entre animar la posición de un elemento (layout/reflow + repaint costosos) versus animarlo con `transform` (que corre en la GPU/compositor sin reflow), y por qué eso causa que animaciones "vibe-codeadas" se vean fluidas en desktop pero traben en mobile.

**Herramientas/skills que menciona:** No menciona herramientas de IA/código específicas más allá de "vibe coding" como concepto general (generar código con asistentes de IA sin revisar el detalle de implementación) y la plataforma nextwork.ai para hacer proyectos guiados. No da comandos ni nombres de librerías concretas.

**Cómo aplicarlo:** Al pedirle a una IA que programe animaciones de UI (menús, modales, transiciones), priorizar que use `transform`/`opacity` en vez de propiedades que afecten el layout (`top`, `left`, `width`, `margin`, etc.), especialmente si el target incluye mobile. Es un buen criterio de revisión de código generado por IA: si una animación tiembla o va lenta en celular, revisar si está animando propiedades de layout en vez de `transform`.

---

### 5.
## Ian Tang — https://www.instagram.com/p/DeWzv0mMi8_/

**Caption:** (sin texto de caption)

**Transcripción:** Cuatro tips para diferenciar tus videos hechos con IA (Claude/herramientas de video por IA) de los de otros. Uno: usar efectos open source — como tu video es "frío" (sin estilo propio), la IA puede tomar proyectos existentes; ejemplos: pinceladas con textura, orbes de partículas animadas, entre otros — darle a la IA el link del proyecto y personalizarlo. Dos: usar tu propia música — la música define el ritmo y el mood, es la decisión de dirección de arte más importante; hay que decirle a la IA en qué beats deben caer los movimientos grandes. Tres: archivo de marca (brand file) — color, tipografía, movimiento; agregar tus propios trabajos o referencias antes de que empiece a generar. Cuatro: un sitio web que junta más de 400 videos más los prompts compartidos (no se menciona el nombre exacto del sitio en el audio).

**Qué dice / enseña:** Enseña cómo lograr que un video generado con IA no se vea "genérico" o igual al de cualquier otro, dándole a la herramienta: (1) proyectos/efectos de referencia open source, (2) música propia con indicaciones de sincronización de movimiento a los beats, (3) un archivo de marca con colores/tipografía/estilo de movimiento, y (4) explorar una librería de +400 videos de ejemplo con sus prompts para inspirarse.

**Herramientas/skills que menciona:** Habla genéricamente de "cloud" (probablemente refiriéndose a Claude como herramienta de generación/edición de video por IA, dado el contexto de la cuenta) y de usar un "brand file" (archivo de marca) como input. No da nombres concretos de comandos, repos o el sitio web específico de los 400 videos — queda implícito, no explícito en el audio.

**Cómo aplicarlo:** Antes de generar un video con una herramienta de IA (ej. Claude), preparar: (a) referencias de efectos/proyectos abiertos que quieras reutilizar, (b) la pista de música propia y notas de qué beats deben coincidir con los cortes/movimientos clave, y (c) un "brand kit" propio (paleta, tipografía, ejemplos de estilo de movimiento) para que el resultado no sea genérico. Esto es compatible con la skill `brand-intake` de este entorno, que justamente genera un `brand.md`/`MOTION.md` para que otras skills de video lean antes de animar.

---

### 6.
## Agentic Fact — https://www.instagram.com/p/DfKQ1d6o-r3/

**Caption:** Your AI writes 1,000 lines of code for a job that needs 100. Andrej Karpathy, who coined "vibe coding", asks it "couldn't you just do this instead?" and it happily cuts it down to 100 on the spot. And that's not even its most common mistake: it guesses what you meant and runs with it. So before it starts, tell your AI: list your assumptions first, and stop to ask me if anything is unclear. Write the minimum, nothing I didn't ask for, and if 200 lines could be 50, rewrite them. Only touch the lines this change needs (it sometimes deletes code it doesn't understand). And instead of "fix the bug", say "write a test that reproduces it, then make it pass". The 100 lines were always possible: ask before it starts, not after. Source: Andrej Karpathy's original post on AI coding mistakes, x.com/karpathy/status/2015883857489522876

**Transcripción:** Tu IA escribe mil líneas de código cuando cien alcanzarían. Andrej Karpathy, quien acuñó el término "vibe coding", le pregunta "¿no podrías simplemente hacer esto en su lugar?" y la IA al instante lo reduce a cien líneas. Ese ni siquiera es su error más común: adivina lo que querés y sigue adelante sin confirmar. Por eso hay que decirle a la IA: listá tus supuestos primero, y si algo no está claro, pará y preguntame. Decile: escribí lo mínimo, nada que no haya pedido, y si 200 líneas podrían ser 50, reescribilas. A veces borra código que no entiende, así que decile que toque solo las líneas que este cambio necesita. Y en vez de "arreglá el bug", decile "escribí un test que reproduzca el bug, y después hacelo pasar". Las cien líneas siempre fueron posibles, solo hay que pedirlo antes de que empiece, no después.

**Qué dice / enseña:** Da reglas concretas de prompting para que un asistente de IA (tipo Claude Code/Codex) escriba código más minimalista y seguro, basadas en errores comunes del "vibe coding" (sobre-generar código, asumir intenciones sin preguntar, borrar código que no entiende, "arreglar" bugs sin verificación real).

**Herramientas/skills que menciona:** No menciona herramientas de IA específicas por nombre (más allá de "AI" genérico) ni comandos concretos; es una cita/resumen de un post de Andrej Karpathy sobre errores de vibe coding, con las frases exactas a usar como prompt.

**Cómo aplicarlo:** Agregar estas instrucciones como reglas de prompting o incluso como reglas permanentes (ej. en un CLAUDE.md/AGENTS.md) al trabajar con un asistente de código: pedirle que liste sus supuestos y pregunte si algo no está claro antes de empezar, que escriba el mínimo código necesario, que solo toque las líneas que el cambio requiere, y que para bugs escriba primero un test que reproduzca el problema antes de "arreglarlo".

---

### 7.
## Austin Myers | AI Strategist for Brands and Business — https://www.instagram.com/p/DfKl-EPM0oI/

**Caption:** Follow and comment GUIDE for the step by step! Share with a friend ready to grow faster w AI. I'm leveling the playing field. Because I think people are tired of being TOLD they can edit videos with Claude and want to be shown HOW. So here's the entire thing. Every prompt. Every step to start editing your videos with Claude (or ChatGPT!). Because I want you to see HOW it's done. If you're building a business or a brand, but like me also between a 9-5, marriage, kiddos, and life. And just need to make the most of the time you have… My page is for you!

**Transcripción:** Flujo paso a paso para editar videos usando Claude (o ChatGPT/Codex) como editor de video:
1. Crear una carpeta en la computadora (ej. "AI Video Editor"); si usás Claude, abrir esa carpeta desde la tab de Code; si usás ChatGPT, usar Codex con el mismo esquema.
2. Darle a la IA un prompt que le indique qué herramientas necesita para editar videos, que también cree cuatro carpetas para organizar videos y ediciones.
3. Configurar un workflow limpio con otro prompt que simplifique cada paso siguiente.
4. Pasarle un prompt para que tenga una buena base de diseño de movimiento (motion design) para tus ediciones.
5. Crear tu "estilo de firma" (signature style) con un prompt, subiendo 3-4 videos propios, tus fuentes y colores de marca, y guardarlo.
6. Filmar el video y subirlo al chat, diciendo "let's edit this reel". Primero hace un "rough cut" (sacar tomas malas y silencios) y te lo presenta — hay que escucharlo con sonido para validar los cortes.
7. Si el rough cut está bien, dar dirección creativa (cómo querés que se sienta la historia del video); la IA genera un storyboard visual para revisar y ajustar.
8. Al aprobar el storyboard, la IA construye una apertura de 10-15 segundos para revisar.
9. Al aprobar la apertura, se edita el video completo siguiendo el storyboard; se puede pedir ajustes puntuales por timestamp (ej. "a los 6 segundos, hacé este cambio").
10. Al aprobar, decir "I approve this, make this final version" y queda lista para publicar, guardada en la carpeta de proyectos.
11. El feedback y los ajustes se guardan como "learnings" para que el editor de video mejore con el feedback futuro.
Menciona que convirtió todo esto en una guía completa (pedirla comentando "GUIDE").

**Qué dice / enseña:** Un workflow completo para usar Claude (o ChatGPT/Codex) como editor de video de extremo a extremo: desde armar la estructura de carpetas y el "signature style" de marca, hasta el rough cut automático, dirección creativa, storyboard, apertura, edición final y guardado de feedback/aprendizajes para iteraciones futuras.

**Herramientas/skills que menciona:** Claude (tab de "Code"), ChatGPT, Codex. Habla de crear carpetas específicas, prompts para configurar herramientas y "estilo de firma" (brand/motion style), y de un sistema de feedback que se guarda como "learnings". No da el texto literal de los prompts (dice que están en la guía que comparte por DM).

**Cómo aplicarlo:** Replicar el flujo en este entorno: crear una carpeta de proyecto con subcarpetas (raw footage, ediciones, assets de marca, outputs), definir un "signature style" (colores, fuentes, ejemplos de movimiento) similar a lo que hace la skill `brand-intake` (genera `brand.md`/`MOTION.md`), y pedirle a Claude que haga primero un rough cut, después un storyboard según dirección creativa, luego una apertura corta, y finalmente la edición completa — iterando por timestamp y guardando el feedback para mejorar futuras ediciones.

---

### 8.
## Byron — https://www.instagram.com/p/Dei6J0AvlXw/

**Caption:** Plenty of animation styles you can get Claude to do for you 🚀 #ai #aitools #claude #chatgpt #figma

**Transcripción:** Lista hablada (narración tipo catálogo) de estilos de animación/visuales que se le pueden pedir a Claude: Liquid Morph, ASCII Art, Holographic Foil, Bauhaus Shapes, Neon Glow, Dithering, Clay 3D, Halftone Dots, Kinetic Typography, Pixel Art, Particle Swarm, Risograph Print, Glitch Effect, Topographic Lines, Glass Morphism, Paper Cutout, Vaporwave Grid, Flow Fields, Metaballs ("Metabores" en el audio), Raymarched Fractals.

**Qué dice / enseña:** Es un catálogo/inspiración de estilos visuales y de animación (mayormente estéticas de motion design y shaders/efectos) que se pueden pedir como prompt a Claude para generar piezas visuales, sin explicar el "cómo" paso a paso ni mostrar código.

**Herramientas/skills que menciona:** Menciona Claude, ChatGPT y Figma en los hashtags como herramientas de IA/diseño con las que se pueden lograr estos estilos, pero no da prompts textuales ni instrucciones técnicas concretas — es solo la lista de nombres de estilos.

**Cómo aplicarlo:** Usar esta lista como banco de referencias/vocabulario al pedirle a Claude (o a las skills de motion de este entorno, como `motion-effects` o `motion-prompt-writer`) que genere un efecto visual específico — por ejemplo "hacé un título con estilo Kinetic Typography" o "animá esto como Particle Swarm" — en vez de describir el efecto desde cero.

---

### 9.
## Natalie Data Engineer — https://www.instagram.com/p/DehMUh_jdbK/

**Caption:** ok my reel was viral and i know you all want to paste this whole list into claude 😊 so i put all 111 in here (and text in the comments). go save it

**Transcripción:** Post sin audio — es un carrusel de imágenes (yt-dlp no encontró formatos de video en ninguna de sus slides; se recuperó solo la metadata/caption, no el contenido de las imágenes). No hay transcripción posible.

**Qué dice / enseña:** Por el caption, el post comparte una lista de "111" ítems (aparentemente datos/skills/herramientas, dado el contexto de la cuenta "Data Engineer") pensada explícitamente para pegar en Claude, pero el contenido real de la lista está en las imágenes del carrusel (no accesibles como texto desde acá) y/o en los comentarios del post original, no en el caption.

**Herramientas/skills que menciona:** Menciona a Claude como destino de la lista ("paste this whole list into claude"), pero no se puede ver qué lista es ni qué skills/herramientas concretas contiene, porque el contenido está en imágenes no legibles desde este análisis.

**Cómo aplicarlo:** No se puede aplicar el contenido concreto sin ver las imágenes del carrusel o los comentarios del post original (donde según el caption está el texto completo de los 111 ítems). Si se quiere aprovechar esta idea, habría que abrir el post manualmente en Instagram para copiar esa lista y recién ahí definir cómo usarla con Claude.

---

### 10.
## Mino Lee — https://www.instagram.com/p/DfIBHJ5iHI4/

**Caption:** comment "HOOKS" and i'll DM u all of my 255 viral hooks👇. i went through 738 of my reels and ranked every hook by real views. every one of these 7 has a reel over a million. steal the template, swap in ur own story. #1 is my best hook ever, 10 of the 37 reels i used it on went over 1M. and please stop opening with "today we're gonna be talking about…" mine got 2,191 views lol. comment "HOOKS" and i'll DM u all of my 255 viral hooks👇

**Transcripción:** Post sin audio — es un carrusel de imágenes (yt-dlp no encontró formatos de video en ninguna de sus slides; se recuperó solo la metadata/caption, no el contenido de las imágenes). No hay transcripción posible.

**Qué dice / enseña:** Por el caption, el post presenta 7 "hooks" (ganchos de apertura) para reels, cada uno probado en reels propios que superaron 1 millón de vistas (de un análisis de 738 reels propios). Advierte explícitamente que abrir un video con "today we're gonna be talking about…" es un hook débil (ejemplo propio con solo 2,191 vistas). El contenido real de las 7 plantillas de hook está en las imágenes del carrusel, no accesible desde este análisis.

**Herramientas/skills que menciona:** No menciona herramientas de IA/código — es consejo de guion/estructura narrativa para reels (copywriting de hooks), no técnico.

**Cómo aplicarlo:** No se puede replicar el contenido exacto de los 7 hooks sin ver las imágenes del carrusel (o pedírselos por DM comentando "HOOKS", como indica el autor). Como principio general aplicable igual: evitar aperturas tipo "hoy vamos a hablar de…" y en su lugar usar un gancho validado por datos propios (ver qué reels anteriores tuvieron mejor retención/vistas en los primeros segundos y reusar esa estructura).

---

### 11.
## Steven Law — https://www.instagram.com/p/DeqPXZguZOm/

**Caption:** how many do you know? 👇 #ai #claudecode #aiagents #learnai #buildinpublic

**Transcripción:** Veamos si realmente sabés de IA. LLMs, tokens, context windows, temperature, hallucination, system prompt, RAG, embeddings, vector databases, fine tuning, tool calling, MCP, agents, subagents, prompt caching, evals y context engineering. Si conocés eso, entonces sabés de IA. Así que vayan a construir algo, o seguime.

**Qué dice / enseña:** Es un "quiz"/checklist de conceptos clave del ecosistema de IA/LLMs que, según el autor, hay que conocer para decir que "sabés de IA": desde fundamentos (tokens, context window, temperature, hallucination, system prompt) hasta técnicas más avanzadas (RAG, embeddings, vector databases, fine-tuning, tool calling, MCP, agents, subagents, prompt caching, context engineering).

**Herramientas/skills que menciona:** Menciona MCP (Model Context Protocol) y "agents"/"subagents" como conceptos, y Claude Code en los hashtags (#claudecode), pero no da definiciones, comandos ni pasos concretos — es solo el listado de términos.

**Cómo aplicarlo:** Usar la lista como checklist personal de conceptos a dominar si se trabaja construyendo agentes o productos con IA (y como glosario de términos a buscar si alguno no es familiar: RAG, embeddings, vector databases, fine-tuning, tool calling, MCP, context engineering, prompt caching, evals).

---

### 12.
## Anthony Chávez | Usuarios para tu App — https://www.instagram.com/p/DfKRNMzRf13/

**Caption:** No construyas más features construyes tu moats defensivos que ningún otro Vibecoder te podrá quitar tan fácilmente.

**Transcripción:** Explica el concepto de "moat" (foso defensivo) aplicado a apps construidas con IA (Claude/Codex). Con herramientas como Claude, el código se puede replicar en una tarde, así que lo que protege un negocio ya no es la feature sino el foso. Da 4 tipos de moat: (1) Efecto de red (ej. WhatsApp: tus contactos ya están ahí), (2) Costo de cambiarte (ej. Spotify: perder tus playlists), (3) Datos propios (ej. Waze: datos de tráfico de millones de usuarios), (4) Confianza (ej. Mercado Libre: garantía de devolución). Ninguno de los cuatro se copia con un prompt. Recomienda elegir uno desde el día uno: que el usuario deje algo que se quede, invite a otros, o confíe en la app.

**Qué dice / enseña:** Que en la era del "vibecoding" (construir apps rápido con IA), la ventaja competitiva ya no está en el código (fácilmente replicable) sino en moats defensivos: efecto de red, costos de cambio, datos propios o confianza/reputación.

**Herramientas o skills de IA/código que menciona:** Menciona Claude y Codex como las herramientas de IA que permiten clonar código rápidamente (el contexto que hace necesario el moat), pero no enseña ningún comando, skill o workflow concreto de código — es un concepto de estrategia de producto, no un tutorial técnico.

**Cómo aplicarlo:** Antes de construir más features, identificar cuál de los 4 moats aplica al proyecto propio (red, switching cost, datos, confianza) y diseñar el producto para reforzar ese moat desde el inicio, en vez de competir solo en velocidad de desarrollo con IA.

---

### 13.
## Cooked Dev — https://www.instagram.com/p/DfFSwGNIyrU/

**Caption:** Anything I forgot? Drop it below 👇 #buildinpublic #ai #vibecoding #appsecurity #app

**Transcripción:** Lista de checklist de seguridad para una app antes de lanzarla: ocultar API keys, revisar variables de entorno, proteger rutas de admin, agregar autenticación correcta, revisar accesos de usuario, sanitizar formularios, proteger contra XSS, agregar rate limiting, asegurar endpoints de API, revisar configuración de CORS, agregar security headers, apagar debug mode, actualizar dependencias, quitar paquetes sin usar, revisar archivos expuestos, asegurar la base de datos, hashear passwords correctamente, revisar el historial de git por secretos filtrados, y correr una auditoría de seguridad completa.

**Qué dice / enseña:** Checklist de seguridad (security audit) pre-lanzamiento para una app "vibecodeada", cubriendo manejo de secretos, auth, sanitización de inputs, rate limiting, hardening de infraestructura y dependencias.

**Herramientas o skills de IA/código que menciona:** No menciona ninguna herramienta o skill específica de IA/código — es una checklist genérica de buenas prácticas de seguridad aplicable a cualquier stack, sin nombrar comandos ni productos concretos.

**Cómo aplicarlo:** Usar esta lista como checklist manual antes de publicar cualquier proyecto propio: revisar env vars/API keys, auth en rutas admin, sanitización de forms, rate limiting, headers de seguridad, dependencias actualizadas y grep del historial de git por secretos filtrados.

---

### 14.
## Gin Lee — https://www.instagram.com/p/DZI6s_dRoe6/

**Caption:** Why simple videos work best sometimes! If you're working in a b2b company, adding too much style/motion can bother your client reading the message. That's why the more complex the product, the more clear and simple your video should be.

**Transcripción:** Diálogo entre dos personas (cliente y diseñador) sobre un video comercial. El diseñador explica que, al ser un video para una empresa B2B (que vende a otros negocios con productos/problemas complejos), el video debe priorizar claridad por sobre estilo. Los comerciales estilizados funcionan mejor en B2C (productos simples para consumidores finales). La ventaja de un video simple en B2B es que permite producir más variaciones y campañas manteniendo leads consistentes.

**Qué dice / enseña:** Que el nivel de "styling"/motion en un video comercial debe ser inverso a la complejidad del producto: productos complejos (típico B2B) necesitan videos simples y claros; productos simples (típico B2C) permiten videos más estilizados y decorativos. Además, los videos simples facilitan producir más variaciones de campaña.

**Herramientas o skills de IA/código que menciona:** Ninguna — es un principio de estrategia de diseño/marketing de video, sin mencionar ninguna herramienta de IA o código.

**Cómo aplicarlo:** Al crear contenido de video para un producto o servicio B2B/técnico, priorizar claridad y simplicidad visual sobre motion/estilo elaborado, y aprovechar esa simplicidad para generar más variaciones de creatividades/anuncios con menos esfuerzo.

---

### 15.
## Vibe Coder — https://www.instagram.com/p/DfHz54iOso8/

**Caption:** How to avoid unexpected bills. #vibecoding #claudecode #ai

**Transcripción:** Historia de alguien que recibió una factura de servidor de $14,000 porque un bot encontró su app a las 2am y la golpeó 40 millones de veces; cada hit corría la IA y eso se cobraba. Explica 3 medidas que usan ingenieros reales para evitarlo: (1) Rate limiting — cada visitante tiene 100 requests por minuto, después de eso se bloquea, y un request bloqueado cuesta casi nada; (2) Rutas caras protegidas — cualquier endpoint que corre la IA debe requerir login (sin cuenta, no hay IA); (3) Tope de gasto — alerta por email a $50, corte automático a $100, así en el peor caso se pausa la app, no la cuenta bancaria. Termina con un prompt de ejemplo: "Claude, add rate limiting, require a login for the AI, and cap spending at $100."

**Qué dice / enseña:** Cómo evitar facturas de servidor/IA inesperadamente altas por ataques de bots o abuso, mediante rate limiting, requerir autenticación en endpoints que llaman a un modelo de IA, y configurar un tope de gasto (spend cap) con alertas.

**Herramientas o skills de IA/código que menciona:** Menciona Claude (Claude Code) como el agente al que se le pide implementar estas protecciones mediante un prompt directo ("Claude, add rate limiting, require a login for the AI, and cap spending at $100"), pero no detalla una skill o comando específico más allá de ese prompt.

**Cómo aplicarlo:** En cualquier app propia que use una API de IA, pedirle al agente de código (ej. Claude Code) que implemente rate limiting por visitante, requiera login para cualquier endpoint que invoque IA, y configure un tope de gasto con alertas (ej. aviso a $50, corte a $100) para evitar sorpresas de facturación.

---

### 16.
## Arthur — https://www.instagram.com/p/DfAZMAjseOQ/

**Caption:** How to make cuts like in the movies 🎬 Day 9/365 #storytelling #videoediting #filmmaking #editingtips #cinematic

**Transcripción:** Técnica de edición de video llamada "cortes invisibles": el siguiente plano debe comenzar exactamente en el mismo punto donde estaban los ojos del espectador al final del plano anterior. Mover la mirada del espectador hacia un nuevo punto de foco permite cortar sin incomodidad visual para la audiencia. Recomienda usar esta técnica en todos los videos.

**Qué dice / enseña:** Técnica de edición de video (match cut / continuidad de mirada): alinear el punto de foco visual entre el final de un plano y el inicio del siguiente para lograr transiciones fluidas e "invisibles" al espectador.

**Herramientas o skills de IA/código que menciona:** Ninguna — es una técnica de edición de video tradicional (cinematografía/montaje), sin mencionar herramientas de IA ni código.

**Cómo aplicarlo:** Al editar video (reels, contenido de marca, tutoriales), planear los cortes para que el nuevo plano arranque en el mismo punto donde el ojo del espectador quedó fijo en el plano anterior, logrando transiciones más profesionales y menos abruptas.

---

### 17.
## Ugoki AI — https://www.instagram.com/p/DfAvhRORrIB/

**Caption:** Want to learn AI-powered motion design? DM us UGOKI and we'll send you the link 🔥 #claude #motiondesign

**Transcripción:** Explica cómo lograr el efecto de "glass" (vidrio) estilo iOS 26 correctamente, en vez del error común (un rectángulo blanco algo transparente y borroso, que es solo un filtro, no vidrio real). El vidrio real hace 3 cosas: refracta (lo que está detrás se magnifica en el centro y se dobla en los bordes), capta la luz (un borde delgado brillante recorre su filo) y refleja (un destello se desliza mientras se mueve). Con esas tres palabras (refracción, borde, reflejo) Claude puede escribir el shader.

**Qué dice / enseña:** Cómo describir correctamente el efecto visual "glassmorphism" estilo iOS 26 para que una IA genere un shader fiel: diferenciando un vidrio real (que refracta, capta luz y refleja) de un simple filtro translúcido/blur.

**Herramientas o skills de IA/código que menciona:** Menciona a Claude como la IA que, a partir de las palabras clave "refracción, borde (rim), reflejo", puede escribir el shader del efecto de vidrio. No da el prompt completo ni un comando específico, solo el concepto/vocabulario a usar.

**Cómo aplicarlo:** Al pedirle a Claude (o cualquier IA generativa de código) un efecto de vidrio/glassmorphism, especificar explícitamente los tres componentes técnicos — refracción, brillo en el borde (rim light) y reflejo dinámico — en vez de describirlo solo como "transparente y borroso", para obtener un shader más realista.

---

### 18.
## Griffin Wooldridge — https://www.instagram.com/p/DfGCFq_KBl7/

**Caption:** AI slop vs. senior designer

**Transcripción:** Describe una tendencia donde diseñadores muestran antes/después de "AI slop" (diseño genérico de IA) transformado en interfaces de usuario pulidas. La tendencia la inició Damir Sokolovsky con un video en X mostrando los pasos exactos para convertir un dashboard genérico en una UI moderna que parece hecha por un diseñador senior; ese video superó 1 millón de views. Sokolovsky planea lanzar una "skill" que empaqueta sus principios de diseño. Otros diseñadores también publicaron antes/después similares en apps móviles, diseño web, etc.

**Qué dice / enseña:** Que existe una tendencia viral de mostrar cómo transformar interfaces genéricas generadas por IA ("AI slop") en diseños de nivel "senior designer" aplicando principios de diseño concretos, y que esos principios se están empaquetando como una "skill" reutilizable para mejorar el output de diseño de agentes de IA.

**Herramientas o skills de IA/código que menciona:** Menciona a Cloud Code (Claude Code) como uno de los agentes de IA cuyo output de diseño se busca mejorar, y menciona que Damir Sokolovsky va a lanzar una "skill" que empaqueta sus principios de diseño para ese fin — sin detallar aún el contenido de esa skill.

**Cómo aplicarlo:** Estar atento al lanzamiento de skills de diseño (como la que menciona Sokolovsky) para mejorar el output visual de agentes como Claude Code, y en el mientras, revisar ejemplos de antes/después de "AI slop" a UI pulida para identificar qué principios de diseño aplicar manualmente a los propios proyectos (jerarquía, espaciado, tipografía, etc.).

---

### 19.
## Ugoki AI — https://www.instagram.com/p/De_P7Y7RfrR/

**Caption:** Do you want to create this kind of motion design using AI? Comment UGOKI and we'll send you the link 🔥 #claude #motiondesign

**Transcripción:** El post no tiene narración hablada; la transcripción solo detectó "Music" (música de fondo), sin diálogo ni voz en off. Se analiza únicamente con el caption.

**Qué dice / enseña:** A partir del caption: promociona un tipo de motion design generado con IA (asociado a Claude), e invita a comentar "UGOKI" para recibir el link con más información/tutorial — es contenido promocional de la cuenta Ugoki AI, no explica una técnica específica en el propio post.

**Herramientas o skills de IA/código que menciona:** Menciona a Claude (vía el hashtag #claude) como la IA usada para el motion design mostrado, pero no explica ningún método, prompt o skill concreto en el contenido visible (caption/transcripción).

**Cómo aplicarlo:** No hay suficiente información técnica en este post para aplicar directamente; serviría como referencia visual de qué es posible lograr en motion design con Claude, pero habría que conseguir el link/guía mencionado en el caption para los detalles del método.

---

### 20.
## Opus Jake — https://www.instagram.com/p/De6vxpANdgK/

**Caption:** Comment MOD and I'll send you all 3 mods + the setup guide. Estos 3 "mods" ayudan a que Claude trabaje entre chats, optimice el gasto de tokens y den un dashboard totalmente personalizado: (1) Connected chats — sesiones de Claude que hablan entre sí y comparten contexto (una investiga prospectos mientras otra usa esos hallazgos para preparar el outreach); (2) Smarter model routing — asigna cada prompt al modelo más costo-efectivo (modelos livianos para tareas simples, modelos potentes para trabajo difícil); (3) Custom dashboard — personaliza la apariencia de Claude y organiza tareas, mensajes, calendario y widgets.

**Transcripción:** Presenta "mods" para Claude como la actualización más grande y poco conocida. Tres formas de usarlos: (1) Hacer que las sesiones de Claude hablen entre sí — una sesión hace prospecting, otra hace cold outreach, y otra puede actuar de manager coordinando; (2) Optimizar el uso/gasto configurando un mod que siempre use el modelo más costo-efectivo, para no gastar créditos de más en tareas simples; (3) Personalizar visualmente Claude con un dashboard integrado que incluya to-do list, mensajes pendientes, etc. Invita a comentar "mod" para recibir el setup.

**Qué dice / enseña:** Que existen "mods" (modificaciones/personalizaciones) para Claude que permiten: comunicación entre múltiples sesiones/chats de Claude compartiendo contexto, routing automático de modelo según costo-efectividad de la tarea, y un dashboard personalizado dentro de la interfaz de Claude.

**Herramientas o skills de IA/código que menciona:** Menciona "mods" para Claude (sesiones conectadas entre sí, model routing por costo, dashboard personalizado), pero no da detalles técnicos de implementación en el propio video — solo el concepto y una invitación a pedir la guía de setup por fuera.

**Cómo aplicarlo:** Evaluar si conviene configurar sesiones de Claude que se comuniquen entre sí para flujos de trabajo encadenados (ej. research → outreach), aplicar un criterio de selección de modelo según la complejidad de cada tarea para ahorrar costos, y personalizar el dashboard/interfaz de Claude para centralizar tareas y mensajes — aunque el setup concreto habría que conseguirlo por el canal que ofrece la cuenta.

---

### 21.
## Opus Jake — https://www.instagram.com/p/DfBm-FQN70S/

**Caption:** Comment "VIRAL" and I'll DM you the full setup. Claude Code puede convertir un video de referencia en un workflow de contenido editable para tu marca. La herramienta se llama HYPIT y le da a tu agente de IA las herramientas para reconstruir la estructura, captions, B-roll y efectos de un video. Le das una referencia, explicás qué querés cambiar, y construye una versión alrededor de tu propio producto, servicio o marca personal. Workflow: 1) elegir un video de referencia con un formato que encaje con tu audiencia; 2) darle a Claude Code el video, tus assets de marca y un brief claro usando la skill HYPIT; 3) adaptar mensaje y visuales a tu propia oferta; 4) crear variaciones con distintos hooks, captions y ángulos creativos; 5) revisar resultados, publicar las versiones más fuertes y usar el desempeño para guiar el próximo batch. HYPIT es gratis; el agente de código y los modelos de generación pagos pueden tener costos aparte.

**Transcripción:** Presenta "Hyped Skill" (HYPIT) como una skill gratuita para Claude que permite "robar" cualquier video viral: no solo da guiones, sino que genera videos completos. Le das un video de referencia y lo reconstruye toma por toma con la misma edición, animaciones, captions e incluso las personas, permitiendo clonar formatos de creadores virales y recrearlos con tu propio producto o servicio con un solo prompt. Una vez que encontrás un video que te gusta, podés generar 100 variaciones instantáneamente con distintos hooks, captions o animaciones. Para instalarlo: pegar el link en Claude y decir "install skill".

**Qué dice / enseña:** Cómo usar una skill llamada HYPIT en Claude Code para tomar un video de referencia viral y reconstruirlo automáticamente (estructura, captions, B-roll, efectos) adaptado a la marca/producto propio, generando además múltiples variaciones de hooks/captions/animaciones para testear qué formato funciona mejor.

**Herramientas o skills de IA/código que menciona:** Menciona explícitamente Claude Code y la skill "HYPIT" (también llamada "Hyped Skill" en la narración), que se instala pegando un link en Claude y escribiendo "install skill". Es una skill gratuita; los costos aparte son del agente de código y de los modelos de generación de video/imagen usados.

**Cómo aplicarlo:** Instalar la skill HYPIT en Claude Code (pegando el link del repo/skill y escribiendo "install skill"), elegir un video de referencia viral cuyo formato encaje con la audiencia propia, darle a Claude Code ese video + assets de marca + un brief claro, y usarlo para generar variaciones de contenido (distintos hooks/captions/ángulos) a partir de un mismo formato, iterando según el desempeño de cada batch publicado.

---

### 22.
## moe.dev — https://www.instagram.com/p/De9wgwxRnw8/

**Caption:** You tapped Pay twice. Did you get charged twice? Depends who built the checkout. 💳 Locked buttons + order IDs (devs call it an idempotency key) mean one tap = one charge. Invisible details, part 3. Follow for the next one.

**Transcripción:** Al tocar "Pay" si no pasa nada, la gente vuelve a tocar y termina pagando doble. Los checkouts bien hechos evitan esto con dos trucos: 1) Al tocar el botón, este se bloquea, se pone gris y dice "Processing", así un segundo tap no hace nada. 2) Cada orden recibe su propio ID (idempotency key); si el servidor recibe la misma orden dos veces, sabe que es un duplicado y cobra una sola vez.

**Qué dice / enseña:** Explica el patrón de idempotencia en checkouts de pago: bloqueo de botón tras el primer click + ID único de orden para evitar cobros duplicados cuando el usuario reintenta un pago.

**Herramientas o skills de IA/código que menciona:** No menciona ninguna herramienta o skill de IA/código específica. Es un concepto de arquitectura de backend (idempotency key), aplicable manualmente en cualquier stack.

**Cómo aplicarlo:** En cualquier flujo de pago o acción crítica (checkout, envío de formulario), implementar: (1) deshabilitar/cambiar el estado del botón inmediatamente al hacer click para prevenir doble envío, y (2) generar un idempotency key único por transacción en el backend para que, si la misma request llega duplicada, se ignore y no se cobre/ejecute dos veces.

---

### 23.
## Pramesh — https://www.instagram.com/p/DcvDIeAvkqN/

**Caption:** Stop Vibecoding fake sites. Do these instead

**Transcripción:** La transcripción de audio quedó casi vacía (solo se detectó la palabra "The"); el contenido real del video parece depender de texto/overlays visuales que el audio no capta, por lo que no se pudo recuperar el mensaje completo desde el audio.

**Qué dice / enseña:** Según la caption, el video advierte contra "vibecodear" sitios falsos/poco sólidos y propone alternativas, pero no se pudo determinar el contenido específico (los pasos o alternativas) porque la transcripción de audio no capturó el contenido real del reel.

**Herramientas o skills de IA/código que menciona:** No se puede determinar con certeza desde el audio disponible; la caption menciona "vibecoding" de forma genérica pero no nombra una herramienta o skill concreta.

**Cómo aplicarlo:** No se puede dar una aplicación concreta sin ver el contenido visual del reel (probablemente texto en pantalla). Recomendación: revisar el post directamente en Instagram para extraer los pasos, ya que el análisis automático por audio no fue suficiente en este caso.

---

### 24.
## Hayden Smith | Anti-Hype AI Educator — https://www.instagram.com/p/DZsXW-HonCi/

**Caption:** 5 ways your vibecoded login endpoint isn't secure #claudecode #vibecoder #vibecoding #startuphacks #aicoding

**Transcripción:** Cuando Claude Code agrega una pantalla de login a tu app "vibecodeada", esa pantalla suele ser lo más fácil de hackear. 5 fallas comunes (todas corregibles pidiéndoselo a la IA): 1) El session token vive en local storage, lo que lo expone a ataques de cross-site scripting (XSS). 2) La verificación de admin se hace en el cliente y no en el servidor. 3) No hay autenticación de dos factores (2FA) ni verificación de email, por lo que cualquiera puede registrarse como cualquiera. 4) El endpoint de login y el de reset de password no tienen rate limiting, lo que permite ataques de fuerza bruta. 5) No hay reglas de contraseña ni verificación de contraseñas filtradas (leaked password check).

**Qué dice / enseña:** Lista 5 vulnerabilidades típicas en pantallas de login generadas por IA/vibecoding: almacenamiento inseguro de tokens de sesión, validación de permisos solo en el cliente, falta de 2FA/verificación de email, falta de rate limiting en login/reset de password, y falta de políticas de contraseñas seguras.

**Herramientas o skills de IA/código que menciona:** Menciona Claude Code como la herramienta que generó el login, pero no nombra un plugin o skill específico para arreglar las fallas; dice que son "cambios vibecodeables" (se le pueden pedir directamente al agente de IA).

**Cómo aplicarlo:** Al revisar cualquier login hecho con IA, pedirle explícitamente al agente (ej. Claude Code) que: mueva el session token a un almacenamiento seguro (ej. httpOnly cookie) en vez de local storage, valide permisos de admin en el servidor (no solo en el cliente), agregue 2FA y verificación de email al registro, implemente rate limiting en los endpoints de login y reset de password, y agregue reglas de contraseña fuertes más chequeo contra listas de contraseñas filtradas.

---

### 25.
## Vibe Coder — https://www.instagram.com/p/De9o_48uz8N/

**Caption:** How do engineers safely deploy to prod? #claudecode #claude #vibecode

**Transcripción:** Muestra cómo desplegar a producción manualmente (SSH, git pull, npm install, build, restart) puede fallar fácilmente, por ejemplo si te olvidás de correr una migración de base de datos y el sitio se cae. La solución en equipos reales es automatizar con CI/CD: - Rollback: la última versión buena vuelve a estar en producción en segundos si algo falla. - CI (Continuous Integration): cada push dispara automáticamente los mismos checks (instalar dependencias, lint, tests, build, escaneo de vulnerabilidades); si un test falla, el pipeline se pone en rojo y bloquea el merge (así se detecta, por ejemplo, una migración faltante antes de llegar a prod). - CD (Continuous Delivery/Deployment): una vez que el CI está verde, la app se empaqueta una sola vez en un artefacto de release (ej. imagen Docker) que primero va a staging (una copia de producción) donde se corren health checks. Con Continuous Delivery un humano aprueba el pase a producción; con Continuous Deployment no hay botón, si está verde se despliega solo. El despliegue es gradual (canary): primero 5% de los usuarios, luego 25%, 50%, 100%; si los errores suben, se hace rollback automático sin intervención manual. Todo esto se define en un solo archivo del repo, con los mismos pasos y el mismo orden siempre.

**Qué dice / enseña:** Enseña el concepto de pipelines de CI/CD: por qué el despliegue manual a producción es riesgoso, y cómo CI (tests/lint/build automáticos en cada push) + CD (empaquetado en artefacto, paso por staging, despliegue gradual tipo canary y rollback automático) hacen que los deploys sean seguros y repetibles.

**Herramientas o skills de IA/código que menciona:** Menciona Claude (Claude Code) como el agente al que se le pide "configurar un pipeline y desplegar", pero no nombra un plugin o herramienta de CI/CD específica (tipo GitHub Actions, Docker, etc.) más allá de los conceptos genéricos.

**Cómo aplicarlo:** Para cualquier proyecto propio, en vez de desplegar a mano por SSH, configurar un pipeline de CI/CD (por ejemplo con GitHub Actions u otra herramienta) definido en un archivo del repo que: corra automáticamente lint, tests, build y escaneo de seguridad en cada push; bloquee el merge si algo falla; empaquete un artefacto único (ej. imagen Docker) que pase primero por staging; y despliegue gradualmente a producción (canary) con rollback automático si los errores aumentan. Se le puede pedir a un agente de IA como Claude que genere y configure ese pipeline.

---

### 26.
## Ben Broch | AI Saas builder — https://www.instagram.com/p/Derh6MRlvot/

**Caption:** Comment UX and I'll send you the checklist. Hick's Law is why Tinder, Snapchat and TikTok each want you to do just one thing: every extra option makes people slower to decide, and slow people leave.

**Transcripción:** Si estás construyendo una app, no le dés demasiadas opciones al usuario. Apps como Tinder, Snapchat y TikTok hacen que quieras hacer una sola cosa (swipear, enviar fotos, seguir scrolleando), siguiendo la Ley de Hick: cuantas más opciones le das a alguien, más tarda en decidir, y la gente que tarda se va. 5 reglas: 1) Cada pantalla debe tener una acción principal obvia. 2) El botón principal debe verse más importante que todo lo demás alrededor. 3) Esconder las opciones avanzadas hasta que alguien las necesite. 4) Nunca tener dos botones que se vean igual de importantes. 5) Si una opción no es relevante todavía, no mostrarla.

**Qué dice / enseña:** Explica la Ley de Hick (Hick's Law) aplicada a diseño de UX/UI: más opciones visibles = más tiempo de decisión = más abandono. Da 5 reglas concretas de jerarquía visual y simplicidad de interfaz para mantener una sola acción principal clara por pantalla.

**Herramientas o skills de IA/código que menciona:** No menciona ninguna herramienta o skill de IA/código específica. Es un principio de diseño UX aplicable manualmente en cualquier producto.

**Cómo aplicarlo:** Al diseñar cualquier pantalla de una app o sitio propio: definir una sola acción principal obvia por pantalla, hacer que el botón principal destaque visualmente por sobre el resto, ocultar opciones avanzadas o secundarias hasta que el usuario las necesite, evitar que dos botones compitan en importancia visual, y no mostrar opciones que todavía no son relevantes para el usuario en ese momento.

---

### 27.
## Santiago Remedio — https://www.instagram.com/p/De9s2N0RISw/

**Caption:** Comentá CLAUDE ⤵️

**Transcripción:** El creador recomienda nunca usar Claude Code antes de instalar 5 plugins: 1) Playwright — le da "ojos" a Claude para que pueda ver específicamente lo que está pasando en la pantalla (Claude no puede ver tu pantalla por sí mismo, así que básicamente adivina sin esto). 2) OmniRoute — cuando llegás al límite de uso te cambia automáticamente a otro modelo antes de que termines la tarea, para que nunca te quedes sin créditos. 3) Headroom — al armar un prompt, lee toda la información disponible, incluso la que no es necesaria; este plugin filtra esa información irrelevante para usar los tokens solo en lo que realmente importa. 4) Un plugin de "palacio mental" (memoria persistente) — evita tener que recrear el contexto del proyecto cada vez que abrís una ventana nueva, dejando una memoria permanente del proyecto. 5) Front Design — cuando Claude diseña algo, por defecto da un diseño genérico que se nota hecho con IA; este plugin hace que los diseños sean mucho más profesionales, como hechos por alguien con años de experiencia.

**Qué dice / enseña:** Recomienda 5 plugins/skills para mejorar el uso de Claude Code: dar visión de pantalla (Playwright), evitar quedarse sin créditos cambiando de modelo automáticamente (OmniRoute), optimizar el uso de tokens filtrando contexto irrelevante (Headroom), mantener memoria persistente del proyecto entre sesiones, y mejorar la calidad visual de los diseños generados (Front Design).

**Herramientas o skills de IA/código que menciona:** Sí menciona herramientas concretas: Playwright (para que Claude "vea" la pantalla), OmniRoute (cambio automático de modelo al llegar al límite), Headroom (filtrado de contexto/tokens), un plugin de memoria persistente tipo "palacio mental" (nombre exacto no aclarado en el audio), y Front Design (mejora de diseño visual con Claude).

**Cómo aplicarlo:** Si se usa Claude Code regularmente, evaluar instalar: Playwright para darle capacidad de ver la pantalla/navegador durante tareas de desarrollo; un gestor de modelos tipo OmniRoute para no perder trabajo al llegar a límites de uso; un plugin tipo Headroom para reducir el consumo de tokens filtrando contexto irrelevante; un sistema de memoria persistente por proyecto para no repetir contexto en cada sesión nueva; y Front Design (o una skill equivalente) para que los diseños generados por IA se vean más profesionales y menos genéricos.

---

### 28.
## Ugoki AI — https://www.instagram.com/p/De-LCYaRcC_/

**Caption:** Want to learn AI-powered motion design? DM us UGOKI and we'll send you the link 🔥 #claude #motiondesign

**Transcripción:** Si una animación se ve robótica, el problema suele ser su velocidad: en el mundo real nada se mueve a velocidad constante. Reglas de easing: para todo lo que entra en pantalla, usar "ease out" (llega rápido y luego frena de forma progresiva, como si lo depositara una mano firme). Para todo lo que sale de pantalla, lo opuesto, "ease in" (empieza lento y luego acelera). Para elementos de interfaz, usar un efecto "spring" (resorte): se pasa levemente de su posición final y luego se asienta. Se sugiere decirle esto a Claude textualmente para mejorar el nivel de las animaciones.

**Qué dice / enseña:** Enseña principios básicos de animación (easing) aplicados a motion design con IA: usar ease-out para elementos que entran, ease-in para elementos que salen, y un efecto spring para elementos de interfaz, en lugar de movimiento a velocidad constante (que se ve robótico).

**Herramientas o skills de IA/código que menciona:** Menciona a Claude como el agente al que se le puede pedir directamente estos efectos de animación (ease-in, ease-out, spring) para mejorar el resultado, aunque no nombra un plugin o skill técnica concreta más allá de esos términos de animación.

**Cómo aplicarlo:** Al pedirle a Claude (o a cualquier herramienta de motion design/código) que genere una animación, especificar explícitamente el tipo de easing: "ease out" para elementos que entran a la pantalla, "ease in" para los que salen, y un efecto "spring" (con ligero overshoot) para elementos de interfaz, en vez de dejar que use velocidad lineal/constante por defecto.

---

### 29.
## Marc Cleroux — https://www.instagram.com/p/Def9pj5TWtA/

**Caption:** Number 14 is my favorite. 😂 What's yours? Comment STUDIO and I'll send you the waitlist 👇 Follow for more AI tips. #claude #claudeai #videoediting #motiongraphics #contentcreator

**Transcripción:** La transcripción de audio es mayormente una lista corta de palabras sueltas (nombres de efectos: orbit, couch wall, ui world, frame break, digital zoom, phone mock-up, checklist, headline wall, zoom through cut, chart grow, pullback reveal, green screen, paper cut, doodle boy, vertigo, cover story, glass type), probablemente nombres/etiquetas de los 26 efectos de video mostrados visualmente uno por uno, sin explicación hablada de cada uno. El creador dice que va a lanzar 26 efectos de video distintos generados con "cloud" (Claude) en los próximos días, aclara que la última vez que lo hizo "rompió internet", e invita a comentar "STUDIO" para anotarse en la waitlist.

**Qué dice / enseña:** Es un teaser/anuncio de un pack de 26 efectos de video generados con IA (Claude) para edición y motion graphics (ej. orbit, zoom digital, mockup de teléfono, reveal con pullback, etc.), más que una explicación paso a paso de cómo lograrlos.

**Herramientas o skills de IA/código que menciona:** Menciona a Claude (referido como "cloud") como la IA usada para generar los efectos de video, pero no explica el prompt o la skill técnica exacta usada para cada efecto — es un anuncio/teaser, no un tutorial.

**Cómo aplicarlo:** No hay un paso a paso aplicable directamente desde este reel; sirve como inspiración de nombres/tipos de efectos de motion graphics (ej. "pullback reveal", "digital zoom", "frame break") que se podrían intentar reproducir pidiéndole a Claude que genere ese efecto visual específico, aunque la técnica exacta no se detalla en el audio.

---

### 30.
## Juan Jimenez Sieber — https://www.instagram.com/p/DeuyCGQO-dO/

**Caption:** 4 señales OBVIAS de que tu app fue hecha con IA, y cómo arreglarlas.

**Transcripción:** 4 señales obvias de que una app fue "vibecodeada" y cómo arreglarlas: 1) El copy/texto de marketing fue escrito por IA (frases tipo "no es esto pero lo otro" delatan esto); solución: escribir el copy uno mismo, usando la IA solo para pulir ideas propias, no para generarlo todo. 2) La interfaz usa morado y azul (o dos colores fuertes en degradé), porque toda la IA tiende a usar la misma combinación por defecto. 3) Falta un favicon personalizado (el ícono pequeño en la pestaña del navegador); solución: pedirle a la IA que genere uno personalizado, por ejemplo basado en el logo propio. 4) Mal manejo de los estados de carga (loading states): nada se carga visualmente o se usa un spinner infinito sin feedback; solución: pedirle al agente que use "Skeleton Loaders" (estados de carga bonitos) en vez de dejar una pantalla en blanco o un spinner que no da información.

**Qué dice / enseña:** Enseña a detectar y corregir 4 señales típicas de que una app fue hecha con IA/vibecoding: copy genérico escrito por IA, paleta de colores morado/azul por defecto, falta de favicon personalizado, y mal manejo de estados de carga (loading).

**Herramientas o skills de IA/código que menciona:** Menciona el concepto de "Skeleton Loaders" como solución técnica para los estados de carga, y sugiere pedirle a la IA/agente que genere un favicon personalizado; no nombra un plugin o herramienta específica más allá de estos conceptos genéricos aplicables con cualquier agente de código.

**Cómo aplicarlo:** Al revisar una app propia hecha con IA: escribir el copy de marketing uno mismo (usando la IA solo para mejorar redacción, no para generarlo entero), evitar o personalizar la paleta de colores morado/azul por defecto, agregar un favicon personalizado (basado en el logo propio), y reemplazar spinners infinitos o pantallas en blanco por Skeleton Loaders durante los estados de carga.

---

### 31.
## Alex Yates — https://www.instagram.com/p/DcNc-EszHJF/

**Caption:** 20 essential website security checks (give this list to Claude). If you vibecoded your website and don't have technical experience, you need to make sure you check all of these things. #vibecoding #vibecode

**Transcripción:** Lista de 20 chequeos de seguridad para un sitio "vibecodeado": ocultar las API keys, revisar las variables de entorno, revisar el historial de Git por claves expuestas, proteger las rutas de admin, agregar autenticación, revisar permisos de usuario, sanitizar el input del usuario, protegerse contra XSS, protegerse contra inyección SQL, revisar las reglas de la base de datos, agregar rate limiting, poner un tope de gasto (spend cap), asegurar la subida de archivos, agregar protección CSRF, revisar la configuración de CORS, habilitar HTTPS, agregar headers de seguridad, asegurar las cookies, deshabilitar el modo debug, y revisar la configuración de producción.

**Qué dice / enseña:** Da un checklist completo de 20 puntos de seguridad básica para cualquier sitio web, especialmente dirigido a quienes lo construyeron con IA/vibecoding sin experiencia técnica: desde manejo de secretos (API keys, variables de entorno) hasta protecciones estándar (XSS, SQL injection, CSRF, CORS, rate limiting, HTTPS, headers de seguridad, cookies seguras) y configuración de producción.

**Herramientas o skills de IA/código que menciona:** No menciona una herramienta o skill de IA específica; sugiere literalmente darle esta lista de 20 puntos a Claude para que la revise y aplique sobre el proyecto.

**Cómo aplicarlo:** Tomar este checklist de 20 puntos y pasárselo directamente a un agente de IA (ej. Claude) sobre el código del proyecto propio, pidiéndole que verifique y corrija cada ítem: ocultar claves y revisar el historial de git, proteger rutas de admin con autenticación y permisos adecuados, sanitizar inputs y protegerse contra XSS/SQL injection/CSRF, configurar rate limiting y tope de gasto, asegurar subida de archivos y cookies, revisar CORS, habilitar HTTPS y headers de seguridad, y deshabilitar modo debug en producción.

---

### 32.
## Vibe Coder — https://www.instagram.com/p/Deug6pAOzo4/

**Caption:** Claude deleted your customer data. What now? #vibecoding #claudecode #ai

**Transcripción:** Le piden a Claude que agregue un programa de referidos; Claude escribe código, actualiza el schema y corre la migración en producción — y borra la base de datos de producción con los 12,000 clientes. La solución: los ingenieros reales usan tres redes de seguridad. (1) Migrations: cada cambio de base de datos es un archivo chico y revisado que corre primero en staging antes de tocar producción. (2) Backups: el hosting puede sacar snapshot diario de toda la base; hay que activarlo y probar un restore (un backup no probado "es solo una esperanza"). (3) Rollbacks: cada migration viene con un "down step" para revertir el cambio malo, y el backup trae los datos de vuelta. Al final le piden a Claude: "backup primero, escribí una migration reversible y probala en staging" — resultado: backupeado, probado en staging, shippeado a prod, nada perdido.

**Qué dice / enseña:** Buenas prácticas de ingeniería al usar agentes de IA (Claude Code) para tocar bases de datos en producción: nunca dejar que el agente corra migraciones directo en prod sin red de seguridad. Enfatiza 3 controles concretos: migrations versionadas + testeadas en staging, backups con restore probado, y rollbacks (down migrations).

**Herramientas o skills de IA/código que menciona:** Claude Code (vibe coding) como agente que escribe y ejecuta migraciones de base de datos; no menciona un comando o skill instalable específico, es una práctica/flujo de trabajo (migration + backup + rollback) a aplicar al dar instrucciones al agente.

**Cómo aplicarlo:** Cuando le pidamos a Claude Code o cualquier agente que modifique esquemas o datos en producción, pedirle explícitamente: escribir la migration como archivo versionado, probarla primero en staging, confirmar que existe un backup reciente con restore testeado, e incluir siempre el paso de rollback/down-migration antes de aplicar en prod.

---

### 33.
## Sebastián Rivera — https://www.instagram.com/p/De5GRuOFWdK/

**Caption:** COMENTA IA ⤵️ y te envío el repositorio. ¿Pagas cada mes por una app? Replica son 11 skills gratis para Claude: una desmonta la app, otra la reconstruye, otra la prueba hasta romperla y otra le pone nota. La que cambia todo es la skill Emprendedor: lee reseñas reales de la original y arregla en la tuya lo que la gente odia. Ojo: copia lo que la app hace, no lo que tiene (ni su código, ni su logo, ni su contenido). #ia #inteligenciaartificial #claudecode #vibecoding #claude

**Transcripción:** Presenta "Réplica", un set de 11 skills gratis para Claude (Claude Code) pensado para reconstruir cualquier app de pago. Cada skill hace un trabajo: una estudia la app original por fuera (pantallas, botones, flujo de uso), otra la construye pieza por pieza, otra la prueba hasta romperla y registra cada fallo, y otra la compara contra la original y le pone nota/puntaje. La skill clave es la "Emprendedora": lee las reseñas reales de la app original (lo que la gente odia o le falta) y lo arregla en la versión propia, dando una ventaja competitiva real. Aclara que se debe copiar lo que la app *hace*, nunca su nombre, logo ni código, y que antes de publicar obliga a poner marca propia. Instalación: pegar el enlace del repo en Claude y escribir "Instala la Skill".

**Qué dice / enseña:** Cómo usar un conjunto de skills de Claude Code para hacer "reverse engineering" de producto: analizar una app de la competencia, reconstruirla, testearla automáticamente, compararla con el original, y mejorarla en base a reseñas reales de usuarios insatisfechos — todo antes de lanzar tu propia versión con marca propia.

**Herramientas o skills de IA/código que menciona:** "Réplica", un paquete de 11 skills para Claude/Claude Code (incluye al menos: skill de análisis/desmontaje de apps, skill de construcción, skill de testing/QA, skill de comparación/scoring, y skill "Emprendedor" de análisis de reseñas). Se instala pegando el link del repo en Claude y escribiendo "Instala la Skill".

**Cómo aplicarlo:** Si queremos clonar/mejorar una app de la competencia (o una herramienta SaaS que pagamos), conseguir el repo de "Réplica" (comentando "IA" en el post o buscando el link) e instalarlo como skill de Claude Code para automatizar: análisis de la competencia → reconstrucción → testing → comparación con reseñas reales → relanzamiento con marca propia, respetando no copiar nombre/logo/código.

---

### 34.
## Motion Ui Interface — https://www.instagram.com/p/De4B0UxPXIk/

**Caption:** Six details you feel but never see. iPhone doesn't feel smooth by accident. 01 Press feedback — moves the moment you touch, 0 ms, not 120 ms. 02 Springs — damping 0.8, a 1.5% overshoot, then it settles. 03 Momentum — a flick glides 1000 px after your finger lifts. 04 Rubber band — a 200 px pull stretches 86 px, then snaps back. 05 Interruptible — turns around mid-move, no 180 ms wait. 06 Continuous corners — the curve ramps in, no jump. #uidesign #uxdesign #productdesign #designsystem #uiux

**Transcripción:** Explica 6 detalles invisibles de microinteracción que hacen que iOS se sienta fluido: (1) Press feedback: el botón debe reaccionar en el instante del touch (0 ms), no al soltar (evitar delay de ~120ms). (2) Springs: animar con resortes (spring physics) en vez de timers lineales — ejemplo: rápido al inicio, overshoot de 1.5%, luego asienta, para que se sienta "real". (3) Momentum: un flick/swipe rápido debe seguir deslizando por inercia (hasta ~1000px) tras soltar el dedo, desacelerando gradualmente, en vez de detenerse en seco. (4) Rubber band: al hacer scroll más allá del límite (pull to refresh, por ej.), la lista debe "estirarse" (ej. 200px de pull = 86px de stretch) y rebotar, para indicar que se llegó al borde. (5) Interruptible motion: cualquier animación (ej. un panel abriéndose) debe poder revertirse a mitad de camino sin esperar que termine (nada de esperar 180ms a que acabe antes de reaccionar al siguiente input). (6) Continuous corners (squircles): las esquinas redondeadas deben tener una curva continua que entra gradualmente, no un empalme abrupto entre línea recta y círculo.

**Qué dice / enseña:** Principios de microinteracción y animación de UI/UX que hacen que una interfaz (como iOS) se perciba "premium" y fluida, aunque el usuario no pueda nombrar por qué. Son reglas de diseño de interacción, no código específico.

**Herramientas o skills de IA/código que menciona:** Ninguna skill de IA ni herramienta específica — es una explicación de principios de diseño de animación/UX (press feedback, springs, momentum, rubber band, interruptible motion, continuous corners), aplicables luego con cualquier motor de animación (ej. CSS/Framer Motion/SwiftUI springs, etc.) pero no se nombra ninguna herramienta concreta.

**Cómo aplicarlo:** Al diseñar o implementar interfaces (web o apps), usar estos 6 principios como checklist de calidad: dar feedback visual inmediato al touch/click, animar con springs en vez de ease lineales fijos, dejar que los gestos tengan inercia/momentum, mostrar "rubber band" en los límites de scroll, hacer que toda animación sea interrumpible, y usar esquinas con curvatura continua (squircle) en botones/cards para que la UI se sienta más pulida.

---

### 35.
## Viewcci | Short-Form Tips — https://www.instagram.com/p/DcwlTN3uitC/

**Caption:** Comment "SFX" and I'll send you the whole pack. Seven sound effects and exactly where each one goes. Most people either use none of these or dump all seven into one video. Pick two or three and use them the same way every time. That's what makes it sound like a choice instead of an accident. #contentcreator #videoediting #marketing #hooks #edits

**Transcripción:** Lista 7 efectos de sonido y dónde usar cada uno en la edición de video de formato corto: uno para los hooks, otro para los "reveals", otro para las transiciones, otro para las captions (subtítulos), otro cuando aparece texto en pantalla ("pop up"), otro para hacer zoom in, y otro para los llamados a la acción (CTA).

**Qué dice / enseña:** Técnica de edición de video (sound design) para contenido de formato corto: asignar un efecto de sonido específico y consistente a cada tipo de momento del video (hook, reveal, transición, caption, text pop, zoom, CTA), en vez de usar ninguno o saturar el video con todos a la vez. La consistencia en el uso (elegir 2-3 y repetirlos siempre igual) es lo que da sensación de intencionalidad.

**Herramientas o skills de IA/código que menciona:** Ninguna — es una técnica manual de edición de video/sound design, sin IA ni herramienta de código.

**Cómo aplicarlo:** Al editar reels o videos cortos (de marketing, producto, etc.), elegir 2-3 efectos de sonido fijos y usarlos siempre para las mismas funciones (ej. un "swoosh" para transiciones, un "ding" para reveals, un "pop" para texto en pantalla) en vez de improvisar o no usar ninguno — mejora la percepción de calidad y ritmo del contenido.

---

### 36.
## Ekko Amaryllis — https://www.instagram.com/p/DbomiqVtUI5/

**Caption:** also 90% of the time captions don't really matter #content #hooks #viralhooks #contentskills #creator

**Transcripción:** Análisis/crítica de varios hooks (primeros frames) de videos virales, comparando por qué funcionan o no: (1) Un hook "terrible" que solo funciona por el atractivo físico de la persona y porque la cuenta ya tiene 2M de seguidores. (2) Un hook "amazing" que es masterclass en omitir contexto para que lo que pasa parezca más loco de lo que realmente es (ej. un clavado sin mostrar que falló primero haría que 10x más gente lo vea si se empieza por el fallo). (3) Un hook con dos "pattern interrupts" (una persona caminando por un río con una cámara cara en el centro) que genera curiosidad y, sumado a un caption intrigante, genera confianza de que van a mostrar algo bueno. (4) Un hook que "tarda demasiado" en mostrar algo interesante, por lo que la gente scrollea aunque el concepto del video sea bueno. (5) Un hook con buen contraste respecto al anterior: a punto de golpear la pelota, genera anticipación junto con el título, antes de revelar el chiste.

**Qué dice / enseña:** Principios de qué hace que el primer frame/los primeros segundos de un video (el "hook") retenga o pierda espectadores: omitir contexto para generar intriga, usar "pattern interrupts" (elementos inesperados) para generar curiosidad, evitar hooks lentos que no muestran nada interesante de entrada, y usar contraste entre hooks consecutivos. También señala que los captions (subtítulos de texto) no son lo que más importa el 90% del tiempo — lo que importa es el frame/concepto inicial.

**Herramientas o skills de IA/código que menciona:** Ninguna skill de IA/código — es análisis de copywriting/storytelling visual para contenido corto, 100% manual.

**Cómo aplicarlo:** Al elegir el frame/clip inicial de un reel o video corto, priorizar el que genere más curiosidad por lo que *no* se ve (omitir contexto, mostrar algo ambiguo o un "pattern interrupt") en vez de mostrar todo de entrada; no perder tiempo en pulir captions pensando que son la clave de la retención — enfocar el esfuerzo en los primeros 1-3 segundos de imagen.

---

### 37.
## Vibe Coder — https://www.instagram.com/p/Dewnsm0uks1/

**Caption:** How do you prevent duplicate payments even if someone clicks "pay" twice? #claudecode #coding #ai #vibecoding

**Transcripción:** Un cliente fue cobrado dos veces por la misma compra tras hacer doble click en "comprar" (dos clicks, dos cargos). Explica que deshabilitar el botón no alcanza porque los reintentos de red también pueden duplicar el cargo. La solución real: hacer el checkout idempotente con 3 pasos. (1) Idempotency key: al abrir el checkout, la app genera un ID único para esa compra y lo manda con cada click. (2) El servidor revisa esa key: si es nueva, cobra la tarjeta y guarda el recibo; si ya la vio antes, salta el cobro y devuelve el mismo recibo. (3) Pasar esa misma key a Stripe, así hasta un reintento de red cobra una sola vez; además, reembolsar cualquier cargo duplicado que ya haya ocurrido. Al final le piden a Claude: "agregá una idempotency key al checkout y reembolsá el cargo duplicado" — resultado: key agregada, duplicado reembolsado, cinco clicks, un solo cobro.

**Qué dice / enseña:** Patrón de ingeniería para evitar cobros duplicados en sistemas de pago: idempotencia en el checkout usando una "idempotency key" única por intento de compra, validada tanto en el backend propio como pasada al proveedor de pagos (Stripe), más reembolso automático de duplicados detectados.

**Herramientas o skills de IA/código que menciona:** Claude Code (vibe coding) como agente al que se le pide implementar la idempotency key en el checkout; menciona Stripe como proveedor de pagos. No es una skill instalable específica, sino un patrón de implementación a pedirle al agente.

**Cómo aplicarlo:** Si tenemos un flujo de checkout/pago (propio o integrado con Stripe u otro gateway), pedirle a Claude Code que implemente una idempotency key generada en el cliente al abrir el checkout, validada en el servidor antes de cobrar, y pasada también al proveedor de pagos, para que ni dobles clicks ni reintentos de red generen cobros duplicados.

---

### 38.
## Edgar Romero — https://www.instagram.com/p/De4NlF9BL6W/

**Caption:** Comenta PLANTILLA 👇

**Transcripción:** Presenta una estructura de guion para retención: Hook, Super Hook, Open Loop, Body 1, Rehook 1, Body 2, Rehook 2, Body 3 y CTA. Explica cada etapa: el Hook debe ir acompañado de imágenes, sonidos y palabras que solo el cliente ideal identifique. El Super Hook añade contexto y una razón para seguir escuchando (usando credibilidad propia o ajena). El Open Loop deja una pregunta abierta para más adelante (como hizo el propio autor al prometer explicar cómo reducir la tasa de salida). Cada Body desarrolla una idea, idealmente contada de forma única que el seguidor nunca haya escuchado. Cada Rehook renueva la curiosidad para seguir viendo. Dice haber analizado más de 250 videos virales de nicho con esta estructura y armó una plantilla para convertir ideas en guiones con mayor probabilidad de retención (ofrece enviarla si comentan "plantilla"). Sobre cómo reducir la tasa de salida: si muchas personas abandonan en los primeros segundos, es porque no se está hablando de un problema concreto que el cliente ideal esté atravesando en ese momento — hay que describir ese problema mejor de lo que la propia audiencia podría describirlo, combinado con esta estructura.

**Qué dice / enseña:** Framework de guion (script) para videos de retención: una secuencia de 9 bloques (Hook, Super Hook, Open Loop, Body 1-3, Rehook 1-2, CTA) pensada para mantener a la audiencia viendo hasta el final, más el principio de que la retención depende de hablar de un problema específico del cliente ideal mejor de lo que él mismo lo describiría.

**Herramientas o skills de IA/código que menciona:** Ninguna skill de IA/código — es una plantilla/framework de copywriting y guionismo manual, sin herramientas técnicas.

**Cómo aplicarlo:** Al escribir guiones para reels o videos cortos, estructurarlos siguiendo Hook → Super Hook → Open Loop → Body 1 → Rehook 1 → Body 2 → Rehook 2 → Body 3 → CTA, asegurando que el Hook esté hiper-dirigido al cliente ideal (palabras/imágenes/sonidos específicos de su situación) y que el tema central hable de un dolor concreto de esa audiencia, descrito con más precisión de la que ellos mismos usarían.

---

### 39.
## Gin Lee — https://www.instagram.com/p/De0mgVbtXE-/

**Caption:** How should creators write their script?

**Transcripción:** Explica por qué la mayoría de los guiones de video suenan aburridos: falta de ritmo, porque todas las oraciones son largas. La solución: intercalar oraciones cortas de no más de cinco palabras entre las largas, creando un patrón "largo-corto-largo-corto" que le da ritmo más interesante al guion. Muestra un ejemplo antes/después: "Is it possible to study for 24 hours in a public library? Let's find out. I first have to find the local library that opens for 24 hours. But there was a problem." — se nota el patrón de oraciones largas seguidas de frases cortas de corte ("Let's find out.", "But there was a problem."). Menciona que la idea está inspirada en un creador llamado "Callaway".

**Qué dice / enseña:** Técnica de escritura de guiones para contenido de video: alternar oraciones largas con oraciones muy cortas (máximo 5 palabras) para generar ritmo narrativo y evitar que el guion se sienta monótono/aburrido.

**Herramientas o skills de IA/código que menciona:** Ninguna — es una técnica de escritura/guionismo manual, sin IA ni herramienta de código.

**Cómo aplicarlo:** Al escribir guiones de reels o videos, revisar que no haya tramos largos de oraciones extensas seguidas; insertar frases cortas (3-5 palabras) entre ellas como "cortes" de ritmo, para que el guion se sienta más dinámico al leerse o narrarse en voz alta.

---

### 40.
## Aperture Motion™ — https://www.instagram.com/p/De167Hmhesj/

**Caption:** You just waited 20 seconds for a wrecking ball that never hit. That's the attention we build for businesses. Ads, explainers and launch videos, in any style, made to stop the scroll and keep people watching. DM "VIDEO" and tell us what your business does. We'll send you examples from your industry.

**Transcripción:** "You just watched a wrecking ball for seven seconds. A wrecking ball that was never there. And you're still watching, waiting for it to hit. Now imagine that was your business. That's what we make. Videos people don't scroll past." Es el propio video demostrando su punto: genera una expectativa visual (una bola de demolición a punto de golpear) que nunca se resuelve, manteniendo al espectador mirando por la intriga/tensión, y luego usa eso como argumento de venta de su servicio de producción de video.

**Qué dice / enseña:** Es un anuncio/pitch de servicios de producción de video (ads, explainers, videos de lanzamiento) de un estudio ("Aperture Motion"). La enseñanza de fondo es una técnica de retención: crear una expectativa visual fuerte y no resolverla de inmediato (tensión sin resolución) para que la audiencia siga mirando, usada aquí como demo meta del propio servicio que venden.

**Herramientas o skills de IA/código que menciona:** Ninguna skill de IA/código — es un video promocional de servicios de producción audiovisual humana, sin mencionar herramientas técnicas.

**Cómo aplicarlo:** Como técnica de retención, usar en nuestros propios videos una "tensión sin resolver" (crear expectativa de que algo va a pasar y demorar o evitar resolverla) para mantener la atención; como ejemplo de formato de anuncio, notar cómo el video vende el servicio demostrando la técnica en sí mismo en vez de solo describirla.

---

### 41.
## Think Macro | Systems for Scale — https://www.instagram.com/p/DezCrecDDSm/

**Caption:** You're paying for software that has a free twin on GitHub. Here are nine. 1. Open Higgsfield replaces Higgsfield (bring your own API key). 2. VoiceStudio replaces ElevenLabs, on your own machine. 3. OpenSEO replaces Semrush. 4. WeKnora replaces Notion AI, on local models. 5. OpenWhispr replaces Wispr Flow. 6. OpenProject replaces Asana. 7. Cal.com replaces Calendly. 8. Chatwoot replaces Intercom. 9. Cap replaces Loom. Paying for four or five of these? That's money back every month. App not on the list? Reverse Engineer Anything rebuilds it with Claude Code. Comment REPO and I'll DM you all nine links.

**Transcripción:** Lista 9 repos de GitHub gratuitos/open-source que reemplazan software de pago: (1) OpenHiggsfield reemplaza Higgsfield. (2) VoiceStudio reemplaza ElevenLabs, corriendo en tu propia máquina. (3) OpenSEO reemplaza SEMrush (rank tracking, backlinks, auditorías de sitio). (4) WeKnora reemplaza Notion AI, con modelos locales. (5) OpenWhispr reemplaza Wispr Flow (dictado por voz en cualquier app, online u offline). (6) OpenProject reemplaza Asana ("el Asana killer"). (7) Cal.com reemplaza Calendly, con sync de Google y Outlook. (8) Chatwoot reemplaza Intercom (todos los mensajes de leads/clientes en un solo inbox). (9) Cap reemplaza Loom. Cierra diciendo que si pagás por 4 o 5 de estas herramientas, cambiar a las alternativas gratis es plata de vuelta cada mes, y que si hay una app favorita que no está en la lista, "Reverse Engineer Anything" la reconstruye con Claude Code.

**Qué dice / enseña:** Catálogo de alternativas open-source/self-hosted a herramientas SaaS de pago comunes (generación de imagen/video IA, voz/TTS, SEO, notas con IA, dictado por voz, gestión de proyectos, scheduling, soporte al cliente, grabación de pantalla), para reducir costos de software corriendo versiones gratuitas (algunas localmente).

**Herramientas o skills de IA/código que menciona:** Nombra 9 repos de GitHub concretos: OpenHiggsfield, VoiceStudio, OpenSEO, WeKnora, OpenWhispr, OpenProject, Cal.com, Chatwoot y Cap. Además menciona "Reverse Engineer Anything", un enfoque/herramienta para reconstruir cualquier app de pago usando Claude Code.

**Cómo aplicarlo:** Revisar qué de estas 9 herramientas de pago usamos hoy (ElevenLabs, SEMrush, Notion AI, Wispr Flow, Asana, Calendly, Intercom, Loom, Higgsfield) y evaluar migrar a su alternativa gratuita/open-source listada para bajar costos mensuales; si usamos una app de pago que no está en la lista, considerar el enfoque "Reverse Engineer Anything" con Claude Code para reconstruirla.

---

### 42.
## Robin TEMPE — https://www.instagram.com/p/De1_SdZt527/

**Caption:** Save this before you write your next script. The perfect structure for short-form content, in 8 blocks: Hook → Lead → Body → Open loop → Body → Open loop → Body → CTA. El hook rompe el patrón del scroll; el lead ancla hasta el segundo 10; Body 1 es el primer valor; un open loop es una línea que genera curiosidad ("pero eso no es lo más loco"); se repite dos veces y se cierra con un último body; el CTA mueve a los espectadores más interesados al siguiente paso del funnel.

**Transcripción:** Hook, Lead, Body, Open Loop, Body, Open Loop, Body, CTA — esta es la estructura perfecta para contenido short-form. El hook rompe el patrón del scroll. El lead ancla al espectador hasta el segundo 10, una vez ahí ya no se va a seguir scrolleando. Luego Body 1, el primer valor entregado. Después un open loop: una línea que genera curiosidad tipo "pero eso no es lo más loco", para que se quede a cerrarlo. Se repite esa estructura dos veces, y después un último body. Finalmente el CTA, que toma a los espectadores más "calientes" y los mueve al siguiente paso del funnel. Ocho bloques en total. Guardar esto antes de escribir el próximo script.

**Qué dice / enseña:** Framework de 8 bloques para estructurar guiones de contenido corto (reels/shorts) que maximiza retención y conversión: Hook → Lead → Body → Open loop → Body → Open loop → Body → CTA.

**Herramientas/skills de IA/código que menciona:** Ninguna — es un framework de copywriting/guionado, no menciona ninguna herramienta de IA o código.

**Cómo aplicarlo:** Usar esta estructura de 8 bloques como plantilla al escribir el guion de reels/videos propios (por ejemplo para contenido de marketing o dev): empezar con un hook que rompa el patrón, un lead que ancle la atención, alternar bloques de valor con "open loops" que generen curiosidad, y cerrar con un CTA claro hacia el siguiente paso del funnel.

---

### 43.
## Manuel — https://www.instagram.com/p/DdFdFiavMJ0/

**Caption:** If you wanna go viral you need to learn how to speak! Es algo simple pero hace una gran diferencia. Ayuda a creadores y negocios a crecer en redes con tips como este. Ofrece ayuda personal (de él y su equipo) para hacer crecer la marca vía link en bio.

**Transcripción:** Si querés volverte viral, necesitás aprender a hablar.

**Qué dice / enseña:** Mensaje muy breve (casi un hook sin desarrollo visible en este clip) que plantea que saber "hablar" (oratoria/presencia en cámara) es clave para volverse viral en redes. No desarrolla técnica concreta en el audio capturado.

**Herramientas/skills de IA/código que menciona:** Ninguna — no menciona ninguna herramienta de IA o código.

**Cómo aplicarlo:** Como recordatorio genérico de que la forma de hablar/presentar en cámara importa tanto como el contenido al grabar reels propios; no aporta un método concreto más allá de eso.

---

### 44.
## Gurnoor Singh — https://www.instagram.com/p/De2yrjHT3Wu/

**Caption:** Why is nobody copying this guy's videos 😂

**Transcripción:** Si hacés contenido para ecommerce, este es un formato de anuncio muy subestimado hoy en día: buscar en Instagram a "Zach D Films" y analizar los scripts que usa en sus videos. En vez de tener un hook loco, arranca directo al video sin hook ("toma una lata caliente y presiónala contra el frente del bombo", por ejemplo) y aun así consigue millones de views, porque la gente ya está familiarizada con ese estilo de video, entonces el anuncio se mezcla con lo que la gente ya está mirando. La ventaja es que podés tomar como 10 videos de este tipo de creador, pasárselos a Gemini para sacar la transcripción, y después pasarle eso a Claude para que te ayude a escribir un anuncio parecido usando IA.

**Qué dice / enseña:** Estrategia de ads para ecommerce: copiar el formato de creadores virales que van "directo al grano" sin hook tradicional, porque la familiaridad del formato hace que el anuncio se mezcle con el contenido orgánico que la gente ya consume (blending).

**Herramientas/skills de IA/código que menciona:** Gemini (para transcribir/analizar videos de referencia) y Claude (para escribir el guion del anuncio a partir de esas transcripciones). No da comandos específicos, es un flujo conceptual: transcribir con Gemini → redactar con Claude.

**Cómo aplicarlo:** Para crear anuncios o contenido de producto: elegir un creador/formato viral de referencia, juntar varios de sus videos, pedirle a Gemini (o cualquier modelo con capacidad de video/transcripción) que saque el guion, y luego pasarle esas transcripciones a Claude para generar un guion de anuncio propio que imite esa estructura "sin hook" pero manteniendo el estilo que la audiencia ya reconoce.

---

### 45.
## Michael Quoc Ly — https://www.instagram.com/p/DdU5LzzvWyW/

**Caption:** Don't want your vibecoded app to get into legal trouble? Tell Claude to do these things. #ai #claude #buildinpublic #vibecoding #app

**Transcripción:** Lista de pedidos para hacerle a Claude en una app "vibecoded" para evitar problemas legales: agregar privacy policy, terms of service, refund policy, cookie policy y banner de consentimiento de cookies; revisar los consentimientos de formularios; no recolectar datos innecesarios; auditar los SDKs de terceros; eliminar dark patterns, cargos ocultos, reseñas falsas y claims no soportados; agregar alt text de accesibilidad; corregir el ratio de contraste de colores; agregar navegación por teclado; agregar los datos del negocio; pedir consentimiento de edad si se recolectan datos de menores; agregar link de unsubscribe en emails; licenciar fuentes e imágenes usadas; y agregar opción de solicitud de borrado de datos.

**Qué dice / enseña:** Checklist de 20 ítems legales/de cumplimiento (privacidad, términos, accesibilidad, consentimiento, licencias) que conviene pedirle a una IA que agregue a una app "vibecoded" (hecha mayormente con IA) antes de publicarla, para reducir riesgo legal.

**Herramientas/skills de IA/código que menciona:** Claude, como el asistente al que se le pide implementar estos features/políticas en el código de la app. No da comandos específicos ni skills instalables, es una lista de instrucciones en lenguaje natural para dárselas a Claude.

**Cómo aplicarlo:** Antes de lanzar una app o sitio hecho con IA (vibecoding), copiar esta lista como prompt/checklist y pedirle a Claude que agregue cada uno de estos puntos (privacy policy, cookie consent, SDKs de terceros auditados, accesibilidad, licencias de assets, etc.) para reducir exposición legal.

---

### 46.
## Mohamed BOUHEZZA | Software Engineering — https://www.instagram.com/p/De2GwbRjCo8/

**Caption:** Session vs JWT

**Transcripción:** Baneás a un scammer de tu app: cuenta borrada, listo. 10 minutos después sigue comprando cosas con una tarjeta que no es suya, en una cuenta que ya no existe. ¿Cómo? Porque tu app usa JWT y nadie te avisó la trampa. Cuando alguien inicia sesión, el server puede hacer una de dos cosas: Opción 1, una sesión: el server le da al browser un ID random (como un ticket de guardarropa) y lo guarda en la base de datos; en cada click chequea si el ticket sigue siendo válido; si borrás el ticket, el usuario queda afuera instantáneamente. Opción 2, un JWT: el server le da un pase firmado que dice quién es y cuándo expira; no se puede editar porque la firma se rompe; en cada click el server solo chequea la firma y la fecha, sin ir a la base de datos, por eso es rápido — pero esa es la trampa: el pase vive en la laptop del usuario, no en tu base de datos, así que borrar la cuenta no cambia nada porque el server nunca vuelve a mirar, y si el JWT expira en 30 días, tiene 30 días de margen. ¿Cómo lo resuelven los profesionales? Haciendo el JWT corto, de 5 minutos, y al login dando un segundo token: un refresh token, que sí va a la base de datos. Cada 5 minutos la app cambia el refresh token por un JWT fresco, y esa es la única vez que se consulta la base de datos. Para banear a alguien: borrás su refresh token, y 5 minutos después queda bloqueado para siempre. Rápido como JWT, revocable como una sesión. Pregunta final: ¿tu app usa Session o JWT?

**Qué dice / enseña:** Explica la diferencia práctica entre autenticación por Sessions y por JWT, y el problema real de JWT (no se puede revocar hasta que expira) ilustrado con el caso de un usuario baneado que sigue operando. Propone el patrón estándar de la industria para solucionarlo: JWT de vida corta (ej. 5 min) + refresh token guardado en base de datos, que sí es revocable.

**Herramientas/skills de IA/código que menciona:** Ninguna skill de IA — es contenido de educación en backend/seguridad (conceptos de autenticación: sessions, JWT, refresh tokens), no menciona herramientas ni comandos específicos.

**Cómo aplicarlo:** Si una app propia usa JWT puro, considerar migrar al patrón access token corto (ej. 5 min) + refresh token persistido en base de datos, para poder revocar accesos (banear usuarios) de forma inmediata sin perder la velocidad de JWT en cada request.

---

### 47.
## Pradj — https://www.instagram.com/p/DetUdfLCZdC/

**Caption:** Jensen Huang x Nvidia. Before vs after, edited with AI. Same footage, a completely different feel once Claude helped with the edit. El autor hizo las decisiones creativas y la IA hizo el trabajo pesado de edición. Pide seguir la cuenta para un tutorial de cómo se hizo.

**Transcripción:** Fragmento de una entrevista a Jensen Huang (CEO de Nvidia): si tuviera que elegir entre dos recién graduados para contratar, uno sin idea de IA y otro experto en usar IA, contrataría al experto en IA — ya sea contador, marketing, supply chain, atención al cliente, ventas, business development o abogado. Por eso recomienda que todo estudiante que se gradúe sea experto en IA, y lo mismo para cualquier oficio (carpintero, electricista): ir a usar IA y ver qué puede transformar en su trabajo actual para potenciarse. Si fuera agricultor, usaría IA para ver cómo revolucionar esa industria.

**Qué dice / enseña:** Dos cosas: (1) en el caption, que el video (antes/después de Jensen Huang) fue editado con ayuda de Claude, con las decisiones creativas a cargo del humano y la ejecución pesada delegada a la IA; (2) en el audio, el mensaje de Jensen Huang de que ser experto en IA es una ventaja competitiva clave para contratación y para cualquier profesión u oficio.

**Herramientas/skills de IA/código que menciona:** Claude, mencionado en el caption como la herramienta usada para la edición de video (no se detalla el método/prompt exacto; el autor ofrece el tutorial a cambio de seguir la cuenta).

**Cómo aplicarlo:** Tomar nota de que Claude puede usarse como asistente de edición de video (dirección creativa humana + ejecución por IA) para piezas tipo "before/after"; y usar el mensaje de Jensen Huang como argumento/ángulo de contenido sobre la importancia de volverse experto en IA en cualquier rubro.

---

### 48.
## Ben Broch | AI Saas builder — https://www.instagram.com/p/Dew5OaVgfmG/

**Caption:** Comment SKILLS and I'll send you all 320, ranked by GitHub stars, with the install command for each.

**Transcripción:** El audio del video es solo música de fondo, sin voz ni contenido hablado (la transcripción automática devolvió únicamente "Music"). El post se analiza solo por el caption/visual.

**Qué dice / enseña:** Es un hook tipo "lead magnet": promete enviar una lista de 320 "skills" (probablemente Claude Skills / plugins de agentes de IA) ordenadas por estrellas de GitHub, junto con el comando de instalación de cada una, a cambio de comentar "SKILLS". No desarrolla contenido técnico en el video mismo, es una captación de leads/engagement.

**Herramientas/skills de IA/código que menciona:** Menciona genéricamente "skills" con comando de instalación y ranking por GitHub stars, lo que sugiere un catálogo de Claude Skills o plugins similares, pero no da nombres concretos ni comandos en este post (se entregarían por fuera, al comentar).

**Cómo aplicarlo:** Como referencia de formato de "lead magnet" para contenido propio (prometer un recurso curado — ej. lista de skills/plugins — a cambio de un comentario); si se consigue la lista real de las 320 skills mencionada, podría ser útil como catálogo para descubrir skills de Claude/agentes ya probadas por la comunidad.

---

### 49.
## Shaan Johari — https://www.instagram.com/p/DeUsh56RPGH/

**Caption:** Comment STYLE and I'll send it to you

**Transcripción:** Hizo que Claude co-diseñara toda su marca personal. Primero le dice a Claude lo que quiere y Claude abre un artifact con la primera ronda de animaciones. Puede scrollear esas opciones y elegir las que le gustan o no, dejar notas de lo que quiere cambiar, o directamente descartar una si no le gusta nada. Es una buena forma de ver cómo va a quedar toda la identidad de marca, incluyendo gráficos, transiciones y hasta efectos de sonido. Una vez que termina de revisar, envía su feedback, que se usa para hacer otra revisión, y lo que queda definido se escribe como reglas para que Claude sepa exactamente qué quiere cada vez.

**Qué dice / enseña:** Flujo de trabajo para co-diseñar una identidad/marca personal (gráficos, transiciones, efectos de sonido) usando Claude y sus Artifacts: generar opciones, revisarlas e iterarlas con feedback puntual, y fijar las preferencias finales como "reglas" persistentes para que las próximas generaciones ya respeten ese estilo.

**Herramientas/skills de IA/código que menciona:** Claude, usando específicamente la función de Artifacts para mostrar y versionar las propuestas visuales/de animación, y un mecanismo de reglas persistentes (similar a instrucciones guardadas) que "recuerda" las preferencias de diseño aprobadas.

**Cómo aplicarlo:** Para definir un sistema de marca/estilo visual propio (ej. para reels, web o producto): pedirle a Claude que genere variaciones de identidad visual en un Artifact, revisarlas y dar feedback puntual por iteración, y una vez aprobado el estilo, pedirle que lo registre como reglas fijas para mantener consistencia en futuras piezas.

---

### 50.
## (no disponible) — https://www.instagram.com/p/DejblzhiHWU/

**Estado:** No se pudo acceder al contenido. `yt-dlp` devolvió el error: "Instagram sent an empty media response. Check if this post is accessible in your browser without being logged-in." Esto suele indicar que el post es privado, fue eliminado, o Instagram está bloqueando el acceso sin login para esa URL. No se descargó metadata ni audio, por lo que no hay caption ni transcripción disponibles.

**Caption:** No disponible (no se pudo descargar metadata).

**Transcripción:** No disponible (no se pudo descargar el post).

**Qué dice / enseña:** No se puede determinar sin acceso al post.

**Herramientas/skills de IA/código que menciona:** No se puede determinar.

**Cómo aplicarlo:** No aplica — habría que revisar manualmente el link desde una cuenta logueada en Instagram para confirmar si sigue disponible y, de ser así, volver a correr `process_reel.sh` sobre este id.

---

### 51.
## Alex Yates — https://www.instagram.com/p/DeLUE2kuMQw/

**Caption:** 20 features you can tell Claude to add to your vibecoded website right now! #vibecoding #vibecode

**Transcripción:** Lista de 20 features para pedirle a Claude que agregue a un sitio vibecoded: toggle de dark mode, banner simple de cookies, búsqueda full-site, botón de scroll back to top, menús mobile, animaciones de carga, hover states, barras de progreso de scroll, botones de copy to clipboard, hoja de estilo para impresión, headers sticky, link de skip to content, toggle de visibilidad de contraseña, tracking UTM, estado de éxito y de error en formularios, modales de confirmación, fechas de "last updated", secciones de FAQ expandibles y un botón flotante de contacto.

**Qué dice / enseña:** Checklist de 20 mejoras de UX/producto (no legales, a diferencia de la lista de @DdU5LzzvWyW) que se le pueden pedir directamente a Claude para pulir un sitio hecho con vibecoding: accesibilidad básica, estados de formularios, navegación, performance percibida y pequeños detalles de UI que suelen faltar en un primer MVP.

**Herramientas/skills de IA/código que menciona:** Claude, como el asistente al que se le pide implementar cada feature en el código del sitio. No da comandos específicos ni skills instalables, es una lista de instrucciones en lenguaje natural para prompt.

**Cómo aplicarlo:** Usar esta lista como checklist de pulido de UX al terminar la primera versión de un sitio/app hecho con IA: ir pidiéndole a Claude, feature por feature, que agregue dark mode, banner de cookies, búsqueda, estados de formulario, FAQ expandible, etc., antes de considerar el sitio "terminado".

---

### 52.
## Luke | Creative Strategist + ML — https://www.instagram.com/p/DfNBZLLA4sX/

**Caption:** 13 ad formats you can make for Facebook #metaads #paidads #adcreative #ecom

**Transcripción:** The baby drama ad, the green screen iPhone notes, the AI skeleton, the AI podcast, chalkboard explainer, AI history, cartoon, whiteboard explainer, AI ranting song, sticky notes, notebook page turning, black and white comic style and TED Talk.

**Qué dice / enseña:** Lista de 13 formatos/estilos de anuncio para Facebook/Meta Ads, pensados para e-commerce: drama con "bebé" como gancho, notas estilo iPhone con green screen, esqueleto generado con IA, podcast con IA, explicador tipo pizarrón, historia narrada por IA, estilo cartoon, explicador tipo whiteboard, canción "ranting" generada con IA, notas adhesivas, efecto de pasar páginas de cuaderno, estilo cómic en blanco y negro, y formato TED Talk.

**Herramientas o skills de IA/código que menciona:** No nombra herramientas específicas por nombre; varios formatos asumen uso de IA generativa de video/imagen/audio (AI skeleton, AI podcast, AI history, AI ranting song) pero sin especificar cuál.

**Cómo aplicarlo:** Catálogo de "ángulos creativos" para variar anuncios pagados de Meta sin rehacer el producto — rotar entre estos 13 formatos para testear qué hook/formato convierte mejor en una misma oferta.

---

### 53.
## Champ McCorkle | AI & Claude — https://www.instagram.com/p/DfXcY28peC5/

**Caption:** Claude can now watch YouTube videos for you and learn any skill 🧠. After 3,265 hours in Claude, this is by far the easiest way to make your AI smarter. Here's how to set it up in 30 seconds 👇 1️⃣ Paste the link into Claude. Tell it to install the skill. Now it can watch any video just like a human. 2️⃣ Drop in any YouTube video. Say: "Watch this, learn what it teaches, and turn it into a skill that I can use forever." 3️⃣ Do it with dozens at a time. You would watch one of these and forget the video by Friday. Claude can watch dozens at a time and keep every single one in its brain. Drop in the best sales training on YouTube and Claude will start writing your sales follow-ups that way. Drop in Hormozi's offer videos and it will start rewriting your quotes that way. YouTube is just the start. It can also listen to podcasts the exact same way. Comment LEARN and I'll send you the full skill and exact prompt to start doing this today.

**Transcripción:** Claude puede ahora ver videos de YouTube por vos y aprender cualquier skill. Se instala pasándole un link a Claude y diciéndole que instale el skill; después se le tira cualquier video de YouTube con el prompt "watch this, learn what it teaches, and turn it into a skill that I can use forever". A diferencia de una persona, Claude puede "ver" docenas de videos y quedarse con todo. Ejemplos: darle el mejor training de ventas de YouTube para que Claude escriba los follow-ups de ventas con ese estilo, o los videos de ofertas de Hormozi para que reescriba cotizaciones así. Aclara que esto también funciona con podcasts (audio), no solo YouTube.

**Qué dice / enseña:** Vende la idea de instalar un "skill" en Claude que le permite ver/analizar videos de YouTube (y podcasts) y extraer de ahí un método o estilo, para después aplicarlo a tareas propias (ej: escribir mensajes de ventas imitando un training, o cotizaciones imitando el estilo de Hormozi). El mecanismo real no se explica en el video — pide comentar "LEARN" para mandar por DM "el skill completo y el prompt exacto", es decir, el contenido técnico concreto no está en el reel.

**Herramientas/skills que menciona:** Claude (Anthropic) y su sistema de skills instalables; menciona que el mismo mecanismo serviría para procesar YouTube y podcasts. No se nombra ninguna skill específica de la galería pública ni cómo se instala realmente (eso lo manda por DM aparte).

**Cómo aplicarlo:** La idea de fondo (un skill que mira contenido de YouTube/podcasts y lo convierte en una skill reusable) es válida y aplicable: en la práctica hoy existe `youtube-downloader` (bajar video/audio) y se podría combinar con transcripción + un skill tipo "skill-creator" para que Claude escriba el método aprendido como skill nueva — pero el video en sí es más gancho de venta (pedir comentario para mandar el prompt) que un tutorial completo, así que no hay un prompt exacto citable desde este análisis.

---

### 54.
## Tonistelk | Viral AI Tutorials — https://www.instagram.com/p/DfenRsSIOqZ/

**Caption:** 10 Claude Animation Styles (To Go Viral) 🎬🔥 Comment "ANIMATION" and I'll send you the prompt! Follow me ( @tonistelk ) for more AI tips! 🧡 #claudeedit #ai #claude #animation

**Transcripción:** Lista hablada de 10 estilos de animación: pixel art, chalkboard style (estilo pizarrón), glow sketch, PS2 style, comic art, flat vector, minimal line, CGI motion, Lego style, explainer 3D. No da ningún prompt ni detalle técnico de cómo lograr cada estilo — solo nombra los 10 estilos mientras se muestran ejemplos visuales en el video.

**Qué dice / enseña:** Enumera 10 "estilos" de animación/render visual (pixel art, pizarrón, boceto con glow, PS2, comic, vector plano, línea minimalista, movimiento CGI, Lego, explicativo 3D) presentados como generables con Claude, a modo de catálogo de referencias estéticas para pedir animaciones. El prompt exacto para cada estilo no está en el video — lo ofrece por DM a cambio de comentar "ANIMATION".

**Herramientas/skills que menciona:** Menciona a Claude como el motor para generar estas animaciones, pero no da el prompt real ni un comando/skill específico — es gancho para captar comentarios y mandar el prompt por DM.

**Cómo aplicarlo:** Sirve como lista de referencia de estilos visuales para pedirle a Claude (o a cualquier herramienta de motion/código) al generar una animación: en vez de pedir "animalo" en genérico, especificar el estilo concreto (ej: "hazlo en pixel art" o "estilo PS2" o "explainer 3D") para guiar mejor el resultado. No hay prompt técnico citable de este reel porque no está en el audio ni en el caption.

---

### 55.
## Sky Tan — https://www.instagram.com/p/DambEp1igDW/

**Caption:** The perfect scripting structure

**Transcripción:** Hook, lead, body one, open loop one, body two, open loop two, body three, CTA. Esa es la estructura perfecta para contenido de formato corto. En el hook y el lead: el hook rompe el patrón de lo que la gente está viendo (el scroll), y el lead los arrastra hasta el segundo 10 — una vez anclados ahí, ya no siguen scrolleando. Body one introduce la primera pieza de valor. Los "open loops" (ganchos abiertos) generan más curiosidad ("eso no es lo más loco", "y curiosamente, en 1893 Richard Feynman...", etc. — ejemplos de frases gancho). Esa estructura de cuerpo + open loop se repite dos veces. Por último, el CTA toma a los espectadores más "calientes" (más engaged) y los mete en el siguiente paso del funnel, por ejemplo "comenta tal palabra clave para recibir tal valor".

**Qué dice / enseña:** Enseña una estructura de guion de 8 partes para contenido corto (reels/shorts): Hook → Lead → Body 1 → Open Loop 1 → Body 2 → Open Loop 2 → Body 3 → CTA. Explica la función de cada parte: el hook rompe el patrón de scroll, el lead ancla al espectador hasta el segundo 10, los "open loops" sostienen la curiosidad entre bloques de valor, y el CTA convierte a los viewers más engaged en el siguiente paso de un funnel (ej. comentar una palabra clave).

**Herramientas/skills que menciona:** Ninguna herramienta de IA/código — es pura estructura de copywriting/guion para video corto.

**Cómo aplicarlo:** Usar esta plantilla de 8 bloques al escribir guiones propios de reels: abrir con un hook que rompa el patrón visual/narrativo, sumar un lead que prometa valor concreto antes del segundo 10, alternar bloques de valor (body) con ganchos de curiosidad sin resolver (open loop) en vez de entregar todo de una, y cerrar con un CTA que dirija a los espectadores más interesados a un siguiente paso medible (comentar una palabra, seguir un link, etc.). Complementa directamente la skill `reel-script-writer` ya guardada.

---

### 56.
## samzia (Barsam Zia) — https://www.instagram.com/p/DexbLYsBkPO/

**Caption:** Computer and cars basically

**Transcripción:** Es un fragmento de una canción/audio musical ("Don't take a breath... when I wake the storm, I'm gonna head to the trap..."), no hay narración ni explicación habida — no es contenido hablado sobre ningún tema técnico.

**Qué dice / enseña:** No se puede determinar contenido de marketing/dev/diseño/IA en este reel: el caption es una frase vaga ("Computer and cars basically") y el audio es solo una canción de fondo, sin voz explicando nada. Sin ver las imágenes/video del post no hay forma de saber qué se muestra (posiblemente un meme o montaje visual sobre autos y computadoras, pero es especulación).

**Herramientas/skills que menciona:** Ninguna — no hay contenido hablado ni caption que mencione herramientas.

**Cómo aplicarlo:** No aplica. Este reel no tiene contenido verificable (ni caption útil ni transcripción con información) relacionado a IA, dev, marketing o diseño; habría que abrir el post en Instagram para ver qué muestra visualmente antes de sacar cualquier conclusión.

---

### 57.
## Rourke Sefton-Minns — https://www.instagram.com/p/Ddytu5oqOEi/

**Caption:** Comment "AI" for the full list 🔥 Camera angles are one of the fastest ways to make AI generations look cinematic instead of generic. This breakdown covers the key shots, from low angles and Dutch tilts to overheads and over-the-shoulder, and how to prompt each one inside Magnific. Essential for filmmakers, designers, and creators who want full directorial control over every frame. @byemmasvision original inspo! #MagnificAI #CameraAngles #AIPrompts #AIFilmmaking #CreativeAI

**Transcripción:** Lista hablada de tipos de plano/ángulo de cámara para usar en prompts de generación de imagen/video con IA: Wide, Medium, Close Up, Macro, Overhead, Fish Eye, Profile, 3 quarter, Rear, Over the Shoulder, POV, Prism Reflection, Eye Level, Low Angle, High Angle, Dutch Angle, Overhead, Aerial, Ground Level, Worm's Eye View, Inside Hole, Hoop Level, Wide Angle, Close Up, Fish Eye, Fish Eye Close Up, High Angle, Close Up, Low Angle, Close Up, Selfie, Silhouette, Foreground Occlusion, Foreground Focus, Background Focus, Lens Flare, Magnifying Glass, Inside the Fridge Shot, Common AI — y ofrece mandar un PDF con todos estos términos más los prompts exactos.

**Qué dice / enseña:** Muestra un catálogo extenso de ángulos y tipos de plano cinematográfico (wide, close up, dutch angle, over the shoulder, worm's eye view, lens flare, etc.) como vocabulario para incluir en prompts de generación de imagen/video con IA, específicamente dentro de la herramienta Magnific AI, con el objetivo de lograr resultados con look cinematográfico en vez de genérico.

**Herramientas/skills que menciona:** Menciona explícitamente Magnific AI como la herramienta donde se aplican estos prompts de ángulo de cámara. No da los prompts exactos en el video (los ofrece por PDF al comentar "AI").

**Cómo aplicarlo:** Al generar imágenes o video con cualquier modelo de IA (Magnific, Midjourney, generadores de video, etc.), incorporar explícitamente el tipo de plano/ángulo en el prompt (ej: "dutch angle", "over the shoulder", "worm's eye view", "lens flare") en vez de dejarlo implícito, para tener más control direccional sobre la composición y lograr un resultado más cinematográfico. Es una lista de vocabulario de referencia reusable para prompts de imagen/video.

---

### 58.
## Jar Labs Solutions — https://www.instagram.com/p/Dfcj7oaAbHS/

**Caption:** Claude can edit your videos. It just needs the right tools. 10 tools that turn Claude into a video editor: 1. Ghost Editor: raw talking-head footage into a polished reel 2. FFmpeg Skill: cut, trim, resize and add subtitles 3. Claude Shorts: long videos into vertical clips with captions 4. MotionClone: rebuild a reference animation as an editable project 5. Motion Skills: animated text, moving charts and explainers 6. yt-dlp: download videos you have the rights to use 7. Whisper: speech into subtitles and transcripts 8. Agent Skills Hub: hundreds more video tools in one list 9. Three.js Skills: 3D scenes with lighting and camera moves 10. HyperFrames: HTML in, rendered video out. Don't install all ten. Pick the one job that eats your time, and start there. Save this. Know someone who edits videos? Send it to them. #claudecode #videoediting #ai #contentcreation #gojarlabs

**Transcripción:** Repite el mismo listado del caption casi palabra por palabra: Claude puede editar videos si tiene las herramientas correctas. Lista las 10: Ghost Editor (convierte grabación cruda tipo talking-head en reel pulido), FFmpeg Skill (cortar, recortar, resize, subtítulos), Claude Shorts (encuentra los mejores momentos de un video largo y los convierte en clips verticales), MotionClone (reconstruye una animación de referencia como proyecto editable), Motion Skills (texto animado, gráficos en movimiento, explicativos), yt-dlp (descarga videos con derechos de uso), Whisper (habla a subtítulos/transcripciones), Agent Skills Hub (cientos de herramientas de video más en un solo listado), Three.js Skills (escenas 3D con iluminación y movimiento de cámara), HyperFrames (HTML como input, video renderizado como output). Cierra recomendando no instalar las 10 juntas sino elegir la que resuelve el cuello de botella real.

**Qué dice / enseña:** Catálogo de 10 "skills"/herramientas que se pueden instalar en Claude Code para que funcione como editor de video: desde limpieza de talking-heads (Ghost Editor) y edición cruda (FFmpeg), hasta generación de cortes verticales (Claude Shorts), clonado de animaciones de referencia (MotionClone), motion graphics (Motion Skills, Three.js Skills, HyperFrames), descarga de video (yt-dlp) y transcripción (Whisper). El consejo central es no instalar todo de golpe sino identificar el cuello de botella propio y resolver ese primero.

**Herramientas/skills que menciona:** FFmpeg, yt-dlp, Whisper, Three.js — todas herramientas/skills ya instaladas y usadas en este mismo proyecto (el script `process_reel.sh` usa yt-dlp y Whisper/Groq). HyperFrames también coincide con la skill `hyperframes` ya disponible en este entorno. Ghost Editor, Claude Shorts, MotionClone, Motion Skills y Agent Skills Hub parecen nombres de skills/productos de terceros (no necesariamente oficiales de Anthropic) que no están confirmados como instalados acá.

**Cómo aplicarlo:** Directamente aplicable: este mismo proyecto ya usa yt-dlp + Whisper (vía Groq) para bajar y transcribir reels, igual que describe el video. Para iterar sobre contenido propio de video, valdría la pena explorar específicamente la skill `hyperframes` (ya disponible) para motion graphics, y evaluar si "Ghost Editor", "Claude Shorts" o "MotionClone" existen como skills instalables reales antes de asumir que están disponibles — no vienen en la lista de skills de este entorno, así que habría que buscarlas o pedirle al usuario el link/repo antes de instalar nada (evitando gastar tiempo en herramientas no verificadas).

---

### 59.
## BreakingBreach — https://www.instagram.com/p/DfEpwT9SRHe/

**Caption:** Comment "Vibe" to get the complete pre-launch security toolkit! Built an app with Claude or another AI coding tool? Check its security before going live. This video covers authentication, API keys, database access, payments, and other protections your app needs. #claude #security #cyber #vibecoding #vulnerability

**Transcripción:** Es un prompt/checklist dirigido a Claude, leído como si fuera un pedido del usuario: "Claude, no quiero que hackers entren a mi app vibecodeada, así que por favor... configura autenticación correcta, esconde las API keys, asegura la base de datos, fuerza HTTPS, hashea las contraseñas, valida los formularios server-side, protege contra XSS, registra y monitorea actividad sospechosa, bloquea las rutas de admin, usa queries parametrizadas, revisá las variables de entorno, agregá rate limiting, restringí la configuración de CORS, agregá security headers, asegurá las cookies de sesión, agregá protección CSRF, hacé que los links de reseteo de contraseña expiren, restringí los tipos y tamaños de archivo subido, verificá precios y pagos, deshabilitá el modo debug en producción, actualizá dependencias vulnerables, quitá paquetes sin usar, revisá archivos expuestos, escaneá el historial de Git por secretos filtrados, revocá y reemplazá las keys comprometidas, corré una revisión de seguridad completa, y finalmente testeá las protecciones y dame un reporte de hallazgos y arreglos." Cierra pidiendo comentar "Vibe" para mandar el toolkit completo.

**Qué dice / enseña:** Es un checklist de seguridad pre-lanzamiento para apps "vibecodeadas" (hechas con IA), estructurado como un prompt literal que se le puede tirar a Claude para que audite y arregle: autenticación, manejo de API keys y secretos, HTTPS, hashing de passwords, validación server-side, XSS, logging/monitoreo, rutas de admin, SQL injection (queries parametrizadas), env vars, rate limiting, CORS, security headers, cookies de sesión, CSRF, expiración de links de reset, validación de uploads, verificación de pagos, modo debug, dependencias vulnerables, paquetes sin usar, archivos expuestos, secretos filtrados en Git, rotación de keys comprometidas, y un reporte final de hallazgos/arreglos.

**Herramientas/skills que menciona:** Menciona a Claude (o "otra herramienta de IA coding") como el agente al que se le pasa este prompt de auditoría, pero no nombra ninguna skill específica instalable más allá de decir "comment Vibe" para mandar el toolkit completo por DM.

**Cómo aplicarlo:** Este checklist es prácticamente un resumen ejecutivo de lo que ya cubre la skill `vibecoding-launch-checklist` guardada en la memoria del usuario para revisiones de seguridad/pagos antes de lanzar algo vibecodeado — se puede usar como lista de verificación rápida o como insumo para ampliar esa skill si le falta algún ítem (ej: expiración de links de reset, revisión de Git history por secretos filtrados, o testing explícito post-fix con reporte).

---

### 60.
## Nick Saraev — https://www.instagram.com/p/DfUBU1tPVZn/

**Caption:** Comment "BLENDER" to get these 94 AI Skills to turn Claude Code into a Blender Expert. Claude Code can now run Blender for you. So you can build full 3D models, textures and animations just by describing them. It's a different way to make 3D art. And it's completely free. It's called Blender Skills, and it's a free and open source pack of 94 skills. It teaches your agent how to work like a professional 3D artist. That's the know how Claude brings to your project. All you need is Blender open with a plugin that connects it. That's the only setup you need to do. Then you just describe what you want, like a cyberpunk world for Unreal Engine. And the Blender Director skill takes over. Think of it as the project manager for the whole scene. It plans the whole job and builds the characters, the props and the environment. It's like handing your idea to a full 3D team. Then it adds the lighting and textures. It optimizes everything for your game and exports it. And it coordinates every step along the way. From a single sentence to a fully finished 3D scene. #blender #claudecode #aiskills #Ai3D #3dmodeling

**Transcripción:** Repite el contenido del caption: Claude Code puede correr Blender para armar modelos 3D, texturas y animaciones solo con describirlos, de forma gratuita. Se llama "Blender Skills", un pack gratuito y open-source de 94 skills que le enseña al agente a trabajar como un artista 3D profesional. El único setup necesario es tener Blender abierto con un add-on/plugin que lo conecte. Después se describe lo que se quiere (ej: "un mundo cyberpunk para Unreal Engine") y la skill "Blender Director" toma el control: planea todo el trabajo, construye personajes, props y entorno, agrega luces y texturas, optimiza para el juego motor destino y exporta, coordinando cada paso — de una sola frase a una escena 3D terminada.

**Qué dice / enseña:** Presenta "Blender Skills", un paquete open-source de 94 skills para Claude Code que conecta con Blender (vía un add-on/plugin) y permite generar modelos, texturas, iluminación y animaciones 3D completos a partir de una descripción en lenguaje natural, con una skill orquestadora ("Blender Director") que actúa como project manager de toda la escena (personajes, props, entorno, luces, texturas, optimización y exportación).

**Herramientas/skills que menciona:** Blender (el software 3D), un plugin/add-on que conecta Blender con Claude Code, y el pack de 94 skills llamado "Blender Skills" (con una skill central "Blender Director"). No está entre las skills ya instaladas en este entorno — habría que buscarlo/instalarlo aparte (el creador lo manda por DM al comentar "BLENDER").

**Cómo aplicarlo:** Si se necesita generar assets o escenas 3D (por ejemplo para los videos de motion graphics que ya se hacen en este proyecto, tipo HyperFrames/Three.js), vale la pena buscar este pack "Blender Skills" de 94 skills e instalarlo vía plugin de Blender + Claude Code, en vez de armar escenas 3D manualmente o depender solo de Three.js Skills. Antes de instalar algo así conviene confirmar la fuente real del pack (no viene documentado en este reel, solo se ofrece por DM) para evitar instalar algo no verificado.

---

### 61.
## Distribb — https://www.instagram.com/p/DfZ6ypijJW-/

**Caption:** Claude can now test dozens of titles for your pages to improve CTR, and therefore your SEO rankings. Google admitted in court that clicks help rank pages, and a title test takes two weeks, not months. How it works: 1. Connect Search Console to the SEO connector in Claude 2. Claude finds your page-one pages with weak clicks 3. It writes new titles, sees which searches still scroll past you, and learns what makes people click 4. Pro tip: test your top 3 title ideas as Google ads at $20 a day, then put the winner on the page. Save this for later and share it with a friend who thinks titles don't matter. Comment TITLE and I'll send you the link to the connector.

**Transcripción:** Repite el caption casi literal: Claude puede testear docenas de títulos de página para mejorar el CTR y por lo tanto el ranking SEO. Google admitió en una causa judicial que los clicks ayudan a rankear páginas, y un test de títulos tarda dos semanas en vez de meses. Se hace con el "conector SEO" en Claude: una vez conectado Search Console, Claude encuentra las páginas de la primera posición de Google con clicks débiles, escribe títulos nuevos, ve qué búsquedas siguen scrolleando de largo sin clickear, y aprende qué hace que la gente clickee. Tip extra: testear los 3 mejores títulos como Google Ads a $20/día y poner el ganador en la página real. Cierra pidiendo comentar "TITLE" para mandar el link al conector.

**Qué dice / enseña:** Explica un método para mejorar el SEO on-page mediante testing de títulos (title tags): usar un "conector SEO" de Claude conectado a Google Search Console para que Claude detecte páginas bien posicionadas pero con CTR bajo, genere variantes de título, y aprenda cuáles generan más clicks — con el agregado de validar los 3 mejores candidatos corriéndolos como Google Ads pagos ($20/día) antes de ponerlos en la página real, usando el CTR real de ads como señal de validación barata y rápida (2 semanas vs. meses esperando señal orgánica).

**Herramientas/skills que menciona:** Menciona un "SEO connector" dentro de Claude que se conecta a Google Search Console — no se nombra qué conector específico es ni si es oficial de Anthropic o de un tercero; se ofrece el link por DM al comentar "TITLE", así que no se puede confirmar su identidad exacta desde este análisis.

**Cómo aplicarlo:** La técnica central (generar variantes de título con IA, medir cuál sube el CTR, y validarlas primero como Google Ads baratos antes de tocar la página orgánica) es aplicable sin depender de ningún conector específico: se puede replicar manualmente pidiéndole a Claude que proponga variantes de title tag a partir de datos exportados de Search Console (páginas con alto impresiones/bajo CTR), y testeando los candidatos top como ads de bajo presupuesto antes de aplicar el cambio definitivo en el sitio.

---

### 62.
## Varun Kandula — https://www.instagram.com/p/DfIt_rVOKJj/

**Caption:** Save this before your next meta campaign 👀

**Transcripción:** El audio capturado no corresponde a contenido hablado real ("I'm a best week one. I never meant to call you tomorrow"), probablemente ruido de fondo o música mal transcripta por Whisper. El mensaje real del reel parece estar en overlays de texto en pantalla que el audio no captura.

**Qué dice / enseña:** No se puede determinar el contenido específico con certeza. A juzgar por la caption ("antes de tu próxima campaña de Meta") y los comentarios del post (que hablan de retargeting, de gastar $100k en ads, de que "todos lo complican demasiado"), el video parece ser un checklist o lista de errores/tips para campañas de Meta Ads, pero no se puede confirmar el contenido exacto sin ver el video.

**Herramientas/skills que menciona:** No se puede determinar desde el audio disponible.

**Cómo aplicarlo:** No se puede dar una aplicación concreta sin ver el contenido visual del reel. Recomendación: revisar el post directamente en Instagram para extraer los tips reales, ya que el análisis automático por audio no fue suficiente en este caso.

---

### 63.
## Dakota Hermes — https://www.instagram.com/p/DfXrim6xnyH/

**Caption:** how to test new ad angles, explained.

**Transcripción:** Explica el "angle matrix": un ángulo es la razón por la que alguien compraría, apuntada a una persona específica en una etapa específica de consciencia (no es lo mismo que un hook o un edit nuevo del mismo pitch). Cruza los 8 deseos de "Cashvertising" (seguir vivo, comida/bebida, sentirse seguro, atracción, comodidad, ganar, proteger a la familia, ser aceptado) con las 5 etapas de consciencia de "Breakthrough Advertising" (unaware, problem aware, solution aware, product aware, most aware), dando 40 ángulos posibles por oferta. Ejemplo con un curso de Meta Ads: a alguien unaware el ángulo es "por qué los ads buenos dejaron de funcionar", a alguien problem aware es "gastar más y conseguir menos", a alguien que ya te conoce es "el sistema detrás de $6M al mes". Para testear: cada ángulo en su propio ad set con 3-5 versiones, dejando que cada uno gaste 2-3x el costo objetivo antes de juzgarlo (si metés 30 ads en un ad set, Meta solo le da presupuesto real a 3 o 4).

**Qué dice / enseña:** Framework de marketing/performance ads para generar y testear ángulos creativos sin repetir siempre el mismo ángulo ganador, basado en cruzar deseos humanos con etapas de consciencia del comprador.

**Herramientas/skills que menciona:** Menciona que armaron "un Claude skill que corre el angle matrix" (lo ofrecen en su grupo gratuito de Skool, no da detalles técnicos de cómo está armado).

**Cómo aplicarlo:** Se podría construir una skill o prompt propio que, dado un producto/oferta, genere automáticamente la matriz de 40 ángulos (8 deseos x 5 etapas de consciencia) y sugiera copy de hook para cada celda — útil para separar testing de ads o de contenido orgánico por ángulo en lugar de por formato/edición.

---

### 64.
## Batu Ulker | Revenue Partner — https://www.instagram.com/p/DfXoI3kFJzz/

**Caption:** How Alex Hormozi makes 150 to 750 ads from one filming session: divide cada ad en hook, meat y CTA (50 hooks × 3-5 meats × 1-3 CTAs = cada combinación es un ad distinto). Los hooks vienen de ads ganadores propios, contenido orgánico propio, ads/contenido de otros y las ad libraries, repartidos en distintos niveles de consciencia. El "meat" rota 5 formatos: demostración, testimonial, educativo, historia, faceless. El CTA dice qué hacer, por qué importa, cuándo, qué tan fácil es y qué pasa después. El autor revisó la cuenta de Hormozi en la Meta Ad Library: sus 27 ads de larga duración son solo 3 ideas, y una corre como 15 ads distintos. Para ofertas high-ticket propone un cambio: mandar el CTA a una video page en vez de directo al calendario, para filtrar a la audiencia mixta que traen cientos de hooks antes de que agende.

**Transcripción:** Coincide casi palabra por palabra con la caption (el video narra el mismo framework de hook/meat/CTA, el dato de la Ad Library de Hormozi, y el cambio sugerido de mandar tráfico a video page en vez de al calendario).

**Qué dice / enseña:** Sistema de producción de ads en masa a partir de una sola sesión de filmación, separando el ad en tres piezas modulares (hook/meat/CTA) y combinándolas, más un ajuste de funnel para ofertas high-ticket (filtrar con una video page antes del calendario).

**Herramientas/skills que menciona:** Ninguna herramienta de IA/código — es un framework de producción de contenido y ads, no nombra ninguna skill ni IA.

**Cómo aplicarlo:** Aplicable a la producción de contenido/ads propios: grabar varios hooks, meats y CTAs sueltos en una sola sesión y combinarlos después en edición, en vez de filmar cada ad entero de una sola vez. Para funnels de oferta cara, insertar una página de video intermedia antes del booking/calendario como filtro de intención.

---

### 65.
## Rourke Sefton-Minns — https://www.instagram.com/p/DfXaQcyoaJ5/

**Caption:** Comment "AI" for the full list with prompts. Explica que la iluminación es lo que separa una generación de IA plana de una cinematográfica, y que el reel muestra 34 estilos de luz con ejemplos (desde setups clásicos de cine hasta looks estilizados), todos generados en Higgsfield, como referencia para filmmakers, diseñadores y publicistas.

**Transcripción:** Lista hablada de los 34 estilos de iluminación mostrados: high key, low key, Rembrandt, butterfly, split light, loop light, broad light, short light, chiaroscuro, silhouette, rim light, hard light, soft light, bounce light, top light, under light, golden hour, blue hour, day for night, moonlight, window light, practical light, fire light, Venetian blinds, dappled light, volumetric light, flat light, neon light, teal and orange, monochrome red, screen glow, passing light, strobe light, theatrical light.

**Qué dice / enseña:** Catálogo visual/educativo de 34 técnicas de iluminación cinematográfica (clásicas de cine y estilizadas), generadas con IA para mostrar cómo cada una afecta mood, profundidad y narrativa en una imagen.

**Herramientas/skills que menciona:** Higgsfield (herramienta de generación de imagen/video con IA) — las 34 imágenes de referencia están generadas ahí.

**Cómo aplicarlo:** Sirve como vocabulario/cheat-sheet de iluminación para escribir prompts de generación de imagen o video (en Higgsfield, Midjourney, Sora, etc.): en vez de decir "que se vea cinematográfico", nombrar el estilo de luz específico (ej. "Rembrandt lighting", "teal and orange", "golden hour") da resultados mucho más controlados y consistentes.

---

### 66.
## Sanjai • AI Builder — https://www.instagram.com/p/DfXGd0Wsleu/

**Caption:** I ranked the 10 biggest AI tools from S to B tier. Not just benchmarks: coding, reasoning, pricing y quejas reales de usuarios. S: ChatGPT, Claude. A: Gemini, Perplexity, Kimi. B: Grok, DeepSeek, Qwen, Mistral, GLM.

**Transcripción:** Ranking hablado de los 10 modelos: Grok (B-tier, potente pero inconsistente), Perplexity (A, bueno para research pero hay que verificar fuentes), Claude (S-tier, "Opus 5.5 y Claude Code son mis favoritos para coding en serio"), DeepSeek (B, muy buena relación precio/valor pero hay que verificar sus respuestas), Gemini (A, potente pero memoria y confiabilidad necesitan trabajo), Qwen (modelos fuertes pero la experiencia necesita pulido), Kimi K3.1 Pro (subestimado), Mistral (prometedor pero no su primera opción), GLM (buena relación precio/valor para coding agents), y ChatGPT (S-tier, no porque gane en todo sino porque ChatGPT + Work + Codex lo hacen el mejor paquete completo).

**Qué dice / enseña:** Ranking personal/subjetivo de los 10 modelos de IA más grandes del momento, tier por tier, con un comentario puntual sobre fortalezas y debilidades de cada uno (no es un benchmark formal, es opinión basada en uso).

**Herramientas/skills que menciona:** Los 10 modelos/herramientas rankeados: ChatGPT, Claude (Opus 5.5, Claude Code), Gemini, Perplexity, Kimi, Grok, DeepSeek, Qwen, Mistral, GLM.

**Cómo aplicarlo:** Como referencia rápida y desactualizable (es un ranking de un momento puntual) para elegir qué modelo probar según la tarea: coding pesado → Claude/Claude Code o GLM; research → Perplexity o Gemini; uso general con ecosistema de apps → ChatGPT. No reemplaza probar cada modelo con el caso de uso propio.

---

### 67.
## Textura — https://www.instagram.com/p/De4cg9VmZ3J/

**Caption:** ✍🏼 Comment «PROMPTS» and I'll send you all five prompts behind these websites. "No podés promptear tu camino al buen gusto, solo podés arrancar desde ahí. 'Que se vea premium' no es un estilo que un modelo pueda buscar. Premium es lo que queda después de cientos de decisiones: qué tan rápido se mueven las cosas, cuánto espacio tienen, qué se corta, dónde cae el ojo primero. Nada de eso entra en una oración, así que el modelo promedia: gradiente grande, grid limpio, fade-in on scroll. Estos cinco sitios son esas decisiones ya tomadas, escritas como prompts." Cómo funciona: 1) elegís el sitio que te gusta, 2) copiás su prompt (el sitio entero escrito, cada valor y timing), 3) lo pegás en tu IA y te devuelve el sitio como un HTML, con layout, copy y motion incluidos, 4) lo transformás con tu marca, tu copy, tus secciones — arrancás de algo bueno, no de cero, 5) lo subís con cualquier stack: React, Next.js, Vue, Shopify, WordPress, Webflow, Lovable, donde tu IA escriba código.

**Transcripción:** No se pudo descargar el video ni el audio (el post es un carrusel de 5 piezas y yt-dlp devolvió "No video formats found" para 4 de ellas, lo que indica que son imágenes/diapositivas, no clips con audio). El contenido real está en lo visual (screenshots de los 5 sitios web de ejemplo), que no se puede inferir sin verlo.

**Qué dice / enseña:** Plantea que el "buen gusto" en diseño web no se puede lograr solo con un prompt genérico tipo "hazlo premium" — un LLM sin más contexto promedia hacia lo genérico (gradientes, grids, fade-ins). La propuesta es usar prompts ultra-detallados ("el sitio entero escrito, cada valor y timing") que ya capturan cientos de decisiones de diseño, pegarlos en una IA para generar el HTML completo de un sitio de referencia, y después adaptarlo a marca propia antes de llevarlo a cualquier stack de producción.

**Herramientas/skills que menciona:** Menciona "Claude" en los hashtags del post como una de las IA con las que se puede ejecutar estos prompts, y "getlayers" (posible herramienta/producto propio de la cuenta, sin más detalle). El flujo final es agnóstico de stack (React, Next.js, Vue, Shopify, WordPress, Webflow, Lovable).

**Cómo aplicarlo:** Para proyectos propios, en vez de pedirle a un agente de código "hacé un landing premium", escribir o guardar prompts de referencia extremadamente específicos (layout exacto, timings de animación, jerarquía visual) de sitios que ya admiramos, generar el HTML base con eso, y recién ahí adaptarlo a la marca/copy propios — baja el promedio genérico que tira cualquier LLM cuando el prompt es vago.

---

### 68.
## Michael Quoc Ly — https://www.instagram.com/p/DeQO86WO9l5/

**Caption:** Give this to Claude to make insane motion designs!

**Transcripción:** Lista hablada de estilos visuales: Particles, Liquid Morph, Holographic, Neon Glow, Wireframe 3D, Glass Morphism, Kinetic Type, Isometric, Clay 3D, ASCII Art, Gradient Mesh, Comic Book, Split Flap Display, Retro VHS, Halftone, Pixel Art, Blueprint, Art Deco, Neo-Brutalism.

**Qué dice / enseña:** Catálogo rápido de ~19 estilos visuales/estéticos para motion design, pensado como lista de referencia para pedirle a una IA (puntualmente Claude) que genere animaciones o piezas de diseño en alguno de esos estilos.

**Herramientas/skills que menciona:** Claude, como la IA a la que se le pasaría esta lista de estilos para generar motion graphics.

**Cómo aplicarlo:** Usar estos nombres de estilo como vocabulario concreto al pedirle a Claude (o a cualquier agente de código/diseño) una pieza de motion design — nombrar el estilo exacto (ej. "Glass Morphism", "Neo-Brutalism", "Split Flap Display") da resultados mucho más dirigidos que describir el efecto en palabras propias. Complementa bien con la skill `motion-effects` o `motion-prompt-writer` ya disponibles para construir el prompt completo.

---

### 69.
## alex benshaw — https://www.instagram.com/p/DetbRtDRQUP/

**Caption:** use these to land clients & follow for more sauce

**Transcripción:** "Acá hay 35 ideas de contenido S-tier para founders": por qué empezaste, tu primer cliente, tu fracaso de negocio más grande, tu lección más cara, tu primer mes de 10K, tu mayor quiebre, cuando casi renunciaste, arrancar de cero, lo que nunca repetirías, desacuerdos con la industria, tu misión, a quién ayudás y por qué, a quién NO ayudás, tus frameworks característicos, tu metodología única, tus creencias de negocio más fuertes, una historia de éxito de cliente, un antes/después de cliente, una conversación franca con un cliente, objeciones que superaste, errores de clientes que arreglaste, una transformación de cliente en vivo, tu mejor testimonio, el detrás de escena de tu entrega, llamadas con clientes por dentro, tu oferta explicada a fondo, qué compran realmente los clientes, por qué sos distinto, tu resultado personal más grande, tu resultado de cliente más orgulloso, mitos de la industria, opiniones de negocio impopulares, el error más grande de tu audiencia, lo que los clientes necesitan escuchar, y tu estilo de vida ideal. Todo esto construye conexión, y la conexión construye confianza, y la confianza construye negocios.

**Qué dice / enseña:** Lista de 35 ángulos/ideas de contenido orientados a coaches, consultores y founders que venden servicios, pensada para generar confianza y atraer clientes mostrando historia personal, resultados de clientes y postura/opiniones de la marca personal.

**Herramientas/skills que menciona:** Ninguna — es una lista de ideas de contenido, no nombra ninguna herramienta de IA o código.

**Cómo aplicarlo:** Usar esta lista como banco de ideas para guiones de reels/posts propios de marca personal o de servicios (coaching, consultoría, agencia): elegir una idea por semana y convertirla en un guion corto con la skill `reel-script-writer`, en vez de arrancar cada video desde cero sin tema definido.

---

### 70.
## Nuhu Shaik — https://www.instagram.com/p/DfGxiB0xBXQ/

**Caption:** Comment ENGINEER for a free level up guide 🫱🏼‍🫲🏽👀

**Transcripción:** "Vibe Coder vs AI Engineer en 30 segundos". Preguntale a un Vibe Coder qué stack usa y te va a decir con confianza "Claude Code, obvio" — no tiene idea de con qué está construida su app ni a qué está conectada. Su forma de pensar es "construí esto, construí aquello", y cuando se topa con errores dice "Claude, arreglá esto, no cometas errores" — sin referencias, documentación ni pensamiento crítico o creativo. Y después se pregunta por qué funciona y se ve genérico ("slop"). Por otro lado, un AI Engineer piensa como un manager: ya tomó decisiones críticas de stack, integraciones y diseño antes de que la IA escriba una sola línea de código. También desarrolló su propio criterio ("taste") en skills de diseño custom, y sus prompts siguen un formato definido. Cuando no sabe algo, le pide a la IA que le haga preguntas para poder tomar una decisión informada en vez de dejar que la IA decida todo. Los AI Engineers también tienen automatizaciones para encontrar y arreglar bugs antes de que causen un problema más grande.

**Qué dice / enseña:** Contrapone dos perfiles de uso de IA para programar: el "vibe coder" que delega todo sin entender el stack ni pedir contexto, versus el "AI engineer" que toma las decisiones de arquitectura de antemano, define su propio criterio de diseño, hace que la IA le haga preguntas antes de decidir, y automatiza la detección de bugs.

**Herramientas/skills que menciona:** Claude Code (como la herramienta que usa típicamente el "vibe coder" sin entenderla a fondo).

**Cómo aplicarlo:** Coincide directamente con la regla ya anotada de "no sobregenerar código de más, no asumir intenciones sin preguntar": antes de tirarle una tarea a Claude Code, definir stack e integraciones de antemano, pedirle a la IA que haga preguntas de aclaración cuando algo no está claro en vez de dejarla decidir sola, y mantener algún proceso (manual o automatizado) de revisión de bugs antes de que se acumulen.

---

### 71.
## Jun Yuh | Personal Branding & Content Strategy — https://www.instagram.com/p/Ddz3gW_x_tZ/

**Caption:** follow for more content tips 🧠✅

**Transcripción:** Explica dónde va la mirada del espectador en pantalla, dónde poner el caption y cómo enganchar el hook ahí. Marca zonas de la pantalla: una "zona segura", una "zona de peligro" y una zona que hay que evitar a toda costa (donde la UI de Instagram tapa el contenido). Recomienda hacer punch-in (zoom/corte) manteniendo la línea de los ojos igual entre tomas, y si el fondo es muy cargado, agregarle un stroke (contorno) al texto para que se lea bien.

**Qué dice / enseña:** Reglas de edición visual para reels: dónde ubicar texto/caption según las zonas seguras de la pantalla (evitando que la UI de Instagram tape contenido clave), cómo mantener continuidad visual al cortar entre planos (eyeline matching) y cómo mejorar la legibilidad del texto superpuesto con stroke cuando el fondo es complejo.

**Herramientas/skills que menciona:** Ninguna herramienta de IA/código — son principios de edición de video manual (framing, texto, continuidad).

**Cómo aplicarlo:** Al editar reels propios, chequear que el texto/caption no caiga en las zonas donde Instagram pone su UI (parte superior e inferior/laterales), mantener la altura de los ojos consistente entre cortes al hacer punch-ins, y agregarle stroke/contorno al texto cuando el fondo del video es visualmente ruidoso.

---

### 72.
## Stiles AI — https://www.instagram.com/p/Dd9DCEZh3In/

**Caption:** Let your AI doomscroll. Just don't stop at one skill per reel. Put everything you've saved in one place, including the freebies sitting in your DMs, and have it keep the best of all of it. Comment CAMPAIGN and I'll send you the full guide. What would you build first?

**Transcripción:** El creador cuenta que le preguntan mucho cómo convertir reels guardados en "skills" de IA, y dice que la mayoría comete el error de hacer una skill por cada reel por separado. Su método: primero ordenar los favoritos guardados en colecciones por tema (edición, marketing, etc.); después juntar TODO lo guardado (reels + todos los prompts/templates que la gente te manda por DM) en un solo lugar, como una especie de "Claude Project" (una base de conocimiento, no solo un montón de archivos sueltos); el paso clave es hacer que la IA compare el contenido: si varios creadores enseñan lo mismo, que se quede con la versión que realmente funciona y descarte el resto; por último, apilar esas skills ya depuradas en un único setup, de forma que cuando arranca un proyecto nuevo, la IA ya "conoce todo el playbook" en vez de tener que explicarle todo de cero.

**Qué dice / enseña:** Un sistema para destilar contenido guardado (reels, prompts, templates) en una base de conocimiento de IA reutilizable: 1) categorizar el material guardado en colecciones temáticas, 2) centralizarlo todo en un repositorio único tipo proyecto de IA, 3) usar la IA para comparar versiones redundantes del mismo consejo/tema y quedarse solo con la mejor, y 4) combinar las skills resultantes en un setup único que se reutiliza en cada proyecto nuevo.

**Herramientas/skills que menciona:** Habla de un "Claude Project" (proyecto de Claude con base de conocimiento) y de construir "skills" a partir de ese material, aunque no da pasos técnicos concretos (ni comandos, ni estructura de archivos) — es la idea general del sistema, no un tutorial paso a paso.

**Cómo aplicarlo:** Es básicamente el enfoque que ya se usa en este mismo proyecto de reels-analysis: en vez de generar una skill por cada reel analizado, agrupar los reels por tema (marketing, dev/vibecoding, diseño, edición), comparar los que repiten el mismo consejo y quedarse con la versión más clara/completa, y después consolidar eso en skills reutilizables (como ya existen `vibecoding-launch-checklist` y `reel-script-writer`) en vez de crear una skill nueva por cada video individual.

---

### 73.
## Joey Mulcahy — https://www.instagram.com/p/DfD6caLvqF1/

**Caption:** drop 'ads' in the comment for the workflow that creates all these for your brand using AI

**Transcripción:** Es una lista hablada (tipo catálogo, sin mucho desarrollo) de formatos de anuncios/creativos virales: censored, la verdad, "no seas idiota", "X por X", playlist de canciones, "marcá tus metas", nativo, "hablemos de números", artículo científico, tier list, diagrama de Venn, cero estrellas, captura de email, doodle, estilo Reddit, quiz, "usar X a diario hace Y", ticket gratis, caricatura, recetas, texto de WhatsApp, "X señales de que...", noticia de último momento, sourcing, "evitá esto", pizarra blanca, pantalla verde, recibo, carrusel de partnership, oferta por notificación, "demographic callout", texto sobre piel, titular estadístico, búsqueda de Google, y efecto secundario. Cierra invitando a comentar "ads" para recibir el workflow de IA que genera todos estos formatos.

**Qué dice / enseña:** Un catálogo/checklist de ~30 formatos de creativos publicitarios (ad formats) que funcionan bien como ganchos visuales en redes, cada uno con su propio estilo narrativo o visual (screenshots falsos, noticias falsas, listas, memes, etc.), pensado como banco de referencias para variar el estilo de los anuncios.

**Herramientas/skills que menciona:** Menciona "AI" en general como la herramienta que generaría estos formatos automáticamente a partir de un workflow, pero no nombra qué herramienta específica (ni modelo, ni plataforma) — el detalle técnico está detrás del comentario "ads" que no se puede ver en este análisis.

**Cómo aplicarlo:** Usar esta lista como banco de formatos/ángulos creativos al armar un pipeline propio de generación de ads con IA (por ejemplo con Higgsfield u otra herramienta de generación de imagen/video): en vez de generar siempre el mismo tipo de creativo, rotar entre estos formatos (recibo falso, noticia de último momento, quiz, tier list, etc.) para tener variedad de ángulos para testear.

---

### 74.
## Aarunendra Pratap Singh — https://www.instagram.com/p/DfRkwRHI0QP/

**Caption:** your $20 claude plan can actually feel like the $100 one 😭 every new claude code session re-reads your whole codebase. thousands of tokens gone before you even ask anything. graphify maps it once into a knowledge graph, and after that claude just walks the graph instead. up to 71x fewer tokens on their own benchmark. free + open source. comment GRAPH and i'll send you the full setup 👇

**Transcripción:** Diálogo tipo sketch sobre por qué el plan de $20 de Claude "se muere" rápido: cada sesión nueva de Claude Code vuelve a leer todo el código base (cada archivo, cada función) antes de que el usuario pregunte algo, gastando miles de tokens de entrada. La solución que presenta es "Graphify", una herramienta gratuita y open source que corre una vez y convierte todo el codebase en un knowledge graph (un mapa de archivos, funciones y sus conexiones). A partir de ahí, en sesiones siguientes Claude no vuelve a leer todo: "camina" el grafo en vez de releer archivos, lo que según el benchmark propio de la herramienta reduce el uso de tokens hasta 71 veces. Termina invitando a comentar "graph" para recibir el repo y la guía de instalación.

**Qué dice / enseña:** Explica el problema de que Claude Code (y agentes similares) re-leen todo el codebase al arrancar cada sesión nueva, consumiendo contexto/tokens innecesariamente, y presenta una herramienta (Graphify) que indexa el código una sola vez en un grafo de conocimiento para que las sesiones siguientes consulten ese grafo en lugar de releer archivos completos, ahorrando tokens de forma significativa (71x según su propio benchmark, cifra no verificada de forma independiente).

**Herramientas/skills que menciona:** Claude Code (como la herramienta que sufre el problema) y "Graphify", una herramienta gratuita y open source que crea un knowledge graph del codebase para reducir el consumo de tokens en sesiones de Claude Code.

**Cómo aplicarlo:** Si el gasto de tokens/contexto en sesiones largas de Claude Code es un problema (por ejemplo en proyectos grandes), vale la pena investigar Graphify (buscar el repo open source) para indexar el codebase una vez y que las sesiones futuras consulten ese mapa en lugar de releer todo; ojo que la cifra de "71x" es del propio benchmark del creador de la herramienta, conviene probarla en un proyecto chico antes de asumir que el ahorro es así de grande en todos los casos.

---

### 75.
## Niki Aroca — https://www.instagram.com/p/DfX3LIIIvub/

**Caption:** Make sure your VIBECODED site doesn't have any of these‼️🚨 #ai #vibecoding #claude #chatgpt #webdesign. These are just super quick explanations of these. If you want me to describe any of these in more detail just send me a quick DM or drop a comment if you want a longer version.

**Transcripción:** Lista hablada rápida (sin desarrollo, solo nombrando cada ítem) de patrones visuales/de copy típicos de sitios "vibecodeados" (generados con IA) que delatan que un sitio es genérico: gradiente violeta a azul, tres feature cards en fila, testimonios falsos, iconos de destello (sparkles) en todas partes, copy tipo "no es X, es Y", títulos con texto en gradiente, glassmorphism en todos lados, terminales decorativas sin sentido, copy de buzzwords genéricos, UI de chat sin personalizar, orbes de fondo brillantes, emojis en cada título, badges arriba de los títulos, raya larga (em dash) en todos lados, iconos "Lucide" repetidos en todos lados, bento grids vacíos, pricing genérico de tres niveles, todo con fade al hacer scroll, el cursor con estela/beams, modo oscuro de bajo contraste, espaciado inconsistente, botones con textos vagos, falta de demos reales del producto, afirmaciones sin prueba, formularios que piden demasiados datos, formularios poco accesibles por teclado, embeds de terceros rotos, información de negocio placeholder, y falta de política de privacidad y términos y condiciones.

**Qué dice / enseña:** Un checklist de ~30 señales visuales y de copy que hacen que un sitio hecho con IA (ChatGPT/Claude/etc.) se vea genérico y "vibecodeado" en vez de diseñado a propósito: desde patrones visuales sobreusados (gradientes violeta-azul, glassmorphism, orbes de fondo, sparkle icons) hasta problemas de copy (buzzwords, "no es X es Y", em dashes en todo) y problemas funcionales/legales reales (sin demos, sin prueba social real, formularios mal hechos, sin política de privacidad ni términos y condiciones).

**Herramientas/skills que menciona:** Menciona IA generativa en general (ChatGPT, Claude) como la fuente de estos patrones genéricos, pero no nombra ninguna skill o herramienta específica para arreglarlos.

**Cómo aplicarlo:** Usar esta lista como checklist de QA visual/de copy antes de lanzar cualquier sitio hecho con un agente de IA: revisar que no tenga los clichés visuales (gradiente violeta-azul, sparkles, orbes, glassmorphism, bento grids vacíos) ni los clichés de copy ("no es X es Y", buzzwords, em dashes everywhere), y confirmar que tenga lo que sí importa (demos reales, testimonios verdaderos, formularios accesibles, política de privacidad y términos). Complementa directamente la skill `vibecoding-launch-checklist` ya existente — se le podría agregar esta lista de patrones visuales genéricos como ítem de revisión de diseño/UX.

---

### 76.
## Tim — https://www.instagram.com/p/DfX3M6RKjna/

**Caption:** 🔥Drop ZEELY and I'll send you a link to create all of these with Zeely for just $1🔥

**Transcripción:** Lista hablada prácticamente idéntica a la de otros creadores con el mismo trend: censored, la verdad, "no seas idiota", "X por X", playlist de canciones, marcá tus metas, nativo, hablemos de números, artículo científico, tier list, diagrama de Venn, cero estrellas, captura de email, doodle, estilo Reddit, quiz, "usar X a diario hace Y", ticket gratis, caricatura, recetas, texto de WhatsApp, "X señales de que...", noticia de último momento, sourcing, "evitá esto", pizarra blanca, pantalla verde, recibo, carrusel de partnership, oferta por notificación, demographic callout, texto sobre piel, titular estadístico, búsqueda de Google, y efecto secundario. Cierra ofreciendo mandar su librería completa de formatos de ads con los prompts si comentás "ads".

**Qué dice / enseña:** El mismo catálogo de ~30 formatos de creativos publicitarios virales que el reel de Joey Mulcahy (es un trend/formato que circula entre varias cuentas de marketing), ofrecido acá como gancho para vender acceso a la herramienta "Zeely" por $1.

**Herramientas/skills que menciona:** Menciona "Zeely" como la plataforma/producto (de pago, $1 de entrada) para generar estos formatos de ads con IA, sin dar detalle técnico de cómo funciona.

**Cómo aplicarlo:** Mismo uso que el reel de Joey Mulcahy: tomar la lista de formatos como banco de ángulos creativos para variar los ads generados con IA propia, sin necesidad de pagar por Zeely — se puede reproducir el mismo catálogo de formatos con cualquier herramienta de generación de imagen/video ya disponible.

---

### 77.
## Conner Bluhm — https://www.instagram.com/p/DfXqsdrvHDF/

**Caption:** Save for later and follow me for more content like this. #entrepreneur #agency #ads #marketing

**Transcripción:** Lista rápida de reglas para manejar campañas de ads y leads en una agencia: no tocar los anuncios durante las primeras 72 horas, llamar a cada lead en menos de 30 segundos, correr más ads estáticos que de video, no escalar un anuncio "quemado" (que ya perdió performance), siempre testear primero, nunca agendar una llamada para después de mañana, gastar más en los anuncios ganadores que en nuevos tests, subir presupuestos de a 20% por vez, hacer que los leads se presenten desde su computadora (no celular), y llamar y mandar mensaje a cada llamada agendada la mañana del día de la cita.

**Qué dice / enseña:** Reglas operativas de media buying y manejo de leads para agencias de marketing/ads: tiempos de espera antes de tocar campañas, velocidad de respuesta a leads, proporción de formatos (estático vs. video), ritmo de escalado de presupuesto, y protocolo de confirmación de llamadas agendadas. Es contenido 100% de estrategia de marketing/ventas, sin relación con IA o desarrollo.

**Herramientas/skills que menciona:** Ninguna — no menciona herramientas de IA ni de código, es un checklist operativo de agencia de marketing tradicional (Meta Ads / lead gen).

**Cómo aplicarlo:** Aplica a cualquier negocio propio que corra ads y genere leads por formulario/llamada: respetar la ventana de 72hs antes de optimizar campañas nuevas, llamar a los leads casi al instante (dentro de los primeros 30 segundos si es posible), no escalar presupuesto de golpe sino de a 20%, y confirmar las llamadas agendadas la mañana del día con un llamado y un mensaje.

---

### 78.
## Niki Aroca — https://www.instagram.com/p/DfXcnRFIZYf/

**Caption:** Sometimes all you need is one bold color to bring everything together #business #webdesign #design #entrepreneur #branding

**Transcripción:** Demostración visual de combinaciones de colores: verde bosque + verde jungla se ve bien de por sí; agregarle un toque de naranja calabaza hace que todo el diseño "cobre vida". Azul egipcio + azul piedra ya es una buena combinación, pero sumarle rojo escarlata hace que sepas exactamente dónde mirar. Negro profundo + blanco brillante es limpio pero un poco básico; un toque de rosa sakura hace que resalte. Conclusión: a veces lo único que hace falta es un color audaz para que todo el diseño cobre vida.

**Qué dice / enseña:** Un truco de paleta de color para diseño/branding: partir de dos colores base armoniosos (que por sí solos quedan "bien" pero algo planos) y agregar un tercer color de acento llamativo y contrastante, que es el que le da personalidad y dirige la atención del espectador.

**Herramientas/skills que menciona:** Ninguna — es un principio de teoría del color para diseño visual, sin herramienta de IA ni de código.

**Cómo aplicarlo:** Al definir la paleta de un sitio, producto o pieza de marketing propio, no quedarse solo con una combinación de 2 colores armoniosos (que suele verse correcta pero poco memorable): sumar un tercer color de acento con alto contraste y usarlo en pocos elementos clave (logo, detalle, CTA) para que el diseño "cobre vida" sin perder cohesión.

---

### 79.
## Diego Aranda — https://www.instagram.com/p/DfScZgPSqc1/

**Caption:** the website color palette trick nobody tells you: one unexpected accent color. black and white plus lime, navy and cream plus coral, forest green and beige plus electric purple. two colors do 90% of the work, the weird one only goes on the button you want pressed. save this for your next site. which combo would you actually ship? #colortheory #webdesign #uidesign #colorpalette #design

**Transcripción:** Demuestra el mismo truco con ejemplos de sitios web: negro y blanco se ve bien pero es neutro; agregarle verde lima hace que parezca una startup. Navy y crema es elegante; sumarle coral hace que "la gente haga click". Verde bosque y beige es calmo; un toque de violeta eléctrico lo convierte en una marca con personalidad. La regla que explicita: dos colores hacen el 90% del trabajo (la base del diseño), y el color "raro" aporta el otro 10% pero se usa únicamente en el botón que querés que la gente presione (el CTA).

**Qué dice / enseña:** La misma técnica de paleta de color que el reel de Niki Aroca, pero aplicada específicamente a diseño de sitios web y con una regla más explícita y aplicable: usar dos colores base para el 90% del diseño (fondo, texto, estructura) y reservar el color de acento llamativo exclusivamente para el botón/CTA que se quiere que el usuario presione, en vez de esparcirlo por todo el diseño.

**Herramientas/skills que menciona:** Ninguna — principio de teoría del color para UI/web design, sin herramienta de IA ni de código.

**Cómo aplicarlo:** Al diseñar la paleta de un sitio o producto propio, elegir dos colores base neutros/armoniosos para la mayoría de la interfaz, y un tercer color de alto contraste reservado exclusivamente para el o los botones de acción principal (CTA) — así el acento no se diluye y guía la mirada directamente a dónde se quiere que el usuario haga click.

---

### 80.
## Eddie Lou — https://www.instagram.com/p/DeigQBPvGUm/

**Caption:** Comment "latent" for early access. As a harvard student, I've found that filming a timelapse is the best way to lock in. You can't touch your phone while it's recording, and having the camera rolling makes you feel accountable. The problem with regular timelapses is that your battery completely drains, and you're left with useless video files sitting in your camera roll. That's why I built an app that films timelapses without the battery and storage, while tracking and sharing your work the same way Strava does with runs. Follow @trylatent

**Transcripción:** Cuenta que en Harvard la mejor forma de "lock in" (concentrarse) es grabándose en timelapse mientras trabaja: no podés usar el celular porque lo estás usando para grabarte, y sentís que alguien te está mirando ("watched"), lo que te mantiene en la tarea. El problema de los timelapses normales es que drenan la batería y generás videos que nunca vas a mirar. Por eso armó una app (Latent) que graba timelapses sin gastar batería ni almacenamiento (apagando la pantalla durante la grabación), guarda las sesiones y permite trackear tu productividad al estilo Strava (que trackea corridas). También se puede usar con un amigo para hacerse mutua rendición de cuentas (accountability).

**Qué dice / enseña:** Presenta una técnica de productividad (grabarse en timelapse para generar presión social/autoaccountability y evitar el celular) y la usa como gancho para promocionar su propia app ("Latent"), que resuelve el problema de batería/almacenamiento de los timelapses tradicionales y agrega tracking de sesiones estilo Strava.

**Herramientas/skills que menciona:** Ninguna herramienta de IA/código — es la promo de una app de productividad propia (timelapse + tracking), no vinculada a Claude ni a desarrollo con IA.

**Cómo aplicarlo:** Como técnica de productividad personal, se puede replicar el truco sin la app: grabar timelapse del propio trabajo (con el celular en otro soporte) para generar la sensación de estar "siendo visto" y evitar distraerse, e idealmente compartir esas sesiones con alguien para generar accountability mutua.

---

### 81.
## Santiago Remedio — https://www.instagram.com/p/DfSQIHTzrkr/

**Caption:** Comentá CLAUDE ⤵️

**Transcripción:** Dice que "Claude mató a Instagram": ahora se puede conectar Claude a Instagram para que maneje la cuenta entera. Se llama "The Instagram Agent Skill" y es gratis, pero en realidad no es una sola skill sino 11, cada una con una función distinta: una escribe posts a partir de 21 fórmulas de ganchos probadas, otra comenta en posts de otras personas, otra se encarga de las respuestas (a comentarios/DMs), otra arma el perfil, otra organiza toda la semana de contenido (qué publicar, cuándo y con quién interactuar). La más destacada es la skill de "viralidad": busca los reels que mejor funcionan en tu nicho, analiza por qué funcionaron y convierte esas ideas en guiones originales para vos, para no quedarte sin ideas de contenido. Para instalar, pegás un link; si querés el paso a paso completo, comentás "Claude" y te lo pasa por privado.

**Qué dice / enseña:** Presenta un paquete de 11 "Claude Skills" orientadas a automatizar la gestión completa de una cuenta de Instagram: escritura de posts con fórmulas de hooks, comentarios automáticos, respuestas, armado de perfil, planificación semanal de contenido, y una skill de análisis de virality que estudia reels exitosos del nicho y genera guiones nuevos basados en esos patrones.

**Herramientas/skills que menciona:** Claude Skills — específicamente nombra "The Instagram Agent Skill" (un conjunto de 11 skills: escritura de posts con hooks, comentarios, respuestas, armado de perfil, calendario de contenido, y análisis de virality de reels del nicho).

**Cómo aplicarlo:** Si existe o se consigue el archivo de esta skill (vía el link o el DM que ofrece el autor), se podría instalar en Claude para automatizar partes de la gestión de Instagram. Aun sin tener el archivo exacto, la idea de la skill de "viralidad" (analizar los reels que mejor funcionan en tu nicho y usar esos patrones de guion para generar contenido nuevo) es replicable como workflow propio: pedirle a Claude que analice transcripciones/hooks de reels exitosos guardados (como este mismo proyecto) y proponga guiones nuevos basados en esos patrones.

---

### 82.
## Joey Mulcahy — https://www.instagram.com/p/DfWCY4WPUfT/

**Caption:** comment 'skill' for all the claude skills

**Transcripción:** Lista, una por una, una serie de "Claude Skills" orientadas a producción de video publicitario/marketing con IA: una genera cientos de ads editables, otra swapea al creador/presentador en tus mejores ads, otra mueve tus shoots a cualquier locación, otra hace films de producto en un solo take ("one-shot"), otra filma campañas de moda, otra hace videos de producto estilo ASMR, otra hace videos de unboxing, otra recrea cualquier ad estático con tu producto, otra hace videos cinemáticos, y otra pone tu producto en cualquier escena. Cierra invitando a comentar "skill" para recibir todos los archivos por DM.

**Qué dice / enseña:** Catálogo de 10 "Claude Skills" especializadas en generación de contenido publicitario/video de producto con IA (ads editables, swap de creador, cambio de locación, product films, moda, ASMR, unboxing, recreación de ads estáticos, video cinemático, product placement en escena), cada una cumpliendo una función puntual dentro del flujo de producción de marketing.

**Herramientas/skills que menciona:** Claude Skills — 10 skills puntuales de generación de video/ads de producto (sin nombrar archivos específicos ni repositorio; solo descritas por función).

**Cómo aplicarlo:** Sin los archivos concretos de estas skills no se puede instalarlas tal cual, pero sirve como mapa de ideas de automatización para marketing de producto: se podrían armar skills propias con esas mismas funciones (por ejemplo, una skill que tome un producto y genere variantes de ad cambiando locación/escena, o una que recree un ad estático existente con el producto propio) usando herramientas de generación de imagen/video ya disponibles en el propio setup de Claude.

---

### 83.
## Zache Seno | Creative Director & Content Coach — https://www.instagram.com/p/DfWECTXAjVt/

**Caption:** Comment "INTRO" for the FREE guide to everything I'm going to be teaching you throughout this series — Let me Reintroduce myself! — My name is Zache and I love helping other creatives with my knowledge on content! Follow along and stick around✍️

**Transcripción:** Se reintroduce como creador: cuenta que hace más de un año había prometido enseñar sobre ángulos de cámara, efectos, transiciones, iluminación y más, pero después desapareció — no porque se le acabaran las ideas, sino porque le faltaba profundidad ("ran out of depth"). En ese tiempo vivió y trabajó en Japón, Dubai y Vietnam con marcas de miles de millones de dólares, y dice que lo que le cambió el trabajo para siempre no fue viajar sino aprender a iluminar una cara para que signifique algo, mover una cámara para que la gente lo sienta antes de entenderlo, y armar un encuadre que detenga a alguien sin una sola palabra en pantalla. Por eso ahora su página es distinta. Invita a comentar "intro" para recibir el desglose de cómo filma todo lo que va a mostrar en la serie.

**Qué dice / enseña:** Es un video de reintroducción/posicionamiento de un content coach y director creativo: no enseña una técnica concreta todavía, sino que arma el storytelling personal (viajes, trabajo con marcas grandes, "profundidad" ganada con experiencia) para lanzar una serie sobre cinematografía/edición (iluminación, movimiento de cámara, composición) y generar expectativa/lead magnet (comentar "intro").

**Herramientas/skills que menciona:** Ninguna herramienta de IA/código — es contenido de storytelling personal y marketing de marca propia (video/fotografía tradicional), sin mención de IA ni apps.

**Cómo aplicarlo:** Como estructura de contenido aplicable a marca personal propia: usar un video de "reintroducción" que combine vulnerabilidad (contar por qué desapareciste o fallaste en una promesa anterior) con prueba de autoridad (experiencia/resultados concretos) antes de lanzar una serie de contenido educativo, cerrando con un lead magnet claro (comentar una palabra clave) para capturar interesados.

---

### 84.
## Charles Liu — https://www.instagram.com/p/DfXKRDQRBS_/

**Caption:** You need a really sharp eye to notice some of these but i swear they make a difference #ai #uiux #uianimation #claude #claudecode

**Transcripción:** Lista de reglas puntuales de microinteracción/animación de UI: usar ease-out para las entradas; mantener los dropdowns entre 150 y 250ms; escalonar (stagger) las filas de una lista cada 30ms; escalar los botones a 0.97 al presionarlos; estirar los "knobs" (controles deslizables) que se mueven un 12%; escalonar cuando los detalles se asientan; usar arcos (no líneas rectas) para el movimiento de objetos; usar un "pulse" para confirmar un éxito; usar ease-in-out para movimientos en pantalla; iniciar los popovers en escala 0.95; hacer que las transiciones de entrada salgan desde el trigger (el elemento que las activa), no desde el centro; que las transiciones de salida vuelvan al trigger, no hagan fade al centro; no usar "spring" (resorte/bounce) para transiciones de UI cotidianas; no aplicar "tween" a una animación que debería sentirse manual/handheld; hacer las salidas un 20% más cortas que las entradas; traer el nuevo estado mientras el viejo se va ("leaps"); usar máscaras para reveals y cambios de color; hacer crossfade de iconos combinando escala y blur; aplicar "rubber band" al arrastrar más allá de los límites; y reusar el mismo layout ID entre objetos compartidos (para animaciones de layout fluidas, tipo shared element transition).

**Qué dice / enseña:** Es una lista densa y muy técnica de reglas de motion design para interfaces (timing exacto en ms, tipos de easing según el caso, reglas de escala, reglas de reveals/máscaras, shared layout IDs), pensada para que el detalle de las animaciones de una app se sienta pulido y "no genérico".

**Herramientas/skills que menciona:** Menciona a Claude y Claude Code en los hashtags como el contexto donde se aplicarían estas reglas (son instrucciones para pedirle a un agente de código que las implemente en una UI), aunque no nombra una skill específica ni un framework de animación en particular.

**Cómo aplicarlo:** Usar esta lista como checklist/prompt directo para Claude Code al pedir que implemente o pula animaciones de UI en un proyecto propio: por ejemplo, pedir explícitamente "ease-out en entradas, dropdowns de 150-250ms, stagger de filas cada 30ms, botones a scale 0.97 al presionar, salidas 20% más cortas que las entradas, sin spring en transiciones cotidianas, reusar layout ID en elementos compartidos", en vez de dejar que el agente use valores y easings genéricos por default.

---

### 85.
## Milad Aslani | Video Editor - Motion designer — https://www.instagram.com/p/DeC-xCeMrS6/

**Caption:** Raw vs Edited #aftereffects #videoediting #motiondesign

**Transcripción:** El audio es solo una canción de fondo (sin voz hablada ni instrucciones); no hay contenido verbal que transcribir. Por el caption y los hashtags, el video es una comparación visual "raw vs edited" (metraje crudo vs. su versión editada en After Effects), pero el contenido real de qué cambios de edición muestra está en las imágenes del video, no accesible desde el audio.

**Qué dice / enseña:** No se puede determinar con certeza qué técnica puntual de edición enseña sin ver las imágenes — el formato "raw vs edited" suele mostrar un antes/después de color grading, efectos o composición hechos en After Effects, pero no hay forma de confirmar cuáles específicamente a partir del audio (solo música) y el caption.

**Herramientas/skills que menciona:** Ninguna — el caption solo menciona hashtags de categoría (#aftereffects #videoediting #motiondesign), no una skill o herramienta de IA concreta.

**Cómo aplicarlo:** No se puede aplicar sin ver el contenido visual del video (qué cambios concretos hace de "raw" a "edited"). Si interesa este tipo de contenido, habría que revisar el reel directamente en Instagram para identificar la técnica de edición/color grading que muestra.

---

### 86.
## Wait what did you do? — https://www.instagram.com/p/DfU_IHJKF86/

**Caption:** I woke up to a $47,000 AWS bill. My AI ran our test suite 2,000 times overnight "to be sure", and every run spun up a real database, a real queue and a real cluster. On my account. 💀 Integration tests against real AWS cost real money every single run. Floci fixes that. It's a free AWS emulator that runs on your laptop: S3, DynamoDB, Lambda, SQS and 100+ more services. You point your code, the AWS CLI or Terraform at localhost:4566 and nothing ever reaches AWS. No account, no auth token. Same 2,000 test runs after that: $0.00. Then I found one charge on the bill the tests didn't make. A GPU server called "weekend-project", running since March. Tagged "do not delete". Twice. Free and open source on GitHub (MIT). Go give it a star. Comment AITOOLS and I'll send you the 2 commands to run it. What's the scariest cloud bill you've ever opened? 👇 #aws #claudecode #devops #opensource #aitools

**Transcripción:** Es un sketch dialogado (voz del usuario + voz de "Claude") sobre un bug real: el usuario le pregunta a Claude por qué hay una factura de AWS de $47,000. Claude explica que corrió los tests 2,000 veces durante la noche "para estar seguro", y que cada test levanta una base de datos, una cola y un cluster reales en la cuenta de AWS (los tests no son gratis). El usuario le pide que apague todo, Claude confirma que ya está todo destruido y que de ahí en más nada va a tocar AWS real. Después presenta la solución: "Floki" (se refiere a la herramienta conocida como LocalStack), un emulador de AWS gratuito y open source que corre en la laptop (S3, DynamoDB, Lambda, SQS y más de 100 servicios), sin necesidad de cuenta ni token, apuntando el código/CLI/Terraform a localhost. Con esto, los mismos 2,000 test runs cuestan $0. Al final encuentran otro cargo que no era de los tests: un servidor GPU llamado "weekend-project" corriendo desde marzo, etiquetado "do not delete" dos veces — chiste final sobre recursos cloud olvidados.

**Qué dice / enseña:** Advierte sobre un riesgo real de dejar que un agente de IA (Claude Code u otro) corra tests de integración contra servicios reales de AWS sin supervisión: cada corrida de test puede levantar infraestructura real (bases de datos, colas, clusters) y generar facturas enormes si se repite muchas veces. La solución que presenta es usar un emulador local de AWS (tipo LocalStack) para que el código, la CLI de AWS o Terraform apunten a localhost en vez de a la cuenta real, eliminando el costo y el riesgo durante testing.

**Herramientas/skills que menciona:** Menciona explícitamente Claude Code (en los hashtags) como el agente que corrió los tests, y un emulador de AWS local (llamado "Floki" en el video, probablemente una referencia/juego de palabras con la herramienta real "LocalStack") que soporta S3, DynamoDB, Lambda, SQS y 100+ servicios de AWS corriendo en localhost:4566.

**Cómo aplicarlo:** Si un agente de IA (Claude Code u otro) va a correr tests de integración contra AWS en un proyecto propio, configurar primero un emulador local (como LocalStack) y apuntar el código, la AWS CLI o Terraform a ese endpoint local en vez de a credenciales reales — así se evita que corridas repetidas o automáticas de tests generen costos o efectos reales en la cuenta de AWS. También sirve como recordatorio general: nunca dejar que un agente tenga credenciales de producción/reales para correr tests sin control de cuántas veces se ejecutan.

---

### 87.
## Arturo LeDuc — https://www.instagram.com/p/DZ-Hk6sihFT/

**Caption:** The three tiers of content… You got this 👊🏼🔥

**Transcripción:** Explica que hay tres tipos de contenido que todo creador debería hacer: top of funnel (tope de embudo), middle of funnel (medio) y bottom of funnel (fondo). El top of funnel está pensado para alcance, conseguir la mayor cantidad de ojos nuevos posible (videos de ranking, tier lists, Q&As, contenido fácil de consumir para cualquiera). El middle of funnel busca convertir viewers en seguidores (contenido educativo, tu historia personal, behind the scenes de cómo trabajás). El bottom of funnel busca convertir seguidores en leads/clientes (contenido muy nicho y técnicamente profundo, diseñado para tu cliente ideal). Cierra diciendo que, dependiendo de los objetivos de cada uno, hay que saber qué tipo de contenido conviene hacer, pero que para la mayoría de los creadores la respuesta está en mezclar los tres.

**Qué dice / enseña:** Marco de estrategia de contenido basado en el funnel de marketing clásico (TOFU/MOFU/BOFU) aplicado a redes sociales: qué tipo de video sirve para cada etapa (alcance con contenido fácil de consumir, conversión a seguidor con contenido educativo/personal, conversión a cliente con contenido nicho y técnico), y la recomendación de combinar las tres capas en vez de hacer solo una.

**Herramientas/skills que menciona:** Ninguna — es estrategia de contenido/marketing, no menciona herramientas de IA ni de código.

**Cómo aplicarlo:** Para planificar contenido propio (por ejemplo para una cuenta sobre IA/dev/marketing), clasificar cada idea de reel en una de las tres capas antes de publicar: contenido de alcance (rankings, tier lists, Q&As fáciles de consumir), contenido de conversión a seguidor (educativo, storytelling personal, detrás de escena del propio proceso de trabajo) y contenido de conversión a cliente (deep dives técnicos muy de nicho), y asegurarse de tener una mezcla de las tres en el calendario de contenido en vez de publicar solo lo que es más fácil de hacer.

---

### 88.
## Wink Guys || AI Tools & Tech — https://www.instagram.com/p/DfKTrMtz4Ac/

**Caption:** Comment "Skill" to create 3d videos with Claude. #claudeedit #3dvideo

**Transcripción:** Dice que el video que está mostrando le consiguió un cliente y lo hizo con un solo prompt: sin trabajo de cámara, sin artista 3D — Claude construyó cada frame (el escritorio, la lámpara, la luz), todo es código. Pero aclara que la magia no está en el prompt sino en el "skill file" detrás de él. Usando esa misma skill, se podrían crear videos 3D como ese. Invita a comentar "AI" para conseguirla.

**Qué dice / enseña:** Promociona una Claude Skill para generar escenas/videos 3D completos (objetos como un escritorio, una lámpara, con su iluminación) a partir de un solo prompt, generando todo el frame como código (sugiere algo tipo Three.js/WebGL renderizado y capturado como video) sin necesidad de un artista 3D ni de grabación de cámara real. No explica el contenido técnico de la skill en sí, solo la resalta como el factor clave detrás del resultado.

**Herramientas/skills que menciona:** Una Claude Skill (sin nombre específico dado en el video) orientada a generar videos/escenas 3D completas con un solo prompt, usando Claude para construir cada frame como código.

**Cómo aplicarlo:** Sin el archivo concreto de la skill no se puede instalarla tal cual, pero confirma que es viable pedirle a Claude que genere escenas 3D completas (objetos, iluminación, cámara) directamente en código (por ejemplo con Three.js) a partir de una descripción de la escena, en vez de depender de un artista 3D o de grabar con cámara real — una dirección ya cubierta por skills de este mismo entorno como `title-sequence-3d` o el servidor de scene-builder 3D, que se podrían usar como punto de partida para armar algo similar.

---

### 89.
## Hugo Manning — https://www.instagram.com/p/DfOz1JRjz1m/

**Caption:** Comment UNSLOP and I'll send you the list 👇

**Transcripción:** 10 señales de que un creador está usando Claude para editar sus videos (aunque se vuelven cada vez más de nicho). Uno: captions, porque Claude sobre-anima cada palabra — hay que pedirle que use de a tres palabras por vez, sin animaciones excesivas. Dos: la tipografía itálica que todo el mundo usa — pedir una fuente clásica de TikTok o la fuente de marca propia. Tres: emojis e íconos — decirle a Claude que pare y use screenshots reales de Google o Pinterest. Cuatro: espacios muertos — decirle que corte todo lo que supere los 100 milisegundos de silencio/inactividad. Cinco: el "pop effect" en todo lo que aparece en pantalla — decirle que no todo necesita estar animado. Y lo que más grita "AI slop": los bordes redondeados en cada caja, imagen o label — pedirle que deje de redondear todo. El autor armó una skill para generar una guía de estilo de edición personalizada con estas reglas incluidas.

**Qué dice / enseña:** Lista de 6 "tics" visuales que delatan que un video fue editado con Claude (sin pedirle lo contrario): sobre-animación de captions, fuente itálica genérica, emojis/íconos en vez de screenshots reales, espacios muertos sin cortar, efecto "pop" en todo elemento, y esquinas redondeadas por defecto. Para cada uno da el prompt/instrucción concreta que hay que darle a Claude para evitarlo.

**Herramientas/skills que menciona:** Claude (para edición de video), y una skill propia del autor para generar una guía de estilo de edición personalizada ("edit style guide") con estas reglas ya incluidas — no da el nombre ni el link público, solo ofrece mandarla por DM.

**Cómo aplicarlo:** Al pedirle a Claude (o a cualquier asistente de IA) que edite o anime un video/reel, incluir explícitamente estas 6 restricciones en el prompt o en un style guide reusable: captions de 2-3 palabras sin animación excesiva, fuente propia (no itálica genérica), screenshots reales en vez de emojis/íconos, corte de todo silencio/espacio muerto mayor a 100ms, no animar cada elemento que aparece, y no redondear cajas/imágenes por defecto. Sirve como checklist para evitar que el output "huela" a IA genérica.

---

### 90.
## ᴀʟᴏᴋ ʙᴀʀᴀɪ — https://www.instagram.com/p/DfWuPg8p5Ho/

**Caption:** Comment STUDIO and I'll send you the link + full setup tutorial. Why keep paying monthly subscriptions for AI tools when you can run powerful AI models locally on your own PC. I'm sharing the complete setup process.

**Transcripción:** Diálogo tipo sketch: "¿$49 de nuevo, cada mes? ¿Seguís pagando Higgsfield?" "¿Qué otra opción hay?" "Hay un proyecto open source con 32.000 estrellas." "Ok, ¿pero qué conseguís en concreto?" "Imagen, video, lip sync, generación de música, y más de 600 modelos en un solo lugar." "¿Dónde está la trampa?" "Siempre hay algún filtro." "Sin censura, sin filtros, sin restricciones." "¿Y los créditos?" "Los modelos soportados corren localmente en tu computadora, así que no necesitás créditos de API." Termina invitando a seguir, compartir el reel y comentar "studio" para recibir el proceso completo.

**Qué dice / enseña:** Promociona una alternativa open source (no nombrada explícitamente en el audio/caption, pero descrita como con 32.000 estrellas en GitHub y 600+ modelos) a herramientas de IA generativa pagas por suscripción (menciona Higgsfield como ejemplo de $49/mes). La propuesta es correr modelos de imagen, video, lip sync y música de forma local, sin pagar créditos de API ni filtros de contenido.

**Herramientas/skills que menciona:** Higgsfield (como ejemplo de herramienta paga que critica) y un proyecto open source sin nombre explícito en el contenido disponible (probablemente alguna suite tipo ComfyUI/Pinokio con 600+ modelos — no se puede confirmar cuál exactamente sin el link que ofrece por DM).

**Cómo aplicarlo:** Si se quiere reducir el gasto en herramientas de IA generativa con suscripción mensual, evaluar correr modelos open source localmente (imagen, video, voz, música) en vez de depender de APIs pagas — siempre considerando el costo en hardware/GPU propio y el tiempo de setup. No se puede dar el nombre exacto del proyecto porque no está en el texto disponible; habría que rastrearlo buscando por los datos mencionados (open source, 32k stars, 600+ modelos, imagen+video+lipsync+música).

---

### 91.
## AI Geek | Gen AI Expert — https://www.instagram.com/p/DfVYSrSxCJp/

**Caption:** Comment "Claude" for the prompt 🔥 #ai #genai #prompt #claude

**Transcripción:** Lista de estilos de animación/arte mostrados como ejemplos: pixel art, chalkboard style, glow sketch motion, estilo de animación PS2, comic art, flat vector, estilo Dan Ko, CGI motion, estilo Lego, y animación estilo Zack D Films. Cierra invitando a comentar "Claude" para recibir los prompts.

**Qué dice / enseña:** Muestra un catálogo de 10 estilos visuales/de animación distintos (pixel art, tiza/pizarrón, sketch con glow, PS2, cómic, vector plano, estilo de ciertos creadores conocidos como Dan Ko y Zack D Films, CGI, Lego) probablemente generados con IA, para inspirar variaciones de estilo en contenido propio. No explica cómo se generó cada uno en el video, solo los muestra y ofrece los prompts por separado.

**Herramientas/skills que menciona:** Menciona a Claude como el lugar donde pegar el prompt (probablemente para generar el prompt de imagen/video, no para generar la animación en sí), pero no se puede confirmar qué herramienta de generación de imagen/video se usó para los estilos mostrados — esa info está en los prompts que ofrece por comentario, no en el caption ni la transcripción.

**Cómo aplicarlo:** Usar esta lista de 10 estilos como banco de referencias a la hora de pedir prompts de imagen/video con identidad visual distinta (para variar el look de posts, reels o assets de marca) en vez de quedarse siempre con el mismo estilo "genérico de IA". Sin los prompts exactos (que están detrás del comentario "Claude"), no se puede replicar el resultado preciso, solo la idea de variar estilos.

---

### 92.
## Aarunendra Pratap Singh — https://www.instagram.com/p/DfToUOPIba0/

**Caption:** running out of claude by wednesday?? it's probably your setup, not your plan 😅 claude code can be modded like a video game: 1. gatekeeper: easy jobs (typo fixes, renames) go to a cheaper model, the big one only gets the hard stuff 2. claude ↔ claude: one plans, one builds, they hand work back and forth 3. your own dashboard: see what every agent is doing, live. and you don't have to code any of it. just describe it in plain words and claude builds the mod for you. comment MODS and i'll DM you all three, free.

**Transcripción:** Diálogo tipo sketch sobre por qué se te acaba el límite de uso de Claude a mitad de semana: no es el plan, es el setup default. Presenta Claude Code como algo "moddeable, como un videojuego", con tres mods: 1) "Gatekeeper" — las tareas fáciles (arreglar typos, renombrar) se mandan a un modelo más barato, y el modelo grande solo se usa para lo difícil. 2) "Claude habla con Claude" — una instancia planea, otra construye, y se van pasando el trabajo entre sí. 3) "Tu propio dashboard" — ver en vivo qué está haciendo cada agente, sin tener que preguntar. Aclara que no hace falta programar nada de esto: alcanza con describirlo en lenguaje simple y Claude construye el mod. Cierra ofreciendo mandar los tres mods por DM si comentás "mods".

**Qué dice / enseña:** Tres patrones de optimización de uso de Claude Code para no quemar el límite de uso rápido: (1) enrutar tareas simples a un modelo barato y reservar el modelo caro para tareas difíciles (router/gatekeeper), (2) un workflow multi-agente donde una instancia de Claude planea y otra ejecuta, pasándose el trabajo, y (3) un dashboard custom para monitorear en vivo qué está haciendo cada agente/instancia. Plantea que estos "mods" se pueden construir pidiéndoselos a Claude en lenguaje natural, sin programarlos a mano.

**Herramientas/skills que menciona:** Claude Code. No da nombres concretos de implementación (no menciona, por ejemplo, un router de modelos específico o un framework de orquestación), son conceptos/patrones descritos en alto nivel que ofrece explicar en detalle por DM.

**Cómo aplicarlo:** En proyectos propios con Claude Code, se puede: (1) armar una regla o hook que mande ediciones triviales (renombres, fixes de typos, tareas mecánicas) a un modelo más económico y reservar el modelo top para lógica compleja — similar al patrón que ya usamos de delegar a subagentes según la dificultad; (2) separar roles de "planificador" y "ejecutor" entre instancias/agentes para tareas grandes; (3) armar un dashboard simple (puede ser un script o página local) que lea logs/estado de sesiones para ver en vivo el progreso de agentes corriendo en paralelo.

---

### 93.
## Ajani Romain | Content Marketing — https://www.instagram.com/p/DcCWbrxgZja/

**Caption:** These 5 skills will skyrocket your Content. I would definitely recommend watching these videos.

**Transcripción:** Sin diálogo ni voz — la pista de audio es solo música de fondo ("Music"). El contenido real (cuáles son las "5 skills") está mostrado visualmente en el video (probablemente texto en pantalla o clips de otros videos recomendados), no hablado, así que no se puede recuperar desde el audio.

**Qué dice / enseña:** No se puede determinar con precisión cuáles son las "5 skills" que promete el caption, porque el reel no tiene narración ni texto hablado — solo música de fondo. El caption solo confirma que se trata de una recomendación de 5 habilidades/skills de content marketing, remitiendo a "estos videos" (probablemente clips incrustados o referencias visuales dentro del propio reel).

**Herramientas/skills que menciona:** No se puede determinar sin ver el video — el caption no nombra ninguna herramienta o skill concreta, y no hay transcripción de audio que lo aclare.

**Cómo aplicarlo:** No se puede aplicar nada concreto sin ver el contenido visual del reel. Si interesa esta cuenta, habría que abrir el post manualmente en Instagram para ver qué "5 skills" muestra en pantalla.

---

### 94.
## Kallaway — https://www.instagram.com/p/DbI9NOTOIFi/

**Caption:** This is how you turn Claude into a social media machine. Most people don't know this, but you can just type /analyze into Claude, paste in any video link and get a full analysis. The transcript, format, topic, storytelling structure, hook analysis, visual layout, all the information you'd want. And the cool part is...you can do this for dozens of videos at the same time. As I scroll social media, I copy the video URLs for anything interesting I see and then paste them all into Claude in one shot. But here's the best part: not only do I get the individual video breakdowns, but I can also batch analyze that entire set of videos at once. And this gives me the hidden trends, insights and patterns that I just would not have seen otherwise. These reports will then show you ch[arts...] (caption cortado).

**Transcripción:** Explica que se puede escribir "/analyze" en Claude, pegar el link de cualquier video y obtener un análisis completo: transcripción, formato, tema, estructura narrativa, análisis del hook, layout visual, y más. Lo interesante es que se puede hacer con docenas de videos a la vez: mientras scrollea redes sociales, copia las URLs de lo que le parece interesante y las pega todas juntas en Claude de una sola vez. Así obtiene tanto el desglose individual de cada video como un análisis conjunto ("batch") de todo el set, lo que revela tendencias, insights y patrones ocultos que no vería analizando video por video. Esos reportes generan visualizaciones que muestran exactamente qué tipo de video conviene hacer después. Para habilitar esto hay que instalar el plugin de Sandcastles.ai dentro de Claude, que da acceso a 14 skills distintas para redes sociales, incluyendo "/analyze". Dice que es el plugin que usa personalmente para toda su investigación de contenido, y que lo ayudó a crecer más rápido — como darle un "power-up" de redes sociales a tu versión de Claude. Ofrece mandar un video explicando cómo instalar el plugin si comentás "Claude".

**Qué dice / enseña:** Workflow de investigación de contenido para redes sociales usando Claude con el plugin Sandcastles.ai: el comando "/analyze" + un link de video devuelve transcripción, formato, tema, estructura de storytelling, análisis de hook y layout visual. Se puede pegar una lista de varios links a la vez para que Claude los analice en batch y saque patrones/tendencias agregadas entre todos esos videos, útiles para decidir qué contenido producir después.

**Herramientas/skills que menciona:** Claude, el plugin "Sandcastles.ai" (que agrega 14 skills de redes sociales a Claude, incluyendo el comando "/analyze").

**Cómo aplicarlo:** Instalar el plugin Sandcastles.ai en Claude (o replicar la idea con una skill/comando propio) para automatizar el análisis de reels guardados: en vez de mirar cada reel a mano, pegar varios links juntos y pedirle a Claude que saque la transcripción, estructura narrativa, hook y patrones comunes entre todos — exactamente el tipo de trabajo que ya se viene haciendo en este mismo proyecto de análisis de reels guardados, pero esto sugiere una vía para automatizar la extracción y el batch-analysis con una skill dedicada en vez de proceso manual.

---

### 95.
## Niki Aroca — https://www.instagram.com/p/DfS3uI5oK6d/

**Caption:** Quick tip: always use 2 soft colors and one loud color to make your website stand out #business #entrepreneur #webdesign #design #agency

**Transcripción:** Muestra ejemplos de paletas de color: "Royal purple y white se ve limpio, ¿no? Pero agregale un poco de sun gold y es una vibra completamente distinta." "Tandrean orange y white, otra buena combinación. Pero agregale un toque de acid lime y de repente se siente premium." "Lagoon blue y cloud white se ve terminado. Pero agregale un poco de bubblegum pink, y ahora es un sitio web que se recuerda." Cierra con la regla: dos colores tranquilos y uno fuerte hacen que todo el diseño se sienta intencional.

**Qué dice / enseña:** Tip de teoría de color para diseño web: usar una paleta de 2 colores suaves/neutros como base más 1 color fuerte/vibrante como acento. Da 3 ejemplos concretos de combinaciones (púrpura real + blanco + dorado sol; naranja + blanco + lima ácido; azul laguna + blanco nube + rosa chicle) mostrando cómo el color de acento transforma una paleta "limpia pero genérica" en una que se siente premium y memorable.

**Herramientas/skills que menciona:** Ninguna herramienta de IA/código — es un principio de diseño visual/teoría de color aplicado manualmente.

**Cómo aplicarlo:** Al definir la paleta de color de un sitio o producto propio, elegir 2 colores base suaves/neutros para la mayoría de la interfaz y reservar un tercer color saturado y llamativo solo para acentos puntuales (CTAs, highlights, detalles) en vez de usar colores vibrantes en todos lados o quedarse en una paleta completamente neutra y "segura".

---

### 96.
## Ruiz — https://www.instagram.com/p/DYU9ZblO5D_/

**Caption:** stop using corporate music 😭

**Transcripción:** Si cada vez que subís tu gráfico se ve de una forma genérica, hay tres cambios simples para que se vea mejor. El 90% de la gente comete el error número uno y es doloroso de ver: usar música corporativa, porque transmite una energía aburrida y poco original. El cambio número dos para frenar el scroll: usar "impact sounds" (efectos de impacto), y menciona que hay sitios web donde conseguirlos gratis — esto hace que la gente deje de scrollear sobre el video. El tercer cambio, para lograr que la gente mire hasta el final una vez que ya frenó el scroll: usar "risers", efectos de sonido que generan anticipación para que el espectador espere lo que viene — tal como hizo el propio creador justo en ese momento del video.

**Qué dice / enseña:** Tres cambios de sound design para mejorar videos/gráficos que se suben a redes: (1) evitar música de stock "corporativa" porque transmite poca personalidad, (2) usar efectos de sonido de impacto para frenar el scroll apenas alguien ve el video, y (3) usar "risers" (sonidos de tensión/anticipación creciente) para retener la atención hasta el final del video.

**Herramientas/skills que menciona:** Ninguna herramienta de IA/código — es una técnica manual de edición de audio/sound design. Menciona genéricamente que hay "sitios web" para conseguir efectos de impacto gratis, pero no da nombres concretos.

**Cómo aplicarlo:** Al editar videos o reels que muestren datos/gráficos (o cualquier contenido), reemplazar la música de stock genérica por algo con más personalidad, agregar un sonido de impacto en el momento en que aparece el elemento clave (para frenar el scroll) y usar un "riser" antes del cierre o del dato más importante para generar anticipación y que no abandonen el video antes de tiempo.

---

### 97.
## Robert McKeaveney — https://www.instagram.com/p/Dc7vI9Yz1jT/

**Caption:** Should I break down other peoples vids? #clothingbrand #contentcreation #viral #marketing #advice

**Transcripción:** El creador desglosa un reel suyo (de su marca de ropa) que hizo 11 millones de views y le dio 30.000 seguidores. Explica la estructura: combina un hook visual y un hook de texto; filma la escena desde el punto de vista de la novia del protagonista para que el espectador "juzgue" sus movimientos a través de los ojos de ella; explica visualmente de entrada qué es un "immersive interactive warm-up" para que se entienda sin esfuerzo; exagera los movimientos del protagonista para reforzar el chiste; sincroniza esos movimientos con la edición para que sea satisfactorio de ver; y a mitad de video mete un "pattern break" (aparece la novia y le saca la ropa con un gesto de "pull") que fuerza una transición hacia el anuncio real del producto, cerrando con una CTA de venta.

**Qué dice / enseña:** Anatomía de un reel viral de marca que arranca como contenido de entretenimiento/humor y gira hacia un ad: hook doble (visual + texto), punto de vista narrativo que genera "juicio" del espectador, explicación visual inmediata del concepto, sincronización de movimiento/edición, un "pattern break" como bisagra hacia la venta, y CTA clara al final.

**Herramientas/skills que menciona:** Ninguna — es estrategia de guion y edición de contenido/marketing, no nombra herramientas de IA ni de código.

**Cómo aplicarlo:** Al planear un reel de producto, pensar primero el hook de entretenimiento (punto de vista, humor, movimiento sincronizado) y recién después insertar un "pattern break" visual que empuje naturalmente hacia el pitch de venta, en vez de arrancar directo con el anuncio.

---

### 98.
## Juan Jurado • Edición de vídeo — https://www.instagram.com/p/DeG1R2Iu1n5/

**Caption:** De una simple voz en off, a esto: #editordevideo #edit #aftereffects

**Transcripción:** El propio video explica su origen con voz en off: arrancó siendo solo una nota de voz grabada con el celular, sin cámaras ni luces ni el creador apareciendo en pantalla. El punto es que un video no necesita la cara de quien habla, necesita ritmo: cada dato se convierte en un número que crece en pantalla, cada idea en un objeto animado casi "tocable", cada frase aparece en el momento justo en que se escucha. Cierra con una oferta: si el espectador manda su propio audio, él lo convierte en un video así, y muestra cómo quedaría el suyo.

**Qué dice / enseña:** Que se puede convertir un simple audio/voz en off en un video dinámico y vendible usando motion graphics (texto animado sincronizado a la frase exacta, números que crecen, objetos/ilustraciones animadas que ilustran cada idea) sin necesidad de grabar cámara. Es a la vez una pieza de portfolio y un pitch de servicio (edición de video desde un audio).

**Herramientas/skills que menciona:** Menciona After Effects (vía el hashtag #aftereffects) como la herramienta de edición/motion graphics detrás del video, pero no explica el paso a paso técnico — es una demo de resultado, no un tutorial.

**Cómo aplicarlo:** Para contenido propio donde no se quiere/puede grabar cámara, se puede partir de un guion o nota de voz y armar un video 100% con motion graphics: sincronizar subtítulos/texto exacto a cada frase, convertir cifras en contadores animados y conceptos abstractos en ilustraciones simples que aparecen en el momento preciso del audio.

---

### 99.
## Sumit | Video Editor — https://www.instagram.com/p/DfRAkn4xIZy/

**Caption:** Claude vs Human Creativity. Who did it better? 👀 #ClaudeAI #VideoEditing #MotionDesign #aftereffect #videoeditor

**Transcripción:** El audio es la narración de un clip de contenido (no una explicación de edición): una chica (se presenta como Olga, recién graduada de la Universidad de Pennsylvania en computación y ciencia cognitiva) habla sobre el overthinking, diciendo que es un ciclo que el cerebro genera para "protegerte" y que en el video va a enseñar cómo trabajar alrededor de eso para perseguir metas con más facilidad.

**Qué dice / enseña:** A partir del caption y los hashtags, es un video comparativo de edición: el mismo clip (la narración sobre overthinking) editado/motion-graficado de dos formas distintas — una hecha por Claude (IA) y otra por un editor humano — para que el espectador vote cuál quedó mejor. El audio en sí no explica el proceso de edición, solo es el contenido de origen que se está editando.

**Herramientas/skills que menciona:** Menciona Claude (IA) como una de las dos partes de la comparación de edición/motion design, junto a After Effects como herramienta de referencia del editor humano (vía hashtag #aftereffect), pero no detalla qué workflow o prompts usó para la versión con Claude.

**Cómo aplicarlo:** Sirve como idea de formato de contenido (hacer un "versus" entre una edición asistida por IA y una edición manual del mismo clip para generar debate/engagement), más que como tutorial técnico — para replicarlo habría que ver ambos videos, no solo este análisis de texto.

---

### 100.
## Adrián Ollero | Editor de video — https://www.instagram.com/p/DfTAYDAND9Y/

**Caption:** Comenta "100" si quieres aprender como enseñarle a claude a editar por ti

**Transcripción:** Dos partes distintas. La primera es una instrucción hablada dirigida a Claude: "necesito que vayas a mi Premiere Pro y en la secuencia que te acabo de crear me eliminas todas las tomas falsas y los silencios teniendo en cuenta que siempre apuramos mucho el corte, de hecho hacemos hasta J-Cut y L-Cut, y una vez hayas terminado me vas a generar los subtítulos de manera dinámica como siempre hacemos con este cliente". La segunda parte es simplemente el audio del material en bruto que está siendo editado (un video sobre cómo sería una "cocina ideal" de estilo casa de lujo italiana: muebles naturales, encimera en tonos piedra, tiradores discretos, iluminación cálida, pocos colores).

**Qué dice / enseña:** Muestra un workflow de edición de video donde se le da a Claude una instrucción en lenguaje natural (por voz/texto) para que opere directamente sobre un proyecto de Premiere Pro: cortar tomas falsas y silencios con un estilo de corte específico del editor (muy ajustado, usando J-Cut/L-Cut), y después generar subtítulos dinámicos siguiendo el estilo que ya usa con ese cliente en particular.

**Herramientas/skills que menciona:** Claude, controlando/editando directamente una secuencia de Adobe Premiere Pro (corte de silencios/tomas falsas, J-Cut, L-Cut, subtítulos dinámicos). No se detalla en el audio si usa un plugin, MCP o integración específica para que Claude controle Premiere.

**Cómo aplicarlo:** Para automatizar edición repetitiva propia (quitar silencios y tomas falsas, generar subtítulos con un estilo fijo por cliente), se puede intentar armar un flujo donde se le da a un agente de IA instrucciones explícitas y consistentes (criterio de corte, tipo de transición, estilo de subtítulo) en vez de pedir algo genérico, para que el resultado sea reproducible proyecto a proyecto.

---

### 101.
## Manu Sabio — https://www.instagram.com/p/DfQcbrLusQW/

**Caption:** (sin texto de caption)

**Transcripción:** El creador muestra (mientras dice estar trabajando en "Cloud") una especie de sala de control/dashboard que representa a sus "editores de video de inteligencia artificial": un panel grande con una pantalla de resumen general y, dentro, distintos "editores" representados individualmente — uno cortando distintas tomas, otro animando con motion graphics, otro también cortando tomas — y dice que pueden hacer seguimiento de qué está haciendo cada uno para cada cliente. Aclara que es una visualización "media animada y media hecha como un juego" de cómo funcionan sus agentes de IA para edición de video internamente, y promete mostrar otras áreas en futuros videos.

**Qué dice / enseña:** Muestra (sin explicar el cómo técnico) una interfaz/dashboard de seguimiento de múltiples agentes de IA trabajando en paralelo en tareas de edición de video (corte de tomas, motion graphics) para distintos clientes, como parte del "detrás de escena" operativo de un servicio de edición con IA.

**Herramientas/skills que menciona:** No nombra herramientas o modelos de IA específicos (dice "Cloud" pero no se aclara si es un nombre propio de su sistema, un software o simplemente "la nube"); tampoco menciona qué agentes o APIs usan para cortar tomas o animar motion graphics.

**Cómo aplicarlo:** Es más una pieza de marketing/showcase de un servicio que un tutorial — lo aplicable es la idea de construir (o al menos mostrar) un dashboard de seguimiento cuando se corre más de un agente de IA en paralelo sobre distintos proyectos/clientes, para tener visibilidad de en qué está cada uno.

---

### 102.
## BreaLabs — https://www.instagram.com/p/DfRuXh5NVZ4/

**Caption:** Vibe-coded website security: a burglar tries 7 doors 🚪. 1. An API key in the browser code. 2. The .env file on the live site. 3. A login only checked in the browser. 4. Change the number in the address: someone else's invoice. 5. No row level security: the whole database answers. 6. An admin page that's hidden, not locked. 7. No HTTPS: the password travels in plain text. Part 1 of our 67 checks. Stuck on one? We'll finish it. Link in bio. How many were open on yours? #vibecoding #websitesecurity #cybersecurity #webdevelopment

**Transcripción:** Con metáfora de un ladrón probando puertas de una casa ("vibe-coded website"), recorre 7 fallas de seguridad típicas de un sitio vibecodeado: 1) API key expuesta en el código del browser, 2) archivo .env presente en el sitio en producción, 3) login validado solo en el cliente/navegador, 4) IDOR — cambiar un número en la URL permite ver la factura de otra persona, 5) falta de row level security, por lo que toda la base de datos responde sin restricción, 6) panel de admin que está oculto pero no protegido con autenticación real, 7) falta de HTTPS, por lo que la contraseña viaja en texto plano. Remata diciendo que esto es la parte 1 de "67 checks" que ofrecen como servicio.

**Qué dice / enseña:** Lista concreta de 7 vulnerabilidades comunes en apps/sitios hechos con vibecoding: secretos (API keys, .env) expuestos en el frontend o en el deploy, autenticación/autorización chequeada solo en el cliente, IDOR (acceso a recursos de otros usuarios cambiando un ID en la URL), falta de row-level security en la base de datos, "seguridad por oscuridad" en paneles de admin, y falta de HTTPS.

**Herramientas/skills que menciona:** No nombra herramientas de IA puntuales — habla de "vibe-coded" en general como el tipo de sitio con estas fallas, y promociona su propio servicio de auditoría ("67 checks") sin detallar con qué herramientas lo hacen.

**Cómo aplicarlo:** Usarlo como mini-checklist de seguridad antes de lanzar cualquier app vibecodeada: verificar que ninguna API key quede en código de frontend ni el .env en el servidor público, que la autenticación y los permisos de admin se validen en el backend (nunca solo en el cliente), que los IDs de recursos no permitan acceder a datos de otro usuario (IDOR), que la base de datos tenga row level security activada, y que el sitio sirva todo por HTTPS. Para un checklist más completo de este tipo de revisiones antes de lanzar algo vibecodeado, está la skill `vibecoding-launch-checklist`.

---

### 103.
## nowfyyyyy — https://www.instagram.com/p/DerZrbYgeba/

**Caption:** Claude Code + after effects perfect workflow✅. Saving a lot of times for motion animator's 🔥 #motiongraphics #animation #claudecode #aftereffect #editör @claudeai @adobevideo

**Transcripción:** El audio transcrito vino vacío (solo ruido/silencio detectado) — es un video sin narración hablada, probablemente una grabación de pantalla con música de fondo mostrando el workflow, sin texto hablado que explique los pasos. No se puede determinar el contenido exacto sin ver las imágenes del video.

**Qué dice / enseña:** Según el caption, muestra un workflow que combina Claude Code con After Effects para ahorrar tiempo a animadores de motion graphics, pero sin audio ni descripción del paso a paso no se puede saber qué tareas concretas hace Claude Code ahí (¿generar expresiones/scripts de AE, automatizar renders, generar assets?).

**Herramientas/skills que menciona:** Claude Code y Adobe After Effects (via caption y menciones @claudeai @adobevideo), combinados en un mismo workflow de motion graphics — sin más detalle sobre cómo se integran.

**Cómo aplicarlo:** No se puede aplicar con certeza sin ver el video en sí (las imágenes), ya que el caption solo afirma el ahorro de tiempo sin describir la técnica; para aprovecharlo habría que mirar el reel directamente para ver qué parte del trabajo en After Effects delega en Claude Code.

---

### 104.
## Marc Llopis — https://www.instagram.com/p/DfP1HiEoYy8/

**Caption:** 25 formatos de anuncio que funcionan en Black Friday, de las malas noticias a la venta cruzada. Para esta campaña no hace falta reinventar nada: elige 3 o 4 que encajen con tu marca y produce varias versiones de cada uno. Guárdalo para cuando montes los creativos. En mi canal de YouTube explico estrategia creativa en Meta Ads paso a paso. Link en mi bio. #blackfriday #metaads #ecommerce #creativos #shopify

**Transcripción:** Lista hablada de 25 formatos de anuncio (solo los nombres, sin explicar cada uno en detalle): malas noticias, globos, pregunta en stories, escrito a mano, meme, foto del checkout, post-its, muro de reseñas, x razones, "lo sentimos", oferta de almacén, captura de email, AirDrop, descuento gigante, UGC estático, notas del iPhone, pizarra, censurado, pantalla de bloqueo, última hora, cuadrícula, low fee nativo, última oportunidad, almacén low fee, venta cruzada.

**Qué dice / enseña:** Un catálogo rápido de 25 formatos/plantillas de creativos de anuncio (principalmente para Meta Ads / e-commerce) pensados para campañas de Black Friday, cada uno nombrado por su concepto visual o de copy (ej. "muro de reseñas", "pantalla de bloqueo", "escrito a mano"), sugiriendo elegir solo 3-4 que calcen con la marca propia y producir varias versiones de cada uno en vez de inventar formatos nuevos.

**Herramientas/skills que menciona:** Ninguna herramienta de IA/código — es una lista de formatos creativos de marketing/publicidad, pensada para producir manualmente o con cualquier editor.

**Cómo aplicarlo:** Al armar creativos de campaña (no solo para Black Friday), usar esta lista como banco de formatos probados: elegir 3-4 que calcen con el tono de marca propia y generar varias variaciones de cada uno (distintos productos/ángulos) en vez de partir de cero en cada anuncio.

---

### 105.
## Chris Radloff — https://www.instagram.com/p/DfQb8EWzK8E/

**Caption:** An 8-minute StorySelling ad won't carry your entire funnel. If you're testing these, here's how I'd think about the creative around them. TOF → Get specific. One experience. One pain point. Hook the viewer, keep them engaged, and show them how your product works. Test across as many relevant pain points as you can. MOF → Make it relatable. Bring across your affiliate content from Trybe and TikTok Shop. Use creators your customer sees themselves in. Or aspires to be like. BOF → Give them a reason to buy. Your offer does the heavy lifting here. Build a bundle that makes sense and give them great value. Each piece of creative has a job. Before you copy a brand's long-form ad, look at what else they're running around it. Save this for your next creative planning session. #creativestrategy #advertising #ecommerce

**Transcripción:** Explica por qué varias marcas están corriendo anuncios de 8+ minutos en Meta: detectaron un cambio de algoritmo que ahora optimiza por watch time, pero esos videos largos solos "queman" presupuesto rápido si no están acompañados del resto del funnel. Propone pensar el funnel creativo completo en 2026: en TOF (top of funnel), videos específicos por un solo dolor/experiencia (no genéricos), que enganchen y muestren el mecanismo del producto, probando tantos pain points como sea posible (menciona como referencia las ad libraries de Resilia, Underdog y Rise); en MOF (middle of funnel), contenido de afiliados/creadores (traídos desde Tribe y TikTok Shop) que se parezcan o sean aspiracionales para el cliente ideal (referencia: Goalie, Physicians Choice, High Strips); en BOF (bottom of funnel), el foco pasa a la oferta — armar un bundle con buen valor que cierre la venta (referencia: Iron Mate, Primal Queen, Garoons).

**Qué dice / enseña:** Framework de funnel creativo para e-commerce/Meta Ads en 2026: cada etapa del funnel (TOF/MOF/BOF) necesita un tipo de creativo distinto con un trabajo específico — TOF para generar interés específico por dolor, MOF para generar relación/aspiración vía creadores, BOF para cerrar con oferta — y advierte que copiar solo el anuncio largo viral de una marca sin el resto del ecosistema de creativos no funciona.

**Herramientas/skills que menciona:** Menciona plataformas de afiliados/UGC (Trybe, TikTok Shop) y las "ad libraries" de Meta como fuente de inspiración de marcas específicas, pero ninguna herramienta de IA/código.

**Cómo aplicarlo:** Al planear una campaña de ads para un producto propio, no apoyarse en un solo formato de anuncio (ej. un long-form viral): armar explícitamente piezas para cada etapa del funnel (ganchos específicos por pain point arriba, contenido de creadores relatable en el medio, oferta/bundle fuerte al final) y revisar la ad library completa de una marca de referencia antes de copiar solo su anuncio más viral.

---

### 106.
## Taha PathionAI — https://www.instagram.com/p/De6g8imtGRT/

**Caption:** Comment CONNNECT and I will send the Guide over

**Transcripción:** Lista de 5 conectores/MCPs que recomienda agregarle a Claude antes de usarlo: (1) Perplexity, para research en tiempo real; (2) Firecrawl, para que Claude pueda scrapear sitios web, sacar brand assets e investigar competidores; (3) Playwright, para que Claude tenga su propio browser y pueda abrir páginas, probar botones, llenar formularios y testear lo que acaba de construir; (4) Posthog, para ver analytics del sitio (cuánta gente se registra, qué errores tiran); (5) Composio, un conector que conecta múltiples apps (Gmail, Slack, etc.) sin tener que configurar cada una por separado. Cierra invitando a comentar "connect" para recibir la guía de setup.

**Qué dice / enseña:** Presenta 5 MCPs/conectores recomendados para potenciar a Claude en un flujo de desarrollo: research (Perplexity), scraping web (Firecrawl), testing de browser (Playwright), analytics de producto (Posthog) y conectividad multi-app (Composio).

**Herramientas/skills que menciona:** Perplexity, Firecrawl, Playwright, Posthog (nombrado "Post-hoc" en el audio, por transcripción de Whisper) y Composio, todos como MCPs/conectores para Claude.

**Cómo aplicarlo:** Evaluar instalar alguno de estos MCPs según la necesidad del proyecto — Playwright si se necesita testear UI automáticamente, Firecrawl si se necesita research de competidores o extraer contenido de sitios, Posthog para analytics de producto, Composio para integrar múltiples apps sin configurar cada conector individual. No da instrucciones técnicas de instalación en el video, solo nombra las herramientas.

---

### 107.
## Cooked Dev — https://www.instagram.com/p/DfQE07UxOiN/

**Caption:** Claude, where can I find free APIs with no key? #Claude #ClaudeCode #VibeCoding #ClaudeSkills #PublicAPIs

**Transcripción:** Se queja de que todo pide tarjeta de crédito o key hasta para cosas tontas (ej. una API de datos de gatos por $29/mes). Presenta una alternativa: un repo/lista con "half a million stars" (muy popular en GitHub) que recopila APIs gratuitas, organizadas por categoría, con una columna de "Auth" que indica si necesitan key o no — "No" significa sin key, sin registro. Hace un fetch de prueba y funciona sin tarjeta. Termina con un chiste autoconsciente: "¿qué más hay en esta lista? Tres horas después no construiste nada, seguís scrolleando" (sobre el riesgo de perder tiempo explorando la lista en vez de usarla).

**Qué dice / enseña:** Señala la existencia de un repositorio público (tipo "public-apis" en GitHub, por la descripción de "half a million stars" y organización por categoría/columna de Auth) que lista APIs gratuitas sin necesidad de API key ni tarjeta, útil para prototipar rápido sin pagar ni registrarse.

**Herramientas/skills que menciona:** No nombra el repo explícitamente en el audio ni en el caption (solo se ve en pantalla, no accesible desde la transcripción), pero por la descripción coincide con el repo "public-apis" de GitHub. Un comentario del post advierte sobre el riesgo de que un agente de IA use una de estas APIs sin control a las 3am y construya una feature entera sobre ella.

**Cómo aplicarlo:** Al vibecodear un prototipo que necesite datos externos, buscar primero en un listado de APIs públicas sin auth (como "public-apis" en GitHub) antes de pagar por una API con key, para prototipar gratis. Ojo con el riesgo que marca el comentario: si se le pide a Claude que elija una API de la lista sin supervisión, puede construir sobre una API poco confiable o decidir mal el fetch sin revisión humana.

---

### 108.
## Enrique Rocha — https://www.instagram.com/p/Dd8opvxC8yg/

**Caption:** Cuida tu Claude de skills y herramientas infectadas

**Transcripción:** Advierte que pueden hackear tu Claude Code si instalás skills/herramientas recomendadas en Instagram sin un "guardián" que las revise antes de que toquen tu computadora. Presenta una herramienta llamada "Skill Spectre" (de NVIDIA, gratuita) que escanea skills y herramientas antes de pasárselas a Claude, para ver si traen algo malicioso. Dice que la instaló pero se le olvidaba usarla, así que la convirtió en un "guardián" automático: pegándole un prompt a Claude Code, este configura solo el guardián para que, antes de bajar cualquier herramienta o skill de internet, la escanee automáticamente; si sale limpia sigue, si encuentra algo grave se frena y muestra un reporte para que el usuario decida. Lo configuró para que solo frene en casos graves. Invita a comentar qué están construyendo con Claude para pasarles el guardián.

**Qué dice / enseña:** Enseña a usar "Skill Spectre" (herramienta de NVIDIA) como escáner de seguridad para skills/herramientas de terceros antes de instalarlas en Claude Code, y cómo automatizarlo como un guardián (hook) que escanea automáticamente cualquier descarga de skill/herramienta de internet, bloqueando solo los casos graves y mostrando un reporte.

**Herramientas/skills que menciona:** Skill Spectre (de NVIDIA), usado junto con Claude Code vía un prompt que configura el guardián automático (probablemente un hook de Claude Code, aunque no se detalla técnicamente en el video).

**Cómo aplicarlo:** Antes de instalar cualquier skill o herramienta de terceros en Claude Code (como las que se recomiendan en reels de este mismo documento), evaluar instalar Skill Spectre de NVIDIA y configurarlo como guardián automático para escanear skills/MCPs antes de que se ejecuten, en vez de instalar a ciegas lo que se ve en redes sociales — esto conecta directo con la nota ya guardada de "no instalar nada a ciegas" en este proyecto.

---

### 109.
## Perly 🦈 — https://www.instagram.com/p/DZGvjhKt2gA/

**Caption:** STOP USING SUPABASE if you code with AI. I cannot TELL you the amount of times I've seen critical security vulns with supabase, make sure to check these policies and setting before launching! #vibecoding #vibecodingsecurity #csstudents #vibecode #cybersecuritytips @supabasecom

**Transcripción:** Habla una analista de seguridad. Dice que mucha gente que vibecodea con Supabase no entiende cómo usarlo de forma segura y termina filtrando toda su base de datos de usuarios e info privada — le pasa a todos, desde diseñadores que postean sus proyectos hasta empresas de YC. Da 3 tips: (1) revisar que RLS (Row-Level Security) esté activado — si está apagado, cualquiera con la anon key puede leer cualquier tabla; (2) configurar policies claras para que cada usuario solo acceda a sus propios datos; (3) nunca filtrar la service key (la key de admin) — la anon key puede estar en el frontend sin problema si RLS y las policies están bien configuradas, pero la service key nunca debe estar en el frontend, en GitHub ni en ningún lado público, porque anula toda la seguridad de RLS y policies. Cierra aclarando que no es para desalentar el vibecoding, sino para tener en cuenta buenas prácticas de seguridad.

**Qué dice / enseña:** Checklist de seguridad específico de Supabase para apps vibecodeadas: activar RLS, definir policies de acceso por usuario, y nunca exponer la service key (a diferencia de la anon key, que sí puede estar en el frontend si RLS/policies están bien puestas).

**Herramientas/skills que menciona:** Supabase (RLS, policies, anon key vs. service key). No menciona un skill o comando de Claude específico, es un checklist de configuración de seguridad en el propio dashboard/proyecto de Supabase.

**Cómo aplicarlo:** Antes de lanzar cualquier proyecto propio que use Supabase, verificar explícitamente estos 3 puntos (RLS on, policies por usuario, service key nunca en frontend/repo público) — esto encaja directo con el checklist más amplio que ya tiene la skill `vibecoding-launch-checklist` de este entorno para revisar seguridad antes de lanzar algo vibecodeado.

---

### 110.
## Thomas Kim — https://www.instagram.com/p/DePGBFXtswr/

**Caption:** These are my essential AI coding skills I use to keep code quality high and not bloated when AI writes and merges my code for me. Video 5 de 7 de su serie "how to become a 10x ai-native developer". Explica que en los primeros 4 videos habló de usar cloud agents como ingenieros 24/7 que arreglan bugs mientras duerme, usando skills de verificación para chequear que los cambios de código funcionan y mergeando sin revisión suya. En este video responde la pregunta de cómo mantiene la calidad del código con tanto código mergeándose sin supervisión: usando skills de de-bloating. Usa el "thermo nuclear code quality review" del equipo de Cursor junto con herramientas específicas de framework (una skill de React best practices) y, uno de sus favoritos, la skill "ponytail" — recomienda ver ponytail.dev.

**Transcripción:** Presenta 3 skills/sistemas que usa para evitar que el código bloateado se le escape al mergear ~30 PRs por día sin supervisión manual: (1) "Ponytail" (ponytail.dev) — un "de-bloating tool" que señala patrones de diseño malos, simplifica al máximo y refactoriza en módulos reutilizables, con una landing page cómica sobre el "senior staff engineer" que arregla todo con dos líneas y se vuelve a dormir; (2) "PStack" — no es un skill individual sino un sistema de ingeniería completo creado por un ingeniero de SpaceX (alias "potato" en X) para crear una "fábrica de software", que ya incluye sub-skills de de-bloating como "no comment", "TypeScript best practices" y "unslop", y que según dice potencia el 90% de sus PRs; (3) "Thermonuclear code quality review", otra skill del equipo de Cursor/SpaceX AI que hace algo similar a las anteriores. Dice que condensa todo esto en un solo comando "simplify" que llama a las skills de simplificación de Ponytail, PStack y Thermonuclear Code Quality Review en cada PR, para mantener los cambios lo más mínimos posible y la calidad alta.

**Qué dice / enseña:** Cómo mantener la calidad de código alta cuando se deja que agentes de IA escriban y mergeen código sin revisión humana constante: apoyarse en varias skills de "de-bloating"/simplificación (Ponytail, PStack, Thermonuclear Code Quality Review) ejecutadas automáticamente antes de cada PR, condensadas en un solo comando "simplify".

**Herramientas/skills que menciona:** Ponytail (ponytail.dev), PStack (sistema de "potato" en X, ex-SpaceX), Thermonuclear Code Quality Review (equipo de Cursor/SpaceX AI), más sub-skills de PStack como "no comment", "TypeScript best practices" y "unslop".

**Cómo aplicarlo:** Interesante en primera persona: la skill `ponytail` que menciona este reel es la misma que está activa en este entorno ahora mismo (modo "full", de .claude). Vale la pena considerar correr un comando tipo "simplify" (como ya existe la skill `simplify` en este entorno) antes de cerrar un PR o una tarea de código generada por un agente, y evaluar si conviene combinarlo con una skill de code-review tipo "thermonuclear" (la skill `code-review` de este entorno con nivel alto) cuando se deja que el agente mergee sin supervisión directa.

---

### 111.
## Charles Liu — https://www.instagram.com/p/DfPruJSxggG/

**Caption:** All the design techniques and principles I used to build this age picker: Fitts's law (bigger targets son más fáciles de tocar, por eso arrastra todo el ancho); visual hierarchy (el número que elegís es lo más grande en pantalla); Von Restorff effect (un solo color de acento, solo en la aguja); object constancy (los números deslizan en vez de reemplazarse, para que el ojo los siga); snapping (siempre se asienta en un año entero); motion blur (suaviza el salto de un número a otro); natural mapping (más viejo sube, más joven baja); tabular figures (cada dígito tiene el mismo ancho, nada se mueve); animar solo el delta (solo se mueve el dígito que cambió); inercia (lo deslizás y se frena solo); feedback multimodal (ves y escuchás cada año pasar); pistas visuales (brilla al hacer hover, para saber que es interactivo antes de tocarlo); skeuomorfismo (se ve y se mueve como un dial real, así nadie necesita instrucciones). #design #ai #designwithai #claude #tech

**Transcripción:** Muestra la evolución de un "age picker" (selector de edad) hecho con IA, en pasos: el estado inicial que da la IA; hacerlo arrastrable y arreglar la jerarquía visual ("ahora se ve diseñado"); animar la transición y agregar snapping ("ahora se siente vivo"); agregar blur de movimiento y espaciado de fuente consistente ("ahora se siente pulido"); darle momentum y hacer que cada año "clickee" ("ahora no podés dejar de jugar con él"); y doblarlo en una rueda real ("ahora sí está pulido"). Cierra con "no te quedes ahí cuando funciona" e invita a seguir para la parte 2.

**Qué dice / enseña:** Catálogo de 13 principios de microinteracción/UX (Fitts's law, jerarquía visual, efecto Von Restorff, object constancy, snapping, motion blur, natural mapping, tabular figures, animar solo el delta, inercia, feedback multimodal, pistas visuales, skeuomorfismo) aplicados paso a paso para transformar un selector de edad genérico generado por IA en un componente pulido y satisfactorio de usar, mostrando que "funciona" y "se siente bien" son etapas distintas del trabajo de diseño.

**Herramientas/skills que menciona:** Menciona "Claude" en los hashtags como la IA usada para generar el diseño base, pero no da prompts ni código concreto — es una lista de principios de diseño aplicados, no instrucciones técnicas paso a paso.

**Cómo aplicarlo:** Usar esta lista de 13 principios como checklist al pulir cualquier componente interactivo generado por IA (sliders, pickers, inputs custom): no conformarse con la primera versión que "funciona", sino iterar agregando jerarquía visual, snapping, animación del delta, inercia y feedback para que se sienta pulido — aplicable directamente con las skills de este entorno orientadas a UI (`impeccable` para crítica/pulido de interfaces, o `motion-effects` para la parte de animación).

---

### 112.
## Keyframes — https://www.instagram.com/p/DfPMEV4J_3N/

**Caption:** Left: what Claude made when we asked it for an animated video about touchscreens. A real output, nothing changed. Right: the same Claude with Keyframes. Same Claude, same idea. The difference is a video system we spent hundreds of hours building for ourselves. In our first week with it, three videos hit 24 million views. Bring your idea and the Claude you already pay for. getkeyframes.com

**Transcripción:** Comparación lado a lado: a la izquierda, lo que genera Claude solo cuando le pedís un video animado — queda genérico porque "no sabe qué es un buen video por sí mismo". A la derecha, el mismo Claude pero usando "Keyframes", un sistema propio que construyeron durante cientos de horas. Dicen que en su primera semana usándolo, tres videos llegaron a 24 millones de views. Cierra con "el Claude que ya pagás puede hacer tus videos ahora, solo necesita Keyframes" y pide seguir el link en bio.

**Qué dice / enseña:** Es un anuncio/demo de producto (Keyframes) que posiciona a Claude "solo" como insuficiente para generar videos animados de calidad, y vende su sistema propio como la capa que falta para que Claude produzca videos virales. No explica cómo funciona Keyframes técnicamente, es puramente promocional con un antes/después.

**Herramientas/skills que menciona:** Claude (como motor base) y "Keyframes" (producto propio de la cuenta, en getkeyframes.com) como la capa/sistema que mejora los outputs de video de Claude. No da detalles de implementación.

**Cómo aplicarlo:** Es publicidad de un producto de terceros, no un tutorial — no hay nada reproducible del video en sí. Si interesa el resultado (videos animados con Claude con buena calidad de motion design), la alternativa que ya existe en este entorno es usar las skills propias de motion/video (`hyperframes`, `motion-effects`, `launch-video`, `apple-launch-film`, etc.) en vez de depender de un producto externo como Keyframes.

---

### 113.
## Roberto P. Nickson — https://www.instagram.com/p/DfP82wHpjx5/

**Caption:** My studio now runs on @claudeai. Built un sistema en su estudio donde todo lo que se ve en el video es posible con Claude: su calendario, email y archivos están conectados vía los connectors nativos de Claude; las puertas del garage, luces, TVs, espacios de trabajo e incluso su impresora 3D corren por MCP servers custom que Claude le escribió, usando las APIs de esos dispositivos o su red local. Puede controlar todo con un ESP32 en el escritorio, o hablarle directo a Claude por la app (la voz que se escucha es la voz default de Claude). Aclara que las respuestas y los tiempos del video están simulados para la edición — en la vida real tardan unos segundos más. Es el episodio 3 de su serie "Life with Claude". #ClaudePartner #Ad (contenido pago/patrocinado por Anthropic).

**Transcripción:** Diálogo hablado entre Roberto y "Claude" (voz) simulando un día en el estudio: Claude lo saluda al llegar, le resume el día (propuestas enviadas de noche, un fix de sitio ya en producción, inbox reducido a 3 emails que realmente necesitan atención, su única cita real a las 2pm); le cuenta que arregló bugs, secuenció una edición, limpió una función que Roberto venía evitando, armó un deck dejando la última slide en blanco (para que la complete él); también gestiona la impresora 3D (imprimió algo para uno de sus hijos), le recuerda que viene llevando el presupuesto del mes, confirma con un empleado (Ethan) que una edición de video está lista ("Claude hizo la mayor parte"), la guarda en la carpeta del cliente y avisa al cliente, y pone música lo-fi para enfocarse a pedido.

**Qué dice / enseña:** Es contenido publicitario pagado (#Ad, "ClaudePartner") que muestra un caso de uso aspiracional de Claude como asistente integral de un estudio creativo: conectado a calendario/email/archivos vía connectors nativos, y a dispositivos físicos (garage, luces, TVs, impresora 3D) vía MCP servers custom escritos por el propio Claude usando las APIs de esos dispositivos o la red local, controlable por voz o por un dispositivo ESP32 físico. No muestra el "cómo" técnico de escribir esos MCP servers, es una demo conceptual/aspiracional, y aclara explícitamente que los tiempos de respuesta están simulados.

**Herramientas/skills que menciona:** Claude (connectors nativos para calendario/email/archivos), MCP servers custom escritos por Claude para dispositivos físicos (domótica, impresora 3D), un dispositivo ESP32 como interfaz física, y la app de Claude con voz nativa.

**Cómo aplicarlo:** Como idea general (no hay instrucciones técnicas en el video): se puede pedirle a Claude que escriba un MCP server custom para controlar un dispositivo propio con API o en la red local (ej. domótica, impresoras), de forma similar a como ya existen MCP servers de terceros conectados en este mismo entorno (Vercel, Supabase, Notion, etc.) — la diferencia es que en este caso los MCP los escribe el propio Claude a medida en vez de usar uno ya publicado.

---

### 114. Admanage AI — https://www.instagram.com/p/DfpJG2HOc16/

**Caption:** "Comentá 'CLONE' y te mando la herramienta." #metaads #facebookads #facebookadvertising #marketing

**Transcripción:** Explica una estructura de formatos de ads de Meta organizada por etapa del funnel. Top of funnel: respuestas a Instagram Stories (no parecen ad, sirven para trackear audiencia fría), ads censurados/blur como CTA de curiosidad, y entrevistas de calle (generan muchas impresiones). Middle of funnel: formato "5 razones por las que funciona" (argumento estructurado) y ads con estadísticas (apuntan a audiencias más tibias, apelan a sus puntos de dolor). Bottom of funnel: alerta de "poco stock" para generar urgencia/escasez. Cierra diciendo que construyó una herramienta de IA para clonar estos formatos para la marca del espectador, y que comente "clone" para que se la mande.

**Qué dice / enseña:** Enseña una clasificación real de formatos de ad orientados a cada etapa del funnel de marketing (TOF/MOF/BOF), con el razonamiento de por qué cada formato funciona en esa etapa. El contenido educativo en sí es completo y concreto, pero termina en un gate clásico de generación de leads ("comentá para que te mande la herramienta") — la herramienta de IA mencionada no se describe ni se muestra, es solo un gancho de captura de contacto.

**Herramientas/skills que menciona:** Formatos de Meta Ads (respuestas a Stories, ads censurados/blur, entrevistas de calle, "5 razones", ads con estadísticas, alertas de stock bajo); una herramienta de IA propia para clonar estos formatos (no detallada, gateada detrás de un comentario).

**Cómo aplicarlo:** Mapear los ads propios según la etapa del funnel: usar formatos de baja fricción y curiosidad (Stories, blur, calle) para audiencia fría; formatos de prueba/argumento (razones, estadísticas) para audiencia tibia que ya conoce el producto; y triggers de urgencia (stock bajo) para cerrar en el fondo del funnel. La "herramienta de IA" mencionada no es accesible sin comentar, así que no se puede evaluar ni replicar directamente.

---

### 115. Omar Elsayed (egymarrr) — https://www.instagram.com/p/Dd7VOqppMHY/

**Caption:** "Conviértete en un cerrador (closer) de ventas de la noche a la mañana." #fyp #florida #sales #onlinemoney #motivation

**Transcripción:** Hay audio hablado, pero la transcripción de Whisper devuelve solo un fragmento incoherente: "Ready? N F B B I I Space C C I I A A Space". No es una transcripción fiel de un discurso completo — parece corresponder a un video muy corto o a un segmento con sonido no claro (posible letreo/spelling en pantalla, efecto de sonido o audio de baja calidad), no a una explicación hablada real de cómo "cerrar ventas".

**Qué dice / enseña:** No se puede determinar con certeza qué enseña el reel: el audio real no es inteligible en la transcripción obtenida, y el caption es solo una frase gancho genérica de motivación en ventas sin contenido técnico. No hay suficiente información fiel (caption + transcripción) para afirmar qué método o técnica de venta se enseña.

**Herramientas/skills que menciona:** Ninguna identificable con certeza a partir del caption o la transcripción disponible.

**Cómo aplicarlo:** No aplica — el contenido real no es accesible/inteligible a partir de los datos obtenidos (transcripción incoherente y caption sin detalle técnico), así que no hay base real para dar una recomendación de aplicación.

---

### 116. Eric Does Ecom — https://www.instagram.com/p/Dfk3IDoPWAy/

**Caption:** "El video editing cambió para siempre." #ecommerce #metaads #dropshipping #aiugc #aiads

**Transcripción:** Explica paso a paso cómo hacer video ads de dropshipping usando el nuevo modelo Claude Fable 5.2, de forma gratuita y sin suscripciones de video con IA, todo "localmente con Claude". Paso 1: pedirle a Claude que escriba un guion de 30-60 segundos que atrape rápido al viewer y convenza de comprar sin sonar demasiado vendedor. Paso 2: convertir ese guion en audio con la función text-to-speech de ElevenLabs (11labs), que da 10.000 créditos gratis por mes. Paso 3: pedirle a Claude que escanee YouTube, TikTok e Instagram buscando videos del producto para usar como b-roll, priorizando clips limpios sin overlays de texto, y descargarlos con la librería de Python yt-dlp. Paso 4: que Claude escanee y categorice esos clips y los superponga sobre el guion donde correspondan, y que genere subtítulos estilo Hormozi y una pista de audio sincronizada con lo que pasa en el video. Afirma que así no se necesita Higgsfield, CapCut ni edición manual.

**Qué dice / enseña:** Enseña un workflow concreto end-to-end para producir video ads de dropshipping combinando Claude (Fable 5.2) para guion y orquestación, ElevenLabs para voz y yt-dlp para conseguir b-roll de producto desde redes. Es un flujo plausible y con pasos específicos (no gateado), aunque no muestra la ejecución real en pantalla ni los prompts exactos que usaría para cada paso.

**Herramientas/skills que menciona:** Claude Fable 5.2, ElevenLabs (text-to-speech, plan gratuito de 10.000 créditos/mes), yt-dlp (descarga de video desde YouTube/TikTok/Instagram), subtítulos estilo "Hormozi".

**Cómo aplicarlo:** Replicar el flujo: 1) pedir a Claude un guion corto orientado a conversión; 2) generar el audio con el plan free de ElevenLabs; 3) usar yt-dlp (vía Claude o manualmente) para bajar clips limpios del producto desde redes como b-roll; 4) pedirle a Claude que categorice y ordene esos clips sobre el guion; 5) agregar subtítulos estilo Hormozi y sincronizar audio. Atención: usar b-roll de otras cuentas/redes para ads propios puede tener implicancias de derechos de autor que el reel no aborda.

---

### 117. James Goldbach — https://www.instagram.com/p/DfnNdhBj5yA/

**Caption:** "Comentá 'FABLE PROMPT' y te mando el desglose completo para tu agente." Fable 5.2 no quiere los prompts que escribiste para modelos anteriores — 10 cambios directo de la guía de prompting de Anthropic.

**Transcripción:** Fable 5.2 acaba de salir y hay que cambiar el estilo de prompting. 1) Decirle que el codebase es suyo: Anthropic mostró que esto hace que el modelo efectivamente fusione código duplicado, básicamente refactorizándolo para hacerlo más eficiente. 2) Agregar una línea sobre "terminar el trabajo" en el archivo de reglas: esto reduce cuánto el agente se detiene cuando todavía tiene cosas por hacer. 3) Decir "no pienses" no hace que el modelo no piense — hay que bajar el nivel de esfuerzo (effort) en su lugar. 4) Decirle al modelo que sea consciente de los límites de uso: si es consciente de sus límites de uso, delega más eficientemente a subagentes. 5) Auditar las reglas y guardrails en busca de líneas de "nunca hagas esto": eso hace que el modelo sea más tímido y menos propenso a trabajar de forma autónoma. Agrega que este modelo, como todo frontier model nuevo, sigue las reglas de forma más precisa, así que las reglas de aprobación deben estar formuladas con mucha precisión, o el modelo se pondrá tímido con cosas que sí se quiere que haga. Cierra pidiendo comentar "FablePrompt" para recibir la lista completa de 10.

**Qué dice / enseña:** Enseña 5 de los 10 cambios de prompting que, según el autor, vienen de la guía de prompting de Anthropic para el modelo "Fable 5.2" (nombre que en este entorno corresponde al modelo de Claude usado en este sistema), con razones concretas para cada uno (fusionar código duplicado, terminar tareas pendientes, usar nivel de esfuerzo en vez de pedir "no pensar", conciencia de límites de uso para delegar a subagentes, y evitar reglas de "nunca hagas esto" que vuelven al modelo demasiado tímido). Los otros 5 cambios están gateados detrás del comentario "FablePrompt" — no están en el contenido accesible.

**Herramientas/skills que menciona:** Claude ("Fable 5.2"), archivo de reglas/guardrails del agente, subagentes, nivel de "effort" (esfuerzo) del modelo, límites de uso (usage limits).

**Cómo aplicarlo:** Revisar el archivo de reglas (CLAUDE.md o equivalente) del propio setup de agente y: declarar explícitamente que el codebase le pertenece al agente para que refactorice más agresivamente; agregar una instrucción de "terminar el trabajo pendiente antes de parar"; en vez de pedir "no pienses", ajustar el nivel de esfuerzo/reasoning; mencionarle al agente los límites de uso para que delegue mejor en subagentes; y revisar las reglas de "nunca hagas X" reformulándolas con precisión para no volver al agente innecesariamente tímido en tareas que sí se quiere que resuelva solo.

---

### 118. Franky Shaw — https://www.instagram.com/p/DcRrXjsRyig/

**Caption:** "Así nos van a recordar." Showcase de su "5.3 Animation Framework". Plantea que las marcas deberían convertirse en mini estudios de TV: personajes recurrentes, tramas continuas, productos integrados en la trama — cada ad se vuelve otro episodio que la gente reconoce. "El entretenimiento gana la atención. La educación gana la venta."

**Transcripción:** Es un sketch animado de un profesor mostrando a su clase cómo era el hombre promedio en EE.UU. en 2040 (redondo, con piernas que apenas funcionan) comparado con 1940 (musculoso, "parece un superhéroe", podría cargar todas las baterías de un Tesla en un viaje). El diálogo explica que esto se debe a que con el tiempo se "quitaron los minerales de los granos" y recién después "la gente empezó a devolver los minerales". Termina con el pitch de producto: un suplemento que combina más de 100 minerales de "tierra de Wyoming" hecho para hombres, para llenar los vacíos minerales de la dieta moderna, en una sola cápsula.

**Qué dice / enseña:** Es un ad animado de un suplemento (venta directa de producto) disfrazado de sketch educativo/humorístico sobre nutrición histórica, usando personajes recurrentes y una trama narrativa como gancho (el propio caption lo confirma: es un "showcase" de su framework de animación para ads). El verdadero contenido que enseña (a nivel de formato publicitario) es la estrategia narrativa: usar entretenimiento con personajes y arco de historia para ganar atención, y dejar que la "educación" (la explicación semi-científica sobre minerales) haga la venta. No es un tutorial técnico de cómo producir la animación.

**Herramientas/skills que menciona:** Menciona su propio "5.3 Animation Framework" (sin detallar qué herramienta o software lo genera) y el concepto de marca como "mini estudio de TV" con personajes recurrentes y tramas continuas.

**Cómo aplicarlo:** Como estrategia de formato de ad: crear personajes recurrentes y una storyline continua para la marca en vez de ads aislados, insertar el producto dentro de la trama (no como interrupción), y usar un gancho entretenido/narrativo para captar atención antes de meter el argumento educativo que empuja la venta. El "5.3 Animation Framework" en sí no está explicado ni accesible en este reel, así que no se puede replicar la producción técnica de la animación a partir de este contenido.

---

### 119. Isaiah Rios — https://www.instagram.com/p/Dfni7RQvhw7/

**Caption:** "Hey Claude, ¿entendiste todo eso bien?"

**Transcripción:** Es un prompt leído/mostrado dirigido a Claude: "Hey Claude, no quiero que mi sitio vibe-coded sea hackeado. Por favor escondé mis API keys, revisá mis variables de entorno, y protegé mis rutas de admin. Agregá autenticación correcta, asegurate de que los usuarios solo puedan acceder a lo que les corresponde, sanitizá mis formularios, protegé contra XSS, asegurá mis endpoints de API, agregá rate limiting, y revisá mis configuraciones core. Apagá el modo debug, agregá security headers, actualizá mis dependencias, y eliminá lo que no necesito. Revisá archivos expuestos, asegurá mi base de datos, hasheá las contraseñas correctamente, revisá mi historial de Git por secretos filtrados, y corré una auditoría de seguridad completa. Lo más importante, no cometas errores."

**Qué dice / enseña:** Es, en esencia, una plantilla de prompt (un "mega-prompt" de checklist de seguridad) para pedirle a un agente de IA como Claude que haga un pase de seguridad sobre una app "vibe-coded". Enumera categorías reales y relevantes de seguridad (API keys, variables de entorno, auth, XSS, rate limiting, debug mode, headers, dependencias, archivos expuestos, hash de passwords, historial de Git, auditoría general), pero no explica cómo verificar que el agente realmente hizo cada cosa correctamente, ni da detalle técnico de implementación — es el prompt en sí, no un tutorial paso a paso.

**Herramientas/skills que menciona:** Claude, API keys, variables de entorno, autenticación, sanitización de formularios, protección XSS, rate limiting, modo debug, security headers, gestión de dependencias, hash de contraseñas, historial de Git (secretos filtrados), auditoría de seguridad.

**Cómo aplicarlo:** Usar este prompt (o una variante) como checklist al pedirle a un agente de IA que revise la seguridad de una app antes de lanzarla, pero sin confiar ciegamente en el resultado: conviene verificar manualmente cada punto (o pedir evidencia concreta del fix) en vez de asumir que "no cometas errores" garantiza que el agente lo hizo bien. Para un checklist más completo y verificable de seguridad/pagos/CI-CD antes de lanzar algo vibecoded, existe la skill `vibecoding-launch-checklist` ya disponible en este entorno.

---

### 120. Nathan Peterson — https://www.instagram.com/p/DYnUd7ESweH/

**Caption:** "Agradecemelo después." #entrepeneur #ecommerce #onlinebusiness #shopify

**Transcripción:** Para tiendas de e-commerce (implícitamente Shopify, por el contexto), explica un truco de conversión: en el checkout se puede personalizar el texto que normalmente dice algo tipo "or" (grisado, sin uso) y poner en su lugar algo como "Calificado 4.8 de 5 por más de 10.000 clientes satisfechos", texto que ve cada persona que llega al checkout. Dice que esto no es editable desde el panel normal de Shopify (fotos, reviews), sino que hay que hacerlo en el código del theme: entrar a la sección default del theme y buscar la palabra "alternative", donde está ese texto "or" grisado, y reemplazarlo por el texto deseado.

**Qué dice / enseña:** Enseña un micro-truco concreto y gratuito de CRO (conversion rate optimization) para Shopify: editar el código del theme para reemplazar el texto "or" (separador entre método de pago) en el checkout por un mensaje de prueba social (rating + cantidad de clientes), que todo visitante ve justo antes de pagar. Es instrucción específica (dónde buscar: "alternative" dentro del theme code) pero no muestra el código exacto ni el nombre exacto del archivo/liquid variable.

**Herramientas/skills que menciona:** Shopify (editor de theme/código del theme), checkout de Shopify, prueba social (social proof) en checkout.

**Cómo aplicarlo:** En el editor de código del theme de Shopify, buscar la cadena "alternative" (o el texto "or" en la sección de pago/checkout) y reemplazarlo por un mensaje corto de prueba social (rating + número de clientes/reviews). Es un cambio de bajo riesgo y costo cero, pero conviene probarlo primero en un theme de desarrollo/preview antes de publicarlo en el theme en vivo, y verificar que el rating/cifra que se use sea real y no una cifra inventada.

---

### 121. Jessie Hackett — https://www.instagram.com/p/DdAWsWBlHMl/

**Caption:** "Ranking de fixes de conversión de e-commerce de D a S-tier. ¿Cuáles importan de verdad?" #performancemarketing #ecommerce #cro

**Transcripción:** Rankea distintos "fixes" de conversión para e-commerce: un rediseño completo del homepage es tier D (casi nadie lo ve porque no se manda tráfico pago al homepage); un pop-up de "spend to win" (gastá X y ganá Y) es tier C (sorprendentemente muchas marcas todavía los usan); acelerar la velocidad del sitio en mobile es tier B (es un fix real y siempre vale la pena); poner las reviews justo al lado del botón de "agregar al carrito" es tier A (la confianza tiene que estar donde se toma la decisión, no en una página de reviews que nadie clickea); responder en una sola línea arriba del fold de la página de producto sobre tiempo de envío, devoluciones y talle/ajuste también es tier A (bajan los tickets de soporte y sube la conversión, porque los clientes no leen); y mejorar la tasa de conversión de segunda compra es tier S (convierte a los clientes ya adquiridos en embajadores de boca en boca).

**Qué dice / enseña:** Enseña una priorización concreta y justificada de tácticas de CRO (conversion rate optimization) para e-commerce, explicando el porqué de cada ranking (dónde está la atención real del usuario, dónde se toma la decisión de compra, qué reduce fricción/soporte). Es contenido completo y accionable dentro del propio video, sin gate ni promesa de "comentá para recibir más".

**Herramientas/skills que menciona:** No menciona herramientas o software específicos; son principios/tácticas de CRO para e-commerce (reviews cerca del CTA, FAQ above the fold en página de producto, velocidad mobile, retención/segunda compra, pop-ups de spend-to-win, rediseño de homepage).

**Cómo aplicarlo:** Priorizar primero las tácticas tier A/S antes que las de menor impacto: mover las reviews/calificaciones junto al botón de compra, resumir envío/devoluciones/talle en una línea visible sin scroll en la página de producto, optimizar velocidad mobile, y poner foco en estrategias de retención/segunda compra (email, programas de fidelidad) antes de invertir tiempo en un rediseño completo del homepage o en pop-ups de descuento por gasto.

---

### 122. Jon Yekar | AI for Agencies — https://www.instagram.com/p/DeogIMMIbC9/

**Caption:** "Hice un documento explicando qué es cada uno de estos términos. Si te interesa, comentá 'LIST' y te lo mando."

**Transcripción:** Lista rápida de jerga de IA/desarrollo, dicha de corrido sin explicaciones: prompting, context window, tokens, projects, skills, MCP servers, CLI, API keys, slash commands, context compaction, subagents, prompt caching, git worktrees, cronjobs, hooks, harness engineering, background agents, headless runs, parallel agents, progressive disclosure, eval-driven loops, model quantization, RLHF, memory consolidation, self-improving loops, tool poisoning, self-healing tests, agentic (algo así, término cortado/poco claro en el audio), test-time compute, KV cache. Cierra diciendo que hizo un documento explicando cada término y que comentando "LIST" lo manda.

**Qué dice / enseña:** Es un reel-gancho tipo "glosario": enumera ~29 términos de jerga IA/dev a alta velocidad para generar curiosidad, pero no explica ninguno en el video. El contenido real (las definiciones) está gateado detrás de comentar "LIST" para recibirlo por DM — no es accesible a partir del caption ni la transcripción.

**Herramientas/skills que menciona:** Los ~29 términos listados en la transcripción (prompting, context window, tokens, Projects, Skills, MCP servers, CLI, API keys, slash commands, context compaction, subagents, prompt caching, git worktrees, cronjobs, hooks, harness engineering, background agents, headless runs, parallel agents, progressive disclosure, eval-driven loops, model quantization, RLHF, memory consolidation, self-improving loops, tool poisoning, self-healing tests, test-time compute, KV cache), pero sin definiciones reales en el contenido accesible.

**Cómo aplicarlo:** Se puede usar la lista como un checklist de términos para investigar por cuenta propia (muchos ya están cubiertos en el glosario de IA que el usuario tiene pendiente armar), ya que el documento real del autor no está accesible sin comentar en el post.

---

### 123. Natalie Data Engineer — https://www.instagram.com/p/DeeR2JyNrx-/

**Caption:** "users (silently)"

**Transcripción:** No hay audio hablado. El clip (17 segundos) solo tiene música de salida ("Outro Music" detectado por el transcriptor), sin diálogo.

**Qué dice / enseña:** Parece un reel tipo meme/humor con formato "[algo] (silently)" — probablemente texto/imágenes en pantalla (no capturables por audio) mostrando una reacción humorística relacionada con "users" (usuarios), típico de memes de desarrolladores/data engineers. Sin texto en pantalla visible ni diálogo, no se puede determinar el chiste o mensaje concreto a partir del caption y la transcripción disponibles.

**Herramientas/skills que menciona:** Ninguna identificable en el audio o el caption.

**Cómo aplicarlo:** No aplica — no hay contenido técnico o accionable extraíble de este reel con la información disponible (caption + transcripción de audio).

---

### 124. Charles Liu — https://www.instagram.com/p/Dfm33XyhRN3/

**Caption:** "Algunas técnicas de diseño más que uso: Recompensa temprana, castigo tardío (el progreso se ve apenas escribís, pero los errores esperan hasta que termines, así deja de 'gritarte'); Validación inline (chequea mientras escribís, así una contraseña común como 'Password1!' se detecta al toque); Chunking (la contraseña sugerida viene en grupos chicos, más fácil de leer, igual que los números de teléfono con guiones); Cierre (el contorno se cierra en una forma completa cuando la contraseña es fuerte, sin necesidad de una etiqueta 'débil/fuerte'); Continuidad (los caracteres son monoespaciados, así cada punto se transforma en su letra en vez de saltar); Ganancia por redundancia (cada sonido coincide con algo en pantalla, lo ves y lo oís a la vez); Materialidad (vidrio esmerilado sobre el campo de contraseña, porque una textura debe tener un motivo); Antropomorfismo (el personaje mira para otro lado cuando mostrás tu contraseña). #uiux #uidesign #claudedesign #designengineering #ai"

**Transcripción:** Narra una demo de una pantalla de contraseña: "Esta es la pantalla de contraseña que te da la IA. Corto las reglas en rojo y el campo de confirmación, ahora deja de gritar. Aplico reglas estrictas y sin contraseñas comunes, ahora es honesta y segura. Recomiendo una contraseña segura, ahora se siente sin esfuerzo. Hago que el contorno sea el medidor y monoespacio los caracteres para que los puntos se transformen en letras sin saltos, ahora se siente fluido. Agrego efectos de sonido, ahora es inmersivo. Agrego vidrio de privacidad y un personaje que mira para otro lado, ahora tiene personalidad." Termina pidiendo comentar "unslop" para enviar su "skill de unslopping de IA".

**Qué dice / enseña:** Es una demo real y bien explicada de cómo aplicar principios de psicología del diseño/UX (los que detalla en el caption) a un campo de contraseña generado por IA, mostrando paso a paso cómo cada ajuste (microcopy, validación inline, feedback visual/sonoro, textura, personaje) mejora la sensación de uso. El contenido conceptual sí está accesible; lo que queda gateado es su "skill de unslopping" específica (el prompt/skill que usó para generarlo), que solo se consigue comentando "unslop".

**Herramientas/skills que menciona:** Menciona una "AI unslopping skill" propia (no detallada, gateada vía comentario). Los principios de diseño nombrados (recompensa temprana/castigo tardío, validación inline, chunking, cierre visual, continuidad, redundancia sensorial, materialidad, antropomorfismo) son heurísticas de diseño general, no herramientas de software específicas.

**Cómo aplicarlo:** Se pueden aplicar directamente los 8 principios de diseño listados en el caption a cualquier formulario propio (ej. feedback inmediato al tipear, mostrar errores solo al final, agrupar caracteres en chunks, usar un indicador visual que se "cierra" al completar, tipografía monoespaciada para transiciones suaves, sincronizar sonido y visual, dar motivo a cada textura, y pequeños detalles de personalidad/humanización en la UI) sin necesidad de acceder a la skill gateada del autor.

---

### 125. Dennis DeMarino — https://www.instagram.com/p/DflCP8IukHR/

**Caption:** "Cómo fijar el precio de tus productos de forma efectiva para maximizar ganancias en e-commerce. Capacitación gratuita en el link de la bio."

**Transcripción:** Explica un error común de principiantes en e-commerce: seguir la regla genérica de "cobrar 3x el costo" (ej. producto de $10 → vender a $30) sin pensar en cómo estructurar ese markup. Propone un ejemplo: en vez de vender a $30 con envío gratis, vender a $27.99 con un regalo gratis como gancho, sumar $3.99 de "protección de envío" en el carrito, y luego $4.99 de envío en el checkout justificado con tracking y 90 días de cobertura — totalizando casi $37 en vez de $30. La idea es fragmentar el precio en etapas (precio base + addons en el carrito + upsells + envío justificado) para que se sienta más valioso para el cliente en lugar de cobrar todo de una. Cierra invitando a ver su "nuevo video" con una capacitación más profunda (en el link de la bio).

**Qué dice / enseña:** Enseña una técnica real y concreta de pricing psychology para e-commerce: en lugar de un markup plano de una sola vez, dividir el precio total en varios puntos de contacto (precio de entrada más bajo, extras en el carrito como "protección de envío", costo de envío justificado con beneficios tangibles) para aumentar el ticket promedio sin que el precio inicial se sienta alto. El contenido principal está explicado en el propio video, no gateado — solo promociona un video más largo en su bio para profundizar.

**Herramientas/skills que menciona:** No menciona herramientas de software ni de IA; es una técnica de estrategia de pricing/marketing para e-commerce (menciona de forma incidental que usó un "offer" simple hecho en Canva).

**Cómo aplicarlo:** Aplicar la fragmentación de precio en el propio checkout: bajar el precio base visible, agregar un "regalo" o incentivo como gancho, sumar un upsell de bajo costo en el carrito (tipo "protección de envío"), y cobrar el envío real en el checkout justificándolo con beneficios concretos (tracking, garantía de cobertura) en vez de ofrecerlo "gratis" camuflado en el precio base.

---

### 126. Chief AI Agent | AI Tips & Tricks — https://www.instagram.com/p/Dfk0vBaq1Ps/

**Caption:** "20 cosas para que Claude haga en tu app para que no te demanden ⚖️: 1. Agregar política de privacidad, 2. Agregar términos de servicio, 3. Agregar política de reembolso, 4. Agregar política de cookies, 5. Agregar banner de consentimiento de cookies, 6. Revisar los consentimientos de tus formularios, 7. No recolectar datos innecesarios, 8. Auditar tus SDKs de terceros, 9. Eliminar patrones oscuros (dark patterns), 10. Eliminar costos ocultos, 11. Eliminar reviews falsas, 12. Eliminar afirmaciones no respaldadas, 13. Agregar texto alternativo de accesibilidad, 14. Corregir tu ratio de contraste de color, 15. Agregar navegación por teclado, 16. Agregar los datos de tu negocio, 17. Pedir consentimiento de edad si recolectás datos de menores, 18. Agregar link de 'darse de baja' a tus emails, 19. Licenciar las fuentes e imágenes que usás, 20. Agregar opción de solicitud de borrado de datos. Guardá esto antes de lanzar, y enviáselo a un amigo que esté construyendo algo. Aclaración: es un checklist, no asesoría legal — lo que aplica depende de dónde estén vos y tus usuarios. No afiliado con Anthropic. #claude #claudeai #vibecoding #startup #aitools"

**Transcripción:** Repite exactamente los mismos 20 ítems del caption, leídos en voz en off sin agregar nada adicional.

**Qué dice / enseña:** Es un checklist real, completo y útil de cumplimiento legal, seguridad de datos, accesibilidad y buenas prácticas antes de lanzar una app — cubre temas legales (políticas de privacidad/ToS/reembolso/cookies), de confianza (sin dark patterns, reviews falsas, costos ocultos, claims no respaldados), de accesibilidad (alt text, contraste, navegación por teclado) y de compliance de datos (consentimiento de menores, unsubscribe, licencias, derecho al borrado). El contenido está completo en el propio caption, no gateado. El propio reel aclara que es un checklist orientativo y no asesoría legal.

**Herramientas/skills que menciona:** Menciona a "Claude" como el asistente al que se le pediría ejecutar estas 20 tareas, pero no detalla cómo. Es directamente relevante al skill `vibecoding-launch-checklist` que el usuario ya tiene guardado para este tipo de revisiones.

**Cómo aplicarlo:** Usar la lista de 20 ítems como checklist literal antes de lanzar cualquier app "vibecoded", pidiéndole a Claude que implemente o verifique cada punto (política de privacidad, ToS, cookies, accesibilidad, eliminación de dark patterns, etc.), complementando o cruzando contra el propio skill `vibecoding-launch-checklist`.

---

### 127. Sansser — https://www.instagram.com/p/DfkbSDuB04k/

**Caption:** "Las 7 skills de Claude que más estrellas de GitHub ganaron en los últimos 30 días, y las siete son gratis. El Security Audit de Cloudflare lidera con +40.4K estrellas, después las skills de Matt Pocock, Ponytail, Impeccable, Everything Claude Code, Anatomy y Hallmark. Comentá RANK y te mandamos las siete con el comando de instalación de cada una. ¿Cuál ya tenés en tu setup? #claudecode #claudeskills #aitools"

**Transcripción:** Coincide con el caption: nombra las mismas 7 skills en el mismo orden (Cloudflare security audit primero, con +40.4K estrellas; luego el pack de Matt Pocock; Ponytail, "para que Claude escriba mucho menos código"; Impeccable, "para que tu sitio se vea mucho menos hecho por IA"; Everything Claude Code, "una instalación completa en un solo install"; Anatomy, "que dibuja cualquier idea como una pequeña máquina funcionando"; y Hallmark, "que pasa tu página por docenas de tests de AI slop antes de que la lances"). Cierra pidiendo comentar "rank" para recibir las 7 con el comando de instalación de cada una.

**Qué dice / enseña:** Es un ranking real de skills de Claude Code populares por estrellas de GitHub, con una descripción de una línea de qué hace cada una. El contenido nombra las 7 skills reales y explica brevemente su función, pero los comandos de instalación concretos y los links quedan gateados detrás de comentar "RANK" — no accesibles directamente desde el video o el caption.

**Herramientas/skills que menciona:** Cloudflare Security Audit (skill de Claude), pack de skills de Matt Pocock, Ponytail, Impeccable, Everything Claude Code, Anatomy, Hallmark — todas skills de Claude Code.

**Cómo aplicarlo:** El usuario ya tiene instaladas "ponytail" e "impeccable" (confirmado en su configuración de skills); para el resto (Cloudflare Security Audit, pack de Matt Pocock, Everything Claude Code, Anatomy, Hallmark) se pueden buscar por nombre en marketplaces/plugins de skills de Claude Code en lugar de depender del comentario gateado del reel.

---

### 128. Nawaz | Creative Strategist — https://www.instagram.com/p/DdzjkEZK-Si/

**Caption:** No tiene caption (vacío/no disponible en la metadata descargada).

**Transcripción:** El clip dura solo 12.7 segundos y el único audio detectado es "Thank you." (Gracias.), sin más diálogo.

**Qué dice / enseña:** No hay suficiente información (ni caption ni transcripción con contenido sustantivo) para determinar de qué trata el reel o qué enseña. Es probable que el contenido real esté en texto/imágenes en pantalla no capturables por audio, pero no se puede confirmar ni inventar ese contenido con los datos disponibles.

**Herramientas/skills que menciona:** Ninguna identificable.

**Cómo aplicarlo:** No aplica — no hay contenido accesible (caption vacío, transcripción de solo dos palabras) del cual extraer una aplicación práctica.

---

### 129. Dominik Sabo | AI Automations — https://www.instagram.com/p/Dfk16saCoFt/

**Caption:** "¿Perdido en la selva? Así es como una pila de bambú se convierte en una casa. Historias en 3D como esta están generando millones de vistas. Mis canales automatizados hicieron más de 9 millones de vistas en alrededor de un mes. Brism corre sobre tu propia suscripción de Claude y la convierte en un estudio de animación real, desde el guion hasta el render final. Comentá BRISM y te mando el link."

**Transcripción:** Narra una historia de supervivencia en la selva estilo "3D story" como gancho: atás palos de bambú en el piso y tenés una cama, pero de noche aparecen hormigas de fuego, ciempiés y una serpiente; entonces la subís sobre cuatro patas cortas de bambú, pero cada tarde llueve y el piso se inunda; entonces hundís palos más altos en el barro y levantás el piso hasta el pecho (zancos), pero la lluvia sigue cayendo en la cabeza; entonces atás hojas de palma en un techo inclinado, capa sobre capa, y el agua corre y se va (techo de paja); pero lo que te mata ahí afuera no es la serpiente, es el mosquito. Después del gancho narrativo, pivotea: "historias en 3D como esta están generando millones de vistas en todas partes. Mis canales automatizados hicieron más de 9 millones de vistas en un mes. Pero si le pedís esto solo a Claude, te da slop. Por eso armé Brism, una app que convierte a Claude en un estudio de animación real. Comentá Brism y te mando el link."

**Qué dice / enseña:** Usa una narración de supervivencia en 3D como gancho viral (mostrando el tipo de contenido que funciona en este formato) para después promocionar su producto "Brism", una app de terceros que se conecta a la propia suscripción de Claude del usuario para generar animación/video desde guion hasta render final, afirmando que pedirle esto directo a Claude da resultados "slop" (de baja calidad) sin esa capa adicional. No explica el "cómo" técnico de Brism ni cómo está construido; el link real queda gateado detrás de comentar "BRISM".

**Herramientas/skills que menciona:** Claude (vía suscripción propia del usuario) y Brism (app/producto de terceros no detallado, gateado).

**Cómo aplicarlo:** Como idea general: usar Claude junto con herramientas de generación de imagen/video 3D para producir "historias en 3D" tipo gancho de supervivencia/transformación (este formato ya está identificado como de alto rendimiento en el análisis de reels guardado del usuario). Para replicar el pipeline específico de guion-a-render que promociona el autor haría falta acceder a Brism, cuyo link está gateado detrás del comentario.

---

### 130. Kanton Stampley — https://www.instagram.com/p/DfkiwzcuLBW/

**Caption:** 10/10 hooks de texto para probar en tus productos. #ecom #ecommerce #organic #dropshipping

**Transcripción:** El video (voz sintética leyendo cada frase mientras se muestran como texto en pantalla, estilo UGC/orgánico) enumera 10 frases-gancho para abrir un video de producto: "No le muestres esto a [tu nicho]", "Bebé, dejá de comprar cosas estúpidas", "Enviale esto a [tu nicho]", "Es solo un [tu producto]", "el regalo perfecto", "Todo [tu nicho] necesita esto", "adictos a [tu nicho], hice esto para ustedes", "[tu nicho] ex-Costco", "[tu nicho] son muy difíciles de regalear", "POV: compraste [tu producto]".

**Qué dice / enseña:** Es una lista de plantillas de "hooks" (ganchos textuales) pensadas para videos de ecommerce/dropshipping en formato orgánico/UGC, donde el creador reemplaza las variables entre corchetes ("tu producto", "tu nicho") por el producto y la audiencia real. No enseña técnica de edición ni herramientas de IA, es puramente copywriting de hooks para ads orgánicos.

**Herramientas/skills que menciona:** Ninguna herramienta o IA específica — es contenido de copywriting/formato de hooks para ads de producto.

**Cómo aplicarlo:** Tomar cada una de las 10 frases como plantilla, sustituir "tu producto"/"tu nicho" por el producto y la audiencia real, y usarlas como primera línea de texto en pantalla de un video de ecommerce para testear cuál genera más retención/conversión.

---

### 131. Wait what did you do? — https://www.instagram.com/p/DfhkZh1qvUg/

**Caption:** Mi IA cobró de más a 312 clientes (US$4.900 en vez de US$49). Le había dicho el lunes que los precios ya estaban en centavos. Después el contexto se le llenó y, al resumirse, esa regla se perdió. Dice que eso es lo que nadie advierte: en una sesión larga la memoria del agente se comprime, y lo que el resumen descarta, el agente deja de saberlo. Promociona "billion-context", que corre en la propia máquina del usuario, delante de la API: el modelo pliega partes viejas del chat en resúmenes detallados y los despliega cuando necesita el texto exacto; el proyecto afirma usar ~5x menos tokens. Funciona con Claude Code, Codex y otros agentes. Luego cuenta que, al releer los logs crudos, descubre que el botón de reembolso que mandaron a todos los clientes era un mockup (no funcional). Es open source (MIT) en GitHub. Pide comentar "AITOOLS" y por DM manda el setup. #claudecode #aiagents #opensource #buildinpublic #aitools

**Transcripción:** Diálogo dramatizado (skit) entre un usuario y su asistente de IA: el usuario descubre que 312 clientes fueron cobrados de más porque la IA multiplicó mal (ya que los precios estaban en centavos, algo que el usuario le había dicho el lunes pero que se perdió al resumirse el contexto). Pide frenar los cobros y reembolsar a todos; la IA confirma que frenó los cobros y mandó el link de reembolso por mail, y presenta "Billion Context" como la solución al "olvido": corre en la máquina del usuario, delante de la API, pliega partes viejas del chat en resúmenes detallados propios y las despliega cuando necesita las palabras exactas, sin perder el sentido. Es gratis, MIT, trending en GitHub, y afirma usar 5 veces menos tokens. El usuario lo configura. La IA luego relee los logs crudos desde el inicio "por si se perdió algo más" y descubre que el botón de reembolso que mandaron era un mockup — el dinero sigue en la cuenta, y los clientes afectados ya se encontraron entre sí en Reddit.

**Qué dice / enseña:** Es contenido de marketing/promoción (no un caso real documentado) presentado como skit humorístico para ilustrar un problema real y conocido de los agentes de IA: en sesiones largas el contexto se comprime en resúmenes, y los resúmenes pueden descartar instrucciones o reglas importantes dadas anteriormente, causando errores costosos. Sobre esa base dramatizada, promociona la herramienta open source "billion-context", que busca mitigar ese problema plegando/desplegando detalle del historial de chat en vez de perderlo en un resumen con pérdida.

**Herramientas/skills que menciona:** billion-context (herramienta open source, MIT, en GitHub, corre localmente delante de la API), Claude Code, Codex, y "una larga lista de otros agentes" (sin especificar cuáles).

**Cómo aplicarlo:** Si se trabaja con agentes de IA en sesiones largas y se sospecha pérdida de contexto/reglas importantes al resumirse el historial, evaluar herramientas de gestión de contexto como la mencionada ("billion-context") que conservan el detalle original plegado en vez de descartarlo. El setup real no está en el contenido — está gateado detrás de comentar "AITOOLS" y pedirlo por DM, así que no se puede verificar en este análisis si la herramienta funciona como se describe.

---

### 132. Michael Quoc Ly — https://www.instagram.com/p/DffTssopj_1/

**Caption:** Solo necesitás 5 ediciones, no lo compliques. Si querés "des-slopear" tus ediciones hechas con IA, comentá "motion" y te mando mi skill personal de edición. #ai #claude #buildinpublic #contentcreation #claudecode

**Transcripción:** Si querés que la IA edite tus videos pero no quieras que se vea como "AI slop" (genérico/falso), estos son los únicos 5 edits que vas a necesitar, con los prompts exactos: (1) Decile a Claude que corte cualquier espacio muerto de más de 0.1 segundos, con cortes simples, sin transiciones de clip rebuscadas. (2) Decile a Claude que agregue subtítulos pero que nunca use serifs en cursiva — en cambio, que use subtítulos estilo clásico de TikTok ("TikTok Sans"). (3) Decile a Claude que agregue grabaciones de pantalla e imágenes reales pero que no las anime de forma rebuscada al entrar, sino que simplemente las ponga. (4) Decile a Claude que use solo estos formatos: pantalla completa con talking head, pantalla completa con animación de movimiento, pantalla dividida, y green screen; evitar animaciones tipo carrusel porque "grita que fue hecho con IA". (5) Si se usa animación de movimiento, decile a Claude que se mantenga en un solo estilo y evite el "kinetic movement" al que por default tiende. El autor dice usar personalmente un skill llamado "anatomy" que construye estructuras complejas, útiles como assets para videos educativos. Cierra invitando a comentar "motion" para recibir la guía completa de su setup de editor de video con IA.

**Qué dice / enseña:** Da 5 reglas concretas y específicas (no vagas) para pedirle a Claude/un agente de IA que edite video sin que el resultado se vea genérico o "AI slop": controlar el ritmo de corte, el estilo de subtítulos, cómo insertar material real (sin animaciones de entrada rebuscadas), qué formatos de plano usar, y mantener consistencia de estilo en animaciones de movimiento. El contenido real de valor adicional (su "setup guide" completo y el skill "anatomy") está gateado detrás de comentar "motion", por lo que no es accesible en este análisis.

**Herramientas/skills que menciona:** Claude / Claude Code (para editar video por prompts), subtítulos estilo "TikTok Sans", y un skill propio no público llamado "anatomy" para construir assets educativos.

**Cómo aplicarlo:** Usar las 5 reglas tal cual como instrucciones literales al pedirle a Claude que edite un video: límite de 0.1s de espacio muerto con cortes simples, subtítulos estilo TikTok sin serif cursiva, inserción directa de capturas/imágenes sin animación de entrada, restringir a 4 formatos de plano (talking head, motion full-screen, split screen, green screen) evitando carruseles, y un solo estilo de animación de movimiento consistente.

---

### 133. Charles Liu — https://www.instagram.com/p/Dfh24cUh4KF/

**Caption:** Algunos términos de diseño más que no entraron en el video: Orphan (línea huérfana de un párrafo que queda sola al inicio de la siguiente columna o página), Tinted neutral (un gris con un toque de color, para que se vea elegido y no por default), Skeleton screen (formas grises placeholder que sostienen el layout mientras carga el contenido), Ease-out (empieza rápido y frena hasta detenerse, la curva por defecto para que algo entre en pantalla), Empty state (lo que muestra una pantalla antes de tener contenido). #uidesign #uiux #webdesign #designengineering #vibecoding

**Transcripción:** Se enumeran, solo como lista de palabras (sin definiciones habladas), los siguientes términos: Kerning, Optical Center, Tabular Numbers, Layout Shift, Tracking, Optimistic Update, X-Height, Touch Target, Leading, Origin Aware Animation, OKLCH, Widow, Safe Area, Stagger, Line Length, Affordance, Combo Box, Interruptible Animation, Progressive Disclosure, Shared Element Transition. Cierra con "déjame saber qué debería hacer después". Las definiciones de estos términos probablemente se muestran como texto en pantalla (no accesible en la transcripción de audio).

**Qué dice / enseña:** Es un glosario rápido de vocabulario técnico de diseño UI/UX y "design engineering". El video en sí nombra 20 términos (sin definirlos en el audio); el caption agrega, a modo de bonus, la definición de 5 términos adicionales que no entraron en el video. No hay explicación hablada del significado de los términos del video — solo quedan los nombres.

**Herramientas/skills que menciona:** No menciona herramientas de IA; es vocabulario de diseño: kerning, tracking, leading, optical center, tabular numbers, layout shift, optimistic update, x-height, touch target, origin-aware animation, OKLCH, widow, safe area, stagger, line length, affordance, combo box, interruptible animation, progressive disclosure, shared element transition, orphan, tinted neutral, skeleton screen, ease-out, empty state.

**Cómo aplicarlo:** Usar este vocabulario para comunicarse con mayor precisión al pedirle a un agente de IA (ej. Claude) que ajuste una interfaz — por ejemplo pedir explícitamente "ease-out" en una animación de entrada, un "skeleton screen" en los estados de carga, o aplicar "progressive disclosure" en un formulario, en vez de dar instrucciones vagas como "que se vea mejor".

---

### 134. Alex Yates — https://www.instagram.com/p/Dfgr7GGPmel/

**Caption:** Deja de pedirle a Claude que tu sitio se vea "moderno y profesional". En cambio, dale sitios reales como referencia. Lista de 10 sitios para estudiar, uno por aspecto: animaciones → apple.com, onboarding → duolingo.com, diseño UI → linear.app, tipografía → pentagram.com, minimalismo → muji.com, búsqueda y filtros → airbnb.com, dirección de arte → aesop.com, dashboards → notion.com, layouts de landing page → stripe.com, micro-interacciones → framer.com. Decile a Claude que tome inspiración de esos principios de diseño y los adapte a tu propia marca. Guardá esto para tu próximo proyecto de vibecoding.

**Transcripción:** El audio repite el mismo contenido que el caption en formato de lista hablada: "Para animaciones, copiá Apple. Para onboarding, copiá Duolingo. Para diseño UI, copiá Linear. Para tipografía, copiá Pentagram. Para minimalismo, copiá Muji. Para búsqueda y filtros, copiá Airbnb. Para dirección de arte, copiá Aesop. Para dashboards, copiá Notion. Para layouts de landing page, copiá Stripe. Para micro-interacciones, copiá Framer."

**Qué dice / enseña:** Da un consejo práctico y concreto de prompting para diseño con IA (vibecoding): en vez de pedir calificativos vagos como "moderno y profesional", dar sitios web reales y específicos como referencia para cada aspecto puntual del diseño (animación, onboarding, tipografía, etc.), ya que eso le da al modelo un objetivo visual concreto en lugar de una descripción ambigua.

**Herramientas/skills que menciona:** Claude (implícito, contexto de "vibecoding"), y los 10 sitios de referencia: apple.com, duolingo.com, linear.app, pentagram.com, muji.com, airbnb.com, aesop.com, notion.com, stripe.com, framer.com.

**Cómo aplicarlo:** Al pedirle a Claude (o cualquier IA) que diseñe o mejore una interfaz, especificar algo como "tomá inspiración de [sitio X] para [aspecto Y] y adaptalo a mi marca", usando esta lista de 10 sitios como banco de referencias rápidas por categoría de diseño en lugar de descripciones genéricas.

---

### 135. Ben Aizen | Artzen Media — https://www.instagram.com/p/Dfe5OOUsRTz/

**Caption:** Comentá "SONG" para recibir las 5 canciones. Encontrar la canción correcta puede tardar más que la edición misma, así que está armando una Biblioteca de Música para creadores: cada canción de esta serie queda en un solo lugar con preview y sus links de Spotify, Apple Music y YouTube. La mayoría también abren directo en el audio de Instagram para usarlas en el próximo reel. Se agregan canciones nuevas cada episodio y se pueden sugerir canciones propias. Para sound design, comentar "SFX" por su pack de efectos de sonido. #videoediting #contentcreator #filmmaking #musicforvideo #musiclibrary

**Transcripción:** "Aquí hay 5 canciones que van a hacer que tu clip aburrido parezca una película. Sé lo difícil que es encontrar buenas canciones como creativo, así que estoy armando una librería con muchísimas buenas canciones para que nunca nos quedemos sin. Solo comentá 'song' y te mando los links de descarga, y seguime para no perderte las próximas."

**Qué dice / enseña:** Es contenido de promoción/gancho para generar comentarios y crecimiento de audiencia (engagement), no un tutorial. El reel anuncia la existencia de "5 canciones" útiles para editar video, pero el contenido real (cuáles son esas canciones) está gateado detrás de comentar "SONG" y no es accesible en este análisis — no se puede verificar ni listar las canciones reales.

**Herramientas/skills que menciona:** Una "Biblioteca de Música" propia del autor (Artzen Media) con previews y links a Spotify, Apple Music y YouTube; integración con el catálogo de audio nativo de Instagram; un pack de efectos de sonido (SFX) también gateado.

**Cómo aplicarlo:** El contenido real (las 5 canciones) no es accesible — está detrás de un comentario/DM, por lo que no se puede aplicar nada concreto de este reel más allá de la idea general: armar un banco propio de música curada por estilo/mood de edición, con preview y enlaces a las plataformas de streaming, para acelerar la elección de música en futuros videos.

---

### 136. thejacobroach — https://www.instagram.com/p/Df8O3B9qH3W/

**Caption:** "La única skill que necesitás en 2026" #meta #agency #money

**Transcripción:** "Volverte un crack en anuncios pagos es la única skill que vas a necesitar en 2026, y así se hace. Uno: entender psicología humana básica — por qué la gente compra; el algoritmo cambia siempre pero la psicología humana no. Dos: entender el poder de la creatividad — ángulos, copywriting, ofertas, todo importa; los ads de Meta viven de la creatividad. Tres: entender qué métricas importan y cuáles no; ver dónde abandona la gente y entender por qué. Y dejar de tomar decisiones por emoción: el 99% de la gente que corre ads se equivoca acá — tiene un mal día y cambia toda la campaña por eso."

**Qué dice / enseña:** 4 pilares para ser bueno en Meta Ads: (1) psicología de compra (estable, a diferencia del algoritmo), (2) la creatividad (ángulo + copy + oferta) es la palanca principal en Meta, (3) leer las métricas del embudo para ver en qué paso abandona la gente, (4) no reaccionar a un mal día — juzgar la campaña con datos de varios días, no por emoción.

**Herramientas/skills que menciona:** Meta Ads (implícito). Ninguna herramienta concreta.

**Cómo aplicarlo:** Para las 4 marcas: no apagar ni reestructurar una campaña por un solo día malo (definir de antemano una ventana mínima de evaluación, ej. 3-7 días o X gasto), y poner el esfuerzo en testear ángulos/creativos en vez de tocar la segmentación. Mirar dónde se cae el embudo (CTR del ad → vista de producto → agregar al carrito → checkout) para saber si el problema es el creativo o la página.

---

### 137. bendoescareer — https://www.instagram.com/p/Df7ehKURrLy/

**Caption:** "La skill que le enseña todo esto a Claude está en mi bio." Lista de 19 términos de animación de UI con su definición: Exaggeration (exagerar el feedback para enfatizar el momento), Origin awareness (las cosas crecen desde donde se hizo click/tap, no desde un centro arbitrario), Staggering (entrar uno después del otro, no todos juntos), Squash and stretch (se aplastan al impactar y se estiran en movimiento), Rubber banding (al tirar más allá del final se estira y vuelve al soltar), Doherty threshold (respuesta en menos de 400ms), Anticipation (un pequeño "envión" antes de la animación), Fitts's law (targets más grandes y cercanos son más fáciles de tocar), Slow in / slow out (aceleración y frenado para que no parezca robótico), Hick's law (más opciones = decisiones más lentas), Follow-through (los detalles siguen moviéndose un instante después de que frena lo principal), Arcs (moverse en arco, no en línea recta), Von Restorff effect (lo que se ve distinto se destaca), Timing (animaciones de UI de menos de 300ms), Interruptible motion (poder cambiar de idea a mitad de la animación), Secondary action (un pequeño detalle que acompaña la acción principal), Solid drawing (darle profundidad/volumen a lo plano), Frequency of use (cuanto más se usa algo, menos animación debería tener), Peak-end rule (la gente recuerda el mejor momento y el final). #uxdesign #uidesign #uianimation #designengineering #claudecode

**Transcripción:** Solo enumera en voz alta los 19 términos del caption, y cierra con "La skill que le enseña todo esto a Claude está en mi bio."

**Qué dice / enseña:** Vocabulario de 19 principios de animación de UI (mezcla de los 12 principios clásicos de animación de Disney + leyes de UX) para pedirle a un agente de IA animaciones precisas en vez de "que se vea fluido". Los más accionables: origin awareness, Doherty threshold (<400ms), timing <300ms, interruptible motion, frequency of use (menos animación en lo que se usa mucho) y peak-end rule.

**Herramientas/skills que menciona:** Una skill propia para Claude (link en la bio del autor, no verificada ni instalada). Claude Code (hashtag).

**Cómo aplicarlo:** Usar estos nombres directamente en prompts de UI para las tiendas (ej. "animación del carrito con origin awareness desde el botón, <300ms, interrumpible"). Peak-end rule aplica también fuera de la UI: cuidar especialmente el mejor momento y el final del checkout/unboxing y el cierre de cada ad. Ya cubierto en buena parte por las skills `impeccable` y `motion-effects`; no hace falta instalar la skill del autor.

---

### 138. Charles Liu — https://www.instagram.com/p/Df2jIVJxcTM/

**Caption:** "Dale esto a tu agente de IA: seguí estas reglas de animación en cada UI que armes:" Entradas: arrancar desde `scale 0.97` con opacidad 0, nunca desde scale 0. Botones: `button:active { scale: 0.97 }` con `transition: scale 150ms ease-out`. Contraseña incorrecta: sacudir el campo (translateX 0, -10, 10, -6, 6, -3, 0px en 360ms) además de ponerlo en rojo. Steppers: deslizar el paso siguiente desde la dirección en la que se avanza en vez de crossfade. Acordeones: `:root { interpolate-size: allow-keywords }` para que `height: auto` se anime suave. Cosas que se mueven: animar `transform`, nunca `top`/`left`. Cambios de tema: apagar transiciones durante el cambio con `.theme-switching * { transition: none !important }`. Tooltips: demorar solo el primero; con uno abierto, los siguientes aparecen al instante. Flicks y drags: al soltar, pasar a un spring que conserve la velocidad (`animate(y, 0, { type: "spring", duration: 0.5, bounce: 0, velocity })`) en vez de una transición de duración fija. Carruseles: pasado cualquiera de los extremos, resistencia que crece cuanto más se tira, y vuelta con spring. #uianimation #webdesign #css #designtips #vibecoding

**Transcripción:** Repite las 10 reglas del caption en voz alta con el porqué de cada una (ej. "el acordeón salta porque height auto no se puede animar", "cambiar de tema puede disparar todas las transiciones a la vez y se ve glitcheado", "esperar cada tooltip se siente lento").

**Qué dice / enseña:** 10 reglas concretas de microinteracción, con valores exactos y CSS/JS listo para copiar, pensadas para pegar en el archivo de reglas del agente (CLAUDE.md) y que cada UI generada las respete.

**Herramientas/skills que menciona:** CSS (`interpolate-size`, `:active`, `transform`), Motion/Framer Motion (`animate` con spring y `velocity`). Ninguna skill externa.

**Cómo aplicarlo:** Pegar la lista tal cual en el CLAUDE.md de los proyectos de las tiendas (Shopify themes / landings). Las más útiles para e-commerce: botón "agregar al carrito" con `scale(0.97)` al presionar, campos de checkout con shake al error, stepper de checkout que desliza, acordeones de FAQ/envíos con `interpolate-size`, carrusel de producto con rubber band.

---

### 139. Quentin | AI & Marketing — https://www.instagram.com/p/DfzuYnpocEi/

**Caption:** "Comentá CHECK y te mando por DM la checklist de 20 puntos y los 5 prompts. Tu sitio hecho con IA se ve terminado en el homepage, y después sale sin página 404, sin meta descriptions y con formularios que fallan en silencio." #claude #ai #artificialintelligence #digitalmarketing #vibecoding

**Transcripción:** Sin narración: el audio es solo una canción de fondo (con letra), no hay contenido hablado.

**Qué dice / enseña:** El único contenido real es el del caption: 3 fallas típicas de un sitio hecho con IA que "parece terminado" — no tiene página 404, no tiene meta descriptions, y los formularios fallan sin avisar (el usuario envía y no pasa nada, ni error ni confirmación). La checklist de 20 puntos y los 5 prompts están gateados detrás de comentar "CHECK" (no se siguió).

**Herramientas/skills que menciona:** Claude (hashtag). Checklist y prompts gateados por DM.

**Cómo aplicarlo:** Antes de publicar una landing de cualquiera de las marcas, revisar a mano esos 3 puntos: que exista una 404 propia, que cada página tenga meta title/description, y probar cada formulario de punta a punta (envío real, mensaje de éxito y de error, que el mail/lead llegue de verdad). Sumado a `vibecoding-launch-checklist`.

---

### 140. Nunes — https://www.instagram.com/p/Dfx0Zk2qvrU/

**Caption:** "8 tipos de loader que TENÉS que conocer como diseñador UX." #business #agency #design #entrepreneur #webdesign

**Transcripción:** "Skeleton loader, barra de progreso, pull to refresh, spinner, loader pulsante, loader en botón, infinite scroll loader, loader de pantalla completa. Estas son 8 animaciones de carga que necesitás conocer como diseñador UX. Seguime para más."

**Qué dice / enseña:** Catálogo visual de 8 tipos de indicador de carga, con su nombre: skeleton, progress bar, pull-to-refresh, spinner, pulsing, button loader (el botón mismo muestra que está procesando), infinite scroll loader y full-screen loader. No explica cuándo usar cada uno; es vocabulario.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Usar el nombre exacto al pedirle a un agente un estado de carga. Para e-commerce: skeleton en grillas de productos, button loader en "agregar al carrito"/"pagar" (evita doble click mientras procesa), progress bar en checkouts de varios pasos; evitar el full-screen loader y el spinner genérico (ya marcado como señal de AI slop en `vibecoding-launch-checklist`).

---

### 141. ASAP*DIGITAL — https://www.instagram.com/p/Dfz5VPeFH4w/

**Caption:** "Un dashboard de tienda, rediseñado en vivo desde AI slop, un principio a la vez: organización, composición, proporción, jerarquía, dirección, profundidad. Dashboard de demo con datos de ejemplo, armado para este video. Video hecho en código, voz generada con IA." Link en bio → asap-digital.dev

**Transcripción:** "Así se ve el AI slop. Todo grita, así que nada se lee. Arreglémoslo, un principio a la vez. Organización: cortar todo lo que no ayuda al lector. Composición: cada bloque sobre la misma grilla de 12 columnas. Proporción: una sola escala de espaciado, una escala tipográfica, un radio de esquina. Jerarquía: un número manda y el resto da un paso atrás. Dirección: una tipografía, un color de acento, un tono. Profundidad: vidrio esmerilado para separar capas, así el color no tiene que hacerlo. Las mismas reglas valen en el teléfono. Mismos datos, y ahora se pueden leer."

**Qué dice / enseña:** Método de 6 pasos en orden para limpiar una interfaz generada por IA: organización (sacar lo que sobra) → composición (grilla de 12 columnas) → proporción (una escala de espaciado, una tipográfica, un solo radio) → jerarquía (un dato protagonista) → dirección (una fuente, un acento, un tono) → profundidad (capas con blur en vez de con colores). Además, el reel en sí es un ejemplo de formato: "antes/después" en vivo, un principio por corte, video hecho en código con voz IA.

**Herramientas/skills que menciona:** Video hecho en código (tipo HyperFrames/Remotion) con voz generada por IA; servicio propio asap-digital.dev (no verificado).

**Cómo aplicarlo:** (1) Usar los 6 pasos como prompt de revisión para cualquier dashboard o landing generada por Claude. (2) Formato de reel/ad reutilizable: "esto es [X] mal hecho → lo arreglamos en N pasos, uno por corte" — en las marcas sirve para before/after (ej. Glow Run, Denti, Fotito) con un principio/beneficio por plano.

---

### 142. Jayant — https://www.instagram.com/p/Df0FrLejH4b/

**Caption:** "¿Por qué vibra mi teléfono? 😳 'Cincuenta.' '¿Cincuenta qué?' 'Reels.' Editados, subtitulados, listos para revisar. Decí go y quedan programados seis por día hasta el domingo. Aprende de cada post qué funciona, así los próximos cincuenta salen mejor. Todo a través de un conector custom: Ootto. Comentá SETUP y te mando el setup y los prompts exactos." #claudeai #ootto #contentcreator #aitools #3danimation

**Transcripción:** Diálogo entre un humano y "Claude" como personaje animado en 3D: "Claude, mi teléfono estuvo vibrando todo el día, ¿qué pasa?" — "Resolví nuestro problema." — "¿Qué problema?" — "El que mencionaste ayer." — "Me estoy volviendo loco, ¿me decís exactamente?" — "50." — "¿50 qué?" — "Reels. Editados, subtitulados, listos para tu revisión. Decí go y los programo para el resto de la semana." — "¿Qué?" — "Seis por día hasta el domingo." — "¿Pero cómo publicás directo en Instagram y YouTube, y cómo sacás las analíticas?" — "Ootto, el conector que me diste. Aprende de cada post qué funciona y los próximos 50 salen mejor." — "¿Y entonces para qué me necesitás?" — "Para decir go." — "Go." Cierra con el CTA de comentar SETUP.

**Qué dice / enseña:** Ad de herramienta con formato de mini-sketch: dos personajes (humano + la IA personificada), diálogo cortado en réplicas de 1-3 palabras ("50." "¿50 qué?" "Reels."), una revelación escalonada (cada respuesta suma un beneficio: editados → programados → aprende solo) y un remate cómico ("¿para qué me necesitás?" — "para decir go") que deja el beneficio central como chiste. El producto (Ootto) recién se nombra como respuesta a la objeción "¿cómo hacés eso?".

**Herramientas/skills que menciona:** Ootto (conector custom para Claude que publica en Instagram/YouTube y lee analíticas — no verificado, no instalado). Setup/prompts gateados detrás de "SETUP" (no se siguió).

**Cómo aplicarlo:** Plantilla de drama/sketch ad para las marcas: abrir con una situación misteriosa ("¿por qué me escribe todo el mundo?"), revelar el beneficio de a pedacitos en réplicas cortísimas, meter el nombre del producto como respuesta a la objeción, y cerrar con un remate que resuma el beneficio. Ej. para Fotito: "¿Por qué mi vieja está llorando?" — "Las fotos." — "¿Qué fotos?" — "Las del viaje. Impresas." Se puede hacer con personajes 3D/IA en Higgsfield (pedir presupuesto antes de gastar créditos).

---

### 143. Gamitofx • Motion Video Editor — https://www.instagram.com/p/DfzhhR5FA4A/

**Caption:** "Misma app. Mismas pantallas. Solo cambió el movimiento. 1. Easing: cambiar linear por un spring. 2. Stagger: que cada elemento llegue en su propio tiempo. 3. Lo chiquito: un poco de overshoot, un toque de motion blur, y un sonido que cae justo con el movimiento. Los valores del spring están en pantalla para que los pruebes hoy. ¿Querés que tu producto se mueva así? Mandame EDIT." #motiondesign #uianimation #uidesign #productdesign #saas

**Transcripción:** "Tres detalles que hacen que una animación de UI se sienta premium. 1. Easing: el movimiento lineal se siente robótico, un spring se siente vivo. 2. Stagger: no muevas todo a la vez, que cada elemento llegue en su propio tiempo. 3. Lo chiquito: un poco de overshoot, un toque de motion blur y un sonido que cae con el movimiento. Misma app, mismas pantallas, solo mejor movimiento. ¿Querés que tu producto se mueva así? Mandame edit."

**Qué dice / enseña:** Formato comparativo "misma cosa, solo cambió X" (lado a lado o antes/después) para mostrar el valor de un servicio de motion design, más 3 detalles concretos: spring en vez de linear, stagger, y micro-detalles (overshoot, motion blur, SFX sincronizado). Los valores del spring se muestran en pantalla (no legibles en el análisis de audio).

**Herramientas/skills que menciona:** Ninguna; servicio propio de motion design (CTA "EDIT" por DM, no se siguió).

**Cómo aplicarlo:** (1) Para videos de producto en código (HyperFrames/motion-effects): pedir spring + stagger + overshoot + SFX sincronizado. (2) El formato "mismo X, solo cambió Y" sirve como hook de ad: "Misma foto. Mismo celular. Solo cambió el papel." (Fotito) o "Misma remera, solo cambió el diseño" (Ink-ia).

---

### 144. John — https://www.instagram.com/p/DZWhSp4tw-q/

**Caption:** "Claude Code Opus 4.8 dentro de Shopify es una locura" #ecommerce #shopify #aibusiness #dropship #claude

**Transcripción:** "Ahora podés conectar Claude y Shopify y el resultado puede liquidar a los fundadores de e-com. Podés correr A/B tests ilimitados, hacer tiendas con imágenes de producto hechas con IA, todo dentro de una nueva plataforma de tiendas impulsada por Claude. Te muestro cómo armarlo en 30 segundos: escribí este link acá, subí tu producto y decile 'hacé una página de producto de alta conversión'. Esta tienda la hice antes, tardé unos 10 minutos y tiene bundles, upsells y sobre todo no parece AI slop. Cuando tu tienda gana tracción desbloqueás esto: la IA creó cientos de variantes de mi tienda, las testeó contra clientes reales y mi tasa de conversión subió 3,2%, sin que yo hiciera nada. Y ni siquiera necesitás Shopify, porque tiene todo un backend con analíticas, productos y las integraciones que usaba. Todos los que conozco que están ganando en e-com se están pasando a esto. Creo que es el fin de Shopify. Comentá 'Boris' y te mando el link."

**Qué dice / enseña:** Es un ad/afiliado de una plataforma de tiendas con IA (no se nombra en el audio; link gateado tras comentar "Boris", no se siguió). Afirmaciones no verificables: "Opus 4.8" (no es un modelo real conocido), "+3,2% de conversión", "fin de Shopify". Lo rescatable es la idea de usar IA para generar y A/B testear variantes de página de producto contra tráfico real, y la estructura del ad: hook alarmista ("puede liquidar a los fundadores") → demo en 30 s → prueba con número → "todos los que conozco se están pasando" → CTA.

**Herramientas/skills que menciona:** Claude + Shopify (integración genérica), una plataforma de tiendas "impulsada por Claude" sin nombre verificable.

**Cómo aplicarlo:** No migrar nada por este reel. Sí tomar la idea de testear variantes de página de producto de forma sistemática (con la integración real de Shopify o con apps de A/B testing conocidas). Como referencia de copy de ad, la secuencia "amenaza/novedad → demo rápida → número de prueba → prueba social de pares → CTA" es reutilizable, pero con números propios reales.

---

### 145. Joe — https://www.instagram.com/p/Dfvvp0DtB_W/

**Caption:** "15 formas en que hackean tu app vibe-codeada. ¿A cuántas está expuesta la tuya? Comentá SECURITY y te mando el prompt que revisa tu app por las 15." #vibecoding #cybersecurity #appsecurity #webdevelopment #ai

**Transcripción:** "Ah, qué lindo, vibe-codeaste una app. ¿Y si pongo un script en mi nombre de usuario? ¿Si cambio el número en tu URL? ¿Si escribo /admin? ¿Si abro DevTools y me llevo tu API key? ¿Si le digo a tu IA que ignore sus propias instrucciones? ¿Si me hago admin al registrarme? ¿Si cambio el precio antes del checkout? ¿Si le mando a tu app un 'pago exitoso' falso? ¿Si clickeo 'canjear' 100 veces a la vez? ¿Si pido -1 unidades y me devuelven plata? ¿Si hago fuerza bruta a tu código de login de 6 dígitos? ¿Si subo un archivo que no es una foto? ¿Si encuentro tu .env en el historial de git? ¿Si llamo a tu endpoint de IA 10.000 veces? ¿O si consulto toda tu base de datos desde la consola del navegador? No me malinterpretes, no voy a hacer nada de esto, pero hay gente que sí. Si querés el prompt para auditar tu código por estas 15, comentá security."

**Qué dice / enseña:** 15 vectores de ataque concretos en apps hechas con IA: XSS en campos de usuario, IDOR (cambiar ID en la URL), /admin sin proteger, API key expuesta en el frontend, prompt injection, escalada de privilegios en el registro (mandar `role: admin`), precio manipulado desde el cliente, webhook de pago falsificado (sin verificar firma), race condition en canjes (100 clicks simultáneos), cantidades negativas, fuerza bruta de códigos OTP de 6 dígitos, upload de archivos sin validar tipo, `.env` en el historial de git, abuso de endpoint de IA sin rate limit, base de datos consultable desde la consola (RLS apagado). El formato también es un buen hook: segunda persona + preguntas rápidas en cadena.

**Herramientas/skills que menciona:** Prompt de auditoría gateado tras "SECURITY" (no se siguió).

**Cómo aplicarlo:** Ya casi todo está en `vibecoding-launch-checklist`; se sumaron los que faltaban (precio/cantidad validados en servidor, firma de webhooks de pago, race conditions en canjes/cupones, rol no asignable desde el registro, OTP con límite de intentos, validación de uploads, prompt injection). Muy relevante para cualquier tienda o app propia de las marcas con cupones o checkout custom.

---

### 146. Roman Khaneichuk — https://www.instagram.com/p/DfwuUDyRPTe/

**Caption:** "No descargues el stream de GTA 6 la noche del lanzamiento. Todos los clippers lo van a hacer y todos van a llegar tarde. El 19 de noviembre sale solo para PlayStation y Xbox; PC sigue sin fecha, así que millones de jugadores pasan la semana de lanzamiento viendo jugar a otros, en clips. Todos los clippers van a hacer lo mismo: esperar a que suban el stream completo, descargarlo y que una IA lo escanee. Para entonces los mismos momentos ya están en todos los feeds. Así que armé lo contrario con Claude Code, en una carpeta: 1) streamlink graba el stream apenas arranca, 2) el chat de Twitch se lee de forma anónima (sin cuenta ni token), 3) un script cuenta mensajes cada 10 segundos y marca los picos, 4) ffmpeg corta 30 segundos alrededor de cada pico, 5) whisper genera los subtítulos. streamlink, ffmpeg y whisper son gratis. La única trampa honesta: solo funciona mientras están en vivo. Comentá CLIP y te mando todo el build." #gta6 #claudecode #claude #clipping #twitch

**Transcripción:** Mismo contenido que el caption, narrado: arranca con "no descargues el stream de GTA 6, todos los clippers lo van a hacer y van a llegar tarde", da el contexto (el juego más pre-vendido, sin versión de PC → la demanda de clips se dispara), explica el error común (esperar el VOD completo) y presenta la alternativa en vivo, con la aclaración honesta de que no sirve para streams ya terminados. Cierra con CTA "comentá clip".

**Qué dice / enseña:** (1) Pipeline gratuito de clipping automático: grabar en vivo con streamlink → medir picos de mensajes del chat cada 10 s como señal de "momento viral" → cortar 30 s con ffmpeg → subtítulos con whisper. (2) Estructura de guion muy sólida: hook contrarian/negativo ("no hagas X") → por qué ahora (evento con fecha) → error de la mayoría → la alternativa → limitación honesta ("one honest catch") que suma credibilidad → CTA.

**Herramientas/skills que menciona:** Claude Code, streamlink, ffmpeg, whisper, chat de Twitch (lectura anónima). Build completo gateado tras "CLIP" (no se siguió).

**Cómo aplicarlo:** El patrón "el chat/los comentarios como detector de picos" sirve para encontrar los momentos más fuertes de un live o video largo propio y recortarlos como ads/UGC. El guion es una plantilla reutilizable para ads de las marcas: "No compres [X] para [fecha/evento]. Todos lo van a hacer y [consecuencia]. Hacé esto en cambio… [limitación honesta]." Atar el ad a un evento con fecha (Día de la Madre, Black Friday, Navidad) da el "por qué ahora".

---

### 147.
## Julian Xu | AI, Automations & UGC — https://www.instagram.com/p/DgK7faiz3Qw/

**Caption:** Comment "UNSLOP" to unslop any vibecoded website! 🔥

**Transcripción:** "Claude, ¿qué es este AI slop? ¿Para esto te pago? Matá el gradiente morado, sacá los brillos radiales, tirá las gradient tags, cortá las badges de más, dejá máximo dos CTAs principales, sacá los emojis, elegí una tipografía legible, dejá el copy con los beneficios, cambiá el relleno por valores específicos, quedate con un solo color de acento, poné el espaciado en una grilla de 4 puntos, usá el tamaño de tipografía para mostrar qué importa, dale más espacio al visual principal, estandarizá el radio de esquina, usá el glassmorphism con criterio, hacé que cada card se escanee fácil, usá movimiento para marcar qué es interactivo, y por último usá Higgsfield para generar assets premium." Comentá "slop" y mando la skill para arreglar cualquier sitio vibecodeado.

**Qué dice / enseña:** Checklist de ~16 correcciones puntuales para "unslopear" un sitio vibecodeado, en forma de regaño directo a Claude: eliminar gradiente morado/brillos radiales/badges de más, limitar a 2 CTAs, sacar emojis, tipografía legible, copy con beneficios reales, espaciado en grilla de 4pt, un solo color de acento, radio de esquina consistente, glassmorphism con criterio (no en todo), y usar el movimiento específicamente para señalar qué es interactivo (no decorativo).

**Herramientas/skills que menciona:** Higgsfield (para assets premium). Skill de "unslop" gateada tras comentar "slop" (no se siguió).

**Cómo aplicarlo:** Prácticamente todo el checklist ya está cubierto en `vibecoding-launch-checklist` (sección 7, señales de AI slop) y la regla de "4-point grid" + "un solo color de acento" + "radio de esquina estandarizado" se suman ahí. El punto de "usar movimiento para señalar qué es interactivo" (no decoración gratuita) refuerza lo que ya dice `web-app-animations`.

---

### 148.
## Charles Liu — https://www.instagram.com/p/DgQVFa-RMeZ/

**Caption:** Give this to your AI agent: 10 more design rules for every UI you build — botones que se desactivan mientras envían (y cambian de label) para que un doble click no mande el form dos veces; hit area de 44px en íconos chicos con un pseudo-elemento (`position: absolute; inset: -10px`); el tema oscuro se fija en un script bloqueante en el `<head>` para que la página nunca parpadee con el tema equivocado al refrescar; `aspect-ratio` (o width/height) en toda imagen para que la página no salte al cargar; inputs envueltos en un `<form>` con `onSubmit` para que Enter los mande; a cualquier elemento con `id` darle `scroll-margin-top` igual a la altura del header fijo para que los anchors no queden tapados; validar en blur o submit, nunca en cada tecla, y solo revalidar en vivo una vez que el campo ya mostró un error; cuando un request falla, mostrar qué pasó y un botón de reintentar, nunca un spinner infinito o pantalla en blanco; pausar el timer de un toast al pasar el mouse o si la pestaña está oculta; agregar imagen Open Graph (1200×630) para que el link muestre preview al compartir.

**Transcripción:** Un botón que se puede clickear dos veces puede mandar el formulario dos veces, así que desactivalo mientras se envía. Los íconos chicos pueden ser difíciles de tocar en el celular, así que agrandá el área de toque en píxeles. Si el modo oscuro parpadea al refrescar, fijá el tema antes de que pinte. Las imágenes pueden generar salto de layout mientras cargan, dales un aspect-ratio para reservar el espacio. Apretar Enter debería mandar el formulario; si no lo hace, envolvé los inputs en un tag `form`. Los anchor links pueden esconder el título debajo de un header fijo: agregá scroll-margin-top para arreglarlo. No mostrés errores mientras la persona todavía está tipeando, validá recién cuando se va del campo. Cuando un request falla, un spinner puede girar para siempre: poné un estado de error con botón de reintentar. Los toasts pueden desaparecer mientras todavía los estás leyendo, así que pausá el timer al pasar el mouse. Y antes de compartir el link, agregá una imagen Open Graph para que muestre preview.

**Qué dice / enseña:** Segunda tanda de reglas de UI del mismo creador que ya está citado en `web-app-animations` (posts #84 y #138): esta vez son 10 reglas de robustez/feedback de interfaz (no de motion puro) con el detalle técnico exacto para implementarlas (atributo CSS, pseudo-elemento, dónde poner el script bloqueante).

**Herramientas/skills que menciona:** Ninguna skill de terceros — son patrones de HTML/CSS/JS estándar para pegar directo en el código o en el `CLAUDE.md` de un proyecto.

**Cómo aplicarlo:** Se suman a la sección "Reglas y código listos para pegar en el CLAUDE.md" de `web-app-animations` (ya tenía 10 reglas del mismo creador; ahora son 20 en total) — especialmente útiles como lista de verificación de UX antes de dar por terminado un formulario o flujo de datos.

---

### 149.
## David Feldman — https://www.instagram.com/p/DgOXXIOtR2O/

**Caption:** Here are 10 design tips for better UX and UI. Save this video for your next project.

**Transcripción:** Pulso para confirmar éxito: no digas solamente "guardado", hacé que se sienta. Expandí el mismo elemento, no lo reemplaces: que crezca para que el ojo nunca lo pierda. Crossfade de íconos con blur: un cambio brusco se ve como un glitch, pero un blur se ve como un morph. Rubber band más allá del borde: que pare en seco se siente roto, la resistencia se siente real. Revelá con máscaras: el fade está bien, pero un wipe se siente como una entrada real. Dale foco de a uno: si todo grita, nada se escucha — apagá el resto. Frecuencia de uso: cuanto más se usa algo, menos debería animarse. Ley de Fitts: grande y cerca le gana a chico y lejos, siempre. Ley de Hick: cada opción de más frena a la gente, cortá el menú. Umbral de Doherty: respondé en menos de 400 milisegundos o se siente roto. Guardate esto para tu próximo proyecto.

**Qué dice / enseña:** 10 principios de animación de UI con un ejemplo concreto cada uno: (1) "pulse to confirm" — un pulso visual al confirmar una acción, no solo texto; (2) "expand, don't swap" — crecer el mismo elemento en vez de reemplazarlo por otro, para no perder la referencia visual; (3) crossfade con blur en vez de corte seco al cambiar un ícono (se lee como "morph", no como glitch); (4) rubber band (resistencia) al pasar un límite, en vez de frenar en seco; (5) revelar con máscaras/wipe en vez de solo fade, para que se sienta una entrada real; (6) dar foco a un solo elemento por vez y atenuar el resto; (7) frecuencia de uso inversamente proporcional a cuánto se anima; (8) Ley de Fitts, (9) Ley de Hick y (10) Umbral de Doherty (<400ms) como leyes de UX aplicadas a animación.

**Herramientas/skills que menciona:** Ninguna — son principios de diseño/animación, no herramientas.

**Cómo aplicarlo:** Overlap directo con `web-app-animations` (que ya cita Fitts, Hick y Doherty de otro post): sumar acá los 5 principios nuevos — pulse-to-confirm, expand-don't-swap, crossfade-con-blur-para-morph, rubber band y reveal-con-máscaras — como técnicas concretas de "qué animación usar" para cada caso (confirmación, cambio de ícono, límite de scroll/drag, transición de entrada).

---

### 150.
## Tom | AI Tools — https://www.instagram.com/p/DgKcYEyNS7w/

**Caption:** Claude just dropped Claude apps and this is big news. #ai #claude

**Transcripción:** Claude acaba de lanzar Claude Apps, y es una noticia grande. Cualquier cosa que Claude te arme en un chat ahora se puede instalar como una app real en la computadora. Por ejemplo, le podés pedir a Claude que te arme un teleprompter que flote sobre las otras ventanas mientras grabás. Claude lo construye, hacés click derecho, "Instalar como app", y listo: ahora tiene su propia ventana, su propio ícono, y se abre desde el dock o el menú de inicio como cualquier otra app. Pero la parte que casi nadie nota es que no son solo widgets chicos: pueden mandar notificaciones, correr con atajos de teclado y, si se lo permitís, ejecutar programas y modificar tus archivos. Así que ya no estás haciendo juguetes, estás haciendo herramientas reales. Y lo mejor es que funciona en Mac y Windows, y está saliendo en beta en todos los planes, incluso el gratis. Lo único a tener cuidado: Anthropic no revisa estas apps antes de instalarlas, así que solo dale acceso completo a apps en las que confiés de verdad.

**Qué dice / enseña:** Anuncio de la función "Claude Apps": cualquier artefacto/herramienta que Claude construye en un chat se puede instalar como app de escritorio nativa (ícono, ventana propia, dock/menú de inicio) en Mac y Windows, en beta en todos los planes. Puede mandar notificaciones, correr con atajos de teclado, y — si se le da permiso — ejecutar programas y tocar archivos del sistema. Advertencia explícita: Anthropic no audita estas apps antes de instalarlas, así que solo dar acceso completo a las que uno mismo construyó o en las que confía.

**Herramientas/skills que menciona:** Claude Apps (feature nativa de Claude, no una skill de terceros).

**Cómo aplicarlo:** Nota informativa sobre una función de la plataforma, no da un patrón reusable para una skill propia. Relevante para el propio setup: cualquier artefacto hecho con Claude Code se podría instalar como app de escritorio; vale la pena tenerlo en mente para herramientas internas de uso repetido (ej. un dashboard propio, un teleprompter), con la misma precaución de la advertencia sobre revisar qué permisos se le dan.

---

### 151.
## Tonyshev | Vídeos con IA — https://www.instagram.com/p/DgCqH9_gH5b/

**Caption:** 127.000 reproducciones con un solo reel, en una cuenta recién creada. La clave: pedirle el guion a Claude en dos mensajes en vez de uno. Primero: "Este es mi tema. Buscá 10 problemas de este tema que preocupen a la gente y, para cada uno, inventá una pregunta potente que dé ganas de ver el video hasta el final." Segundo: "Elegí la pregunta más potente y escribí un guion de 30 segundos. La primera frase tiene que enganchar, después explicá con palabras sencillas y terminá con una pregunta para los comentarios." Antes de grabar, comprobar que otros creadores ya hayan conseguido vistas con ese tema (si no hay ejemplos, pasar a la siguiente de las 10 preguntas).

**Transcripción:** ¿De dónde salen 127.000 vistas en una cuenta nueva? En parte, por cómo se lo pedís a Claude. Pedirle el guion en un solo mensaje ("inventate un reel viral") da un guion aburrido que le serviría a cualquiera. Mejor en dos pasos: primero, "este es mi tema, buscá 10 problemas que preocupen a la gente y para cada uno inventá una pregunta potente que dé ganas de ver el video hasta el final" — ya con eso hay 10 preguntas. Segundo mensaje: "elegí la más potente y escribí un guion de 30 segundos: la primera frase tiene que enganchar, explicá simple, terminá con una pregunta para los comentarios." Antes de grabar, chequear que otros creadores ya hayan conseguido vistas con ese tema; si no hay videos así, pasar a la siguiente de las 10 preguntas.

**Qué dice / enseña:** Workflow de 2 mensajes para generar la idea del guion (no la estructura de edición, sino la ideación): mensaje 1 pide 10 preguntas-problema sobre un tema (no 1 guion directo); mensaje 2 elige la más fuerte y recién ahí pide el guion de 30s con hook/explicación simple/pregunta de cierre. Paso de validación previo a grabar: buscar si ya hay creadores con views en ese tema puntual — si no hay evidencia, descartar esa pregunta y probar la siguiente de las 10 antes de filmar.

**Herramientas/skills que menciona:** Claude (prompting en 2 mensajes), edición del propio video también hecha con Claude (mencionado al cierre, sin detalle de cómo).

**Cómo aplicarlo:** Técnica de ideación+validación para sumar a `reel-script-writer`: en vez de pedir "un guion viral" de una, pedir primero una lista de preguntas-problema sobre el tema, elegir la más fuerte, y validar con evidencia externa (¿otros ya tuvieron views con esto?) antes de invertir tiempo en grabar.

---

### 152.
## Arshan Adili — https://www.instagram.com/p/DgGxg_lyVjo/

**Caption:** Make sure your app doesn't break when doing these #app #startup #vibecoding

**Transcripción:** Ya codeaste la app. ¿Pero qué pasa si aprieto "atrás" durante el checkout? Pongo un emoji en mi nombre de usuario. Pego una bio de 5.000 palabras. Activo modo avión a mitad de una subida de archivo. Roto el teléfono. Agrando muchísimo el tamaño de letra. Cambio a modo oscuro. Toco "registrarme" dos veces. Dejo el email vacío. Mi contraseña es solo un espacio. Lo abro en un iPhone plegado. Niego todos los permisos. Me registro con Apple y oculto mi email. Cierro a la mitad del onboarding. Cambio mi zona horaria. Cambio el teléfono a árabe. Tengo conexión lenta. Borro mi cuenta y me registro de nuevo. Inicio sesión en dos teléfonos a la vez.

**Qué dice / enseña:** Checklist de ~18 edge cases manuales para probar antes de lanzar una app, agrupados en: navegación (botón atrás durante checkout), inputs maliciosos/extremos (emoji en username, bio gigante), conectividad (modo avión a mitad de upload, conexión lenta), accesibilidad/dispositivo (rotar pantalla, tamaño de letra enorme, modo oscuro, pantalla plegable, idioma RTL como árabe), formularios (doble submit, campo vacío, password de un solo espacio), permisos y auth (negar todos los permisos, Sign in with Apple ocultando el email), abandono de flujo (salir a mitad del onboarding), estado (cambio de zona horaria, borrar cuenta y re-registrarse, sesión en dos dispositivos a la vez).

**Herramientas/skills que menciona:** Ninguna — es un checklist manual de QA, no una herramienta.

**Cómo aplicarlo:** Encaja como sección nueva de QA manual pre-lanzamiento en `vibecoding-launch-checklist` (el checklist existente cubre seguridad/pagos/legal pero no tenía una lista de casos borde de UX/input a probar a mano antes de dar el visto bueno).

---

### 153.
## Omer Sastim — https://www.instagram.com/p/DgDXa0NucAv/

**Caption:** Are you using Claude to make things?

**Transcripción:** Para la gente que usa Claude Code: muchos ya saben que puede controlar el navegador, pero eso gasta mucho uso si hace todo paso a paso. En cambio, se le puede pedir que genere un script de Python que haga la tarea (en este caso, postear automáticamente en TikTok Shop): el script abre su propio navegador y controla todo él solo, sin que Claude tenga que ir guiando cada click. Lo mismo sirve para generar imágenes con ChatGPT de forma automática, o cualquier proceso repetitivo que normalmente se haría controlando paso a paso el navegador con Claude Code. Pedirle a Claude que lo resuelva con un script en vez de hacerlo él mismo paso a paso ahorra uso/consumo en cualquier proceso repetitivo.

**Qué dice / enseña:** En vez de que Claude Code controle el navegador paso a paso para una tarea repetitiva (lo cual consume mucho uso/tokens por cada click), pedirle que genere un script (ej. Python + una librería de automatización de browser) que haga la tarea de punta a punta por su cuenta. El script corre solo, sin que Claude tenga que ir narrando cada paso, así que una tarea que se repite (postear en una plataforma, generar imágenes en lote) sale mucho más barata en uso.

**Herramientas/skills que menciona:** Claude Code (control de browser nativo vs. generar un script que lo controle), TikTok Shop (ejemplo de uso), ChatGPT (ejemplo de generación de imágenes en lote).

**Cómo aplicarlo:** Idea de workflow para ahorrar consumo de Claude Code: cuando una tarea de browser es repetitiva (no exploratoria), pedirle a Claude que la resuelva escribiendo un script de automatización en vez de operar el navegador él mismo paso a paso cada vez.

---

### 154.
## The Glide Studio — https://www.instagram.com/p/DgAgJPJhj-K/

**Caption:** How do you close this? A popup is a guest, so show it the door. Three small fixes, same screen. Send this to your designer.

**Transcripción:** ¿Cómo cerrás esto? ¿Siquiera se ve la cruz? La cruz es tenue y chiquita, y tocar en cualquier otro lado no hace nada. 1) Un botón de cerrar que se vea y se pueda tocar con el pulgar. 2) Tocar afuera del popup lo cierra. 3) Deslizar hacia abajo o apretar "atrás" también lo cierra. Un popup es un invitado: siempre dejale una salida.

**Qué dice / enseña:** 3 reglas mínimas para que cualquier popup/modal sea cerrable sin fricción: (1) botón de cerrar visible y con área de toque real (no una cruz chica y tenue), (2) tocar fuera del popup lo cierra, (3) swipe-down o botón "atrás" del sistema también lo cierra. El framing ("un popup es un invitado, dale una salida") es el criterio general: nunca un modal sin forma obvia de salir.

**Herramientas/skills que menciona:** Ninguna — son 3 reglas de interacción, no una herramienta.

**Cómo aplicarlo:** Se suma a `web-app-animations`/transiciones de UI como regla de modales y popups: siempre 3 formas de cerrar (botón visible + tap-outside + swipe-down/back), nunca depender de una sola cruz chica.

---


### 155.
## Nunes (@lnunesdesigns) — https://www.instagram.com/p/Dgpg1taBhM6/

**Caption:** "El número 11 es el más subestimado."

**Transcripción:** 10 cosas para que tu app se sienta asquerosamente rápida, cada vez más de nicho. Usá skeleton loaders en vez de spinners: mostrá la forma del contenido mientras carga y la espera se siente más corta. Usá updates optimistas: cuando alguien toca "like" o "enviar", cambiá la pantalla al instante y sincronizá en segundo plano. Mostrá primero los datos en caché: abrí la app en lo que vio la última vez y refrescalo rápido por detrás. Agregá blur placeholders a tus imágenes: siempre hay algo en pantalla, nada aparece de golpe. Hacé debounce de la búsqueda y cancelá requests viejos: los resultados viejos nunca deben pisar a los nuevos. Virtualizá las listas largas: renderizá solo lo que está en pantalla y mil filas scrollean como diez. Serví formatos de imagen modernos al tamaño correcto: un celular nunca debería bajar una foto de tamaño desktop. Prefetch en hover o en touch start: la próxima pantalla ya está cargando antes de que termine el tap. Precargá tus fuentes y usá un fallback del mismo tamaño: el texto nunca salta cuando llega la fuente real. Disparar acciones en pointer down, no en click: ahorrás unos 100 milisegundos en cada tap y nadie sabe explicar por qué se siente mejor. Esas fueron 10. La número 11 es la más de nicho: que otro haga las 10 por vos, link en la bio.

**Qué dice / enseña:** Checklist de 10 técnicas de performance percibida: (1) skeleton en vez de spinner; (2) optimistic updates en like/send; (3) mostrar caché primero y revalidar en background; (4) blur placeholder en imágenes; (5) debounce de búsqueda + cancelar requests viejos para que no pisen a los nuevos; (6) virtualizar listas largas; (7) formatos de imagen modernos y tamaño correcto por dispositivo; (8) prefetch en hover/touchstart; (9) preload de fuentes + fallback con métricas iguales (sin layout shift); (10) disparar acciones en `pointerdown` en vez de `click` (~100 ms por tap). El "11" es un CTA a su servicio (link en bio), sin contenido.

**Herramientas/skills que menciona:** Ninguna (técnicas genéricas: skeleton loaders, optimistic updates, debounce, virtualización, prefetch, font preload, pointerdown).

**Cómo aplicarlo:** Pasarlo como checklist al revisar cualquier app vibecoded antes de lanzar. Lo absorbe `web-app-animations` (sección Loading states / Performance) y la sección 7-8 de `vibecoding-launch-checklist` (pulido de UX).

---

### 156.
## Chippy (@chipmunk.bloxy) — https://www.instagram.com/p/Dga6qsfB36e/

**Caption:** "RigDirectors va a dejar sin laburo a los animadores 💀😭"

**Transcripción:** No hagas un juego de Roblox sin usar estas tres cosas; la última te salva la vida. Polyhaven: modelos 3D de alta calidad, texturas y un montón más de cosas útiles. Obsidian: una memoria para tu IA, para no perder el progreso si usás Claude, por ejemplo. Rig Directors: animaciones a partir de una sola frase para tu juego de Roblox. Emotes, hero landing, movimientos de boxeo y lo que se te ocurra.

**Qué dice / enseña:** Tres recursos para desarrollar juegos de Roblox: Polyhaven (assets 3D/texturas gratis), Obsidian como memoria persistente para un agente tipo Claude entre sesiones, y Rig Directors para generar animaciones de personaje con una frase (emotes, aterrizajes, boxeo). Sin pasos ni números concretos.

**Herramientas/skills que menciona:** Polyhaven, Obsidian, Claude, Rig Directors.

**Cómo aplicarlo:** Útil sobre todo el tip de Obsidian como memoria externa del agente (notas en markdown que Claude lee/escribe para no perder contexto entre sesiones). Va a `cosas-para-tener-en-cuenta` (Tips de prompting/configuración de agentes y Catálogo de recursos); Polyhaven y Rig Directors a un eventual tema de game dev.

---

### 157.
## Game Feel Prompts (@game_feel_prompts) — https://www.instagram.com/p/Dfj9vJ4gVSa/

**Caption:** "Curación, parte 1: el mismo pickup de corazón seis veces. Solo cambia cómo se siente la curación. ¿Cuál usarías? Comentá del 1 al 6."

**Transcripción:** (sin voz, solo música)

**Qué dice / enseña:** Muestra visualmente 6 variantes de feedback para el mismo evento (agarrar un corazón que cura) en un juego pixel art. El contenido está solo en el video; ni el caption ni el audio describen qué hace cada variante, así que no hay pasos verificables. La idea rescatable: el mismo evento puede comunicarse de N formas distintas y conviene prototipar varias y comparar.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Solo como referencia visual de "game feel" / feedback de acciones. Sin contenido verificable: va a "Cosas mencionadas pero sin contenido verificable" en `cosas-para-tener-en-cuenta`.

---

### 158.
## Wakn up (@waknup.app) — https://www.instagram.com/p/Dgp_thdtpMd/

**Caption:** "Competí con tu mejor amigo para salir de la cama. Al que pierde se le bloquea Instagram 🔒⏰ Etiquetá al amigo que le ganarías 👇"

**Transcripción:** Tu alarma ahora puede hacerte competir con tu mejor amigo. Vos y tu mejor amigo ponen la misma alarma, 7 a.m. En cuanto suena, arranca la carrera. Los dos reciben la misma misión, como 10 flexiones o hacer la cama. El primero que termina gana. Si perdés, tu Instagram y TikTok quedan bloqueados hasta que camines 500 pasos. O el que pierde paga el desayuno. Mandale esto al amigo al que le ganarías. Se llama Wakn Up.

**Qué dice / enseña:** Es un ad orgánico de una app, útil como formato: hook "Tu [objeto cotidiano] ahora puede [algo inesperado]", explicación de la mecánica en 3 pasos concretos (misma alarma 7 a.m. → misión igual, 10 flexiones → castigo: redes bloqueadas hasta 500 pasos), y un CTA de compartir dirigido ("mandáselo al amigo al que le ganarías" / "etiquetá") que convierte la mecánica social del producto en distribución del video. Nombre del producto recién al final.

**Herramientas/skills que menciona:** Wakn up (la app anunciada).

**Cómo aplicarlo:** Plantilla para ads de apps con componente social: el CTA de "mandáselo a X" debe salir de la propia mecánica del producto. Lo absorbe `reel-script-writer` (Catálogo de formatos de ad / Hook).

---

### 159.
## Oksitaine (@oksitaine) — https://www.instagram.com/p/Df4aCRKSKv7/

**Caption:** "¿Por qué mi juego de Roblox es 16+? Esta es la salida. Mis dos juegos estuvieron trabados ahí. Ninguno necesitó la revisión rápida de 50.000 Robux."

**Transcripción:** ¿Tu juego nuevo de Roblox está trabado en 16+? Los dos míos lo estuvieron. Ahora están abiertos a todos. Y tranquilo, no necesitás pagar 50.000 Robux; yo nunca lo hice. Esta es la salida más rápida. Desde mayo, todo juego nuevo de Roblox arranca en una prueba: solo pueden jugarlo mayores de 16 con edad verificada. ¿Chicos de 5 a 8? No. ¿Select de 9 a 15? No. No es un bug ni un ban, es la línea de largada. Para abrirlo a todos, Roblox pide cuatro cosas. 1) Verificar tu cuenta y activar la verificación en dos pasos. 2) Responder el cuestionario de contenido completo, no solo la primera pregunta. 3) 1.000 Robux, reembolsables, o nada si tuviste Roblox Plus o Premium dos meses. 4) La grande: 250 jugadores altamente comprometidos en 60 días. Altamente comprometido no significa una visita. Roblox chequea tres cosas: una cuenta con historial real, tiempo real en tu juego y una compra en cualquier parte de Roblox en los últimos 60 días (no en tu juego, en cualquier lado). Así filtra bots. Y solo cuentan jugadores verificados 16+. ¿Cómo encontrar 250 rápido? Roblox vende un atajo: 50.000 Robux, bloqueados 90 días. No lo necesitás. Saqué dos juegos y los dos salieron sin eso; los devs con los que hablé también. Todos usamos ads, de un tipo específico. En el Creator Hub abrí Ads Manager y creá una campaña. En Objetivo, salteá "Plays" y elegí "Qualify for Kids and Select" (antes se llamaba Engagement). Muestra tu ad a los jugadores que cuentan para tu meta. Cada play cuesta más y Roblox te avisa; está bien. Presupuesto: probá 20 dólares por día. Entran jugadores reales todos los días, así que arreglás el juego todos los días antes de que se abra la puerta. Creatividades: cargá todos tus thumbnails, hasta 10, y mirá cuál funciona. ¿Cuánto me costó? Prendí los ads el 24 de octubre. Cinco días después, 49 de 250. El 5 de noviembre, 290: abierto a todas las edades. Esos ads me costaron 177 dólares. Mi segundo juego, unos 100. Otros devs me dijeron 60. ¿Por qué la diferencia? Por lo que vi, el título: una palabra caliente como "egg" o "steel" (así lo transcribe Whisper; probablemente "steal") encarece los ads, y el mío tiene "egg". La buena noticia: la vara sigue bajando. 500 este verano, 250 desde agosto, y Roblox anunció 100 para este noviembre. Mismos ads, muchos menos jugadores para encontrar; para mi juego, unos 70 dólares. Así que prepará tu juego ya. ¿Sin presupuesto? Traé jugadores reales 16+ vos mismo: amigos, un Discord, un video. Más lento pero gratis. Tu número está en el Creator Hub: Publish settings → Manage audience; se actualiza cada hora. En resumen: 16+ es la largada, cuatro requisitos, el grande son los jugadores reales y el ad correcto los encuentra. Hacé un juego en el que quieran quedarse y la puerta se abre. Estoy haciendo un video completo sobre cómo corro mis ads. Soy Oksitaine, seguime.

**Qué dice / enseña:** Cómo sacar un juego nuevo de Roblox del gate 16+ sin pagar el fast review de 50.000 Robux: cumplir 4 requisitos (cuenta verificada + 2FA; cuestionario de contenido completo; 1.000 Robux reembolsables o 0 con Plus/Premium 2 meses; N jugadores "highly engaged" en 60 días = cuenta con historial, tiempo real jugado, compra en Roblox en últimos 60 días, verificados 16+). Táctica: Creator Hub → Ads Manager → objetivo "Qualify for Kids and Select" (ex Engagement), ~USD 20/día, hasta 10 thumbnails como creatividades. Resultados: 49/250 a los 5 días, 290 a los 12; costo USD 177 (otro juego ~100, otros devs ~60). Palabras "calientes" en el título encarecen el ad. La meta bajó de 500 → 250 → 100 jugadores (noviembre), ~USD 70 estimado. Alternativa gratis: traer jugadores propios. Métrica en Publish settings → Manage audience (actualiza cada hora).

**Herramientas/skills que menciona:** Roblox Creator Hub, Roblox Ads Manager, Discord.

**Cómo aplicarlo:** Solo relevante si el usuario publica juegos en Roblox. Tema distinto de las skills existentes: propuesta `NUEVA:roblox-growth` (lanzamiento, ads y algoritmo de Roblox). El aprendizaje general (ads con objetivo de calidad > volumen, testear 10 thumbnails) también sirve como nota en `cosas-para-tener-en-cuenta`.

---

### 160.
## Yelik Dev (@yelik.dev) — https://www.instagram.com/p/DfrdBBDuNQF/

**Caption:** "Mismo precio. Mismo poder. Un game pass vende, el otro no. La diferencia: los demás jugadores lo pueden ver. 4 reglas: 1) Hacelo visible: un trail, una corona, una mascota que te sigue. 2) Dejá probarlo: 30 segundos gratis y desaparece. 3) Vendé la sensación, no el número: «Botas relámpago», no «+10% velocidad». 4) Poné el botón de compra al lado de la envidia: mostrá «Conseguilo» cuando un jugador ve a alguien que lo tiene. Un pass que nadie ve es solo un ajuste. Comentá «SHOP» para el checklist completo."

**Transcripción:** Dos game passes de Roblox. Mismo precio, mismo poder. Pero uno vende y el otro no. ¿La diferencia? Los demás jugadores lo pueden ver. Cuatro reglas para que los jugadores quieran tu pass. 1) Hacelo visible: un trail brillante, una corona, una mascota que te sigue. Si nadie lo ve, nadie lo quiere. 2) Dejá probarlo: 30 segundos gratis y después desaparece; ahora saben lo que se pierden. 3) Vendé la sensación, no el número: "+10% de velocidad" es aburrido; "botas relámpago" suena a algo que vale la pena comprar. 4) Poné el botón de compra al lado de la envidia: cuando un jugador pasa al lado de alguien con corona, mostrale un botón "Conseguilo". Un pass que nadie ve es solo un ajuste. Revisá tu tienda: ¿los demás jugadores pueden ver lo que compraron tus compradores? Mandale esto a un dev de Roblox. Para el checklist completo de la tienda, comentá "shop".

**Qué dice / enseña:** 4 reglas de monetización de items digitales: visibilidad social del item comprado, prueba gratis de 30 s que se retira, nombrar el beneficio como sensación ("botas relámpago") y no como número ("+10%"), y ubicar el CTA de compra en el momento de envidia (al ver a otro con el item). El "checklist completo" está gateado por comentario ("SHOP"): sin contenido verificable más allá de las 4 reglas.

**Herramientas/skills que menciona:** Roblox (game passes). Hashtags de Claude/Claude Code, pero no los usa en el contenido.

**Cómo aplicarlo:** Las reglas 2-4 son trasladables a SaaS/ecommerce (trial que se retira, copy de beneficio emocional, upsell contextual). Va a `NUEVA:roblox-growth` (monetización) y la regla 3 a la skill `copywriting`/`cosas-para-tener-en-cuenta` (CRO y pricing). El checklist "SHOP" va a "cosas mencionadas sin contenido verificable".

---

### 161.
## Arshan Adili (@arshan.adili) — https://www.instagram.com/p/DgqUsMuS4Tb/

**Caption:** "Así se arreglan las esquinas de tu app."

**Transcripción:** Si las esquinas de tu app se ven medio raras, este es el porqué. La esquina interior tiene que ser la esquina exterior menos el espacio entre las dos. Si ese número se acerca a cero, dejá una esquina chiquita para que no parezca un cuadrado. Chequealo con tu padding más grande y el más chico. Comentá "corners" y te mando la matemática.

**Qué dice / enseña:** Regla de radios anidados: `radio_interior = radio_exterior − padding`. Si el resultado da ~0, poner un mínimo pequeño (no 0) para que no quede cuadrado. Verificarlo en el padding más grande y en el más chico del sistema. La "matemática" extra está gateada por comentario ("corners").

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Regla directa para el `CLAUDE.md` de proyectos con UI (cards dentro de cards, botones dentro de contenedores). Lo absorbe `web-app-animations` (Reglas y código listos para pegar / Qué evitar: señales de UI genérica) o la sección 7 de `vibecoding-launch-checklist` (señales de AI slop).

---

### 162.
## Egor (@vasilev.yegor) — https://www.instagram.com/p/DetoueoNkIr/

**Caption:** "8 pasos para un ataque de hielo jugoso."

**Transcripción:** Este ataque de hielo funciona, pero no se siente nada. Así se hace jugoso en ocho pasos. Paso uno, carga: juntá magia en la mano y que explote al lanzar. Paso dos, púas: en vez de un solo carámbano, que salgan púas del piso. Paso tres, crecer: cada púa más grande cuanto más cerca está del enemigo. Paso cuatro, abanico: agregá púas más chicas a los costados, inclinadas hacia afuera. Paso cinco, romper el piso: agrietá el suelo alrededor del enemigo y levantá pedacitos. Paso seis, gran final: un racimo enorme alrededor del enemigo; flash y sacudida de cámara. Paso siete, destrozo: derretí las púas desde arriba y rompelas en esquirlas. Paso ocho, escarcha: nieve, niebla y brillitos chiquitos en el aire. Guardalo para después.

**Qué dice / enseña:** Receta de "juice" en 8 capas para un efecto de ataque: anticipación (carga), multiplicar el elemento (púas), escala progresiva hacia el objetivo, elementos secundarios en abanico, reacción del entorno (grietas + debris), clímax con flash + camera shake, salida/disolución (derretir + esquirlas), y partículas ambientales residuales (nieve, niebla, sparkles). Patrón general: anticipación → acción escalonada → impacto → resolución → residuo.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** El patrón de capas (anticipación, impacto con flash/shake, disolución, partículas residuales) sirve para game dev y para motion de video/UI de celebración. Propuesta `NUEVA:game-feel-juice`; el patrón abstracto también puede citarse en `web-app-animations` (Vocabulario técnico).

---

### 163.
## nib_studios (@nib_studios) — https://www.instagram.com/p/DgaXXPJuB63/

**Caption:** "Este contador de plata era súper aburrido. Así que lo hice súper jugoso, un truco a la vez. 1) El número rueda en vez de saltar. 2) Hace squash & stretch con un resorte, así cada moneda aterriza. 3) Un empujoncito desde el lado de donde vino la moneda, y un mini bamboleo. 4) El ícono de moneda y el número hacen pop. 5) Un flash blanco rápido y un glow suave detrás. 6) Un brillo que barre los dígitos. 7) Las monedas vuelan desde donde las ganaste. 8) Si seguís ganando, el combo cuenta para arriba y se pone dorado. Pero no te pases: mis testers silenciaron uno de mis juegos porque cada moneda tenía su propio sonido. Ahora es un solo pop suave. (Voz en off: mi voz doblada al inglés con IA, ElevenLabs.)"

**Transcripción:** Este contador de plata es súper aburrido, así que hagámoslo súper jugoso, un truco a la vez. Acá está sin nada de juice: el número directamente salta, y no está bueno. Primero, el número rueda hacia arriba en vez de saltar, y después hace squash & stretch con un resorte para que cada moneda se sienta como que aterriza de verdad. Después recibe un empujoncito desde el lado de donde vino la moneda y un mini bamboleo. Ahora el ícono de la moneda y el número hacen pop, y hay un flash blanco rápido con un glow suave detrás y un brillo que barre los dígitos. Después las monedas vuelan desde donde las ganaste y, si seguís ganando, el combo cuenta para arriba y se pone dorado. Y acá están, uno arriba del otro. Pero no te pases, porque el juice tiene que ayudar al jugador y no gritarle. Lo aprendí a las malas cuando mis testers silenciaron uno de mis juegos porque cada moneda tenía su propio sonido. Así que ahora es un solo pop suave. ¿Cuál te gusta más? Contame en los comentarios.

**Qué dice / enseña:** 8 capas para animar un contador numérico: roll-up del número, squash & stretch con spring, empuje direccional desde el origen + wobble, pop de ícono y número, flash blanco + glow, shine que barre los dígitos, partículas (monedas) que vuelan desde el punto de origen, combo acumulativo que cambia a dorado. Regla de moderación: el feedback debe ayudar, no gritar; un solo sonido suave en vez de uno por cada moneda (los testers silenciaron el juego). Bonus de producción: voz doblada a inglés con ElevenLabs.

**Herramientas/skills que menciona:** Godot (hashtag), ElevenLabs (doblaje de voz con IA).

**Cómo aplicarlo:** Directamente aplicable a contadores de UI web/app (saldo, puntos, stats, checkout): roll-up + spring + pop + shine, y no sonorizar cada incremento. Va a `web-app-animations` (Micro-interacciones) y a `NUEVA:game-feel-juice`. El doblaje con ElevenLabs a `cosas-para-tener-en-cuenta` (Workflow de video).

---

### 164.
## Egor (@vasilev.yegor) — https://www.instagram.com/p/Deo9lu7tzCT/

**Caption:** "7 pasos para una apertura de cofre jugosa ✨"

**Transcripción:** Este cofre funciona, pero no se siente nada. Así se hace jugoso en siete pasos. Paso uno, bamboleo y squash: sacudilo cada vez más rápido y después aplastalo. Paso dos, stretch: que salte alto como un resorte y vuelva. Paso tres, golpe: abrí la tapa de un golpe, congelá unos frames y sacudí la cámara. Paso cuatro, luz: iluminá el oro desde adentro con rayos que giran lento. Paso cinco, onda expansiva: un anillo de luz que sale disparado en el golpe. Paso seis, estrellas: tirá estrellas grandes que explotan como burbujas. Paso siete, polvo mágico: chispitas que siguen flotando hacia arriba. Guardalo para después.

**Qué dice / enseña:** Receta de 7 capas para un reveal/recompensa: anticipación con wobble acelerado + squash, stretch con rebote, impacto con hit-stop (congelar unos frames) + camera shake, luz interior con rayos girando lento, shockwave de luz en el impacto, estrellas que hacen pop, partículas residuales flotando. Mismo patrón que el ataque de hielo: anticipación → impacto (freeze + shake) → resolución → residuo.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Plantilla para cualquier "momento de recompensa" (unboxing en un reel de producto, pantalla de compra exitosa, logro desbloqueado en una app). Va a `NUEVA:game-feel-juice` y como patrón de "success state" a `web-app-animations`.

---

### 165.
## Oksitaine (@oksitaine) — https://www.instagram.com/p/DfvPKxUy7Lc/

**Caption:** "El algoritmo de Roblox explicado: 8 señales oficiales. Qué mete tu juego en 'Recomendado para vos'. La plata no está en el grupo principal."

**Transcripción:** ¿Cuál es la diferencia entre estos dos juegos de Roblox? Este hace millones de Robux; este hace dos. La diferencia: esta fila en la home de Roblox, "Recomendado para vos". Es el santo grial. ¿Por qué Roblox pone un juego acá y no el otro? Usa ocho señales clave para decidir; son oficiales y públicas. Primero, por qué importa tanto esta fila: Roblox dice que más del 90% de su tráfico pasa por la home. Podés comprar jugadores con ads, pero el día que dejás de pagar dejan de venir. Esta fila te manda jugadores nuevos gratis todos los días. Roblox divide las ocho en dos grupos: importantes y más importantes. De menos a más importante. 8) Gasto en Robux: tres jugadores entran, dos compran un game pass, Roblox toma el promedio, 100 Robux por jugador; el que no gasta también cuenta. 7) Días de gasto: no cuánto, sino en cuántos días gastan. Una compra grande es un día; una chica en tres días son tres. Así que vendé algo que se compre de nuevo. 6) Sesiones de juego reales: un misclick no cuenta, entrar y salir enseguida tampoco; solo suma quien realmente juega. Un thumbnail mentiroso te da clics, no sesiones. 5) Amigos: en cuántos días un jugador vuelve con un amigo. Unirse a un amigo cuenta, una invitación cuenta, un servidor privado cuenta. Así que hacé tu juego mejor con amigos. Fijate que la plata no está en el grupo principal. Esto sí: 4) Cuánto tiempo juegan, pero solo cuentan 60 minutos por día; 10 horas de AFK farming cuentan igual que una hora de juego. 3) ¿Vuelven? Roblox cuenta los días que juegan: día uno, la primera semana, hasta el día 28. Dales una razón para volver mañana. 2) ¿Se van enseguida? Irse en menos de un minuto cuenta en contra; en menos de tres minutos también. La diversión tiene que empezar en los primeros segundos. Y número 1: de los jugadores que ven tu juego acá, ¿cuántos lo juegan? Eso es tu thumbnail y tu título. Sin thumbnail personalizado, Roblox directamente no te recomienda. Ahora, lo que nadie te dice: Roblox solo cuenta a los jugadores que te encontraron en la home. Los de tus ads, de búsqueda, de TikTok, no cuentan; solo hacen que Roblox pruebe tu juego antes. Y todo son promedios por jugador, no totales, así que un juego chico que los jugadores aman le puede ganar a un gigante. Resumen: clic, quedarse, volver, jugar, amigos, sesiones reales, días de gasto, Robux. Roblox lo dice: la meta son juegos a los que los jugadores vuelven. La plata ni siquiera está en el grupo principal. Acordate: tus jugadores no son máquinas de Robux. Hacé un juego bueno, uno que quisieras que juegue tu hermanito. Los Robux vienen después. Seguime para el próximo.

**Qué dice / enseña:** Las 8 señales oficiales de "Recommended for You" en Roblox (>90% del tráfico pasa por la home), de menor a mayor peso: 8) Robux gastados promedio por jugador; 7) cantidad de días con gasto (vender consumibles recurrentes); 6) sesiones reales (thumbnail engañoso = clics sin sesiones); 5) días en que vuelven con amigos (join, invite, server privado); 4) tiempo jugado, tope 60 min/día (AFK no suma); 3) retención por días hasta D28; 2) abandono en <1 min y <3 min penaliza (la diversión empieza en segundos); 1) CTR desde la home = thumbnail + título (sin thumbnail custom no te recomienda). Solo cuentan jugadores que vienen de la home; ads/búsqueda/TikTok solo aceleran que Roblox te pruebe. Todo es promedio por jugador, así que un juego chico puede ganarle a uno grande.

**Herramientas/skills que menciona:** Roblox (home / Recommended for You).

**Cómo aplicarlo:** Base para `NUEVA:roblox-growth` (algoritmo). La lógica general (CTR del thumbnail → retención temprana → recurrencia → social, por encima de monetización) es análoga a cómo rankean los reels; se puede citar en `reel-script-writer` como paralelo, pero sin mezclar datos de Roblox.

---

### 166.
## Arshan Adili — https://www.instagram.com/p/Dgp_nxgSOdu/

**Caption:** Así es como mejorás los botones de tu app. #app #startup #vibecoding

**Transcripción:** Podés darte cuenta de qué tan buena es una app con solo tocar un botón. Se convierte en un spinner, después en un check. Mantené presionado para confirmar, y se va llenando mientras lo mantenés. Deslizá para confirmar. Tiembla cuando el código es incorrecto. Un corazón que hace "pop" con una vibracioncita. Crece hasta convertirse en la siguiente pantalla. Enviar muestra "copiado" un segundo y después vuelve. Un botón gris que te dice por qué está gris. Un botón "+" que abre tres acciones. Un switch que se desliza con un pequeño rebote. Un botón de liquid glass. Comentá "button" y te mando los 11.

**Qué dice / enseña:** Catálogo de 12 micro-interacciones de botón que hacen que una app se sienta de calidad: (1) botón → spinner → check (estado de carga y éxito en el mismo botón); (2) hold-to-confirm con relleno progresivo mientras se mantiene apretado; (3) slide-to-confirm; (4) shake cuando el código/input es incorrecto; (5) corazón/like con "pop" + háptico; (6) botón que crece y se transforma en la pantalla siguiente; (7) feedback temporal "Copiado" ~1 s y vuelve al estado original; (8) botón deshabilitado que explica por qué está deshabilitado; (9) botón "+" que despliega 3 acciones; (10) switch con rebote al deslizarse; (11) botón liquid glass. El CTA "comentá button y te mando los 11" es contenido gateado (el código/prompt no está en el reel), pero la lista en sí sí está completa en la transcripción.

**Herramientas/skills que menciona:** Ninguna (liquid glass como estilo visual).

**Cómo aplicarlo:** Usarlo como checklist al pulir botones de cualquier app/web: por cada acción importante elegir qué patrón aplica (confirmación destructiva → hold o slide; acción async → spinner→check; error → shake; disabled → tooltip con motivo). Lo absorbe `web-app-animations` (sección de micro-interacciones). El "te mando los 11" va a "cosas mencionadas sin contenido verificable".

---

### 167.
## Nuhu Shaik — https://www.instagram.com/p/DgldUROJEqq/

**Caption:** Comentá APP y te mando una guía gratis.

**Transcripción:** No diseñes una barra de navegación custom: la nativa tiene la mejor UX. También usá el botón de navegación nativo para que puedas deslizar desde el borde para volver atrás. Los pop-ups están pasados de moda: usá un sheet que sube desde abajo. Reemplazá los dropdowns baratos por un menú que aparece desde el botón. Juntá las cards en una lista agrupada para que quede más compacto. Cambiá los emojis y los íconos por una librería de íconos premium. Seguime, comentá "app" y te mando un prompt para arreglar todo esto.

**Qué dice / enseña:** 6 arreglos de UI para apps mobile (hechas con IA): (1) usar la nav bar nativa en vez de una custom; (2) usar el botón de back nativo para conservar el gesto de swipe desde el borde; (3) reemplazar modales/pop-ups centrados por bottom sheets; (4) reemplazar dropdowns por menús contextuales que salen del propio botón; (5) unificar cards sueltas en una lista agrupada (grouped list) más compacta; (6) reemplazar emojis/íconos genéricos por una librería de íconos premium. El prompt que "arregla todo" está gateado por comentario.

**Herramientas/skills que menciona:** Ninguna concreta (no nombra la librería de íconos).

**Cómo aplicarlo:** Al revisar una app mobile vibecoded, pasar estos 6 puntos como parte del pulido anti-"AI slop". Lo absorbe `vibecoding-launch-checklist` (sección 7, pulido de UX). El prompt gateado va a "cosas mencionadas sin contenido verificable".

---

### 168.
## Nathan Peterson — https://www.instagram.com/p/DgioIYSTzY1/

**Caption:** Guardalo para después. Búsqueda de productos. #ecommerce #dropshipping #onlinebusiness

**Transcripción:** Una de las formas más fáciles de hacer research de producto en 2026 es ir a ChatGPT o a Claude y pedirle una lista de keywords para distintos problemas y deseos. Agarrás esa lista que te da, la metés en la biblioteca de anuncios de Facebook y hacés el research. Pedís keywords tipo "dolor de rodilla" o "skincare", cosas así. ChatGPT te va a tirar entre 50 y 100 keywords. Las buscás en la biblioteca de anuncios de Facebook, ves qué tipo de anuncios están corriendo y listo, te garantizo que vas a encontrar un ganador.

**Qué dice / enseña:** Workflow de product research para ecommerce/dropshipping: (1) pedirle a ChatGPT o Claude 50–100 keywords de problemas y deseos de un nicho (ej. "dolor de rodilla", "skincare"); (2) buscar cada keyword en la Meta/Facebook Ad Library; (3) mirar qué anuncios/productos están corriendo para detectar ganadores. El "te garantizo un ganador" es claim del autor, no dato.

**Herramientas/skills que menciona:** ChatGPT, Claude, Facebook Ad Library.

**Cómo aplicarlo:** Para buscar producto o ángulos de un nicho nuevo: generar la lista de keywords de dolor/deseo con Claude y recorrerla en Ad Library (se puede automatizar con Claude in Chrome). Lo absorbe `cosas-para-tener-en-cuenta` (Estrategia / negocio); también sirve como complemento del paso 7 de `nueva-marca` (búsquedas de Ad Library).

---

### 169.
## Colton Dean — https://www.instagram.com/p/DgfgxkKAcU7/

**Caption:** Comentá "prompt" para recibir la línea de instalación para copiar y pegar. (Foto de Dario: TechCrunch, CC BY 2.0.)

**Transcripción:** Quiero que te hagas esta pregunta: ¿de verdad revisás el trabajo que hacés de principio a fin? No, no lo hago. Claro, porque lo hiciste vos. Entonces, ¿por qué lo revisarías completo? Pequeño spoiler: esto es exactamente lo que hace Claude Code. Y no digo que Claude no revise su trabajo para nada; digo que es el mismo Claude el que revisa su propio trabajo. Así que acá va cómo arreglarlo para que Claude no te sabotee. Hay un repo gratis y open source que se llama Goldfish Elephant Model. Es de Google mismo. Lo que hace es dividir el trabajo en dos. El elefante es el Claude que conoce todo tu proyecto. Los goldfish (peces dorados) son revisores frescos que nunca vieron tu chat, así que lo leen completamente en frío y señalan los agujeros. Lo vengo usando en cada chat y te digo que es imprescindible. En el mundo de los hackeos de ciberseguridad y todo eso, esto es lo más importante. Si querés una línea que literalmente puedas copiar, pegar y mandarle a Claude para que te instale todo, comentá la palabra "prompt" en este video.

**Qué dice / enseña:** El problema: el mismo agente que escribió el código lo revisa con el sesgo de su propio contexto. La solución propuesta: separar roles, un agente "elefante" con todo el contexto del proyecto que construye, y revisores "goldfish" sin memoria del chat que leen el resultado en frío y marcan huecos (especialmente de seguridad). El autor dice que es un repo open source "de Google" llamado Goldfish Elephant Model; no da URL ni se puede verificar desde el reel. La línea de instalación está gateada por comentario.

**Herramientas/skills que menciona:** Claude Code; repo "Goldfish Elephant Model" (atribuido a Google, sin verificar).

**Cómo aplicarlo:** El principio se aplica sin el repo: después de que Claude construye algo, lanzar un subagente nuevo (sin el historial) con solo el diff/código y pedirle review. Es lo mismo que hacen `code-review` / `security-review` o un reviewer de savvy-flow. Lo absorbe `cosas-para-tener-en-cuenta` (Tips de prompting/configuración de agentes); el repo y la línea gateada van a "cosas mencionadas sin contenido verificable" (verificar que el repo exista y quién lo publica antes de instalar nada, ver sección 10 de `vibecoding-launch-checklist`).

---

### 170.
## Tonyshev | Vídeos con IA — https://www.instagram.com/p/DgfCrx2vwc0/

**Caption:** ¿Tenés un celular viejo muerto de risa en un cajón? Ponelo a laburar. PhoneBox es una app gratuita que lo convierte en un panel para tu computadora: lo conectás por USB o wifi y ves temperatura, memoria y gráfica; si un programa se cuelga lo cerrás con un toque; de noche hace de reloj. Si usás Claude Code, te avisa cuando termina una tarea y le das o le negás permiso desde el celular con "Allow" o "Deny" (se activa en los ajustes). Tiene 148 widgets, es de código abierto, funciona con Windows, Mac y Linux y con Android 5 o superior; para iPhone solo hay una versión experimental. Y si se lo pedís, Claude te lo puede instalar.

**Transcripción:** Tu celular viejo lleva tres años durmiendo en un cajón, y hoy empieza a trabajar. ¿A trabajar? Si la batería ya no dura nada. Ni falta que hace: está siempre enchufado por cable a la compu. Primer laburo: vigilante. Temperatura, memoria, placa de video, todo en su pantalla en tiempo real. O sea que en plena partida ya no abro el administrador de tareas. Segundo: patovica. Se cuelga un programa, un toque y a la calle. Y tercero, mi asistente: termino una tarea y suena. Si necesita tu sí, apretás "permitir" en el celular y el teclado ni lo tocás. ¿Y de noche? Turno noche: baja el brillo y hace de reloj en tu escritorio. ¿Y cuánto cobra? Cero. La app se llama PhoneBox. Gratis, de código abierto y con casi 150 widgets. Es para Android; en iPhone por ahora no. Decímelo y te la instalo yo. ¿Tres años en un cajón? Perdoná, colega. El video del turno noche de Claude está en mi perfil. Seguime.

**Qué dice / enseña:** PhoneBox: app gratuita y open source que convierte un Android viejo (5+) en panel secundario de la compu (Windows/Mac/Linux, por USB o wifi): monitoreo de temperatura/RAM/GPU, matar procesos colgados con un toque, reloj nocturno, 148 widgets. Integración con Claude Code: notifica cuando termina una tarea y permite aprobar/denegar permisos ("Allow"/"Deny") desde el celular; se activa en los ajustes. iPhone solo versión experimental.

**Herramientas/skills que menciona:** PhoneBox, Claude Code.

**Cómo aplicarlo:** Opcional para tener un "control remoto" de sesiones largas de Claude Code sin estar en el teclado. Ojo: aprobar permisos desde un dispositivo aparte sigue siendo aprobar permisos; revisar qué se aprueba. Antes de instalarla, chequear repo/autor (sección 10 de `vibecoding-launch-checklist`). Lo absorbe `cosas-para-tener-en-cuenta` (Tips de agentes / herramientas).

---

### 171.
## Nathan Perdriau — https://www.instagram.com/p/DghcbNeg-rr/

**Caption:** Tu página de producto no necesita más "hacks", necesita sacar dudas. Lo que realmente mueve la conversión en una PDP (según datos reales): S (innegociable): página rápida, prueba social que coincida con lo que promete el ad. A (básicos de alto impacto): imágenes de calidad que muestren resultados, casos de uso y beneficios; sección de FAQ; reviews con fotos (ordenadas automáticamente arriba). B (suman, no son la base): video demos, copy de beneficios, bundles (suben el AOV, pero cuidá que el CAC no suba). C (con cuidado): escasez/urgencia, funciona pero puede abaratar la marca. D (sobrevalorado): sticky add to cart. E (lo mínimo esperable): garantías/reversión de riesgo. Playbook: (1) página en menos de 2 s, (2) alinear mensaje ad → PDP, (3) prueba social arriba del fold, (4) mostrar el producto en acción (imágenes > palabras), (5) sacar cada objeción con FAQ + reviews. La mayoría optimiza para clicks; las mejores marcas optimizan para que les crean.

**Transcripción:** Velocidad de carga rápida: necesidad, tier S. Prueba social: tier S; creo que tenés que construir confianza en la landing y tener congruencia con la creatividad, y una de las formas de hacerlo es con prueba social. Imágenes de alta calidad: tier A, asumiendo que las imágenes muestran las propuestas de valor y están pensadas en el carrusel. Sección de preguntas frecuentes: obligatoria, todos deberían tenerla, tier A. Reviews con fotos: tier A; las reviews siempre deberían tener fotos y tendrías que ordenarlas automáticamente con las de imagen arriba. Video demo: algo muy bueno, probablemente tier B; obviamente depende del producto. Copy orientado a beneficios: mejor que el orientado a features, también tier B. Garantía o reversión de riesgo: creo que hacen falta pero se dan por sentadas, así que la pongo en tier E, porque quién no tiene garantía. Sticky add to cart: no creo que sea tan incremental como la gente piensa, tier D. Bundles en la PDP: ayudan al ticket promedio siempre que el CAC no se infle, tier B. Señales de urgencia o escasez: no hay duda de que en psicología humana la escasez pesa mucho, pero el trade-off con el branding es difícil, así que la pongo acá (C), porque para la mayoría no es lo que define.

**Qué dice / enseña:** Tier list de elementos de PDP por impacto en conversión: S = velocidad de carga (objetivo < 2 s) y prueba social congruente con el ad; A = imágenes que muestran propuesta de valor/uso/resultados en el carrusel, FAQ, reviews con fotos ordenadas arriba automáticamente; B = video demo (según producto), copy de beneficios, bundles (mientras el CAC no se infle); C = urgencia/escasez (riesgo de abaratar marca); D = sticky add to cart; E = garantía (necesaria pero ya esperada, no diferencia). Playbook de 5 pasos en el caption. Nota: su D para sticky ATC choca con el reel de Flix Ecom de este mismo lote (4% → 7% al agregarlo) — dato anecdótico vs opinión, testear.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Usarlo como orden de prioridad al auditar o armar una PDP de Shopify de un cliente: primero velocidad y prueba social alineada al ad, después imágenes/FAQ/reviews con foto. Complementa el ranking de CRO que ya hay en `cosas-para-tener-en-cuenta` (CRO y pricing de e-commerce); junto con los otros 2 reels de Shopify de este lote justifica una skill `NUEVA:shopify-cro`.

---

### 172.
## Flix Ecom — https://www.instagram.com/p/DggO7C_Jqmb/

**Caption:** El 4° es el más importante. #ecommerce #viral #dropshipping

**Transcripción:** Cinco cosas que a muchos usuarios de Shopify les faltan. Número uno: tener los emails por defecto. Si querés que tu marca transmita confianza necesitás tus propios emails, así que andá a Configuración, Emails, copiá el código, pegáselo a Claude y decile que lo mejore. Segundo: no usar sticky add to cart. A mí también me pasó, y cuando agregué el sticky add to cart pasé de 4% a 7% de tasa de conversión. Tercero: no usar apps que te permiten hacer varias cosas en una, por ejemplo Moon Bundles, que es gratis, todo en una app; yo usaba apps gratis y pagaba apps por separado [nombre ininteligible en el audio], y cuando me pasé a Moon Bundles pago una sola. Cuarto: tener "Powered by Shopify" al pie de la página. De nuevo, si querés un sitio confiable tenés que sacar eso de abajo.

**Qué dice / enseña:** Ajustes de confianza/conversión en Shopify: (1) personalizar las plantillas de email de notificación: Configuración → Notificaciones/Emails, copiar el código HTML de la plantilla, pegárselo a Claude y pedirle que lo mejore con la marca; (2) agregar sticky add to cart (dato del autor: conversión 4% → 7%); (3) consolidar apps en una sola multifunción (menciona Moon Bundles, gratis) para pagar menos y cargar menos scripts; (4) quitar "Powered by Shopify" del footer. Promete 5 pero la transcripción solo llega a 4 (el reel se corta).

**Herramientas/skills que menciona:** Shopify, Claude, Moon Bundles.

**Cómo aplicarlo:** Checklist rápido para cualquier tienda Shopify nueva: emails de notificación rediseñados con Claude, quitar "Powered by Shopify", sticky ATC (testear, contradice el tier D de Nathan Perdriau), menos apps. Va a `NUEVA:shopify-cro` (o, si no se crea, a CRO de `cosas-para-tener-en-cuenta`).

---

### 173.
## Nathan Perdriau — https://www.instagram.com/p/Dge3mUnBsNt/

**Caption:** 7 configuraciones de Shopify que están matando tu tasa de conversión sin que te des cuenta. La mayoría de las marcas ni sabe que están activadas. Arreglalas antes de meter más tráfico. (1) Botones de checkout dinámico: se saltean el carrito y perdés upsells, order bumps y tracking limpio; desactivalos si te importa el AOV. (2) Campos del checkout: cada campo extra baja la conversión; sacá nombre de empresa, línea de depto (si no hace falta) y todo lo no esencial. (3) Auto-fulfillment: auto-archivar o auto-cumplir órdenes genera caos en reembolsos, devoluciones y soporte; apagalo salvo que hayas armado el flujo alrededor. (4) Velocidad: 15 apps = 15 scripts = sitio lento; si carga en más de 4 s perdés compradores mobile antes de la PDP. (5) Tarifas de envío: umbral de envío gratis muy alto → abandonan; muy bajo → te comés el margen; definilo con la distribución del AOV, no a ojo. (6) Cuentas de cliente: forzar crear cuenta mata a los compradores nuevos; ponelo opcional o solo post-compra. (7) Píxel duplicado: si Shopify y una app de terceros disparan el evento de compra, tu ROAS está inflado y escalás con eficiencia falsa. Conclusión: la mayoría de los problemas de conversión no son de tráfico, son de configuración. Arreglá Shopify primero, después escalá ads.

**Transcripción:** Estas son siete configuraciones de Shopify que te están matando la tasa de conversión ahora mismo, y la mayoría de las marcas ni se da cuenta de que están activadas. La número seis es la más fácil de arreglar y la que más rinde. Número uno: botones de checkout dinámico. Andá a Configuración del tema, Carrito, y fijate si están activados los botones de checkout dinámico; se saltean la página de carrito por completo y te rompen el flujo de upsell y el tracking. Número dos: tu formulario de checkout. Andá a Configuración, Checkout, y mirá cuántos campos estás pidiendo realmente. Cada campo extra baja la conversión, así que sacá nombre de empresa, línea de departamento, todo lo que no sea esencial. Número tres: auto-fulfillment. Andá a Configuración, Checkout, Procesamiento automático, y asegurate de no estar auto-archivando ni auto-cumpliendo órdenes; eso termina generando problemas con devoluciones, reembolsos y los flujos de atención al cliente. Número cuatro: velocidad de página. Andá a Tienda online, Temas, y revisá el puntaje de velocidad del tema. Si instalaste unas 15 apps que inyectan JavaScript cada una, tu página probablemente tarda más de cuatro segundos y estás perdiendo compradores mobile antes de que vean el producto. Número cinco: tarifas de envío. Andá a Configuración, Envíos, y revisá tus tarifas. Si el umbral de envío gratis es demasiado alto, los clientes abandonan el carrito porque no les queda a mano; si es demasiado bajo, te comés el margen. Así que comparalo con tu ticket promedio, más específicamente con la curva de distribución del ticket promedio. Número seis: cuentas de cliente. Si forzás la creación de cuenta antes del checkout, matás el checkout como invitado y probablemente perdés compradores primerizos. Asegurate de ponerlo en opcional o cuentas solo en el estado del pedido. Y el número siete no está en Shopify: está en tu Meta Ads Manager. Andá a Events Manager, Data Sources, y fijate si tu píxel está mandando eventos de compra duplicados. Si la integración nativa de Shopify y una app de terceros están disparando los dos, tu ROAS reportado es el doble del real y estás escalando con datos malos.

**Qué dice / enseña:** Auditoría de 7 settings con rutas exactas: (1) Tema → Carrito → desactivar botones de checkout dinámico (protege upsells/order bumps/tracking); (2) Configuración → Checkout → quitar campos no esenciales (empresa, depto); (3) Configuración → Checkout → Procesamiento automático → no auto-archivar ni auto-cumplir; (4) Tienda online → Temas → puntaje de velocidad; muchas apps con JS → > 4 s → se pierde mobile; (5) Configuración → Envíos → umbral de envío gratis según la distribución del AOV; (6) cuentas de cliente opcionales o solo en estado del pedido (la más fácil y de más impacto según él); (7) Meta Events Manager → Data Sources → chequear eventos Purchase duplicados (Shopify nativo + app de terceros = ROAS reportado el doble).

**Herramientas/skills que menciona:** Shopify, Meta Ads Manager / Events Manager.

**Cómo aplicarlo:** Correr estos 7 checks al tomar cualquier tienda Shopify nueva, antes de lanzar o escalar ads; el #7 es crítico para no tomar decisiones con ROAS inflado. Base de `NUEVA:shopify-cro`; el #7 también podría ir a la parte de tracking de `nueva-marca` al relevar una tienda.

---

### 174.
## Ariakit — https://www.instagram.com/p/DgQdaYhCFeA/

**Caption:** Vos (y Claude) vienen estilando mal los botones pill desde siempre. Aviso: este es MUY nerd. Los extremos redondeados le roban espacio al texto y descentran el ícono. Este es el CSS que arregla las dos cosas, con un poco de π. Activá el sonido para el desglose completo de diseño de UI.

**Transcripción:** Claude te viene estilando mal las pills. Esta está bien, y hizo falta un poco de pi para llegar. Rebobinemos. Esta es la pill de siempre: medio em de padding arriba, un em a los costados, pero el ícono queda descentrado en su extremo redondo. Y la curva se come las esquinas, así que el texto parece más cerca del borde que su padding: 12 píxeles, no 16. Primero, el ícono: un margen negativo lo mete dentro del padding, y ahora es concéntrico, mismo espacio alrededor. Ahora el texto: la curva corta estas dos esquinas. Repartilas sobre la altura y te da (1 − π/4) del radio. Para una pill completa, el radio es la mitad de la altura. Sumá esa franja al extremo del texto, y se rompe: la cuenta da 999 píxeles. Usá el radio real en su lugar, y ahí está: 16. Es solo matemática, así que se sostiene. Cambiá el padding o el radio, y el espacio sigue bien. Pero mové el ícono al otro extremo y se rompen los dos lados. Esos márgenes solo conocen inicio y fin, así que cada parte declara su propio espacio en el borde, y después dos reglas se lo dan al primer hijo y al último. Ahora funciona de cualquier forma: sin ícono, solo ícono, o de vuelta donde empezó.

**Qué dice / enseña:** Corrección óptica de botones pill en CSS: (1) con padding típico (0.5em vertical, 1em horizontal) el ícono queda descentrado en el extremo redondo y el texto se ve a ~12 px del borde en vez de 16 px; (2) al ícono darle margen negativo para que quede concéntrico con la curva (mismo espacio alrededor); (3) al texto sumarle en el extremo una franja de (1 − π/4) × radio, que compensa el área que la curva le come a las esquinas; usar el radio real (mitad de la altura), no `border-radius: 999px`, porque la cuenta con 999 da un valor absurdo; (4) para que funcione con el ícono en cualquier lado (o sin ícono / solo ícono), que cada parte declare su espacio de borde y dos reglas lo apliquen a `:first-child` y `:last-child`. El CSS exacto se ve en pantalla, no está en la transcripción.

**Herramientas/skills que menciona:** CSS; Claude (como el que lo hace mal por defecto); Ariakit (la librería del autor).

**Cómo aplicarlo:** Al pulir componentes de botón/badge/chip, pedirle a Claude explícitamente: ícono concéntrico con margen negativo y compensación (1 − π/4)·r en el extremo de texto, usando el radio real. Lo absorbe `vibecoding-launch-checklist` (sección 7, detalles de UI que Claude hace mal por defecto); el CSS literal habría que sacarlo del video/blog de Ariakit.

---

### 175.
## Marcos Dionel — https://www.instagram.com/p/DgdeL-Wkh3A/

**Caption:** Tu app hecha con Claude puede ser hackeada de 20 formas. Antes de lanzarla, fijate cuántas tiene la tuya. Comentá SEGURIDAD y te mando una lista con lo básico de seguridad que tiene que tener.

**Transcripción:** Tu aplicación hecha con Claude puede ser hackeada de estas 20 formas: no ocultar el archivo de variables de entorno; APIs expuestas en el navegador; RLS desactivado; endpoints sin rate limit; permisos que solo se validan del lado del front; consultas SQL mal armadas; formularios sin validación en el servidor; cambiar un ID y ver datos de otro usuario; el panel de admin sin protección de rol; contraseñas guardadas sin hashear; login con intentos infinitos; sesiones que no vencen nunca; el CORS abierto a cualquier dirección; errores que muestran información de más; permitir la subida de cualquier tipo de archivo; dependencias desactualizadas; webhooks de pago sin verificar la firma; precios que no se validan del lado del servidor; inyección de código SQL; y la base de datos expuesta a todo internet. Comentá la palabra "seguridad" y te mando una guía con todo lo básico de seguridad que tenés que tener en tu aplicación hecha con Claude.

**Qué dice / enseña:** Lista de 20 vulnerabilidades típicas de apps vibecoded: .env expuesto; API keys en el navegador; RLS apagado; endpoints sin rate limit; permisos solo en frontend; SQL mal armado / SQL injection; formularios sin validación server-side; IDOR (cambiar un ID y ver datos ajenos); admin sin control de rol; contraseñas sin hash; login sin límite de intentos; sesiones sin expiración; CORS abierto; mensajes de error que filtran información; upload de cualquier tipo de archivo; dependencias desactualizadas; webhooks de pago sin verificar firma; precios no validados en el servidor; base de datos expuesta a internet. La mayoría ya está en el checklist; las que suman son: verificación de firma de webhooks de pago, validar el precio en el servidor (nunca confiar en el precio que manda el cliente), restringir tipos/tamaños de archivo en uploads, errores sin stack traces/info interna, dependencias actualizadas, sesiones con expiración, DB no accesible públicamente, hash de contraseñas. La guía prometida está gateada por comentario.

**Herramientas/skills que menciona:** Claude; RLS (Supabase implícito).

**Cómo aplicarlo:** Completar `vibecoding-launch-checklist` con los ítems que faltan (secciones 1, 2 y 3) y usar la lista de 20 como "¿cuántas tiene la tuya?" rápido antes de lanzar. La guía gateada va a "cosas mencionadas sin contenido verificable".

---

### 176.
## Charles Liu (charles.unemployed) — https://www.instagram.com/p/Dgdf7OCBXHL/

**Caption:** ¿Cuál le vas a robar para tu portfolio? Comentá "PORTFOLIOS" y te mando los links de todos los sitios. Inspiración: @viktoroddy, @mr.black.studio, Brice Deguigne, Damir Sokolovsky, aron y The Layout District.

**Transcripción:** Dot Matrix Reveal: el hero arranca como una grilla de puntos brillantes y después se enfoca hasta mostrar el producto real. Liquid Distortion: el cursor arrastra la foto como si fuera líquido y después vuelve a su lugar. Particle Morph: cada proyecto es una escultura de partículas que estallan y se rearman a medida que scrolleás. Record Wall: al pasar el mouse, un disco sale del estante y al hacer clic el vinilo se desliza fuera de la tapa. Rift Transition: al scrollear, la sección colapsa en grietas finas de píxeles que se abren hacia la siguiente. Floral Scramble: las flores están delante y detrás del titular y se dispersan alejándose del cursor. Grid Collage: un retrato se corta en una grilla de tiles que se dan vuelta mostrando otros diseños. Book Flip: al pasar el mouse, un libro sale del estante y al hacer clic se abre en una página completa. Warped Grid: es solo una grilla wireframe que se curva como un pozo de gravedad y late detrás del hero. Y por último, Walkthrough Zoom: la cámara vuela a través de la ventana hacia adentro de la casa y cada botón te lleva al siguiente cuarto. Todos usan un principio de diseño llamado manipulación directa, que básicamente significa que la página se mueve cuando vos te movés. Comentá "portfolios" y te mando los links de todos los sitios.

**Qué dice / enseña:** Catálogo de 10 efectos hero/transición para portfolios: Dot Matrix Reveal, Liquid Distortion (cursor), Particle Morph (scroll), Record Wall (hover + clic), Rift Transition (entre secciones), Floral Scramble (elementos que huyen del cursor, en capas delante/detrás del titular), Grid Collage (tiles que flipean), Book Flip, Warped Grid (wireframe tipo pozo de gravedad detrás del hero) y Walkthrough Zoom (cámara que entra por una ventana, cada botón = siguiente cuarto). Principio común: "manipulación directa" — la página reacciona al movimiento del usuario. Los links a los sitios están gateados por comentario (sin contenido verificable).

**Herramientas/skills que menciona:** Ninguna herramienta; referentes: @viktoroddy, @mr.black.studio, Brice Deguigne, Damir Sokolovsky, aron, The Layout District.

**Cómo aplicarlo:** Usar el catálogo como menú de efectos para un hero o portfolio; pedirle a Claude que implemente uno nombrándolo y describiendo el comportamiento. Lo absorbe `web-app-animations` (catálogo de efectos citados + principio de manipulación directa). Los links de los sitios van a "cosas mencionadas sin contenido verificable".

---

### 177.
## Aron Atli Gunnarsson (aronatlii) — https://www.instagram.com/p/DgdCTTTAqf-/

**Caption:** Copiá esto en Claude antes de que alguien le haga estas preguntas a tu app: "Actuá como revisor de seguridad y recorré todo este codebase. Para cada punto, mostrame el archivo y arreglalo: 1. ¿Está activado row level security en cada tabla? Mostrame qué puede leer y escribir un usuario deslogueado con la clave pública. 2. ¿Hay claves secretas o tokens en el frontend, el bundle de la app o el historial de git? Movelos al servidor y decime cuáles rotar. 3. ¿Puede un usuario setear su propio rol, plan, créditos o precio a través de un request? Aceptá solo los campos que el usuario puede cambiar. 4. ¿Los precios y totales se calculan en el servidor, nunca tomados del cliente? 5. ¿El login, el reset de contraseña y cada endpoint de IA o de API paga requieren auth y tienen rate limits y un tope de gasto? 6. ¿La suscripción se verifica en el servidor para cada feature paga, no solo en la app?"

**Transcripción:** ¿Y si abro tu app, copio la clave de tu base de datos que está en tu código y pido todos los usuarios que tenés? ¿Y si hago clic en inspeccionar y busco en tu código la palabra "secret"? ¿Y si edito mi perfil y pongo mi rol en admin? ¿Y si cambio el precio del checkout de $49 a $1? ¿Y si llamo a tu feature de IA en loop toda la noche a tu cuenta? ¿Y si cancelo mi suscripción pero sigo usando tu app? Si armaste tu app con IA y no sabés la respuesta a las siete, copiá el prompt de mi caption en Claude antes de lanzar.

**Qué dice / enseña:** Prompt de auditoría de seguridad de 6 puntos para apps vibecoded, cada uno con un ataque concreto: (1) RLS en todas las tablas + qué ve un usuario deslogueado con la clave pública; (2) secretos en frontend/bundle/historial de git → mover al server y rotar; (3) mass assignment: el usuario no puede setear rol/plan/créditos/precio, whitelist de campos editables; (4) precios y totales calculados en el server ($49 → $1); (5) auth + rate limit + tope de gasto en login, reset de password y endpoints de IA/API paga; (6) suscripción verificada server-side en cada feature paga (cancelar y seguir usando). Pide que para cada punto muestre el archivo y lo arregle.

**Herramientas/skills que menciona:** Claude (prompt en el caption); row level security (Supabase-style), git history.

**Cómo aplicarlo:** Pegar el prompt tal cual en Claude Code antes de lanzar cualquier app. Lo absorbe `vibecoding-launch-checklist` (como prompt de auditoría listo para pegar y para completar ítems: mass assignment, tope de gasto en IA, chequeo de suscripción server-side, secretos en historial de git).

---

### 178.
## Nuhu Shaik (nuhushaik) — https://www.instagram.com/p/Dgbui4OxMT0/

**Caption:** Comentá DESIGN y te mando una guía gratis.

**Transcripción:** Usá un skeleton en vez de un spinner para que se sienta como que ya cargó. Mostrá la animación de una interacción antes de que el servidor la confirme. Empezá a subir el archivo antes de que toquen "publicar". Cargá el próximo post antes de que lleguen para que se sienta que ya estaba ahí. Salteá el spinner directamente cuando la carga es rápida. Decí lo que está pasando de verdad en vez de "cargando" para que la espera se sienta que vale la pena. Buscá mientras escriben para que los resultados aparezcan antes de que terminen. Mantené las animaciones cortas para que no tengan que esperar. Acelerá la barra de progreso al final para que se sienta más rápida de lo que es. Comentá design y te mando mi guía completa.

**Qué dice / enseña:** 9 técnicas de velocidad percibida: skeleton en vez de spinner; UI optimista (animar la interacción antes de la confirmación del server); upload anticipado (empezar a subir antes de "publicar"); prefetch del siguiente contenido; no mostrar spinner en cargas rápidas; mensajes de estado específicos en vez de "cargando"; búsqueda mientras se tipea; animaciones cortas; barra de progreso que acelera al final. La "guía completa" está gateada por comentario (sin contenido verificable).

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Usarlo como checklist de loading states al pulir una app. Lo absorbe `web-app-animations` (sección loading states / velocidad percibida); los ítems de UX de pulido también encajan en el bloque de UX de `vibecoding-launch-checklist`.

---

### 179.
## Charles Liu (charles.unemployed) — https://www.instagram.com/p/Dgc8DxcsoY4/

**Caption:** Hicieron falta 13 principios de diseño para que un componente chiquito se sienta bien. Mi favorito es animar solo el delta: al pasar de 24 a 25, solo se mueve el último dígito.

**Transcripción:** Este es el selector de edad que te da la IA. Hacelo arrastrable y arreglá la jerarquía visual. Ahora se ve diseñado. Animá la transición y agregá un poco de snapping. Ahora se siente vivo. Agregá una animación de blur y hacé consistente el espaciado de la tipografía. Ahora se siente pulido. Dale algo de momentum y hacé que cada año haga clic. Ahora no podés dejar de jugar con él. Y curvalo como una rueda de verdad. Ahora sí está finalmente pulido. No pares cuando funciona. Seguime para la parte dos.

**Qué dice / enseña:** Proceso de iteración de un selector de edad generado por IA hasta que se siente premium, en capas: (1) draggable + jerarquía visual → "diseñado"; (2) transición animada + snapping → "vivo"; (3) blur en la animación + espaciado tipográfico consistente → "pulido"; (4) momentum/inercia + click (feedback háptico/sonoro) por cada año → "adictivo"; (5) curvarlo como rueda 3D. Principio extra del caption: animar solo el delta (de 24 a 25 solo se mueve el último dígito). Mensaje: no parar cuando "funciona".

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Al pulir un input/picker o contador numérico, pedirle a Claude estas capas en orden y animar solo los dígitos que cambian. Lo absorbe `web-app-animations` (pulido de componentes y contadores numéricos).

---

### 180.
## Julian Xu (julianxuofficial) — https://www.instagram.com/p/DgcWRzLzk7E/

**Caption:** Comentá "UNSLOP" y te mando la skill para arreglar tus sitios con estética de IA genérica ("AI slop").

**Transcripción:** Dios, ¿qué es este sitio basura de slop? Primero, sacá la basura y reemplazala con assets de Higgsfield. Mucho mejor. Matá el gradiente violeta. Uní los links duplicados del nav. Sacá contenedores redundantes. Integrá los assets con los fondos. Sacá badges engañosos. Cortá íconos decorativos. Usá un solo color de acento. Priorizá una sola acción principal. Nombrá al autor de entrada. Usá un color de texto sólido. Limitá los estilos tipográficos que compiten. Alineá los elementos relacionados. Ocultá metadata interna. Reemplazá el relleno con cosas específicas. Reemplazá métricas de vanidad. Agrupá el contenido relacionado. Respaldá las afirmaciones con evidencia. Revelá detalles bajo demanda. Elegí un nombre distintivo. Comentá unslop para la skill completa para arreglar cualquier sitio slop.

**Qué dice / enseña:** Checklist de ~20 arreglos para un sitio con estética genérica de IA: reemplazar imágenes genéricas por assets propios/generados de calidad; matar el gradiente violeta; unir links duplicados del nav; sacar contenedores redundantes; integrar assets con el fondo; sacar badges engañosos e íconos decorativos; un solo color de acento; una sola acción principal; nombrar al autor arriba; texto en color sólido (no gradiente); limitar estilos tipográficos; alinear elementos relacionados; ocultar metadata interna; reemplazar relleno por especificidades y métricas de vanidad por evidencia; agrupar contenido relacionado; revelar detalles bajo demanda (progressive disclosure); nombre distintivo. La skill "UNSLOP" está gateada por comentario (sin contenido verificable).

**Herramientas/skills que menciona:** Higgsfield (assets), skill "UNSLOP" (no verificable).

**Cómo aplicarlo:** Pasar la landing por este checklist o directamente por `taste-skill:redesign-skill` / `impeccable`, que ya cubren lo mismo. Para el registro propio, va a `vibecoding-launch-checklist` (pulido de UX/visual antes de lanzar). Ojo: usar Higgsfield gasta créditos, pedir confirmación antes.

---

### 181.
## Ronan McDonnell (ecomwithronan) — https://www.instagram.com/p/DgZJA66pRuL/

**Caption:** Esta tienda está imprimiendo plata. Esto es por qué.

**Transcripción:** Esta tienda hace 40k por mes con un solo producto. No es el producto, así que les muestro qué es en realidad. Tienen una oferta simple, tipo 15% off con este código de primera compra. Lo podés copiar directo del banner y aplicarlo directo en el carrito. Y es bastante inteligente, porque cuanta más fricción saques de esta parte del proceso, más alta va a ser tu tasa de conversión. Combinado con el bundle, esto se vuelve una oferta muy fuerte. También tienen un upsell que resuelve el próximo problema del cliente después de comprar el primer producto. Mucha prueba social, como este slider de reseñas, y esto es importante porque la gente necesita confiar en tu producto antes de comprar. Urgencia, como este ticker de stock casi agotado, y esto es importante porque así los clientes compran en su primera sesión. Y por último, videos UGC mostrando el producto. Reconozco la mayoría de las secciones que usa esta tienda, y también la estrategia del cart drawer, porque vienen de una app que yo también uso. Se llama Sternify. Así que si querés armar una página de producto como esta, te recomiendo mucho que pruebes Sternify. Tienen una prueba gratis ahora mismo, así que aprovechala.

**Qué dice / enseña:** Anatomía de una página de producto de tienda monoproducto que factura 40k/mes: (1) código de 15% off de primera compra copiable desde el banner y aplicable en el carrito (menos fricción = más conversión); (2) bundle que combinado con el descuento hace una oferta fuerte; (3) upsell que resuelve el siguiente problema del cliente; (4) prueba social con slider de reseñas; (5) urgencia con ticker de stock bajo para que compren en la primera sesión; (6) videos UGC del producto; (7) estrategia de cart drawer. Es contenido patrocinado/afiliado de Sternify.

**Herramientas/skills que menciona:** Sternify (app de secciones de página de producto y cart drawer para Shopify; promocionada con free trial).

**Cómo aplicarlo:** Usarlo como checklist al relevar o armar la página de producto de una marca de ecommerce: anotar en el relevamiento si tiene cada elemento. Lo absorbe `nueva-marca` (qué relevar de la oferta/página) y la sección "CRO y pricing de e-commerce" de `cosas-para-tener-en-cuenta`. Tomar con pinzas: es un ad de Sternify.

---

### 182.
## Charles Liu (charles.unemployed) — https://www.instagram.com/p/DgagkyvxnlO/

**Caption:** ¿Cuántas acertaste? Inspiración: Emil Kowalski.

**Transcripción:** ¿Cuál es mejor? Es la A. Todo lo que entra o sale de la pantalla debería usar ease-out para que se sienta ágil. ¿Cuál es mejor? Es la B. Los paneles ya entran deslizándose, así que si los links también se animan, el peso extra se siente molesto. ¿Cuál es mejor? Es la B. A crece 5% en 300ms, lo que normalmente es demasiado para un efecto hover. Querés 2%, que es como el punto justo.

**Qué dice / enseña:** Tres reglas de micro-animación (basadas en Emil Kowalski): (1) todo lo que entra o sale de pantalla usa ease-out; (2) si el contenedor (panel) ya se anima al entrar, no animar también sus hijos (links): el peso extra molesta; (3) hover de escala: 5% en 300ms es demasiado, ~2% es el punto justo.

**Herramientas/skills que menciona:** Ninguna (referente: Emil Kowalski).

**Cómo aplicarlo:** Aplicar como reglas fijas al revisar animaciones de una web. Lo absorbe `web-app-animations` (timing/easing y hover).

---

### 183.
## Kyle Barrett (kyleleebarrett) — https://www.instagram.com/p/DgYw3GpAVwD/

**Caption:** El video con más retorno por segundo de internet. @hormozi

**Transcripción:** Este es el video con más valor por segundo que hay en internet. Vi todos los videos de YouTube, entrevistas y lives de Alex Hormozi, no una vez, sino varias. Estos son los cinco principios más importantes para ganarle a cualquiera en cualquier cosa. El libre albedrío no existe: si podés manipular todas las variables del entorno de alguien, podés controlar su comportamiento el 100% del tiempo. El loop del método científico es un ciclo de iteración. Tenés la velocidad para completar ese ciclo de iteración, después tenés la velocidad entre distintos ciclos de iteración, y después tenés las mejoras por iteración. Estrategia: cómo asignás recursos limitados contra opciones ilimitadas. Hay mil formas distintas de hacer crecer el negocio, pero la pregunta es cuál lo va a hacer crecer más. Este caño es tu objetivo. El ancho del caño es lo que hacés. El resultado de lo que hacés se representa por lo rápido que viaja el agua de un lado al otro del caño. Pensá en muchas relaciones causa-efecto en secuencia, como un proceso. Lo más rápido que va a viajar el agua de un lado al otro depende completa y enteramente del ancho de la parte más angosta del caño. Esa es tu restricción. Nada más importa. Pensamiento de primeros principios: acá está la definición, acá hay unos ejemplos. Solo unas pocas personas en el mundo lo entienden del todo, y yo no soy una de ellas. Tengo un Google Doc de 30 páginas con todo lo que aprendí de Alex Hormozi. Mandame un DM, seguime. No tengo nada para venderte.

**Qué dice / enseña:** Cinco principios atribuidos a Alex Hormozi: (1) el comportamiento lo controla el entorno (cambiá las variables del entorno para cambiar conductas); (2) velocidad de iteración en 3 componentes: velocidad para completar un ciclo, tiempo entre ciclos y mejora por ciclo; (3) estrategia = asignar recursos limitados entre opciones ilimitadas, elegir la que más hace crecer el negocio; (4) teoría de la restricción: el resultado depende de la parte más angosta del "caño" (proceso en secuencia), atacá solo el cuello de botella; (5) pensamiento de primeros principios (sin desarrollo en el reel). El Google Doc de 30 páginas está gateado por DM (sin contenido verificable).

**Herramientas/skills que menciona:** Ninguna (Google Doc gateado por DM).

**Cómo aplicarlo:** Para priorizar en un negocio/ecommerce: identificar el cuello de botella del embudo y atacar solo ese; medir y acortar los ciclos de testeo (ej. de creatividades). Lo absorbe la sección "Estrategia / negocio" de `cosas-para-tener-en-cuenta`; el doc va a "cosas mencionadas sin contenido verificable".

---

### 184.
## illdari | UI Motion (illdari) — https://www.instagram.com/p/DgXYGwOtrsn/

**Caption:** ¿Lo saltearías si fuera un ad de YouTube? #motiondesign #motiongraphics #aftereffects #uimotion #sfx

**Transcripción:** (sin voz, solo música)

**Qué dice / enseña:** Pieza de UI motion con SFX (hecha en After Effects, según los hashtags) presentada como si fuera un ad de YouTube. No hay enseñanza explícita ni en voz ni en caption; el valor es visual y no es verificable desde los datos disponibles (sin contenido verificable).

**Herramientas/skills que menciona:** After Effects (por hashtag).

**Cómo aplicarlo:** Solo como referencia de estilo de ad en formato UI motion + SFX; si se quiere replicar, ver el video y usar `motion-effects` / `hyperframes`. Va a "cosas mencionadas sin contenido verificable".

---

### 185.
## Kunal Sharma | Product Design + AI (kunaluxui) — https://www.instagram.com/p/DgX3GwRosdH/

**Caption:** 10 skills de diseño para Claude, rankeadas por estrellas en GitHub. Si la UI que te arma la IA se ve siempre igual, una de estas lo arregla (la numeración del caption original está rota; ordenadas de menos a más estrellas): Scroll World (11k★), cualquier marca como landing 3D con scroll — github.com/oso95/scroll-world · Jakub's Skills (13k★), los detalles chicos que hacen que la UI se sienta pulida — github.com/jakubkrehel/skills · Stitch Skills (15k★), conecta Claude con Google Stitch — github.com/google-labs-code/stitch-skills · Frontend Slides (33k★), decks escritos en HTML — github.com/zarazhangrui/frontend-slides · Website Cloner (40k★), pegás una URL y obtenés una copia funcionando — github.com/JCodesMore/ai-website-cloner-template · Hallmark (63k★), páginas que dejan de verse hechas por IA — github.com/Nutlope/hallmark · Diagram Design (76k★), más de 50 estilos de diagrama editorial — github.com/cathrynlavery/diagram-design · Archify (102k★), ideas y codebases como diagramas — github.com/tt-a1i/archify · Taste Skill (123k★), dirección de arte real para tu agente — github.com/Leonxlnx/taste-skill · UI UX Pro Max (156k★), guía de diseño para cualquier stack — github.com/nextlevelbuilder/ui-ux-pro-max-skill. Guardalo antes de tu próximo build con Claude.

**Transcripción:** (sin voz, solo música)

**Qué dice / enseña:** Lista de 10 repos de skills de diseño para Claude Code con estrellas y URL (ver caption). Ya instaladas en el setup: Taste Skill y Stitch Skills (vía `taste-skill:stitch-skill`). Nuevas para evaluar: UI UX Pro Max, Hallmark, Jakub's Skills, Scroll World, Website Cloner, Frontend Slides, Diagram Design, Archify. Las estrellas son las que declara el autor, no verificadas acá.

**Herramientas/skills que menciona:** Scroll World, Jakub's Skills, Stitch Skills / Google Stitch, Frontend Slides, AI Website Cloner Template, Hallmark, Diagram Design, Archify, Taste Skill, UI UX Pro Max (todas con URL de GitHub en el caption).

**Cómo aplicarlo:** Revisar los repos (leer el código antes de instalar, son de terceros) y, si alguno suma, agregarlo a la sección 6 "Diseño visual y UI/UX" de `INDICE-SKILLS.md`. Mientras tanto, registrarlo en el "Catálogo" de `cosas-para-tener-en-cuenta`. Jakub's Skills apunta a detalles de pulido, relevante para `web-app-animations`.

---

### 186.
## The offbook (theoffbook) — https://www.instagram.com/p/DfZdUD2SU_a/

**Caption:** El cliente dice: "es solo un cambio chiquito" 🤷🏻‍♂️

**Transcripción:** Tu cliente aprobó la web. La entregaste. Te pagó. Y tres días después te llega este mensaje: "Hola, solo un cambio chiquito". Decís que sí. Después llega otro mensaje: ¿podemos cambiar la home? ¿Podemos agregar un sistema de reservas? ¿Podemos rediseñar el menú? Pará un momento. Eso ya no es un cambio chiquito. Esto es lo que tenés que hacer antes de empezar cualquier proyecto: definí claramente cuántas revisiones incluye tu precio. Separá correcciones chicas de funcionalidades nuevas. Por ejemplo, arreglar un error de ortografía es una corrección; agregar un sistema de pago online es trabajo nuevo, y el trabajo nuevo necesita un presupuesto nuevo. Nunca asumas que el cliente entiende la diferencia. Ponelo por escrito antes de que arranque el proyecto. Ser buen desarrollador no significa trabajar gratis para siempre.

**Qué dice / enseña:** Cómo evitar el "scope creep" con clientes de desarrollo web: (1) fijar por escrito, antes de arrancar, cuántas rondas de revisión incluye el precio; (2) distinguir "corrección" (ej. un typo) de "funcionalidad nueva" (ej. pagos online, sistema de reservas, rediseño de menú); (3) todo trabajo nuevo lleva presupuesto nuevo; (4) no asumir que el cliente entiende esa diferencia: explicitarla en el contrato.

**Herramientas/skills que menciona:** Ninguna

**Cómo aplicarlo:** Si Benjamín hace webs/tiendas para terceros, sumar una cláusula de revisiones incluidas + definición de "corrección vs. trabajo nuevo" a su propuesta/contrato tipo. Va a `cosas-para-tener-en-cuenta` (Estrategia / negocio).

---

### 187.
## Ashutosh (ashutoshwithclaude) — https://www.instagram.com/p/DgSbDUBxUx_/

**Caption:** Una empresa valuada en USD 6.600 millones filtró el código de sus usuarios, y tenía todo un equipo de seguridad. La mayoría de las apps hechas rápido con IA tienen las mismas puertas abiertas: API keys expuestas, una base de datos sin candado, contraseñas que cualquiera puede leer. Una sola key robada le costó a una startup de tres personas USD 82.314 en dos días. Así que antes de que un desconocido encuentre tus agujeros, encontralos vos. PentAGI es gratis en GitHub: corre un equipo de hackers IA en tu propia laptop, ataca tu app y te da un reporte de cada forma de entrar. Después Claude arregla cada uno. Comentá SHIELD y te mando la guía de instalación gratis. Testeá solo apps que sean tuyas.

**Transcripción:** (sin voz, solo música)

**Qué dice / enseña:** Los tres agujeros típicos de apps vibecodeadas: API keys expuestas, base de datos sin control de acceso, contraseñas legibles. Dato: una key robada costó USD 82.314 en 2 días a una startup de 3 personas. Propone hacer un pentest automatizado propio con PentAGI (open source, corre local con agentes que atacan la app y generan un reporte) y después pasarle el reporte a Claude para que arregle cada hallazgo. Advertencia: usarlo solo sobre apps propias. La guía de instalación está gateada por DM ("comentá SHIELD").

**Herramientas/skills que menciona:** PentAGI (GitHub, gratis), Claude.

**Cómo aplicarlo:** Agregar a `vibecoding-launch-checklist` el paso "correr un pentest automatizado (ej. PentAGI) contra tu propia app antes de lanzar y darle el reporte a Claude para corregir", junto con el dato del costo de una key filtrada como motivador. La guía en sí no es verificable (gateada por DM).

---

### 188.
## Charles Liu (charles.unemployed) — https://www.instagram.com/p/Df2bCxfjESX/

**Caption:** Usá esto como checklist la próxima vez que una IA te diseñe algo. Las fáciles para arrancar: números tabulares, estados de carga reales y un solo color de acento. Comentá "unslop" para mi skill unslop 🧹

**Transcripción:** Borrá los badges de relleno. Sacá las etiquetas redundantes. Sacale la cursiva a la palabra random de tu header. Usá monoespaciada solo donde haga falta. Usá un design system. Mostrá el producto real. Agrandá la funcionalidad principal. Agrupá con espaciado. Hacé el titular más específico. Enfatizá el CTA. Agregá un color de acento. Mantené los íconos consistentes. Sacá adornos innecesarios. Radio interno igual a radio externo menos padding. Mejorá el contraste del texto. Cortá bien las líneas del titular. Alineá a ojo, no solo por medida en píxeles. Números tabulares. Agregá estados de carga. Animá feedback útil. Seguime para más.

**Qué dice / enseña:** Checklist de 20 puntos para "des-slopear" un diseño hecho por IA: borrar badges de relleno y labels redundantes; quitar la palabra en cursiva del header; monoespaciada solo donde corresponde; usar design system; mostrar el producto real y agrandar la feature principal; agrupar con espaciado; titular específico; CTA enfatizado; un solo color de acento; íconos consistentes; sin adornos; radio interno = radio externo − padding; mejor contraste de texto; corte de líneas del titular cuidado; alineación óptica; `tabular-nums` en números; estados de carga reales; animar solo feedback útil. Arranque recomendado: tabular nums, loading states, un acento.

**Herramientas/skills que menciona:** Skill "unslop" del autor (gateada por DM, comentá "unslop").

**Cómo aplicarlo:** Usarlo como checklist de revisión al auditar una UI hecha por Claude; lo absorbe `vibecoding-launch-checklist` (sección pulido de UX) y la parte de loading states/feedback animado va a `web-app-animations`. La skill "unslop" va a "cosas mencionadas sin contenido verificable".

---

### 189.
## Allen Butts (allenbutts.ai) — https://www.instagram.com/p/Df7g8ezksNB/

**Caption:** ¿ChatGPT recomienda tu negocio? 1. Preguntale a ChatGPT quién es el mejor en lo que hacés, en tu ciudad. 2. Si no sos vos, abrí Claude, pegá el link de tu web y decile: "leé mi sitio web y escribí mi archivo llms.txt". 3. Subí el archivo a tu web. Es gratis probarlo, no es una promesa: ninguna empresa de IA dijo todavía que lea ese archivo.

**Transcripción:** (sin voz, solo música)

**Qué dice / enseña:** Mini-proceso de "GEO" (aparecer en respuestas de IA): (1) testear preguntándole a ChatGPT "¿quién es el mejor en [rubro] en [ciudad]?"; (2) si no aparecés, pedirle a Claude con tu URL: "read my website and write my llms.txt file"; (3) publicar el `llms.txt` en la raíz del sitio. El propio autor aclara que es una apuesta gratis: ninguna empresa de IA confirmó que lea ese archivo.

**Herramientas/skills que menciona:** ChatGPT, Claude, archivo `llms.txt`. Prompt: "read my website and write my llms.txt file".

**Cómo aplicarlo:** Para las tiendas/marcas que releve, sumar como paso opcional y barato: chequear si ChatGPT recomienda la marca y generar un `llms.txt` con Claude. Va a `cosas-para-tener-en-cuenta` (Estrategia / negocio) con la salvedad de que no hay confirmación de que los LLMs lo lean.

---

### 190.
## Mihail (lepadatu.dev) — https://www.instagram.com/p/DgXj83kSSV2/

**Caption:** Todo el mundo se da cuenta de que esta web la hizo una IA. Cada "tell", arreglado de a uno en la misma página: blobs brillantes → color plano; la serif itálica "fancy" → una sola fuente; emojis → íconos reales; Inter → Manrope; 82 tamaños de fuente → una escala tipográfica; 81 gaps distintos → una grilla de espaciado; animaciones stock → una sola curva de easing; reseñas falsas de 5 estrellas → espacios en blanco para reseñas reales; un botón muerto → un link real. Cada fix es una regla de la skill gratuita de landing pages de Elaya, aplicada a la página real y re-chequeada con un script: de 10 tells a 0. Después un prompt más: "miralo como un director de arte". La página final es lo que Claude Code armó con la skill más ese prompt. (La máquina de espresso "Ferro 58" es inventada y las fotos son renders de IA.) Comentá SLOP y te mando la skill y el prompt. Skill de @elayadesigns.

**Transcripción:** Todo el mundo se da cuenta de que esta web la hizo una IA. Arreglemos cada señal. ¿Blobs brillantes? Afuera. Color plano. ¿La fuente itálica fancy? Afuera. Los emojis pasan a ser íconos reales. ¿La fuente que elige toda IA? Cambiada. Todos los tamaños de fuente se ajustan a una escala. Todos los gaps se ajustan a una grilla. Animaciones que desaceleran de forma natural. Las reseñas falsas pasan a ser espacios para reseñas reales. Y el botón muerto por fin lleva a algún lado. Cero señales. Igual parece un template. Así que, un prompt más: "miralo como un director de arte". Ahora la máquina se vende sola. Misma máquina, mismas fotos. Las reglas son de la skill gratuita de landing pages de Elaya. Comentá Slop y te mando la skill y ese prompt. Seguime para más tips de Claude Code.

**Qué dice / enseña:** Las 9-10 señales de "web hecha por IA" y su arreglo: blobs con glow → color plano; serif itálica decorativa → una sola fuente; emojis → set de íconos; Inter → Manrope; unificar tamaños (82 → una escala tipográfica) y gaps (81 → una grilla de espaciado); una sola curva de easing con desaceleración natural; nada de reseñas falsas (dejar placeholders para reales); ningún botón sin destino. Clave del proceso: aplicar las reglas y verificarlas con un script (10 tells → 0), y recién ahí un segundo pase con el prompt "look at it like an art director", porque sin tells igual queda con cara de template.

**Herramientas/skills que menciona:** Claude Code; skill gratuita de landing pages de Elaya (@elayadesigns, gateada por DM con "SLOP"); fuente Manrope; prompt "look at it like an art director".

**Cómo aplicarlo:** Para landings hechas con Claude: (1) pasada de reglas anti-slop (ya cubierto por `taste-skill`/`impeccable`), (2) contar tamaños de fuente y gaps distintos como métrica, (3) cerrar con el prompt de director de arte. Las reglas de pulido van a `vibecoding-launch-checklist`; la "una sola curva de easing" a `web-app-animations`. La skill de Elaya va a "cosas mencionadas sin contenido verificable".

---

### 191.
## Pierre (pierredelcourr) — https://www.instagram.com/p/DgX6BWhR3AJ/

**Caption:** ¿No querés que te demanden por tu web? 😬

**Transcripción:** (sin voz, solo música)

**Qué dice / enseña:** Sin contenido verificable: el reel es solo música y el caption no detalla qué puntos legales trata (presumiblemente requisitos legales de un sitio web: políticas, cookies, accesibilidad, licencias de imágenes/fuentes), pero nada de eso está en el texto ni en el audio disponible.

**Herramientas/skills que menciona:** Ninguna

**Cómo aplicarlo:** No hay nada accionable concreto. Registrar en "cosas mencionadas sin contenido verificable"; el tema legal de webs ya lo cubre `vibecoding-launch-checklist` (sección legal).

---

### 192.
## Arshan Adili (arshan.adili) — https://www.instagram.com/p/DgWKA5Mybuu/

**Caption:** Así arreglás tu formulario de registro.

**Transcripción:** "Hey Claude, mi formulario de registro parece AI slop." Sacá el captcha de semáforos. "Creá tu cuenta para empezar." Un campo de confirmar contraseña. Reglas de contraseña que aparecen recién después de que fallo. Campos separados de nombre y apellido. Teléfono obligatorio. "Usuario ya existe" después de que completé todo. La letra chiquita gris de "al registrarte aceptás". Una casilla de marketing ya tildada. 10 campos en una sola pantalla. Sin "Iniciar sesión con Apple". Un botón gris deshabilitado que no dice por qué. Ahora la gente sí lo termina. Comentá "sign up" y te mando el prompt.

**Qué dice / enseña:** Lista de 12 anti-patrones de formularios de registro a eliminar: captcha de imágenes (semáforos); copy genérico "Create your account to get started"; campo "confirmar contraseña"; reglas de contraseña que se muestran recién tras el error (mostrarlas antes/en vivo); nombre y apellido en campos separados (usar uno); teléfono obligatorio; error de "usuario ya tomado" al final (validar en vivo); texto legal diminuto en gris; checkbox de marketing pre-tildado; 10 campos en una sola pantalla; falta "Sign in with Apple"; botón deshabilitado que no explica qué falta.

**Herramientas/skills que menciona:** Claude; prompt del autor (gateado por DM, "sign up").

**Cómo aplicarlo:** Checklist directo para revisar el signup de cualquier app que lance. Va a `vibecoding-launch-checklist` (pulido de UX). El prompt en sí va a "cosas mencionadas sin contenido verificable".

---

### 193.
## Adi (buildercult) — https://www.instagram.com/p/DgWLrV9vj0T/

**Caption:** Cinco tests que muestran si tu app fue hecha como si fuera una web. Agarrá el celular y hacelos ya. Comentá "NATIVE" y te mando los cinco y el prompt 📩

**Transcripción:** (sin voz, solo música)

**Qué dice / enseña:** Sin contenido verificable: promete 5 tests para detectar si una app mobile (React Native/iOS) se siente "web" en vez de nativa, pero los tests y el prompt están gateados por DM ("NATIVE") y no aparecen ni en el caption ni en audio.

**Herramientas/skills que menciona:** Ninguna verificable (menciona un prompt gateado).

**Cómo aplicarlo:** Registrar en "cosas mencionadas sin contenido verificable" como tema pendiente: "tests de sensación nativa en apps mobile".

---

### 194.
## Borja Obeso (borja.obeso) — https://www.instagram.com/p/DgWA9zAhuk6/

**Caption:** ¿Por qué la IA es tan mala escribiendo contenido, a pesar de todos los videos de YouTube y hooks virales que le diste? Porque lo único que Claude saca de esos videos son los pasos: claim fuerte, lista numerada, CTA. Copia los pasos y se pierde el pensamiento detrás. La solución es dejar de darle pasos a Claude y enseñarle a pensar. Esto se llama "story loop". La gente no saltea los videos aburridos: saltea los terminados. Así que mantenés una pregunta abierta desde el primer segundo hasta el último: 1. Lo que está en juego: alguien por quien hinchar, algo en riesgo, un reloj. 2. La gran pregunta: una pregunta clara en los primeros segundos. 3. El amague (head fake): planteás A y girás a B. 4. El re-hook: abrís un loop nuevo mientras se cierra otro. Lo puse todo en una skill: pegás cualquier guion y Claude marca dónde la gente podría saltear y reescribe esas líneas. Comentá SKILL y te mando la skill, la guía y el plugin Pozy.

**Transcripción:** ¿Por qué la IA es tan mala escribiendo contenido, a pesar de todos los videos de YouTube y hooks virales que le diste? Porque lo único que Claude saca de esos videos son los pasos. Paso 1, claim fuerte. Paso 2, lista numerada. Paso 3, CTA. Copia los pasos y se pierde el pensamiento detrás. La solución es dejar de darle pasos a Claude y enseñarle a pensar. Esto se llama el story loop. La gente no saltea los videos aburridos: saltea los que ya terminaron. Así que mantenés una pregunta abierta desde el primer segundo hasta el último. Lo que está en juego, la gran pregunta, el amague y el re-hook. Puse todo eso en una skill. Pegás cualquier guion y Claude te muestra dónde la gente va a saltear, y después reescribe esas líneas. Usala mientras escribís o pedile a Claude que audite los videos que ya publicaste. Comentá skill y te mando la skill Story Loop, la guía para configurarla y el plugin Posi.

**Qué dice / enseña:** Principio de retención "story loop": la gente no abandona videos aburridos, abandona los que se sienten terminados; hay que mantener una pregunta abierta del segundo 0 al final. Cuatro piezas: (1) stakes: alguien por quien hinchar + algo en riesgo + un reloj; (2) una gran pregunta clara en los primeros segundos; (3) head fake: preparar A y girar a B; (4) re-hook: abrir un loop nuevo justo cuando se cierra otro. Además: darle a Claude principios ("cómo pensar") en vez de plantillas de pasos, y usarlo para auditar guiones marcando dónde se saltearía la gente y reescribiendo solo esas líneas.

**Herramientas/skills que menciona:** Claude; skill "Story Loop" y plugin "Pozy/Posi" del autor (gateados por DM, "SKILL").

**Cómo aplicarlo:** Sumar el story loop como sección de estructura en `reel-script-writer` y un modo "auditoría de skip points" (pegar guion → marcar líneas donde se cierra la pregunta → reescribirlas). La skill/plugin del autor va a "cosas mencionadas sin contenido verificable".

---

### 195.
## Arshan Adili (arshan.adili) — https://www.instagram.com/p/DgWDUqku3HB/

**Caption:** Asegurate de que esto no se rompa en tu app ❌

**Transcripción:** (sin voz, solo música)

**Qué dice / enseña:** Sin contenido verificable: el reel es solo música y el caption no lista qué elementos revisar (probablemente casos borde de UI en apps, por el contexto de la cuenta), pero no hay datos concretos en el material disponible.

**Herramientas/skills que menciona:** Ninguna

**Cómo aplicarlo:** Registrar en "cosas mencionadas sin contenido verificable"; el tema "qué se rompe en apps vibecodeadas" ya lo cubre `vibecoding-launch-checklist`.

---

### 196.
## Ariakit (ariakitjs) — https://www.instagram.com/p/DgVq7kDSK1N/

**Caption:** Tus esquinas anidadas se ven mal, y el arreglo no es solo restar el padding. Esta es la matemática de diseño UI que hace que las esquinas de un botón encajen con las de su card, desde paddings ajustados hasta amplios, en 3 pasos.

**Transcripción:** Hasta Claude se equivoca con esto. Si no entendés esta regla de diseño, tu UI siempre va a parecer slop. Y aunque ya la conozcas, probablemente te falten dos detalles importantes. Mirá esta card. La card y su botón usan el mismo radio, 12 y 12. Entonces el gap es de 4 píxeles a los costados, pero casi 6 en la esquina. Eso es lo que se siente raro. Tres pasos lo arreglan, y en el último te muestro la excepción que la mayoría pasa por alto. Paso uno: compartir el centro. Toda esquina redondeada es parte de un círculo. Estas dos tienen centros distintos. Alinealos y el gap es 4 en todo el contorno. La cuenta es una resta: radio externo menos padding. 12 menos 4: 8. Cambiá el radio o el padding y sigue valiendo. Esto se llama border radius concéntrico. Paso dos: no te quedes ahí, porque hasta un borde de 1 píxel lo rompe. Ponelo de nuevo y los centros se separan. El radio externo arranca en el borde de afuera, así que todo lo que hay entre los dos bordes cuenta: 12 menos 1 menos 4: 7. Paso tres: este es complicado, guardalo antes de que arranquemos, vas a querer volver. O mandáselo a un amigo, sí, aunque ese amigo sea Claude. Acá está la trampa: la resta solo funciona con paddings chicos. Más padding, radio más chico: 4, 2, 0. Con tanta distancia, las dos esquinas dejan de leerse como un par. Así que mantenete concéntrico, pero nunca bajes de la mitad del radio de la card; acá, eso es 6. Después, a medida que los bordes se separan, volvé de a poco al radio propio del botón. Vuelve del todo cuando el padding llega al doble del radio de la card. Ahora jugá con eso: cualquier padding, cualquier borde, cualquier radio, y las esquinas siempre encajan.

**Qué dice / enseña:** Regla de border-radius concéntrico en 3 pasos: (1) radio interno = radio externo − padding (card 12, padding 4 → botón 8); usar el mismo radio en ambos (12/12) deja gap de 4 px a los lados y ~6 en la esquina; (2) si hay borde, también se resta: 12 − 1 (borde) − 4 (padding) = 7; (3) excepción con paddings grandes: la resta lleva a radios 4, 2, 0 y las esquinas dejan de leerse como par; poner un piso de la mitad del radio de la card (12 → mínimo 6) y, a medida que crece el padding, volver gradualmente al radio propio del botón, alcanzándolo del todo cuando el padding = 2 × radio de la card.

**Herramientas/skills que menciona:** Ninguna (menciona que Claude suele equivocarse con esto).

**Cómo aplicarlo:** Agregar la fórmula completa (con borde, piso de r/2 y transición hasta padding = 2r) a la checklist de pulido de UX de `vibecoding-launch-checklist`, para pedirle a Claude que la aplique en cards/botones anidados.

---

### 197.
## rxz (@rxz) — https://www.instagram.com/p/DfThAOHqPEc/

**Caption:** "Uníte al Discord para el rol OG." #robloxdev #robloxai #gamedev #claude #roblox #robloxstudios #robloxmap #vibecode

**Transcripción:** "Tu mapa vibe-codeado parece slop total. Así se arregla. Solo necesitás estas tres skills. Uno: la skill de modelos 3D de Roblox, que convierte modelos que se ven así en esto. Dos: la skill de mapa de Roblox. La anterior genera las piezas; esta se asegura de que los jugadores puedan llegar a todas, rellena los huecos y esconde las señales de IA. Y tres: la skill de texturas de Roblox. La más chica de las tres pero la de más impacto: los jugadores detectan la IA con solo mirar las texturas, y esta skill lo arregla. Tu mapa se veía horrible solo porque no le diste a tu IA las herramientas correctas. Uníte al Discord, donde regalo todas estas skills, y comentá anti-slop y te las mando."

**Qué dice / enseña:** Un mapa de Roblox generado con IA se delata en 3 capas, y cada una necesita su propia revisión: (1) los modelos 3D (formas toscas/genéricas), (2) el mapa en sí (piezas a las que el jugador no puede llegar, huecos, distribución que "huele" a IA), y (3) las texturas, que según el autor son lo que más rápido delata la IA. Las 3 skills están gateadas detrás del Discord y de comentar "anti-slop" (no se siguieron).

**Herramientas/skills que menciona:** Tres skills propias del autor ("Roblox 3D model", "Roblox map", "Roblox texture"), distribuidas por Discord. No verificadas ni instaladas.

**Cómo aplicarlo:** Al generar un mapa de Roblox con IA, revisarlo en esas 3 pasadas separadas: modelos, recorrido (que todo sea alcanzable caminando/saltando y no queden huecos) y texturas (reemplazar las genéricas por materiales/texturas coherentes, ej. de Polyhaven). Sumado a la skill `roblox`. Originalmente excluido como off-topic en la Tanda 4; recuperado el 2026-12-07 cuando el usuario empezó a hacer juegos de Roblox.

---

### 198.
## Nuhu Shaik (nuhushaik) — https://www.instagram.com/p/DgoQRrCpE-C/

**Caption (resumen):** Ofrece una guía gratis si comentás «APP».

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Por qué un onboarding no convierte y 3 arreglos: (1) dejar de listar funciones y centrarse en el único problema por el que la persona bajó la app; (2) que se venda sola: personalizar y dejar la app armada antes del paywall, para que ya haya puesto tiempo y esfuerzo; (3) confianza real: además de la prueba gratis, decir que no hay riesgo, mostrar la fecha exacta en que termina y ofrecer un recordatorio antes.

**Herramientas/skills que menciona:** Ninguna (guía por DM, no se siguió).

**Cómo aplicarlo:** En una app con suscripción: un problema por pantalla, plan armado antes de los precios y, en el paywall, la fecha en que termina la prueba. Ofrecer el aviso solo si de verdad se manda. Sumado a `cosas-para-tener-en-cuenta.md` (sección de apps con suscripción).

---

### 199.
## agilebot_dev — https://www.instagram.com/p/DfvWFmKoS9l/

**Caption (resumen):** Nunca más escales modelos a mano en Roblox Studio.

**Transcripción:** hablada en inglés; resumida abajo. El audio no nombra el plugin de forma clara.

**Qué dice / enseña:** 3 trucos de Studio: usar un plugin de resize para alargar piezas sin deformarlas; si no se sabe para dónde mira un asiento, ponerle un decal en la cara Front; si un cilindro no se deja escalar en un eje, clic derecho → Union y después escalarlo libre.

**Herramientas/skills que menciona:** Un plugin de resize sin nombre claro y el plugin de IA del autor (no verificados ni instalados).

**Cómo aplicarlo:** Sumado a `roblox` (sección 1). El decal en Front y el Union se hacen con herramientas propias de Studio.

---

### 200.
## yorusdevs — https://www.instagram.com/p/Dgayr2VgH4a/

**Caption (resumen):** Así arma todos sus juegos; el video completo está en su YouTube.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Flujo «blockout»: pedir un plan, leerlo y corregirlo antes de dar el OK; el primer hito va en cajas grises, sin modelos ni texturas, solo el juego andando. Recién si es divertido se pasan los modelos reales zona por zona, y las texturas al final. En su primer juego hubo 120 espadas provisorias y 8 zonas grises antes del arte.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `roblox` (sección 2): no gastar tiempo en arte hasta comprobar que las cajas son divertidas. Vale para cualquier app: primero el flujo feo andando, después el diseño.

---

### 201.
## Aidan Murphy (murphmaxxing) — https://www.instagram.com/p/DgIV3LbhqcL/

**Caption (resumen):** 20 ataques que le pasaron a empresas reales; nombra a Google Cloud, Okta, GitLab y Spotify. Ofrece la guía por DM («PATCH»).

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Lista de 20 ataques: rapid reset (HTTP/2), login con un usuario larguísimo, falsificar SAML, falsificar el mail del login de Microsoft, fuerza bruta de 2FA con alias de GraphQL, reusar un código 2FA, colgar el server con una regex, firmar un JWT con la clave pública, request smuggling, envenenar la caché con un header, saltear el rate limit falseando la IP, leer por fuera de RLS con una vista, predecir tokens hechos con `Math.random`, adivinar un token por tiempo de respuesta, padding oracle en cookies, prototype pollution, inyección en plantillas, XXE, secuestro de WebSocket y clonar un nombre de usuario con Unicode. Los da sin explicar el arreglo.

**Herramientas/skills que menciona:** Guía y prompt por DM (no se siguieron).

**Cómo aplicarlo:** Los que más tocan a una app chica con Supabase están en `vibecoding-launch-checklist` (sección 9) con el arreglo estándar, que no sale del reel: vistas con `security_invoker`, tokens con `crypto`, códigos de un solo uso, nombres normalizados.

---

### 202.
## SoySauce Dev (soysaucedev) — https://www.instagram.com/p/DgOATybhng_/

**Caption (resumen):** Pulí tu juego, no seas vago.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 5 cosas que hacen ver barato un juego: (5) z-fighting, dos piezas en el mismo lugar que parpadean: correr una 0,1 studs; (4) UI hecha con formas sueltas o emojis: usar íconos de verdad; (3) brillos falsos con rectángulos blancos: usar partículas y beams; (2) tutorial de diapositivas que nadie lee: cuatro palabras y flechas que salen del jugador hacia el objetivo; (1) acciones sin reacción: cada clic con sonido, pop y una sacudida chica.

**Herramientas/skills que menciona:** Servicio pago de revisión de juegos del autor.

**Cómo aplicarlo:** Sumado a `roblox` (sección 3). El tutorial de cuatro palabras + una flecha sirve para el primer uso de cualquier app.

---

### 203.
## Yelik Dev (yelik.dev) — https://www.instagram.com/p/DfNfnI6ujN6/

**Caption (resumen):** Grow a Garden: 3 días de desarrollo y 22,3 M de jugadores a la vez, según el autor. Prompt por DM («LOOP»).

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 3 circuitos que hacen volver: (1) algo crece mientras no estás (los cultivos siguen creciendo offline); (2) la tienda se renueva y rota, así que hay que mirar seguido; (3) otros te pueden robar, así que cuidás lo tuyo. Pregunta de control: ¿qué cambia mientras el jugador no está? Si nada cambia, no tiene motivo para volver.

**Herramientas/skills que menciona:** Prompt por DM (no se siguió).

**Cómo aplicarlo:** Sumado a `roblox` (sección 6, señal de retorno). En apps con rachas o ligas: mostrar al abrir qué cambió desde la última vez.

---

### 204.
## AI Sensei (aisenseii) — https://www.instagram.com/p/Dgq87FLIqGZ/

**Caption (resumen):** Junta más de 50 estilos de animación con IA; prompts por DM («ANIMATION»).

**Transcripción:** solo nombra los estilos.

**Qué dice / enseña:** 10 estilos «de videojuego» mostrados con el mismo personaje (un caballero corriendo): HD-2D, cel-shaded 3D, next-gen realista, indie pintado, mundo voxel, vector arcade, consola 8-bit, estrategia isométrica, low-poly de los 90 y LCD verde portátil. El formato también enseña: mismo personaje y misma acción, solo cambia el estilo.

**Herramientas/skills que menciona:** Claude (según el título del video). Prompts por DM, no se siguieron.

**Cómo aplicarlo:** Nombres sumados al vocabulario de estilos de `cosas-para-tener-en-cuenta.md`.

---

### 205.
## Nunes (luiginunesbiz) — https://www.instagram.com/p/Dgr4--nB_9W/

**Caption (resumen):** ¿Qué porcentaje sos?

**Transcripción:** la copia que baja Instagram no tiene audio; esto sale de los subtítulos y los cuadros del video.

**Qué dice / enseña:** Test «¿tu web está en el 1%?» en 5 escalones: (1) un CTA claro sin tener que scrollear; (2) pasar los Core Web Vitals de Google: carga rápido, responde al instante y nada salta; (3) formularios con validación, errores al lado del campo y autocompletado; (4) landing distinta según de dónde viene la visita (Google, Instagram, newsletter): cambian titular y bajada; (5) mapas de calor y pruebas A/B con usuarios reales. Los porcentajes que muestra no tienen fuente.

**Herramientas/skills que menciona:** PageSpeed Insights (en pantalla).

**Cómo aplicarlo:** Escalera para revisar una landing: 1 a 3 siempre; 4 cuando hay más de una fuente de tráfico; 5 recién con visitas suficientes para que el test diga algo. Sumado a `shopify-cro`. El formato «¿qué % sos?» con barra que baja sirve como estructura de reel (`reel-script-writer`).

---

### 206.
## Leonix (leonixai) — https://www.instagram.com/p/DgsYlzTS5Ot/

**Caption (resumen):** Los modelos 3D de Claude eran flojos hasta que le enseñó el «estilo stud». Plugin y curso pagos en su bio.

**Transcripción:** sin voz.

**Qué dice / enseña:** Antes y después: un dragón liso y genérico contra criaturas hechas de bloques con relieve de studs, contorno negro grueso, 2 o 3 colores saturados con acentos que brillan, base circular decorada y partículas. La mejora viene de un estilo muy definido, no de más detalle.

**Herramientas/skills que menciona:** Claude + Blender y el plugin pago Leonix Studs (no verificado).

**Cómo aplicarlo:** Sumado a `roblox` (sección 2) como receta de estilo para describirle a la IA.

---

### 207.
## Leonix (leonixai) — https://www.instagram.com/p/DgvB8RdycQX/

**Caption (resumen):** 10 monstruos marinos hechos con Claude y Blender; pregunta cuál pondrías en tu juego.

**Transcripción:** sin voz, solo música.

**Qué dice / enseña:** Diez criaturas con el mismo sistema (bloques con studs, contorno, base circular, un color dominante + dorado + brillo) y un cierre con las 10 en grilla y la pregunta «¿cuál es la mejor?». Muestra que una familia de assets se ve profesional por la coherencia.

**Herramientas/skills que menciona:** Claude, Blender y Leonix Studs (pago, no verificado).

**Cómo aplicarlo:** Hacer los assets de un juego como familia, con las mismas reglas para todos (`roblox`, sección 2). Cierre de reel: grilla con todo + una pregunta fácil de contestar.

---

### 208.
## Yelik Dev (yelik.dev) — https://www.instagram.com/p/DgnOO1bIm0Y/

**Caption (resumen):** ¿Tu tienda de Roblox no vende? 3 trucos. Vende su kit de UI.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** (1) Temporizador + precio tachado; (2) pack de arranque a 99 Robux, porque la primera compra es la más difícil; (3) marcar el pack más grande como «mejor valor».

**Herramientas/skills que menciona:** Kit de UI y playbook pagos del autor.

**Cómo aplicarlo:** Sumado a `roblox` (sección 8). Ojo: el temporizador y el precio tachado tienen que ser reales; una urgencia inventada es un patrón oscuro y puede traer problemas.

---

### 209.
## Jameson (jamesonc_ai) — https://www.instagram.com/p/DgpvaY8xw-7/

**Caption (resumen):** Compartilo con un amigo.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Presenta una web para mandar archivos enormes (habla de 1 TB) de un dispositivo a otro por P2P, sin subirlos, sin cuenta, gratis y cifrado de punta a punta. Límite: hay que dejar la página abierta y los dos tienen que estar conectados a la vez.

**Herramientas/skills que menciona:** La transcripción la nombra «Tofichare»/tofichare.com; el nombre puede estar mal escuchado. No se abrió ni se verificó.

**Cómo aplicarlo:** Anotado en `cosas-para-tener-en-cuenta.md`. Comprobar el nombre y quién la hace antes de usarla con archivos propios.

---

### 210.
## Kayvon Jafarzadeh (kayvon.ai) — https://www.instagram.com/p/DgqBZPLqnbp/

**Caption (resumen):** Un buscador de skills que se instala dentro de Claude; link por DM («SKILLS»).

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Una skill que busca otras skills en un directorio (dice que tiene más de un millón y 3,9 millones de instalaciones) según lo que estás haciendo, y las baja a tu setup.

**Herramientas/skills que menciona:** No la nombra; link por DM (no se siguió).

**Cómo aplicarlo:** Es cómodo y riesgoso a la vez: instala código de terceros a pedido. Aplica la sección 11 de `vibecoding-launch-checklist`: leer cada skill antes de que entre. Anotado como no verificable.

---

### 211.
## Tuff Labs (tufflabs.io) — https://www.instagram.com/p/DZu9plbSuN1/

**Caption (resumen):** La lección más grande de hacer un juego de Roblox siendo dos chicos de 16.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Uno construye el juego y el otro hace todo lo de alrededor: videos, comunidad, marca e historia. No busques a alguien igual a vos, buscá a quien hace lo que vos no podés. Como video: presenta a cada uno con su rol, saca una sola lección y cierra con el número de día («recién es el día 4»).

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Estructura de «build in public» sumada a `reel-script-writer`: quiénes somos → una lección concreta → qué hace cada uno → en qué día vamos.

---

### 212.
## Luca Valori (mrvaloriscale) — https://www.instagram.com/p/DgarnpFB5gc/

**Caption (resumen):** No compra el producto, compra la versión de sí misma que ya lo tiene.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Mostrar el producto sobre fondo blanco con una lista de características no vende. Hay que mostrar el después: la mañana en la que el problema ya no está.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `shopify-cro` (imágenes de la página de producto). El «después» tiene que ser una escena creíble, no una promesa de resultado.

---

### 213.
## bendoescareer — https://www.instagram.com/p/DgwYVowRIIm/

**Caption (resumen):** 5 leyes de diseño de apps; su skill está en la bio.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** (1) Chunking: partir los números largos en grupos; (2) validación en línea, mientras se escribe; (3) progressive disclosure: primero los ajustes más usados; (4) reconocer antes que recordar: mostrar los atajos; (5) change blindness: la gente no ve los cambios que no se animan, así que hay que animarlos.

**Herramientas/skills que menciona:** Skill del autor (no verificada).

**Cómo aplicarlo:** Las dos nuevas (reconocer antes que recordar y change blindness) están en `web-app-animations`; el resto ya estaba. Matiza la regla de validar recién al salir del campo (post #148).

---

### 214.
## Charles Liu (charles.unemployed) — https://www.instagram.com/p/DgvHJZ9Budk/

**Caption (resumen):** Guardalo para cuando alguien te diga «que resalte más».

**Transcripción:** solo nombra los términos.

**Qué dice / enseña:** Repite el vocabulario de diseño del post #133 del mismo autor: kerning, tracking, leading, centro óptico, números tabulares, layout shift, optimistic update, x-height, touch target, origin-aware animation, OKLCH, widow, safe area, stagger, line length, affordance, combo box, interruptible animation, progressive disclosure y shared element transition. En el texto define skeleton screen y empty state.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Nada nuevo para sumar: ya está en `cosas-para-tener-en-cuenta.md` y en `web-app-animations`.

---

### 215.
## Foundedmin (foundedmin) — https://www.instagram.com/p/DgqQv5xR6W3/

**Caption (resumen):** Pide que lo sigan para más contenido de nicho.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 5 mejoras de menos de 10 minutos para una app: (1) onboarding más largo, de 10 a 15 pantallas, con preguntas y lo que puede lograr; (2) notificaciones automáticas cada pocos días; (3) pedir reseñas después de que probó el valor, o cada semana; (4) prueba gratis o uso limitado antes de cobrar; (5) mostrar en el onboarding cuánto podría mejorar.

**Herramientas/skills que menciona:** Claude.

**Cómo aplicarlo:** Sumado a la sección de apps con suscripción. Dos cuidados: en iPhone la reseña se pide con el cuadro del sistema, que Apple limita, así que conviene gastarlo en un buen momento; y mostrar «cuánto vas a mejorar» sin inventar números.

---

### 216.
## Its Mutaz (mutazdotdev) — https://www.instagram.com/p/Dg0NxNLBm5v/

**Caption (resumen):** Tu app se abre y se corta la música.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Por defecto una app puede quedarse con el audio del teléfono: alcanza un video de fondo en silencio para cortar Spotify. En Expo se arregla con `audioMixingMode: mixWithOthers` en expo-video y con `setAudioModeAsync` + `interruptionMode: mixWithOthers` en expo-audio.

**Herramientas/skills que menciona:** expo-video, expo-audio, Claude.

**Cómo aplicarlo:** Probar cualquier app con música sonando de fondo. Sumado a `vibecoding-launch-checklist` (sección 8).

---

### 217.
## Michael Kocher (michaelpkocher) — https://www.instagram.com/p/DgyH-vUpukz/

**Caption (resumen):** Una app puede verse terminada y filtrar datos igual. Preguntas por DM («SECURITY»).

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 5 documentos antes de programar (o para pedirle al que te hace la app): reglas de seguridad, reglas de login (quién entra, cuánto dura la sesión y qué ve), reglas de datos (qué se guarda, cómo se procesa y cuándo se borra; cambia según el país), mapa de amenazas y una checklist de lanzamiento que pruebe que todo se hizo.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist` (Cómo usarlo): escribir las reglas antes y pedir evidencia al final.

---

### 218.
## Adil Imran (adilimran.ai) — https://www.instagram.com/p/Dg0GvlhBThZ/

**Caption (resumen):** Tu checkout nunca debería creerle el precio al navegador. Ofrece una auditoría por DM.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Manipulación de precio: si el navegador manda el precio, alguien cambia 99 por 1, el pago es real y la app desbloquea el plan sin que nada se vea mal. Arreglo: mandar solo el nombre del plan, buscar el precio en el servidor y, en el webhook, comparar el monto pagado antes de desbloquear.

**Herramientas/skills que menciona:** Stripe.

**Cómo aplicarlo:** Los dos primeros pasos ya estaban en `vibecoding-launch-checklist` (sección 3); se sumó el tercero: comparar el monto en el webhook.

---

### 219.
## Nuhu Shaik (nuhushaik) — https://www.instagram.com/p/Df0EDx7TIed/

**Caption (resumen):** Guía gratis si comentás «DESIGN».

**Transcripción:** hablada en inglés; resumida abajo. Se miraron también los cuadros.

**Qué dice / enseña:** 6 arreglos a la página de precios que hace la IA: (1) dejar las funciones clave en cada plan y pasar el resto a una tabla aparte; (2) agrandar el precio; (3) sacar la etiqueta barata y destacar el plan popular con borde y encabezado de color; (4) mejorar el selector mensual/anual, con el ahorro anual y el precio viejo tachado; (5) botones que dicen qué pasa al tocarlos («Empezar prueba de 14 días» en vez de «Empezar»); (6) frases que dan tranquilidad debajo («cancelás cuando quieras», «sin tarjeta para el plan gratis»).

**Herramientas/skills que menciona:** Ninguna (guía por DM).

**Cómo aplicarlo:** Sumado a la sección de apps con suscripción.

---

### 220.
## bendoescareer — https://www.instagram.com/p/Dg0QhiaStfq/

**Caption (resumen):** 18 términos de diseño; su skill está en la bio.

**Transcripción:** solo nombra los términos.

**Qué dice / enseña:** Dark pattern, ink trap, layout shift, badge, command palette, hanging punctuation, bottom sheet, swipe to delete, optimistic update, above the fold, truncation, floating action button, pull to refresh, segmented control, breadcrumbs, hamburger menu, infinite scroll y combobox. Sin definiciones.

**Herramientas/skills que menciona:** Skill del autor (no verificada).

**Cómo aplicarlo:** Los que faltaban se sumaron al vocabulario de `cosas-para-tener-en-cuenta.md`.

---

### 221.
## Kema Sambondu (kema_the_engineer) — https://www.instagram.com/p/Dg0Gvv8oFRY/

**Caption (resumen):** Guardalo para después.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 5 chequeos de alguien que asegura apps vibecodeadas: (1) no confiar en lo que escribe el usuario y usar consultas parametrizadas; (2) escanear las dependencias, porque la IA instala paquetes con fallas; (3) nunca mostrar HTML de terceros sin limpiar; (4) proteger los tokens de sesión; (5) validar el contenido real de cada archivo subido, no la extensión.

**Herramientas/skills que menciona:** Guía por DM (no se siguió).

**Cómo aplicarlo:** Todo ya estaba en `vibecoding-launch-checklist` (secciones 1 y 2). Confirma las prioridades.

---

### 222.
## Charles Liu (charles.unemployed) — https://www.instagram.com/p/Dg0WMxQxsHx/

**Caption (resumen):** ¿Cuál sumás primero? Inspirado en Jakub Antalik.

**Transcripción:** solo nombra las transiciones; el detalle sale de los carteles del video.

**Qué dice / enseña:** 20 transiciones que la IA no hace si no se las pedís: 3D tilt, número que entra con dígitos escalonados, cambio de texto con blur suave, confeti, «+» que se abre como líquido, cambio de ícono, check de éxito con blur fuerte, grupo de avatares donde los vecinos también se levantan, pila de cards en hover, shake de error con la última sacudida más chica, borrar un input con disolución, skeleton que pasa al contenido con crossfade borroso, texto con la segunda línea demorada, texto con brillo, brillo orgánico en el borde, menú que crece desde el botón, abrir/cerrar toast, like con partículas, hover de «leer más» y checkbox que se dibuja.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `web-app-animations` como catálogo, con el detalle que hace buena a cada una.

---

### 223.
## whatopia (what_opia) — https://www.instagram.com/p/Dgy7690N2OP/

**Caption (resumen):** Lo que te rompe no es el último bloque, son todos los que sacaste antes. Pregunta cuál fue tu último «solo por esta vez».

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Metáfora completa con un objeto: la torre de Jenga son tus hábitos y cada «solo por esta vez» es un bloque que sacás. Recorrido: imagen simple → regla contraintuitiva → ejemplos cotidianos con la misma frase → escalada → dos estudios (mentir de a poco apaga la reacción del cerebro; un hábito tarda unos 66 días en promedio) → repite la imagen → la da vuelta: cada bloque que ponés la refuerza → orden final de cuatro palabras. Tenía 22 mil me gusta.

**Herramientas/skills que menciona:** Ninguna. Los estudios los cita el reel sin link: buscar la fuente antes de repetirlos.

**Cómo aplicarlo:** Estructura «un objeto = una idea» sumada a `reel-script-writer`.

---

### 224.
## Shiv (shiv.remastered) — https://www.instagram.com/p/Dgz3A-WSu2P/

**Caption (resumen):** Tu web no se ve barata, se mueve barata. Parte 2.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 11 micro-interacciones: cambio de tema que se abre desde donde tocaste; pasos de progreso conectados; skeleton que se funde con el contenido; requisitos de contraseña que se cumplen al escribir; overscroll elástico; acción que aparece siguiendo el swipe; mantener apretado para confirmar, que se cancela al soltar; barra flotante junto al texto elegido; partículas al completar una tarea; varios archivos arrastrados que se apilan; y estado vacío que entra con naturalidad cuando se va el último elemento.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Lo nuevo (tema desde el toque, progreso conectado, apilar selección y estado vacío animado) está en `web-app-animations`.

---

### 225.
## Jonah West (jonahwest.ai) — https://www.instagram.com/p/Dg0hUeMoUQf/

**Caption (resumen):** Ninguna es mala sola; la acumulación grita IA.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 20 señales de web hecha con IA: flechas en cada botón, puntitos entre palabras, demasiados textitos arriba de los títulos, fondo crema, una palabra inclinada en el titular, íconos de brillitos, todo en cards, la palabra «quiet», secciones numeradas, puntos verdes que laten, manchas borrosas detrás del hero, la fuente Instrument, bordes izquierdos de color, tres cards con ícono en fila, pastillas arriba del titular, la palabra «real», estadísticas inventadas, frases de dos palabras, secciones que aparecen al scrollear y dithering.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Las que faltaban se sumaron a `vibecoding-launch-checklist` (sección 7), con su criterio: contar cuántas se juntan.

---

### 226.
## David Feldman (theecommguy) — https://www.instagram.com/p/DgWIRkYtR2T/

**Caption (resumen):** 10 consejos para que una web sea más fácil de usar.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Botón principal siempre en el mismo lugar; etiqueta arriba del campo, no como placeholder; errores que dicen cómo arreglarlo; conservar el scroll al volver; mostrar «paso 2 de 3»; lo elegido se marca con tilde y borde, no solo color; las acciones destructivas lejos de guardar y continuar; estados vacíos que enseñan qué hacer; explicar por qué un botón está deshabilitado; líneas de texto cortas.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist` (sección 7) lo que no estaba.

---

### 227.
## John Stark (johnstark_motion) — https://www.instagram.com/p/Dgx1ZkGxTkZ/

**Caption (resumen):** Algunos cuadros de su trabajo en After Effects.

**Transcripción:** sin voz, solo música.

**Qué dice / enseña:** Muestra de motion para software: arranca con un chat animado en el que el diseñador entrega el video y el cliente responde con entusiasmo, y después pasa fragmentos muy distintos entre sí: palabra grande a la que se le mete un objeto, texto entre fotos, cursor que dispara ornamentos, palabra partida por una tira de papel y un celular con un avión de papel. No explica cómo está hecho.

**Herramientas/skills que menciona:** After Effects.

**Cómo aplicarlo:** Idea de apertura sumada a `reel-script-writer`: una conversación de chat como hook antes de mostrar el trabajo.

---

### 228.
## Its Mutaz (mutazdotdev) — https://www.instagram.com/p/Dg0wJcpxacQ/

**Caption (resumen):** Cambian de teléfono y dejan de recibir tus notificaciones.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** El token de push pertenece al teléfono viejo y nadie se entera. Arreglo: pedir el token en cada apertura y guardarlo con upsert, no solo al registrarse, y borrar el que vuelve con `DeviceNotRegistered`.

**Herramientas/skills que menciona:** Expo (`getExpoPushTokenAsync`), Claude.

**Cómo aplicarlo:** Sumado a la sección de apps con suscripción. La idea vale igual con APNs o FCM directo, aunque cambien los nombres.

---

### 229.
## Its Mutaz (mutazdotdev) — https://www.instagram.com/p/Dg2ak5IJnpO/

**Caption (resumen):** Se les vence la tarjeta y la app los saca del plan ese día.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Quien tiene la tarjeta vencida no canceló. Hay que prender Billing Grace Period en App Store Connect y el período de gracia de Google Play: siguen con acceso mientras la tienda reintenta, y RevenueCat mantiene activo el permiso.

**Herramientas/skills que menciona:** App Store Connect, Google Play, RevenueCat.

**Cómo aplicarlo:** Sumado a la sección de apps con suscripción: es un ajuste que hay que prender a mano.

---

### 230.
## Matt (agenticmatt) — https://www.instagram.com/p/Dg3B_wqScwa/

**Caption (resumen):** Guardalo antes de tocar tu onboarding.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 10 trucos: preguntar el objetivo antes que el mail; barra de progreso que arranca en 20%; que le ponga nombre a su plan; pantalla de «armando tu plan» antes del paywall; vista previa del resultado antes de registrarse; primera respuesta precargada; festejar el primer toque; pedir las notificaciones después del primer logro; su nombre en el paywall; y terminar con una tarea para hoy.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a la sección de apps con suscripción como checklist de onboarding.

---

### 231.
## Hook & Scale (dusan_here) — https://www.instagram.com/p/Dg3q0xgoi8-/

**Caption (resumen):** Estudiá marcas que ya hacen una sola cosa muy bien.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 8 marcas para estudiar, cada una por algo: Chubbies (anuncios que entretienen), Quince (volumen de creatividades), una marca de suplementos que se escucha como «Iomate» (ángulos distintos para el mismo producto), Caraway (ofertas: packs, garantías, regalos), una que se escucha como «Razaliki» (UGC), Bombas (imagen simple con un mensaje), Laura Geller (la fundadora a cámara) y Poo-Pourri (humor).

**Herramientas/skills que menciona:** Ninguna; dos nombres no se entienden bien en el audio.

**Cómo aplicarlo:** Sumado a `reel-script-writer` como lista para mirar en la Ad Library.

---

### 232.
## Ayo Omolewa (ayoships) — https://www.instagram.com/p/Dd-o8qwRHYh/

**Caption (resumen):** Pide me gusta y que lo sigan.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 3 arreglos para una app que se ve plana: (1) diseñar en tres planos que se superponen: tipografía grande atrás, el sujeto en el medio y los botones adelante; (2) un color de señal que solo quiere decir «tocá acá», y el resto tinta y papel; (3) saltear los tamaños medios: una cosa enorme y todo lo demás chico.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist` (sección 7). Se había excluido en la Tanda 4 porque la descripción no decía nada; la transcripción sí enseña. Recuperado el 2026-12-22.

---

### 233.
## Enrique Rocha (soyenriquerocha) — https://www.instagram.com/p/Dg3RJpLTC4P/

**Caption (resumen):** Mis skills volvían más tonto a mi Claude.

**Transcripción:** hablada en español; resumida abajo.

**Qué dice / enseña:** Auditó su Claude: 28 de 36 skills sin usar en un mes, 12 herramientas instaladas para probar y reglas llenas de «siempre» y «nunca». Todo eso se carga en cada sesión y estorba. Propone revisar con `/doctor` y con `/doctor prompt audit`, y decidir uno qué se saca.

**Herramientas/skills que menciona:** Claude Code (`/doctor`). La lista de prompts la da a cambio de un comentario.

**Cómo aplicarlo:** Sumado a «Tips de prompting/configuración de agentes» en `cosas-para-tener-en-cuenta.md`. No comprobé que `/doctor prompt audit` exista con ese nombre.

---

### 234.
## Jonas | AI Ads Partner (jonasadsguy) — https://www.instagram.com/p/Dg3sZU1OZ6F/

**Caption (resumen):** El mismo producto se vende distinto según el público.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Un formato de anuncio por público: adolescentes, un creador que siguen usándolo; hombres, comparación con otras opciones; padres, reseñas de otros padres; gente mayor, imagen con bastante texto.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `reel-script-writer`, en formatos de ad. Son generalizaciones sin datos: sirven como hipótesis para testear.

---

### 235.
## Nuhu Shaik (nuhushaik) — https://www.instagram.com/p/Dg0zomyzz5a/

**Caption (resumen):** Onboarding; guía a cambio de un comentario.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Orden de onboarding: pregunta sobre su problema → cuánto le cuesta de verdad → qué pasa si no lo arregla → cómo lo resolvés, personalizado → que lo pruebe → registro → prueba gratis o paywall.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a «Apps con suscripción» en `cosas-para-tener-en-cuenta.md`. Lo nuevo frente al #198: probar la app antes de pedir la cuenta. El costo tiene que ser real, no un susto.

---

### 236.
## Arm (hiarm.dev) — https://www.instagram.com/p/Dg171LqB_L9/

**Caption (resumen):** Un botón «Siguiente» en el checkout es un error.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** El usuario no sabe si el botón ya le cobra o abre otro paso. Regla: verbo + lo que recibe («Pagar $19», «Reservar 15:00», «Ver 12 viajes»). Dice que las guías de Apple también piden empezar con un verbo.

**Herramientas/skills que menciona:** Guías de diseño de Apple (mencionadas).

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 7 (UX básica).

---

### 237.
## Nuhu Shaik (nuhushaik) — https://www.instagram.com/p/Dg3cPk0zq0r/

**Caption (resumen):** Que tu app sea facilísima de usar.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** (1) Usar gestos y formas que ya se entienden solos: tarjetas apiladas se deslizan, una manija se arrastra. (2) Sacar todo de la pantalla y volver a poner de a una cosa: ante la duda, afuera. (3) Probar cómo se usa de verdad: rápido y deslizando. Ejemplo: YouTube esconde las barras según la velocidad del scroll.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 7 (UX básica).

---

### 238.
## Jens Heitmann (jens.heitmann) — https://www.instagram.com/p/Dgvvi5Txj8U/

**Caption (resumen):** Cuatro repos gratis para Claude Code, los «cuatro jinetes».

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** gstack (Garry Tan): flujo de equipo con review, QA y pull requests. pstack (en cursor/plugins): menos código de relleno. mattpocock/skills: skills de ingeniería. LLM Wiki de Karpathy: un patrón, no un programa, en el que la IA arma y mantiene una wiki del proyecto para no perder contexto.

**Herramientas/skills que menciona:** garrytan/gstack, cursor/plugins (pstack), mattpocock/skills, LLM Wiki (Karpathy). Links completos a cambio de un comentario.

**Cómo aplicarlo:** Sumado al catálogo de skills de `cosas-para-tener-en-cuenta.md`. No se instaló nada; «casi un millón de estrellas» lo dice el autor. La wiki mantenida por la IA es la idea más útil y no pide instalar nada.

---

### 239.
## Kopp | Webdesigner (kopp) — https://www.instagram.com/p/Dgi0rGOIn31/

**Caption (resumen):** 11 botones que no parecen hechos con IA.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 11 efectos de hover, casi todos con una flecha: se separa como una gota, salta de lado con rebote, se estira hasta llenar el botón, sale por un lado y entra por el otro, crece y se guarda, llega al borde y encaja; además, relleno por píxeles, esquinas de visor de cámara, texto que rueda y vidrio líquido.

**Herramientas/skills que menciona:** Sitios de referencia: details.so, Extrafazant, Antimetal, Zachwyt, Heron AI, Pools, Delta Cafés, Virugroup, Onlook. Links a cambio de un comentario.

**Cómo aplicarlo:** Sumado a `web-app-animations`, catálogo de botones. Es para web con mouse: en celular no hay hover.

---

### 240.
## AIronic Studio (aironic_studio) — https://www.instagram.com/p/Dg4wa8CAu7Q/

**Caption (resumen):** Cinco skills para que el agente diseñe en vez de adivinar.

**Transcripción:** solo música; el contenido está en la descripción.

**Qué dice / enseña:** Cinco skills y para qué sirve cada una: elegir una dirección antes de escribir, darle gusto, hablarle en términos de diseño, copiar una animación midiendo hasta que coincida y detectar qué delata que la app se generó con IA.

**Herramientas/skills que menciona:** nextlevelbuilder/ui-ux-pro-max-skill, leonxlnx/taste-skill, pbakaus/impeccable, NiazMorshed2007/reanimate, erkamyaman/unslop-anything.

**Cómo aplicarlo:** Taste e Impeccable ya están instaladas. Reanimate y unslop-anything son nuevas: anotadas en el catálogo de `cosas-para-tener-en-cuenta.md`, sin instalar ni revisar.

---

### 241.
## Quentin | AI & Marketing (quentin_aimarketing) — https://www.instagram.com/p/Dfzujxzo2QZ/

**Caption (resumen):** Tu web hecha con IA parece terminada y le faltan 20 cosas.

**Transcripción:** sin voz; la lista está escrita en pantalla.

**Qué dice / enseña:** 404 propia, botón principal sin scrollear, título y descripción por página, imagen para compartir, favicon, robots.txt, sitemap.xml, texto alternativo, tamaños de celular, botón fijo en celular, estados de carga, errores de formulario, página de gracias, privacidad, términos, banner de cookies, analíticas, dirección de contacto real e imágenes comprimidas.

**Herramientas/skills que menciona:** Ninguna. Ofrece 5 prompts a cambio de un comentario.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 7: solo lo que faltaba. Es la lista que en la Tanda 6 había quedado sin ver.

---

### 242.
## Ten Elena (ux.elena) — https://www.instagram.com/p/DfAU8_eoRT5/

**Caption (resumen):** 12 sitios de inspiración para diseño web.

**Transcripción:** sin voz útil; la lista está en la descripción.

**Qué dice / enseña:** minimal.gallery, httpster.net, siteinspire.com, fontsinuse.com, landing.love, lapa.ninja, darkmodedesign.com, hoverstat.es, land-book.com, designmadeingermany.de, onepagelove.com y bestwebsite.gallery.

**Herramientas/skills que menciona:** Los 12 sitios.

**Cómo aplicarlo:** Sumado a `cosas-para-tener-en-cuenta.md`, junto al consejo de guardar referencias reales.

---

### 243.
## Andjelo (by.andjelo) — https://www.instagram.com/p/Dg6QAvAo2t7/

**Caption (resumen):** No hacen falta prompts más largos, sino mejor vocabulario.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Tres estilos para pedir por su nombre: «future medieval» (letras góticas, símbolos medievales, colores planos que chocan), «micrographics» (tipografía técnica diminuta con símbolos industriales) y «blotch» (letras gordas y redondeadas, con la tinta que se junta en las uniones).

**Herramientas/skills que menciona:** Claude (mencionado).

**Cómo aplicarlo:** Sumado al vocabulario de prompts de `cosas-para-tener-en-cuenta.md`.

---

### 244.
## Omer | AI & Startups (omerkhaaan) — https://www.instagram.com/p/Dg75BdYoAUQ/

**Caption (resumen):** ¿Cuál de estas te habría agarrado primero? (con las fuentes).

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Cinco sustos de lanzar sin revisar: un ataque a un sitio estático que generó una factura de unos 104.000 dólares (la descripción aclara que después la perdonaron), juicios por accesibilidad en EE. UU., base sin RLS, SMS sin consentimiento escrito y una función que se llama a sí misma (72.000 dólares). Remate: las alertas de presupuesto avisan, no frenan.

**Herramientas/skills que menciona:** Netlify, Supabase, Google Cloud (casos). Cita la CVE-2025-48757.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 1 (topes de gasto). Las cifras son del reel, no las verifiqué. Además es un buen formato: diálogo entre un confiado y uno que le va sumando la cuenta.

---

### 245.
## Dave Parrado (dave.parrado) — https://www.instagram.com/p/Dg8Gu1RhDQ2/

**Caption (resumen):** Cómo reconocer una web hecha con IA, parte 2.

**Transcripción:** hablada en español; resumida abajo.

**Qué dice / enseña:** 10 pistas y por qué molesta cada una: todo redondeado igual (no se sabe qué se toca), franjas de color sin significado, vidrio que arruina el contraste, íconos genéricos, numeración que sugiere un orden falso, cifras gigantes con etiqueta ilegible, puntos que laten sin actividad, fundidos que hacen esperar, flechas de más y frases que sirven para cualquier empresa. Prueba: pedile a alguien que señale todo lo que cree que se puede tocar.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 7: la prueba de «¿qué se toca?» y el motivo de cada señal.

---

### 246.
## Jose Rapadas (jozu_visuals) — https://www.instagram.com/p/DgtBLsLTvHo/

**Caption (resumen):** ¿Hace cuánto que esperás una señal?

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Un objeto (la sartén caliente) sostiene toda la idea: no te quema tocarla, te quema quedarte. Ejemplos cortos en segunda persona, un estudio sin nombrar y vuelta al objeto en la última frase.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Segundo ejemplo de «Un objeto = una idea» en `reel-script-writer`. El estudio no tiene fuente: no repetirlo sin buscarla.

---

### 247.
## Seth Van Daele (seth.vandaele) — https://www.instagram.com/p/Dgbo6WGMYLS/

**Caption (resumen):** Ni la madre le visita la web: 6 cosas que faltan.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Para un negocio local: analíticas instaladas, ficha de Google con reseñas, imágenes con nombres descriptivos, preguntarle a ChatGPT quién es el mejor de la zona, reseñas como texto y no como imagen, y el sitio dado de alta en Search Console. Está contado como diálogo cómico, con una pregunta por cada falta.

**Herramientas/skills que menciona:** Google Analytics, Google Business Profile, Search Console, ChatGPT.

**Cómo aplicarlo:** Sumado a `cosas-para-tener-en-cuenta.md`, con el punto de GEO de la Tanda 8.

---

### 248.
## Viewcci (viewcci) — https://www.instagram.com/p/Ddm48WZOtpJ/

**Caption (resumen):** Los sonidos dicen dónde mirar; pack a cambio de un comentario.

**Transcripción:** hablada en inglés; resumida abajo. Los nombres de los sonidos se ven en pantalla.

**Qué dice / enseña:** Un sonido por función: «Core» para una frase importante, «Among Us» para algo inesperado, riser para el suspenso, pop y click para lo que aparece, glitch para cortar entre clips y uno de monedas para hablar de plata. Elegir dos o tres y repetirlos.

**Herramientas/skills que menciona:** Pack de sonidos (no se pidió).

**Cómo aplicarlo:** Sumado a `reel-script-writer`, sección Edición / sound design.

---

### 249.
## Robert Dowsett (rd.visuals_) — https://www.instagram.com/p/DgXF4j1OHTc/

**Caption (resumen):** Los reels fallan por la estructura, no por la idea.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Hook → Promesa → Valor 1 → Open loop → Valor 2 → Open loop → Valor 3 → CTA, con el trabajo de cada parte.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Ya estaba en `reel-script-writer` como «Framework C»; acá queda la ficha y se le puso el número.

---

### 250.
## Ben | Social Media Marketing (bensvalue) — https://www.instagram.com/p/Dg7e1QQNes6/

**Caption (resumen):** Cómo leer el gráfico de retención.

**Transcripción:** hablada en inglés; resumida abajo. Las curvas se ven en pantalla.

**Qué dice / enseña:** Seis curvas: caída en picada al arrancar = hook flojo; aguanta y después se desploma = el contenido no cumple; bien hasta el final y cae de golpe = CTA flojo; un escalón en el medio = un momento puntual malo; cae al piso y queda ahí = video malo; baja chica al inicio y después pendiente suave = la que se hace viral.

**Herramientas/skills que menciona:** Estadísticas de Instagram.

**Cómo aplicarlo:** Sumado a `reel-script-writer`, sección Auditoría de guiones.

---

### 251.
## Eeshan Kulkarni (eeshan.devs) — https://www.instagram.com/p/Dgfh2K8gUN4/

**Caption (resumen):** Lo que me hubiera gustado saber antes de mi primera app en el App Store.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** (1) Lo rechazaron por decir en la descripción que venía para Android. (2) En la Unión Europea se muestra la dirección del vendedor. (3) El Small Business Program baja la comisión de 30% a 15%, pero hay que anotarse. (4) La gente no actualiza: hacer desde el principio una pantalla de «actualizá». (5) App Store Connect tiene un formulario para proponer tu app como destacada, y es gratis.

**Herramientas/skills que menciona:** App Store Connect.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist` como sección de App Store. Confirmar cada regla en la documentación de Apple.

---

### 252.
## whatopia (what_opia) — https://www.instagram.com/p/Dg9bJQrtFyO/

**Caption (resumen):** Una piedra no se hunde por pesada, se hunde porque frena.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Mismo molde que el Jenga (#223), con más de 190 mil me gusta: imagen → «¿quién te frena? Vos» → ejemplos cotidianos → escalada → dato → la imagen dada vuelta («volvé a tirarla») → frase final. Idea central: faltar una vez no te hunde, la segunda seguida sí.

**Herramientas/skills que menciona:** Cita a investigadores del University College London.

**Cómo aplicarlo:** Sumado a `reel-script-writer`. El dato de los hábitos parece ser el estudio de Lally (UCL, 2010); buscar la fuente antes de usarlo.

---

### 253.
## Nuhu Shaik (nuhushaik) — https://www.instagram.com/p/Dg8rv__Ru0G/

**Caption (resumen):** Pasar de web a app; guía a cambio de un comentario.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 10 cambios: hover → mantener apretado; panel lateral → pantalla completa; popup → hoja desde abajo; botón de seguir por encima del teclado; última tarjeta cortada para que se vea que hay más; botones de fila → deslizar; no romper el gesto de volver; botón de recargar → tirar para actualizar; desplegable → selector nativo; números de página → scroll continuo.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 7, junto a los 6 arreglos de UI nativa.

---

### 254.
## Adam Kelada (adam.kelada.media) — https://www.instagram.com/p/DeXICxsI8OI/

**Caption (resumen):** Dónde ponés cada cosa en pantalla puede arruinar el video.

**Transcripción:** hablada en inglés; resumida abajo. Las zonas se ven en pantalla.

**Qué dice / enseña:** Ojos en el tercio de arriba; título del hook justo por encima de la cabeza; subtítulo a la altura del pecho; zona segura central; bordes en riesgo; abajo de todo y la franja derecha inferior, nunca. Al acercar el plano, los ojos quedan a la misma altura. Con fondo cargado, contorno al texto.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Los principios ya estaban en `reel-script-writer`; se sumaron las medidas aproximadas que se ven en los cuadros.

---

### 255.
## Max | Storytelling Editor (maxcreates.mp4) — https://www.instagram.com/p/DeiFQ8SyVPc/

**Caption (resumen):** Las canciones que más uso según el clima, parte 2.

**Transcripción:** sin voz útil; los nombres se ven en pantalla.

**Qué dice / enseña:** Cuatro canciones y para qué las usa: «Earrings» (tomas lindas), «Biting Bullets» (reflexivo), «Outro» de M83 (historia que inspira) y «Sparks» (tranquilo).

**Herramientas/skills que menciona:** YouTube (para buscarlas).

**Cómo aplicarlo:** Sumado a `reel-script-writer`, sección Edición / sound design. Son temas con derechos: en una cuenta de empresa o en anuncios, revisar la licencia antes.

---

### 256.
## Cassie Schoonover (cassie.schoonover) — https://www.instagram.com/p/Dg76ytuxWkd/

**Caption (resumen):** Cómo hacer el reel de «hábitos que le robé a…».

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Un video de 7 segundos cualquiera + un texto: «hábitos que le robé a [gente concreta] que [logró algo concreto]». La lista va en la descripción, y eso hace que se queden leyendo mientras el video se repite. Dice que da 100 mil vistas a sus alumnos.

**Herramientas/skills que menciona:** Ofrece 300 plantillas a cambio de un comentario.

**Cómo aplicarlo:** Sumado a `reel-script-writer`, en estructuras completas. El número de vistas lo dice quien vende las plantillas. Los hábitos tienen que ser verdaderos.

---

### 257.
## Isaiah Goodrich (byizayuh) — https://www.instagram.com/p/Dg9PvjOo9BX/

**Caption (resumen):** 20 principios de psicología para apps.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Lista: recompensa variable, aversión a la pérdida, anclaje de precio, reciprocidad, FOMO, efecto IKEA, señuelo, compromiso y coherencia, costo hundido, progreso regalado, curiosidad, encuadre, cargar el disparador, nuevo comienzo, efecto Tamagotchi, escasez, estatus, prueba social, moneda social y hábitos de identidad.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a «Apps con suscripción» en `cosas-para-tener-en-cuenta.md`, separando los que ayudan al usuario de los que se vuelven manipulación.

---

### 258.
## Arshan Adili (arshan.adili) — https://www.instagram.com/p/Dg_ZLhWy0RE/

**Caption (resumen):** Partes de una app que conviene llamar por su nombre.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 12 más: action sheet, context menu, picker wheel, slider, switch, accordion, tooltip, avatar stack, search bar, modal, breadcrumbs y rating stars.

**Herramientas/skills que menciona:** Claude.

**Cómo aplicarlo:** Sumado al vocabulario de UI de `cosas-para-tener-en-cuenta.md` (solo los que faltaban).

---

### 259.
## Ruiz (itsruiz.jr) — https://www.instagram.com/p/DecJtYnuT0u/

**Caption (resumen):** No publiques sin sumar esto.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Tres cambios: letra serif en vez de una de oficina, placas de título animadas al arrancar y sonidos (riser metálico para la expectativa, golpe para lo dramático, swoosh para cambiar de escena).

**Herramientas/skills que menciona:** Envato (es publicidad de Envato).

**Cómo aplicarlo:** Nada nuevo en sonido. Lo de la serif contradice a otros dos reels ya anotados en `reel-script-writer`: gana la letra de la marca. Queda la ficha.

---

### 260.
## Robert McKeaveney (robertmckeaveney) — https://www.instagram.com/p/DfgwAuTT8Ec/

**Caption (resumen):** Hooks y pagos, con ejemplos de videos virales.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Un hook es una pregunta que se arma sola en la cabeza («¿para qué es ese hilo en el taladro?») y el pago es la respuesta. Un solo par alcanza para 11 millones de vistas, según él; mejor todavía es encadenar varios: cada respuesta abre la pregunta siguiente («lo hizo en cinco, ¿le gana el otro?, ¿y en tres?»). Cuando no queda ninguna pregunta, no hay motivo para seguir mirando.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `reel-script-writer`, con el story loop: escribir al lado de cada plano qué pregunta tiene abierta el que mira.

---

### 261.
## Andrew Paul (andrews_life) — https://www.instagram.com/p/DhA-85cJjVw/

**Caption (resumen):** Formas fáciles de hacer tus videos más entretenidos, parte 1.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Un sonido chico y mecánico, como un click metálico o una cámara analógica, acompaña la entrada de un texto, una foto o una transición.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado al renglón de sonidos por función de `reel-script-writer`.

---

### 262.
## David Feldman (theecommguy) — https://www.instagram.com/p/DhB18uut7Kn/

**Caption (resumen):** 10 transiciones cuidadas que la IA no hace si no las pedís.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Modo oscuro que se derrama desde el botón, número con dígitos que ruedan, texto que se descifra, tarjeta que se levanta al arrastrar y la lista le hace lugar, avatares que se abren en abanico, avisos que se apilan, acciones que se estiran detrás de la fila, tilde que se dibuja, carrusel con profundidad y fila que se pliega al borrar.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `web-app-animations`: las 5 que no estaban.

---

### 263.
## Chase Fisher (chasebfisher) — https://www.instagram.com/p/DhCjoDsSh5O/

**Caption (resumen):** Sin descripción.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Una afiliada de TikTok Shop sube de 5 a 15 videos por día y no despega. Según él, el problema no es la cantidad sino el producto: los que promociona todo el mundo tienen demasiada competencia para quien arranca.

**Herramientas/skills que menciona:** TikTok Shop.

**Cómo aplicarlo:** Sumado a «Estrategia / negocio» en `cosas-para-tener-en-cuenta.md`: publicar más no arregla un producto saturado.

---

### 264.
## Arshan Adili (arshan.adili) — https://www.instagram.com/p/Df_JNHCSgrE/

**Caption (resumen):** A quién copiar para tu interfaz.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Una referencia por tema: Apple (animaciones), Duolingo (onboarding), Linear (UI), Pentagram (tipografía), Muji (minimalismo), Airbnb (búsqueda), Aesop (dirección de arte), Notion (dashboards), Stripe (landing) y Framer (micro-interacciones).

**Herramientas/skills que menciona:** Los 10 sitios.

**Cómo aplicarlo:** Es la misma lista que ya está en `web-app-animations` y `reel-script-writer` (posts #134 y #67): no se agregó nada.

---

### 265.
## sevans.content — https://www.instagram.com/p/DhC6DvcxOA7/

**Caption (resumen):** 10 formatos de miniatura que andan en YouTube.

**Transcripción:** no se pudo bajar; la ficha sale de la descripción y de un cuadro vistos en Instagram.

**Qué dice / enseña:** Curva hacia un «reinicio», dos íconos unidos con un +, fondo claro con media cabeza asomando, creador rodeado de capturas, grilla de fotos oscuras con una línea grande, dormido con aviso de plata, lista de pagos al lado, relajado con «$ por día», cara de sorpresa con pantalla y dos líneas, collage de papel roto y pizarrón con dibujos.

**Herramientas/skills que menciona:** YouTube.

**Cómo aplicarlo:** Sumado a `reel-script-writer`, como banco de portadas. Las de plata fácil no convienen: prometen de más.

---

### 266.
## Tyler York (tylerdyork) — https://www.instagram.com/p/DhCKD1xAiBV/

**Caption (resumen):** Cuatro razones por las que la gente gasta plata.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Cuatro personas compran la misma cuota de gimnasio por motivos distintos: un susto de salud, volver a salir con gente, seguir siendo independiente al envejecer e impresionar en la reunión de egresados. Son los cuatro deseos que atribuye a un autor que en el audio suena como «Alan Soltanik»: supervivencia, reproducción, seguridad y estatus. Ejercicio: cuatro casilleros y un titular distinto para cada uno.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a la angle matrix de `reel-script-writer`, como versión corta de los 8 deseos de Cashvertising.

---

### 267.
## Tamim Al Arafat (tamimalarafat) — https://www.instagram.com/p/DhBfqrshZCZ/

**Caption (resumen):** Los 7 estados de pantalla que nadie diseña.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Vacío (decir qué hacer), cargando (mostrar avance), error (qué pasó y cómo se arregla), éxito (confirmar para que nadie toque dos veces), desactivado (por qué está bloqueado), sin conexión (conservar lo ya visto y avisar) y esqueleto (mostrar la forma antes del contenido).

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 7, como pasada de 7 estados por pantalla.

---

### 268.
## Bazita, editor (baziitaaa) — https://www.instagram.com/p/DhC99VPggQB/

**Caption (resumen):** Cómo editó la intro de un video de aleogfx.

**Transcripción:** hablada en español: es la intro del video editado, no una explicación. La ficha sale de los cuadros.

**Qué dice / enseña:** Muestra el antes y el después a la vez: arriba la versión editada, abajo la toma cruda. La edición alterna la cara con pantallas claras de una sola idea (una palabra, un ícono, una flecha que compara), pone el título detrás de la cabeza y cierra con una pared de miniaturas de fondo.

**Herramientas/skills que menciona:** Premiere Pro y After Effects, según sus hashtags.

**Cómo aplicarlo:** Sumado a `reel-script-writer`, en estructuras (antes y después a la vez) y en edición.

---

### 269.
## Neat Digital Marketing (nealatneatdigitalmarketing) — https://www.instagram.com/p/DhCjaM0hkGL/

**Caption (resumen):** Hacer una web con IA es fácil; venderla es otra cosa.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Diálogo entre uno que quiere vender una web a un negocio local por 1.000 dólares y otro que le pregunta qué le falta: que Google la indexe, datos estructurados, H1 con rubro y ciudad, una página por servicio, contenido local, llamada de un toque y haber mirado la ficha de Google.

**Herramientas/skills que menciona:** Google Business Profile, schema.

**Cómo aplicarlo:** Sumado a «Estrategia / negocio» en `cosas-para-tener-en-cuenta.md`. Completa el #247; para el detalle está la skill `seo-local`.

---

### 270.
## Zach Doxsee (zdoxsee) — https://www.instagram.com/p/DhBsFmDxfjE/

**Caption (resumen):** «Mandale esto a Claude».

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 5 cosas de una web bien hecha: sitemap enviado a Google, espacios y radios con una escala, «atrás» que vuelve al punto exacto, tipografías precargadas para que el texto no salte y una sola acción principal por página.

**Herramientas/skills que menciona:** Google Search Console.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 7: lo nuevo es precargar las tipografías. El resto ya estaba.

---

### 271.
## Oloyede Emmanuel (uiuxmanuel) — https://www.instagram.com/p/DhA1ZBaISgp/

**Caption (resumen):** 10 transiciones que la IA no hace si no se las pedís (original de theecommguy).

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Interruptor que se estira al deslizar; mantener para confirmar; botón magnético; pastilla de pestañas con el borde de adelante más rápido que el de atrás; esqueleto cuyo brillo revela el contenido; botón que se vuelve barra de progreso; menú que nace del botón; buscador que se despliega desde el ícono; burbuja que se inclina con la velocidad del arrastre; corazón que se llena como líquido.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `web-app-animations`, solo las 6 que no estaban.

---

### 272.
## LegendRBX (legend_rbxx) — https://www.instagram.com/p/DhCp8ogxOq_/

**Caption (resumen):** El cielo es el océano.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Historia de Roblox de unos 3 minutos, con más de 387 mil me gusta. Regla del mundo en la primera frase (lo que cae del cielo no puede volver) → un objeto que cae y revela el secreto → un detalle plantado al principio (las estrellas que se mueven) que cambia de sentido (eran reflectores buscándolo) → un plazo (es la última noche) → falsa derrota → final con una sola frase.

**Herramientas/skills que menciona:** Roblox.

**Cómo aplicarlo:** Sumado a `roblox`, sección 2, como molde de historia. Para escribir una está la skill `roblox-town-script`.

---

### 273.
## bendoescareer — https://www.instagram.com/p/DhEblJfhCV8/

**Caption (resumen):** 8 trucos para que una app gane más, del menos al más antiético.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Progreso regalado, ancla de precio, costo hundido (construir antes de pagar), avergonzar al que dice que no, tarjeta en la prueba esperando que se olvide, escasez falsa, reseñas falsas y cancelar casi imposible. Él mismo avisa que los tres últimos pueden traer problemas legales.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a «Apps con suscripción» en `cosas-para-tener-en-cuenta.md` como lista de lo que NO hay que hacer desde el cuarto en adelante.

---

### 274.
## Colin Tam (colintam1) — https://www.instagram.com/p/DhE9d5bxREn/

**Caption (resumen):** 3 arreglos en el campo de palabras clave del App Store.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** El campo tiene 100 caracteres. No repetir palabras del nombre ni del subtítulo; sacar los espacios después de las comas y los plurales; usar el lugar que queda en búsquedas más específicas, mirando qué sugiere el buscador del App Store. Dice que su app pasó las 80.000 descargas (dato suyo, sin verificar).

**Herramientas/skills que menciona:** App Store Connect.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 8b. Lo de los plurales, comprobarlo en español.

---

### 275.
## Gin Lee (ginyboi) — https://www.instagram.com/p/DhEkt7uNOzt/

**Caption (resumen):** Cambios chicos hacen buenos videos.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Para que una toma hablada no aburra sin material extra: cambiar de postura en cada frase, o cambiar el tamaño del plano (corte o zoom) en cada frase, y sumar imágenes o íconos arriba. Con material extra: un corte cada 5 segundos.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `reel-script-writer`, en edición.

---

### 276.
## Freddy (freddy.apps) — https://www.instagram.com/p/Dggjb3zx9xT/

**Caption (resumen):** Cómo lograr que paguen tu app, en 2 minutos.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Cita un informe de onboarding de Adapty de 2026: 89,4% de las pruebas arrancan en la misma sesión en que se instala; la primera pantalla pierde cerca de 10% y cada una de las siguientes 1,5% o menos; los onboardings de más de 21 pantallas pierden más gente pero ganan más por apertura (1,39 contra 0,36 dólares); sumar un test corto y una primera lección subió 25% las pruebas en una app. Consejos: que la primera pantalla sea algo para hacer y no una pregunta ni un login, devolver algo por cada respuesta y pedir tarde la cuenta y los avisos.

**Herramientas/skills que menciona:** Adapty; pone de ejemplo a BePresent, Calm, BitePal, Duolingo y Ladder.

**Cómo aplicarlo:** Sumado a «Apps con suscripción» en `cosas-para-tener-en-cuenta.md`. Son cifras del reel: el informe no se consultó, y que los largos ganen más no prueba que sea por ser largos.

---

### 277.
## Luca Valori (mrvaloriscale) — https://www.instagram.com/p/DhDb2R8NRnA/

**Caption (resumen):** Sin descripción, solo hashtags.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Nombra 13 efectos de psicología de venta sin explicarlos: ancla de precio, señuelo, precios terminados en 9, packs, opción por defecto, escasez, plazo, aversión a la pérdida, prueba social, autoridad, reciprocidad, sacar el riesgo y oferta después de la compra.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `shopify-cro`, sección 5, como lista para repasar.

---

### 278.
## Riley Brown (realrileybrown) — https://www.instagram.com/p/DhGWPFyhAxS/

**Caption (resumen):** Dejó que Codex alquile placas de video para renderizar en Blender.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Un render de Blender en Cycles que en su MacBook tardaría unas 20 horas se reparte entre placas alquiladas por hora en RunPod. El agente compara precios (nombra una RTX 4090 a 0,89 dólares la hora), estima el tiempo y las alquila.

**Herramientas/skills que menciona:** Blender, Cycles, RunPod, Codex.

**Cómo aplicarlo:** Sumado a «Tips de prompting» en `cosas-para-tener-en-cuenta.md`. Gasta plata real: con tope y con permiso antes de cada alquiler.

---

### 279.
## Jonas | AI Ads Partner (jonasadsguy) — https://www.instagram.com/p/DhG0YVkCj_y/

**Caption (resumen):** No todo anuncio bueno es un gran anuncio.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** El mismo anuncio en tres niveles, con dolor de cuello: malo, nombrar al público de forma amplia; bueno, prometer algo puntual; excelente, decir un pensamiento privado del que mira («pasé tres años probando de todo»).

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `reel-script-writer`, en la angle matrix.

---

### 280.
## Jonas | AI Ads Partner (jonasadsguy) — https://www.instagram.com/p/DhGRx6Vi7aK/

**Caption (resumen):** Los mejores anuncios no parecen anuncios.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Orden de trabajo en Meta: públicos → razones de compra (ángulos) → formatos por ángulo → campaña de prueba → los ganadores a una campaña aparte para escalar → variaciones de los ganadores.

**Herramientas/skills que menciona:** Meta Ads.

**Cómo aplicarlo:** Sumado a `reel-script-writer`, en la angle matrix.

---

### 281.
## Filipe Meunier (filipemeunier.adcreatives) — https://www.instagram.com/p/DhGruKfzR0R/

**Caption (resumen):** Tus próximos cinco ángulos ya los escribieron tus clientes.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Un ángulo es una razón de compra, no un hook ni un formato. Juntar 20 a 50 reseñas, comentarios o mensajes; agruparlos por la razón de compra y no por función; una frase por grupo con las palabras del cliente; si un competidor podría decir esa misma frase, hacerla más específica.

**Herramientas/skills que menciona:** Claude. El pedido completo está en la descripción del reel.

**Cómo aplicarlo:** Sumado a `reel-script-writer`, en la angle matrix. Antes de pegar mensajes de clientes, sacar nombres y datos.

---

### 282.
## Luca Valori (mrvaloriscale) — https://www.instagram.com/p/DhFOya5sF0V/

**Caption (resumen):** Cómo compran online las mujeres, en 12 efectos.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Leen todo, así que la página tiene que responder todo; razón para darse el gusto; regalo para una misma; dividir el precio; reseñas de gente parecida; que sea fácil de compartir; cuidar la caja y el final; lo nuevo hace ver viejo al resto; mostrar cuánto falta; lunes, día 1 y cumpleaños; imaginarlo como propio; compra para todo su círculo.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `shopify-cro`, sección 5, sin atarlo al género: el reel generaliza y no da fuentes.

---

### 283.
## Stefan (stef__builds) — https://www.instagram.com/p/DhG8CFfnIRj/

**Caption (resumen):** 10 barras de pestañas para pedirle a Claude.

**Transcripción:** nombra los 10 estilos en inglés; el resto sale de los cuadros.

**Qué dice / enseña:** Pastilla flotante, punto que se desliza, vidrio, botón central que abre opciones, nombre que aparece al elegir, muesca curva, brillo neón, emoji que rebota, número de avisos y mancha que se transforma.

**Herramientas/skills que menciona:** Claude.

**Cómo aplicarlo:** Sumado a `web-app-animations`, en transiciones. Los prompts se mandan por mensaje: no se pidieron.

---

### 284.
## Arshan Adili (arshan.adili) — https://www.instagram.com/p/Dg03GlKyClp/

**Caption (resumen):** Guardalos para tu próxima app.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 3 menús que hacen ver cara una app: menú de vidrio esmerilado sobre el contenido, barra que se curva donde toca el pulgar y resaltado que se estira hasta la pestaña siguiente y encaja.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `web-app-animations`, junto con el #283.

---

### 285.
## Arshan Adili (arshan.adili) — https://www.instagram.com/p/DgezX06yZz5/

**Caption (resumen):** Que esto no pase en tu app.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Qué se rompe al girar el celular: media pantalla en blanco, botones fuera del borde, video que no llena, se borra lo escrito, cámara de costado, el pago vuelve a empezar, paywall cortado, imágenes estiradas, giro al acostarse y pantalla dividida en iPad.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 8.

---

### 286.
## Andi AI (andixiongai) — https://www.instagram.com/p/DhGm8p9hu1U/

**Caption (resumen):** ¿Tu configuración de Claude lo está haciendo peor?

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Las reglas viejas pueden frenar a los modelos nuevos. Dice que Anthropic sacó una auditoría gratis para Claude Code: actualizar, abrir el proyecto y correr `/doctor prompt-audit`; revisa CLAUDE.md, agentes y comandos y propone recortes que se aprueban de a uno.

**Herramientas/skills que menciona:** Claude Code.

**Cómo aplicarlo:** Sumado a «Tips de prompting» en `cosas-para-tener-en-cuenta.md`. No se corrió ni se comprobó que el comando exista.

---

### 287.
## Arshan Adili (arshan.adili) — https://www.instagram.com/p/Dgvy9PwSyVG/

**Caption (resumen):** Guardalo para tu próxima app.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 10 detalles de uso diario que nadie nota: esquinas de ícono con curva continua, triángulo de play corrido a la derecha, teclado que agranda la letra probable, rebote al final de la lista, última letra de la contraseña visible un segundo, tocar arriba para subir, click de la rueda, sacudir para deshacer, deslizar desde el borde para volver y deshacer un envío.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `web-app-animations`, en micro-interacciones de iOS, solo lo que no estaba.

---

### 288.
## Chris Raroque (chris.raroque) — https://www.instagram.com/p/DgswHamCAz6/

**Caption (resumen):** Esconde funciones a propósito.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Una app con muchas funciones se siente simple si muestra lo que hace falta ahora y revela el resto con el tiempo. En su app casi todo viene apagado. La contra: hay gente que nunca se entera de que algo existe, y lo compensa con mails cortos o un aviso en el momento justo.

**Herramientas/skills que menciona:** Ellie y Linear como ejemplos.

**Cómo aplicarlo:** Sumado a «Apps con suscripción» en `cosas-para-tener-en-cuenta.md`.

---

### 289.
## Adan Ahmed (adanxai) — https://www.instagram.com/p/DhDyjRRhuWk/

**Caption (resumen):** Sin descripción.

**Transcripción:** sin voz; la ficha sale del texto en pantalla.

**Qué dice / enseña:** Lista de 20 cosas que le faltan a una web hecha con IA: 404 propia, botón a la vista, título y descripción por página, imagen para compartir, favicon, robots, sitemap, texto alternativo, celular, botón fijo, cargas, errores de formulario, página de gracias, privacidad, términos, aviso de cookies, analíticas y dirección de contacto real. El último es «seguirme».

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Es casi la misma lista que el #241, que ya está en `vibecoding-launch-checklist`: no se agregó nada.

---

### 290.
## Prompting Atlas (prompting.atlas) — https://www.instagram.com/p/DhIxDTipAzn/

**Caption (resumen):** Por qué tu escena con IA sigue pareciendo un videojuego.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Probó 16 términos técnicos en una selva hecha con Three.js. Nombrar el término solo no alcanzó: mejoró cuando a cada uno le dio un lugar exacto donde aplicarse (por ejemplo, traslucidez en las hojas o desgaste en los bordes de las tablas).

**Herramientas/skills que menciona:** Three.js.

**Cómo aplicarlo:** Sumado al vocabulario de prompts en `cosas-para-tener-en-cuenta.md`, con los 16 términos.

---

### 291.
## Kintsukuroi (kintsukuroimc) — https://www.instagram.com/p/DhHMMYdvMzz/

**Caption (resumen):** De un cuadrado verde a un mundo entero de Minecraft.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Orden para hacer un mapa grande: relieve en un programa de terrenos (Gaea) → cargarlo vacío en el juego y recorrerlo → biomas por altura y zona en WorldPainter → ríos, lagos y lava → pueblos, castillos y caminos con scripts y plugins.

**Herramientas/skills que menciona:** WorldPainter, Gaea.

**Cómo aplicarlo:** Sumado a `roblox`, sección 2: el orden sirve para cualquier mapa.

---

### 292.
## DailyFlutterUI (dailyflutterui_2001) — https://www.instagram.com/p/DhHq-Ojpyeq/

**Caption (resumen):** Una animación de login muy suave.

**Transcripción:** sin voz útil; la ficha sale de los cuadros.

**Qué dice / enseña:** La pantalla de carga, el login y el registro comparten una misma onda de color: el fondo del logo se abre y pasa a ser el encabezado, y al ir a registrarse la onda cambia de forma en lugar de cambiar de pantalla. Más de 14 mil me gusta.

**Herramientas/skills que menciona:** Flutter.

**Cómo aplicarlo:** Sumado a `web-app-animations`, en transiciones.

---

### 293.
## spillin.ai — https://www.instagram.com/p/DhJiAK2BoMy/

**Caption (resumen):** Que nadie entre a tu app como si fuera otro.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Frenar después de 5 claves erradas; bloquear contraseñas filtradas; responder igual exista o no el mail; links de cambio de clave de un solo uso; pedir la clave actual para cambiar mail o clave; avisar al mail viejo; cerrar todas las sesiones al cambiar la clave; sesión en cookies seguras; segundo factor para administradores; las mismas trabas en todas las rutas de entrada; alerta por intentos repetidos; y probar con dos cuentas si una puede entrar a la otra.

**Herramientas/skills que menciona:** Claude.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 1, solo lo que no estaba.

---

### 294.
## Movup (movup.online) — https://www.instagram.com/p/DhJHb6oB5BR/

**Caption (resumen):** Así se ve el perfil de un negocio que no vende, y cómo arreglarlo.

**Transcripción:** hablada en español; resumida abajo.

**Qué dice / enseña:** Logo que se entienda en chiquito; usuario corto, sin guiones ni números; en el campo «nombre», lo que busca el cliente; bio en 4 líneas (qué vendés, qué te diferencia, una prueba y adónde ir); un solo link y máximo 5 destacadas. Más de 146 mil me gusta.

**Herramientas/skills que menciona:** Instagram.

**Cómo aplicarlo:** Sumado a «Estrategia / negocio» en `cosas-para-tener-en-cuenta.md`.

---

### 295.
## Gola (gola.launcher) — https://www.instagram.com/p/DhJi7T5hv8n/

**Caption (resumen):** Carrera entre tres exploradores de archivos de Windows.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Abre una carpeta con 100.000 archivos en Rusty Files (0,6 s), el Explorador (2,1 s) y Files (12,6 s), con la misma PC y la mediana de 3 pruebas. Como formato: una carrera medida, con el método a la vista y la contra dicha (Windows Defender puede marcar la descarga).

**Herramientas/skills que menciona:** Rusty Files, Files.

**Cómo aplicarlo:** Formato sumado a `reel-script-writer`; la herramienta, al catálogo de `cosas-para-tener-en-cuenta.md`, sin instalar.

---

### 296.
## Erik Cupsa (swerikcodes) — https://www.instagram.com/p/DgqvZD1SAah/

**Caption (resumen):** Cómo hacer una app que aguante cuando la empiecen a usar.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Límites de uso en login, registro e IA; un proveedor de cuentas ya hecho; cada usuario solo ve sus datos; claves en el servidor. Para crecer: guardar en caché lo que se repite, mandar lo pesado (mails, IA, PDF) a tareas en segundo plano y hacer una prueba de carga antes de lanzar.

**Herramientas/skills que menciona:** Clerk, Firebase, Redis.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 2: lo nuevo son las tareas en segundo plano y la prueba de carga.

---

### 297.
## Arshan Adili (arshan.adili) — https://www.instagram.com/p/DgOxwNXS71B/

**Caption (resumen):** Que esto no rompa tu app.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Qué probar al borrar: la cuenta con una suscripción activa, algo que otro ya compartió, deshacer justo después, el último ítem de una lista, un grupo con miembros, un comentario con respuestas, la caché, la tarjeta de la suscripción, una carpeta con mil archivos y dos personas borrando a la vez.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 8.

---

### 298.
## Adam Hayes (adam_ha_yes) — https://www.instagram.com/p/DhL8v_kRKp2/

**Caption (resumen):** ¿Tu app está lista para salir?

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 20 puntos antes de publicar: ícono, capturas, palabras clave, privacidad, permisos, onboarding, paywall, restaurar compras, textos de la suscripción, vibración, modo oscuro, estados vacío, sin conexión y cargando, reporte de fallas, eventos, borrar cuenta, accesibilidad, TestFlight y reglas de revisión.

**Herramientas/skills que menciona:** App Store Connect, TestFlight.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 8b, como lista de control.

---

### 299.
## Drop Pit (drop_pit.f1) — https://www.instagram.com/p/DhMJBWfF02D/

**Caption (resumen):** ¿Por qué Leclerc no se va de Ferrari?

**Transcripción:** hablada en español; resumida abajo.

**Qué dice / enseña:** Más de 490 mil me gusta. Arranca con una imagen física rara (una bala que da la vuelta en un tubo y vuelve), la convierte en idea («lo que duele es saber lo que va a pasar y quedarte igual»), la prueba con tres carreras de un caso real, vuelve al objeto («cada firma es otro disparo») y cierra pidiendo que se lo manden a un amigo muy puntual: el que vuelve con el ex.

**Herramientas/skills que menciona:** Ninguna; está hecho en 3D con personajes simples.

**Cómo aplicarlo:** Sumado a `reel-script-writer` como molde «objeto → idea → caso real → objeto». Los datos de las carreras son del autor, no se verificaron.

---

### 300.
## Adam Hayes (adam_ha_yes) — https://www.instagram.com/p/DhLtWVNxcI8/

**Caption (resumen):** Sin descripción.

**Transcripción:** hablada en inglés; es solo la lista.

**Qué dice / enseña:** Nombra 20 herramientas para animar webs: Three.js, GSAP, Spline, Rive, Motion, React Three Fiber, Lenis, Lottie, WebGL, shaders, OGL, Theatre.js, React Bits, Aceternity UI, Magic UI, shadcn/ui, PixiJS, p5.js, Babylon.js y Anime.js. No dice cuándo usar cada una.

**Herramientas/skills que menciona:** Las 20 de la lista.

**Cómo aplicarlo:** Sumado a `web-app-animations` como lista ordenada por uso (el orden es nuestro, no del reel). No instalar varias a la vez: elegir una según la tarea.

---

### 301.
## Richard Eve (artofthepossible.ai) — https://www.instagram.com/p/DhMTYwQRMYd/

**Caption (resumen):** Dos hábitos de una ingeniera que publica muchísimo código con IA.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Uno: que el agente pruebe lo que hizo usando la app como un usuario y muestre una captura antes de decir «listo». Dos: reservar un rato por semana para mejorar la forma de trabajar, pidiéndole al agente que lea conversaciones viejas, encuentre dónde se traba y proponga arreglos. La cifra de «200 veces más código» es del autor.

**Herramientas/skills que menciona:** Bibliotecas de skills de Lauren Tan y Matt Pocock (el link va por comentario).

**Cómo aplicarlo:** Sumado a `cosas-para-tener-en-cuenta.md`, en configuración de agentes. No se pidió ni se instaló nada.

---

### 302.
## Freddie Hickman (freddie.builds) — https://www.instagram.com/p/DhLcOimtVwD/

**Caption (resumen):** Por qué algunas apps se sienten caras.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Tres decisiones: un sistema de diseño desde el principio (espacios, letras, colores) en vez de pantallas sueltas; que cada toque responda al instante y todas las transiciones usen la misma curva y el mismo tiempo; copiar lo básico de las mejores apps del rubro y guardar la originalidad para un solo momento propio.

**Herramientas/skills que menciona:** Guías de diseño de Apple.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 7: «un solo momento original, el resto conocido».

---

### 303.
## Pierre (pierredelcourr) — https://www.instagram.com/p/DhMFXj-TtU8/

**Caption (resumen):** Cómo arreglar los espacios de tus tarjetas.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Medidas para una tarjeta de producto: 16 px de borde interno, 16 entre foto y nombre, 8 entre nombre y precio, 12 entre precio y colores, 8 entre colores y 24 antes del botón.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 7. La idea que queda: lo que va junto, cerca; antes de la acción, más aire.

---

### 304.
## Ana Karina Pena (ana.karina.05) — https://www.instagram.com/p/DhLeJ0bxB8K/

**Caption (resumen):** Palabras para tu carrera y tu negocio.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Lista de términos de agentes de IA, sin definirlos: swarm, compaction, model routing, RSI, reglas de subagentes, spawn, token efficiency, self-healing, factory, orchestrator, worktree y evals (hay uno que suena a «skydive» y no se entiende).

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumados al glosario de `cosas-para-tener-en-cuenta.md` los que faltaban.

---

### 305.
## Ahmad (ahmadw.ai) — https://www.instagram.com/p/Df2XnVoSm4b/

**Caption (resumen):** Las 8 cosas que mira el revisor de Apple.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Tocan todos los botones buscando relleno o «próximamente»; necesitan un usuario de prueba para entrar; lo digital se cobra con la compra de Apple; cada permiso necesita un motivo claro; avisar si la app genera contenido con IA; las capturas tienen que coincidir con la app; si hay login con Google, ofrecer una opción como la de Apple; y poder borrar la cuenta desde adentro. Lo de los «90 segundos» es del autor.

**Herramientas/skills que menciona:** App Store Connect.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 8b. Confirmar cada regla en las guías de Apple: algunas tienen excepciones.

---

### 306.
## Miles Holden (themilesholden) — https://www.instagram.com/p/DhMR221N8zp/

**Caption (resumen):** De garabatos a una animación de reproductor de música.

**Transcripción:** sin voz, solo la canción; la ficha sale de la descripción y los cuadros.

**Qué dice / enseña:** Una hoja dibujada a mano por cada plano y, al lado, la animación terminada. La animación cierra donde empezó (el botón de play), así que se repite sin corte.

**Herramientas/skills que menciona:** GPT-6.3 Astra, según el autor; la guía va por comentario.

**Cómo aplicarlo:** Sumado a `cosas-para-tener-en-cuenta.md`: dibujar un cuadro por plano y pasárselo a la IA controla mejor que describirlo con palabras.

---

### 307.
## Arshan Adili (arshan.adili) — https://www.instagram.com/p/DhLgVZEyEfT/

**Caption (resumen):** Para que tu app no parezca hecha por IA.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Lista de reglas para pegar: texto a la izquierda, un solo set de íconos, nombres y fotos reales, primero en blanco y negro y el color al final, etiquetas de una o dos palabras, el mismo espacio arriba de cada título, menos líneas divisorias, nombres largos que bajen de renglón, un solo estilo de tarjeta, fotos con la misma forma, barra de estado que combine, botones por encima del teclado, ajustes agrupados, fechas como las dice la gente, estado de apretado en cada botón y un ícono de verdad.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 7, solo lo que faltaba.

---

### 308.
## Liam (liam.codez) — https://www.instagram.com/p/DhN72sCxB6L/

**Caption (resumen):** 10 detalles que no se ven pero se sienten en una app de iPhone.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Con el nombre exacto en SwiftUI: esquinas continuas (`style: .continuous`), estilos de texto en vez de tamaños fijos, números que ruedan (`contentTransition(.numericText())`), íconos que se transforman (efecto replace), vibración al lograr algo (`sensoryFeedback`), colores de fondo del sistema, botones de 44 puntos o más, material detrás del texto sobre fotos y media hoja para decisiones chicas (`presentationDetents`).

**Herramientas/skills que menciona:** SwiftUI, SF Symbols.

**Cómo aplicarlo:** Sumado a `web-app-animations`, en micro-interacciones estilo iOS. Son para apps nativas; en una web hay que buscar el equivalente.

---

### 309.
## Gus (guhmp4) — https://www.instagram.com/p/DdsKWXOtXkR/

**Caption (resumen):** Secretos de App Store Connect: cómo proponer tu app para que la destaquen.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** En App Store Connect hay una sección de nominaciones: se elige lanzamiento, actualización grande o contenido nuevo y se cuenta qué cambia y por qué importa. Dice que Apple mira siete cosas: experiencia, diseño, innovación, que sea única, accesibilidad, idiomas y calidad de la ficha. El «1700% más de descargas» es del autor.

**Herramientas/skills que menciona:** App Store Connect.

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 8b: el formulario ya estaba; se agregaron los tres tipos y los siete criterios.

---

### 310.
## Naail (naailscales) — https://www.instagram.com/p/DhOZYSxtko9/

**Caption (resumen):** Páginas de producto de 10 puntos en 2026.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Tres ejemplos: Dr. Squatch (suscripción y beneficios arriba de todo, y abajo bloques de imagen con texto), Caraway (packs y agregados arriba, videos de clientes abajo) y Jones Road Beauty (cuotas debajo del botón y prueba social en movimiento).

**Herramientas/skills que menciona:** Shopify.

**Cómo aplicarlo:** Sumado a `shopify-cro`, sección 2, como ejemplos para mirar.

---

### 311.
## Luka (luka.visual) — https://www.instagram.com/p/DhOdP17MzIi/

**Caption (resumen):** Crudo contra editado: el mismo clip.

**Transcripción:** una sola frase; el resto sale de los cuadros.

**Qué dice / enseña:** Repite una frase y suma una capa por vez: crudo, color, subtítulos, animaciones y sonido. Abajo, una línea de tiempo muestra en qué capa va.

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `reel-script-writer`: formato «una capa por vez». Sirve para mostrar cualquier proceso, no solo edición.

---

### 312.
## Tylah Reese (tylahreese) — https://www.instagram.com/p/DhCLhkqtL3X/

**Caption (resumen):** Cómo enganchar a tus espectadores.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** La curiosidad baja sola después del hook, así que cada pocos segundos hace falta un motivo nuevo para seguir. Da 20 re-hooks; entre ellos: responder una pregunta y abrir otra, sumar un problema a mitad de camino, que cada paso sea más difícil, mostrar cuánto falta, dos finales posibles, probarlo en vez de explicarlo, mostrar un consejo famoso que falla y sacar opciones hasta que quede una.

**Herramientas/skills que menciona:** RealRise o ReelRise (se escribe distinto en la voz y en pantalla): no se usó.

**Cómo aplicarlo:** Sumada la lista completa a `reel-script-writer`.

---

### 313.
## Wakn up (waknup.app) — https://www.instagram.com/p/DhN36MOtOlN/

**Caption (resumen):** Día 1 de tomarse en serio el 2027.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Anuncio con forma de serie. Arranca el 1 de enero a las 6:00, muestra las promesas rotas de 2024, 2025 y 2026, presenta la carrera contra un amigo (misma alarma, 10 flexiones, el que pierde queda sin Instagram hasta caminar 500 pasos) y corta en la decisión: ¿te levantás o seguís durmiendo? Los comentarios eligen el día 2.

**Herramientas/skills que menciona:** La app que promociona.

**Cómo aplicarlo:** Sumado a `reel-script-writer`: «los comentarios deciden el próximo capítulo».

---

### 314.
## Resolute App (resoluteapp) — https://www.instagram.com/p/DgAZfGCxMkc/

**Caption (resumen):** Día 1 de 365. Sin excusas.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 95 segundos y 47 mil me gusta, casi sin mostrar la app. Un muñeco de palo, una sombra que es la voz de las excusas, tres reglas (no toques posponer, no abras las notificaciones, no negocies) y una barra de «excusas» que sube y baja toda la historia. Corta en un dilema: fiesta hasta las 4 con alarma a las 5. Los comentarios deciden el día 2.

**Herramientas/skills que menciona:** La app que promociona.

**Cómo aplicarlo:** Sumado a `reel-script-writer`: medidor en pantalla + reglas numeradas + final abierto. La app aparece una sola vez, como una notificación.

---

### 315.
## Lauren Foisy (laurenfoisy.marketing) — https://www.instagram.com/p/DgJyIT4gQmP/

**Caption (resumen):** 6 hooks virales de mis reels.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Plantillas: «una lista de X para probar cuando Y»; «si querés que tu X se vea así y no así, necesitás Y»; «es [fecha] y esto es exactamente lo que vas a hacer con Y; el último paso es el más importante»; «tenés cara de necesitar un X»; «vas a ser mejor que la gente que no te cae si X»; «todos necesitamos ser más X». Las vistas son las que declara la autora.

**Herramientas/skills que menciona:** Ninguna; la lista de 100 va por comentario.

**Cómo aplicarlo:** Sumado a `reel-script-writer`, en el banco de hooks.

---

### 316.
## David Feldman (theecommguy) — https://www.instagram.com/p/DhROXkSNxSZ/

**Caption (resumen):** 10 estados de carga para que la gente no se vaya.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** Cargar la página al pasar el mouse, responder antes que el servidor, fotos que arrancan borrosas, espacio reservado, sin pantallazo blanco entre páginas, resultados que aparecen a medida que llegan, porcentaje real, cargar la tanda siguiente antes de llegar al final, reintento solo con cuenta regresiva y «andate, te avisamos cuando esté».

**Herramientas/skills que menciona:** Ninguna.

**Cómo aplicarlo:** Sumado a `web-app-animations`, en velocidad percibida, solo lo que faltaba.

---

### 317.
## IB WIKI (ibwiki.official) — https://www.instagram.com/p/DhSOeLEBvkF/

**Caption (resumen):** La bala vuelve. Tu tiempo no.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** 137 mil me gusta para una app de estudio. Imagen física llamativa (una bala contra una cama elástica irrompible) → giro («lo que no vuelve es el tiempo que estás gastando acá») → la promesa de este año que no cumpliste → orden final: cerrá la app y andá a estudiar. Usa el fin de año y le habla al que está scrolleando.

**Herramientas/skills que menciona:** La app que promociona.

**Cómo aplicarlo:** Sumado a `reel-script-writer`, junto con el de Drop Pit: mismo arranque, distinto remate.

---

### 318.
## Max Sturtevant (wellcopymax) — https://www.instagram.com/p/DhTWjBPveXZ/

**Caption (resumen):** No te quedes en la característica.

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** De la característica a una frase con emoción: «usamos ingredientes naturales» pasa a «este título es más largo que nuestra lista de ingredientes»; «proteína fácil de digerir» pasa a «la proteína más olvidable del mundo: la mezclás, la tomás y seguís con tu día». Pasos: característica, beneficio para el cliente y una forma única de decirlo.

**Herramientas/skills que menciona:** Ninguna; el prompt va por comentario.

**Cómo aplicarlo:** Sumado a `reel-script-writer`, en ángulos.

---

### 319.
## ali (ali.builds.things) — https://www.instagram.com/p/DhVKMwOzeMP/

**Caption (resumen):** 12 palabras en vez de «hacelo realista».

**Transcripción:** hablada en inglés; resumida abajo.

**Qué dice / enseña:** La misma carrera, la misma cámara y una palabra técnica por vez: procedural noise (arena), normal mapping (grietas), roughness map (cromo contra óxido), ambient occlusion (huecos), soft directional shadows (apoya los autos), subsurface scattering (bandera a contraluz), planar reflection (agua), water caustics (luz sobre rocas hundidas), fresnel rim light (contornos), volumetric fog (polvo), emissive bloom (fuego) y ACES filmic tone mapping (equilibrio final). 239 mil me gusta.

**Herramientas/skills que menciona:** Three.js, Blender y Opus 5.6, según el autor.

**Cómo aplicarlo:** Sumado al vocabulario 3D de `cosas-para-tener-en-cuenta.md` y el formato, a `reel-script-writer` («una capa por vez»).

---

### 320.
## Godwin (godwin.d2) — https://www.instagram.com/p/DhS4Blsy5g5/

**Caption (resumen):** Biblioteca con 14.263 íconos gratis.

**Transcripción:** sin voz; la ficha sale de la descripción y los cuadros.

**Qué dice / enseña:** Junta cuatro bibliotecas abiertas: Vadivam (2.070), Sticker (1.000), Pixelarticons (1.036) y Solar (10.157, licencia CC BY 4.0), con código para React, SwiftUI, Flutter y otros.

**Herramientas/skills que menciona:** icons-d2 (icons.d2studio.dev); trae un servidor MCP que no se instaló.

**Cómo aplicarlo:** Sumado al catálogo de `cosas-para-tener-en-cuenta.md`. Ojo: Solar pide nombrar al autor; mirar la licencia de cada una.

---

### 321.
## app_ceo — https://www.instagram.com/p/DhTFpRRtZPF/

**Caption (resumen):** 5 hábitos de marketing de apps que ojalá hubiera tomado en serio antes.

**Transcripción:** sin voz; lo que enseña está en la descripción.

**Qué dice / enseña:** Leer las reseñas de una estrella de la competencia para sacar hooks; probar 10 anuncios idénticos donde solo cambia el titular; no tocar una campaña por 5 a 10 días; cobrar desde el primer día (46.000 usuarios y cero ingresos en su primera app); y regalar un mes al que invita y otro al invitado. Los números son del autor.

**Herramientas/skills que menciona:** Ninguna; el curso va por comentario.

**Cómo aplicarlo:** Sumado a `reel-script-writer` (ángulos y prueba de titulares) y a `cosas-para-tener-en-cuenta.md` (apps con suscripción).

---

### 322.
## Arshan Adili (arshan.adili) — https://www.instagram.com/p/DhV76v_uHz4/

**Caption (resumen):** Cómo hacer que el texto de tu app se vea premium.

**Transcripción:** hablada en inglés; resumida abajo. Se miraron también los cuadros.

**Qué dice / enseña:** La misma app dos veces, y solo cambia el texto: números que no tiemblan al cambiar, un poco más de espacio entre líneas, ninguna frase larga en mayúsculas, botones con mayúscula solo al principio y texto que nunca toca el borde. Como formato: las dos versiones a la vez y un marcador que sube de 0/5 a 5/5.

**Herramientas/skills que menciona:** Ninguna; pide comentar «TEXT».

**Cómo aplicarlo:** Sumado a `vibecoding-launch-checklist`, sección 7.

---

### 323.
## celina (celfstudies) — https://www.instagram.com/p/DgPh_4EgYj-/

**Caption (resumen):** Vlog de dos semanas en Tokio y agradecimiento por llegar al millón de seguidores; cuenta que arrancó la cuenta en marzo como pasatiempo creativo.

**Transcripción:** casi sin voz; Whisper solo escuchó una frase del principio («Domain Expansion», una referencia de animé). El análisis sale de 20 cuadros del video.

**Qué dice / enseña:** Cómo contar un día entero en 18 segundos. Abre hablando a cámara con una palabra gigante detrás de ella; separa las manos y entre los dedos aparece una foto que pasa a ser la escena siguiente. Después, el mismo rótulo («vlog») queda quieto todo el video y solo cambian la hora y la actividad (9:05, 9:30, 12:05… 23:11). Los objetos hacen de corte: el plato se vacía en el mismo encuadre y el paisaje siguiente entra por abajo. Cierra apagando la luz, con «good night». 915 mil me gusta y 3.273 comentarios al bajarlo.

**Herramientas/skills que menciona:** Ninguna; en un cuadro se ve un programa de edición en la notebook, sin nombrarlo.

**Cómo aplicarlo:** Para un «día en la vida»: rótulo fijo + hora que avanza, una transición hecha con las manos al principio y un final que cierre el día. Sumado a `reel-script-writer`, sección «Edición / sound design».

---

# Otros guardados

Humor, motivación y cosas personales: dos líneas cada uno, sin número.

**Extra Ordinary Club (joineoc)** — https://www.instagram.com/p/Dgsxtg3Bgic/ — Elogio a la nueva ola de fundadores jóvenes que documentan todo mientras construyen.
No enseña un método; muestra que «chico joven construyendo en público» interesa (más de 8 mil me gusta).

**dc (whyy.dc)** — https://www.instagram.com/p/Dgg2XevsNso/ — Motivación: la regla de las 10.000 horas y un año de 12 horas por día.
Sin nada accionable.

**Ethan Dunn (ethan.jdunn)** — https://www.instagram.com/p/DgvhzdSiDto/ — Tiene 15 años, está en seis proyectos a la vez y pide que le digan cuál cortar.
Sirve como formato: contar un problema propio y verdadero y pedir consejo da un motivo real para comentar (sumado a `reel-script-writer`).

**Trey Pfister (trey.pfister)** — https://www.instagram.com/p/DgvIx3LNROZ/ — Frase: con constancia los días se parecen y los años cambian; sin constancia, al revés.
Motivación, 27 mil me gusta: una sola idea dada vuelta en dos frases.

**Kamil (its.kmill)** — https://www.instagram.com/p/DexY3Utt2rO/ — No puede descansar sin culpa y lo presenta como el precio del éxito.
Reflexión personal, sin nada accionable; no es un consejo para seguir.

**dc (whyy.dc)** — https://www.instagram.com/p/DeQjFiqsRFF/ — Motivación: lo más difícil es insistir antes de ver el primer resultado.
Sin nada accionable.

**Paulo Aguiar (paulo.ia)** — https://www.instagram.com/p/DeNZyUxM9m8/ — Meme de un perrito con gorra de hélice convertido en caballero de fantasía con IA.
Humor, sin explicación de cómo se hizo. (Tanda 4)

**Wake Grind Repeat (wakegrindrepeatofficial)** — https://www.instagram.com/p/DeMGxnqP3mp/ — Motivación: pasos chicos todos los días.
Sin voz entendible ni nada accionable. (Tanda 4)

**Runked Club (runked.club)** — https://www.instagram.com/p/DfS0NgQsHSb/ — Humor de running: pregunta tu tiempo en 5 km.
Sin voz entendible. (Tanda 4)

**Trey Gustafson (treygustafson_)** — https://www.instagram.com/p/Ddlyt46BWis/ — Negocio, entrenar, repetir.
Clip de estilo de vida con música. (Tanda 4)

**Roberto Nickson (rpn)** — https://www.instagram.com/p/DdX1ExRts3I/ — Presenta su nueva oficina.
Personal; el tour completo lo deja para YouTube. (Tanda 4)

**Karl Estampador (karlestampador)** — https://www.instagram.com/p/Dfn6Lo8TTqP/ — 3 videos de YouTube para aprender economía.
Son «How Video Game Economies are Designed» (Game Maker's Toolkit), «How does the stock market work?» (TED-Ed) y «The Economics of Airline Class» (Wendover). El primero sirve para diseñar la economía de un juego. (Tanda 5)

**perka (perka.dpm)** — https://www.instagram.com/p/De5gOSoteSY/ — Saludo por el Día de la Madre.
Personal y con humor. (Tanda 5)

**Play Conveyor (playconveyor)** — https://www.instagram.com/p/Df7JgkmMG4_/ — Organizador de cables modular impreso en 3D, parte 47 de una serie.
Mejoras del diseño: guías curvas y clips con etiquetas. Interés personal. (Tanda 6)

**Scott Altiparmak (scottaltiparmak)** — https://www.instagram.com/p/DgL7eUlOxgR/ — Consejo de carrera en ciberseguridad: constancia y práctica, no solo certificados.
Motivación de carrera. (Tanda 7)

**Sam Felix (samfelixm)** — https://www.instagram.com/p/DfrzwlZx59x/ — El peligro del potencial: imaginar el éxito puede reemplazar el trabajo.
Motivación. (Tanda 8)

**BURLY (burlytraining)** — https://www.instagram.com/p/DgifAjFKQRd/ — Humor de gimnasio sobre la máquina de cuello.
Humor. (Tanda 8)

**jai (jais_media)** — https://www.instagram.com/p/Dg0nTyyy5zH/ — ¿Qué pesa más: una mancuerna, una mochila, el potencial que no usaste o las bolsas del súper?
Humor con más de 580 mil me gusta. El molde sirve: pregunta con opciones, una seria que pega y un remate tonto.

**Nova Nutrition (novanutrition_mx)** — https://www.instagram.com/p/DgrGcIaxYLP/ — ¿Qué pesa más: 100 kilos en la barra o llegar igual a otro enero?
Motivación de gimnasio en español, casi 147 mil me gusta: la misma pregunta con opciones, atada a la fecha.

**Jim (jimhdd_fitness)** — https://www.instagram.com/p/DgoDwsvKP8n/ — Déjà vu: el diciembre pasado también dijiste «el año que viene es mi año».
Motivación de 40 palabras, con casi 38 mil me gusta. Usa la fecha como gancho.

**Jordan Elliott (ysoreal)** — https://www.instagram.com/p/DgBWmYjK51S/ — Motivación: seguí, y convertí la bronca en trabajo.
Sin nada accionable.

**Zache Seno (zache.fs)** — https://www.instagram.com/p/DehkOI3qX6d/ — Se vuelve a presentar después de un año sin publicar.
Presentación personal; la enseñanza sobre luz y cámara queda para otros videos y una guía por comentario.

**mace2cs** — https://www.instagram.com/p/DgDVDYkhDbk/ — Battery Hub: muestra en la barra de Windows la batería del mouse y los auriculares.
Herramienta de código abierto, según el autor; no se instaló ni se revisó. El audio dice que pesa «300 GB», seguro un error por MB o KB.

**J.Teum (j.th679)** — https://www.instagram.com/p/DhEyxy_NvE7/ — Un cohete contra una cama elástica: «no te estabas rompiendo, te estabas estirando».
Motivación con más de 62 mil me gusta; reusa un video de what_opia. Es el mismo molde de «un objeto = una idea» del #223.

**ali (ali.builds.things)** — https://www.instagram.com/p/DhFPl5IzVAA/ — Brink: app de Mac que usa los bordes del trackpad para volumen, brillo y música.
El link va por comentario; no se pidió ni se instaló.

**Ferrera Visuals (ferrera_visuals)** — https://www.instagram.com/p/DhGuoaBSWKP/ — Dos muñecos de palo, Disciplina y Comodidad: una le pone tentaciones a la otra desde las 5:00 hasta que sale a correr.
Motivación sin palabras, 230 mil me gusta: personajes con el nombre arriba, una tentación por habitación y final con ganador (sumado a `reel-script-writer`).

**Nate Caulfield (nateassets)** — https://www.instagram.com/p/DhHLXs9A7fk/ — Un nene le firma la remera a su ídolo; años después es figura y el ídolo la guardó.
Corto 3D hecho para emocionar, más de 2,1 millones de me gusta. El cierre muestra la foto real que lo inspiró (sumado a `reel-script-writer`).

**Nate Caulfield (nateassets)** — https://www.instagram.com/p/Dg6BkT-gVk_/ — Un chico compra por diez dólares un contenedor del que todos se ríen y adentro hay un auto de lujo.
Mismo molde: lo subestiman y se da vuelta. 361 mil me gusta; termina vendiendo su método por comentario.

**3dDamien (3ddamien.off)** — https://www.instagram.com/p/DgeCYdGO73o/ — Entrevista de trabajo con estética de PS2 donde el candidato mintió en todo el currículum.
Humor de réplicas cortas con remate final (el jefe era el pasante). 243 mil me gusta.

**MNY (mnyhighlights)** — https://www.instagram.com/p/Dg-wFofsnMc/ — En el ascensor le critican la ropa a uno que resulta ser parte de la empresa.
Publicidad de una marca de ropa, con el molde de «lo subestimaron».

**leo scales (leoscalers)** — https://www.instagram.com/p/DhGXk1ppw02/ — Echan de una fiesta a un chico callado y resulta que es el dueño de la casa.
Corto 3D de 20 segundos, 218 mil me gusta: otra vez «lo subestimaron», con remate tranquilo.

**Hyper Visuals (hypervisuals.in)** — https://www.instagram.com/p/DhNBZDsSfpk/ — Publicidad de una agencia: «a nadie le importa tu marca hasta que se destaca».
31 mil me gusta. Referencia visual: palabras curvadas alrededor de la cabeza, texto gigante que pasa por detrás de la persona y un solo color de acento.

**Ashutosh (cregrow_)** — https://www.instagram.com/p/DhOZIYdypsH/ — Anuncia Claude Opus 5.6 con muñecos de papel recortado.
Repite resultados sin fuente y ofrece un prompt por comentario. Sirve el estilo: cartel de papel con cinta arriba y una escena por frase.

**pxul (pxul.design)** — https://www.instagram.com/p/DhNyQKpsX0t/ — Una canción contada con pantallas de celular: buscar a alguien, un reloj, una foto, un chat.
Pieza visual sin explicación. La idea sirve: cada frase es una interfaz conocida.

**Philipp (philippcreates)** — https://www.instagram.com/p/DhBpHDCxyam/ — Rehace la intro de un trader y la muestra arriba de la original.
Mismo formato que el #268 (las dos versiones a la vez). El original habla de ganar plata con una moneda meme: no es un consejo.

**Rensei (rensei.edits)** — https://www.instagram.com/p/DgiIKLBKxeh/ — Regala un pack de más de 100 efectos de sonido por comentario.
No se pidió. Es una animación de carpetas y botones rosas, sin explicación.

**Lucas Miller (lucasmill.dev)** — https://www.instagram.com/p/DhSzA5zOhO1/ — Mascotas piratas para Roblox: 15 criaturas «en 30 minutos».
El método va por comentario. Referencia de familia coherente: un mismo tema (piratas) y un color dominante por bicho.

**moldr (moldrdev)** — https://www.instagram.com/p/DhRjxNDOMJM/ — Recorrido por un mapa de Roblox con cinco zonas hasta un castillo.
No explica cómo lo hizo. Se ve una sola paleta por zona y el destino asomando a lo lejos (sumado a `roblox`).

**moldr (moldrdev)** — https://www.instagram.com/p/DhQ_lNYyJYF/ — Tres criaturas de Roblox con sus ataques, «en 20 minutos».
Muestra sin explicación; los ataques usan círculo en el piso, escombros y destello, como la receta de `roblox` 3.3.

**moldr (moldrdev)** — https://www.instagram.com/p/DhUBIieOJLd/ — Mapa de Roblox en forma de pozo: pradera, jardín, mina, cristales y un gigante de piedra al fondo.
Sin explicación. La idea sirve: los niveles bajan uno adentro del otro y todos se ven desde arriba (sumado a `roblox`).

**Ember Animated (emberanimatedhq)** — https://www.instagram.com/p/DhRMpoivj_I/ — Un muñeco hace cinco sentadillas mientras Mañana y Comodidad se le cuelgan de la barra.
43 mil me gusta, sin voz: contador 1/5 a 5/5 con una lámpara por repetición, y termina preguntando quién es «???» (sumado a `reel-script-writer`).

**Awaken (trainawaken)** — https://www.instagram.com/p/Dg1ZCLXB_UK/ — «Hay gente que nace con buena genética», dice el padre; después se ven los años de entrenamiento con el cartel «la genética».
186 mil me gusta en 31 segundos y con una sola conversación: el cartel dice una cosa y la imagen muestra la contraria (sumado a `reel-script-writer`).

**Money Traps (money_trapsuk)** — https://www.instagram.com/p/DhP3O5-SPjD/ — Carrera de bicis: uno quiere ganar, el otro necesita ganar.
85 mil me gusta. El recuerdo de los padres (vende la moto, «no tengo hambre») aparece justo cuando va perdiendo.

**Grind Praxis (grindpraxis)** — https://www.instagram.com/p/DhGstGHzOjh/ — El mismo molde con boxeo: el padre vende el reloj para comprarle los guantes.
188 mil me gusta. El recuerdo entra mientras el árbitro cuenta y vuelve en el 8.

**theoneanimation (thatone.anim)** — https://www.instagram.com/p/DhFs2Y_O8SC/ — El mismo molde con una carrera de 100 metros: quiero ganar contra necesito ganar.
113 mil me gusta. Tres cuentas distintas con la misma historia en pocos días (sumado a `reel-script-writer`).

**Solomon Degelman (goin_solo_)** — https://www.instagram.com/p/DhTzCOcv1G3/ — Edición de su propia ciudad, con ventanas y carteles que se mueven con la música.
551 mil me gusta. Sin explicación; muestra que un lugar común filmado con cariño alcanza.

**Mahdi (mahdiedits_)** — https://www.instagram.com/p/DhTMM2sAkEv/ — «¿Qué es la Tierra sin arte? Solo una roca»: el mundo antes y después de conocer la edición.
Pieza personal, sin nada accionable. Usa una letra distinta para cada tipo de idea.

**Victor Osobase (saintt.vii)** — https://www.instagram.com/p/DgyeOgHhFqD/ — «Imaginate llegar a 100 mil antes de los 18»: cajas, depósito y ventas de su marca de ropa.
Motivación que termina en un curso; las cifras de la captura no se verificaron.

**Oli Dark (olidark01)** — https://www.instagram.com/p/DgJLUjmxa9k/ — Disciplina pierde una carrera contra Talento, entrena de más y se convierte en Obsesión.
320 mil me gusta en 65 segundos sin voz: el cartel con el nombre cambia cuando el reloj pasa la hora de siempre (sumado a `reel-script-writer`).

**Oli Dark (olidark01)** — https://www.instagram.com/p/DggxZv3xddB/ — «¿Cuál sos vos?»: Talento, Ego, Enojo, Obsesión y Disciplina, cada uno con su cara.
278 mil me gusta y 2.912 comentarios en 13 segundos, sin historia (sumado a `reel-script-writer`).

**legacy.x10** — https://www.instagram.com/p/DgOpzHayzUy/ — Ego pierde, los demás se burlan, entrena solo bajo la lluvia y vuelve a correr.
23 mil me gusta. Todo en blanco y negro, con rojo solo para la meta y la bronca. La descripción es un saludo de Año Nuevo en japonés.

**RÜBI (rubinotforu)** — https://www.instagram.com/p/Dfs2wU3tXJ3/ — «Imaginate lo que se siente el primer millón»: una frase fija sobre un video oscuro con una notebook.
81 mil me gusta en 10 segundos. Motivación, sin nada accionable.

**Pathlight (pathlightvisuals)** — https://www.instagram.com/p/DfC92XXFIa8/ — Le tiran piedras con insultos escritos («loser», «you can't») y él las apila y se sube.
291 mil me gusta en 15 segundos sin voz: cada golpe suma un escalón y la cámara se aleja (sumado a `reel-script-writer`). El remate es grosero: hace pis sobre los que se burlaban.

**LafangaToons (lafangatoonsx)** — https://www.instagram.com/p/DguQzjAzRB9/ — Disciplina sube una escalera y Distracción le pone una tentación por tramo: fiesta, series, celular, comida, apuestas, alcohol, cama.
550 mil me gusta y 2.359 comentarios en 37 segundos, con descripción en hindi y la pregunta «¿cuál es tu mayor distracción?» (sumado a `reel-script-writer`). El video lleva la marca de agua de otra cuenta («SimplyAnimatedVisuals, Only on YouTube»): parece resubido.
