import { useRef, useState } from 'react'
import { projects, skillGroups } from '../data.js'
import DeliveryProgress from './DeliveryProgress.jsx'

function CapabilityPanel({ group, index, active }) {
  const [collapsedSkills, setCollapsedSkills] = useState({})
  const projectLinks = projects.filter((project) => group.projectIds.includes(project.id))

  return (
    <div
      className="skills__panel"
      role="tabpanel"
      id={`skills-panel-${index}`}
      aria-labelledby={`skills-tab-${index}`}
      hidden={!active}
      inert={!active}
    >
      <ul className="skills__list">
        {group.skills.map((skill, skillIndex) => {
          const descriptionId = `skills-description-${index}-${skillIndex}`
          const expanded = collapsedSkills[skill.name] !== true
          return (
            <li className="skills__item" key={skill.name}>
              <button
                className="skills__toggle"
                type="button"
                aria-expanded={expanded}
                aria-controls={descriptionId}
                onClick={() => setCollapsedSkills((current) => ({
                  ...current,
                  [skill.name]: current[skill.name] !== true,
                }))}
              >
                {skill.name}
              </button>
              <p className="skills__description" id={descriptionId} hidden={!expanded}>
                {skill.description}
              </p>
            </li>
          )
        })}
      </ul>

      <nav className="skills__cases" aria-label={`Related work for ${group.name}`}>
        {projectLinks.map((project) => (
          <a className="skills__work-link" key={project.id} href={`#project-${project.id}`}>
            {project.category}
            <svg
              viewBox="0 0 24 24" width="14" height="14" fill="none"
              stroke="currentColor" strokeWidth="1.5" aria-hidden="true"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>
        ))}
      </nav>
    </div>
  )
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0)
  const tabsRef = useRef(null)

  function handleTabKeyDown(event, index) {
    const lastTab = skillGroups.length - 1
    const nextTabs = {
      ArrowLeft: index === 0 ? lastTab : index - 1,
      ArrowRight: index === lastTab ? 0 : index + 1,
      Home: 0,
      End: lastTab,
    }
    if (!Object.hasOwn(nextTabs, event.key)) return

    event.preventDefault()
    const nextTab = nextTabs[event.key]
    setActiveTab(nextTab)
    tabsRef.current.children[nextTab].focus()
  }

  return (
    <section id="skills" className="skills" aria-label="Skills">
      <div className="skills__shell">
        <div className="skills__intro">
          <h2 className="skills__headline">
            <span className="text-gradient">Enterprise AI</span>{' '}
            <span className="text-gradient">From prototype</span>{' '}
            <span className="text-gradient">To deployment.</span>
          </h2>
          <div className="skills__card warm-card">
            <p className="skills__summary">
              I build AI agents, knowledge bases, and workflows for private deployment.
            </p>

            <div className="skills__process">
              <h3 id="skills-delivery-title">How I deliver</h3>
              <DeliveryProgress labelledBy="skills-delivery-title" />
            </div>
          </div>
        </div>

        <div className="skills__frame warm-card">
          <div className="skills__tabs" role="tablist" aria-label="Capability categories" ref={tabsRef}>
            {skillGroups.map(({ name }, index) => (
              <button
                className="skills__tab"
                key={name}
                id={`skills-tab-${index}`}
                type="button"
                role="tab"
                aria-controls={`skills-panel-${index}`}
                aria-selected={activeTab === index}
                tabIndex={activeTab === index ? 0 : -1}
                onClick={() => setActiveTab(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="skills__panels">
            {skillGroups.map((group, index) => (
              <CapabilityPanel key={group.name} group={group} index={index} active={activeTab === index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
