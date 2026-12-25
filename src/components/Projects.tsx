import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { mainProjects, websites, repoGroups, GITHUB, type Project } from '../data/projects'
import { useGitHub } from '../data/github'
import { techIconMap } from '../data/techIcons'
import Reveal from './Reveal'

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="spot h-full flex flex-col overflow-hidden">
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        className="w-full aspect-[16/9] object-cover object-top border-b border-line"
      />
      <div className="flex flex-col flex-1 p-6 md:p-8">
        <h3 className="font-display text-[1.7rem] md:text-[2rem] leading-tight flex flex-wrap items-center gap-x-3 gap-y-2 mb-3">
          {project.title}
          {project.tag && (
            <span className="font-sans text-[0.8rem] font-semibold text-bg bg-gold px-2.5 py-1 rounded leading-none">{project.tag}</span>
          )}
        </h3>
        <p className="text-ink/90 leading-relaxed mb-5">{project.description}</p>
        <ul className="space-y-2.5 text-[0.95rem] text-mid leading-relaxed list-disc pl-5 marker:text-accent mb-6">
          {project.points.map(point => <li key={point}>{point}</li>)}
        </ul>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[0.85rem] text-mid mt-auto mb-6" aria-label="Built with">
          {project.stack.map(s => {
            const Icon = techIconMap[s]
            return (
              <li key={s} className="inline-flex items-center gap-1.5">
                {Icon && <Icon className="w-3.5 h-3.5 text-gold" aria-hidden="true" />}
                {s}
              </li>
            )
          })}
        </ul>
        <div className="flex flex-wrap gap-x-7 gap-y-3 font-semibold text-[0.95rem]">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link" aria-label={`${project.title}: ${project.demoLabel ?? 'Live demo'}`}>
              {project.demoLabel ?? 'Live demo'}
            </a>
          )}
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="link" aria-label={`${project.title}: source code`}>
            Source code
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [showRepos, setShowRepos] = useState(false)
  const { newRepos } = useGitHub()
  const groups = newRepos.length ? [{ name: 'New', repos: newRepos }, ...repoGroups] : repoGroups
  const repoCount = groups.reduce((n, g) => n + g.repos.length, 0)

  return (
    <section id="projects" className="wrap section border-t border-line">
      <Reveal><h2 className="heading mb-10 md:mb-14">Projects</h2></Reveal>

      {/* Two large cards, then three */}
      <div className="grid md:grid-cols-2 xl:grid-cols-6 gap-5 md:gap-7">
        {mainProjects.map((p, i) => (
          <Reveal
            key={p.title}
            delay={i < 2 ? i * 0.07 : (i - 2) * 0.07}
            className={i < 2 ? 'xl:col-span-3' : i === mainProjects.length - 1 ? 'md:col-span-2' : 'xl:col-span-2'}
          >
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>

      {/* Client sites */}
      <div className="mt-20 md:mt-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4 mb-8 md:mb-10">
          <h3 className="font-display text-[2rem] md:text-[3rem] leading-none">Websites</h3>
          <p className="text-mid leading-relaxed max-w-[34em]">
            Built through{' '}
            <a href="https://www.striveweb.ca/" target="_blank" rel="noopener noreferrer" className="link text-ink">Strive Web Design</a>,
            the agency I co-founded, and on my own.
          </p>
        </Reveal>
        <Reveal className="grid grid-cols-2 lg:grid-cols-5 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
          {websites.map(w => (
            <a key={w.title} href={w.url} target="_blank" rel="noopener noreferrer" className="group block">
              <div className="spot overflow-hidden mb-3">
                <img
                  src={w.image}
                  alt=""
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <h4 className="font-semibold leading-snug group-hover:text-accent transition-colors">{w.title}</h4>
              <span className="text-[0.85rem] text-mid">{w.type}</span>
            </a>
          ))}
        </Reveal>
      </div>

      {/* Everything else, folded away so the page stays short */}
      <Reveal className="mt-16 md:mt-24 border-t border-line pt-8">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <p className="text-[1.1rem] md:text-[1.25rem]">
            {repoCount} more repos: apps, client sites, coursework and earlier work.
          </p>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => setShowRepos(s => !s)} aria-expanded={showRepos} aria-controls="repo-list" className="btn btn-line">
              {showRepos ? 'Hide repos' : 'Show repos'}
            </button>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn btn-line gap-2">
              <FaGithub aria-hidden="true" /> GitHub
            </a>
          </div>
        </div>
        <div id="repo-list" hidden={!showRepos}>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-x-10 gap-y-12 mt-12">
            {groups.map(group => (
              <div key={group.name}>
                <h4 className="font-display text-[1.35rem] text-gold mb-4">{group.name}</h4>
                <ul className="space-y-4">
                  {group.repos.map(r => (
                    <li key={r.name}>
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[0.95rem] hover:text-accent transition-colors break-words">{r.name}</a>
                      <span className="text-[0.85rem] text-mid block">{r.about}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
