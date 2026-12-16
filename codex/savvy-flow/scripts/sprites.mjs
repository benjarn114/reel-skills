// Mascota de Codex (la nube con cara >_) en pixel art, sobre la grilla de 30×28 del cangrejo de
// savvy-progress (claude-kit de johnnyvizz, MIT): mismos disfraces, colores y animaciones por nivel.
// Lo usan el panel (navegador) y el servidor (ícono de la skill).

export const TIER_COLOR = { fable: '#7F77DD', heavy: '#D85A30', careful: '#BA7517', medium: '#378ADD', light: '#1D9E75', other: '#888780' }
export const colorOf = tier => TIER_COLOR[tier] ?? '#888780'

const INK = '#1F1E1D'
// Del ícono de Codex: lila arriba, azul abajo, cara blanca.
const C = { L: '#B9ABF8', H: '#ECE8FF', M: '#8190F8', B: '#5A57F2', D: '#3E33E0', W: '#F4F5FF' }

const stamp = (f, x, y, rows, map, cls) =>
  rows.forEach((row, dy) => [...row].forEach((ch, dx) => map[ch] && f(x + dx, y + dy, 1, 1, map[ch], cls)))

const PUFF = ['.mm.', 'mmmm', '.mm.']

// La nube ocupa el lugar del cuerpo del cangrejo (y 10–21) para que los gorros calcen igual.
// `armFront` sube la manito de adelante; `armCls` la hace viajar con lo que sostiene.
const body = (f, armFront = 0, armCls) => {
  stamp(f, 6, 10, [
    '...LLLL..LLLLL....',
    '..LLHHLLLLLLLLLLL.',
    '.LLHLLLLLLLLLLLLLL',
    'MMMMMMMMMMMMMMMMMM',
    'MMMMMMMMMMMMMMMMMM',
    '.MMMMMMMMMMMMMMMMM',
    'MMMMMMMMMMMMMMMMM.',
    'BBBBBBBBBBBBBBBBBB',
    'BBBBBBBBBBBBBBBBBB',
    '.BBBBBBBBBBBBBBBB.',
    '.DDDDDDDDDDDDDDDD.',
    '.DDDDDDD..DDDDDDD.',
  ], C)
  stamp(f, 2, 14, PUFF, { m: C.M })
  stamp(f, 24, 14 + armFront, PUFF, { m: C.M }, armCls)
  stamp(f, 9, 13, ['ww..', '.ww.', '..ww', '.ww.', 'ww..'], { w: C.W })
  f(15, 17, 5, 1, C.W)
  f(7, 22, 2, 3, C.D, 'la'); f(17, 22, 2, 3, C.D, 'la')
  f(11, 22, 2, 3, C.D, 'lb'); f(21, 22, 2, 3, C.D, 'lb')
}

// CSS puro: los períodos dividen un segundo, así el redibujado de cada segundo los reinicia en fase.
export const MASCOT_CSS = `
.run .la{animation:st .5s steps(1) infinite}.run .lb{animation:st .5s steps(1) infinite -.25s}
.run .bd{animation:bob .5s steps(1) infinite -.125s}
.run g{transform-box:fill-box}
@keyframes st{50%{transform:translateY(-1px)}}@keyframes bob{50%{transform:translateY(1px)}}
.c-fable.run{animation:float 1s ease-in-out infinite}
.c-fable.run .la,.c-fable.run .lb,.c-fable.run .bd{animation:none}
.c-fable.run .ant{animation:blink 1s steps(1) infinite}
.c-fable.run .star{animation:blink .5s steps(1) infinite -.25s}
@keyframes float{50%{transform:translateY(-2px)}}@keyframes blink{50%{opacity:.15}}
.c-heavy.run .it{animation:scan 1s steps(1) infinite}
.c-heavy.run .gl{animation:blink 1s steps(1) infinite -.5s}
@keyframes scan{25%{transform:translate(-1px,1px)}50%{transform:translate(-2px,2px)}75%{transform:translate(-1px,1px)}}
.c-careful.run .it{transform-origin:100% 100%;animation:twist .5s ease-in-out infinite}
@keyframes twist{50%{transform:rotate(-35deg)}}
.c-medium.run .pan{transform-origin:0 50%;animation:tilt 1s ease-in-out infinite}
.c-medium.run .egg{animation:flip 1s ease-in-out infinite}
@keyframes tilt{20%,40%{transform:rotate(-12deg)}}@keyframes flip{30%{transform:translateY(-5px) scaleY(-1)}60%{transform:translateY(0)}}
.c-light.run .la{animation-duration:.25s}.c-light.run .lb{animation-duration:.25s;animation-delay:-.125s}
.c-light.run .flag{transform-origin:0 50%;animation:wave .25s steps(1) infinite}
@keyframes wave{50%{transform:skewY(-12deg) scaleX(.85)}}
.c-explore.run .it{transform-origin:50% 100%;animation:fence .5s ease-in-out infinite}
@keyframes fence{50%{transform:rotate(25deg)}}
@media (prefers-reduced-motion: reduce){.run,.run g{animation:none!important}}`

