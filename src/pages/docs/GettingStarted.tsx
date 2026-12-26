import { Link } from 'react-router-dom'

export default function GettingStarted() {
  return (
    <div className="page-content">
      <h1>Premiers pas</h1>
      <p className="lead">
        Créez et lancez votre premier projet en moins de 5 minutes avec Scaffolder.
      </p>

      <h2>1. Créer un projet</h2>
      <p>Le mode interactif vous guide à travers toutes les étapes :</p>
      <pre><code>scaffold new</code></pre>
      <p>Ou directement avec des arguments :</p>
      <pre><code>scaffold new --template webapi --name mon-api --db postgresql --docker</code></pre>

      <h2>2. Créer une stack complète</h2>
      <p>Frontend + backend + base de données dans un seul dossier :</p>
      <pre><code>scaffold stack --name mon-app --frontend react --backend webapi --db postgres</code></pre>

      <h2>3. Ajouter un composant</h2>
      <p>Dans un projet existant, ajoutez un contrôleur, un service, une page…</p>
      <pre><code>scaffold add controller Users
scaffold add --list   # liste les types disponibles</code></pre>

      <h2>4. Lancer le projet</h2>
      <pre><code>scaffold run</code></pre>
      <p>Scaffolder détecte automatiquement le type de projet et la commande appropriée.</p>

      <h2>5. Vérifier l'environnement</h2>
      <pre><code>scaffold doctor</code></pre>

      <h2>6. Interfaces alternatives</h2>
      <ul>
        <li><code>scaffold tui</code> — interface terminal plein écran (thème clair/sombre, menu F1–F9).</li>
        <li><code>scaffold ui</code> — interface web locale (tableau de bord, génération, configuration, IA).</li>
        <li><code>scaffold doc</code> — documentation locale (HTML/CSS/JS) dans le navigateur.</li>
        <li><code>scaffold desktop</code> — interface graphique desktop (Tauri).</li>
      </ul>

      <h2>7. Assistant IA</h2>
      <pre><code>scaffold ai ask "Comment ajouter l'authentification JWT ?"
scaffold suggest "api rest en python"
scaffold explain "dependency injection"
scaffold fix "CS1061: 'DbContext' does not contain..."</code></pre>

      <h2>Configuration</h2>
      <p>La configuration vit dans <code>~/.scaffolder</code> (base chiffrée AES-256).</p>
      <pre><code>scaffold config set provider openai
scaffold config set apiKey sk-xxxxx
scaffold config get
scaffold config profile   # plusieurs profils</code></pre>

      <h2>Prochaines étapes</h2>
      <ul>
        <li><Link to="/docs/commands">Référence des commandes</Link> — les 107 commandes disponibles.</li>
        <li><Link to="/docs/templates">Templates</Link> — catalogue complet.</li>
        <li><Link to="/docs/docker">Docker</Link> — conteneuriser un projet.</li>
        <li><Link to="/docs/deployment">Déploiement</Link> — Vercel, Railway, Kubernetes…</li>
      </ul>
    </div>
  )
}
