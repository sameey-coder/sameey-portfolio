import { motion } from 'framer-motion'
import Container from '../layout/Container'
import { PROJECTS } from '../../lib/projects'
import { easeOutExpo } from '../../lib/motion'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import ProjectCard from '../projects/ProjectCard'

export default function Projects() {
  const reducedMotion = usePrefersReducedMotion()

  const fade = (delay = 0) => ({
    initial: { opacity: 0, y: reducedMotion ? 0 : 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: reducedMotion ? 0.3 : 0.8, delay, ease: easeOutExpo },
  })

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/[0.05] py-28 sm:py-36 lg:py-44"
    >
      {/* Atmospheric lighting */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-[-8%] right-[-12%] h-[520px] w-[520px] rounded-full bg-violet-glow/[0.13] blur-[150px]" />
        <div className="absolute bottom-[10%] left-[-10%] h-[400px] w-[400px] rounded-full bg-electric/[0.08] blur-[140px]" />
        <span className="absolute -top-10 right-4 font-display text-[clamp(9rem,22vw,20rem)] font-semibold leading-none tracking-[-0.06em] text-white/[0.018] select-none sm:right-10">
          02
        </span>
      </div>

      <Container className="relative z-10">
        <motion.div {...fade(0)} className="mb-12 flex items-center gap-4 sm:mb-14">
          <span className="font-mono text-[11px] tracking-[0.28em] text-violet-soft uppercase">
            02 / Selected Work
          </span>
          <span className="h-px w-12 bg-violet/40" aria-hidden="true" />
          <span className="font-mono text-[10px] tracking-[0.24em] text-ash-2 uppercase">
            Featured projects
          </span>
        </motion.div>

        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-paper">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reducedMotion ? { opacity: 0 } : { y: '110%' }}
                  whileInView={reducedMotion ? { opacity: 1 } : { y: '0%' }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: reducedMotion ? 0.3 : 1, ease: easeOutExpo }}
                >
                  Things I&apos;ve
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-paper/30"
                  initial={reducedMotion ? { opacity: 0 } : { y: '110%' }}
                  whileInView={reducedMotion ? { opacity: 1 } : { y: '0%' }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{
                    duration: reducedMotion ? 0.3 : 1,
                    delay: reducedMotion ? 0 : 0.12,
                    ease: easeOutExpo,
                  }}
                >
                  built<span className="text-violet">.</span>
                </motion.span>
              </span>
            </h2>
          </div>
          <motion.p
            {...fade(0.14)}
            className="max-w-sm text-[15px] leading-[1.85] text-ash lg:col-span-4 lg:pb-2"
          >
            Practical projects shaped around real interfaces — from cinematic
            discovery to thoughtful personal finance tooling.
          </motion.p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={{ visible: { transition: { staggerChildren: reducedMotion ? 0.02 : 0.12 } } }}
          className="mt-14 space-y-8 lg:mt-16 lg:space-y-10"
        >
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              reverse={index % 2 === 1}
              reducedMotion={reducedMotion}
            />
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
