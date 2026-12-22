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

// Rótulo de sección: título a la izquierda, contenido a la derecha (en pantallas anchas).
export function Seccion({ id, titulo, intro, ancha, aparte, children }) {
  const cab = useRef(null)
  // Al verse por primera vez, el título se "descifra": caracteres al azar que se
  // fijan de izquierda a derecha (unos 0,4 s). El texto real está en el DOM desde
  // el principio para lectores de pantalla (aria-label). Sin JS o con reducir
  // movimiento se ve siempre el texto final.
  const h2 = useRef(null)
  useEffect(() => {
    const el = cab.current, t = h2.current
    if (!el || !t || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let temporizador, primera = el.getBoundingClientRect().top < window.innerHeight
    const descifra = () => {
      clearInterval(temporizador)
      const final = titulo, rampa = '.:;-=+*#%&@'
      let fijas = 0
      t.setAttribute('aria-label', final)
      temporizador = setInterval(() => {
        fijas += 2
        if (fijas >= final.length) {
          clearInterval(temporizador)
          t.textContent = final
          t.removeAttribute('aria-label')
          return
        }
        t.textContent = final.slice(0, fijas) + [...final.slice(fijas)].map((c) => (c === ' ' ? ' ' : rampa[(Math.random() * rampa.length) | 0])).join('')
      }, 40)
    }
    // Cada vez que el título entra en pantalla (al bajar o al subir) se descifra;
    // al cargar la página, el que ya está a la vista no se anima.
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      if (primera) { primera = false; return }
      descifra()
    }, { rootMargin: '0px 0px -12% 0px' })
    io.observe(el)
    return () => { io.disconnect(); clearInterval(temporizador); t.textContent = titulo; t.removeAttribute('aria-label') }
  }, [titulo])
  return (
    <section id={id} className={`seccion${ancha ? ' seccion-ancha' : ''}`} aria-labelledby={`${id}-t`}>
      <div className="seccion-cab" ref={cab}>
        <h2 id={`${id}-t`} ref={h2}>{titulo}</h2>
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
      <a className="menu-marca" href="#inicio" aria-label="Inicio">ciberseguridad<i aria-hidden="true">_</i></a>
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
