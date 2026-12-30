import { motion } from 'framer-motion'
import Container from '../layout/Container'
import { SKILLS } from '../../lib/skills'
import { easeOutExpo } from '../../lib/motion'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import SkillCard from '../skills/SkillCard'

export default function Skills() {
  const reducedMotion = usePrefersReducedMotion()

  const fade = (delay = 0) => ({
    initial: { opacity: 0, y: reducedMotion ? 0 : 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: reducedMotion ? 0.3 : 0.8, delay, ease: easeOutExpo },
  })

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/[0.05] py-28 sm:py-36 lg:py-44"
    >
      {/* Atmospheric lighting */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-[10%] left-[-12%] h-[480px] w-[480px] rounded-full bg-violet-glow/[0.12] blur-[150px]" />
        <div className="absolute right-[-8%] bottom-[-5%] h-[380px] w-[380px] rounded-full bg-electric/[0.07] blur-[140px]" />
        <span className="absolute -top-10 left-4 font-display text-[clamp(9rem,22vw,20rem)] font-semibold leading-none tracking-[-0.06em] text-white/[0.018] select-none sm:left-10">
          03
        </span>
      </div>

      <Container className="relative z-10">
        <motion.div {...fade(0)} className="mb-12 flex items-center gap-4 sm:mb-14">
          <span className="font-mono text-[11px] tracking-[0.28em] text-violet-soft uppercase">
            03 / Skills
          </span>
          <span className="h-px w-12 bg-violet/40" aria-hidden="true" />
          <span className="font-mono text-[10px] tracking-[0.24em] text-ash-2 uppercase">
            Tools &amp; capabilities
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
                  The tools I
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
                  build with<span className="text-violet">.</span>
                </motion.span>
              </span>
            </h2>
          </div>
          <motion.p
            {...fade(0.14)}
            className="max-w-sm text-[15px] leading-[1.85] text-ash lg:col-span-4 lg:pb-2"
          >
            A focused set of technologies I use to turn ideas into responsive,
            interactive web experiences — refined through hands-on practice.
          </motion.p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          variants={{ visible: { transition: { staggerChildren: reducedMotion ? 0.02 : 0.06 } } }}
          className="mt-14 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:mt-16 lg:gap-5"
        >
          {SKILLS.map((skill, index) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </motion.div>

        <motion.div
          {...fade(0.1)}
          className="mt-14 flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-mono text-[10px] tracking-[0.2em] text-ash-2 uppercase">
            Always learning, always refining
          </p>
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_10px_rgba(139,92,246,0.9)]" />
            <span className="text-[12px] text-ash">
              Practical projects &amp; continuous improvement
            </span>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
