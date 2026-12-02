# Recettes de livraison propres à la plateforme du projet, importées par le justfile ;
# scripts/deploy.sh et promote.sh les enchaînent. Protégé par le guard.
# Un artefact est construit UNE fois par commit et identifié par lui : jamais reconstruit pour un
# environnement. Un agent ne déploie jamais : la CI déploie dev, un humain approuve les promotions.

# Construit l'artefact web du commit courant.
build:
    pnpm exec vite build

# Déploie dans <env> l'artefact déjà publié du commit <sha> (hébergeur non choisi en POC local).
deploy-to env sha:
    @echo "deploy-to ({{ env }} @ {{ sha }}) : hébergeur cloud non encore configuré (POC local)" >&2; exit 1

# Vérifie <env> après déploiement (hébergeur non choisi en POC local).
smoke env:
    @echo "smoke ({{ env }}) : hébergeur cloud non encore configuré (POC local)" >&2; exit 1
