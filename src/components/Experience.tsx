import { experience, certifications } from '../data/resume'
import Reveal from './Reveal'

/** Renders **bold** segments from the resume data */
function BulletText({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.*?)\*\*/g).map((p, i) =>
        i % 2 === 1 ? <strong key={i} className="font-semibold text-ink">{p}</strong> : p
      )}
    </>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="wrap section border-t border-line">
      <Reveal><h2 className="heading mb-10 md:mb-14">Experience</h2></Reveal>

      {experience.map(exp => (
        <Reveal key={exp.company}>
          <article className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-16 gap-y-5 border-t border-line py-8 md:py-11">
            <div>
              <h3 className="font-display text-[1.6rem] md:text-[2.2rem] leading-tight">{exp.company}</h3>
              <p className="text-accent font-semibold text-[1.05rem] mt-1.5">{exp.role}</p>
              <p className="text-mid text-[0.95rem] mt-1.5">{exp.period}, {exp.location}</p>
            </div>
            <ul className="space-y-3 text-mid leading-relaxed list-disc pl-5 marker:text-gold max-w-[46em]">
              {exp.bullets.map(b => <li key={b}><BulletText text={b} /></li>)}
            </ul>
          </article>
        </Reveal>
      ))}

      <Reveal>
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-16 gap-y-5 border-t border-line pt-8 md:pt-11">
          <h3 className="font-display text-[1.6rem] md:text-[2.2rem] leading-tight">Certifications</h3>
          <ul className="space-y-4">
            {certifications.map(c => (
              <li key={c.name}>
                <span className="font-semibold text-[1.05rem]">{c.name}</span>
                <span className="text-mid block text-[0.95rem]">{c.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
