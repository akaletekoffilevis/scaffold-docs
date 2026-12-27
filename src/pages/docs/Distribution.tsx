import { Link } from 'react-router-dom'

export default function Distribution() {
  return (
    <div className="page-content">
      <h1>Distribution et sources officielles</h1>
      <p className="lead">
        Toutes les sources officielles pour télécharger, installer et mettre à jour Scaffolder.
      </p>

      <h2>Sources officielles</h2>
      <table>
        <thead><tr><th>Source</th><th>URL</th><th>Type</th></tr></thead>
        <tbody>
          <tr><td>GitHub Releases</td><td><a href="https://github.com/akaletekoffilevis/Scaffolder-CLI/releases" target="_blank" rel="noopener noreferrer">github.com/.../releases</a></td><td>Binaires AOT + install scripts</td></tr>
          <tr><td>Site de documentation</td><td><a href="https://scaffolder-cli.vercel.app" target="_blank" rel="noopener noreferrer">scaffolder-cli.vercel.app</a></td><td>Documentation (Vercel)</td></tr>
          <tr><td>Code source</td><td><a href="https://github.com/akaletekoffilevis/Scaffolder-CLI" target="_blank" rel="noopener noreferrer">github.com/.../Scaffolder-CLI</a></td><td>Source .NET 10</td></tr>
          <tr><td>Documentation source</td><td><a href="https://github.com/akaletekoffilevis/scaffold-docs" target="_blank" rel="noopener noreferrer">github.com/.../scaffold-docs</a></td><td>Source React + Vite</td></tr>
        </tbody>
      </table>

      <h2>Installation</h2>
      <h3>Script (recommandé)</h3>
      <pre><code>{`# Linux / macOS
curl -fsSL https://github.com/akaletekoffilevis/Scaffolder-CLI/releases/latest/download/install.sh | bash

# Windows (PowerShell)
irm https://github.com/akaletekoffilevis/Scaffolder-CLI/releases/latest/download/install.bat -OutFile install.bat
.\\install.bat`}</code></pre>

      <h3>Binaire direct</h3>
      <table>
        <thead><tr><th>Plateforme</th><th>Fichier</th></tr></thead>
        <tbody>
          <tr><td>Linux x64</td><td><code>scaffold-linux-x64.tar.gz</code></td></tr>
          <tr><td>Linux musl</td><td><code>scaffold-linux-musl-x64.tar.gz</code></td></tr>
          <tr><td>Linux ARM64</td><td><code>scaffold-linux-arm64.tar.gz</code></td></tr>
          <tr><td>macOS Intel</td><td><code>scaffold-osx-x64.tar.gz</code></td></tr>
          <tr><td>macOS Apple Silicon</td><td><code>scaffold-osx-arm64.tar.gz</code></td></tr>
          <tr><td>Windows x64</td><td><code>scaffold-win-x64.tar.gz</code></td></tr>
          <tr><td>Windows x86</td><td><code>scaffold-win-x86.tar.gz</code></td></tr>
        </tbody>
      </table>

      <h2>Mise à jour automatique</h2>
      <p>Scaffolder vérifie les nouvelles versions au lancement (session interactive) :</p>
      <ol>
        <li>Vérification auprès de GitHub (max 1 fois / 24 h).</li>
        <li>Téléchargement en arrière-plan dans <code>scaffold.new</code>.</li>
        <li>Application automatique au prochain lancement.</li>
        <li>Vérification du nouveau binaire ; restauration si corrompu.</li>
        <li>Notification OS (Windows/macOS/Linux).</li>
      </ol>
      <pre><code>{`# Forcer une mise à jour
scaffold upgrade

# Désactiver l'auto-update
scaffold config set autoUpdate false`}</code></pre>

      <h2>Publication d'une nouvelle version</h2>
      <ol>
        <li>Mettre à jour la version dans <code>Scaffolder.csproj</code> et <code>package.json</code>.</li>
        <li>Mettre à jour <code>CHANGELOG.md</code> et <code>Changelog.tsx</code>.</li>
        <li>Builder le site de docs et copier dans <code>Scaffolder/wwwroot/</code>.</li>
        <li>Commit + tag + push : <code>git tag vX.Y.Z && git push origin vX.Y.Z</code>.</li>
        <li>GitHub Actions compile et publie automatiquement.</li>
        <li>Vercel redéploie le site de docs.</li>
      </ol>

      <h2>Synchronisation docs ↔ CLI</h2>
      <pre><code>{`cd Scaffolder && dotnet build -c Release
./bin/Release/net10.0/scaffold commands --json > ../scaffold-docs/commands.json
cd ../scaffold-docs && npm run gen:commands`}</code></pre>

      <p style={{ marginTop: 32 }}>
        <Link to="/docs/publishing">→ Publication (marketplace, registry)</Link>
      </p>
    </div>
  )
}
