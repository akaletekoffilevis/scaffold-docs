import { Link } from 'react-router-dom'

export default function Plugins() {
  return (
    <div className="page-content">
      <h1>Plugins</h1>
      <p className="lead">
        Étendez Scaffolder avec des plugins. Les plugins peuvent être écrits en
        shell, Python, Node.js ou C#.
      </p>

      <h2>Commandes</h2>
      <pre><code>{`scaffold plugin list
scaffold plugin add <url-git>
scaffold plugin remove <nom>
scaffold plugin info <nom>
scaffold plugin create <nom> [--language shell|python|node|dotnet]
scaffold plugin search <query>`}</code></pre>

      <h2>Créer un plugin</h2>
      <pre><code>scaffold plugin create mon-plugin
scaffold plugin create mon-plugin --language python
scaffold plugin create mon-plugin --language node
scaffold plugin create mon-plugin --language dotnet</code></pre>

      <h2>Structure d'un plugin</h2>
      <ul>
        <li><code>plugin.json</code> — métadonnées (nom, version, commandes, hooks).</li>
        <li><code>main.sh / main.py / main.js / main.cs</code> — point d'entrée.</li>
      </ul>

      <h2>Hooks</h2>
      <p>Les plugins peuvent s'accrocher aux événements du cycle de vie :</p>
      <ul>
        <li><code>preGenerate</code> — avant la génération.</li>
        <li><code>postGenerate</code> — après la génération.</li>
      </ul>

      <h2>Marketplace</h2>
      <pre><code>scaffold plugin search eslint
scaffold plugin add https://github.com/user/mon-plugin</code></pre>

      <p style={{ marginTop: 32 }}>
        <Link to="/docs/faq">→ FAQ</Link>
      </p>
    </div>
  )
}
