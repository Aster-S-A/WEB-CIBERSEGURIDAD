import { Fragment, useEffect, useRef, useState } from 'react'
import { useT } from './idioma.js'

// **negrita** dentro de un texto plano.
export function Texto({ children }) {
  return children.split('**').map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : <Fragment key={i}>{t}</Fragment>))
}

// Rótulo de área: cada área tiene siempre el mismo color, como una placa de puerta.
export function Placa({ area, texto }) {
  const T = useT()
  return <span className={`placa placa-${area}`}>{texto ?? T.areas[area]}</span>
}

// Todos los títulos (h1, h2, h3 y la frase grande) se "descifran" cada vez que entran en pantalla,
// al bajar o al subir: caracteres al azar que se fijan de izquierda a derecha
// (~0,4 s). El texto real queda en aria-label mientras dura. Se omiten los
// títulos con elementos dentro, los que ya están a la vista al cargar y todo
// si el sistema pide reducir movimiento.
// Efecto de los títulos: 'cascada' (letras que caen) o 'descifrar' (caracteres al azar que se fijan).
const EFECTO = 'cascada'

export function useDescifrar(idioma) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rampa = '.:;-=+*#%&@'
    const estado = new Map()
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        const t = e.target, st = estado.get(t)
        if (!e.isIntersecting) continue
        if (st.primera) { st.primera = false; continue }
        clearInterval(st.timer); clearTimeout(st.timer)
        const final = st.final
        t.setAttribute('aria-label', final)
        if (EFECTO === 'cascada') {
          // cada letra cae desde arriba y aparece, una tras otra de izquierda a derecha
          t.textContent = ''
          let n = 0
          final.split(' ').forEach((palabra, w, todas) => {
            const p = document.createElement('span')
            p.className = 'palabra'
            for (const c of palabra) {
              const l = document.createElement('span')
              l.className = 'letra'
              l.textContent = c
              l.style.animationDelay = `${n++ * 28}ms`
              p.append(l)
            }
            t.append(p)
            if (w < todas.length - 1) { t.append(' '); n++ }
          })
          st.timer = setTimeout(() => { t.textContent = final; t.removeAttribute('aria-label') }, n * 28 + 450)
          continue
        }
        let fijas = 0
        st.timer = setInterval(() => {
          fijas += 2
          if (fijas >= final.length) {
            clearInterval(st.timer)
            t.textContent = final
            t.removeAttribute('aria-label')
            return
          }
          t.textContent = final.slice(0, fijas) + [...final.slice(fijas)].map((c) => (c === ' ' ? ' ' : rampa[(Math.random() * rampa.length) | 0])).join('')
        }, 40)
      }
    }, { rootMargin: '0px 0px -12% 0px' })
    for (const t of document.querySelectorAll('h1, h2, h3, .gran-frase p')) {
      if (t.closest('.que-es')) continue // el texto de «Ciberseguridad en un minuto» y sus cinco pilares no se descifran
      if (t.tagName === 'H3' && t.closest('#practicas, #avisar')) continue // subtítulos de buenas prácticas y de incidentes
      if (![...t.childNodes].every((n) => n.nodeType === 3)) continue
      estado.set(t, { final: t.textContent, primera: t.getBoundingClientRect().top < window.innerHeight })
      io.observe(t)
    }
    return () => {
      io.disconnect()
      for (const [t, st] of estado) { clearInterval(st.timer); clearTimeout(st.timer); t.textContent = st.final; t.removeAttribute('aria-label') }
    }
  }, [idioma])
}

// Rótulo de sección: título a la izquierda, contenido a la derecha (en pantallas anchas).
export function Seccion({ id, titulo, intro, ancha, aparte, children }) {
  return (
    <section id={id} className={`seccion${ancha ? ' seccion-ancha' : ''}`} aria-labelledby={`${id}-t`}>
      <div className="seccion-cab">
        <h2 id={`${id}-t`}>{titulo}</h2>
        {intro && <p className="intro">{intro}</p>}
        {aparte}
      </div>
      <div className="seccion-cuerpo">{children}</div>
    </section>
  )
}

export function Acciones({ dia, alternar, idioma, cambiarIdioma, clase }) {
  const T = useT()
  return (
    <div className={`acciones ${clase}`}>
      <button type="button" className="modo-mundo" onClick={alternar}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {dia
            ? <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>}
        </svg>
        {dia ? T.modo.noche : T.modo.dia}
      </button>
      <button type="button" className="modo-mundo" onClick={cambiarIdioma} lang={idioma === 'es' ? 'en' : 'es'} aria-label={T.idioma.aria}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
        {T.idioma.boton}
      </button>
    </div>
  )
}

export function Menu({ dia, alternar, idioma, cambiarIdioma }) {
  const T = useT()
  const [activa, setActiva] = useState('')
  const lista = useRef(null)
  // en móvil la fila se desplaza: mantiene a la vista el enlace de la sección activa
  useEffect(() => {
    const c = lista.current
    const a = c?.querySelector('[aria-current="true"]')
    if (!a || c.scrollWidth <= c.clientWidth) return
    const x = a.getBoundingClientRect().left - c.getBoundingClientRect().left + c.scrollLeft
    c.scrollTo({ left: x - (c.clientWidth - a.offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [activa])
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActiva(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    T.menu.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [T])
  return (
    <nav className="menu" aria-label={T.menuAria}>
      <div className="menu-enlaces" ref={lista}>
      {T.menu.map(([id, texto]) => (
        <a key={id} href={`#${id}`} aria-current={activa === id ? 'true' : undefined} className={id === 'avisar' ? 'menu-contacto' : undefined}>
          {texto}
        </a>
      ))}
      </div>
      <Acciones dia={dia} alternar={alternar} idioma={idioma} cambiarIdioma={cambiarIdioma} clase="modo-menu" />
    </nav>
  )
}

export function Pie({ fecha }) {
  const T = useT()
  return (
    <footer className="pie">
      <p>{T.pie} {fecha}</p>
    </footer>
  )
}
