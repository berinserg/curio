/* =====================================================================
   CURIO · CONTENU DE BASE (socle)
   Les 27 premières leçons de Curio. Ce fichier ne contient que du contenu :
   aucune fonction de l'app. Ne jamais changer l'« id » d'une leçon déjà publiée,
   car la progression des utilisateurs est enregistrée avec cet id.
   ===================================================================== */
const OLD_LESSONS = [
{id:"eratosthene",dir:"passe",domain:"sciences",epoch:"antiquite",min:5,
 title:"Ératosthène mesure la Terre",hook:"Avec un bâton et une ombre, il y a plus de 2 000 ans.",
 read:[
  ["Le point de départ","Vers 240 av. J.-C., Ératosthène dirige la grande bibliothèque d'Alexandrie, en Égypte. Il apprend qu'à Syène (l'actuelle Assouan), plus au sud, le jour du solstice d'été à midi, le Soleil éclaire le fond des puits : il est exactement à la verticale."],
  ["L'observation","Le même jour, à la même heure, il plante un bâton bien droit à Alexandrie. Ce bâton projette une petite ombre : le Soleil n'y est donc pas tout à fait à la verticale. L'angle mesuré vaut environ 7,2°, soit 1/50 d'un cercle complet."],
  ["Le raisonnement","Les rayons du Soleil arrivent quasiment parallèles. Si l'ombre change d'une ville à l'autre, c'est parce que la Terre est ronde. L'écart entre les deux villes représente donc 1/50 du tour de la Terre. Il estime cette distance à 5 000 stades : le tour complet fait 50 × 5 000 = 250 000 stades."],
  ["Le résultat","Selon la longueur du stade retenue, on obtient entre 39 000 et 46 000 km environ. La valeur réelle est d'environ 40 000 km : un résultat remarquable pour l'époque, obtenu par la seule géométrie."]
 ],
 more:"La longueur exacte du stade utilisé par Ératosthène est débattue par les historiens : c'est pour cela qu'on donne une fourchette plutôt qu'un chiffre unique.",
 story:[["Alexandrie","240 av. J.-C.","Un savant veut mesurer la Terre entière."],["Syène, à midi","0 ombre","Le Soleil éclaire le fond des puits : aucune ombre."],["Alexandrie, à midi","7,2°","Un bâton projette une ombre. L'angle : 1/50 de cercle."],["Le calcul","× 50","La distance entre les villes, multipliée par 50."],["Résultat","≈ 40 000 km","Le tour de la Terre, à quelques pourcents près."]],
 keys:["Ératosthène compare l'ombre d'un bâton dans deux villes le même jour.","Un écart de 7,2° correspond à 1/50 du tour de la Terre.","Il trouve une valeur proche des 40 000 km réels."],
 quiz:[
  {q:"Quel outil Ératosthène utilise-t-il à Alexandrie ?",o:["Un bâton planté droit","Une lunette astronomique","Une boussole"],a:0,e:"Un simple bâton (un « gnomon ») suffit : on mesure l'angle de son ombre."},
  {q:"Un angle de 7,2° représente quelle part d'un cercle ?",o:["1/10","1/50","1/360"],a:1,e:"360 ÷ 7,2 = 50. L'écart entre les villes vaut donc 1/50 du tour de la Terre."},
  {q:"Quelle est la circonférence réelle de la Terre ?",o:["Environ 12 700 km","Environ 400 000 km","Environ 40 000 km"],a:2,e:"Environ 40 000 km. 12 700 km, c'est à peu près son diamètre."}
 ]},
{id:"gutenberg",dir:"passe",domain:"histoire",epoch:"renaissance",min:5,
 title:"Gutenberg et l'imprimerie",hook:"Comment une machine a fait circuler les idées en Europe.",
 read:[
  ["Avant","Au Moyen Âge, en Europe, les livres sont copiés à la main, souvent par des moines. Un seul ouvrage peut demander des mois de travail : les livres sont rares et chers."],
  ["L'invention","Vers 1450, à Mayence (Allemagne), Johannes Gutenberg met au point l'imprimerie à caractères mobiles en métal. Chaque lettre est une petite pièce réutilisable : on compose une page, on l'imprime grâce à une presse, puis on réutilise les lettres pour la page suivante."],
  ["Le premier grand livre","Vers 1455, il imprime une Bible, aujourd'hui appelée la « Bible de Gutenberg », tirée à environ 180 exemplaires."],
  ["Les conséquences","En quelques décennies, des ateliers d'imprimerie ouvrent dans toute l'Europe. Les textes circulent plus vite et moins cher : cela facilite la diffusion des idées de la Renaissance puis de la Réforme protestante au XVIe siècle."]
 ],
 more:"L'impression existait déjà en Chine et en Corée, y compris avec des caractères mobiles. L'apport de Gutenberg tient à l'ensemble du procédé : alliage métallique, moule pour fondre les lettres, encre adaptée et presse.",
 story:[["Avant 1450","À la main","Les livres sont copiés à la main : rares et chers."],["Mayence","≈ 1450","Gutenberg invente les caractères mobiles en métal."],["La méthode","A B C","Des lettres réutilisables, une presse, une encre adaptée."],["≈ 1455","180","Exemplaires de la Bible de Gutenberg."],["Ensuite","→ Europe","Les idées circulent : Renaissance, Réforme."]],
 keys:["Vers 1450, Gutenberg invente l'imprimerie à caractères mobiles en métal.","La Bible de Gutenberg (vers 1455) est son ouvrage le plus célèbre.","L'imprimerie accélère la diffusion des idées en Europe."],
 quiz:[
  {q:"Dans quelle ville Gutenberg met-il au point son imprimerie ?",o:["Venise","Mayence","Paris"],a:1,e:"À Mayence, en Allemagne, vers 1450."},
  {q:"Quelle est la grande innovation de Gutenberg ?",o:["L'invention du papier","Des caractères mobiles en métal réutilisables","L'écriture alphabétique"],a:1,e:"Le papier vient de Chine bien avant lui. Sa force : des lettres en métal qu'on recompose à volonté."},
  {q:"Quel livre a-t-il imprimé vers 1455 ?",o:["Une Bible","Une encyclopédie","Un dictionnaire"],a:0,e:"La Bible de Gutenberg, tirée à environ 180 exemplaires."}
 ]},
{id:"impressionnisme",dir:"passe",domain:"arts",epoch:"xix",min:5,
 title:"L'impressionnisme",hook:"Un nom né d'une moquerie, devenu un mouvement majeur.",
 read:[
  ["Le contexte","Au XIXe siècle, en France, l'art officiel valorise les grands sujets historiques peints en atelier, avec un dessin précis et des couleurs lissées. Le Salon officiel décide qui est exposé."],
  ["Une autre façon de peindre","Un groupe de jeunes peintres veut saisir la lumière et l'instant : ils peignent souvent en plein air, par petites touches visibles, avec des couleurs claires. Les tubes de peinture, récents, leur permettent de travailler dehors."],
  ["L'exposition de 1874","Refusés ou mal accueillis par le Salon, ils organisent leur propre exposition en 1874, à Paris, dans l'ancien atelier du photographe Nadar. Claude Monet y montre « Impression, soleil levant », peint en 1872."],
  ["Le nom","Un critique, Louis Leroy, se moque de ce tableau et appelle le groupe « les impressionnistes ». Les artistes reprennent le mot. Parmi eux : Monet, Renoir, Degas, Pissarro, Sisley et Berthe Morisot."]
 ],
 more:"Le mouvement ouvre la voie à des peintres comme Van Gogh ou Cézanne, souvent appelés post-impressionnistes, puis à une grande partie de l'art moderne.",
 story:[["Paris, XIXe","Salon","L'art officiel décide de ce qui est « beau »."],["Le plein air","Lumière","Peindre la lumière et l'instant, par petites touches."],["1874","Nadar","Les refusés organisent leur propre exposition."],["Monet","Soleil levant","Le tableau qui donne son nom au mouvement."],["Un critique","« Impression »","Une moquerie devenue un drapeau."]],
 keys:["Les impressionnistes cherchent à peindre la lumière et l'instant, souvent en plein air.","Leur première exposition a lieu en 1874 à Paris.","Le nom vient du tableau de Monet « Impression, soleil levant »."],
 quiz:[
  {q:"D'où vient le nom « impressionnisme » ?",o:["D'un manifeste écrit par Renoir","D'un tableau de Monet, repris par un critique moqueur","D'une technique d'imprimerie"],a:1,e:"Louis Leroy s'inspire du titre « Impression, soleil levant » pour se moquer du groupe."},
  {q:"En quelle année a lieu la première exposition impressionniste ?",o:["1789","1874","1914"],a:1,e:"En 1874, chez Nadar, à Paris."},
  {q:"Qu'est-ce qui aide ces peintres à travailler en plein air ?",o:["Les tubes de peinture","L'électricité","La photographie couleur"],a:0,e:"La peinture en tube, facile à transporter, permet de peindre dehors."}
 ]},
{id:"mur-berlin",dir:"passe",domain:"histoire",epoch:"xx",min:5,
 title:"La chute du mur de Berlin",hook:"Une nuit de novembre 1989 qui a changé l'Europe.",
 read:[
  ["Une ville coupée en deux","Après la Seconde Guerre mondiale, l'Allemagne est divisée : à l'ouest, la RFA, liée aux États-Unis ; à l'est, la RDA, sous influence soviétique. Berlin, située en RDA, est elle aussi partagée."],
  ["Le mur","En 1961, la RDA construit un mur autour de Berlin-Ouest pour empêcher ses habitants de fuir vers l'Ouest. Il devient le symbole de la guerre froide et de la division de l'Europe."],
  ["La nuit du 9 novembre 1989","Après des mois de manifestations, un responsable de la RDA, Günter Schabowski, annonce de façon confuse que les voyages vers l'Ouest sont autorisés « immédiatement ». Des milliers de Berlinois se pressent aux postes-frontières, qui finissent par s'ouvrir."],
  ["La suite","Le mur est démantelé dans les mois qui suivent. L'Allemagne est réunifiée le 3 octobre 1990, et l'Union soviétique disparaît fin 1991."]
 ],
 more:"La chute du mur s'inscrit dans une vague de changements en Europe de l'Est en 1989 (Pologne, Hongrie, Tchécoslovaquie…), rendue possible par la politique d'ouverture de Mikhaïl Gorbatchev en URSS.",
 story:[["1945","Divisée","L'Allemagne est coupée entre l'Ouest et l'Est."],["1961","Le mur","Berlin-Ouest est encerclé par la RDA."],["9 nov. 1989","Ouvert","Une annonce confuse, la foule aux frontières."],["3 oct. 1990","Réunie","L'Allemagne redevient un seul pays."]],
 keys:["Le mur est construit en 1961 par la RDA.","Il tombe dans la nuit du 9 novembre 1989.","L'Allemagne est réunifiée le 3 octobre 1990."],
 quiz:[
  {q:"En quelle année le mur de Berlin est-il construit ?",o:["1945","1961","1975"],a:1,e:"En 1961, pour empêcher les départs vers l'Ouest."},
  {q:"Quand le mur tombe-t-il ?",o:["Le 9 novembre 1989","Le 14 juillet 1989","Le 1er janvier 1991"],a:0,e:"Dans la nuit du 9 au 10 novembre 1989."},
  {q:"Quand l'Allemagne est-elle réunifiée ?",o:["En 1989","En 1990","En 1995"],a:1,e:"Le 3 octobre 1990, moins d'un an après la chute du mur."}
 ]},
{id:"effet-serre",dir:"present",domain:"sciences",min:5,
 title:"L'effet de serre, en clair",hook:"Indispensable à la vie… et pourtant au cœur du problème.",
 read:[
  ["Un phénomène naturel","Le Soleil chauffe la Terre, qui renvoie une partie de cette chaleur vers l'espace sous forme de rayonnement infrarouge. Certains gaz de l'atmosphère retiennent une partie de ce rayonnement : c'est l'effet de serre."],
  ["Heureusement qu'il existe","Sans lui, la température moyenne à la surface de la Terre serait d'environ −18 °C, au lieu d'environ +15 °C. Les principaux gaz à effet de serre sont la vapeur d'eau, le dioxyde de carbone (CO₂) et le méthane."],
  ["Ce qui change","En brûlant du charbon, du pétrole et du gaz, et en déforestant, les activités humaines ajoutent du CO₂ dans l'air. Sa concentration est passée d'environ 280 ppm avant l'ère industrielle à plus de 420 ppm aujourd'hui."],
  ["La conséquence","L'effet de serre est renforcé : la Terre se réchauffe. La température moyenne a déjà augmenté de plus de 1 °C depuis la fin du XIXe siècle, selon le GIEC, le groupe d'experts de l'ONU sur le climat."]
 ],
 more:"« ppm » veut dire « parties par million » : 420 ppm signifie 420 molécules de CO₂ pour un million de molécules d'air. C'est peu en apparence, mais suffisant pour modifier l'équilibre énergétique de la planète.",
 story:[["Le Soleil","Énergie","La Terre reçoit de l'énergie et en renvoie."],["Les gaz","Couverture","Certains gaz retiennent une partie de la chaleur."],["Sans eux","−18 °C","La Terre serait gelée. Avec eux : +15 °C."],["Le CO₂","280 → 420+","En ppm, depuis l'ère industrielle."],["Résultat","+1 °C","Et plus : le réchauffement déjà mesuré."]],
 keys:["L'effet de serre est naturel et rend la Terre habitable.","Les activités humaines l'amplifient en ajoutant du CO₂.","Résultat : un réchauffement déjà supérieur à 1 °C."],
 quiz:[
  {q:"Sans effet de serre, quelle serait la température moyenne de la Terre ?",o:["Environ +30 °C","Environ +15 °C","Environ −18 °C"],a:2,e:"Environ −18 °C. L'effet de serre naturel nous permet d'être autour de +15 °C."},
  {q:"Lequel n'est PAS un gaz à effet de serre majeur ?",o:["Le CO₂","Le méthane","Le diazote (N₂)"],a:2,e:"Le diazote compose 78 % de l'air mais ne retient pas le rayonnement infrarouge."},
  {q:"Qu'est-ce que le GIEC ?",o:["Un groupe d'experts de l'ONU sur le climat","Une agence spatiale européenne","Une entreprise d'énergie"],a:0,e:"Il synthétise l'état des connaissances scientifiques sur le climat."}
 ]},
{id:"union-europeenne",dir:"present",domain:"monde",min:5,
 title:"Qui décide dans l'Union européenne ?",hook:"Commission, Parlement, Conseil : qui fait quoi.",
 read:[
  ["Les bases","L'Union européenne réunit 27 États qui ont choisi de prendre certaines décisions ensemble : commerce, agriculture, concurrence, environnement, etc."],
  ["La Commission européenne","Elle propose les lois européennes et veille à leur application. Elle compte un commissaire par pays et siège surtout à Bruxelles."],
  ["Le Parlement et le Conseil","Le Parlement européen, élu tous les 5 ans au suffrage universel direct par les citoyens, et le Conseil de l'Union européenne, qui réunit les ministres des États, votent et amendent ensemble la plupart des lois."],
  ["Le Conseil européen","À ne pas confondre : il réunit les chefs d'État ou de gouvernement. Il fixe les grandes orientations politiques, mais ne vote pas les lois."]
 ],
 more:"Une loi européenne passe donc souvent par trois étapes : proposition de la Commission, puis accord entre le Parlement et le Conseil de l'UE. C'est ce qu'on appelle la « procédure législative ordinaire ».",
 story:[["L'Union","27","États qui décident ensemble sur certains sujets."],["Commission","Propose","Elle rédige les projets de lois."],["Parlement + Conseil","Votent","Les élus des citoyens et les ministres des États."],["Conseil européen","Oriente","Les chefs d'État fixent le cap."]],
 keys:["La Commission propose les lois.","Le Parlement (élu tous les 5 ans) et le Conseil de l'UE (les ministres) les votent.","Le Conseil européen (chefs d'État) fixe les grandes orientations."],
 quiz:[
  {q:"Quelle institution propose les lois européennes ?",o:["Le Parlement européen","La Commission européenne","Le Conseil européen"],a:1,e:"La Commission a l'initiative des lois ; Parlement et Conseil de l'UE les adoptent."},
  {q:"Tous les combien les citoyens élisent-ils le Parlement européen ?",o:["Tous les 3 ans","Tous les 5 ans","Tous les 7 ans"],a:1,e:"Tous les 5 ans, au suffrage universel direct."},
  {q:"Combien d'États compte l'Union européenne ?",o:["25","27","30"],a:1,e:"27 États membres depuis la sortie du Royaume-Uni en 2020."}
 ]},
{id:"internet",dir:"present",domain:"tech",min:5,
 title:"Comment fonctionne Internet",hook:"Ce qui se passe quand tu ouvres une page web.",
 read:[
  ["Un réseau de réseaux","Internet relie des milliards d'appareils via des réseaux interconnectés : ta box, ton opérateur, de grands centres de données… Il n'a pas de « centre » unique."],
  ["Des adresses","Chaque appareil connecté a une adresse IP, un peu comme une adresse postale. Quand tu tapes un nom de site, un service appelé DNS le traduit en adresse IP : c'est l'annuaire d'Internet."],
  ["Des paquets","Les données (une photo, une page) sont découpées en petits paquets. Chacun voyage indépendamment, de routeur en routeur, puis ils sont réassemblés à l'arrivée."],
  ["Sous la mer","Entre les continents, l'essentiel du trafic passe par des câbles sous-marins en fibre optique, et non par les satellites."]
 ],
 more:"Le web (les pages que tu consultes) n'est qu'un des services d'Internet, inventé au CERN par Tim Berners-Lee en 1989. Les e-mails ou les appels vidéo en sont d'autres.",
 story:[["Tu tapes","exemple.fr","Ton téléphone doit trouver le bon serveur."],["Le DNS","→ IP","L'annuaire traduit le nom en adresse."],["Les paquets","▢▢▢","Les données voyagent en petits morceaux."],["Sous la mer","Fibre","Les câbles sous-marins relient les continents."],["Arrivée","Page","Les paquets sont réassemblés : la page s'affiche."]],
 keys:["Chaque appareil a une adresse IP ; le DNS traduit les noms en adresses.","Les données voyagent en paquets, de routeur en routeur.","Le web n'est qu'un service d'Internet parmi d'autres."],
 quiz:[
  {q:"À quoi sert le DNS ?",o:["À traduire un nom de site en adresse IP","À protéger contre les virus","À accélérer le Wi-Fi"],a:0,e:"C'est l'annuaire d'Internet."},
  {q:"Comment voyagent les données sur Internet ?",o:["En un seul bloc","Découpées en paquets","Uniquement par satellite"],a:1,e:"En paquets, réassemblés à l'arrivée."},
  {q:"Par où passe l'essentiel du trafic entre continents ?",o:["Des satellites","Des câbles sous-marins","Des antennes 5G"],a:1,e:"Les câbles sous-marins en fibre optique portent l'essentiel du trafic intercontinental."}
 ]},
{id:"inflation",dir:"present",domain:"monde",min:5,
 title:"L'inflation, c'est quoi ?",hook:"Pourquoi ton panier de courses coûte plus cher.",
 read:[
  ["Définition","L'inflation est la hausse générale et durable des prix. Quand elle augmente, une même somme d'argent permet d'acheter moins de choses : on parle de perte de pouvoir d'achat."],
  ["Comment on la mesure","En France, l'INSEE calcule l'indice des prix à la consommation à partir d'un « panier » de biens et services représentatif (alimentation, énergie, loyers, transports…)."],
  ["D'où elle vient","Elle peut venir d'une hausse des coûts de production (énergie, matières premières), d'une demande plus forte que l'offre, ou d'une combinaison des deux."],
  ["Qui agit","Dans la zone euro, la Banque centrale européenne (BCE) vise une inflation de 2 % à moyen terme. Pour freiner l'inflation, elle peut augmenter ses taux d'intérêt directeurs, ce qui rend le crédit plus cher et ralentit la demande."]
 ],
 more:"Une inflation trop faible ou négative (déflation) pose aussi problème : les ménages et les entreprises peuvent repousser leurs achats en attendant des prix plus bas, ce qui freine l'économie.",
 story:[["Ton panier","€ ↑","Les prix montent : ton argent achète moins."],["L'INSEE","Panier","Il suit les prix d'un panier représentatif."],["Les causes","Coûts / demande","Énergie plus chère, ou demande trop forte."],["La BCE","2 %","Son objectif d'inflation à moyen terme."],["Son levier","Taux ↑","Crédit plus cher, demande ralentie, prix freinés."]],
 keys:["L'inflation est une hausse générale et durable des prix.","En France, l'INSEE la mesure à partir d'un panier de biens.","La BCE vise 2 % et agit avec ses taux d'intérêt."],
 quiz:[
  {q:"Quel organisme mesure l'inflation en France ?",o:["La Banque de France","L'INSEE","Le ministère de l'Intérieur"],a:1,e:"L'INSEE calcule l'indice des prix à la consommation."},
  {q:"Quel est l'objectif d'inflation de la BCE ?",o:["0 %","2 %","5 %"],a:1,e:"2 % à moyen terme : ni trop, ni trop peu."},
  {q:"Pour freiner l'inflation, la BCE peut…",o:["Baisser ses taux","Augmenter ses taux","Imprimer plus de billets"],a:1,e:"Des taux plus hauts rendent le crédit plus cher et calment la demande."}
 ]},
{id:"artemis",dir:"futur",domain:"sciences",min:5,
 title:"Artemis : retour vers la Lune",hook:"Pourquoi on y retourne, plus de 50 ans après Apollo.",
 read:[
  ["Le programme","Artemis est le programme de la NASA, avec des partenaires dont l'Agence spatiale européenne, pour renvoyer des humains sur la Lune, pour la première fois depuis Apollo 17 en 1972."],
  ["Les engins","Il repose sur une très grosse fusée, le SLS, et sur la capsule Orion, qui transporte l'équipage. Le module de service d'Orion est fourni par l'Europe. Artemis I, un vol sans équipage autour de la Lune, a eu lieu fin 2022."],
  ["Pourquoi le pôle Sud","Les missions visent la région du pôle Sud lunaire, où des cratères toujours à l'ombre contiendraient de la glace d'eau. Elle pourrait fournir de l'eau potable, de l'oxygène, voire du carburant."],
  ["L'objectif","Il ne s'agit plus seulement de planter un drapeau : l'idée est d'apprendre à rester durablement sur la Lune, pour préparer de futurs voyages vers Mars."]
 ],
 more:"Le calendrier des missions habitées a plusieurs fois été décalé : c'est courant dans le spatial, où la sécurité de l'équipage passe avant les dates annoncées.",
 story:[["1972","Apollo 17","Dernier humain à avoir marché sur la Lune."],["Artemis","SLS + Orion","Une fusée géante et une capsule pour l'équipage."],["Fin 2022","Artemis I","Un premier vol, sans équipage, autour de la Lune."],["Le pôle Sud","Glace","De l'eau cachée dans des cratères sombres."],["Ensuite","→ Mars","Apprendre à vivre loin de la Terre."]],
 keys:["Artemis vise à renvoyer des humains sur la Lune, une première depuis 1972.","Il utilise la fusée SLS et la capsule Orion, avec un module européen.","Le pôle Sud intéresse pour sa glace d'eau."],
 quiz:[
  {q:"Comment s'appelle la capsule de l'équipage d'Artemis ?",o:["Apollo","Orion","Soyouz"],a:1,e:"Orion, dont le module de service est européen."},
  {q:"Pourquoi viser le pôle Sud de la Lune ?",o:["Il y fait plus chaud","On pense y trouver de la glace d'eau","C'est la face visible depuis la Terre"],a:1,e:"Des cratères toujours à l'ombre conserveraient de la glace d'eau."},
  {q:"Quand a eu lieu la dernière mission habitée sur la Lune avant Artemis ?",o:["1969","1972","1986"],a:1,e:"Apollo 17, en décembre 1972."}
 ]},
{id:"ia-generative",dir:"futur",domain:"tech",min:5,
 title:"L'IA générative, comment ça marche ?",hook:"Ce qu'il y a derrière les assistants qui écrivent.",
 read:[
  ["Un entraînement massif","Une IA générative de texte est un « modèle de langage » entraîné sur d'immenses quantités de textes. Pendant l'entraînement, elle apprend des régularités : comment les mots et les idées s'enchaînent."],
  ["Prédire la suite","Concrètement, elle produit sa réponse morceau par morceau, en calculant à chaque étape la suite la plus plausible compte tenu de ce qui précède. Ces morceaux s'appellent des « tokens » (des mots ou bouts de mots)."],
  ["Ses limites","Elle peut se tromper avec beaucoup d'aplomb : on parle d'« hallucinations ». Ses connaissances s'arrêtent aussi à une date. Il faut donc vérifier les informations importantes auprès de sources fiables."],
  ["Les enjeux","Ces outils transforment déjà le travail, l'école et la création. Ils posent des questions sur la fiabilité de l'information, les droits d'auteur, l'énergie consommée et l'emploi."]
 ],
 more:"Le même principe s'applique aux images : des modèles apprennent, à partir de nombreuses images, à en produire de nouvelles à partir d'une description écrite.",
 story:[["Entraînement","Textes","Le modèle lit d'immenses quantités de textes."],["Il apprend","Régularités","Comment les mots et les idées s'enchaînent."],["Il répond","Token après token","Il prédit la suite la plus plausible."],["Attention","Hallucinations","Il peut se tromper avec assurance."],["Le bon réflexe","Vérifier","Croiser avec des sources fiables."]],
 keys:["Un modèle de langage est entraîné sur de très grandes quantités de textes.","Il produit sa réponse en prédisant la suite, morceau par morceau.","Il peut « halluciner » : on vérifie toujours l'essentiel."],
 quiz:[
  {q:"Comment une IA générative de texte produit-elle sa réponse ?",o:["Elle copie une page Internet","Elle prédit la suite la plus plausible, morceau par morceau","Un humain écrit la réponse en direct"],a:1,e:"Elle génère des « tokens » successifs selon ce qu'elle a appris."},
  {q:"Que désigne une « hallucination » d'IA ?",o:["Une image floue","Une information fausse affirmée avec assurance","Une panne du serveur"],a:1,e:"D'où l'importance de vérifier les informations importantes."},
  {q:"Qu'est-ce qu'un « token » ?",o:["Un mot ou bout de mot traité par le modèle","Une pièce de monnaie numérique","Un mot de passe"],a:0,e:"C'est l'unité de texte que le modèle lit et produit."}
 ]},
{id:"fusion",dir:"futur",domain:"sciences",min:5,
 title:"La fusion nucléaire",hook:"Reproduire sur Terre l'énergie des étoiles.",
 read:[
  ["Fusion ou fission ?","Les centrales nucléaires actuelles utilisent la fission : on casse des noyaux lourds (uranium). La fusion fait l'inverse : on assemble des noyaux légers, des formes d'hydrogène (deutérium et tritium), pour former de l'hélium. C'est ce qui se passe dans le Soleil."],
  ["Pourquoi c'est prometteur","La fusion libère énormément d'énergie, sans émettre de CO₂, avec des combustibles abondants et des déchets bien moins durables que ceux de la fission."],
  ["Pourquoi c'est si dur","Il faut chauffer la matière à plus de 100 millions de degrés : elle devient un « plasma » qu'aucune paroi ne peut toucher. On le maintient grâce à de puissants aimants, dans une machine en forme d'anneau appelée tokamak."],
  ["Où en est-on","Le grand projet international ITER est en construction à Saint-Paul-lez-Durance, en Provence. Il doit démontrer la faisabilité scientifique, pas encore produire de l'électricité pour le réseau. Une production commerciale n'est pas attendue avant de nombreuses années."]
 ],
 more:"En 2022, le laboratoire américain NIF a obtenu, pour la première fois, plus d'énergie de la fusion que l'énergie laser envoyée sur la cible. C'est une étape scientifique, encore loin d'une centrale.",
 story:[["Le Soleil","H + H → He","Des noyaux légers fusionnent et libèrent de l'énergie."],["Fission","≠ Fusion","Nos centrales cassent l'uranium ; la fusion assemble."],["Le défi","100 M °C","Plus chaud que le cœur du Soleil."],["Le tokamak","Aimants","Un anneau magnétique pour tenir le plasma."],["ITER","Provence","Le grand projet international en construction."]],
 keys:["La fusion assemble des noyaux légers ; la fission casse des noyaux lourds.","Il faut un plasma à plus de 100 millions de degrés, tenu par des aimants.","ITER, en Provence, doit prouver la faisabilité scientifique."],
 quiz:[
  {q:"Quelle réaction utilisent les centrales nucléaires actuelles ?",o:["La fusion","La fission","La combustion"],a:1,e:"La fission de noyaux lourds, comme l'uranium."},
  {q:"Comment s'appelle la machine en anneau qui confine le plasma ?",o:["Un tokamak","Un cyclotron","Un réacteur à eau"],a:0,e:"Le tokamak utilise de puissants champs magnétiques."},
  {q:"Où se construit ITER ?",o:["En Suisse","En Provence, en France","Au Japon"],a:1,e:"À Saint-Paul-lez-Durance, près du site de Cadarache."}
 ]},
{id:"vieillissement",dir:"futur",domain:"monde",min:5,
 title:"Une population qui vieillit",hook:"Un des grands défis des prochaines décennies.",
 read:[
  ["Deux mouvements","Dans de nombreux pays, dont la France, on vit plus longtemps et on fait moins d'enfants. Résultat : la part des personnes âgées dans la population augmente."],
  ["Le seuil clé","Pour qu'une population se renouvelle sans immigration, il faut en moyenne environ 2,1 enfants par femme. La France est passée sous ce seuil ces dernières années, comme la plupart des pays européens."],
  ["Les conséquences","Moins d'actifs pour plus de retraités : cela pèse sur le financement des retraites et de la santé. Les besoins en aide à domicile, en logements adaptés et en soins augmentent."],
  ["Des pistes","Travailler plus longtemps, augmenter l'emploi des jeunes et des seniors, favoriser la natalité, l'immigration de travail, l'innovation dans la santé (« silver économie ») : chaque option fait débat."]
 ],
 more:"Le Japon, l'Italie ou la Corée du Sud sont parmi les pays les plus avancés dans ce vieillissement : ils servent souvent d'exemples pour anticiper.",
 story:[["Deux tendances","↑ ↓","On vit plus longtemps, on fait moins d'enfants."],["Le seuil","2,1","Enfants par femme pour renouveler une population."],["Moins d'actifs","Retraites","Le financement devient plus difficile."],["Des besoins","Soins","Aide, logement, santé : tout s'adapte."],["Des choix","Débat","Chaque solution a ses partisans et ses critiques."]],
 keys:["On vit plus longtemps et on fait moins d'enfants : la population vieillit.","Le seuil de renouvellement est d'environ 2,1 enfants par femme.","Cela pèse sur les retraites et la santé, et ouvre des débats."],
 quiz:[
  {q:"Quel est le seuil de renouvellement des générations ?",o:["Environ 1,5 enfant par femme","Environ 2,1 enfants par femme","Environ 3 enfants par femme"],a:1,e:"Environ 2,1 : un peu plus de 2 pour compenser la mortalité avant l'âge adulte."},
  {q:"Quelles sont les deux causes du vieillissement ?",o:["Plus d'espérance de vie et moins de naissances","Plus de naissances et plus d'immigration","Moins d'espérance de vie et plus de naissances"],a:0,e:"On vit plus longtemps et la natalité baisse."},
  {q:"Que désigne la « silver économie » ?",o:["Le marché des métaux précieux","Les activités liées aux besoins des seniors","L'épargne retraite uniquement"],a:1,e:"Services, produits et innovations pour les personnes âgées."}
 ]}
];

/* Leçons au format complet (≈ 10 min) : lecture longue, vidéo commentée, banque d'exercices variés.
   k = compétence travaillée : dates, ordre, personnages, mecanismes, vocabulaire, lieux */
const FULL_LESSONS = [
{id:"gutenberg",dir:"passe",tags:["histoire","inventions","litterature"],epochs:["moyenage","renaissance"],full:true,
 title:"Gutenberg et l'imprimerie",hook:"Comment une machine a fait circuler les idées dans toute l'Europe.",
 read:[
  ["Avant l'imprimerie","Au Moyen Âge, en Europe, chaque livre est copié à la main. D'abord dans les monastères, puis, à partir du XIIIe siècle, dans des ateliers en ville qui travaillent pour les universités. Copier une Bible complète peut demander des mois, voire des années. Les livres sont donc rares, chers, et réservés à une petite partie de la population : le clergé, les nobles, les savants."],
  ["Un orfèvre de Mayence","Johannes Gutenberg naît vers 1400 à Mayence, en Allemagne. Il est formé au travail des métaux, ce qui sera décisif. Dans les années 1430, il vit à Strasbourg et y mène des recherches secrètes. Revenu à Mayence, il met au point, vers 1450, un procédé complet d'impression avec l'aide d'un financier, Johann Fust."],
  ["Quatre innovations réunies","Son génie n'est pas une seule invention, mais un système. 1) Des caractères mobiles en métal : chaque lettre est une petite pièce réutilisable. 2) Un moule à main qui permet de fondre ces lettres en série, toutes identiques. 3) Une encre à base d'huile, qui accroche bien au métal. 4) Une presse à vis, inspirée des pressoirs à vin, pour appliquer la feuille avec une pression régulière. On compose une page, on l'imprime autant de fois qu'on veut, puis on réutilise les lettres pour la page suivante."],
  ["La Bible de Gutenberg","Vers 1455, il achève une Bible en latin, dite « Bible à 42 lignes » (le nombre de lignes par colonne). Elle est tirée à environ 180 exemplaires, sur papier ou sur parchemin. Il en reste une cinquantaine aujourd'hui dans le monde. Peu après, Fust lui fait un procès pour récupérer son argent et reprend l'atelier. Gutenberg meurt en 1468, sans avoir fait fortune."],
  ["Une diffusion fulgurante","L'invention se répand très vite. Des ateliers ouvrent à Rome, Venise, Lyon, Paris (dès 1470, à la Sorbonne)… Vers 1500, plus de 200 villes européennes ont une imprimerie, et plusieurs millions de livres ont été imprimés. On appelle « incunables » les livres imprimés avant 1501. Venise devient un grand centre, notamment grâce à l'imprimeur Alde Manuce et à ses livres de petit format, faciles à transporter."],
  ["Des idées qui voyagent","Les textes circulent plus vite, moins chers, et à l'identique : une erreur ou une idée n'est plus modifiée à chaque copie. Cela aide les savants de la Renaissance à partager leurs travaux. En 1517, les thèses de Martin Luther, imprimées et réimprimées, se diffusent dans tout le monde germanique en quelques semaines : c'est l'un des moteurs de la Réforme protestante. L'imprimerie change durablement l'accès au savoir."]
 ],
 know:"L'impression avec caractères mobiles existait déjà en Asie. En Chine, Bi Sheng utilise des caractères en argile vers 1040. En Corée, le « Jikji », imprimé en 1377 avec des caractères en métal, est le plus ancien livre de ce type conservé. Il se trouve aujourd'hui à la Bibliothèque nationale de France, à Paris.",
 words:[["Caractère mobile","Petite pièce portant une lettre, qu'on assemble puis réutilise."],["Incunable","Livre imprimé en Europe avant 1501."],["Typographie","L'art d'assembler et de mettre en forme les caractères."]],
 more:"On parle parfois de « révolution de l'imprimerie » : comme Internet plus tard, elle a fait baisser le coût de diffusion d'une idée, avec des effets à la fois positifs (savoir partagé) et inquiétants pour l'époque (pamphlets, rumeurs, censure).",
 word:{w:"essor",nat:"nom masculin",def:"Développement rapide et important de quelque chose.",ex:"Après 1450, l'imprimerie connaît un essor fulgurant dans toute l'Europe.",syn:["expansion","croissance","envol"],q:"Après 1450, l'imprimerie connaît un véritable ___ en Europe.",o:["essor","déclin","échec"],a:0,e:"Un essor : un développement rapide. Le contraire serait un déclin."},
 today:"Internet et les réseaux sociaux sont souvent comparés à l'imprimerie : eux aussi font chuter le coût de diffusion d'une idée. Avec les mêmes effets : plus de savoir partagé… et plus de rumeurs. Vérifier ses sources, c'est le bon réflexe hérité de cette révolution.",
 tell:["Le plus ancien livre imprimé avec des caractères en métal n'est pas européen : c'est le Jikji, coréen, de 1377. Et il est conservé à Paris, à la Bibliothèque nationale de France.","Gutenberg a lancé une révolution sans en profiter : son financier lui a fait un procès et a récupéré l'atelier.","Le mot « incunable » vient du latin « cunabula », le berceau : ce sont les livres du berceau de l'imprimerie."],
 model:"Vers 1450, à Mayence, Gutenberg met au point un système d'impression avec des lettres en métal réutilisables et une presse. Les livres deviennent plus nombreux et moins chers, ce qui accélère la diffusion des idées en Europe.",
 check:[["Vers 1450, à Mayence",["1450","mayence","xve","15e","quinzi"]],["Des lettres en métal réutilisables",["métal","metal","lettre","caract","mobile"]],["Les idées circulent plus vite",["idée","idee","diffus","circul","savoir","partag"]]],
 related:["internet","ia-generative"],
 story:[
  {y:"scene",sc:"g_hero",p:{i:"book",tags:["Mayence","Vers 1450"]},k:"Mayence, vers 1450",big:"Gutenberg",v:"Au milieu du quinzième siècle, à Mayence, en Allemagne, un orfèvre nommé Gutenberg va changer la façon dont les idées circulent en Europe."},
  {y:"scene",sc:"g_vs",p:{a:["Avant","Copié à la main","book"],b:["Après","Imprimé en série","news"],mid:"→"},k:"Avant / après",big:"Des mois → des jours",v:"Avant lui, un livre se copie à la main, ligne après ligne, et cela peut prendre des mois. Avec l'imprimerie, les pages s'empilent en quelques heures."},
  {y:"scene",sc:"g_cycle",p:{items:["Lettres en métal","Moule","Encre à l'huile","Presse"],i:"chip"},k:"Son idée",big:"4 innovations réunies",v:"Son génie, c'est un système complet : des lettres en métal réutilisables, un moule pour les fabriquer en série, une encre à l'huile, et une presse inspirée des pressoirs à vin."},
  {y:"scene",sc:"g_steps",p:{items:["Assembler les lettres","Encrer la page","Presser le papier","Réutiliser les lettres"]},k:"Le principe",big:"Assembler, presser, réutiliser",v:"On assemble les lettres pour composer une page, on presse la feuille, on l'imprime autant de fois que nécessaire, puis on réutilise les lettres pour la page suivante."},
  {y:"scene",sc:"g_count",p:{pct:100,i:"book",t:"exemplaires de la Bible"},k:"Vers 1455",big:"180",count:180,v:"Vers 1455, il imprime une Bible en latin, tirée à environ cent quatre-vingts exemplaires."},
  {y:"scene",sc:"g_dots",p:{k:28,total:100,t:"une cinquantaine encore conservés"},k:"Aujourd'hui",big:"≈ 50 conservés",v:"Il en reste aujourd'hui une cinquantaine, conservés comme des trésors dans des bibliothèques du monde entier."},
  {y:"scene",sc:"g_time",p:{items:[["XIe s.","Chine"],["1377","Corée"],["1450","Mayence"],["1455","La Bible"]],hl:2},k:"Une longue histoire",big:"De l'Asie à l'Europe",v:"L'impression avec des caractères mobiles existait déjà en Chine vers 1040, puis en Corée en 1377. Gutenberg l'adapte à l'Europe vers 1455. Et en 1517, Luther en profite."},
  {y:"scene",sc:"g_ripple",p:{label:"200+ villes",seed:5},k:"Vers 1500",big:"200+ villes",v:"Depuis Mayence, l'invention se répand très vite : vers l'an 1500, plus de deux cents villes européennes ont déjà leur imprimerie."},
  {y:"scene",sc:"g_hero",p:{i:"news",tags:["Martin Luther","1517"]},k:"1517",big:"Les idées de Luther",v:"En 1517, les idées de Martin Luther sont imprimées et réimprimées : elles traversent le monde germanique en quelques semaines. C'est un moteur de la Réforme protestante."},
  {y:"scene",sc:"g_hero",p:{i:"book",tags:["Savoir partagé"]},k:"À retenir",big:"Le savoir partagé",v:"À retenir : l'imprimerie rend les livres moins rares, moins chers, et tous identiques. Le savoir devient beaucoup plus partagé."}
 ],
 keys:["Vers 1450, à Mayence, Gutenberg réunit caractères mobiles en métal, moule, encre à l'huile et presse.","La Bible de Gutenberg (vers 1455) est tirée à environ 180 exemplaires.","Vers 1500, plus de 200 villes européennes impriment : les idées circulent vite (Renaissance, Réforme).","Les caractères mobiles existaient déjà en Chine et en Corée."],
 ex:[
  {t:"qcm",k:"dates",q:"Vers quelle année Gutenberg met-il au point son imprimerie ?",o:["Vers 1250","Vers 1450","Vers 1650"],a:1,e:"Vers 1450, à Mayence. Sa Bible est achevée vers 1455."},
  {t:"vf",k:"mecanismes",q:"Gutenberg a inventé le papier.",a:false,e:"Faux. Le papier a été inventé en Chine, plus de mille ans avant lui. Gutenberg invente un système d'impression."},
  {t:"ordre",k:"ordre",q:"Remets ces événements dans l'ordre chronologique.",items:["Caractères en argile en Chine","Le Jikji imprimé en Corée","La Bible de Gutenberg","Les thèses de Luther imprimées"],e:"Vers 1040, 1377, vers 1455, puis 1517."},
  {t:"paires",k:"personnages",q:"Associe chaque personnage à son rôle.",pairs:[["Gutenberg","Inventeur de l'imprimerie en Europe"],["Johann Fust","Son financier"],["Martin Luther","Figure de la Réforme"],["Alde Manuce","Imprimeur à Venise"]],e:"Fust finance puis récupère l'atelier ; Luther profite de l'imprimerie ; Alde Manuce invente les livres de petit format."},
  {t:"trous",k:"vocabulaire",q:"Un livre imprimé en Europe avant 1501 s'appelle un ___.",o:["manuscrit","incunable","parchemin"],a:1,e:"Un incunable. Un manuscrit, lui, est écrit à la main."},
  {t:"qcm",k:"mecanismes",q:"De quoi s'inspire la presse de Gutenberg ?",o:["Des pressoirs à vin","Des moulins à eau","Des métiers à tisser"],a:0,e:"Des pressoirs à vin, qui exercent une pression régulière grâce à une vis."},
  {t:"qcm",k:"lieux",q:"Dans quelle ville Gutenberg installe-t-il son atelier ?",o:["Venise","Paris","Mayence"],a:2,e:"À Mayence, sa ville natale, en Allemagne."},
  {t:"vf",k:"dates",q:"La Bible de Gutenberg a été tirée à des dizaines de milliers d'exemplaires.",a:false,e:"Faux : environ 180 exemplaires. Il en reste une cinquantaine aujourd'hui."}
 ],
 expert:[
  {t:"qcm",k:"lieux",q:"Dans quelle ville Gutenberg a-t-il mis au point son imprimerie ?",o:["Mayence","Venise","Strasbourg"],a:0,e:"À Mayence, même s'il avait déjà fait des essais à Strasbourg."},
  {t:"qcm",k:"mecanismes",q:"Quel alliage Gutenberg utilisait-il pour fondre ses caractères ?",o:["Plomb, étain et antimoine","Fer et cuivre","Or et argent"],a:0,e:"Un alliage à base de plomb, assez fusible et assez dur."},
  {t:"vf",k:"personnages",q:"Le premier livre connu imprimé avec des caractères mobiles en métal vient de Corée, avant Gutenberg.",a:true,e:"Vrai : le Jikji, imprimé en Corée en 1377."}
 ]},

{id:"effet-serre",dir:"present",tags:["nature","sciences"],full:true,
 title:"L'effet de serre, en clair",hook:"Indispensable à la vie… et pourtant au cœur du réchauffement.",
 read:[
  ["Le mécanisme","Le Soleil envoie de l'énergie, surtout sous forme de lumière visible. Une partie chauffe le sol et les océans. La Terre, à son tour, renvoie cette chaleur vers l'espace sous forme de rayonnement infrarouge, invisible à l'œil. Certains gaz de l'atmosphère absorbent une partie de ce rayonnement et en renvoient une part vers le sol. C'est l'effet de serre : une sorte de couverture autour de la planète."],
  ["Heureusement qu'il existe","Sans effet de serre, la température moyenne à la surface de la Terre serait d'environ −18 °C : une planète gelée. Grâce à lui, elle est d'environ +15 °C. L'effet de serre naturel est donc indispensable à la vie telle que nous la connaissons."],
  ["Les gaz en jeu","Le principal gaz à effet de serre naturel est la vapeur d'eau. Viennent ensuite le dioxyde de carbone (CO₂), le méthane (CH₄) et le protoxyde d'azote (N₂O), ainsi que des gaz fabriqués par l'industrie. Le méthane réchauffe beaucoup plus que le CO₂ à quantité égale, mais il ne reste qu'une dizaine d'années dans l'air. Une partie du CO₂, elle, y reste des siècles."],
  ["Ce que les humains ajoutent","Depuis la révolution industrielle, nous brûlons du charbon, du pétrole et du gaz, et nous déboisons : cela libère du CO₂. L'élevage, les rizières, les décharges et les fuites de gaz émettent du méthane ; les engrais agricoles, du protoxyde d'azote. La concentration de CO₂ est passée d'environ 280 ppm avant l'ère industrielle à plus de 420 ppm aujourd'hui."],
  ["La conséquence","L'effet de serre est renforcé : la Terre se réchauffe. Selon le GIEC, le groupe d'experts de l'ONU sur le climat, la température moyenne a déjà augmenté de plus de 1 °C depuis la fin du XIXe siècle. L'océan absorbe environ un quart du CO₂ que nous émettons, ce qui le rend plus acide et fragilise les coraux et les coquillages."],
  ["Une histoire scientifique ancienne","L'idée n'est pas récente. Le Français Joseph Fourier la décrit dès 1824. En 1859, l'Irlandais John Tyndall mesure en laboratoire que certains gaz retiennent la chaleur. En 1896, le Suédois Svante Arrhenius calcule que doubler le CO₂ réchaufferait la planète de plusieurs degrés. En 2015, l'Accord de Paris fixe l'objectif de limiter le réchauffement bien en dessous de 2 °C."]
 ],
 know:"Le trou dans la couche d'ozone et le réchauffement climatique sont deux problèmes différents. La couche d'ozone nous protège des rayons ultraviolets ; elle a été abîmée par certains gaz (les CFC), interdits par le protocole de Montréal en 1987. Elle se reconstitue lentement.",
 words:[["ppm","« Parties par million » : 420 ppm, c'est 420 molécules de CO₂ pour un million de molécules d'air."],["Infrarouge","Rayonnement de chaleur, invisible à l'œil nu."],["GIEC","Groupe d'experts de l'ONU qui fait la synthèse des connaissances sur le climat."]],
 more:"Le réchauffement n'est pas uniforme : il est plus fort sur les continents que sur les océans, et beaucoup plus marqué dans l'Arctique, qui se réchauffe nettement plus vite que la moyenne mondiale.",
 word:{w:"corroborer",nat:"verbe",def:"Confirmer une idée ou un fait en apportant de nouvelles preuves.",ex:"Les mesures de Tyndall ont corroboré l'intuition de Fourier.",syn:["confirmer","appuyer","étayer"],q:"Les relevés de température ___ les calculs des chercheurs.",o:["corroborent","contredisent","ignorent"],a:0,e:"Corroborer, c'est confirmer avec de nouvelles preuves."},
 today:"Quand on parle de « bilan carbone », de « neutralité carbone » ou d'une COP au journal télévisé, ce sont ces gaz qui sont en jeu. Bon repère pour la conversation : en France, les transports sont le premier secteur émetteur de gaz à effet de serre.",
 tell:["Sans effet de serre, il ferait −18 °C en moyenne sur Terre : on lui doit la vie telle qu'on la connaît.","Dès 1896, le Suédois Svante Arrhenius avait calculé qu'ajouter du CO₂ réchaufferait la planète.","Le trou dans la couche d'ozone n'a rien à voir avec le réchauffement : c'est un autre problème, en voie de réparation depuis l'interdiction des CFC en 1987."],
 model:"L'effet de serre est un phénomène naturel : certains gaz de l'atmosphère retiennent une partie de la chaleur renvoyée par la Terre. En ajoutant du CO₂ et du méthane, les activités humaines le renforcent, ce qui réchauffe la planète.",
 check:[["Un phénomène naturel",["naturel","nature","vital"]],["Des gaz qui retiennent la chaleur",["gaz","co2","co₂","méthane","methane","chaleur"]],["Renforcé par les activités humaines",["humain","homme","pollution","fossile","pétrole","petrole","charbon","activit","réchauff","rechauff"]]],
 related:["fusion","artemis"],
 story:[
  {y:"scene",sc:"g_hero",p:{i:"earth",tags:["Une couverture invisible"]},k:"Comprendre aujourd'hui",big:"L'effet de serre",v:"L'effet de serre, c'est une sorte de couverture invisible autour de la Terre. Voyons comment elle fonctionne."},
  {y:"scene",sc:"g_steps",p:{items:["Le Soleil chauffe la Terre","La Terre renvoie des infrarouges","Certains gaz en retiennent une partie"]},k:"Le mécanisme",big:"Une chaleur retenue",v:"Le Soleil chauffe le sol et les océans. La Terre renvoie cette chaleur en infrarouge, et certains gaz en retiennent une partie."},
  {y:"scene",sc:"g_vs",p:{a:["Sans effet de serre","−18 °C","moon"],b:["Avec effet de serre","+15 °C","sun"],mid:"→"},k:"Température moyenne",big:"Indispensable à la vie",v:"Sans effet de serre, il ferait en moyenne moins dix-huit degrés sur Terre. Avec lui, environ quinze degrés."},
  {y:"scene",sc:"g_cycle",p:{items:["Vapeur d'eau","CO₂","Méthane","N₂O"],i:"thermo"},k:"Les principaux gaz",big:"Quatre gaz clés",v:"Les principaux gaz à effet de serre sont la vapeur d'eau, le dioxyde de carbone, le méthane et le protoxyde d'azote."},
  {y:"scene",sc:"g_bars",p:{items:[["Avant 1850",280,"280 ppm"],["Aujourd'hui",420,"420+ ppm"]],hl:1},k:"CO₂ dans l'air",big:"280 → 420+ ppm",v:"La quantité de CO₂ dans l'air est passée d'environ deux cent quatre-vingts à plus de quatre cent vingt parties par million."},
  {y:"scene",sc:"g_steps",p:{items:["Charbon, pétrole, gaz","Déforestation","Élevage et rizières","Engrais agricoles"]},k:"D'où ça vient",big:"Nos activités",v:"Ces gaz viennent surtout des énergies fossiles, de la déforestation, de l'élevage, des rizières et des engrais."},
  {y:"scene",sc:"g_gauge",p:{v:.55,l:"0 °C",r:"+2 °C"},k:"Depuis la fin du XIXe siècle",big:"+1 °C et plus",v:"Résultat : la Terre s'est déjà réchauffée de plus d'un degré depuis la fin du dix-neuvième siècle."},
  {y:"scene",sc:"g_time",p:{items:[["1824","Fourier"],["1859","Tyndall"],["1896","Arrhenius"],["2015","Accord de Paris"]],hl:3},k:"Une science ancienne",big:"Près de 200 ans",v:"Fourier décrit le phénomène en 1824, Tyndall le mesure en 1859, Arrhenius calcule l'effet du CO₂ en 1896. En 2015, l'Accord de Paris fixe un objectif commun."},
  {y:"scene",sc:"g_dots",p:{k:25,total:100,t:"du CO₂ émis est absorbé par l'océan, qui s'acidifie"},k:"L'océan",big:"≈ 1/4",v:"L'océan absorbe environ un quart du CO₂ que nous émettons. Il nous aide, mais il devient plus acide."},
  {y:"scene",sc:"g_hero",p:{i:"earth",tags:["Naturel","Amplifié"]},k:"À retenir",big:"Naturel, mais amplifié",v:"À retenir : l'effet de serre est naturel et vital. C'est son renforcement par nos émissions qui réchauffe la planète."}
 ],
 keys:["L'effet de serre est naturel : sans lui, il ferait −18 °C en moyenne au lieu de +15 °C.","Vapeur d'eau, CO₂, méthane et protoxyde d'azote sont les principaux gaz.","Nos émissions ont fait passer le CO₂ de 280 à plus de 420 ppm : +1 °C et plus déjà.","Fourier (1824), Tyndall (1859), Arrhenius (1896) : une science ancienne."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"Sans effet de serre, quelle serait la température moyenne sur Terre ?",o:["Environ +30 °C","Environ −18 °C","Environ +15 °C"],a:1,e:"Environ −18 °C. Grâce à l'effet de serre naturel, elle est d'environ +15 °C."},
  {t:"vf",k:"mecanismes",q:"Le trou dans la couche d'ozone est la cause principale du réchauffement climatique.",a:false,e:"Faux : ce sont deux problèmes différents. Le réchauffement vient surtout des gaz à effet de serre."},
  {t:"ordre",k:"ordre",q:"Remets ces étapes de l'histoire du climat dans l'ordre.",items:["Fourier décrit l'effet de serre","Tyndall le mesure en laboratoire","Arrhenius calcule l'effet du CO₂","L'Accord de Paris"],e:"1824, 1859, 1896, puis 2015."},
  {t:"paires",k:"mecanismes",q:"Associe chaque gaz à une source importante.",pairs:[["CO₂","Charbon, pétrole et gaz brûlés"],["Méthane","Élevage et rizières"],["Protoxyde d'azote","Engrais agricoles"],["Vapeur d'eau","Principal gaz à effet de serre naturel"]],e:"Chaque gaz a ses sources ; le CO₂ reste le premier responsable du réchauffement d'origine humaine."},
  {t:"trous",k:"vocabulaire",q:"La concentration de CO₂ se mesure souvent en ___ (parties par million).",o:["degrés","ppm","kilomètres"],a:1,e:"En ppm : plus de 420 aujourd'hui, contre environ 280 avant l'ère industrielle."},
  {t:"qcm",k:"dates",q:"Quel objectif fixe l'Accord de Paris (2015) ?",o:["Arrêter tout réchauffement dès 2020","Limiter le réchauffement bien en dessous de 2 °C","Réduire la population mondiale"],a:1,e:"Bien en dessous de 2 °C, en poursuivant les efforts pour 1,5 °C."},
  {t:"vf",k:"mecanismes",q:"Le méthane reste dans l'atmosphère plus longtemps que le CO₂.",a:false,e:"Faux : une dizaine d'années pour le méthane, des siècles pour une partie du CO₂. Mais le méthane réchauffe plus fort."},
  {t:"qcm",k:"lieux",q:"Quelle part du CO₂ émis par les humains l'océan absorbe-t-il ?",o:["Presque tout","Environ un quart","Rien du tout"],a:1,e:"Environ un quart, ce qui rend l'océan plus acide."}
 ],
 expert:[
  {t:"qcm",k:"mecanismes",q:"Pourquoi le méthane inquiète-t-il malgré sa courte durée de vie dans l'air ?",o:["Il réchauffe beaucoup plus que le CO₂ à masse égale","Il détruit directement la couche d'ozone","Il rend l'océan plus salé"],a:0,e:"Sur 100 ans, environ 30 fois plus que le CO₂ à masse égale."},
  {t:"qcm",k:"personnages",q:"Qui a, le premier, calculé l'effet d'un doublement du CO₂ sur la température, en 1896 ?",o:["Svante Arrhenius","Joseph Fourier","John Tyndall"],a:0,e:"Le chimiste suédois Svante Arrhenius."},
  {t:"vf",k:"mecanismes",q:"La vapeur d'eau est le principal gaz à effet de serre naturel.",a:true,e:"Vrai, mais sa quantité dépend surtout de la température : elle amplifie le réchauffement causé par le CO₂."}
 ]}
];

/* Lot 1 : Ératosthène, impressionnisme, mur de Berlin, Union européenne */
FULL_LESSONS.push(
{id:"eratosthene",dir:"passe",tags:["sciences","geo","espace"],epochs:["antiquite"],full:true,
 title:"Ératosthène mesure la Terre",hook:"Avec un bâton et une ombre, il y a plus de 2 200 ans.",
 read:[
  ["Une question immense","Vers 240 av. J.-C., les savants grecs savent déjà que la Terre est ronde : Aristote l'avait déduit, notamment de l'ombre courbe de la Terre sur la Lune pendant les éclipses. Mais quelle est sa taille ? Ératosthène, directeur de la grande bibliothèque d'Alexandrie, en Égypte, la plus riche du monde antique, trouve une méthode étonnamment simple pour la mesurer."],
  ["Le puits de Syène","Il apprend qu'à Syène, l'actuelle Assouan, plus au sud, le jour du solstice d'été à midi, le Soleil éclaire le fond des puits : il est exactement à la verticale, et les objets ne projettent presque pas d'ombre. Syène se trouve en effet tout près du tropique du Cancer, la ligne où le Soleil passe à la verticale une fois par an."],
  ["L'ombre d'Alexandrie","Le même jour, à midi, à Alexandrie, un bâton planté bien droit, un gnomon, projette une petite ombre. Ératosthène mesure l'angle entre les rayons du Soleil et la verticale : environ 7,2°, soit un cinquantième d'un cercle complet, puisque 360 divisé par 7,2 donne 50. Tout le secret tient dans cette petite ombre."],
  ["Le raisonnement","Le Soleil est si loin que ses rayons arrivent quasiment parallèles sur Terre. Si l'ombre change d'une ville à l'autre, c'est que la surface est courbe. L'écart de 7,2° signifie que la distance entre les deux villes représente 1/50 du tour de la Terre. Estimée à 5 000 stades, elle donne 50 × 5 000 = 250 000 stades pour la circonférence."],
  ["Un résultat remarquable","Selon la longueur du stade retenue, débattue par les historiens, on obtient entre 39 000 et 46 000 km environ. La valeur réelle est d'environ 40 000 km. Sans instrument moderne, avec une ombre, de la géométrie et un bon raisonnement, Ératosthène tombe remarquablement près. Sa méthode est encore refaite aujourd'hui par des classes du monde entier."],
  ["Un savant touche-à-tout","Ératosthène est aussi poète, astronome et mathématicien : il invente une méthode pour trouver les nombres premiers, le « crible d'Ératosthène », et dresse l'une des premières cartes du monde avec des lignes de repère. Bien plus tard, Christophe Colomb s'appuiera sur des estimations plus petites de la Terre, ce qui lui fera croire l'Asie toute proche."]],
 know:"On doit aussi à Ératosthène le « crible d'Ératosthène », une méthode pour trouver les nombres premiers encore enseignée aujourd'hui. Il est également considéré comme l'un des fondateurs de la géographie.",
 words:[["Gnomon","Bâton ou tige verticale dont l'ombre sert à mesurer la hauteur du Soleil."],["Solstice d'été","Jour où le Soleil monte le plus haut dans le ciel, vers le 21 juin dans l'hémisphère Nord."],["Circonférence","La longueur du tour d'un cercle, ou de la Terre."]],
 more:"La distance entre Alexandrie et Syène n'était pas mesurée précisément, et les deux villes ne sont pas exactement sur le même méridien. Certaines erreurs se sont compensées : c'est la méthode, plus que le chiffre exact, qui fait la gloire d'Ératosthène.",
 word:{w:"ingénieux",nat:"adjectif",def:"Qui fait preuve d'habileté et d'astuce pour trouver une solution.",ex:"Ératosthène a trouvé un moyen ingénieux de mesurer la Terre avec une simple ombre.",syn:["astucieux","inventif","habile"],q:"Mesurer la Terre avec une ombre : quelle idée ___ !",o:["ingénieuse","ingénue","ingrate"],a:0,e:"Ingénieux : astucieux. Attention à « ingénu », qui veut dire naïf."},
 today:"Le même principe de géométrie sert toujours : les satellites et le GPS calculent ta position à partir de distances et d'angles. Et chaque année, des classes du monde entier refont l'expérience d'Ératosthène en comparant l'ombre d'un bâton dans deux villes.",
 tell:["Il y a plus de 2 200 ans, un savant a mesuré le tour de la Terre avec un bâton et son ombre, et il est tombé remarquablement près de la vraie valeur.","Ératosthène dirigeait la bibliothèque d'Alexandrie, la plus célèbre de l'Antiquité.","On lui doit aussi une méthode pour trouver les nombres premiers, le « crible d'Ératosthène », encore enseignée au collège."],
 model:"Vers 240 av. J.-C., Ératosthène compare l'ombre d'un bâton à Alexandrie avec l'absence d'ombre à Syène, le même jour à midi. L'écart de 7,2° correspond à 1/50 du tour de la Terre : il en déduit une circonférence proche des 40 000 km réels.",
 check:[["Une ombre comparée dans deux villes",["ombre","bâton","baton","syène","syene","alexandrie"]],["L'angle de 7,2°, soit 1/50 du cercle",["7,2","7.2","1/50","cinquanti","angle"]],["Un résultat proche de 40 000 km",["40 000","40000","circonf","tour de la terre"]]],
 related:["artemis","pyramides"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"globe","tags":["Alexandrie","240 av. J.-C."]},"k":"Antiquité","big":"Mesurer la Terre","v":"Il y a plus de deux mille deux cents ans, un savant grec a mesuré la Terre entière. Avec un simple bâton."},
  {"y":"scene","sc":"g_hero","p":{"i":"book","tags":["Bibliothèque","Alexandrie"]},"k":"Le savant","big":"Ératosthène","v":"Ératosthène dirige la grande bibliothèque d'Alexandrie, en Égypte, la plus riche du monde antique."},
  {"y":"scene","sc":"g_vs","p":{"a":["Syène","Pas d'ombre","sun"],"b":["Alexandrie","Une ombre","globe"],"mid":"≠"},"k":"Le même jour, à midi","big":"Deux ombres différentes","v":"Le même jour à midi, à Syène, le Soleil est à la verticale : pas d'ombre. À Alexandrie, un bâton projette une petite ombre."},
  {"y":"scene","sc":"g_gauge","p":{"v":0.08,"l":"0°","r":"90°"},"k":"Alexandrie, à midi","big":"7,2°","v":"Ératosthène mesure l'angle de cette ombre : environ sept degrés, soit un cinquantième d'un cercle complet."},
  {"y":"scene","sc":"g_dots","p":{"k":1,"total":50,"t":"7,2° = 1 part sur 50 du cercle"},"k":"Le calcul","big":"1 / 50","v":"La distance entre les deux villes représente donc un cinquantième du tour de la Terre."},
  {"y":"scene","sc":"g_steps","p":{"items":["Distance : 5 000 stades","On multiplie par 50","Tour : 250 000 stades"]},"k":"Le raisonnement","big":"× 50","v":"Il suffit de multiplier la distance entre les deux villes par cinquante pour obtenir le tour de la Terre."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Ératosthène",39,"≈ 39 000 km"],["Valeur réelle",40,"≈ 40 000 km"]],"hl":1},"k":"Le résultat","big":"Presque parfait","v":"Selon la longueur du stade, son résultat tombe très près des quarante mille kilomètres réels."},
  {"y":"scene","sc":"g_time","p":{"items":[["−350","Aristote"],["−240","Ératosthène"],["1492","Colomb"],["Auj.","Satellites"]],"hl":1},"k":"Une longue histoire","big":"Une idée ancienne","v":"Aristote avait montré que la Terre est ronde. Ératosthène l'a mesurée. Aujourd'hui, les satellites confirment son génie."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Mesure de la Terre","Crible des nombres","Carte du monde"],"i":"bulb"},"k":"Un touche-à-tout","big":"Un esprit universel","v":"Astronome, mathématicien, géographe : Ératosthène a aussi inventé une méthode pour trouver les nombres premiers."},
  {"y":"scene","sc":"g_hero","p":{"i":"bulb","tags":["Observer","Raisonner","Calculer"]},"k":"À retenir","big":"Une ombre, une idée","v":"À retenir : avec une ombre, de la géométrie et un bon raisonnement, Ératosthène a mesuré la Terre il y a plus de deux mille ans."}],
 keys:["Vers 240 av. J.-C., Ératosthène compare l'ombre d'un bâton à Syène et à Alexandrie.","Un écart de 7,2° correspond à 1/50 du tour de la Terre.","Il obtient une valeur proche des 40 000 km réels.","Les Grecs savaient déjà que la Terre est ronde : il en a mesuré la taille."],
 ex:[
  {t:"qcm",k:"dates",q:"Vers quelle époque Ératosthène mesure-t-il la Terre ?",o:["Vers 240 av. J.-C.","Vers l'an 1000","Vers 1500"],a:0,e:"Vers 240 av. J.-C., dans l'Égypte grecque."},
  {t:"vf",k:"mecanismes",q:"Ératosthène a été le premier à affirmer que la Terre est ronde.",a:false,e:"Faux : Aristote et d'autres Grecs le savaient déjà. Ératosthène, lui, a mesuré sa taille."},
  {t:"qcm",k:"mecanismes",q:"Quel outil Ératosthène utilise-t-il à Alexandrie ?",o:["Un bâton planté droit","Une lunette astronomique","Une boussole"],a:0,e:"Un simple bâton, un gnomon : on mesure l'angle de son ombre."},
  {t:"trous",k:"vocabulaire",q:"Le bâton vertical dont on mesure l'ombre s'appelle un ___.",o:["gnomon","compas","sextant"],a:0,e:"Le gnomon : l'ancêtre du cadran solaire."},
  {t:"qcm",k:"mecanismes",q:"Un angle de 7,2° représente quelle part d'un cercle ?",o:["1/10","1/50","1/360"],a:1,e:"360 ÷ 7,2 = 50."},
  {t:"paires",k:"lieux",q:"Associe chaque lieu à son rôle dans l'expérience.",pairs:[["Syène","Le Soleil y est à la verticale"],["Alexandrie","Le bâton y projette une ombre"],["Tropique du Cancer","Passe tout près de Syène"]],e:"C'est la position de Syène, près du tropique, qui rend l'expérience possible."},
  {t:"ordre",k:"ordre",q:"Remets le raisonnement dans l'ordre.",items:["Observer l'absence d'ombre à Syène","Mesurer l'ombre à Alexandrie","Trouver l'angle de 7,2°","Multiplier la distance par 50"],e:"Observer, mesurer, calculer l'angle, puis en déduire le tour complet."},
  {t:"qcm",k:"lieux",q:"Dans quel pays se trouve Assouan, l'ancienne Syène ?",o:["En Grèce","En Égypte","En Italie"],a:1,e:"En Égypte, au sud du pays, sur le Nil."}
 ],
 expert:[
  {t:"qcm",k:"mecanismes",q:"Pourquoi Ératosthène peut-il supposer que les rayons du Soleil arrivent parallèles ?",o:["Parce que le Soleil est extrêmement loin de la Terre","Parce que la lumière ne se courbe jamais","Parce que les deux villes sont à la même altitude"],a:0,e:"Le Soleil est à environ 150 millions de km : à l'échelle de la Terre, ses rayons sont quasiment parallèles."},
  {t:"vf",k:"mecanismes",q:"Si la Terre était plate, le bâton d'Alexandrie ne projetterait pas d'ombre non plus ce jour-là.",a:true,e:"Vrai : avec des rayons parallèles et une Terre plate, l'angle serait le même partout, donc aucune ombre à Alexandrie."},
  {t:"qcm",k:"mecanismes",q:"Avec la même méthode, à combien de stades correspondrait un écart d'angle de 36° ?",o:["25 000 stades","50 000 stades","180 000 stades"],a:0,e:"36° = 5 × 7,2°, donc 5 × 5 000 = 25 000 stades."}
 ]},

{id:"impressionnisme",dir:"passe",tags:["arts"],epochs:["xix"],full:true,
 title:"L'impressionnisme",hook:"Un nom né d'une moquerie, devenu un mouvement majeur.",
 read:[
  ["L'art officiel","Au XIXe siècle, en France, l'Académie des beaux-arts dicte le bon goût. Le Salon, grande exposition officielle à Paris, décide qui sera exposé et donc qui pourra vendre. Il valorise les grands sujets historiques ou mythologiques, peints en atelier, avec un dessin précis et des couleurs lissées, sans trace de pinceau visible."],
  ["Peindre la lumière","Un groupe de jeunes peintres veut autre chose : saisir la lumière d'un instant, le reflet sur l'eau, la brume d'un matin. Ils peignent souvent en plein air, par petites touches visibles, avec des couleurs claires. Les tubes de peinture, une invention récente, et le train, qui mène vite à la campagne ou à la mer, leur permettent de travailler dehors."],
  ["1874, leur propre exposition","Souvent écartés du Salon, ils organisent leur propre exposition en 1874, à Paris, boulevard des Capucines, dans l'ancien atelier du photographe Nadar. Claude Monet y présente « Impression, soleil levant », une vue du port du Havre dans la brume, peinte en 1872 : un soleil orange, quelques reflets, presque aucun détail."],
  ["Un nom né d'une moquerie","Le critique Louis Leroy se moque du tableau et appelle le groupe « les impressionnistes ». Les artistes reprennent le mot à leur compte. Parmi eux : Monet, Renoir, Degas, Pissarro, Sisley et Berthe Morisot, l'une des rares femmes du groupe. Ils organiseront huit expositions, jusqu'en 1886."],
  ["Les Nymphéas de Giverny","Monet s'installe à Giverny, en Normandie, où il crée un jardin d'eau. Pendant près de trente ans, il y peint quelque 250 toiles de nymphéas, guettant la lumière à chaque heure. Il offre à l'État de grands panneaux, installés en 1927 au musée de l'Orangerie, à Paris : on y est comme plongé dans l'étang."],
  ["Un héritage immense","D'abord critiqués, les impressionnistes deviennent célèbres et leurs toiles valent aujourd'hui des fortunes. Ils ouvrent la voie aux post-impressionnistes Van Gogh, Cézanne ou Gauguin, puis à l'art moderne. Le musée d'Orsay, ouvert en 1986 dans une ancienne gare parisienne, abrite l'une des plus grandes collections impressionnistes au monde."]],
 know:"Monet a peint environ 250 tableaux de nymphéas, inspirés des bassins de son jardin de Giverny. Huit grands panneaux sont exposés au musée de l'Orangerie, à Paris, dans deux salles ovales conçues pour eux.",
 words:[["Touche","Petite trace de pinceau laissée visible sur la toile."],["Plein air","Peindre dehors, face au paysage, plutôt qu'en atelier."],["Salon","Grande exposition officielle de peinture à Paris, au XIXe siècle."]],
 more:"Les impressionnistes profitent aussi du train : ils vont facilement peindre en Normandie ou au bord de la Seine. Et la photographie, en plein essor, les pousse à chercher ce qu'elle ne sait pas encore faire : rendre la couleur et la vibration de la lumière.",
 word:{w:"novateur",nat:"adjectif",def:"Qui apporte quelque chose de nouveau, qui innove.",ex:"La peinture par petites touches était très novatrice en 1874.",syn:["innovant","audacieux","pionnier"],q:"À l'époque, leur façon de peindre était jugée bien trop ___.",o:["novatrice","nocturne","notoire"],a:0,e:"Novateur : qui innove. « Notoire » veut dire connu de tous."},
 today:"Le mot « impressionniste » est entré dans le langage courant, et les expositions consacrées à Monet ou à Van Gogh comptent parmi les plus visitées. Les « expositions immersives », où les tableaux sont projetés en grand, sont une façon moderne de revivre cette peinture de lumière.",
 tell:["Le mot « impressionnisme » vient d'une moquerie : un critique s'est servi du titre d'un tableau de Monet pour se moquer du groupe.","Monet a peint environ 250 tableaux de nymphéas, les fleurs des bassins de son jardin de Giverny.","Ce sont les tubes de peinture, une invention récente à l'époque, qui ont permis aux peintres de travailler en plein air."],
 model:"Au XIXe siècle, des peintres comme Monet ou Renoir veulent saisir la lumière et l'instant, en plein air, par petites touches. Écartés du Salon officiel, ils exposent seuls en 1874. Un critique moqueur leur donne leur nom d'après « Impression, soleil levant ».",
 check:[["Peindre la lumière, en plein air",["lumière","lumiere","plein air","dehors","touche","instant"]],["L'exposition de 1874",["1874","exposition","salon"]],["Le nom vient d'un tableau de Monet",["monet","impression","soleil levant","critique","moqu"]]],
 related:["gutenberg","revolution-francaise"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"palette","tags":["Paris","XIXe siècle"]},"k":"Paris, XIXe siècle","big":"L'impressionnisme","v":"Et si on peignait non pas les choses, mais la lumière qui les touche ? C'est le pari des impressionnistes."},
  {"y":"scene","sc":"g_vs","p":{"a":["Art officiel","En atelier","book"],"b":["Impressionnistes","En plein air","sun"],"mid":"vs"},"k":"Deux visions","big":"Atelier ou plein air","v":"Le Salon officiel aime les grands sujets peints en atelier. Les impressionnistes, eux, sortent peindre dehors."},
  {"y":"scene","sc":"g_steps","p":{"items":["Peindre dehors","Petites touches visibles","Couleurs claires","Saisir l'instant"]},"k":"Leur méthode","big":"Peindre la lumière","v":"Petites touches visibles, couleurs claires, peinture en plein air : il faut saisir l'instant avant que la lumière ne change."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Tubes de peinture","Train","Plein air"],"i":"palette"},"k":"Les nouveautés","big":"Ce qui les libère","v":"Les tubes de peinture et le train leur permettent de travailler au bord de la mer ou à la campagne."},
  {"y":"scene","sc":"g_hero","p":{"i":"sun","tags":["Le Havre","1872"]},"k":"Claude Monet","big":"Impression, soleil levant","v":"Monet peint le port du Havre dans la brume, avec un soleil orange et presque aucun détail."},
  {"y":"scene","sc":"g_hero","p":{"i":"mask","tags":["Louis Leroy","1874"]},"k":"Un critique","big":"« Impressionnistes ! »","v":"En 1874, un critique se moque de ce tableau et appelle le groupe « les impressionnistes ». Le nom reste."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"eye","t":"expositions du groupe, de 1874 à 1886"},"k":"Une aventure collective","big":"8 expositions","v":"Monet, Renoir, Degas, Pissarro, Sisley et Berthe Morisot organisent huit expositions ensemble.","count":8},
  {"y":"scene","sc":"g_dots","p":{"k":20,"total":20,"t":"environ 250 Nymphéas peints à Giverny"},"k":"Giverny","big":"Les Nymphéas","v":"À Giverny, Monet peint pendant près de trente ans environ deux cent cinquante toiles de nymphéas."},
  {"y":"scene","sc":"g_time","p":{"items":[["1872","Le tableau"],["1874","1re exposition"],["1886","Dernière"],["1986","Orsay"]],"hl":1},"k":"De la moquerie au musée","big":"Un long chemin","v":"D'abord moqués, les impressionnistes entrent au musée. Celui d'Orsay ouvre en 1986 dans une ancienne gare."},
  {"y":"scene","sc":"g_orbit","p":{"c":"palette","s":"sun","t":"Van Gogh, Cézanne, l'art moderne"},"k":"À retenir","big":"Peindre l'instant","v":"À retenir : peindre la lumière d'un instant, en plein air. Une révolution qui a ouvert la voie à l'art moderne."}],
 keys:["Les impressionnistes peignent la lumière et l'instant, souvent en plein air.","Ils exposent seuls en 1874, à Paris, chez le photographe Nadar.","Le nom vient d'« Impression, soleil levant » de Monet, repris par un critique moqueur.","Monet, Renoir, Degas, Pissarro, Sisley, Morisot : les grands noms du groupe."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"D'où vient le nom « impressionnisme » ?",o:["D'un manifeste écrit par Renoir","D'un tableau de Monet, repris par un critique moqueur","D'une technique d'imprimerie"],a:1,e:"Louis Leroy s'inspire du titre « Impression, soleil levant » pour se moquer du groupe."},
  {t:"qcm",k:"dates",q:"En quelle année a lieu la première exposition impressionniste ?",o:["1789","1874","1914"],a:1,e:"En 1874, chez Nadar, à Paris."},
  {t:"vf",k:"mecanismes",q:"Les impressionnistes peignaient surtout de grands sujets historiques en atelier.",a:false,e:"Faux : ça, c'était l'art officiel. Eux peignaient la lumière, souvent en plein air."},
  {t:"qcm",k:"mecanismes",q:"Qu'est-ce qui les aide à peindre en plein air ?",o:["Les tubes de peinture","L'électricité","La photographie couleur"],a:0,e:"La peinture en tube, facile à transporter."},
  {t:"paires",k:"personnages",q:"Associe chaque nom à ce qui le caractérise.",pairs:[["Claude Monet","Impression, soleil levant"],["Louis Leroy","Le critique moqueur"],["Nadar","Photographe qui accueille l'exposition"],["Berthe Morisot","Une des rares femmes du groupe"]],e:"Monet peint, Leroy se moque, Nadar accueille, Morisot expose avec eux."},
  {t:"ordre",k:"ordre",q:"Remets ces étapes dans l'ordre.",items:["Monet peint « Impression, soleil levant »","Première exposition chez Nadar","Huitième et dernière exposition du groupe","Ouverture du musée d'Orsay"],e:"1872, 1874, 1886, puis 1986."},
  {t:"trous",k:"vocabulaire",q:"La petite trace de pinceau laissée visible s'appelle une ___.",o:["touche","rature","esquisse"],a:0,e:"La touche : visible chez les impressionnistes, lissée dans l'art officiel."},
  {t:"qcm",k:"lieux",q:"Quel port Monet peint-il dans « Impression, soleil levant » ?",o:["Marseille","Le Havre","Brest"],a:1,e:"Le port du Havre, en Normandie."}
 ],
 expert:[
  {t:"qcm",k:"personnages",q:"Lequel de ces peintres est souvent classé parmi les post-impressionnistes ?",o:["Paul Cézanne","Claude Monet","Alfred Sisley"],a:0,e:"Cézanne, Van Gogh, Gauguin ou Seurat prolongent et transforment l'impressionnisme."},
  {t:"qcm",k:"dates",q:"Combien d'expositions le groupe impressionniste a-t-il organisées entre 1874 et 1886 ?",o:["Trois","Huit","Quinze"],a:1,e:"Huit expositions, de 1874 à 1886."},
  {t:"vf",k:"mecanismes",q:"Le Salon officiel était organisé par les impressionnistes eux-mêmes.",a:false,e:"Faux : c'était l'exposition officielle. Les impressionnistes ont justement créé la leur à côté."}
 ]},

{id:"mur-berlin",dir:"passe",tags:["histoire","politique","geo"],epochs:["xx"],full:true,
 title:"La chute du mur de Berlin",hook:"Une nuit de novembre 1989 qui a changé l'Europe.",
 read:[
  ["Une Allemagne coupée en deux","En 1945, l'Allemagne vaincue est occupée par les Alliés. Avec la guerre froide, la rivalité entre les États-Unis et l'URSS, elle se divise en 1949 : à l'ouest, la RFA, démocratie alliée des États-Unis ; à l'est, la RDA, régime communiste sous influence soviétique. Berlin, située en plein territoire de la RDA, est elle aussi partagée."],
  ["Le mur se dresse","Entre 1949 et 1961, environ 2,7 millions d'Allemands de l'Est fuient vers l'Ouest, beaucoup en passant par Berlin. Dans la nuit du 12 au 13 août 1961, la RDA ferme la frontière, puis construit un mur autour de Berlin-Ouest : environ 155 km de béton, de barbelés et de miradors, avec une bande de terrain surveillée appelée « couloir de la mort »."],
  ["28 ans de séparation","Des familles sont séparées du jour au lendemain. Au moins 140 personnes meurent à Berlin en tentant de franchir le mur. Il devient le symbole de la division de l'Europe en deux blocs. En 1963, le président américain John F. Kennedy vient à Berlin-Ouest et lance : « Ich bin ein Berliner », « Je suis un Berlinois »."],
  ["Le vent du changement","En 1985, Mikhaïl Gorbatchev arrive à la tête de l'URSS et lance des réformes d'ouverture. En 1989, la Hongrie ouvre sa frontière avec l'Autriche : des milliers d'Allemands de l'Est s'enfuient par ce chemin. En RDA, à Leipzig, des manifestations rassemblent chaque lundi des foules de plus en plus nombreuses."],
  ["La nuit du 9 novembre 1989","Un porte-parole de la RDA, Günter Schabowski, annonce de façon confuse, lors d'une conférence de presse, que les voyages vers l'Ouest sont autorisés « immédiatement ». Des milliers de Berlinois se pressent aux postes-frontières, qui finissent par s'ouvrir dans la nuit. On s'embrasse, on danse sur le mur, on le casse à coups de marteau."],
  ["La fin d'un monde","Le mur est démantelé dans les mois qui suivent. L'Allemagne est réunifiée le 3 octobre 1990, devenu fête nationale, et l'Union soviétique disparaît fin décembre 1991. La chute du mur marque symboliquement la fin de la guerre froide. Des fragments subsistent à Berlin, comme l'East Side Gallery, couverte de fresques."]],
 know:"En 1963, le président américain John F. Kennedy est venu à Berlin-Ouest soutenir ses habitants, avec une phrase restée célèbre : « Ich bin ein Berliner », « Je suis un Berlinois ».",
 words:[["Guerre froide","Rivalité entre les États-Unis et l'URSS (1947-1991), sans guerre directe entre eux."],["RDA","République démocratique allemande : l'Allemagne de l'Est, communiste (1949-1990)."],["Réunification","Le fait de réunir l'Allemagne en un seul pays, le 3 octobre 1990."]],
 more:"La chute du mur s'inscrit dans une vague de changements en Europe de l'Est en 1989 (Pologne, Hongrie, Tchécoslovaquie…), rendue possible par la politique d'ouverture de Mikhaïl Gorbatchev, qui refuse d'intervenir militairement.",
 word:{w:"cloisonner",nat:"verbe",def:"Séparer en compartiments, empêcher la communication entre des parties.",ex:"Le mur a cloisonné Berlin pendant 28 ans.",syn:["séparer","diviser","isoler"],q:"Le mur a ___ la ville pendant près de trois décennies.",o:["cloisonné","consolidé","colonisé"],a:0,e:"Cloisonner : séparer par des cloisons."},
 today:"Le 3 octobre est la fête nationale allemande, le jour de l'Unité. À Berlin, une ligne de pavés au sol marque encore le tracé du mur, et l'East Side Gallery en conserve plus d'un kilomètre couvert de fresques.",
 tell:["En 1963, John F. Kennedy a lancé à Berlin « Ich bin ein Berliner », « Je suis un Berlinois ».","La chute du mur doit beaucoup à une annonce ratée : un porte-parole a dit que les voyages étaient autorisés « immédiatement » alors que rien n'était prêt.","Un morceau du mur de plus d'un kilomètre, l'East Side Gallery, est aujourd'hui couvert de fresques d'artistes."],
 model:"Après 1945, l'Allemagne et Berlin sont divisées entre l'Ouest et l'Est communiste. En 1961, la RDA construit un mur pour empêcher les départs. Il tombe le 9 novembre 1989, et l'Allemagne est réunifiée le 3 octobre 1990.",
 check:[["La division Est-Ouest, la guerre froide",["guerre froide","est","ouest","rda","rfa","divis","communis"]],["Le mur construit en 1961",["1961","constru"]],["La chute en 1989 et la réunification",["1989","1990","réunif","reunif","tomb","chute"]]],
 related:["union-europeenne","revolution-francaise"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"wall","tags":["Berlin","1961-1989"]},"k":"Guerre froide","big":"Le mur de Berlin","v":"Pendant vingt-huit ans, un mur a coupé une ville en deux. Puis, en une nuit, il est tombé."},
  {"y":"scene","sc":"g_vs","p":{"a":["À l'ouest","RFA, démocratie","people"],"b":["À l'est","RDA, communiste","wall"],"mid":"vs"},"k":"1949","big":"Deux Allemagnes","v":"En 1949, l'Allemagne se divise : la RFA démocratique à l'ouest, la RDA communiste à l'est."},
  {"y":"scene","sc":"g_ripple","p":{"label":"2,7 millions vers l'Ouest","seed":7},"k":"1949-1961","big":"Une fuite massive","v":"En douze ans, près de trois millions d'Allemands de l'Est fuient vers l'Ouest, beaucoup par Berlin."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"wall","t":"km de mur autour de Berlin-Ouest"},"k":"13 août 1961","big":"Le mur se dresse","v":"En une nuit, la frontière est fermée. Puis un mur de cent cinquante-cinq kilomètres encercle Berlin-Ouest.","count":155,"suf":" km"},
  {"y":"scene","sc":"g_dots","p":{"k":28,"total":30,"t":"28 ans de séparation"},"k":"1961-1989","big":"28 ans","v":"Pendant vingt-huit ans, des familles sont séparées. Au moins cent quarante personnes meurent en tentant de passer."},
  {"y":"scene","sc":"g_quote","p":{"t":"Ich bin ein Berliner.","who":"John F. Kennedy, Berlin-Ouest, 1963"},"k":"1963","big":"« Je suis un Berlinois »","v":"En 1963, le président Kennedy vient soutenir Berlin-Ouest avec une phrase restée célèbre."},
  {"y":"scene","sc":"g_steps","p":{"items":["1985 : Gorbatchev","1989 : la Hongrie s'ouvre","Leipzig manifeste"]},"k":"Le vent du changement","big":"Tout s'accélère","v":"Les réformes de Gorbatchev, la frontière hongroise qui s'ouvre, les manifestations de Leipzig : le régime vacille."},
  {"y":"scene","sc":"g_hero","p":{"i":"people","tags":["9 novembre 1989","Schabowski"]},"k":"Berlin","big":"Le mur tombe","v":"Le neuf novembre 1989, une annonce confuse pousse des milliers de Berlinois aux frontières. Dans la nuit, elles s'ouvrent."},
  {"y":"scene","sc":"g_time","p":{"items":[["1949","Deux Allemagnes"],["1961","Le mur"],["1989","La chute"],["1990","Réunification"]],"hl":2},"k":"Les dates clés","big":"De 1949 à 1990","v":"Moins d'un an après la chute du mur, l'Allemagne est réunifiée, le trois octobre 1990."},
  {"y":"scene","sc":"g_orbit","p":{"c":"earth","s":"wall","t":"La fin de la guerre froide"},"k":"À retenir","big":"La fin d'un monde","v":"À retenir : la chute du mur de Berlin marque la fin de la guerre froide et la réunification de l'Allemagne."}],
 keys:["Après 1945, l'Allemagne et Berlin sont divisées entre Ouest et Est.","Le mur est construit en août 1961 par la RDA.","Il tombe dans la nuit du 9 novembre 1989.","L'Allemagne est réunifiée le 3 octobre 1990."],
 ex:[
  {t:"qcm",k:"dates",q:"En quelle année le mur de Berlin est-il construit ?",o:["1945","1961","1975"],a:1,e:"En août 1961."},
  {t:"qcm",k:"dates",q:"Quand le mur tombe-t-il ?",o:["Le 9 novembre 1989","Le 14 juillet 1989","Le 1er janvier 1991"],a:0,e:"Dans la nuit du 9 au 10 novembre 1989."},
  {t:"vf",k:"mecanismes",q:"Le mur a été construit pour empêcher les habitants de l'Est de partir vers l'Ouest.",a:true,e:"Vrai : environ 2,7 millions de personnes avaient fui entre 1949 et 1961."},
  {t:"ordre",k:"ordre",q:"Remets ces événements dans l'ordre.",items:["Création de la RFA et de la RDA","Construction du mur","Chute du mur","Réunification de l'Allemagne"],e:"1949, 1961, 1989, puis 1990."},
  {t:"paires",k:"personnages",q:"Associe chaque personnage à son rôle.",pairs:[["John F. Kennedy","« Ich bin ein Berliner » (1963)"],["Günter Schabowski","L'annonce confuse de 1989"],["Mikhaïl Gorbatchev","Dirigeant soviétique de l'ouverture"]],e:"Trois figures de l'histoire du mur."},
  {t:"trous",k:"vocabulaire",q:"La rivalité entre les États-Unis et l'URSS s'appelle la guerre ___.",o:["froide","sainte","éclair"],a:0,e:"La guerre froide, de 1947 à 1991."},
  {t:"qcm",k:"lieux",q:"Où se trouvait Berlin pendant la division de l'Allemagne ?",o:["À la frontière avec la France","En plein territoire de la RDA","Au bord de la mer"],a:1,e:"Berlin-Ouest était une enclave au cœur de la RDA."},
  {t:"qcm",k:"dates",q:"Quand l'Allemagne est-elle réunifiée ?",o:["En 1989","En 1990","En 1995"],a:1,e:"Le 3 octobre 1990."}
 ],
 expert:[
  {t:"qcm",k:"lieux",q:"Quel pays a ouvert sa frontière avec l'Autriche en 1989, permettant à des Allemands de l'Est de fuir avant la chute du mur ?",o:["La Hongrie","La Suède","Le Portugal"],a:0,e:"La Hongrie a démantelé son rideau de fer en 1989, puis laissé passer les Allemands de l'Est en septembre."},
  {t:"qcm",k:"dates",q:"Environ combien de kilomètres mesurait la frontière fortifiée autour de Berlin-Ouest ?",o:["Environ 15 km","Environ 155 km","Environ 1 500 km"],a:1,e:"Environ 155 km."},
  {t:"vf",k:"dates",q:"L'Union soviétique a disparu avant la chute du mur de Berlin.",a:false,e:"Faux : le mur tombe en 1989, l'URSS disparaît fin 1991."}
 ]},

{id:"union-europeenne",dir:"present",tags:["politique","geo"],full:true,
 title:"Qui décide dans l'Union européenne ?",hook:"Commission, Parlement, Conseil : qui fait quoi.",
 read:[
  ["Après la guerre, s'unir","Après la Seconde Guerre mondiale, plusieurs pays européens veulent rendre une nouvelle guerre impossible en liant leurs économies. En 1951, six pays (France, Allemagne de l'Ouest, Italie, Belgique, Pays-Bas, Luxembourg) mettent en commun le charbon et l'acier. En 1957, le traité de Rome crée la Communauté économique européenne."],
  ["27 pays aujourd'hui","L'Union européenne, nommée ainsi depuis le traité de Maastricht de 1992, réunit aujourd'hui 27 États, après la sortie du Royaume-Uni en 2020. Ils décident ensemble sur le commerce, l'agriculture, la concurrence, l'environnement ou la protection des consommateurs. On peut y circuler, étudier et travailler librement."],
  ["La Commission propose","La Commission européenne, installée surtout à Bruxelles, propose les lois et veille à leur application. Elle compte un commissaire par pays, mais ses membres doivent défendre l'intérêt de toute l'Union, pas celui de leur pays d'origine. C'est un peu le moteur de l'Union : sans proposition de la Commission, pas de loi européenne."],
  ["Le Parlement et le Conseil votent","Le Parlement européen, élu tous les 5 ans au suffrage universel direct, compte 720 députés depuis 2024. Avec le Conseil de l'Union européenne, qui réunit les ministres des États, il discute, amende et adopte la plupart des lois européennes : c'est la procédure législative ordinaire. Le Parlement siège à Strasbourg et à Bruxelles."],
  ["Attention aux noms","Le Conseil européen réunit les chefs d'État ou de gouvernement : il fixe les grandes orientations, mais ne vote pas les lois. Et le Conseil de l'Europe, à Strasbourg, est une organisation différente, qui ne fait pas partie de l'Union : il réunit 46 pays autour des droits de l'homme. Trois noms proches, trois rôles différents."],
  ["Et l'euro ?","Tous les pays de l'Union n'utilisent pas l'euro. Introduit en 1999 sur les marchés, puis en pièces et billets en 2002, il est partagé par 21 pays depuis l'arrivée de la Bulgarie, le 1er janvier 2026. La Banque centrale européenne, à Francfort, veille sur sa valeur. Le drapeau aux 12 étoiles, lui, symbolise l'unité, pas le nombre de pays."]],
 know:"Le drapeau européen compte 12 étoiles, mais ce nombre ne correspond pas au nombre de pays : le chiffre 12 symbolise l'unité et la perfection. Il n'a jamais changé, même quand l'Union s'est agrandie.",
 words:[["Traité","Accord écrit entre plusieurs États."],["Suffrage universel direct","Élection où tous les citoyens votent directement pour leurs représentants."],["Zone euro","Les pays de l'Union qui utilisent l'euro comme monnaie."]],
 more:"Une loi européenne passe donc souvent par trois étapes : proposition de la Commission, puis accord entre le Parlement et le Conseil de l'UE. C'est la « procédure législative ordinaire ». Une fois adoptés, les règlements s'appliquent directement dans tous les pays.",
 word:{w:"supranational",nat:"adjectif",def:"Qui se situe au-dessus des États, qui dépasse le cadre national.",ex:"L'Union européenne prend certaines décisions à un niveau supranational.",syn:["communautaire","transnational","international"],q:"Certaines règles de l'UE s'appliquent à un niveau ___ : au-dessus des États.",o:["supranational","régional","municipal"],a:0,e:"Supranational : au-dessus du niveau national."},
 today:"L'itinérance gratuite de ton forfait mobile en Europe, l'étiquetage des produits ou la protection de tes données personnelles (le RGPD) viennent de décisions européennes. Les prochaines élections européennes auront lieu en 2029.",
 tell:["Les 12 étoiles du drapeau européen ne représentent pas les pays : le chiffre 12 symbolise l'unité.","Le Conseil de l'Europe, à Strasbourg, n'est pas une institution de l'Union : c'est une autre organisation, qui réunit 46 pays.","C'est grâce à une règle européenne que tu peux utiliser ton forfait mobile dans les autres pays de l'Union sans frais supplémentaires."],
 model:"L'Union européenne réunit 27 pays qui décident ensemble sur certains sujets. La Commission propose les lois ; le Parlement, élu par les citoyens tous les 5 ans, et le Conseil de l'UE, qui réunit les ministres, les votent. Le Conseil européen des chefs d'État fixe les grandes orientations.",
 check:[["27 pays qui décident ensemble",["27","pays","états","etats"]],["La Commission propose",["commission","propose"]],["Parlement et Conseil votent",["parlement","conseil","vote"]]],
 related:["mur-berlin","inflation"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"eu","tags":["27 pays","Bruxelles"]},"k":"Comprendre aujourd'hui","big":"Qui décide en Europe ?","v":"Beaucoup de règles de ta vie quotidienne sont décidées en Europe. Mais qui décide, exactement ?"},
  {"y":"scene","sc":"g_time","p":{"items":[["1951","Charbon et acier"],["1957","Traité de Rome"],["1992","Maastricht"],["2020","Brexit"]],"hl":1},"k":"Une construction","big":"De 6 à 27 pays","v":"Tout commence en 1951 avec six pays. Le traité de Rome, en 1957, crée un marché commun. Aujourd'hui, ils sont vingt-sept."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"eu","t":"États membres aujourd'hui"},"k":"Aujourd'hui","big":"27","v":"Vingt-sept pays décident ensemble du commerce, de l'agriculture, de l'environnement ou de la protection des consommateurs.","count":27},
  {"y":"scene","sc":"g_steps","p":{"items":["La Commission propose","Le Parlement vote","Le Conseil de l'UE vote","La loi s'applique"]},"k":"Une loi européenne","big":"Proposer, voter, appliquer","v":"La Commission propose, puis le Parlement et le Conseil de l'Union discutent et votent ensemble. La loi s'applique alors partout."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"ballot","t":"députés européens élus pour 5 ans"},"k":"Le Parlement","big":"720 députés","v":"Le Parlement européen compte sept cent vingt députés, élus directement par les citoyens tous les cinq ans.","count":720},
  {"y":"scene","sc":"g_vs","p":{"a":["Conseil de l'UE","Les ministres","people"],"b":["Conseil européen","Chefs d'État","crown"],"mid":"≠"},"k":"Attention aux noms","big":"Deux conseils","v":"Le Conseil de l'Union réunit les ministres et vote les lois. Le Conseil européen réunit les chefs d'État et fixe le cap."},
  {"y":"scene","sc":"g_orbit","p":{"c":"scale","s":"eu","t":"Le Conseil de l'Europe : 46 pays, hors UE"},"k":"Et à Strasbourg","big":"Le Conseil de l'Europe","v":"Le Conseil de l'Europe, à Strasbourg, est une autre organisation, consacrée aux droits de l'homme. Il ne fait pas partie de l'Union."},
  {"y":"scene","sc":"g_dots","p":{"k":21,"total":27,"t":"pays de l'Union utilisent l'euro"},"k":"La monnaie","big":"21 pays sur 27","v":"Depuis l'arrivée de la Bulgarie en 2026, vingt et un pays de l'Union partagent l'euro."},
  {"y":"scene","sc":"g_hero","p":{"i":"eu","tags":["12 étoiles","Unité"]},"k":"Le drapeau","big":"12 étoiles, pas 12 pays","v":"Les douze étoiles du drapeau symbolisent l'unité et l'harmonie, pas le nombre de pays."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Commission","Parlement","Conseil de l'UE"],"i":"eu"},"k":"À retenir","big":"Un trio clé","v":"À retenir : la Commission propose, le Parlement et le Conseil de l'Union votent. Un trio au cœur des décisions européennes."}],
 keys:["L'UE réunit 27 États depuis la sortie du Royaume-Uni en 2020.","La Commission propose les lois.","Le Parlement (élu tous les 5 ans) et le Conseil de l'UE (les ministres) les votent.","Le Conseil européen (chefs d'État) fixe les grandes orientations."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"Quelle institution propose les lois européennes ?",o:["Le Parlement européen","La Commission européenne","Le Conseil européen"],a:1,e:"La Commission a l'initiative des lois."},
  {t:"qcm",k:"dates",q:"Tous les combien les citoyens élisent-ils le Parlement européen ?",o:["Tous les 3 ans","Tous les 5 ans","Tous les 7 ans"],a:1,e:"Tous les 5 ans, au suffrage universel direct."},
  {t:"qcm",k:"mecanismes",q:"Combien d'États compte l'Union européenne ?",o:["25","27","30"],a:1,e:"27 depuis la sortie du Royaume-Uni en 2020."},
  {t:"vf",k:"mecanismes",q:"Le Conseil européen vote les lois de l'Union.",a:false,e:"Faux : il fixe les grandes orientations. Le Parlement et le Conseil de l'UE votent les lois."},
  {t:"ordre",k:"ordre",q:"Remets ces étapes de la construction européenne dans l'ordre.",items:["Mise en commun du charbon et de l'acier","Traité de Rome","Traité de Maastricht","Sortie du Royaume-Uni"],e:"1951, 1957, 1992, puis 2020."},
  {t:"paires",k:"mecanismes",q:"Associe chaque institution à son rôle.",pairs:[["Commission","Propose les lois"],["Parlement européen","Élu par les citoyens"],["Conseil de l'UE","Réunit les ministres"],["Conseil européen","Réunit les chefs d'État"]],e:"Quatre institutions, quatre rôles."},
  {t:"trous",k:"vocabulaire",q:"Un accord écrit entre plusieurs États s'appelle un ___.",o:["traité","décret","contrat"],a:0,e:"Un traité, comme celui de Rome ou de Maastricht."},
  {t:"qcm",k:"lieux",q:"Dans quelle ville siège principalement la Commission européenne ?",o:["Strasbourg","Bruxelles","Genève"],a:1,e:"À Bruxelles, en Belgique."}
 ],
 expert:[
  {t:"qcm",k:"lieux",q:"Lequel de ces pays faisait partie des six fondateurs de 1951 ?",o:["L'Espagne","Le Luxembourg","Le Danemark"],a:1,e:"France, Allemagne de l'Ouest, Italie, Belgique, Pays-Bas et Luxembourg."},
  {t:"vf",k:"mecanismes",q:"Le Conseil de l'Europe, à Strasbourg, est une institution de l'Union européenne.",a:false,e:"Faux : c'est une organisation distincte, de 46 pays, qui veille notamment aux droits de l'homme."},
  {t:"qcm",k:"vocabulaire",q:"Comment s'appelle la procédure par laquelle le Parlement et le Conseil de l'UE adoptent ensemble la plupart des lois ?",o:["La procédure législative ordinaire","Le référendum européen","La motion de censure"],a:0,e:"La procédure législative ordinaire."}
 ]}
);

/* Lot 2 : Internet, inflation, IA générative, Artemis */
FULL_LESSONS.push(
{id:"internet",dir:"present",tags:["tech","inventions"],full:true,
 title:"Comment fonctionne Internet",hook:"Ce qui se passe vraiment quand tu ouvres une page web.",
 read:[
  ["Un réseau de réseaux","Internet relie environ 6 milliards de personnes, soit trois quarts de l'humanité, selon l'Union internationale des télécommunications (2025). Ce n'est pas une machine unique mais un immense réseau de réseaux : ta box, ton opérateur, des universités, des centres de données géants, qui acceptent de s'échanger des données. Il n'a ni centre, ni propriétaire, ni interrupteur général."],
  ["Tout commence par « LO »","Le 29 octobre 1969, des chercheurs de l'université UCLA, en Californie, tentent d'envoyer le mot « LOGIN » à un ordinateur de Stanford, à environ 500 kilomètres, grâce à ARPANET, un réseau financé par la recherche militaire américaine. Le système plante après deux lettres : le tout premier message de l'histoire d'Internet est donc « LO ». Une heure plus tard, la connexion complète réussit."],
  ["Une langue commune","Dans les années 1970, Vint Cerf et Bob Kahn imaginent des règles pour que des réseaux très différents puissent se parler : le protocole TCP/IP. Le 1er janvier 1983, ARPANET l'adopte officiellement, et l'on considère souvent cette date comme la naissance d'Internet. Encore aujourd'hui, chaque message, vidéo ou photo voyage grâce à ces règles communes."],
  ["Une adresse et un annuaire","Chaque appareil connecté reçoit une adresse IP, une suite de chiffres comparable à une adresse postale. Comme personne ne retient des chiffres, un service appelé DNS joue le rôle d'annuaire : quand tu tapes le nom d'un site, il le traduit en adresse IP en une fraction de seconde. Sans lui, il faudrait taper une suite de nombres pour ouvrir chaque site."],
  ["Des paquets et des câbles","Une photo ou une page n'est pas envoyée d'un bloc : elle est découpée en petits paquets qui voyagent de routeur en routeur, parfois par des chemins différents, puis sont réassemblés à l'arrivée. Entre les continents, ils passent très peu par les satellites : l'essentiel emprunte près de 600 câbles en fibre optique posés au fond des océans, sur plus de 1,4 million de kilomètres."],
  ["Internet n'est pas le web","Le web, ce sont les pages et les liens que tu ouvres avec un navigateur. Il a été inventé en 1989 au CERN, près de Genève, par Tim Berners-Lee, et le CERN l'a offert gratuitement à tous en 1993. Les e-mails, les jeux en ligne, les messageries ou les appels vidéo sont d'autres services d'Internet. Le web n'en est qu'une porte d'entrée, la plus connue."]],
 know:"Le tout premier site web, créé par Tim Berners-Lee, est toujours consultable : il expliquait… ce qu'est le web. Le CERN l'a remis en ligne en 2013.",
 words:[["Adresse IP","Numéro qui identifie un appareil sur un réseau."],["DNS","Système qui traduit un nom de site en adresse IP."],["Protocole","Ensemble de règles communes pour que des machines se comprennent."]],
 more:"Les anciennes adresses (IPv4) ne permettent qu'environ 4,3 milliards de combinaisons, devenues insuffisantes. Le nouveau format, IPv6, en offre un nombre astronomique : de quoi donner une adresse à chaque objet connecté.",
 word:{w:"décentralisé",nat:"adjectif",def:"Qui n'a pas de centre unique de contrôle ; dont le fonctionnement est réparti entre plusieurs points.",ex:"Internet est un réseau décentralisé : aucun ordinateur ne le contrôle à lui seul.",syn:["réparti","distribué","éclaté"],q:"Aucun ordinateur ne contrôle Internet à lui seul : c'est un réseau ___.",o:["décentralisé","déconnecté","délocalisé"],a:0,e:"Décentralisé : sans centre unique."},
 today:"Quand une appli « ne charge pas », le souci peut venir de ton Wi-Fi, de ton opérateur, du DNS ou du serveur du site. Et quand un câble sous-marin est endommagé, des pays entiers peuvent voir leur connexion ralentir.",
 tell:["L'essentiel d'Internet entre les continents passe sous la mer, par des câbles en fibre optique, et pas par satellite.","Le web a été inventé en 1989 près de Genève, au CERN, par Tim Berners-Lee.","Le tout premier site web de l'histoire est toujours consultable en ligne."],
 model:"Internet est un réseau mondial de réseaux. Chaque appareil a une adresse IP, et le DNS traduit les noms de sites en adresses. Les données voyagent en petits paquets, souvent par des câbles sous-marins, puis sont réassemblées à l'arrivée.",
 check:[["Un réseau de réseaux",["réseau","reseau","relie","connect"]],["Adresses IP et DNS",["ip","dns","adresse"]],["Des données en paquets",["paquet","découp","decoup","câble","cable"]]],
 related:["ia-generative","gutenberg"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"network","tags":["6 milliards d'internautes"]},"k":"Comprendre aujourd'hui","big":"Comment marche Internet","v":"Six milliards de personnes l'utilisent. Mais que se passe-t-il, vraiment, quand tu ouvres une page web ?"},
  {"y":"scene","sc":"g_dots","p":{"k":74,"total":100,"t":"personnes sur 100 sont en ligne"},"k":"En 2025","big":"3 humains sur 4","v":"En 2025, environ trois personnes sur quatre utilisent Internet dans le monde. Plus de deux milliards restent encore hors ligne."},
  {"y":"scene","sc":"g_quote","p":{"t":"LO","who":"Premier message d'ARPANET, 1969"},"k":"29 octobre 1969","big":"« LO »","v":"Le premier message de l'histoire d'Internet devait être « LOGIN ». Le système a planté après deux lettres : ce fut donc « LO »."},
  {"y":"scene","sc":"g_time","p":{"items":[["1969","ARPANET"],["1983","TCP/IP"],["1989","Le web"],["1993","Web pour tous"],["2007","Smartphone"]],"hl":1},"k":"Une histoire rapide","big":"De 1969 à ta poche","v":"En 1983, les réseaux adoptent une langue commune, TCP/IP : on y voit souvent la vraie naissance d'Internet. Le web arrive en 1989."},
  {"y":"scene","sc":"g_steps","p":{"items":["Tu tapes exemple.fr","Le DNS trouve l'adresse","Les paquets voyagent","La page s'affiche"]},"k":"En 4 étapes","big":"Du clic à la page","v":"Tu tapes un nom, le DNS trouve l'adresse, les données voyagent en paquets, et la page s'affiche. Le tout en une fraction de seconde."},
  {"y":"scene","sc":"g_orbit","p":{"c":"globe","s":"chip","t":"Un nom de site → une adresse IP"},"k":"L'annuaire","big":"Le DNS","v":"Chaque appareil a une adresse IP, une suite de chiffres. Le DNS est l'annuaire qui traduit le nom d'un site en adresse."},
  {"y":"scene","sc":"g_ripple","p":{"label":"Des milliers de paquets","seed":3},"k":"Le voyage","big":"Découpé en paquets","v":"Tes données sont découpées en paquets qui voyagent de routeur en routeur, parfois par des chemins différents, avant d'être réassemblées."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"globe","t":"câbles sous-marins en service"},"k":"Sous les océans","big":"≈ 600","count":600,"v":"Entre les continents, presque tout passe par près de six cents câbles en fibre optique, posés au fond des océans."},
  {"y":"scene","sc":"g_vs","p":{"a":["Internet","Le réseau","network"],"b":["Le web","Pages et liens","globe"],"mid":"≠"},"k":"Ne pas confondre","big":"Internet ≠ web","v":"Internet, c'est le réseau. Le web, inventé en 1989 au CERN par Tim Berners-Lee, n'est qu'un de ses services, comme les e-mails."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Adresse IP","DNS","Paquets","Câbles"],"i":"network"},"k":"À retenir","big":"Un réseau de réseaux","v":"À retenir : des adresses, un annuaire, des paquets et des câbles. Et aucun propriétaire unique."}],
 keys:["Internet est un réseau de réseaux, sans centre ni propriétaire : environ 6 milliards d'internautes en 2025.","Né d'ARPANET en 1969, il adopte en 1983 une langue commune, TCP/IP.","Chaque appareil a une adresse IP, que le DNS associe à un nom ; les données voyagent en paquets, surtout par des câbles sous-marins.","Le web, inventé en 1989 au CERN, n'est qu'un service d'Internet parmi d'autres."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"À quoi sert le DNS ?",o:["À traduire un nom de site en adresse IP","À protéger contre les virus","À accélérer le Wi-Fi"],a:0,e:"C'est l'annuaire d'Internet."},
  {t:"qcm",k:"mecanismes",q:"Comment voyagent les données sur Internet ?",o:["En un seul bloc","Découpées en paquets","Uniquement par satellite"],a:1,e:"En paquets, réassemblés à l'arrivée."},
  {t:"vf",k:"mecanismes",q:"Internet et le web, c'est exactement la même chose.",a:false,e:"Faux : le web est un service d'Internet, comme les e-mails ou les appels vidéo."},
  {t:"qcm",k:"lieux",q:"Par où passe l'essentiel du trafic entre continents ?",o:["Des satellites","Des câbles sous-marins","Des antennes 5G"],a:1,e:"Les câbles sous-marins en fibre optique."},
  {t:"ordre",k:"ordre",q:"Remets ces étapes dans l'ordre.",items:["Lancement d'ARPANET","Adoption de TCP/IP","Invention du web au CERN","Arrivée du smartphone"],e:"1969, 1983, 1989, puis 2007."},
  {t:"paires",k:"personnages",q:"Associe chaque élément à sa description.",pairs:[["Tim Berners-Lee","Inventeur du web"],["CERN","Laboratoire près de Genève"],["ARPANET","L'ancêtre d'Internet"]],e:"Trois noms clés de l'histoire d'Internet."},
  {t:"trous",k:"vocabulaire",q:"Un ensemble de règles communes entre machines s'appelle un ___.",o:["protocole","logiciel","serveur"],a:0,e:"Un protocole, comme TCP/IP ou HTTP."},
  {t:"qcm",k:"dates",q:"En quelle année le web a-t-il été inventé ?",o:["1969","1989","2004"],a:1,e:"En 1989, au CERN."}
 ],
 expert:[
  {t:"qcm",k:"mecanismes",q:"Pourquoi a-t-on créé le format d'adresses IPv6 ?",o:["Les adresses IPv4, environ 4,3 milliards, ne suffisaient plus","Pour rendre Internet gratuit","Pour remplacer le DNS"],a:0,e:"IPv6 offre un nombre quasi illimité d'adresses."},
  {t:"vf",k:"mecanismes",q:"Les paquets d'un même fichier suivent forcément tous le même chemin.",a:false,e:"Faux : ils peuvent emprunter des routes différentes et sont remis dans l'ordre à l'arrivée."},
  {t:"qcm",k:"mecanismes",q:"Dans « TCP/IP », quel est le rôle principal de TCP ?",o:["Vérifier que tous les paquets arrivent et les remettre dans l'ordre","Donner un nom aux sites","Chiffrer les mots de passe"],a:0,e:"TCP s'assure que rien ne se perd et remet les paquets dans l'ordre."}
 ]},

{id:"inflation",dir:"present",tags:["eco"],full:true,
 title:"L'inflation, c'est quoi ?",hook:"Pourquoi ton panier de courses coûte plus cher.",
 read:[
  ["Définition","L'inflation, c'est la hausse générale et durable des prix. Quand elle augmente, une même somme d'argent permet d'acheter moins de choses : on parle de perte de pouvoir d'achat. La hausse du prix d'un seul produit n'est pas de l'inflation : il faut que les prix montent dans leur ensemble, sur une longue période, pour en parler."],
  ["Comment on la mesure","En France, l'INSEE calcule chaque mois l'indice des prix à la consommation, à partir d'un « panier » de biens et services représentatif : alimentation, énergie, loyers, transports, loisirs… L'inflation est la variation de cet indice, le plus souvent sur un an. On suit aussi l'inflation « sous-jacente », qui écarte les prix les plus volatils comme l'énergie."],
  ["D'où elle vient","Elle peut venir d'une hausse des coûts de production (énergie, matières premières, salaires), d'une demande plus forte que ce que les entreprises peuvent produire, ou des deux à la fois. En 2022, la flambée des prix de l'énergie, liée notamment à la guerre en Ukraine, a fait bondir l'inflation dans toute l'Europe."],
  ["Des chiffres récents","Selon l'INSEE, les prix ont augmenté en France de 5,2 % en 2022 et de 4,9 % en 2023, une hausse rare depuis les années 1980. L'inflation est ensuite redescendue : 2,0 % en 2024, puis 0,9 % en moyenne en 2025, le rythme le plus faible depuis 2020, notamment grâce à la baisse des prix de l'énergie."],
  ["Le rôle de la BCE","Dans la zone euro, la Banque centrale européenne, installée à Francfort, vise une inflation de 2 % à moyen terme. Pour freiner l'inflation, elle peut augmenter ses taux d'intérêt directeurs : emprunter devient plus cher, la demande ralentit, et les prix se calment. Quand l'inflation retombe, elle peut au contraire baisser ses taux."],
  ["Ni trop, ni trop peu","Une inflation très forte peut ruiner une économie : en Allemagne, en 1923, les prix doublent en quelques jours et un pain finit par coûter des milliards de marks. Mais une inflation trop faible ou négative, la déflation, pose aussi problème : chacun repousse ses achats en attendant des prix plus bas. D'où l'objectif d'une inflation faible, mais positive."]],
 know:"Dans l'Allemagne de 1923, l'hyperinflation était telle que les prix doublaient en quelques jours. Des billets de banque, devenus presque sans valeur, servaient parfois à allumer le poêle.",
 words:[["Pouvoir d'achat","Ce qu'on peut acheter avec ses revenus."],["Taux directeur","Taux d'intérêt fixé par la banque centrale, qui influence tous les crédits."],["Déflation","Baisse générale et durable des prix."]],
 more:"On distingue l'inflation globale et l'inflation « sous-jacente », qui exclut les prix les plus volatils comme l'énergie ou certains aliments. Elle aide à voir la tendance de fond, au-delà des à-coups du moment.",
 word:{w:"érosion",nat:"nom féminin",def:"Usure lente et progressive ; au figuré, diminution progressive.",ex:"L'inflation entraîne une érosion du pouvoir d'achat.",syn:["usure","diminution","dégradation"],q:"Une inflation durable provoque une ___ du pouvoir d'achat.",o:["érosion","éruption","évasion"],a:0,e:"L'érosion : une diminution lente."},
 today:"Quand le journal parle de « hausse des taux » ou de « baisse du pouvoir d'achat », c'est de ce mécanisme qu'il s'agit. Ton crédit, le taux de ton livret d'épargne ou le prix de tes courses : tout est lié à l'inflation et aux décisions de la BCE.",
 tell:["En 1923 en Allemagne, les prix doublaient en quelques jours : c'est l'hyperinflation.","La BCE ne vise pas zéro inflation, mais 2 % : un peu d'inflation est jugé sain pour l'économie.","La hausse du prix de l'essence seule n'est pas de l'inflation : il faut que les prix montent dans leur ensemble."],
 model:"L'inflation est une hausse générale et durable des prix, qui réduit le pouvoir d'achat. En France, l'INSEE la mesure avec un panier de produits. Dans la zone euro, la BCE vise 2 % et peut monter ses taux pour freiner la hausse des prix.",
 check:[["Hausse générale des prix",["hausse","prix","généra","genera"]],["Mesurée par l'INSEE",["insee","panier","indice"]],["La BCE et ses taux",["bce","banque centrale","taux","2 %","2%"]]],
 related:["union-europeenne","vieillissement"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"coin","tags":["Prix","Pouvoir d'achat"]},"k":"Comprendre aujourd'hui","big":"L'inflation","v":"Pourquoi le même caddie coûte-t-il plus cher d'une année sur l'autre ? C'est l'inflation."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Année 1",100,"100 €"],["Année 2",103,"103 €"],["Année 3",110,"110 €"]],"hl":2},"k":"Exemple fictif","big":"Le même panier","v":"Quand les prix montent dans leur ensemble, une même somme permet d'acheter moins : c'est la perte de pouvoir d'achat."},
  {"y":"scene","sc":"g_hero","p":{"i":"chart","tags":["INSEE","Panier","Chaque mois"]},"k":"La mesure","big":"L'indice des prix","v":"Chaque mois, l'INSEE suit les prix d'un grand panier de produits et de services : c'est l'indice des prix à la consommation."},
  {"y":"scene","sc":"g_vs","p":{"a":["Coûts en hausse","Énergie, matières","thermo"],"b":["Demande trop forte","On achète plus","people"],"mid":"+"},"k":"Les causes","big":"Deux moteurs","v":"L'inflation vient de coûts qui augmentent, d'une demande trop forte, ou des deux à la fois."},
  {"y":"scene","sc":"g_time","p":{"items":[["2022","5,2 %"],["2023","4,9 %"],["2024","2,0 %"],["2025","0,9 %"]],"hl":0},"k":"En France","big":"Une flambée, puis le calme","v":"En France, l'inflation a bondi à plus de cinq pour cent en 2022, avant de retomber sous un pour cent en 2025."},
  {"y":"scene","sc":"g_gauge","p":{"v":0.2,"l":"0 %","r":"10 %"},"k":"L'objectif de la BCE","big":"2 %","v":"La Banque centrale européenne vise une inflation proche de deux pour cent : faible, mais positive."},
  {"y":"scene","sc":"g_steps","p":{"items":["La BCE monte ses taux","Le crédit coûte plus cher","On achète moins","Les prix se calment"]},"k":"Le levier","big":"Les taux d'intérêt","v":"Pour freiner l'inflation, la BCE augmente ses taux : le crédit coûte plus cher, on achète moins, et les prix se calment."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"coin","t":"Allemagne, 1923 : les prix s'envolent"},"k":"L'hyperinflation","big":"1923","v":"En Allemagne, en 1923, les prix doublent en quelques jours : un pain finit par coûter des milliards de marks.","count":1923},
  {"y":"scene","sc":"g_vs","p":{"a":["Inflation","Les prix montent","chart"],"b":["Déflation","Les prix baissent","coin"],"mid":"≠"},"k":"L'autre danger","big":"Ni trop, ni trop peu","v":"La déflation est aussi dangereuse : chacun attend que les prix baissent encore, et l'économie ralentit."},
  {"y":"scene","sc":"g_cycle","p":{"items":["INSEE : mesurer","BCE : agir","Objectif : 2 %"],"i":"coin"},"k":"À retenir","big":"Hausse générale des prix","v":"À retenir : l'inflation, c'est la hausse générale des prix. L'INSEE la mesure, la BCE la surveille, avec un objectif de deux pour cent."}],
 keys:["L'inflation est une hausse générale et durable des prix.","En France, l'INSEE la mesure à partir d'un panier de biens et services.","La BCE vise 2 % et agit avec ses taux d'intérêt directeurs.","La déflation, baisse générale des prix, est aussi un danger."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"Quel organisme mesure l'inflation en France ?",o:["La Banque de France","L'INSEE","Le ministère de l'Intérieur"],a:1,e:"L'INSEE calcule l'indice des prix à la consommation."},
  {t:"qcm",k:"mecanismes",q:"Quel est l'objectif d'inflation de la BCE ?",o:["0 %","2 %","5 %"],a:1,e:"2 % à moyen terme."},
  {t:"qcm",k:"mecanismes",q:"Pour freiner l'inflation, la BCE peut…",o:["Baisser ses taux","Augmenter ses taux","Imprimer plus de billets"],a:1,e:"Des taux plus hauts rendent le crédit plus cher et calment la demande."},
  {t:"vf",k:"mecanismes",q:"La hausse du prix d'un seul produit suffit à parler d'inflation.",a:false,e:"Faux : l'inflation est une hausse générale des prix."},
  {t:"paires",k:"vocabulaire",q:"Associe chaque mot à sa définition.",pairs:[["Inflation","Hausse générale des prix"],["Déflation","Baisse générale des prix"],["Pouvoir d'achat","Ce qu'on peut acheter avec ses revenus"],["Taux directeur","Taux fixé par la banque centrale"]],e:"Quatre mots clés de l'économie."},
  {t:"ordre",k:"ordre",q:"Remets dans l'ordre l'effet d'une hausse des taux.",items:["La BCE augmente ses taux","Les crédits deviennent plus chers","Ménages et entreprises dépensent moins","Les prix montent moins vite"],e:"Une réaction en chaîne."},
  {t:"trous",k:"vocabulaire",q:"Une baisse générale et durable des prix s'appelle la ___.",o:["déflation","récession","dévaluation"],a:0,e:"La déflation."},
  {t:"qcm",k:"lieux",q:"Dans quelle ville siège la Banque centrale européenne ?",o:["Paris","Francfort","Bruxelles"],a:1,e:"À Francfort, en Allemagne."}
 ],
 expert:[
  {t:"qcm",k:"vocabulaire",q:"Qu'est-ce que l'inflation « sous-jacente » ?",o:["L'inflation hors prix les plus volatils, comme l'énergie","L'inflation des produits importés seulement","L'inflation cachée par l'État"],a:0,e:"Elle montre la tendance de fond des prix."},
  {t:"vf",k:"mecanismes",q:"Si les prix augmentent de 5 % et ton salaire de 3 %, ton pouvoir d'achat augmente.",a:false,e:"Faux : les prix montent plus vite que ton salaire, donc ton pouvoir d'achat baisse d'environ 2 %."},
  {t:"qcm",k:"dates",q:"Dans quel pays a lieu l'hyperinflation spectaculaire de 1923 ?",o:["L'Allemagne","La Suisse","Le Canada"],a:0,e:"En Allemagne, sous la république de Weimar."}
 ]},

{id:"ia-generative",dir:"futur",tags:["tech"],full:true,
 title:"L'IA générative, comment ça marche ?",hook:"Ce qu'il y a derrière les assistants qui écrivent.",
 read:[
  ["De Turing à ChatGPT","En 1950, le mathématicien britannique Alan Turing se demande si une machine peut penser, et imagine un test pour le vérifier. L'expression « intelligence artificielle » naît en 1956, lors d'un atelier de chercheurs à Dartmouth, aux États-Unis. Pendant des décennies, les progrès restent lents. Puis, dans les années 2010, l'apprentissage profond et la puissance des processeurs changent tout."],
  ["Un entraînement massif","Une IA générative de texte repose sur un « grand modèle de langage ». Il est entraîné sur d'immenses quantités de textes, livres, sites, articles, grâce à des milliers de processeurs spécialisés qui tournent pendant des semaines. Pendant cet entraînement, il ajuste des milliards de réglages internes, ses paramètres, pour apprendre comment les mots et les idées s'enchaînent."],
  ["Prédire la suite","Concrètement, le modèle produit sa réponse morceau par morceau. À chaque étape, il calcule la suite la plus plausible compte tenu de tout ce qui précède, ta question comprise. Ces morceaux s'appellent des « tokens » : des mots ou des bouts de mots. Le modèle ne recopie pas une réponse rangée quelque part : il la fabrique au fur et à mesure."],
  ["La percée du transformer","En 2017, des chercheurs de Google présentent une nouvelle architecture, le « transformer ». Son idée clé, l'« attention », permet au modèle de tenir compte de tous les mots d'un texte à la fois. Ces modèles deviennent bien plus puissants. On les affine ensuite avec des exemples de bonnes réponses et des retours humains. ChatGPT, lancé fin 2022, les fait découvrir au grand public."],
  ["Ses limites","Une IA générative peut se tromper avec beaucoup d'aplomb : on parle d'« hallucinations ». Elle ne « sait » pas au sens humain : elle produit ce qui est probable, pas forcément ce qui est vrai. Ses connaissances s'arrêtent à une date, et elle peut reproduire des biais présents dans ses données. Il faut donc vérifier les informations importantes auprès de sources fiables."],
  ["Les enjeux","Ces outils transforment déjà le travail, l'école et la création. Ils posent des questions sur la fiabilité de l'information, les droits d'auteur, l'emploi et l'énergie : selon l'Agence internationale de l'énergie, les centres de données ont consommé environ 1,5 % de l'électricité mondiale en 2024. L'Union européenne a adopté la même année l'« AI Act », qui encadre les usages de l'IA selon leur niveau de risque."]],
 know:"Le mot « robot » a été popularisé en 1920 par l'écrivain tchèque Karel Čapek, dans une pièce de théâtre. Il vient du tchèque « robota », qui évoque le travail forcé.",
 words:[["Token","Mot ou bout de mot que le modèle lit et produit."],["Hallucination","Information fausse affirmée avec assurance par une IA."],["Paramètre","Réglage interne du modèle, ajusté pendant l'entraînement."]],
 more:"Le même principe s'applique aux images, à la musique ou à la vidéo : des modèles apprennent sur de très nombreux exemples, puis génèrent du nouveau contenu à partir d'une consigne écrite, qu'on appelle un « prompt ».",
 word:{w:"plausible",nat:"adjectif",def:"Qui semble vrai, qui peut être admis comme vraisemblable.",ex:"Une IA produit la suite la plus plausible, pas forcément la plus vraie.",syn:["vraisemblable","crédible","probable"],q:"Une réponse peut sembler ___ sans être exacte.",o:["plausible","palpable","pliable"],a:0,e:"Plausible : qui semble vrai. D'où l'importance de vérifier."},
 today:"Résumer un texte, traduire, trouver des idées, corriger une lettre : tu croises sûrement ces outils au quotidien. Le bon réflexe : t'en servir comme d'un assistant, et vérifier les faits importants auprès de sources fiables.",
 tell:["Une IA comme ChatGPT n'écrit pas une phrase d'un coup : elle prédit la suite morceau par morceau, des centaines de fois par réponse.","Le mot « robot » a été popularisé en 1920 par un écrivain tchèque, à partir d'un mot qui évoque le travail forcé.","L'Union européenne a été l'une des premières au monde à adopter une loi complète sur l'intelligence artificielle, en 2024."],
 model:"Une IA générative est un modèle entraîné sur d'immenses quantités de textes. Elle produit ses réponses en prédisant la suite la plus plausible, morceau par morceau. Elle peut se tromper avec assurance : il faut vérifier les informations importantes.",
 check:[["Entraînée sur beaucoup de textes",["entraîn","entrain","texte","données","donnees"]],["Elle prédit la suite",["prédi","predi","suite","token","mot"]],["Elle peut se tromper",["tromp","halluc","vérif","verif","erreur"]]],
 related:["internet","gutenberg"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"brain","tags":["Texte","Images","Code"]},"k":"Explorer demain","big":"L'IA générative","v":"Comment une machine peut-elle écrire, résumer ou traduire ? Regardons sous le capot."},
  {"y":"scene","sc":"g_time","p":{"items":[["1950","Test de Turing"],["1956","Le mot « IA »"],["2017","Transformer"],["2022","ChatGPT"],["2024","Loi européenne"]],"hl":3},"k":"Quelques dates","big":"Une accélération","v":"De l'idée de Turing en 1950 au mot « intelligence artificielle » en 1956, puis à ChatGPT fin 2022 : les progrès se sont brusquement accélérés."},
  {"y":"scene","sc":"g_ripple","p":{"label":"Des milliards de mots","seed":4},"k":"L'entraînement","big":"Des montagnes de textes","v":"Le modèle lit d'immenses quantités de textes et ajuste des milliards de réglages pour apprendre comment les mots s'enchaînent."},
  {"y":"scene","sc":"g_bars","p":{"items":[["« bleu »",62,"62 %"],["« gris »",25,"25 %"],["« vert »",13,"13 %"]],"hl":0},"k":"Exemple : « Le ciel est… »","big":"Le mot le plus probable","v":"À chaque étape, le modèle estime la probabilité de chaque suite possible, puis choisit, morceau après morceau."},
  {"y":"scene","sc":"g_steps","p":{"items":["Tu écris ta question","Découpée en tokens","Le modèle prédit la suite","La réponse s'affiche"]},"k":"En 4 étapes","big":"De la question à la réponse","v":"Ta question est découpée en tokens, le modèle prédit la suite morceau par morceau, et la réponse se construit sous tes yeux."},
  {"y":"scene","sc":"g_orbit","p":{"c":"brain","s":"book","t":"Chaque mot tient compte de tous les autres"},"k":"2017","big":"Le transformer","v":"En 2017, le transformer apporte une idée clé, l'attention : le modèle tient compte de tous les mots d'un texte à la fois."},
  {"y":"scene","sc":"g_vs","p":{"a":["Plausible","Ce qu'elle produit","brain"],"b":["Vrai","À vérifier","eye"],"mid":"≠"},"k":"Attention","big":"Plausible ≠ vrai","v":"Une IA produit ce qui est probable, pas forcément ce qui est vrai. Elle peut affirmer une erreur avec assurance : c'est une hallucination."},
  {"y":"scene","sc":"g_count","p":{"pct":15,"i":"bolt","t":"consommés par les centres de données en 2024"},"k":"L'énergie","big":"415 TWh","count":415,"suf":" TWh","v":"En 2024, les centres de données ont consommé environ quatre cent quinze térawattheures : un et demi pour cent de l'électricité mondiale."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Vérifier les faits","Croiser les sources","Garder l'esprit critique"],"i":"eye"},"k":"Le bon réflexe","big":"Vérifier","v":"Le bon réflexe : vérifier les informations importantes, croiser les sources, et garder son esprit critique."},
  {"y":"scene","sc":"g_hero","p":{"i":"network","tags":["Prédire","Vérifier"]},"k":"À retenir","big":"Un assistant, pas un oracle","v":"À retenir : une IA générative prédit la suite la plus plausible. Très utile, mais à vérifier."}],
 keys:["Un modèle de langage est entraîné sur d'immenses quantités de textes.","Il produit sa réponse en prédisant la suite, token après token.","Il peut « halluciner » : il faut vérifier les informations importantes.","L'Union européenne encadre l'IA depuis 2024 avec l'« AI Act »."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"Comment une IA générative de texte produit-elle sa réponse ?",o:["Elle copie une page Internet","Elle prédit la suite la plus plausible, morceau par morceau","Un humain écrit la réponse en direct"],a:1,e:"Elle génère des tokens successifs selon ce qu'elle a appris."},
  {t:"qcm",k:"vocabulaire",q:"Que désigne une « hallucination » d'IA ?",o:["Une image floue","Une information fausse affirmée avec assurance","Une panne du serveur"],a:1,e:"D'où l'importance de vérifier."},
  {t:"qcm",k:"vocabulaire",q:"Qu'est-ce qu'un « token » ?",o:["Un mot ou un bout de mot traité par le modèle","Une pièce de monnaie numérique","Un mot de passe"],a:0,e:"L'unité de texte que le modèle lit et produit."},
  {t:"vf",k:"mecanismes",q:"Une IA générative connaît forcément les toutes dernières actualités.",a:false,e:"Faux : ses connaissances s'arrêtent à une date, sauf si elle peut chercher sur Internet."},
  {t:"ordre",k:"ordre",q:"Remets ces étapes dans l'ordre.",items:["Le test de Turing","L'architecture « transformer »","Le lancement de ChatGPT","Le règlement européen sur l'IA"],e:"1950, 2017, 2022, puis 2024."},
  {t:"paires",k:"vocabulaire",q:"Associe chaque mot à sa définition.",pairs:[["Token","Mot ou bout de mot"],["Prompt","La consigne écrite à l'IA"],["Hallucination","Erreur affirmée avec assurance"],["Paramètre","Réglage interne du modèle"]],e:"Le vocabulaire de base de l'IA."},
  {t:"trous",k:"vocabulaire",q:"La consigne écrite qu'on donne à une IA s'appelle un ___.",o:["prompt","pixel","podcast"],a:0,e:"Un prompt."},
  {t:"qcm",k:"dates",q:"Quand ChatGPT a-t-il été lancé auprès du grand public ?",o:["Fin 2012","Fin 2022","Fin 2025"],a:1,e:"Fin novembre 2022."}
 ],
 expert:[
  {t:"qcm",k:"mecanismes",q:"Comment s'appelle l'architecture présentée en 2017 qui a permis l'essor des grands modèles de langage ?",o:["Le transformer","Le perceptron","Le réseau de Hopfield"],a:0,e:"Le transformer, présenté dans l'article « Attention Is All You Need »."},
  {t:"vf",k:"mecanismes",q:"L'« AI Act » européen classe les usages de l'IA selon leur niveau de risque.",a:true,e:"Vrai : plus un usage est risqué, plus les obligations sont strictes ; certains usages sont interdits."},
  {t:"qcm",k:"mecanismes",q:"Pourquoi l'entraînement d'un grand modèle consomme-t-il autant d'énergie ?",o:["Il faut faire tourner des milliers de processeurs spécialisés pendant des semaines","Il faut imprimer toutes les données","Toutes les données doivent être traduites en anglais"],a:0,e:"Des milliers de processeurs, pendant des semaines, dans des centres de données."}
 ]},

{id:"artemis",dir:"futur",tags:["espace","sciences"],full:true,
 title:"Artemis : retour vers la Lune",hook:"Pourquoi on y retourne, plus de 50 ans après Apollo.",
 read:[
  ["Retourner vers la Lune","Artemis est le programme de la NASA, avec des partenaires dont l'Agence spatiale européenne et le Canada, pour renvoyer des humains vers la Lune, pour la première fois depuis Apollo 17 en 1972. Son nom vient d'Artémis, la sœur jumelle d'Apollon dans la mythologie grecque : un clin d'œil au programme qui avait posé douze astronautes sur la Lune."],
  ["Les engins","Il repose sur une fusée géante, le SLS, et sur la capsule Orion, qui transporte l'équipage. Le module de service d'Orion, qui fournit la propulsion, l'électricité, l'eau et l'air, est construit en Europe. Pour se poser sur la Lune, les astronautes utiliseront un atterrisseur fourni par une entreprise privée, comme SpaceX ou Blue Origin."],
  ["Artemis I","Fin 2022, Artemis I envoie une capsule Orion sans équipage en orbite autour de la Lune, puis la ramène sur Terre. À bord, des mannequins bardés de capteurs mesurent les radiations et les secousses que subiraient des astronautes. Le vol permet aussi de tester le bouclier thermique, qui doit résister à près de 2 800 °C lors du retour dans l'atmosphère."],
  ["Artemis II, le grand retour","Le 1er avril 2026, Artemis II décolle de Floride avec quatre astronautes : les Américains Reid Wiseman, Victor Glover et Christina Koch, et le Canadien Jeremy Hansen. Ils contournent la Lune et vont plus loin de la Terre que quiconque avant eux, à 406 771 km, battant le record d'Apollo 13. Ils amerrissent dans le Pacifique le 10 avril."],
  ["Pourquoi le pôle Sud","Les prochaines missions visent la région du pôle Sud lunaire, où des cratères jamais éclairés par le Soleil contiendraient de la glace d'eau. Elle pourrait fournir de l'eau potable, de l'oxygène à respirer, voire du carburant, sans tout apporter depuis la Terre. Une base durable devient alors imaginable."],
  ["L'objectif","Il ne s'agit plus seulement de planter un drapeau : l'idée est d'apprendre à rester durablement sur la Lune et autour, pour préparer de futurs voyages vers Mars. Les prochaines missions doivent tester l'atterrisseur, puis reposer des humains sur la Lune ; leur calendrier est régulièrement revu, la sécurité de l'équipage passant avant les dates annoncées."]],
 know:"Douze astronautes, tous américains, ont marché sur la Lune entre 1969 et 1972. L'équipage d'Artemis II comptait la première femme, Christina Koch, et le premier non-Américain, le Canadien Jeremy Hansen, à voyager jusqu'aux abords de la Lune.",
 words:[["SLS","« Space Launch System » : la fusée géante de la NASA pour la Lune."],["Orion","La capsule qui transporte l'équipage d'Artemis."],["Alunissage","Le fait de se poser sur la Lune."]],
 more:"Une course s'est engagée : la Chine prévoit elle aussi d'envoyer des astronautes sur la Lune d'ici 2030. Le pôle Sud lunaire est devenu un lieu stratégique, pour la science comme pour ses ressources.",
 word:{w:"jalon",nat:"nom masculin",def:"Étape importante qui marque une progression.",ex:"Artemis II est un jalon majeur sur la route du retour sur la Lune.",syn:["étape","repère","palier"],q:"Ce vol habité est un ___ essentiel avant l'alunissage.",o:["jalon","jargon","javelot"],a:0,e:"Un jalon : une étape importante."},
 today:"Les photos de la Terre prises par l'équipage d'Artemis II en avril 2026 ont fait le tour du monde. Et chaque mission fait avancer des technologies utiles ici-bas : recyclage de l'eau et de l'air, matériaux, médecine.",
 tell:["En avril 2026, les quatre astronautes d'Artemis II sont allés plus loin de la Terre que n'importe quel humain avant eux.","Artémis est la sœur jumelle d'Apollon dans la mythologie grecque : un clin d'œil au programme Apollo.","Le module qui propulse la capsule Orion et fournit l'air et l'électricité à l'équipage est construit en Europe."],
 model:"Artemis est le programme de la NASA pour renvoyer des humains vers la Lune. Après un vol sans équipage en 2022, Artemis II a fait le tour de la Lune avec quatre astronautes en avril 2026. Les prochaines missions visent le pôle Sud, où se trouverait de la glace d'eau.",
 check:[["Retour vers la Lune, avec la NASA",["lune","nasa","artemis"]],["Artemis II en 2026, quatre astronautes",["2026","quatre","4 ","équipage","equipage","astronaute"]],["Le pôle Sud et la glace d'eau",["pôle","pole","glace","eau"]]],
 related:["mars","eratosthene"],
 story:[
  {"y":"scene","sc":"g_orbit","p":{"c":"earth","s":"moon","t":"Retour vers la Lune"},"k":"Explorer demain","big":"Artemis","v":"Plus de cinquante ans après Apollo, les humains repartent vers la Lune. Cette fois, pour y rester."},
  {"y":"scene","sc":"g_time","p":{"items":[["1969","Premiers pas"],["1972","Apollo 17"],["2022","Artemis I"],["2026","Artemis II"]],"hl":3},"k":"Un long retour","big":"De 1972 à 2026","v":"Après Apollo 17 en 1972, plus personne n'était allé vers la Lune. Artemis I en 2022, puis Artemis II en 2026, changent tout."},
  {"y":"scene","sc":"g_hero","p":{"i":"rocket","tags":["SLS","Orion"]},"k":"Les engins","big":"Une fusée géante","v":"La fusée géante SLS lance la capsule Orion. Son module de service, qui fournit l'énergie et l'air, est construit en Europe."},
  {"y":"scene","sc":"g_gauge","p":{"v":0.95,"l":"0 °C","r":"2 800 °C"},"k":"Artemis I, 2022","big":"Un bouclier brûlant","v":"En 2022, Artemis I, sans équipage, teste le bouclier thermique, qui doit résister à près de deux mille huit cents degrés."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"people","t":"astronautes autour de la Lune"},"k":"1er avril 2026","big":"Artemis II","v":"Le premier avril 2026, quatre astronautes décollent : trois Américains et un Canadien, Jeremy Hansen.","count":4},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"moon","t":"km de la Terre : un record"},"k":"Un record","big":"406 771 km","v":"Ils vont plus loin de la Terre que quiconque avant eux, battant le record d'Apollo 13, puis amerrissent dans le Pacifique le 10 avril.","count":406771,"suf":" km"},
  {"y":"scene","sc":"g_hero","p":{"i":"moon","tags":["Pôle Sud","Glace d'eau"]},"k":"La prochaine cible","big":"Le pôle Sud","v":"Prochaine cible : le pôle Sud de la Lune, où des cratères toujours à l'ombre cacheraient de la glace d'eau."},
  {"y":"scene","sc":"g_steps","p":{"items":["De l'eau potable","De l'oxygène","Du carburant"]},"k":"Pourquoi la glace","big":"Une ressource précieuse","v":"Cette glace pourrait donner de l'eau, de l'oxygène et même du carburant, sans tout apporter depuis la Terre."},
  {"y":"scene","sc":"g_vs","p":{"a":["Apollo","Planter un drapeau","flag"],"b":["Artemis","Apprendre à rester","moon"],"mid":"→"},"k":"La différence","big":"Rester, pas passer","v":"Apollo voulait arriver le premier. Artemis veut apprendre à rester, pour préparer la route vers Mars."},
  {"y":"scene","sc":"g_orbit","p":{"c":"moon","s":"rocket","t":"Prochaine étape : Mars"},"k":"À retenir","big":"Apprendre à rester","v":"À retenir : Artemis ramène les humains vers la Lune pour y rester durablement, et préparer les voyages vers Mars."}],
 keys:["Artemis vise à renvoyer des humains vers la Lune, une première depuis 1972.","Il utilise la fusée SLS et la capsule Orion, avec un module européen.","En avril 2026, Artemis II a fait le tour de la Lune avec quatre astronautes.","Le pôle Sud intéresse pour sa glace d'eau."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"Comment s'appelle la capsule de l'équipage d'Artemis ?",o:["Apollo","Orion","Soyouz"],a:1,e:"Orion, dont le module de service est européen."},
  {t:"qcm",k:"lieux",q:"Pourquoi viser le pôle Sud de la Lune ?",o:["Il y fait plus chaud","On pense y trouver de la glace d'eau","C'est la face visible depuis la Terre"],a:1,e:"Des cratères toujours à l'ombre conserveraient de la glace d'eau."},
  {t:"qcm",k:"dates",q:"En quelle année a eu lieu la dernière mission habitée vers la Lune avant Artemis ?",o:["1969","1972","1986"],a:1,e:"Apollo 17, en décembre 1972."},
  {t:"vf",k:"mecanismes",q:"L'équipage d'Artemis II s'est posé sur la Lune en 2026.",a:false,e:"Faux : il a fait le tour de la Lune, sans s'y poser."},
  {t:"ordre",k:"ordre",q:"Remets ces missions dans l'ordre.",items:["Premiers pas sur la Lune","Mission Apollo 17","Vol sans équipage Artemis I","Vol habité Artemis II"],e:"1969, 1972, 2022, puis 2026."},
  {t:"paires",k:"personnages",q:"Associe chaque nom à ce qu'il désigne.",pairs:[["Artémis","Sœur jumelle d'Apollon"],["Orion","La capsule de l'équipage"],["SLS","La fusée géante"],["Agence spatiale européenne","Fournit le module de service"]],e:"Les acteurs du programme."},
  {t:"trous",k:"vocabulaire",q:"Le fait de se poser sur la Lune s'appelle un ___.",o:["alunissage","amerrissage","décollage"],a:0,e:"Un alunissage. Se poser sur la mer, c'est amerrir."},
  {t:"qcm",k:"dates",q:"Combien d'astronautes étaient à bord d'Artemis II ?",o:["Deux","Quatre","Six"],a:1,e:"Quatre : trois Américains et un Canadien."}
 ],
 expert:[
  {t:"qcm",k:"dates",q:"Quel record l'équipage d'Artemis II a-t-il battu ?",o:["Celui de la plus grande distance de la Terre, détenu par Apollo 13","Celui du plus long séjour dans l'espace","Celui du plus grand nombre de sorties dans l'espace"],a:0,e:"Plus de 406 000 km de la Terre, record détenu jusque-là par Apollo 13 (1970)."},
  {t:"qcm",k:"lieux",q:"De quel pays venait le quatrième astronaute d'Artemis II, premier non-Américain à voyager jusqu'aux abords de la Lune ?",o:["Japon","Canada","France"],a:1,e:"Jeremy Hansen, de l'Agence spatiale canadienne."},
  {t:"vf",k:"lieux",q:"Au pôle Sud de la Lune, certains cratères ne voient jamais la lumière du Soleil.",a:true,e:"Vrai : ces cratères d'ombre éternelle sont parmi les endroits les plus froids du système solaire."}
 ]}
);

/* Lot 3 : fusion, vieillissement, Révolution française, pyramides */
FULL_LESSONS.push(
{id:"fusion",dir:"futur",tags:["sciences","inventions"],full:true,
 title:"La fusion nucléaire",hook:"Reproduire sur Terre l'énergie des étoiles.",
 read:[
  ["Fusion ou fission ?","Les centrales nucléaires actuelles utilisent la fission : on casse des noyaux d'atomes lourds, comme l'uranium. La fusion fait l'inverse : on assemble des noyaux légers, des formes d'hydrogène appelées deutérium et tritium, pour former de l'hélium. C'est ce qui se passe au cœur du Soleil et des étoiles, qui brillent grâce à elle."],
  ["Pourquoi c'est prometteur","La fusion libère énormément d'énergie, sans émettre de CO₂. Le deutérium s'extrait de l'eau de mer, et le tritium peut être fabriqué à partir de lithium. Elle produit des déchets radioactifs, mais bien moins durables que ceux de la fission, et la réaction s'arrête d'elle-même au moindre problème : pas d'emballement possible."],
  ["Pourquoi c'est si difficile","Il faut chauffer le combustible à plus de 100 millions de degrés, bien plus que le cœur du Soleil, environ 15 millions de degrés. La matière devient un « plasma » qu'aucune paroi ne peut toucher. On le maintient en lévitation grâce à de puissants aimants, dans une machine en forme d'anneau, le tokamak, inventée en URSS à la fin des années 1950."],
  ["Des records récents","En décembre 2022, aux États-Unis, le laboratoire NIF concentre 192 lasers sur une minuscule bille de combustible et obtient, pour la première fois, plus d'énergie de fusion que les lasers n'en ont apporté à la cible. En février 2025, le tokamak français WEST, à Cadarache, maintient un plasma pendant plus de 22 minutes : un record mondial de durée."],
  ["ITER, en Provence","Le grand projet international ITER, qui réunit sept partenaires dont l'Union européenne, la Chine, les États-Unis et l'Inde, est en construction à Saint-Paul-lez-Durance, près de Cadarache. Il doit produire dix fois plus d'énergie de fusion qu'il n'en reçoit pour chauffer son plasma. Après de nombreux retards, ses expériences avec le vrai combustible sont visées vers 2039."],
  ["Et l'électricité ?","ITER ne produira pas d'électricité pour le réseau : il doit prouver que c'est faisable à grande échelle. De nombreuses entreprises privées développent aussi leurs propres réacteurs, plus compacts. Mais une production commerciale d'électricité par fusion n'est pas attendue avant de nombreuses années : prometteuse, l'énergie des étoiles reste un pari de long terme."]],
 know:"En décembre 2022, le laboratoire américain NIF a obtenu pour la première fois plus d'énergie de fusion que l'énergie laser envoyée sur la cible, en concentrant 192 lasers sur une capsule plus petite qu'un grain de poivre.",
 words:[["Plasma","Gaz si chaud que les atomes perdent leurs électrons : le quatrième état de la matière."],["Tokamak","Machine en forme d'anneau qui confine le plasma avec des aimants."],["Isotope","Variante d'un même élément chimique, comme le deutérium pour l'hydrogène."]],
 more:"Le mot « tokamak » vient d'un acronyme russe qui signifie à peu près « chambre toroïdale à bobines magnétiques ». En 2025, le tokamak français WEST, à Cadarache, a maintenu un plasma pendant plus de 22 minutes, un record mondial de durée pour ce type de machine.",
 word:{w:"titanesque",nat:"adjectif",def:"D'une ampleur ou d'une difficulté gigantesque.",ex:"Maîtriser la fusion est un défi titanesque.",syn:["colossal","gigantesque","démesuré"],q:"Construire ITER est un chantier ___.",o:["titanesque","titubant","tiède"],a:0,e:"Titanesque : gigantesque, comme les Titans de la mythologie grecque."},
 today:"Quand les médias parlent d'« énergie des étoiles » ou de « soleil artificiel », il s'agit de la fusion. En attendant, l'électricité nucléaire française vient de la fission, produite par 57 réacteurs.",
 tell:["Pour faire de la fusion sur Terre, il faut chauffer la matière à plus de 100 millions de degrés, bien plus que le cœur du Soleil.","Le plus grand projet de fusion au monde, ITER, se construit en Provence, avec sept partenaires internationaux.","Le tokamak, la machine en anneau qui confine le plasma, a été inventé en URSS à la fin des années 1950."],
 model:"La fusion assemble des noyaux légers, comme dans le Soleil, et libère énormément d'énergie sans CO₂. Mais il faut un plasma à plus de 100 millions de degrés, tenu par des aimants dans un tokamak. ITER, en Provence, doit prouver que c'est faisable.",
 check:[["Assembler des noyaux légers, comme le Soleil",["assembl","noyau","soleil","hydrog","léger","leger"]],["Un plasma très chaud tenu par des aimants",["plasma","million","aimant","tokamak"]],["ITER doit prouver la faisabilité",["iter","provence","prouver","cadarache"]]],
 related:["voiture-electrique","artemis"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"sun","tags":["L'énergie des étoiles"]},"k":"Explorer demain","big":"La fusion nucléaire","v":"Et si on pouvait recréer sur Terre l'énergie qui fait briller le Soleil ? C'est le pari de la fusion."},
  {"y":"scene","sc":"g_vs","p":{"a":["Fission","On casse l'uranium","atom"],"b":["Fusion","On assemble l'hydrogène","sun"],"mid":"≠"},"k":"Deux réactions","big":"Casser ou assembler","v":"Nos centrales cassent des noyaux lourds : c'est la fission. La fusion, elle, assemble des noyaux légers d'hydrogène."},
  {"y":"scene","sc":"g_steps","p":{"items":["Deutérium + tritium","Les noyaux fusionnent","Hélium + énergie"]},"k":"La réaction","big":"H + H → He","v":"Deux formes d'hydrogène fusionnent en hélium, en libérant une énorme quantité d'énergie, sans CO₂."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Cœur du Soleil",15,"15 M °C"],["Plasma de fusion",150,"150 M °C"]],"hl":1},"k":"Le défi","big":"Plus chaud que le Soleil","v":"Il faut chauffer le combustible à plus de cent millions de degrés, dix fois plus que le cœur du Soleil."},
  {"y":"scene","sc":"g_hero","p":{"i":"plasma","tags":["Tokamak","Aimants"]},"k":"La machine","big":"Le tokamak","v":"Aucune paroi ne résiste : le plasma flotte dans un anneau d'aimants géants, le tokamak."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"bolt","t":"lasers concentrés sur une bille, NIF 2022"},"k":"Décembre 2022","big":"Un premier gain","v":"En 2022, aux États-Unis, cent quatre-vingt-douze lasers produisent pour la première fois plus d'énergie de fusion qu'ils n'en apportent.","count":192},
  {"y":"scene","sc":"g_gauge","p":{"v":0.9,"l":"0 min","r":"25 min"},"k":"Février 2025","big":"22 minutes","v":"En 2025, le tokamak français WEST maintient un plasma plus de vingt-deux minutes : un record mondial."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Chauffage",50,"50 MW"],["Fusion visée",500,"500 MW"]],"hl":1},"k":"L'objectif d'ITER","big":"× 10","v":"En Provence, ITER doit produire dix fois plus d'énergie qu'il n'en reçoit, avec le vrai combustible visé vers 2039."},
  {"y":"scene","sc":"g_time","p":{"items":[["1958","Premier tokamak"],["2022","Record du NIF"],["2025","22 min à WEST"],["2039","ITER"]],"hl":3},"k":"Les étapes","big":"Un long chemin","v":"Du premier tokamak soviétique aux records récents, le chemin est long. ITER est la prochaine grande étape."},
  {"y":"scene","sc":"g_hero","p":{"i":"bulb","tags":["Sans CO₂","Pas pour demain"]},"k":"À retenir","big":"Prometteur, mais lointain","v":"À retenir : une énergie immense et sans CO₂, mais l'électricité de fusion n'est pas pour demain."}],
 keys:["La fusion assemble des noyaux légers ; la fission casse des noyaux lourds.","Il faut un plasma à plus de 100 millions de degrés, confiné par des aimants.","ITER, en Provence, doit produire dix fois plus d'énergie de fusion qu'il n'en reçoit.","L'électricité de fusion n'est pas attendue avant de nombreuses années."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"Quelle réaction utilisent les centrales nucléaires actuelles ?",o:["La fusion","La fission","La combustion"],a:1,e:"La fission de noyaux lourds, comme l'uranium."},
  {t:"qcm",k:"mecanismes",q:"Comment s'appelle la machine en anneau qui confine le plasma ?",o:["Un tokamak","Un cyclotron","Un réacteur à eau"],a:0,e:"Le tokamak, avec ses puissants aimants."},
  {t:"qcm",k:"lieux",q:"Où se construit ITER ?",o:["En Suisse","En Provence, en France","Au Japon"],a:1,e:"À Saint-Paul-lez-Durance, près de Cadarache."},
  {t:"vf",k:"mecanismes",q:"La fusion nucléaire émet beaucoup de CO₂.",a:false,e:"Faux : elle n'émet pas de CO₂ en fonctionnement."},
  {t:"paires",k:"vocabulaire",q:"Associe chaque mot à sa définition.",pairs:[["Plasma","Gaz ionisé très chaud"],["Tokamak","Anneau magnétique"],["Deutérium","Hydrogène tiré de l'eau de mer"],["Fission","Casser des noyaux lourds"]],e:"Le vocabulaire de base de la fusion."},
  {t:"ordre",k:"ordre",q:"Remets ces étapes dans l'ordre.",items:["Premier tokamak en URSS","Record d'énergie au NIF","Plasma de plus de 22 minutes à Cadarache","Expériences d'ITER avec le vrai combustible"],e:"1958, 2022, 2025, puis vers 2039."},
  {t:"trous",k:"vocabulaire",q:"Portée à des millions de degrés, la matière devient un ___.",o:["plasma","cristal","gel"],a:0,e:"Le plasma, quatrième état de la matière."},
  {t:"qcm",k:"mecanismes",q:"Quelle est la température approximative du cœur du Soleil ?",o:["15 millions de degrés","150 degrés","15 milliards de degrés"],a:0,e:"Environ 15 millions de degrés. Sur Terre, il faut aller beaucoup plus haut."}
 ],
 expert:[
  {t:"qcm",k:"mecanismes",q:"À partir de quel élément peut-on fabriquer le tritium nécessaire à la fusion ?",o:["Le lithium","Le carbone","Le silicium"],a:0,e:"Le tritium, rare dans la nature, peut être produit à partir de lithium."},
  {t:"vf",k:"mecanismes",q:"Un réacteur à fusion peut s'emballer en cas de panne, comme une réaction en chaîne.",a:false,e:"Faux : au moindre problème, le plasma se refroidit et la réaction s'arrête d'elle-même."},
  {t:"qcm",k:"dates",q:"Combien de lasers le NIF a-t-il concentrés sur sa cible lors du record de 2022 ?",o:["12","192","1 920"],a:1,e:"192 lasers, sur une capsule plus petite qu'un grain de poivre."}
 ]},

{id:"vieillissement",dir:"futur",tags:["societe","eco"],full:true,
 title:"Une population qui vieillit",hook:"Un des grands défis des prochaines décennies.",
 read:[
  ["Deux mouvements","Dans de nombreux pays, dont la France, on vit plus longtemps et on fait moins d'enfants. Résultat : la part des personnes âgées dans la population augmente. En France, l'espérance de vie à la naissance a atteint en 2025 un niveau record, 85,9 ans pour les femmes et 80,3 ans pour les hommes, contre moins de 70 ans en 1950."],
  ["Le seuil de renouvellement","Pour qu'une population se renouvelle sans immigration, il faut en moyenne environ 2,1 enfants par femme : un peu plus de 2, pour compenser les décès avant l'âge adulte et parce qu'il naît un peu plus de garçons que de filles. En France, la fécondité est tombée à 1,56 enfant par femme en 2025, son plus bas niveau depuis la fin de la Première Guerre mondiale."],
  ["Un tournant en 2025","En 2025, la France a compté environ 645 000 naissances et 651 000 décès : pour la première fois depuis la fin de la Seconde Guerre mondiale, il y a eu plus de décès que de naissances. La population continue pourtant d'augmenter légèrement grâce au solde migratoire : 69,1 millions d'habitants au 1er janvier 2026."],
  ["Autant de seniors que de jeunes","Selon l'INSEE, les personnes de 65 ans ou plus représentent désormais 22 % de la population française, presque autant que les moins de 20 ans. Ce mouvement s'accélère depuis le milieu des années 2010, avec l'arrivée à la retraite des générations nombreuses du baby-boom. Au Japon, près d'un habitant sur trois a déjà plus de 65 ans."],
  ["Les conséquences","Moins d'actifs pour plus de retraités : cela pèse sur le financement des retraites et de la santé. Les besoins en aide à domicile, en logements adaptés et en soins augmentent. Mais vivre plus longtemps, souvent en bonne santé, est aussi un immense progrès : les seniors s'engagent, transmettent et font vivre de nombreuses associations."],
  ["Des pistes en débat","Travailler plus longtemps, augmenter l'emploi des jeunes et des seniors, soutenir la natalité, faire appel à l'immigration de travail, innover dans la santé et les services aux seniors, ce qu'on appelle la « silver économie » : chaque option a ses partisans et ses critiques. C'est l'un des grands débats des décennies à venir."]],
 know:"Le Japon est l'un des pays les plus âgés du monde : près d'un habitant sur trois y a plus de 65 ans. Selon les fabricants, il s'y vend même plus de protections pour adultes que de couches pour bébés.",
 words:[["Espérance de vie","Nombre moyen d'années qu'un nouveau-né peut espérer vivre."],["Indicateur de fécondité","Nombre moyen d'enfants par femme, calculé sur une année."],["Solde naturel","Différence entre le nombre de naissances et le nombre de décès."]],
 more:"Le vieillissement est mondial : selon les projections de l'ONU, les plus de 65 ans devraient être plus nombreux que les moins de 18 ans dans le monde vers la fin des années 2070.",
 word:{w:"pérenne",nat:"adjectif",def:"Qui dure longtemps, qui se maintient dans le temps.",ex:"Comment rendre notre système de retraites pérenne ?",syn:["durable","permanent","stable"],q:"Il faut trouver un financement ___ pour les retraites.",o:["pérenne","perméable","périmé"],a:0,e:"Pérenne : durable."},
 today:"Le débat sur l'âge de départ à la retraite, le manque d'aides-soignants ou les fermetures de classes dans certains villages sont des conséquences directes du vieillissement et de la baisse des naissances.",
 tell:["En 2025, pour la première fois depuis la Seconde Guerre mondiale, la France a compté plus de décès que de naissances.","Il faut environ 2,1 enfants par femme pour qu'une population se renouvelle ; en France, on était à 1,56 en 2025.","Au Japon, près d'un habitant sur trois a plus de 65 ans."],
 model:"On vit plus longtemps et on fait moins d'enfants : la population vieillit. En France, la fécondité est tombée à 1,56 enfant par femme en 2025, et il y a eu plus de décès que de naissances. Cela pèse sur les retraites et la santé, et ouvre de grands débats.",
 check:[["Vivre plus longtemps, moins d'enfants",["longtemps","espérance","esperance","enfant","natalit","naissance"]],["Le seuil de 2,1 ou les chiffres de 2025",["2,1","1,56","2025","décès","deces"]],["Retraites et santé",["retraite","santé","sante","actif"]]],
 related:["inflation","sommeil"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"hourglass","tags":["Démographie"]},"k":"Explorer demain","big":"Une population qui vieillit","v":"On vit plus longtemps, on fait moins d'enfants. Résultat : la société vieillit. Et ça change beaucoup de choses."},
  {"y":"scene","sc":"g_vs","p":{"a":["Espérance de vie","Elle augmente","heart"],"b":["Naissances","Elles baissent","people"],"mid":"+"},"k":"Deux tendances","big":"Plus âgés, moins nombreux","v":"Deux mouvements se combinent : l'espérance de vie augmente, et les naissances diminuent."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Femmes",859,"85,9 ans"],["Hommes",803,"80,3 ans"]],"hl":0},"k":"Espérance de vie, 2025","big":"Un record","v":"En 2025, l'espérance de vie atteint un record en France : près de quatre-vingt-six ans pour les femmes, plus de quatre-vingts ans pour les hommes."},
  {"y":"scene","sc":"g_gauge","p":{"v":0.74,"l":"0","r":"2,1"},"k":"France, 2025","big":"1,56 enfant par femme","v":"Il faudrait environ deux virgule un enfant par femme pour renouveler les générations. La France est à un virgule cinquante-six."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Naissances",645,"645 000"],["Décès",651,"651 000"]],"hl":1},"k":"2025, un tournant","big":"Plus de décès","v":"En 2025, pour la première fois depuis 1945, la France compte plus de décès que de naissances."},
  {"y":"scene","sc":"g_hero","p":{"i":"people","tags":["69,1 millions","Janvier 2026"]},"k":"La population","big":"Encore en hausse","v":"La population augmente pourtant encore un peu, grâce aux arrivées : soixante-neuf millions d'habitants début 2026."},
  {"y":"scene","sc":"g_dots","p":{"k":22,"total":100,"t":"des habitants ont 65 ans ou plus"},"k":"France, 2026","big":"22 %","v":"Les plus de soixante-cinq ans représentent vingt-deux pour cent de la population, presque autant que les moins de vingt ans."},
  {"y":"scene","sc":"g_steps","p":{"items":["Moins d'actifs","Plus de retraités","Plus de besoins en soins"]},"k":"Les conséquences","big":"Un équilibre à trouver","v":"Moins d'actifs, plus de retraités, plus de besoins en soins : il faut trouver un nouvel équilibre."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Travail","Natalité","Immigration","Silver économie"],"i":"people"},"k":"Les pistes","big":"Un débat ouvert","v":"Travail, natalité, immigration, silver économie : chaque piste a ses partisans et ses critiques."},
  {"y":"scene","sc":"g_hero","p":{"i":"heart","tags":["Un progrès","Un défi"]},"k":"À retenir","big":"Un progrès et un défi","v":"À retenir : vivre plus longtemps est un immense progrès, mais aussi un défi pour toute la société."}],
 keys:["On vit plus longtemps et on fait moins d'enfants : la population vieillit.","Le seuil de renouvellement est d'environ 2,1 enfants par femme ; la France était à 1,56 en 2025.","En 2025, la France a compté plus de décès que de naissances, une première depuis 1945.","Retraites, santé, travail : le vieillissement ouvre de grands débats."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"Quel est le seuil de renouvellement des générations ?",o:["Environ 1,5 enfant par femme","Environ 2,1 enfants par femme","Environ 3 enfants par femme"],a:1,e:"Environ 2,1."},
  {t:"qcm",k:"mecanismes",q:"Quelles sont les deux causes du vieillissement ?",o:["Plus d'espérance de vie et moins de naissances","Plus de naissances et plus d'immigration","Moins d'espérance de vie et plus de naissances"],a:0,e:"On vit plus longtemps et la natalité baisse."},
  {t:"vf",k:"dates",q:"En 2025, la France a compté plus de naissances que de décès.",a:false,e:"Faux : environ 645 000 naissances pour 651 000 décès."},
  {t:"qcm",k:"vocabulaire",q:"Que désigne la « silver économie » ?",o:["Le marché des métaux précieux","Les activités liées aux besoins des seniors","L'épargne retraite uniquement"],a:1,e:"Services, produits et innovations pour les personnes âgées."},
  {t:"paires",k:"vocabulaire",q:"Associe chaque mot à sa définition.",pairs:[["Espérance de vie","Durée de vie moyenne"],["Solde naturel","Naissances moins décès"],["Fécondité","Nombre moyen d'enfants par femme"],["Solde migratoire","Arrivées moins départs"]],e:"Le vocabulaire de la démographie."},
  {t:"ordre",k:"ordre",q:"Remets l'évolution de la fécondité en France dans l'ordre (2010, 2024, 2025).",items:["Environ 2 enfants par femme","1,61 enfant par femme","1,56 enfant par femme"],e:"Environ 2 en 2010, 1,61 en 2024, 1,56 en 2025."},
  {t:"trous",k:"vocabulaire",q:"La différence entre naissances et décès s'appelle le solde ___.",o:["naturel","migratoire","bancaire"],a:0,e:"Le solde naturel."},
  {t:"qcm",k:"lieux",q:"Dans quel pays près d'un habitant sur trois a-t-il plus de 65 ans ?",o:["Le Japon","Le Nigeria","L'Inde"],a:0,e:"Le Japon, l'un des pays les plus âgés du monde."}
 ],
 expert:[
  {t:"qcm",k:"mecanismes",q:"Pourquoi le seuil de renouvellement est-il d'environ 2,1 et non de 2 ?",o:["Pour compenser les décès avant l'âge adulte et le fait qu'il naît un peu plus de garçons que de filles","Parce que les statistiques arrondissent toujours vers le haut","Pour tenir compte des naissances de jumeaux"],a:0,e:"Il faut un peu plus de 2 enfants par femme pour qu'une génération en remplace une autre."},
  {t:"vf",k:"mecanismes",q:"Malgré un solde naturel négatif, la population française a continué d'augmenter en 2025.",a:true,e:"Vrai : grâce au solde migratoire positif."},
  {t:"qcm",k:"dates",q:"Selon les projections de l'ONU, vers quand les plus de 65 ans devraient-ils dépasser les moins de 18 ans dans le monde ?",o:["Vers 2030","Vers la fin des années 2070","Jamais"],a:1,e:"Vers la fin des années 2070."}
 ]},

{id:"revolution-francaise",dir:"passe",tags:["histoire","politique"],epochs:["renaissance"],full:true,
 title:"La Révolution française",hook:"Dix ans qui ont fait la France d'aujourd'hui.",
 read:[
  ["Un royaume en crise","En 1789, la France est une monarchie absolue : le roi Louis XVI détient tous les pouvoirs. La société est divisée en trois ordres : le clergé et la noblesse, qui bénéficient de privilèges, et le tiers état, l'immense majorité de la population, qui paie l'essentiel des impôts. Le royaume est endetté, notamment par la guerre d'indépendance américaine, et le pain coûte très cher."],
  ["Les États généraux","Pour trouver de l'argent, le roi réunit le 5 mai 1789 les États généraux, une assemblée des trois ordres. Les députés du tiers état réclament plus de poids et se proclament Assemblée nationale le 17 juin. Le 20 juin, dans la salle du Jeu de paume, à Versailles, ils jurent de ne pas se séparer avant d'avoir donné une Constitution à la France."],
  ["L'été 1789","À Paris, la tension monte. Le 14 juillet 1789, les Parisiens prennent la Bastille, une forteresse-prison symbole de l'arbitraire royal, qui ne compte alors que sept prisonniers. Dans la nuit du 4 août, les privilèges sont abolis, et le 26 août, l'Assemblée adopte la Déclaration des droits de l'homme et du citoyen."],
  ["La fin de la monarchie","Le roi tente de fuir en 1791, mais il est reconnu et arrêté à Varennes. En 1792, la France entre en guerre contre l'Autriche ; un officier, Rouget de Lisle, compose le chant qui deviendra La Marseillaise. La monarchie est renversée et la République proclamée en septembre 1792. Louis XVI est jugé et guillotiné le 21 janvier 1793."],
  ["La Terreur, puis Bonaparte","Face aux guerres et aux révoltes, un gouvernement autoritaire, dominé par Robespierre, instaure la Terreur (1793-1794) : des milliers de personnes sont exécutées. Robespierre est renversé et exécuté en juillet 1794. Le pays reste instable, et en 1799, le général Napoléon Bonaparte prend le pouvoir par un coup d'État."],
  ["Un héritage partout","La Révolution nous a laissé beaucoup : les départements créés en 1790, le système métrique avec le mètre et le kilogramme, la devise « Liberté, Égalité, Fraternité » et La Marseillaise, devenue hymne national. Le 14 juillet n'est devenu fête nationale qu'en 1880. La Déclaration de 1789 a inspiré bien des textes sur les droits humains dans le monde."]],
 know:"La Marseillaise a été composée en 1792 à Strasbourg par Rouget de Lisle, sous le titre « Chant de guerre pour l'armée du Rhin ». Elle doit son nom aux volontaires marseillais qui la chantaient en arrivant à Paris.",
 words:[["Tiers état","Tous ceux qui n'étaient ni nobles ni membres du clergé : l'immense majorité des Français."],["Privilège","Avantage réservé à certains, comme ne pas payer certains impôts."],["Monarchie absolue","Régime où le roi détient tous les pouvoirs."]],
 more:"Le 14 juillet n'est devenu fête nationale qu'en 1880. Il commémore autant la prise de la Bastille que la fête de la Fédération du 14 juillet 1790, qui célébrait l'unité de la nation.",
 word:{w:"arbitraire",nat:"adjectif",def:"Qui dépend du bon vouloir d'une personne, sans règle ni justification.",ex:"La Bastille symbolisait le pouvoir arbitraire : on pouvait y être enfermé sans procès.",syn:["injustifié","despotique","abusif"],q:"Être emprisonné sans jugement, c'est une décision ___.",o:["arbitraire","arbitrale","aléatoire"],a:0,e:"Arbitraire : sans règle, selon le bon vouloir d'un seul. « Arbitral » concerne un arbitre."},
 today:"La devise « Liberté, Égalité, Fraternité », le drapeau tricolore, la Marseillaise, les départements ou le système métrique : une grande partie des symboles et des institutions de la France d'aujourd'hui viennent de la période révolutionnaire.",
 tell:["La Marseillaise a été composée à Strasbourg, pas à Marseille : elle doit son nom aux volontaires marseillais qui la chantaient.","Le 14 juillet n'est devenu fête nationale qu'en 1880, presque un siècle après la prise de la Bastille.","Le jour de sa prise, la Bastille ne comptait que sept prisonniers."],
 model:"En 1789, la France est une monarchie absolue en crise. Le tiers état se proclame Assemblée nationale, la Bastille est prise le 14 juillet et les privilèges sont abolis. La monarchie tombe en 1792, la République est proclamée, puis Bonaparte prend le pouvoir en 1799.",
 check:[["Une monarchie en crise, des privilèges",["monarchie","roi","louis","privil","crise","tiers"]],["1789 : la Bastille et les droits de l'homme",["1789","bastille","droits"]],["La République, puis Bonaparte",["république","republique","1792","bonaparte","napoléon","napoleon"]]],
 related:["mur-berlin","impressionnisme"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"flag","tags":["1789","Paris"]},"k":"Remonter le temps","big":"La Révolution française","v":"En 1789, la France bascule. En dix ans, la monarchie absolue laisse place à la République."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Clergé",1,"< 1 %"],["Noblesse",2,"≈ 1,5 %"],["Tiers état",97,"≈ 98 %"]],"hl":2},"k":"La société en 1789","big":"Trois ordres","v":"Le clergé et la noblesse ont des privilèges. Le tiers état, l'immense majorité, paie l'essentiel des impôts."},
  {"y":"scene","sc":"g_steps","p":{"items":["5 mai : États généraux","17 juin : Assemblée","20 juin : Jeu de paume"]},"k":"Printemps 1789","big":"Le tiers état se lève","v":"Les députés du tiers état se proclament Assemblée nationale, puis jurent de donner une Constitution à la France."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"wall","t":"prisonniers à la Bastille le 14 juillet"},"k":"14 juillet 1789","big":"La prise de la Bastille","v":"Le 14 juillet, les Parisiens prennent la Bastille, symbole de l'arbitraire royal. Elle ne compte alors que sept prisonniers.","count":7},
  {"y":"scene","sc":"g_quote","p":{"t":"Les hommes naissent et demeurent libres et égaux en droits.","who":"Déclaration de 1789, article 1"},"k":"26 août 1789","big":"Les droits de l'homme","v":"Le 26 août 1789, l'Assemblée adopte la Déclaration des droits de l'homme et du citoyen."},
  {"y":"scene","sc":"g_hero","p":{"i":"crown","tags":["Varennes","1792","1793"]},"k":"1791-1793","big":"La chute du roi","v":"Le roi tente de fuir, il est arrêté à Varennes. La République est proclamée en 1792, et Louis XVI guillotiné en 1793."},
  {"y":"scene","sc":"g_gauge","p":{"v":0.85,"l":"Calme","r":"Terreur"},"k":"1793-1794","big":"La Terreur","v":"Face aux guerres et aux révoltes, Robespierre instaure la Terreur : des milliers de personnes sont exécutées."},
  {"y":"scene","sc":"g_time","p":{"items":[["1789","Bastille"],["1792","République"],["1794","Fin de la Terreur"],["1799","Bonaparte"]],"hl":1},"k":"Les dates clés","big":"Dix ans qui changent tout","v":"De la prise de la Bastille au coup d'État de Bonaparte, dix années qui changent tout."},
  {"y":"scene","sc":"g_orbit","p":{"c":"flag","s":"book","t":"Départements, mètre, Marseillaise"},"k":"L'héritage","big":"Partout autour de nous","v":"Les départements, le mètre, La Marseillaise : la Révolution est encore partout autour de nous."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Liberté","Égalité","Fraternité"],"i":"flag"},"k":"À retenir","big":"Un héritage vivant","v":"À retenir : la fin des privilèges, les droits de l'homme et la République. Une devise toujours vivante."}],
 keys:["En 1789, la France est une monarchie absolue en crise, divisée en trois ordres.","Le 14 juillet 1789, la Bastille est prise ; en août, les privilèges sont abolis et les droits de l'homme proclamés.","La monarchie tombe en 1792 et Louis XVI est exécuté en 1793.","Après la Terreur, Bonaparte prend le pouvoir en 1799."],
 ex:[
  {t:"qcm",k:"dates",q:"Quelle date marque la prise de la Bastille ?",o:["14 juillet 1789","4 août 1789","21 janvier 1793"],a:0,e:"Le 14 juillet 1789."},
  {t:"qcm",k:"mecanismes",q:"Comment s'appelle l'immense majorité de la population en 1789 ?",o:["La noblesse","Le clergé","Le tiers état"],a:2,e:"Le tiers état : environ 98 % des Français."},
  {t:"vf",k:"dates",q:"La République est proclamée dès juillet 1789.",a:false,e:"Faux : en septembre 1792. En 1789, la France reste une monarchie."},
  {t:"ordre",k:"ordre",q:"Remets ces événements dans l'ordre.",items:["Prise de la Bastille","Proclamation de la République","Exécution de Louis XVI","Coup d'État de Bonaparte"],e:"1789, 1792, 1793, puis 1799."},
  {t:"paires",k:"personnages",q:"Associe chaque personnage à ce qui le caractérise.",pairs:[["Louis XVI","Roi guillotiné en 1793"],["Robespierre","Figure de la Terreur"],["Rouget de Lisle","Auteur de la Marseillaise"],["Napoléon Bonaparte","Prend le pouvoir en 1799"]],e:"Quatre figures de la période."},
  {t:"trous",k:"vocabulaire",q:"Un avantage réservé à certains, comme ne pas payer certains impôts, s'appelle un ___.",o:["privilège","salaire","décret"],a:0,e:"Les privilèges sont abolis dans la nuit du 4 août 1789."},
  {t:"qcm",k:"lieux",q:"Où le roi est-il arrêté lors de sa fuite en 1791 ?",o:["À Varennes","À Versailles","À Marseille"],a:0,e:"À Varennes, dans l'est de la France."},
  {t:"qcm",k:"mecanismes",q:"Que proclame l'article 1 de la Déclaration de 1789 ?",o:["Que les hommes naissent libres et égaux en droits","Que le roi est choisi par Dieu","Que l'impôt est supprimé"],a:0,e:"« Les hommes naissent et demeurent libres et égaux en droits. »"}
 ],
 expert:[
  {t:"qcm",k:"dates",q:"Combien de prisonniers la Bastille comptait-elle le 14 juillet 1789 ?",o:["7","700","7 000"],a:0,e:"Seulement sept : c'était surtout un symbole."},
  {t:"qcm",k:"lieux",q:"Dans quelle salle les députés prêtent-ils serment le 20 juin 1789 ?",o:["La salle du Jeu de paume","La galerie des Glaces","La salle de l'Opéra"],a:0,e:"La salle du Jeu de paume, à Versailles."},
  {t:"vf",k:"dates",q:"Le 14 juillet est la fête nationale française depuis 1790.",a:false,e:"Faux : depuis 1880. Il célèbre aussi la fête de la Fédération du 14 juillet 1790."}
 ]},

{id:"pyramides",dir:"passe",tags:["histoire","archi"],epochs:["antiquite"],full:true,
 title:"Les pyramides d'Égypte",hook:"Des tombeaux de pierre debout depuis plus de 4 500 ans.",
 read:[
  ["Des tombeaux pour l'éternité","Dans l'Égypte ancienne, le pharaon est considéré comme un roi-dieu, intermédiaire entre les hommes et les dieux. Après sa mort, il doit les rejoindre et continuer à protéger le pays. Les pyramides sont d'abord des tombeaux géants : elles abritent son corps momifié et de riches objets funéraires, pour l'accompagner dans son voyage vers l'au-delà."],
  ["La première pyramide","Vers 2650 av. J.-C., l'architecte Imhotep construit pour le pharaon Djéser une pyramide à degrés à Saqqarah : six grandes marches de pierre empilées, l'un des plus anciens grands monuments en pierre taillée. Les bâtisseurs tâtonnent ensuite : la pyramide « rhomboïdale » du pharaon Snéfrou change même d'angle à mi-hauteur ! Ils apprennent enfin à monter des faces lisses."],
  ["La Grande Pyramide","Construite vers 2560 av. J.-C. pour Khéops, le fils de Snéfrou, la Grande Pyramide de Gizeh mesurait à l'origine environ 146 mètres de haut. Elle compte environ 2,3 millions de blocs de pierre et est restée la plus haute construction humaine pendant plus de 3 800 ans. Elle a perdu son revêtement de calcaire blanc poli et ne mesure plus aujourd'hui qu'environ 139 mètres."],
  ["Le journal de Merer","En 2013, l'archéologue français Pierre Tallet découvre au bord de la mer Rouge les plus anciens papyrus écrits connus. L'un d'eux est le journal de bord d'un inspecteur nommé Merer. Il y raconte, jour après jour, comment son équipe d'une quarantaine d'hommes transporte en bateau des blocs de calcaire depuis les carrières de Toura jusqu'au chantier de la pyramide de Khéops."],
  ["Qui les a construites ?","Contrairement à une idée reçue, ce ne sont pas des esclaves, mais des milliers d'ouvriers organisés en équipes, logés et nourris près du chantier : les archéologues ont retrouvé leurs villages, leurs boulangeries et leurs tombes. On pense que les blocs étaient tirés sur des traîneaux et montés grâce à des rampes, mais les détails de la technique font encore débat."],
  ["Une Merveille déchiffrée","La Grande Pyramide est la seule des sept Merveilles du monde antique encore debout. Pendant des siècles, plus personne ne savait lire les inscriptions égyptiennes. En 1822, le Français Jean-François Champollion déchiffre enfin les hiéroglyphes grâce à la pierre de Rosette, qui porte le même texte en trois écritures. L'histoire des pharaons peut alors être lue de nouveau."]],
 know:"À l'époque de Cléopâtre, la Grande Pyramide était déjà vieille de plus de 2 500 ans. Cléopâtre a donc vécu plus près de nous dans le temps que de la construction de la pyramide !",
 words:[["Pharaon","Roi de l'Égypte ancienne, considéré comme un dieu."],["Momification","Technique pour conserver un corps après la mort."],["Hiéroglyphes","Écriture sacrée de l'Égypte ancienne, faite de signes dessinés."]],
 more:"Les trois grandes pyramides de Gizeh sont celles de Khéops, Khéphren et Mykérinos. Le Sphinx, statue géante à corps de lion et à tête humaine, se dresse près de celle de Khéphren.",
 word:{w:"monumental",nat:"adjectif",def:"Qui a des dimensions ou une importance considérables.",ex:"La Grande Pyramide est une œuvre monumentale.",syn:["colossal","grandiose","gigantesque"],q:"Avec ses 2,3 millions de blocs, la pyramide est un chantier ___.",o:["monumental","momentané","monotone"],a:0,e:"Monumental : immense. « Momentané » veut dire qui ne dure qu'un moment."},
 today:"La pyramide de verre du Louvre, inaugurée en 1989, est un clin d'œil moderne à cette forme millénaire. Et près de Gizeh, le Grand Musée égyptien expose aujourd'hui des milliers de trésors, dont ceux de Toutânkhamon.",
 tell:["Cléopâtre a vécu plus près de notre époque que de la construction de la Grande Pyramide.","Les pyramides n'ont pas été bâties par des esclaves, mais par des ouvriers organisés, logés et nourris sur place.","La Grande Pyramide est la seule des sept Merveilles du monde antique encore debout."],
 model:"Les pyramides sont des tombeaux pour les pharaons, considérés comme des rois-dieux. La Grande Pyramide de Khéops, à Gizeh, a été construite vers 2560 av. J.-C. avec environ 2,3 millions de blocs, par des milliers d'ouvriers organisés.",
 check:[["Des tombeaux pour les pharaons",["tombe","tombeau","pharaon","mort"]],["La Grande Pyramide de Khéops, à Gizeh",["khéops","kheops","gizeh","grande pyramide"]],["Des ouvriers, pas des esclaves",["ouvrier","esclave","bâtisseur","batisseur"]]],
 related:["eratosthene","revolution-francaise"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"pyramid","tags":["Égypte","Gizeh"]},"k":"Remonter le temps","big":"Les pyramides d'Égypte","v":"Il y a plus de 4 500 ans, les Égyptiens bâtissaient des tombeaux gigantesques pour leurs rois."},
  {"y":"scene","sc":"g_vs","p":{"a":["À degrés","Djéser","pyramid"],"b":["Faces lisses","Khéops","pyramid"],"mid":"→"},"k":"Une invention","big":"Des marches aux faces lisses","v":"Tout commence vers 2650 avant notre ère par une pyramide à degrés. Un siècle plus tard, les bâtisseurs maîtrisent les faces lisses."},
  {"y":"scene","sc":"g_time","p":{"items":[["−2650","Pyramide à degrés"],["−2560","Khéops"],["−30","Cléopâtre"],["1822","Champollion"]],"hl":1},"k":"Une très longue histoire","big":"Plus de 4 500 ans","v":"La Grande Pyramide a déjà plus de deux mille ans quand Cléopâtre règne. Et il faut attendre 1822 pour relire les hiéroglyphes."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"pyramid","t":"mètres de haut à l'origine"},"k":"La Grande Pyramide","big":"146 m","count":146,"suf":" m","v":"La pyramide de Khéops mesurait environ 146 mètres : la plus haute construction humaine pendant plus de 3 800 ans."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Khéops",146,"146 m"],["Statue de la Liberté",93,"93 m"],["Tour Eiffel",330,"330 m"]],"hl":0},"k":"Pour comparer","big":"Une montagne de pierre","v":"Elle dépasse largement la statue de la Liberté avec son socle. Seule la tour Eiffel, bien plus récente, la domine."},
  {"y":"scene","sc":"g_steps","p":{"items":["Carrière de Toura","Bateau sur le Nil","Port du chantier","Traîneaux et rampes"]},"k":"Le chantier","big":"Le voyage des blocs","v":"Les blocs de calcaire voyagent en bateau depuis les carrières de Toura, puis sont tirés sur des traîneaux jusqu'au chantier."},
  {"y":"scene","sc":"g_quote","p":{"t":"Navigue vers Akhet-Khoufou, chargé de pierres","who":"Journal de Merer, règne de Khéops"},"k":"Découvert en 2013","big":"Le journal de Merer","v":"En 2013, on découvre le journal de bord de Merer, un inspecteur qui transportait les pierres de la pyramide de Khéops. Le plus ancien papyrus écrit connu."},
  {"y":"scene","sc":"g_hero","p":{"i":"people","tags":["Ouvriers","Villages","Boulangeries"]},"k":"Les bâtisseurs","big":"Pas des esclaves","v":"Ce sont des milliers d'ouvriers organisés, logés et nourris sur place, qui ont bâti les pyramides."},
  {"y":"scene","sc":"g_dots","p":{"k":1,"total":7,"t":"Merveille du monde antique encore debout"},"k":"Sept Merveilles","big":"1 sur 7","v":"Des sept Merveilles du monde antique, une seule est encore debout : la Grande Pyramide de Gizeh."},
  {"y":"scene","sc":"g_hero","p":{"i":"pyramid","tags":["Champollion","1822"]},"k":"À retenir","big":"Une Merveille intacte","v":"À retenir : des tombeaux royaux, bâtis par des ouvriers organisés, et une pyramide de Khéops toujours debout après plus de 4 500 ans."}],
 keys:["Les pyramides sont des tombeaux pour les pharaons, considérés comme des rois-dieux.","La Grande Pyramide de Khéops, à Gizeh, date d'environ 2560 av. J.-C.","Elle a été bâtie par des milliers d'ouvriers organisés, pas par des esclaves.","Champollion déchiffre les hiéroglyphes en 1822 grâce à la pierre de Rosette."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"À quoi servaient d'abord les pyramides ?",o:["De tombeaux pour les pharaons","De greniers à blé","D'observatoires"],a:0,e:"Des tombeaux royaux, pour l'éternité."},
  {t:"qcm",k:"personnages",q:"Pour quel pharaon la Grande Pyramide de Gizeh a-t-elle été construite ?",o:["Toutânkhamon","Khéops","Ramsès II"],a:1,e:"Pour Khéops, vers 2560 av. J.-C."},
  {t:"vf",k:"mecanismes",q:"Les pyramides ont été construites par des esclaves.",a:false,e:"Faux : par des milliers d'ouvriers organisés, logés et nourris."},
  {t:"ordre",k:"ordre",q:"Remets ces événements dans l'ordre.",items:["Pyramide à degrés de Djéser","Grande Pyramide de Khéops","Règne de Cléopâtre","Déchiffrement des hiéroglyphes"],e:"Vers −2650, vers −2560, vers −30, puis 1822."},
  {t:"paires",k:"personnages",q:"Associe chaque personnage à son rôle.",pairs:[["Imhotep","Architecte de la première pyramide"],["Champollion","Déchiffre les hiéroglyphes"],["Khéops","Pharaon de la Grande Pyramide"],["Djéser","Pharaon de la pyramide à degrés"]],e:"Quatre noms liés aux pyramides."},
  {t:"trous",k:"vocabulaire",q:"L'écriture sacrée de l'Égypte ancienne s'appelle les ___.",o:["hiéroglyphes","runes","idéogrammes"],a:0,e:"Les hiéroglyphes, déchiffrés en 1822."},
  {t:"qcm",k:"lieux",q:"Sur quel site se trouvent les trois grandes pyramides ?",o:["Louxor","Gizeh","Alexandrie"],a:1,e:"À Gizeh, près du Caire."},
  {t:"qcm",k:"dates",q:"Quelle était la hauteur approximative de la Grande Pyramide à l'origine ?",o:["46 m","146 m","446 m"],a:1,e:"Environ 146 m."}
 ],
 expert:[
  {t:"qcm",k:"personnages",q:"Comment s'appellent les deux autres grandes pyramides de Gizeh, à côté de celle de Khéops ?",o:["Khéphren et Mykérinos","Djéser et Snéfrou","Ramsès et Séthi"],a:0,e:"Khéops, Khéphren et Mykérinos."},
  {t:"qcm",k:"mecanismes",q:"Grâce à quel objet Champollion a-t-il pu déchiffrer les hiéroglyphes ?",o:["La pierre de Rosette, gravée en trois écritures","Le masque de Toutânkhamon","Le Sphinx de Gizeh"],a:0,e:"La pierre de Rosette porte un même texte en hiéroglyphes, en démotique et en grec."},
  {t:"vf",k:"dates",q:"Cléopâtre a vécu plus près de notre époque que de la construction de la Grande Pyramide.",a:true,e:"Vrai : environ 2 500 ans la séparent de la pyramide, et environ 2 050 ans de nous."}
 ]}
);

/* Lot 4 : sommeil, biodiversité, Mars, voiture électrique */
FULL_LESSONS.push(
{id:"sommeil",dir:"present",tags:["corps","sciences"],full:true,
 title:"Le sommeil, ce grand inconnu",hook:"Ce que fait ton cerveau pendant que tu dors.",
 read:[
  ["Un tiers de notre vie","Nous passons environ un tiers de notre vie à dormir. Loin d'être une simple pause, le sommeil est une activité intense : le cerveau trie les souvenirs, le corps se répare, les hormones se règlent. Pour un adulte, on recommande en général entre 7 et 9 heures par nuit ; les adolescents ont besoin d'un peu plus. Manquer de sommeil affecte l'attention, l'humeur et la santé."],
  ["Des cycles d'environ 90 minutes","Une nuit se compose de plusieurs cycles d'environ 90 minutes, souvent 4 à 6. Chaque cycle enchaîne du sommeil léger, du sommeil profond, puis du sommeil paradoxal. En début de nuit, le sommeil profond domine ; vers le matin, ce sont les phases de sommeil paradoxal qui s'allongent. Se réveiller en fin de cycle est bien plus facile qu'en plein sommeil profond."],
  ["Le sommeil profond","Pendant le sommeil profond, l'activité du cerveau ralentit fortement. C'est un moment de récupération physique : l'hormone de croissance est libérée et les tissus se réparent. En 2013, une équipe de l'université de Rochester, aux États-Unis, a montré chez la souris que le cerveau évacue beaucoup mieux certains déchets pendant le sommeil : une sorte de grand nettoyage nocturne."],
  ["Le sommeil paradoxal","On l'appelle « paradoxal » car le cerveau y est presque aussi actif qu'éveillé, alors que les muscles sont paralysés. C'est le moment des rêves les plus vivants. Ce nom lui a été donné en 1959 par le chercheur lyonnais Michel Jouvet. Ce sommeil aide notamment à fixer les apprentissages et à réguler les émotions : bien dormir après avoir appris, c'est mieux retenir."],
  ["L'horloge interne","Notre corps suit un rythme d'environ 24 heures, réglé surtout par la lumière : c'est le rythme circadien. Le soir, l'obscurité déclenche la sécrétion de mélatonine, l'hormone qui prépare au sommeil ; la lumière vive des écrans peut la retarder. En 2017, le prix Nobel de médecine a récompensé trois chercheurs américains, Jeffrey Hall, Michael Rosbash et Michael Young, pour avoir découvert les gènes de cette horloge."],
  ["Hors du temps","En 1962, le spéléologue français Michel Siffre passe deux mois seul au fond d'un gouffre des Alpes, sans montre ni lumière du jour. À sa sortie, il croit être le 20 août : on est le 14 septembre ! Son corps avait gardé un rythme proche de 24 heures, mais il avait perdu la notion du temps. Ses expériences ont fait avancer la chronobiologie, l'étude des rythmes du vivant."]],
 know:"En 1964, le lycéen américain Randy Gardner est resté éveillé 11 jours d'affilée pour une expérience scientifique. Depuis, le Guinness des records refuse d'homologuer ce type de tentative, jugée trop dangereuse.",
 words:[["Cycle du sommeil","Enchaînement d'environ 90 minutes de sommeil léger, profond et paradoxal."],["Mélatonine","Hormone sécrétée dans l'obscurité, qui prépare au sommeil."],["Rythme circadien","Horloge interne d'environ 24 heures."]],
 more:"Certaines personnes sont naturellement « du matin », d'autres « du soir » : c'est ce qu'on appelle le chronotype. À l'adolescence, l'horloge interne se décale souvent vers le soir, ce qui explique en partie pourquoi les ados ont du mal à se lever tôt.",
 word:{w:"réparateur",nat:"adjectif",def:"Qui répare, qui redonne des forces.",ex:"Une nuit de sommeil réparateur aide à mieux apprendre.",syn:["revigorant","reconstituant","régénérant"],q:"Après une bonne nuit, on parle d'un sommeil ___.",o:["réparateur","répétitif","rapporteur"],a:0,e:"Réparateur : qui redonne des forces."},
 today:"Si tu te réveilles groggy, c'est peut-être que ton réveil a sonné en plein sommeil profond. Viser une heure de coucher régulière et réduire les écrans juste avant de dormir sont deux conseils simples souvent donnés par les spécialistes.",
 tell:["On appelle le sommeil des rêves « paradoxal » car le cerveau y est presque aussi actif qu'éveillé, alors que les muscles sont paralysés.","Une nuit est faite de plusieurs cycles d'environ 90 minutes.","En 1964, un lycéen américain est resté éveillé 11 jours de suite, et ce type de record n'est plus homologué car jugé dangereux."],
 model:"Le sommeil est une activité intense : le cerveau trie les souvenirs et le corps se répare. Une nuit compte plusieurs cycles d'environ 90 minutes, avec du sommeil léger, profond et paradoxal. L'horloge interne est réglée par la lumière, grâce à la mélatonine.",
 check:[["Un moment actif de récupération",["répar","repar","récup","recup","souvenir","mémoire","memoire"]],["Des cycles d'environ 90 minutes",["cycle","90"]],["La lumière et la mélatonine",["lumière","lumiere","mélatonine","melatonine","horloge","écran","ecran"]]],
 related:["vieillissement","biodiversite"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"sleep","tags":["Un tiers de notre vie"]},"k":"Comprendre aujourd'hui","big":"Le sommeil","v":"Nous passons un tiers de notre vie à dormir. Mais que fait le cerveau pendant ce temps ?"},
  {"y":"scene","sc":"g_gauge","p":{"v":0.33,"l":"Éveil","r":"Sommeil"},"k":"Une part énorme","big":"1/3 de la vie","v":"Environ un tiers de notre vie passe dans le sommeil. Loin d'être du temps perdu, c'est un travail intense pour le corps et le cerveau."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Léger","Profond","Paradoxal"],"i":"sleep"},"k":"Un cycle","big":"≈ 90 minutes","v":"Chaque cycle d'environ quatre-vingt-dix minutes enchaîne sommeil léger, sommeil profond, puis sommeil paradoxal."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Cycle 1",90,"90 min"],["Cycle 2",90,"90 min"],["Cycle 3",90,"90 min"],["Cycle 4",90,"90 min"],["Cycle 5",90,"90 min"]],"hl":4},"k":"Une nuit","big":"4 à 6 cycles","v":"Une nuit compte en général quatre à six cycles. Le sommeil profond domine au début, le sommeil paradoxal vers le matin."},
  {"y":"scene","sc":"g_hero","p":{"i":"battery","tags":["Récupération","Nettoyage"]},"k":"Le sommeil profond","big":"Le corps se répare","v":"En sommeil profond, le corps récupère et le cerveau évacue mieux certains déchets accumulés pendant la journée."},
  {"y":"scene","sc":"g_hero","p":{"i":"brain","tags":["Rêves","Mémoire","Émotions"]},"k":"Le sommeil paradoxal","big":"Le cerveau rêve","v":"En sommeil paradoxal, le cerveau est très actif et les muscles paralysés : c'est le temps des rêves, et de la mémoire."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"moon","t":"seul sous terre, sans montre"},"k":"1962","big":"2 mois","count":2,"suf":" mois","v":"En 1962, Michel Siffre passe deux mois seul dans un gouffre, sans montre. À sa sortie, il pense avoir perdu près d'un mois !"},
  {"y":"scene","sc":"g_time","p":{"items":[["1959","Sommeil paradoxal"],["1962","Michel Siffre"],["2013","Nettoyage du cerveau"],["2017","Nobel de l'horloge"]],"hl":3},"k":"Une science récente","big":"Percer le mystère","v":"Du sommeil paradoxal nommé en 1959 au prix Nobel de 2017 pour les gènes de l'horloge interne, la science du sommeil est très récente."},
  {"y":"scene","sc":"g_vs","p":{"a":["Obscurité","Mélatonine ↑","moon"],"b":["Écrans","Mélatonine ↓","bulb"],"mid":"≠"},"k":"L'horloge interne","big":"La lumière décide","v":"L'obscurité déclenche la mélatonine, l'hormone du sommeil. La lumière vive des écrans peut la retarder."},
  {"y":"scene","sc":"g_steps","p":{"items":["Des horaires réguliers","Moins d'écrans le soir","De la lumière le matin"]},"k":"À retenir","big":"Un sommeil réparateur","v":"À retenir : des horaires réguliers, moins d'écrans le soir et de la lumière le matin aident à mieux dormir."}],
 keys:["Le sommeil est une activité intense de récupération et de tri des souvenirs.","Une nuit compte plusieurs cycles d'environ 90 minutes.","Le sommeil paradoxal est le temps des rêves vifs ; le cerveau y est très actif.","La lumière règle l'horloge interne ; les écrans peuvent retarder la mélatonine."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"Combien de temps dure environ un cycle de sommeil ?",o:["20 minutes","90 minutes","4 heures"],a:1,e:"Environ 90 minutes."},
  {t:"qcm",k:"vocabulaire",q:"Quelle hormone prépare au sommeil quand il fait sombre ?",o:["L'adrénaline","La mélatonine","L'insuline"],a:1,e:"La mélatonine."},
  {t:"vf",k:"mecanismes",q:"Pendant le sommeil paradoxal, le cerveau est presque au repos complet.",a:false,e:"Faux : il est presque aussi actif qu'éveillé. D'où le mot « paradoxal »."},
  {t:"ordre",k:"ordre",q:"Remets les phases d'un cycle dans l'ordre.",items:["Endormissement et sommeil léger","Sommeil profond","Sommeil paradoxal"],e:"Léger, profond, puis paradoxal."},
  {t:"paires",k:"vocabulaire",q:"Associe chaque mot à sa définition.",pairs:[["Mélatonine","Hormone du sommeil"],["Rythme circadien","Horloge d'environ 24 h"],["Sommeil paradoxal","Phase des rêves vifs"],["Chronotype","Être du matin ou du soir"]],e:"Le vocabulaire du sommeil."},
  {t:"trous",k:"vocabulaire",q:"Notre horloge interne d'environ 24 heures s'appelle le rythme ___.",o:["circadien","cardiaque","lunaire"],a:0,e:"Circadien, du latin « circa diem » : environ un jour."},
  {t:"qcm",k:"mecanismes",q:"Combien d'heures de sommeil recommande-t-on en général à un adulte ?",o:["4 à 5 heures","7 à 9 heures","11 à 12 heures"],a:1,e:"Entre 7 et 9 heures."},
  {t:"qcm",k:"personnages",q:"Qui a donné son nom au « sommeil paradoxal » ?",o:["Louis Pasteur","Michel Jouvet","Marie Curie"],a:1,e:"Le chercheur lyonnais Michel Jouvet, en 1959."}
 ],
 expert:[
  {t:"qcm",k:"vocabulaire",q:"D'où vient le mot « circadien » ?",o:["Du latin « circa diem », environ un jour","Du grec « kirkos », le cercle des planètes","Du nom d'un médecin, Circadès"],a:0,e:"« Circa diem » : environ un jour."},
  {t:"vf",k:"mecanismes",q:"À l'adolescence, l'horloge interne a tendance à se décaler vers le soir.",a:true,e:"Vrai : c'est en partie pourquoi les ados s'endorment plus tard."},
  {t:"qcm",k:"dates",q:"Combien de jours Randy Gardner est-il resté éveillé en 1964 ?",o:["3 jours","11 jours","30 jours"],a:1,e:"11 jours. Ce type de record n'est plus homologué."}
 ]},

{id:"biodiversite",dir:"present",tags:["nature","sciences"],full:true,
 title:"La biodiversité en danger",hook:"Pourquoi la disparition des espèces nous concerne tous.",
 read:[
  ["La diversité du vivant","La biodiversité désigne toute la diversité du vivant : les espèces, mais aussi les gènes au sein d'une espèce et les écosystèmes, comme une forêt, un récif ou une prairie. Les scientifiques ont décrit un peu plus de 2 millions d'espèces, mais il en existerait bien davantage, peut-être près de 9 millions, surtout des insectes et des micro-organismes."],
  ["Un déclin massif","En 2019, la plateforme scientifique internationale de l'ONU sur la biodiversité, l'IPBES, a estimé qu'environ un million d'espèces animales et végétales étaient menacées d'extinction. Le rythme actuel des disparitions est bien plus rapide que la moyenne des derniers millions d'années. Les extinctions passées avaient des causes naturelles ; celle-ci est surtout liée aux activités humaines."],
  ["Cinq grandes causes","L'IPBES identifie cinq causes principales : la transformation des terres et des mers (déforestation, bétonisation, agriculture intensive), la première sur terre ; l'exploitation directe (pêche, chasse) ; le changement climatique ; les pollutions ; et les espèces exotiques envahissantes, comme le frelon asiatique arrivé en France vers 2004."],
  ["Ce que la nature nous rend","La biodiversité nous rend d'immenses services : elle produit notre nourriture, purifie l'eau, stocke du carbone, protège les sols et fournit de nombreux médicaments. Environ trois quarts des principales cultures alimentaires dépendent au moins en partie des animaux pollinisateurs, comme les abeilles, les bourdons ou certains papillons."],
  ["Le retour du loup","Une espèce peut revenir quand on la laisse en paix. Exterminé en France dans les années 1930, le loup est revenu naturellement depuis l'Italie : il est réapparu en 1992 dans le parc du Mercantour, dans les Alpes. Protégé, il s'est depuis étendu à une grande partie du pays, ce qui suscite aussi des tensions avec les éleveurs."],
  ["Des solutions existent","En 2022, lors de la COP15 de Montréal, près de 200 pays se sont engagés à protéger au moins 30 % des terres et des mers d'ici 2030 : c'est l'objectif « 30x30 ». Restaurer des milieux, réduire les pesticides, lutter contre la surpêche, laisser des haies et des zones sauvages : quand on agit, certaines espèces reviennent."]],
 know:"Le loup, disparu de France dans les années 1930, est revenu de lui-même depuis l'Italie au début des années 1990, à travers les Alpes. On en compte aujourd'hui plus d'un millier dans le pays.",
 words:[["Écosystème","Ensemble formé par des êtres vivants et leur milieu, en interaction."],["Espèce invasive","Espèce introduite qui prolifère et menace les espèces locales."],["Pollinisateur","Animal qui transporte le pollen d'une fleur à l'autre, comme l'abeille."]],
 more:"Les scientifiques parlent d'une possible « sixième extinction de masse ». Les cinq précédentes ont eu des causes naturelles ; la plus célèbre, il y a 66 millions d'années, a vu disparaître les dinosaures non aviens. Celle-ci serait la première causée par une espèce : la nôtre.",
 word:{w:"irréversible",nat:"adjectif",def:"Sur quoi on ne peut pas revenir ; qui ne peut pas être annulé.",ex:"L'extinction d'une espèce est irréversible.",syn:["définitif","irrémédiable","sans retour"],q:"Une espèce disparue ne revient pas : son extinction est ___.",o:["irréversible","irrésistible","irrégulière"],a:0,e:"Irréversible : définitif."},
 today:"Le frelon asiatique, les haies arrachées, l'hirondelle qu'on voit moins, les abeilles menacées : la biodiversité, c'est aussi ce qui se passe près de chez toi. Les jardins, balcons fleuris et parcs urbains peuvent servir de refuges.",
 tell:["Environ trois quarts des principales cultures alimentaires dépendent au moins en partie des pollinisateurs, comme les abeilles.","Le loup, disparu de France dans les années 1930, est revenu tout seul depuis l'Italie au début des années 1990.","On connaît un peu plus de 2 millions d'espèces, mais il en existerait peut-être près de 9 millions."],
 model:"La biodiversité, c'est toute la diversité du vivant. Selon l'IPBES, environ un million d'espèces sont menacées, à cause de la destruction des milieux, de la surexploitation, du climat, des pollutions et des espèces invasives. Or la nature nous nourrit et nous protège.",
 check:[["La diversité du vivant",["diversit","vivant","espèce","espece"]],["Un million d'espèces menacées",["million","menac","extinction","disparai","disparaî"]],["Les causes ou les services rendus",["déforest","deforest","pollu","climat","abeille","pollinis","nourri"]]],
 related:["effet-serre","sommeil"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"leaf","tags":["Espèces","Gènes","Écosystèmes"]},"k":"Comprendre aujourd'hui","big":"La biodiversité","v":"Des abeilles aux forêts, des récifs aux micro-organismes : c'est toute la diversité du vivant. Et elle recule."},
  {"y":"scene","sc":"g_vs","p":{"a":["Espèces décrites","≈ 2 millions","eye"],"b":["Espèces estimées","≈ 9 millions","tree"],"mid":"≪"},"k":"Un monde à découvrir","big":"Des millions d'inconnues","v":"Nous connaissons environ deux millions d'espèces. Il en existerait peut-être neuf millions."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"tree","t":"d'espèces menacées d'extinction (IPBES, 2019)"},"k":"L'alerte","big":"1 million","v":"En 2019, les scientifiques de l'ONU estiment qu'environ un million d'espèces sont menacées d'extinction.","count":1,"suf":" million"},
  {"y":"scene","sc":"g_steps","p":{"items":["Destruction des milieux","Surexploitation","Changement climatique","Pollutions","Espèces invasives"]},"k":"Les causes","big":"Cinq grandes menaces","v":"Cinq causes principales : milieux détruits, surexploitation, climat, pollutions et espèces invasives."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Usage des terres",5,"1re cause"],["Surexploitation",4,"2e"],["Climat",3,"3e"]],"hl":0},"k":"Sur terre","big":"La première cause","v":"Sur les continents, la première cause est la transformation des terres : forêts rasées, sols bétonnés, cultures intensives."},
  {"y":"scene","sc":"g_dots","p":{"k":75,"total":100,"t":"des grandes cultures dépendent des pollinisateurs"},"k":"Les pollinisateurs","big":"3 cultures sur 4","v":"Environ trois quarts des grandes cultures alimentaires dépendent en partie des pollinisateurs, comme les abeilles."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Nourriture","Eau pure","Carbone stocké","Médicaments"],"i":"bee"},"k":"Ce qu'elle nous rend","big":"Des services vitaux","v":"Nourriture, eau pure, carbone stocké, médicaments : la biodiversité nous rend des services vitaux."},
  {"y":"scene","sc":"g_time","p":{"items":[["1930","Loup disparu"],["1992","Retour"],["2022","COP15"],["2030","Objectif 30 %"]],"hl":1},"k":"Le retour du loup","big":"Quand on laisse faire","v":"Disparu de France dans les années 1930, le loup est revenu d'Italie en 1992. Protégé, il s'est étendu."},
  {"y":"scene","sc":"g_gauge","p":{"v":0.3,"l":"0 %","r":"100 %"},"k":"COP15, Montréal 2022","big":"30 % protégés d'ici 2030","v":"En 2022, près de deux cents pays s'engagent à protéger trente pour cent des terres et des mers d'ici 2030."},
  {"y":"scene","sc":"g_hero","p":{"i":"tree","tags":["Restaurer","Protéger"]},"k":"À retenir","big":"Quand on agit, ça marche","v":"À retenir : le vivant recule surtout à cause de nos activités. Mais quand on protège et qu'on restaure, des espèces reviennent."}],
 keys:["La biodiversité, c'est la diversité des espèces, des gènes et des écosystèmes.","Selon l'IPBES (2019), environ un million d'espèces sont menacées d'extinction.","Cinq causes : milieux détruits, surexploitation, climat, pollutions, espèces invasives.","En 2022, près de 200 pays ont visé 30 % de terres et de mers protégées d'ici 2030."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"Combien d'espèces sont menacées d'extinction selon l'IPBES (2019) ?",o:["Environ 1 000","Environ 1 million","Environ 1 milliard"],a:1,e:"Environ un million."},
  {t:"qcm",k:"mecanismes",q:"Laquelle de ces causes fait partie des cinq grandes menaces ?",o:["Les espèces exotiques envahissantes","Les éclipses solaires","Les marées"],a:0,e:"Les espèces invasives, avec les milieux détruits, la surexploitation, le climat et les pollutions."},
  {t:"vf",k:"mecanismes",q:"La biodiversité ne concerne que les espèces sauvages exotiques.",a:false,e:"Faux : elle inclut les gènes, les écosystèmes et les espèces de chez nous."},
  {t:"paires",k:"vocabulaire",q:"Associe chaque mot à sa définition.",pairs:[["Écosystème","Êtres vivants et leur milieu"],["Pollinisateur","Transporte le pollen"],["Espèce invasive","Prolifère hors de chez elle"],["Extinction","Disparition définitive"]],e:"Le vocabulaire de la biodiversité."},
  {t:"ordre",k:"ordre",q:"Remets ces événements dans l'ordre.",items:["Disparition des dinosaures non aviens","Disparition du loup en France","Retour du loup depuis l'Italie","Accord de la COP15 à Montréal"],e:"Il y a 66 millions d'années, années 1930, années 1990, puis 2022."},
  {t:"trous",k:"vocabulaire",q:"Ce qui ne peut pas être annulé est ___.",o:["irréversible","invisible","imprévisible"],a:0,e:"Irréversible."},
  {t:"qcm",k:"lieux",q:"Dans quelle ville s'est conclu l'accord de la COP15 sur la biodiversité en 2022 ?",o:["Paris","Montréal","Tokyo"],a:1,e:"À Montréal, sous présidence chinoise."},
  {t:"qcm",k:"mecanismes",q:"Quelle part des principales cultures dépend en partie des pollinisateurs ?",o:["Environ 1 sur 10","Environ 3 sur 4","Toutes"],a:1,e:"Environ trois quarts."}
 ],
 expert:[
  {t:"qcm",k:"mecanismes",q:"Quelle est, selon l'IPBES, la première cause de perte de biodiversité sur terre ?",o:["Le changement d'usage des terres (déforestation, agriculture, urbanisation)","Les volcans","La chasse sportive"],a:0,e:"La transformation des milieux arrive en tête."},
  {t:"vf",k:"dates",q:"Les cinq extinctions de masse passées ont toutes été causées par une espèce vivante.",a:false,e:"Faux : elles avaient des causes naturelles (volcanisme, astéroïde, climat). La sixième serait la première causée par une espèce."},
  {t:"qcm",k:"vocabulaire",q:"Que signifie l'objectif « 30x30 » ?",o:["Protéger 30 % des terres et des mers d'ici 2030","Planter 30 milliards d'arbres en 30 ans","Réduire de 30 % les pesticides en 30 mois"],a:0,e:"30 % de zones protégées d'ici 2030."}
 ]},

{id:"mars",dir:"futur",tags:["espace","sciences"],full:true,
 title:"Objectif Mars",hook:"Pourquoi la planète rouge fascine autant.",
 read:[
  ["La planète rouge","Mars est la quatrième planète à partir du Soleil. Sa couleur rouge vient de l'oxyde de fer, une sorte de rouille, qui couvre son sol et sa poussière. Une journée martienne, appelée « sol », dure environ 24 h 37 : presque comme chez nous. Elle a deux petites lunes, Phobos et Déimos, et une année y dure près de deux années terrestres."],
  ["Un monde hostile","Son atmosphère, très fine, est composée à environ 95 % de dioxyde de carbone. La température moyenne avoisine −60 °C, la gravité n'atteint que 38 % de celle de la Terre, et le sol reçoit beaucoup de radiations. Mars abrite aussi le plus haut volcan connu du système solaire, Olympus Mons, haut d'environ 22 km, plus de deux fois l'Everest."],
  ["Des traces d'eau","Des lits de rivières asséchés, des deltas et des minéraux formés dans l'eau montrent que Mars a eu de l'eau liquide il y a plus de 3 milliards d'années. Il reste aujourd'hui de la glace d'eau, notamment aux pôles et sous la surface. D'où la grande question : la vie y est-elle apparue quand la planète était plus chaude et humide ?"],
  ["Les robots en éclaireurs","En 1976, les sondes américaines Viking sont les premières à fonctionner durablement à la surface. Suivent des rovers : Curiosity depuis 2012, puis Perseverance depuis 2021, qui cherche des traces de vie passée dans un ancien lac et met de côté des échantillons de roches. La Chine y a aussi posé son rover, Zhurong, en 2021."],
  ["Voler sur Mars","En avril 2021, le petit hélicoptère Ingenuity, arrivé avec Perseverance, réalise le premier vol motorisé sur une autre planète. Prévu pour cinq vols d'essai, il en effectue finalement 72 jusqu'en janvier 2024. Pour décoller dans un air cent fois moins dense que sur Terre, ses pales tournent à environ 2 400 tours par minute."],
  ["Et les humains ?","Le voyage dure environ 7 mois, et les fenêtres de lancement favorables ne reviennent que tous les 26 mois environ. Un message radio met de 3 à 22 minutes pour arriver : impossible de piloter en direct. Radiations, approvisionnement, retour : les défis sont immenses, et aucune mission habitée n'est réalistement attendue avant les années 2030, au plus tôt."]],
 know:"Les noms des lunes de Mars, Phobos et Déimos, signifient « la peur » et « la terreur » en grec : ce sont les fils d'Arès, le dieu de la guerre, que les Romains appelaient Mars.",
 words:[["Rover","Robot à roues qui explore la surface d'une planète."],["Sol","Nom d'une journée martienne : environ 24 h 37."],["Fenêtre de lancement","Période où la position des planètes rend le voyage le plus court."]],
 more:"Pour éviter d'emporter des microbes terrestres sur Mars et de fausser la recherche de vie, les engins envoyés là-bas sont nettoyés et stérilisés dans des salles ultra-propres : on parle de « protection planétaire ».",
 word:{w:"inhospitalier",nat:"adjectif",def:"Où il est difficile, voire impossible, de vivre ou de séjourner.",ex:"Avec son froid et ses radiations, Mars est un monde inhospitalier.",syn:["hostile","invivable","rude"],q:"Sans air respirable et à −60 °C, Mars est un monde ___.",o:["inhospitalier","inhabituel","inoffensif"],a:0,e:"Inhospitalier : où l'on ne peut pas vivre facilement."},
 today:"Les images envoyées par Perseverance sont publiques et visibles en ligne, presque en direct. Et beaucoup de technologies pensées pour Mars, comme le recyclage de l'eau ou la production d'oxygène, servent aussi sur Terre.",
 tell:["Une journée sur Mars dure 24 h 37 : presque la même que sur Terre.","Le premier vol motorisé sur une autre planète a été réalisé sur Mars en 2021, par un petit hélicoptère nommé Ingenuity.","Les lunes de Mars s'appellent Phobos et Déimos, « la peur » et « la terreur » en grec."],
 model:"Mars est une planète froide et hostile, avec une atmosphère très fine de CO₂. Elle a eu de l'eau liquide autrefois, d'où la question d'une vie passée. Des rovers comme Perseverance l'explorent, mais une mission humaine reste un défi immense, pas avant les années 2030.",
 check:[["Une planète froide et hostile",["froid","hostile","co2","co₂","atmosph","radiation"]],["De l'eau dans le passé",["eau","glace","rivière","riviere","vie"]],["Les rovers, avant les humains",["rover","robot","perseverance","curiosity","humain"]]],
 related:["artemis","eratosthene"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"mars","tags":["4e planète","Planète rouge"]},"k":"Explorer demain","big":"Objectif Mars","v":"Une planète rouge, glacée, à des millions de kilomètres. Et pourtant, on rêve d'y aller."},
  {"y":"scene","sc":"g_vs","p":{"a":["Terre","Jour : 24 h","earth"],"b":["Mars","Sol : 24 h 37","mars"],"mid":"≈"},"k":"Presque comme chez nous","big":"Un jour de 24 h 37","v":"Une journée sur Mars dure presque comme chez nous : vingt-quatre heures et trente-sept minutes."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Gravité",38,"38 %"],["Air de CO₂",95,"95 %"]],"hl":0},"k":"Un monde hostile","big":"−60 °C","v":"Mais l'air y est presque tout en CO₂, il fait moins soixante degrés en moyenne, et la gravité n'est que de trente-huit pour cent."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"mars","t":"km de haut : Olympus Mons"},"k":"Un géant","big":"22 km","v":"Mars abrite Olympus Mons, le plus haut volcan connu du système solaire : environ vingt-deux kilomètres.","count":22,"suf":" km"},
  {"y":"scene","sc":"g_hero","p":{"i":"thermo","tags":["Rivières anciennes","Glace aux pôles"]},"k":"Le passé de Mars","big":"De l'eau autrefois","v":"Des rivières asséchées prouvent qu'il y a eu de l'eau liquide il y a plus de trois milliards d'années. La vie y est-elle apparue ?"},
  {"y":"scene","sc":"g_time","p":{"items":[["1976","Viking"],["2012","Curiosity"],["2021","Perseverance"],["2030+","Humains ?"]],"hl":2},"k":"Les éclaireurs","big":"Des robots d'abord","v":"Avant les humains, des robots : les sondes Viking en 1976, puis les rovers Curiosity et Perseverance."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"rocket","t":"vols d'Ingenuity au lieu de 5 prévus"},"k":"Avril 2021","big":"Voler sur Mars","v":"En 2021, l'hélicoptère Ingenuity réalise le premier vol motorisé sur une autre planète. Prévu pour cinq vols, il en fera soixante-douze.","count":72},
  {"y":"scene","sc":"g_orbit","p":{"c":"earth","s":"mars","t":"≈ 7 mois de voyage"},"k":"Le voyage","big":"7 mois aller","v":"Il faut environ sept mois pour rejoindre Mars, et les bonnes fenêtres de lancement ne reviennent que tous les vingt-six mois."},
  {"y":"scene","sc":"g_ripple","p":{"label":"3 à 22 min de délai radio","seed":6},"k":"Loin, très loin","big":"Pas de direct","v":"Un message radio met de trois à vingt-deux minutes pour arriver : impossible de piloter en direct."},
  {"y":"scene","sc":"g_steps","p":{"items":["Radiations","Vivres et oxygène","Revenir sur Terre"]},"k":"À retenir","big":"Un défi immense","v":"À retenir : radiations, vivres, retour… Envoyer des humains sur Mars reste un défi immense, pas avant les années 2030."}],
 keys:["Mars est froide, avec une atmosphère très fine composée surtout de CO₂.","Elle a eu de l'eau liquide il y a plus de 3 milliards d'années.","Des rovers l'explorent : Curiosity (2012), Perseverance (2021).","Une mission humaine n'est pas attendue avant les années 2030."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"D'où vient la couleur rouge de Mars ?",o:["De la lave","De l'oxyde de fer, une sorte de rouille","Du reflet du Soleil"],a:1,e:"De l'oxyde de fer qui couvre son sol."},
  {t:"qcm",k:"mecanismes",q:"Combien de temps dure une journée sur Mars ?",o:["Environ 10 heures","Environ 24 h 37","Environ 3 jours terrestres"],a:1,e:"Environ 24 h 37 : un « sol »."},
  {t:"vf",k:"mecanismes",q:"Mars a eu de l'eau liquide à sa surface dans le passé.",a:true,e:"Vrai : des lits de rivières et des deltas en témoignent."},
  {t:"ordre",k:"ordre",q:"Remets ces missions dans l'ordre.",items:["Atterrissage des sondes Viking","Arrivée du rover Curiosity","Arrivée de Perseverance et d'Ingenuity"],e:"1976, 2012, puis 2021."},
  {t:"paires",k:"vocabulaire",q:"Associe chaque nom à ce qu'il désigne.",pairs:[["Olympus Mons","Plus haut volcan connu"],["Ingenuity","Hélicoptère martien"],["Phobos","Une lune de Mars"],["Sol","Une journée martienne"]],e:"Les noms clés de Mars."},
  {t:"trous",k:"vocabulaire",q:"Un robot à roues qui explore une planète s'appelle un ___.",o:["rover","drone","satellite"],a:0,e:"Un rover."},
  {t:"qcm",k:"mecanismes",q:"Combien de temps dure environ le voyage vers Mars ?",o:["3 jours","7 mois","5 ans"],a:1,e:"Environ sept mois."},
  {t:"qcm",k:"mecanismes",q:"Quelle est la gravité sur Mars par rapport à la Terre ?",o:["Environ 38 %","Environ le double","Exactement la même"],a:0,e:"Environ 38 % : tu y pèserais beaucoup moins lourd."}
 ],
 expert:[
  {t:"qcm",k:"mecanismes",q:"Pourquoi les fenêtres de lancement vers Mars ne reviennent-elles qu'environ tous les 26 mois ?",o:["C'est le temps pour que la Terre et Mars retrouvent une position favorable l'une par rapport à l'autre","C'est la durée d'une saison martienne","C'est le temps pour construire une fusée"],a:0,e:"Il faut attendre le bon alignement des deux planètes autour du Soleil."},
  {t:"qcm",k:"mecanismes",q:"Combien de temps met un signal radio pour aller de la Terre à Mars ?",o:["Moins d'une seconde","De 3 à 22 minutes, selon la distance","Plusieurs jours"],a:1,e:"Impossible donc de piloter un rover en direct."},
  {t:"vf",k:"mecanismes",q:"Les engins envoyés sur Mars sont stérilisés pour ne pas y apporter de microbes terrestres.",a:true,e:"Vrai : c'est la « protection planétaire »."}
 ]},

{id:"voiture-electrique",dir:"futur",tags:["tech","nature"],full:true,
 title:"La voiture électrique",hook:"Comment elle roule, et ce qu'elle change vraiment.",
 read:[
  ["Une vieille idée","La voiture électrique n'est pas nouvelle : à la fin du XIXe siècle, elle concurrençait l'essence. En 1899, une voiture électrique en forme d'obus, « La Jamais Contente », pilotée par le Belge Camille Jenatzy, a même été la première à dépasser les 100 km/h. Mais l'essence, moins chère et plus autonome, l'a emporté au XXe siècle."],
  ["Comment elle marche","Une voiture électrique n'a pas de moteur à explosion : une batterie, en général au lithium-ion, alimente un ou plusieurs moteurs électriques. Elle n'a quasiment pas de boîte de vitesses, démarre fort et en silence, et au freinage, le moteur peut récupérer de l'énergie pour recharger un peu la batterie : c'est le freinage régénératif."],
  ["Plus propre, vraiment ?","Elle n'émet pas de gaz d'échappement en roulant, ce qui améliore l'air des villes. Sa fabrication, surtout celle de la batterie, émet en revanche plus de CO₂ que celle d'une voiture thermique. Sur toute sa durée de vie, de l'usine au recyclage, elle émet tout de même nettement moins, surtout là où l'électricité est peu carbonée, comme en France."],
  ["Les défis","Le prix d'achat reste souvent plus élevé, l'autonomie et le temps de recharge inquiètent encore, et il faut des bornes partout. L'extraction des métaux des batteries, comme le lithium, le cobalt ou le nickel, pose aussi des problèmes environnementaux et sociaux. La Chine domine largement la production mondiale de batteries, et le recyclage se développe."],
  ["Une transition rapide","En France, environ une voiture neuve sur cinq vendue en 2025 était électrique, et en novembre 2026, pour la première fois, les électriques sont devenues la motorisation la plus vendue, avec près de la moitié des immatriculations. En Norvège, pionnière, plus de 95 % des voitures neuves vendues en 2025 étaient déjà électriques."],
  ["L'Europe et 2035","L'Union européenne avait prévu d'interdire la vente de voitures neuves thermiques en 2035. Fin 2025, elle est revenue sur cette interdiction totale : une part limitée de voitures thermiques ou hybrides pourra encore être vendue après 2035, sous conditions. La direction reste la même : des voitures neuves de moins en moins émettrices."]],
 know:"« La Jamais Contente », la première voiture à dépasser les 100 km/h en 1899, était électrique et avait la forme d'un obus. Elle est aujourd'hui exposée au musée de la Voiture et du Tourisme de Compiègne.",
 words:[["Autonomie","Distance qu'un véhicule peut parcourir avec une charge ou un plein."],["Freinage régénératif","Récupération d'énergie au freinage pour recharger la batterie."],["Cycle de vie","Toutes les étapes d'un produit, de sa fabrication à son recyclage."]],
 more:"La Chine domine largement le marché mondial des batteries et des voitures électriques. Pour l'Europe, c'est un enjeu industriel majeur : plusieurs « gigafactories », de grandes usines de batteries, ont ouvert, notamment dans le nord de la France.",
 word:{w:"transition",nat:"nom féminin",def:"Passage progressif d'un état à un autre.",ex:"La transition vers les véhicules électriques prendra encore des années.",syn:["passage","évolution","mutation"],q:"Passer peu à peu de l'essence à l'électrique, c'est une ___.",o:["transition","tradition","transaction"],a:0,e:"Une transition : un passage progressif."},
 today:"Bornes sur les parkings de supermarché, aides à l'achat, zones à faibles émissions dans les grandes villes : la voiture électrique fait déjà partie du quotidien, et le débat sur son prix et son bilan écologique revient souvent dans l'actualité.",
 tell:["La première voiture à dépasser les 100 km/h, en 1899, était électrique et s'appelait « La Jamais Contente ».","En France, environ une voiture neuve sur cinq vendue en 2025 était électrique.","Fin 2025, l'Union européenne est revenue sur l'interdiction totale des voitures thermiques neuves prévue en 2035."],
 model:"Une voiture électrique roule grâce à une batterie qui alimente un moteur électrique. Elle n'émet rien en roulant et, sur toute sa vie, elle émet moins de CO₂ qu'une thermique, surtout en France. Prix, recharge et métaux des batteries restent des défis.",
 check:[["Une batterie et un moteur électrique",["batterie","moteur","lithium"]],["Moins de CO₂ sur toute sa vie",["co2","co₂","émet","emet","pollu","vie"]],["Les défis",["prix","recharge","autonomie","métaux","metaux","borne"]]],
 related:["fusion","effet-serre"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"car","tags":["Batterie","Moteur électrique"]},"k":"Explorer demain","big":"La voiture électrique","v":"Silencieuse, sans pot d'échappement : la voiture électrique change la route. Mais elle n'est pas si nouvelle."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"car","t":"km/h, franchis en 1899 par une électrique"},"k":"Une vieille idée","big":"100 km/h","v":"En 1899, une voiture électrique en forme d'obus, la Jamais Contente, est la première à dépasser cent kilomètres-heure.","count":100,"suf":" km/h"},
  {"y":"scene","sc":"g_steps","p":{"items":["La batterie stocke","Le moteur fait tourner","Au freinage, on recharge"]},"k":"Le fonctionnement","big":"Batterie + moteur","v":"Une batterie alimente un moteur électrique, et au freinage, le moteur récupère de l'énergie pour recharger un peu la batterie."},
  {"y":"scene","sc":"g_vs","p":{"a":["Fabrication","Plus de CO₂","battery"],"b":["Usage","Pas d'échappement","bolt"],"mid":"+"},"k":"Le bilan","big":"Toute la vie compte","v":"Sa fabrication émet plus de CO₂, mais elle n'émet rien en roulant. Il faut regarder toute sa vie."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Thermique",100,"100"],["Électrique",35,"bien moins"]],"hl":1},"k":"Sur toute sa vie, en France","big":"Nettement moins de CO₂","v":"Sur toute sa durée de vie, elle émet nettement moins, surtout en France où l'électricité est peu carbonée."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Prix","Recharge","Métaux","Recyclage"],"i":"battery"},"k":"Les défis","big":"Encore du chemin","v":"Prix, recharge, métaux des batteries, recyclage : les défis restent nombreux."},
  {"y":"scene","sc":"g_dots","p":{"k":20,"total":100,"t":"des voitures neuves vendues en France en 2025"},"k":"France, 2025","big":"1 sur 5","v":"En 2025, une voiture neuve sur cinq vendue en France était électrique."},
  {"y":"scene","sc":"g_gauge","p":{"v":0.47,"l":"0 %","r":"100 %"},"k":"Novembre 2026","big":"En tête des ventes","v":"En novembre 2026, pour la première fois, les électriques deviennent la motorisation la plus vendue en France."},
  {"y":"scene","sc":"g_count","p":{"pct":96,"i":"car","t":"des voitures neuves en Norvège, 2025"},"k":"La pionnière","big":"95 %","v":"En Norvège, plus de quatre-vingt-quinze pour cent des voitures neuves vendues en 2025 étaient électriques.","count":95,"suf":" %"},
  {"y":"scene","sc":"g_hero","p":{"i":"eu","tags":["2035 assoupli","Sous conditions"]},"k":"À retenir","big":"Une transition en marche","v":"À retenir : plus propre sur toute sa vie, la voiture électrique s'impose vite, même si l'Europe a assoupli son calendrier."}],
 keys:["Une voiture électrique fonctionne avec une batterie et un moteur électrique.","Elle n'émet rien en roulant ; sur toute sa vie, elle émet nettement moins de CO₂.","Prix, recharge et métaux des batteries restent des défis.","Fin 2025, l'UE a assoupli l'interdiction des voitures thermiques neuves prévue en 2035."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"Qu'est-ce qui alimente le moteur d'une voiture électrique ?",o:["Un réservoir d'essence","Une batterie","Des panneaux solaires sur le toit"],a:1,e:"Une batterie, en général au lithium-ion."},
  {t:"qcm",k:"mecanismes",q:"À quelle étape la voiture électrique émet-elle le plus de CO₂ ?",o:["En roulant","À la fabrication, surtout de la batterie","À l'arrêt"],a:1,e:"Sa fabrication émet plus de CO₂ qu'une thermique ; elle se rattrape à l'usage."},
  {t:"vf",k:"dates",q:"Les voitures électriques ont été inventées dans les années 2000.",a:false,e:"Faux : elles existaient dès le XIXe siècle."},
  {t:"paires",k:"vocabulaire",q:"Associe chaque mot à sa définition.",pairs:[["Autonomie","Distance avec une charge"],["Freinage régénératif","Récupérer l'énergie au freinage"],["Cycle de vie","De la fabrication au recyclage"],["Gigafactory","Grande usine de batteries"]],e:"Le vocabulaire de la voiture électrique."},
  {t:"ordre",k:"ordre",q:"Remets ces étapes dans l'ordre.",items:["« La Jamais Contente » dépasse 100 km/h","L'essence domine l'automobile","Une voiture neuve sur cinq est électrique en France","Objectif 2035 de l'UE"],e:"1899, le XXe siècle, 2025, puis 2035."},
  {t:"trous",k:"vocabulaire",q:"Passer progressivement d'un état à un autre, c'est une ___.",o:["transition","tradition","transaction"],a:0,e:"Une transition."},
  {t:"qcm",k:"dates",q:"En 2025 en France, quelle part des voitures neuves vendues était électrique ?",o:["Environ 2 %","Environ 20 %","Environ 80 %"],a:1,e:"Environ une sur cinq."},
  {t:"qcm",k:"mecanismes",q:"Pourquoi la voiture électrique est-elle particulièrement intéressante en France ?",o:["Parce que l'électricité y est peu carbonée","Parce que l'essence y est interdite","Parce que les routes sont plus courtes"],a:0,e:"L'électricité française vient surtout du nucléaire et des renouvelables."}
 ],
 expert:[
  {t:"qcm",k:"personnages",q:"Qui pilotait « La Jamais Contente » en 1899 ?",o:["Le Belge Camille Jenatzy","Henry Ford","Louis Renault"],a:0,e:"Camille Jenatzy, surnommé « le Diable rouge »."},
  {t:"vf",k:"mecanismes",q:"Une voiture électrique a presque toujours une boîte de vitesses à cinq ou six rapports.",a:false,e:"Faux : la plupart n'ont qu'un seul rapport, car le moteur électrique tourne efficacement sur une large plage."},
  {t:"qcm",k:"lieux",q:"Quel pays domine largement le marché mondial des batteries ?",o:["La Chine","La Norvège","Le Brésil"],a:0,e:"La Chine, loin devant les autres."}
 ]}
);

/* Lot 5 : nouveaux thèmes (psychologie, droit, jeux vidéo, médias) */
FULL_LESSONS.push(
{id:"biais-cognitifs",dir:"present",tags:["psycho","societe"],full:true,
 title:"Les biais cognitifs",hook:"Les petits pièges que notre cerveau nous tend chaque jour.",
 read:[
  ["Des raccourcis de pensée","Notre cerveau doit prendre des milliers de décisions par jour. Pour aller vite, il utilise des raccourcis. Ils marchent souvent très bien, mais ils nous trompent parfois de façon prévisible : ce sont les biais cognitifs. Les chercheurs en ont décrit plus d'une centaine, et personne n'y échappe, pas même les experts les plus brillants."],
  ["Deux vitesses","Les psychologues Daniel Kahneman et Amos Tversky ont étudié ces erreurs à partir des années 1970. Kahneman, prix Nobel d'économie en 2002, distingue deux façons de penser : un « système 1 » rapide et intuitif, et un « système 2 » lent et réfléchi. Les biais naissent surtout quand le système 1 répond seul, sans vérification."],
  ["Le biais de confirmation","C'est l'un des plus connus : on remarque et on retient surtout les informations qui confirment ce qu'on pense déjà, et on oublie celles qui le contredisent. Les réseaux sociaux, qui nous montrent surtout ce qui nous plaît, peuvent le renforcer. Il explique pourquoi deux personnes lisent la même information et en ressortent chacune confortée."],
  ["La roue truquée","En 1974, Tversky et Kahneman font tourner devant des volontaires une roue qui s'arrête, en secret, sur 10 ou sur 65. Puis ils leur demandent d'estimer la part de pays africains à l'ONU. Ceux qui ont vu 65 donnent des chiffres bien plus élevés : c'est le biais d'ancrage. Dans un magasin, un prix barré à 200 € fait ainsi paraître 120 € raisonnable."],
  ["Halo et Dunning-Kruger","Avec l'effet de halo, décrit par le psychologue Edward Thorndike en 1920, une seule qualité visible, comme l'apparence ou l'aisance, colore tout le jugement qu'on porte sur une personne. Avec l'effet Dunning-Kruger, décrit en 1999, les débutants ont tendance à surestimer leur niveau, faute de savoir ce qu'ils ignorent encore."],
  ["S'en protéger","On ne supprime pas ses biais, mais on peut les limiter : prendre le temps avant une décision importante, chercher volontairement des avis contraires, se demander « et si j'avais tort ? ». Connaître ces pièges, c'est déjà mieux les repérer, chez soi comme dans une publicité ou un discours politique."]],
 know:"Lors d'une célèbre expérience de 1974, Tversky et Kahneman faisaient tourner une roue truquée, qui s'arrêtait sur 10 ou sur 65. Les personnes qui avaient vu 65 estimaient ensuite un pourcentage sans aucun rapport bien plus haut que celles qui avaient vu 10.",
 words:[["Biais cognitif","Erreur de jugement systématique due à un raccourci de pensée."],["Ancrage","Influence du premier chiffre ou de la première information reçue."],["Effet de halo","Une qualité visible influence tout le jugement sur une personne."]],
 more:"L'effet Dunning-Kruger, décrit en 1999, désigne la tendance des débutants à surestimer leur niveau dans un domaine, faute de savoir ce qu'ils ne savent pas encore.",
 word:{w:"subjectif",nat:"adjectif",def:"Qui dépend du point de vue, des goûts ou des émotions de chacun.",ex:"Notre jugement est souvent plus subjectif qu'on ne le pense.",syn:["personnel","partial","relatif"],q:"Un avis qui dépend surtout de nos émotions est ___.",o:["subjectif","objectif","subtil"],a:0,e:"Subjectif : qui dépend de la personne. Son contraire : objectif."},
 today:"Promotions « -40 % », avis clients en tête de page, premières impressions en entretien : les biais cognitifs sont partout. Les connaître aide à acheter, à recruter et à débattre plus lucidement.",
 tell:["Un prix barré très élevé rend le vrai prix plus acceptable : c'est le biais d'ancrage, et les magasins l'utilisent tous les jours.","Un psychologue, Daniel Kahneman, a reçu le prix Nobel d'économie en 2002 pour ses travaux sur nos erreurs de jugement.","On retient surtout ce qui confirme ce qu'on pense déjà : c'est le biais de confirmation."],
 model:"Les biais cognitifs sont des raccourcis de pensée qui nous trompent de façon prévisible. Les plus connus sont le biais de confirmation, l'ancrage et l'effet de halo. On ne peut pas les supprimer, mais prendre le temps et chercher des avis contraires aide à les limiter.",
 check:[["Des raccourcis qui trompent",["raccourci","erreur","piège","piege","tromp"]],["Un exemple de biais",["confirmation","ancrage","halo","dunning"]],["Comment s'en protéger",["temps","contraire","tort","limiter","réfléch","reflech"]]],
 related:["desinformation","sommeil"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"brain","tags":["Raccourcis","Pièges"]},"k":"Comprendre aujourd'hui","big":"Les biais cognitifs","v":"Ton cerveau prend des raccourcis pour aller vite. La plupart du temps, ça marche. Parfois, il te piège."},
  {"y":"scene","sc":"g_vs","p":{"a":["Système 1","Rapide, intuitif","bulb"],"b":["Système 2","Lent, réfléchi","brain"],"mid":"≠"},"k":"Deux vitesses","big":"Penser vite, penser bien","v":"Selon Daniel Kahneman, prix Nobel en 2002, on pense à deux vitesses : vite et par intuition, ou lentement et avec réflexion."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"brain","t":"biais décrits par les chercheurs"},"k":"Toute une collection","big":"100+","v":"Les chercheurs ont décrit plus d'une centaine de biais. Personne n'y échappe, même les experts.","count":100,"suf":"+"},
  {"y":"scene","sc":"g_cycle","p":{"items":["Je pense X","Je cherche X","Je trouve X"],"i":"eye"},"k":"Le plus connu","big":"Le biais de confirmation","v":"Le biais de confirmation : on remarque surtout ce qui nous donne raison, et on oublie le reste."},
  {"y":"scene","sc":"g_steps","p":{"items":["La roue s'arrête sur 65","On demande une estimation","Les réponses s'envolent"]},"k":"1974","big":"La roue truquée","v":"En 1974, une roue truquée s'arrête sur dix ou sur soixante-cinq. Ceux qui ont vu soixante-cinq donnent des estimations bien plus élevées."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Prix barré",200,"200 €"],["Prix payé",120,"120 €"]],"hl":1},"k":"Le biais d'ancrage","big":"Le premier chiffre gagne","v":"C'est le biais d'ancrage : le premier chiffre entendu influence tout le reste, comme un prix barré en magasin."},
  {"y":"scene","sc":"g_hero","p":{"i":"people","tags":["Apparence","Aisance"]},"k":"L'effet de halo","big":"Une qualité colore tout","v":"Avec l'effet de halo, une seule qualité visible, comme l'aisance, colore tout notre jugement sur quelqu'un."},
  {"y":"scene","sc":"g_gauge","p":{"v":0.85,"l":"Novice","r":"Expert"},"k":"Dunning-Kruger","big":"Trop sûr de soi","v":"Avec l'effet Dunning-Kruger, les débutants surestiment souvent leur niveau, faute de savoir ce qu'ils ignorent."},
  {"y":"scene","sc":"g_steps","p":{"items":["Prendre le temps","Chercher l'avis contraire","Et si j'avais tort ?"]},"k":"Se protéger","big":"Trois réflexes","v":"Pour limiter ses biais : prendre le temps, chercher l'avis contraire, et se demander « et si j'avais tort ? »."},
  {"y":"scene","sc":"g_hero","p":{"i":"eye","tags":["Les repérer","Mieux décider"]},"k":"À retenir","big":"Connaître, c'est repérer","v":"À retenir : on ne supprime pas ses biais, mais les connaître aide à mieux les repérer, chez soi comme chez les autres."}],
 keys:["Les biais cognitifs sont des raccourcis de pensée qui nous trompent de façon prévisible.","Kahneman distingue un système 1 rapide et un système 2 réfléchi.","Confirmation, ancrage, effet de halo : trois biais très courants.","Prendre le temps et chercher des avis contraires aide à les limiter."],
 ex:[
  {t:"qcm",k:"vocabulaire",q:"Comment s'appelle la tendance à retenir surtout ce qui confirme nos idées ?",o:["Le biais de confirmation","L'effet de halo","Le biais d'ancrage"],a:0,e:"Le biais de confirmation."},
  {t:"qcm",k:"mecanismes",q:"Un prix barré à 200 € fait paraître 120 € raisonnable. Quel biais est utilisé ?",o:["Le biais d'ancrage","Le biais de confirmation","L'effet Dunning-Kruger"],a:0,e:"Le premier chiffre sert d'ancre."},
  {t:"vf",k:"mecanismes",q:"Avec un peu d'entraînement, on peut supprimer totalement ses biais cognitifs.",a:false,e:"Faux : on peut les limiter, pas les supprimer."},
  {t:"paires",k:"vocabulaire",q:"Associe chaque biais à sa description.",pairs:[["Confirmation","Retenir ce qui nous donne raison"],["Ancrage","Être influencé par le premier chiffre"],["Effet de halo","Une qualité colore tout le jugement"]],e:"Trois biais très courants."},
  {t:"qcm",k:"personnages",q:"Quel psychologue a reçu le prix Nobel d'économie en 2002 ?",o:["Sigmund Freud","Daniel Kahneman","Jean Piaget"],a:1,e:"Daniel Kahneman, pour ses travaux avec Amos Tversky."},
  {t:"ordre",k:"ordre",q:"Remets ces étapes dans l'ordre.",items:["Expérience de la roue truquée","Description de l'effet Dunning-Kruger","Prix Nobel de Kahneman"],e:"1974, 1999, puis 2002."},
  {t:"trous",k:"vocabulaire",q:"Une erreur de jugement due à un raccourci de pensée s'appelle un biais ___.",o:["cognitif","cosmique","comique"],a:0,e:"Un biais cognitif."},
  {t:"qcm",k:"mecanismes",q:"Quel réflexe aide à limiter ses biais ?",o:["Décider le plus vite possible","Chercher volontairement des avis contraires","N'écouter que ses proches"],a:1,e:"Confronter son idée à des avis contraires."}
 ],
 expert:[
  {t:"qcm",k:"personnages",q:"Qui a donné son nom à l'« effet de halo », en 1920 ?",o:["Edward Thorndike","Ivan Pavlov","Carl Jung"],a:0,e:"Le psychologue américain Edward Thorndike."},
  {t:"vf",k:"mecanismes",q:"Selon Kahneman, le « système 2 » est rapide, automatique et intuitif.",a:false,e:"Faux : c'est le système 1. Le système 2 est lent et réfléchi."},
  {t:"qcm",k:"mecanismes",q:"Que décrit l'effet Dunning-Kruger ?",o:["Les débutants tendent à surestimer leur niveau","On mémorise mieux le début d'une liste","On imite les choix de la majorité"],a:0,e:"Faute de savoir ce qu'ils ignorent, les débutants se surestiment."}
 ]},

{id:"justice",dir:"present",tags:["droit","politique"],full:true,
 title:"Comment marche la justice",hook:"Tribunaux, juges, jurés : qui fait quoi en France.",
 read:[
  ["Trois types d'infractions","Le droit pénal français classe les infractions en trois catégories, selon leur gravité. Les contraventions, comme un excès de vitesse léger, sont jugées par le tribunal de police. Les délits, comme un vol ou une escroquerie, par le tribunal correctionnel. Les crimes, comme un meurtre, par la cour d'assises ou, pour certains, par la cour criminelle départementale."],
  ["Les acteurs d'un procès","Le juge tranche et prononce la décision. Le procureur représente la société : il accuse et demande une peine. L'avocat défend la personne poursuivie, ou la victime, qu'on appelle alors la partie civile. Toute personne a le droit d'être défendue, même pour les faits les plus graves : sans défense, il n'y a pas de procès équitable."],
  ["Des citoyens jurés","À la cour d'assises, des citoyens tirés au sort sur les listes électorales jugent aux côtés de magistrats professionnels : six jurés en première instance, neuf en appel. Depuis 2023, une partie des crimes, punis de 15 à 20 ans de prison, est jugée par des cours criminelles départementales, composées uniquement de magistrats."],
  ["Faire appel","Si l'on n'est pas d'accord avec une décision, on peut faire appel : l'affaire est rejugée par une cour d'appel. Au sommet, la Cour de cassation, à Paris, ne rejuge pas les faits : elle vérifie seulement que la loi a été correctement appliquée. Si ce n'est pas le cas, elle renvoie l'affaire devant une autre juridiction."],
  ["Deux ordres de justice","En France, il existe deux grandes familles de tribunaux. La justice judiciaire traite les conflits entre personnes et les infractions. La justice administrative juge les litiges avec l'administration, par exemple contre une décision d'une mairie : à son sommet se trouve le Conseil d'État. Le Conseil constitutionnel, lui, vérifie que les lois respectent la Constitution."],
  ["Des principes fondamentaux","La présomption d'innocence, inscrite dans la Déclaration de 1789, veut que toute personne soit considérée comme innocente tant que sa culpabilité n'a pas été établie. La dernière exécution a eu lieu en France en 1977. En 1981, à l'initiative du ministre de la Justice Robert Badinter, la France a aboli la peine de mort, une abolition inscrite dans la Constitution en 2007."]],
 know:"La dernière exécution en France a eu lieu en 1977, à la guillotine. Quatre ans plus tard, la loi du 9 octobre 1981 abolissait la peine de mort, et cette abolition est inscrite dans la Constitution depuis 2007.",
 words:[["Procureur","Magistrat qui représente la société et demande une peine."],["Partie civile","Victime qui participe au procès pour obtenir réparation."],["Présomption d'innocence","On est considéré innocent tant que la culpabilité n'est pas prouvée."]],
 more:"Il existe aussi une justice administrative, distincte, pour les litiges avec l'État ou une collectivité : un refus de permis de construire, par exemple. À son sommet se trouve le Conseil d'État.",
 word:{w:"équitable",nat:"adjectif",def:"Qui respecte la justice et l'égalité entre les personnes.",ex:"Chacun a droit à un procès équitable.",syn:["juste","impartial","loyal"],q:"Toute personne a droit à un procès ___.",o:["équitable","équivoque","éphémère"],a:0,e:"Équitable : juste et impartial."},
 today:"Une convocation comme juré, un procès suivi aux informations, une amende contestée : comprendre qui juge quoi permet de suivre l'actualité judiciaire sans se perdre dans le vocabulaire.",
 tell:["N'importe quel citoyen inscrit sur les listes électorales peut être tiré au sort pour être juré à la cour d'assises.","La Cour de cassation ne rejuge pas les faits : elle vérifie seulement que la loi a été bien appliquée.","La dernière exécution en France date de 1977, et la peine de mort a été abolie en 1981."],
 model:"En France, les contraventions, délits et crimes sont jugés par des tribunaux différents. Au procès, le procureur accuse, l'avocat défend et le juge tranche ; aux assises, des citoyens tirés au sort jugent aussi. On peut faire appel, et la présomption d'innocence protège chacun.",
 check:[["Trois types d'infractions",["contravention","délit","delit","crime"]],["Les rôles du procès",["procureur","avocat","juge","juré","jure"]],["Appel ou présomption d'innocence",["appel","cassation","présomption","presomption","innocen"]]],
 related:["revolution-francaise","union-europeenne"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"scale","tags":["Tribunaux","Juges","Jurés"]},"k":"Comprendre aujourd'hui","big":"La justice en France","v":"Qui juge, qui accuse, qui défend ? Petit tour de la justice française."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Contravention",30,"Police"],["Délit",65,"Correctionnel"],["Crime",100,"Assises"]],"hl":2},"k":"Selon la gravité","big":"Trois catégories","v":"Contraventions, délits, crimes : chaque catégorie a son tribunal, selon la gravité."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Le juge tranche","Le procureur accuse","L'avocat défend"],"i":"scale"},"k":"Au procès","big":"Trois rôles clés","v":"Le juge tranche, le procureur accuse au nom de la société, et l'avocat défend. Chacun a droit à une défense."},
  {"y":"scene","sc":"g_vs","p":{"a":["Première instance","6 jurés","people"],"b":["En appel","9 jurés","people"],"mid":"→"},"k":"La cour d'assises","big":"Des citoyens jugent","v":"À la cour d'assises, des citoyens tirés au sort jugent avec les magistrats : six en première instance, neuf en appel."},
  {"y":"scene","sc":"g_steps","p":{"items":["Premier jugement","Cour d'appel : on rejuge","Cassation : on vérifie la loi"]},"k":"Contester","big":"Faire appel","v":"On peut faire appel pour être rejugé. La Cour de cassation, elle, vérifie seulement que la loi a été bien appliquée."},
  {"y":"scene","sc":"g_orbit","p":{"c":"scale","s":"column","t":"Judiciaire et administrative"},"k":"Deux ordres","big":"Deux familles de tribunaux","v":"Les conflits avec l'administration ont leur propre justice, avec à son sommet le Conseil d'État."},
  {"y":"scene","sc":"g_quote","p":{"t":"Tout homme est présumé innocent jusqu'à ce qu'il ait été déclaré coupable.","who":"Déclaration de 1789, article 9"},"k":"Un principe clé","big":"Présumé innocent","v":"Principe fondamental : toute personne est présumée innocente tant que sa culpabilité n'est pas établie."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"scale","t":"abolition de la peine de mort en France"},"k":"Robert Badinter","big":"1981","v":"En 1981, sous l'impulsion du ministre Robert Badinter, la France abolit la peine de mort.","count":1981},
  {"y":"scene","sc":"g_time","p":{"items":[["1789","Droits de l'homme"],["1977","Dernière exécution"],["1981","Abolition"],["2007","Constitution"]],"hl":2},"k":"Une histoire","big":"De 1789 à 2007","v":"De la Déclaration de 1789 à l'abolition inscrite dans la Constitution en 2007."},
  {"y":"scene","sc":"g_hero","p":{"i":"scale","tags":["Équitable","Pour tous"]},"k":"À retenir","big":"Un procès équitable","v":"À retenir : des tribunaux selon la gravité, le droit d'être défendu, la présomption d'innocence et le droit de faire appel."}],
 keys:["Contraventions, délits et crimes sont jugés par des tribunaux différents.","Le procureur accuse, l'avocat défend, le juge tranche.","Aux assises, des citoyens tirés au sort jugent avec les magistrats.","On peut faire appel ; la Cour de cassation vérifie l'application de la loi."],
 ex:[
  {t:"qcm",k:"mecanismes",q:"Quel tribunal juge les délits, comme un vol ?",o:["Le tribunal de police","Le tribunal correctionnel","La cour d'assises"],a:1,e:"Le tribunal correctionnel."},
  {t:"qcm",k:"personnages",q:"Qui représente la société et demande une peine ?",o:["L'avocat","Le procureur","Le greffier"],a:1,e:"Le procureur, ou ministère public."},
  {t:"vf",k:"mecanismes",q:"La Cour de cassation rejuge entièrement les faits d'une affaire.",a:false,e:"Faux : elle vérifie seulement que la loi a été bien appliquée."},
  {t:"paires",k:"vocabulaire",q:"Associe chaque infraction à son tribunal.",pairs:[["Contravention","Tribunal de police"],["Délit","Tribunal correctionnel"],["Crime","Cour d'assises"]],e:"Plus l'infraction est grave, plus la juridiction est solennelle."},
  {t:"ordre",k:"ordre",q:"Remets ces dates dans l'ordre.",items:["Déclaration des droits de l'homme","Dernière exécution en France","Abolition de la peine de mort","Abolition inscrite dans la Constitution"],e:"1789, 1977, 1981, puis 2007."},
  {t:"trous",k:"vocabulaire",q:"Une victime qui participe au procès est la partie ___.",o:["civile","civique","pénale"],a:0,e:"La partie civile."},
  {t:"qcm",k:"personnages",q:"Quel ministre a porté l'abolition de la peine de mort en 1981 ?",o:["Robert Badinter","Simone Veil","Charles de Gaulle"],a:0,e:"Robert Badinter, garde des Sceaux."},
  {t:"qcm",k:"mecanismes",q:"Comment sont choisis les jurés de cour d'assises ?",o:["Par concours","Tirés au sort sur les listes électorales","Désignés par le maire"],a:1,e:"Par tirage au sort."}
 ],
 expert:[
  {t:"qcm",k:"mecanismes",q:"Quelle juridiction est au sommet de la justice administrative ?",o:["Le Conseil d'État","Le Conseil constitutionnel","La Cour des comptes"],a:0,e:"Le Conseil d'État."},
  {t:"qcm",k:"mecanismes",q:"Combien de jurés siègent en appel à la cour d'assises ?",o:["6","9","12"],a:1,e:"Neuf en appel, six en première instance."},
  {t:"vf",k:"mecanismes",q:"Les cours criminelles départementales, généralisées en 2023, jugent sans jurés populaires.",a:true,e:"Vrai : elles sont composées uniquement de magistrats."}
 ]},

{id:"jeux-video",dir:"passe",tags:["jeux","tech","inventions"],epochs:["xx"],full:true,
 title:"La grande histoire du jeu vidéo",hook:"D'un point lumineux à la première industrie culturelle.",
 read:[
  ["Les premiers pixels","En 1958, le physicien américain William Higinbotham crée « Tennis for Two » sur un oscilloscope, pour divertir les visiteurs de son laboratoire. En 1962, des étudiants du MIT programment « Spacewar! », un duel de vaisseaux spatiaux. Les jeux vidéo naissent dans les laboratoires."],
  ["L'arrivée dans les salons","En 1972 sort la première console de salon, la Magnavox Odyssey, conçue par Ralph Baer. La même année, Atari lance « Pong » dans les cafés et les salles d'arcade : un énorme succès. Puis viennent « Space Invaders » (1978) et « Pac-Man » (1980)."],
  ["L'âge d'or des consoles","Après une crise en 1983, le Japonais Nintendo relance le marché avec la NES et « Super Mario Bros. » (1985), puis la console portable Game Boy en 1989. Sony arrive en 1994 avec la PlayStation, qui popularise la 3D et vise aussi les adultes."],
  ["Une industrie géante","Aujourd'hui, le jeu vidéo pèse plus lourd que le cinéma et la musique réunis. « Minecraft », sorti en 2011, est devenu le jeu le plus vendu de l'histoire, avec plus de 300 millions d'exemplaires. Le jeu en ligne et sur smartphone touche des milliards de joueurs."],
  ["La France joue aussi","La France compte des studios reconnus, comme Ubisoft, fondé en 1986 par les frères Guillemot, à qui l'on doit « Rayman » ou « Assassin's Creed ». Le jeu vidéo est aujourd'hui considéré comme un art à part entière, étudié, exposé et soutenu par l'État."]
 ],
 know:"Le nom « Pac-Man » vient du japonais « paku paku », l'onomatopée d'une bouche qui s'ouvre et se ferme. Son créateur, Toru Iwatani, aurait eu l'idée en regardant une pizza à laquelle il manquait une part.",
 words:[["Console","Appareil conçu pour jouer à des jeux vidéo, souvent branché sur une télévision."],["Arcade","Borne de jeu payante installée dans un café ou une salle de jeux."],["Pixel","Petit point qui compose une image numérique."]],
 more:"Le mot « jeu vidéo » s'impose en français à la fin des années 1970. Au Québec, on parle aussi de « ludiciel » pour désigner un logiciel de jeu.",
 word:{w:"emblématique",nat:"adjectif",def:"Qui représente parfaitement quelque chose, qui en est le symbole.",ex:"Mario est le personnage emblématique de Nintendo.",syn:["symbolique","représentatif","iconique"],q:"Pac-Man est un personnage ___ des années 1980.",o:["emblématique","énigmatique","problématique"],a:0,e:"Emblématique : qui en est le symbole."},
 today:"Compétitions d'e-sport diffusées en direct, jeux sur smartphone, adaptations en films et en séries : le jeu vidéo est devenu un pilier de la culture populaire, bien au-delà des joueurs.",
 tell:["Le premier jeu vidéo connu, en 1958, était un jeu de tennis affiché sur un écran de laboratoire.","« Minecraft » est le jeu vidéo le plus vendu de l'histoire, avec plus de 300 millions d'exemplaires.","Le jeu vidéo pèse aujourd'hui plus lourd que le cinéma et la musique réunis."],
 model:"Le jeu vidéo naît dans les laboratoires à la fin des années 1950. Il entre dans les salons et les cafés dans les années 1970 avec la Magnavox Odyssey et « Pong ». Nintendo, puis Sony, en font une immense industrie, aujourd'hui plus grande que le cinéma et la musique réunis.",
 check:[["Né dans les laboratoires",["1958","1962","laboratoire","tennis","spacewar"]],["Consoles et arcades",["pong","atari","console","odyssey","arcade"]],["Une industrie géante",["nintendo","sony","minecraft","industrie","cinéma","cinema"]]],
 related:["internet","ia-generative"],
 story:[
  {y:"scene",sc:"g_hero",p:{i:"pad",tags:["1958","Pixels"]},k:"Remonter le temps",big:"L'histoire du jeu vidéo",v:"D'un point lumineux sur un écran de laboratoire à la plus grande industrie culturelle du monde."},
  {y:"scene",sc:"g_hero",p:{i:"chip",tags:["Tennis for Two","Spacewar!"]},k:"1958-1962",big:"Né au laboratoire",v:"En 1958, un physicien crée un jeu de tennis sur un oscilloscope. En 1962, des étudiants programment Spacewar."},
  {y:"scene",sc:"g_time",p:{items:[["1958","Tennis for Two"],["1972","Pong"],["1985","Super Mario"],["2011","Minecraft"]],hl:1},k:"Les grandes dates",big:"De Pong à Minecraft",v:"Pong en 1972, Super Mario en 1985, Minecraft en 2011 : quelques jalons d'une histoire rapide."},
  {y:"scene",sc:"g_steps",p:{items:["1972 : Magnavox Odyssey","1985 : la NES de Nintendo","1989 : la Game Boy","1994 : la PlayStation"]},k:"Les consoles",big:"Le jeu entre au salon",v:"De la première console de salon à la PlayStation, le jeu vidéo s'installe dans chaque foyer."},
  {y:"scene",sc:"g_count",p:{pct:100,i:"pad",t:"millions d'exemplaires de Minecraft"},k:"Un record",big:"300 M",count:300,suf:" M",v:"Minecraft dépasse les trois cents millions d'exemplaires : le jeu le plus vendu de l'histoire."},
  {y:"scene",sc:"g_vs",p:{a:["Cinéma + musique","Réunis","mask"],b:["Jeu vidéo","Plus lourd","pad"],mid:"<"},k:"Une industrie géante",big:"N°1 de la culture",v:"Le jeu vidéo pèse aujourd'hui plus lourd que le cinéma et la musique réunis."},
  {y:"scene",sc:"g_hero",p:{i:"flag",tags:["Ubisoft","Rayman"]},k:"La France joue aussi",big:"Des studios français",v:"Ubisoft, fondé en 1986, a créé Rayman et Assassin's Creed : la France compte dans le jeu vidéo."},
  {y:"scene",sc:"g_hero",p:{i:"pad",tags:["Un art","Une culture"]},k:"À retenir",big:"Un art à part entière",v:"À retenir : né dans un laboratoire, le jeu vidéo est devenu un art et une culture populaire."}
 ],
 keys:["Le jeu vidéo naît en laboratoire : « Tennis for Two » (1958), « Spacewar! » (1962).","1972 : première console de salon et succès de « Pong ».","Nintendo puis Sony font du jeu vidéo une immense industrie.","Il pèse aujourd'hui plus que le cinéma et la musique réunis."],
 ex:[
  {t:"qcm",k:"dates",q:"En quelle année sort « Pong » ?",o:["1962","1972","1985"],a:1,e:"En 1972, chez Atari."},
  {t:"qcm",k:"personnages",q:"Quelle entreprise relance le marché en 1985 avec « Super Mario Bros. » ?",o:["Sony","Nintendo","Atari"],a:1,e:"Nintendo, avec la NES."},
  {t:"vf",k:"dates",q:"Les premiers jeux vidéo sont nés dans des laboratoires scientifiques.",a:true,e:"Vrai : « Tennis for Two » en 1958, « Spacewar! » au MIT en 1962."},
  {t:"ordre",k:"ordre",q:"Remets ces consoles dans l'ordre de sortie.",items:["Magnavox Odyssey","NES","Game Boy","PlayStation"],e:"1972, 1983 (au Japon, sous le nom de Famicom), 1989, puis 1994."},
  {t:"paires",k:"personnages",q:"Associe chaque jeu à son année.",pairs:[["Space Invaders","1978"],["Pac-Man","1980"],["Minecraft","2011"]],e:"Trois jeux qui ont marqué leur époque."},
  {t:"trous",k:"vocabulaire",q:"Une borne de jeu payante installée dans un café s'appelle une borne d'___.",o:["arcade","arène","archive"],a:0,e:"Une borne d'arcade."},
  {t:"qcm",k:"lieux",q:"De quel pays vient le studio Ubisoft ?",o:["Japon","France","Canada"],a:1,e:"De France, fondé en 1986 par les frères Guillemot."},
  {t:"qcm",k:"mecanismes",q:"Quel est le jeu le plus vendu de l'histoire ?",o:["Tetris","Minecraft","Pac-Man"],a:1,e:"Minecraft, avec plus de 300 millions d'exemplaires."}
 ],
 expert:[
  {t:"qcm",k:"personnages",q:"Qui a conçu la Magnavox Odyssey, souvent surnommé « le père du jeu vidéo » ?",o:["Ralph Baer","Nolan Bushnell","Shigeru Miyamoto"],a:0,e:"Ralph Baer. Nolan Bushnell, lui, a fondé Atari."},
  {t:"qcm",k:"vocabulaire",q:"D'où vient le nom « Pac-Man » ?",o:["De l'onomatopée japonaise « paku paku », une bouche qui s'ouvre et se ferme","Du mot anglais « package »","Du nom de son créateur"],a:0,e:"« Paku paku » évoque le fait de manger goulûment."},
  {t:"vf",k:"dates",q:"La crise du jeu vidéo de 1983 a surtout frappé le marché nord-américain.",a:true,e:"Vrai : le marché américain s'est effondré, avant la relance par Nintendo."}
 ]},

{id:"desinformation",dir:"present",tags:["medias","societe"],full:true,
 title:"Repérer une fausse information",hook:"Les bons réflexes avant de croire, et de partager.",
 read:[
  ["Infox et désinformation","Une fausse information peut être une simple erreur, mais aussi un mensonge volontaire, fabriqué pour tromper, faire réagir ou rapporter de l'argent : on parle alors de désinformation. En France, le terme officiel pour « fake news » est « infox », recommandé depuis 2018. Une vraie photo sortie de son contexte peut, elle aussi, tromper."],
  ["Un problème ancien","Les rumeurs n'ont pas attendu Internet. Dès le XVIe siècle, l'imprimerie permet de diffuser des pamphlets et des récits inventés de monstres ou de complots. Ce qui change aujourd'hui, c'est la vitesse et l'échelle : en quelques heures, une infox peut être vue par des millions de personnes, partout dans le monde, avant d'être corrigée."],
  ["Pourquoi elles circulent si vite","Une étude publiée en 2018 dans la revue Science, menée sur Twitter, a montré que les fausses nouvelles se diffusaient plus vite et plus loin que les vraies, et que ce sont surtout des humains, pas des robots, qui les partagent. Elles sont souvent plus surprenantes et plus émouvantes : on les relaie par réflexe, sans vérifier."],
  ["Les signaux d'alerte","Un titre en majuscules, une émotion très forte comme la colère ou la peur, l'absence de source ou de date, une image sans contexte, un site au nom proche d'un média connu : autant de signaux qui doivent pousser à vérifier avant de partager. Plus une information te fait réagir fort, plus elle mérite qu'on prenne une minute."],
  ["Les bons réflexes","Qui parle, et quelle est sa source ? De quand date l'information ? D'autres médias fiables en parlent-ils ? Les professionnels pratiquent la « lecture latérale » : au lieu de rester sur la page, ils ouvrent d'autres onglets pour voir ce qu'on dit de cette source. Pour une image, une recherche inversée permet de retrouver son origine."],
  ["De nouveaux défis","Les hypertrucages (« deepfakes ») créés par l'intelligence artificielle imitent des voix et des visages de façon très réaliste. Des services de vérification, comme les rubriques de fact-checking des médias, et en France le service Viginum, créé en 2021, luttent contre les campagnes de manipulation de l'information venues de l'étranger, notamment pendant les élections."]],
 know:"Selon l'étude de 2018 publiée dans Science, une fausse nouvelle avait environ 70 % de chances de plus d'être repartagée qu'une vraie. Et ce sont surtout les humains, pas les robots, qui la faisaient circuler.",
 words:[["Infox","Terme français recommandé pour « fake news »."],["Fact-checking","Vérification des faits par des journalistes."],["Hypertrucage","Vidéo ou son truqué par IA, en anglais « deepfake »."]],
 more:"Une information exacte peut aussi tromper si elle est sortie de son contexte : une vraie photo d'il y a dix ans présentée comme récente, ou un chiffre exact mais incomplet.",
 word:{w:"crédule",nat:"adjectif",def:"Qui croit trop facilement ce qu'on lui dit.",ex:"Les infox misent sur les lecteurs crédules et pressés.",syn:["naïf","influençable","candide"],q:"Une personne qui croit tout sans vérifier est ___.",o:["crédule","crédible","cruciale"],a:0,e:"Crédule : qui croit trop facilement. « Crédible » veut dire : qu'on peut croire."},
 today:"Avant de partager une vidéo choc ou une capture d'écran, quelques secondes suffisent souvent : chercher la source, la date et ce qu'en disent d'autres médias. C'est le meilleur moyen de ne pas propager une rumeur.",
 tell:["Sur les réseaux sociaux, une fausse nouvelle a environ 70 % de chances de plus d'être repartagée qu'une vraie.","En France, le mot officiel pour « fake news » est « infox ».","Les vérificateurs professionnels ne restent pas sur une page : ils ouvrent d'autres onglets pour voir ce qu'on dit de la source."],
 model:"Une infox est une fausse information, parfois fabriquée pour tromper. Elle circule vite car elle surprend et émeut. Avant de partager, on vérifie qui parle, la source, la date, et si d'autres médias fiables en parlent ; pour une image, on fait une recherche inversée.",
 check:[["Ce qu'est une infox",["infox","fausse","fake","mensonge","désinform","desinform"]],["Pourquoi elle circule",["émotion","emotion","vite","surpren","partag"]],["Les réflexes de vérification",["source","date","vérif","verif","médias","medias","inversée","inversee"]]],
 related:["biais-cognitifs","ia-generative"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"news","tags":["Infox","Rumeurs"]},"k":"Comprendre aujourd'hui","big":"Repérer une infox","v":"Une information te met en colère et tu as envie de la partager tout de suite ? Attends une minute."},
  {"y":"scene","sc":"g_vs","p":{"a":["Erreur","Involontaire","bulb"],"b":["Désinformation","Faite pour tromper","mask"],"mid":"≠"},"k":"Deux cas","big":"Erreur ou mensonge","v":"Une fausse information peut être une erreur. Quand elle est fabriquée pour tromper, c'est de la désinformation."},
  {"y":"scene","sc":"g_time","p":{"items":[["XVIe s.","Pamphlets"],["2018","« Infox »"],["2021","Viginum"],["Auj.","Deepfakes"]],"hl":3},"k":"Un problème ancien","big":"Des rumeurs aux deepfakes","v":"Les rumeurs existent depuis toujours. Ce qui change, c'est la vitesse : quelques heures suffisent pour toucher des millions de personnes."},
  {"y":"scene","sc":"g_bars","p":{"items":[["Vraie info",100,"1×"],["Infox",170,"+70 %"]],"hl":1},"k":"Étude Science, 2018","big":"Plus rapide que le vrai","v":"Selon une étude de 2018, les fausses nouvelles se diffusent plus vite et plus loin que les vraies. Et ce sont surtout des humains qui les partagent."},
  {"y":"scene","sc":"g_steps","p":{"items":["Titre choc, en MAJUSCULES","Émotion très forte","Ni source ni date","Image sans contexte"]},"k":"Signaux d'alerte","big":"Ça doit t'alerter","v":"Titre choc, émotion forte, ni source ni date, image sans contexte : autant de signaux d'alerte."},
  {"y":"scene","sc":"g_gauge","p":{"v":0.9,"l":"Calme","r":"Colère"},"k":"Plus c'est fort","big":"Méfie-toi de l'émotion","v":"Plus une information te fait réagir fort, plus elle mérite qu'on prenne le temps de la vérifier."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Qui parle ?","Quelle source ?","Quelle date ?","D'autres médias ?"],"i":"eye"},"k":"Les bons réflexes","big":"Quatre questions","v":"Quatre questions à se poser : qui parle, quelle source, quelle date, et d'autres médias en parlent-ils ?"},
  {"y":"scene","sc":"g_hero","p":{"i":"network","tags":["Lecture latérale","Recherche inversée"]},"k":"Comme les pros","big":"Ouvrir d'autres onglets","v":"Comme les pros, ouvre d'autres onglets pour vérifier la source, et retrouve l'origine d'une image par une recherche inversée."},
  {"y":"scene","sc":"g_hero","p":{"i":"chip","tags":["Deepfakes","IA"]},"k":"Nouveau défi","big":"Les hypertrucages","v":"L'intelligence artificielle sait désormais imiter des voix et des visages. Raison de plus pour vérifier avant de croire."},
  {"y":"scene","sc":"g_orbit","p":{"c":"eye","s":"news","t":"Vérifier, puis partager"},"k":"À retenir","big":"Vérifier avant de partager","v":"À retenir : une minute de vérification avant de partager, c'est le meilleur réflexe contre la désinformation."}],
 keys:["Une infox est une fausse information, parfois fabriquée pour tromper.","Elle circule vite parce qu'elle surprend et fait réagir.","Avant de partager : qui parle, quelle source, quelle date, d'autres médias ?","Les hypertrucages créés par IA rendent la vérification encore plus importante."],
 ex:[
  {t:"qcm",k:"vocabulaire",q:"Quel est le terme français recommandé pour « fake news » ?",o:["Infox","Intox","Bobard"],a:0,e:"« Infox », recommandé depuis 2018."},
  {t:"qcm",k:"mecanismes",q:"Pourquoi les fausses nouvelles circulent-elles si vite ?",o:["Elles sont plus courtes","Elles surprennent et font réagir","Elles sont sponsorisées"],a:1,e:"Surprise et émotion poussent à partager sans vérifier."},
  {t:"vf",k:"mecanismes",q:"Une vraie photo peut servir à tromper si elle est sortie de son contexte.",a:true,e:"Vrai : une vieille photo présentée comme récente, par exemple."},
  {t:"paires",k:"vocabulaire",q:"Associe chaque mot à sa définition.",pairs:[["Infox","Fausse information"],["Fact-checking","Vérification des faits"],["Hypertrucage","Vidéo truquée par IA"]],e:"Le vocabulaire de la vérification."},
  {t:"qcm",k:"mecanismes",q:"Qu'est-ce que la « lecture latérale » ?",o:["Lire un article en diagonale","Ouvrir d'autres sources pour vérifier celle qu'on lit","Lire les commentaires sous l'article"],a:1,e:"On sort de la page pour voir ce qu'on dit de la source."},
  {t:"ordre",k:"ordre",q:"Remets ces événements dans l'ordre.",items:["Étude de Science sur les fausses nouvelles","« Infox » recommandé en France","Création du service Viginum"],e:"Mars 2018, octobre 2018, puis 2021."},
  {t:"trous",k:"vocabulaire",q:"Une personne qui croit tout sans vérifier est ___.",o:["crédule","crédible","créative"],a:0,e:"Crédule."},
  {t:"qcm",k:"mecanismes",q:"Lequel de ces éléments est un signal d'alerte ?",o:["Un auteur identifié","Une date de publication","Un titre en majuscules qui provoque la colère"],a:2,e:"Une forte émotion doit pousser à vérifier."}
 ],
 expert:[
  {t:"qcm",k:"lieux",q:"Dans quelle revue scientifique a été publiée l'étude de 2018 sur la diffusion des fausses nouvelles ?",o:["Science","Nature","The Lancet"],a:0,e:"Dans Science, par des chercheurs du MIT."},
  {t:"vf",k:"mecanismes",q:"Selon cette étude, ce sont surtout des robots qui propageaient les fausses nouvelles.",a:false,e:"Faux : les humains en étaient les principaux responsables."},
  {t:"qcm",k:"mecanismes",q:"Quel est le rôle de Viginum, créé en 2021 ?",o:["Lutter contre les ingérences numériques étrangères","Délivrer les cartes de presse","Classer les films par âge"],a:0,e:"C'est le service de vigilance contre les ingérences numériques étrangères."}
 ]}
);

/* Lot 6 : Arts et idées (littérature, musique, cinéma, philosophie, mythologie) */
FULL_LESSONS.push(
{id:"victor-hugo",dir:"passe",tags:["litterature","histoire"],epochs:["xix"],full:true,
 title:"Victor Hugo et Les Misérables",hook:"L'écrivain qui a fait pleurer et réfléchir toute la France.",
 read:[
  ["Un géant du XIXe siècle","Victor Hugo naît en 1802 à Besançon et meurt en 1885 à Paris. Poète, romancier, dramaturge, dessinateur, il traverse presque tout le XIXe siècle. Il est l'une des grandes figures du romantisme, un mouvement qui met en avant les émotions, la liberté et le peuple. À 20 ans à peine, il publie déjà son premier recueil de poèmes, et il ne cessera plus jamais d'écrire."],
  ["Un écrivain engagé","Hugo ne se contente pas d'écrire : il se bat pour des idées. Il dénonce la peine de mort dès 1829 dans « Le Dernier Jour d'un condamné », défend l'école pour tous, la liberté de la presse, et plus tard l'idée d'États-Unis d'Europe. Député puis sénateur, il met sa célébrité au service de ses combats."],
  ["L'exil","En décembre 1851, Louis-Napoléon Bonaparte prend le pouvoir par un coup d'État. Hugo s'y oppose et doit fuir. Il vit près de vingt ans en exil, surtout sur l'île anglo-normande de Guernesey, d'où il écrit contre « Napoléon le Petit ». C'est là qu'il compose Les Contemplations et achève Les Misérables. Il ne rentre en France qu'en 1870."],
  ["Les Misérables","Publié en 1862, ce roman immense suit Jean Valjean, un ancien forçat condamné au bagne pour avoir volé du pain, qui tente de devenir un homme bon, poursuivi par l'inspecteur Javert. On y croise Fantine, Cosette, les Thénardier et le petit Gavroche, mort sur une barricade lors de l'insurrection de juin 1832 à Paris."],
  ["Notre-Dame de Paris","En 1831, son roman « Notre-Dame de Paris », avec Quasimodo et Esmeralda, rend la cathédrale si célèbre qu'il contribue à la faire restaurer, sous la direction de l'architecte Viollet-le-Duc. Après l'incendie d'avril 2019, la cathédrale a rouvert ses portes en décembre 2024 : le livre est alors redevenu un succès de librairie."],
  ["Un héros national","À sa mort en 1885, environ deux millions de personnes suivent son cercueil dans Paris, une foule immense pour l'époque. Il est inhumé au Panthéon. Ses romans, adaptés au cinéma, en comédie musicale et en dessins animés, sont lus dans le monde entier, et de nombreuses écoles et rues de France portent son nom."]],
 know:"Hugo aurait envoyé à son éditeur le plus court télégramme de l'histoire pour connaître le succès des Misérables : « ? ». Réponse : « ! ». L'anecdote est célèbre, même si les historiens n'ont jamais pu la prouver.",
 words:[["Romantisme","Mouvement artistique du XIXe siècle qui met en avant les émotions et la liberté."],["Bagne","Prison où les condamnés étaient soumis aux travaux forcés."],["Exil","Le fait de devoir vivre loin de son pays."]],
 more:"Les Misérables ont été adaptés des dizaines de fois au cinéma, et la comédie musicale créée à Paris en 1980 est devenue l'une des plus jouées au monde, notamment à Londres depuis 1985.",
 word:{w:"misère",nat:"nom féminin",def:"Grande pauvreté, manque de ce qui est nécessaire pour vivre.",ex:"Hugo voulait montrer la misère du peuple pour la combattre.",syn:["pauvreté","dénuement","indigence"],q:"Hugo dénonce la grande pauvreté du peuple, la ___.",o:["misère","mystère","matière"],a:0,e:"La misère : la grande pauvreté. Elle donne son titre au roman."},
 today:"Les rues, les lycées et les places Victor-Hugo sont partout en France. Et quand on parle d'un « Gavroche » pour désigner un gamin de Paris débrouillard et insolent, c'est à son personnage qu'on fait référence.",
 tell:["Jean Valjean, le héros des Misérables, est envoyé au bagne pour avoir volé du pain.","Victor Hugo a passé près de vingt ans en exil, surtout sur l'île de Guernesey.","À la mort de Victor Hugo, environ deux millions de personnes ont suivi son cercueil dans Paris."],
 model:"Victor Hugo est un grand écrivain romantique du XIXe siècle, engagé contre la peine de mort et pour l'école. Opposé à Napoléon III, il vit près de vingt ans en exil. Ses Misérables, publiés en 1862, racontent l'histoire de Jean Valjean, ancien forçat qui veut devenir bon.",
 check:[["Un grand écrivain du XIXe siècle",["xixe","19e","romanti","écrivain","ecrivain","1802","1885"]],["Ses combats ou son exil",["peine de mort","exil","guernesey","engag","napoléon","napoleon"]],["Les Misérables et Jean Valjean",["misérables","miserables","valjean","1862","cosette","javert"]]],
 related:["revolution-francaise","impressionnisme"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"book","tags":["1802-1885","Romantisme"]},"k":"Remonter le temps","big":"Victor Hugo","v":"Poète, romancier, homme politique : Victor Hugo a traversé presque tout le dix-neuvième siècle."},
  {"y":"scene","sc":"g_time","p":{"items":[["1802","Naissance"],["1831","Notre-Dame"],["1862","Misérables"],["1885","Panthéon"]],"hl":2},"k":"Une vie","big":"Presque tout un siècle","v":"De sa naissance en 1802 au Panthéon en 1885, en passant par Notre-Dame de Paris et Les Misérables."},
  {"y":"scene","sc":"g_steps","p":{"items":["Contre la peine de mort","Pour l'école pour tous","Pour la liberté de la presse"]},"k":"Ses combats","big":"Un écrivain engagé","v":"Hugo se bat contre la peine de mort, pour l'école pour tous et pour la liberté de la presse."},
  {"y":"scene","sc":"g_vs","p":{"a":["Paris","Coup d'État de 1851","crown"],"b":["Guernesey","Près de 20 ans","globe"],"mid":"→"},"k":"L'exil","big":"Contre Napoléon III","v":"Opposé au coup d'État de 1851, il vit près de vingt ans en exil, surtout sur l'île de Guernesey."},
  {"y":"scene","sc":"g_hero","p":{"i":"people","tags":["Jean Valjean","Javert","Cosette"]},"k":"Les Misérables, 1862","big":"Un forçat qui veut être bon","v":"Jean Valjean, condamné pour avoir volé du pain, tente de devenir un homme bon, poursuivi par l'inspecteur Javert."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Fantine","Cosette","Gavroche","Javert"],"i":"book"},"k":"Les personnages","big":"Des noms devenus célèbres","v":"Fantine, Cosette, Gavroche, Javert : ses personnages sont devenus des noms communs."},
  {"y":"scene","sc":"g_orbit","p":{"c":"column","s":"book","t":"Le roman de 1831 sauve la cathédrale"},"k":"Notre-Dame de Paris","big":"Un livre qui sauve","v":"Son roman Notre-Dame de Paris a rendu la cathédrale si célèbre qu'il a contribué à la faire restaurer."},
  {"y":"scene","sc":"g_steps","p":{"items":["Avril 2019 : l'incendie","Cinq ans de chantier","Déc. 2024 : réouverture"]},"k":"Notre-Dame aujourd'hui","big":"Le retour","v":"Après l'incendie de 2019, la cathédrale a rouvert en décembre 2024, et le roman est redevenu un succès."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"people","t":"de personnes à ses funérailles"},"k":"1885","big":"2 millions","v":"À sa mort, environ deux millions de personnes suivent son cercueil dans Paris.","count":2,"suf":" millions"},
  {"y":"scene","sc":"g_hero","p":{"i":"book","tags":["Écrire","S'engager"]},"k":"À retenir","big":"La plume et le combat","v":"À retenir : un immense écrivain qui a mis sa plume au service de ses combats, jusqu'au Panthéon."}],
 keys:["Victor Hugo (1802-1885) est une grande figure du romantisme.","Il combat la peine de mort et défend l'école et la liberté de la presse.","Opposé à Napoléon III, il vit près de vingt ans en exil, surtout à Guernesey.","Les Misérables (1862) racontent la rédemption de Jean Valjean."],
 ex:[
  {t:"qcm",k:"dates",q:"En quelle année paraissent Les Misérables ?",o:["1831","1862","1885"],a:1,e:"En 1862, pendant l'exil de Hugo."},
  {t:"qcm",k:"personnages",q:"Pourquoi Jean Valjean a-t-il été envoyé au bagne ?",o:["Pour avoir volé du pain","Pour avoir trahi le roi","Pour un duel"],a:0,e:"Pour un pain volé, puis sa peine s'est allongée après ses tentatives d'évasion."},
  {t:"vf",k:"mecanismes",q:"Victor Hugo était favorable à la peine de mort.",a:false,e:"Faux : il l'a combattue toute sa vie."},
  {t:"qcm",k:"lieux",q:"Sur quelle île Hugo a-t-il passé l'essentiel de son exil ?",o:["La Corse","Guernesey","Sainte-Hélène"],a:1,e:"Guernesey, une île anglo-normande."},
  {t:"ordre",k:"ordre",q:"Remets dans l'ordre.",items:["Naissance de Victor Hugo","Notre-Dame de Paris","Coup d'État de Louis-Napoléon","Les Misérables"],e:"1802, 1831, 1851, puis 1862."},
  {t:"paires",k:"personnages",q:"Associe chaque personnage à son rôle.",pairs:[["Jean Valjean","L'ancien forçat"],["Javert","L'inspecteur qui le poursuit"],["Gavroche","Le gamin de Paris"]],e:"Trois personnages clés du roman."},
  {t:"trous",k:"vocabulaire",q:"Le mouvement artistique qui exalte les émotions au XIXe siècle s'appelle le ___.",o:["romantisme","réalisme","surréalisme"],a:0,e:"Le romantisme."},
  {t:"qcm",k:"lieux",q:"Où Victor Hugo est-il inhumé ?",o:["Au Panthéon","Aux Invalides","À Guernesey"],a:0,e:"Au Panthéon, à Paris."}
 ],
 expert:[
  {t:"qcm",k:"dates",q:"Lors de quelle insurrection parisienne meurt Gavroche ?",o:["Juin 1832","Juillet 1830","La Commune de 1871"],a:0,e:"L'insurrection républicaine de juin 1832."},
  {t:"qcm",k:"personnages",q:"Comment Hugo surnomme-t-il Louis-Napoléon Bonaparte dans un pamphlet ?",o:["Napoléon le Petit","Le Roi-Soleil","Le Petit Caporal"],a:0,e:"« Napoléon le Petit », publié en 1852."},
  {t:"vf",k:"dates",q:"Victor Hugo est rentré en France en 1870, après la chute du Second Empire.",a:true,e:"Vrai : il revient en septembre 1870."}
 ]},

{id:"rap",dir:"present",tags:["musique","societe"],full:true,
 title:"Le rap, de New York au monde",hook:"Comment une musique de quartier est devenue la plus écoutée.",
 read:[
  ["Né dans le Bronx","Le hip-hop naît dans les années 1970 dans le Bronx, à New York, un quartier pauvre. Lors de fêtes de quartier, des DJ comme Kool Herc enchaînent les passages instrumentaux des disques pour faire danser. Un MC, maître de cérémonie, se met à parler en rythme par-dessus : le rap est né."],
  ["Une culture complète","Le hip-hop repose sur quatre piliers : le rap (le MC), le DJing, la danse (le breakdance) et le graffiti. C'est une façon de s'exprimer, souvent pour raconter la vie des quartiers, ses difficultés et ses fiertés."],
  ["Le premier tube","En 1979, « Rapper's Delight » du Sugarhill Gang devient le premier grand succès du rap. Dans les années 1980 et 1990, des groupes comme Run-DMC ou Public Enemy en font un phénomène mondial, parfois très engagé politiquement."],
  ["Le rap en France","En 1984, l'émission « H.I.P. H.O.P. », présentée par Sidney sur TF1, fait découvrir cette culture aux jeunes Français. Au début des années 1990, IAM, NTM et MC Solaar imposent un rap français riche en jeux de mots. La France devient l'un des plus grands marchés de rap au monde."],
  ["Aujourd'hui","Le rap est désormais le genre le plus écouté en streaming en France. Il est aussi reconnu comme un art : en 2018, l'Américain Kendrick Lamar a reçu le prix Pulitzer de musique. Et la danse hip-hop, le breaking, a fait son entrée aux Jeux olympiques de Paris en 2024."]
 ],
 know:"Le mot « rap » viendrait de l'anglais « to rap », qui signifie « bavarder » ou « frapper ». Il est parfois expliqué, sans preuve, comme l'acronyme de « rythme and poésie ».",
 words:[["MC","Maître de cérémonie : celui qui rappe au micro."],["Sample","Extrait d'un autre morceau réutilisé dans une chanson."],["Flow","La façon de placer ses mots sur le rythme."]],
 more:"Le « sample », un court extrait d'un ancien disque réutilisé en boucle, est au cœur du rap. Il a fait redécouvrir des morceaux de soul, de funk ou de jazz à des générations entières.",
 word:{w:"engagé",nat:"adjectif",def:"Qui prend position et défend des idées, notamment politiques ou sociales.",ex:"Certains rappeurs écrivent des textes très engagés sur la société.",syn:["militant","impliqué","revendicatif"],q:"Un artiste qui défend des idées dans ses textes est ___.",o:["engagé","engourdi","enragé"],a:0,e:"Engagé : qui prend position."},
 today:"Des chiffres du streaming aux publicités, en passant par l'argot qu'on entend au quotidien, le rap influence la langue, la mode et la culture. Beaucoup d'expressions populaires actuelles viennent de ses textes.",
 tell:["Le rap est né lors de fêtes de quartier dans le Bronx, à New York, dans les années 1970.","En 2018, le rappeur Kendrick Lamar a reçu le prix Pulitzer, une récompense jusque-là réservée à la musique classique et au jazz.","Le breaking, la danse hip-hop, a été une discipline olympique aux Jeux de Paris en 2024."],
 model:"Le rap naît dans les années 1970 dans le Bronx, à New York, au sein de la culture hip-hop. Il arrive en France dans les années 1980 et explose dans les années 1990 avec IAM, NTM ou MC Solaar. Aujourd'hui, c'est le genre le plus écouté en streaming en France.",
 check:[["Né à New York dans les années 1970",["bronx","new york","1970","hip-hop","hip hop"]],["Arrivée en France",["france","iam","ntm","solaar","1984","1990"]],["Le genre le plus écouté",["streaming","écouté","ecoute","plus écouté","populaire"]]],
 related:["internet","biais-cognitifs"],
 story:[
  {y:"scene",sc:"g_hero",p:{i:"note",tags:["Bronx","Années 1970"]},k:"Comprendre aujourd'hui",big:"Le rap",v:"Comment une musique née dans un quartier de New York est-elle devenue la plus écoutée ?"},
  {y:"scene",sc:"g_cycle",p:{items:["Rap","DJing","Breakdance","Graffiti"],i:"note"},k:"La culture hip-hop",big:"Quatre piliers",v:"Le hip-hop repose sur quatre piliers : le rap, le DJ, la danse et le graffiti."},
  {y:"scene",sc:"g_time",p:{items:[["1973","Fêtes du Bronx"],["1979","Premier tube"],["1984","Le rap en France"],["2024","Breaking aux JO"]],hl:1},k:"Quelques dates",big:"Cinquante ans de rap",v:"Des fêtes du Bronx en 1973 au breaking olympique de 2024."},
  {y:"scene",sc:"g_steps",p:{items:["Le DJ fait tourner les disques","Le MC rappe en rythme","Le public danse"]},k:"Les débuts",big:"Une fête de quartier",v:"Le DJ enchaîne les passages instrumentaux, le MC parle en rythme, et le public danse."},
  {y:"scene",sc:"g_hero",p:{i:"flag",tags:["IAM","NTM","MC Solaar"]},k:"Années 1990",big:"Le rap français",v:"IAM, NTM et MC Solaar imposent un rap français riche en jeux de mots."},
  {y:"scene",sc:"g_hero",p:{i:"chart",tags:["N° 1 du streaming","En France"]},k:"Aujourd'hui",big:"Le plus écouté",v:"Aujourd'hui, le rap est le genre le plus écouté en streaming en France."},
  {y:"scene",sc:"g_hero",p:{i:"crown",tags:["Pulitzer 2018"]},k:"Une consécration",big:"Reconnu comme un art",v:"En 2018, Kendrick Lamar reçoit le prix Pulitzer de musique."},
  {y:"scene",sc:"g_hero",p:{i:"note",tags:["Raconter","S'exprimer"]},k:"À retenir",big:"Une voix pour les quartiers",v:"À retenir : né pour faire la fête et raconter la vie des quartiers, le rap est devenu un art majeur."}
 ],
 keys:["Le rap naît dans les années 1970 dans le Bronx, à New York.","Le hip-hop a quatre piliers : rap, DJing, breakdance et graffiti.","En France, il s'impose dans les années 1990 avec IAM, NTM, MC Solaar.","C'est aujourd'hui le genre le plus écouté en streaming en France."],
 ex:[
  {t:"qcm",k:"lieux",q:"Dans quel quartier de New York le hip-hop est-il né ?",o:["Manhattan","Le Bronx","Brooklyn"],a:1,e:"Dans le Bronx, dans les années 1970."},
  {t:"qcm",k:"mecanismes",q:"Lequel de ces éléments n'est pas un pilier du hip-hop ?",o:["Le graffiti","Le breakdance","L'opéra"],a:2,e:"Les quatre piliers : rap, DJing, breakdance et graffiti."},
  {t:"vf",k:"dates",q:"Le premier grand tube du rap, « Rapper's Delight », date de 1979.",a:true,e:"Vrai, par le Sugarhill Gang."},
  {t:"paires",k:"vocabulaire",q:"Associe chaque mot à sa définition.",pairs:[["MC","Celui qui rappe au micro"],["Sample","Extrait d'un ancien morceau"],["Flow","La façon de placer les mots sur le rythme"]],e:"Le vocabulaire du rap."},
  {t:"ordre",k:"ordre",q:"Remets dans l'ordre.",items:["Fêtes de quartier dans le Bronx","Rapper's Delight","Émission H.I.P. H.O.P. sur TF1","Breaking aux Jeux de Paris"],e:"1973, 1979, 1984, puis 2024."},
  {t:"qcm",k:"personnages",q:"Lequel de ces groupes a marqué le rap français des années 1990 ?",o:["IAM","Daft Punk","Indochine"],a:0,e:"IAM, groupe marseillais, avec NTM et MC Solaar."},
  {t:"trous",k:"vocabulaire",q:"Un artiste qui défend des idées dans ses textes est ___.",o:["engagé","engourdi","égaré"],a:0,e:"Engagé."},
  {t:"qcm",k:"dates",q:"À quels Jeux olympiques le breaking a-t-il fait son entrée ?",o:["Tokyo 2021","Paris 2024","Los Angeles 2028"],a:1,e:"À Paris, en 2024."}
 ],
 expert:[
  {t:"qcm",k:"personnages",q:"Quel DJ est souvent considéré comme le père du hip-hop ?",o:["DJ Kool Herc","DJ Snake","David Guetta"],a:0,e:"DJ Kool Herc, avec ses fêtes de 1973 dans le Bronx."},
  {t:"qcm",k:"personnages",q:"Qui présentait l'émission « H.I.P. H.O.P. » sur TF1 en 1984 ?",o:["Sidney","Michel Drucker","Jean-Pierre Foucault"],a:0,e:"Sidney, premier animateur noir d'une émission nationale en France."},
  {t:"vf",k:"mecanismes",q:"Avant Kendrick Lamar, le Pulitzer de musique n'avait jamais été attribué en dehors du classique et du jazz.",a:true,e:"Vrai : c'était une première en 2018."}
 ]},

{id:"cinema",dir:"passe",tags:["cinema","inventions"],epochs:["xix"],full:true,
 title:"La naissance du cinéma",hook:"Le jour où des images se sont mises à bouger.",
 read:[
  ["Des images qui bougent","Le cinéma repose sur une illusion : en faisant défiler très vite des photos fixes, environ 16 à 24 par seconde, notre cerveau croit voir un mouvement continu. Au XIXe siècle, de nombreux inventeurs cherchent à reproduire le mouvement, comme Thomas Edison aux États-Unis avec son kinétoscope, qu'on regarde seul, l'œil collé à une fente."],
  ["Les frères Lumière","À Lyon, Auguste et Louis Lumière, fils d'un fabricant de plaques photographiques, mettent au point en 1895 le cinématographe : un appareil qui filme et projette les images sur un grand écran, pour tout une salle à la fois."],
  ["La première séance","Le 28 décembre 1895, au Grand Café, boulevard des Capucines à Paris, les Lumière organisent la première projection publique et payante. On y voit notamment « La Sortie de l'usine Lumière à Lyon ». Le cinéma comme spectacle collectif est né."],
  ["Méliès, le magicien","Le Français Georges Méliès, ancien illusionniste, comprend vite que le cinéma peut raconter des histoires et créer de la magie. Avec « Le Voyage dans la Lune » en 1902, il invente de nombreux effets spéciaux. Le cinéma devient un art du rêve."],
  ["Du muet au parlant","Les premiers films sont muets, souvent accompagnés par un pianiste dans la salle. En 1927, « Le Chanteur de jazz » popularise le cinéma parlant. Puis viendront la couleur, le grand écran et les effets numériques. Le Festival de Cannes, lui, tient sa première édition en 1946."]
 ],
 know:"La légende raconte que les spectateurs de « L'Arrivée d'un train en gare de La Ciotat » se seraient levés, terrifiés, croyant que le train allait sortir de l'écran. Les historiens pensent que cette panique a été largement exagérée.",
 words:[["Cinématographe","Appareil des frères Lumière qui filme et projette les images."],["Film muet","Film sans dialogues enregistrés, souvent accompagné de musique jouée en direct."],["Effet spécial","Trucage qui crée une illusion à l'écran."]],
 more:"Le mot « cinéma » est l'abréviation de « cinématographe », formé à partir du grec « kinêma », le mouvement, et « graphein », écrire. Le cinéma, c'est littéralement « l'écriture du mouvement ».",
 word:{w:"illusion",nat:"nom féminin",def:"Perception trompeuse : ce qu'on croit voir ne correspond pas à la réalité.",ex:"Le cinéma repose sur une illusion : des images fixes semblent bouger.",syn:["mirage","trompe-l'œil","leurre"],q:"Des photos fixes qui semblent bouger : c'est une ___.",o:["illusion","allusion","élision"],a:0,e:"Une illusion. Une « allusion », c'est une évocation indirecte."},
 today:"Chaque film en salle, en streaming ou sur ton téléphone repose encore sur le même principe : une succession rapide d'images fixes. Et la France, berceau du cinéma, reste l'un des pays où l'on va le plus au cinéma en Europe.",
 tell:["La première séance de cinéma payante a eu lieu le 28 décembre 1895, dans un café de Paris.","Le mot « cinéma » veut littéralement dire « l'écriture du mouvement ».","Georges Méliès, ancien magicien, a inventé de nombreux effets spéciaux dès 1902 avec « Le Voyage dans la Lune »."],
 model:"Le cinéma repose sur une illusion : des images fixes qui défilent vite semblent bouger. En 1895, les frères Lumière inventent le cinématographe et organisent la première séance publique à Paris. Méliès invente ensuite les effets spéciaux, puis le parlant arrive en 1927.",
 check:[["Une illusion d'images fixes",["illusion","images","seconde","fixe"]],["Les frères Lumière, 1895",["lumière","lumiere","1895","cinématographe","cinematographe"]],["Méliès ou le parlant",["méliès","melies","effets","parlant","1927","muet"]]],
 related:["victor-hugo","jeux-video"],
 story:[
  {y:"scene",sc:"g_hero",p:{i:"film",tags:["1895","Paris"]},k:"Remonter le temps",big:"La naissance du cinéma",v:"Le jour où, pour la première fois, une salle entière a vu des images bouger."},
  {y:"scene",sc:"g_count",p:{pct:100,i:"eye",t:"images par seconde suffisent"},k:"Le principe",big:"24 images",count:24,suf:" images",v:"Des images fixes qui défilent assez vite : notre cerveau croit voir un mouvement."},
  {y:"scene",sc:"g_vs",p:{a:["Kinétoscope","Un seul spectateur","eye"],b:["Cinématographe","Toute une salle","film"],mid:"→"},k:"Deux inventions",big:"Edison et les Lumière",v:"Edison fait regarder un film à une personne à la fois. Les Lumière projettent pour toute une salle."},
  {y:"scene",sc:"g_hero",p:{i:"people",tags:["Auguste","Louis","Lyon"]},k:"1895",big:"Les frères Lumière",v:"À Lyon, Auguste et Louis Lumière mettent au point le cinématographe."},
  {y:"scene",sc:"g_steps",p:{items:["28 décembre 1895","Grand Café, Paris","Première séance payante"]},k:"Le grand jour",big:"La première séance",v:"Le 28 décembre 1895, au Grand Café de Paris, a lieu la première projection publique et payante."},
  {y:"scene",sc:"g_hero",p:{i:"moon",tags:["Méliès","1902"]},k:"La magie",big:"Le Voyage dans la Lune",v:"Ancien magicien, Georges Méliès invente les effets spéciaux et fait rêver le public."},
  {y:"scene",sc:"g_time",p:{items:[["1895","Lumière"],["1902","Méliès"],["1927","Le parlant"],["1946","Cannes"]],hl:2},k:"Les étapes",big:"Du muet au parlant",v:"Des Lumière au parlant en 1927, puis au premier Festival de Cannes en 1946."},
  {y:"scene",sc:"g_hero",p:{i:"film",tags:["Illusion","Spectacle"]},k:"À retenir",big:"L'écriture du mouvement",v:"À retenir : le cinéma est né en France en 1895, grâce aux frères Lumière."}
 ],
 keys:["Le cinéma repose sur l'illusion du mouvement : des images fixes qui défilent vite.","Les frères Lumière inventent le cinématographe en 1895.","Première séance publique payante : 28 décembre 1895, au Grand Café de Paris.","Méliès invente les effets spéciaux ; le parlant arrive en 1927."],
 ex:[
  {t:"qcm",k:"personnages",q:"Qui a inventé le cinématographe ?",o:["Thomas Edison","Les frères Lumière","Georges Méliès"],a:1,e:"Auguste et Louis Lumière, en 1895."},
  {t:"qcm",k:"dates",q:"Quand a eu lieu la première séance de cinéma publique et payante ?",o:["28 décembre 1895","14 juillet 1889","1er janvier 1900"],a:0,e:"Le 28 décembre 1895, à Paris."},
  {t:"vf",k:"mecanismes",q:"Les premiers films étaient parlants.",a:false,e:"Faux : ils étaient muets, souvent accompagnés par un pianiste."},
  {t:"paires",k:"personnages",q:"Associe chaque nom à son apport.",pairs:[["Lumière","Le cinématographe"],["Méliès","Les effets spéciaux"],["Edison","Le kinétoscope"]],e:"Trois pionniers du cinéma."},
  {t:"ordre",k:"ordre",q:"Remets dans l'ordre.",items:["Première séance des Lumière","Le Voyage dans la Lune","Le Chanteur de jazz, film parlant","Premier Festival de Cannes"],e:"1895, 1902, 1927, puis 1946."},
  {t:"trous",k:"vocabulaire",q:"Des images fixes qui semblent bouger : c'est une ___.",o:["illusion","allusion","alliance"],a:0,e:"Une illusion."},
  {t:"qcm",k:"lieux",q:"Dans quelle ville les frères Lumière travaillaient-ils ?",o:["Lyon","Marseille","Lille"],a:0,e:"À Lyon."},
  {t:"qcm",k:"vocabulaire",q:"Que signifie littéralement « cinématographe » ?",o:["L'écriture du mouvement","La salle obscure","L'image en couleurs"],a:0,e:"Du grec « kinêma », mouvement, et « graphein », écrire."}
 ],
 expert:[
  {t:"qcm",k:"lieux",q:"Sur quel boulevard parisien se trouvait le Grand Café de la première séance ?",o:["Le boulevard des Capucines","Le boulevard Saint-Germain","Le boulevard Haussmann"],a:0,e:"Boulevard des Capucines, dans le Salon indien du Grand Café."},
  {t:"vf",k:"mecanismes",q:"La panique des spectateurs face au train de La Ciotat est un fait historique bien documenté.",a:false,e:"Faux : c'est surtout une légende, largement exagérée."},
  {t:"qcm",k:"personnages",q:"Quel métier exerçait Georges Méliès avant le cinéma ?",o:["Illusionniste","Photographe de guerre","Peintre"],a:0,e:"Il dirigeait le théâtre Robert-Houdin, consacré à la magie."}
 ]},

{id:"socrate",dir:"passe",tags:["philo","histoire"],epochs:["antiquite"],full:true,
 title:"Socrate, l'art de questionner",hook:"Le philosophe qui n'a rien écrit, mais a tout changé.",
 read:[
  ["Un Athénien qui dérange","Socrate vit à Athènes au Ve siècle av. J.-C., environ de 470 à 399. Fils d'un sculpteur et d'une sage-femme, il passe ses journées sur la place publique, l'agora, à discuter avec tout le monde : artisans, politiciens, jeunes gens. Il ne fait pas payer ses leçons, contrairement aux sophistes, des professeurs d'éloquence."],
  ["Il n'a rien écrit","Socrate n'a laissé aucun texte. On le connaît surtout grâce à son élève Platon, qui le met en scène dans ses dialogues, et grâce à l'historien Xénophon. Il est si important qu'on appelle « présocratiques » les philosophes qui l'ont précédé : son nom sert de frontière dans toute l'histoire de la philosophie occidentale."],
  ["La maïeutique","Sa méthode consiste à poser des questions pour amener son interlocuteur à découvrir lui-même ses contradictions, puis la vérité. Il l'appelle la maïeutique, « l'art de faire accoucher les esprits », en clin d'œil à sa mère, qui était sage-femme. Socrate ne donne pas de réponses toutes faites : il aide l'autre à penser par lui-même."],
  ["« Je sais que je ne sais rien »","Socrate affirme que sa seule sagesse est de reconnaître son ignorance. Il reprend aussi la devise inscrite au temple d'Apollon à Delphes : « Connais-toi toi-même ». Pour lui, une vie qui ne s'interroge pas ne vaut pas la peine d'être vécue. Le mot « philosophie » le résume : en grec, il signifie « amour de la sagesse »."],
  ["Le procès","En 399 av. J.-C., Socrate est accusé de ne pas respecter les dieux de la cité et de corrompre la jeunesse. Condamné à mort par un tribunal de citoyens, il refuse de s'enfuir, par respect pour les lois d'Athènes, et boit la ciguë, un poison. Platon raconte ce procès dans l'« Apologie de Socrate », et ses dernières heures dans le « Phédon »."],
  ["Une chaîne de maîtres","Son élève Platon fonde à Athènes une école, l'Académie, vers 387 av. J.-C. Parmi ses élèves : Aristote, qui deviendra le précepteur du futur Alexandre le Grand. Socrate, Platon, Aristote : trois générations de maîtres et d'élèves qui ont posé les bases de la philosophie, des sciences et de la logique en Europe."]],
 know:"Socrate était réputé pour sa laideur : nez camus, yeux globuleux… Mais ses élèves le comparaient aux statuettes de Silène, laides à l'extérieur, qui s'ouvraient pour révéler des figures de dieux à l'intérieur.",
 words:[["Philosophie","Du grec « amour de la sagesse » : réflexion sur le monde, la vérité, la manière de vivre."],["Maïeutique","Méthode de Socrate : faire découvrir la vérité par des questions."],["Agora","Place publique des cités grecques, lieu de débat."]],
 more:"L'« ironie socratique » consiste à faire semblant de ne rien savoir pour pousser l'autre à expliquer ses idées… jusqu'à ce qu'il en voie lui-même les limites.",
 word:{w:"sagesse",nat:"nom féminin",def:"Qualité de quelqu'un qui juge avec raison, prudence et recul.",ex:"Pour Socrate, la sagesse commence par reconnaître son ignorance.",syn:["discernement","raison","clairvoyance"],q:"Le mot « philosophie » signifie « amour de la ___ ».",o:["sagesse","science","sagacité"],a:0,e:"Philo (aimer) + sophia (la sagesse)."},
 today:"Quand un professeur te répond par une question pour te faire trouver la réponse, il applique la méthode de Socrate. C'est aussi la base de tout bon débat : interroger ses certitudes avant de les défendre.",
 tell:["Socrate n'a jamais rien écrit : tout ce qu'on sait de lui vient surtout de son élève Platon.","Sa méthode s'appelle la maïeutique, « l'art d'accoucher les esprits », en hommage à sa mère sage-femme.","Condamné à mort en 399 av. J.-C., Socrate a refusé de fuir et a bu la ciguë."],
 model:"Socrate est un philosophe d'Athènes du Ve siècle av. J.-C. qui n'a rien écrit : on le connaît grâce à Platon. Sa méthode, la maïeutique, consiste à poser des questions pour faire trouver la vérité. Condamné à mort en 399, il boit la ciguë.",
 check:[["Philosophe d'Athènes",["athènes","athenes","philosoph","grec"]],["Rien écrit, connu par Platon",["platon","écrit","ecrit"]],["Maïeutique ou condamnation",["maïeutique","maieutique","question","ciguë","cigue","condamn","399"]]],
 related:["mythologie","eratosthene"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"column","tags":["Athènes","Ve s. av. J.-C."]},"k":"Remonter le temps","big":"Socrate","v":"Il n'a jamais rien écrit, et pourtant il a changé la façon de penser de tout un continent. Voici Socrate."},
  {"y":"scene","sc":"g_hero","p":{"i":"people","tags":["Agora","Discussions"]},"k":"Sur la place publique","big":"Il parle avec tout le monde","v":"Sur l'agora d'Athènes, Socrate discute avec tout le monde, gratuitement, contrairement aux sophistes qui font payer leurs leçons."},
  {"y":"scene","sc":"g_vs","p":{"a":["Socrate","N'a rien écrit","column"],"b":["Platon","Son élève, écrit tout","book"],"mid":"→"},"k":"Ses traces","big":"Connu grâce à Platon","v":"Socrate n'a laissé aucun texte. On le connaît grâce à son élève Platon, qui le met en scène dans ses dialogues."},
  {"y":"scene","sc":"g_steps","p":{"items":["Poser une question","Révéler une contradiction","Faire trouver la vérité"]},"k":"Sa méthode","big":"La maïeutique","v":"Sa méthode, la maïeutique : poser des questions jusqu'à ce que l'autre trouve lui-même la vérité."},
  {"y":"scene","sc":"g_quote","p":{"t":"Je sais que je ne sais rien.","who":"Socrate, d'après Platon"},"k":"Sa sagesse","big":"Reconnaître son ignorance","v":"Pour Socrate, la vraie sagesse commence quand on reconnaît ce qu'on ignore."},
  {"y":"scene","sc":"g_orbit","p":{"c":"eye","s":"bulb","t":"« Connais-toi toi-même »"},"k":"Delphes","big":"Se connaître","v":"Il reprend la devise du temple de Delphes : « Connais-toi toi-même ». Une vie sans questions ne vaut pas la peine d'être vécue."},
  {"y":"scene","sc":"g_gauge","p":{"v":0.55,"l":"Acquitté","r":"Condamné"},"k":"399 av. J.-C.","big":"Le procès","v":"En 399 avant notre ère, il est accusé de corrompre la jeunesse. Un tribunal de citoyens le condamne à mort."},
  {"y":"scene","sc":"g_hero","p":{"i":"scale","tags":["La ciguë","Respect des lois"]},"k":"Ses derniers instants","big":"Il refuse de fuir","v":"Il refuse de s'enfuir, par respect pour les lois d'Athènes, et boit la ciguë, un poison."},
  {"y":"scene","sc":"g_time","p":{"items":[["−470","Socrate"],["−387","Académie de Platon"],["−343","Aristote et Alexandre"]],"hl":0},"k":"Une chaîne de maîtres","big":"Trois générations","v":"Socrate forme Platon, qui fonde l'Académie. Platon forme Aristote, futur précepteur d'Alexandre le Grand."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Questionner","Douter","Penser par soi-même"],"i":"column"},"k":"À retenir","big":"L'art de questionner","v":"À retenir : questionner, douter, penser par soi-même. L'héritage de Socrate tient en ces trois gestes."}],
 keys:["Socrate (vers 470-399 av. J.-C.) philosophe à Athènes, sur l'agora.","Il n'a rien écrit : on le connaît surtout par Platon.","Sa méthode, la maïeutique, fait découvrir la vérité par des questions.","Condamné à mort en 399 av. J.-C., il boit la ciguë."],
 ex:[
  {t:"qcm",k:"personnages",q:"Grâce à qui connaît-on surtout Socrate ?",o:["Aristote","Platon","Homère"],a:1,e:"Son élève Platon, qui le met en scène dans ses dialogues."},
  {t:"qcm",k:"vocabulaire",q:"Comment s'appelle la méthode de Socrate ?",o:["La maïeutique","La dialectique de Hegel","La rhétorique"],a:0,e:"La maïeutique, l'art de faire accoucher les esprits."},
  {t:"vf",k:"mecanismes",q:"Socrate a écrit de nombreux livres de philosophie.",a:false,e:"Faux : il n'a rien écrit."},
  {t:"qcm",k:"mecanismes",q:"Comment Socrate est-il mort ?",o:["Au combat","En buvant la ciguë","De vieillesse en exil"],a:1,e:"Condamné à mort, il boit la ciguë, un poison."},
  {t:"paires",k:"vocabulaire",q:"Associe chaque mot à sa définition.",pairs:[["Agora","Place publique"],["Maïeutique","Faire trouver par des questions"],["Philosophie","Amour de la sagesse"]],e:"Le vocabulaire grec de base."},
  {t:"ordre",k:"ordre",q:"Remets ces penseurs dans l'ordre chronologique.",items:["Socrate","Platon, son élève","Aristote, élève de Platon"],e:"Le maître, l'élève, puis l'élève de l'élève."},
  {t:"trous",k:"vocabulaire",q:"« Philosophie » signifie « amour de la ___ ».",o:["sagesse","science","solitude"],a:0,e:"La sagesse."},
  {t:"qcm",k:"lieux",q:"Dans quelle cité Socrate a-t-il vécu ?",o:["Sparte","Athènes","Rome"],a:1,e:"À Athènes."}
 ],
 expert:[
  {t:"qcm",k:"personnages",q:"Quel était le métier de la mère de Socrate, qui inspire le nom de sa méthode ?",o:["Sage-femme","Tisserande","Prêtresse"],a:0,e:"Phénarète était sage-femme."},
  {t:"qcm",k:"vocabulaire",q:"Comment appelle-t-on les philosophes grecs qui ont précédé Socrate ?",o:["Les présocratiques","Les sophistes","Les stoïciens"],a:0,e:"Les présocratiques, comme Thalès ou Héraclite."},
  {t:"vf",k:"mecanismes",q:"Les sophistes, contrairement à Socrate, faisaient payer leur enseignement.",a:true,e:"Vrai : ils enseignaient l'art de convaincre contre rémunération."}
 ]},

{id:"mythologie",dir:"passe",tags:["religions","litterature"],epochs:["antiquite"],full:true,
 title:"Les dieux de l'Olympe",hook:"Ces mythes grecs qu'on cite sans le savoir.",
 read:[
  ["Des dieux très humains","Les Grecs de l'Antiquité croyaient en de nombreux dieux. Les douze plus importants vivaient, disait-on, sur le mont Olympe, la plus haute montagne de Grèce. Immortels et puissants, ils avaient pourtant des défauts bien humains : jalousie, colère, ruse, orgueil. Ils se disputaient, tombaient amoureux et se mêlaient sans cesse des affaires des mortels."],
  ["Les principaux Olympiens","Zeus, roi des dieux, maître du ciel et de la foudre ; Héra, son épouse ; Poséidon, dieu de la mer ; Athéna, déesse de la sagesse ; Apollon, dieu des arts et de la lumière ; Aphrodite, déesse de l'amour ; Arès, dieu de la guerre ; Hermès, messager des dieux. Les Romains les ont repris sous d'autres noms : Jupiter, Junon, Neptune, Minerve, Vénus, Mars, Mercure."],
  ["Héros et grands récits","Les mythes racontent aussi des héros : Héraclès et ses douze travaux, Ulysse qui met dix ans à rentrer chez lui après la guerre de Troie, ou Achille, invincible sauf au talon. L'Iliade et l'Odyssée, attribuées au poète Homère vers le VIIIe siècle av. J.-C., en sont les grands récits. Elles comptent parmi les plus anciens textes de la littérature européenne."],
  ["Expliquer le monde","Les mythes servaient à expliquer le monde : Prométhée vole le feu aux dieux pour le donner aux humains et est puni pour cela ; Pandore ouvre une jarre qui libère tous les maux de l'humanité, ne laissant à l'intérieur que l'espérance. Le Titan Atlas, lui, est condamné à porter le ciel sur ses épaules pour l'éternité."],
  ["Des jeux pour Zeus","Les Jeux olympiques antiques n'avaient pas lieu sur le mont Olympe, mais à Olympie, un sanctuaire dédié à Zeus. Selon la tradition, ils commencent en 776 av. J.-C. et reviennent tous les quatre ans : pendant la trêve, les cités grecques cessent de se battre. Pierre de Coubertin s'en inspire pour créer les Jeux modernes, dont la première édition a lieu à Athènes en 1896."],
  ["Toujours dans notre langue","Nous utilisons ces mythes sans le savoir : le « talon d'Achille », la « boîte de Pandore », un « travail de titan », un « cheval de Troie » informatique, être « médusé », la « panique » (du dieu Pan), « narcissique » (de Narcisse). Les planètes portent les noms des dieux romains, et un recueil de cartes s'appelle un atlas."]],
 know:"Les douze Olympiens ont aussi donné leur nom aux Jeux olympiques… indirectement : les Jeux antiques avaient lieu à Olympie, un sanctuaire dédié à Zeus, et non sur le mont Olympe, situé à plusieurs centaines de kilomètres.",
 words:[["Mythe","Récit légendaire qui met en scène des dieux et des héros pour expliquer le monde."],["Olympien","Un des douze grands dieux vivant sur le mont Olympe."],["Épopée","Long poème qui raconte les exploits d'un héros."]],
 more:"Le mot « Titan » désigne les géants divins qui régnaient avant les Olympiens. Zeus les a vaincus, et l'un d'eux, Atlas, a été condamné à porter le ciel sur ses épaules. C'est pourquoi on appelle « atlas » un recueil de cartes.",
 word:{w:"médusé",nat:"adjectif",def:"Tellement surpris qu'on en reste immobile, figé.",ex:"Le public est resté médusé devant le tour de magie.",syn:["stupéfait","pétrifié","sidéré"],q:"Figé par la surprise, comme face au regard de Méduse : on est ___.",o:["médusé","méfiant","mélodieux"],a:0,e:"Méduse transformait en pierre ceux qui croisaient son regard."},
 today:"Les marques (Nike, la déesse de la victoire), les planètes (Mars, Vénus, Jupiter), les missions spatiales (Apollo, Artemis) et des dizaines d'expressions viennent de la mythologie grecque et romaine.",
 tell:["La marque Nike tire son nom de Niké, la déesse grecque de la victoire.","Un recueil de cartes s'appelle un « atlas » à cause du Titan Atlas, condamné à porter le ciel.","Le mot « panique » vient du dieu Pan, dont l'apparition soudaine semait la terreur."],
 model:"Les Grecs croyaient en de nombreux dieux ; les douze principaux vivaient sur le mont Olympe, avec Zeus pour roi. Les mythes racontaient leurs histoires et celles des héros comme Ulysse ou Héraclès. Beaucoup d'expressions viennent de ces récits, comme le talon d'Achille.",
 check:[["Les dieux de l'Olympe, Zeus",["olympe","zeus","dieux","douze"]],["Héros et récits",["ulysse","héraclès","heracles","achille","homère","homere","troie"]],["Des expressions actuelles",["expression","talon","pandore","médusé","meduse","panique","atlas"]]],
 related:["socrate","pyramides"],
 story:[
  {"y":"scene","sc":"g_hero","p":{"i":"bolt","tags":["Olympe","Zeus"]},"k":"Remonter le temps","big":"Les dieux de l'Olympe","v":"Pour les Grecs de l'Antiquité, le monde était gouverné par des dieux très puissants… et très humains."},
  {"y":"scene","sc":"g_count","p":{"pct":100,"i":"column","t":"grands dieux sur le mont Olympe"},"k":"Le panthéon grec","big":"12 Olympiens","v":"Les douze plus grands dieux vivaient, disait-on, sur le mont Olympe, la plus haute montagne de Grèce.","count":12,"suf":" Olympiens"},
  {"y":"scene","sc":"g_cycle","p":{"items":["Zeus : la foudre","Poséidon : la mer","Athéna : la sagesse","Aphrodite : l'amour"],"i":"bolt"},"k":"Qui fait quoi","big":"Chacun son domaine","v":"Zeus règne sur le ciel et la foudre, Poséidon sur la mer, Athéna incarne la sagesse et Aphrodite l'amour."},
  {"y":"scene","sc":"g_vs","p":{"a":["Grec","Zeus, Aphrodite","column"],"b":["Romain","Jupiter, Vénus","crown"],"mid":"="},"k":"Deux noms","big":"Les dieux romains","v":"Les Romains ont repris ces dieux sous d'autres noms : Zeus devient Jupiter, Aphrodite devient Vénus."},
  {"y":"scene","sc":"g_hero","p":{"i":"people","tags":["Ulysse","Héraclès","Achille"]},"k":"Les héros","big":"Des récits épiques","v":"Les mythes racontent aussi des héros : les douze travaux d'Héraclès, ou Ulysse qui met dix ans à rentrer chez lui."},
  {"y":"scene","sc":"g_quote","p":{"t":"Chante, déesse, la colère d'Achille","who":"Homère, premier vers de l'Iliade"},"k":"Homère","big":"L'Iliade","v":"L'Iliade et l'Odyssée, attribuées au poète Homère, comptent parmi les plus anciens textes de la littérature européenne."},
  {"y":"scene","sc":"g_steps","p":{"items":["Prométhée vole le feu","Pandore ouvre la jarre","Il reste l'espérance"]},"k":"Expliquer le monde","big":"Des mythes pour comprendre","v":"Les mythes expliquent le monde : Prométhée vole le feu aux dieux, et Pandore libère tous les maux de l'humanité."},
  {"y":"scene","sc":"g_time","p":{"items":[["−776","Premiers Jeux"],["393","Fin des Jeux"],["1896","Jeux modernes"],["2024","Jeux de Paris"]],"hl":0},"k":"À Olympie","big":"Des jeux pour Zeus","v":"Les Jeux olympiques naissent à Olympie en l'honneur de Zeus, en 776 avant notre ère selon la tradition. Coubertin les fait renaître en 1896."},
  {"y":"scene","sc":"g_cycle","p":{"items":["Talon d'Achille","Boîte de Pandore","Médusé","Panique"],"i":"book"},"k":"Dans notre langue","big":"Des expressions partout","v":"Talon d'Achille, boîte de Pandore, être médusé, la panique : ces mythes vivent encore dans nos mots."},
  {"y":"scene","sc":"g_hero","p":{"i":"bolt","tags":["Mythes","Langue"]},"k":"À retenir","big":"Une mythologie vivante","v":"À retenir : des dieux puissants et très humains, des héros, et des récits qui expliquent le monde, jusque dans notre vocabulaire."}],
 keys:["Douze grands dieux grecs vivaient sur le mont Olympe, avec Zeus pour roi.","Les Romains les ont repris sous d'autres noms : Jupiter, Vénus, Mars…","Héros et épopées : Ulysse, Héraclès, Achille, racontés par Homère.","Beaucoup d'expressions en viennent : talon d'Achille, boîte de Pandore, médusé."],
 ex:[
  {t:"qcm",k:"personnages",q:"Qui est le roi des dieux de l'Olympe ?",o:["Poséidon","Zeus","Apollon"],a:1,e:"Zeus, maître du ciel et de la foudre."},
  {t:"paires",k:"personnages",q:"Associe chaque dieu grec à son nom romain.",pairs:[["Zeus","Jupiter"],["Aphrodite","Vénus"],["Arès","Mars"],["Poséidon","Neptune"]],e:"Les Romains ont adopté les dieux grecs."},
  {t:"vf",k:"lieux",q:"Les Jeux olympiques antiques avaient lieu au sommet du mont Olympe.",a:false,e:"Faux : à Olympie, un sanctuaire de Zeus, loin du mont Olympe."},
  {t:"qcm",k:"vocabulaire",q:"Que désigne le « talon d'Achille » ?",o:["Un point faible","Une course rapide","Une blessure de guerre"],a:0,e:"Achille était invincible, sauf au talon."},
  {t:"qcm",k:"personnages",q:"Qui a volé le feu aux dieux pour le donner aux humains ?",o:["Prométhée","Hermès","Ulysse"],a:0,e:"Prométhée, puni par Zeus."},
  {t:"ordre",k:"ordre",q:"Remets l'histoire d'Ulysse dans l'ordre.",items:["La guerre de Troie","Le cheval de Troie","Le long voyage de retour","Le retour à Ithaque"],e:"La guerre, la ruse du cheval, dix ans d'errance, puis le retour."},
  {t:"trous",k:"vocabulaire",q:"Figé par la surprise, on est ___.",o:["médusé","méfiant","musclé"],a:0,e:"Médusé, comme face au regard de Méduse."},
  {t:"qcm",k:"personnages",q:"À quel poète attribue-t-on l'Iliade et l'Odyssée ?",o:["Homère","Virgile","Sophocle"],a:0,e:"À Homère."}
 ],
 expert:[
  {t:"qcm",k:"vocabulaire",q:"D'où vient le mot « atlas » pour un recueil de cartes ?",o:["Du Titan Atlas, condamné à porter le ciel","D'une ville grecque","D'un cartographe nommé Atlas"],a:0,e:"Le Titan Atlas porte la voûte céleste sur ses épaules."},
  {t:"qcm",k:"mecanismes",q:"Qu'est-il resté au fond de la jarre de Pandore ?",o:["L'espérance","La sagesse","Le feu"],a:0,e:"L'espérance, selon le poète Hésiode."},
  {t:"vf",k:"dates",q:"Ulysse met dix ans à rentrer chez lui, après une guerre de Troie qui a elle-même duré dix ans.",a:true,e:"Vrai, selon les récits homériques."}
 ]}
);

/* =====================================================================
   SEMAINES : 6 leçons par semaine, les mêmes pour tout le monde.
   L'ordre des leçons à l'intérieur d'une semaine s'adapte au profil.
   Nouveau lot : ajouter les leçons (FULL_LESSONS.push(...)), puis
   semaine(6,["id1","id2",…]). Pour compléter une semaine existante :
   semaine(5,["id4","id5","id6"]) ajoute ces leçons à la semaine 5.
   ===================================================================== */
const SEMAINES=[];
function semaine(n,ids){let w=SEMAINES.find(x=>x.n===n);if(!w){w={n,lecons:[]};SEMAINES.push(w);SEMAINES.sort((a,b)=>a.n-b.n)}ids.forEach(id=>{if(!w.lecons.includes(id))w.lecons.push(id)})}
semaine(1,["pyramides","gutenberg","internet","sommeil","effet-serre","ia-generative"]);
semaine(2,["eratosthene","mythologie","revolution-francaise","inflation","biais-cognitifs","artemis"]);
semaine(3,["socrate","impressionnisme","union-europeenne","desinformation","fusion","mars"]);
semaine(4,["victor-hugo","mur-berlin","biodiversite","justice","voiture-electrique","vieillissement"]);
semaine(5,["cinema","jeux-video","rap"]); /* Culture pop : 3 leçons à ajouter avec le lot de janvier */

/* =====================================================================
   DOSSIERS THÉMATIQUES : 1 ou 2 semaines du parcours réunies autour d'un thème.
   À ajouter dans le lot du mois, après les semaines concernées :
   dossier({id:"espace",titre:"L'aventure spatiale",sous:"De Spoutnik à Mars, en 2 semaines.",
            date:"Mars 2027",semaines:[9,10]});
   L'id d'un dossier publié ne change jamais (le badge de chacun y est lié).
   ===================================================================== */
const DOSSIERS=[];
function dossier(o){if(!o||!o.id||DOSSIERS.some(d=>d.id===o.id))return;DOSSIERS.push(Object.assign({sous:"",date:"",semaines:[]},o))}
