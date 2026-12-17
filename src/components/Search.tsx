import { useEffect, useState, useRef, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search as SearchIcon, X, ArrowRight } from 'lucide-react'
import { commands } from '../data/commands'

interface Item { title: string; path: string; kind: string }

const pages: Item[] = [
  { title: 'Accueil', path: '/', kind: 'Page' },
  { title: 'Installation', path: '/docs/installation', kind: 'Doc' },
  { title: 'Démarrage rapide', path: '/docs/getting-started', kind: 'Doc' },
  { title: 'Commandes', path: '/docs/commands', kind: 'Doc' },
  { title: 'Templates', path: '/docs/templates', kind: 'Doc' },
  { title: 'Déploiement', path: '/docs/deployment', kind: 'Doc' },
  { title: 'Docker', path: '/docs/docker', kind: 'Doc' },
  { title: 'Workspace', path: '/docs/workspace', kind: 'Doc' },
  { title: 'Registry', path: '/docs/registry', kind: 'Doc' },
  { title: 'IA', path: '/docs/ai', kind: 'Doc' },
  { title: 'Plugins', path: '/docs/plugins', kind: 'Doc' },
  { title: 'FAQ', path: '/docs/faq', kind: 'Doc' },
  { title: 'Changelog', path: '/changelog', kind: 'Page' },
  { title: 'Roadmap', path: '/roadmap', kind: 'Page' },
  { title: 'Communauté', path: '/community', kind: 'Page' },
  { title: 'Contribuer', path: '/contributing', kind: 'Page' },
  { title: 'À propos', path: '/about', kind: 'Page' },
]

const index: Item[] = [
  ...pages,
  ...commands.flatMap(c => c.commands.map(cmd => ({
    title: cmd.syntax, path: '/docs/commands', kind: 'Commande',
  }))),
]

export default function Search() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault(); setOpen(true)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 50) }, [open])

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return index.slice(0, 8)
    return index.filter(i => i.title.toLowerCase().includes(term) || i.kind.toLowerCase().includes(term)).slice(0, 20)
  }, [q])

  const go = (path: string) => { setOpen(false); setQ(''); navigate(path) }

  if (!open) return (
    <button className="search-trigger" onClick={() => setOpen(true)} aria-label="Rechercher">
      <SearchIcon size={16} />
      <span>Rechercher…</span>
      <kbd>⌘K</kbd>
    </button>
  )

  return (
    <div className="search-overlay" onClick={() => setOpen(false)}>
      <div className="search-modal" onClick={e => e.stopPropagation()}>
        <div className="search-input-row">
          <SearchIcon size={18} />
          <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher une commande, une doc…" />
          <button className="search-close" onClick={() => setOpen(false)} aria-label="Fermer"><X size={16} /></button>
        </div>
        <ul className="search-results">
          {results.map((r, i) => (
            <li key={i}>
              <button className="search-result" onClick={() => go(r.path)}>
                <span className="sr-kind">{r.kind}</span>
                <span className="sr-title">{r.title}</span>
                <ArrowRight size={14} className="sr-arrow" />
              </button>
            </li>
          ))}
          {results.length === 0 && <li className="search-empty">Aucun résultat</li>}
        </ul>
        <div className="search-footer">
          <span><kbd>↑↓</kbd> naviguer</span>
          <span><kbd>↵</kbd> ouvrir</span>
          <span><kbd>esc</kbd> fermer</span>
        </div>
      </div>
    </div>
  )
}
