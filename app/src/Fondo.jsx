import { useEffect, useRef } from 'react'

// Campo de caracteres de fondo (binario y hexadecimal). Se ilumina de cian cerca del puntero.
// Como en el virus Cascade (1987): cada tanto una letra se suelta de su sitio, cae acelerando
// y se amontona abajo; los montones se van deshaciendo solos.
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
    let celda, cols, filas, glifo, nivel, estado, monton, caidas = [], iluminadas = [], atlas, raf, ultimo = 0, t0 = performance.now()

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

    // estado de cada celda: 0 normal, 2 montón de letras caídas, 3 hueco (la letra se soltó)
    function restaurar(k) {
      const i = k % cols, j = (k / cols) | 0
      if (estado[k] === 2) pintarCelda(i, j, 1, 6)
      else if (estado[k] === 3) ctx.clearRect(i * celda, j * celda, celda, celda)
      else pintarCelda(i, j, 0, nivel[k])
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
      estado = new Uint8Array(cols * filas)
      monton = new Uint8Array(cols)
      caidas = []
      iluminadas = []
      atlas = crearAtlas(dpr)
      for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) pintarCelda(i, j, 0, nivel[j * cols + i])
    }

    function cascada() {
      const tope = Math.max(3, Math.min(10, Math.round(filas * 0.16)))
      // una letra nueva se suelta (en la parte alta, lejos de los montones)
      if (caidas.length < 30 && Math.random() < 0.5) {
        const i = (Math.random() * cols) | 0
        const j = (Math.random() * filas * 0.7) | 0
        const k = j * cols + i
        if (estado[k] === 0) caidas.push({ i, j: j + 0, v: 0.05, k0: k, g: glifo[k] })
      }
      // las que caen aceleran; al llegar al montón de su columna se quedan
      for (let q = caidas.length - 1; q >= 0; q--) {
        const c = caidas[q]
        const jPrev = Math.floor(c.j)
        c.v = Math.min(c.v + 0.05, 1.8)
        c.j += c.v
        const suelo = filas - 1 - monton[c.i]
        // la celda que deja: si es la de origen queda hueco; si no, vuelve a verse lo que había
        const kPrev = jPrev * cols + c.i
        if (kPrev === c.k0) { estado[kPrev] = 3; ctx.clearRect(c.i * celda, jPrev * celda, celda, celda) } else restaurar(kPrev)
        if (c.j >= suelo) {
          caidas.splice(q, 1)
          if (monton[c.i] >= tope || suelo < 0) continue
          const k = suelo * cols + c.i
          glifo[k] = c.g; estado[k] = 2; monton[c.i]++
          pintarCelda(c.i, suelo, 1, 6)
        } else {
          const jn = Math.floor(c.j), k = jn * cols + c.i
          if (jn !== jPrev) { ctx.clearRect(c.i * celda, jn * celda, celda, celda); ctx.drawImage(atlas[1][9][c.g], c.i * celda, jn * celda, celda, celda) }
          else { ctx.clearRect(c.i * celda, jPrev * celda, celda, celda); ctx.drawImage(atlas[1][9][c.g], c.i * celda, jPrev * celda, celda, celda) }
        }
      }
      // los montones se deshacen poco a poco (por arriba)
      if (Math.random() < 0.18) {
        const i = (Math.random() * cols) | 0
        if (monton[i] > 0) {
          const k = (filas - monton[i]) * cols + i
          monton[i]--; estado[k] = 3
          ctx.clearRect(i * celda, (filas - 1 - monton[i]) * celda, celda, celda)
        }
      }
    }

    function actualizar() {
      // 1) parpadeo: unas pocas celdas cambian de carácter y de brillo
      const n = Math.max(12, (cols * filas * 0.01) | 0)
      for (let q = 0; q < n; q++) {
        const k = (Math.random() * cols * filas) | 0
        if (estado[k] === 2) continue
        estado[k] = 0
        glifo[k] = (Math.random() * GLIFOS.length) | 0
        nivel[k] = 1 + ((Math.random() * 5) | 0)
        pintarCelda(k % cols, (k / cols) | 0, 0, nivel[k])
      }
      cascada()
      // 2) resplandor del puntero: apaga el anterior y enciende el nuevo
      for (const k of iluminadas) restaurar(k)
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
