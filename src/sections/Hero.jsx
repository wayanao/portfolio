import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/icons/BrandIcons'
import { Button } from '../components/ui/Button'
import { ProfilePhoto } from '../components/ProfilePhoto'
import { profile } from '../data/profile'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const EASE = [0.22, 1, 0.36, 1]

export function Hero() {
  const prefersReducedMotion = usePrefersReducedMotion()

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        }

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center pt-28 pb-20 sm:pt-32"
      aria-label="Inicio"
    >
      <div className="container-page grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <motion.p
            {...fadeUp(0)}
            className="mb-5 flex items-center gap-2 text-sm font-medium tracking-wide text-cyan-400"
          >
            <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-transparent" />
            Hola, soy
          </motion.p>

          <h1 className="text-balance text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            <motion.span {...fadeUp(0.08)} className="block">
              {profile.firstName}
            </motion.span>
            <motion.span
              {...fadeUp(0.18)}
              className="block bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-transparent"
            >
              {profile.lastName}
            </motion.span>
          </h1>

          <motion.p
            {...fadeUp(0.3)}
            className="mt-6 font-display text-xl font-medium text-slate-200 sm:text-2xl"
          >
            {profile.role}
          </motion.p>

          <motion.p
            {...fadeUp(0.38)}
            className="mt-4 max-w-xl text-balance text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {profile.heroDescription}
          </motion.p>

          <motion.div {...fadeUp(0.48)} className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="/#proyectos" magnetic icon={ArrowRight}>
              Ver proyectos
            </Button>
            <Button href={profile.social.linkedin} target="_blank" rel="noreferrer" variant="outline" icon={Linkedin} magnetic>
              LinkedIn
            </Button>
            <Button href={profile.social.github} target="_blank" rel="noreferrer" variant="outline" icon={Github} magnetic>
              GitHub
            </Button>
            <Button href="/#contacto" variant="ghost" icon={Mail}>
              Contactarme
            </Button>
          </motion.div>

          {profile.resumeAvailable ? (
            <motion.div {...fadeUp(0.56)} className="mt-6">
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-cyan-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Descargar CV
              </a>
            </motion.div>
          ) : null}
        </div>

        <ProfilePhoto />
      </div>
    </section>
  )
}