const COSTUMES = {
  // Fable: astronauta en un casco de vidrio; flota en vez de caminar, titilan la antena y la estrella.
  fable: (f, t) => {
    body(f)
    f(6, 7, 18, 1, '#E6E8EE'); f(5, 8, 1, 14, '#E6E8EE'); f(24, 8, 1, 14, '#E6E8EE'); f(6, 22, 18, 1, '#C9CCD2')
    f(6, 8, 18, 14, 'rgba(169,214,245,.32)'); f(8, 9, 2, 1, '#fff'); f(8, 10, 1, 2, '#fff')
    f(14, 4, 2, 3, '#C9CCD2'); f(14, 2, 2, 2, t, 'ant'); f(13, 18, 4, 2, t)
    f(27, 3, 1, 3, '#F5C542', 'star'); f(26, 4, 3, 1, '#F5C542', 'star')
  },
  // Heavy: detective con gorro de cazador; la lupa barre y brilla.
  heavy: (f, t) => {
    body(f, -4, 'it')
    stamp(f, 6, 3, ['......bbbbbb......', '....bbcbbcbbbb....', '...bbbbbbbbbbbb...', '..bcbbcbbcbbcbbb..', '.bbbbbbbbbbbbbbbb.', 'dddddddddddddddddd'], { b: '#7A4A26', c: '#A0703F', d: '#5A3519' })
    f(6, 9, 18, 1, t)
    stamp(f, 23, 1, ['.kkk.', 'k...k', 'k...k', 'k...k', '.kkk.'], { k: '#3A3A3C' }, 'it')
    f(24, 2, 3, 3, 'rgba(169,214,245,.7)', 'it'); f(25, 6, 1, 4, '#7A4A26', 'it'); f(24, 2, 1, 1, '#fff', 'gl')
  },
  // Careful: ingeniero con casco de obra; la llave gira un tornillo.
  careful: (f, t) => {
    body(f)
    stamp(f, 6, 4, ['.....yyyyyyyy.....', '...yyyyyhhyyyyy...', '..yyyyyyhhyyyyyy..', '..yyyyyyhhyyyyyy..', '.yyyyyyyhhyyyyyyy.', 'dddddddddddddddddd'], { y: '#F5C542', h: '#FBE08A', d: '#C99A1E' })
    f(13, 5, 4, 2, t)
    stamp(f, 0, 10, ['.s.s', 'sss.', '.s..', '.s..'], { s: '#8E929A' }, 'it')
  },
  // Medium: chef; da vuelta el omelette en la sartén.
  medium: (f, t) => {
    body(f, -4, 'pan')
    stamp(f, 6, 0, ['........lll.......', '.......lllll......', '.wwwwgwwwwwwgwwwww', 'wwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwww', 'wwwwwgwwwwwggwwwww', '.wwwwgwwwwwggwwwww', '.dddbbbbbbbbbbbbb.', '.dddbbbbbbbbbbbbb.', '.dddbbbbbbbbbbbbb.'], { w: '#F4F3EE', l: '#F7F6F2', g: '#D2D1C8', b: t, d: '#B45F43' })
    f(22, 8, 7, 2, '#4A4A48', 'pan'); f(26, 10, 1, 1, '#4A4A48', 'pan'); f(24, 7, 3, 1, '#F5B731', 'egg')
  },
  // Light: piloto con casco; corre al doble de ritmo y flamea la bandera a cuadros.
  light: (f, t) => {
    body(f, -4)
    stamp(f, 6, 5, ['....rrrrrrrrrr....', '..rrrrrrwwrrrrrr..', '.rrrrrrrwwrrrrrrr.', '.rrrrrrrwwrrrrrrr.', '.rrrrrrrwwrrrrrrr.', '.kkkkkkkkkkkkkkkkr'], { r: t, w: '#F8F6F1', k: INK })
    f(25, 1, 1, 9, '#8E929A')
    stamp(f, 26, 1, ['wkwk', 'kwkw', 'wkwk'], { w: '#F8F6F1', k: INK }, 'flag')
  },
  // Explore (el rol `explorer` de Codex): pirata que explora el código; esgrime el sable.
  explore: f => {
    body(f)
    stamp(f, 5, 3, ['.kk..............kk.', '.kkk....kkkk....kkk.', '..kkkkkkkwwkkkkkkk..', '..kkkkkkkkkkkkkkkk..', '.gggggggggggggggggg.'], { k: '#55514C', w: '#F8F6F1', g: '#F5C542' })
    f(7, 11, 11, 1, INK); f(18, 11, 4, 3, INK)
    f(27, 6, 1, 9, '#C9CCD2', 'it'); f(26, 15, 3, 1, '#7A4A26', 'it')
  },
  other: f => body(f),
}

