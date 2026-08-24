import { Reveal } from './Reveal'

/**
 * Encabezado de sección consistente: número decorativo, kicker y título.
 */
export function SectionHeading({ eyebrow, title, description, index, align = 'left' }) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      <Reveal className="flex items-center gap-3">
        {index && (
          <span className="font-display text-xs tracking-[0.3em] text-cyan-400/70">{index}</span>
        )}
        {eyebrow && (
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-slate-500">
            {eyebrow}
          </span>
        )}
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.14} className="max-w-2xl">
          <p className="text-base leading-relaxed text-slate-400">{description}</p>
        </Reveal>
      )}
    </div>
  )
}
