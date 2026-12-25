import type { MouseEvent } from 'react'
import { personal } from '../data/resume'
import Reveal from './Reveal'

const items = [
  { label: 'LinkedIn', value: 'harshtamakuwala', href: personal.linkedin },
  { label: 'GitHub', value: 'Harsh-0214', href: personal.github },
  { label: 'Phone', value: personal.phone, href: `tel:${personal.phone.replace(/-/g, '')}` },
]

// Opens a new Gmail message with the address filled in
const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}`

// Gmail's compose link is unreliable on phones, so use their mail app there
function openMailAppOnTouch(e: MouseEvent) {
  if (!matchMedia('(pointer: coarse)').matches) return
  e.preventDefault()
  location.href = `mailto:${personal.email}`
}

export default function Contact() {
  return (
    <section id="contact" className="on-colour bg-accent text-bg wrap section">
      <Reveal>
        <h2 className="font-display leading-[0.95] mb-8" style={{ fontSize: 'clamp(3.2rem, 11vw, 13rem)' }}>
          Let's work <em>together</em>
        </h2>
        <p className="text-[1.1rem] md:text-[1.35rem] font-medium leading-relaxed max-w-[36em] mb-10 md:mb-14">
          I'm open to software engineering roles in Canada and the US, especially in backend, cloud and automation.
        </p>
        <a
          href={gmailUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={openMailAppOnTouch}
          className="inline-block font-display underline decoration-2 underline-offset-[0.18em] hover:no-underline"
          style={{ fontSize: 'clamp(1.35rem, 4vw, 4rem)' }}
        >
          {personal.email}
        </a>
        <ul className="flex flex-wrap gap-x-14 gap-y-6 mt-12 md:mt-16">
          {items.map(i => (
            <li key={i.label}>
              <span className="block text-[0.95rem] font-medium">{i.label}</span>
              <a
                href={i.href}
                {...(i.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="text-[1.15rem] font-bold underline underline-offset-4 hover:no-underline"
              >
                {i.value}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
