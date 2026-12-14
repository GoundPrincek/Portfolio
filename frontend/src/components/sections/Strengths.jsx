import { Rocket, Server, Timer } from 'lucide-react'
import Reveal from '../shared/Reveal.jsx'
import SectionHeading from '../shared/SectionHeading.jsx'

const strengths = [
  { icon: Rocket, title: 'Ships end to end', text: 'From schema and REST API to a deployed React UI. TrackIt is live on Vercel with auth, budgeting, uploads and goals.' },
  { icon: Server, title: 'Backend depth', text: 'Express services with JWT auth, validation, MongoDB and PostgreSQL, structured into routes, middleware and utilities.' },
  { icon: Timer, title: 'Works under pressure', text: 'Built VayuDrishti for Smart India Hackathon 2026, presented at VNPS 2026 and competed in the StackFix debugging contest.' },
]

function Strengths() {
  return (
    <section className="section-block section-strengths" aria-labelledby="strengths-title">
      <div className="page-shell">
        <Reveal><SectionHeading eyebrow="Why hire me" title="What I bring to a team" id="strengths-title" /></Reveal>
        <div className="strength-grid">
          {strengths.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.05}>
              <article className="strength-card"><span className="strength-icon"><Icon size={20} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Strengths
