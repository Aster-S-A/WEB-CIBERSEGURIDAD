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
    let celda, cols, filas, celdas, raf, ultimo = 0, t0 = performance.now()

    function medir() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const ancho = window.innerWidth
      const alto = window.innerHeight
      canvas.width = Math.round(ancho * dpr)
      canvas.height = Math.round(alto * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      celda = ancho < 700 ? 22 : 18
      cols = Math.ceil(ancho / celda)
      filas = Math.ceil(alto / celda)
      celdas = Array.from({ length: cols * filas }, () => ({
        g: GLIFOS[(Math.random() * GLIFOS.length) | 0],
        f: Math.random() * 6.28,
      }))
      ctx.font = `${celda - 5}px "Ubuntu Mono", ui-monospace, monospace`
      ctx.textBaseline = 'top'
      dibujar(performance.now())
    }

    function dibujar(ahora) {
      const t = quieto ? 0 : (ahora - t0) / 1000
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let j = 0; j < filas; j++) {
        for (let i = 0; i < cols; i++) {
          const c = celdas[j * cols + i]
          if (!quieto && Math.random() < 0.0015) c.g = GLIFOS[(Math.random() * GLIFOS.length) | 0]
          const x = i * celda, y = j * celda
          let a = 0.05 + 0.08 * (0.5 + 0.5 * Math.sin(t * 0.7 + i * 0.17 + j * 0.11 + c.f))
          const d = Math.hypot(x - puntero.x, y - puntero.y)
          if (d < 150) {
            const k = 1 - d / 150
            a += 0.7 * k * k
            ctx.fillStyle = `rgba(0,195,215,${a})`
          } else {
            ctx.fillStyle = `rgba(110,150,185,${a})`
          }
          ctx.fillText(c.g, x, y)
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
