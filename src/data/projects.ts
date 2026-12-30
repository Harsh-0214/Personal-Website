import stemsplit from '../assets/projects/stemsplit.jpg'
import ueiCloud from '../assets/projects/uei-cloud.jpg'
import affordly from '../assets/projects/affordly.jpg'
import repwise from '../assets/projects/repwise.jpg'
import moneyprinter2 from '../assets/projects/moneyprinter2.jpg'
import moneyprinter from '../assets/projects/moneyprinter.jpg'
import elish from '../assets/projects/elish.jpg'
import sias from '../assets/projects/sias.jpg'
import dq from '../assets/projects/dq.jpg'
import back2life from '../assets/projects/back2life.jpg'
import glammed from '../assets/projects/glammed.jpg'
import jn from '../assets/projects/jn.jpg'
import scale from '../assets/projects/scale.jpg'
import mocha from '../assets/projects/mocha.jpg'
import maha from '../assets/projects/maha.jpg'
import peakhill from '../assets/projects/peakhill.jpg'

export const GITHUB = 'https://github.com/Harsh-0214'
const repo = (name: string) => `${GITHUB}/${name}`

export interface Project {
  title: string
  tag?: string
  image: string
  description: string
  points: string[]
  stack: string[]
  github: string
  demo?: string
  demoLabel?: string
}

export const mainProjects: Project[] = [
  {
    title: 'StemSplit',
    image: stemsplit,
    description: 'Web app that splits a song into vocals, drums, bass, guitar, piano and other, then lets you remix the stems live in the browser. Built with Claude Code.',
    points: [
      'Search Deezer and split a 30-second preview, or upload a full-length song',
      'Two-pass separation: BS-RoFormer lifts out the vocals, then HT-Demucs splits the instrumental',
      'Web Audio mixer with volume, pan, mute, solo and WAV export of your own mix',
    ],
    stack: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'Web Audio API', 'Docker', 'PyTest'],
    github: repo('StemSplit'),
  },
  {
    title: 'UEI Cloud Platform',
    tag: 'Capstone',
    image: ueiCloud,
    description: 'Multi-tenant telemetry platform that monitors battery systems and solar PV in real time, fed by Raspberry Pi edge nodes.',
    points: [
      'FastAPI service with JWT auth, PostgreSQL storage and live streaming to a Next.js dashboard',
      'Python algorithms that forecast battery health at 30, 60 and 90 days and cap power output as risk rises',
      'Runs on a Google Cloud VM with Docker Compose, with Grafana for monitoring',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'Docker', 'Grafana', 'GCP'],
    github: repo('uei-cloud'),
    demo: 'https://uei-cloud.vercel.app',
  },
  {
    title: 'Affordly',
    image: affordly,
    description: 'Personal finance tracker for Canada that turns your bank statements into a month-by-month picture and answers questions like "Can I afford this?"',
    points: [
      'Reads PDF statements and investment screenshots inside the browser, so the files never reach the server',
      'Tested Python does the maths; the optional Ask Affordly AI picks which calculation to run, and its figures are checked before you see them',
      'GitHub Actions runs type checks, PostgreSQL integration tests and Playwright browser tests',
    ],
    stack: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker', 'Anthropic API'],
    github: repo('Affordly'),
    demo: 'https://affordly-eight.vercel.app',
  },
  {
    title: 'RepWise',
    image: repwise,
    description: 'Installable gym and health tracker that logs workouts offline, charts progress and gives a weekly coaching report.',
    points: [
      'Next.js frontend and FastAPI REST API on PostgreSQL, with versioned SQL migrations',
      'API runs on Google Cloud Run, with GitHub Actions checking every pull request',
      'Anthropic API writes the weekly report, while tested Python handles the progression logic',
    ],
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'GCP', 'Anthropic API'],
    github: repo('RepWise'),
    demo: 'https://repwise-rust.vercel.app',
  },
  {
    title: 'MoneyPrinter2',
    tag: 'Demo account',
    image: moneyprinter2,
    description: 'Automated trading bot that runs on a MetaTrader 5 demo account across EURUSD, GBPUSD, USDJPY, gold and the S&P 500.',
    points: [
      'Rule-based strategies, checked with a backtester that includes trading costs',
      'Every order carries a stop loss, with limits on total risk and daily losses',
      'Telegram alerts and remote control, backed by a PyTest suite',
    ],
    stack: ['Python', 'MetaTrader 5', 'pandas', 'Telegram', 'PyTest'],
    github: repo('MoneyPrinter2'),
  },
  {
    title: 'MoneyPrinter',
    tag: 'Paper trading',
    image: moneyprinter,
    description: 'Earlier stock-trading bot that places simulated trades through Alpaca. Paper trading only, with no real money.',
    points: [
      'Scores stocks on 30+ technical indicators, then asks Claude for a second opinion',
      'Scheduled sessions run on GitHub Actions, with no server to maintain',
      'Trades and decisions are stored in SQLite/Turso and shown on a Vercel dashboard',
    ],
    stack: ['Python', 'Alpaca API', 'Anthropic API', 'SQLite', 'GitHub Actions', 'Vercel'],
    github: repo('MoneyPrinter'),
    demo: 'https://money-printer-smoky.vercel.app',
    demoLabel: 'Dashboard',
  },
]

