import { useEffect, useState } from 'react'
import { GITHUB, mainProjects } from './projects'

export interface Activity {
  repo: string
  message: string
  date: string
  url: string
}

export interface NewRepo { name: string; about: string; url: string }

interface GitHubData { activity: Activity[]; newRepos: NewRepo[] }

const USER = 'Harsh-0214'
const SHOW = 3
const CACHE_KEY = 'github-data'
// One refresh uses up to 7 of the 60 requests an hour GitHub allows each visitor
const REFRESH_MS = 10 * 60 * 1000
// Repos made after this date aren't in projects.ts, so they're listed automatically
const LISTED_UNTIL = Date.parse('2026-12-25T00:00:00Z')
const NEW_REPO_MS = 30 * 24 * 60 * 60 * 1000

/** Shown at once, and kept if GitHub can't be reached. */
const savedActivity: Activity[] = [
  { repo: 'Personal-Website', message: 'Switch the palette to navy, light blue and gold', date: '2026-12-25T03:01:21Z', url: `${GITHUB}/Personal-Website/commits` },
  { repo: 'MoneyPrinter2', message: 'Terminal says when each market is open or closed; no reconnect loop on holidays', date: '2026-12-24T22:37:33Z', url: `${GITHUB}/MoneyPrinter2/commits` },
  { repo: 'StemSplit', message: 'Shared waveform scale, quiet stems draw flat; screenshot; tests', date: '2026-12-15T00:07:37Z', url: `${GITHUB}/StemSplit/commits` },
]

// Only the fields used from GitHub's REST API
interface Repo {
  name: string
  fork: boolean
  archived: boolean
  description: string | null
  html_url: string
  created_at: string
}
interface Commit {
  html_url: string
  parents: unknown[]
  commit: { message: string; author: { name: string; date: string } }
}

/** Merges, automated commits and web uploads say nothing about the work. */
function isRealWork({ parents, commit }: Commit) {
  return parents.length < 2
    && !/bot\b/i.test(commit.author.name)
    && !/\[skip ci\]|^(merge|add files via upload|update readme)/i.test(commit.message)
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`https://api.github.com/${path}`, { headers: { Accept: 'application/vnd.github+json' } })
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`)
  return res.json()
}

/** The repo's latest real commit, or null if there's nothing worth showing. */
async function latest(repo: Repo): Promise<Activity | null> {
  try {
    const commits = await get<Commit[]>(`repos/${USER}/${repo.name}/commits?per_page=30`)
    const commit = commits.find(isRealWork)
    if (commit) {
      return {
        repo: repo.name,
        message: commit.commit.message.split('\n')[0].replace(/\s*\(#\d+\)$/, ''),
        date: commit.commit.author.date,
        url: commit.html_url,
      }
    }
    // A new repo made only of web uploads still counts as current work
    if (commits.length && Date.now() - Date.parse(repo.created_at) < NEW_REPO_MS) {
      return { repo: repo.name, message: repo.description || 'New project', date: commits[0].commit.author.date, url: repo.html_url }
    }
  } catch { /* empty or unreachable repo */ }
  return null
}

async function fetchData(): Promise<GitHubData> {
  const repos = (await get<Repo[]>(`users/${USER}/repos?sort=pushed&per_page=100`))
    .filter(r => !r.fork && !r.archived && r.name !== USER)
  const activity = (await Promise.all(repos.slice(0, 6).map(latest)))
    .filter((a): a is Activity => a !== null)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .slice(0, SHOW)
  return {
    activity: activity.length === SHOW ? activity : savedActivity,
    newRepos: repos
      .filter(r => Date.parse(r.created_at) > LISTED_UNTIL && !mainProjects.some(p => p.github === r.html_url))
      .map(r => ({ name: r.name, about: r.description || 'New project', url: r.html_url })),
  }
}

function readCache(): { at: number; data: GitHubData } | null {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null')
  } catch {
    return null
  }
}

let pending: Promise<GitHubData> | null = null

/** Every caller on the page shares one request. */
function load(): Promise<GitHubData> {
  const cache = readCache()
  if (cache && Date.now() - cache.at < REFRESH_MS) return Promise.resolve(cache.data)
  const at = Date.now()
  pending ??= fetchData()
    .then(data => {
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at, data })) } catch { /* storage blocked */ }
      return data
    })
    .finally(() => { pending = null })
  return pending
}

/** Live GitHub data: refreshed on each visit and every 10 minutes while the page is visible. */
export function useGitHub(): GitHubData {
  const [data, setData] = useState<GitHubData>(() => readCache()?.data ?? { activity: savedActivity, newRepos: [] })

  useEffect(() => {
    let mounted = true
    const refresh = () => {
      if (document.hidden) return
      load().then(d => { if (mounted) setData(d) }).catch(() => { /* keep what's showing */ })
    }
    refresh()
    const timer = setInterval(refresh, REFRESH_MS + 1000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      mounted = false
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return data
}
