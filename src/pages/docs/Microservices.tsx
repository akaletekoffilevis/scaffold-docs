import { Link } from 'react-router-dom'

export default function Microservices() {
  return (
    <div className="page-content">
      <h1>Architecture microservices</h1>
      <p className="lead">
        Générez une architecture microservices complète avec services, gateway, broker de messages et contrats partagés.
      </p>

      <h2>Commande</h2>
      <pre><code>{`scaffold microservices --name <nom> --services <svc1,svc2,...> --gateway <yarp|nginx|none> --broker <rabbitmq|kafka|none> --output <dossier>`}</code></pre>

      <h2>Exemple</h2>
      <pre><code>scaffold microservices --name ms-app --services users,orders,payments --gateway yarp --broker rabbitmq</code></pre>

      <h2>Structure générée</h2>
      <ul>
        <li><code>services/</code> — un dossier par service (template webapi + client HTTP inter-services).</li>
        <li><code>shared/Contracts/</code> — projet .NET partagé (événements, DTOs).</li>
        <li><code>gateway/</code> — API gateway (YARP ou nginx).</li>
        <li><code>docker/</code> — docker-compose avec le broker.</li>
        <li><code>README.md</code> — documentation de la stack.</li>
      </ul>

      <h2>Code de communication inter-services</h2>
      <p>Chaque service reçoit un <code>ServiceClient.cs</code> avec des méthodes <code>GetAsync</code> et <code>PostAsync</code> pour appeler les autres services via HTTP.</p>

      <h2>Broker de messages</h2>
      <table>
        <thead><tr><th>Broker</th><th>Image</th><th>Ports</th></tr></thead>
        <tbody>
          <tr><td>rabbitmq</td><td>rabbitmq:3-management-alpine</td><td>5672, 15672</td></tr>
          <tr><td>kafka</td><td>bitnami/kafka</td><td>9092</td></tr>
          <tr><td>none</td><td>—</td><td>—</td></tr>
        </tbody>
      </table>

      <h2>Démarrage</h2>
      <pre><code>{`cd ms-app
docker compose -f docker/docker-compose.yml up -d`}</code></pre>

      <p style={{ marginTop: 32 }}>
        <Link to="/docs/workspace">→ Workspace</Link>
      </p>
    </div>
  )
}