import { Link } from 'react-router-dom'

export default function Templates() {
  return (
    <div className="page-content">
      <h1>Templates</h1>
      <p className="lead">
        Scaffolder embarque 33 templates prêts à l'emploi dans 15 écosystèmes,
        plus un template <code>hello</code> en 16 langages.
      </p>

      <h2>Lister les templates</h2>
      <pre><code>scaffold list
scaffold list --available   # seulement ceux dont l'outil est installé
scaffold list --json</code></pre>

      <h2>Créer un projet</h2>
      <pre><code>scaffold new --template webapi --name mon-api
scaffold new --template hello --language rust --name hello-rust
scaffold new webapi+react --name full-app   # composition</code></pre>

      <h2>Catalogue par écosystème</h2>
      <table>
        <thead><tr><th>Écosystème</th><th>Templates</th></tr></thead>
        <tbody>
          <tr><td>.NET</td><td><code>webapi</code>, <code>blazor</code>, <code>console</code>, <code>classlib</code>, <code>maui</code></td></tr>
          <tr><td>Node.js</td><td><code>react</code>, <code>vue</code>, <code>svelte</code>, <code>solid</code>, <code>next</code>, <code>nuxt</code>, <code>express</code>, <code>nest</code>, <code>vite</code></td></tr>
          <tr><td>Python</td><td><code>fastapi</code>, <code>django</code></td></tr>
          <tr><td>Autres</td><td><code>laravel</code>, <code>rails</code>, <code>phoenix</code>, <code>flutter</code>, <code>cargo</code>, <code>go</code>, <code>gradle</code>, <code>swift</code>, <code>zig</code>, <code>haskell</code>, <code>scala</code>, <code>crystal</code></td></tr>
          <tr><td>Transverse</td><td><code>stack</code> (frontend + backend + DB)</td></tr>
        </tbody>
      </table>

      <h2>Templates enrichis (v2.6.0)</h2>
      <p>Les templates génèrent maintenant des projets complets avec structure, tests et Docker :</p>
      <ul>
        <li><strong>webapi (.NET)</strong> — Controllers, Services, Models, DTOs, tests xunit, Dockerfile, .gitignore, solution .sln.</li>
        <li><strong>Python</strong> — FastAPI (avec CORS, health check, tests pytest), Django, CLI (argparse), Package (pyproject.toml).</li>
        <li><strong>Go</strong> — API (gorilla/mux, Dockerfile), CLI (flag parsing).</li>
        <li><strong>Rust</strong> — main.rs enrichi, Dockerfile, README, .gitignore.</li>
      </ul>

      <h2>Templates personnalisés</h2>
      <pre><code>{`scaffold template from-dir ./mon-projet --name mon-template
scaffold template publish --name mon-template
scaffold template validate
scaffold template lock <template> <version>
scaffold template outdated`}</code></pre>

      <h2>Recherche et comparaison</h2>
      <pre><code>scaffold search api
scaffold suggest "je veux un blog avec react et tailwind"
scaffold compare vite next
scaffold migrate webapi blazor --path=./mon-projet</code></pre>

      <h2>Store (marketplace statique)</h2>
      <pre><code>scaffold store --output=./template-store
scaffold store --publish</code></pre>

      <p style={{ marginTop: 32 }}>
        <Link to="/docs/registry">→ Registry</Link>
      </p>
    </div>
  )
}
