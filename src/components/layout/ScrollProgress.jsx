import { motion, useScroll, useSpring } from 'framer-motion'

/** Barra de progreso de scroll, extremadamente sutil, fija en el borde superior. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 opacity-70"
      aria-hidden="true"
    />
  )
}
