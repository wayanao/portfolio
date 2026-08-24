import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '../../utils/cn'
import { useActiveSection } from '../../hooks/useActiveSection'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Button } from '../ui/Button'

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'tecnologias', label: 'Tecnologías' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'contacto', label: 'Contacto' },
]

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const prefersReducedMotion = usePrefersReducedMotion()
  const isHome = location.pathname === '/'
  const activeId = useActiveSection(isHome ? SECTION_IDS : [])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const goToSection = (id) => (event) => {
    event.preventDefault()
    setMobileOpen(false)

    if (isHome) {
      document.getElementById(id)?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    } else {
      navigate(`/#${id}`)
    }
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-500',
        scrolled ? 'py-3' : 'py-5',
      )}
    >
      <div className="container-page">
        <div
          className={cn(
            'flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5',
            scrolled
              ? 'border border-white/10 bg-ink-950/70 shadow-lg shadow-black/20 backdrop-blur-xl'
              : 'border border-transparent bg-transparent',
          )}
        >
          <a
            href="/#inicio"
            onClick={goToSection('inicio')}
            className="font-display text-sm font-semibold tracking-wide text-white"
            aria-label="Ir al inicio"
          >
            JD<span className="text-cyan-400">.</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={goToSection(item.id)}
                aria-current={activeId === item.id ? 'true' : undefined}
                className={cn(
                  'relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                  activeId === item.id ? 'text-white' : 'text-slate-400 hover:text-white',
                )}
              >
                {activeId === item.id && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.06] ring-1 ring-white/10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button href="/#contacto" onClick={goToSection('contacto')} size="md">
              Contactarme
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full p-2 text-slate-300 md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="container-page md:hidden"
          >
            <nav
              className="mt-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-ink-950/95 p-3 shadow-xl shadow-black/30 backdrop-blur-xl"
              aria-label="Navegación móvil"
            >
              {NAV_ITEMS.map((item, index) => (
                <motion.a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={goToSection(item.id)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className={cn(
                    'rounded-xl px-4 py-3 text-base font-medium transition-colors',
                    activeId === item.id
                      ? 'bg-white/[0.06] text-white'
                      : 'text-slate-400 hover:bg-white/[0.04] hover:text-white',
                  )}
                >
                  {item.label}
                </motion.a>
              ))}
              <div className="mt-1 px-2 pb-1">
                <Button href="/#contacto" onClick={goToSection('contacto')} className="w-full">
                  Contactarme
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
