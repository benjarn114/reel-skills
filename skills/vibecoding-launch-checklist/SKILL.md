---
name: vibecoding-launch-checklist
description: Checklist de seguridad, pagos, migraciones, CI/CD, legal y pulido de UX antes de lanzar o revisar una app construida mayormente con un agente de IA ("vibecoded"). Use when el usuario pide revisar si una app está lista para producción, pide un "security review" o "pre-launch checklist" de algo hecho con IA, va a lanzar/publicar un sitio o app, o pide "pulir"/arreglar detalles de algo armado rápido con un agente de código.
---

# Vibecoding launch checklist

Checklist acumulado de varios reels guardados sobre errores típicos de apps hechas rápido con agentes de IA. Repasar cada sección aplicable antes de dar el visto bueno a un lanzamiento.

## 1. Secretos y auth
- Ningún secreto/API key hardcodeado en el repo; todo en variables de entorno, nunca committeado. Ninguna key queda en código que corre en el browser (cualquiera puede verla con F12) — ni siquiera en el `.env` si ese archivo termina siendo servido por el sitio en producción.
- Auth real server-side, no solo validación en el cliente (los checks de permisos en frontend son decorativos, no seguridad).
- Contraseñas siempre hasheadas, nunca legibles en la base. Es uno de los 3 agujeros típicos de las apps vibecodeadas junto con API keys expuestas y base de datos sin control de acceso (una sola key robada le costó USD 82.314 en 2 días a una startup de 3 personas) — post #175, Marcos Dionel; post #187, Ashutosh.
- Mass assignment: un usuario no debe poder setear su propio rol, plan, créditos o precio mandándolos en un request (ej. editar el perfil con `rol=admin`, o mandar `role: admin` en el request de registro al crear la cuenta) — el backend acepta solo los campos que ese usuario puede cambiar — post #177, Aron Atli Gunnarsson.
- IDOR: que cambiar un ID en la URL o en un request (ej. el número de una factura/orden) nunca devuelva el recurso de otro usuario — validar siempre que el recurso pedido pertenece al usuario autenticado.
- 2FA o verificación de email en flujos sensibles; política de contraseñas mínima razonable.
- Rate limiting en login (límite de intentos), reset de password y cualquier endpoint que llame a un modelo de IA o a una API paga (evita abuso y facturas inesperadas); todos ellos además detrás de auth — post #175, Marcos Dionel; post #177, Aron Atli Gunnarsson.
- Los links de reseteo de contraseña deben expirar. Los códigos de login/OTP también: límite de intentos + expiración (un código de 6 dígitos sin límite se saca por fuerza bruta).
- Sessions vs JWT: si se usa JWT, que sea de vida corta (~5 min) + refresh token guardado en base de datos — así sí es revocable (un JWT normal no se puede invalidar hasta que expira; ejemplo típico: usuario baneado que sigue operando con un JWT viejo). Con sessions, lo mismo: que venzan, nunca eternas — post #175, Marcos Dionel.
- Panel de admin: que esté protegido con autenticación real, no solo "escondido" en una ruta no linkeada (seguridad por oscuridad no es seguridad), y con control de rol: no alcanza con estar "logueado" — post #175, Marcos Dionel.
- Tope de gasto (spend cap) + alertas en cualquier servicio de IA/cloud con costo variable. Si el agente de IA va a correr tests de integración, apuntarlo a un emulador local (tipo LocalStack para AWS: S3, DynamoDB, Lambda, SQS y 100+ servicios corriendo en `localhost`) en vez de a la cuenta real — evita que una corrida repetida de tests genere una factura real. Una alerta de presupuesto avisa pero no frena: hace falta un corte de verdad. Revisar también funciones que se llaman a sí mismas y qué cobra el hosting si atacan un sitio estático — post #244, Omer.
- Más trabas de cuenta — post #293, spillin.ai: bloquear contraseñas ya filtradas; responder lo mismo exista o no el mail; pedir la clave actual para cambiar mail o clave; avisar al mail viejo cuando cambia; cerrar todas las sesiones al cambiar la clave; las mismas trabas en todas las rutas de entrada. Prueba final: dos cuentas de prueba, e intentar entrar a una desde la otra.

