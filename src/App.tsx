import { MotionConfig } from 'framer-motion'
import CursorField from './components/CursorField'
import Intro from './components/Intro'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Now from './components/Now'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Intro>
        <CursorField />
        <Nav />
        <main>
          <Hero />
          <Now />
          <Projects />
          <Experience />
          <Skills />
          <About />
          <Contact />
        </main>
        <Footer />
      </Intro>
    </MotionConfig>
  )
}
