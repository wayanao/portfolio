import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, StaggerGroup, StaggerItem } from '../components/ui/Reveal'
import { techStack } from '../data/techStack'
import { getIcon } from '../utils/iconMap'

export function TechStack() {
  return (
    <section id="tecnologias" className="relative py-28 sm:py-32" aria-label="Stack tecnológico">
      <div className="container-page">
        <SectionHeading
          index="02"
          eyebrow="Stack tecnológico"
          title="Herramientas que uso a diario"
          description="Agrupadas por área para que sea fácil ver qué manejo en cada capa del producto."
          align="center"
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {techStack.map((group, groupIndex) => (
            <Reveal key={group.id} delay={groupIndex * 0.08} direction={groupIndex % 2 === 0 ? 'up' : 'down'}>
              <div className="h-full rounded-2xl border border-white/8 bg-white/[0.02] p-6">
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400/80">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-500">{group.description}</p>

                <StaggerGroup className="mt-5 flex flex-col gap-1.5" staggerDelay={0.05}>
                  {group.items.map((item) => {
                    const Icon = getIcon(item.icon)
                    return (
                      <StaggerItem key={item.name} direction="left">
                        <div className="group flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors duration-200 hover:bg-white/[0.04]">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/8 bg-white/[0.03] text-slate-300 transition-colors duration-200 group-hover:border-cyan-400/30 group-hover:text-cyan-300">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="text-sm text-slate-300 transition-colors duration-200 group-hover:text-white">
                            {item.name}
                          </span>
                        </div>
                      </StaggerItem>
                    )
                  })}
                </StaggerGroup>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
