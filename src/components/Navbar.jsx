import { useState, useEffect } from 'react'

export default function Navbar({ currentPage, setPage }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function nav(page) { setPage(page); setMenuOpen(false); window.scrollTo(0, 0) }

  const links = [
    { key: 'home', label: 'Home' },
    { key: 'services', label: 'Services' },
    { key: 'hello', label: 'HELLO my Dream is' },
    { key: 'wish', label: '*Reverse Wish' },
    { key: 'contact', label: 'Contact/Testimonial' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map(l => (
          <li key={l.key}>
            <a href="#" className={currentPage === l.key ? 'active' : ''}
              onClick={e => { e.preventDefault(); nav(l.key) }}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="nav-right">
        <button className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
