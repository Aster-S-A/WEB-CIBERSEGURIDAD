// Contenido de la web. Para cambiar un texto, se edita aquí y se ejecuta ./construir.sh.
// En los textos, **así** se muestra en negrita.

export const AREAS = {
  hw: 'Hardware y Redes',
  net: 'Grupo de Internet',
  infra: 'Gestión Infra',
  dev: 'Desarrollo',
  ciber: 'Ciberseguridad',
}

export const MENU = [
  ['que-es', 'Conceptos'],
  ['vision', 'Visión y alcance'],
  ['hacemos', 'Servicios'],
  ['quien', '¿A quién se lo pido?'],
  ['juntos', 'Trabajo compartido'],
  ['mitos', 'Mitos'],
  ['practicas', 'Buenas prácticas'],
  ['avisar', 'Contacto'],
]

export const PILARES = [
  {
    nombre: 'Proteger la infraestructura',
    texto: 'Redes, servidores y equipos bien configurados, separados y actualizados.',
    servicios: ['Vigilar la red', 'Buscar debilidades'],
  },
  {
    nombre: 'Gestionar identidades y accesos',
    texto: 'Que cada persona entre solo a lo que necesita, con doble factor y revisiones periódicas.',
    servicios: ['Controlar los accesos'],
  },
  {
    nombre: 'Concienciar y formar',
    texto: 'Muchos incidentes empiezan con un error humano: las personas son la primera defensa.',
    servicios: ['Concienciar'],
  },
  {
    nombre: 'Responder y recuperarse',
    texto: 'Un plan claro para cuando algo ocurre: quién hace qué, cómo se contiene el daño y cómo se vuelve a la normalidad.',
    servicios: ['Responder a incidentes'],
  },
  {
    nombre: 'Cumplir las normas',
    texto: 'Seguir las políticas internas y las leyes que apliquen, y poder demostrarlo.',
    servicios: ['Definir las reglas', 'Asesorar'],
  },
]

export const SERVICIOS = [
  {
    nombre: 'Vigilar la red',
    texto: 'Analizamos el tráfico y los registros de los equipos para detectar comportamientos raros: virus, intrusiones, fugas de datos.',
    ejemplo: 'Un equipo que de pronto se conecta a servidores extraños de madrugada.',
  },
  {
    nombre: 'Responder a incidentes',
    texto: 'Cuando algo pasa, coordinamos la respuesta: contener el daño, investigar qué ocurrió y evitar que se repita.',
    ejemplo: 'Alguien abrió un adjunto malicioso y el equipo empezó a cifrar archivos.',
  },
  {
    nombre: 'Buscar debilidades',
    texto: 'Revisamos sistemas y equipos en busca de fallos de seguridad antes de que los encuentre un atacante, y pedimos que se corrijan.',
    ejemplo: 'Un servidor con una versión de software con fallos conocidos.',
  },
  {
    nombre: 'Definir las reglas',
    texto: 'Proponemos las políticas de seguridad: cómo deben ser las contraseñas, qué se puede instalar, cómo se dan y quitan accesos.',
    ejemplo: '«Las cuentas de quien deja la empresa se desactivan el mismo día».',
  },
  {
    nombre: 'Controlar los accesos',
    texto: 'Revisamos que cada persona tenga acceso solo a lo que necesita y que las cuentas privilegiadas estén protegidas.',
    ejemplo: 'Detectar una cuenta de administrador que nadie usa desde hace meses.',
  },
  {
    nombre: 'Asesorar',
    texto: 'Antes de montar un sistema nuevo, contratar un servicio o publicar una aplicación, revisamos que cumpla lo mínimo en seguridad.',
    ejemplo: 'Comprobar que una aplicación nueva no guarda contraseñas en claro.',
  },
  {
    nombre: 'Concienciar',
    texto: 'La mayoría de los ataques empiezan engañando a una persona. Formamos y avisamos sobre engaños que están circulando.',
    ejemplo: 'Aviso de una campaña de correos falsos que imitan al banco.',
  },
]