export const BOX = 30

// Cuerpo y objetos van dentro de `bd`, así el objeto acompaña el rebote y suma su propio
// movimiento; las patitas quedan afuera y caminan solas.
export function mascot(x, y, costume, dim = false, isWalking = false, scale = 1.1) {
  const groups = new Map([['bd', []]])
  const f = (cx, cy, w, h, c, cls = 'bd') => {
    if (!groups.has(cls)) groups.set(cls, [])
    groups.get(cls).push(`<rect x="${cx}" y="${cy}" width="${w}" height="${h}" fill="${c}"/>`)
  }
  ;(COSTUMES[costume] ?? COSTUMES.other)(f, colorOf(costume))
  const group = cls => `<g class="${cls}">${(groups.get(cls) ?? []).join('')}</g>`
  const props = [...groups.keys()].filter(k => !['bd', 'la', 'lb'].includes(k))
  return `<g transform="translate(${x},${y}) scale(${scale})" opacity="${dim ? 0.45 : 1}" shape-rendering="crispEdges"><g class="c-${costume}${isWalking ? ' run' : ''}"><g class="bd">${groups.get('bd').join('')}${props.map(group).join('')}</g>${group('la')}${group('lb')}</g></g>`
}

export const iconSvg = (costume = 'other', size = 64) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${Math.round((size * 28) / 30)}" viewBox="0 0 30 28">${mascot(0, 0, costume, false, false, 1)}</svg>`

// --- Barra de arriba: la misma de savvy-progress, con relleno de píxeles que titilan.

const ACCENT = '#8f8cf4'
const DONE = '#5fbf8f'
const H = 22
const BAR_H = 16
const CELL = 3
const MASCOT_W = 26
export const FONT = "-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',sans-serif"

