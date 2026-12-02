# Socle d'accueil WishMark

Premier écran du socle applicatif permettant de saisir le titre d'une **Idée** et d'en prévisualiser le libellé normalisé, tout en prouvant la chaîne complète de qualité (lint, types, tests, frontières, mutation, E2E et accessibilité WCAG 2.1 A/AA).

## Ce que ça fait

À l'ouverture de l'application, l'utilisateur voit le titre **WishMark**, un libellé d'aperçu par défaut (« Nouvelle idée ») et un champ « Idée cadeau ». Dès qu'il saisit un titre (même avec des espaces superflus), l'aperçu se met à jour avec le libellé normalisé sans erreur d'accessibilité bloquante.

## Preuves

| Critère | Commande | Preuve attendue |
| --- | --- | --- |
| Garde-fous, lint, frontières, types, tests unitaires/propriété/contrat et canaries verts | `just check` | `RESULT: PASS` en dernière ligne et zéro violation |
| Parcours navigateur réel sur le build de production avec contrôle `axe` WCAG 2.1 A/AA | `just verify` | Exécution de `e2e/accueil.spec.ts` au vert et capture `accueil.png` non vide |
| Suite d'intégration complète sans erreur | `just integration` | Tous les tests d'intégration et Playwright passent |

## Hors périmètre

- Authentification, **Groupes**, **Événements**, **Listes**, **Réservations**, persistance SQLite et API serveur (portés par les prochains tickets sur `Aubi0ne/wishmark`).
- Extraction d'**Offres** en conditions réelles (`just integration-live`, en attente d'un service configuré).

## Risques connus

- L'application ne possède encore ni serveur HTTP ni persistance locale : le rechargement de page remet l'état à zéro jusqu'au premier ticket backend/storage.
- L'extracteur d'**Offres** HTTP (`src/modules/offers/http.ts`) n'a pas encore de cible réelle configurée pour `just integration-live`.
