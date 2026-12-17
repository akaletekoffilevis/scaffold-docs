import { Link } from 'react-router-dom'

export default function AI() {
  return (
    <div className="page-content">
      <h1>Intelligence Artificielle</h1>
      <p className="lead">
        Scaffolder intègre un assistant IA contextuel qui connaît votre projet
        et propose les commandes adaptées.
      </p>

      <h2>Fournisseurs supportés</h2>
      <ul>
        <li>OpenAI (gpt-4o-mini par défaut)</li>
        <li>Claude (Anthropic)</li>
        <li>Gemini (Google)</li>
        <li>Grok (xAI)</li>
        <li>Mistral AI</li>
        <li>DeepSeek</li>
        <li>Llama 3 / Ollama (local, sans clé API)</li>
      </ul>

      <h2>Configuration</h2>
      <pre><code>scaffold config set provider openai
scaffold config set apiKey sk-xxxxx
scaffold config set model gpt-4o
scaffold ai test   # vérifie la connexion</code></pre>

      <h2>Llama / Ollama (local)</h2>
      <pre><code>scaffold config set provider ollama
scaffold config set model llama3
# optionnel : scaffold config set llamaUrl http://localhost:11434/v1/chat/completions</code></pre>
      <p>Aucune clé API requise. Ollama doit être lancé localement.</p>

      <h2>Commandes IA</h2>
      <pre><code>scaffold ai status
scaffold ai ask "Quelle différence entre REST et GraphQL ?"
scaffold ai suggest "api rest python"
scaffold ai explain "dependency injection"
scaffold ai fix "CS1061: 'DbContext' does not contain..."
scaffold ai models</code></pre>

      <h2>Raccourcis</h2>
      <pre><code>{`scaffold suggest <mots-clés>   # suggère un template
scaffold explain <concept>      # explique un concept
scaffold fix <erreur>          # propose une solution`}</code></pre>

      <h2>Mode hors ligne</h2>
      <p>
        Sans clé API, Scaffolder utilise une base de connaissances intégrée
        (suggest, explain, fix) avec plus de 100 concepts et erreurs connues.
      </p>

      <h2>Contextualisation</h2>
      <p>
        L'assistant analyse votre projet existant (fichiers, dépendances) avant de suggérer
        un template, pour des recommandations plus pertinentes.
      </p>

      <p style={{ marginTop: 32 }}>
        <Link to="/docs/plugins">→ Plugins</Link>
      </p>
    </div>
  )
}
