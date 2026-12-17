import { Link } from 'react-router-dom'
import ContactForm from '../../components/ContactForm'
import { Download, Rocket, Zap, Package, Globe, Container, FolderTree, BookOpen, Brain, Plug, HelpCircle, Upload } from 'lucide-react'

export default function DocsIndex() {
  const sections = [
    { to: '/docs/installation', title: 'Installation', desc: 'Binaire AOT, install.sh, 8 plateformes', icon: Download },
    { to: '/docs/getting-started', title: 'Premiers pas', desc: 'Créez et lancez votre premier projet en 5 minutes', icon: Rocket },
    { to: '/docs/commands', title: 'Commandes', desc: 'Référence complète des 107 commandes', icon: Zap },
    { to: '/docs/templates', title: 'Templates', desc: 'Catalogue des templates par langage et framework', icon: Package },
    { to: '/docs/deployment', title: 'Déploiement', desc: 'Vercel, Railway, Docker, GitHub Pages, Kubernetes', icon: Globe },
    { to: '/docs/docker', title: 'Docker', desc: 'Dockerfile multi-stage AOT et docker-compose', icon: Container },
    { to: '/docs/workspace', title: 'Workspace', desc: 'Monorepos npm, .NET, Cargo', icon: FolderTree },
    { to: '/docs/registry', title: 'Registry', desc: 'Templates communautaires, personnels et d\'équipe', icon: BookOpen },
    { to: '/docs/ai', title: 'Intelligence Artificielle', desc: 'OpenAI, Claude, Gemini, Grok, Mistral, DeepSeek, Llama', icon: Brain },
    { to: '/docs/plugins', title: 'Plugins', desc: 'Étendez Scaffolder avec des plugins multi-langages', icon: Plug },
    { to: '/docs/publishing', title: 'Publication', desc: 'Marketplace VS Code, registry, store et équipe', icon: Upload },
    { to: '/docs/distribution', title: 'Distribution', desc: 'Publication du site, release CLI, auto-update, sync', icon: Globe },
    { to: '/docs/faq', title: 'FAQ', desc: 'Réponses aux questions fréquentes', icon: HelpCircle },
  ]

  return (
    <div className="page-content">
      <h1>Documentation</h1>
      <p className="lead">
        Bienvenue dans la documentation de <strong>Scaffolder</strong>, le CLI universel
        de génération de projets. Que vous débutiez ou cherchiez une référence précise,
        vous trouverez tout ici. Version actuelle : <strong>v2.6.0</strong>.
      </p>

      <div className="docs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12, marginBottom: 40 }}>
        {sections.map((s, i) => {
          const Icon = s.icon
          return (
            <Link to={s.to} key={i} className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div className="card-icon"><Icon size={18} /></div>
              <div>
                <h3 style={{ fontSize: '0.95rem' }}>{s.title}</h3>
                <p style={{ fontSize: '0.82rem' }}>{s.desc}</p>
              </div>
            </Link>
          )
        })}
      </div>

      <h2>Par où commencer ?</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 32 }}>
        {[
          { n: '1', t: 'Installer', c: 'curl -fsSL …/install.sh | bash' },
          { n: '2', t: 'Créer', c: 'scaffold new webapi --name=mon-api' },
          { n: '3', t: 'Lancer', c: 'cd mon-api && dotnet run' },
        ].map(s => (
          <div className="card" key={s.n}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--accent)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, marginBottom: 10, fontSize: '0.85rem' }}>{s.n}</div>
            <h3 style={{ fontSize: '0.95rem' }}>{s.t}</h3>
            <code style={{ display: 'block', marginTop: 6, fontSize: '0.78rem' }}>{s.c}</code>
          </div>
        ))}
      </div>

      <h2>Nouveautés v2.6.0</h2>
      <ul>
        <li><strong>Auto-update à distance</strong> — Scaffolder vérifie et télécharge les mises à jour en arrière-plan.</li>
        <li><strong>Architecture microservices</strong> — commande <code>microservices</code> avec gateway, broker et contrats partagés.</li>
        <li><strong>Génération de documentation</strong> — <code>docs api|openapi|readme|wiki</code>.</li>
        <li><strong>Analyseur d'architecture</strong> — <code>project architecture</code>.</li>
        <li><strong>Plugins multi-langages</strong> — <code>plugin create --language python|node|dotnet|shell</code>.</li>
        <li><strong>Templates d'équipe</strong> — <code>registry share</code> / <code>registry sync</code>.</li>
        <li><strong>Assistant IA contextualisé</strong> — analyse le code existant avant de suggérer un template.</li>
        <li><strong>Desktop Tauri</strong> — scaffold d'une interface graphique desktop.</li>
      </ul>

      <h2>Une question ?</h2>
      <p>Consultez la <Link to="/docs/faq">FAQ</Link> ou contactez-nous :</p>
      <ContactForm />
    </div>
  )
}
