# Índice de skills — por tema y subtema

Mapa de qué skill de Claude Code llamar para cada tipo de trabajo (contenido, marketing, animación, diseño, seguridad), armado a partir de las 322 fichas de reels analizadas (`DOCUMENTO.md`) y de todo mi setup instalado (`my-claude-setup/skills/`). La idea: cuando necesito algo de lo que vi en Instagram, vengo acá, busco el tema y sé exactamente qué skill pedirle a Claude en esa sesión.

Para instalar cualquiera de estas en otra máquina: copiarla a `~/.claude/skills/` (están todas en `skills/` o en `my-claude-setup/skills/` de este repo — ver `README.md`).

**Codex** (app ChatGPT → Codex) lee las mismas skills desde `~/.agents/skills/` y se llaman con `$nombre` en vez de `/nombre`.

**Actualizado 2026-12-16, después de la auditoría de skills del 14-dic:** saqué de este índice las 14 que se archivaron por no usarse: `motion-brief-writer`, `motion-prompt-writer`, `motion-effects`, `animated-chart`, `apple-launch-film`, `milestone-reveal`, `title-sequence-3d`, `newsletter-promo`, `loop-cover`, `model-showdown`, `vox-explainer`, `low-poly`, `find-skills` y `task-observer`. Están en `~/Desktop/Skills-archivadas/` por si alguna vuelve a hacer falta.

---

## 1. Guion, hooks y guión de reels/shorts/ads cortos

- **`reel-script-writer`** — hooks, estructura de guion, ritmo de escritura, sound design y catálogo de formatos de ad para reels/shorts/TikToks/ads cortos. Destilada de las 322 fichas. Pedila cuando: escribo o mejoro el guion de un reel/short/TikTok, pido feedback de por qué un video no retiene, o busco ideas de formato de ad.
  - Estructura fija de hooks de Benja (0–4 s: capas alineadas, afirmación comprobable, puente, solución; 3 aperturas): `reel-script-writer` → «Hook» → «Estructura fija de hooks».
- **`ad-creative`** — headlines, texto primario y variaciones para Google, Meta, LinkedIn y TikTok; ángulos frescos cuando una creatividad se fatiga; hipótesis de test con métrica/comparación/dirección esperada. Pedila cuando: tengo que decidir qué ad correr o matar, o necesito variantes de una campaña.

## 2. Ads y performance marketing (Meta/Google/LinkedIn/TikTok)

- **`ad-creative`** (ver arriba) — estrategia de creatividad y testing.
- **Meta Ads (conector)** — `meta_ads_connect` / `meta_ads_read` / `meta_ads_write` / `meta_ads_tools` dentro del MCP de producción (conector `8e73893d...`) — leer y escribir campañas reales de Meta Ads, no solo redactar copy.
- **`ads_studio_*`** (mismo MCP) — generador de creatividades de ads completas (brand → producto → recipe → generación), para cuando el output tiene que ser el video/imagen final, no solo el texto.

## 3. Copywriting (landing pages, emails, UX copy)

- **`copywriting`** — copy para homepage, landing, pricing, features, about; evita las muletillas típicas de IA ("no es X, es Y", listas "no X, no Y, no Z"). Pedila para: reescribir una página, un hero, un CTA, o cuando algo "suena a IA".
- **`humanizer`** — reescribe un texto que suena a IA para que suene a persona, sin cambiar lo que dice. Pedila para pulir cualquier copy, caption o guion antes de publicarlo.

## 4. Animación y motion graphics EN VIDEO (ecosistema HyperFrames)

Para piezas de video — launch films, explicadores, charts animados, títulos, reels exportables — no para animar una web/app real:

