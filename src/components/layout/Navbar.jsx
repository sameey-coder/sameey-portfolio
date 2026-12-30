import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_LINKS } from '../../lib/constants'
import Container from './Container'
import { easeOutExpo } from '../../lib/motion'

const navVariants = {
  hidden: { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: easeOutExpo },
  },
}

const menuVariants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: 'auto',
    transition: { duration: 0.45, ease: easeOutExpo, when: 'beforeChildren', staggerChildren: 0.05 },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.35, ease: [0.4, 0, 1, 1] },
  },
}

const menuItemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: easeOutExpo } },
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.href.slice(1))
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)

    const updateActive = () => {
      const offset = window.innerHeight * 0.35
      let current = '#home'
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect()
        if (rect.top <= offset && rect.bottom > offset) {
          current = `#${section.id}`
        }
      })
      setActive((prev) => (prev === current ? prev : current))
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        document.querySelector('[aria-controls="mobile-nav"]')?.focus()
      }
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setActive(href)
    setOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    } else if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <motion.header
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className="fixed top-0 left-0 z-50 w-full"
    >
      <div
        className={[
          'transition-all duration-500',
          scrolled
            ? 'bg-ink/72 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]'
            : 'bg-transparent border-b border-transparent',
        ].join(' ')}
      >
        <Container>
          <div className="flex h-[72px] items-center justify-between gap-6 sm:h-[80px]">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="group relative inline-flex items-center gap-3"
              aria-label="SAMEEY home"
              data-cursor="pointer"
            >
              <span className="relative flex h-8 w-8 items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-violet/40 transition-transform duration-500 group-hover:scale-110 group-hover:border-violet/70" />
                <span className="h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_14px_rgba(139,92,246,1)] transition-transform duration-300 group-hover:scale-125" />
              </span>
              <span className="font-display text-[16px] font-semibold tracking-[0.22em] text-paper uppercase sm:text-[17px]">
                Sameey
              </span>
            </a>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.href
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    data-cursor="pointer"
                    aria-current={isActive ? 'location' : undefined}
                    className="group relative px-4 py-2 text-[13px] tracking-[0.04em] text-ash transition-colors duration-300 hover:text-paper"
                  >
                    <span className="relative z-10">{link.label}</span>
                    <span
                      className={[
                        'absolute bottom-0 left-4 right-4 h-px origin-left bg-gradient-to-r from-violet to-electric transition-transform duration-400',
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      ].join(' ')}
                    />
                    {isActive && (
                      <span className="absolute inset-0 -z-0 rounded-md bg-white/[0.02]" />
                    )}
                  </a>
                )
              })}
            </nav>

            <div className="hidden md:flex">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                data-cursor="pointer"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-violet/35 bg-violet/[0.08] px-5 py-2.5 text-[13px] font-medium tracking-[0.02em] text-paper transition-all duration-300 hover:border-violet/70 hover:bg-violet/[0.14] hover:shadow-[0_0_30px_-10px_rgba(139,92,246,0.7)]"
              >
                <span className="relative z-10">Let&apos;s Talk</span>
                <span className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full bg-violet/20 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M1.5 8.5L8.5 1.5M8.5 1.5H3M8.5 1.5V7"
                      stroke="currentColor"
                      strokeWidth="1.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            </div>

            <button
              type="button"
              className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/[0.02] text-paper transition-colors duration-300 hover:border-violet/40 hover:bg-white/[0.05] md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
              data-cursor="pointer"
            >
              <span className="relative h-3.5 w-4">
                <span
                  className={[
                    'absolute left-0 top-0 h-px w-4 bg-current transition-all duration-300',
                    open ? 'top-[6px] rotate-45' : '',
                  ].join(' ')}
                />
                <span
                  className={[
                    'absolute left-0 top-[6px] h-px w-4 bg-current transition-all duration-300',
                    open ? 'opacity-0' : 'opacity-100',
                  ].join(' ')}
                />
                <span
                  className={[
                    'absolute left-0 top-[12px] h-px w-4 bg-current transition-all duration-300',
                    open ? 'top-[6px] -rotate-45' : '',
                  ].join(' ')}
                />
              </span>
            </button>
          </div>
        </Container>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-nav"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="overflow-hidden border-t border-white/[0.06] bg-ink/95 backdrop-blur-xl md:hidden"
            >
              <Container className="py-6">
                <nav className="flex flex-col" aria-label="Mobile">
                  {NAV_LINKS.map((link, index) => (
                    <motion.a
                      key={link.href}
                      variants={menuItemVariants}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      data-cursor="pointer"
                      aria-current={active === link.href ? 'location' : undefined}
                      className="group flex items-center justify-between border-b border-white/[0.05] py-4 text-[15px] tracking-[0.01em] text-ash transition-colors duration-300 hover:text-paper"
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-mono text-[10px] tracking-[0.18em] text-violet-soft/70">
                          0{index + 1}
                        </span>
                        {link.label}
                      </span>
                      <span className="h-px w-5 origin-right scale-x-50 bg-violet/50 transition-transform duration-300 group-hover:scale-x-100" />
                    </motion.a>
                  ))}
                  <motion.a
                    variants={menuItemVariants}
                    href="#contact"
                    onClick={(e) => handleNavClick(e, '#contact')}
                    data-cursor="pointer"
                    className="mt-6 inline-flex items-center justify-center gap-3 rounded-full border border-violet/35 bg-violet/[0.1] px-6 py-3.5 text-[14px] font-medium text-paper"
                  >
                    <span>Let&apos;s Talk</span>
                    <svg width="11" height="11" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                      <path d="M1.5 8.5L8.5 1.5M8.5 1.5H3M8.5 1.5V7" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.a>
                </nav>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
