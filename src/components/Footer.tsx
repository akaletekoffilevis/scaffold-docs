import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand">
            <img src="/logo-minimal.svg" alt="" width="24" height="24" />
            <span>Scaffolder</span>
          </div>
          <p className="footer-desc">
            CLI universel pour générer des projets dans tous les langages. 107 commandes, 15 écosystèmes, binaire AOT natif.
          </p>
        </div>
        <div className="footer-col">
          <h4>Documentation</h4>
          <ul>
            <li><Link to="/docs">Introduction</Link></li>
            <li><Link to="/docs/installation">Installation</Link></li>
            <li><Link to="/docs/getting-started">Démarrage rapide</Link></li>
            <li><Link to="/docs/commands">Commandes</Link></li>
            <li><Link to="/docs/templates">Templates</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Guides</h4>
          <ul>
            <li><Link to="/docs/docker">Docker</Link></li>
            <li><Link to="/docs/deployment">Déploiement</Link></li>
            <li><Link to="/docs/workspace">Workspace</Link></li>
            <li><Link to="/docs/registry">Registry</Link></li>
            <li><Link to="/docs/microservices">Microservices</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Liens</h4>
          <ul>
            <li><a href="https://github.com/akaletekoffilevis/Scaffolder-CLI" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href="https://github.com/akaletekoffilevis/Scaffolder-CLI/issues" target="_blank" rel="noopener noreferrer">Issues</a></li>
            <li><Link to="/changelog">Changelog</Link></li>
            <li><Link to="/roadmap">Roadmap</Link></li>
            <li><Link to="/contributing">Contribuer</Link></li>
            <li><Link to="/about">À propos</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Construit avec .NET 10 et System.CommandLine. Site propulsé par React + Vite. <Heart size={11} style={{ display: 'inline', verticalAlign: 'middle' }} /></span>
        <span>v2.6.0</span>
      </div>
    </footer>
  )
}
