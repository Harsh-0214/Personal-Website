import { personal } from '../data/resume'
import photo from '../assets/image-1780262826955.jpg'
import Reveal from './Reveal'

const facts = [
  { label: 'Degree', value: personal.education },
  { label: 'School', value: personal.school },
  { label: 'Graduated', value: personal.graduation },
  { label: 'Based in', value: personal.location },
]

export default function About() {
  return (
    <section id="about" className="wrap section border-t border-line">
      <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-10 md:gap-16 lg:gap-24 items-center">
        <Reveal>
          <img
            src={photo}
            alt={personal.name}
            loading="lazy"
            className="w-full aspect-[4/5] object-cover object-[50%_30%] rounded-lg"
          />
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="heading mb-8">About</h2>
          <div className="text-[1.1rem] md:text-[1.25rem] text-mid leading-relaxed space-y-5 max-w-[36em]">
            <p className="text-ink">
              I want to build reliable systems that people actually use, and keep growing as an engineer.
            </p>
            <p>
              At CBC-Radio Canada I built network provisioning tools that cut configuration time by 80%
              and inventory automation that tracks 1,000+ devices.
            </p>
            <p>
              I also co-founded{' '}
              <a href="https://www.striveweb.ca/" target="_blank" rel="noopener noreferrer" className="link text-ink">Strive Web Design</a>,
              where I build websites and AI automation for small businesses, and I ship full-stack
              projects with Next.js, FastAPI, PostgreSQL, Docker and Google Cloud.
            </p>
          </div>
          <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-5 border-t border-line mt-10 pt-8">
            {facts.map(f => (
              <div key={f.label}>
                <dt className="text-[0.85rem] text-mid">{f.label}</dt>
                <dd className="font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
