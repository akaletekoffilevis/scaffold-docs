import { Link } from 'react-router-dom'

export default function Installation() {
  return (
    <div className="page-content">
      <h1>Installation</h1>
      <p className="lead">
        Scaffolder est distribué sous forme de binaire natif AOT. Aucun runtime (.NET, Node, etc.)
        n'est requis pour l'utiliser. Choisissez la méthode qui vous convient.
      </p>

      <h2>Script d'installation (recommandé)</h2>
      <p>Le script détecte votre OS et votre architecture, télécharge le bon binaire et l'ajoute au PATH.</p>

      <h3>Linux / macOS</h3>
      <pre><code>curl -fsSL https://github.com/akaletekoffilevis/Scaffolder-CLI/releases/latest/download/install.sh | bash</code></pre>

      <h3>Windows (PowerShell)</h3>
      <pre><code>irm https://github.com/akaletekoffilevis/Scaffolder-CLI/releases/latest/download/install.bat -OutFile install.bat
.\install.bat</code></pre>

      <h2>Binaire direct</h2>
      <p>Téléchargez l'archive correspondant à votre plateforme depuis la <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI/releases/latest" target="_blank" rel="noopener noreferrer">dernière release</a>.</p>

      <table>
        <thead>
          <tr><th>Plateforme</th><th>Fichier</th></tr>
        </thead>
        <tbody>
          <tr><td>Linux x64</td><td><code>scaffold-linux-x64.tar.gz</code></td></tr>
          <tr><td>Linux musl-x64</td><td><code>scaffold-linux-musl-x64.tar.gz</code></td></tr>
          <tr><td>Linux ARM64</td><td><code>scaffold-linux-arm64.tar.gz</code></td></tr>
          <tr><td>macOS Intel</td><td><code>scaffold-osx-x64.tar.gz</code></td></tr>
          <tr><td>macOS Apple Silicon</td><td><code>scaffold-osx-arm64.tar.gz</code></td></tr>
          <tr><td>Windows x64</td><td><code>scaffold-win-x64.tar.gz</code></td></tr>
          <tr><td>Windows x86</td><td><code>scaffold-win-x86.tar.gz</code></td></tr>
        </tbody>
      </table>

      <pre><code>tar -xzf scaffold-*.tar.gz
sudo mv scaffold /usr/local/bin/   # ou ~/.local/bin/
scaffold --version</code></pre>

      <h2>Depuis les sources</h2>
      <p>Prérequis : <a href="https://dotnet.microsoft.com/download" target="_blank" rel="noopener noreferrer">.NET 10 SDK</a>.</p>
      <pre><code>git clone https://github.com/akaletekoffilevis/Scaffolder-CLI.git
cd Scaffolder-CLI/Scaffolder
dotnet restore
dotnet publish -c Release -r linux-x64 --self-contained
./bin/Release/net10.0/linux-x64/publish/scaffold --version</code></pre>

      <h2>Mise à jour automatique</h2>
      <p>
        Scaffolder vérifie automatiquement les nouvelles versions au lancement (session interactive).
        Si une mise à jour est disponible, elle est téléchargée en arrière-plan et appliquée
        au prochain lancement. Aucune commande manuelle n'est nécessaire.
      </p>
      <p>Pour forcer une mise à jour immédiate :</p>
      <pre><code>scaffold upgrade</code></pre>
      <p>Les binaires sont vérifiés en <strong>SHA-256</strong> avant remplacement.</p>

      <h2>Vérification</h2>
      <pre><code>scaffold --version
scaffold doctor</code></pre>
      <p><code>scaffold doctor</code> diagnostique votre environnement (SDK, outils, versions, configuration).</p>

      <h2>Désactiver l'auto-update</h2>
      <pre><code>scaffold config set autoUpdate false</code></pre>

      <p style={{ marginTop: 32 }}>
        <Link to="/docs/getting-started">→ Premiers pas</Link>
      </p>
    </div>
  )
}
