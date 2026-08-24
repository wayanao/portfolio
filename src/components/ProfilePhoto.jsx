import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Code2, Sparkles } from 'lucide-react'
import profileImage from '../assets/profile.jpg'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/**
 * Composición moderna de la fotografía de perfil: marco recortado con
 * esquinas suaves, glow detrás, líneas decorativas y un badge flotante.
 * Evita deliberadamente el clásico avatar circular de CV.
 */
export function ProfilePhoto() {
  const containerRef = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-16, 16])

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-sm sm:max-w-md">
      {/* Glow detrás del marco */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 scale-90 rounded-[2.5rem] bg-gradient-to-br from-cyan-500/25 via-blue-600/15 to-violet-600/20 blur-3xl"
      />

      {/* Línea decorativa detrás, desplazada */}
      <div
        aria-hidden="true"
        className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] border border-white/10 sm:-bottom-6 sm:-right-6"
      />

      <motion.div
        style={prefersReducedMotion ? undefined : { y: parallaxY }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/40"
      >
        <img
          src={profileImage}
          alt="Jesús David Rodríguez Serrano, Full Stack Developer"
          className="h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-cyan-500/10" />
        <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
      </motion.div>

      {/* Badge flotante */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="animate-float-slow absolute -bottom-5 left-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-900/80 px-4 py-3 shadow-xl shadow-black/30 backdrop-blur-xl sm:-bottom-6 sm:left-6"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 text-cyan-300">
          <Code2 className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="leading-tight">
          <p className="text-xs font-semibold text-white">Full Stack Developer</p>
          <p className="text-[11px] text-slate-400">Ideas → producción</p>
        </div>
      </motion.div>

      {/* Chip decorativo superior */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.05 }}
        className="animate-float-slower absolute -top-4 -right-3 flex items-center gap-1.5 rounded-full border border-white/10 bg-ink-900/80 px-3 py-1.5 text-[11px] font-medium text-slate-300 shadow-lg shadow-black/30 backdrop-blur-xl sm:-right-5"
      >
        <Sparkles className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
        Construyendo Auligo
      </motion.div>
    </div>
  )
}
