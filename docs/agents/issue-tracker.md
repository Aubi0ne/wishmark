# Issue tracker: GitHub Issues

Les tickets de travail vivent sur GitHub Issues (`Aubi0ne/wishmark`). Les spécifications restent versionnées dans `docs/specs/` (cf. [001-wishmark-poc.md](../specs/001-wishmark-poc.md)).

## Conventions

- Une spec par fonctionnalité dans `docs/specs/<slug>.md`.
- Un ticket par tranche verticale dans GitHub Issues (`gh issue create --repo Aubi0ne/wishmark`), référencé `#N` et fermé via `Closes #N` dans la PR associée.
- Les labels de triage suivent la table de `docs/agents/triage-labels.md` (notamment `ready-for-agent` pour les tickets prêts).
- Les labels de cycle de vie agent sont `agent`, `agent:in-progress`, `agent:pr-open`, `agent:failed`, `allow-guard-changes`.

## Commandes courantes

- Lister les tickets ouverts prêts : `gh issue list --repo Aubi0ne/wishmark --label ready-for-agent --state open`
- Lire un ticket : `gh issue view <N> --repo Aubi0ne/wishmark`
- Créer un ticket : `gh issue create --repo Aubi0ne/wishmark --title "..." --body "..." --label ready-for-agent`
