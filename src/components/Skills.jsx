import { projects, skillGroups } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'

const coreTools = ['FastAPI', 'FastGPT', 'LangChain', 'RAGFlow', 'n8n', 'Docker']
const deliverySteps = [
  { name: 'Scope', output: 'Requirements and success criteria' },
  { name: 'Build', output: 'Working prototype and integrations' },
  { name: 'Evaluate', output: 'Test results and failure analysis' },
  { name: 'Deploy', output: 'Private deployment and user handoff' },
]

export default function Skills() {
  const headRef = useReveal()

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section__head reveal" ref={headRef}>
          <span className="section__index">03</span>
          <h2 className="section__title"><span className="text-gradient">Skills</span></h2>
          <span className="section__en">TECH&nbsp;STACK</span>
        </div>

        <div className="skills__shell">
          <div className="skills__groups">
            {skillGroups.map(({ name, projectIds, skills }) => (
              <div className="skills__group" key={name}>
                <h3 className="skills__group-title">{name}</h3>
                <ul className="skills__list">
                  {skills.map((skill) => (
                    <li key={skill.name}>
                      <h4 className="skill-row__name"><span className="text-gradient">{skill.name}</span></h4>
                      <p className="skill-row__description">{skill.description}</p>
                    </li>
                  ))}
                </ul>
                <ul className="skills__cases" aria-label={`Case studies for ${name}`}>
                  {projects.filter((project) => projectIds.includes(project.id)).map((project) => (
                    <li key={project.id}>
                      <a className="skills__work-link" href={`#project-${project.id}`}>
                        {project.category}
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                          <path d="M7 17 17 7M7 7h10v10" />
                        </svg>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="skills__intro">
            <p className="skills__summary">
              I build enterprise AI applications from prototype to private deployment,
              with project experience in digital twins and VR training.
            </p>

            <div className="skills__details">
              <div className="skills__detail-block">
                <h3 className="skills__detail-title" id="skills-tools-title">Core tools</h3>
                <ul className="skills__tools" aria-labelledby="skills-tools-title">
                  {coreTools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              </div>

              <div className="skills__detail-block">
                <h3 className="skills__detail-title" id="skills-delivery-title">How I deliver</h3>
                <ol className="skills__delivery" aria-labelledby="skills-delivery-title">
                  {deliverySteps.map(({ name, output }) => (
                    <li key={name}>
                      <strong>{name}</strong>
                      <span>{output}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
