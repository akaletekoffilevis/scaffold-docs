export default function Roadmap() {
  return (
    <div className="page-content">
      <h1>Roadmap</h1>
      <p>Découvrez ce qui est prévu pour les prochaines versions de Scaffolder.</p>

      <h2>Terminé <span className="done-badge">v2.5.0</span></h2>
      <ul>
        <li>Interface terminal (TUI) en plein écran : thème sombre/clair, menu F1–F9, assistant IA intégré, catalogue auto de toutes les commandes</li>
        <li>Assistant IA contextuel : connaît le projet courant, les outils et les templates ; propose une commande que tu confirmes</li>
        <li>Interface web locale réécrite : tableau de bord, nouveau projet, stack, ajout, templates, configuration, IA, statistiques, page Commandes</li>
        <li>Sécurité renforcée : suppression de <code>/api/run</code>, validation des noms, liste blanche des commandes, anti-CSRF</li>
        <li>Sérialisation JSON sans réflexion (AOT) pour <code>list</code>, <code>stats</code> et <code>doctor --json</code></li>
        <li>Refonte de l'assistant interactif dans <code>scaffold new</code> (filtre actif, étapes adaptées, config .NET uniquement)</li>
        <li>Les outils natifs créent eux-mêmes le dossier du projet</li>
        <li>Migration vers .NET 10 et publication AOT multi-plateforme</li>
        <li>Installation automatique des outils manquants (dotnet, node, cargo, go, python, flutter, composer, git, docker, gh)</li>
        <li>Plus de fournisseurs IA : Mistral AI, DeepSeek (en plus d'OpenAI, Claude, Gemini, Grok)</li>
        <li>Support Kubernetes dans <code>scaffold deploy</code> (manifests Deployment/Service/Ingress)</li>
        <li>Support GitLab CI et Jenkins dans <code>scaffold ci</code></li>
        <li>Thème clair/sombre dans le TUI et le web, page de configuration enrichie</li>
        <li>RootFactory et CliCatalog partagés entre CLI, TUI et web</li>
        <li>Scripts d'installation automatique (install.sh, install.bat) publiés sur la release</li>
        <li>Documentation open source complète (README, LICENSE, CONTRIBUTING, SECURITY, templates GitHub)</li>
      </ul>

      <h2>Terminé <span className="done-badge">v2.2.0</span></h2>
      <ul>
        <li>Migration vers .NET 10 (runtime, CI et publication)</li>
        <li>Assistant interactif amélioré : filtre de liste actif, étapes adaptées au parcours, récapitulatif complet</li>
        <li>Configuration auth / base de données / architecture proposée uniquement pour les web apps .NET</li>
        <li>Choix de l'assistant réellement appliqués à la génération</li>
        <li>Stack fullstack lancée directement depuis l'assistant</li>
        <li>Les outils natifs (<code>dotnet new</code>, <code>npm create</code>, <code>cargo new</code>, <code>flutter create</code>, <code>composer</code>, <code>rails new</code>, <code>mix new</code>) créent eux-mêmes le dossier du projet</li>
        <li>Composition <code>dotnet+react</code> : chaque sous-projet est créé dans son dossier</li>
        <li>Nouvelles commandes : <code>list</code>, <code>stats</code>, <code>ai</code></li>
        <li>Options globales <code>--yes</code>, <code>--no-color</code>, <code>--verbose</code>, <code>--quiet</code></li>
        <li>Sécurité : exécution des processus sans shell, configuration chiffrée, vérification SHA-256 des mises à jour</li>
      </ul>

      <h2>Terminé <span className="done-badge">v2.6.0</span></h2>
      <ul>
        <li>Extension VS Code : commande <code>vscode publish</code> (empaquetage .vsix + publication marketplace)</li>
        <li>Auto-complétion avec suggestions contextuelles (<code>completion --contextual</code>)</li>
        <li>Mode collaboratif : <code>registry share</code> / <code>registry sync</code> (partage de templates entre équipes)</li>
        <li>Interface graphique desktop Tauri (dossier <code>desktop/</code> + commande <code>desktop</code>)</li>
        <li>Nouveaux fournisseurs IA : Llama 3 / Ollama (local)</li>
        <li>Analyseur d'architecture : <code>project architecture</code></li>
        <li>Génération de documentation : <code>docs api|openapi|readme|wiki</code></li>
        <li>Assistant IA contextualisé par le code existant (<code>AIService.AnalyzeExistingProject</code>)</li>
        <li>Documentation technique complète (OpenAPI, README, wiki)</li>
        <li>Détection des templates obsolètes : <code>template outdated</code></li>
        <li>Plugins multi-langages : <code>plugin create --language python|node|dotnet|shell</code></li>
        <li>Architecture microservices : commande <code>microservices</code></li>
        <li>Mise a jour automatique a distance (auto-update en arriere-plan, appliquee au prochain lancement)</li>
      </ul>

      <h2>Prochaine version (v2.7.0)</h2>
      <ul>
        <li>✅ Documentation locale embarquée (<code>scaffold doc</code>) — HTML/CSS/JS consultable hors ligne</li>
        <li>✅ Fix crash TUI (focus.log) — le TUI fonctionne sur Windows</li>
        <li>✅ Tests d'intégration (60 tests passent)</li>
        <li>✅ Templates enrichis (webapi avec Controllers/Services/Models/DTOs)</li>
        <li>✅ Notification OS pour l'auto-update (Windows/macOS/Linux)</li>
        <li>✅ Fallback offline pour <code>vscode publish</code></li>
        <li>⬜ Publication effective du binaire desktop Tauri (Windows, macOS, Linux)</li>
        <li>⬜ Auto-update : rollback complet si binaire corrompu</li>
        <li>⬜ Sync automatique docs ↔ CLI via GitHub Actions (gen:commands)</li>
        <li>⬜ Validation win-arm64 sur runner ARM réel</li>
        <li>⬜ Publication de l'extension VS Code sur le marketplace</li>
      </ul>

      <h2>Idées à long terme</h2>
      <ul>
        <li>Assistant IA contextuel qui analyse votre code existant avant de suggérer un template</li>
        <li>Génération de documentation technique complète (Swagger, README, wiki)</li>
        <li>Détection et mise à jour automatique des templates obsolètes</li>
        <li>Plugins en plusieurs langages (pas seulement shell)</li>
        <li>Support des architectures microservices avec génération de code de communication</li>
      </ul>

      <h2>Terminé <span className="done-badge">v2.1.0</span></h2>
      <ul>
        <li>Assistant interactif type Vite pour <code>scaffold new</code> (4 étapes, validation, résumé, spinner)</li>
        <li>Message post-génération adapté au template (npm run dev, cargo run, flutter run…)</li>
        <li>Correction bugs : --fav, parsing JSON, stack wizard, fallback code 42</li>
        <li>40+ commandes couvrant tout le cycle de vie d'un projet</li>
        <li>Compilation AOT en binaire natif ~12 MB</li>
        <li>Auto-update intégré avec détection de plateforme</li>
        <li>Déploiement multi-cible (Vercel, Railway, Docker, GitHub Pages)</li>
        <li>IA intégrée (OpenAI, Claude, Gemini, Grok)</li>
        <li>Plugins shell extensibles avec structure plugin.json</li>
        <li>Registry de templates avec recherche et installation</li>
        <li>Workspace monorepo (npm, dotnet, cargo)</li>
        <li>7 plateformes supportées</li>
        <li>Auto-complétion shell (bash, zsh, fish, powershell)</li>
        <li>Site de documentation complet avec 18 pages</li>
        <li>Génération de marketplace statique</li>
        <li>Génération d'extensions VS Code</li>
        <li>Homebrew tap et Scoop bucket officiels (SHA-256 vérifiés)</li>
      </ul>

      <p>Une suggestion ? Envoyez un email à <a href="mailto:koffilevis21@gmail.com">koffilevis21@gmail.com</a> ou ouvrez une <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI/issues" target="_blank" rel="noopener noreferrer">issue GitHub</a>.</p>
    </div>
  )
}
