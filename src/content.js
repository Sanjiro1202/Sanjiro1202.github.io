import epsPortada from './assets/eps-portada.webp'
import epsAgenda from './assets/eps-medico-agenda.webp'
import epsCitas from './assets/eps-paciente-citas.webp'
import epsTriaje from './assets/eps-enfermeria-triage.webp'
import epsUsuarios from './assets/eps-talento-humano.webp'

export const profile = {
  name: 'Santiago Otalora Leguizamo',
  role: 'Desarrollador full-stack junior',
  stack: 'Node.js · TypeScript · Angular · React',
  location: 'Bogotá, Colombia',
  intro:
    'Construyo APIs REST y aplicaciones web. Aquí hay un proyecto académico con código público y dos trabajos para clientes que describo sin nombres, por confidencialidad.',
}

export const links = [
  { label: 'Correo', text: 'santiagostar58@gmail.com', href: 'mailto:santiagostar58@gmail.com' },
  { label: 'LinkedIn', text: 'santiago-otalora', href: 'https://www.linkedin.com/in/santiago-otalora-7976a024b' },
  { label: 'GitHub', text: 'Sanjiro1202', href: 'https://github.com/Sanjiro1202' },
]

export const cases = [
  {
    id: 'caso-01',
    number: '01',
    title: 'Plataforma académica tipo EPS',
    summary:
      'Plataforma para gestionar servicios de una EPS, hecha en equipo como proyecto de curso. Quedó incompleta y nunca se usó en producción.',
    facts: [
      ['Tipo', 'Proyecto académico'],
      ['Equipo', '7 personas'],
      ['Estado', 'Incompleto, sin uso en producción'],
      ['Demo', 'No disponible'],
    ],
    workLabel: 'Mi aporte',
    work: [
      'Citas del paciente: calendario y agendamiento.',
      'Perfil del paciente: consulta y actualización de datos.',
      'Triaje de enfermería: formulario y visualización.',
      'Integración del frontend con los endpoints de los servicios.',
    ],
    figure: {
      src: epsPortada,
      width: 1200,
      height: 1075,
      alt: 'Portada del frontend académico Cuidarte EPS: mensaje «Cuidando tu salud con confianza», botón para iniciar sesión y cuatro tarjetas de servicios: hospitalizaciones, urgencias, atención médica especializada y medicamentos.',
      caption: 'Portada del frontend académico (captura local). Proyecto académico sin uso en producción ni demo funcional.',
    },
    gallery: {
      caption: 'Vistas internas del frontend con datos de ejemplo (capturas locales, sin demo funcional).',
      items: [
        {
          src: epsAgenda,
          width: 1200,
          height: 1135,
          label: 'Agenda médica',
          alt: 'Captura de la agenda médica con citas de ejemplo',
        },
        {
          src: epsCitas,
          width: 1200,
          height: 1062,
          label: 'Citas del paciente',
          alt: 'Captura de la lista de citas de un paciente con datos de ejemplo',
        },
        {
          src: epsTriaje,
          width: 1200,
          height: 1205,
          label: 'Triaje',
          alt: 'Captura de la tabla de triajes de enfermería con datos de ejemplo',
        },
        {
          src: epsUsuarios,
          width: 1200,
          height: 750,
          label: 'Gestión de usuarios',
          alt: 'Captura de la gestión de usuarios de Talento Humano con datos de ejemplo',
        },
      ],
    },
    stack: [
      'React 19', 'Vite', 'Tailwind CSS', 'React Router', 'axios', 'FullCalendar', 'Vitest',
      'FastAPI', 'SQLAlchemy', 'Supabase',
    ],
    link: {
      text: 'Ver el repositorio del frontend en GitHub',
      href: 'https://github.com/maestria-proyecto-eps/frontend-eps',
    },
  },
  {
    id: 'caso-02',
    number: '02',
    confidential: true,
    title: 'Gestión de beneficiarios y ayudas para una entidad social/educativa',
    summary:
      'Sistema de información para gestionar beneficiarios y ayudas de una entidad del sector social/educativo. Está en cierre y pruebas con el cliente.',
    facts: [
      ['Tipo', 'Proyecto para cliente'],
      ['Rol', 'Backend'],
      ['Estado', 'En cierre y pruebas con el cliente'],
    ],
    learned:
      'Pasé de JavaScript a TypeScript, de escribir SQL directo a usar un ORM, y empecé a validar los datos con esquemas.',
    stack: ['Node.js', 'TypeScript', 'Express', 'Prisma', 'MySQL', 'JWT', 'Zod'],
  },
  {
    id: 'caso-03',
    number: '03',
    confidential: true,
    title: 'Organizador de proyectos y tareas para una empresa de manufactura',
    summary:
      'Aplicación interna para organizar proyectos, tareas y recursos de una empresa de manufactura. Entregada, en soporte y con adopción inicial parcial.',
    facts: [
      ['Tipo', 'Proyecto para cliente'],
      ['Rol', 'Backend, despliegue y soporte'],
      ['Estado', 'Entregado, en soporte'],
    ],
    learned:
      'La hicimos con JavaScript y SQL directo, y eso dejó deuda técnica que hizo más difícil el mantenimiento. Por eso di el salto a TypeScript en el siguiente proyecto.',
    stack: ['JavaScript', 'Node.js', 'Express', 'Angular', 'SQL', 'Cloudinary'],
  },
]

export const about = [
  'Soy Ingeniero de Sistemas de la Universidad Distrital (2026) y Técnico en Programación de Software del SENA. Trabajo en backend con Node.js y TypeScript, y en frontend con Angular y React.',
  'Me interesan la calidad del código y la seguridad: validación de datos, roles y permisos, pruebas y despliegues reproducibles.',
]

export const availability =
  'Disponible para oportunidades como desarrollador junior en Bogotá.'

export const skills = [
  ['Backend', 'Node.js, TypeScript, JavaScript, Express, Prisma, Zod, JWT, SQL (MySQL)'],
  ['Frontend', 'Angular, React, Vite, HTML, CSS, Tailwind CSS'],
  ['Herramientas', 'Git, Docker, Swagger/OpenAPI'],
  ['Aprendiendo', 'Pruebas con Vitest y Playwright, Python, FastAPI, Supabase'],
]
