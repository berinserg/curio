# Curio · Ajouter des leçons

## Où est quoi
- `contenu/socle.js` : les 27 premières leçons et les semaines 1 à 5. On n'y touche plus.
- `contenu/lot-AAAA-MM.js` : les leçons d'un mois (ex. `lot-2027-01.js`), avec leurs semaines.
- `contenu/lots.js` : la liste des mois actifs, dans l'ordre : `const LOTS=["2027-01"];`
- `outils/verifier.js` : le vérificateur, lancé avant chaque publication.

## La semaine type
| Jour | Quoi |
|---|---|
| Lundi | Skill « curio-lecons » : leçons 1 et 2 (dont le sujet poussé), puis 3 et 4 |
| Mardi | Leçons 5 et 6, ligne `semaine(n,[…])`, puis publication (skill « curio-publication ») |

Format complet d'une leçon : skill « curio-lecons ». Chaque leçon a aussi son objet 3D : `assets/objets/<id>.webp` et son id dans `OBJ3D` (`js/aujourdhui.js`).

## Format d'un lot
```js
/* Lot de janvier 2027 */
FULL_LESSONS.push(
/* Sources : … */
{id:"bande-dessinee", dir:"passe", …},
{id:"photographie", dir:"passe", …}
);
semaine(9,["…","…","…","…","…","…"]);
```

## Mots expliqués (champ `gloss`)
Chaque leçon porte 3 à 5 mots importants ou un peu techniques, mis en gras dans la lecture (1re apparition) :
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
3. Une semaine = 6 leçons, 2 du passé, 2 du présent, 2 du futur.
4. Le vérificateur doit afficher « 0 erreur(s) » avant de publier.
5. Une leçon peut être corrigée (faute, fait) en gardant son id : la progression est conservée.
