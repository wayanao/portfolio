// Línea de tiempo de experiencia. Agregar un nuevo ítem al inicio del array
// lo mostrará automáticamente como el más reciente.

export const experience = [
  {
    id: 'auligo',
    company: 'Auligo',
    role: 'Fundador & Full Stack Developer',
    period: '2025 — Actualidad',
    description:
      'Diseño, desarrollo y evolución de una plataforma SaaS para instituciones educativas: arquitectura multi-tenant, APIs con FastAPI, base de datos PostgreSQL y frontend en React.',
    highlights: [
      'Arquitectura SaaS multi-tenant con aislamiento de datos por institución',
      'Autenticación JWT y autorización basada en roles',
      'Módulos académicos y administrativos: notas, asistencia, boletines y pagos',
      'Despliegue y mantenimiento en producción (Render, Vercel, Neon)',
    ],
    current: true,
  },
]
