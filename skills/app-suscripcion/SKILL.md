---
name: app-suscripcion
description: Onboarding, pantalla de planes (paywall), prueba gratis, permisos, avisos push, reseñas, cobro, ficha de la tienda y lista de salida para una app con suscripción. Use when el usuario diseña, revisa o arregla el onboarding o el paywall de una app, define planes y prueba gratis, prepara la ficha o el envío al App Store o a Google Play, pregunta por qué no se suscriben o qué tiene que tener una app antes de salir. Para seguridad, pagos en el servidor y legal, ver `vibecoding-launch-checklist`; para animaciones, `web-app-animations`; para tiendas de ecommerce, `shopify-cro`.
---

# App con suscripción: del primer toque a la tienda

Sale de reels guardados de gente que hace apps. **Los números son de cada autor y no se verificaron.** Las reglas de Apple y Google cambian: confirmarlas en su documentación antes de actuar.

| El pedido es sobre… | Sección |
|---|---|
| Primera vez que se abre, preguntas, registro | 1 |
| Pantalla de planes y prueba gratis | 2 |
| Permisos, avisos y reseñas | 3 |
| Que vuelvan y que no se pierdan | 4 |
| Tarjeta vencida, plan activo, invitar | 5 |
| Ficha, revisión, destacados | 6 |
| «¿Está lista para salir?» | 7 |
| Qué no hacer | 8 |

## 1. Onboarding
**El orden** — post #235, Nuhu Shaik: pregunta sobre su problema → cuánto le cuesta de verdad → qué pasa si no lo arregla → cómo lo resolvés, con sus respuestas → que lo pruebe → recién ahí la cuenta → prueba gratis o planes. El costo sale de lo que contestó, no de un susto inventado.

