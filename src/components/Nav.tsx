import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { ExternalLink, Sun, Moon } from 'lucide-react'
import Search from './Search'

const navLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/docs', label: 'Docs' },
  { to: '/docs/commands', label: 'Commandes' },
  { to: '/changelog', label: 'Changelog' },
  { to: '/roadmap', label: 'Roadmap' },
]

export default function Nav() {
  const { theme, toggle } = useTheme()
  const loc = useLocation()

  return (
    <nav className="top-nav">
      <div className="nav-inner">
        <Link to="/" className="nav-logo">
            <img src="/logo-minimal.svg" alt="" width="20" height="20" />
            <span>Scaffolder</span>
          </Link>

          <ul className="nav-links">
            {navLinks.map(l => (
              <li key={l.to}>
                <Link to={l.to} className={loc.pathname === l.to || loc.pathname.startsWith(l.to + '/') ? 'active' : ''}>{l.label}</Link>
              </li>
            ))}
          </ul>

          <Search />
          <span className="version-badge">v2.6.0</span>

          <div className="nav-actions">
            <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI" target="_blank" rel="noopener noreferrer" className="nav-icon" title="GitHub">
              <ExternalLink size={16} />
            </a>
            <button className="theme-toggle" onClick={toggle} title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}>
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
      </nav>
  )
}