export const xml = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const charEm = ch => (/[\s.,:;'|!il1()[\]]/.test(ch) ? 0.3 : /[A-Z@%mw]/.test(ch) ? 0.72 : 0.56)
const textWidth = (s, size) => [...s].reduce((w, ch) => w + charEm(ch) * size, 0)
const fitText = (s, size, maxW) => {
  if (textWidth(s, size) <= maxW) return s
  let out = [...s]
  while (out.length > 1 && textWidth(out.join('') + '…', size) > maxW) out.pop()
  return out.join('') + '…'
}
// Ruido determinista, para que el tramado no tiemble entre redibujados.
const noise = (x, y) => {
  const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
  return s - Math.floor(s)
}

export const ratio = f => (f.isFinished ? 1 : f.total ? f.done / f.total : 0)
export const label = f => {
  if (f.isFinished) return 'Listo'
  if (f.phase === 'plan') return 'Plan'
  if (f.phase === 'design') return 'Diseño'
  const count = f.total ? `${f.done}/${f.total}` : `${f.running} trabajando`
  return `${f.phase === 'review' ? 'Revisión' : 'Tareas'} ${count}`
}

export function bandSvg(f, W, isWorking) {
  const title = fitText(f.title, 13, Math.max(60, W * 0.4))
  const BAR_X = Math.round(16 + textWidth(title, 13) + 12)
  const BAR_W = Math.max(60, W - BAR_X - 46 - MASCOT_W)
  const color = f.isFinished ? DONE : ACCENT
  const y0 = (H - BAR_H) / 2
  const fillW = Math.round(BAR_W * ratio(f))
  const runW = f.total ? Math.round((BAR_W * Math.min(f.total, f.done + f.running)) / f.total) : 0
  const cols = Math.floor(fillW / CELL)
  const rows = Math.floor(BAR_H / CELL)
  const dots = []
  for (let c = 0; c < cols; c++) {
    const density = 0.35 + 0.6 * Math.pow(c / Math.max(1, cols), 1.2)
    for (let r = 0; r < rows; r++) if (noise(c, r) < density) dots.push(`<rect class="t${Math.floor(noise(r, c) * 4)}" x="${c * CELL + 1}" y="${r * CELL + 1}" width="2" height="2"/>`)
  }
  // Entregado a un worker pero todavía no aceptado: una segunda capa tenue.
  const faint = []
  for (let c = cols; c < Math.floor(runW / CELL); c++)
    for (let r = 0; r < rows; r++) if (noise(c + 7, r + 3) < 0.2) faint.push(`<rect class="t${Math.floor(noise(r + 5, c) * 4)}" x="${c * CELL + 1}" y="${r * CELL + 1}" width="1.7" height="1.7"/>`)
  const ticks = []
  for (let i = 1; i < f.total; i++) {
    const x = Math.round((BAR_W * i) / f.total)
    if (x > fillW + 4) ticks.push(`<rect x="${x}" y="${BAR_H / 2 - 4}" width="1.5" height="8" rx="0.75"/>`)
  }
  const text = label(f)
  const pillW = Math.round(18 + text.length * 6.6)
  const pillX = Math.max(0, Math.min(BAR_W - pillW, fillW - pillW))
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<style>
.t{fill:#1f1f1f}.m{fill:#8a8a8a}.k{fill:#e4e4e2}.tk{fill:#b4b4b0}
@media (prefers-color-scheme: dark){.t{fill:#ececec}.m{fill:#9a9a9a}.k{fill:#2c2c2c}.tk{fill:#5a5a5a}}
.t0,.t1,.t2,.t3{animation:tw ${f.isFinished ? 3.2 : 2.2}s ease-in-out infinite}
.t1{animation-duration:${f.isFinished ? 3.8 : 2.8}s;animation-delay:-.7s}.t2{animation-duration:${f.isFinished ? 4.4 : 1.9}s;animation-delay:-1.3s}.t3{animation-duration:${f.isFinished ? 3.5 : 3.3}s;animation-delay:-.4s}
@keyframes tw{0%,100%{opacity:1}50%{opacity:${f.isFinished ? 0.8 : 0.3}}}
@media (prefers-reduced-motion: reduce){.t0,.t1,.t2,.t3{animation:none}}
</style>
<defs><clipPath id="c"><rect x="0" y="0" width="${BAR_W}" height="${BAR_H}" rx="${BAR_H / 2}"/></clipPath></defs>
<circle cx="5" cy="${H / 2}" r="4" fill="${color}"/>
<text class="t" x="16" y="${H / 2 + 4.5}" font-family="${FONT}" font-size="13" font-weight="500">${xml(title)}</text>
<g transform="translate(${BAR_X},${y0})">
<rect class="k" width="${BAR_W}" height="${BAR_H}" rx="${BAR_H / 2}"/>
<g clip-path="url(#c)"><g fill="${color}">${dots.join('')}</g><g fill="${color}" opacity="0.45">${faint.join('')}</g><g class="tk">${ticks.join('')}</g></g>
<rect x="${pillX}" width="${pillW}" height="${BAR_H}" rx="${BAR_H / 2}" fill="${color}"/>
<text x="${pillX + pillW / 2}" y="${BAR_H / 2 + 4}" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="600" fill="#ffffff">${xml(text)}</text>
</g>
<text class="m" x="${W - MASCOT_W - 6}" y="${H / 2 + 4.5}" text-anchor="end" font-family="${FONT}" font-size="12.5" font-variant-numeric="tabular-nums">${Math.round(ratio(f) * 100)}%</text>
${mascot(W - MASCOT_W + 1, 0, 'other', false, isWorking, 0.8)}
</svg>`
}
