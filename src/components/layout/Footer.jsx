import { ArrowUpRight, Mail } from 'lucide-react'
import { siGithub, siWhatsapp } from 'simple-icons'
import { NAV_LINKS, SITE } from '../../lib/constants'
import Container from './Container'

function BrandMark({ icon, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={icon.path} />
    </svg>
  )
}

function WhatsappMark(props) {
  return <BrandMark icon={siWhatsapp} {...props} />
}

function GithubMark(props) {
  return <BrandMark icon={siGithub} {...props} />
}

function scrollToHash(e, href) {
  e.preventDefault()
  const target = document.querySelector(href)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  } else if (href === '#home') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const YEAR = 2026

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink/60">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute bottom-[-40%] left-[20%] h-[320px] w-[320px] rounded-full bg-violet-glow/10 blur-[120px]" />
      </div>

      <Container className="relative z-10 py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a
              href="#home"
              onClick={(e) => scrollToHash(e, '#home')}
              data-cursor="pointer"
              className="group inline-flex items-center gap-3"
              aria-label="Back to top"
            >
              <span className="relative flex h-8 w-8 items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-violet/40 transition-transform duration-500 group-hover:scale-110 group-hover:border-violet/70" />
                <span className="h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_14px_rgba(139,92,246,1)] transition-transform duration-300 group-hover:scale-125" />
              </span>
              <span className="font-display text-[16px] font-semibold tracking-[0.22em] text-paper uppercase">
                {SITE.name}
              </span>
            </a>
            <p className="mt-6 max-w-sm text-[14px] leading-[1.85] text-ash">
              Frontend developer crafting thoughtful, interactive web experiences
              — built with care, detail, and intention.
            </p>
            <p className="mt-6 font-mono text-[10px] tracking-[0.2em] text-ash-2 uppercase">
              {SITE.location}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.22em] text-violet-soft/80 uppercase">
              Navigation
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToHash(e, link.href)}
                    data-cursor="pointer"
                    className="group inline-flex items-center gap-2 text-[14px] text-ash transition-colors duration-300 hover:text-paper"
                  >
                    <span className="h-px w-0 bg-violet/70 transition-[width] duration-300 group-hover:w-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.22em] text-violet-soft/80 uppercase">
              Contact
            </p>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  data-cursor="pointer"
                  className="group flex items-start gap-3 text-[14px] text-ash transition-colors duration-300 hover:text-paper"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-violet-soft transition-colors duration-300 group-hover:border-violet/30 group-hover:bg-violet/[0.08]">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] tracking-[0.16em] text-ash-2 uppercase">Email</span>
                    <span className="mt-0.5 block break-all text-paper/85 transition-colors duration-300 group-hover:text-paper">
                      {SITE.email}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="pointer"
                  aria-label={`Chat with ${SITE.fullName} on WhatsApp (opens in a new tab)`}
                  className="group flex items-start gap-3 text-[14px] text-ash transition-colors duration-300 hover:text-paper"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-violet-soft transition-colors duration-300 group-hover:border-violet/30 group-hover:bg-violet/[0.08]">
                    <WhatsappMark className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] tracking-[0.16em] text-ash-2 uppercase">WhatsApp</span>
                    <span className="mt-0.5 inline-flex items-center gap-1.5 text-paper/85 transition-colors duration-300 group-hover:text-paper">
                      {SITE.phone}
                      <ArrowUpRight className="h-3 w-3 text-ash-2 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="pointer"
                  aria-label={`Visit ${SITE.fullName}'s GitHub profile (opens in a new tab)`}
                  className="group flex items-start gap-3 text-[14px] text-ash transition-colors duration-300 hover:text-paper"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-violet-soft transition-colors duration-300 group-hover:border-violet/30 group-hover:bg-violet/[0.08]">
                    <GithubMark className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] tracking-[0.16em] text-ash-2 uppercase">GitHub</span>
                    <span className="mt-0.5 inline-flex items-center gap-1.5 text-paper/85 transition-colors duration-300 group-hover:text-paper">
                      {SITE.githubLabel}
                      <ArrowUpRight className="h-3 w-3 text-ash-2 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] tracking-[0.04em] text-ash-2">
            &copy; {YEAR} {SITE.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] tracking-[0.18em] text-ash-2/70 uppercase">
            Designed &amp; built with intent
          </p>
        </div>
      </Container>
    </footer>
  )
}
