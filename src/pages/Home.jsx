import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../sections/Hero'
import { About } from '../sections/About'
import { TechStack } from '../sections/TechStack'
import { Projects } from '../sections/Projects'
import { Experience } from '../sections/Experience'
import { Education } from '../sections/Education'
import { Contact } from '../sections/Contact'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function Home() {
  const location = useLocation()
  const prefersReducedMotion = usePrefersReducedMotion()

  // Permite llegar con /#seccion desde otra ruta (ej. el case study de Auligo)
  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const target = document.getElementById(id)
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })
      })
    }
  }, [location.hash, prefersReducedMotion])

  return (
    <>
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Experience />
      <Education />
      <Contact />
    </>
  )
}
