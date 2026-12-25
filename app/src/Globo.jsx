import { useEffect, useRef } from 'react'
import { ALTO, ANCHO, MASCARA } from './mascara.js'
import { COSTAS, ISLAS } from './costas.js'

// Globo de red animado (decoración de la portada): puntos con forma de continentes, conexiones entre
// nodos, rutas de datos que se encienden y anillos con satélites. Dibujo propio en canvas 2D.
// Quieto si se pide reducir movimiento o el equipo tiene pocos núcleos.

const CIAN = [0, 195, 215]
const VIOLETA = [150, 110, 255]
const mezcla = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`

// Tierra real: máscara de 0,5° (ver mascara.js). Un punto del globo (x,y,z) → latitud/longitud → ¿tierra?
const BITS = (() => {
  const bin = atob(MASCARA)
  const out = new Uint8Array(ANCHO * ALTO)
  for (let i = 0; i < out.length; i++) out[i] = (bin.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1
  return out
})()
const RAD = Math.PI / 180
function esTierra(lat, lon) { // grados
  const c = Math.min(ANCHO - 1, Math.max(0, Math.floor(((lon + 180) / 360) * ANCHO)))
  const f = Math.min(ALTO - 1, Math.max(0, Math.floor(((90 - lat) / 180) * ALTO)))
  return BITS[f * ANCHO + c] === 1
}
// lon 0 mira al observador (z), el este queda a la derecha (x)
const aVector = (lat, lon) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)]

// Lista de [lat, lon] a partir de pares int16 (lon, lat) en centésimas de grado.
function decodificar(b64, salto = 1) {
  const bin = atob(b64)
  const buf = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i)
  const dv = new DataView(buf.buffer)
  const out = []
  for (let i = 0, n = 0; i < buf.length; i += 4, n++) {
    if (n % salto) continue
    out.push(aVector(dv.getInt16(i + 2, true) / 100, dv.getInt16(i, true) / 100))
  }
  return out
}

function crearEscena(movil) {
  const total = movil ? 7000 : 15000
  const tierraPts = [], mar = []
  const fi = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < total; i++) {
    const y = 1 - (2 * (i + 0.5)) / total
    const r = Math.sqrt(1 - y * y)
    const th = fi * i
    const x = Math.sin(th) * r, z = Math.cos(th) * r
    const lat = Math.asin(y) / RAD, lon = Math.atan2(x, z) / RAD
    if (esTierra(lat, lon)) tierraPts.push([x, y, z])
    else if (i % 7 === 0) mar.push([x, y, z])
  }
  // contornos reales de continentes e islas, y el centro de las islas más pequeñas
  const costa = decodificar(COSTAS, movil ? 2 : 1)
  const islas = decodificar(ISLAS)
  // nodos: un subconjunto de la tierra (sin la Antártida)
  const nodos = tierraPts.filter((p, i) => i % (movil ? 30 : 45) === 0 && p[1] > -0.8)
  const aristas = []
  for (let i = 0; i < nodos.length; i++) {
    for (let j = i + 1; j < nodos.length; j++) {
      const d = Math.hypot(nodos[i][0] - nodos[j][0], nodos[i][1] - nodos[j][1], nodos[i][2] - nodos[j][2])
      if (d < (movil ? 0.3 : 0.27)) aristas.push([i, j])
    }
  }
  const rutas = []
  for (let k = 0; k < 7; k++) {
    const a = nodos[(Math.random() * nodos.length) | 0]
    let b = nodos[(Math.random() * nodos.length) | 0]
    if (a === b) b = nodos[0]
    rutas.push({ a, b, fase: Math.random(), vel: 0.5 + Math.random() * 0.4 })
  }
  const anillos = [
    { r: 1.22, rx: 1.2, rz: 0.3, vel: 0.35, sat: 0.0 },
    { r: 1.34, rx: 0.6, rz: -0.8, vel: -0.25, sat: 2.1 },
    { r: 1.12, rx: 1.45, rz: 1.1, vel: 0.5, sat: 4.2 },
  ]
  // Sputnik 1 (4 oct. 1957): órbita real de 96,2 min e inclinación de 65,1°, calculada con la
  // hora real del navegador (no una animación acelerada): una vuelta completa cada 96,2 minutos.
  const SPUTNIK = { r: 1.09, inclinacion: 65.1 * RAD, periodoMs: 96.2 * 60 * 1000, epoca: Date.UTC(1957, 9, 4, 19, 28, 34) }
  return { tierraPts, costa, islas, mar, nodos, aristas, rutas, anillos, SPUTNIK }
}

export default function Globo({ dia = false }) {
  const poner = useRef(null)
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.hardwareConcurrency || 4) <= 2
    let escena = crearEscena(window.innerWidth < 700)
    let reducida = window.innerWidth < 700, media = 0, intervalo = 33
    const puntero = { y: 0.5 }
    // paleta: de noche (cian sobre oscuro) o de día (mar azul y tierra clara)
    let PC = CIAN, PV = VIOLETA, CUERPO = ['rgba(10,40,60,0.55)', 'rgba(6,11,18,0.85)']
    let objetivo = 0, desp = 0 // giro extra según el scroll
    let lado = 0, raf = 0, ultimo = 0
    const t0 = performance.now()
    const NIV = 8
    let sprites = null

    // Puntos redondos de borde suave, dibujados una sola vez por nivel de profundidad.
    function crearSprites(dpr) {
      const hacer = (radio, color, alfa) => {
        const lado_ = Math.ceil(radio * 2 + 2)
        const c = document.createElement('canvas')
        c.width = c.height = Math.ceil(lado_ * dpr)
        const g2 = c.getContext('2d')
        g2.scale(dpr, dpr)
        const m = lado_ / 2
        const gr = g2.createRadialGradient(m, m, 0, m, m, radio + 0.6)
        gr.addColorStop(0, rgba(color, alfa)); gr.addColorStop(0.7, rgba(color, alfa)); gr.addColorStop(1, rgba(color, 0))
        g2.fillStyle = gr
        g2.beginPath(); g2.arc(m, m, radio + 0.6, 0, 6.2832); g2.fill()
        return { c, m, w: c.width / dpr }
      }
      const out = { mar: [], tierra: [], costa: [], isla: [] }
      for (let n = 0; n < NIV; n++) {
        const k = n / (NIV - 1)
        out.mar.push(hacer(0.85, PV, 0.18 + 0.3 * k))
        out.tierra.push(hacer(1.25, mezcla(PV, PC, k), 0.3 + 0.6 * k))
        out.costa.push(hacer(0.95, mezcla(PC, [190, 245, 255], k), 0.4 + 0.55 * k))
        out.isla.push(hacer(1.5, mezcla(PC, [210, 250, 255], k), 0.55 + 0.45 * k))
      }
      return out
    }
    const nivel = (z) => Math.min(NIV - 1, Math.max(0, Math.floor(((z + 0.05) / 1.05) * NIV)))
    let dpr_ = 1

    function medir() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      dpr_ = dpr
      sprites = crearSprites(dpr)
      lado = canvas.clientWidth
      canvas.width = canvas.height = Math.round(lado * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dibujar(performance.now())
    }

    function dibujar(ahora) {
      const t = quieto ? 1.2 : (ahora - t0) / 1000
      const R = lado * 0.36, cx = lado / 2, cy = lado / 2
      desp += (objetivo - desp) * 0.12
      // la Tierra gira a su velocidad real: una vuelta completa cada 24 h, según la hora del sistema
      const yaw = 1.2 + (Date.now() / 86400000) * 6.2832 + desp, tilt = 0.42 + (puntero.y - 0.5) * 0.3
      const cy_ = Math.cos(yaw), sy_ = Math.sin(yaw), ct = Math.cos(tilt), st = Math.sin(tilt)
      // gira un punto del globo y devuelve [pantallaX, pantallaY, profundidad]
      const girar = (p, escala = 1) => {
        const x1 = p[0] * cy_ + p[2] * sy_, z1 = -p[0] * sy_ + p[2] * cy_
        const y2 = p[1] * ct - z1 * st, z2 = p[1] * st + z1 * ct
        return [cx + R * escala * x1, cy - R * escala * y2, z2 * escala]
      }
      // solo inclinación (para los anillos, que giran por su cuenta)
      const inclinar = (x, y, z) => {
        const y2 = y * ct - z * st, z2 = y * st + z * ct
        return [cx + R * x, cy - R * y2, z2]
      }

      ctx.clearRect(0, 0, lado, lado)

      // resplandor
      let g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, lado / 2)
      g.addColorStop(0, rgba(PC, 0.3)); g.addColorStop(0.55, rgba(PV, 0.16)); g.addColorStop(1, rgba(PV, 0))
      ctx.fillStyle = g
      ctx.fillRect(0, 0, lado, lado)

      // cuerpo del globo
      g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R)
      g.addColorStop(0, CUERPO[0]); g.addColorStop(1, CUERPO[1])
      ctx.fillStyle = g
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.fill()

      // anillos por detrás
      const anillos = escena.anillos.map((a) => {
        const pts = []
        for (let k = 0; k <= 96; k++) {
          const th = (k / 96) * 6.2832
          let x = Math.cos(th) * a.r, y = 0, z = Math.sin(th) * a.r
          const y1 = y * Math.cos(a.rx) - z * Math.sin(a.rx), z1 = y * Math.sin(a.rx) + z * Math.cos(a.rx)
          y = y1; z = z1
          const x2 = x * Math.cos(a.rz) - y * Math.sin(a.rz), y2 = x * Math.sin(a.rz) + y * Math.cos(a.rz)
          x = x2; y = y2
          const g1 = t * a.vel * 0.8
          pts.push(inclinar(x * Math.cos(g1) + z * Math.sin(g1), y, -x * Math.sin(g1) + z * Math.cos(g1)))
        }
        return pts
      })
      const trazarAnillos = (delante) => {
        anillos.forEach((pts, i) => {
          for (let k = 0; k < pts.length - 1; k++) {
            const p = pts[k], q = pts[k + 1]
            const frente = p[2] >= 0
            if (frente !== delante) continue
            if (!frente && Math.hypot(p[0] - cx, p[1] - cy) < R * 0.99) continue
            ctx.strokeStyle = rgba(mezcla(PC, PV, (i + 1) / 3), 0.12 + 0.3 * ((p[2] / 1.5 + 1) / 2))
            ctx.lineWidth = 1
            ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke()
          }
        })
      }
      trazarAnillos(false)

      // anillo del Sputnik: solo la inclinación real (65,1°), sin la precesión decorativa de los de arriba
      const spPts = []
      {
        const inc = escena.SPUTNIK.inclinacion
        for (let k = 0; k <= 96; k++) {
          const th = (k / 96) * 6.2832
          const x = Math.cos(th) * escena.SPUTNIK.r, z0 = Math.sin(th) * escena.SPUTNIK.r
          spPts.push(inclinar(x, -z0 * Math.sin(inc), z0 * Math.cos(inc)))
        }
      }
      const trazarSputnik = (delante) => {
        for (let k = 0; k < spPts.length - 1; k++) {
          const p = spPts[k], q = spPts[k + 1]
          const frente = p[2] >= 0
          if (frente !== delante) continue
          if (!frente && Math.hypot(p[0] - cx, p[1] - cy) < R * 0.99) continue
          ctx.strokeStyle = `rgba(255,205,110,${0.1 + 0.3 * ((p[2] / 1.5 + 1) / 2)})`
          ctx.lineWidth = 1
          ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke()
        }
      }
      trazarSputnik(false)

      // mar (puntos tenues) y tierra
      // puntos: rotación en línea, sin crear arrays, descartando antes lo que queda detrás
      const pintar = (lista, tipo) => {
        const sp = sprites[tipo]
        for (let i = 0; i < lista.length; i++) {
          const p = lista[i]
          const z1 = -p[0] * sy_ + p[2] * cy_
          const z2 = p[1] * st + z1 * ct
          if (z2 < -0.05) continue
          const spr = sp[nivel(z2)]
          ctx.drawImage(spr.c, cx + R * (p[0] * cy_ + p[2] * sy_) - spr.m, cy - R * (p[1] * ct - z1 * st) - spr.m, spr.w, spr.w)
        }
      }
      pintar(escena.mar, 'mar')
      pintar(escena.tierraPts, 'tierra')
      pintar(escena.costa, 'costa')
      pintar(escena.islas, 'isla')

      // conexiones entre nodos
      const nodosPant = escena.nodos.map((p) => girar(p, 1.002))
      ctx.lineWidth = 0.8
      for (const [i, j] of escena.aristas) {
        const a = nodosPant[i], b = nodosPant[j]
        if (a[2] < 0 || b[2] < 0) continue
        ctx.strokeStyle = rgba(PC, 0.18 + 0.4 * Math.min(a[2], b[2]))
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke()
      }
      for (const s of nodosPant) {
        if (s[2] < 0) continue
        ctx.fillStyle = rgba(PC, 0.12 * s[2])
        ctx.beginPath(); ctx.arc(s[0], s[1], 4.5, 0, 6.2832); ctx.fill()
        ctx.fillStyle = rgba(PC, 0.6 + 0.4 * s[2])
        ctx.beginPath(); ctx.arc(s[0], s[1], 1.7, 0, 6.2832); ctx.fill()
      }

      // rutas de datos: arco sobre la superficie con un pulso que viaja
      for (const r of escena.rutas) {
        const dot = r.a[0] * r.b[0] + r.a[1] * r.b[1] + r.a[2] * r.b[2]
        const om = Math.acos(Math.max(-0.999, Math.min(0.999, dot))), so = Math.sin(om)
        const punto = (u) => {
          const k1 = Math.sin((1 - u) * om) / so, k2 = Math.sin(u * om) / so
          const h = 1 + 0.3 * Math.sin(Math.PI * u)
          return girar([(r.a[0] * k1 + r.b[0] * k2) * h, (r.a[1] * k1 + r.b[1] * k2) * h, (r.a[2] * k1 + r.b[2] * k2) * h])
        }
        ctx.lineWidth = 1
        let prev = punto(0)
        for (let k = 1; k <= 28; k++) {
          const cur = punto(k / 28)
          if (prev[2] > -0.1 && cur[2] > -0.1) {
            ctx.strokeStyle = rgba(PV, 0.12 + 0.28 * Math.max(0, cur[2]))
            ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(cur[0], cur[1]); ctx.stroke()
          }
          prev = cur
        }
        const u = (r.fase + t * r.vel) % 1
        const pp = punto(u)
        if (pp[2] > -0.1) {
          const halo = ctx.createRadialGradient(pp[0], pp[1], 0, pp[0], pp[1], 9)
          halo.addColorStop(0, 'rgba(255,255,255,0.9)'); halo.addColorStop(0.3, rgba(PC, 0.6)); halo.addColorStop(1, rgba(PC, 0))
          ctx.fillStyle = halo
          ctx.beginPath(); ctx.arc(pp[0], pp[1], 9, 0, 6.2832); ctx.fill()
        }
      }

      // borde de la atmósfera
      ctx.lineWidth = 1.2
      ctx.strokeStyle = rgba(mezcla(PC, PV, 0.5), 0.35)
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.stroke()

      trazarAnillos(true)
      trazarSputnik(true)

      // satélites
      escena.anillos.forEach((a, i) => {
        const pts = anillos[i]
        const idx = Math.floor((((t * a.vel * 1.5 + a.sat) % 6.2832) + 6.2832) % 6.2832 / 6.2832 * 96)
        const p = pts[idx]
        if (p[2] < 0 && Math.hypot(p[0] - cx, p[1] - cy) < R) return
        ctx.fillStyle = '#fff'
        ctx.beginPath(); ctx.arc(p[0], p[1], 2.2, 0, 6.2832); ctx.fill()
        ctx.fillStyle = rgba(PC, 0.25)
        ctx.beginPath(); ctx.arc(p[0], p[1], 6, 0, 6.2832); ctx.fill()
      })

      // Sputnik 1: posición real según la hora del sistema (no la velocidad decorativa de arriba)
      {
        const { epoca, periodoMs } = escena.SPUTNIK
        const fase = (((Date.now() - epoca) % periodoMs) + periodoMs) % periodoMs / periodoMs
        const p = spPts[Math.floor(fase * 96)]
        if (!(p[2] < 0 && Math.hypot(p[0] - cx, p[1] - cy) < R)) {
          const halo = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 8)
          halo.addColorStop(0, 'rgba(255,225,140,0.9)'); halo.addColorStop(0.4, 'rgba(255,190,80,0.5)'); halo.addColorStop(1, 'rgba(255,190,80,0)')
          ctx.fillStyle = halo
          ctx.beginPath(); ctx.arc(p[0], p[1], 8, 0, 6.2832); ctx.fill()
          // 4 antenas, como el Sputnik 1 real
          ctx.strokeStyle = 'rgba(255,230,165,0.85)'
          ctx.lineWidth = 0.9
          for (let a = 0; a < 4; a++) {
            const ang = (a / 4) * 6.2832 + 0.4
            ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(ang) * 5, p[1] + Math.sin(ang) * 5); ctx.stroke()
          }
          ctx.fillStyle = '#fff6df'
          ctx.beginPath(); ctx.arc(p[0], p[1], 2.6, 0, 6.2832); ctx.fill()
        }
      }
    }

    function bucle(ahora) {
      raf = requestAnimationFrame(bucle)
      if (ahora - ultimo < intervalo) return // ~30 fotogramas por segundo
      ultimo = ahora
      const t0f = performance.now()
      dibujar(ahora)
      // se adapta al equipo: si cada fotograma tarda demasiado, primero usa la mitad de
      // puntos y, si aun así no llega, baja a ~20 fotogramas por segundo
      media = media ? media * 0.9 + (performance.now() - t0f) * 0.1 : performance.now() - t0f
      if (media > 22) {
        if (!reducida) { escena = crearEscena(true); reducida = true } else intervalo = 50
        media = 0
      }
    }
    const arrancar = () => { if (!quieto && !raf) raf = requestAnimationFrame(bucle) }
    const parar = () => { cancelAnimationFrame(raf); raf = 0 }
    const alMover = (e) => { puntero.y = e.clientY / window.innerHeight }
    const alDesplazar = () => { objetivo = quieto ? 0 : window.scrollY * 0.003 }
    // cambio día/noche: la imagen se apaga un instante, se cambia la paleta y vuelve
    let actual = false, pendiente = 0
    poner.current = (nuevo) => {
      if (nuevo === actual) return
      actual = nuevo
      clearTimeout(pendiente)
      const aplicar = () => {
        if (nuevo) { PC = [235, 246, 255]; PV = [80, 150, 255]; CUERPO = ['rgba(60,150,230,0.7)', 'rgba(14,60,120,0.9)'] }
        else { PC = CIAN; PV = VIOLETA; CUERPO = ['rgba(10,40,60,0.55)', 'rgba(6,11,18,0.85)'] }
        sprites = crearSprites(dpr_)
        dibujar(performance.now())
        canvas.classList.remove('cambia')
      }
      if (quieto) return aplicar()
      canvas.classList.add('cambia')
      pendiente = setTimeout(aplicar, 260)
    }
    const alCambiarVista = () => (document.hidden ? parar() : arrancar())
    // solo anima mientras la portada se ve
    const obs = new IntersectionObserver(([e]) => (e.isIntersecting ? arrancar() : parar()), { threshold: 0 })
    const ro = new ResizeObserver(medir)

    medir()
    obs.observe(canvas)
    ro.observe(canvas)
    window.addEventListener('pointermove', alMover, { passive: true })
    window.addEventListener('scroll', alDesplazar, { passive: true })
    alDesplazar()
    document.addEventListener('visibilitychange', alCambiarVista)
    return () => {
      parar(); obs.disconnect(); ro.disconnect()
      window.removeEventListener('pointermove', alMover)
      window.removeEventListener('scroll', alDesplazar)
      clearTimeout(pendiente); poner.current = null
      document.removeEventListener('visibilitychange', alCambiarVista)
    }
  }, [])

  useEffect(() => { poner.current?.(dia) }, [dia])

  return <canvas ref={ref} className="globo" aria-hidden="true" />
}
