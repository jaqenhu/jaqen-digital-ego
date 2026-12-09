import { useCallback, useRef, useState } from 'react'
import { projects } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import { gsap, useGSAP } from '../lib/motion.js'
import ProjectModal from './ProjectModal.jsx'

function ProjectCard({ project, onOpen }) {
  const ref = useRef(null)
  const mediaRef = useRef(null)

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(min-width: 861px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const image = mediaRef.current.querySelector('.project-card__image-motion')
      gsap.fromTo(image, { y: -6, scale: 1.04 }, {
        y: 6, scale: 1.04, ease: 'none',
        scrollTrigger: {
          trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true,
        },
      })
    })
    return () => media.revert()
  }, { scope: ref })

  const open = (event) => {
    onOpen(project, mediaRef.current, event.currentTarget)
  }

  return (
    <article className="project-card" id={`project-${project.id}`} tabIndex={-1} ref={ref}>
      <button
        className="project-card__media"
        type="button"
        ref={mediaRef}
        onClick={open}
        aria-haspopup="dialog"
        aria-label={`View case study: ${project.title}`}
      >
        <span className="project-card__image-motion">
          <img src={project.image} alt="" loading="lazy" />
        </span>
      </button>

      <div className="project-card__body">
        <h3 className="project-card__title"><span className="text-gradient">{project.title}</span></h3>
        <p className="project-card__category">{project.category}</p>
        <p className="project-card__summary">{project.description}</p>
        <p className="project-card__outcome">
          <strong>{project.outcome.value}</strong> {project.outcome.label}
        </p>

        <span className="project-card__tech-label">Tech Stack</span>
        <ul className="project-card__tags" aria-label={`${project.title} technology stack`}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <button
          className="btn btn--outline project-card__action"
          type="button"
          onClick={open}
          aria-haspopup="dialog"
          aria-label={`View case study: ${project.title}`}
        >
          View Case Study
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>
    </article>
  )
}

export default function Projects() {
  const ref = useReveal()
  const [activeProject, setActiveProject] = useState(null)
  const openProject = useCallback((project, source, opener) => {
    setActiveProject({ project, source, opener })
  }, [])
  const closeProject = useCallback(() => setActiveProject(null), [])

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section__head reveal" ref={ref}>
          <span className="section__index">02</span>
          <h2 className="section__title"><span className="text-gradient">Selected Work</span></h2>
        </div>

        <div className="projects__list">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={openProject} />
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectModal {...activeProject} onClose={closeProject} />
      )}
    </section>
  )
}
