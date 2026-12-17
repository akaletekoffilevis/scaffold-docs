import { Link } from 'react-router-dom'

export default function Distribution() {
  return (
    <div className="page-content">
      <h1>Distribution et mise à jour automatique</h1>
      <p className="lead">
        Comment le site de documentation et le CLI sont publiés, comment les utilisateurs
        installent Scaffolder et comment la mise à jour automatique fonctionne.
      </p>

      <h2>1. Site de documentation (scaffold-docs)</h2>
      <p>Le site est hébergé sur <strong>Vercel</strong> et déployé automatiquement à chaque push sur <code>main</code>.</p>
      <ul>
        <li>Dépôt : <code>akaletekoffilevis/scaffold-docs</code></li>
        <li>URL officielle : <code>https://scaffolder-cli.vercel.app</code></li>
        <li>Build : <code>npm run build</code> (Vite + TypeScript)</li>
        <li>Sortie : <code>dist/</code></li>
      </ul>
      <pre><code>{`# Déploiement manuel
npm run build
npx vercel --prod`}</code></pre>

      <h2>2. CLI (Scaffolder-CLI) — release GitHub</h2>
      <p>Le binaire est publié via GitHub Actions sur chaque tag <code>v*</code>.</p>
      <pre><code>{`# Créer une release
git tag v2.6.0
git push origin v2.6.0
# → déclenche .github/workflows/release.yml
# → build AOT sur 8 plateformes
# → packaging tar.gz
# → release GitHub automatique`}</code></pre>
      <p>Plateformes : linux-x64, linux-musl-x64, linux-arm64, win-x64, win-x86, win-arm64, osx-x64, osx-arm64.</p>

      <h2>3. Installation par les utilisateurs</h2>
      <h3>Script (recommandé)</h3>
      <pre><code>{`# Linux / macOS
curl -fsSL https://github.com/akaletekoffilevis/Scaffolder-CLI/releases/latest/download/install.sh | bash

# Windows (PowerShell)
irm https://github.com/akaletekoffilevis/Scaffolder-CLI/releases/latest/download/install.bat -OutFile install.bat
.\\install.bat`}</code></pre>
      <h3>Binaire direct</h3>
      <pre><code>{`tar -xzf scaffold-*.tar.gz
sudo mv scaffold /usr/local/bin/
scaffold --version`}</code></pre>

      <h2>4. Mise à jour automatique</h2>
      <p>Scaffolder vérifie les nouvelles versions au lancement (session interactive) :</p>
      <ol>
        <li>Vérification auprès de l'API GitHub (1 fois par 24 h max).</li>
        <li>Si une version plus récente existe, téléchargement en arrière-plan dans <code>scaffold.new</code> à côté du binaire.</li>
        <li>Application automatique au prochain lancement (renommage du binaire en cours → <code>.old</code>, puis déplacement).</li>
        <li>Vérification du nouveau binaire (<code>--version</code>) ; restauration depuis <code>.old</code> si corrompu.</li>
      </ol>
      <pre><code>{`# Forcer une mise à jour immédiate
scaffold upgrade

# Désactiver l'auto-update
scaffold config set autoUpdate false`}</code></pre>

      <h2>5. Synchronisation docs ↔ CLI</h2>
      <p>Le catalogue des commandes est auto-généré depuis le CLI :</p>
      <pre><code>{`# 1. Builder le CLI
cd Scaffolder && dotnet build Scaffolder.csproj -c Release

# 2. Exporter le catalogue
./bin/Release/net10.0/scaffold commands --json > ../scaffold-docs/commands.json

# 3. Régénérer commands.ts
cd ../scaffold-docs && npm run gen:commands

# 4. Commit & push → Vercel redéploie automatiquement`}</code></pre>
      <p>Un workflow GitHub Actions (<code>sync-commands.yml</code>) automatise cette synchronisation chaque semaine.</p>

      <h2>6. Checklist de publication d'une nouvelle version</h2>
      <ol>
        <li>Mettre à jour la version dans <code>Scaffolder.csproj</code> (<code>Version</code>, <code>InformationalVersion</code>).</li>
        <li>Mettre à jour <code>CHANGELOG.md</code> (CLI) et <code>Changelog.tsx</code> (docs).</li>
        <li>Mettre à jour la version dans <code>scaffold-docs/package.json</code>.</li>
        <li>Créer le tag : <code>git tag v2.6.0 && git push origin v2.6.0</code>.</li>
        <li>Vérifier la release GitHub (binaires + install.sh/bat).</li>
        <li>Pousser le site de docs (Vercel redéploie).</li>
        <li>Exécuter <code>npm run gen:commands</code> si de nouvelles commandes ont été ajoutées.</li>
      </ol>

      <p style={{ marginTop: 32 }}>
        <Link to="/docs/publishing">→ Publication (marketplace, registry)</Link>
      </p>
    </div>
  )
}
