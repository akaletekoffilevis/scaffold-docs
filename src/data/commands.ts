// Auto-généré par scripts/gen-commands.mjs — ne pas éditer à la main.
export interface CommandOption { flag: string; desc: string; }
export interface CommandEntry { search: string; syntax: string; description: string; badge: string; options: CommandOption[]; examples: string[]; }
export interface CommandCategory { category: string; commands: CommandEntry[]; }
export const commands: CommandCategory[] = [
  {
    "category": "Commandes additionnelles",
    "commands": [
      {
        "search": "add Genere un composant individuel dans le projet courant",
        "syntax": "add <type> <name> --output --dry-run --list",
        "description": "Genere un composant individuel dans le projet courant",
        "badge": "commandesadd",
        "options": [
          {
            "flag": "<type>",
            "desc": "Type de composant (voir --list pour la liste selon le projet)"
          },
          {
            "flag": "<name>",
            "desc": "Nom du composant"
          },
          {
            "flag": "--output",
            "desc": "Dossier cible (defaut: detection auto)"
          },
          {
            "flag": "--dry-run",
            "desc": "Previsualisation sans generer"
          },
          {
            "flag": "--list",
            "desc": "Liste les types de composants supportes pour ce projet"
          }
        ],
        "examples": [
          "scaffold add"
        ]
      },
      {
        "search": "ci Genere des fichiers CI/CD (GitHub Actions, GitLab CI, Jenkins)",
        "syntax": "ci --provider --language --output",
        "description": "Genere des fichiers CI/CD (GitHub Actions, GitLab CI, Jenkins)",
        "badge": "commandesadd",
        "options": [
          {
            "flag": "--provider",
            "desc": "Fournisseur CI (github, gitlab, jenkins)"
          },
          {
            "flag": "--language",
            "desc": "Langage du projet (auto-detecte si omis)"
          },
          {
            "flag": "--output",
            "desc": "Dossier de sortie"
          }
        ],
        "examples": [
          "scaffold ci --provider github --language dotnet"
        ]
      },
      {
        "search": "data Gere la base de donnees chiffree locale",
        "syntax": "data",
        "description": "Gere la base de donnees chiffree locale",
        "badge": "commandesadd",
        "options": [],
        "examples": [
          "scaffold data"
        ]
      },
      {
        "search": "data export Exporte la base en JSON lisible",
        "syntax": "data export <file>",
        "description": "Exporte la base en JSON lisible",
        "badge": "commandesadd",
        "options": [
          {
            "flag": "<file>",
            "desc": ""
          }
        ],
        "examples": [
          "scaffold data export"
        ]
      },
      {
        "search": "data get Lit une valeur de la base",
        "syntax": "data get <section> <key>",
        "description": "Lit une valeur de la base",
        "badge": "commandesadd",
        "options": [
          {
            "flag": "<section>",
            "desc": ""
          },
          {
            "flag": "<key>",
            "desc": ""
          }
        ],
        "examples": [
          "scaffold data get"
        ]
      },
      {
        "search": "data import Importe une base depuis un JSON",
        "syntax": "data import <file>",
        "description": "Importe une base depuis un JSON",
        "badge": "commandesadd",
        "options": [
          {
            "flag": "<file>",
            "desc": "Fichier JSON a importer"
          }
        ],
        "examples": [
          "scaffold data import"
        ]
      },
      {
        "search": "data reset Reinitialise la base (supprime toutes les donnees)",
        "syntax": "data reset",
        "description": "Reinitialise la base (supprime toutes les donnees)",
        "badge": "commandesadd",
        "options": [],
        "examples": [
          "scaffold data reset"
        ]
      },
      {
        "search": "data sections Liste les sections disponibles",
        "syntax": "data sections",
        "description": "Liste les sections disponibles",
        "badge": "commandesadd",
        "options": [],
        "examples": [
          "scaffold data sections"
        ]
      },
      {
        "search": "data set Ecrit une valeur dans la base",
        "syntax": "data set <section> <key> <value>",
        "description": "Ecrit une valeur dans la base",
        "badge": "commandesadd",
        "options": [
          {
            "flag": "<section>",
            "desc": ""
          },
          {
            "flag": "<key>",
            "desc": ""
          },
          {
            "flag": "<value>",
            "desc": ""
          }
        ],
        "examples": [
          "scaffold data set"
        ]
      },
      {
        "search": "data status Affiche l'etat de la base",
        "syntax": "data status",
        "description": "Affiche l'etat de la base",
        "badge": "commandesadd",
        "options": [],
        "examples": [
          "scaffold data status"
        ]
      }
    ]
  },
  {
    "category": "Utilitaires",
    "commands": [
      {
        "search": "ai Utilise l'assistant IA configure (ou le mode hors ligne)",
        "syntax": "ai",
        "description": "Utilise l'assistant IA configure (ou le mode hors ligne)",
        "badge": "utilitaires",
        "options": [],
        "examples": [
          "scaffold ai"
        ]
      },
      {
        "search": "ai ask Pose une question a l'assistant",
        "syntax": "ai ask <prompt> --max-tokens",
        "description": "Pose une question a l'assistant",
        "badge": "utilitaires",
        "options": [
          {
            "flag": "<prompt>",
            "desc": "Question a poser"
          },
          {
            "flag": "--max-tokens",
            "desc": "Nombre maximum de tokens en reponse"
          }
        ],
        "examples": [
          "scaffold ai ask \"Comment ajouter JWT ?\""
        ]
      },
      {
        "search": "ai explain Explique un concept",
        "syntax": "ai explain <concept>",
        "description": "Explique un concept",
        "badge": "utilitaires",
        "options": [
          {
            "flag": "<concept>",
            "desc": "Concept a expliquer"
          }
        ],
        "examples": [
          "scaffold ai explain"
        ]
      },
      {
        "search": "ai fix Propose une solution pour une erreur",
        "syntax": "ai fix <error>",
        "description": "Propose une solution pour une erreur",
        "badge": "utilitaires",
        "options": [
          {
            "flag": "<error>",
            "desc": "Message d'erreur"
          }
        ],
        "examples": [
          "scaffold ai fix"
        ]
      },
      {
        "search": "ai models Liste les modeles par defaut par fournisseur",
        "syntax": "ai models",
        "description": "Liste les modeles par defaut par fournisseur",
        "badge": "utilitaires",
        "options": [],
        "examples": [
          "scaffold ai models"
        ]
      },
      {
        "search": "ai status Affiche la configuration IA",
        "syntax": "ai status",
        "description": "Affiche la configuration IA",
        "badge": "utilitaires",
        "options": [],
        "examples": [
          "scaffold ai status"
        ]
      },
      {
        "search": "ai suggest Suggere un template a partir de mots-cles",
        "syntax": "ai suggest <keywords>",
        "description": "Suggere un template a partir de mots-cles",
        "badge": "utilitaires",
        "options": [
          {
            "flag": "<keywords>",
            "desc": "Mots-cles (ex: api rest python)"
          }
        ],
        "examples": [
          "scaffold ai suggest"
        ]
      },
      {
        "search": "ai test Verifie que la cle API fonctionne",
        "syntax": "ai test",
        "description": "Verifie que la cle API fonctionne",
        "badge": "utilitaires",
        "options": [],
        "examples": [
          "scaffold ai test"
        ]
      },
      {
        "search": "commands Affiche toutes les commandes du CLI (catalogue auto)",
        "syntax": "commands --json",
        "description": "Affiche toutes les commandes du CLI (catalogue auto)",
        "badge": "utilitaires",
        "options": [
          {
            "flag": "--json",
            "desc": "Sortie JSON (pour scripts/docs)"
          }
        ],
        "examples": [
          "scaffold commands"
        ]
      },
      {
        "search": "completion Genere les scripts d'auto-completion pour le shell",
        "syntax": "completion <shell> --contextual",
        "description": "Genere les scripts d'auto-completion pour le shell",
        "badge": "utilitaires",
        "options": [
          {
            "flag": "<shell>",
            "desc": "Shell (bash, zsh, fish, powershell)"
          },
          {
            "flag": "--contextual",
            "desc": "Active les suggestions contextuelles (templates, outils installes)"
          }
        ],
        "examples": [
          "scaffold completion bash"
        ]
      },
      {
        "search": "desktop Lance l'interface graphique desktop (Tauri) si disponible",
        "syntax": "desktop",
        "description": "Lance l'interface graphique desktop (Tauri) si disponible",
        "badge": "utilitaires",
        "options": [],
        "examples": [
          "scaffold desktop"
        ]
      },
      {
        "search": "docs Genere de la documentation (API, README, wiki)",
        "syntax": "docs",
        "description": "Genere de la documentation (API, README, wiki)",
        "badge": "utilitaires",
        "options": [],
        "examples": [
          "scaffold docs api",
          "scaffold docs openapi"
        ]
      },
      {
        "search": "docs api Genere une documentation API (Markdown) depuis le code",
        "syntax": "docs api",
        "description": "Genere une documentation API (Markdown) depuis le code",
        "badge": "utilitaires",
        "options": [],
        "examples": [
          "scaffold docs api"
        ]
      },
      {
        "search": "docs openapi Genere un squelette OpenAPI/Swagger (openapi.yaml)",
        "syntax": "docs openapi",
        "description": "Genere un squelette OpenAPI/Swagger (openapi.yaml)",
        "badge": "utilitaires",
        "options": [],
        "examples": [
          "scaffold docs openapi"
        ]
      },
      {
        "search": "docs readme Genere un README.md squelette",
        "syntax": "docs readme",
        "description": "Genere un README.md squelette",
        "badge": "utilitaires",
        "options": [],
        "examples": [
          "scaffold docs readme"
        ]
      },
      {
        "search": "docs wiki Genere un wiki technique (dossier docs/)",
        "syntax": "docs wiki",
        "description": "Genere un wiki technique (dossier docs/)",
        "badge": "utilitaires",
        "options": [],
        "examples": [
          "scaffold docs wiki"
        ]
      },
      {
        "search": "license Genere un fichier de licence",
        "syntax": "license <type> --author --year --output",
        "description": "Genere un fichier de licence",
        "badge": "utilitaires",
        "options": [
          {
            "flag": "<type>",
            "desc": "Type de licence (mit, apache, gpl3, bsd2, isc, unlicense)"
          },
          {
            "flag": "--author",
            "desc": "Nom du titulaire du copyright"
          },
          {
            "flag": "--year",
            "desc": "Annee du copyright"
          },
          {
            "flag": "--output",
            "desc": "Dossier de sortie (defaut: dossier courant)"
          }
        ],
        "examples": [
          "scaffold license mit"
        ]
      },
      {
        "search": "list Liste les templates disponibles",
        "syntax": "list --json --available",
        "description": "Liste les templates disponibles",
        "badge": "utilitaires",
        "options": [
          {
            "flag": "--json",
            "desc": "Sortie JSON (pour scripts)"
          },
          {
            "flag": "--available",
            "desc": "N'affiche que les templates dont l'outil est installe"
          }
        ],
        "examples": [
          "scaffold list"
        ]
      },
      {
        "search": "stats Affiche les statistiques d'utilisation locales",
        "syntax": "stats --json --limit",
        "description": "Affiche les statistiques d'utilisation locales",
        "badge": "utilitaires",
        "options": [
          {
            "flag": "--json",
            "desc": "Sortie JSON"
          },
          {
            "flag": "--limit",
            "desc": "Nombre d'entrees d'historique a afficher"
          }
        ],
        "examples": [
          "scaffold stats"
        ]
      },
      {
        "search": "version Affiche la version de Scaffolder",
        "syntax": "version",
        "description": "Affiche la version de Scaffolder",
        "badge": "utilitaires",
        "options": [],
        "examples": [
          "scaffold version"
        ]
      }
    ]
  },
  {
    "category": "Templates & Registry",
    "commands": [
      {
        "search": "audit Audite la sécurité d'un template ou projet",
        "syntax": "audit <template>",
        "description": "Audite la sécurité d'un template ou projet",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<template>",
            "desc": "Template ou dossier à auditer"
          }
        ],
        "examples": [
          "scaffold audit"
        ]
      },
      {
        "search": "compare Compare deux templates cote-a-cote",
        "syntax": "compare <template1> <template2>",
        "description": "Compare deux templates cote-a-cote",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<template1>",
            "desc": "Premier template"
          },
          {
            "flag": "<template2>",
            "desc": "Second template"
          }
        ],
        "examples": [
          "scaffold compare vite next"
        ]
      },
      {
        "search": "migrate Migre un projet d'un template a un autre",
        "syntax": "migrate <from> <to> --path",
        "description": "Migre un projet d'un template a un autre",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<from>",
            "desc": "Template source (ex: express)"
          },
          {
            "flag": "<to>",
            "desc": "Template destination (ex: fastify)"
          },
          {
            "flag": "--path",
            "desc": "Chemin du projet a migrer"
          }
        ],
        "examples": [
          "scaffold migrate webapi blazor --path=./mon-projet"
        ]
      },
      {
        "search": "registry Recherche et installe des templates depuis le registry",
        "syntax": "registry",
        "description": "Recherche et installe des templates depuis le registry",
        "badge": "templatesreg",
        "options": [],
        "examples": [
          "scaffold registry"
        ]
      },
      {
        "search": "registry community Liste les templates communautaires disponibles",
        "syntax": "registry community",
        "description": "Liste les templates communautaires disponibles",
        "badge": "templatesreg",
        "options": [],
        "examples": [
          "scaffold registry community"
        ]
      },
      {
        "search": "registry graph Affiche le graphe de dependances des templates",
        "syntax": "registry graph",
        "description": "Affiche le graphe de dependances des templates",
        "badge": "templatesreg",
        "options": [],
        "examples": [
          "scaffold registry graph"
        ]
      },
      {
        "search": "registry install Installe un template depuis le registry",
        "syntax": "registry install <template>",
        "description": "Installe un template depuis le registry",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<template>",
            "desc": "Nom du template"
          }
        ],
        "examples": [
          "scaffold registry install"
        ]
      },
      {
        "search": "registry list Liste les templates installes",
        "syntax": "registry list",
        "description": "Liste les templates installes",
        "badge": "templatesreg",
        "options": [],
        "examples": [
          "scaffold registry list"
        ]
      },
      {
        "search": "registry search Cherche un template dans le registry",
        "syntax": "registry search <query>",
        "description": "Cherche un template dans le registry",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<query>",
            "desc": "Terme de recherche (ex: api, react, rust)"
          }
        ],
        "examples": [
          "scaffold registry search"
        ]
      },
      {
        "search": "registry share Partage les templates locaux avec l'équipe (git push vers le registry d'équipe)",
        "syntax": "registry share --repo",
        "description": "Partage les templates locaux avec l'équipe (git push vers le registry d'équipe)",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "--repo",
            "desc": "URL ou chemin du repo d'équipe (defaut : config teamRegistry)"
          }
        ],
        "examples": [
          "scaffold registry share",
          "scaffold registry sync"
        ]
      },
      {
        "search": "registry sync Synchronise les templates depuis le registry d'équipe (git pull)",
        "syntax": "registry sync --repo",
        "description": "Synchronise les templates depuis le registry d'équipe (git pull)",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "--repo",
            "desc": "URL ou chemin du repo d'équipe (defaut : config teamRegistry)"
          }
        ],
        "examples": [
          "scaffold registry sync"
        ]
      },
      {
        "search": "search Recherche des templates dans le registry",
        "syntax": "search <query> --trending --new --similar --tag",
        "description": "Recherche des templates dans le registry",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<query>",
            "desc": "Terme de recherche"
          },
          {
            "flag": "--trending",
            "desc": "Templates populaires de la semaine"
          },
          {
            "flag": "--new",
            "desc": "Templates recents"
          },
          {
            "flag": "--similar",
            "desc": "Templates similaires a un existant"
          },
          {
            "flag": "--tag",
            "desc": "Filtre par tag (api, frontend, mobile, cli)"
          }
        ],
        "examples": [
          "scaffold search \"react\""
        ]
      },
      {
        "search": "store Genere un site web statique pour le marketplace de templates",
        "syntax": "store --output --publish",
        "description": "Genere un site web statique pour le marketplace de templates",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "--output",
            "desc": "Dossier de sortie du site"
          },
          {
            "flag": "--publish",
            "desc": "Publie sur GitHub Pages apres generation"
          }
        ],
        "examples": [
          "scaffold store"
        ]
      },
      {
        "search": "template Gère les templates de projet",
        "syntax": "template",
        "description": "Gère les templates de projet",
        "badge": "templatesreg",
        "options": [],
        "examples": [
          "scaffold template"
        ]
      },
      {
        "search": "template deps Affiche les dependances d'un template",
        "syntax": "template deps <template>",
        "description": "Affiche les dependances d'un template",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<template>",
            "desc": "Nom du template"
          }
        ],
        "examples": [
          "scaffold template deps"
        ]
      },
      {
        "search": "template from-dir Cree un template depuis un dossier existant (reverse scaffold)",
        "syntax": "template from-dir <path> --name",
        "description": "Cree un template depuis un dossier existant (reverse scaffold)",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<path>",
            "desc": "Dossier a analyser"
          },
          {
            "flag": "--name",
            "desc": "Nom du template"
          }
        ],
        "examples": [
          "scaffold template from-dir ./mon-projet --name mon-template"
        ]
      },
      {
        "search": "template history Affiche l'historique des versions d'un template",
        "syntax": "template history <template>",
        "description": "Affiche l'historique des versions d'un template",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<template>",
            "desc": "Nom du template"
          }
        ],
        "examples": [
          "scaffold template history"
        ]
      },
      {
        "search": "template lock Verrouille un template a une version exacte",
        "syntax": "template lock <template> <version>",
        "description": "Verrouille un template a une version exacte",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<template>",
            "desc": "Nom du template"
          },
          {
            "flag": "<version>",
            "desc": "Version (ex: 1.2.3)"
          }
        ],
        "examples": [
          "scaffold template lock"
        ]
      },
      {
        "search": "template outdated Detecte les templates obsoletes et propose une mise a jour",
        "syntax": "template outdated",
        "description": "Detecte les templates obsoletes et propose une mise a jour",
        "badge": "templatesreg",
        "options": [],
        "examples": [
          "scaffold template outdated"
        ]
      },
      {
        "search": "template publish Publie un template local sur le registry",
        "syntax": "template publish <path> --name --description --tags --remote",
        "description": "Publie un template local sur le registry",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<path>",
            "desc": "Chemin du dossier template"
          },
          {
            "flag": "--name",
            "desc": "Nom du template"
          },
          {
            "flag": "--description",
            "desc": "Description du template"
          },
          {
            "flag": "--tags",
            "desc": "Tags"
          },
          {
            "flag": "--remote",
            "desc": "Publie sur le registry distant (si configuré)"
          }
        ],
        "examples": [
          "scaffold template publish",
          "scaffold template publish --name=mon-projet"
        ]
      },
      {
        "search": "template stats Affiche les statistiques d'utilisation d'un template",
        "syntax": "template stats <template>",
        "description": "Affiche les statistiques d'utilisation d'un template",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<template>",
            "desc": "Nom du template"
          }
        ],
        "examples": [
          "scaffold template stats"
        ]
      },
      {
        "search": "template unlock Déverrouille un template",
        "syntax": "template unlock <template>",
        "description": "Déverrouille un template",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<template>",
            "desc": "Nom du template"
          }
        ],
        "examples": [
          "scaffold template unlock"
        ]
      },
      {
        "search": "template validate Valide la structure d'un template local",
        "syntax": "template validate <path>",
        "description": "Valide la structure d'un template local",
        "badge": "templatesreg",
        "options": [
          {
            "flag": "<path>",
            "desc": "Chemin du dossier template"
          }
        ],
        "examples": [
          "scaffold template validate"
        ]
      }
    ]
  },
  {
    "category": "Automatisation",
    "commands": [
      {
        "search": "batch Genere plusieurs projets depuis un fichier YAML",
        "syntax": "batch <file>",
        "description": "Genere plusieurs projets depuis un fichier YAML",
        "badge": "automatisati",
        "options": [
          {
            "flag": "<file>",
            "desc": "Fichier YAML de description des projets"
          }
        ],
        "examples": [
          "scaffold batch"
        ]
      }
    ]
  },
  {
    "category": "Cycle de vie du projet",
    "commands": [
      {
        "search": "build Compile le projet",
        "syntax": "build",
        "description": "Compile le projet",
        "badge": "cycledeviedu",
        "options": [],
        "examples": [
          "scaffold build"
        ]
      },
      {
        "search": "clean Nettoie les fichiers generes (node_modules, bin, obj...)",
        "syntax": "clean --all",
        "description": "Nettoie les fichiers generes (node_modules, bin, obj...)",
        "badge": "cycledeviedu",
        "options": [
          {
            "flag": "--all",
            "desc": "Nettoie tout (y compris verrous)"
          }
        ],
        "examples": [
          "scaffold clean"
        ]
      },
      {
        "search": "format Formate le code du projet",
        "syntax": "format",
        "description": "Formate le code du projet",
        "badge": "cycledeviedu",
        "options": [],
        "examples": [
          "scaffold format"
        ]
      },
      {
        "search": "info Affiche les informations du projet courant",
        "syntax": "info",
        "description": "Affiche les informations du projet courant",
        "badge": "cycledeviedu",
        "options": [],
        "examples": [
          "scaffold info"
        ]
      },
      {
        "search": "lint Execute le linter du projet",
        "syntax": "lint",
        "description": "Execute le linter du projet",
        "badge": "cycledeviedu",
        "options": [],
        "examples": [
          "scaffold lint"
        ]
      },
      {
        "search": "run Lance le projet (npm run dev, dotnet run, cargo run...)",
        "syntax": "run",
        "description": "Lance le projet (npm run dev, dotnet run, cargo run...)",
        "badge": "cycledeviedu",
        "options": [],
        "examples": [
          "scaffold run"
        ]
      },
      {
        "search": "test Lance les tests du projet",
        "syntax": "test",
        "description": "Lance les tests du projet",
        "badge": "cycledeviedu",
        "options": [],
        "examples": [
          "scaffold test"
        ]
      },
      {
        "search": "update-deps Met a jour les dependances du projet (npm, nuget, cargo, go, pip)",
        "syntax": "update-deps",
        "description": "Met a jour les dependances du projet (npm, nuget, cargo, go, pip)",
        "badge": "cycledeviedu",
        "options": [],
        "examples": [
          "scaffold update-deps"
        ]
      }
    ]
  },
  {
    "category": "Configuration",
    "commands": [
      {
        "search": "config Gère la configuration de Scaffolder",
        "syntax": "config",
        "description": "Gère la configuration de Scaffolder",
        "badge": "configuratio",
        "options": [],
        "examples": [
          "scaffold config set provider openai",
          "scaffold config set apiKey sk-xxxxx"
        ]
      },
      {
        "search": "config export Exporte la configuration vers un fichier",
        "syntax": "config export <file>",
        "description": "Exporte la configuration vers un fichier",
        "badge": "configuratio",
        "options": [
          {
            "flag": "<file>",
            "desc": "Fichier de destination (.json)"
          }
        ],
        "examples": [
          "scaffold config export"
        ]
      },
      {
        "search": "config get Affiche une valeur de configuration",
        "syntax": "config get <key>",
        "description": "Affiche une valeur de configuration",
        "badge": "configuratio",
        "options": [
          {
            "flag": "<key>",
            "desc": ""
          }
        ],
        "examples": [
          "scaffold config get"
        ]
      },
      {
        "search": "config import Importe une configuration depuis un fichier",
        "syntax": "config import <file>",
        "description": "Importe une configuration depuis un fichier",
        "badge": "configuratio",
        "options": [
          {
            "flag": "<file>",
            "desc": "Fichier de config a importer (.json)"
          }
        ],
        "examples": [
          "scaffold config import"
        ]
      },
      {
        "search": "config init Initialise la configuration",
        "syntax": "config init",
        "description": "Initialise la configuration",
        "badge": "configuratio",
        "options": [],
        "examples": [
          "scaffold config init"
        ]
      },
      {
        "search": "config profile Gère les profils de configuration",
        "syntax": "config profile",
        "description": "Gère les profils de configuration",
        "badge": "configuratio",
        "options": [],
        "examples": [
          "scaffold config profile"
        ]
      },
      {
        "search": "config reset Réinitialise la configuration",
        "syntax": "config reset",
        "description": "Réinitialise la configuration",
        "badge": "configuratio",
        "options": [],
        "examples": [
          "scaffold config reset"
        ]
      },
      {
        "search": "config set Définit une valeur de configuration",
        "syntax": "config set <key> <value>",
        "description": "Définit une valeur de configuration",
        "badge": "configuratio",
        "options": [
          {
            "flag": "<key>",
            "desc": ""
          },
          {
            "flag": "<value>",
            "desc": ""
          }
        ],
        "examples": [
          "scaffold config set"
        ]
      },
      {
        "search": "doctor Diagnostique l'environnement et la configuration",
        "syntax": "doctor --json",
        "description": "Diagnostique l'environnement et la configuration",
        "badge": "configuratio",
        "options": [
          {
            "flag": "--json",
            "desc": "Sortie JSON"
          }
        ],
        "examples": [
          "scaffold doctor"
        ]
      },
      {
        "search": "project Diagnostique et analyse un projet genere",
        "syntax": "project",
        "description": "Diagnostique et analyse un projet genere",
        "badge": "configuratio",
        "options": [],
        "examples": [
          "scaffold project"
        ]
      },
      {
        "search": "project analyze Analyse un dossier et detecte le template/language",
        "syntax": "project analyze",
        "description": "Analyse un dossier et detecte le template/language",
        "badge": "configuratio",
        "options": [],
        "examples": [
          "scaffold project analyze"
        ]
      },
      {
        "search": "project architecture Analyse l'architecture du projet et suggere des ameliorations",
        "syntax": "project architecture",
        "description": "Analyse l'architecture du projet et suggere des ameliorations",
        "badge": "configuratio",
        "options": [],
        "examples": [
          "scaffold project architecture"
        ]
      },
      {
        "search": "project doctor Diagnostique un projet : dependances, SDK, conflits",
        "syntax": "project doctor",
        "description": "Diagnostique un projet : dependances, SDK, conflits",
        "badge": "configuratio",
        "options": [],
        "examples": [
          "scaffold project doctor"
        ]
      },
      {
        "search": "project upgrade Met a jour un projet vers la derniere version du template",
        "syntax": "project upgrade",
        "description": "Met a jour un projet vers la derniere version du template",
        "badge": "configuratio",
        "options": [],
        "examples": [
          "scaffold project upgrade"
        ]
      }
    ]
  },
  {
    "category": "DevOps & Déploiement",
    "commands": [
      {
        "search": "deploy Deploie le projet (Vercel, Railway, Docker, GitHub Pages, Kubernetes)",
        "syntax": "deploy --target --prod",
        "description": "Deploie le projet (Vercel, Railway, Docker, GitHub Pages, Kubernetes)",
        "badge": "devopsdploie",
        "options": [
          {
            "flag": "--target",
            "desc": "Plateforme (vercel, railway, docker, github-pages, kubernetes)"
          },
          {
            "flag": "--prod",
            "desc": "Deploiement en production"
          }
        ],
        "examples": [
          "scaffold deploy --target vercel --prod"
        ]
      },
      {
        "search": "docker Genere Dockerfile et docker-compose.yml",
        "syntax": "docker --type --output",
        "description": "Genere Dockerfile et docker-compose.yml",
        "badge": "devopsdploie",
        "options": [
          {
            "flag": "--type",
            "desc": "Type de projet (api, web, mobile, full)"
          },
          {
            "flag": "--output",
            "desc": "Dossier de sortie"
          }
        ],
        "examples": [
          "scaffold docker --type api",
          "scaffold docker --type full"
        ]
      },
      {
        "search": "env Genere des fichiers .env et .env.example",
        "syntax": "env --type --output",
        "description": "Genere des fichiers .env et .env.example",
        "badge": "devopsdploie",
        "options": [
          {
            "flag": "--type",
            "desc": "Type de projet (api, web, mobile, docker)"
          },
          {
            "flag": "--output",
            "desc": "Dossier de sortie"
          }
        ],
        "examples": [
          "scaffold env --type api"
        ]
      },
      {
        "search": "github Configure GitHub pour le projet courant (init, actions, gitignore)",
        "syntax": "github",
        "description": "Configure GitHub pour le projet courant (init, actions, gitignore)",
        "badge": "devopsdploie",
        "options": [],
        "examples": [
          "scaffold github actions --language dotnet"
        ]
      },
      {
        "search": "github action Genere une GitHub Action Scaffolder pour CI",
        "syntax": "github action",
        "description": "Genere une GitHub Action Scaffolder pour CI",
        "badge": "devopsdploie",
        "options": [],
        "examples": [
          "scaffold github action"
        ]
      },
      {
        "search": "github actions Genere un workflow GitHub Actions",
        "syntax": "github actions --language",
        "description": "Genere un workflow GitHub Actions",
        "badge": "devopsdploie",
        "options": [
          {
            "flag": "--language",
            "desc": "Langage du projet (dotnet, node, python, rust, go)"
          }
        ],
        "examples": [
          "scaffold github actions"
        ]
      },
      {
        "search": "github init Cree un depot GitHub et pousse le projet",
        "syntax": "github init",
        "description": "Cree un depot GitHub et pousse le projet",
        "badge": "devopsdploie",
        "options": [],
        "examples": [
          "scaffold github init"
        ]
      },
      {
        "search": "init Initialise un projet Scaffolder complet (Docker, CI, GitHub, Git)",
        "syntax": "init --name --type --language --ci --no-docker --no-git --git",
        "description": "Initialise un projet Scaffolder complet (Docker, CI, GitHub, Git)",
        "badge": "devopsdploie",
        "options": [
          {
            "flag": "--name",
            "desc": "Nom du projet"
          },
          {
            "flag": "--type",
            "desc": "Type de projet (api, web, full)"
          },
          {
            "flag": "--language",
            "desc": "Langage du projet (detecte automatiquement si absent)"
          },
          {
            "flag": "--ci",
            "desc": "Genere aussi le workflow CI/CD"
          },
          {
            "flag": "--no-docker",
            "desc": "Ne pas generer Docker"
          },
          {
            "flag": "--no-git",
            "desc": "Ne pas initialiser Git"
          },
          {
            "flag": "--git",
            "desc": "URL du depot Git a cloner (ex: https://github.com/user/repo.git)"
          }
        ],
        "examples": [
          "scaffold init"
        ]
      }
    ]
  },
  {
    "category": "Intelligence Artificielle",
    "commands": [
      {
        "search": "explain Explique un concept de developpement",
        "syntax": "explain <concept>",
        "description": "Explique un concept de developpement",
        "badge": "intelligence",
        "options": [
          {
            "flag": "<concept>",
            "desc": "Concept a expliquer (ex: middleware, mvc, docker)"
          }
        ],
        "examples": [
          "scaffold explain \"dependency injection\""
        ]
      },
      {
        "search": "fix Suggere une solution pour une erreur",
        "syntax": "fix <error>",
        "description": "Suggere une solution pour une erreur",
        "badge": "intelligence",
        "options": [
          {
            "flag": "<error>",
            "desc": "Message d'erreur ou code (ex: CS1061 port already in use)"
          }
        ],
        "examples": [
          "scaffold fix \"CS1061: does not contain a definition\""
        ]
      },
      {
        "search": "suggest Suggere un template a partir de mots-cles",
        "syntax": "suggest <keywords>",
        "description": "Suggere un template a partir de mots-cles",
        "badge": "intelligence",
        "options": [
          {
            "flag": "<keywords>",
            "desc": "Mots-cles decrivant le projet (ex: api react mobile)"
          }
        ],
        "examples": [
          "scaffold suggest \"api rest en python\""
        ]
      }
    ]
  },
  {
    "category": "Génération de projets",
    "commands": [
      {
        "search": "generate Cree un template personnalise via IA",
        "syntax": "generate <description> --name --dry-run",
        "description": "Cree un template personnalise via IA",
        "badge": "gnrationdepr",
        "options": [
          {
            "flag": "<description>",
            "desc": "Description du template en langage naturel (ex: api rest avec mongodb)"
          },
          {
            "flag": "--name",
            "desc": "Nom du projet"
          },
          {
            "flag": "--dry-run",
            "desc": "Affiche sans creer"
          }
        ],
        "examples": [
          "scaffold generate",
          "scaffold generate --name=mon-projet"
        ]
      },
      {
        "search": "microservices Genere une architecture microservices (services + gateway + broker)",
        "syntax": "microservices --name --services --gateway --broker --output",
        "description": "Genere une architecture microservices (services + gateway + broker)",
        "badge": "gnrationdepr",
        "options": [
          {
            "flag": "--name",
            "desc": "Nom du projet"
          },
          {
            "flag": "--services",
            "desc": "Services separes par des virgules (ex: users,orders,payments)"
          },
          {
            "flag": "--gateway",
            "desc": "Gateway (none, yarp, nginx)"
          },
          {
            "flag": "--broker",
            "desc": "Broker de messages (none, rabbitmq, kafka)"
          },
          {
            "flag": "--output",
            "desc": "Dossier de sortie"
          }
        ],
        "examples": [
          "scaffold microservices --name ms-app --services users,orders,payments --gateway yarp --broker rabbitmq"
        ]
      },
      {
        "search": "new Crée un nouveau projet",
        "syntax": "new --name --template --language --output --dry-run --silent --no-git --verbose --fav --auth --db --arch --docker --ci --list --force --framework",
        "description": "Crée un nouveau projet",
        "badge": "gnrationdepr",
        "options": [
          {
            "flag": "--name",
            "desc": "Nom du projet"
          },
          {
            "flag": "--template",
            "desc": "Template (hello, dotnet, npm, cargo, go, python, flutter)"
          },
          {
            "flag": "--language",
            "desc": "Langage (python, javascript, typescript, c#, rust, go, ruby, php, dart, swift, kotlin, java, zig, scala, elixir, crystal)"
          },
          {
            "flag": "--output",
            "desc": "Dossier de sortie"
          },
          {
            "flag": "--dry-run",
            "desc": "Prévisualisation sans générer"
          },
          {
            "flag": "--silent",
            "desc": "Mode silencieux (pour CI)"
          },
          {
            "flag": "--no-git",
            "desc": "Ne pas initialiser Git"
          },
          {
            "flag": "--verbose",
            "desc": "Mode verbeux (logs détaillés)"
          },
          {
            "flag": "--fav",
            "desc": "Utilise le template favori (configuré avec scaffold config set fav <template>)"
          },
          {
            "flag": "--auth",
            "desc": "Type d'authentification (none, jwt, identity)"
          },
          {
            "flag": "--db",
            "desc": "Base de donnees (sqlite, sqlserver, postgresql, none)"
          },
          {
            "flag": "--arch",
            "desc": "Architecture (clean, mvc, minimal)"
          },
          {
            "flag": "--docker",
            "desc": "Generer le Dockerfile"
          },
          {
            "flag": "--ci",
            "desc": "Generer la config CI/CD"
          },
          {
            "flag": "--list",
            "desc": "Liste les templates disponibles"
          },
          {
            "flag": "--force",
            "desc": "Ecrase le dossier de sortie sans confirmation"
          },
          {
            "flag": "--framework",
            "desc": "Framework cible .NET (ex: net10.0) ou variante (ex: react-ts)"
          }
        ],
        "examples": [
          "scaffold new",
          "scaffold new --template webapi --name=mon-api --db postgresql --docker"
        ]
      },
      {
        "search": "stack Génère un projet fullstack (frontend + backend + db)",
        "syntax": "stack --name --frontend --backend --db --output",
        "description": "Génère un projet fullstack (frontend + backend + db)",
        "badge": "gnrationdepr",
        "options": [
          {
            "flag": "--name",
            "desc": "Nom du projet"
          },
          {
            "flag": "--frontend",
            "desc": "Frontend (react, vue, svelte, next, nuxt)"
          },
          {
            "flag": "--backend",
            "desc": "Backend (webapi, fastapi, laravel, rails)"
          },
          {
            "flag": "--db",
            "desc": "Base de donnees (postgres, mysql, sqlite, mongodb)"
          },
          {
            "flag": "--output",
            "desc": "Dossier de sortie"
          }
        ],
        "examples": [
          "scaffold stack --name mon-app --frontend react --backend webapi --db postgres"
        ]
      },
      {
        "search": "workspace Cree et gere des workspaces multi-projets (monorepo)",
        "syntax": "workspace",
        "description": "Cree et gere des workspaces multi-projets (monorepo)",
        "badge": "gnrationdepr",
        "options": [],
        "examples": [
          "scaffold workspace"
        ]
      },
      {
        "search": "workspace add Ajoute un sous-projet au workspace",
        "syntax": "workspace add <name> <template>",
        "description": "Ajoute un sous-projet au workspace",
        "badge": "gnrationdepr",
        "options": [
          {
            "flag": "<name>",
            "desc": "Nom du sous-projet"
          },
          {
            "flag": "<template>",
            "desc": "Template (vite, webapi, etc.)"
          }
        ],
        "examples": [
          "scaffold workspace add"
        ]
      },
      {
        "search": "workspace init Initialise un workspace monorepo",
        "syntax": "workspace init <name> --projects --manager",
        "description": "Initialise un workspace monorepo",
        "badge": "gnrationdepr",
        "options": [
          {
            "flag": "<name>",
            "desc": "Nom du workspace"
          },
          {
            "flag": "--projects",
            "desc": "Liste des sous-projets (ex: frontend+vite,backend+webapi)"
          },
          {
            "flag": "--manager",
            "desc": "Gestionnaire de paquets (npm, dotnet, cargo)"
          }
        ],
        "examples": [
          "scaffold workspace init"
        ]
      },
      {
        "search": "workspace list Liste les sous-projets du workspace",
        "syntax": "workspace list",
        "description": "Liste les sous-projets du workspace",
        "badge": "gnrationdepr",
        "options": [],
        "examples": [
          "scaffold workspace list"
        ]
      }
    ]
  },
  {
    "category": "Extensions & Plugins",
    "commands": [
      {
        "search": "plugin Gère les plugins Scaffolder",
        "syntax": "plugin",
        "description": "Gère les plugins Scaffolder",
        "badge": "extensionspl",
        "options": [],
        "examples": [
          "scaffold plugin"
        ]
      },
      {
        "search": "plugin add Ajoute un plugin depuis une URL Git",
        "syntax": "plugin add <url>",
        "description": "Ajoute un plugin depuis une URL Git",
        "badge": "extensionspl",
        "options": [
          {
            "flag": "<url>",
            "desc": "URL du dépôt Git du plugin"
          }
        ],
        "examples": [
          "scaffold plugin add"
        ]
      },
      {
        "search": "plugin create Crée un squelette de plugin",
        "syntax": "plugin create <name> --language",
        "description": "Crée un squelette de plugin",
        "badge": "extensionspl",
        "options": [
          {
            "flag": "<name>",
            "desc": "Nom du plugin"
          },
          {
            "flag": "--language",
            "desc": "Langage du plugin : shell (defaut), python, node, dotnet"
          }
        ],
        "examples": [
          "scaffold plugin create mon-plugin --language python"
        ]
      },
      {
        "search": "plugin info Affiche les détails d'un plugin",
        "syntax": "plugin info <name>",
        "description": "Affiche les détails d'un plugin",
        "badge": "extensionspl",
        "options": [
          {
            "flag": "<name>",
            "desc": "Nom du plugin"
          }
        ],
        "examples": [
          "scaffold plugin info"
        ]
      },
      {
        "search": "plugin list Liste les plugins installés",
        "syntax": "plugin list",
        "description": "Liste les plugins installés",
        "badge": "extensionspl",
        "options": [],
        "examples": [
          "scaffold plugin list"
        ]
      },
      {
        "search": "plugin remove Supprime un plugin installé",
        "syntax": "plugin remove <name>",
        "description": "Supprime un plugin installé",
        "badge": "extensionspl",
        "options": [
          {
            "flag": "<name>",
            "desc": "Nom du plugin"
          }
        ],
        "examples": [
          "scaffold plugin remove"
        ]
      },
      {
        "search": "plugin search Cherche des plugins dans le marketplace",
        "syntax": "plugin search <query>",
        "description": "Cherche des plugins dans le marketplace",
        "badge": "extensionspl",
        "options": [
          {
            "flag": "<query>",
            "desc": "Terme de recherche"
          }
        ],
        "examples": [
          "scaffold plugin search"
        ]
      },
      {
        "search": "vscode Genere une extension VS Code ou configure le projet",
        "syntax": "vscode",
        "description": "Genere une extension VS Code ou configure le projet",
        "badge": "extensionspl",
        "options": [],
        "examples": [
          "scaffold vscode"
        ]
      },
      {
        "search": "vscode init Cree un squelette d'extension VS Code",
        "syntax": "vscode init <name>",
        "description": "Cree un squelette d'extension VS Code",
        "badge": "extensionspl",
        "options": [
          {
            "flag": "<name>",
            "desc": "Nom de l'extension"
          }
        ],
        "examples": [
          "scaffold vscode init"
        ]
      },
      {
        "search": "vscode launch Genere .vscode/launch.json pour le projet",
        "syntax": "vscode launch",
        "description": "Genere .vscode/launch.json pour le projet",
        "badge": "extensionspl",
        "options": [],
        "examples": [
          "scaffold vscode launch"
        ]
      },
      {
        "search": "vscode publish Emballe et publie l'extension sur le marketplace VS Code",
        "syntax": "vscode publish --dir --token --package-only",
        "description": "Emballe et publie l'extension sur le marketplace VS Code",
        "badge": "extensionspl",
        "options": [
          {
            "flag": "--dir",
            "desc": "Dossier de l'extension (defaut : courant)"
          },
          {
            "flag": "--token",
            "desc": "Personal Access Token du marketplace (ou via config vscodeToken)"
          },
          {
            "flag": "--package-only",
            "desc": "Genere le .vsix sans publier"
          }
        ],
        "examples": [
          "scaffold vscode publish --package-only",
          "scaffold vscode publish --token <PAT>"
        ]
      },
      {
        "search": "vscode settings Genere .vscode/settings.json pour le projet",
        "syntax": "vscode settings",
        "description": "Genere .vscode/settings.json pour le projet",
        "badge": "extensionspl",
        "options": [],
        "examples": [
          "scaffold vscode settings"
        ]
      }
    ]
  }
];
