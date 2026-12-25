import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { paletteColour } from '../lib'

// Timeline, in ms
const COLLAPSE = 1200  // HT starts falling into the hole
const OPEN = 1500      // the hole starts opening onto the page
const END = 2500

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const easeIn = (t: number) => t * t * t
const easeOut = (t: number) => 1 - (1 - t) ** 3
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

/** First visit in this tab only; never for deep links or reduced motion. */
function shouldPlay() {
  if (location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem('intro-seen')
  } catch {
    return true
  }
}

/**
 * Opening animation: "HT" sits in a black hole, falls in, and the hole opens
 * while the page zooms up through it. Any click, key or scroll skips it.
 */
export default function Intro({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState(shouldPlay)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const markRef = useRef<HTMLDivElement>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (playing && pageRef.current) pageRef.current.style.transform = 'scale(0.2)'
  }, [playing])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    const page = pageRef.current
    if (!playing || !canvas || !ctx || !page) return

    const bg = paletteColour('bg')
    const accent = paletteColour('accent')
    const gold = paletteColour('gold')
    let w = 0, h = 0, raf = 0, start = 0

    // Each dot orbits in the disc; inner dots move faster, as in a real one
    const dots = Array.from({ length: 800 }, () => ({
      angle: Math.random() * Math.PI * 2,
      dist: 1.25 + Math.random() ** 1.6 * 4.2,
      size: 0.7 + Math.random() * 1.5,
    }))

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = innerWidth
      h = innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const finish = () => {
      try { sessionStorage.setItem('intro-seen', '1') } catch { /* storage blocked */ }
      page.style.transform = ''
      setPlaying(false)
    }

    const frame = (now: number) => {
      if (!start) start = now
      const t = now - start
      if (t >= END) return finish()

      const arrive = easeOut(clamp(t / 700))
      const fall = easeIn(clamp((t - COLLAPSE) / (OPEN - COLLAPSE + 80)))
      const open = easeInOut(clamp((t - OPEN) / (END - OPEN)))
      const cx = w / 2
      const cy = h / 2
      const full = Math.hypot(cx, cy) * 1.05
      const horizon = Math.min(w, h) * 0.15
      const hole = open * full
      const radius = horizon * (1 - fall * 0.45) + hole

      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = `rgb(${bg})`
      ctx.fillRect(0, 0, w, h)

      const drawDots = (front: boolean) => {
        for (const d of dots) {
          // Spiral inwards before the hole opens, get thrown outwards after
          const pull = (1.9 - 0.9 * arrive) * (1 - fall * 0.3)
          const r = radius * (1 + (d.dist - 1) * pull) + open * full * 0.35 * d.dist
          const a = d.angle + (t / 1000) * (5 / d.dist ** 1.2) + fall * 2.2
          const s = Math.sin(a)
          if (s > 0 !== front) continue
          const flat = 0.34 + open * 0.66
          const x = Math.cos(a) * r
          const y = s * r * flat
          const tilt = -0.3 * (1 - open)
          ctx.fillStyle = `rgba(${d.dist < 2.4 ? accent : gold},${arrive * (1 - open * 0.5) * clamp(1.5 - d.dist / 5.5)})`
          ctx.beginPath()
          ctx.arc(cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt), d.size * (1 + open * 2.5), 0, Math.PI * 2)
          ctx.fill()
        }
      }

      drawDots(false)
      // Event horizon with its bright rim
      ctx.save()
      ctx.shadowColor = `rgb(${accent})`
      ctx.shadowBlur = 36
      ctx.fillStyle = '#000'
      ctx.strokeStyle = `rgba(${accent},${arrive})`
      ctx.lineWidth = 2.5 + open * 7
      ctx.beginPath()
      ctx.arc(cx, cy, radius, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
      ctx.restore()
      drawDots(true)

      // Cut the hole so the page shows through it
      if (hole > 0) {
        ctx.globalCompositeOperation = 'destination-out'
        ctx.fillStyle = '#000'
        ctx.beginPath()
        ctx.arc(cx, cy, hole, 0, Math.PI * 2)
        ctx.fill()
      }

      if (markRef.current) {
        markRef.current.style.opacity = String(clamp(t / 350) * clamp(4 - fall * 4))
        markRef.current.style.transform = `rotate(${fall * 300}deg) scale(${(0.8 + 0.2 * arrive) * (1 - fall)})`
      }
      page.style.transform = `scale(${0.2 + 0.8 * easeOut(clamp((t - OPEN) / (END - OPEN)))})`
      raf = requestAnimationFrame(frame)
    }

    resize()
    raf = requestAnimationFrame(frame)
    const skipOn = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const
    skipOn.forEach(e => addEventListener(e, finish, { passive: true }))
    addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      skipOn.forEach(e => removeEventListener(e, finish))
      removeEventListener('resize', resize)
    }
  }, [playing])

  return (
    <>
      {/* Clipped to the first screen while it zooms, so the rest isn't painted */}
      <div ref={pageRef} className={playing ? 'origin-[50%_50svh] will-change-transform [clip-path:inset(0_0_calc(100%_-_100svh)_0)]' : undefined}>
        {children}
      </div>
      {playing && (
        <div className="fixed inset-0 z-[100]" aria-hidden="true">
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
          <div className="absolute inset-0 grid place-items-center">
            <div ref={markRef} className="font-display italic leading-none opacity-0" style={{ fontSize: '11.5vmin' }}>
              HT<span className="text-accent not-italic">.</span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
