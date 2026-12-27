import ContactForm from '../components/ContactForm'

export default function About() {
  return (
    <div className="page-content">
      <h1>À propos</h1>
      <p className="lead">
        Scaffolder est un CLI universel multi-langage conçu pour générer, gérer
        et déployer des projets de développement dans tous les langages et frameworks.
      </p>

      <h2>Vision</h2>
      <p>
        L'objectif est de fournir une expérience unifiée pour initialiser un projet,
        quel que soit l'écosystème choisi. Avec plus de 107 commandes couvrant tout le
        cycle de vie d'un projet — de la génération au déploiement en passant par le
        build, les tests, Docker, GitHub, l'IA et les plugins — Scaffolder se veut
        le couteau suisse du développeur.
      </p>

      <h2>Technologies</h2>
      <table>
        <tbody>
          <tr><td>Runtime</td><td>.NET 10</td></tr>
          <tr><td>CLI Framework</td><td>System.CommandLine 2.0.8</td></tr>
          <tr><td>Compilation</td><td>AOT (Ahead-of-Time) — binaire natif, pas de runtime requis</td></tr>
          <tr><td>Taille</td><td>~17 MB</td></tr>
          <tr><td>Plateformes</td><td>Linux (x64, musl-x64, arm64), macOS (Intel, Apple Silicon), Windows (x64, x86, arm64)</td></tr>
          <tr><td>IA intégrée</td><td>OpenAI, Claude, Gemini, Grok, Mistral, DeepSeek, Llama/Ollama</td></tr>
          <tr><td>Site de documentation</td><td>React + Vite + TypeScript</td></tr>
          <tr><td>Licence</td><td>MIT</td></tr>
          <tr><td>Version actuelle</td><td>v2.6.0</td></tr>
        </tbody>
      </table>

      <h2>Pourquoi "Scaffolder" ?</h2>
      <p>
        Le terme "scaffold" (échafaudage en anglais) fait référence à la structure
        temporaire utilisée pour construire un bâtiment. De la même manière, Scaffolder
        fournit la structure initiale de votre projet — l'échafaudage — sur laquelle
        vous construisez votre application.
      </p>

      <h2>Auteur</h2>
      <p>Développé par <strong>Koffi Lévis Akalete</strong>.</p>
      <p>Contact : <a href="mailto:koffilevis21@gmail.com">koffilevis21@gmail.com</a></p>
      <p>Projet open source sur <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI" target="_blank" rel="noopener noreferrer">GitHub</a>.</p>
      <p>Documentation : <a href="https://scaffolder-cli.vercel.app" target="_blank" rel="noopener noreferrer">scaffolder-cli.vercel.app</a></p>

      <h2>Me contacter</h2>
      <p>Une question, une suggestion, une collaboration ? Écrivez-moi directement :</p>
      <ContactForm />
    </div>
  )
}
