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
      examples: [`scaffold ${e.path}`],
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
