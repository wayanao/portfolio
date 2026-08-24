import { ArrowLeft } from 'lucide-react'
import { Button } from '../components/ui/Button'

export function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-sm tracking-[0.3em] text-cyan-400/70">404</p>
      <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
        Esta página no existe
      </h1>
      <p className="mt-3 max-w-md text-slate-400">
        Puede que el enlace esté roto o la página se haya movido.
      </p>
      <div className="mt-8">
        <Button to="/" icon={ArrowLeft} iconPosition="left">
          Volver al inicio
        </Button>
      </div>
    </section>
  )
}
