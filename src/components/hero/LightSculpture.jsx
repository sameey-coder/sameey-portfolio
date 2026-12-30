import { useEffect, useRef } from 'react'
import { useIsTouchDevice, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

export default function LightSculpture() {
  const rootRef = useRef(null)
  const isTouch = useIsTouchDevice()
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (isTouch || reducedMotion) return undefined
    const root = rootRef.current
    if (!root) return undefined

    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      root.style.setProperty('--sculpture-x', x.toFixed(3))
      root.style.setProperty('--sculpture-y', y.toFixed(3))
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [isTouch, reducedMotion])

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute -right-[22%] -top-[10%] h-[118%] w-[min(130vw,1120px)] opacity-55 transition-opacity duration-700 sm:-right-[12%] sm:w-[980px] sm:opacity-80 lg:-right-[4%] lg:w-[920px] lg:opacity-95"
        style={{
          transform:
            'translate3d(calc(var(--sculpture-x, 0) * 14px), calc(var(--sculpture-y, 0) * 10px), 0)',
        }}
      >
        <svg
          viewBox="0 0 1000 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="sculpture-aura" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
              <stop offset="48%" stopColor="#6366f1" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sculpture-sheet-a" x1="100%" y1="0%" x2="5%" y2="100%">
              <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.42" />
              <stop offset="38%" stopColor="#8b5cf6" stopOpacity="0.28" />
              <stop offset="72%" stopColor="#6366f1" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sculpture-sheet-b" x1="90%" y1="10%" x2="10%" y2="95%">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.3" />
              <stop offset="45%" stopColor="#818cf8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sculpture-sheet-c" x1="80%" y1="0%" x2="20%" y2="100%">
              <stop offset="0%" stopColor="#ddd6fe" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#8b5cf6" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sculpture-edge" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ede9fe" stopOpacity="0.75" />
              <stop offset="45%" stopColor="#a78bfa" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sculpture-shard" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.04" />
            </linearGradient>
            <filter id="sculpture-blur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="48" />
            </filter>
            <filter id="sculpture-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>

          <g className="sculpture-drift-a">
            <path
              d="M 980 40 C 720 120 560 210 600 390 C 640 570 420 690 160 860 L 340 900 C 570 760 760 620 720 430 C 680 250 840 170 1000 140 Z"
              fill="url(#sculpture-aura)"
              filter="url(#sculpture-blur)"
            />
            <path
              d="M 955 70 C 710 145 585 230 620 395 C 655 560 450 675 210 835 L 285 890 C 515 745 720 610 690 420 C 660 265 795 185 990 130 Z"
              fill="url(#sculpture-sheet-a)"
            />
            <path
              d="M 960 82 C 715 152 595 238 628 400 C 662 562 455 680 220 840"
              fill="none"
              stroke="url(#sculpture-edge)"
              strokeWidth="1.4"
            />
          </g>

          <g className="sculpture-drift-b">
            <path
              d="M 900 155 C 700 220 645 300 660 430 C 675 555 500 660 300 780 L 345 825 C 545 710 720 590 715 435 C 710 320 785 250 935 195 Z"
              fill="url(#sculpture-sheet-b)"
            />
            <path
              d="M 900 162 C 700 228 648 308 663 432 C 678 552 505 658 308 778"
              fill="none"
              stroke="url(#sculpture-edge)"
              strokeWidth="1"
              opacity="0.75"
            />
            <path
              d="M 935 195 C 785 250 710 320 715 435 C 720 590 545 710 345 825"
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="0.8"
              opacity="0.35"
            />
          </g>

          <g className="sculpture-drift-c">
            <path
              d="M 880 240 C 740 285 700 350 712 455 C 724 555 570 650 390 745 L 415 775 C 590 685 750 585 750 455 C 750 365 810 305 910 265 Z"
              fill="url(#sculpture-sheet-c)"
            />
            <path
              d="M 960 82 C 715 152 595 238 628 400 C 662 562 455 680 220 840"
              fill="none"
              stroke="url(#sculpture-edge)"
              strokeWidth="5"
              opacity="0.22"
              filter="url(#sculpture-glow)"
            />
          </g>

          <g className="sculpture-shards">
            <polygon points="780,260 860,225 890,285 810,320" fill="url(#sculpture-shard)" />
            <polygon points="520,520 585,490 610,540 545,570" fill="url(#sculpture-shard)" />
            <polygon points="350,690 415,660 440,712 375,742" fill="url(#sculpture-shard)" />
            <polygon points="835,430 890,405 910,450 855,475" fill="url(#sculpture-shard)" />
            <line x1="720" y1="90" x2="420" y2="810" stroke="#a78bfa" strokeWidth="0.7" opacity="0.16" />
            <line x1="940" y1="300" x2="540" y2="880" stroke="#60a5fa" strokeWidth="0.7" opacity="0.14" />
          </g>
        </svg>
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-transparent lg:via-ink/55" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,transparent_20%,rgba(10,10,11,0.35)_65%,rgba(10,10,11,0.95)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/80 to-transparent" />
    </div>
  )
}
