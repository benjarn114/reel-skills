---
name: nueva-marca
description: Releva una marca de ecommerce nueva para hacer anuncios de Meta. Saca de la web productos, variantes, kits, precios, oferta, envío, garantía, FAQ completas, textos, todas las fotos de producto en máxima resolución, logo, paleta con hex, tipografías, redes, claims con riesgo de Meta, público, objeciones y ángulos, y arma la carpeta de la marca (CLAUDE.md, HANDOFF.md, ficha MARCA_<MARCA>.md). Usar cuando el usuario diga "marca nueva", "sacá toda la info de la marca", "relevá esta tienda", "armá la ficha de la marca" o pase la URL de una tienda nueva.
---

# Nueva marca: relevar una tienda para hacer anuncios

Objetivo: que cualquier sesión futura pueda hacer anuncios de la marca sin volver a abrir la web y sin inventar nada. Todo lo que sale de acá tiene fuente (una página de la web) o queda como pregunta para el dueño.

## Reglas
- **No inventar.** Precio, plazo, spec, claim o dato que no esté en la web va a "Preguntas para el dueño". Si la web se contradice, anotar todas las versiones con su página.
- **Competencia:** solo se anotan nombres y búsquedas. Nunca bajar, guardar ni republicar videos, textos o imágenes de competidores.
- **0 créditos:** este proceso no usa Higgsfield, ElevenLabs ni ningún generador pago.
- **No pisar** archivos que ya existan (`CLAUDE.md`, `HANDOFF.md`): completarlos.
- **Navegador compartido:** trabajar en una pestaña nueva propia y cerrarla al terminar. No tocar pestañas de otros.
- Disco: bajar imágenes; videos de la web solo si hacen falta (anotar las URLs).

## Paso 0: preparar
1. Leer el `CLAUDE.md` de la carpeta madre y el de la marca si existe (reglas de claims, créditos, idioma).
2. Crear la carpeta `<Marca>/` con las mismas subcarpetas que las otras marcas: `02_Fotos_producto`, `04_Estaticas_html`, `05_Anuncios_finales`, `06_Documentos`, `07_Edicion`, `08_Series`, `09_Assets_marca`, `10_Referencias`.

## Paso 1: acceso a la web
1. Probar `curl -sL -A "Mozilla/5.0 ..." <url>`. Si devuelve 403 o "Verifying your connection...", la tienda bloquea bots: usar **Claude in Chrome**.
2. Chrome: cargar todas las herramientas en **un solo** ToolSearch: `select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__tabs_create_mcp,mcp__claude-in-chrome__tabs_close_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__javascript_tool,mcp__claude-in-chrome__get_page_text,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__read_page`. `tabs_context_mcp`, después `tabs_create_mcp` y trabajar solo en esa pestaña.
3. Desde la pestaña, `fetch()` en `javascript_tool` trae los `.json` aunque curl esté bloqueado (mismo origen, mismas cookies).
4. Límites del `javascript_tool`: los strings largos se cortan cerca de 1.000 caracteres y los arrays cerca de 100 ítems, y un texto con URLs con query puede salir `[BLOCKED]`. Para textos largos: guardarlos en `window._x`, devolver `split('\n')` por tramos (`.slice(0,100)`, `.slice(100)`, ...) y sacar las URLs con `replace(/https?:\S+/g,'')`. Para leer una página entera, `get_page_text` anda mejor.