## 2. Inputs e infraestructura
- Sanitización de inputs contra XSS, SQL injection, CSRF.
- CORS configurado explícitamente (no "allow all" en producción).
- HTTPS forzado, headers de seguridad estándar, cookies con flags seguros (`httpOnly`, `secure`, `sameSite`).
- Uploads con tipo y tamaño de archivo restringidos (validar el tipo real del archivo, no solo la extensión, y no servirlos desde el mismo dominio como ejecutables); mensajes de error sin stack traces ni info interna; dependencias actualizadas; base de datos no accesible desde internet (solo desde el backend) — post #175, Marcos Dionel.
- Si la app tiene un chat/agente de IA: asumir prompt injection ("ignorá tus instrucciones") — que el modelo no tenga acceso a datos o acciones que el usuario mismo no podría hacer.
- Antes de que llegue gente — post #296, Erik Cupsa: lo pesado (mails, IA, PDF) en tareas en segundo plano, caché para lo que se repite y una prueba de carga sobre un entorno propio.

## 2b. Si el backend es Supabase
- Row Level Security (RLS) activado en todas las tablas — si está apagado, cualquiera con la `anon key` puede leer cualquier tabla entera.
- Policies explícitas por tabla para que cada usuario solo acceda a sus propios datos.
- La `anon key` puede estar en el frontend sin problema (es pública por diseño) siempre que RLS y las policies estén bien puestas; la `service key` (la de admin, que ignora RLS) NUNCA debe estar en el frontend, en el repo ni en ningún lugar público — filtrarla anula toda la seguridad de RLS/policies de un saque.

## 3. Pagos
- Idempotencia en checkout: una "idempotency key" única por intento de compra, validada en el backend propio y pasada también al proveedor de pagos (ej. Stripe), para que un doble-click o reintento no cobre dos veces.
- Si se detecta un cobro duplicado, reembolso automático.
- Precios, descuentos y totales se calculan siempre en el servidor a partir del ID de producto, nunca se toman del cliente (si no, alguien cambia el precio del checkout de $49 a $1). Rechazar cantidades negativas o cero (pedir -1 unidades no puede generar un reembolso). Verificar siempre la firma de los webhooks de pago (ej. Stripe/Mercado Pago) antes de marcar una orden como pagada — si no, cualquiera manda un "pago exitoso" falso — post #175, Marcos Dionel; post #177, Aron Atli Gunnarsson.
- Webhooks de pago: verificar la firma del proveedor (ej. Stripe/Mercado Pago) antes de marcar una orden como pagada — si no, cualquiera manda un "pago exitoso" falso.
- Cupones/canjes de un solo uso protegidos contra race conditions (100 clicks simultáneos no pueden canjearlo 100 veces): constraint único o transacción con lock en la base.
- La suscripción se verifica server-side en cada feature paga, no solo en la app (si no, alguien cancela y sigue usándola) — post #177, Aron Atli Gunnarsson.
- En el webhook, además de la firma, comparar el monto pagado con el precio del plan antes de desbloquear: si el precio salió del navegador, el pago de $1 es real y la firma da bien — post #218, Adil Imran.

## 4. Base de datos
- Nunca dejar que el agente de IA corra migraciones directo en producción sin red de seguridad.
- Migraciones versionadas y testeadas primero en staging.
- Backups con restore probado (un backup que nunca se restauró no cuenta).
- Rollback / down migrations definidos para cada cambio de esquema.

## 5. CI/CD
- Tests, lint y build automáticos en cada push (CI).
- Despliegue vía artefacto empaquetado, no copiar archivos a mano.
- Paso por staging antes de producción; idealmente rollout gradual (canary) y rollback automático si falla.

## 6. Legal / compliance (pedirle esto a la IA antes de publicar)
Checklist de 20 puntos para que la IA lo verifique antes de lanzar (no es asesoría legal — qué aplica depende de dónde estén vos y tus usuarios): política de privacidad, términos de servicio, política de reembolso, política de cookies, banner de consentimiento de cookies, revisar los consentimientos de los formularios, no recolectar datos innecesarios, auditar SDKs de terceros, eliminar dark patterns, eliminar costos ocultos, eliminar reviews falsas, eliminar afirmaciones no respaldadas, texto alternativo de accesibilidad, ratio de contraste de color, navegación por teclado, datos de contacto del negocio visibles, consentimiento de edad si se recolectan datos de menores, link de "darse de baja" en emails, licencias de fuentes/imágenes en orden, opción de solicitud de borrado de datos.

