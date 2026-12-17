import { Link } from 'react-router-dom'
import { Terminal, Zap, Shield, Globe, Cpu, Layers, ArrowRight, Download, ExternalLink } from 'lucide-react'

const features = [
  { icon: Terminal, title: '107 commandes', desc: 'Tout le cycle de vie : new, build, test, deploy, docker, ci, ai…' },
  { icon: Layers, title: '15 écosystèmes', desc: '.NET, Node, Rust, Go, Python, Flutter, Laravel, Rails, et plus' },
  { icon: Zap, title: 'AOT natif', desc: 'Binaire unique ~17 MB, aucun runtime requis' },
  { icon: Shield, title: 'Sécurisé', desc: 'Config chiffrée AES-GCM, vérification SHA-256, anti-injection' },
  { icon: Cpu, title: 'IA intégrée', desc: 'OpenAI, Claude, Gemini, Grok, Mistral, DeepSeek, Llama' },
  { icon: Globe, title: 'Multi-plateforme', desc: 'Linux, macOS, Windows - 8 architectures' },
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
      {/* Hero */}
      <section className="hero">
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-blob hero-blob-3" />
        <div className="hero-content">
          <div className="hero-badge">
            <span className="dot" /> v2.6.0 &middot; .NET 10 &middot; AOT natif
          </div>
          <h1>
            Génère, build, déploie.<br />
            <span className="gradient">De la commande au projet.</span>
          </h1>
          <p className="lead">
            Scaffolder est le CLI universel qui génère des projets prêts à coder dans
            15 écosystèmes. 107 commandes, interface terminal et web incluses, mise à jour automatique.
          </p>
          <div className="hero-actions">
            <Link to="/docs/getting-started" className="btn btn-primary">
              Commencer <ArrowRight size={16} />
            </Link>
            <Link to="/docs/installation" className="btn btn-ghost">
              Installer
            </Link>
            <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <ExternalLink size={16} /> GitHub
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

      {/* Features */}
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
                  <div className="card-icon"><Icon size={20} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Install */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Installation</span>
            <h2>Une commande, c'est tout</h2>
            <p>Binaire AOT natif, aucun runtime requis. Mise à jour automatique.</p>
          </div>
          <div style={{ background: 'var(--code-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '20px 24px', fontFamily: 'var(--font-mono)', fontSize: '.95rem', color: 'var(--accent-2)', textAlign: 'center', marginBottom: 16 }}>
            curl -fsSL https://github.com/akaletekoffilevis/Scaffolder-CLI/releases/latest/download/install.sh | bash
          </div>
          <p style={{ textAlign: 'center', color: 'var(--text-3)', fontSize: '.85rem' }}>
            Ou via <Link to="/docs/installation">téléchargement direct</Link> &mdash; 8 plateformes
          </p>
        </div>
      </section>

      {/* Download grid */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Téléchargements</span>
            <h2>Choisissez votre plateforme</h2>
          </div>
          <div className="grid grid-4">
            {downloads.map(d => (
              <a key={d.file} href={`${GH}/${d.file}`} className="card" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 16 }} download>
                <Download size={16} style={{ color: 'var(--accent)' }} />
                <span style={{ fontWeight: 500 }}>{d.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Quickstart */}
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
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--accent-gradient)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, marginBottom: 14 }}>{s.n}</div>
                <h3>{s.t}</h3>
                <code style={{ display: 'block', marginTop: 8, fontSize: '.85rem' }}>{s.c}</code>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: 16 }}>Prêt à commencer ?</h2>
          <p style={{ color: 'var(--text-2)', marginBottom: 32, fontSize: '1.05rem' }}>Rejoignez les développeurs qui utilisent Scaffolder.</p>
          <div className="hero-actions">
            <Link to="/docs/getting-started" className="btn btn-primary">
              Documentation <ArrowRight size={16} />
            </Link>
            <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <ExternalLink size={16} /> GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
