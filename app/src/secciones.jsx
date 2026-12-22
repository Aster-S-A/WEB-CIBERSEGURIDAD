import { useMemo, useState } from 'react'
import { Placa, Seccion, Texto } from './componentes.jsx'
import Globo from './Globo.jsx'
import {
  AREAS, COLUMNAS, DIRECTORIO, LEYENDA, MATRIZ, MITOS, PASOS, PILARES, PRACTICAS, REPORTAR, SERVICIOS,
} from './datos.js'
import logo from './assets/logo-aster.png'
import imgServicios from './assets/que-es.webp'
import imgPracticas from './assets/buenas-practicas.webp'

const normal = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

// Filas del directorio que contienen todas las palabras escritas (sin tildes ni mayúsculas).
function useResultados(consulta) {
  const textos = useMemo(
    () => DIRECTORIO.map((f) => normal(`${f.quiero} ${AREAS[f.area]} ${f.papel} ${f.claves}`)),
    [],
  )
  return useMemo(() => {
    const palabras = normal(consulta).split(/\s+/).filter(Boolean)
    return DIRECTORIO.filter((_, i) => palabras.every((p) => textos[i].includes(p)))
  }, [consulta, textos])
}

export function Portada({ consulta, setConsulta }) {
  const resultados = useResultados(consulta)
  const buscando = consulta.trim() !== ''
  return (
    <header className="portada" id="inicio" tabIndex={-1}>
      <div className="portada-interior">
        <Globo />
        <div className="marca">
          <img className="marca-logo" src={logo} width="215" height="76" alt="ASTER S.A. Aplicaciones, soluciones tecnológicas y de redes" />
          <p className="marca-nombre">Equipo de Ciberseguridad<span>de ASTER S.A.</span></p>
        </div>
        <h1>¿Qué hacemos en el equipo de Ciberseguridad?</h1>
        <p className="entradilla">
          Protegemos la información de la empresa: <strong>vigilamos</strong>, <strong>prevenimos</strong> y <strong>respondemos</strong> cuando
          algo pasa. No reparamos equipos ni administramos los sistemas, pero nos aseguramos de que se haga de forma segura.
        </p>

        <div className="portada-buscar" role="search">
          <div className="frase">
            <label htmlFor="buscar-portada">Necesito ayuda con</label>
            <input
              id="buscar-portada"
              type="search"
              value={consulta}
              onChange={(e) => setConsulta(e.target.value)}
              placeholder="mi impresora, internet…"
              autoComplete="off"
            />
          </div>
          <p className="frase-ayuda">Escribe y te decimos a quién pedírselo.</p>
          {buscando && (
            <div className="portada-resultados" aria-live="polite">
              {resultados.length === 0 ? (
                <p>No encontramos nada parecido. <a href="#avisar">Escríbenos</a> y te orientamos.</p>
              ) : (
                <>
                  <ul>
                    {resultados.slice(0, 3).map((f) => (
                      <li key={f.quiero}>
                        <strong className="r-pide">{f.quiero}</strong>
                        <span className="r-flujo"><span>Pídeselo a</span> <Placa area={f.area} /></span>
                        <span className="r-papel"><span>Nuestro papel:</span> <Texto>{f.papel}</Texto></span>
                      </li>
                    ))}
                  </ul>
                  <a className="portada-ver" href="#quien">
                    {resultados.length > 3 ? `Ver las ${resultados.length} respuestas` : 'Ver el papel de Ciberseguridad en cada caso'}
                  </a>
                </>
              )}
            </div>
          )}
        </div>
        <p className="portada-aviso"><a href="#avisar"><strong>¿Incidente o algo sospechoso?</strong> Avísanos ahora</a></p>
      </div>
    </header>
  )
}

