import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../data.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 860px)')
    const closeMenu = () => setMenuOpen(false)
    narrow.addEventListener('change', closeMenu)
    return () => narrow.removeEventListener('change', closeMenu)
  }, [])

  function handleKeyDown(event) {
    if (!menuOpen || event.key !== 'Escape') return
    event.preventDefault()
    setMenuOpen(false)
    menuButton.current?.focus()
  }

  function followLink(event) {
    if (!menuOpen || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    const section = document.getElementById(event.currentTarget.hash.slice(1))
    if (section) {
      section.tabIndex = -1
      section.focus({ preventScroll: true })
    }
    setMenuOpen(false)
  }

  return (
    <header
      className={`navbar${scrolled ? ' navbar--scrolled' : ''}${menuOpen ? ' navbar--open' : ''}`}
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
      }}
    >
      <div className="navbar__inner container">
        <a href="#home" className="navbar__logo" aria-label="Jaqen Hu, home" onClick={followLink}>
          <span className="text-gradient">
            JAQEN<span className="navbar__logo-dot">.</span>HU
          </span>
        </a>
        <button
          ref={menuButton}
          className="navbar__toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menu
          <span className="navbar__toggle-icon" aria-hidden="true" />
        </button>
        <nav className="navbar__links" id="site-navigation" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link" onClick={followLink}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
