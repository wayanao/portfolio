import { GraduationCap, Languages } from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'
import { education } from '../data/profile'

export function Education() {
  return (
    <section aria-label="Formación" className="relative pb-4">
      <div className="container-page">
        <div className="grid gap-5 sm:grid-cols-2">
          <Reveal>
            <div className="flex h-full items-start gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/15 to-blue-600/15 text-cyan-300">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
                  Formación
                </p>
                <h3 className="mt-1.5 text-base font-semibold text-white">{education.degree}</h3>
                <p className="text-sm text-slate-400">{education.institution}</p>
                <p className="mt-2 text-xs text-slate-500">
                  {education.startDate} — {education.status}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full items-start gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400/15 to-blue-600/15 text-violet-300">
                <Languages className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
                  Idioma
                </p>
                <h3 className="mt-1.5 text-base font-semibold text-white">
                  {education.english.label} — {education.english.level}
                </h3>
                <p className="text-sm text-slate-400">Comunicación técnica y documentación.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
