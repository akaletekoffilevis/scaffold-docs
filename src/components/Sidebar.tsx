import { Link, useLocation } from 'react-router-dom'

const sections = [
  { label: 'Prise en main', links: [
    { to: '/docs', label: 'Introduction' },
    { to: '/docs/installation', label: 'Installation' },
    { to: '/docs/getting-started', label: 'Démarrage rapide' },
  ]},
  { label: 'Commandes', links: [
    { to: '/docs/commands', label: 'Référence complète (107)' },
  ]},
  { label: 'Guides', links: [
    { to: '/docs/templates', label: 'Templates' },
    { to: '/docs/docker', label: 'Docker' },
    { to: '/docs/deployment', label: 'Déploiement' },
    { to: '/docs/workspace', label: 'Workspace' },
    { to: '/docs/registry', label: 'Registry' },
    { to: '/docs/microservices', label: 'Microservices' },
  ]},
  { label: 'Publication', links: [
    { to: '/docs/publishing', label: 'Publier' },
    { to: '/docs/distribution', label: 'Distribution' },
  ]},
  { label: 'Écosystème', links: [
    { to: '/docs/ai', label: 'Intelligence Artificielle' },
    { to: '/docs/plugins', label: 'Plugins' },
  ]},
  { label: 'Aide', links: [
    { to: '/docs/faq', label: 'FAQ' },
  ]},
]

export default function Sidebar() {
  const loc = useLocation()

  return (
    <aside className="sidebar">
      {sections.map(s => (
        <div className="sidebar-group" key={s.label}>
          <h4 className="sidebar-label">{s.label}</h4>
          <ul>
            {s.links.map(l => (
              <li key={l.to}>
                <Link to={l.to} className={loc.pathname === l.to ? 'active' : ''}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </aside>
  )
}
