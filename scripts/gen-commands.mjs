// Genere src/data/commands.ts depuis la sortie JSON de `scaffold commands --json`.
// Usage : scaffold commands --json > commands.json && node scripts/gen-commands.mjs
import fs from 'node:fs';

const input = process.argv[2] || 'commands.json';
let text = fs.readFileSync(input, 'utf8');
if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
const raw = JSON.parse(text);

const categoryMap = {
  new: 'Génération de projets', create: 'Génération de projets', add: 'Commandes additionnelles',
  generate: 'Génération de projets', template: 'Templates & Registry', stack: 'Génération de projets',
  workspace: 'Génération de projets', init: 'DevOps & Déploiement',
  deploy: 'DevOps & Déploiement', docker: 'DevOps & Déploiement', github: 'DevOps & Déploiement',
  ci: 'Commandes additionnelles', env: 'DevOps & Déploiement',
  build: 'Cycle de vie du projet', test: 'Cycle de vie du projet', run: 'Cycle de vie du projet',
  clean: 'Cycle de vie du projet', lint: 'Cycle de vie du projet', format: 'Cycle de vie du projet',
  'update-deps': 'Cycle de vie du projet', info: 'Cycle de vie du projet',
  registry: 'Templates & Registry', search: 'Templates & Registry', compare: 'Templates & Registry',
  migrate: 'Templates & Registry', audit: 'Templates & Registry', store: 'Templates & Registry',
  batch: 'Automatisation', watch: 'Automatisation',
  suggest: 'Intelligence Artificielle', explain: 'Intelligence Artificielle', fix: 'Intelligence Artificielle',
  ai: 'Utilitaires',
  config: 'Configuration', doctor: 'Configuration', project: 'Configuration', data: 'Commandes additionnelles',
  vscode: 'Extensions & Plugins', plugin: 'Extensions & Plugins',
  version: 'Utilitaires', upgrade: 'Utilitaires', completion: 'Utilitaires', license: 'Utilitaires',
  ui: 'Utilitaires', tui: 'Utilitaires', list: 'Utilitaires', stats: 'Utilitaires',
  bug: 'Utilitaires', docs: 'Utilitaires', microservices: 'Génération de projets',
  desktop: 'Utilitaires', commands: 'Utilitaires',
};

function genExamples(e) {
  const p = e.path;
  const ex = [`scaffold ${p}`];
  // Add a second example with common flags if present
  const hasName = e.parameters.some(x => x.token === '--name');
  const hasOutput = e.parameters.some(x => x.token === '--output');
  if (hasName && hasOutput) ex.push(`scaffold ${p} --name=mon-projet --output=./out`);
  else if (hasName) ex.push(`scaffold ${p} --name=mon-projet`);
  // Specific known examples
  const known = {
    'new': ['scaffold new', 'scaffold new --template webapi --name=mon-api --db postgresql --docker'],
    'new --template': null,
    'stack': ['scaffold stack --name mon-app --frontend react --backend webapi --db postgres'],
    'microservices': ['scaffold microservices --name ms-app --services users,orders,payments --gateway yarp --broker rabbitmq'],
    'docs': ['scaffold docs api', 'scaffold docs openapi'],
    'project architecture': ['scaffold project architecture'],
    'template outdated': ['scaffold template outdated'],
    'vscode publish': ['scaffold vscode publish --package-only', 'scaffold vscode publish --token <PAT>'],
    'completion': ['scaffold completion bash', 'scaffold completion powershell --contextual'],
    'registry share': ['scaffold registry share', 'scaffold registry sync'],
    'ai ask': ['scaffold ai ask "Comment ajouter JWT ?"'],
    'suggest': ['scaffold suggest "api rest en python"'],
    'explain': ['scaffold explain "dependency injection"'],
    'fix': ['scaffold fix "CS1061: does not contain a definition"'],
    'docker': ['scaffold docker --type api', 'scaffold docker --type full'],
    'deploy': ['scaffold deploy --target vercel --prod'],
    'ci': ['scaffold ci --provider github --language dotnet'],
    'github': ['scaffold github actions --language dotnet'],
    'env': ['scaffold env --type api'],
    'init': ['scaffold init'],
    'migrate': ['scaffold migrate webapi blazor --path=./mon-projet'],
    'compare': ['scaffold compare vite next'],
    'search': ['scaffold search "react"'],
    'config': ['scaffold config set provider openai', 'scaffold config set apiKey sk-xxxxx'],
    'template from-dir': ['scaffold template from-dir ./mon-projet --name mon-template'],
    'plugin create': ['scaffold plugin create mon-plugin --language python'],
    'license': ['scaffold license mit'],
    'completion': ['scaffold completion bash'],
  };
  if (known[p]) return known[p];
  return ex;
}

const groups = new Map();
for (const e of raw) {
  const head = e.path.split(' ')[0];
  const cat = categoryMap[head] || 'Commandes additionnelles';
  if (!groups.has(cat)) groups.set(cat, []);
  groups.get(cat).push(e);
}

const out = [];
for (const [category, entries] of groups) {
  out.push({
    category,
    commands: entries.map(e => ({
      search: e.path + ' ' + (e.description || ''),
      syntax: e.path + (e.parameters.length ? ' ' + e.parameters.map(p => p.token).join(' ') : ''),
      description: e.description || '',
      badge: category.toLowerCase().replace(/[^a-z]/g, '').slice(0, 12) || 'cmd',
      options: e.parameters.map(p => ({ flag: p.token, desc: p.description || '' })),
      examples: genExamples(e),
    })),
  });
}

const ts = `// Auto-généré par scripts/gen-commands.mjs — ne pas éditer à la main.\n` +
  `export interface CommandOption { flag: string; desc: string; }\n` +
  `export interface CommandEntry { search: string; syntax: string; description: string; badge: string; options: CommandOption[]; examples: string[]; }\n` +
  `export interface CommandCategory { category: string; commands: CommandEntry[]; }\n` +
  `export const commands: CommandCategory[] = ${JSON.stringify(out, null, 2)};\n`;

fs.writeFileSync('src/data/commands.ts', ts);
console.log('Écrit src/data/commands.ts (' + raw.length + ' commandes)');
