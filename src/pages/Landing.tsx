import { Link } from 'react-router-dom'
import { ArrowRight, Download, ExternalLink, Terminal, Zap, Shield, Globe, Cpu, Layers } from 'lucide-react'

const features = [
  { icon: Terminal, title: '107 commandes', desc: 'Tout le cycle de vie : new, build, test, deploy, docker, ci, ai…' },
  { icon: Layers, title: '15 écosystèmes', desc: '.NET, Node, Rust, Go, Python, Flutter, Laravel, Rails, et plus' },
  { icon: Zap, title: 'AOT natif', desc: 'Binaire unique ~17 MB, aucun runtime requis' },
  { icon: Shield, title: 'Sécurisé', desc: 'Config chiffrée AES-GCM, vérification SHA-256, anti-injection' },
  { icon: Cpu, title: 'IA intégrée', desc: 'OpenAI, Claude, Gemini, Grok, Mistral, DeepSeek, Llama' },
  { icon: Globe, title: 'Multi-plateforme', desc: 'Linux, macOS, Windows — 8 architectures' },
]

const stats = [
  { value: '107', label: 'commandes' },
  { value: '33', label: 'templates' },
  { value: '15', label: 'écosystèmes' },
  { value: '17 MB', label: 'binaire AOT' },
]

const downloads = [
  { label: 'Linux x64', file: 'scaffold-linux-x64.tar.gz' },
  { label: 'Linux musl', file: 'scaffold-linux-musl-x64.tar.gz' },
  { label: 'Linux ARM64', file: 'scaffold-linux-arm64.tar.gz' },
  { label: 'macOS Intel', file: 'scaffold-osx-x64.tar.gz' },
  { label: 'macOS Apple Silicon', file: 'scaffold-osx-arm64.tar.gz' },
  { label: 'Windows x64', file: 'scaffold-win-x64.tar.gz' },
  { label: 'Windows x86', file: 'scaffold-win-x86.tar.gz' },
]

const GH = 'https://github.com/akaletekoffilevis/Scaffolder-CLI/releases/latest/download'

export default function Landing() {
  return (
    <div className="landing-page">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="dot" /> v2.6.0 &middot; .NET 10 &middot; AOT natif
          </div>
          <h1>
            Le CLI universel.<br />
            <span className="gradient">De la commande au projet.</span>
          </h1>
          <p className="lead">
            Scaffolder génère des projets prêts à coder dans 15 écosystèmes.
            107 commandes, interface terminal et web, mise à jour automatique.
          </p>
          <div className="hero-actions">
            <Link to="/docs/getting-started" className="btn btn-primary">
              Commencer <ArrowRight size={14} />
            </Link>
            <Link to="/docs/installation" className="btn btn-ghost">
              Installer
            </Link>
            <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <ExternalLink size={14} /> GitHub
            </a>
          </div>
          <div className="hero-stats">
            {stats.map(s => (
              <div className="hero-stat" key={s.label}>
                <div className="num">{s.value}</div>
                <div className="lbl">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Fonctionnalités</span>
            <h2>Tout ce dont vous avez besoin</h2>
            <p>Du premier projet au déploiement en production, en une seule CLI.</p>
          </div>
          <div className="grid grid-3">
            {features.map(f => {
              const Icon = f.icon
              return (
                <div className="card" key={f.title}>
                  <div className="card-icon"><Icon size={18} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Installation</span>
            <h2>Une commande, c'est tout</h2>
            <p>Binaire AOT natif, aucun runtime requis. Mise à jour automatique.</p>
          </div>
          <div style={{ background: 'var(--code-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '14px 18px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-2)', textAlign: 'center', marginBottom: 12 }}>
            curl -fsSL https://github.com/akaletekoffilevis/Scaffolder-CLI/releases/latest/download/install.sh | bash
          </div>
          <p style={{ textAlign: 'center', color: 'var(--text-3)', fontSize: '0.8rem' }}>
            Ou via <Link to="/docs/installation">téléchargement direct</Link> &mdash; 8 plateformes
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Téléchargements</span>
            <h2>Choisissez votre plateforme</h2>
          </div>
          <div className="grid grid-4">
            {downloads.map(d => (
              <a key={d.file} href={`${GH}/${d.file}`} className="card" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 12, textDecoration: 'none', color: 'inherit' }} download>
                <Download size={14} style={{ color: 'var(--text-2)' }} />
                <span style={{ fontWeight: 500, fontSize: '0.85rem' }}>{d.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Démarrage</span>
            <h2>Premier projet en 3 étapes</h2>
          </div>
          <div className="grid grid-3">
            {[
              { n: '1', t: 'Installer', c: 'curl -fsSL …/install.sh | bash' },
              { n: '2', t: 'Créer', c: 'scaffold new webapi --name=mon-api' },
              { n: '3', t: 'Lancer', c: 'cd mon-api && dotnet run' },
            ].map(s => (
              <div className="card" key={s.n}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--text)', color: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, marginBottom: 8, fontSize: '0.75rem' }}>{s.n}</div>
                <h3>{s.t}</h3>
                <code style={{ display: 'block', marginTop: 6, fontSize: '0.78rem' }}>{s.c}</code>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: 12 }}>Prêt à commencer ?</h2>
          <p style={{ color: 'var(--text-2)', marginBottom: 24, fontSize: '0.95rem' }}>Rejoignez les développeurs qui utilisent Scaffolder.</p>
          <div className="hero-actions">
            <Link to="/docs/getting-started" className="btn btn-primary">
              Documentation <ArrowRight size={14} />
            </Link>
            <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <ExternalLink size={14} /> GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
