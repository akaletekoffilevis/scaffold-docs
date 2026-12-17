import { Link } from 'react-router-dom'

export default function Registry() {
  return (
    <div className="page-content">
      <h1>Registry de templates</h1>
      <p className="lead">
        Recherchez, installez et partagez des templates depuis le registry local ou distant.
      </p>

      <h2>Commandes</h2>
      <pre><code>{`scaffold registry search <query>
scaffold registry install <template>
scaffold registry list
scaffold registry community
scaffold registry share [--repo <url>]
scaffold registry sync [--repo <url>]`}</code></pre>

      <h2>Recherche et installation</h2>
      <pre><code>scaffold registry search "blog"
scaffold registry install blog-template
scaffold registry list</code></pre>

      <h2>Templates communautaires</h2>
      <pre><code>scaffold registry community</code></pre>
      <p>Affiche les templates disponibles dans la communauté (express-api, fastapi-crud, next-blog, etc.).</p>

      <h2>Partage d'équipe (collaboratif)</h2>
      <p>Partagez vos templates avec votre équipe via un dépôt Git :</p>
      <pre><code>scaffold config set teamRegistry https://github.com/org/templates.git
scaffold registry share          # pousse les templates locaux
scaffold registry sync           # tire les templates de l'équipe</code></pre>

      <h2>Registry distant</h2>
      <pre><code>scaffold config set registry.url https://mon-registry.com
scaffold registry search "api"</code></pre>

      <h2>Publier un template</h2>
      <pre><code>scaffold template publish --name mon-template --description "Mon template" --tags "dotnet,api"
scaffold template publish --remote   # sur le registry distant</code></pre>

      <h2>Templates obsolètes</h2>
      <pre><code>scaffold template outdated   # détecte les templates à mettre à jour</code></pre>

      <p style={{ marginTop: 32 }}>
        <Link to="/docs/templates">→ Templates</Link>
      </p>
    </div>
  )
}
