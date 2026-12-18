import { useState, useEffect } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'
import Sidebar from './Sidebar'
import ScrollToTop from './ScrollToTop'

function ScrollProgress() {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setWidth(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <div className="scroll-progress" style={{ width: `${width}%` }} />
}

function useCodeCopy() {
  useEffect(() => {
    const attach = () => {
      document.querySelectorAll('pre').forEach(pre => {
        if (pre.querySelector('.code-copy')) return
        const btn = document.createElement('button')
        btn.className = 'code-copy'
        btn.textContent = 'Copier'
        btn.addEventListener('click', () => {
          const code = pre.querySelector('code')?.textContent || pre.textContent || ''
          navigator.clipboard.writeText(code).then(() => {
            btn.textContent = 'Copié'
            setTimeout(() => { btn.textContent = 'Copier' }, 1500)
          })
        })
        pre.classList.add('code-block')
        pre.appendChild(btn)
      })
    }
    attach()
    const obs = new MutationObserver(attach)
    obs.observe(document.body, { childList: true, subtree: true })
    return () => obs.disconnect()
  }, [])
}

export default function Layout() {
  useCodeCopy()
  return (
    <div className="layout">
      <ScrollProgress />
      <Nav />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export function DocsLayout() {
  useCodeCopy()

  const loc = useLocation()
  const segments = loc.pathname.split('/').filter(Boolean)
  const breadcrumbs: { label: string; to: string }[] = []
  let acc = ''
  for (const seg of segments) {
    acc += '/' + seg
    const label = seg === 'docs' ? 'Documentation' : seg.charAt(0).toUpperCase() + seg.slice(1)
    breadcrumbs.push({ label, to: acc })
  }

  return (
    <div className="layout">
      <ScrollProgress />
      <Nav />
      <div className="docs-layout">
        <Sidebar />

        <main className="docs-content">
          <nav className="breadcrumbs">
            <Link to="/">Accueil</Link>
            {breadcrumbs.map((b, i) => (
              <span key={b.to} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span className="sep">/</span>
                {i === breadcrumbs.length - 1
                  ? <span>{b.label}</span>
                  : <Link to={b.to}>{b.label}</Link>}
              </span>
            ))}
          </nav>
          <Outlet />
        </main>
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
