import { useEffect, useRef } from 'react'
import { useIsTouchDevice, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-cursor="pointer"], input[type="submit"]'
const MAX_POINTS = 28

export default function CustomCursor() {
  const canvasRef = useRef(null)
  const isTouch = useIsTouchDevice()
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (isTouch || reducedMotion) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let raf = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    const target = { x: -100, y: -100 }
    const head = { x: -100, y: -100 }
    let hasTarget = false
    let interactive = false
    let speed = 0
    let lastMove = 0
    const points = []

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      if (!hasTarget) {
        head.x = e.clientX
        head.y = e.clientY
        hasTarget = true
      }
      target.x = e.clientX
      target.y = e.clientY
      interactive =
        e.target instanceof Element &&
        Boolean(e.target.closest(INTERACTIVE_SELECTOR))
      lastMove = performance.now()
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onLeave = () => {
      hasTarget = false
      points.length = 0
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    }

    function tick(now) {
      raf = 0
      if (!hasTarget) return

      const dx = target.x - head.x
      const dy = target.y - head.y
      const dist = Math.hypot(dx, dy)
      head.x += dx * 0.42
      head.y += dy * 0.42
      const targetSpeed = Math.min(dist / 32, 1.8)
      speed += (targetSpeed - speed) * 0.22

      points.unshift({ x: head.x, y: head.y, t: now })
      const maxAge = 180 + speed * 190
      while (
        points.length > MAX_POINTS ||
        (points.length && now - points[points.length - 1].t > maxAge)
      ) {
        points.pop()
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      if (points.length > 2) {
        const tail = points[points.length - 1]
        const boost = interactive ? 1.35 : 1
        const grad = ctx.createLinearGradient(head.x, head.y, tail.x, tail.y)
        grad.addColorStop(0, `rgba(196, 181, 253, ${0.55 * boost})`)
        grad.addColorStop(0.35, `rgba(139, 92, 246, ${0.36 * boost})`)
        grad.addColorStop(1, 'rgba(96, 165, 250, 0)')

        const left = []
        const right = []
        const baseWidth = (2.6 + speed * 2.4) * boost
        for (let i = 0; i < points.length; i += 1) {
          const p = points[i]
          const prev = points[Math.max(0, i - 1)]
          const next = points[Math.min(points.length - 1, i + 1)]
          let tx = next.x - prev.x
          let ty = next.y - prev.y
          const len = Math.hypot(tx, ty) || 1
          tx /= len
          ty /= len
          const nx = -ty
          const ny = tx
          const t = i / (points.length - 1)
          const age = 1 - Math.min((now - p.t) / maxAge, 1)
          const width = baseWidth * Math.pow(1 - t, 1.45) * (0.35 + age * 0.65)
          left.push({ x: p.x + nx * width, y: p.y + ny * width })
          right.push({ x: p.x - nx * width, y: p.y - ny * width })
        }

        ctx.beginPath()
        ctx.moveTo(left[0].x, left[0].y)
        for (let i = 1; i < left.length; i += 1) ctx.lineTo(left[i].x, left[i].y)
        for (let i = right.length - 1; i >= 0; i -= 1) {
          ctx.lineTo(right[i].x, right[i].y)
        }
        ctx.closePath()
        ctx.fillStyle = grad
        ctx.fill()

        ctx.beginPath()
        ctx.moveTo(points[0].x, points[0].y)
        for (let i = 1; i < points.length; i += 1) {
          ctx.lineTo(points[i].x, points[i].y)
        }
        ctx.strokeStyle = `rgba(167, 139, 250, ${0.22 * boost})`
        ctx.lineWidth = 0.8
        ctx.stroke()
      }

      if (dist > 0.4 || now - lastMove < maxAge) {
        raf = requestAnimationFrame(tick)
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', resize)
    }
  }, [isTouch, reducedMotion])

  if (isTouch || reducedMotion) return null

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[100] hidden md:block"
      aria-hidden="true"
    />
  )
}
