# WishMark

Application web mobile-first (PWA) de coffre à idées, listes d'envies sans spoiler, comparateur d'offres et suggestions IA, cloisonnée par **Groupe**.

## Préséance
Ce fichier prime sur l'`AGENTS.md` du Home Repo. Les garde-fous de `just guard` ne se négocient pas ici.

## Commandes
| Commande | Rôle |
| :--- | :--- |
| `just setup` | Une fois après le clone : active les hooks (`pre-commit`, `commit-msg`). |
| `just check-changed` | Retour rapide pendant le travail : lint et tests limités aux fichiers modifiés. |
| `just check` | Avant de rendre la main : lint, types, tests, `contract`, `features`, canaries. Affiche `RESULT: PASS` ou `RESULT: FAIL (<étape>)`. |
| `just features` | Cartes de feature : ce qui doit être vrai et la commande qui le prouve. |
| `just risk [base]` | Rayon d'impact du diff (high/medium/low, fermé par défaut) ; en `pr.gate: auto`, seul low ouvre la PR sans humain. |
| `just guard` | Garde-fous transverses : diff vs `main` (`AGENT_GUARD_BASE`). |
| `just test` | Suite complète (CI). |
| `just integration-live` | Contrats contre les vrais services ou leurs sandbox (STD-037) ; hors `check`/`test`, à la main ou en CI planifiée. |
| `just mutate` / `just mutate-raise` | Mutation testing incrémental (fichiers modifiés), hors `just check`, et plancher par fichier. |
| `just verify` | Démarre l'app et joue le scénario réel : `.agents/skills/verify/SKILL.md`. |
| `just debt-update` / `just coverage-raise` | Après amélioration : baisser la dette enregistrée, monter le plancher de couverture. |

Terminé = `just guard && just check` verts **et** preuve `/verify` sur le même commit.
Ne lance jamais `just fix` : commite, le pre-commit corrige et n'affiche que le reste.
La dette (`*-baseline.tsv`) ne monte jamais et la couverture (`coverage-floor.tsv`) ne baisse jamais :
la référence est la branche de base, les modifier dans ta branche n'y change rien.
Commits et titres de PR : Conventional Commits (`type(portée): sujet`), source du CHANGELOG et de la version.
Livraison (ADR 0002) : merge sur `main` ⇒ dev automatique ; staging et prod par promotion approuvée.
Un agent ne déploie ni ne promeut jamais : c'est la CI et l'humain.

## Interdits
- Désactiver, isoler ou supprimer un test ; affaiblir une assertion.
- Toucher une config lint/types sans entrée dans `docs/lint-opt-outs.md` ; suppression inline.
- Réécrire une ADR : en écrire une nouvelle qui la remplace (« Supersedes ADR-NNNN »).
- Un terme `_Avoid_` de `GLOSSARY.md` dans le code.
- `--no-verify`, push forcé, modifier CI, hooks ou guard pour passer au vert.

## Pointeurs
- Langage du domaine : `GLOSSARY.md`. Décisions : `docs/adr/` (append-only).
- Architecture, frontières, propriétaires, invariants : `docs/ARCHITECTURE.md`.
- Contrat d'architecture pour les agents, échelle de correction : `docs/architecture-contract.md`.
- Tests : une logique pure à invariant se prouve par propriété (skill `property-testing`, STD-039) ; un service externe a un seul fake, vérifié par une suite de contrat rejouée contre le réel par `just integration-live` (STD-037).
- Preuves exécutables par capacité : `docs/features/`. Preuve comportementale : `.agents/skills/verify/SKILL.md`. Exceptions de lint : `docs/lint-opt-outs.md`.

## Règles locales
- **#anti-spoiler** : aucune réponse API, notification, email ou contexte IA d'un **Bénéficiaire** autonome ne révèle ses **Réservations**, ses **Idées secrètes** ni les **Alertes de prix** d'autrui (`INV-02`, exception **Gestionnaire** `INV-03`).
- **#groupe** : toute ressource métier porte son identifiant de **Groupe** ; zéro fuite inter-groupes (`INV-01`).
- **#ia-couts** : aucun nom, prénom ni email transmis à une IA externe ; quota dur par **Membre** vérifié avant appel (`INV-06`).
- **#stockage** : les futurs clients mobiles consommeront l'API découplée ; la logique métier reste hors de l'UI React.

## Agent skills

### Issue tracker
GitHub Issues (`Aubi0ne/wishmark`) : tickets numérotés `#N`, fermés par `Closes #N` dans les PRs. Specs versionnées dans `docs/specs/`. Voir `docs/agents/issue-tracker.md`.

### Triage labels
Rôles canoniques, inchangés. See `docs/agents/triage-labels.md`.

### Domain docs
Single-context : `GLOSSARY.md` + `docs/adr/` à la racine. See `docs/agents/domain.md`.
