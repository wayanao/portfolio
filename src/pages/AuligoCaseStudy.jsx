import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ExternalLink,
  ImageOff,
  Layers,
  Lightbulb,
  ListChecks,
  Puzzle,
  Target,
  Trophy,
} from 'lucide-react'
import { GithubIcon as Github } from '../components/icons/BrandIcons'
import { Reveal } from '../components/ui/Reveal'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { getProjectBySlug } from '../data/projects'

function CaseSection({ icon: Icon, index, title, children }) {
  return (
    <Reveal className="border-t border-white/8 py-12 first:border-t-0 first:pt-0">
      <div className="flex items-start gap-4">
        <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-cyan-300 sm:flex">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="flex-1">
          <p className="font-display text-xs tracking-[0.3em] text-cyan-400/70">{index}</p>
          <h2 className="mt-1.5 font-display text-2xl font-semibold text-white sm:text-3xl">
            {title}
          </h2>
          <div className="mt-5 text-base leading-relaxed text-slate-400">{children}</div>
        </div>
      </div>
    </Reveal>
  )
}

export function AuligoCaseStudy() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  if (!project) {
    return <Navigate to="/" replace />
  }

  const { caseStudy } = project

  return (
    <article className="relative pb-28 pt-32 sm:pt-36">
      <div className="container-page">
        <Reveal>
          <Link
            to="/#proyectos"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-cyan-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver a proyectos
          </Link>
        </Reveal>

        <header className="mt-8 max-w-3xl">
          <Reveal delay={0.05}>
            <span className="inline-flex items-center rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
              Case study
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-4 text-balance font-display text-4xl font-semibold text-white sm:text-5xl">
              {project.name}
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-lg leading-relaxed text-slate-400">{project.tagline}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span>{project.role}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <Button href={project.liveUrl} target="_blank" rel="noreferrer" icon={ExternalLink}>
                  Ver proyecto
                </Button>
              )}
              {project.githubUrl && (
                <Button href={project.githubUrl} target="_blank" rel="noreferrer" variant="outline" icon={Github}>
                  GitHub
                </Button>
              )}
              {!project.liveUrl && !project.githubUrl && (
                <p className="text-sm text-slate-600">
                  Enlaces públicos próximamente disponibles.
                </p>
              )}
            </div>
          </Reveal>
        </header>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_0.6fr]">
          <div>
            <CaseSection icon={Target} index="01" title="El problema">
              <p>{caseStudy.problem}</p>
            </CaseSection>

            <CaseSection icon={Lightbulb} index="02" title="La solución">
              <p>{caseStudy.solution}</p>
            </CaseSection>

            <CaseSection icon={Layers} index="03" title="Arquitectura">
              <p>{caseStudy.architecture}</p>
            </CaseSection>

            <CaseSection icon={Puzzle} index="04" title="Desafíos técnicos">
              <div className="grid gap-4 sm:grid-cols-2">
                {caseStudy.challenges.map((challenge) => (
                  <div
                    key={challenge.title}
                    className="rounded-xl border border-white/8 bg-white/[0.02] p-5"
                  >
                    <p className="text-sm font-semibold text-white">{challenge.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {challenge.detail}
                    </p>
                  </div>
                ))}
              </div>
            </CaseSection>

            <CaseSection icon={ImageOff} index="05" title="Screenshots">
              {project.gallery.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.gallery.map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt={`Captura de ${project.name}`}
                      className="rounded-xl border border-white/10"
                      loading="lazy"
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-white/12 bg-white/[0.015] py-14 text-center">
                  <ImageOff className="h-6 w-6 text-slate-600" aria-hidden="true" />
                  <p className="text-sm text-slate-500">
                    Capturas del producto próximamente.
                  </p>
                </div>
              )}
            </CaseSection>

            <CaseSection icon={Trophy} index="06" title="Resultado">
              <p>{caseStudy.result}</p>
            </CaseSection>
          </div>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <Reveal delay={0.1} direction="left">
              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-6">
                <h3 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                  <ListChecks className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  Tecnologías
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                <h3 className="mt-8 font-display text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Características
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-slate-400">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </article>
  )
}
