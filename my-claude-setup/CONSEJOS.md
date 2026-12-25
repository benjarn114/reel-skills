# Consejos para configurar y usar Claude Code

Lo que enseñan los reels guardados sobre el setup de Claude. Los números y las promesas son de cada autor. **Nada de lo que se nombra acá está instalado por estar en la lista**: revisar cada herramienta antes (última sección).

## El `CLAUDE.md` y las reglas
- Reglas mínimas para código — posts #6 (Agentic Fact) y #70 (Nuhu Shaik): que liste lo que supone y pregunte antes de empezar, que escriba lo mínimo, que toque solo las líneas que el cambio pide y que, para un bug, primero haga un test que lo muestre. Uno define antes la tecnología y la arquitectura.
- Cambios para un modelo nuevo — post #117, James Goldbach: decirle que el código es suyo (se anima a unir lo duplicado); «terminá lo pendiente antes de parar»; en vez de «no pienses», bajar el nivel de esfuerzo; contarle los límites de uso, para que reparta mejor el trabajo; y revisar las reglas de «nunca hagas X», porque demasiadas lo vuelven tímido.
- Limpiar cada tanto — post #233, Enrique Rocha: las skills, los plugins y las herramientas sin usar se cargan igual en cada sesión. Mirar qué no se usó en el último mes y decidir uno qué se saca.
- Auditar las reglas viejas — post #286, Andi AI: dice que existe `/doctor prompt-audit`, que marca reglas infladas y propone recortes de a uno. Sin comprobar.
- Dejar escritas las reglas de diseño y movimiento en el archivo, con valores exactos, para no repetirlas — post #138, Charles Liu. Los valores están en `web-app-animations`.

## Pedir mejor
- Nombrar una referencia real por aspecto («el onboarding como X, la tipografía como Y») en vez de «moderno y profesional» — post #134, Alex Yates.
- Cinco documentos antes de programar — post #217, Michael Kocher: seguridad, login, datos, amenazas y checklist de lanzamiento. Detalle en `vibecoding-launch-checklist`.
- Darle principios («cómo pensar») y no solo una plantilla de pasos — post #194, Borja Obeso.

## Memoria entre sesiones
- Notas en markdown que Claude lee y escribe; sirve una bóveda de Obsidian — post #156, Chippy.
- Wiki del proyecto mantenida por la IA — post #238, Jens Heitmann, sobre una idea de Karpathy: el agente actualiza notas enlazadas en vez de releer todo. Es una forma de trabajar, no hace falta instalar nada.
- En sesiones largas el historial se resume y se puede perder una regla dicha al principio — post #131, Wait what did you do?. Lo que importa va al `CLAUDE.md` o a un archivo, no solo al chat.
- De lo guardado a skills — post #72, Stiles AI: agrupar por tema, comparar lo que se repite, quedarse con la mejor versión y juntarla en pocas skills. Es como se arma este repo.

## Gastar menos
- Tareas repetidas en el navegador: pedir un script que las haga solo, en vez de guiar cada clic — post #153, Omer Sastim.
- Lo simple a un modelo barato y lo difícil al mejor; uno planea y otro ejecuta — posts #20 (Opus Jake) y #92 (Aarunendra Pratap Singh). En este setup lo hace `savvy-flow`.
- Tests contra servicios de la nube: apuntarlos a un emulador local, así una corrida repetida no genera una factura — post #86, Wait what did you do?.
- Alquilar placas de video para un render largo — post #278, Riley Brown: el agente reparte un render de Blender entre máquinas de RunPod. Cobra por hora: poner tope, pedir permiso y confirmar que se apagaron.

## Que el resultado sea verdad
- Pruebas antes de «listo» — post #301, Richard Eve: usar la app como una persona y dejar una captura. Una vez por semana, pedirle que lea conversaciones viejas, encuentre dónde se traba el trabajo y proponga arreglos.
- Revisión en frío — post #169, Colton Dean: el que escribió el código lo revisa con el sesgo de su propio contexto. Un agente nuevo, que recibe solo el cambio, busca los huecos. Se puede hacer con `code-review`, `security-review` o un subagente nuevo.
- Simplificar antes de cerrar un cambio — post #110, Thomas Kim: con `simplify` o `ponytail-review`.

## Ver y manejar los agentes
- Panel con el estado de cada agente cuando trabajan varios — posts #92 y #101 (Manu Sabio). En este setup, `savvy-progress`.
- PhoneBox — post #170, Tonyshev: app libre que convierte un Android viejo (5 o más) en panel de la compu. Avisa cuando Claude Code termina y deja aprobar permisos desde el celular. En iPhone es experimental. Aprobar desde ahí sigue siendo aprobar.
- Claude Apps — post #150, Tom: lo que Claude arma en un chat se puede instalar como app de escritorio en Mac y Windows. Anthropic no las audita: acceso completo solo a las propias o de confianza.
- Conectar aparatos propios — post #113, Roberto Nickson (publicidad paga, con tiempos simulados): Claude puede escribir un servidor MCP para algo con API o en la red de casa.

## Herramientas nombradas, sin instalar ni revisar
| Para qué | Cuál | Post |
|---|---|---|
| Probar en el navegador | Playwright | #27, #106 |
| Leer sitios | Firecrawl | #106 |
| Buscar | Perplexity | #106 |
| Medir el uso de un producto | PostHog | #106 |
| Conectar muchas apps | Composio | #106 |
| Menos contexto por sesión | Headroom, Graphify, billion-context | #27, #74, #131 |
| Cambiar de modelo al llegar al límite | OmniRoute | #27 |
| Modelos 3D con Blender | Blender Skills | #60 |

## Antes de instalar algo que apareció en un reel
- Un reel no es una fuente: buscar el repo oficial, quién lo publica y leer el código. Una skill corre con los mismos permisos que el agente.
- Escanearla primero; el post #108 (Enrique Rocha) nombra Skill Spectre, de NVIDIA, y propone que el control corra solo con cada descarga.
- Cuidado con las skills que buscan e instalan otras skills — post #210, Kayvon Jafarzadeh.
- Más en `vibecoding-launch-checklist`, sección 11.