## Paso 2: productos y variantes
- **Shopify** (`window.Shopify` existe): `/products.json?limit=250` (catálogo), `/products/<handle>.js` (variantes con precio en centavos, `compare_at_price`, `available`, imágenes), `/collections.json`, `/pages.json` (todas las páginas con su HTML: FAQ, envíos, devoluciones, tecnología...). Otras plataformas (Tiendanube, WooCommerce): `get_page_text` de cada página y el JSON-LD (`script[type="application/ld+json"]`).
- Juntar todos los links internos de la home (`a[href]`): hay productos que no están en las colecciones y links "de kit" que redirigen a otra ficha. Abrir **la home, cada ficha de producto y cada página** del menú y del footer.
- Por producto anotar: qué es y cómo funciona, specs, qué trae cada kit o variante, precio y precio tachado **en la ficha y en la home** (suelen no coincidir: manda lo que cobra el checkout), cuotas, descuentos por transferencia, stock (`available`), talles, colores.
- **FAQ completas:** abrir los acordeones (`details`, `[aria-expanded]`, clases `faq/accordion/collapsible`). Si `get_page_text` no muestra las respuestas, leer el `textContent` de esos elementos (incluye lo oculto). Lo mismo con las pestañas de ficha ("Detalles", "Especificaciones", "Envíos").
- Oferta y políticas: envío (costo, transportista, plazos por zona), garantía, cambio y devolución, medios de pago, atención (WhatsApp, email, horario), programa de embajadores o afiliados.
- Mecánicas de conversión de la tienda (anotar cuáles tiene y cuáles no): código de descuento de primera compra (ej. 15%) copiable desde el banner y aplicable en el carrito; bundle; upsell que resuelve el siguiente problema del cliente; slider de reseñas; urgencia tipo ticker de stock bajo (ver riesgo en Paso 6); videos UGC del producto; cart drawer con upsell u oferta — post #181, Ronan McDonnell (contenido patrocinado por Sternify).
- **Guardar los textos** casi textuales en `<Marca>/06_Documentos/textos_web/TEXTOS_WEB_<fecha>.md`, una sección por página.

## Paso 3: imágenes
1. Juntar todas las URLs de imagen: imágenes del JSON de cada producto + `img/src/srcset/data-src` + `url(...)` del CSS + regex de `cdn.shopify.com` sobre el HTML de cada página (con `fetch(url).then(r=>r.text())` y `DOMParser`). Incluir imágenes de secciones (kits, antes/después, "qué incluye", banners).
2. **Máxima resolución:** sacar el query (`?v=...`) y los sufijos de tamaño (`_800x`, `_1024x1024`, `_small`, `_grande`...). En Shopify `https://<tienda>/cdn/shop/files/<archivo>` es lo mismo que `https://cdn.shopify.com/s/files/<...>/files/<archivo>` (la ruta base sale del JSON de producto); el CDN de Shopify casi nunca bloquea curl.
3. Bajar con curl en paralelo a `<Marca>/02_Fotos_producto/Imagenes_de_la_web/<PRODUCTO>/`. Verificar tamaño con `sips -g pixelWidth -g pixelHeight` o `ffprobe`.
4. **Nombres descriptivos:** armar hojas de contacto para verlas (ffmpeg: miniaturas 240×240 con `scale=...:force_original_aspect_ratio=decrease,pad=...`, después `hstack`/`vstack` en filas de 8, corriendo el script con `bash -c` porque zsh no separa `$args`). Renombrar con orden y contenido: `PRO_01_galeria_pack_abdomen.png`, `SCULPT_12_incluye_control.png`. No confiar en el nombre original del archivo: muchas veces no coincide con lo que muestra.
5. Logo (header) y favicon (`link[rel*=icon]`) a `<Marca>/09_Assets_marca/`. Si no hay favicon propio, anotarlo.
6. Marcar las imágenes que parecen IA (archivos "ChatGPT_Image…", renders perfectos, nombres en inglés descriptivos): la regla es producto en pantalla = producto real, así que hay que pedir fotos reales.

## Paso 4: colores y tipografías
- Variables CSS: recorrer `document.styleSheets` y juntar las `--*` con color, font, brand, primary. Muchas tiendas tienen un bloque propio tipo "Brand Book Colors" dentro del `<style>` de una sección: buscarlo en el `textContent` de las secciones.
- Colores reales en uso: contar `backgroundColor`, `color` y `borderColor` computados de todos los elementos y pasarlos a hex; anotar degradés (`backgroundImage`).
- Botones (CTA): fondo, texto, fuente, peso, `borderRadius`.
- Tipografías: `fontFamily` computado de `h1/h2/h3`, cuerpo y botones; peso, mayúsculas, interletrado; links a Google Fonts (`family=`).
- Color del logo: muestrear un píxel con ffmpeg (`crop=1:1:x:y,format=rgba` → `xxd -p`).
- Colores de cada variante de producto (de las fotos y de los nombres de variante).

