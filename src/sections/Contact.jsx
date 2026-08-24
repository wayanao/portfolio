import { useState } from 'react'
import { ArrowUpRight, Check, Mail, MapPin } from 'lucide-react'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/icons/BrandIcons'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { profile } from '../data/profile'

const CHANNELS = [
  {
    icon: Mail,
    label: profile.email,
    copy: profile.email,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: profile.social.linkedin,
  },
  {
    icon: Github,
    label: 'GitHub',
    href: profile.social.github,
  },
]

export function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable; silently ignore.
    }
  }

  return (
    <section id="contacto" className="relative py-28 sm:py-32" aria-label="Contacto">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02] px-8 py-16 text-center sm:px-16">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(34,211,238,0.1),transparent_70%)]"
          />

          <div className="relative">
            <Reveal>
              <span className="mb-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.3em] text-slate-500">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.location}
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold sm:text-5xl">
                ¿Construimos algo?
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mx-auto mt-5 max-w-lg text-balance text-base leading-relaxed text-slate-400 sm:text-lg">
                Estoy abierto a oportunidades, colaboraciones y proyectos interesantes.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex justify-center">
                <Button href={`mailto:${profile.email}`} size="lg" magnetic icon={ArrowUpRight}>
                  Hablemos
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                {CHANNELS.map((channel) =>
                  channel.copy ? (
                    <button
                      key={channel.label}
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-white"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                      ) : (
                        <channel.icon className="h-4 w-4" aria-hidden="true" />
                      )}
                      {copied ? 'Copiado' : channel.label}
                    </button>
                  ) : (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={channel.href.startsWith('http') ? '_blank' : undefined}
                      rel={channel.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-white"
                    >
                      <channel.icon className="h-4 w-4" aria-hidden="true" />
                      {channel.label}
                    </a>
                  )
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