- Un solo problema, el que lo hizo bajar la app. Nada de recorrer la lista de funciones — post #198, Nuhu Shaik.
- La primera pantalla es algo para hacer, no un login ni una pregunta. Devolver algo por cada respuesta. Cuenta y avisos, tarde — post #276, Freddy.
- Diez detalles — post #230, Matt: el objetivo antes que el mail; barra que arranca en 20%; que le ponga nombre a su plan; «armando tu plan» antes de los planes; vista previa del resultado antes de registrarse; primera respuesta precargada; festejar el primer toque; avisos después del primer logro; su nombre en la pantalla de planes; terminar con una tarea para hoy.
- «Armando tu plan» muestra pasos que de verdad se están haciendo y dura poco.
- **Largo: no hay acuerdo.** El #215 (Foundedmin) recomienda 10 a 15 pantallas. El #276 cita un informe que atribuye a Adapty: la primera pantalla pierde cerca de 10%, cada una de las siguientes 1,5% o menos, y los de más de 21 pantallas pierden más gente pero ganan más por apertura. Que ganen más no prueba que sea por ser largos. Medir dónde se va la gente en la app propia.
- Mostrar cuánto puede mejorar (#215) solo con datos que se puedan sostener: sin plazos ni resultados prometidos.

## 2. Pantalla de planes y prueba
- Llega con el plan ya armado y con su nombre — posts #198 y #230.
- Precio grande; pocas funciones por plan y el resto en una tabla aparte; un plan destacado con borde y color; selector mensual/anual con el ahorro a la vista — post #219, Nuhu Shaik.
- El botón dice qué pasa: «Empezar prueba de 14 días», no «Empezar». Abajo, lo que da tranquilidad («cancelás cuando quieras»), si es verdad — post #219.
- La fecha exacta en que termina la prueba y un aviso antes, solo si de verdad se manda — post #198.
- El 89,4% de las pruebas arranca en la sesión en que se instala, según el informe que cita el #276: los planes se muestran en la primera sesión, después de dar algo.
- **El ahorro se calcula, no se escribe a mano:** `1 − anual ÷ (mensual × 12)`. Si cambian los precios y el texto queda fijo, miente. *(Criterio propio, no sale de un reel.)*
- Cobrar desde el primer día — post #321, app_ceo: 46.000 usuarios gratis no le dejaron nada. Si se decide arrancar gratis, definir antes qué se mide y cuándo se empieza a cobrar.

## 3. Permisos, avisos y reseñas
- Pedir los avisos y la reseña justo después del primer logro, nunca al abrir — posts #215 y #230. En iPhone la reseña se pide con el cuadro del sistema, que Apple limita: gastarlo en un buen momento.
- **Token de push** — post #228, Its Mutaz: es del teléfono, no de la persona. Pedirlo en cada apertura, guardarlo con upsert y borrar el que el servicio da por muerto. Si no, el que cambia de celular deja de recibir avisos y nadie se entera.
- El #215 propone avisos automáticos cada pocos días. Mejor atarlos a algo que pasó y poder apagarlos por tipo. *(La segunda parte es criterio propio.)*

## 4. Que vuelvan
- **Mostrar de a poco** — post #288, Chris Raroque: lo básico el primer día y el resto cuando hace falta. La contra es que nadie descubra lo escondido: avisar una cosa por vez, en el momento justo.
- **¿Qué cambió mientras no estaba?** — post #203, Yelik Dev (de juegos): si la respuesta es «nada», no hay motivo para volver. Mostrarlo al abrir.
- **Psicología a favor de la persona** — post #257, Isaiah Goodrich: progreso regalado (arrancar con algo ya hecho), nuevo comienzo (lunes, mes, año nuevo), efecto IKEA (se valora lo que uno armó), hábitos de identidad, efecto Tamagotchi (cuidar algo).

## 5. Cobro
- **Período de gracia** — post #229, Its Mutaz: el que tiene la tarjeta vencida no canceló. Se prende a mano en App Store Connect y en Google Play; el plan sigue mientras la tienda reintenta. Comprobar que el servidor propio también lo respete.
- El plan se verifica en el servidor en cada función paga, no solo en la pantalla (`vibecoding-launch-checklist`, sección 3).
- **Invitar** — post #321: un mes para el que invita y otro para el invitado. Antes de regalar meses, mirar cómo lo permite la tienda.
- Borrar la cuenta no cancela la suscripción de la tienda: decirlo justo ahí, con el link para cancelar. *(Criterio propio.)*

## 6. La tienda
**Antes de mandar a revisión** — post #305, Ahmad:
- Ningún botón con relleno ni «próximamente».
- Usuario de prueba en las notas, con datos cargados. Si hay parte social, que ya tenga con quién usarla.
- Lo digital se cobra con la compra de la tienda.
- Cada permiso con un motivo claro; contenido hecho con IA, avisado; capturas iguales a la app.
- Con login de Google, una opción como la de Apple. Borrar la cuenta desde adentro.

**Ficha y cuenta** — post #251, Eeshan Kulkarni:
- No nombrar Android ni otras tiendas en la ficha de Apple: a él lo rechazaron.
- En la Unión Europea se muestra la dirección del que vende. Decidir antes si se publica ahí.
- El Small Business Program baja la comisión de 30% a 15%, pero hay que anotarse.
- Desde la primera versión, una pantalla de «actualizá la app» que se prenda desde el servidor.

**Palabras clave** (100 caracteres) — post #274, Colin Tam: sin repetir las del nombre ni del subtítulo, sin espacios después de las comas, sin plurales (comprobarlo en español) y el resto en búsquedas específicas que sugiera el buscador.

**Que la destaquen** — posts #251 y #309, Gus: App Store Connect tiene un formulario gratis de nominaciones, con tres tipos (lanzamiento, actualización grande, contenido nuevo). Contar qué cambia y por qué importa. Miran experiencia, diseño, innovación, que sea única, accesibilidad, idiomas y calidad de la ficha. Confirmar con cuánta anticipación lo piden.

**Marketing** — post #321: leer las reseñas de una estrella de la competencia para encontrar ángulos; probar anuncios iguales donde solo cambia el titular; no tocar una campaña por 5 a 10 días.

## 7. ¿Está lista para salir?
Contestar cada punto con **sí / a medias / no** y la prueba (archivo, captura o link). «Creo que sí» es no.

Los 20 puntos del post #298 (Adam Hayes), agrupados:
1. **Ficha:** ícono, capturas, palabras clave, privacidad.
2. **Primer uso:** onboarding, permisos con su motivo.
3. **Plata:** planes, restaurar compras, textos de la suscripción.
4. **Estados:** vacío, sin conexión, cargando, modo oscuro.
5. **Detalles:** vibración, accesibilidad.
6. **Saber qué pasa:** reporte de fallas, eventos.
7. **Salida:** borrar cuenta, TestFlight, reglas de revisión.

Y lo que no está en esa lista:
- **Lo publicado es lo que se probó.** Abrir la dirección de producción, no la vista previa, y usar ahí cada función que depende del servidor. *(Criterio propio.)*
- Período de gracia y token de push (secciones 3 y 5).
- Pantalla de «actualizá» (sección 6).
- Girar la pantalla, borrar todo, música de fondo y los demás casos raros: `vibecoding-launch-checklist`, sección 8.
- Los 7 estados por pantalla y los cambios de web a app: `vibecoding-launch-checklist`, sección 7.

Entregar primero lo que **frena la salida**, después lo que conviene antes, y al final lo que puede esperar.

## 8. Qué no hacer
Del post #273 (bendoescareer), que los ordena del menos al más antiético, y del #257:
- Avergonzar al que dice que no.
- Pedir la tarjeta contando con que se olvide de cancelar.
- Contador o escasez falsos, reseñas falsas, señuelos.
- Hacer difícil la cancelación.
- Recompensas al azar para enganchar, sobre todo con menores.

## Cómo usarlo
1. **Diseñar un onboarding:** escribir el único problema, el orden de la sección 1 y qué recibe la persona en cada pantalla. Después, los planes.
2. **Revisar una app hecha:** abrirla como alguien nuevo, contar pantallas hasta el primer resultado y recorrer la sección 7 con pruebas.
3. **No convierte:** mirar en qué paso se van antes de cambiar precios. Sin medición, primero medir.

Fuente: `DOCUMENTO.md` de este repo, posts #198, #203, #215, #219, #228, #229, #230, #235, #251, #257, #273, #274, #276, #288, #298, #305, #309 y #321.
