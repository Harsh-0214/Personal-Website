import { useEffect, useRef } from 'react'
import { paletteColour } from '../lib'

const GAP = 30       // distance between dots
const RADIUS = 190   // how far the pointer's light reaches
const WAVE_MS = 900  // click ripple duration

/**
 * A dot grid behind the page that lights up around the pointer and ripples on
 * click. The native cursor stays visible. The loop stops once nothing moves.
 */
export default function CursorField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const accent = paletteColour('accent')
    const gold = paletteColour('gold')
    let w = 0, h = 0, raf = 0
    let tx = 0, ty = 0, x = 0, y = 0      // pointer target and eased position
    let power = 0, targetPower = 0        // fades the light in and out
    let waves: { x: number; y: number; t: number }[] = []

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = innerWidth
      h = innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (now: number) => {
      raf = 0
      x += (tx - x) * 0.16
      y += (ty - y) * 0.16
      power += (targetPower - power) * 0.1
      waves = waves.filter(v => now - v.t < WAVE_MS)
      ctx.clearRect(0, 0, w, h)

      const reach = waves.length ? 460 : RADIUS
      const points = [{ x, y }, ...waves]
      const x0 = Math.max(0, Math.floor((Math.min(...points.map(p => p.x)) - reach) / GAP))
      const x1 = Math.min(w / GAP, (Math.max(...points.map(p => p.x)) + reach) / GAP)
      const y0 = Math.max(0, Math.floor((Math.min(...points.map(p => p.y)) - reach) / GAP))
      const y1 = Math.min(h / GAP, (Math.max(...points.map(p => p.y)) + reach) / GAP)

      for (let i = x0; i <= x1; i++) {
        for (let j = y0; j <= y1; j++) {
          const px = i * GAP + GAP / 2
          const py = j * GAP + GAP / 2
          const dx = px - x
          const dy = py - y
          const d = Math.hypot(dx, dy)
          const near = Math.max(0, 1 - d / RADIUS) * power
          let glow = near
          for (const v of waves) {
            const p = Math.max(0, (now - v.t) / WAVE_MS)
            const edge = Math.abs(Math.hypot(px - v.x, py - v.y) - p * 420)
            glow = Math.max(glow, Math.max(0, 1 - edge / 50) * (1 - p))
          }
          if (glow < 0.02) continue
          // Dots lean away from the pointer; accent at the centre, second colour at the rim
          // (no blending: the midpoint of the two is a muddy grey)
          const push = d ? (near * 9) / d : 0
          ctx.fillStyle = `rgba(${near > 0.38 ? accent : gold},${Math.min(1, glow * 1.3)})`
          ctx.beginPath()
          ctx.arc(px + dx * push, py + dy * push, 1 + glow * 2.6, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      const moving = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 || Math.abs(targetPower - power) > 0.01
      if (moving || waves.length) wake()
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(draw) }

    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      if (power < 0.02) { x = tx; y = ty }
      targetPower = 1
      const card = (e.target as Element | null)?.closest?.<HTMLElement>('.spot')
      if (card) {
        const box = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - box.left}px`)
        card.style.setProperty('--my', `${e.clientY - box.top}px`)
      }
      wake()
    }
    const onDown = (e: PointerEvent) => {
      waves.push({ x: e.clientX, y: e.clientY, t: performance.now() })
      wake()
    }
    const onLeave = () => { targetPower = 0; wake() }
    const onResize = () => { resize(); wake() }

    resize()
    addEventListener('resize', onResize)
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('pointerdown', onDown, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', onResize)
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerdown', onDown)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 w-full h-full -z-10 pointer-events-none" />
}
