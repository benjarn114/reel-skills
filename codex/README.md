# savvy-flow para Codex

Versión para [Codex](https://learn.chatgpt.com/docs) (app ChatGPT o CLI) de `savvy-flow`, del [claude-kit de johnnyvizz](https://github.com/johnnyvizz/claude-kit) (licencia MIT, ver [`savvy-flow/LICENSE`](savvy-flow/LICENSE)).

Escribís `$savvy-flow` y la tarea. Codex planea, te muestra el plan, reparte el trabajo entre 5 agentes por nivel y revisa lo que entregan. Un panel en una ventana aparte muestra a cada agente con su muñequito: la nube de Codex con un disfraz por nivel.

| Agente | Modelo / esfuerzo | Muñequito |
|---|---|---|
| `savvy-fable` | GPT-6.3 Astra / high | astronauta |
| `savvy-heavy` | GPT-6.2 Sol / xhigh | detective |
| `savvy-careful` | GPT-6.2 Sol / high | ingeniero |
| `savvy-medium` | GPT-6.2 Sol / medium | chef |
| `savvy-light` | GPT-6.2 Sol / low | piloto |
| `explorer` (rol propio de Codex) | el de la sesión | pirata |

## Qué hay acá

- [`savvy-flow/`](savvy-flow/): la skill.
  - [`SKILL.md`](savvy-flow/SKILL.md): el orquestador.
  - [`references/worker.md`](savvy-flow/references/worker.md): las reglas de cada worker.
  - [`scripts/`](savvy-flow/scripts/): el servidor MCP del panel, el panel y los muñequitos. Usa solo Node, sin dependencias.
- [`agents/`](agents/): los 5 roles de Codex, con el modelo y el esfuerzo fijos.

## Instalar

Necesitás Node 18 o más nuevo. Desde la carpeta clonada del repo:

```bash
mkdir -p ~/.agents/skills ~/.codex/agents
ln -s "$PWD/codex/savvy-flow" ~/.agents/skills/savvy-flow
for f in codex/agents/*.toml; do ln -s "$PWD/$f" ~/.codex/agents/; done
```

Después sumá esto al final de `~/.codex/config.toml`. Cambiá `TU_USUARIO` por tu usuario y, si `which node` no da `/usr/local/bin/node`, cambiá también esa ruta:

```toml
[mcp_servers.savvy_progress]
command = "/usr/local/bin/node"
args = ["/Users/TU_USUARIO/.agents/skills/savvy-flow/scripts/progress-server.mjs"]
default_tools_approval_mode = "approve"
```

Reiniciá Codex. Para comprobar que ve los 5 agentes sin gastar cupo, corré `codex debug prompt-input "hola"` y buscá `savvy-heavy` en la salida.

## El panel

- **Cuándo se abre:** solo, apenas el orquestador presenta el plan. Lo hace en una ventana de Chrome sin barras, en http://127.0.0.1:47317; sin Chrome, se abre en el navegador por defecto.
- **Qué muestra:**
  - arriba, la barra de progreso;
  - el cupo de 5 horas, los tokens y el tiempo;
  - los agentes trabajando, terminados y planeados, con su modelo, sus pasos, el contexto que usaron y su tiempo.
- **De dónde saca los datos:**
  - de lo que informan el orquestador (`progress`) y los workers (`step`);
  - de los registros de sesión de Codex, en `~/.codex/sessions`.
- **Para probarlo sin Codex:** `node codex/savvy-flow/scripts/progress-server.mjs --panel`.