// area: clave de AREAS · claves: palabras extra para el buscador (sin tildes)
export const DIRECTORIO = [
  { quiero: 'Que te reparen el PC, la pantalla, el teclado o el ratón', area: 'hw', papel: 'Ninguno, salvo que sospeches de un virus.', claves: 'pc ordenador computadora no enciende lenta pantalla teclado raton mouse hardware reparar' },
  { quiero: 'Que funcione la impresora o el escáner', area: 'hw', papel: 'Ninguno.', claves: 'impresora imprimir escaner escanear' },
  { quiero: 'Un punto de red, wifi o cable que no funciona', area: 'hw', papel: 'Revisamos que la red esté bien separada y que no se conecten equipos desconocidos.', claves: 'cable red wifi conexion punto de red switch no tengo red' },
  { quiero: 'Instalar un programa', area: 'hw', papel: 'Decimos qué programas están permitidos y cuáles no por riesgo.', claves: 'instalar programa software aplicacion office licencia' },
  { quiero: 'Acceso a Internet o desbloquear una página', area: 'net', papel: 'Definimos qué tipos de páginas se bloquean por ser peligrosas.', claves: 'internet navegar pagina bloqueada web acceso a internet proxy' },
  { quiero: 'Problemas con el correo (no llega, buzón lleno…)', area: 'infra', papel: 'Revisamos correos sospechosos y filtros contra engaños. **Si un correo te parece raro, avísanos.**', claves: 'correo email buzon zimbra lleno no llega' },
  { quiero: 'Recuperar una contraseña, crear o dar de baja una cuenta', area: 'infra', papel: 'Definimos las reglas de contraseñas y revisamos que las bajas se hagan a tiempo.', claves: 'contraseña olvidada password clave bloqueada cuenta usuario nuevo alta baja' },
  { quiero: 'Un sistema o servidor caído', area: 'infra', papel: 'Solo intervenimos si la caída puede deberse a un ataque.', claves: 'servidor sistema caido no funciona aplicacion lenta caida' },
  { quiero: 'Recuperar un archivo borrado (copias de seguridad)', area: 'infra', papel: 'Comprobamos que las copias existen y que se pueden restaurar. La restauración se la pides a Gestión Infra.', claves: 'copia de seguridad backup recuperar archivo borrado restaurar' },
  { quiero: 'Una aplicación nueva o un cambio en una existente', area: 'dev', papel: 'Revisamos la seguridad antes de publicarla.', claves: 'programar desarrollo aplicacion nueva funcionalidad error en la app api' },
  { quiero: 'El antivirus muestra una alerta', area: 'ciber', papel: '**Sí es nuestro.** No la ignores: avísanos.', claves: 'virus antivirus kaspersky alerta amenaza' },
  { quiero: 'Recibiste un correo, mensaje o llamada sospechosa', area: 'ciber', papel: '**Sí es nuestro.** No abras enlaces ni adjuntos; reenvíanoslo.', claves: 'correo sospechoso phishing enlace raro adjunto estafa engaño' },
  { quiero: 'Crees que alguien entró en tu cuenta o tu equipo', area: 'ciber', papel: '**Sí es nuestro.** Avísanos de inmediato.', claves: 'hackeo hackeado robo cuenta comprometida acceso raro sesion desconocida' },
  { quiero: 'Perdiste un portátil, móvil o memoria USB con datos de la empresa', area: 'ciber', papel: '**Sí es nuestro.** Avísanos aunque creas que no tenía nada importante.', claves: 'perdi robo portatil usb memoria telefono movil extravio' },
]

// Matriz de responsabilidades. Cada celda: lista de [rol, texto, nota?] o null.
// roles: d decide · e ejecuta · v verifica · i informado
export const COLUMNAS = [
  { id: 'ciber', nombre: 'Ciberseguridad' },
  { id: 'infra', nombre: 'Gestión Infra' },
  { id: 'hw', nombre: 'Hardware y Redes' },
  { id: 'jefe', nombre: 'Jefe del área' },
]

