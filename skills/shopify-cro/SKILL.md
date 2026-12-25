---
name: shopify-cro
description: Checklist y prioridades de CRO (optimización de conversión) para tiendas Shopify y ecommerce en general - página de producto (PDP), carrito, checkout, settings de Shopify, emails de notificación, señales de confianza y pricing. Use when el usuario pide auditar o mejorar la conversión de una tienda Shopify/ecommerce, revisar una PDP, el carrito o el checkout, chequear la configuración de Shopify antes de escalar ads, mejorar los emails de notificación o la confianza de la tienda, o pensar el pricing/AOV. No cubre escribir anuncios (eso es `ad-creative`) ni crear la marca desde cero (eso es `nueva-marca`).
---

# Shopify CRO

Lo acumulado de varios reels guardados sobre qué mueve de verdad la conversión de una tienda online. La idea central: la mayoría de los problemas de conversión no son de tráfico sino de configuración y de confianza, así que arreglá la tienda antes de meterle más plata a los ads — post #173, Nathan Perdriau.

## 1. Prioridades de una PDP (tier list)
- **S (innegociable):** página que carga en menos de 2 s, y prueba social congruente con lo que promete el ad (que el que viene del anuncio encuentre confirmado lo que le prometieron) — post #171, Nathan Perdriau.
- **A (básicos de alto impacto):** imágenes del carrusel pensadas para mostrar propuesta de valor, uso y resultados; sección de FAQ (obligatoria); reviews con fotos, ordenadas automáticamente con las de imagen arriba — post #171, Nathan Perdriau.
- **B (suman, no son la base):** video demo (según el producto), copy de beneficios en vez de features, bundles en la PDP (suben el AOV siempre que el CAC no se infle) — post #171, Nathan Perdriau.
- **C (con cuidado):** urgencia/escasez; funciona por psicología, pero puede abaratar la marca — post #171, Nathan Perdriau. En contra: una tienda monoproducto de 40k/mes usa un ticker de stock bajo justamente para que compren en la primera sesión — post #181, Ronan McDonnell (es un ad de una app, tomar con pinzas). Testear según cuánto pese el branding en esa marca.
- **D (sobrevalorado según él):** sticky add to cart — post #171, Nathan Perdriau. Contradicción: Flix Ecom reporta que pasó de 4% a 7% de conversión al agregarlo — post #172, Flix Ecom. Es un dato anecdótico contra una opinión: testearlo en cada tienda en vez de asumir cualquiera de las dos.
- **E (lo mínimo esperable):** garantía/reversión de riesgo; hace falta, pero todos la tienen, así que no diferencia — post #171, Nathan Perdriau.
- Ranking de tácticas de CRO de toda la tienda: rediseñar el homepage completo es tier D (casi nadie llega ahí desde tráfico pago); pop-ups de "gastá X y ganá Y" tier C; acelerar la velocidad mobile tier B; reviews justo al lado del botón de "agregar al carrito" tier A (la confianza tiene que estar donde se toma la decisión); resumen de envío/devoluciones/talle en una sola línea arriba del fold de la PDP tier A (los clientes no leen, y baja los tickets de soporte); mejorar la conversión de segunda compra (retención) tier S — post #121, Jessie Hackett.
- Imágenes: mostrá el «después» (la mañana en la que el problema ya no está), no solo el producto sobre fondo blanco con características. Que sea una escena creíble, no una promesa de resultado — post #212, Luca Valori.

## 2. Playbook de PDP (orden de trabajo)
1. Carga en menos de 2 s.
2. Alinear el mensaje ad → PDP.
3. Prueba social arriba del fold.
4. Mostrar el producto en acción (imágenes > palabras).
5. Sacar cada objeción con FAQ + reviews.

"La mayoría optimiza para clicks; las mejores marcas optimizan para que les crean" — post #171, Nathan Perdriau.

- Menos fricción en el descuento = más conversión: que el cliente pueda copiar el código de primera compra (ej. 15% off) desde el banner y aplicarlo directo en el carrito; combinado con un bundle arma una oferta fuerte. Sumar un upsell que resuelva el próximo problema del cliente después del primer producto, slider de reseñas y videos UGC del producto — post #181, Ronan McDonnell (ad de Sternify, una app de secciones de PDP y cart drawer).
- Testear variantes de la PDP de forma sistemática contra tráfico real (con apps de A/B testing conocidas o la integración real de Shopify) en vez de decidir a ojo. El reel que lo propone es un ad de una plataforma sin nombre con números no verificables ("+3,2%"): rescatar solo la idea, no la herramienta — post #144, John.
- Escalera para revisar una landing — post #205, Nunes: (1) un CTA claro sin scrollear; (2) Core Web Vitals aprobados en PageSpeed Insights; (3) formularios con errores al lado del campo y autocompletado; (4) titular distinto según de dónde viene la visita; (5) mapas de calor y tests A/B. Los pasos 1 a 3 van siempre; el 5, recién con visitas suficientes para que el test diga algo.
- Páginas para mirar — post #310, Naail: Dr. Squatch (producto barato: suscripción y beneficios arriba, bloques de imagen con texto abajo), Caraway (producto caro: packs y agregados arriba, videos de clientes abajo) y Jones Road Beauty (cuotas y prueba social debajo del botón).

