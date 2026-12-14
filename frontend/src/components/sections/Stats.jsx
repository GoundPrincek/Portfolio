import Reveal from '../shared/Reveal.jsx'
import { projects } from '../../data/projects.js'

const stats = [
  { value: String(projects.length), label: 'Projects built' },
  { value: String(projects.filter((project) => project.live).length), label: 'Live deployment' },
  { value: '2', label: 'Events: SIH 2026 + VNPS 2026' },
  { value: '1', label: 'Internship completed' },
]

function Stats() {
  return (
    <section className="stats-strip" id="focus" aria-label="Highlights">
      <Reveal className="page-shell">
        <ul className="stats-list">
          {stats.map((stat) => <li key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></li>)}
        </ul>
      </Reveal>
    </section>
  )
}

export default Stats