export const MATRIZ = [
  { tarea: 'Instalar actualizaciones de seguridad', celdas: [[['d', 'Decide'], ['v', 'Verifica']], [['e', 'Ejecuta']], [['e', 'Ejecuta', '(PCs)']], [['i', 'Informado']]] },
  { tarea: 'Dar acceso a un sistema', celdas: [[['v', 'Verifica']], [['e', 'Ejecuta']], null, [['d', 'Decide']]] },
  { tarea: 'Quitar accesos cuando alguien se va', celdas: [[['v', 'Verifica']], [['e', 'Ejecuta']], [['e', 'Ejecuta', '(equipo)']], [['d', 'Avisa']]] },
  { tarea: 'Reglas del cortafuegos', celdas: [[['d', 'Decide'], ['v', 'Verifica']], null, [['e', 'Ejecuta']], null] },
  { tarea: 'Copias de seguridad', celdas: [[['v', 'Verifica']], [['d', 'Decide'], ['e', 'Ejecuta']], null, [['i', 'Informado']]] },
  { tarea: 'Poner en marcha un sistema nuevo', celdas: [[['v', 'Revisa antes']], [['e', 'Ejecuta']], [['e', 'Ejecuta', '(red)']], [['d', 'Decide']]] },
  { tarea: 'Atender un incidente de seguridad', celdas: [[['d', 'Dirige']], [['e', 'Apoya']], [['e', 'Apoya']], [['i', 'Informado']]] },
]

export const LEYENDA = [
  ['d', 'Decide', 'fija qué hay que hacer'],
  ['e', 'Ejecuta', 'lo lleva a cabo'],
  ['v', 'Verifica', 'comprueba que se hizo bien'],
  ['i', 'Informado', 'se le avisa'],
]

export const MITOS = [
  ['«La seguridad es cosa de Ciberseguridad»', 'La seguridad es de todos. Nosotros ponemos reglas y vigilamos, pero una contraseña compartida o un enlace abierto sin pensar puede saltarse cualquier protección. Tú eres la primera línea.'],
  ['«Ciberseguridad lee mi correo y ve lo que hago»', 'No. Vigilamos comportamientos anómalos (conexiones, alertas, patrones de ataque), no el contenido de tu trabajo. Solo se revisa información concreta cuando hay un incidente que lo justifica y con la autorización correspondiente.'],
  ['«Si me equivoco y aviso, me van a regañar»', 'Al contrario: avisar pronto es lo que más ayuda. Un clic en un enlace malo se arregla en minutos si nos enteramos enseguida; si se oculta, puede afectar a toda la empresa. No buscamos culpables, buscamos contener el daño.'],
  ['«Ciberseguridad solo pone trabas»', 'Buscamos el equilibrio entre trabajar cómodo y trabajar seguro. Si una regla te impide hacer tu trabajo, cuéntanoslo: casi siempre hay una forma segura de hacerlo.'],
  ['«Tengo antivirus, así que estoy protegido»', 'El antivirus ayuda, pero no detiene engaños: si entregas tu contraseña en una página falsa, ningún antivirus lo impide. Desconfía de las prisas, de los premios y de quien te pida claves.'],
]

export const PRACTICAS = [
  {
    nombre: 'Mantén todo actualizado',
    texto: 'Las actualizaciones del sistema y de los programas corrigen fallos que los atacantes ya conocen. Instálalas cuando aparezcan, sin dejarlas para después.',
    ejemplo: 'Reiniciar el equipo cuando te lo pide para terminar de instalar una actualización.',
  },
  {
    nombre: 'Una contraseña distinta para cada servicio',
    texto: 'Si usas la misma clave en todas partes, el robo en un solo sitio abre todas tus cuentas. Usa claves largas y únicas, y un gestor de contraseñas si lo necesitas.',
    ejemplo: 'Una frase larga que solo uses para el correo de la empresa.',
  },
  {
    nombre: 'Activa el doble factor',
    texto: 'Además de la contraseña, se pide un segundo paso, como un código en tu móvil. Así, aunque alguien consiga tu clave, no puede entrar.',
    ejemplo: 'Confirmar el acceso desde una aplicación de autenticación en tu teléfono.',
  },
]

export const REPORTAR = [
  'Recibiste un correo o mensaje sospechoso, o ya abriste un enlace o adjunto raro.',
  'Tu equipo hace cosas extrañas: ventanas que se abren solas, archivos con nombres raros, mucha lentitud repentina.',
  'Aparece un mensaje pidiendo un pago para recuperar tus archivos.',
  'Diste tu contraseña a alguien o la escribiste en una página dudosa.',
  'Perdiste un equipo, móvil o memoria USB con información de la empresa.',
  'El antivirus te mostró una alerta.',
]

export const PASOS = [
  ['No apagues el equipo.', 'Desconecta el cable de red o el wifi.'],
  ['No borres nada', 'ni intentes arreglarlo por tu cuenta.'],
  ['Anota', 'qué hiciste, qué viste y a qué hora.'],
  ['Avísanos', 'por la vía más rápida.'],
]
