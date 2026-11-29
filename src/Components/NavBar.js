import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/features', label: 'Features' },
  { to: '/planner', label: 'Planner' },
  { to: '/exercises', label: 'Exercises' },
  { to: '/log', label: 'Log' },
  { to: '/progress', label: 'Progress' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="FitTrack home">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <rect x="2" y="14" width="28" height="4" rx="1" fill="currentColor" />
        <rect x="5" y="6" width="5" height="20" rx="1.5" fill="#c8322b" />
        <rect x="22" y="6" width="5" height="20" rx="1.5" fill="#c8322b" />
      </svg>
      <span className="font-display text-2xl font-black uppercase tracking-tight">FitTrack</span>
    </Link>
  )
}

const linkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
    isActive ? 'bg-rubber text-chalk' : 'text-rubber hover:bg-line/60'
  }`

const NavBar = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-chalk focus:px-3 focus:py-2">
        Skip to content
      </a>
      <nav className="sticky top-0 z-40 border-b-2 border-rubber bg-concrete/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Logo />
          <div className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </div>
          <button
            className="press min-h-11 rounded-md border-2 border-rubber px-4 text-sm font-semibold lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
        {open && (
          <div id="mobile-menu" className="drop-in border-t-2 border-rubber bg-chalk px-5 py-3 lg:hidden">
            <div className="grid gap-1">
              {LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.end} className={(s) => `${linkClass(s)} !py-3 !text-base`} onClick={() => setOpen(false)}>
                  {l.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  )
}

export default NavBar
