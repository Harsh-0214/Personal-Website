import { motion } from 'framer-motion'
import { personal, stats } from '../data/resume'
import resumePdf from '../assets/Harsh_Tamakuwala_Resume.pdf'

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section id="hero" className="wrap min-h-[100svh] pt-24 pb-10 flex flex-col justify-between gap-10">
      <div className="my-auto">
        <motion.p {...rise(0)} className="text-[1.1rem] md:text-[1.35rem] font-medium text-gold mb-5 md:mb-7">
          Software engineer in Toronto, open to <span className="whitespace-nowrap">full-time</span> roles
        </motion.p>
        <motion.h1
          {...rise(0.06)}
          className="font-display leading-[1.02] tracking-[-0.01em]"
          style={{ fontSize: 'clamp(2.75rem, 6vw, 6rem)' }}
        >
          {personal.firstName} <em className="text-accent">{personal.lastName}</em>
        </motion.h1>
        <motion.div {...rise(0.12)}>
          <p className="text-[1.05rem] md:text-[1.25rem] text-mid leading-relaxed max-w-[38em] mt-6 mb-8">
            {personal.tagline}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-accent">View projects</a>
            <a href={resumePdf} download="Harsh_Tamakuwala_Resume.pdf" className="btn btn-line">Download resume</a>
          </div>
        </motion.div>
      </div>

      <motion.dl {...rise(0.18)} className="grid grid-cols-3 gap-5 sm:gap-10 border-t border-line pt-7">
        {stats.map(s => (
          <div key={s.label} className="flex flex-col-reverse justify-end">
            <dt className="text-[0.85rem] md:text-[0.95rem] text-mid mt-1.5">{s.label}</dt>
            <dd className="font-display text-[1.9rem] md:text-[2.8rem] leading-none">{s.value}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  )
}
