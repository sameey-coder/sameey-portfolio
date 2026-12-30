import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Check, ExternalLink, Monitor } from 'lucide-react'
import { siGithub } from 'simple-icons'
import { useIsTouchDevice } from '../../hooks/useMediaQuery'
import { easeOutExpo } from '../../lib/motion'
import ProjectPreview from './ProjectPreview'

function GithubMark({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={siGithub.path} />
    </svg>
  )
}

export default function ProjectCard({ project, reverse = false, reducedMotion = false }) {
  const isTouch = useIsTouchDevice()
  const tiltEnabled = !reducedMotion && !isTouch

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 180,
    damping: 26,
  })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-3.5, 3.5]), {
    stiffness: 180,
    damping: 26,
  })
  const depthX = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 26,
  })
  const depthY = useSpring(useTransform(my, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 26,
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

  const primaryHref = project.links.live ?? project.links.github

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: reducedMotion ? 0 : 32 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: reducedMotion ? 0.3 : 0.9, ease: easeOutExpo },
        },
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-ink-2/60 p-4 backdrop-blur-sm transition-colors duration-500 hover:border-violet/25 sm:p-6 lg:p-8"
    >
      <div
        className="pointer-events-none absolute -top-32 -right-24 h-72 w-72 rounded-full bg-violet-glow/15 opacity-0 blur-[110px] transition-opacity duration-700 group-hover:opacity-100"
        aria-hidden="true"
      />

      <div className="relative grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
        {/* Cinematic preview */}
        <motion.div
          className={reverse ? 'min-w-0 lg:order-2 lg:col-span-7' : 'min-w-0 lg:col-span-7'}
          style={{
            rotateX: tiltEnabled ? rotateX : 0,
            rotateY: tiltEnabled ? rotateY : 0,
            transformPerspective: 1200,
          }}
        >
          <a
            href={primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="view"
            aria-label={`Open ${project.name} ${project.links.live ? 'live demo' : 'repository'}`}
            className="group/preview relative block min-w-0 aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.09] bg-ink shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] transition-[border-color,box-shadow] duration-500 hover:border-violet/45 hover:shadow-[0_30px_90px_-30px_rgba(124,58,237,0.35)]"
          >
            <motion.div
              className="h-full w-full transition-transform duration-700 ease-out group-hover/preview:scale-[1.025]"
              style={{
                x: tiltEnabled ? depthX : 0,
                y: tiltEnabled ? depthY : 0,
              }}
            >
              <ProjectPreview variant={project.preview} />
            </motion.div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />

            <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink/70 px-3 py-1.5 font-mono text-[9px] tracking-[0.16em] text-paper/90 uppercase backdrop-blur-md transition-colors duration-500 group-hover/preview:border-violet/50 group-hover/preview:text-violet-soft">
              {project.links.live ? 'Live Demo' : 'Source Code'}
              <ArrowUpRight className="h-3 w-3" />
            </span>
          </a>
        </motion.div>

        {/* Editorial detail */}
        <div className={reverse ? 'min-w-0 lg:order-1 lg:col-span-5' : 'min-w-0 lg:col-span-5'}>
          <div className="mb-5 flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.26em] text-violet-soft">
              {project.index}
            </span>
            <span className="h-px w-8 bg-violet/40" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-ash-2 uppercase">
              {project.kind}
            </span>
          </div>

          <h3 className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[1] tracking-[-0.04em] text-paper">
            {project.name}
            <span className="text-violet">.</span>
          </h3>

          <p className="mt-6 text-[14px] leading-[1.85] text-ash sm:text-[15px]">
            {project.description}
          </p>

          <ul className="mt-6 space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[12px] leading-[1.6] text-paper/75">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-soft" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1 font-mono text-[10px] tracking-[0.06em] text-ash"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="pointer"
                className="group/btn inline-flex items-center gap-2.5 rounded-full bg-violet px-5 py-3 text-[13px] font-medium text-white transition-all duration-300 hover:bg-violet-soft hover:shadow-[0_0_35px_-10px_rgba(139,92,246,0.85)]"
              >
                <GithubMark className="h-4 w-4" />
                <span>Source Code</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            )}

            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="pointer"
                className="group/btn inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.02] px-5 py-3 text-[13px] font-medium text-paper transition-all duration-300 hover:border-violet/45 hover:bg-white/[0.05]"
              >
                <ExternalLink className="h-4 w-4 text-violet-soft" />
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ash-2 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            )}

            {!project.links.live && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] px-4 py-3 text-[12px] text-ash-2">
                <Monitor className="h-3.5 w-3.5 text-violet-soft/70" />
                Frontend demo · run locally
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}
