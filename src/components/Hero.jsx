import { useEffect, useState } from 'react'
import { profile } from '../data.js'
import HeroBackground from './HeroBackground.jsx'

const roles = [profile.role, 'Agent Developer', 'RAG & Enterprise Solution Builder']
const TYPEWRITER_SPEED = 1.4
const TYPE_DELAY_MS = 72 / TYPEWRITER_SPEED
const DELETE_DELAY_MS = 42 / TYPEWRITER_SPEED

export default function Hero() {
  const [typedRole, setTypedRole] = useState('')

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let timer

    function startTyping() {
      window.clearTimeout(timer)
      if (!motion.matches) return

      let roleIndex = 0
      let characterCount = 0
      let deleting = false
      setTypedRole('')

      function typeNextCharacter() {
        const role = roles[roleIndex]
        characterCount += deleting ? -1 : 1
        setTypedRole(role.slice(0, characterCount))

        let delay = deleting ? DELETE_DELAY_MS : TYPE_DELAY_MS
        if (characterCount === role.length) {
          deleting = true
          delay = 2000
        } else if (characterCount === 0) {
          deleting = false
          roleIndex = (roleIndex + 1) % roles.length
          delay = 220
        }
        timer = window.setTimeout(typeNextCharacter, delay)
      }

      timer = window.setTimeout(typeNextCharacter, TYPE_DELAY_MS)
    }

    startTyping()
    motion.addEventListener('change', startTyping)
    return () => {
      window.clearTimeout(timer)
      motion.removeEventListener('change', startTyping)
    }
  }, [])

  return (
    <section id="home" className="hero">
      <div className="hero__media" aria-hidden="true">
        <HeroBackground />
        <div className="hero__grid" />
        <div className="hero__glow" />
        <div className="hero__overlay" />
        <div className="hero__vignette" />
      </div>

      <div className="hero__content container">
        <div className="hero__text">
          <h1 className="hero__title"><span className="text-gradient">{profile.name}</span></h1>
          <p className="hero__role-line">
            <span className="hero__role-static">{profile.role}</span>
            <span className="hero__role-measure" aria-hidden="true">{roles[2]}</span>
            <span className="hero__role-typing" aria-hidden="true">{typedRole}</span>
          </p>
          <p className="hero__subtitle">
            I build AI agents, retrieval systems, and workflow automation for
            enterprise teams, from integration and evaluation to deployment.
          </p>
          <div className="hero__actions">
            <a href="#projects" className="btn btn--solid">View Work</a>
            <a href="#contact" className="btn btn--outline"><span className="text-gradient">Get in Touch</span></a>
          </div>
        </div>

        <div className="hero__portrait">
          <div className="hero__portrait-aura" aria-hidden="true" />
          <img src="/portrait.png" alt="" className="hero__portrait-img" />
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <span>SCROLL</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}
