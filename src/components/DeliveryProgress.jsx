import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion.js'

const stages = ['Scope', 'Build', 'Evaluate', 'Deploy']
const demoStage = 'Deploy'
const timing = {
  travel: [0.18, 0.47, 0.50, 0.50],
  check: 0.15,
  pulse: 0.09,
  tail: 0.22,
  settle: 0.35,
  hold: 1,
}

function stageCenter(index) {
  return (index + 0.5) / stages.length
}

export default function DeliveryProgress({ currentStage, labelledBy }) {
  const progressRef = useRef(null)
  const currentIndex = stages.indexOf(currentStage ?? demoStage)
  const endIndex = currentIndex < 0 ? stages.indexOf(demoStage) : currentIndex
  const restingProgress = endIndex === stages.length - 1 ? 1 : stageCenter(endIndex)

  useGSAP(() => {
    const motionQuery = '(prefers-reduced-motion: no-preference)'
    if (currentStage != null || !window.IntersectionObserver) return

    const progress = progressRef.current
    const track = progress.querySelector('.skills__delivery-track')
    const glint = progress.querySelector('.skills__delivery-glint')
    const steps = [...progress.querySelectorAll('li')]
    const marks = [...progress.querySelectorAll('.skills__delivery-mark')]
    const checks = marks.map((mark) => mark.querySelector('svg'))
    const media = gsap.matchMedia()

    media.add(motionQuery, () => {
      const unlit = { 'data-reached': 'false', 'data-highlighted': 'false' }
      gsap.set(track, { '--delivery-progress': 0 })
      gsap.set(steps, { attr: unlit })
      gsap.set(checks, { opacity: 0 })

      const timeline = gsap.timeline({ paused: true, repeat: -1, repeatDelay: timing.hold })
      timeline
        .set(track, { '--delivery-progress': 0 }, 0)
        .set(steps, { attr: unlit }, 0)
        .set(checks, { opacity: 0 }, 0)
        .fromTo(glint, { opacity: 0 }, { opacity: 0.95, duration: timing.travel[0] }, 0)

      let elapsed = 0
      steps.slice(0, endIndex + 1).forEach((step, index) => {
        const duration = timing.travel[index]
        const arrival = elapsed + duration

        // The active fill and the travelling glint both use this track coordinate.
        timeline.to(track, { '--delivery-progress': stageCenter(index), duration, ease: 'none' }, elapsed)
        if (index > 0) {
          timeline.set(steps[index - 1], { attr: { 'data-highlighted': 'false' } }, arrival)
        }
        timeline
          .set(step, { attr: { 'data-reached': 'true', 'data-highlighted': 'true' } }, arrival)
          .to(checks[index], { opacity: 1, duration: timing.check, ease: 'power1.out' }, arrival)
          .to(marks[index], { scale: 1.08, duration: timing.pulse, ease: 'power1.out' }, arrival)
          .to(marks[index], { scale: 1, duration: timing.settle - timing.pulse, ease: 'power2.out' }, arrival + timing.pulse)

        elapsed = arrival
      })

      if (restingProgress === 1) {
        timeline.to(track, { '--delivery-progress': 1, duration: timing.tail, ease: 'sine.out' }, elapsed)
        elapsed += timing.tail
      }
      timeline.to(glint, { opacity: 0, duration: timing.settle, ease: 'power2.out' }, elapsed)

      let inView = false
      const syncPlayback = () => timeline.paused(!inView || document.hidden)
      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting
        syncPlayback()
      })
      observer.observe(progress)
      document.addEventListener('visibilitychange', syncPlayback)
      return () => {
        observer.disconnect()
        document.removeEventListener('visibilitychange', syncPlayback)

        // Release the animated state when switching to the static version.
        track.style.removeProperty('--delivery-progress')
        glint.style.removeProperty('opacity')
        const current = steps.findIndex((step) => step.getAttribute('aria-current') === 'step')
        steps.forEach((step, index) => {
          step.dataset.reached = String(index <= current)
          step.dataset.highlighted = String(index === current)
          checks[index].style.removeProperty('opacity')
          marks[index].style.removeProperty('transform')
        })
      }
    })

    return () => media.revert()
  }, { scope: progressRef, dependencies: [currentStage, endIndex, restingProgress], revertOnUpdate: true })

  return (
    <div
      className="skills__delivery"
      style={{ '--delivery-stage-count': stages.length, '--delivery-progress': restingProgress }}
      ref={progressRef}
    >
      <div className="skills__delivery-track" aria-hidden="true">
        <div className="skills__delivery-fill" />
        <div className="skills__delivery-glint" />
      </div>
      <ol className="skills__delivery-stages" aria-labelledby={labelledBy} role="list">
        {stages.map((stage, index) => (
          <li
            key={stage}
            aria-current={index === endIndex ? 'step' : undefined}
            data-reached={index <= endIndex}
            data-highlighted={index === endIndex}
          >
            <span className="skills__delivery-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="m6 12 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>{stage}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
