import { useGitHub } from '../data/github'
import Reveal from './Reveal'

const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

/** "today", "yesterday", "5 days ago", "2 weeks ago" */
function timeAgo(date: string) {
  const day = (d: Date) => Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86_400_000)
  const days = Math.min(0, day(new Date(date)) - day(new Date()))
  if (days > -14) return relative.format(days, 'day')
  if (days > -60) return relative.format(Math.round(days / 7), 'week')
  return relative.format(Math.round(days / 30), 'month')
}

export default function Now() {
  const { activity } = useGitHub()

  return (
    <section id="now" className="wrap border-t border-line py-12 md:py-16">
      <Reveal className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-16 gap-y-6">
        <div>
          <h2 className="font-display text-[2rem] md:text-[2.4rem] leading-tight">What I'm working on</h2>
          <p className="text-mid mt-2">My latest commits on GitHub</p>
        </div>
        <ul className="divide-y divide-line">
          {activity.map(item => (
            <li key={item.repo} className="py-4 first:pt-0 last:pb-0 lg:first:pt-2">
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="group grid sm:grid-cols-[11rem_minmax(0,1fr)_auto] gap-x-6 gap-y-1 items-baseline">
                <span className="font-semibold text-accent group-hover:text-gold transition-colors">{item.repo}</span>
                <span className="line-clamp-2 break-words">{item.message}</span>
                <time dateTime={item.date} className="text-[0.9rem] text-mid">{timeAgo(item.date)}</time>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
