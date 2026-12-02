# Architecture — Feature Map

Le **contrat d'architecture pour les agents** (5 règles, mécanisation, dette) est dans
`docs/architecture-contract.md`.

Arborescence réelle (2 niveaux) :

```text
.
├── .agents/               # Skills locaux du projet (/verify)
├── .github/               # CI GitHub Actions, CODEOWNERS, release
├── .githooks/             # Hooks git (pre-commit fix/lint/guard, commit-msg)
├── canaries/              # Preuves que chaque garde-fou mord
├── docs/                  # Specs, ADR, architecture, features, opt-outs
├── e2e/                   # Parcours Playwright + contrôles axe WCAG 2.1 A/AA
├── scripts/               # Garde-fous, ratchets, check, risk, check-feature-map
└── src/
    ├── app/               # Entrée UI React (App.tsx)
    └── modules/           # Modules par domaine (ideas/, offers/, futurs modules métier)
```

## Modules
| Module (chemin) | Responsabilité | Peut dépendre de | Ne doit jamais dépendre de |
| :--- | :--- | :--- | :--- |
| `src/app/` | Shell React / PWA et routage d'écrans | Entrées publiques de `src/modules/*` | Internes `src/modules/*/lib/` ou `tests/`, accès direct persistance |
| `src/modules/ideas/` | Normalisation, cycle de vie des **Idées**, **Coffre à idées**, **Recommandations** et **Idées secrètes** | `offers` (types publics), futurs `config`/`clock`/`storage` | `src/app/`, internes d'autres modules |
| `src/modules/offers/` | Port d'extraction d'**Offres**, **Relevés de prix** et adaptateur HTTP / fake unique | `config` (futur) | `src/app/`, internes d'autres modules |
| `src/modules/groups/` *(à créer)* | **Groupes**, **Membres**, invitations, **Bénéficiaires** et **Gestionnaires** | `storage`, `clock`, `config` | `src/app/` |
| `src/modules/events/` *(à créer)* | **Événements**, **Listes**, **Réservations** et clôture historique | `groups`, `ideas`, `storage`, `clock` | `src/app/` |
| `src/modules/alerts/` *(à créer)* | Abonnements et moteur d'**Alertes de prix** + port email | `offers`, `events`, `groups`, `storage` | `src/app/` |
| `src/modules/ai/` *(à créer)* | **Profil de goûts**, pseudonymisation, quotas et port fournisseur IA | `groups`, `ideas`, `events`, `storage`, `clock` | `src/app/` |
| `src/modules/storage/` *(à créer)* | Persistance locale SQLite (schéma, migrations, requêtes) | `config` | Modules métier ou `src/app/` |
| `src/server/` *(à créer)* | Serveur HTTP Node/Hono découplé de l'UI React | Entrées publiques de `src/modules/*` | `src/app/` |

Un module = des fichiers d'entrée publics à sa racine, des internes privés (`lib/`, `tests/`), aucun
fichier qui ne fait que ré-exporter. Les frontières sont vérifiées par `just lint` (ADR 0001).

## Propriétaires uniques
Chaque global ou lib sensible a un seul module propriétaire : la remplacer touche un seul endroit.

| Ressource | Seul module autorisé | Vérifié par |
| :--- | :--- | :--- |
| Variables d'environnement | `src/modules/config` *(à créer ; exceptions documentées en live)* | Règle dependency-cruiser (dette prévue à l'implémentation serveur) |
| Horloge, aléa | `src/modules/clock` *(à créer)* | Règle dependency-cruiser + revue |
| Base de données / SQL | `src/modules/storage` *(à créer)* | Règle dependency-cruiser dédiée |
| Lib UI / composants tiers | `src/app` / futur `src/modules/design-system` | `.dependency-cruiser.cjs` + oxlint `react`/`jsx-a11y` |
| Extracteur d'offres HTTP | `src/modules/offers` | `.dependency-cruiser.cjs` + contrat `offer-extractor.contract.ts` |

## Invariants
Chaque invariant est numéroté (`INV-01`…), citable en review, et dit comment il est vérifié.

| ID | Invariant | Vérifié par |
| :--- | :--- | :--- |
| INV-01 | **Cloisonnement par Groupe** : aucune requête ne lit ni ne mute les données d'un autre **Groupe** | Tests de comportement à la frontière applicative/API (à couvrir dès `groups`) |
| INV-02 | **Anti-spoiler strict** : un **Bénéficiaire** autonome ne reçoit ni **Réservation**, ni **Idée secrète** le ciblant, ni **Alerte de prix** d'autrui (API, email, contexte IA) | Tests frontière API + tests E2E visuels |
| INV-03 | **Exception Gestionnaire** : le **Gestionnaire** d'un **Bénéficiaire** sans compte voit les **Réservations** et **Idées secrètes** partagées ; dès qu'un **Bénéficiaire** est autonome, INV-02 prime | Tests frontière API sur les deux types de **Bénéficiaire** |
| INV-04 | **Exclusivité des Réservations** : au plus une **Réservation** active (*réservé* ou *acheté*) par entrée de **Liste** | Contrainte atomique DB + tests concurrents |
| INV-05 | **Intégrité des prix** : un prix indicatif issu d'une photo n'est jamais un **Relevé de prix** vérifié et ne déclenche jamais d'**Alerte de prix** | Tests d'intégration comparateur / alertes + typage |
| INV-06 | **Pseudonymisation & coûts IA** : zéro nom, prénom ou email envoyé à une IA externe ; quota journalier par **Membre** vérifié atomiquement | Tests de propriété/contrat sur le constructeur de contexte IA et quota |

## Points d'entrée et effets de bord
- **Interface PWA (actuelle)** : `index.html` → `src/main.ts` → `src/app/App.tsx`.
- **Serveur API (à poser au premier ticket back)** : `src/server/` (API Node/Hono découplée de l'UI, prête pour futurs clients mobiles stores).
- **Ports I/O externes** : isolés chacun dans un module avec port + adaptateur réel (`just integration-live`) + fake unique (`src/modules/offers/` en place ; futurs `ai`, `mail`, `storage`).
