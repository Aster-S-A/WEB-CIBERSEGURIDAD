// Contenido de la web en español e inglés. Para cambiar un texto, se edita aquí y se ejecuta ./construir.sh.
// En los textos, **así** se muestra en negrita. Las dos versiones deben tener la misma estructura.

const es = {
  lang: 'es',
  titulo: 'Centro de Operaciones de Ciberseguridad (SOC) · ASTER',
  descripcion: 'Hasta dónde llega el trabajo del SOC (Centro de Operaciones de Ciberseguridad) y a quién pedir cada cosa.',
  saltar: 'Saltar al contenido',
  menuAria: 'Secciones',
  idioma: { boton: 'English', aria: 'Change language to English' },
  pie: 'SOC · Centro de Operaciones de Ciberseguridad · ASTER · Actualizado:',

  areas: {
    hw: 'Hardware y Redes',
    net: 'Grupo de Internet',
    infra: 'Gestión Infra',
    dev: 'Desarrollo',
    ciber: 'SOC',
  },

  menu: [
    ['que-es', 'Conceptos'],
    ['vision', 'Visión y alcance'],
    ['hacemos', 'Servicios'],
    ['quien', '¿A quién se lo pido?'],
    ['mitos', 'Mitos'],
    ['practicas', 'Buenas prácticas'],
    ['avisar', 'Contacto'],
  ],

  portada: {
    logoAlt: 'ASTER S.A. Aplicaciones, soluciones tecnológicas y de redes',
    h1: 'Centro de Operaciones de Ciberseguridad (SOC)',
    entradilla: 'Protegemos la información de la empresa: **vigilamos**, **prevenimos** y **respondemos** cuando algo pasa. No reparamos equipos ni administramos los sistemas, pero nos aseguramos de que se haga de forma segura.',
    aviso: ['¿Incidente o algo sospechoso?', 'Avísanos ahora'],
    sputnik: 'El punto dorado recrea en vivo la órbita del Sputnik 1, el primer satélite artificial (1957): una vuelta a la Tierra cada 96 minutos, igual que la real.',
    estaciones: {
      invierno: 'Invierno en el hemisferio norte',
      primavera: 'Primavera en el hemisferio norte',
      verano: 'Verano en el hemisferio norte',
      otono: 'Otoño en el hemisferio norte',
    },
    estacionCorta: { invierno: 'Invierno', primavera: 'Primavera', verano: 'Verano', otono: 'Otoño' },
  },

  queEs: {
    titulo: 'Ciberseguridad en un minuto',
    intro: 'Lo esencial para entender el resto de la página: qué protegemos y en qué se apoya.',
    destacado: 'La ciberseguridad es el conjunto de medidas que protegen los sistemas, las redes y los programas de ataques digitales. Esos ataques suelen buscar **acceder a información sensible, alterarla o destruirla**, pedir dinero a cambio de devolverla o paralizar el trabajo de la empresa.',
    pilaresTitulo: 'Se sostiene sobre cinco pilares',
    pilaresTexto: 'Ninguna herramienta basta por sí sola: los pilares se complementan y, si uno falla, los otros reducen el daño.',
    noVideo: 'Tu navegador no puede reproducir el vídeo.',
    video: 'Vídeo · 1 minuto',
    enAster: 'En ASTER:',
    y: ' y ',
  },

  pilares: [
    { nombre: 'Proteger la infraestructura', texto: 'Redes, servidores y equipos bien configurados, separados y actualizados.', servicios: ['Vigilar la red', 'Buscar debilidades'] },
    { nombre: 'Gestionar identidades y accesos', texto: 'Que cada persona entre solo a lo que necesita, con doble factor y revisiones periódicas.', servicios: ['Controlar los accesos'] },
    { nombre: 'Concienciar y formar', texto: 'Muchos incidentes empiezan con un error humano: las personas son la primera defensa.', servicios: ['Concienciar'] },
    { nombre: 'Responder y recuperarse', texto: 'Un plan claro para cuando algo ocurre: quién hace qué, cómo se contiene el daño y cómo se vuelve a la normalidad.', servicios: ['Responder a incidentes'] },
    { nombre: 'Cumplir las normas', texto: 'Seguir las políticas internas y las leyes que apliquen, y poder demostrarlo.', servicios: ['Definir las reglas', 'Asesorar'] },
  ],

  vision: {
    titulo: 'Visión y alcance',
    intro: 'Qué buscamos como equipo y hasta dónde llega nuestro trabajo.',
    vTitulo: 'Visión',
    vTexto: 'Que la información y los servicios de ASTER S.A. y de todas sus entidades estén protegidos, y que cada persona de la empresa sepa qué hacer para contribuir a ello.',
    aTitulo: 'Alcance',
    aTexto: 'Redes, sistemas, equipos y usuarios de ASTER S.A. y de sus sucursales y entidades.',
    aEnlaces: ['Lo que hacemos está en ', 'Servicios que prestamos', '; lo que no nos toca, en ', '¿A quién se lo pido?', '.'],
  },

  servicios: {
    titulo: 'Servicios que prestamos',
    intro: 'Así aplicamos los pilares en el día a día: que la información de la empresa (datos de clientes, operaciones, contraseñas, sistemas) no se pierda, no se filtre y no la manipule quien no debe.',
    ej: 'Ej.:',
    lista: [
      { nombre: 'Vigilar la red', texto: 'Analizamos el tráfico y los registros de los equipos para detectar comportamientos raros: virus, intrusiones, fugas de datos.', ejemplo: 'Un equipo que de pronto se conecta a servidores extraños de madrugada.' },
      { nombre: 'Responder a incidentes', texto: 'Cuando algo pasa, coordinamos la respuesta: contener el daño, investigar qué ocurrió y evitar que se repita.', ejemplo: 'Alguien abrió un adjunto malicioso y el equipo empezó a cifrar archivos.' },
      { nombre: 'Buscar debilidades', texto: 'Revisamos sistemas y equipos en busca de fallos de seguridad antes de que los encuentre un atacante, y pedimos que se corrijan.', ejemplo: 'Un servidor con una versión de software con fallos conocidos.' },
      { nombre: 'Definir las reglas', texto: 'Proponemos las políticas de seguridad: cómo deben ser las contraseñas, qué se puede instalar, cómo se dan y quitan accesos.', ejemplo: 'Las cuentas de quien deja la empresa se desactivan el mismo día.' },
      { nombre: 'Controlar los accesos', texto: 'Revisamos que cada persona tenga acceso solo a lo que necesita y que las cuentas privilegiadas estén protegidas.', ejemplo: 'Detectar una cuenta de administrador que nadie usa desde hace meses.' },
      { nombre: 'Asesorar', texto: 'Antes de montar un sistema nuevo, contratar un servicio o publicar una aplicación, revisamos que cumpla lo mínimo en seguridad.', ejemplo: 'Comprobar que una aplicación nueva no guarda contraseñas en claro.' },
      { nombre: 'Concienciar', texto: 'La mayoría de los ataques empiezan engañando a una persona. Formamos y avisamos sobre engaños que están circulando.', ejemplo: 'Aviso de una campaña de correos falsos que imitan al banco.' },
    ],
  },

  directorio: {
    titulo: '¿A quién se lo pido?',
    intro: 'Muchas cosas de informática no son del SOC. Aquí tienes a quién dirigirte y cuál es nuestro papel en cada caso.',
    busca: 'Busca tu problema',
    placeholder: 'Ej.: impresora, internet…',
    limpiar: 'Limpiar búsqueda y filtro',
    filtrar: 'Filtrar por área',
    todas: 'Todas',
    cols: ['Si necesitas…', 'Pídeselo a', 'El papel del SOC'],
    vacio: ['No encontramos nada parecido. Si no sabes a quién pedírselo, ', 'escríbenos', ' y te orientamos.'],
    // area: clave de areas · claves: palabras extra para el buscador (sin tildes)
    filas: [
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
    ],
  },

  granFrase: ['La seguridad es de todos.', 'Nosotros ponemos las reglas y vigilamos.'],

  mitos: {
    titulo: 'Mitos frecuentes',
    lista: [
      ['La seguridad es cosa del SOC', 'La seguridad es de todos. Nosotros ponemos reglas y vigilamos, pero una contraseña compartida o un enlace abierto sin pensar puede saltarse cualquier protección. Tú eres la primera línea.'],
      ['El SOC lee mi correo y ve lo que hago', 'No. Vigilamos comportamientos anómalos (conexiones, alertas, patrones de ataque), no el contenido de tu trabajo. Solo se revisa información concreta cuando hay un incidente que lo justifica y con la autorización correspondiente.'],
      ['Si me equivoco y aviso, me van a regañar', 'Al contrario: avisar pronto es lo que más ayuda. Un clic en un enlace malo se arregla en minutos si nos enteramos enseguida; si se oculta, puede afectar a toda la empresa. No buscamos culpables, buscamos contener el daño.'],
      ['El SOC solo pone trabas', 'Buscamos el equilibrio entre trabajar cómodo y trabajar seguro. Si una regla te impide hacer tu trabajo, cuéntanoslo: casi siempre hay una forma segura de hacerlo.'],
      ['Tengo antivirus, así que estoy protegido', 'El antivirus ayuda, pero no detiene engaños: si entregas tu contraseña en una página falsa, ningún antivirus lo impide. Desconfía de las prisas, de los premios y de quien te pida claves.'],
    ],
  },

  practicas: {
    titulo: 'Tres buenas prácticas para todos',
    intro: 'Tres hábitos sencillos que evitan la mayoría de los problemas y que están al alcance de cualquier persona de la empresa.',
    aclaracion: ['Si algo de esto no está disponible en tus sistemas o no sabes cómo activarlo, ', 'escríbenos', ' y te ayudamos.'],
    lista: [
      { nombre: 'Mantén todo actualizado', texto: 'Las actualizaciones del sistema y de los programas corrigen fallos que los atacantes ya conocen. Instálalas cuando aparezcan, sin dejarlas para después.', ejemplo: 'Reiniciar el equipo cuando te lo pide para terminar de instalar una actualización.' },
      { nombre: 'Una contraseña distinta para cada servicio', texto: 'Si usas la misma clave en todas partes, el robo en un solo sitio abre todas tus cuentas. Usa claves largas y únicas, y un gestor de contraseñas si lo necesitas.', ejemplo: 'Una frase larga que solo uses para el correo de la empresa.' },
      { nombre: 'Activa el doble factor', texto: 'Además de la contraseña, se pide un segundo paso, como un código en tu móvil. Así, aunque alguien consiga tu clave, no puede entrar.', ejemplo: 'Confirmar el acceso desde una aplicación de autenticación en tu teléfono.' },
    ],
  },

  comparador: {
    titulo: 'Prueba: ¿qué tiene de raro este correo?',
    texto: 'Desliza para ver las señales de alerta. Es un ejemplo inventado.',
    aria: 'Deslizar para ver las señales de alerta del correo',
    bandeja: 'Bandeja de entrada',
    de: 'De:', asunto: 'Asunto:', adjunto: 'Adjunto:',
    correo: {
      de: '"Soporte Técnico" <soporte@aster-ayuda.example>',
      asunto: 'URGENTE: su cuenta será bloqueada hoy',
      saludo: 'Estimado usuario,',
      cuerpo: ' hemos detectado actividad inusual. Para evitar el bloqueo, verifique su contraseña ',
      plazo: 'en las próximas 2 horas',
      enlace: 'https://aster-verifica.example/acceso',
      adjuntoNombre: 'factura_pendiente.zip',
    },
    senales: [
      ['Remitente raro', 'El dominio no es el de la empresa, aunque el nombre parezca de soporte.'],
      ['Urgencia y amenaza', 'Te meten prisa para que no te pares a pensar.'],
      ['Saludo genérico', 'No usa tu nombre: es el mismo mensaje para mucha gente.'],
      ['Enlace que no es el nuestro', 'Pasa el cursor por encima (o mantén pulsado) y mira a dónde lleva de verdad.'],
      ['Adjunto inesperado', 'Un .zip de una factura que no esperabas es una señal clásica.'],
    ],
  },

  incidentes: {
    titulo: 'Posibles escenarios de incidente',
    intro: 'Situaciones en las que debe comunicarse con el SOC, y qué hacer mientras se atiende.',
    reportarTitulo: 'Escenarios que deben reportarse',
    contactoTitulo: 'Contacto',
    pendiente: 'Pendiente de publicar',
    correo: 'Correo',
    telefono: 'Teléfono',
    nota: 'Para urgencias, llama. Para dudas, escribe.',
    pasosTitulo: 'Mientras llegamos: la seguridad comienza por ti',
    reportar: [
      'Recibiste un correo o mensaje sospechoso, o ya abriste un enlace o adjunto raro.',
      'Tu equipo hace cosas extrañas: ventanas que se abren solas, archivos con nombres raros, mucha lentitud repentina.',
      'Aparece un mensaje pidiendo un pago para recuperar tus archivos.',
      'Diste tu contraseña a alguien o la escribiste en una página dudosa.',
      'Perdiste un equipo, móvil o memoria USB con información de la empresa.',
      'El antivirus te mostró una alerta.',
    ],
    pasos: [
      ['No apagues el equipo.', 'Desconecta el cable de red o el wifi.'],
      ['No borres nada', 'ni intentes arreglarlo por tu cuenta.'],
      ['Anota', 'qué hiciste, qué viste y a qué hora.'],
      ['Avísanos', 'por la vía más rápida.'],
    ],
  },
}

