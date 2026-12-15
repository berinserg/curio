# Curio · Ajouter des leçons

## Où est quoi
- `contenu/socle.js` : les 27 premières leçons et les semaines 1 à 5. On n'y touche plus.
- `contenu/lot-AAAA-MM.js` : les leçons d'un mois (ex. `lot-2027-01.js`), avec leurs semaines.
- `contenu/lots.js` : la liste des mois actifs, dans l'ordre : `const LOTS=["2027-01"];`
- `outils/verifier.js` : le vérificateur, lancé avant chaque publication.

## La semaine type
| Jour | Quoi |
|---|---|
| Mardi, 10 h | Nouvelle conversation Claude, skill « curio-lecons » : leçons 1 et 2 |
| Jeudi, 10 h | Nouvelle conversation : leçons 3 et 4 |
| Vendredi, 10 h | Nouvelle conversation : leçons 5 et 6, relecture, ligne `semaine(n,[…])` |
| Dimanche, vers 18 h | Publication : ajout au fichier du mois, vérificateur, mise en ligne |

## Format d'un lot
```js
/* Lot de janvier 2027 */
FULL_LESSONS.push(
/* Sources : … */
{id:"bande-dessinee", dir:"passe", …},
{id:"photographie", dir:"passe", …}
);
semaine(5,["bande-dessinee","photographie","series-tv"]); // complète la semaine 5
semaine(6,["…","…","…","…","…","…"]);
```

## Mots expliqués (champ `gloss`)
Chaque leçon porte 2 à 5 mots importants ou un peu techniques, mis en gras dans la lecture (1re apparition) :
```js
gloss:[["solstice d'été","Jour où le Soleil monte le plus haut dans le ciel, vers le 21 juin.","Ce jour-là, à Syène, le Soleil est pile au-dessus des têtes."]],
```
1. La forme doit apparaître telle quelle dans le texte (lecture, « Le saviez-tu ? », « Et aujourd'hui ? » ou « Pour aller plus loin »).
2. Définition simple en une phrase, puis ce que le mot veut dire dans cette leçon.
3. Seulement les termes vraiment utiles : pas de mots courants.
Les leçons du socle ont leurs mots dans `contenu/glossaire.js`.

## Dossier thématique (tous les 2 à 3 mois)
Dans le lot du mois, après les semaines concernées :
```js
dossier({id:"espace", titre:"L'aventure spatiale", sous:"De Spoutnik à Mars, en 2 semaines.", date:"Mars 2027", semaines:[9,10]});
```
Le dossier apparaît dans Parcours avec sa couverture, et son badge se gagne en terminant toutes ses leçons.

## Règles d'or
1. Un id de leçon ou de dossier publié ne change jamais et n'est jamais réutilisé.
2. On ajoute, on ne retire pas : ni leçon publiée, ni mois de `lots.js`.
3. Une semaine = 6 leçons, avec du passé, du présent et du futur.
4. Le vérificateur doit afficher « 0 erreur(s) » avant de publier.
5. Une leçon peut être corrigée (faute, fait) en gardant son id : la progression est conservée.
