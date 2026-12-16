#!/usr/bin/env node
// savvy-progress para Codex: servidor MCP por stdio con las herramientas `progress` (orquestador)
// y `step` (workers), y un panel local en http://127.0.0.1:47317 con los agentes del flujo.
// Sin dependencias: solo Node.
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import http from 'node:http'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { StringDecoder } from 'node:string_decoder'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const PORT = Number(process.env.SAVVY_PORT) || 47317
const PANEL_URL = `http://127.0.0.1:${PORT}`
const CODEX = process.env.CODEX_HOME || path.join(os.homedir(), '.codex')
const DIR = path.join(CODEX, 'savvy-progress')
const FLOW = path.join(DIR, 'flow.json')
const STEPS = path.join(DIR, 'steps')
const SESSIONS = path.join(CODEX, 'sessions')
const PHASES = ['plan', 'design', 'delegate', 'review', 'close']
const TIERS = ['fable', 'heavy', 'careful', 'medium', 'light']
const TIER_MODEL = { fable: ['gpt-6.3-astra', 'high'], heavy: ['gpt-6.2-sol', 'xhigh'], careful: ['gpt-6.2-sol', 'high'], medium: ['gpt-6.2-sol', 'medium'], light: ['gpt-6.2-sol', 'low'] }

const readJson = (file, fallback) => { try { return JSON.parse(fs.readFileSync(file, 'utf8')) } catch { return fallback } }
const writeJson = (file, obj) => {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file + '.tmp', JSON.stringify(obj))
  fs.renameSync(file + '.tmp', file)
}
const int = (v, min, max) => Math.min(max, Math.max(min, Math.round(Number(v) || 0)))
const slug = v => String(v ?? '').toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 60)
const tierName = v => { const t = String(v ?? '').replace(/^savvy-/, '').trim().toLowerCase(); return TIERS.includes(t) ? t : '' }
const label = f => f.isFinished ? 'Listo' : f.phase === 'plan' ? 'Plan' : f.phase === 'design' ? 'Diseño' : `${f.phase === 'review' ? 'Revisión' : 'Tareas'} ${f.done}/${f.total}`

// --- Herramientas

function progress(a) {
  const prev = readJson(FLOW, null)
  const title = typeof a.title === 'string' ? a.title.trim().slice(0, 120) : ''
  // Un título nuevo es un flujo nuevo: nunca arrastrar contadores de uno anterior.
  const isNew = !prev || prev.isFinished || (title && title !== prev.title)
  const base = isNew ? { title: 'savvy-flow', total: 0, done: 0, phase: 'plan', isFinished: false, tasks: [], startedAt: Date.now() } : prev
  if (isNew) fs.rmSync(STEPS, { recursive: true, force: true })
  const tasks = Array.isArray(a.tasks)
    ? a.tasks.filter(t => String(t?.title ?? '').trim()).slice(0, 200).map((t, i) => ({
        name: slug(t.name) || `t${i + 1}`,
        title: String(t.title).trim().slice(0, 120),
        tier: tierName(t.tier),
        after: (Array.isArray(t.after) ? t.after : []).filter(n => Number.isInteger(n) && n > 0).slice(0, 20),
      }))
    : base.tasks
  const total = int(a.total ?? (a.tasks ? tasks.length : base.total), 0, 200)
  const flow = {
    ...base,
    title: title || base.title,
    tasks,
    total,
    done: Math.min(total || Infinity, int(a.done ?? base.done, 0, 200)),
    phase: a.finished ? 'close' : PHASES.includes(a.phase) ? a.phase : base.phase,
    isFinished: a.finished === true,
  }
  writeJson(FLOW, flow)
  if (isNew || a.open === true) openPanel()
  const n = Math.round(10 * (flow.isFinished ? 1 : flow.total ? flow.done / flow.total : 0))
  return `${'█'.repeat(n)}${'░'.repeat(10 - n)} ${label(flow)} · ${flow.title}\nPanel de agentes: ${PANEL_URL}`
}

function step(a) {
  const name = slug(a.task)
  if (!name) return 'Falta `task`: tu nombre de tarea (por ejemplo t2_login).'
  const file = path.join(STEPS, `${name}.json`)
  const prev = readJson(file, null)
  const now = Date.now()
  writeJson(file, {
    done: int(a.done, 0, 999),
    total: a.total ? int(a.total, 1, 999) : prev?.total ?? 0,
    note: String(a.note ?? '').slice(0, 80),
    startedAt: prev?.startedAt ?? now,
    updatedAt: now,
  })
  return 'ok'
}

