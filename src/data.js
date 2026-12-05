// Datos del portfolio. Edita aquí tu información.

// Pon tu correo de Gmail aquí. Los mensajes del formulario llegarán a esta dirección.
export const GMAIL_DESTINO = 'tu-correo@gmail.com'

export const perfil = {
  nombre: 'Antonio José Caballero Muñoz',
  nombreCorto: 'antxniocaballero',
  titulo: 'Desarrollador multiplataforma y web',
  github: 'https://github.com/antxniocaballero',
  linkedin: 'https://www.linkedin.com/in/antonio-josé-caballero-muñoz-47ab7b441/',
  ubicacion: 'Murcia, España',
}

export const proyectos = [
  {
    id: 'houston',
    titulo: 'Proyecto Houston Ticket',
    descripcion:
      'Aplicación nativa para Android orientada a la gestión y seguimiento de incidencias técnica, esta permite crear tickets, asignar prioridades, comentar avances en tiempo real y mantener sincronizado el estado con base de datos',
    imagen: '/public/Proyecto_IA.jpg',
    github: 'https://github.com/antxniocaballero/Proyecto_Houston_ticket',
  },
  {
    id: 'adra',
    titulo: 'Proyecto Gestor Salud ADRA',
    descripcion:
      'Aplicación móvil desarrollada en equipo para el control de tratamientos médicos y la adherencia terapéutica, incluye calendario de tomas, recordatorios y gestión compartida entre pacientes y cuidadores',
    imagen: '/public/Proyecto_ADRA.jpg',
    github: 'https://github.com/antxniocaballero/Gestor_Salud_ADRA',
  },
  {
    id: 'gastrovote',
    titulo: 'Proyecto GastroVote',
    descripcion:
      'Aplicación interactiva desarrollada en Java enfocada en la valoración y votación gastronómica, diseñada con una interfaz visual cuidada y lógica multimedia para gestionar participantes y resultados en tiempo real',
    imagen: '/public/Proyecto_GastroVote.jpg',
    github: 'https://github.com/antxniocaballero/Proyecto_GastroVote_ACM',
  },
  {
    id: 'erp',
    titulo: 'Proyecto MusicMurcia',
    descripcion:
      'Sistema de escritorio para la gestión integral de inventario, ventas y catálogo de productos y ncluye interfaz personalizada, control de stock y conexión directa con base de datos relacional',
    imagen: '/public/Proyecto_ERP.jpg',
    github: 'https://github.com/antxniocaballero/ERP_ACM',
  },
]

export const tecnologias = [
  'Java', 'Android SDK', 'Python', 'React', 'Tailwind CSS', 'JavaScript',
  'HTML', 'CSS', 'SQL', 'MySQL', 'PostgreSQL', 'Odoo', 'Git', 'Linux',
]

export const stackTecnologias = [
  { id: 'java', nombre: 'Java', categoria: 'movil', icono: 'Coffee', descripcion: 'Desarrollo de apps Android nativas, lógica orientada a objetos, programación concurrente y acceso a datos con JDBC e Hibernate' },
  { id: 'android', nombre: 'Android SDK', categoria: 'movil', icono: 'Smartphone', descripcion: 'Interfaces móviles en XML con Material Design, navegación entre pantallas, consumo de APIs y persistencia local' },
  { id: 'python', nombre: 'Python', categoria: 'movil', icono: 'Code2', descripcion: 'Aplicaciones de escritorio con PySide6 y Qt Designer, automatización de tareas, análisis de datos y módulos ERP' },
  { id: 'react', nombre: 'React', categoria: 'frontend', icono: 'Atom', descripcion: 'Interfaces web modulares, gestión de estado, componentes reutilizables y aplicaciones SPA interactivas' },
  { id: 'tailwind', nombre: 'Tailwind CSS', categoria: 'frontend', icono: 'Wind', descripcion: 'Maquetación rápida y responsive, sistemas de espaciado limpios y adaptabilidad a cualquier pantalla' },
  { id: 'js', nombre: 'JavaScript', categoria: 'frontend', icono: 'Braces', descripcion: 'Lógica dinámica en cliente, manipulación del DOM, consumo asíncrono de servicios REST e interactividad web' },
  { id: 'html-css', nombre: 'HTML & CSS', categoria: 'frontend', icono: 'LayoutTemplate', descripcion: 'Estructura semántica y accesible, animaciones fluidas, layouts con Grid y Flexbox adaptados a UX/UI' },
  { id: 'sql', nombre: 'SQL / MySQL / PostgreSQL', categoria: 'backend', icono: 'Database', descripcion: 'Modelado de bases de datos relacionales, consultas complejas, procedimientos almacenados, triggers y optimización' },
  { id: 'odoo', nombre: 'Odoo', categoria: 'backend', icono: 'Boxes', descripcion: 'Administración, despliegue en servidor y desarrollo de módulos personalizados de gestión empresarial e inventario' },
  { id: 'git-linux', nombre: 'Git & Linux', categoria: 'backend', icono: 'GitBranch', descripcion: 'Control de versiones colaborativo en GitHub, servidores Ubuntu, contenedores Docker y administración en terminal' },
]

