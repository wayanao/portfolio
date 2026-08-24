import { ExternalLink, LayoutDashboard, Plus, Sparkles } from 'lucide-react'
import { GithubIcon as Github } from '../components/icons/BrandIcons'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, StaggerGroup, StaggerItem } from '../components/ui/Reveal'
import { TiltCard } from '../components/ui/TiltCard'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { featuredProject, secondaryProjects } from '../data/projects'

function FeaturedProject({ project }) {
  return (
    <Reveal>
      <TiltCard tiltStrength={2.5} className="overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[1fr_1fr]">
          {/* Visual */}
          <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden border-b border-white/8 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 p-10 lg:min-h-[420px] lg:border-b-0 lg:border-r">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
                backgroundSize: '36px 36px',
              }}
            />
            <div className="absolute -left-10 -top-10 h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl" />
            <div className="absolute -bottom-10 -right-10 h-56 w-56 rounded-full bg-violet-500/15 blur-3xl" />

            {project.image ? (
              <img
                src={project.image}
                alt={`Vista previa de ${project.name}`}
                className="relative z-10 w-full rounded-xl border border-white/10 shadow-2xl"
                loading="lazy"
              />
            ) : (
              <div className="relative z-10 flex flex-col items-center gap-3 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-cyan-300">
                  <LayoutDashboard className="h-7 w-7" aria-hidden="true" />
                </span>
                <p className="text-sm text-slate-500">
                  Capturas de producto próximamente
                </p>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
            <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Proyecto principal
            </span>

            <h3 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              {project.name}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-400">{project.tagline}</p>

            <p className="mt-4 text-sm leading-relaxed text-slate-500">{project.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.slice(0, 8).map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button to={`/projects/${project.slug}`} icon={ExternalLink}>
                Detalles
              </Button>
              {project.liveUrl && (
                <Button href={project.liveUrl} target="_blank" rel="noreferrer" variant="outline" icon={ExternalLink}>
                  Ver proyecto
                </Button>
              )}
              {project.githubUrl && (
                <Button href={project.githubUrl} target="_blank" rel="noreferrer" variant="ghost" icon={Github}>
                  GitHub
                </Button>
              )}
            </div>
          </div>
        </div>
      </TiltCard>
    </Reveal>
  )
}

function SecondaryProject({ project }) {
  if (project.placeholder) {
    return (
      <StaggerItem>
        <div className="flex h-full min-h-[220px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/12 bg-white/[0.015] p-8 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-slate-500">
            <Plus className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="text-sm font-medium text-slate-400">{project.name}</p>
          <p className="text-xs text-slate-600">{project.tagline}</p>
        </div>
      </StaggerItem>
    )
  }

  return (
    <StaggerItem>
      <TiltCard className="h-full" tiltStrength={5}>
        <div className="flex h-full flex-col p-6">
          <h4 className="font-display text-lg font-semibold text-white">{project.name}</h4>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{project.tagline}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.slice(0, 4).map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-3">
            {project.slug && (
              <Button to={`/projects/${project.slug}`} variant="ghost" size="md" icon={ExternalLink}>
                Detalles
              </Button>
            )}
            {project.liveUrl && (
              <Button href={project.liveUrl} target="_blank" rel="noreferrer" variant="ghost" size="md" icon={ExternalLink}>
                Ver proyecto
              </Button>
            )}
            {project.githubUrl && (
              <Button href={project.githubUrl} target="_blank" rel="noreferrer" variant="ghost" size="md" icon={Github}>
                GitHub
              </Button>
            )}
          </div>
        </div>
      </TiltCard>
    </StaggerItem>
  )
}

export function Projects() {
  return (
    <section id="proyectos" className="relative py-28 sm:py-32" aria-label="Proyectos">
      <div className="container-page">
        <SectionHeading
          index="03"
          eyebrow="Proyectos"
          title="Proyectos seleccionados"
          description="Un proyecto real, en desarrollo activo, antes que una colección de demos."
        />

        <div className="mt-14">
          {featuredProject && <FeaturedProject project={featuredProject} />}
        </div>

        {secondaryProjects.length > 0 && (
          <StaggerGroup className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {secondaryProjects.map((project) => (
              <SecondaryProject key={project.id} project={project} />
            ))}
          </StaggerGroup>
        )}
      </div>
    </section>
  )
}