// --- Registros de sesión de Codex (~/.codex/sessions/AAAA/MM/DD/rollout-*.jsonl): modelo,
// esfuerzo, tokens, contexto, tiempos y cupo de cada subagente. Se leen de a pedazos nuevos.

const cache = new Map()

function parse(file, size) {
  let c = cache.get(file)
  if (!c) cache.set(file, (c = { offset: 0, rest: '', dec: new StringDecoder('utf8'), r: null }))
  if (size <= c.offset) return c.r
  const fd = fs.openSync(file, 'r')
  const buf = Buffer.alloc(size - c.offset)
  fs.readSync(fd, buf, 0, buf.length, c.offset)
  fs.closeSync(fd)
  c.offset = size
  const lines = (c.rest + c.dec.write(buf)).split('\n')
  c.rest = lines.pop()
  for (const line of lines) {
    let j
    try { j = JSON.parse(line) } catch { continue }
    const p = j.payload ?? {}
    const at = Date.parse(j.timestamp) || Date.now()
    if (j.type === 'session_meta') {
      const { base_instructions, ...rest } = p
      const meta = JSON.stringify(rest)
      // shortcut: el formato de un subagente en el registro no está documentado; se lo reconoce
      // por su ruta /root/<tarea>, por la palabra subagent o por un thread_source que no es "user".
      const isSub = /"\/root\/[a-z0-9_]/.test(meta) || /sub_?agent|thread_spawn/i.test(meta) || (p.thread_source && p.thread_source !== 'user')
      c.r = {
        isSub: Boolean(isSub),
        meta,
        name: /"\/root\/(?:[a-z0-9_]+\/)*([a-z0-9_]+)"/.exec(meta)?.[1] ?? '',
        role: /"agent_(?:role|type)"\s*:\s*"([^"]+)"/.exec(meta)?.[1] ?? '',
        startedAt: Date.parse(p.timestamp) || at,
        running: true, failed: false, endedAt: null, rounds: 0,
        model: '', effort: '', tokens: 0, ctxTokens: 0, ctxMax: 0, limits: null,
      }
    } else if (!c.r) continue
    else if (j.type === 'turn_context') { c.r.model = p.model || c.r.model; c.r.effort = p.effort || c.r.effort }
    else if (j.type === 'event_msg' && p.type === 'task_started') { c.r.rounds++; c.r.running = true; c.r.ctxMax = p.model_context_window || c.r.ctxMax }
    else if (j.type === 'event_msg' && p.type === 'task_complete') { c.r.running = false; c.r.failed = Boolean(p.error); c.r.endedAt = at }
    else if (j.type === 'event_msg' && p.type === 'token_count') {
      const i = p.info ?? {}
      c.r.tokens = i.total_token_usage?.total_tokens ?? c.r.tokens
      c.r.ctxTokens = i.last_token_usage?.total_tokens ?? c.r.ctxTokens
      c.r.ctxMax = i.model_context_window || c.r.ctxMax
      if (p.rate_limits) c.r.limits = { at, primary: p.rate_limits.primary?.used_percent ?? null, secondary: p.rate_limits.secondary?.used_percent ?? null }
    }
  }
  return c.r
}

function rollouts(since) {
  const out = []
  const day = new Date(Math.max(since, Date.now() - 3 * 864e5))
  day.setHours(0, 0, 0, 0)
  for (; day.getTime() <= Date.now(); day.setDate(day.getDate() + 1)) {
    const dir = path.join(SESSIONS, String(day.getFullYear()), String(day.getMonth() + 1).padStart(2, '0'), String(day.getDate()).padStart(2, '0'))
    let names = []
    try { names = fs.readdirSync(dir) } catch { continue }
    for (const n of names) {
      if (!n.endsWith('.jsonl')) continue
      const file = path.join(dir, n)
      try {
        const st = fs.statSync(file)
        if (st.mtimeMs < since - 60e3) continue
        const r = parse(file, st.size)
        if (r && r.startedAt >= since - 60e3) out.push(r)
      } catch {}
    }
  }
  return out
}

const tierOfRole = role => tierName(/^savvy-/.test(role) ? role : '')

