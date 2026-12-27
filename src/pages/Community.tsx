import { Link } from 'react-router-dom'
import ContactForm from '../components/ContactForm'

export default function Community() {
  return (
    <div className="page-content">
      <h1>Communauté</h1>
      <p className="lead">
        Rejoignez la communauté Scaffolder et contribuez au projet.
      </p>

      <h2>Où nous trouver</h2>
      <div className="grid grid-2">
        <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI" target="_blank" rel="noopener noreferrer" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3>Dépôt GitHub</h3>
          <p>Code source, releases et documentation technique.</p>
        </a>
        <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI/issues" target="_blank" rel="noopener noreferrer" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3>Issues</h3>
          <p>Signalez des bugs, proposez des fonctionnalités.</p>
        </a>
        <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI/discussions" target="_blank" rel="noopener noreferrer" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3>Discussions</h3>
          <p>Posez des questions, partagez vos projets.</p>
        </a>
        <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3>Guide de contribution</h3>
          <p>Comment contribuer : code, documentation, templates, plugins.</p>
        </a>
      </div>

      <h2>Comment contribuer</h2>
      <ul>
        <li><strong>Signaler des bugs</strong> : ouvrez une issue GitHub avec le maximum de contexte.</li>
        <li><strong>Proposer des fonctionnalités</strong> : décrivez votre idée dans les discussions.</li>
        <li><strong>Améliorer la documentation</strong> : corrigez des fautes, ajoutez des exemples.</li>
        <li><strong>Créer des templates</strong> : partagez vos templates de projet.</li>
        <li><strong>Développer des plugins</strong> : créez des plugins shell, Python, Node ou C#.</li>
        <li><strong>Partager</strong> : parlez de Scaffolder autour de vous.</li>
      </ul>

      <h2>Code de conduite</h2>
      <ul>
        <li>Soyez respectueux et inclusif dans vos échanges.</li>
        <li>Cherchez dans les issues existantes avant d'en ouvrir une nouvelle.</li>
        <li>Fournissez un maximum de contexte dans vos rapports de bug.</li>
        <li>Les attaques personnelles et le harcèlement ne sont pas tolérés.</li>
      </ul>

      <h2>Contact</h2>
      <p>Pour toute question, suggestion ou rapport de bug :</p>
      <ul>
        <li>Ouvrir une <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI/issues" target="_blank" rel="noopener noreferrer">issue GitHub</a></li>
        <li>Rejoindre les <a href="https://github.com/akaletekoffilevis/Scaffolder-CLI/discussions" target="_blank" rel="noopener noreferrer">discussions GitHub</a></li>
        <li>Utiliser la commande <code>scaffold bug</code> dans le terminal</li>
        <li>Écrire directement via le formulaire ci-dessous</li>
      </ul>

      <ContactForm />

      <p style={{ marginTop: 24 }}><Link to="/contributing">Envie de contribuer ? Consultez notre guide.</Link></p>
    </div>
  )
}
