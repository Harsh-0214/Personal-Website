import { skills, marqueeItems } from '../data/resume'
import { techIconMap } from '../data/techIcons'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section id="skills">
      {/* Decorative belt; the full list is below */}
      <div className="bg-gold text-bg overflow-hidden py-4 md:py-5" aria-hidden="true">
        <div className="flex w-max animate-belt hover:[animation-play-state:paused]">
          {[...marqueeItems, ...marqueeItems].map((s, i) => {
            const Icon = techIconMap[s]
            return (
              <span key={i} className="inline-flex items-center gap-3 px-7 font-display text-[1.5rem] md:text-[2rem] leading-none whitespace-nowrap">
                {Icon && <Icon className="w-[0.8em] h-[0.8em]" />}
                {s}
              </span>
            )
          })}
        </div>
      </div>

      <div className="wrap section">
        <Reveal><h2 className="heading mb-10 md:mb-14">Skills</h2></Reveal>
        <Reveal className="grid sm:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-12">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <h3 className="font-display text-[1.5rem] text-accent mb-4">{group}</h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-3">
                {items.map(s => {
                  const Icon = techIconMap[s]
                  return (
                    <li key={s} className="inline-flex items-center gap-2">
                      {Icon && <Icon className="w-4 h-4 text-mid" aria-hidden="true" />}
                      {s}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