function state() {
  const flow = readJson(FLOW, null)
  if (!flow) return { flow: null, runs: [], planned: [], quota: null, now: Date.now() }
  const files = rollouts(flow.startedAt)
  const subs = files.filter(r => r.isSub)
  const quota = files.map(r => r.limits).filter(Boolean).sort((a, b) => b.at - a.at)[0] ?? null
  let stepNames = []
  try { stepNames = fs.readdirSync(STEPS).filter(n => n.endsWith('.json')).map(n => n.slice(0, -5)) } catch {}

  const byName = new Map(flow.tasks.map((t, i) => [t.name, { ...t, n: i + 1 }]))
  const names = [...new Set([...flow.tasks.map(t => t.name), ...stepNames, ...subs.map(s => s.name).filter(Boolean)])]
  const runs = []
  for (const name of names) {
    const r = subs.find(s => s.name === name) ?? subs.find(s => !s.name && new RegExp(`[/"]${name}["/]`).test(s.meta))
    const st = readJson(path.join(STEPS, `${name}.json`), null)
    if (!r && !st) continue
    // Una devolución a otro nivel se lanza como <tarea>_r2: misma tarea, otra ronda.
    const [, baseName, round] = /^(.*)_r(\d+)$/.exec(name) ?? []
    const t = byName.get(name) ?? (byName.has(baseName) ? { ...byName.get(baseName), round: Number(round) } : { name, title: name, tier: '', n: 0 })
    const tier = tierOfRole(r?.role ?? '') || t.tier || 'other'
    const status = r ? (r.running ? 'running' : r.failed ? 'failed' : 'done') : st.total && st.done >= st.total ? 'done' : 'running'
    runs.push({
      name, n: t.n, title: t.title, tier, role: r?.role ?? '',
      costume: r?.role === 'explorer' ? 'explore' : tier,
      model: r?.model || TIER_MODEL[tier]?.[0] || '', effort: r?.effort || TIER_MODEL[tier]?.[1] || '',
      status, round: t.round ?? Math.max(1, r?.rounds ?? 1),
      startedAt: r?.startedAt ?? st.startedAt,
      endedAt: status === 'running' ? null : r?.endedAt ?? st?.updatedAt ?? null,
      tokens: r?.tokens ?? 0, ctxTokens: r?.ctxTokens ?? 0, ctxMax: r?.ctxMax ?? 0,
      stepDone: st?.done ?? null, stepTotal: st?.total ?? null, stepNote: st?.note ?? '',
    })
  }
  const started = new Set(runs.map(r => r.name.replace(/_r\d+$/, '')))
  const planned = flow.isFinished ? [] : flow.tasks.map((t, i) => ({ ...t, n: i + 1 })).filter(t => !started.has(t.name))
  return { flow: { ...flow, running: runs.filter(r => r.status === 'running').length }, runs, planned, quota, now: Date.now() }
}

// --- Panel local

let server = null
function ensureHttp() {
  if (server) return
  server = http.createServer((req, res) => {
    // Solo desde esta Mac: un sitio externo no puede leer el panel ni por DNS rebinding.
    if (![`127.0.0.1:${PORT}`, `localhost:${PORT}`].includes(req.headers.host)) { res.writeHead(403); return res.end() }
    const route = (req.url ?? '/').split('?')[0]
    if (route === '/state') {
      let body
      try { body = JSON.stringify(state()) } catch (e) { res.writeHead(500); return res.end(String(e)) }
      res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' })
      return res.end(body)
    }
    const file = { '/': 'panel.html', '/sprites.mjs': 'sprites.mjs' }[route]
    if (!file) { res.writeHead(404); return res.end() }
    res.writeHead(200, { 'content-type': file.endsWith('.mjs') ? 'text/javascript' : 'text/html; charset=utf-8', 'cache-control': 'no-store' })
    fs.createReadStream(path.join(HERE, file)).pipe(res)
  })
  // Si el puerto está ocupado, otra sesión de Codex ya sirve el panel; se reintenta al abrirlo.
  server.on('error', () => { server = null })
  server.listen(PORT, '127.0.0.1')
}

function openPanel() {
  ensureHttp()
  const chrome = '/Applications/Google Chrome.app'
  // Ventana suelta sin barra de navegador, como un panel; sin Chrome, el navegador por defecto.
  const args = fs.existsSync(chrome) ? ['-na', chrome, '--args', `--app=${PANEL_URL}`, '--window-size=500,800'] : [PANEL_URL]
  setTimeout(() => spawn('open', args, { detached: true, stdio: 'ignore' }).on('error', () => {}).unref(), 300)
}

