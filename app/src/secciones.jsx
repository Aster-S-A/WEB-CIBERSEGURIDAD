import { useMemo, useRef, useState } from 'react'
import { Acciones, Placa, Seccion, Texto } from './componentes.jsx'
import Globo from './Globo.jsx'
import { useT } from './idioma.js'
import logo from './assets/logo-aster.svg'

const normal = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

// Distancia de edición (Levenshtein); solo nos interesa saber si vale 0 o 1.
function distancia1(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0, j = 0, saltos = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue }
    if (++saltos > 1) return false
    if (a.length === b.length) { i++; j++ } // sustituir una letra
    else if (a.length > b.length) i++ // sobra una letra en a
    else j++ // falta una letra en a
  }
  return true
}

// Filas del directorio que contienen todas las palabras escritas (sin tildes ni mayúsculas).
// Si la búsqueda exacta no encuentra nada, se repite tolerando una errata (una letra de más,
// de menos o cambiada) por palabra de 4 letras o más, para no dejar a alguien sin resultado
// por un fallo de tecleo en el móvil.
function useResultados(consulta) {
  const T = useT()
  const filas = T.directorio.filas
  const textos = useMemo(
    () => filas.map((f) => normal(`${f.quiero} ${T.areas[f.area]} ${f.papel} ${f.claves}`)),
    [filas, T],
  )
  const tokens = useMemo(() => textos.map((t) => t.split(/[^a-z0-9]+/).filter(Boolean)), [textos])
  return useMemo(() => {
    const palabras = normal(consulta).split(/\s+/).filter(Boolean)
    if (palabras.length === 0) return filas
    const exactas = filas.filter((_, i) => palabras.every((p) => textos[i].includes(p)))
    if (exactas.length > 0) return exactas
    return filas.filter((_, i) => palabras.every((p) => (
      textos[i].includes(p) || (p.length >= 4 && tokens[i].some((tok) => distancia1(p, tok)))
    )))
  }, [consulta, textos, tokens, filas])
}

// Estación del año en el hemisferio norte (sede de ASTER S.A.), según el mes del calendario.
function estacionActual() {
  const mes = new Date().getMonth() // 0 = enero
  if (mes === 11 || mes <= 1) return 'invierno'
  if (mes <= 4) return 'primavera'
  if (mes <= 7) return 'verano'
  return 'otono'
}

// Posición de la Tierra en su órbita (vista desde arriba) para cada estación, como en los
// calendarios astronómicos: primavera y otoño son los equinoccios (a los lados), verano e
// invierno los solsticios (arriba y abajo). El Sol queda fijo en el centro.
const ORBITA = { primavera: [4, 11], verano: [16, 3.5], otono: [28, 11], invierno: [16, 18.5] }

function DiagramaOrbita({ estacion }) {
  const [ex, ey] = ORBITA[estacion]
  return (
    <svg viewBox="0 0 32 22" width="40" height="27.5" aria-hidden="true">
      <ellipse cx="16" cy="11" rx="12" ry="7.5" fill="none" stroke="rgba(130,170,200,.45)" strokeDasharray="1.6 2" />
      <circle cx="16" cy="11" r="2.1" fill="rgba(255,205,110,.9)" />
      <circle cx={ex} cy={ey} r="1.7" fill="var(--cian)" />
    </svg>
  )
}

export function Portada({ dia, idioma, cambiarIdioma }) {
  const T = useT(), P = T.portada
  const estacion = estacionActual()
  return (
    <header className="portada" id="inicio" tabIndex={-1}>
      <div className="portada-interior">
        <div className="globo-envoltorio">
          <Globo dia={dia} />
        </div>
        <div className="marca">
          <img className="marca-logo" src={logo} width="860" height="304" alt={P.logoAlt} />
        </div>
        <h1>{P.h1}</h1>
        <p className="entradilla"><Texto>{P.entradilla}</Texto></p>

        <Acciones idioma={idioma} cambiarIdioma={cambiarIdioma} clase="modo-portada" />
        <p className="portada-aviso"><a href="#avisar"><strong>{P.aviso[0]}</strong> {P.aviso[1]}</a></p>
        <p className="portada-sputnik">{P.sputnik}</p>
        <p className="portada-orbita">
          <DiagramaOrbita estacion={estacion} />
          <span>
            <span className="portada-orbita-nombre">{P.estacionCorta[estacion]}</span>
            <span className="portada-orbita-texto">{P.estaciones[estacion]}</span>
          </span>
        </p>
      </div>
    </header>
  )
}

