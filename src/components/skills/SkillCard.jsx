import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useIsTouchDevice } from '../../hooks/useMediaQuery'
import { easeOutExpo } from '../../lib/motion'
import SkillIcon from './SkillIcon'

export default function SkillCard({ skill, index, reducedMotion = false }) {
  const isTouch = useIsTouchDevice()
  const tiltEnabled = !reducedMotion && !isTouch

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), {
    stiffness: 220,
    damping: 24,
  })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), {
    stiffness: 220,
    damping: 24,
  })

  const handleMouseMove = (e) => {
    if (!tiltEnabled) return
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: reducedMotion ? 0 : 26 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: reducedMotion ? 0.3 : 0.75, ease: easeOutExpo },
        },
      }}
      style={{
        rotateX: tiltEnabled ? rotateX : 0,
        rotateY: tiltEnabled ? rotateY : 0,
        transformPerspective: 900,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="pointer"
      className={[
        'group relative flex min-h-[186px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.018] p-6 backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-500 hover:border-violet/35 hover:bg-white/[0.035] hover:shadow-[0_0_45px_-20px_rgba(139,92,246,0.6)] sm:p-7',
        skill.span,
      ].join(' ')}
    >
      {skill.featured && (
        <div
          className="pointer-events-none absolute -right-4 -bottom-8 hidden text-paper opacity-[0.04] transition-transform duration-700 group-hover:scale-110 md:block"
          aria-hidden="true"
        >
          <SkillIcon name={skill.icon} size={176} className="h-44 w-44" />
        </div>
      )}
      <div
        className="pointer-events-none absolute -top-20 -right-16 h-40 w-40 rounded-full bg-violet/20 opacity-0 blur-[60px] transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(139,92,246,0.08),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-violet/20 bg-violet/[0.08] text-violet-soft transition-[transform,color,border-color,background-color] duration-500 group-hover:scale-105 group-hover:border-violet/45 group-hover:bg-violet/[0.14] group-hover:text-paper">
          <SkillIcon name={skill.icon} size={24} className="h-6 w-6" />
        </div>
        <span className="font-mono text-[10px] tracking-[0.2em] text-ash-2/60">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="relative z-10 mt-8">
        <p className="font-mono text-[10px] tracking-[0.2em] text-violet-soft/70 uppercase">
          {skill.category}
        </p>
        <h3 className="mt-1.5 font-display text-[clamp(1.25rem,2vw,1.6rem)] font-medium tracking-[-0.02em] text-paper">
          {skill.name}
        </h3>
        <p className="mt-2 text-[13px] leading-[1.6] text-ash-2 transition-colors duration-500 group-hover:text-ash">
          {skill.note}
        </p>
      </div>

      <span
        className="pointer-events-none absolute right-0 bottom-0 h-px w-0 bg-gradient-to-l from-violet to-transparent transition-[width] duration-500 group-hover:w-2/3"
        aria-hidden="true"
      />
    </motion.article>
  )
}