- **`hyperframes`** — punto de entrada obligatorio antes de hacer/editar/renderizar cualquier video con HyperFrames (HTML → video).
- **`hyperframes-cli`** / **`hyperframes-registry`** — CLI por tarea (scaffold, render, publish) y catálogo de ~450 bloques ya armados (transiciones, overlays, charts, type) antes de construir algo a mano.
- **`launch-video`** / **`slideshow`** — video de lanzamiento de producto de 30–45 s y presentación en vivo con modo presentador.
- **`explicador-envio`** — video explicador de compra y envío (motion, voz en off, música y SFX) más el mail de confirmación de pedido para Shopify.
- **`brag`** / **`brag-slim`** — convierte el proyecto/código actual (o una URL) en un video corto de "mirá lo que armé".
- **`reel-export`** — pasa cualquier video horizontal/cuadrado a 9:16 listo para subir sin que Instagram/TikTok lo rechace.
- **`reference-to-motion`** / **`remotion-to-hyperframes`** / **`style-sampling`** / **`reverse-any-video`** — partir de una referencia visual o un video de Remotion/otro y reconstruirlo en HyperFrames.
- **`media-use`** — conseguir/generar música, SFX, voz, imágenes, cortes de color, mezclar audio para meter dentro de un HyperFrames.
- **`figma`** — traer assets/tokens/frames de Figma como material de animación.
- **`brand-intake`** — paso previo: entrevista + 3-5 frames de referencia → genera `brand.md` y `MOTION.md` (colores, tipografía, timing, reglas de motion) para que todo lo de este bloque respete la marca.

## 5. Animación y micro-interacciones de WEB/APPS (código real, no video)

- **`web-app-animations`** *(nueva, destilada de las 196 fichas — ver `skills/web-app-animations/SKILL.md`)* — todo lo recolectado de los reels sobre cómo animar un sitio o una app real: timing/easing, qué micro-interacción usar por tipo de elemento (botón, card, loading state, scroll-reveal), transiciones entre pantallas/estados, qué hace que algo se sienta "premium" vs genérico, errores comunes a evitar, catálogo de efectos citados con su fuente. **Esta es la skill para pedirle a Claude: "pasá mi proyecto/página por la skill de animaciones y arreglá/mejorá todo lo que le falta."**
- **`impeccable`** — la skill más amplia de diseño/UI: auditoría, jerarquía, layout, tipografía, color, motion, copy de UX, accesibilidad, estados vacíos/edge cases; tiene su propio modo `animate` para motion de interfaz. Se solapa un poco con `web-app-animations` pero mira la interfaz completa, no solo el movimiento — usarla cuando el pedido es "rediseñame/auditame la UI entera", y `web-app-animations` cuando el pedido es específicamente "arreglame las animaciones".

## 6. Diseño visual y UI/UX

- **`impeccable`** (ver arriba).
- **`taste-skill:taste-skill`** (y variantes `brutalist-skill`, `minimalist-skill`, `redesign-skill`, `soft-skill`, `stitch-skill`, `image-to-code-skill`, `imagegen-frontend-web/mobile`, `brandkit`) — dirección de arte anti-slop para landing pages/portfolios basada en 247 sitios de referencia (Awwwards, One Page Love); `redesign-skill` específicamente para subir de nivel un sitio/app ya existente sin romper funcionalidad.
- **`dataviz`** — antes de hacer cualquier chart/gráfico/dashboard (paleta, forma, interacción) en cualquier medio.
- **`figma`** (ver arriba).

## 7. Seguridad, pagos, legal y checklist antes de lanzar ("vibecoding")

- **`vibecoding-launch-checklist`** — destilada de las 196 fichas: checklist de seguridad, pagos, migraciones, CI/CD y legal antes de lanzar algo hecho mayormente con un agente de IA. Pedila antes de poner en producción cualquier proyecto vibecoded.
- **`app-suscripcion`** *(ver `skills/app-suscripcion/SKILL.md`)* — onboarding, pantalla de planes, prueba gratis, permisos y avisos, período de gracia, ficha del App Store y Google Play, y la lista de «¿está lista para salir?». Pedila cuando: armo o reviso el onboarding o los planes de una app, o estoy por mandarla a la tienda.
- **`security-review`** — revisión de seguridad del diff/branch actual (más técnica, nivel código).
- **`ponytail-audit`** — auditoría del repo entero: bugs, seguridad, qué rompe con carga, código sin tests y qué se puede borrar. Correrla una vez antes de lanzar, junto con `vibecoding-launch-checklist`.

## 8. Research y lectura de redes/plataformas (solo lectura)

- **`agent-reach`** — un solo comando para leer contenido público de Instagram, X/Twitter, Reddit, YouTube (subtítulos), GitHub, TikTok indirecto, LinkedIn/Boss, Xiaohongshu, Bilibili, etc. Solo lectura, nunca postea ni comenta. **Importante (aprendido hoy):** el canal de Instagram de agent-reach solo tiene `search` (buscar usuarios), `profile` y `posts` (posts públicos de una cuenta) — NO puede leer la colección privada de Guardados. Para rastrear reels nuevos guardados hay que entrar manualmente a Guardados → Todas las publicaciones con el navegador logueado, como se hizo para armar `order.txt`/`links.md`.

