# Spécification — WishMark (POC V1)

## Problème

Organiser les cadeaux de Noël et d'anniversaire en famille souffre de quatre frictions récurrentes :

1. **Idées dispersées** : on repère des envies pour soi ou des idées pour un proche tout au long de l'année (en ligne ou en magasin), puis on les oublie au moment de Noël ou d'un anniversaire.
2. **Doublons et spoilers** : coordonner les achats par messages ou tableurs provoque des achats en double ou dévoile par erreur au destinataire ce qu'il va recevoir.
3. **Prix non suivis** : un même cadeau est vendu à des prix très variables selon les boutiques et baisse souvent avant l'achat sans que l'acheteur soit prévenu.
4. **Panne d'inspiration** : quand une liste est vide, complète ou concerne un proche difficile à gâter, il faut repartir de zéro chaque année sans capitaliser sur ses goûts ni sur l'historique des cadeaux déjà reçus.

## Solution

Une application web mobile-first (installable en PWA) utilisée en local dans un premier temps, cloisonnée par **Groupe** dès le modèle de domaine pour pouvoir s'ouvrir ultérieurement au multi-familles sans refonte :

- Chaque **Bénéficiaire** (qu'il soit un **Membre** autonome ou un profil sans compte administré par un **Gestionnaire**) dispose d'un **Coffre à idées** permanent alimenté toute l'année — par collage de lien marchand, par photo d'objet physique, ou via des **Recommandations** de proches soumises à validation.
- Tout **Membre** peut aussi noter des **Idées secrètes** pour un **Bénéficiaire**, privées par défaut toute l'année et partageables aux autres **Membres** lors d'un **Événement** (jamais au **Bénéficiaire**).
- Pour chaque **Événement** (Noël, anniversaire), le **Bénéficiaire** (ou son **Gestionnaire**) compose une **Liste** en piochant dans son **Coffre à idées**. Les autres **Membres** du **Groupe** consultent la **Liste** et posent une **Réservation** exclusive (*disponible* → *réservé* → *acheté*, annulable), avec un anti-spoiler strict (à l'exception du **Gestionnaire** pour ses profils sans compte). Une fois l'**Événement** passé, les cadeaux *achetés* passent dans l'historique (*offerts*) et les autres restent au **Coffre à idées**.
- Chaque **Idée** peut rassembler une ou plusieurs **Offres** marchandes dont les **Relevés de prix** sont collectés automatiquement pour afficher la meilleure **Offre** et envoyer des **Alertes de prix** (in-app et email) en cas de baisse significative ou de passage sous un prix cible.
- Un générateur guidé de suggestions IA aide aussi bien un **Membre** en manque d'inspiration qu'un **Bénéficiaire** (ou **Gestionnaire**), à partir du **Profil de goûts** et de l'historique pseudonymisés (strictement anti-spoiler), avec un fournisseur IA configurable par **Groupe**, des quotas durs par **Membre** et un mode secours sans clé générant un prompt prêt à copier-coller.

## User Stories

### Groupe, accès et rôles

1. En tant que **Membre** créateur, je veux créer un **Groupe** privé, afin de cloisonner les **Événements**, **Listes** et données de mes proches.
2. En tant que **Membre**, je veux inviter un proche dans mon **Groupe**, afin qu'il puisse accéder aux **Listes** partagées et poser des **Réservations** sans créer d'accès public anonyme.
3. En tant que proche invité, je veux rejoindre le **Groupe** avec une connexion légère (par exemple lien magique par email), afin d'accéder rapidement aux **Listes** depuis mon téléphone sans friction.
4. En tant que **Membre**, je veux que les données de mon **Groupe** soient strictement isolées des autres **Groupes**, afin de préparer le passage au multi-familles sans risque de fuite entre familles.
5. En tant que **Membre**, je veux créer un **Bénéficiaire** sans compte (ex. un jeune enfant ou un grand-parent) et en devenir le **Gestionnaire**, afin d'administrer son **Coffre à idées**, ses **Recommandations** et ses **Listes** à sa place.
6. En tant que **Gestionnaire**, je veux pouvoir désigner un autre **Membre** du **Groupe** comme co-**Gestionnaire** d'un **Bénéficiaire** sans compte (ex. l'autre parent), afin de gérer ensemble la **Liste** d'un enfant.

### Coffre à idées, capture et recommandations

7. En tant que **Bénéficiaire** (ou **Gestionnaire**), je veux ajouter une **Idée** dans mon **Coffre à idées** à tout moment de l'année, afin de centraliser les envies dès qu'elles apparaissent.
8. En tant que **Bénéficiaire** (ou **Gestionnaire**), je veux ajouter une **Idée** en collant un lien marchand, afin que le titre, l'image, l'enseigne, le prix initial et la référence produit éventuelle soient extraits automatiquement pour créer une **Offre**.
9. En tant que **Bénéficiaire** (ou **Gestionnaire**), je veux ajouter une **Idée** depuis mon téléphone en prenant la photo d'un objet physique (avec enseigne, note et prix indicatif optionnels), afin de mémoriser un produit vu en magasin en attendant d'y associer de vraies **Offres**.
10. En tant que **Bénéficiaire** (ou **Gestionnaire**), je veux modifier, prioriser, enrichir (note, photo, taille/variante) ou archiver manuellement une **Idée** de mon **Coffre à idées**, afin de le garder pertinent toute l'année.
11. En tant que **Membre**, je veux envoyer une **Recommandation** d'**Idée** à un **Bénéficiaire** du **Groupe**, afin de lui suggérer un cadeau auquel il n'a pas pensé.
12. En tant que **Bénéficiaire** (ou **Gestionnaire**), je veux consulter les **Recommandations** en attente, les accepter (ce qui les ajoute au **Coffre à idées**) ou les rejeter, afin de garder le contrôle total de mes envies.
13. En tant que **Membre**, je veux noter une **Idée secrète** pour un autre **Bénéficiaire** tout au long de l'année, afin de ne pas oublier une idée surprise sans qu'il puisse la voir.
14. En tant que **Membre**, je veux garder mes **Idées secrètes** strictement privées par défaut, puis choisir d'en partager une aux autres **Membres** du **Groupe** sur un **Événement** (jamais au **Bénéficiaire**) et de la réserver, afin d'éviter qu'un autre proche n'offre la même surprise.

### Événements, Listes, Réservations et historique

15. En tant que **Membre**, je veux créer un **Événement** daté dans le **Groupe** (Noël ou anniversaire), afin de regrouper les **Listes** associées à cette occasion.
16. En tant que **Bénéficiaire** (ou **Gestionnaire**), je veux composer une **Liste** pour un **Événement** en piochant des **Idées** dans le **Coffre à idées** (ou en créant directement une **Idée**), afin de publier une sélection ciblée pour cette occasion.
17. En tant que **Membre**, je veux consulter les **Listes** des autres **Bénéficiaires** sur un **Événement** et voir clairement ce qui est *disponible*, *réservé* ou *acheté*, afin d'éviter les doublons.
18. En tant que **Membre**, je veux poser une **Réservation** exclusive sur une **Idée** disponible d'une **Liste**, la passer à l'état *acheté* une fois l'achat effectué, ou l'annuler si je change d'avis, afin de coordonner mes achats avec la famille.
19. En tant que **Bénéficiaire** autonome, je veux ne jamais voir si mes **Idées** sont réservées ou achetées, ni par qui, ni voir les **Idées secrètes** qui me concernent, afin de préserver totalement l'effet de surprise.
20. En tant que **Gestionnaire** d'un **Bénéficiaire** sans compte, je veux voir les **Réservations** et **Idées secrètes** partagées sur sa **Liste**, afin de coordonner les cadeaux de mon enfant sans acheter en double.
21. En tant que **Membre**, je veux retrouver en un seul endroit toutes mes **Réservations** en cours (*réservé* et *acheté*) sur un **Événement**, afin de suivre ma propre liste de courses facilement en magasin.
22. En tant que **Membre**, je veux qu'une fois sa date passée (ou sur clôture), un **Événement** passe en *archivé* et reste consultable en historique, afin de savoir ce qui a déjà été offert les années précédentes.
23. En tant que **Bénéficiaire** (ou **Gestionnaire**), je veux qu'après clôture d'un **Événement**, les **Idées** marquées *achetées* sortent automatiquement du **Coffre à idées** actif vers l'historique (*offertes*), tandis que les **Idées** non offertes restent disponibles dans le **Coffre à idées**, afin de pouvoir les réutiliser pour le prochain **Événement** sans ressaisie.

### Comparateur multi-Offres et Alertes de prix

24. En tant que **Membre** ou **Bénéficiaire**, je veux rattacher une ou plusieurs **Offres** (liens marchands) à une même **Idée**, afin de comparer le prix du cadeau sur plusieurs boutiques.
25. En tant que **Membre**, je veux que les **Relevés de prix** des **Offres** liées soient collectés périodiquement de façon automatique, afin de voir la meilleure **Offre** du moment et l'historique des prix sans vérifier chaque boutique manuellement.
26. En tant que **Membre**, je veux savoir quand le relevé automatique d'une **Offre** a échoué (site inaccessible ou bloqué) sans jamais confondre un prix indicatif temporaire avec un **Relevé de prix** vérifié, afin de garder une information fiable.
27. En tant que **Membre**, je veux activer ou désactiver le suivi d'**Alerte de prix** sur n'importe quelle **Idée** (avec option de prix cible), afin d'être prévenu au bon moment pour acheter.
28. En tant que **Membre**, je veux que le suivi d'**Alerte de prix** soit activé automatiquement dès que j'ai une **Réservation** à l'état *réservé* (non encore *acheté*) ou une **Idée secrète** dotée d'**Offres**, et coupé automatiquement dès que je passe à *acheté* ou annule, afin de profiter d'une baisse de prix sans configuration manuelle.
29. En tant que **Membre**, je veux recevoir une **Alerte de prix** (badge dans l'application + email désactivable) lorsque la meilleure **Offre** d'une **Idée** suivie baisse significativement (≥ 5 %) ou passe sous mon prix cible, sans aucune fuite d'information vers le **Bénéficiaire**.

### Profil de goûts et suggestions IA

30. En tant que **Bénéficiaire** (ou **Gestionnaire**), je veux renseigner et tenir à jour un **Profil de goûts** (âge ou date de naissance, centres d'intérêt, éléments à éviter), afin d'aider les proches et le générateur IA à trouver des cadeaux adaptés.
31. En tant que **Membre**, je veux générer 3 à 5 suggestions IA justifiées pour un **Bénéficiaire** en précisant un budget et une consigne libre optionnelle, puis affiner ou relancer, afin de débloquer la panne d'inspiration.
32. En tant que **Membre**, je veux transformer en un clic une suggestion IA en **Idée secrète** ou en **Recommandation** pour le **Bénéficiaire**, afin d'enchaîner directement sans ressaisie.
33. En tant que **Bénéficiaire** (ou **Gestionnaire**), je veux utiliser le générateur de suggestions IA pour mon propre **Coffre à idées** (en 1 clic pour ajouter une proposition), sans que le contexte transmis à l'IA ne révèle jamais une **Réservation** ou une **Idée secrète** d'autrui.
34. En tant que **Membre** administrateur du **Groupe**, je veux configurer le fournisseur IA du **Groupe** (clé externe ou modèle local) ainsi qu'un quota journalier dur par **Membre**, afin d'empêcher tout dépassement incontrôlé de forfait.
35. En tant que **Membre** d'un **Groupe** sans fournisseur IA configuré (ou ayant atteint son quota), je veux obtenir un prompt anonymisé prêt à copier-coller dans l'assistant IA de mon choix, afin de bénéficier de l'aide à l'inspiration à coût serveur nul.

## Décisions d'implémentation

*(Aucune stack technique n'est choisie à ce stade ; ces décisions fixent les frontières métier, contrats et invariants que la future implémentation devra respecter.)*

### Architecture logique et découplage

- **Séparation cœur métier / API / interface** : la logique métier et les règles d'autorisation vivent côté applicatif/API, strictement séparées de l'interface web mobile-first (PWA installable). Ce découplage permet de brancher ultérieurement des clients mobiles (stores iOS/Android) sans dupliquer les règles métier.
- **Exécution locale et portabilité** : le POC est conçu pour tourner en local sans dépendre d'un fournisseur cloud propriétaire (configuration externalisée, persistance standard), afin de différer le choix d'hébergeur au moment du déploiement.

### Modules métier

1. **Identité, Groupes & Bénéficiaires** : gestion des **Membres**, des invitations dans un **Groupe**, des **Bénéficiaires** autonomes et des **Bénéficiaires** sans compte liés à un ou plusieurs **Gestionnaires**. Toute ressource métier porte l'identifiant de son **Groupe**.
2. **Coffre à idées, Recommandations & Profil de goûts** : cycle de vie des **Idées** (actives, archivées, offertes), capture par lien ou par photo (avec prix indicatif optionnel tant qu'aucune **Offre** n'a de **Relevé de prix**), workflow de **Recommandation** (*en attente* → *acceptée* | *rejetée*), **Idées secrètes** (*privée* | *partagée sur Événement*), et gestion du **Profil de goûts**.
3. **Événements, Listes & Réservations** : gestion des **Événements** (*actif* → *archivé*), composition des **Listes** par sélection depuis le **Coffre à idées** (plus affichage des **Idées secrètes** partagées pour les **Membres** autorisés), machine à états atomique de **Réservation** (*disponible* ↔ *réservé* → *acheté*), et clôture d'**Événement** transférant les **Idées** *achetées* vers l'historique (*offertes*).
4. **Comparateur d'Offres & Alertes de prix** : rattachement de 1 à N **Offres** par **Idée** (incluant un champ optionnel de référence produit / EAN-GTIN pour préparer la V2), stockage des **Relevés de prix** datés, calcul de la meilleure **Offre**, gestion des abonnements (manuels et automatiques sur *réservé* et **Idées secrètes**), et moteur d'évaluation des **Alertes de prix** (seuil de baisse ≥ 5 % ou prix cible) avec anti-spam par palier et diffusion in-app + email.
5. **Suggestions IA** : construction d'un contexte strictement pseudonymisé et filtré selon le demandeur, vérification atomique du quota journalier par **Membre**, invocation du port fournisseur IA configuré pour le **Groupe**, ou génération déterministe d'un prompt anonymisé prêt à copier-coller lorsque aucun fournisseur n'est configuré.

### Ports externes découplés

- **Port extracteur d'Offres et releveur de prix** : prend une URL marchande et retourne métadonnées extraites (titre, image, enseigne, référence produit éventuelle, prix courant, devise) ou un statut d'échec structuré. Conçu pour accueillir en V2 la reconnaissance photo/code-barres et la découverte multi-boutiques SOTA.
- **Port fournisseur IA** : prend un contexte pseudonymisé + budget + consigne libre et retourne 3 à 5 propositions structurées (titre, justification courte, fourchette de prix estimée). Configurable par **Groupe** (API externe, modèle local ou inactif).
- **Port envoi d'emails** : envoie les invitations au **Groupe** et les **Alertes de prix** selon les préférences du **Membre**.

### Invariants non négociables

- **INV-01 — Cloisonnement par Groupe** : aucune requête ne peut lire, lister ou muter une ressource appartenant à un autre **Groupe** que celui du **Membre** authentifié.
- **INV-02 — Anti-spoiler strict** : toute réponse API, notification, email ou contexte IA généré pour un **Bénéficiaire** autonome exclut strictement les **Réservations**, les **Idées secrètes** qui le ciblent et les **Alertes de prix** d'autrui.
- **INV-03 — Exception Gestionnaire** : un **Gestionnaire** d'un **Bénéficiaire** sans compte voit les **Réservations** et les **Idées secrètes** partagées sur les **Listes** de ce **Bénéficiaire** ; dès lors qu'un **Bénéficiaire** est un **Membre** autonome, INV-02 prévaut sans exception.
- **INV-04 — Exclusivité des Réservations** : au plus une **Réservation** active (*réservé* ou *acheté*) peut exister simultanément pour une même entrée de **Liste** (protection atomique contre les réservations concurrentes).
- **INV-05 — Intégrité des prix** : un prix indicatif saisi lors d'une capture photo n'est jamais enregistré comme un **Relevé de prix** et ne déclenche jamais d'**Alerte de prix** ; dès qu'une **Offre** possède un **Relevé de prix** vérifié, la comparaison s'appuie uniquement sur les **Relevés de prix**.
- **INV-06 — Pseudonymisation et maîtrise des coûts IA** : aucun nom, prénom ni email (notamment des enfants) n'est inclus dans un appel vers un fournisseur IA externe ; le quota dur journalier par **Membre** est vérifié avant chaque appel externe.

## Décisions de test

- **Couture principale unique** : privilégier des tests de comportement observables à la frontière applicative / API sur une persistance réelle isolée par test. Ne tester que les contrats et invariants observables de l'extérieur, jamais des détails d'implémentation internes.
- **Comportements critiques à couvrir systématiquement** :
  - Cloisonnement strict entre deux **Groupes** (INV-01).
  - Anti-spoiler absolu côté **Bénéficiaire** autonome (API, listes, notifications, contexte IA) et visibilité exacte côté **Gestionnaire** d'un profil sans compte (INV-02, INV-03).
  - Exclusivité concurrente des **Réservations** (INV-04) et transitions d'états (*disponible* ↔ *réservé* → *acheté*).
  - Cycle complet **Coffre à idées** → **Recommandation** (validation/rejet) → **Liste** → **Réservation** → clôture d'**Événement** (*achetées* vers historique *offertes*, non offertes conservées au **Coffre à idées**).
  - Visibilité des **Idées secrètes** (privée par défaut, visible des autres **Membres** uniquement quand partagée sur un **Événement**, jamais du **Bénéficiaire**).
  - Extraction d'**Offres**, calcul de la meilleure **Offre**, distinction prix indicatif vs **Relevé de prix** (INV-05), suivi automatique sur *réservé* et **Idée secrète**, déclenchement d'**Alertes de prix** (baisse ≥ 5 %, passage sous prix cible, gestion d'échec marchand).
  - Suggestions IA : absence de données identifiantes et de spoilers dans le contexte transmis, respect du quota journalier dur par **Membre**, bascule en mode secours prompt sans clé (INV-06).
- **Doublures limitées aux 3 ports réseau externes** : aucun appel réseau réel dans la suite de tests. Utiliser des doublures contrôlées pour l'extracteur d'**Offres** / releveur de prix, le fournisseur IA et l'envoi d'emails.
- **Parcours E2E navigateur** : ajouter des tests E2E ciblés sur les parcours critiques (capture lien/photo sur mobile, anti-spoiler visuel, réservation) une fois la stack technique posée.
- **Antériorité** : dépôt neuf sans code ni tests existants ; l'outillage de test sera installé à l'étape `/init-project`.

## Hors périmètre

- Ouverture publique multi-familles (inscription ouverte, onboarding SaaS, facturation) et déploiement sur un hébergeur cloud (reportés après étude des providers).
- Liens de partage pour invités sans compte.
- Cadeaux groupés / cagnottes partagées entre plusieurs **Membres** (V2).
- Identification automatique de référence produit depuis une photo (scan code-barres / vision IA) et découverte automatique multi-boutiques SOTA (V2 — modèle et port préparés).
- Notifications push mobiles et publication d'applications natives sur les stores iOS/Android (V2 — découplage API préparé).
- Saisie manuelle de prix comme mode normal de comparaison (seul un prix indicatif temporaire en attente de vraies **Offres** est autorisé).

## Notes complémentaires

- Le vocabulaire de référence du domaine est maintenu dans [GLOSSARY.md](../../GLOSSARY.md) (15 termes).
- Les décisions techniques (stack, base de données, outil de frontières, déploiement, dépôt distant éventuel) seront arbitrées explicitement avec l'humain lors de l'étape suivante (`/init-project`), après validation de cette spécification.
