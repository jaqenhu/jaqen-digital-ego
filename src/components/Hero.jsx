import { profile } from '../data.js'
import HeroBackground from './HeroBackground.jsx'

export default function Hero() {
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
          <p className="hero__role-line"><span className="text-gradient">{profile.role}</span></p>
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
