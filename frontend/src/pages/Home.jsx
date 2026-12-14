import Hero from '../components/hero/Hero.jsx'
import Stats from '../components/sections/Stats.jsx'
import About from '../components/sections/About.jsx'
import Strengths from '../components/sections/Strengths.jsx'
import Projects from '../components/sections/Projects.jsx'
import Skills from '../components/sections/Skills.jsx'
import Journey from '../components/sections/Journey.jsx'
import Contact from '../components/sections/Contact.jsx'

function Home() {
  return (
    <main className="min-h-screen" id="main-content">
      <Hero />
      <Stats />
      <Strengths />
      <Projects />
      <Skills />
      <Journey />
      <About />
      <Contact />
    </main>
  )
}

export default Home
