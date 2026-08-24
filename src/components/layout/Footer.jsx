import { Mail } from 'lucide-react'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../icons/BrandIcons'
import { profile } from '../../data/profile'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/8 py-10">
      <div className="container-page flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-sm font-semibold text-white">{profile.name}</p>
          <p className="text-sm text-slate-500">{profile.role}</p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={profile.social.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-slate-400 transition-colors hover:text-cyan-300"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 transition-colors hover:text-cyan-300"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Correo electrónico"
            className="text-slate-400 transition-colors hover:text-cyan-300"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>

        <p className="text-xs text-slate-600">
          © {year} · Diseñado y desarrollado por Jesús Rodríguez
        </p>
      </div>
    </footer>
  )
}
