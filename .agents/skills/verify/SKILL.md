---
name: verify
description: Prouve qu'un changement marche en conditions réelles — démarre l'app/service, joue le scénario utilisateur de bout en bout, produit des artefacts vérifiables. Utiliser après `just guard && just check`, avant toute review ou PR, et quand un workflow demande /verify.
---

# /verify — preuve comportementale

Les tests prouvent le code ; ce skill prouve le **comportement**. Un résultat sans artefact
vérifiable est un échec.

## Entrées
- Le ticket (critères d'acceptation + section « Preuve /verify attendue »).
- `VERIFY_ARTIFACTS_DIR` : dossier des preuves, **hors du dépôt** (défaut `/tmp/verify`).
  N'écris rien dans le worktree : un arbre sale fait échouer le workflow.

## 0. Plan boîte noire (avant toute sonde)
Lire **uniquement** le ticket, `docs/features/` et ce skill — pas `src/`, pas `git diff` : on prouve
ce que l'utilisateur observe, pas ce que le code dit faire. Écrire `$VERIFY_ARTIFACTS_DIR/plan.md` :
pour chaque critère `AC-n` (identifiant cité), le cas nominal, au moins un cas limite ou d'erreur, et
comment l'observer depuis l'extérieur. Le harnais refuse une preuve sans `plan.md` couvrant chaque
`AC-n` du ticket. Si démarrer l'app oblige à lire du code, le dire dans `proofSummary`.

## 1. Démarrer
La recette `just verify` (avec `VERIFY_ARTIFACTS_DIR=/tmp/verify-wishmark` ou défaut `/tmp/verify`)
construit le bundle de production (`vite build`), réserve un port libre sur `127.0.0.1` (`PLAYWRIGHT_PORT`),
lance `vite preview --host 127.0.0.1 --port <port> --strictPort`, attend que l'URL réponde, puis exécute
la suite Playwright (`e2e/`). Les logs sont écrits dans `$VERIFY_ARTIFACTS_DIR/scenario.log`.

## 2. Jouer le scénario réel
Jouer les parcours E2E navigateur sur le build de production (jamais en appelant du code interne) :
- Ouvrir `/` et contrôler l'absence de violations WCAG 2.1 A/AA (`serious`/`critical`) via `axe-core`.
- Vérifier le titre `WishMark`, l'aperçu initial « Nouvelle idée », saisir « Casque audio » dans le champ « Idée cadeau » et vérifier la mise à jour à « Casque audio » ainsi que le re-contrôle `axe`.
- Enregistrer la capture d'écran `$VERIFY_ARTIFACTS_DIR/accueil.png` (et les éventuels nouveaux écrans ajoutés par le ticket).

## 3. Preuve attendue
- `$VERIFY_ARTIFACTS_DIR/plan.md` : plan boîte noire couvrant chaque `AC-n` du ticket (ou de la carte de feature).
- `$VERIFY_ARTIFACTS_DIR/scenario.log` : sortie complète Playwright + statut final.
- `$VERIFY_ARTIFACTS_DIR/accueil.png` (non vide) et toute capture demandée par le ticket.

## 4. Critères d'échec (n'importe lequel suffit)
- L'app ne démarre pas, le build Vite échoue, ou un critère d'acceptation n'est pas observé.
- Violation d'accessibilité `serious` ou `critical` détectée par `axe-core` (ADR 0004).
- Erreur console/page non gérée ou stack trace dans les logs pendant le scénario.
- Un artefact listé au §3 manque ou est vide, ou `plan.md` ne couvre pas chaque `AC-n`.

## 5. Arrêter et rendre compte
Arrêter tout ce qui a été démarré. Rendre :
`{ passed: boolean, proofSummary: string, artifacts: string[] }` — `proofSummary` cite ce qui a
été observé (pas ce qui était attendu) ; `artifacts` = chemins absolus existants, `plan.md` compris.
