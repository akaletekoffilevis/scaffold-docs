import { Link } from 'react-router-dom'

export default function Workspace() {
  return (
    <div className="page-content">
      <h1>Workspace (monorepo)</h1>
      <p className="lead">
        Créez et gérez des workspaces multi-projets (monorepos) avec npm, .NET ou Cargo.
      </p>

      <h2>Commandes</h2>
      <pre><code>{`scaffold workspace init <name> --projects <liste> --manager <npm|dotnet|cargo>
scaffold workspace add <name> <template>
scaffold workspace list`}</code></pre>

      <h2>Exemples</h2>
      <pre><code>scaffold workspace init monorepo --projects=frontend+vite,backend+webapi,admin+react
cd monorepo && scaffold workspace add mobile flutter
scaffold workspace list</code></pre>

      <h2>Gestionnaires supportés</h2>
      <ul>
        <li><strong>npm</strong> — workspaces npm (package.json workspaces).</li>
        <li><strong>dotnet</strong> — solution .NET (.sln avec plusieurs projets).</li>
        <li><strong>cargo</strong> — workspace Cargo (Cargo.toml workspace).</li>
      </ul>

      <h2>Stack fullstack</h2>
      <p>Pour un projet fullstack simple (frontend + backend + DB), utilisez plutôt :</p>
      <pre><code>scaffold stack --name mon-app --frontend react --backend webapi --db postgres</code></pre>

      <h2>Microservices</h2>
      <p>Pour une architecture microservices complète :</p>
      <pre><code>scaffold microservices --name ms-app --services users,orders,payments --gateway yarp --broker rabbitmq</code></pre>

      <p style={{ marginTop: 32 }}>
        <Link to="/docs/templates">→ Templates</Link>
      </p>
    </div>
  )
}
