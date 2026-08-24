import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'
import { Magnetic } from './Magnetic'

const VARIANTS = {
  primary:
    'bg-gradient-to-br from-cyan-400 to-blue-600 text-ink-950 font-semibold shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:shadow-glow-cyan',
  outline:
    'border border-white/15 text-white hover:border-cyan-400/50 hover:bg-white/[0.04]',
  ghost: 'text-slate-300 hover:text-white',
}

const SIZES = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

/**
 * Botón/enlace polimórfico con estilo consistente en toda la app.
 * - `to`   -> renderiza react-router Link (navegación interna)
 * - `href` -> renderiza <a> (enlaces externos / mailto)
 * - por defecto -> <button>
 *
 * `magnetic` activa un desplazamiento sutil siguiendo el cursor (desktop).
 */
export const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    icon: Icon,
    iconPosition = 'right',
    magnetic = false,
    className,
    to,
    href,
    ...props
  },
  ref,
) {
  const classes = cn(
    'group relative inline-flex items-center justify-center gap-2 rounded-full transition-all duration-300 ease-out',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950',
    VARIANTS[variant],
    SIZES[size],
    className,
  )

  const content = (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden="true" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
      )}
    </>
  )

  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring', stiffness: 400, damping: 25 },
  }

  let element
  if (to) {
    element = (
      <motion.div {...motionProps}>
        <Link ref={ref} to={to} className={classes} {...props}>
          {content}
        </Link>
      </motion.div>
    )
  } else if (href) {
    element = (
      <motion.div {...motionProps}>
        <a ref={ref} href={href} className={classes} {...props}>
          {content}
        </a>
      </motion.div>
    )
  } else {
    element = (
      <motion.button ref={ref} className={classes} {...motionProps} {...props}>
        {content}
      </motion.button>
    )
  }

  return magnetic ? <Magnetic className="inline-block">{element}</Magnetic> : element
})