## 9. Gestión y mejora continua de este mismo sistema de skills

- **`skill-creator`** — para armar una skill nueva desde cero con el formato correcto.

## 10. Marcas de ecommerce nuevas (antes de hacer anuncios)

- **`nueva-marca`** *(ver `skills/nueva-marca/SKILL.md`)* — relevamiento completo de una tienda nueva: productos y kits, precios de ficha vs home, oferta, envío, garantía, FAQ con acordeones abiertos, textos guardados, todas las fotos de producto en máxima resolución con nombres descriptivos, logo, paleta con hex, tipografías, redes, claims uno por uno con "confirmado por el dueño" y riesgo de Meta, público, objeciones, ángulos, competidores y búsquedas de Ad Library. Incluye cómo sortear el "Verifying your connection" con Claude in Chrome. Pedila cuando: aparece una marca nueva, "sacá toda la info de la marca" o paso la URL de una tienda.

## 11. Conversión (CRO) de tiendas Shopify / ecommerce

- **`shopify-cro`** *(ver `skills/shopify-cro/SKILL.md`)* — tier list de qué mueve la conversión de una página de producto (velocidad, prueba social congruente con el ad, imágenes, objeciones), auditoría de los settings de Shopify que matan conversión antes de escalar ads (checkout dinámico, Purchase duplicado en Events Manager, etc.), confianza (emails de notificación con marca, sacar "Powered by Shopify", consolidar apps) y pricing. Pedila cuando: "auditame la tienda", "por qué no convierte", reviso una PDP/carrito/checkout. Para escribir los anuncios: `ad-creative`; para relevar una marca nueva: `nueva-marca`.

## 12. Juegos: Roblox y "game feel"

- **`roblox-video`** / **`roblox-town-script`** — shorts verticales de historias «In this town…» con Roblox Studio (guion, voz, sets, captura y edición) y los guiones de esas historias.
- **`roblox`** *(ver `skills/roblox/SKILL.md`, se llama con `/roblox`; en Codex, `$roblox`)* — todo lo de Roblox en un solo lugar: trabajar con Rojo y Studio (qué ve Claude y cómo testear), mapas y assets que no parezcan IA, game feel/"juice" (capas de feedback y recetas de ataque, contador de monedas y cofre), salir del gate 16+, ads del Creator Hub, las 8 señales del algoritmo "Recommended for You", thumbnail/título y game passes. Sirve también para el "juice" de cualquier juego o app gamificada. Para la carpeta del juego, copiar [`ROBLOX-CLAUDE.md`](ROBLOX-CLAUDE.md) como `CLAUDE.md`. Para micro-interacciones de web/app que no son juego: `web-app-animations`.

## 13. Forma de trabajar con código y sesiones largas

- **Consejos de configuración de Claude Code** (no es una skill): [`my-claude-setup/CONSEJOS.md`](my-claude-setup/CONSEJOS.md) — reglas del `CLAUDE.md`, memoria, gasto, agentes y qué revisar antes de instalar.
- **`savvy-flow`** — orquesta un trabajo grande: planea, reparte las tareas entre agentes por nivel (fable, heavy, careful, medium, light) y revisa lo que entregan. Con `savvy-progress` muestra el progreso de cada agente. En Codex: `$savvy-flow`.
- **`brainstorming`** — antes de construir algo nuevo: preguntas, enfoques y un diseño aprobado antes de escribir código.
- **`systematic-debugging`** — encontrar la causa raíz de un bug antes de proponer un arreglo.
- **`ponytail`** — modo «dev perezoso»: el cambio más chico que resuelve todo, sin código de más.
- **`handoff`** — arma un `HANDOFF.md` (objetivo, estado, archivos, intentos fallidos, próximos pasos) para seguir en una sesión nueva sin perder nada.

---

### Cómo mantener esto al día

Cada vez que se analiza una tanda nueva de reels guardados (ver `order.txt` / `links.md` / `DOCUMENTO.md` en este repo) y sale contenido que no encaja en ninguna skill existente de este índice, agregar la fila acá y, si amerita, destilar una skill nueva siguiendo el formato de `skills/reel-script-writer/SKILL.md`.