## 7. Señales de "AI slop" a corregir (pulido de UX)
- Copy genérico que "suena a IA" sin voz propia, buzzwords vacíos, el patrón "no es X, es Y", em dash por todos lados.
- Paleta de colores morado/azul por defecto, gradientes en títulos, glassmorphism puesto en todo, orbes de fondo brillantes, bento grids vacíos, sparkle icons repetidos, badges arriba de cada título, cursor con estela.
- Favicon ausente o el placeholder por defecto — pedirle a la IA uno personalizado.
- Estados de carga mal manejados (nada, o un spinner genérico) — usar skeleton loaders.
- Tres feature cards en fila, pricing de tres niveles genérico, testimonios falsos, UI de chat sin personalizar, demos del producto ausentes (afirmaciones sin prueba real).
- Sitio que "parece terminado" en el homepage pero sale sin página 404 propia, sin meta title/description por página, o con formularios que fallan en silencio (sin mensaje de éxito/error y sin que el lead/mail llegue de verdad) — probar cada formulario de punta a punta.
- Formularios que piden de más o no son accesibles por teclado; embeds de terceros rotos; información de negocio con datos placeholder.
- Checklist de 20 mejoras de producto: accesibilidad, estados de formularios (error/loading/success), navegación clara, performance percibida, detalles de UI que faltan en todo MVP recién salido de un agente.
- Más señales puntuales: gradiente morado/brillos radiales/badges de más sobre cada título, más de 2 CTAs principales en una misma pantalla, espaciado que no sigue una grilla de 4 puntos, más de un color de acento, radio de esquina inconsistente entre componentes — post #147, Julian Xu.
- Landing anti-slop, lo que falta además de lo anterior: limitar los estilos tipográficos; unir links duplicados del nav; sacar contenedores redundantes, íconos decorativos y badges engañosos; integrar los assets con el fondo en vez de imágenes genéricas; nombrar al autor arriba; ocultar metadata interna; reemplazar relleno por especificidades y métricas de vanidad por evidencia; agrupar contenido relacionado y revelar detalles bajo demanda; un nombre distintivo. Para aplicarlo en código: `taste-skill:redesign-skill` o `impeccable` — post #180, Julian Xu.
- Tipografía: una sola familia (sacar la serif itálica decorativa y la palabra en cursiva random del header); mono solo donde haga falta; Inter por defecto → otra sans (ej. Manrope); tamaños de fuente en una escala fija (un ejemplo tenía 82 tamaños distintos y 81 gaps distintos); `tabular-nums` en números; titular específico y con los cortes de línea cuidados — post #188, Charles Liu; post #190, Mihail.
- Íconos: emojis o íconos genéricos → un solo set consistente. Ningún botón sin destino. Reseñas falsas → placeholders para reseñas reales — post #188, Charles Liu; post #190, Mihail.
- Más del checklist de 20 de Charles Liu: armar un design system, mostrar el producto real y agrandar la feature principal, agrupar con espaciado, CTA enfatizado, alineación óptica (a ojo, no solo por píxel), contraste de texto, animar solo el feedback útil. Si hay poco tiempo, arrancar por: `tabular-nums`, loading states reales y un solo acento — post #188, Charles Liu.
- Verificar el pulido con un script que cuente los "tells" de IA (llevarlos a 0) y después hacer un segundo pase con el prompt "look at it like an art director": sin tells igual puede quedar con cara de template — post #190, Mihail.
- Border radius concéntrico (card con botón adentro): radio interno = radio externo − padding (12 − 4 = 8); si hay borde, también se resta (12 − 1 − 4 = 7). Mismo radio en ambos (12/12) deja un gap visible en la esquina. Con padding grande: piso en la mitad del radio de la card (12 → mínimo 6) y volver gradualmente al radio propio del botón, que se alcanza con padding = 2 × radio de la card. Claude suele equivocarse con esto: pedírselo explícito — post #196, Ariakit; post #188, Charles Liu.
- Botones pill: con padding 0.5em/1em el ícono queda descentrado en el extremo redondo y el texto se ve más cerca del borde de lo que es. Arreglo: margen negativo al ícono para que quede concéntrico con la curva; sumar (1 − π/4) × radio en el extremo del texto, con el radio real (mitad de la altura), no `border-radius: 999px`; cada extremo declara su espacio con `:first-child`/`:last-child` para que funcione con ícono a cualquier lado, sin ícono o solo ícono. Claude lo hace mal por defecto: pedírselo explícito — post #174, Ariakit.
- Signup que la gente termina, sacar: captcha de imágenes; copy genérico tipo "Create your account to get started"; campo "confirmar contraseña"; reglas de contraseña que aparecen recién tras fallar (mostrarlas antes / en vivo); nombre y apellido separados; teléfono obligatorio; "usuario ya existe" recién al final (validar en vivo); texto legal diminuto en gris; checkbox de marketing pre-tildado; 10 campos en una pantalla; que falte "Sign in with Apple". Y ningún botón deshabilitado mudo: tiene que decir por qué está deshabilitado / qué falta (tooltip o texto al tocarlo) — post #192, Arshan Adili; post #166, Arshan Adili.
- App mobile hecha con IA, 6 arreglos de UI nativa: nav bar nativa, no una custom; botón de back nativo (conserva el swipe desde el borde); bottom sheets en vez de modales centrados; menús que salen del propio botón en vez de dropdowns; cards sueltas → lista agrupada (grouped list); emojis/íconos genéricos → librería de íconos premium — post #167, Nuhu Shaik. Más cambios de web a app — post #253, Nuhu Shaik: hover → mantener apretado; panel lateral → pantalla completa; botón de seguir por encima del teclado; última tarjeta cortada para que se vea que hay más; botones de fila → deslizar; tirar para actualizar; desplegable → selector nativo; páginas numeradas → scroll continuo.
- Performance percibida: debounce en la búsqueda + cancelar requests viejos (un resultado viejo nunca pisa uno nuevo); virtualizar listas largas (1.000 filas scrollean como 10); imágenes en formato moderno y al tamaño del dispositivo; precargar fuentes con un fallback de métricas iguales para que el texto no salte — post #155, Nunes.
- Más señales que delatan IA cuando se juntan — post #225, Jonah West: flechas en cada botón, puntitos entre palabras, textito arriba de cada título, fondo crema, una palabra inclinada en el titular, puntos verdes que laten, bordes izquierdos de color, secciones numeradas, la fuente Instrument, frases de dos palabras, dithering. Ninguna es mala sola: contá cuántas hay en la misma página y sacá la mayoría.
- UX básica — post #226, David Feldman: botón principal siempre en el mismo lugar; etiqueta arriba del campo, no como placeholder; errores que digan cómo arreglarlo; conservar el scroll al volver; «paso 2 de 3» en flujos largos; lo elegido se marca con tilde y borde, no solo con color; borrar lejos de guardar; estados vacíos que digan qué hacer.
- Botones que digan qué pasa: verbo + lo que recibe («Pagar $19», «Reservar 15:00»), nunca «Siguiente» donde se cobra — post #236, Arm.
- Sacar todo de la pantalla y volver a poner de a una cosa; lo que genera duda queda afuera. Después probarla rápido y deslizando, como la usa la gente — post #237, Nuhu Shaik.
- Prueba de «¿qué se toca?»: pedirle a alguien que señale todo lo que cree que es un botón. Si etiquetas, tarjetas y botones comparten forma, falla. Lo mismo con números que sugieren un orden falso, puntos que laten sin actividad e íconos que prometen otra cosa — post #245, Dave Parrado.
- Lo que suele faltar en una web «terminada», además de lo de arriba — post #241, Quentin: imagen para compartir (Open Graph), robots.txt, sitemap.xml, botón fijo en celular, página de gracias, analíticas e imágenes comprimidas.
- App que se ve plana — post #232, ayoships: tres planos superpuestos (tipografía grande atrás, sujeto en el medio, botones adelante), un color que solo signifique «tocá acá», y saltear los tamaños medios: una cosa enorme y el resto chico.
- Pasada de 7 estados por pantalla — post #267, Tamim Al Arafat: vacío, cargando, error, éxito, desactivado (con el motivo), sin conexión (conserva lo ya visto) y esqueleto.
- Precargar las tipografías para que el texto no salte — post #270, Zach Doxsee.
- Más reglas para pegar — post #307, Arshan Adili: diseñar primero en blanco y negro y poner el color al final; nombres largos que bajen de renglón sin pisar nada; fotos recortadas con la misma forma; ajustes agrupados; fechas como las dice la gente («ayer», «el lunes»); ícono de la app de verdad, no una letra sobre un degradado.
- Espacios de una tarjeta — post #303, Pierre: 16 px de borde interno, 16 entre foto y nombre, 8 entre nombre y precio, 12 hasta las opciones, 24 antes del botón. Lo que va junto, cerca; antes de la acción, más aire.
- Copiar lo básico de las mejores apps del rubro (navegación, lugar de los botones) y guardar la originalidad para un solo momento propio — post #302, Freddie Hickman.

