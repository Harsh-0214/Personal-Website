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
        <motion.p {...rise(0)} className="text-[1.1rem] md:text-[1.35rem] font-medium text-sky mb-5 md:mb-7">
          Software engineer in Toronto, open to <span className="whitespace-nowrap">full-time</span> roles
        </motion.p>
        <motion.h1
          {...rise(0.06)}
          className="font-display leading-[0.92] tracking-[-0.015em]"
          style={{ fontSize: 'min(15vw, 31svh)' }}
        >
          {personal.firstName}
          <br />
          <em className="text-hot">{personal.lastName}</em>
        </motion.h1>
      </div>

      <motion.div {...rise(0.14)} className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-10 lg:gap-20 items-end">
        <div>
          <p className="text-[1.05rem] md:text-[1.2rem] text-mid leading-relaxed max-w-[38em] mb-7">
            {personal.tagline}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-hot">View projects</a>
            <a href={resumePdf} download="Harsh_Tamakuwala_Resume.pdf" className="btn btn-line">Download resume</a>
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-5 sm:gap-10 lg:gap-14">
          {stats.map(s => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="text-[0.85rem] text-mid mt-1.5">{s.label}</dt>
              <dd className="font-display text-[1.9rem] md:text-[2.8rem] leading-none">{s.value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  )
}
