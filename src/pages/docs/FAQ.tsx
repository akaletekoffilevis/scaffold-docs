import { Link } from 'react-router-dom'

export default function FAQ() {
  return (
    <div className="page-content">
      <h1>FAQ</h1>
      <p className="lead">Réponses aux questions fréquentes.</p>

      <h2>Scaffolder nécessite-t-il .NET pour fonctionner ?</h2>
      <p>Non. Scaffolder est distribué sous forme de binaire natif AOT. Aucun runtime n'est requis. .NET est nécessaire uniquement pour compiler depuis les sources.</p>

      <h2>Quels langages sont supportés ?</h2>
      <p>15 écosystèmes : .NET, Node.js, Rust, Go, Python, Flutter/Dart, PHP, Ruby, Elixir, JVM (Kotlin/Java), Swift, Zig, Haskell, Scala, Crystal. Plus un template Hello World en 16 langages.</p>

      <h2>Comment mettre à jour Scaffolder ?</h2>
      <p>La mise à jour est automatique : Scaffolder vérifie les nouvelles versions au lancement et applique la mise à jour au prochain démarrage. Pour forcer : <code>scaffold upgrade</code>.</p>

      <h2>Où sont stockées les données ?</h2>
      <p>Dans <code>~/.scaffolder</code> (base chiffrée AES-256). Les clés API ne sont jamais affichées en entier.</p>

      <h2>Comment désactiver l'auto-update ?</h2>
      <pre><code>scaffold config set autoUpdate false</code></pre>

      <h2>Le TUI ne s'affiche pas ?</h2>
      <p>Le TUI se lance uniquement si le terminal est interactif. En mode non-interactif (CI, pipe), utilisez les commandes directement ou <code>scaffold --help</code>.</p>

      <h2>Comment générer une stack fullstack ?</h2>
      <pre><code>scaffold stack --name mon-app --frontend react --backend webapi --db postgres</code></pre>

      <h2>Comment conteneuriser un projet ?</h2>
      <pre><code>scaffold docker --type api
scaffold init   # Docker + CI + GitHub + Git + .env</code></pre>

      <h2>Comment utiliser l'IA ?</h2>
      <pre><code>scaffold config set provider openai
scaffold config set apiKey sk-xxxxx
scaffold ai ask "votre question"</code></pre>
      <p>Sans clé API, le mode hors ligne répond avec la base de connaissances intégrée.</p>

      <h2>Comment créer un plugin ?</h2>
      <pre><code>scaffold plugin create mon-plugin --language python</code></pre>

      <h2>Comment partager des templates avec mon équipe ?</h2>
      <pre><code>scaffold config set teamRegistry https://github.com/org/templates.git
scaffold registry share
scaffold registry sync</code></pre>

      <h2>Une autre question ?</h2>
      <p>Ouvrez une <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI/issues" target="_blank" rel="noopener noreferrer">issue GitHub</a> ou envoyez un email à koffilevis21@gmail.com.</p>

      <p style={{ marginTop: 32 }}>
        <Link to="/docs">→ Retour à la documentation</Link>
      </p>
    </div>
  )
}
