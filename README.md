# WishMark

Application web mobile-first (PWA) pour centraliser des idées de cadeaux toute l'année, composer des listes d'envies sans spoiler pour chaque événement, suivre les baisses de prix multi-offres et obtenir des suggestions IA personnalisées. Cloisonnée par **Groupe** dès le domaine pour préparer le multi-familles et les futurs clients stores.

## Démarrer

```sh
just setup   # une fois : active les hooks pre-commit et commit-msg
just check   # lint, types, frontières, cartes de feature, tests unitaires et canaries
just dev     # serveur Vite local (rechargement à chaud)
just verify  # parcours Playwright + contrôle axe WCAG 2.1 A/AA sur le build de production
```

Prérequis : `node >= 22.18`, `pnpm 11.8.0`, `just`, `git`.

## Configuration

Chaque variable d'environnement est listée ici et dans `.env.example`.

| Variable | Obligatoire | Défaut | Rôle |
| :--- | :--- | :--- | :--- |
| `OFFER_EXTRACTOR_URL` | Pour `just integration-live` | — | Endpoint HTTP réel de l'extracteur d'offres |
| `OFFER_KNOWN_URL` | Pour `just integration-live` | — | URL marchande de test connue par l'extracteur réel |
| `OFFER_KNOWN_TITLE` | Pour `just integration-live` | — | Titre attendu pour `OFFER_KNOWN_URL` |

## Déployer

Ce POC démarre en local ; le choix de l'hébergeur cloud est reporté après étude des fournisseurs. Lors du déploiement, le circuit suit l'ADR 0002 (artefact unique via `just build`, `deploy-dev`, workflow `promote`, et environnements protégés `dev`, `staging`, `prod` configurés manuellement dans GitHub Settings → Environments).

## Contribuer

Agents et humains suivent `AGENTS.md`. Décisions : `docs/adr/`. Langage du domaine : `GLOSSARY.md`. Spécification POC : `docs/specs/001-wishmark-poc.md`.