## Paso 5: redes
Links del footer y del header (instagram, tiktok, facebook, youtube, x). Si no hay, anotarlo: "sin redes enlazadas". No buscar cuentas por fuera de la web sin que lo pidan.

## Paso 6: claims y riesgos de Meta
- Listar **cada claim** (números, porcentajes, certificaciones, testimonios, plazos, "antes/después", comparaciones) en una tabla: claim · dónde aparece · **Confirmado por el dueño: sí / no** · riesgo Meta o legal.
- Riesgos a señalar: antes/después de cuerpos (prohibido), atributos personales ("¿tenés panza?"), salud y médicos (incontinencia, post-parto, dolor, curación), pérdida de peso o grasa, certificaciones regulatorias (FDA, ANMAT, CE: pedir el papel), números sin fuente (reseñas, "+2.400 clientes"), urgencia falsa ("stock limitado").
- Si el dueño ya confirmó, poner "sí (fecha, quién)" pero mantener la columna de riesgo.

## Paso 7: público, dolores, objeciones, ángulos, competencia
Sacar de la propia web (FAQ, testimonios, "sobre nosotros", comparativas): público probable, dolores, objeciones (cada pregunta frecuente es una objeción), 8–12 ángulos obvios para anuncios, competidores probables (marcados "a verificar") y términos de búsqueda para la Meta Ad Library del país.

Para los términos de búsqueda: además del nombre del producto y de los competidores, pedirle a Claude 50–100 keywords de dolores y deseos del público de la marca (ej. "dolor de rodilla", "skincare") y anotarlas para recorrerlas una por una en la Ad Library — post #168, Nathan Peterson.

## Paso 8: salidas
1. `<Marca>/06_Documentos/MARCA_<MARCA>.md` (ficha completa): resumen en 5 líneas · productos y variantes (tabla de kits con precio ficha vs home) · oferta, pagos, envío, garantía, devolución · FAQ (o link a los textos) · identidad visual (paleta con hex y uso, logo, tipografías, estilo de fotos, colores de producto) · imágenes bajadas (cuántas, carpetas, videos no bajados con URL) · claims uno por uno · público, dolores, objeciones, ángulos, competencia, búsquedas · **preguntas para el dueño** numeradas.
2. `<Marca>/CLAUDE.md` (reglas cortas): qué es la marca, reglas fijas (créditos, Meta solo lectura, claims, competencia), datos clave de la web con aviso de contradicciones, paleta y tipos en una línea, redes, dónde está la ficha. Si ya existe, completarlo.
3. `<Marca>/HANDOFF.md`: una línea con fecha de lo hecho y lo pendiente.
4. Una línea en la tabla de marcas del `CLAUDE.md` de la carpeta madre y una línea en su `HANDOFF.md`.
5. Cerrar la pestaña de Chrome propia.

## Checklist final
- [ ] Home, todas las fichas de producto y todas las páginas (menú, footer, `/pages.json`) abiertas
- [ ] Precios de ficha y de home comparados; stock (`available`) revisado
- [ ] Acordeones y pestañas abiertos; FAQ completas copiadas
- [ ] Textos guardados en `06_Documentos/textos_web/`
- [ ] Todas las imágenes de producto bajadas en resolución original, con nombres descriptivos y conteo
- [ ] Logo y favicon en `09_Assets_marca/` (o anotado que no hay)
- [ ] Paleta con hex y uso, colores de variantes, tipografías con pesos
- [ ] Redes anotadas (o "no hay")
- [ ] Tabla de claims con "confirmado por el dueño" y riesgo Meta
- [ ] Público, dolores, objeciones, ángulos, competidores y búsquedas de Ad Library
- [ ] Preguntas para el dueño (contradicciones y datos faltantes)
- [ ] Si la marca corre Meta Ads y hay acceso (solo lectura): en Events Manager → Data Sources, que el evento Purchase no esté duplicado (integración nativa de Shopify + app de terceros) o el ROAS reportado sale al doble. Sin acceso, va a preguntas para el dueño — post #173, Nathan Perdriau
- [ ] `MARCA_<MARCA>.md`, `CLAUDE.md`, `HANDOFF.md`, carpetas, línea en la tabla madre y en su HANDOFF
- [ ] Pestaña de Chrome cerrada; 0 créditos usados
