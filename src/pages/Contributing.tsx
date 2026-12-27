import ContactForm from '../components/ContactForm'

export default function Contributing() {
  return (
    <div className="page-content">
      <h1>Contribuer</h1>
      <p className="lead">Scaffolder est un projet open source. Toute contribution est la bienvenue.</p>

      <h2>Prerequis</h2>
      <ul>
        <li>.NET 10 SDK installe</li>
        <li>Git</li>
        <li>Un editeur de code (VS Code, Rider, Visual Studio)</li>
        <li>Un compte GitHub</li>
      </ul>

      <h2>Etapes</h2>

      <h3>1. Cloner le depot</h3>
      <pre><code>git clone https://github.com/akaletekoffilevis/Scaffolder-CLI.git</code></pre>
      <pre><code>cd Scaffolder-CLI</code></pre>

      <h3>2. Restaurer et compiler</h3>
      <pre><code>dotnet restore</code></pre>
      <pre><code>dotnet build Scaffolder/Scaffolder.csproj -c Release</code></pre>

      <h3>3. Lancer les tests</h3>
      <pre><code>dotnet test Scaffolder.Tests/Scaffolder.Tests.csproj</code></pre>

      <h2>Branching model</h2>
      <ul>
        <li><strong>main</strong> : production. Les PR sont mergees ici apres review.</li>
        <li><strong>feat/xxx</strong> : nouvelles fonctionnalites.</li>
        <li><strong>fix/xxx</strong> : correctifs de bugs.</li>
        <li><strong>docs/xxx</strong> : documentation uniquement.</li>
        <li><strong>refactor/xxx</strong> : refactoring sans changement fonctionnel.</li>
      </ul>

      <h2>Conventions pour les PR</h2>
      <ul>
        <li>Creez une branche depuis main avec un nom explicite</li>
        <li>Ecrivez des messages de commit clairs</li>
        <li>Ajoutez ou mettez a jour les tests pour vos changements</li>
        <li>Verifiez que tous les tests passent (dotnet test)</li>
        <li>Suivez le style de code existant (.NET, nullable active, implicit usings)</li>
        <li>Une PR = une fonctionnalite ou un correctif</li>
        <li>Referencez les issues concernees (ex: Fixes #42)</li>
      </ul>

      <h2>Types de contributions</h2>
      <ul>
        <li><strong>Code :</strong> Nouvelles commandes, ameliorations, correctifs</li>
        <li><strong>Templates :</strong> Nouveaux templates pour n'importe quel langage</li>
        <li><strong>Documentation :</strong> README, site web, messages d'aide</li>
        <li><strong>Plugins :</strong> Plugins shell, Python, Node ou C#</li>
        <li><strong>Tests :</strong> Tests unitaires et d'integration</li>
        <li><strong>IA :</strong> Amelioration des prompts et modeles supportes</li>
      </ul>

      <h2>Synchronisation docs</h2>
      <p>Le catalogue des commandes est auto-genere depuis le CLI :</p>
      <pre><code>cd Scaffolder && dotnet build -c Release</code></pre>
      <pre><code>./bin/Release/net10.0/scaffold commands --json &gt; ../scaffold-docs/commands.json</code></pre>
      <pre><code>cd ../scaffold-docs && npm run gen:commands</code></pre>

      <h2>Signaler un bug</h2>
      <p>Vous pouvez signaler un bug directement depuis la CLI :</p>
      <pre><code>scaffold bug "description du bug"</code></pre>

      <h2>Contact</h2>
      <p>Une question sur la contribution ? Ecrivez-moi directement :</p>
      <ContactForm />
      <p>Ou ouvrez une <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI/discussions" target="_blank" rel="noopener noreferrer">discussion GitHub</a>.</p>
      <p>Merci de contribuer a Scaffolder !</p>
    </div>
  )
}
