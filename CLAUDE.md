# Curio — plan du dépôt

App de culture générale Berinserg, publiée sur GitHub Pages : https://berinserg.github.io/curio/

## Fichiers

- `index.html` : structure de la page (écran d'ouverture, racine de l'app) et ordre de chargement.
- `style.css` : le style propre à l'app.
- `commun.css` : les bases communes à toutes les apps Berinserg (refonte 2027) : couleurs jour et nuit, fond, voile du haut, barre d'onglets, 3 niveaux de cartes et de boutons, champs, cloche, Nouveautés, Réglages, compte. L'app fournit `--fond` (style.css). Exactement le même fichier dans Curio et MonBudget : le recopier dans l'autre dépôt à chaque changement et publier les deux ensemble.
- `assets/apple-touch-icon.png` : icône de l'app (identique au logo dans l'app) ; `assets/icon-192.png`, `assets/icon-512.png` + `manifest.webmanifest` : installation sur l'écran d'accueil.
- `assets/partage.jpg` : image affichée quand on partage le lien (balises `og:` d'index.html).
- `assets/lancement/` : écrans de lancement iPhone, unis #141233 (nuit) ou #f6f4fd (`jour-*`) (évitent l'écran blanc avant l'ouverture).
- `assets/b-nacre.webp` : B en relief de l'ouverture, 36 vues superposées (`js/ouverture.js`, style dans `commun.css`). De jour : `assets/b-indigo.webp`, même image teintée. Le jour ou la nuit est décidé avant l'affichage par le petit script d'index.html (classe `sp-jour`), couleurs en variables sur `#splash` (style.css).
- `assets/fond-jour.webp`, `fond-nuit.webp` (et `-mac` dès 900 px) : fond de l'app et de l'ouverture, la même image au même endroit. Le haut est uni, de la couleur de la zone de l'heure (`--co-haut`, `--m` dans `#splash`) : si l'une change, changer l'autre.
- `assets/compagnons/<prénom>-<pose>.webp` : 10 compagnons, 5 poses (profil, salut, lit, bravo, dodo), toutes en 480 × 442 avec le même cadrage. Ne jamais recadrer un compagnon seul. Les `-profil` sont gardés hors ligne dès l'installation, les autres à leur premier affichage.
- `assets/objets/<id de la leçon>.webp` : objet 3D de la leçon (720 × 540 max, marges coupées). Nouvel objet : ajouter le fichier et l'id à `OBJ3D` (`aujourdhui.js`) ; sans objet, l'illustration de la carte s'affiche.
- `sw.js` : hors ligne (réseau d'abord, copie locale si pas de réseau).
- `contenu/glossaire.js` : mots expliqués des leçons du socle (`GLOSS`), chargé après `lots.js`.
- `contenu/` : les leçons (`socle.js`, `lots.js`, `lot-AAAA-MM.js`) — voir `contenu/LISEZ-MOI.md`.
- `outils/verifier.js` : vérificateur du contenu (`node outils/verifier.js`, 0 erreur avant de publier).

## Refonte 2027 (branche `refonte`, sortie le 12 janvier 2027)

- Visuelle : ni le fonctionnement ni les données ne changent. Modèles : artefact « Modèles 3D Berinserg », dossier `refonte/`.
- Séance 1 faite (27 déc. 2026) : bases communes, ouverture, Aujourd'hui, compagnons 3D partout (`avatarSVG(i, taille, anneau, pose)`), page Mon profil, carte de profil partagée. Styles propres à Curio à la fin de `style.css`.
- « Ma couleur » ne teinte plus que les barres et l'anneau : le fond est toujours celui de l'ouverture.
- Séance 2 faite (27 déc. 2026) : Parcours et Mon savoir (dernière partie de `style.css`). Listes de leçons : `.card.lst`. La couleur d'une direction ne sert qu'à son icône, sa pastille et sa barre.
- Cartes refaites (27 déc. 2026) : un seul bloc `.hc` en fin de `style.css`, mesures en cqw, même gabarit pour les leçons et « Le mot juste ». Objet 3D via `cardObj` (sinon l'illustration). Tout changement se reporte dans `drawHolo` (`partage-carte.js`).
- Séance 3, première moitié faite (27 déc. 2026) : leçon (vidéo, lecture, à retenir, mot du jour), exercices et « Le mot juste » (fin de `style.css`). Fond de l'ouverture sous un voile (`--lsv`). Dans la vidéo, l'objet 3D (`objImg`) est sur la couverture et la première scène, sans le compagnon ; sans objet, le dessin de la scène reste.
- Séance 3, seconde moitié faite (27 déc. 2026) : fin de séance, grand test et bilan, défi expert, « Raconte-le en 3 phrases », nouvelle carte, image de partage du profil. `resCard` (seance.js) : la carte de résultat commune (compagnon « bravo » si c'est réussi, « lit » sinon). `cvHead` (partage-carte.js) : fond et en-tête communs aux images de partage.
- Vidéos des 48 leçons contrôlées (336 scènes, 3 tailles d'écran) : le dessin rétrécit avant que le texte ne touche les boutons (`.pl.scn`), titre très long en plus petit (`.h2v.long`), espaces insécables (`nbT`).
- Cartes et célébration refaites (27 déc. 2026, demande de Loris) : fond à arches `cardBg(couleurs, rareté)` (cartes.js), un seul dessin pour l'écran (classe `cb-…` créée par `cbg`) et pour les images partagées (`drawHolo`). Célébration : `revealAny`, styles `.reveal` en fin de `style.css`.
- Objets 3D intégrés : les 48 leçons. Compagnons : bras de même longueur pour tous, livre ouvert dans la pose « lit ».
- Séance 4 faite (28 déc. 2026) : présentation (4 écrans, `accueil.js`, même mise en page que la visite de MonBudget), questionnaire de départ, fenêtres (`.nfh` titre et croix, `.duo` principal en haut et l'autre choix en texte, `.mfen` compagnon et bonne nouvelle, `.pbtn.dgr` effacement), compte (`appTile`, `.b3d`). Styles en fin de `style.css`.
- Le joker utilisé s'annonce dans une fenêtre (`jokFen`, aujourdhui.js), plus dans une carte de l'accueil.
- `assets/planete.webp` : troisième écran de la présentation.
- Vérifié par Loris sur iPhone le 28 déc. 2026 (compte, connexion et mot de passe oublié compris), sur https://essai.berinserg.fr/ : dépôt berinserg/essai, copie des deux branches `refonte`, données du téléphone séparées mais vrais comptes. À retirer après la sortie.
- Reste : compte obligatoire du 19 janvier.
- Finitions faites (28 déc. 2026), communes aux deux apps (`commun.css`) : 5 tailles de texte ; texte posé sur le fond en `--co-sur` ; la nuit, halo calmé (`--co-calme`) dans les Réglages, le compte et la présentation, liseré `--co-lis` sur les cartes et les champs ; fenêtres aux mêmes marges, celles avec un champ en bas, les questions au milieu ; `hautC` (index.html) donne à la zone de l'heure la couleur du thème choisi dans l'app.
- Cartes en verre transparent (31 déc. 2026, choix de Loris) : toutes les cartes laissent voir le fond, bord en `--ve-bord` (ombre intérieure, sans `backdrop-filter`, pour rester fluide). Carte principale (`.hero`) : objet 3D entier, avec la même image floutée derrière le texte (`.hglow`). Restent pleins : boutons, champs, fenêtres. Textes à lire (leçons, exercices) : `--co-lire`, plus voilé.
- E-mail du compte : vérifié en quittant le champ (`mlOk`, `mlErr`, `mlOut`, `mlIn` dans `compte.js`, identiques dans les deux apps).
- À la sortie : numéro dans `nouveautes.js` et `CV` de `sw.js`, contact@berinserg.fr.

## Ordre de chargement (index.html)

1. `contenu/socle.js` puis `contenu/lots.js` (qui charge les lots du mois).
2. `js/chargement.js` : vérifie que les leçons sont arrivées, puis charge les fichiers de code ci-dessous dans l'ordre de sa liste `FICHIERS`. Si les leçons manquent, il affiche le message d'erreur et ne charge rien (la progression n'est pas touchée).
3. `js/ouverture.js` : animation d'ouverture (logo B qui rejoint l'en-tête).

## Code (`js/`), un fichier par fonctionnalité, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| scenes.js | Scènes animées des vidéos (motion design en arches) : formes, couleurs par direction, icônes des scènes |
| musique.js | Musique douce des vidéos, créée dans l'app |
| theme.js | Couleur d'accent et thème clair/sombre |
| points.js | Points de savoir, rangs et niveaux par domaine |
| celebrations.js | Sons courts, confettis, bulles, passage de rang |
| question-du-jour.js | Question du jour |
| telechargements.js | Téléchargements de fichiers |
| langue.js | Pilier langue : règles d'orthographe, vocabulaire, expressions, « Repère la faute » |
| cartes.js | Cartes de savoir holographiques : rareté, collection, ouverture, inclinaison |
| resume.js | « Raconte-le en 3 phrases » et « Explique-le avec tes mots » |
| contenu.js | Référentiels (domaines, époques, niveaux…) et liste des leçons (socle + lots) |
| donnees.js | État de l'app (S), chargement, copie de sécurité, migrations, enregistrement (localStorage), dates |
| programme.js | Parcours personnalisé : ordre des leçons, semaine de 6 séances, révision, leçon du jour |
| serie.js | Série de jours, record et joker |
| icones.js | Icônes de l'interface et logo Curio « Horizon » |
| interface.js | Petits utilitaires communs : $, toast, échappement, feuilles |
| questionnaire.js | Questionnaire de départ en 7 étapes (profil) |
| accueil.js | Écrans d'accueil (présentation en 4 écrans), bouton discret du bas (`introTer`), icône Partager (`SHI`) |
| clavier.js | Clavier iPhone : le champ reste visible, « Entrée » valide |
| navigation.js | Coquille de l'app : en-tête, onglets, rendu (render), balayage entre onglets |
| aujourdhui.js | Onglet Aujourd'hui |
| aide.js | « Pour bien démarrer », revoir la présentation et les mots de l'app, calcul des points |
| cartes-langue.js | Cartes de langue (une par règle maîtrisée) |
| parcours.js | Onglet Parcours |
| progres.js | Onglet Progrès / Mon savoir (tableau de bord) |
| reglages.js | Onglet Réglages (même modèle que MonBudget : `srow` = ligne avec icône et valeur, `sgrp` = groupe, `stog` = interrupteur), une page par réglage (`rgo`), durée de séance |
| actions.js | Actions des boutons (bind) |
| voix.js | Voix de lecture (synthèse vocale) |
| mots.js | Mots expliqués : termes en gras dans la lecture, fiche du bas (définition + sens dans la leçon) |
| retour.js | Balayer vers la droite pour revenir à l'écran précédent d'une leçon (geste iPhone, `swipeBack`) et passage à l'écran suivant (`pushNext`, courbe `IOSC`) |
| zoom.js | Leçons et cartes qui s'agrandissent depuis leur place (`zoomIn`) et y retournent (`zoomOut`, `zoomGrab`/`zoomDrag`/`zoomBack` pour le doigt) ; l'écran derrière recule et se floute (`zmDepth`, `.zmv`). Fermer une leçon ou une `.cardview` : `zoomOut`, pas `el.remove()` |
| seance.js | Séance : lecture, exercices, correction, mots, leçon |
| video.js | Vidéo commentée de la leçon (motion design, musique, compagnon) |
| expert.js | Défi expert |
| bilan.js | Jour 7 : grand test et bilan |
| avatars.js | Compagnons 3D (`avatarSVG`, `avSrc`), anneau du niveau, pose de l'accueil (`avPose`) |
| nouveautes.js | Numéro de version (CURIO_V) et notes de mise à jour (NEWS) |
| cloche.js | Cloche : centre de notifications, rappel de sauvegarde, nouveautés |
| partage.js | Carte de profil partageable (1080 × 1350) et fenêtre de partage commune (`shareImage`) |
| partage-carte.js | Partage d'une carte en image : redessine `.hc` sur un canvas (à garder identique à style.css) |
| dossiers.js | Dossiers thématiques et badges |
| mots-cartes.js | Carte du mot du jour qui se retourne (`wordCard`, `wordStep`) et paquet de cartes pour réviser le carnet (`openWordDeck`) |
| cloud.js | Sauvegarde en ligne du compte Berinserg (Firebase) : envoi, réception, empreinte `cHash` |
| compte.js | Compte Berinserg : invitation, création, connexion, choix entre deux versions, suppression, page des Réglages |
| firebase.js | Module Firebase, copie exacte de celui de MonBudget (source dans monbudget/outils), chargé seulement si besoin, hors `FICHIERS` |
| heures.js | Heures des notifications (`ntSuite`, `ntCren`), même fichier que dans MonBudget, partagé avec le script d’envoi |
| rappel.js | Notifications même app fermée : inscription de l’appareil (`ntActive`), envoi des changements (`ntMaj`), fenêtre au premier lancement (`ntFen`), page Rappels (`ntPage`) |
| demarrage.js | Démarrage de l'app |
| socle.js | Socle Berinserg : fond figé sous les feuilles, rebond élastique dans les fenêtres, fenêtres et sections qui entrent et sortent en fondu (focus), glisser à gauche pour effacer une notif. Les fenêtres qui se ferment restent 0,25 s avec la classe `fx-out` : tester `.sheet:not(.fx-out)` pour savoir si une fenêtre est ouverte |

## Où trouver

- Version `CURIO_V` et notes `NEWS` : `nouveautes.js`.
- `setScc(dir)` et `sceneSVG(sc,p)` (contrôle visuel des vidéos) : `scenes.js`.
- `DOMAIN_GROUPS`, `EPOCHS` : `contenu.js` ; `ICO` (icônes des scènes) : `scenes.js` (lus par le vérificateur).
- Clé de stockage `curio-v1`, `DATA_V`, copies de sécurité et migrations : `donnees.js`.

## Compte Berinserg

- En ligne : `users/{uid}/apps/curio` = `d` (S en texte), `ts`, `rev` (+1 à chaque écriture). Règles : `outils/firestore.rules` du dépôt monbudget.
- `save()` appelle `cloudChg()` puis `cloudPush()` : rien ne part si l'empreinte n'a pas changé. Une donnée qui change toute seule, ou propre au téléphone, doit être ajoutée à `HX` ou `HXS` (cloud.js), sinon de faux conflits apparaissent.
- Deux versions différentes : la personne choisit, l'autre va dans `curio-v1-avant-cloud`. Rien n'est remplacé pendant une leçon ou une saisie (`uiBusy`).
- `curio-cloud` (localStorage) relie ce téléphone au compte. Jamais de mot de passe enregistré par l'app.
- Même parcours que MonBudget (`compte.js`, styles `.acf`) : tout changement se fait dans les deux apps. Le halo de Curio est propre à Curio.
- Supprimer le compte efface les données en ligne de toutes les apps.

## Notifications

- Même service que MonBudget : script Google et règles dans le dépôt monbudget (`outils/rappels`, `outils/firestore.rules`), un seul déclencheur pour les deux apps.
- En ligne : `rappels/{uid}_curio` = `dev` (adresses des appareils), `h`, `soir`, `sem` (jour de la nouvelle semaine), `deb`, `fait`, `tz`, `p` (prochain envoi, en ms). Jamais une leçon ni un score.
- Une notification par jour au plus, à l’heure choisie. La nouvelle semaine (`semJour`, lendemain du grand test) remplace le rappel du jour. Rien si la séance ou le grand test est fait (`dayDone`).
- Textes affichés : `NT` dans `sw.js`, 30 signes au plus par ligne. Le jour du grand test, `sw.js` change le texte (cache `notifs-curio`).
- `heures.js` : tout changement se copie dans MonBudget et dans le script Google.
- Curio a sa propre app Web dans Firebase (`appId` de `cloud.js`), sinon les deux apps s’échangent leur adresse.

## Règles

- Scripts classiques partagés en global (pas de modules) : toute fonction est visible partout.
- Chaque fonction n'existe qu'une seule fois : pour la changer, la modifier là où elle est (pas de nouvelle version plus bas qui la remplace).
- Un fichier ne doit rien exécuter au chargement qui dépende d'un fichier chargé après lui. Le code exécuté au chargement reste à sa place : `donnees.js` (lecture et migrations), `programme.js` (`syncPath()`), `demarrage.js` (`checkBadges`, `shell()`).
- `demarrage.js` puis `socle.js` restent les derniers de `FICHIERS` ; un nouveau fichier s'ajoute dans `FICHIERS` avant `demarrage`.
- Ne jamais changer la clé `curio-v1` ni la forme des données sans migration dans `donnees.js` (monter `DATA_V`) : les données des utilisateurs doivent rester intactes.
- Messages (`toast`, `bubble`) : jamais de texte coupé ni hors écran. Ils passent à la ligne avec 16 px de marge ; garder des phrases courtes et tester avec le titre de leçon le plus long.
- Défi expert : une seule tentative (`S.expert[id]`, `S.xweek`), score gardé dès la première réponse. Rattrapage au bilan : une carte au choix par semaine, sans-faute, sans points (`canRetry`, `S.expert[id].rt`, `S.xretry`).
- Protection des données : si `BAD` est rempli (sauvegarde illisible, copie mise de côté sous `curio-v1-secours`), rien ne doit écrire `curio-v1`. `SVF` signale un enregistrement échoué (bandeau sur Aujourd'hui).
- Service worker : à chaque version, mettre le même numéro dans `CV` de `sw.js` ; tout nouveau fichier de `FICHIERS` doit aussi être ajouté à la liste `F` de `sw.js`.
- Version : numéro X.Y.Z dans `nouveautes.js` (`CURIO_V`), notification dans la cloche seulement pour les vraies mises à jour. Les `?v=` d'`index.html` concernent `contenu/socle.js` et `contenu/lots.js`.
- Contenu des leçons : voir `contenu/LISEZ-MOI.md` (un id publié ne change jamais).
- Correction (`fbHead`, `fbGood` dans `seance.js`) : « Presque » seulement quand il ne manque qu'un rien (une inversion, une erreur de trop, la faute repérée mais mal corrigée). Une réponse fausse = « Ce n'est pas ça. » et le rappel de la bonne réponse.
- À retenir (`keysHTML`) : fiche mémo `keys:[["repère","texte"],…]`, 4 lignes, la dernière « À ne pas confondre ». Les leçons non converties gardent leurs 4 phrases ; toujours lire une clé avec `keyText`.
- Leçon : vidéo, lecture, à retenir, mot du jour, exercices. La vidéo compte 7 scènes, environ 1 min (toutes les leçons). Une scène peut porter `ask:["Question",[3 choix],index]` : la question s'affiche avant la scène, qui donne la réponse (sans points, `video.js`). La vidéo doit apporter des exemples absents de la lecture.
- Vidéo obligatoire la première fois : la leçon s'ouvre à la dernière scène, mais un appui à droite passe à la suivante dès la première fois et un appui long fige la scène (`run`, `held`). Rythme : `planMs` (350 ms par mot + `VTAIL`). Vues gardées dans `curio-v1-vues` ; une leçon déjà faite compte comme vue (`vidSeen`).
- Retour en arrière (`can`, `back`, `undo` dans `openLesson`) : réponses validées figées (`sts`, `LG.hist`/`LG.fwd`), jamais de retour après le résultat, ni dans le défi expert.
- Grand test (`bilan.js`) : questions groupées par leçon, une barre par leçon, reprise via `curio-v1-bilan` (à part de `curio-v1`, effacé à la fin du bilan).
- Petits gestes : `ask(…,"hold")` pour un effacement définitif (doigt appuyé 1,2 s), `swapIn(bouton,html)` pour une icône qui change, classe `win` pour la pulsation d'une bonne réponse. La pastille des onglets (`.tpill`) suit la largeur des boutons (4 parts égales) : changer les deux ensemble.
- Tailles de texte : 13, 15, 17, 20 et 24 px, rien d'autre pour les textes. Exceptions : 36 et 52 px (grands chiffres, nom de l'app), 12 px (pastilles de nombre, onglets sous 350 px de large). Jamais moins de 12 px, sauf dans les petites illustrations (mini-cartes, démos). Champs : 17 px (sous 16, l'iPhone zoome). Zones d'appui : 44 px minimum.
