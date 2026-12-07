<!-- claude-reflect: learned rules (saved from the band; edit freely) -->
## Learned rules
- Never spend credits from higgsfield or run costly operations without first asking the user and getting explicit confirmation.
- Delete files directly, no pre-deletion review-folder staging step. Ask for explicit authorization first only when the file is significantly important or the deletion has real blast radius (not something Claude itself just created, touches a meaningful amount of data, or isn't obviously disposable).
<!-- end claude-reflect -->

## Reels guardados — conocimiento acumulado (actualizado 2026-12-07)
197 reels de Instagram guardados por el usuario (8 tandas, última 2026-12-07, más `DfThAOHqPEc` recuperado; el más reciente guardado analizado es `Dgpg1taBhM6`) ya analizados (marketing, dev, diseño, animación, IA). Documento completo: `~/Downloads/reels-analysis/DOCUMENTO.md`. Todo esto también vive en el repo GitHub `benjarn114/reel-skills` (clonado en `~/Downloads/reel-skills-repo`) — repo que hay que mantener al día (commit + push) cada vez que se suma una tanda nueva o se enriquece una skill.

- Para checklist de seguridad/pagos/migraciones/CI-CD/legal/pulido de UX antes de lanzar algo vibecoded: skill `vibecoding-launch-checklist`.
- Para escribir o mejorar guiones/hooks de reels, shorts o ads cortos: skill `reel-script-writer`.
- Para revisar/mejorar animaciones y micro-interacciones de una web o app real (timing, easing, qué se siente premium vs genérico): skill `web-app-animations`.
- Para auditar/mejorar la conversión de una tienda Shopify/ecommerce (PDP, settings antes de escalar ads, confianza, pricing): skill `shopify-cro`.
- Para cualquier cosa de un juego de Roblox (código con Rojo, mapa, efectos/"juice", lanzamiento, ads, algoritmo, game passes) o el game feel de cualquier juego: skill `roblox` (`/roblox`). Reglas para la carpeta del juego: `ROBLOX-CLAUDE.md` del repo, copiado como `CLAUDE.md`.
- Las skills de `reel-skills-repo/skills/` se instalan copiándolas a `~/.claude/skills/`; editar siempre en el repo y volver a copiar (si se edita la instalada, el repo queda desfasado).
- Mapa completo de qué skill llamar por tema/subtema (ads, copywriting, motion de video, diseño UI, research de redes, etc.): `~/Downloads/reel-skills-repo/INDICE-SKILLS.md`.
- Resto de ideas sueltas (glosario IA, estrategia de moats, workflow de Claude para video/marca, catálogo open-source a SaaS pagos): `~/Downloads/reels-analysis/cosas-para-tener-en-cuenta.md`.
- Al escribir código con un agente de IA: no sobregenerar código de más, no asumir intenciones sin preguntar, no borrar código que no se entienda, no "arreglar" bugs sin verificación real de que el fix funciona.
- Para rastrear reels nuevos guardados: `/agent-reach` no puede leer la colección de Guardados de Instagram (solo busca usuarios/perfiles/posts públicos) — hay que navegar directo con el browser logueado a Guardados → Todas las publicaciones. Para transcribir, sí se usa la infraestructura de agent-reach: `~/Downloads/reels-analysis/process_reel.sh <id> <url>` (yt-dlp + Groq Whisper, con la `groq_api_key` de `~/.agent-reach/config.yaml`).
