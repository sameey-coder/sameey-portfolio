import { motion } from 'framer-motion'
import Container from '../layout/Container'
import { easeOutExpo } from '../../lib/motion'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

const FACTS = [
  { label: 'Name', value: 'Samuel Adeyemi' },
  { label: 'University', value: 'Babcock University' },
  { label: 'Course', value: 'Information Technology' },
  { label: 'Current Status', value: '200-Level Student' },
  { label: 'Training', value: 'Frontend Web Development Programme' },
]

function WordReveal({ text, className = '', reducedMotion = false, delay = 0 }) {
  const words = text.split(' ')

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={reducedMotion ? { opacity: 0 } : { y: '110%', opacity: 0 }}
            whileInView={reducedMotion ? { opacity: 1 } : { y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{
              duration: reducedMotion ? 0.3 : 0.9,
              delay: delay + i * 0.055,
              ease: easeOutExpo,
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  )
}

export default function About() {
  const reducedMotion = usePrefersReducedMotion()

  const fade = (delay = 0) => ({
    initial: { opacity: 0, y: reducedMotion ? 0 : 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: reducedMotion ? 0.3 : 0.8, delay, ease: easeOutExpo },
  })

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/[0.05] py-28 sm:py-36 lg:py-44"
    >
      {/* Violet lighting & editorial details */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-[-10%] right-[-10%] h-[520px] w-[520px] rounded-full bg-violet-glow/12 blur-[150px]" />
        <div className="absolute bottom-[5%] left-[-8%] h-[360px] w-[360px] rounded-full bg-electric/[0.07] blur-[140px]" />
        <div className="absolute top-0 left-[8%] hidden h-px w-[1px] bg-gradient-to-b from-violet/50 to-transparent lg:block lg:h-40" />
        <span className="absolute -top-10 right-4 font-display text-[clamp(9rem,22vw,20rem)] font-semibold leading-none tracking-[-0.06em] text-white/[0.018] select-none sm:right-10">
          01
        </span>
      </div>

      <Container className="relative z-10">
        {/* Eyebrow */}
        <motion.div {...fade(0)} className="mb-12 flex items-center gap-4 sm:mb-16">
          <span className="font-mono text-[11px] tracking-[0.28em] text-violet-soft uppercase">
            01 / About
          </span>
          <span className="h-px w-12 bg-violet/40" aria-hidden="true" />
          <span className="font-mono text-[10px] tracking-[0.24em] text-ash-2 uppercase">
            The person behind the work
          </span>
        </motion.div>

        {/* Editorial headline */}
        <h2 className="max-w-[1100px] font-display text-[clamp(2.5rem,6.4vw,6.2rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-paper">
          <WordReveal
            text="Curious by nature,"
            className="block"
            reducedMotion={reducedMotion}
          />
          <WordReveal
            text="intentional in craft."
            className="block text-paper/30"
            reducedMotion={reducedMotion}
            delay={0.18}
          />
        </h2>

        {/* Asymmetrical body */}
        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 lg:pr-10">
            <motion.div {...fade(0.1)} className="space-y-7 text-[16px] leading-[1.9] text-ash sm:text-[17px]">
              <p className="text-[18px] leading-[1.8] text-paper/90 sm:text-[20px]">
                I&apos;m <span className="text-violet-soft">Samuel Adeyemi</span> — a
                200-level Information Technology student at Babcock University,
                focused on frontend development and building modern digital
                experiences.
              </p>
              <p>
                What draws me to the web is the space where structure meets visual
                craft: taking an idea and shaping it into something people can
                actually use and enjoy. I completed a Frontend Web Development
                training programme, and since then I&apos;ve been building and
                improving practical portfolio projects to strengthen my
                fundamentals and sharpen my eye for detail.
              </p>
              <p>
                I&apos;m early in my journey, but I care about clean code,
                considered interactions, and interfaces that feel effortless.
                Every project is a chance to learn something new and make the
                next one better.
              </p>
            </motion.div>

            <motion.div {...fade(0.2)} className="mt-12 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-violet/25 bg-violet/[0.07] px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-violet-soft uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_10px_rgba(139,92,246,0.9)]" />
                Currently learning &amp; building
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-ash-2 uppercase">
                Frontend Development
              </span>
            </motion.div>
          </div>

          {/* Offset dossier card */}
          <motion.div
            {...fade(0.18)}
            className="relative lg:col-span-5 lg:mt-10"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-2/80 p-7 backdrop-blur-md sm:p-9">
              <div
                className="pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full bg-violet/20 blur-[80px]"
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between">
                <p className="font-mono text-[10px] tracking-[0.26em] text-violet-soft uppercase">
                  Profile / 2026
                </p>
                <span className="h-px w-10 bg-violet/40" aria-hidden="true" />
              </div>

              <div className="relative mt-8">
                <p className="font-display text-[clamp(1.7rem,3vw,2.3rem)] font-medium leading-tight tracking-[-0.03em] text-paper">
                  Samuel
                  <span className="block text-paper/40">Adeyemi</span>
                </p>
              </div>

              <dl className="relative mt-9 divide-y divide-white/[0.06] border-t border-white/[0.06]">
                {FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="font-mono text-[10px] tracking-[0.18em] text-ash-2 uppercase">
                      {fact.label}
                    </dt>
                    <dd className="text-[13px] text-paper/85 sm:text-right">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="relative mt-6 flex items-center gap-3 rounded-xl border border-violet/15 bg-violet/[0.05] px-4 py-3">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet animate-pulse motion-reduce:animate-none" />
                <p className="text-[12px] leading-[1.6] text-ash">
                  Building and improving practical portfolio projects.
                </p>
              </div>
            </div>

            {/* Decorative outline monogram */}
            <div
              className="pointer-events-none absolute -right-4 -bottom-10 hidden -z-10 lg:block"
              aria-hidden="true"
            >
              <p className="font-display text-[9rem] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(139,92,246,0.16)]">
                SA
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
