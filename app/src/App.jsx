import { useState } from 'react'
import Fondo from './Fondo.jsx'
import { Menu, Pie, useDescifrar } from './componentes.jsx'
import { Portada, QueEs, Vision, Servicios, Directorio, Matriz, GranFrase, Mitos, Practicas, Incidentes } from './secciones.jsx'

export default function App({ contacto }) {
  // Consulta del buscador del directorio.
  const [consulta, setConsulta] = useState('')
  useDescifrar()
  return (
    <>
      <a className="saltar" href="#inicio">Saltar al contenido</a>
      <Fondo />
      <Menu />
      <Portada />
      <main>
        <QueEs />
        <Vision />
        <Servicios />
        <Directorio consulta={consulta} setConsulta={setConsulta} />
        <Matriz />
        <GranFrase />
        <Mitos />
        <Practicas />
        <Incidentes correo={contacto.correo} telefono={contacto.telefono} />
      </main>
      <Pie fecha={contacto.fecha} />
    </>
  )
}
