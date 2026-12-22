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
    let celda, cols, filas, glifo, nivel, iluminadas = [], atlas, raf, ultimo = 0, t0 = performance.now()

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

    function pintarCelda(i, j, color, n) {
      const k = j * cols + i
      ctx.clearRect(i * celda, j * celda, celda, celda)
      ctx.drawImage(atlas[color][n][glifo[k]], i * celda, j * celda, celda, celda)
    }

    // Se dibuja entero una sola vez. Después solo se repintan las celdas que cambian
    // (unas pocas parpadean al azar y las que rodean al puntero), no la pantalla completa.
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
      nivel = Uint8Array.from({ length: cols * filas }, () => 1 + ((Math.random() * 5) | 0))
      iluminadas = []
      atlas = crearAtlas(dpr)
      for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) pintarCelda(i, j, 0, nivel[j * cols + i])
    }

    function actualizar() {
      // 1) parpadeo: unas pocas celdas cambian de carácter y de brillo
      const n = Math.max(12, (cols * filas * 0.01) | 0)
      for (let q = 0; q < n; q++) {
        const k = (Math.random() * cols * filas) | 0
        glifo[k] = (Math.random() * GLIFOS.length) | 0
        nivel[k] = 1 + ((Math.random() * 5) | 0)
        pintarCelda(k % cols, (k / cols) | 0, 0, nivel[k])
      }
      // 2) resplandor del puntero: apaga el anterior y enciende el nuevo
      for (const k of iluminadas) pintarCelda(k % cols, (k / cols) | 0, 0, nivel[k])
      iluminadas = []
      if (puntero.x < -100) return
      const r = 150
      const i0 = Math.max(0, Math.floor((puntero.x - r) / celda)), i1 = Math.min(cols - 1, Math.ceil((puntero.x + r) / celda))
      const j0 = Math.max(0, Math.floor((puntero.y - r) / celda)), j1 = Math.min(filas - 1, Math.ceil((puntero.y + r) / celda))
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          const dx = i * celda - puntero.x, dy = j * celda - puntero.y
          const d2 = dx * dx + dy * dy
          if (d2 >= r * r) continue
          const f = 1 - Math.sqrt(d2) / r
          const k = j * cols + i
          pintarCelda(i, j, 1, Math.min(NIV - 1, Math.round((0.1 + 0.9 * f * f) * (NIV - 1))))
          iluminadas.push(k)
        }
      }
    }

    function bucle(ahora) {
      raf = requestAnimationFrame(bucle)
      if (ahora - ultimo < 50) return // ~20 fotogramas por segundo
      ultimo = ahora
      actualizar()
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