## 8. QA manual antes de lanzar (edge cases que rompen una app)
Probar a mano, no solo con tests automatizados: apretar "atrás" durante el checkout, poner un emoji en el username, pegar una bio de 5.000 palabras, activar modo avión a mitad de una subida de archivo, rotar la pantalla, agrandar mucho el tamaño de letra del sistema, cambiar a modo oscuro, tocar "registrarse" dos veces seguidas, dejar el email vacío, poner una contraseña que es solo un espacio, abrirla en un dispositivo plegable, negar todos los permisos del sistema, "Sign in with Apple" ocultando el email, cerrar la app a la mitad del onboarding, cambiar la zona horaria, cambiar el idioma del sistema a uno RTL (árabe), probar con conexión lenta, borrar la cuenta y volver a registrarse, iniciar sesión en dos dispositivos al mismo tiempo — post #152, Arshan Adili.

Con música sonando de fondo, abrir la app y usar todo lo que tenga sonido o video: no tiene que cortar la música. En Expo: `audioMixingMode: mixWithOthers` (expo-video) e `interruptionMode: mixWithOthers` (expo-audio) — post #216, Its Mutaz.

Girar el celular en cada pantalla — post #285, Arshan Adili: que no se borre lo escrito, no se reinicie el pago ni se corte el paywall. Si la app es solo vertical, trabarla en vertical.

