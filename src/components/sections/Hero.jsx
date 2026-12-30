import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import Container from '../layout/Container'
import { easeOutExpo } from '../../lib/motion'
import { useIsTouchDevice, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

const HeroScene = lazy(() => import('../three/HeroScene'))

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay: 0.22 + i * 0.11,
      ease: easeOutExpo,
    },
  }),
}

const lineReveal = {
  hidden: { y: '112%', opacity: 0 },
  visible: (i = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 1.05,
      delay: 0.3 + i * 0.13,
      ease: easeOutExpo,
    },
  }),
}

function scrollToHash(e, href) {
  e.preventDefault()
  const target = document.querySelector(href)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }
}

function HeroFallback() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_65%_45%,rgba(124,58,237,0.35),transparent_70%)]" />
      <div className="absolute right-[10%] top-1/2 h-[280px] w-[280px] -translate-y-1/2 rounded-full border border-violet/20 bg-violet/[0.06] blur-[1px] sm:h-[380px] sm:w-[380px] lg:h-[480px] lg:w-[480px]">
        <div className="absolute inset-[18%] rounded-full border border-violet-soft/20" />
        <div className="absolute inset-[38%] rounded-full bg-violet/20 blur-2xl" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </div>
  )
}

export default function Hero() {
  const isTouch = useIsTouchDevice()
  const reducedMotion = usePrefersReducedMotion()
  const showScene = !isTouch && !reducedMotion

  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden bg-ink pt-[88px] sm:pt-[96px]"
    >
      {/* 3D scene / fallback */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {showScene ? (
          <Suspense fallback={<HeroFallback />}>
            <HeroScene />
          </Suspense>
        ) : (
          <HeroFallback />
        )}
      </div>

      {/* Atmospheric overlays */}
      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
        <div className="absolute left-[-10%] top-[15%] h-[420px] w-[420px] rounded-full bg-violet-glow/15 blur-[140px]" />
        <div className="absolute right-[5%] top-[10%] h-[260px] w-[260px] rounded-full bg-electric/10 blur-[120px]" />
        <div className="absolute bottom-[10%] left-[20%] h-[200px] w-[300px] rounded-full bg-violet/10 blur-[100px]" />
      </div>

      <Container className="relative z-10 flex min-h-[calc(100svh-96px)] flex-col justify-end pb-10 sm:pb-14 lg:pb-16">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-8">
          <div className="max-w-[860px]">
            <motion.p
              custom={0}
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="mb-8 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.28em] text-violet-soft uppercase sm:text-[12px]"
            >
              <span className="h-px w-8 bg-violet/70" aria-hidden="true" />
              <span className="text-paper/50">Portfolio of</span>
              <span className="text-violet-soft">Sameey</span>
            </motion.p>

            <h1 className="mb-8 max-w-[980px]">
              <span className="block overflow-hidden">
                <motion.span
                  custom={1}
                  variants={lineReveal}
                  initial="hidden"
                  animate="visible"
                  className="block font-display text-[clamp(2.6rem,7.2vw,6.3rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-paper"
                >
                  BUILDING FOR
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  custom={2}
                  variants={lineReveal}
                  initial="hidden"
                  animate="visible"
                  className="block font-display text-[clamp(2.6rem,7.2vw,6.3rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-paper/35"
                >
                  THE DIGITAL
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  custom={3}
                  variants={lineReveal}
                  initial="hidden"
                  animate="visible"
                  className="block font-display text-[clamp(2.6rem,7.2vw,6.3rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-paper"
                >
                  WORLD<span className="text-violet">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              custom={4}
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="max-w-[600px] text-[15px] leading-[1.9] text-ash sm:text-[18px]"
            >
              I&apos;m <span className="text-paper/90">Samuel Adeyemi</span>, a
              frontend developer passionate about turning ideas into functional,
              engaging and beautifully crafted websites and applications.
            </motion.p>

            <motion.div
              custom={5}
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                onClick={(e) => scrollToHash(e, '#projects')}
                data-cursor="pointer"
                className="group inline-flex items-center gap-3 rounded-full bg-violet px-7 py-3.5 text-[14px] font-medium tracking-[0.01em] text-white transition-all duration-300 hover:bg-violet-soft hover:shadow-[0_0_40px_-10px_rgba(139,92,246,0.85)]"
              >
                <span>Explore My Work</span>
                <svg
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 7H13M13 7L8 2M13 7L8 12"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </motion.div>
          </div>

          <motion.div
            custom={6}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="hidden lg:flex lg:justify-end lg:pb-6"
          >
            <div className="max-w-[260px] rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 backdrop-blur-sm">
              <p className="font-mono text-[10px] tracking-[0.22em] text-ash-2 uppercase">
                Focus
              </p>
              <p className="mt-3 text-[14px] leading-[1.75] text-ash">
                Interactive interfaces, thoughtful motion, and clean front-end craft.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          custom={7}
          variants={reveal}
          initial="hidden"
          animate="visible"
          className="mt-14 flex flex-col gap-6 border-t border-white/[0.06] pt-6 sm:mt-16 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.9)]" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.16em] text-ash uppercase">
              Available for freelance projects
            </span>
          </div>

          <div className="flex items-center gap-6 sm:gap-10">
            <div className="hidden sm:block">
              <p className="font-mono text-[10px] tracking-[0.2em] text-ash-2 uppercase">
                Based in
              </p>
              <p className="mt-1 text-[13px] text-paper/80">Nigeria</p>
            </div>
            <div className="hidden sm:block">
              <p className="font-mono text-[10px] tracking-[0.2em] text-ash-2 uppercase">
                Discipline
              </p>
              <p className="mt-1 text-[13px] text-paper/80">Creative Development</p>
            </div>
            <a
              href="#projects"
              onClick={(e) => scrollToHash(e, '#projects')}
              data-cursor="pointer"
              className="group ml-auto inline-flex items-center gap-3 self-end text-ash transition-colors duration-300 hover:text-paper sm:ml-0"
              aria-label="Scroll to projects"
            >
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase">Scroll</span>
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:border-violet/50 group-hover:bg-violet/10">
                <svg
                  className="animate-bounce motion-reduce:animate-none"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M7 1V13M7 13L2 8M7 13L12 8"
                    stroke="currentColor"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>
        </motion.div>
      </Container>

      {/* Side label */}
      <div className="pointer-events-none absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 lg:block" aria-hidden="true">
        <p className="origin-center rotate-90 font-mono text-[10px] tracking-[0.35em] text-paper/20 uppercase">
          samuel adeyemi
        </p>
      </div>
    </section>
  )
}
