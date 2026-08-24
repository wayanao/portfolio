const NOISE_URL =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"

/**
 * Fondo tecnológico fijo detrás de todo el contenido: aurora muy sutil,
 * grid decorativo y grano fino. Puramente decorativo (aria-hidden) y
 * construido con CSS/SVG estático para no afectar el rendimiento.
 */
export function BackgroundLayer() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      {/* Aurora */}
      <div
        className="animate-aurora absolute -left-1/4 -top-1/3 h-[70vh] w-[70vh] rounded-full opacity-60 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, rgba(37, 99, 235, 0.35), transparent 70%)',
        }}
      />
      <div
        className="animate-float-slower absolute -right-1/4 top-0 h-[60vh] w-[60vh] rounded-full opacity-50 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle at 70% 20%, rgba(34, 211, 238, 0.28), transparent 70%)',
        }}
      />
      <div
        className="animate-float-slow absolute bottom-[-10%] left-1/3 h-[55vh] w-[55vh] rounded-full opacity-40 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.22), transparent 70%)',
        }}
      />

      {/* Grid decorativo */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.7) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)',
        }}
      />

      {/* Grano */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{ backgroundImage: `url("${NOISE_URL}")` }}
      />

      {/* Viñeta para profundidad */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,transparent,rgba(5,6,10,0.6)_100%)]" />
    </div>
  )
}