export function QueEs() {
  const T = useT(), Q = T.queEs
  return (
    <Seccion id="que-es" titulo={Q.titulo} intro={Q.intro}>
      <div className="que-es">
        <div className="que-es-texto">
          <p className="destacado"><Texto>{Q.destacado}</Texto></p>
          <h3>{Q.pilaresTitulo}</h3>
          <p>{Q.pilaresTexto}</p>
        </div>
        <figure className="video">
          <video controls preload="none" playsInline poster="video/que-es-la-ciberseguridad.webp" width="540" height="960">
            <source src="video/que-es-la-ciberseguridad.mp4" type="video/mp4" />
            {Q.noVideo}
          </video>
          <figcaption>{Q.video}</figcaption>
        </figure>
        <ul className="pilares">
          {T.pilares.map((p) => (
            <li key={p.nombre}>
              <h3>{p.nombre}</h3>
              <p>{p.texto}</p>
              <p className="enaster">
                {Q.enAster}{' '}
                {p.servicios.map((s, i) => (
                  <span key={s}>{i > 0 && Q.y}<a href="#hacemos">{s}</a></span>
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
  const V = useT().vision
  return (
    <Seccion id="vision" titulo={V.titulo} intro={V.intro}>
      <div className="dos">
        <div>
          <h3>{V.vTitulo}</h3>
          <p>{V.vTexto}</p>
        </div>
        <div>
          <h3>{V.aTitulo}</h3>
          <p>{V.aTexto}</p>
          <p>{V.aEnlaces[0]}<a href="#hacemos">{V.aEnlaces[1]}</a>{V.aEnlaces[2]}<a href="#quien">{V.aEnlaces[3]}</a>{V.aEnlaces[4]}</p>
        </div>
      </div>
    </Seccion>
  )
}

export function Servicios() {
  const S = useT().servicios
  return (
    <Seccion id="hacemos" titulo={S.titulo} intro={S.intro}>
      <dl className="lista-filas">
        {S.lista.map((s) => (
          <div key={s.nombre} className="fila">
            <dt>{s.nombre}</dt>
            <dd>
              <p>{s.texto}</p>
              <p className="ejemplo">{S.ej} {s.ejemplo}</p>
            </dd>
          </div>
        ))}
      </dl>
    </Seccion>
  )
}

export function Directorio({ consulta, setConsulta }) {
  const T = useT(), D = T.directorio
  const [area, setArea] = useState('')
  const resultados = useResultados(consulta).filter((f) => !area || f.area === area)
  return (
    <Seccion id="quien" ancha titulo={D.titulo} intro={D.intro}>
      <div className="buscador-fila">
        <label className="buscador">
          <span>{D.busca}</span>
          <input
            type="search"
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            placeholder={D.placeholder}
            autoComplete="off"
          />
        </label>
        {(consulta !== '' || area !== '') && (
          <button type="button" className="buscador-limpiar" onClick={() => { setConsulta(''); setArea('') }}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
            {D.limpiar}
          </button>
        )}
      </div>
      <div className="puertas" role="group" aria-label={D.filtrar}>
        {[['', D.todas], ...Object.entries(T.areas)].map(([clave, nombre]) => (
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
            <tr>{D.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
          </thead>
          <tbody>
            {resultados.map((f) => (
              <tr key={f.quiero}>
                <td data-et={D.cols[0]}>{f.quiero}</td>
                <td data-et={D.cols[1]}><Placa area={f.area} /></td>
                <td data-et={D.cols[2]}><Texto>{f.papel}</Texto></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {resultados.length === 0 && (
        <p className="sin-resultados" role="status">
          {D.vacio[0]}<a href="#avisar">{D.vacio[1]}</a>{D.vacio[2]}
        </p>
      )}
    </Seccion>
  )
}

// Una sola frase a gran escala entre dos bloques densos: cambia el ritmo de la página.
export function GranFrase() {
  const [a, b] = useT().granFrase
  return (
    <div className="gran-frase">
      <p className="gran-frase-titulo">{a}</p>
      <p className="gran-frase-texto">{b}</p>
    </div>
  )
}

export function Mitos() {
  const M = useT().mitos
  return (
    <Seccion id="mitos" titulo={M.titulo}>
      <div className="mitos">
        {M.lista.map(([pregunta, respuesta]) => (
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
function Correo({ marcado }) {
  const C = useT().comparador, c = C.correo
  // la estructura es idéntica con y sin marcas, para que el texto no cambie de línea al deslizar
  const m = (n, texto) => <mark>{texto}{n ? <b aria-hidden="true">{n}</b> : null}</mark>
  return (
    <div className={`correo${marcado ? ' correo-marcado' : ''}`}>
      <p><span>{C.de}</span> {m(1, c.de)}</p>
      <p><span>{C.asunto}</span> {m(2, c.asunto)}</p>
      <p className="correo-cuerpo">
        {m(3, c.saludo)}{c.cuerpo}{m(0, c.plazo)}: {m(4, c.enlace)}
      </p>
      <p><span>{C.adjunto}</span> {m(5, c.adjuntoNombre)}</p>
    </div>
  )
}

function Comparador() {
  const C = useT().comparador
  const caja = useRef(null)
  const poner = (v) => caja.current?.style.setProperty('--pos', `${v}%`)
  return (
    <div className="comparador">
      <h3>{C.titulo}</h3>
      <p>{C.texto}</p>
      <div className="comparador-caja" ref={caja}>
        {/* franja propia para el tirador: así no se superpone al texto del correo */}
        <div className="comparador-manija" aria-hidden="true">
          <span className="comparador-manija-luces"><span /><span /><span /></span>
          <span className="comparador-manija-titulo">{C.bandeja}</span>
          <span className="comparador-manija-punto">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 7 4 12l4 5M16 7l4 5-4 5" />
            </svg>
          </span>
        </div>
        <div className="comparador-capa"><Correo /></div>
        <div className="comparador-capa comparador-marcada" aria-hidden="true"><Correo marcado /></div>
        <span className="comparador-linea" aria-hidden="true" />
        <input
          type="range" min="0" max="100" defaultValue="50"
          aria-label={C.aria}
          onInput={(e) => poner(e.target.value)}
          ref={(el) => el && poner(el.value)}
        />
      </div>
      <ol className="senales">
        {C.senales.map(([t, d], i) => (
          <li key={t}><b aria-hidden="true">{i + 1}</b><span><strong>{t}.</strong> {d}</span></li>
        ))}
      </ol>
    </div>
  )
}

export function Practicas() {
  const P = useT().practicas, ej = useT().servicios.ej
  return (
    <Seccion id="practicas" titulo={P.titulo} intro={P.intro}>
      <div className="tres">
        {P.lista.map((p) => (
          <article key={p.nombre}>
            <h3>{p.nombre}</h3>
            <p>{p.texto}</p>
            <p className="ejemplo">{ej} {p.ejemplo}</p>
          </article>
        ))}
      </div>
      <Comparador />
      <p className="aclaracion">
        {P.aclaracion[0]}<a href="#avisar">{P.aclaracion[1]}</a>{P.aclaracion[2]}
      </p>
    </Seccion>
  )
}

export function Incidentes({ correo, telefono }) {
  const I = useT().incidentes
  // Mientras no se rellenen los datos reales (kit/.env), no se publica un enlace que parezca
  // funcionar y no lo hace: se muestra como pendiente, sin <a>, en vez de un mailto roto.
  const correoListo = !!correo && correo.includes('@')
  const telefonoListo = !!telefono && telefono.trim() !== ''
  return (
    <section id="avisar" className="seccion seccion-urgente" aria-labelledby="avisar-t">
      <div className="seccion-cab">
        <h2 id="avisar-t">{I.titulo}</h2>
        <p className="intro">{I.intro}</p>
      </div>
      <div className="seccion-cuerpo">
        <div className="dos">
          <div>
            <h3>{I.reportarTitulo}</h3>
            <ul className="lista-alerta">
              {I.reportar.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <div className="contacto">
            <h3>{I.contactoTitulo}</h3>
            <p><span className="contacto-tipo">{I.correo}</span> {correoListo ? <a href={`mailto:${correo}`}>{correo}</a> : <span className="contacto-pendiente">{I.pendiente}</span>}</p>
            <p><span className="contacto-tipo">{I.telefono}</span> {telefonoListo ? telefono : <span className="contacto-pendiente">{I.pendiente}</span>}</p>
            <p className="nota">{I.nota}</p>
          </div>
        </div>
        <h3 className="pasos-titulo">{I.pasosTitulo}</h3>
        <ol className="pasos">
          {I.pasos.map(([fuerte, resto]) => <li key={fuerte}><strong>{fuerte}</strong> {resto}</li>)}
        </ol>
      </div>
    </section>
  )
}