export const websites = [
  { title: 'Elish Modi Photography', type: 'Photographer', image: elish, url: 'https://www.elishmodi.com/' },
  { title: "Sia's Makeup", type: 'Makeup artist', image: sias, url: 'https://www.siasmakeup.ca/' },
  { title: 'DQ Blendz', type: 'Barber', image: dq, url: 'https://dq-blendz.vercel.app/' },
  { title: 'Back2Life', type: 'Barbershop and tattoo studio', image: back2life, url: 'https://back2life-beta.vercel.app/' },
  { title: 'Glammed by DT', type: 'Nail technician', image: glammed, url: 'https://glammed-by-dt.vercel.app/' },
  { title: 'JN Entertainment', type: 'DJ, MC and AV', image: jn, url: 'https://jnentertainment.vercel.app/' },
  { title: 'ScalXe Leads', type: 'Marketing agency', image: scale, url: 'https://scalxeleads.com/' },
  { title: 'Mocha Moments Events', type: 'Wedding planner', image: mocha, url: 'https://mocha-moments-events.vercel.app/' },
  { title: 'Maha Events Co', type: 'Event decor prototype', image: maha, url: 'https://mahaeventsco.vercel.app/' },
  { title: 'Peakhill Capital', type: 'Real estate finance redesign', image: peakhill, url: 'https://peakhill-capital.vercel.app/' },
]

export const repoGroups = [
  {
    name: 'Apps and tools',
    repos: [
      { name: 'Stock-Analyzer', about: 'StockIQ: stock signals, watchlist and charts with FastAPI and React' },
      { name: 'CodeLocked', about: 'Lesson-logging site for things I learn, with Next.js and Supabase' },
      { name: 'LockIn', about: 'Clutch: habits, notes, calendar and body tracking in one app' },
      { name: 'Fable5-Test', about: 'Interactive guide with a Three.js particle galaxy' },
      { name: 'LeetCodeSolutions', about: 'LeetCode solutions in Python, grouped by pattern' },
      { name: 'uei-cloud2', about: 'Early version of the UEI Cloud capstone backend' },
    ],
  },
  {
    name: 'Websites',
    repos: [
      { name: 'Strive', about: 'Site for Strive Web Design, the agency I co-founded' },
      { name: 'EliPhotography', about: 'Elish Modi Photography' },
      { name: 'SiasMakeup', about: "First version of Sia's Makeup" },
      { name: 'DQBlendz', about: 'DQ Blendz barber site' },
      { name: 'GlammedByDT', about: 'Nail technician site' },
      { name: 'JNentertainment', about: 'DJ and event entertainment site' },
      { name: 'Scale', about: 'ScalXe Leads marketing agency site' },
      { name: 'MochaMomentsEvents', about: 'Wedding planner site' },
      { name: 'MahaEventsCo', about: 'Event decor prototype' },
      { name: 'PeakhillCapital', about: 'Real estate finance redesign' },
      { name: 'Personal-Website', about: 'This site, with React, Vite and TypeScript' },
      { name: 'Personal-Website-Portfolio', about: 'My first portfolio, in React' },
    ],
  },
  {
    name: 'Cloud and testing coursework',
    repos: [
      { name: 'CC-Milestone-1', about: 'Data ingestion with Google Cloud Pub/Sub' },
      { name: 'CC-Milestone-2', about: 'Data storage and connectors on Kubernetes (GKE)' },
      { name: 'CC-Milestone-3', about: 'Batch and stream processing with Dataflow' },
      { name: 'CC-Milestone-4', about: 'Containerized Python microservices over Pub/Sub' },
      { name: 'Intro-to-Machine-Learning-on-AWS', about: 'Rekognition, Textract, Comprehend and Transcribe exercises' },
      { name: 'TicketBookingApp', about: 'Spring Boot ticket booking app (group project)' },
      { name: 'Software-Quality-Lab1', about: 'Binary calculator with Maven and JUnit' },
      { name: 'Software-Quality-Lab-2', about: 'Binary calculator as a Spring Boot web app' },
      { name: 'Software-Quality-Lab-3', about: 'Deploying the calculator with Docker and GKE' },
      { name: 'SOFE3980U-Lab4', about: 'CI/CD pipeline with Jenkins' },
    ],
  },
  {
    name: 'Systems and earlier work',
    repos: [
      { name: 'OS_Lab2-MyShell', about: 'A simple Unix-style shell in C' },
      { name: 'SOFE-3950U-lab3', about: 'Multithreaded Sudoku validator in C' },
      { name: 'Bankers-Algorithm---Lab-5', about: "Banker's algorithm for deadlock avoidance in C" },
      { name: 'Data-Management-Final-Project', about: 'Airport database web app (group project)' },
      { name: 'Pokedex', about: 'Pokedex for the original 151 Pokemon, built on an API' },
      { name: 'Weather-App', about: 'City weather lookup using the OpenWeatherMap API' },
      { name: 'Lakers-Merchandise-Website', about: 'Lakers merchandise page in HTML and CSS' },
      { name: 'React', about: 'Tic-tac-toe, from learning React' },
      { name: 'Python-Projects', about: 'Small Python programs and contest problems' },
    ],
  },
].map((group) => ({
  ...group,
  repos: group.repos.map((r) => ({ ...r, url: repo(r.name) })),
}))
