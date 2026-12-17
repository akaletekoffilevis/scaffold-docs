import { Link } from 'react-router-dom'

export default function Publishing() {
  return (
    <div className="page-content">
      <h1>Publication</h1>
      <p className="lead">
        Publiez vos extensions VS Code sur le marketplace et vos templates sur le registry Scaffolder.
      </p>

      <h2>Marketplace VS Code</h2>

      <h3>Prérequis</h3>
      <ul>
        <li>Un compte sur <a href="https://marketplace.visualstudio.com/" target="_blank" rel="noopener noreferrer">marketplace.visualstudio.com</a>.</li>
        <li>Un Personal Access Token (PAT) Azure DevOps avec le scope <code>Marketplace (Manage)</code>.</li>
      </ul>

      <h3>Créer et publier</h3>
      <pre><code>{`scaffold vscode init mon-extension
cd mon-extension
# éditer package.json (publisher, version, icon...)
scaffold vscode publish --package-only   # teste l'empaquetage
scaffold vscode publish --token <PAT>    # publie`}</code></pre>

      <h3>Stocker le token</h3>
      <pre><code>{`scaffold config set vscodeToken <PAT>
scaffold vscode publish   # utilise le token stocké`}</code></pre>

      <h3>Via vsce directement</h3>
      <pre><code>{`npm install -g @vscode/vsce
vsce login <publisher>
vsce publish`}</code></pre>

      <h3>Notes importantes</h3>
      <ul>
        <li>Le <code>publisher</code> dans <code>package.json</code> doit correspondre à votre compte marketplace.</li>
        <li>Le <code>name</code> doit être unique sur le marketplace.</li>
        <li>Ajoutez un <code>README.md</code>, un <code>LICENSE</code> et une icône.</li>
        <li>Incrémentez la <code>version</code> à chaque publication (SemVer).</li>
        <li>Testez le <code>.vsix</code> généré avec <code>--package-only</code> avant de publier.</li>
      </ul>

      <h2>Store de templates Scaffolder</h2>

      <h3>Publier un template localement</h3>
      <pre><code>scaffold template publish --name mon-template --description "Mon template" --tags "dotnet,api"</code></pre>

      <h3>Publier sur un registry distant</h3>
      <pre><code>{`scaffold config set registry.url https://mon-registry.com
scaffold template publish --name mon-template --remote`}</code></pre>

      <h3>Générer un site marketplace statique</h3>
      <pre><code>{`scaffold store --output=./template-store
scaffold store --publish   # publie sur GitHub Pages`}</code></pre>

      <h2>Partage d'équipe</h2>
      <pre><code>{`scaffold config set teamRegistry https://github.com/org/templates.git
scaffold registry share   # pousse les templates locaux
scaffold registry sync     # tire les templates de l'équipe`}</code></pre>

      <h2>Résumé</h2>
      <table>
        <thead><tr><th>Cible</th><th>Commande clé</th><th>Prérequis</th></tr></thead>
        <tbody>
          <tr><td>Marketplace VS Code</td><td><code>scaffold vscode publish --token &lt;PAT&gt;</code></td><td>Compte marketplace + PAT Azure DevOps</td></tr>
          <tr><td>Registry Scaffolder</td><td><code>scaffold template publish --remote</code></td><td>URL de registry configurée</td></tr>
          <tr><td>Store statique</td><td><code>scaffold store --publish</code></td><td>Dépôt GitHub</td></tr>
          <tr><td>Équipe</td><td><code>scaffold registry share</code></td><td>Dépôt Git d'équipe</td></tr>
        </tbody>
      </table>

      <p style={{ marginTop: 32 }}>
        <Link to="/docs/plugins">→ Plugins</Link>
      </p>
    </div>
  )
}