const en = {
  lang: 'en',
  titulo: 'Security Operations Center (SOC) · ASTER',
  descripcion: 'What the SOC (Security Operations Center) does, where its work ends, and who to ask for each thing.',
  saltar: 'Skip to content',
  menuAria: 'Sections',
  idioma: { boton: 'Español', aria: 'Cambiar el idioma a español' },
  pie: 'SOC · Security Operations Center · ASTER · Updated:',

  areas: {
    hw: 'Hardware & Networks',
    net: 'Internet Group',
    infra: 'Infrastructure Mgmt',
    dev: 'Development',
    ciber: 'SOC',
  },

  menu: [
    ['que-es', 'Concepts'],
    ['vision', 'Vision and scope'],
    ['hacemos', 'Services'],
    ['quien', 'Who do I ask?'],
    ['mitos', 'Myths'],
    ['practicas', 'Good practices'],
    ['avisar', 'Contact'],
  ],

  portada: {
    logoAlt: 'ASTER S.A. Applications, technology solutions and networks',
    h1: 'Security Operations Center (SOC)',
    entradilla: 'We protect the company’s information: we **monitor**, we **prevent** and we **respond** when something happens. We don’t repair equipment or administer the systems, but we make sure it is all done securely.',
    aviso: ['Incident or something suspicious?', 'Tell us now'],
    sputnik: 'The gold dot recreates the orbit of Sputnik 1, the first artificial satellite (1957), live: one trip around Earth every 96 minutes, same as the real one.',
    estaciones: {
      invierno: 'Winter in the northern hemisphere',
      primavera: 'Spring in the northern hemisphere',
      verano: 'Summer in the northern hemisphere',
      otono: 'Autumn in the northern hemisphere',
    },
    estacionCorta: { invierno: 'Winter', primavera: 'Spring', verano: 'Summer', otono: 'Autumn' },
  },

  queEs: {
    titulo: 'Cybersecurity in one minute',
    intro: 'The essentials to understand the rest of the page: what we protect and what it rests on.',
    destacado: 'Cybersecurity is the set of measures that protect systems, networks and programs from digital attacks. These attacks usually aim to **access, alter or destroy sensitive information**, demand money in exchange for returning it, or bring the company’s work to a halt.',
    pilaresTitulo: 'It rests on five pillars',
    pilaresTexto: 'No single tool is enough: the pillars complement each other and, if one fails, the others reduce the damage.',
    noVideo: 'Your browser cannot play the video.',
    video: 'Video · 1 minute',
    enAster: 'At ASTER:',
    y: ' and ',
  },

  pilares: [
    { nombre: 'Protect the infrastructure', texto: 'Networks, servers and equipment that are well configured, segregated and up to date.', servicios: ['Monitor the network', 'Find weaknesses'] },
    { nombre: 'Manage identities and access', texto: 'Each person gets in only to what they need, with two-factor authentication and regular reviews.', servicios: ['Control access'] },
    { nombre: 'Raise awareness and train', texto: 'Many incidents start with a human error: people are the first line of defense.', servicios: ['Raise awareness'] },
    { nombre: 'Respond and recover', texto: 'A clear plan for when something happens: who does what, how the damage is contained and how things return to normal.', servicios: ['Respond to incidents'] },
    { nombre: 'Comply with the rules', texto: 'Follow internal policies and applicable laws, and be able to prove it.', servicios: ['Define the rules', 'Advise'] },
  ],

  vision: {
    titulo: 'Vision and scope',
    intro: 'What we aim for as a team and how far our work reaches.',
    vTitulo: 'Vision',
    vTexto: 'That the information and services of ASTER S.A. and all its entities are protected, and that everyone in the company knows what to do to help.',
    aTitulo: 'Scope',
    aTexto: 'Networks, systems, equipment and users of ASTER S.A. and its branches and entities.',
    aEnlaces: ['What we do is in ', 'Services we provide', '; what is not ours, in ', 'Who do I ask?', '.'],
  },

  servicios: {
    titulo: 'Services we provide',
    intro: 'This is how we apply the pillars day to day: so that the company’s information (customer data, operations, passwords, systems) is not lost, not leaked and not tampered with by anyone who shouldn’t.',
    ej: 'E.g.:',
    lista: [
      { nombre: 'Monitor the network', texto: 'We analyze traffic and equipment logs to detect odd behavior: viruses, intrusions, data leaks.', ejemplo: 'A computer that suddenly connects to strange servers in the middle of the night.' },
      { nombre: 'Respond to incidents', texto: 'When something happens, we coordinate the response: contain the damage, investigate what occurred and prevent it from happening again.', ejemplo: 'Someone opened a malicious attachment and the computer started encrypting files.' },
      { nombre: 'Find weaknesses', texto: 'We review systems and equipment for security flaws before an attacker finds them, and ask for them to be fixed.', ejemplo: 'A server running a software version with known flaws.' },
      { nombre: 'Define the rules', texto: 'We propose the security policies: what passwords should look like, what can be installed, how access is granted and removed.', ejemplo: 'The accounts of people who leave the company are disabled the same day.' },
      { nombre: 'Control access', texto: 'We check that each person has access only to what they need and that privileged accounts are protected.', ejemplo: 'Detecting an administrator account that nobody has used for months.' },
      { nombre: 'Advise', texto: 'Before setting up a new system, hiring a service or publishing an application, we check that it meets the security minimum.', ejemplo: 'Checking that a new application does not store passwords in plain text.' },
      { nombre: 'Raise awareness', texto: 'Most attacks start by tricking a person. We train people and warn them about scams that are going around.', ejemplo: 'A notice about a campaign of fake emails imitating the bank.' },
    ],
  },

  directorio: {
    titulo: 'Who do I ask?',
    intro: 'Many IT matters are not the SOC’s. Here is who to go to and what our role is in each case.',
    busca: 'Search for your problem',
    placeholder: 'E.g.: printer, internet…',
    limpiar: 'Clear search and filter',
    filtrar: 'Filter by area',
    todas: 'All',
    cols: ['If you need…', 'Ask', 'The SOC’s role'],
    vacio: ['We found nothing similar. If you don’t know who to ask, ', 'write to us', ' and we’ll point you in the right direction.'],
    filas: [
      { quiero: 'Your PC, screen, keyboard or mouse repaired', area: 'hw', papel: 'None, unless you suspect a virus.', claves: 'pc computer laptop does not turn on slow screen keyboard mouse hardware repair fix' },
      { quiero: 'The printer or scanner to work', area: 'hw', papel: 'None.', claves: 'printer print scanner scan' },
      { quiero: 'A network point, wifi or cable that does not work', area: 'hw', papel: 'We check that the network is properly segregated and that unknown devices do not connect.', claves: 'cable network wifi connection network point switch no network' },
      { quiero: 'To install a program', area: 'hw', papel: 'We say which programs are allowed and which are not because of risk.', claves: 'install program software application office license' },
      { quiero: 'Internet access or to unblock a page', area: 'net', papel: 'We define which types of pages are blocked for being dangerous.', claves: 'internet browse page blocked web access proxy' },
      { quiero: 'Email problems (not arriving, full mailbox…)', area: 'infra', papel: 'We review suspicious emails and anti-scam filters. **If an email looks odd to you, tell us.**', claves: 'mail email mailbox zimbra full not arriving' },
      { quiero: 'To recover a password, or create or close an account', area: 'infra', papel: 'We define the password rules and check that accounts are closed on time.', claves: 'forgotten password locked account new user create delete close' },
      { quiero: 'A system or server that is down', area: 'infra', papel: 'We only step in if the outage may be due to an attack.', claves: 'server system down not working application slow outage' },
      { quiero: 'To recover a deleted file (backups)', area: 'infra', papel: 'We check that backups exist and can be restored. You ask Infrastructure Mgmt to do the restoring.', claves: 'backup copy recover deleted file restore' },
      { quiero: 'A new application or a change to an existing one', area: 'dev', papel: 'We review security before it goes live.', claves: 'programming development new application feature bug app api' },
      { quiero: 'The antivirus shows an alert', area: 'ciber', papel: '**Yes, it is ours.** Don’t ignore it: tell us.', claves: 'virus antivirus kaspersky alert threat' },
      { quiero: 'You received a suspicious email, message or call', area: 'ciber', papel: '**Yes, it is ours.** Don’t open links or attachments; forward it to us.', claves: 'suspicious email phishing strange link attachment scam fraud' },
      { quiero: 'You think someone got into your account or computer', area: 'ciber', papel: '**Yes, it is ours.** Tell us immediately.', claves: 'hack hacked theft compromised account strange access unknown session' },
      { quiero: 'You lost a laptop, phone or USB drive with company data', area: 'ciber', papel: '**Yes, it is ours.** Tell us even if you think it held nothing important.', claves: 'lost stolen laptop usb drive memory phone mobile' },
    ],
  },

  granFrase: ['Security is everyone’s job.', 'We set the rules and keep watch.'],

  mitos: {
    titulo: 'Common myths',
    lista: [
      ['Security is the SOC’s job', 'Security is everyone’s job. We set rules and keep watch, but a shared password or a link opened without thinking can bypass any protection. You are the first line.'],
      ['The SOC reads my email and sees what I do', 'No. We watch for anomalous behavior (connections, alerts, attack patterns), not the content of your work. Specific information is reviewed only when an incident justifies it and with the proper authorization.'],
      ['If I make a mistake and report it, I’ll get scolded', 'Quite the opposite: reporting early helps the most. A click on a bad link is fixed in minutes if we find out right away; if it is hidden, it can affect the whole company. We are not looking for culprits, we are looking to contain the damage.'],
      ['The SOC only creates obstacles', 'We look for a balance between working comfortably and working securely. If a rule keeps you from doing your job, tell us: there is almost always a secure way to do it.'],
      ['I have antivirus, so I’m protected', 'Antivirus helps, but it doesn’t stop scams: if you hand over your password on a fake page, no antivirus can prevent it. Be wary of rushes, prizes and anyone who asks for your passwords.'],
    ],
  },

  practicas: {
    titulo: 'Three good practices for everyone',
    intro: 'Three simple habits that prevent most problems and are within reach of anyone in the company.',
    aclaracion: ['If any of this is not available on your systems or you don’t know how to turn it on, ', 'write to us', ' and we’ll help.'],
    lista: [
      { nombre: 'Keep everything up to date', texto: 'System and program updates fix flaws that attackers already know about. Install them as soon as they appear, without putting them off.', ejemplo: 'Restarting your computer when it asks, to finish installing an update.' },
      { nombre: 'A different password for each service', texto: 'If you use the same password everywhere, a theft at a single site opens all your accounts. Use long, unique passwords, and a password manager if you need one.', ejemplo: 'A long phrase that you only use for your company email.' },
      { nombre: 'Turn on two-factor authentication', texto: 'In addition to the password, a second step is required, such as a code on your phone. That way, even if someone gets your password, they can’t get in.', ejemplo: 'Confirming the login from an authenticator app on your phone.' },
    ],
  },

  comparador: {
    titulo: 'Try it: what is odd about this email?',
    texto: 'Slide to see the warning signs. It is a made-up example.',
    aria: 'Slide to see the warning signs of the email',
    bandeja: 'Inbox',
    de: 'From:', asunto: 'Subject:', adjunto: 'Attachment:',
    correo: {
      de: '"Technical Support" <support@aster-help.example>',
      asunto: 'URGENT: your account will be blocked today',
      saludo: 'Dear user,',
      cuerpo: ' we have detected unusual activity. To avoid the block, please verify your password ',
      plazo: 'within the next 2 hours',
      enlace: 'https://aster-verify.example/login',
      adjuntoNombre: 'pending_invoice.zip',
    },
    senales: [
      ['Odd sender', 'The domain is not the company’s, even though the name sounds like support.'],
      ['Urgency and threats', 'They rush you so you don’t stop to think.'],
      ['Generic greeting', 'It doesn’t use your name: it is the same message for many people.'],
      ['A link that is not ours', 'Hover over it (or press and hold) and look at where it really goes.'],
      ['Unexpected attachment', 'A .zip of an invoice you weren’t expecting is a classic sign.'],
    ],
  },

  incidentes: {
    titulo: 'Possible incident scenarios',
    intro: 'Situations in which you should contact the SOC, and what to do while it is being handled.',
    reportarTitulo: 'Scenarios that must be reported',
    contactoTitulo: 'Contact',
    pendiente: 'Not published yet',
    correo: 'Email',
    telefono: 'Phone',
    nota: 'For emergencies, call. For questions, write.',
    pasosTitulo: 'Until we arrive: security starts with you',
    reportar: [
      'You received a suspicious email or message, or you already opened a strange link or attachment.',
      'Your computer is doing odd things: windows opening on their own, files with strange names, sudden heavy slowness.',
      'A message appears demanding a payment to recover your files.',
      'You gave your password to someone or typed it into a dubious page.',
      'You lost a computer, phone or USB drive with company information.',
      'The antivirus showed you an alert.',
    ],
    pasos: [
      ['Don’t turn the computer off.', 'Unplug the network cable or disconnect wifi.'],
      ['Don’t delete anything', 'or try to fix it yourself.'],
      ['Write down', 'what you did, what you saw and at what time.'],
      ['Tell us', 'by the fastest means.'],
    ],
  },
}

export const TEXTOS = { es, en }
