import { CheckCircle2 } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal } from '../components/ui/Reveal'
import { experience } from '../data/experience'

export function Experience() {
  return (
    <section id="experiencia" className="relative py-28 sm:py-32" aria-label="Experiencia">
      <div className="container-page">
        <SectionHeading index="04" eyebrow="Experiencia" title="Experiencia" />

        <div className="relative mt-16 space-y-10">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[27px] top-2 hidden w-px bg-gradient-to-b from-cyan-400/40 via-white/10 to-transparent sm:block"
          />

          {experience.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.1}>
              <div className="relative flex flex-col gap-6 sm:flex-row sm:gap-8">
                <div className="flex shrink-0 items-start gap-4 sm:w-14 sm:flex-col sm:items-center">
                  <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/25 bg-ink-900 font-display text-sm font-semibold text-cyan-300 shadow-glow-cyan">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex-1 rounded-2xl border border-white/8 bg-white/[0.02] p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-xl font-semibold text-white">{item.company}</h3>
                    <span className="text-sm font-medium text-cyan-400/80">{item.period}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-400">{item.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                    {item.description}
                  </p>

                  {item.highlights?.length > 0 && (
                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2 text-sm text-slate-400">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/70"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