export const filtrosStack = [
  { valor: 'todas', texto: 'Todas las tecnologías' },
  { valor: 'frontend', texto: 'Frontend y Web' },
  { valor: 'movil', texto: 'Desarrollo Móvil y Escritorio' },
  { valor: 'backend', texto: 'Backend, Bases de Datos y Sistemas' },
]

export const etiquetasCategoria = {
  frontend: 'Frontend y Web',
  movil: 'Móvil y Escritorio',
  backend: 'Backend y Datos',
}
// ─── SOBRE MÍ ─────────────────────────────────────────────
// Edita aquí todo el contenido de la vista. No hace falta tocar componentes.
export const sobreMi = {
  historia: [
    'Soy Antonio José Caballero Muñoz, estudiante de Desarrollo de Aplicaciones Multiplataforma en Murcia, construyo aplicaciones móviles, de escritorio y web',
    'Aprendo creando proyectos reales, por eso cada práctica la enfoco en bases de datos, diseño de interfaces y trabajo en equipo',
    'Me interesa el diseño UX/UI porque una buena aplicación tiene que ser fácil de usar, no solo funcionar',
  ],

  mapa: {
    consulta: 'IES Ingeniero de la Cierva, Patiño, Murcia',
    etiqueta: 'IES Ingeniero de la Cierva · Murcia, España',
  },

  // Formación académica. Completa los campos marcados como "completar".
  formacion: [
    {
      titulo: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (2º DAM)',
      centro: 'IES Ingeniero de la Cierva, Murcia',
      estado: 'En curso',
      descripcion: 'Desarrollo Android, Java, Python, bases de datos, sistemas ERP y diseño de interfaces.',
      icono: 'GraduationCap',
    },
    {
      titulo: 'Título de Bachillerato',
      centro: 'Instituto: completar en src/data.js',
      estado: 'Modalidad: completar · Años: completar',
      descripcion: 'Sustituye estos textos por el nombre del instituto, la modalidad y los años exactos.',
      icono: 'BookOpen',
    },
  ],

  // Proyectos y trayectoria práctica.
  experiencia: [
    {
      titulo: 'Gestor Salud ADRA',
      tipo: 'Proyecto intermodular · 2º DAM',
      descripcion: 'Aplicación en Java para la gestión de salud y medicación, desarrollada en equipo.',
      etiquetas: ['Java', 'Trabajo en equipo'],
    },
    {
      titulo: 'Proyecto Houston Ticket',
      tipo: 'Proyecto en equipo · 2º DAM',
      descripcion: 'Aplicación móvil para la gestión de tickets e incidencias, desarrollada en equipo.',
      etiquetas: ['Android', 'Java', 'SQL'],
    },
    {
      titulo: 'Aprendizaje práctico continuo',
      tipo: 'Desarrollo web y diseño',
      descripcion: 'Arquitectura de software, despliegue de servidores y práctica diaria con React, Tailwind CSS y UX/UI.',
      etiquetas: ['React', 'Tailwind', 'Linux'],
    },
  ],

  // Prácticas o empleos concretos. Añade un objeto por cada uno; se mostrarán junto a la experiencia.
  // Ejemplo:
  // { titulo: 'Prácticas en X', tipo: 'Empresa · Ciudad', descripcion: '…', etiquetas: ['React'] },
  practicas: [],

  // Qué estás haciendo y aprendiendo ahora.
  ahora: [
    {
      titulo: 'Desarrollo Multiplataforma & Full Stack',
      texto: 'Consolidando aplicaciones conectadas a bases de datos reales.',
      icono: 'Layers',
    },
    {
      titulo: 'Diseño UX/UI',
      texto: 'Creando interfaces limpias, accesibles y centradas en el usuario.',
      icono: 'PenTool',
    },
    {
      titulo: 'Prototipado e Inteligencia Artificial',
      texto: 'Integrando flujos modernos de desarrollo y automatización.',
      icono: 'Sparkles',
    },
  ],
}
// ─── MI ENTORNO DE TRABAJO ────────────────────────────────
export const entorno = {
  grupos: [
    {
      titulo: 'Sistemas',
      icono: 'Monitor',
      items: ['Windows 11', 'Kali Linux / Ubuntu Server', 'VirtualBox y Docker'],
    },
    {
      titulo: 'IDEs y código',
      icono: 'Terminal',
      items: ['VS Code', 'Android Studio', 'Eclipse', 'DBeaver'],
    },
    {
      titulo: 'Diseño y arquitectura',
      icono: 'PenTool',
      items: ['Figma (prototipado UX/UI)', 'Git y GitHub', 'Despliegue de servicios'],
    },
  ],

  // Música mientras programo.
  // Para mostrar un reproductor de Spotify, pega en embedUrl el enlace de embed de la playlist.
  // Ejemplo: 'https://open.spotify.com/embed/playlist/TU_ID?utm_source=generator'
musica: {
  playlist: 'The Hardest Parte',
  genero: 'Coldplay',
  enlace: 'https://open.spotify.com/track/4Tw9JYF9HOuPRyccNWMgwf',
  embedUrl: 'https://open.spotify.com/embed/track/4Tw9JYF9HOuPRyccNWMgwf?utm_source=generator&si=150ed93cb06343d7',
  },
}

