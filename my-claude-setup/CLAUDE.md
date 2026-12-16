<!-- claude-reflect: learned rules (saved from the band; edit freely) -->
## Learned rules
- Hablame siempre en español rioplatense, también en resúmenes, preguntas y botones.
- Never spend credits from higgsfield or run costly operations without first asking the user and getting explicit confirmation.
- ElevenLabs: cada vez que vayas a generar, calculá cuántos créditos va a usar. Si son menos de 10.000, hacelo sin preguntar. Si son 10.000 o más, preguntame antes diciéndome cuántos créditos son, y seguí solo con mi OK.
- Delete files directly, no pre-deletion review-folder staging step. Ask for explicit authorization first only when the file is significantly important or the deletion has real blast radius (not something Claude itself just created, touches a meaningful amount of data, or isn't obviously disposable).
- During unattended overnight sessions, check the 5-hour usage limit every 20 minutes; if at 90% or more, pause and resume when it resets to 0%.
<!-- end claude-reflect -->

## Reels guardados — conocimiento acumulado (actualizado 2026-12-07)
197 reels de Instagram guardados por el usuario (8 tandas, última 2026-12-07, más `DfThAOHqPEc` recuperado; el más reciente guardado analizado es `Dgpg1taBhM6`) ya analizados (marketing, dev, diseño, animación, IA). Documento completo: `~/Downloads/reels-analysis/DOCUMENTO.md`. Todo esto también vive en el repo GitHub `benjarn114/reel-skills` (clonado en `~/Downloads/reel-skills-repo`) — repo que hay que mantener al día (commit + push) cada vez que se suma una tanda nueva o se enriquece una skill.

- Juego de Roblox nuevo: copiar `ROBLOX-CLAUDE.md` del repo como `CLAUDE.md` en la carpeta del juego.
- Las skills de `reel-skills-repo/skills/` se instalan copiándolas a `~/.claude/skills/`; editar siempre en el repo y volver a copiar (si se edita la instalada, el repo queda desfasado).
- Mapa completo de qué skill llamar por tema/subtema (ads, copywriting, motion de video, diseño UI, research de redes, etc.): `~/Downloads/reel-skills-repo/INDICE-SKILLS.md`.
- Resto de ideas sueltas (glosario IA, estrategia de moats, workflow de Claude para video/marca, catálogo open-source a SaaS pagos): `~/Downloads/reels-analysis/cosas-para-tener-en-cuenta.md`.
- Al escribir código con un agente de IA: no sobregenerar código de más, no asumir intenciones sin preguntar, no borrar código que no se entienda, no "arreglar" bugs sin verificación real de que el fix funciona.
- Para rastrear reels nuevos guardados: `/agent-reach` no puede leer la colección de Guardados de Instagram (solo busca usuarios/perfiles/posts públicos) — hay que navegar directo con el browser logueado a Guardados → Todas las publicaciones. Para transcribir, sí se usa la infraestructura de agent-reach: `~/Downloads/reels-analysis/process_reel.sh <id> <url>` (yt-dlp + Groq Whisper, con la `groq_api_key` de `~/.agent-reach/config.yaml`).