// --- MCP por stdio: JSON-RPC 2.0, un mensaje por línea. Nada más puede ir a stdout.

const TOOLS = [
  {
    name: 'progress',
    description:
      'Solo para el orquestador de $savvy-flow: informa el progreso a la barra y al panel de agentes. ' +
      'Llamala después de presentar el plan (title, total, tasks, phase "delegate"), cada vez que aceptás una tarea (done), ' +
      'al cambiar de fase o replanear (tasks) y una vez al final con finished: true. Los campos que no mandes conservan su valor. ' +
      'open: true abre el panel.',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string', description: 'Nombre corto de la tarea general, pocas palabras.' },
        total: { type: 'integer', minimum: 0, description: 'Cantidad de tareas de workers planeadas.' },
        done: { type: 'integer', minimum: 0, description: 'Tareas aceptadas después de revisarlas.' },
        phase: { type: 'string', enum: PHASES },
        finished: { type: 'boolean', description: 'true cuando el flujo terminó.' },
        open: { type: 'boolean', description: 'true para abrir el panel de agentes.' },
        tasks: {
          type: 'array',
          description: 'Las tareas planeadas en orden, numeradas desde 1.',
          items: {
            type: 'object',
            properties: {
              name: { type: 'string', description: 'El task_name exacto con el que la vas a lanzar en spawn_agent (t1_scaffold).' },
              title: { type: 'string', description: 'Pocas palabras.' },
              tier: { type: 'string', enum: TIERS },
              after: { type: 'array', items: { type: 'integer' }, description: 'Números de las tareas que espera.' },
            },
            required: ['name', 'title', 'tier'],
          },
        },
      },
    },
  },
  {
    name: 'step',
    description:
      'Para los workers de savvy-flow: informa el avance de tu propia tarea al panel de agentes. ' +
      'Apenas leas el brief, llamala con task (tu nombre de tarea), total (tu plan en 3 a 8 pasos) y done: 0; ' +
      'volvé a llamarla con done (y una note de pocas palabras) al terminar cada paso. Es barata y silenciosa.',
    inputSchema: {
      type: 'object',
      properties: {
        task: { type: 'string', description: 'Tu nombre de tarea: la última parte de tu nombre canónico (t2_login).' },
        done: { type: 'integer', minimum: 0, description: 'Pasos terminados.' },
        total: { type: 'integer', minimum: 1, description: 'Pasos planeados; puede cambiar.' },
        note: { type: 'string', description: 'El paso en curso, en pocas palabras.' },
      },
      required: ['task', 'done'],
    },
  },
]

const send = msg => process.stdout.write(JSON.stringify(msg) + '\n')

function handle(line) {
  let msg
  try { msg = JSON.parse(line) } catch { return }
  const { id, method, params } = msg
  if (id === undefined || id === null) return // notificaciones
  const ok = result => send({ jsonrpc: '2.0', id, result })
  if (method === 'initialize') return ok({ protocolVersion: params?.protocolVersion || '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'savvy-progress', version: '1.0.0' } })
  if (method === 'ping') return ok({})
  if (method === 'tools/list') return ok({ tools: TOOLS })
  if (method === 'tools/call') {
    const fn = { progress, step }[params?.name]
    try {
      if (!fn) throw new Error(`Herramienta desconocida: ${params?.name}`)
      return ok({ content: [{ type: 'text', text: fn(params.arguments ?? {}) }] })
    } catch (e) {
      return ok({ content: [{ type: 'text', text: String(e?.message ?? e) }], isError: true })
    }
  }
  send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Método no soportado: ${method}` } })
}

if (process.argv[2] === '--panel') {
  // Para probar el panel a mano, sin Codex.
  ensureHttp()
  console.error(`Panel en ${PANEL_URL}`)
} else {
  let buf = ''
  process.stdin.setEncoding('utf8')
  process.stdin.on('data', d => {
    buf += d
    for (let i; (i = buf.indexOf('\n')) >= 0; ) {
      const line = buf.slice(0, i).trim()
      buf = buf.slice(i + 1)
      if (line) handle(line)
    }
  })
  process.stdin.on('end', () => process.exit(0))
  ensureHttp()
}
