import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { cn } from '../../utils/cn'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

/**
 * Tarjeta de vidrio con inclinación 3D sutil y un glow que sigue al cursor.
 * Se desactiva en reduced-motion, quedando como una tarjeta estática.
 */
export function TiltCard({ children, className, tiltStrength = 6, glow = true }) {
  const ref = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const springX = useSpring(mouseX, { stiffness: 200, damping: 22 })
  const springY = useSpring(mouseY, { stiffness: 200, damping: 22 })

  const rotateX = useTransform(springY, [0, 1], [tiltStrength, -tiltStrength])
  const rotateY = useTransform(springX, [0, 1], [-tiltStrength, tiltStrength])

  const glowX = useTransform(springX, [0, 1], ['0%', '100%'])
  const glowY = useTransform(springY, [0, 1], ['0%', '100%'])
  const glowBackground = useTransform(
    [glowX, glowY],
    ([gx, gy]) => `radial-gradient(320px circle at ${gx} ${gy}, rgba(34,211,238,0.14), transparent 65%)`,
  )

  const handleMouseMove = (event) => {
    if (prefersReducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width)
    mouseY.set((event.clientY - rect.top) / rect.height)
  }

  const handleMouseLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 900 }
      }
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-xl',
        'shadow-[0_1px_0_0_rgba(255,255,255,0.05)_inset] transition-shadow duration-300 hover:border-cyan-400/30',
        className,
      )}
    >
      {glow && !prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glowBackground }}
        />
      )}
      <div className="relative h-full">{children}</div>
    </motion.div>
  )
}
