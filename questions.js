const bank = [
`4|Que désigne le mot « informatique » dans le cours ?|Le traitement automatique de l’information|La fabrication des ordinateurs|La transmission de la voix|La seule collecte de données|Le terme associe information et automatique.
5|Pour calculer une moyenne, que représentent les notes saisies ?|Des informations élémentaires|Des instructions|Des résultats|Des logiciels|Les notes sont les données de départ du calcul.
5|Dans un calcul de salaire, quel élément est une information de traitement ?|Ajouter les primes au salaire de base|Le montant des primes|Le salaire net obtenu|Le nom de l’employé|Une information de traitement indique une action à effectuer.
6|Qu’est-ce qui caractérise une action composée ?|Elle nécessite une décomposition|Elle produit toujours deux résultats|Elle est immédiatement exécutée en une étape|Elle a une durée infinie|On décompose une action composée en actions élémentaires.
6|Quels éléments décrivent un objet manipulé par une action ?|Nom, type et valeur|Entrée, sortie et écran|Nom, durée et action|Valeur, résultat et programme|Le nom identifie l’objet et sa valeur appartient au domaine défini par son type.
7|Lequel de ces éléments relève du logiciel ?|Un éditeur de texte|Le processeur|La mémoire vive|Le disque dur|Un éditeur est un programme installé sur la machine.
8|Quel périphérique permet de saisir une note ?|Le clavier|L’imprimante|L’écran non tactile|Le haut-parleur|Le clavier fournit une donnée en entrée.
5|Afficher un total déjà calculé correspond à quelle opération ?|La restitution|La collecte|La sauvegarde|Le calcul|Restituer consiste à communiquer le résultat.
5|Quel traitement effectue-t-on en enregistrant un fichier sur disque ?|Une sauvegarde|Une restitution à l’écran|Un calcul|Une saisie au clavier|La sauvegarde conserve l’information pour un usage ultérieur.
6|Quelle propriété limite les valeurs possibles d’un objet ?|Son type|Son nom|Sa valeur actuelle|Son ordre de déclaration|Par exemple, le type booléen limite les valeurs à vrai et faux.
7|Quel élément fait partie du matériel ?|La mémoire RAM|Un navigateur|Un système d’exploitation|Un tableur|La mémoire vive est un composant physique.
8|Dans le schéma du cours, qu’est-ce qui guide le traitement des données par l’ordinateur ?|Le programme|Le résultat|L’imprimante|La souris|Le programme indique les instructions à exécuter.`,
`13|Quel défaut empêche de garantir la fin d’un algorithme ?|Une boucle sans condition de sortie atteignable|Un nom de variable court|Une constante inutilisée|Plusieurs instructions de sortie|Un algorithme doit terminer après un nombre fini d’étapes.
15|Où place-t-on les déclarations ?|Après l’en-tête et avant Début|Après Fin|Entre deux actions|Après la première lecture|Le corps des actions commence à Début, après les déclarations.
16|Quel identificateur respecte les règles du cours ?|Note2|2Note|Note-2|Début|Il faut commencer par une lettre, éviter les caractères spéciaux et les mots réservés.
17|Quel est le type du résultat de x >= 5 pour x entier ?|Booléen|Entier|Réel|Caractère|Une comparaison renvoie vrai ou faux.
18|Quel objet convient pour un taux fixé une fois pour toute l’exécution ?|Une constante|Une instruction Lire|Un compteur de boucle|Un commentaire|Une constante conserve la même valeur pendant toute l’exécution.
21|Si r est réel et n entier, quelle affectation est compatible sans conversion ?|r := n|n := 2.5|n := vrai|r := 'A'|Le domaine des entiers est inclus dans celui des réels.
25|Combien vaut 2 + 3 * 4 ^ 2 ?|50|80|196|26|La puissance donne 16, puis le produit vaut 48 et la somme 50.
25|Combien vaut 23 DIV 5 + 23 MOD 5 ?|7|4|3|8|23 = 4 × 5 + 3. DIV donne le quotient entier 4 et MOD le reste 3.
25|Quelle est la valeur de NON faux ET faux OU vrai ?|Vrai|Faux|0,5|Expression invalide|NON est prioritaire, puis ET, puis OU. On obtient faux OU vrai.
26|Quelle valeur affiche cet algorithme ?~x := 5 ; y := x ; x := x + 2 ; Écrire(y)|5|7|2|12|L’affectation copie 5 dans y. Modifier x ensuite laisse y inchangé.
24|Si x vaut 4, que vaut x après x := 2 * x + 1 ?|9|8|5|4|Le côté droit utilise l’ancienne valeur avant de remplacer x.
27|Que contient b si l’utilisateur saisit 8 puis 3 ?~Lire(a, b) ; a := b + 1|3|8|4|9|La seconde saisie va dans b. Seule a est ensuite modifiée.
29|Que voit-on à l’écran ?~x := 9 ; Écrire('x', x)|x9|99|xx|9x|Le premier x est un texte littéral, le second désigne la valeur de la variable.
30|Quel effet a un commentaire sur le calcul ?|Aucun|Il termine le programme|Il affiche un message|Il déclare une variable|Un commentaire documente le code et ne déclenche aucune action.
25|Quelle est la valeur de 18 DIV 3 * 2 ?|12|3|6|9|À priorité égale, on calcule de gauche à droite. 18 DIV 3 donne 6, puis 6 × 2 donne 12.`,
`35|Que vaut x à la fin ?~x := 7 ; Si x < 5 Alors x := 0 Finsi|7|0|5|Indéfini|La condition est fausse. Sans Sinon, le bloc est simplement ignoré.
37|Quelle valeur est affichée ?~n := 0 ; Si n > 0 Alors Écrire(1) Sinon Écrire(2) Finsi|2|1|0|Aucune|Zéro est exclu par le test strict. La branche Sinon est exécutée.
39|Dans un Cas sans Sinon, que se passe-t-il si aucun domaine ne correspond ?|On continue après Fincas|On exécute le premier bloc|On répète le test|On arrête l’algorithme|Tous les blocs du Cas sont ignorés.
40|Quand le bloc Sinon d’un Cas s’exécute-t-il ?|Si aucun domaine ne correspond|Après chaque domaine|Avant le premier test|Si deux domaines correspondent|Sinon fournit le traitement par défaut.
44|Combien de fois affiche-t-on i ?~Pour i := 3 à 8 Faire Écrire(i) Fait|6|5|8|7|Les bornes sont incluses. On compte 8 − 3 + 1 valeurs.
45|Combien de tours effectue Pour i := 6 à 3 avec le pas croissant du cours ?|0|3|4|1|La valeur de départ dépasse déjà la borne finale.
46|Quelle est la valeur finale de s ?~s := 0 ; Pour i := 1 à 4 Faire s := s + i Fait|10|4|6|24|Les sommes successives sont 1, 3, 6 et 10.
47|Combien de fois le corps est-il exécuté ?~i := 5 ; Tant que i < 5 Faire i := i + 1 Fait|0|1|5|Une infinité de fois|Le premier test est faux et précède le corps de la boucle.
49|Quelle valeur de i provoque la sortie ?~i := 1 ; Tant que i < 10 Faire i := i * 2 Fait|16|8|10|12|Après 2, 4 et 8, on atteint 16. Le test devient faux.
50|Que vaut x à la fin ?~x := 5 ; Répéter x := x + 1 Jusqu’à x >= 5|6|5|7|Boucle infinie|Le corps est exécuté une première fois avant le test.
53|Quelle boucle privilégier pour lire exactement 30 notes ?|Pour|Cas|Si|Un branchement inconditionnel|Pour convient quand le nombre d’itérations est connu.
53|On veut lire au moins une note et recommencer si elle est invalide. Quelle forme convient ?|Répéter Lire(n) Jusqu’à (n >= 0 ET n <= 20)|Répéter Lire(n) Jusqu’à n < 0|Si n = 0 Alors Lire(n) Finsi|Pour i := 1 à 20 Faire Lire(n) Fait|Le test est effectué après la saisie et on sort uniquement pour une note valide.
47|Quelle modification évite la boucle infinie tout en affichant 1, 2, 3 ?~i := 1 ; Tant que i <= 3 Faire Écrire(i) ; … Fait|i := i + 1|i := i - 1|i := 1|i := i * 2|Une incrémentation de 1 parcourt les trois valeurs puis atteint 4.
54|Quel test reconnaît un entier positif pair ?|n MOD 2 = 0|n DIV 2 = 0|n MOD 2 = 1|n DIV 2 = 2|Un nombre pair laisse un reste nul dans la division par 2.
55|À quoi sert un branchement inconditionnel ?|Transférer le contrôle vers une étiquette|Trier les valeurs|Comparer deux variables|Déclarer un compteur|L’exécution reprend à l’emplacement désigné sans test propre au saut.`,
`61|Quelle propriété définit un tableau statique ?|Un nombre fixe d’éléments de même type|Des éléments sans type|Une taille qui change à chaque lecture|Un nom différent pour chaque case|Les éléments partagent un type et un nom, et se distinguent par leur indice.
64|Dans T[1..10], quelle expression désigne la troisième case ?|T[3]|T[2]|T(3)|3[T]|Le premier indice vaut 1. La troisième position porte donc l’indice 3.
65|Combien de cases contient T[4..12] ?|9|8|12|7|Les deux bornes comptent, soit 12 − 4 + 1.
66|Combien de cases contient un tableau indexé par les lettres de A à Z incluses ?|26|25|24|27|Chaque lettre de l’alphabet fournit un indice distinct.
68|Si i vaut 2 et T[3] vaut 8, que vaut T[i+1] + 1 ?|9|8|4|11|L’indice calculé est 3. On ajoute ensuite 1 au contenu 8.
69|Comment remplir T[1..n] avec n saisies dans la notation du cours ?|Pour i := 1 à n Faire Lire(T[i]) Fait|Lire(n)|Pour i := 1 à n Faire Lire(T[1]) Fait|Écrire(T[n])|L’indice doit parcourir toutes les cases à remplir.
71|Que vaut V[4] après le remplissage ?~Pour i := 1 à 5 Faire V[i] := i * i Fait|16|8|4|25|À l’indice 4, on stocke 4 × 4.
68|Si T[1] vaut 2 et T[2] vaut 5, que vaut T[T[1]] ?|5|2|1|7|T[1] fournit l’indice 2. On lit alors T[2].
69|T est déclaré sur [1..50]. Pour n positif, quelle condition garantit un accès valide de 1 à n ?|n <= 50|n >= 50|n <> 50|n MOD 2 = 0|Le dernier indice utilisé ne doit pas dépasser la capacité.
72|Dans M[3,2], que désigne 2 ?|La colonne|La ligne|La valeur de la case|Le nombre total de lignes|Le premier indice indique la ligne et le second la colonne.
74|Combien de valeurs contient M[1..10,1..30] ?|300|40|30|100|Chaque ligne comporte 30 cases, pour 10 lignes.
75|Quelle case est hors limites pour M[1..3,1..5] ?|M[4,2]|M[3,5]|M[2,4]|M[1,1]|L’indice de ligne ne peut pas dépasser 3.
76|Pour lire la deuxième ligne de M[1..4,1..6], quelle boucle convient ?|Pour j := 1 à 6 Faire Lire(M[2,j]) Fait|Pour i := 1 à 4 Faire Lire(M[i,2]) Fait|Pour j := 1 à 4 Faire Lire(M[2,j]) Fait|Pour j := 1 à 6 Faire Lire(M[j,2]) Fait|On fixe la ligne à 2 et on parcourt les six colonnes.
79|Quel ordre obtient-on avec i en boucle externe et j en boucle interne, de 1 à 2, pour Écrire(M[i,j]) ?|M[1,1], M[1,2], M[2,1], M[2,2]|M[1,1], M[2,1], M[1,2], M[2,2]|M[1,1], M[2,2]|M[2,2], M[2,1], M[1,2], M[1,1]|La colonne j varie le plus vite. La première ligne est entièrement parcourue avant la seconde.
80|Que modifie la boucle dans une matrice carrée de taille 3 ?~Pour i := 1 à 3 Faire M[i,i] := 0 Fait|La diagonale principale|Toute la matrice|La première ligne|La dernière colonne|Les deux indices coïncident dans les cases (1,1), (2,2) et (3,3).
83|Où initialiser S à zéro pour calculer la somme de toute une matrice ?|Avant les deux boucles|Au début de chaque ligne|Avant chaque addition|Après les deux boucles|Une seule initialisation conserve les contributions des lignes précédentes.
83|Une matrice a pour lignes (2, 4) et (1, 5). Que donne S := S + M[i,j] sur toutes les cases, avec S initialisé à 0 ?|12|6|7|5|On cumule 2 + 4 + 1 + 5.
83|Que contient S après la dernière ligne si on remet S à zéro au début de chaque ligne avant de sommer ses cases ?|La somme de la dernière ligne|La somme de la première colonne|La somme de toute la matrice|Toujours zéro|Chaque remise à zéro efface la somme des lignes précédentes.`
].flatMap((section,c)=>section.split('\n').map(row=>{
 const [page,prompt,correct,b,d,e,why]=row.split('|')
 return {c,page,prompt,correct,options:[correct,b,d,e],why}
}))
