# Reel Skills

Siete [Claude Code skills](https://docs.claude.com/en/docs/claude-code/skills) destiladas del análisis de 374 reels de Instagram guardados sobre IA/Claude, vibecoding, marketing y edición de video corto. En vez de guardar cada reel como una nota suelta, se comparó el contenido repetido entre creadores, se descartó lo redundante, y se consolidó lo validado en skills reusables.

Ver también [`INDICE-SKILLS.md`](INDICE-SKILLS.md): mapa de qué skill llamar para cada tema/subtema (guion, ads, copywriting, motion de video, animación de web/apps, diseño UI, seguridad, research), incluyendo las skills de este repo y las del resto del setup (`my-claude-setup/`).

## Skills

- **[`reel-script-writer`](skills/reel-script-writer/SKILL.md)** — hooks, estructuras de guion, sound design, formatos de ad, frameworks de funnel de contenido y catálogos de formatos de anuncio para reels/shorts/TikToks.
- **[`vibecoding-launch-checklist`](skills/vibecoding-launch-checklist/SKILL.md)** — checklist de seguridad, pagos, CI/CD, legal y pulido de UX antes de lanzar una app hecha mayormente con un agente de IA ("vibecoded").
- **[`web-app-animations`](skills/web-app-animations/SKILL.md)** — timing/easing exacto, código listo para pegar, micro-interacciones por tipo de elemento, loading states y checklist de qué evitar para animar una web o app real (no video). Separada a propósito de seguridad y de diseño general: "pasá mi proyecto por la skill de animaciones" apunta acá.
- **[`nueva-marca`](skills/nueva-marca/SKILL.md)** — relevar una tienda de ecommerce nueva para hacer anuncios de Meta: productos, kits, precios, FAQ, todas las fotos en máxima resolución, paleta con hex, tipografías, redes, claims con riesgo de Meta, público y ángulos; arma la carpeta y la ficha de la marca.
- **[`shopify-cro`](skills/shopify-cro/SKILL.md)** — prioridades de conversión de una página de producto, auditoría de settings de Shopify antes de escalar ads, señales de confianza y pricing.
- **[`app-suscripcion`](skills/app-suscripcion/SKILL.md)** — onboarding, pantalla de planes, prueba gratis, avisos, cobro, ficha de la tienda y lista de salida para una app con suscripción.
- **[`roblox`](skills/roblox/SKILL.md)** — todo lo de Roblox en una sola skill (`/roblox`): trabajar con Rojo y Studio, mapas que no parezcan IA, game feel/"juice", gate 16+, ads del Creator Hub, algoritmo "Recommended for You" y game passes. Va con [`ROBLOX-CLAUDE.md`](ROBLOX-CLAUDE.md), las reglas para copiar como `CLAUDE.md` en la carpeta del juego.

## Cómo instalarlas

Copiá la carpeta de la skill que quieras a `~/.claude/skills/` (o a `.claude/skills/` dentro de un proyecto):

```bash
git clone https://github.com/<tu-usuario>/reel-skills.git
cp -r reel-skills/skills/reel-script-writer ~/.claude/skills/
cp -r reel-skills/skills/vibecoding-launch-checklist ~/.claude/skills/
cp -r reel-skills/skills/web-app-animations ~/.claude/skills/
cp -r reel-skills/skills/nueva-marca ~/.claude/skills/
cp -r reel-skills/skills/shopify-cro ~/.claude/skills/
cp -r reel-skills/skills/roblox ~/.claude/skills/
cp -r reel-skills/skills/app-suscripcion ~/.claude/skills/
```

En Windows (PowerShell), para la skill de Roblox:

```powershell
git clone https://github.com/benjarn114/reel-skills.git
Copy-Item -Recurse -Force reel-skills\skills\roblox "$env:USERPROFILE\.claude\skills\"
Copy-Item reel-skills\ROBLOX-CLAUDE.md "C:\ruta\a\tu\juego\CLAUDE.md"
```

Si la carpeta del juego ya tiene un `CLAUDE.md`, pegá el contenido de `ROBLOX-CLAUDE.md` al final en vez de pisarlo.

Claude Code las detecta automáticamente y las usa cuando el pedido encaja con lo que describe cada skill (escribir un guion de reel, revisar seguridad antes de lanzar algo, etc.).

## El análisis completo

- [`DOCUMENTO.md`](DOCUMENTO.md) — las 322 fichas de análisis, más 52 guardados sin contenido útil en dos líneas (cuenta, caption, transcripción, qué enseña, cómo aplicarlo) que son la fuente de cada ítem de las skills. Cada ítem de las skills cita el número de post de donde salió.
- [`cosas-para-tener-en-cuenta.md`](cosas-para-tener-en-cuenta.md) — todo lo que no se convirtió en skill propia (vocabulario de prompts para imagen/video con IA, teoría de color, herramientas mencionadas pero gateadas detrás de "comentá para que te lo mande por DM"). Las microinteracciones de UI que estaban acá se destilaron en `web-app-animations`.

No se incluye el audio/video descargado de los reels originales (son ~64MB y no hay motivo para redistribuirlos) — solo texto de caption y transcripción, usados para el análisis.

## savvy-flow para Codex

- [`codex/`](codex/README.md) — `savvy-flow` adaptado a Codex (app ChatGPT o CLI): la skill, los 5 agentes por nivel (`savvy-fable` a `savvy-light`) y un panel con el progreso de cada agente, dibujado con la nube de Codex en pixel art. Se llama con `$savvy-flow`.

## Todo mi setup de Claude Code

- [`my-claude-setup/`](my-claude-setup/) — todas las skills instaladas a nivel usuario (menos las que ya vienen por default con Claude Code), la lista de plugins instalados con su marketplace de origen, y el `CLAUDE.md` global. Pensado para reinstalar todo en otra PC — ver [`my-claude-setup/PLUGINS.md`](my-claude-setup/PLUGINS.md) para los pasos. [`CONSEJOS.md`](my-claude-setup/CONSEJOS.md) junta lo que enseñan los reels sobre configurar y usar Claude Code. No incluye API keys, settings.json ni nada de otras carpetas/proyectos personales.

### Prompt para instalar todo de una (pasalo a tus amigos)

Clonar el repo y, dentro de la carpeta clonada, pegarle esto a Claude Code:

```
Tengo este repo de "reel-skills" clonado acá. Quiero que:
1. Copies todo el contenido de my-claude-setup/skills/ a ~/.claude/skills/, y también
   las 7 skills de skills/ (reel-script-writer, vibecoding-launch-checklist,
   web-app-animations, nueva-marca, shopify-cro, roblox y app-suscripcion). Si alguna ya existe con ese nombre en mi ~/.claude/skills/,
   avisame antes de pisarla.
2. Leas my-claude-setup/PLUGINS.md y me preguntes, plugin por plugin, si quiero instalarlo
   (son de terceros, no los instales solo porque están en la lista).
3. Me des un resumen corto de qué skills copiaste quedan listas para usar tal cual, y
   cuáles dependen de una cuenta/API de pago externa (ElevenLabs, Higgsfield, HeyGen,
   Canva, etc.) que yo todavía no tengo configurada, para saber qué me sirve ya y qué no.
4. No toques ni fusiones my-claude-setup/CLAUDE.md con mi CLAUDE.md sin preguntarme antes.
```
