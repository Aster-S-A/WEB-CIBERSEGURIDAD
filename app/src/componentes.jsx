import logo from './assets/logo-aster.webp'
import { Fragment, useEffect, useRef, useState } from 'react'
import { AREAS, MENU } from './datos.js'

// **negrita** dentro de un texto plano.
export function Texto({ children }) {
  return children.split('**').map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : <Fragment key={i}>{t}</Fragment>))
}

// Rótulo de área: cada área tiene siempre el mismo color, como una placa de puerta.
export function Placa({ area, texto }) {
  return <span className={`placa placa-${area}`}>{texto ?? AREAS[area]}</span>
}

// Todos los títulos (h1, h2, h3 y la frase grande) se "descifran" cada vez que entran en pantalla,
// al bajar o al subir: caracteres al azar que se fijan de izquierda a derecha
// (~0,4 s). El texto real queda en aria-label mientras dura. Se omiten los
// títulos con elementos dentro, los que ya están a la vista al cargar y todo
// si el sistema pide reducir movimiento.
export function useDescifrar() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rampa = '.:;-=+*#%&@'
    const estado = new Map()
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        const t = e.target, st = estado.get(t)
        if (!e.isIntersecting) continue
        if (st.primera) { st.primera = false; continue }
        clearInterval(st.timer)
        const final = st.final
        let fijas = 0
        t.setAttribute('aria-label', final)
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
      if (![...t.childNodes].every((n) => n.nodeType === 3)) continue
      estado.set(t, { final: t.textContent, primera: t.getBoundingClientRect().top < window.innerHeight })
      io.observe(t)
    }
    return () => {
      io.disconnect()
      for (const [t, st] of estado) { clearInterval(st.timer); t.textContent = st.final; t.removeAttribute('aria-label') }
    }
  }, [])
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

export function Menu() {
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
    MENU.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])
  return (
    <nav className="menu" aria-label="Secciones">
      <a className="menu-marca" href="#inicio" aria-label="Inicio: Equipo de Ciberseguridad de ASTER S.A.">
        <img src={logo} width="860" height="304" alt="" />
        <span>Equipo de Ciberseguridad<span>de ASTER S.A.</span></span>
      </a>
      <div className="menu-enlaces" ref={lista}>
      {MENU.map(([id, texto]) => (
        <a key={id} href={`#${id}`} aria-current={activa === id ? 'true' : undefined} className={id === 'avisar' ? 'menu-contacto' : undefined}>
          {texto}
        </a>
      ))}
      </div>
    </nav>
  )
}

export function Pie({ fecha }) {
  return (
    <footer className="pie">
      <p>Equipo de Ciberseguridad · ASTER · Actualizado: {fecha}</p>
      <p className="fuentes">
        Referencias:{' '}
        <a href="https://www.cisco.com/site/us/en/learn/topics/security/what-is-cybersecurity.html" rel="noopener noreferrer" target="_blank">Cisco</a> y{' '}
        <a href="https://www.ufinet.com/que-es-ciberseguridad/" rel="noopener noreferrer" target="_blank">Ufinet</a>, ¿Qué es la ciberseguridad?.
      </p>
    </footer>
  )
}
