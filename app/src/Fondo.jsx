import { useEffect, useRef } from 'react'

// Campo de caracteres de fondo (binario y hexadecimal). Se ilumina de cian cerca del puntero.
// Es solo decoración: aria-hidden, sin movimiento si se pide «reducir movimiento»
// y también en equipos con pocos núcleos.
const GLIFOS = '0101010101ABCDEF<>/{}#$%'.split('')

export default function Fondo() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.hardwareConcurrency || 4) <= 2
    const puntero = { x: -999, y: -999 }
    const NIV = 14
    let celda, cols, filas, glifo, fase, atlas, raf, ultimo = 0, t0 = performance.now()

    // Cada carácter se dibuja una sola vez por color y nivel de brillo; luego solo se copia.
    function crearAtlas(dpr) {
      const lado = Math.ceil(celda * dpr)
      const g = []
      for (const col of ['110,150,185', '0,195,215']) {
        const niveles = []
        for (let n = 0; n < NIV; n++) {
          const a = col.startsWith('0') ? 0.1 + 0.9 * (n / (NIV - 1)) : 0.04 + 0.2 * (n / (NIV - 1))
          const fila = []
          for (const ch of GLIFOS) {
            const c = document.createElement('canvas')
            c.width = c.height = lado
            const x = c.getContext('2d')
            x.scale(dpr, dpr)
            x.font = `${celda - 5}px "Ubuntu Mono", ui-monospace, monospace`
            x.textBaseline = 'top'
            x.fillStyle = `rgba(${col},${a})`
            x.fillText(ch, 0, 0)
            fila.push(c)
          }
          niveles.push(fila)
        }
        g.push(niveles)
      }
      return g
    }

    function medir() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const ancho = window.innerWidth
      const alto = window.innerHeight
      canvas.width = Math.round(ancho * dpr)
      canvas.height = Math.round(alto * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // la celda crece con la ventana para no multiplicar el trabajo en pantallas anchas
      celda = ancho < 700 ? 22 : Math.max(18, Math.round(ancho / 110))
      cols = Math.ceil(ancho / celda)
      filas = Math.ceil(alto / celda)
      glifo = Uint8Array.from({ length: cols * filas }, () => (Math.random() * GLIFOS.length) | 0)
      fase = Float32Array.from({ length: cols * filas }, () => Math.random() * 6.28)
      atlas = crearAtlas(dpr)
      dibujar(performance.now())
    }

    function dibujar(ahora) {
      const t = quieto ? 0 : (ahora - t0) / 1000
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const lado = celda
      for (let j = 0; j < filas; j++) {
        const y = j * lado
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i
          if (!quieto && Math.random() < 0.0015) glifo[k] = (Math.random() * GLIFOS.length) | 0
          const x = i * lado
          const base = 0.5 + 0.5 * Math.sin(t * 0.7 + i * 0.17 + j * 0.11 + fase[k])
          const dx = x - puntero.x, dy = y - puntero.y
          const d2 = dx * dx + dy * dy
          let color = 0, n = Math.round(base * (NIV - 1))
          if (d2 < 22500) {
            const f = 1 - Math.sqrt(d2) / 150
            color = 1
            n = Math.min(NIV - 1, Math.round((0.15 * base + 0.85 * f * f) * (NIV - 1)))
          }
          ctx.drawImage(atlas[color][n][glifo[k]], x, y, lado, lado)
        }
      }
    }

    function bucle(ahora) {
      raf = requestAnimationFrame(bucle)
      if (ahora - ultimo < 40) return // ~25 fotogramas por segundo
      ultimo = ahora
      dibujar(ahora)
    }
    function arrancar() { if (!quieto && !raf) raf = requestAnimationFrame(bucle) }
    function parar() { cancelAnimationFrame(raf); raf = 0 }
    const alMover = (e) => { puntero.x = e.clientX; puntero.y = e.clientY }
    const alSalir = () => { puntero.x = puntero.y = -999 }
    const alCambiarVista = () => (document.hidden ? parar() : arrancar())

    medir()
    arrancar()
    // los caracteres se dibujan una vez: se regeneran cuando la fuente está lista
    document.fonts?.load('1em "Ubuntu Mono"').then(medir).catch(() => {})
    window.addEventListener('resize', medir)
    window.addEventListener('pointermove', alMover, { passive: true })
    document.addEventListener('pointerleave', alSalir)
    document.addEventListener('visibilitychange', alCambiarVista)
    return () => {
      parar()
      window.removeEventListener('resize', medir)
      window.removeEventListener('pointermove', alMover)
      document.removeEventListener('pointerleave', alSalir)
      document.removeEventListener('visibilitychange', alCambiarVista)
    }
  }, [])

  return <canvas ref={ref} className="fondo" aria-hidden="true" />
}