// ─── BITÁCORA TÉCNICA · DECISIONES DETRÁS DEL CÓDIGO ─────
// Para añadir una entrada, copia un objeto y cambia los textos.
export const bitacora = [
  {
    id: 'houston-sincronizacion',
    titulo: 'Sincronización en tiempo real en Houston Ticket',
    contexto: 'Android · Java / XML',
    etiquetas: ['Android', 'Java', 'XML', 'SQL'],
    problema:
      'El técnico tenía que recargar la pantalla para ver si una incidencia había cambiado de estado o tenía nuevos comentarios.',
    solucion:
      'Organicé los estados de cada ticket en un flujo fijo (abierto, en curso, resuelto) y guardé los comentarios en la misma base de datos. Así cada cambio se refleja en la lista y en el detalle sin pasos extra.',
    aprendizaje:
      'Definir los estados antes de programar evita muchos errores. Un flujo claro hace que la interfaz sea más fácil de entender.',
  },
  {
    id: 'adra-accesibilidad',
    titulo: 'Diseño accesible en Gestor Salud ADRA',
    contexto: 'Móvil · UX/UI',
    etiquetas: ['Android', 'UX/UI', 'Accesibilidad'],
    problema:
      'Los pacientes y los cuidadores necesitan saber a qué hora toca cada medicación, y un calendario lleno de datos confunde.',
    solucion:
      'Usé pocos colores, textos grandes y avisos con icono y texto a la vez, para que no dependan solo del color. El calendario muestra solo el día actual con las tomas pendientes en primer plano.',
    aprendizaje:
      'Pensar en el usuario que menos usa la app marca la diferencia. Un diseño sencillo sirve a más personas.',
  },
  {
    id: 'erp-arquitectura',
    titulo: 'Arquitectura y despliegue del ERP y Odoo',
    contexto: 'Python · PostgreSQL · Linux',
    etiquetas: ['Python', 'PostgreSQL', 'Linux', 'Docker'],
    problema:
      'Necesitaba controlar stock, ventas y servicios en servidor sin que un fallo en una parte afectara al resto.',
    solucion:
      'Elegí PostgreSQL porque las relaciones entre productos, pedidos y stock necesitan integridad. Separé cada servicio en su propio contenedor con Docker en un servidor Linux, así se puede reiniciar o probar uno sin tocar los demás.',
    aprendizaje:
      'Una base de datos relacional bien diseñada cuesta más al principio, pero ahorra muchos problemas cuando el sistema crece.',
  },
]