Borrar de todo — post #297, Arshan Adili: la cuenta con una suscripción activa, algo ya compartido, el último ítem de una lista, un comentario con respuestas, deshacer enseguida y dos personas borrando lo mismo a la vez.

## 8b. Si va al App Store
Post #251, Eeshan Kulkarni; confirmar cada regla en la documentación de Apple antes de actuar:
- No nombrar Android ni otras tiendas en la ficha: a él lo rechazaron por eso.
- En la Unión Europea, el que vende muestra su dirección en la ficha. Decidir antes si se publica ahí.
- El Small Business Program baja la comisión de 30% a 15%, pero hay que anotarse.
- Desde la primera versión, una pantalla de «actualizá la app» que se pueda prender desde el servidor: siempre queda gente en versiones viejas.
- App Store Connect tiene un formulario gratis para proponer la app como destacada.
- Palabras clave (100 caracteres) — post #274, Colin Tam: no repetir las del nombre ni del subtítulo, sin espacios después de las comas, sin plurales, y el resto en búsquedas específicas que sugiera el buscador del App Store.
- Lista de control — post #298, Adam Hayes: restaurar compras, textos de la suscripción, borrar cuenta, permisos con su motivo, reporte de fallas, estados sin conexión, accesibilidad y TestFlight.
- Lo que mira el revisor — post #305, Ahmad: ningún botón con relleno o «próximamente»; usuario de prueba en las notas de revisión, con datos cargados; capturas iguales a la app; contenido hecho con IA avisado; si hay login con Google, una opción como la de Apple; borrar la cuenta desde adentro.
- Para proponer la app como destacada — post #309, Gus: tres tipos (lanzamiento, actualización grande, contenido nuevo). Contar qué cambia y por qué importa. Miran experiencia, diseño, innovación, que sea única, accesibilidad, idiomas y calidad de la ficha. Mandarla con anticipación: confirmar el plazo en Apple.

