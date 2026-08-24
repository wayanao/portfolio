import { Boxes, Database, Layers, Server } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, StaggerGroup, StaggerItem } from '../components/ui/Reveal'
import { TiltCard } from '../components/ui/TiltCard'

const PILLARS = [
  {
    icon: Boxes,
    title: 'Producto',
    description: 'De la idea a producción.',
  },
  {
    icon: Server,
    title: 'Backend',
    description: 'APIs y arquitectura.',
  },
  {
    icon: Layers,
    title: 'Frontend',
    description: 'Interfaces modernas.',
  },
  {
    icon: Database,
    title: 'Database',
    description: 'Datos y PostgreSQL.',
  },
]

export function About() {
  return (
    <section id="sobre-mi" className="relative py-28 sm:py-32" aria-label="Sobre mí">
      <div className="container-page">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <SectionHeading index="01" eyebrow="Sobre mí" title="Construyo con criterio, no solo con código" />

          <div className="flex flex-col gap-8">
            <Reveal delay={0.1} className="space-y-5 text-base leading-relaxed text-slate-400 sm:text-lg">
              <p>
                Soy desarrollador Full Stack y estudiante de Ingeniería de Sistemas. Me apasiona
                transformar problemas reales en productos digitales funcionales.
              </p>
              <p>
                Mi trabajo no se limita a crear interfaces: diseño bases de datos, construyo APIs,
                desarrollo el frontend, despliego en producción y mantengo lo que ya está en uso.
              </p>
              <p>
                Actualmente desarrollo{' '}
                <span className="font-medium text-cyan-300">Auligo</span>, una plataforma SaaS
                orientada a la gestión académica y administrativa de instituciones educativas.
              </p>
            </Reveal>

            <StaggerGroup className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {PILLARS.map((pillar) => (
                <StaggerItem key={pillar.title}>
                  <TiltCard className="h-full" tiltStrength={4}>
                    <div className="flex h-full flex-col gap-3 p-5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/15 to-blue-600/15 text-cyan-300">
                        <pillar.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{pillar.title}</p>
                        <p className="mt-0.5 text-xs text-slate-500">{pillar.description}</p>
                      </div>
                    </div>
                  </TiltCard>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  )
}
