import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Code2, Terminal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { links } from '../../data/links.js'
import { contactDetails } from '../../data/contact.js'

function Hero() {
  const reduceMotion = useReducedMotion()
  const reveal = (delay = 0) => reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay, ease: 'easeOut' },
      }

  return (
    <section className="hero page-shell" id="home" aria-labelledby="hero-title">
      <div className="hero-orbit" aria-hidden="true" />
      <div className="hero-copy">
        <motion.p className="eyebrow" {...reveal(0.02)}>
          <span className="status-dot" aria-hidden="true" />
          Open to internships &amp; entry-level roles · 2026–27
        </motion.p>
        <motion.p className="hero-greeting" {...reveal(0.06)}>Hello, I’m</motion.p>
        <motion.h1 id="hero-title" {...reveal(0.1)}>
          Prince <span className="hero-name">Gound.</span>
        </motion.h1>
        <motion.p className="hero-role" {...reveal(0.15)}>
          Full-Stack Developer <span>&amp;</span> IT Engineering Student
        </motion.p>
        <motion.p className="hero-manifesto" {...reveal(0.18)}>
          MERN stack developer building full-stack and backend systems.
        </motion.p>
        <motion.p className="hero-description" {...reveal(0.2)}>
          Third-year IT Engineering student at VCET. I build REST APIs and React apps with Node.js, Express, MongoDB and PostgreSQL, and practise Java and DSA to write dependable code. Shipped TrackIt (live), presented at VNPS 2026, and built VayuDrishti for Smart India Hackathon 2026.
        </motion.p>
        <motion.div className="hero-actions" {...reveal(0.25)}>
          <a className="button button-primary" href="#projects">
            View Projects <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="#contact">Contact me <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a className="button button-secondary" href={links.github} target="_blank" rel="noreferrer"><Code2 size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          {contactDetails.resume
            ? <a className="button button-secondary" href={contactDetails.resume} download>Resume <ArrowUpRight size={15} aria-hidden="true" /></a>
            : <Link className="button button-secondary" to="/resume">Resume <ArrowUpRight size={15} aria-hidden="true" /></Link>}
        </motion.div>
      </div>

      <motion.aside className="hero-console" {...reveal(0.18)} aria-label="Profile snapshot">
        <div className="console-topline">
          <span className="terminal-dots" aria-hidden="true"><i /><i /><i /></span>
          <span>AT A GLANCE</span>
          <span className="console-live"><span /> OPEN TO WORK</span>
        </div>
        <div className="console-body">
          <p className="console-intro"><span className="console-prompt">&gt;</span> Prince Gound · Full-Stack Developer</p>
          <dl className="console-facts">
            <div><dt>education</dt><dd>B.E. IT · VCET · 2024–2028</dd></div>
            <div><dt>stack</dt><dd>React · Node · Express</dd></div>
            <div><dt>databases</dt><dd>MongoDB · PostgreSQL</dd></div>
            <div><dt>languages</dt><dd>Java · JavaScript</dd></div>
            <div><dt>experience</dt><dd>Intern · InAmigos Foundation</dd></div>
            <div><dt>highlights</dt><dd>SIH 2026 · VNPS 2026</dd></div>
          </dl>
          <p className="console-path"><span className="console-prompt">&gt;</span> 4 projects · 1 live deployment</p>
        </div>
        <div className="console-footer">
          <Terminal size={14} aria-hidden="true" />
          <span>Available for internships &amp; placements</span>
          
        </div>
      </motion.aside>

      <div className="hero-bottom-note">
        <span>Full-stack · Backend · Java + DSA</span>
        <a href="#projects">See my work <ArrowDown size={14} aria-hidden="true" /></a>
      </div>
    </section>
  )
}

export default Hero
