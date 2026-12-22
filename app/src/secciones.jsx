import { useMemo, useRef, useState } from 'react'
import { Placa, Seccion, Texto } from './componentes.jsx'
import Globo from './Globo.jsx'
import {
  AREAS, DIRECTORIO, MITOS, PASOS, PILARES, PRACTICAS, REPORTAR, SERVICIOS,
} from './datos.js'
import logo from './assets/logo-aster.svg'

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

export function Portada() {
  const [dia, setDia] = useState(false)
  return (
    <header className="portada" id="inicio" tabIndex={-1}>
      <div className="portada-interior">
        <Globo dia={dia} />
        <div className="marca">
          <img className="marca-logo" src={logo} width="860" height="304" alt="ASTER S.A. Aplicaciones, soluciones tecnológicas y de redes" />
        </div>
        <h1>Centro de Operaciones y Seguridad (COS)</h1>
        <p className="entradilla">
          Protegemos la información de la empresa: <strong>vigilamos</strong>, <strong>prevenimos</strong> y <strong>respondemos</strong> cuando
          algo pasa. No reparamos equipos ni administramos los sistemas, pero nos aseguramos de que se haga de forma segura.
        </p>

        <button type="button" className="modo-mundo" onClick={() => setDia(!dia)}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {dia
              ? <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>}
          </svg>
          {dia ? 'Ver de noche' : 'Ver de día'}
        </button>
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
          <video controls preload="none" playsInline poster="video/que-es-la-ciberseguridad.webp" width="540" height="960">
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
      intro="Muchas cosas de informática no son del COS. Aquí tienes a quién dirigirte y cuál es nuestro papel en cada caso."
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
            <tr><th scope="col">Si necesitas…</th><th scope="col">Pídeselo a</th><th scope="col">El papel del COS</th></tr>
          </thead>
          <tbody>
            {resultados.map((f) => (
              <tr key={f.quiero}>
                <td data-et="Si necesitas…">{f.quiero}</td>
                <td data-et="Pídeselo a"><Placa area={f.area} /></td>
                <td data-et="El papel del COS"><Texto>{f.papel}</Texto></td>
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

// Antes y después: el mismo correo falso, sin revisar y con las señales de alerta marcadas.
const SENALES = [
  ['Remitente raro', 'El dominio no es el de la empresa, aunque el nombre parezca de soporte.'],
  ['Urgencia y amenaza', 'Te meten prisa para que no te pares a pensar.'],
  ['Saludo genérico', 'No usa tu nombre: es el mismo mensaje para mucha gente.'],
  ['Enlace que no es el nuestro', 'Pasa el cursor por encima (o mantén pulsado) y mira a dónde lleva de verdad.'],
  ['Adjunto inesperado', 'Un .zip de una factura que no esperabas es una señal clásica.'],
]

function Correo({ marcado }) {
  // la estructura es idéntica con y sin marcas, para que el texto no cambie de línea al deslizar
  const m = (n, texto) => <mark>{texto}{n ? <b aria-hidden="true">{n}</b> : null}</mark>
  return (
    <div className={`correo${marcado ? ' correo-marcado' : ''}`}>
      <p><span>De:</span> {m(1, '"Soporte Técnico" <soporte@aster-ayuda.example>')}</p>
      <p><span>Asunto:</span> {m(2, 'URGENTE: su cuenta será bloqueada hoy')}</p>
      <p className="correo-cuerpo">
        {m(3, 'Estimado usuario,')} hemos detectado actividad inusual. Para evitar el bloqueo, verifique su contraseña
        {' '}{m(0, 'en las próximas 2 horas')}: {m(4, 'https://aster-verifica.example/acceso')}
      </p>
      <p><span>Adjunto:</span> {m(5, 'factura_pendiente.zip')}</p>
    </div>
  )
}

function Comparador() {
  const caja = useRef(null)
  const poner = (v) => caja.current?.style.setProperty('--pos', `${v}%`)
  return (
    <div className="comparador">
      <h3>Prueba: ¿qué tiene de raro este correo?</h3>
      <p>Desliza para ver las señales de alerta. Es un ejemplo inventado.</p>
      <div className="comparador-caja" ref={caja}>
        <div className="comparador-capa"><Correo /></div>
        <div className="comparador-capa comparador-marcada" aria-hidden="true"><Correo marcado /></div>
        <span className="comparador-linea" aria-hidden="true" />
        <input
          type="range" min="0" max="100" defaultValue="50"
          aria-label="Deslizar para ver las señales de alerta del correo"
          onInput={(e) => poner(e.target.value)}
          ref={(el) => el && poner(el.value)}
        />
      </div>
      <ol className="senales">
        {SENALES.map(([t, d], i) => (
          <li key={t}><b aria-hidden="true">{i + 1}</b><span><strong>{t}.</strong> {d}</span></li>
        ))}
      </ol>
    </div>
  )
}

export function Practicas() {
  return (
    <Seccion id="practicas" titulo="Tres buenas prácticas para todos" intro="Tres hábitos sencillos que evitan la mayoría de los problemas y que están al alcance de cualquier persona de la empresa.">
      <div className="tres">
        {PRACTICAS.map((p) => (
          <article key={p.nombre}>
            <h3>{p.nombre}</h3>
            <p>{p.texto}</p>
            <p className="ejemplo">Ej.: {p.ejemplo}</p>
          </article>
        ))}
      </div>
      <Comparador />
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
        <p className="intro">Situaciones en las que debe comunicarse con el COS, y qué hacer mientras se atiende.</p>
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
