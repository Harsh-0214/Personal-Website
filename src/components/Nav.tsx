import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll } from 'framer-motion'
import resumePdf from '../assets/Harsh_Tamakuwala_Resume.pdf'

const links = [
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills',     href: '#skills' },
  { label: 'About',      href: '#about' },
  { label: 'Contact',    href: '#contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()

  // Highlight whichever section crosses the middle of the screen
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive('#' + e.target.id) }),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    document.querySelectorAll('main > section').forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    const desktop = matchMedia('(min-width: 768px)')
    const close = () => setOpen(false)
    document.body.style.overflow = 'hidden'
    addEventListener('keydown', onKey)
    desktop.addEventListener('change', close)
    return () => {
      document.body.style.overflow = ''
      removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-bg/95 border-b border-line">
        <nav className="wrap h-16 flex items-center justify-between" aria-label="Main">
          <a href="#hero" onClick={() => setOpen(false)} aria-label="Harsh Tamakuwala, back to top" className="font-display italic text-2xl leading-none">
            HT<span className="text-accent not-italic">.</span>
          </a>

          <div className="hidden md:flex items-center gap-7 lg:gap-9">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                aria-current={active === l.href ? 'true' : undefined}
                className={`text-[0.95rem] py-2 transition-colors ${active === l.href ? 'text-accent' : 'text-mid hover:text-ink'}`}
              >
                {l.label}
              </a>
            ))}
            <a href={resumePdf} download="Harsh_Tamakuwala_Resume.pdf" className="text-[0.95rem] font-semibold text-gold hover:text-ink transition-colors py-2">
              Resume
            </a>
          </div>

          <button
            className="md:hidden flex flex-col justify-center gap-[6px] w-11 h-11 -mr-2 items-center"
            onClick={() => setOpen(o => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className={`block w-6 h-0.5 bg-ink transition-transform ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
            <span className={`block w-6 h-0.5 bg-ink transition-transform ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
          </button>
        </nav>
        <motion.div className="absolute -bottom-px inset-x-0 h-0.5 bg-accent origin-left" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-bg wrap pt-24 pb-10 flex flex-col gap-5 overflow-y-auto md:hidden"
          >
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-display text-4xl py-1 hover:text-accent transition-colors">
                {l.label}
              </a>
            ))}
            <a href={resumePdf} download="Harsh_Tamakuwala_Resume.pdf" className="btn btn-accent self-start mt-4">Download resume</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
