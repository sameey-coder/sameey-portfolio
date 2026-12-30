import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { siGithub, siWhatsapp } from 'simple-icons'
import Container from '../layout/Container'
import { SITE } from '../../lib/constants'
import { easeOutExpo } from '../../lib/motion'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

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

const CONTACT_LINKS = [
  {
    label: 'Email',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    description: 'Best for project briefs and opportunities',
    icon: Mail,
    external: false,
  },
  {
    label: 'WhatsApp',
    value: SITE.phone,
    href: SITE.whatsapp,
    description: 'Message me directly on WhatsApp',
    icon: WhatsappMark,
    external: true,
    brand: true,
    ariaLabel: `Chat with ${SITE.fullName} on WhatsApp (opens in a new tab)`,
  },
  {
    label: 'GitHub',
    value: SITE.githubLabel,
    href: SITE.github,
    description: 'See my code and projects',
    icon: GithubMark,
    external: true,
    brand: true,
    ariaLabel: `Visit ${SITE.fullName}'s GitHub profile (opens in a new tab)`,
  },
]

function ContactRow({ item, index, reducedMotion }) {
  const Icon = item.icon
  const externalProps = item.external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <motion.a
      href={item.href}
      {...externalProps}
      aria-label={item.ariaLabel}
      data-cursor="pointer"
      initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: reducedMotion ? 0.3 : 0.7, delay: index * 0.08, ease: easeOutExpo }}
      className="group relative flex items-center gap-5 border-b border-white/[0.07] py-6 transition-colors duration-300 sm:gap-6 sm:py-7"
    >
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet/20 bg-violet/[0.08] text-violet-soft transition-all duration-400 group-hover:scale-[1.04] group-hover:border-violet/45 group-hover:bg-violet/[0.14] group-hover:text-paper sm:h-13 sm:w-13">
        <Icon className="h-5 w-5" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-3">
          <p className="font-mono text-[10px] tracking-[0.2em] text-ash-2 uppercase">
            {item.label}
          </p>
          {item.brand && (
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-ash-2 uppercase">
              Profile
            </span>
          )}
        </div>
        <p className="mt-1.5 break-words font-display text-[1rem] font-medium tracking-[-0.01em] text-paper transition-colors duration-300 group-hover:text-violet-soft sm:text-[1.25rem]">
          {item.value}
        </p>
        <p className="mt-1 text-[12px] leading-[1.6] text-ash-2 sm:text-[13px]">
          {item.description}
        </p>
      </div>

      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.08] text-ash-2 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-violet/40 group-hover:bg-violet/10 group-hover:text-violet-soft">
        <ArrowUpRight className="h-4 w-4" />
      </span>

      <span
        className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-violet via-violet-soft/60 to-transparent transition-[width] duration-500 group-hover:w-full"
        aria-hidden="true"
      />
    </motion.a>
  )
}

export default function Contact() {
  const reducedMotion = usePrefersReducedMotion()

  const fade = (delay = 0) => ({
    initial: { opacity: 0, y: reducedMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: reducedMotion ? 0.3 : 0.85, delay, ease: easeOutExpo },
  })

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.05] py-28 sm:py-36 lg:py-44"
    >
      {/* Finale atmosphere */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-[-10%] left-[20%] h-[560px] w-[560px] rounded-full bg-violet-glow/[0.16] blur-[160px]" />
        <div className="absolute right-[-8%] bottom-[-10%] h-[420px] w-[420px] rounded-full bg-electric/[0.1] blur-[140px]" />
        <div className="absolute top-[25%] left-[-5%] h-[260px] w-[260px] rounded-full bg-violet/[0.08] blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(139,92,246,0.1),transparent_70%)]" />
        <span className="absolute -top-10 left-4 font-display text-[clamp(9rem,22vw,20rem)] font-semibold leading-none tracking-[-0.06em] text-white/[0.018] select-none sm:left-10">
          04
        </span>
        <div className="absolute top-24 right-[10%] hidden h-28 w-28 rounded-full border border-violet/15 lg:block">
          <div className="absolute inset-[18%] rounded-full border border-white/[0.06]" />
          <div className="absolute inset-[45%] rounded-full bg-violet/30 blur-[2px]" />
        </div>
      </div>

      <Container className="relative z-10">
        <motion.div {...fade(0)} className="mb-12 flex items-center gap-4 sm:mb-14">
          <span className="font-mono text-[11px] tracking-[0.28em] text-violet-soft uppercase">
            04 / Contact
          </span>
          <span className="h-px w-12 bg-violet/40" aria-hidden="true" />
          <span className="font-mono text-[10px] tracking-[0.24em] text-ash-2 uppercase">
            Let&apos;s build something meaningful
          </span>
        </motion.div>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="max-w-full font-display text-[clamp(1.9rem,7vw,6.6rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-paper">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reducedMotion ? { opacity: 0 } : { y: '112%' }}
                  whileInView={reducedMotion ? { opacity: 1 } : { y: '0%' }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: reducedMotion ? 0.3 : 1.05, ease: easeOutExpo }}
                >
                  HAVE A PROJECT
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-paper/30"
                  initial={reducedMotion ? { opacity: 0 } : { y: '112%' }}
                  whileInView={reducedMotion ? { opacity: 1 } : { y: '0%' }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: reducedMotion ? 0.3 : 1.05, delay: reducedMotion ? 0 : 0.12, ease: easeOutExpo }}
                >
                  IN MIND<span className="text-violet">?</span>
                </motion.span>
              </span>
            </h2>

            <motion.div
              {...fade(0.12)}
              className="mt-8 max-w-[560px] space-y-5 text-[15px] leading-[1.9] text-ash sm:text-[17px]"
            >
              <p>
                Whether you have an exciting idea, a project you&apos;d like to bring
                to life, or simply want to connect, I&apos;d love to hear from you.
              </p>
              <p>
                I&apos;m also open to remote job opportunities, freelance projects,
                collaborations and opportunities to contribute my skills to
                meaningful work. If you think we could work together, don&apos;t
                hesitate to reach out.
              </p>
            </motion.div>

            <motion.div {...fade(0.2)} className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${SITE.email}`}
                data-cursor="pointer"
                className="group inline-flex items-center gap-3 rounded-full bg-violet px-7 py-3.5 text-[14px] font-medium tracking-[0.01em] text-white transition-all duration-300 hover:bg-violet-soft hover:shadow-[0_0_40px_-10px_rgba(139,92,246,0.85)]"
              >
                <Mail className="h-4 w-4" />
                <span>Send Me an Email</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <div className="flex items-center gap-3 pl-1">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.9)]" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] text-ash-2 uppercase">
                  Open to opportunities
                </span>
              </div>
            </motion.div>
          </div>

          <div className="min-w-0 lg:col-span-5 lg:pt-4">
            <motion.p
              {...fade(0.1)}
              className="mb-2 font-mono text-[10px] tracking-[0.22em] text-ash-2 uppercase"
            >
              Contact details
            </motion.p>
            <div>
              {CONTACT_LINKS.map((item, index) => (
                <ContactRow
                  key={item.label}
                  item={item}
                  index={index}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
