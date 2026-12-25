import { Fragment, useEffect, useState } from 'react'
import Fondo from './Fondo.jsx'
import { Menu, Pie, useDescifrar } from './componentes.jsx'
import { Portada, QueEs, Vision, Servicios, Directorio, GranFrase, Mitos, Practicas, Incidentes } from './secciones.jsx'
import { IdiomaCtx } from './idioma.js'
import { TEXTOS } from './textos.js'

const inicial = () => {
  try { const g = localStorage.getItem('idioma'); if (g in TEXTOS) return g } catch { /* sin almacenamiento */ }
  return 'es'
}

// Día o noche según la hora local de quien abre la página (su propio huso horario, sin pedir ubicación).
const esDeDia = () => { const h = new Date().getHours(); return h >= 6 && h < 19 }

export default function App({ contacto }) {
  // Consulta del buscador del directorio.
  const [consulta, setConsulta] = useState('')
  const [dia, setDia] = useState(esDeDia)
  const [idioma, setIdioma] = useState(inicial)
  const T = TEXTOS[idioma]
  useDescifrar(idioma)
  useEffect(() => {
    document.documentElement.lang = T.lang
    document.title = T.titulo
    document.querySelector('meta[name="description"]')?.setAttribute('content', T.descripcion)
    try { localStorage.setItem('idioma', idioma) } catch { /* sin almacenamiento */ }
  }, [idioma, T])
  // revisa cada minuto por si cruza el amanecer o el atardecer mientras la página sigue abierta
  useEffect(() => {
    const id = setInterval(() => setDia((actual) => (esDeDia() !== actual ? esDeDia() : actual)), 60 * 1000)
    return () => clearInterval(id)
  }, [])
  const cambiarIdioma = () => { setConsulta(''); setIdioma(idioma === 'es' ? 'en' : 'es') }
  return (
    <IdiomaCtx.Provider value={T}>
      <a className="saltar" href="#inicio">{T.saltar}</a>
      <Fondo />
      {/* al cambiar de idioma se vuelve a montar el contenido: los títulos descifrados parten de cero */}
      <Fragment key={idioma}>
        <Menu idioma={idioma} cambiarIdioma={cambiarIdioma} />
        <Portada dia={dia} idioma={idioma} cambiarIdioma={cambiarIdioma} />
        <main>
          <QueEs />
          <Vision />
          <Servicios />
          <Directorio consulta={consulta} setConsulta={setConsulta} />
          <GranFrase />
          <Mitos />
          <Practicas />
          <Incidentes correo={contacto.correo} telefono={contacto.telefono} />
        </main>
        <Pie fecha={contacto.fecha} />
      </Fragment>
    </IdiomaCtx.Provider>
  )
}
