import { useEffect, useRef, useState } from 'react'
import { useIsTouchDevice, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-cursor="pointer"], input[type="submit"]'

const TEXT_SELECTOR =
  'input:not([type="submit"]):not([type="button"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"], [data-cursor="text"]'

export default function CustomCursor() {
  const isTouch = useIsTouchDevice()
  const reducedMotion = usePrefersReducedMotion()
  const accentRef = useRef(null)
  const visible = useRef(false)
  const [mode, setMode] = useState('default')
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    if (isTouch) return undefined

    const accent = accentRef.current
    if (!accent) return undefined

    const show = () => {
      if (!visible.current) {
        visible.current = true
        setHidden(false)
      }
    }

    const hide = () => {
      visible.current = false
      setHidden(true)
    }

    const resolveMode = (target) => {
      if (!(target instanceof Element)) return 'default'
      const labeled = target.closest('[data-cursor]')
      if (labeled) {
        const value = labeled.getAttribute('data-cursor')
        if (value === 'view') return 'view'
        if (value === 'text') return 'text'
        if (value === 'pointer') return 'pointer'
      }
      if (target.closest(TEXT_SELECTOR)) return 'text'
      if (target.closest(INTERACTIVE_SELECTOR)) return 'pointer'
      return 'default'
    }

    let currentMode = 'default'
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      const next = resolveMode(e.target)
      const interactive = e.target instanceof Element && e.target.closest(INTERACTIVE_SELECTOR)
      const offset = interactive ? 9 : 12
      const rotate = next !== 'view' && next !== 'text' ? ' rotate(45deg)' : ''
      accent.style.transform = `translate3d(${e.clientX + offset}px, ${e.clientY + offset}px, 0) translate(-50%, -50%)${rotate}`
      show()
      if (next !== currentMode) {
        currentMode = next
        setMode(next)
      }
    }

    const onLeave = () => hide()

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [isTouch])

  if (isTouch) return null

  const isView = mode === 'view'
  const isPointer = mode === 'pointer'
  const isText = mode === 'text'

  const size = isView ? 34 : isPointer ? 16 : isText ? 12 : 10
  const shapeClass = isView
    ? 'rounded-[4px] border border-violet/60 bg-violet/15'
    : isText
      ? 'rounded-[2px] border border-violet/45 bg-violet/10'
      : 'rounded-[3px] border border-violet/50 bg-violet/[0.06]'

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] hidden md:block"
      aria-hidden="true"
    >
      <div
        ref={accentRef}
        className={`cursor-accent absolute top-0 left-0 flex items-center justify-center transition-[width,height,background-color,border-color,opacity,border-radius] ${reducedMotion ? 'duration-0' : 'duration-100 ease-out'} ${shapeClass}`}
        style={{
          width: size,
          height: isText ? 16 : isView ? 16 : size,
          opacity: hidden ? 0 : isPointer || isView ? 0.95 : 0.65,
        }}
      >
        {isView && (
          <span className="font-mono text-[8px] tracking-[0.14em] text-violet-soft uppercase">
            View
          </span>
        )}
        {isPointer && (
          <span className="h-1 w-1 rotate-[-45deg] rounded-full bg-violet-soft" />
        )}
      </div>
    </div>
  )
}
