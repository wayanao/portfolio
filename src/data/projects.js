// Fuente de datos de proyectos. Para agregar un nuevo proyecto, añade un
// objeto a este array: la UI de Proyectos y el showcase se actualizan solos.
//
// Campos opcionales (dejar `null`/`[]` si aún no existen):
//  - liveUrl, githubUrl        -> los botones solo se muestran si hay valor
//  - image                     -> ruta en /src/assets o import
//  - gallery                   -> screenshots adicionales para el case study
//
// Placeholders: cuando un dato aún no existe, se usa `null`/`[]` y la UI
// lo trata como "próximamente" en lugar de romper o inventar información.

import auligoLogin from '../assets/login_auligo.png'

export const projects = [
  {
    id: 'auligo',
    slug: 'auligo',
    featured: true,
    name: 'Auligo',
    tagline: 'Plataforma SaaS para la gestión académica y administrativa de instituciones educativas.',
    description:
      'Auligo es una plataforma que he diseñado y desarrollado para ayudar a instituciones educativas a administrar sus procesos académicos y administrativos desde una sola aplicación.',
    role: 'Fundador & Full Stack Developer',
    year: '2025 — Actualidad',
    image: auligoLogin, // captura de la pantalla de login
    gallery: [auligoLogin], // screenshots adicionales para /projects/auligo
    liveUrl: 'https://www.auligo.com',
    githubUrl: null, // repositorio, si se hace público
    tech: [
      'Python',
      'FastAPI',
      'React',
      'PostgreSQL',
      'Tailwind CSS',
      'JWT',
      'Vite',
      'Neon',
      'Render',
      'Vercel',
    ],
    features: [
      'Arquitectura SaaS multi-tenant',
      'Aislamiento de información por institución',
      'Gestión de estudiantes y profesores',
      'Cursos, materias y asignaciones',
      'Notas, asistencia y observaciones',
      'Boletines automatizados',
      'Pagos, egresos y préstamos',
      'Reportes administrativos',
      'Autenticación y autorización por roles',
      'Migraciones de base de datos',
      'Pruebas automatizadas',
      'Optimización de concurrencia',
      'Despliegue en producción',
    ],
    caseStudy: {
      problem:
        'Muchas instituciones educativas administran sus procesos académicos y administrativos —notas, asistencia, pagos, boletines— en herramientas dispersas (hojas de cálculo, formularios sueltos, procesos manuales). Esto genera información fragmentada, poco control por roles y procesos administrativos lentos.',
      solution:
        'Auligo centraliza la gestión académica y administrativa en una sola plataforma web, con una arquitectura multi-tenant que permite que cada institución opere de forma aislada y segura dentro de la misma aplicación, desde estudiantes y cursos hasta pagos y reportes.',
      architecture:
        'El backend está construido con FastAPI y expone una API REST organizada por dominios (académico, administrativo, autenticación). PostgreSQL en Neon almacena la información con un modelo relacional que soporta el aislamiento multi-tenant. El frontend en React (Vite + Tailwind CSS) consume la API mediante peticiones autenticadas con JWT. El despliegue se realiza con Render para el backend y Vercel para el frontend.',
      challenges: [
        {
          title: 'Aislamiento de datos multi-tenant',
          detail:
            'Garantizar que la información de cada institución esté completamente aislada de las demás, aplicando el filtrado de tenant de forma consistente en cada consulta y endpoint.',
        },
        {
          title: 'Autorización granular por roles',
          detail:
            'Diseñar un sistema de roles (administración, docentes, etc.) que controle con precisión qué puede ver y modificar cada tipo de usuario dentro de la plataforma.',
        },
        {
          title: 'Concurrencia y consistencia de datos',
          detail:
            'Optimizar el acceso concurrente a la base de datos en operaciones sensibles como notas, asistencia y pagos, evitando condiciones de carrera y manteniendo la integridad de la información.',
        },
        {
          title: 'Evolución del esquema de base de datos',
          detail:
            'Mantener migraciones de base de datos ordenadas y seguras a medida que la plataforma crece en módulos, sin romper los datos ya existentes de las instituciones activas.',
        },
      ],
      result:
        'Auligo se encuentra en desarrollo activo y despliegue en producción, evolucionando de forma continua a partir del uso real y la retroalimentación obtenida durante su construcción.',
    },
  },
  {
    id: 'coming-soon',
    slug: null,
    featured: false,
    placeholder: true,
    name: 'Próximamente',
    tagline: 'Nuevo proyecto en construcción.',
    description: 'Este espacio se reserva para el próximo proyecto que se agregue al portafolio.',
    tech: [],
  },
]

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug) ?? null

export const featuredProject = projects.find((project) => project.featured) ?? null

export const secondaryProjects = projects.filter((project) => !project.featured)
