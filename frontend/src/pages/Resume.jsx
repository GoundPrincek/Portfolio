import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Printer } from 'lucide-react'
import { projects } from '../data/projects.js'
import { skillRows } from '../data/skills.js'
import { journey } from '../data/journey.js'
import { achievements } from '../data/achievements.js'
import { aboutContent } from '../data/about.js'
import { contactDetails } from '../data/contact.js'
import { links } from '../data/links.js'

function Resume() {
  useEffect(() => {
    document.title = 'Resume | Prince Gound'
    return () => { document.title = 'Prince Gound | Full-Stack Developer & IT Engineering Student' }
  }, [])
  const contact = [contactDetails.email, contactDetails.phone, links.linkedin.replace('https://www.', ''), links.github.replace('https://', '')].filter(Boolean)

  return (
    <main className="resume-page" id="main-content">
      <div className="resume-toolbar no-print">
        <Link className="button button-secondary" to="/"><ArrowLeft size={15} aria-hidden="true" /> Back to portfolio</Link>
        <button className="button button-primary" type="button" onClick={() => window.print()}><Printer size={15} aria-hidden="true" /> Print / Save as PDF</button>
      </div>
      <article className="resume-sheet">
        <header>
          <h1>Prince Gound</h1>
          <p className="resume-role">Full-Stack Developer · IT Engineering Student</p>
          <p className="resume-contact">{contact.join('  |  ')}</p>
        </header>
        <section><h2>Summary</h2><p>{aboutContent.paragraphs.join(' ')}</p></section>
        <section><h2>Education</h2><p><strong>{aboutContent.education}</strong></p></section>
        <section>
          <h2>Technical skills</h2>
          <ul className="resume-skills">{skillRows.map((row) => <li key={row.id}><strong>{row.label}:</strong> {row.items.join(', ')}</li>)}</ul>
        </section>
        <section>
          <h2>Projects</h2>
          {projects.map((project) => (
            <div className="resume-item" key={project.id}>
              <h3>{project.name} <span>· {project.kind}</span></h3>
              <p className="resume-meta">{project.technologies.join(', ')}{project.live ? ` · Live: ${project.live.replace('https://', '')}` : ''} · {project.repository.replace('https://', '')}</p>
              <ul>{(project.highlights ?? [project.summary]).map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </section>
        <section>
          <h2>Experience &amp; achievements</h2>
          {journey.map((item) => (
            <div className="resume-item" key={item.id}>
              <h3>{item.title} <span>· {item.period}{item.year ? `, ${item.year}` : ''}</span></h3>
              <ul><li>{item.description}</li></ul>
            </div>
          ))}
          <ul className="resume-skills">{achievements.filter((item) => !journey.some((entry) => entry.title === item.title) && item.id !== 'education').map((item) => <li key={item.id}><strong>{item.title}:</strong> {item.summary}</li>)}</ul>
        </section>
      </article>
    </main>
  )
}

export default Resume