## 9. Atacá tu propia app antes de lanzar (solo apps propias)
- Ataques concretos para probar uno mismo: copiar la clave de la base del código y pedir todos los usuarios; abrir el bundle con el inspector y buscar "secret"; editar el perfil y poner `rol=admin`; cambiar el precio del checkout de $49 a $1; llamar la feature de IA en loop toda la noche (¿frena el tope de gasto?); cancelar la suscripción y seguir usando la app (¿hay chequeo server-side?) — post #177, Aron Atli Gunnarsson.
- Pentest automatizado: correr uno propio antes de lanzar (ej. PentAGI, open source, corre local con agentes atacantes y genera un reporte) y pasarle el reporte a Claude para que corrija cada hallazgo. Antes de instalarlo, aplicar la regla de la sección 11 (es una herramienta de terceros recomendada en un reel) — post #187, Ashutosh.
- Ataques menos obvios que nombra el post #201 (Aidan Murphy); el reel solo los lista, el arreglo es el estándar y no sale de ahí: una vista de Postgres que saltea RLS (crearla con `security_invoker = true`); tokens o códigos hechos con `Math.random` (usar `crypto`); código 2FA reusable (invalidarlo al primer uso); rate limit que confía en `X-Forwarded-For` (usar la IP que da el proveedor); nombre de usuario clonado con Unicode (normalizar antes de comparar); regex que cuelga el server (limitar el largo de la entrada).

## 10. Mega-prompt de seguridad para pedirle a la IA (punto de partida, no sustituto de este checklist)
"No quiero que mi sitio vibe-coded sea hackeado: escondé mis API keys, revisá mis variables de entorno, protegé mis rutas de admin, agregá autenticación correcta con acceso solo a lo que corresponde a cada usuario, sanitizá mis formularios, protegé contra XSS, asegurá mis endpoints de API, agregá rate limiting, revisá mis configuraciones core, apagá el modo debug, agregá security headers, actualizá mis dependencias, revisá archivos expuestos, asegurá mi base de datos, hasheá las contraseñas correctamente, revisá mi historial de Git por secretos filtrados, y corré una auditoría de seguridad completa." No confiar ciegamente en que el agente hizo todo bien solo porque dijo que lo hizo — pedir evidencia concreta de cada punto (o verificarlo manualmente) en vez de asumirlo.

Variante más dirigida, que obliga a mostrar el archivo de cada hallazgo: "Actuá como revisor de seguridad y recorré todo este codebase. Para cada punto, mostrame el archivo y arreglalo: 1) ¿RLS activo en cada tabla? Mostrame qué puede leer y escribir un usuario deslogueado con la clave pública. 2) ¿Hay secretos o tokens en el frontend, el bundle o el historial de git? Movelos al servidor y decime cuáles rotar. 3) ¿Puede un usuario setear su propio rol, plan, créditos o precio vía request? Aceptá solo los campos que puede cambiar. 4) ¿Precios y totales se calculan en el servidor y nunca se toman del cliente? 5) ¿Login, reset de contraseña y cada endpoint de IA o API paga requieren auth y tienen rate limit y tope de gasto? 6) ¿La suscripción se verifica en el servidor para cada feature paga, no solo en la app?" — post #177, Aron Atli Gunnarsson.

## 11. Antes de instalar una skill/tool de terceros (supply chain)
No instalar a ciegas una skill o MCP solo porque la recomendaron en un reel o post: puede traer código malicioso que se ejecuta con los mismos permisos que el agente. Escanearla primero con una herramienta de seguridad dedicada (ej. Skill Spectre de NVIDIA) antes de dejar que toque el proyecto, e idealmente automatizarlo como un paso que corre solo ante cualquier descarga de skill/herramienta nueva, frenando y pidiendo confirmación si encuentra algo grave.

## Cómo usarlo
Repasar las secciones aplicables al proyecto y, para cada punto que falte, pedírselo directamente al agente de código en lenguaje natural (ej. "agregá rate limiting al login y un tope de gasto de $100/mes a los endpoints que llaman al modelo") — son todos cambios "vibecodeables", no requieren un plugin especial.

Antes de programar, dejar escritas cinco cosas: reglas de seguridad, reglas de login, reglas de datos (qué se guarda y cuándo se borra), mapa de amenazas y checklist de lanzamiento. Al final, pedir evidencia de cada una — post #217, Michael Kocher.

Fuente: análisis de reels guardados en `~/Downloads/reels-analysis/DOCUMENTO.md` (posts #13, #15, #22, #24, #25, #30, #31, #32, #37, #45, #46, #51, #59, #75, #86, #102, #108, #109, #119, #126, #147, #152, #155, #166, #167, #174, #175, #177, #180, #187, #188, #190, #192, #196, #201, #216, #217, #218, #225, #226, #232, #236, #237, #241, #244, #245, #251, #253, #267, #270, #274, #285, #293, #296, #297, #298, #302, #303, #305, #307, #309 del documento).
