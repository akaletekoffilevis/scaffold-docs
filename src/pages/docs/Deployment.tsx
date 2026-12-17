import { Link } from 'react-router-dom'

export default function Deployment() {
  return (
    <div className="page-content">
      <h1>Déploiement</h1>
      <p className="lead">
        Scaffolder prépare votre projet pour le déploiement sur les plateformes cloud les plus courantes.
      </p>

      <h2>Commande</h2>
      <pre><code>scaffold deploy [--target] [--prod]</code></pre>
      <p>Scaffolder détecte automatiquement la plateforme selon les fichiers présents (vercel.json, railway.json, Dockerfile).</p>

      <h2>Plateformes supportées</h2>
      <table>
        <thead><tr><th>Plateforme</th><th>Flag</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td>Vercel</td><td><code>--target vercel</code></td><td>Déploiement frontend/backend serverless</td></tr>
          <tr><td>Railway</td><td><code>--target railway</code></td><td>Conteneurs managés avec base de données</td></tr>
          <tr><td>Docker</td><td><code>--target docker</code></td><td>Image Docker locale ou registry</td></tr>
          <tr><td>GitHub Pages</td><td><code>--target github-pages</code></td><td>Sites statiques via GitHub Actions</td></tr>
          <tr><td>Kubernetes</td><td><code>--target kubernetes</code></td><td>Manifests Deployment/Service/Ingress</td></tr>
        </tbody>
      </table>

      <h2>Exemples</h2>
      <pre><code>scaffold deploy --target vercel --prod
scaffold deploy --target docker
scaffold deploy   # auto-détection</code></pre>

      <h2>CI/CD</h2>
      <p>Générez les fichiers CI/CD pour GitHub Actions, GitLab CI ou Jenkins :</p>
      <pre><code>scaffold ci --provider github
scaffold ci --provider gitlab --language python
scaffold ci --provider jenkins</code></pre>

      <h2>GitHub</h2>
      <pre><code>scaffold github init          # crée un dépôt GitHub et pousse
scaffold github actions --language dotnet
scaffold github ignore        # génère .gitignore</code></pre>

      <h2>Variables d'environnement</h2>
      <pre><code>scaffold env --type api   # génère .env et .env.example</code></pre>

      <p style={{ marginTop: 32 }}>
        <Link to="/docs/docker">→ Docker</Link>
      </p>
    </div>
  )
}