## 3. Auditoría de settings de Shopify (antes de escalar ads)
Siete checks con su ruta en el panel:
- **Tema → Carrito:** desactivar los botones de checkout dinámico. Se saltean la página de carrito y rompen upsells, order bumps y tracking limpio — post #173, Nathan Perdriau.
- **Configuración → Checkout:** sacar los campos no esenciales (nombre de empresa, línea de departamento si no hace falta). Cada campo extra baja la conversión — post #173, Nathan Perdriau.
- **Configuración → Checkout → Procesamiento automático:** no auto-archivar ni auto-cumplir órdenes salvo que tengas el flujo armado alrededor; si no, genera caos en devoluciones, reembolsos y soporte — post #173, Nathan Perdriau.
- **Tienda online → Temas:** revisar el puntaje de velocidad del tema. ~15 apps que inyectan JS cada una llevan la página a más de 4 s y perdés compradores mobile antes de que vean el producto — post #173, Nathan Perdriau.
- **Configuración → Envíos:** definir el umbral de envío gratis mirando la curva de distribución del AOV, no a ojo. Muy alto → abandonan el carrito; muy bajo → te comés el margen — post #173, Nathan Perdriau.
- **Cuentas de cliente:** opcionales o solo en el estado del pedido, nunca obligatorias antes del checkout (forzarlas mata a los compradores nuevos). Según él, es la más fácil de arreglar y la que más rinde — post #173, Nathan Perdriau.
- **Meta Events Manager → Data Sources:** chequear que no haya eventos Purchase duplicados. Si la integración nativa de Shopify y una app de terceros disparan los dos, el ROAS reportado es el doble del real y estás escalando con datos malos — post #173, Nathan Perdriau.

## 4. Confianza
- Emails de notificación con marca: Configuración → Notificaciones/Emails, copiar el código HTML de cada plantilla, pegárselo a Claude y pedirle que lo rediseñe con la marca. Los emails por defecto restan confianza — post #172, Flix Ecom.
- Quitar "Powered by Shopify" del footer — post #172, Flix Ecom.
- Consolidar varias apps en una multifunción (ej. Moon Bundles, gratis) para pagar una sola y cargar menos scripts — post #172, Flix Ecom. Se suma al check de velocidad de la sección 3.
- Prueba social en el checkout, gratis: en el código del theme (no desde el panel normal) buscar la palabra "alternative" — ahí está el texto "or" grisado entre métodos de pago — y reemplazarlo por un mensaje de prueba social (ej. "Calificado 4.8/5 por +10.000 clientes"), que ve todo el que llega a pagar. Probarlo primero en un theme de preview y usar un rating y una cifra reales, no inventados — post #120, Nathan Peterson.

## 5. Pricing
- Pricing fragmentado: en vez de un markup plano de una sola vez (ej. 3x el costo → $30 limpio con envío gratis), repartir el precio en varios puntos de contacto que se sienten más baratos de a uno: precio base más bajo con un regalo de gancho, un addon tipo "protección de envío" en el carrito, y el envío real cobrado en el checkout justificado con beneficios concretos (tracking, cobertura). En su ejemplo, $27.99 + $3.99 + $4.99 ≈ $37 en vez de $30, sin que el precio inicial se sienta alto — post #125, Dennis DeMarino.
- Bundles y umbral de envío gratis son palancas de AOV, pero con techo: bundles mientras el CAC no se infle — post #171, Nathan Perdriau; umbral según la distribución del AOV — post #173, Nathan Perdriau.
- Repaso de psicología — posts #277 y #282, Luca Valori: ancla, packs, opción por defecto, sacar el riesgo y oferta después de la compra; dividir el precio, reseñas de gente parecida, razón para darse el gusto, mostrar cuánto falta (envío gratis) y fechas de arranque (lunes, día 1). Escasez y plazos, solo si son reales. Son opiniones del autor, sin fuentes.

## Cómo usarlo
Al tomar una tienda (propia o de un cliente): primero correr la auditoría de settings (sección 3) y los checks de confianza (sección 4), que son rápidos y no dependen de testear; después auditar la PDP de arriba hacia abajo en el tier list (sección 1) siguiendo el playbook (sección 2), empezando por velocidad y prueba social alineada al ad. Lo marcado como contradicción (sticky add to cart, urgencia) se resuelve con un A/B test en esa tienda, no con opinión. Para los creativos de los ads que mandan tráfico, usar `ad-creative`; para relevar o armar una marca nueva desde cero, `nueva-marca`.

Fuente: análisis de reels guardados en `~/Downloads/reels-analysis/DOCUMENTO.md` (posts #120, #121, #125, #144, #171, #172, #173, #181, #205, #212, #277, #282, #310, en orden).
