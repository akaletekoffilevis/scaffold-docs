import { Link } from 'react-router-dom'

export default function Docker() {
  return (
    <div className="page-content">
      <h1>Docker</h1>
      <p className="lead">
        Scaffolder génère des Dockerfile multi-stage optimisés pour les binaires AOT
        et des fichiers docker-compose prêts à l'emploi.
      </p>

      <h2>Commande</h2>
      <pre><code>scaffold docker [--type] [--output]</code></pre>

      <h2>Types de projet</h2>
      <table>
        <thead><tr><th>Type</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>api</code></td><td>Dockerfile pour une API .NET (multi-stage AOT)</td></tr>
          <tr><td><code>web</code></td><td>Dockerfile pour une app Node.js (nginx)</td></tr>
          <tr><td><code>full</code></td><td>Les deux (frontend + backend)</td></tr>
        </tbody>
      </table>

      <h2>Exemples</h2>
      <pre><code>scaffold docker --type api
scaffold docker --type web
scaffold docker --type full</code></pre>

      <h2>Fichiers générés</h2>
      <ul>
        <li><code>Dockerfile</code> — image multi-stage optimisée.</li>
        <li><code>.dockerignore</code> — exclusions (node_modules, bin, obj, etc.).</li>
        <li><code>docker-compose.yml</code> — orchestration multi-conteneurs.</li>
      </ul>

      <h2>Initialisation complète</h2>
      <p>La commande <code>init</code> combine Docker, CI, GitHub, Git, .env et .gitignore en une seule étape :</p>
      <pre><code>scaffold init</code></pre>

      <p style={{ marginTop: 32 }}>
        <Link to="/docs/deployment">→ Déploiement</Link>
      </p>
    </div>
  )
}