export function QueEs() {
  return (
    <Seccion id="que-es" titulo="Ciberseguridad en un minuto" intro="Lo esencial para entender el resto de la página: qué protegemos y en qué se apoya.">
      <div className="que-es">
        <div className="que-es-texto">
          <p className="destacado">
            La ciberseguridad es el conjunto de medidas que protegen los sistemas, las redes y los programas de ataques digitales. Esos ataques suelen buscar{' '}
            <strong>acceder a información sensible, alterarla o destruirla</strong>, pedir dinero a cambio de devolverla o paralizar el trabajo de la empresa.
          </p>
          <h3>Se sostiene sobre cinco pilares</h3>
          <p>Ninguna herramienta basta por sí sola: los pilares se complementan y, si uno falla, los otros reducen el daño.</p>
        </div>
        <figure className="video">
          <video controls preload="none" playsInline poster="video/que-es-la-ciberseguridad.webp" width="720" height="1280">
            <source src="video/que-es-la-ciberseguridad.mp4" type="video/mp4" />
            Tu navegador no puede reproducir el vídeo.
          </video>
          <figcaption>Vídeo · 1 minuto</figcaption>
        </figure>
        <ul className="pilares">
          {PILARES.map((p) => (
            <li key={p.nombre}>
              <h3>{p.nombre}</h3>
              <p>{p.texto}</p>
              <p className="enaster">
                En ASTER:{' '}
                {p.servicios.map((s, i) => (
                  <span key={s}>{i > 0 && ' y '}<a href="#hacemos">{s}</a></span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Seccion>
  )
}

export function Vision() {
  return (
    <Seccion id="vision" titulo="Visión y alcance" intro="Qué buscamos como equipo y hasta dónde llega nuestro trabajo.">
      <div className="dos">
        <div>
          <h3>Visión</h3>
          <p>Que la información y los servicios de ASTER S.A. y de todas sus entidades estén protegidos, y que cada persona de la empresa sepa qué hacer para contribuir a ello.</p>
        </div>
        <div>
          <h3>Alcance</h3>
          <p>Redes, sistemas, equipos y usuarios de ASTER S.A. y de sus sucursales y entidades.</p>
          <p>Lo que hacemos está en <a href="#hacemos">Servicios que prestamos</a>; lo que no nos toca, en <a href="#quien">¿A quién se lo pido?</a>.</p>
        </div>
      </div>
    </Seccion>
  )
}

export function Servicios() {
  return (
    <Seccion
      id="hacemos"
      titulo="Servicios que prestamos"
      intro="Así aplicamos los pilares en el día a día: que la información de la empresa (datos de clientes, operaciones, contraseñas, sistemas) no se pierda, no se filtre y no la manipule quien no debe."
      aparte={<img className="ilustracion" src={imgServicios} width="1200" height="600" alt="" loading="lazy" />}
    >
      <dl className="lista-filas">
        {SERVICIOS.map((s) => (
          <div key={s.nombre} className="fila">
            <dt>{s.nombre}</dt>
            <dd>
              <p>{s.texto}</p>
              <p className="ejemplo">Ej.: {s.ejemplo}</p>
            </dd>
          </div>
        ))}
      </dl>
    </Seccion>
  )
}

export function Directorio({ consulta, setConsulta }) {
  const [area, setArea] = useState('')
  const resultados = useResultados(consulta).filter((f) => !area || f.area === area)
  return (
    <Seccion
      id="quien"
      ancha
      titulo="¿A quién se lo pido?"
      intro="Muchas cosas de informática no son de Ciberseguridad. Aquí tienes a quién dirigirte y cuál es nuestro papel en cada caso."
    >
      <label className="buscador">
        <span>Busca tu problema</span>
        <input
          type="search"
          value={consulta}
          onChange={(e) => setConsulta(e.target.value)}
          placeholder="Ej.: impresora, internet…"
          autoComplete="off"
        />
      </label>
      <div className="puertas" role="group" aria-label="Filtrar por área">
        {[['', 'Todas'], ...Object.entries(AREAS)].map(([clave, nombre]) => (
          <button
            key={clave || 'todas'}
            type="button"
            className={`puerta${clave ? ` placa placa-${clave}` : ' puerta-todas'}`}
            aria-pressed={area === clave}
            onClick={() => setArea(clave)}
          >{nombre}</button>
        ))}
      </div>
      <div className="tabla-envoltorio">
        <table className="tabla directorio">
          <thead>
            <tr><th scope="col">Si necesitas…</th><th scope="col">Pídeselo a</th><th scope="col">El papel de Ciberseguridad</th></tr>
          </thead>
          <tbody>
            {resultados.map((f) => (
              <tr key={f.quiero}>
                <td data-et="Si necesitas…">{f.quiero}</td>
                <td data-et="Pídeselo a"><Placa area={f.area} /></td>
                <td data-et="El papel de Ciberseguridad"><Texto>{f.papel}</Texto></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {resultados.length === 0 && (
        <p className="sin-resultados" role="status">
          No encontramos nada parecido. Si no sabes a quién pedírselo, <a href="#avisar">escríbenos</a> y te orientamos.
        </p>
      )}
    </Seccion>
  )
}

// Una sola frase a gran escala entre dos bloques densos: cambia el ritmo de la página.
export function GranFrase() {
  return (
    <div className="gran-frase">
      <p className="gran-frase-titulo">La seguridad es de todos.</p>
      <p className="gran-frase-texto">Nosotros ponemos las reglas y vigilamos.</p>
    </div>
  )
}

export function Matriz() {
  return (
    <Seccion
      id="juntos"
      ancha
      titulo="Trabajo compartido: quién hace qué"
      intro={<>Muchas tareas de seguridad se hacen entre varias áreas. Ciberseguridad casi nunca es quien aprieta el botón: normalmente <strong>decide o exige</strong> y después <strong>verifica</strong>.</>}
    >
      <ul className="leyenda" aria-label="Leyenda">
        {LEYENDA.map(([r, nombre, texto]) => (
          <li key={r}><span className={`rol rol-${r}`}>{nombre}</span> {texto}</li>
        ))}
      </ul>
      <div className="tabla-envoltorio">
        <table className="tabla matriz">
          <thead>
            <tr>
              <th scope="col">Tarea</th>
              {COLUMNAS.map((c) => (
                <th key={c.id} scope="col" className={`col-${c.id}`}>{c.nombre}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MATRIZ.map((f) => (
              <tr key={f.tarea}>
                <th scope="row">{f.tarea}</th>
                {f.celdas.map((celda, i) => (
                  <td key={i} data-et={COLUMNAS[i].nombre}>
                    {celda ? celda.map(([r, t, nota]) => (
                      <span key={t}><span className={`rol rol-${r}`}>{t}</span>{nota && <span className="nota"> {nota}</span>} </span>
                    )) : '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="aclaracion">
        ¿Por qué no lo hacemos todo nosotros? Porque quien vigila no debe ser el mismo que administra: si una sola persona hace y revisa, nadie
        detecta sus errores. Separar funciones es en sí una medida de seguridad.
      </p>
    </Seccion>
  )
}

export function Mitos() {
  return (
    <Seccion id="mitos" titulo="Mitos frecuentes">
      <div className="mitos">
        {MITOS.map(([pregunta, respuesta]) => (
          <details key={pregunta}>
            <summary>{pregunta}</summary>
            <p>{respuesta}</p>
          </details>
        ))}
      </div>
    </Seccion>
  )
}

export function Practicas() {
  return (
    <Seccion id="practicas" titulo="Tres buenas prácticas para todos" intro="Tres hábitos sencillos que evitan la mayoría de los problemas y que están al alcance de cualquier persona de la empresa." aparte={<img className="ilustracion ilustracion-clara" src={imgPracticas} width="900" height="662" alt="" loading="lazy" />}>
      <div className="tres">
        {PRACTICAS.map((p) => (
          <article key={p.nombre}>
            <h3>{p.nombre}</h3>
            <p>{p.texto}</p>
            <p className="ejemplo">Ej.: {p.ejemplo}</p>
          </article>
        ))}
      </div>
      <p className="aclaracion">
        Si algo de esto no está disponible en tus sistemas o no sabes cómo activarlo, <a href="#avisar">escríbenos</a> y te ayudamos.
      </p>
    </Seccion>
  )
}

export function Incidentes({ correo, telefono }) {
  return (
    <section id="avisar" className="seccion seccion-urgente" aria-labelledby="avisar-t">
      <div className="seccion-cab">
        <h2 id="avisar-t">Posibles escenarios de incidente</h2>
        <p className="intro">Situaciones en las que debe comunicarse con el equipo de Ciberseguridad, y qué hacer mientras se atiende.</p>
      </div>
      <div className="seccion-cuerpo">
        <div className="dos">
          <div>
            <h3>Escenarios que deben reportarse</h3>
            <ul className="lista-alerta">
              {REPORTAR.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <div className="contacto">
            <h3>Contacto</h3>
            <p><span className="contacto-tipo">Correo</span> <a href={`mailto:${correo}`}>{correo}</a></p>
            <p><span className="contacto-tipo">Teléfono</span> {telefono}</p>
            <p className="nota">Para urgencias, llama. Para dudas, escribe.</p>
          </div>
        </div>
        <h3 className="pasos-titulo">Mientras llegamos: la seguridad comienza por ti</h3>
        <ol className="pasos">
          {PASOS.map(([fuerte, resto]) => <li key={fuerte}><strong>{fuerte}</strong> {resto}</li>)}
        </ol>
      </div>
    </section>
  )
}
