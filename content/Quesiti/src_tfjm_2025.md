---
title: Tournoi Français des Jeunes Mathématiciens (TFJM²) 2025
tipo: gara
competition: Tournoi Français des Jeunes Mathématiciens (TFJM²) 2025
family: tfjm
year: '2025'
level: TFJM²
description: >-
  Tournoi Français des Jeunes Mathématiciens (TFJM²) 2025: 8 quesiti (Francia).
  Argomenti principali: Combinatoria, Probabilita e statistica, Algebra.
---
<div class="atom-reader" data-gara="Quesiti/src_tfjm_2025"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_probabilita,topic_combinatoria,method_grafi,method_casework,method_ricorsione,skill_modellizzazione,skill_conteggio_sistematico,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="fr"></div>


*Propagation de la bonne humeur parmi les lutins : un entier j est réalisable si, en partant d'un seul lutin de bonne humeur, tous le sont à partir du jour j ; on étudie les ensembles réalisables, puis l'espérance du jour τ pour p dans ]0,1] et k ≥ n−1.*

> 1. Une bonne humeur contagieuse
>
> Au pays des Merveilles, les lutins sont de mauvaise humeur. Un seul lutin parviendra-t-il à tous leur redonner le sourire ?
>
> Le pays des Merveilles, noté $M$, est constitué de $n \ge 3$ lutins, qui peuvent chacun être de bonne ou mauvaise humeur. Chaque paire de lutins est soit amie, soit inconnue. Chaque jour, chaque lutin de bonne humeur sourit simultanément à un certain nombre de ses amis (ce nombre sera précisé dans la suite). Un lutin de mauvaise humeur qui reçoit au moins un sourire devient de bonne humeur, et pourra se mettre à sourire à partir du jour suivant.
>
> En partant d’un lutin $\ell$ donné, on dit qu’un nombre $j \in \mathbb{N}$ est réalisable s’il est possible que tous les lutins deviennent de bonne humeur à partir du $j$-ième jour si, initialement, le lutin $\ell$ est le seul à être de bonne humeur. Par ailleurs, on dit que le nombre $\infty$ est réalisable s’il est possible qu’une situation où tous les lutins sont de bonne humeur n’arrive jamais.
>
> Par exemple, si on suppose que chaque lutin sourit à exactement $1$ de ses amis (n’importe lequel), que le pays des Merveilles $M$ est constitué de $3$ lutins, où un lutin est ami avec les deux autres, et qu’on part du lutin ami aux deux autres, alors tous les nombres entiers supérieurs ou égaux à $2$ sont réalisables. Voir Figure 1.
>
> Figure 1. Un exemple de propagation, qui montre que le nombre $3$ est réalisable. Les disques correspondent aux lutins, ils sont remplis pour les lutins de bonne humeur. Deux lutins sont reliés s’ils sont amis. Les flèches indiquent à quel lutin chacun sourit.
>
> On note $A(M, \ell)$ l’ensemble des nombres réalisables. Dans l’exemple précédent, on a donc $A(M, \ell) = \{\infty, 2, 3, 4, \ldots\}$.
>
> 1. Dans un premier temps, un lutin sourit à exactement deux de ses amis, en priorité aux lutins de mauvaise humeur (c’est-à-dire qu’il ne peut pas sourire à un lutin de bonne humeur s’il ne sourit pas à tous ses amis de mauvaise humeur). Déterminer $A(M, \ell)$ (qu’on notera $A_1(M, \ell)$ pour éviter les ambiguités) si le pays des Merveilles est un reseau d’amitié avec $a \in \mathbb{N}$ lignes et $b \in \mathbb{N}$ colonnes, avec $a, b \ge 2$, comme dans la Figure 2. Dans ce réseau, les sommets représentent les lutins et les arêtes représentent les liens d’amitié. On pourra distinguer les cas suivants :
>
> a) Si le lutin initial $\ell$ a $2$ amis (c’est-à-dire dans un coin) ;
>
> b) Si le lutin initial $\ell$ a $3$ amis (c’est-à-dire sur un côté) ;
>
> c) Si le lutin initial $\ell$ a $4$ amis (c’est-à-dire ni sur un coin ni sur un côté).
>
> Figure 2. Le pays des Merveilles pour la question 1, avec $a = 3$ et $b = 6$.
>
> 2. Quels sont les ensembles $E$ tels qu’il existe une disposition des lutins $M$ et un lutin de départ $\ell \in M$ tels que $A_1(M, \ell) = E$ ?
>
> 3. Quels sont les ensembles $E$ tels qu’il existe une disposition des lutins $M$ telle que l’union sur tous les $\ell \in M$ de $A_1(M, \ell)$ soit égale à $E$ ?
>
> 4. Pour cette question, on remplace la règle de la question 1. par la suivante : un lutin sourit à exactement deux de ses amis, en priorité aux lutins de bonne humeur. On note alors $A_2(M, \ell)$. Reprendre les questions 1. et 2.
>
> Dorénavant, on supprime les règles de la question 1. et de la question 4. On fixe $p \in ]0, 1]$. Si $\ell \in M$ est un lutin de bonne humeur, alors, pour chaque $\ell' \in M$ tel que $\ell$ et $\ell'$ sont amis, $\ell$ fait un sourire à $\ell'$ avec une probabilité $p$. On note $\tau$ la variable aléatoire correspondant au numéro du premier jour où tous les lutins sont de bonne humeur (et $\tau = +\infty$ si ce jour n’existe pas).
>
> 5. Calculer, en fonction de $n$ et $p$, l’espérance de $\tau$ :
>
> a) Si chaque lutin est ami avec tous les autres ;
>
> b) Si les lutins sont numérotés de $1$ à $n$, et que chaque lutin $\ell_k$ a deux amis : les lutins $\ell_{k-1}$ et $\ell_{k+1}$ (les lutins $\ell_1$ et $\ell_n$ sont également amis).
>
> c) Si $n$ est pair et la population des lutins est séparée en deux clans de taille $n/2$, tels que chaque lutin d’un clan est ami avec tous les lutins de l’autre clan, et seulement avec ceux-là. Pour cette question, déterminer également, à $p$ fixé, la limite de l’espérance de $\tau$ quand $n \to \infty$ ;
>
> d) Si $M$ est le pays décrit dans la question 1 (ici, le résultat peut dépendre de $a$, $b$ et du lutin de départ).
>
> 6. On fixe $p \in ]0, 1]$, $n \ge 3$ et $k \ge n - 1$. On considère les pays des Merveilles $M$ avec $n$ lutins, $k$ paires d’amis, et tels que, pour tous lutins $\ell$ et $\ell'$, il existe une chaîne d’amitié qui les relie. Parmi ces pays, que peut valoir, au maximum, l’espérance de $\tau$ :
>
> a) Si $p = 1$ ?
>
> b) Si $0 < p < 1$ et $k = n - 1$ ?
>
> c) Dans le cas général ?
>
> 7. Reprendre la question 6. en remplaçant « maximum » par « minimum ».
>
> 8. Proposer et étudier d’autres pistes de recherche.

**Topic:** [[topic_probabilita|Probabilità]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_grafi|Grafi]], [[method_casework|Casework]], [[method_ricorsione|Ricorsione]]
**Abilita:** [[skill_modellizzazione|Modellizzazione]], [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.


<div class="qlang-split" data-lang="it"></div>


*Il buon umore si propaga tra i folletti: un intero j è realizzabile se, partendo da un solo folletto di buon umore, tutti lo sono a partire dal giorno j; poi il valor medio del giorno τ per p in ]0,1] e k ≥ n−1.*

> 1. Un buon umore contagioso
>
> Nel Paese delle Meraviglie i folletti sono di cattivo umore. Un solo folletto riuscirà a farli sorridere tutti?
>
> Il Paese delle Meraviglie, indicato con $M$, è formato da $n \ge 3$ folletti, ciascuno dei quali può essere di buon o di cattivo umore. Ogni coppia di folletti è o amica o estranea. Ogni giorno, ogni folletto di buon umore sorride contemporaneamente ad alcuni dei suoi amici (il numero è precisato sotto). Un folletto di cattivo umore che riceve almeno un sorriso diventa di buon umore, e potrà sorridere a partire dal giorno successivo.
>
> Partendo da un folletto $\ell$ dato, si dice che un intero $j \in \mathbb{N}$ è realizzabile se è possibile che tutti i folletti siano di buon umore a partire dal giorno $j$, quando all’inizio $\ell$ è l’unico di buon umore. Si dice che il numero $\infty$ è realizzabile se è possibile che una situazione in cui tutti i folletti sono di buon umore non arrivi mai.
>
> Per esempio, si supponga che ogni folletto sorrida a esattamente $1$ dei suoi amici (uno qualunque), che il Paese delle Meraviglie $M$ sia formato da $3$ folletti, di cui uno è amico degli altri due, e che si parta dal folletto amico degli altri due. Allora tutti gli interi maggiori o uguali a $2$ sono realizzabili. Si veda la figura 1.
>
> Figura 1. Un esempio di propagazione, che mostra che il numero $3$ è realizzabile. I dischi sono i folletti, pieni se sono di buon umore. Due folletti sono uniti se sono amici. Le frecce indicano a chi ciascuno sorride.
>
> Si indica con $A(M, \ell)$ l’insieme dei numeri realizzabili. Nell’esempio precedente si ha dunque $A(M, \ell) = \{\infty, 2, 3, 4, \ldots\}$.
>
> 1. Dapprima un folletto sorride a esattamente due dei suoi amici, con priorità ai folletti di cattivo umore (non può sorridere a un folletto di buon umore se non sorride a tutti i suoi amici di cattivo umore). Determinare $A(M, \ell)$ (che si indicherà con $A_1(M, \ell)$, per evitare ambiguità) se il Paese delle Meraviglie è una griglia di amicizie con $a \in \mathbb{N}$ righe e $b \in \mathbb{N}$ colonne, con $a, b \ge 2$, come nella figura 2. I vertici sono i folletti e gli spigoli le amicizie. Distinguere i casi:
>
> a) il folletto iniziale $\ell$ ha $2$ amici (in un angolo);
>
> b) il folletto iniziale $\ell$ ha $3$ amici (su un lato);
>
> c) il folletto iniziale $\ell$ ha $4$ amici (né in un angolo né su un lato).
>
> Figura 2. Il Paese delle Meraviglie per la domanda 1, con $a = 3$ e $b = 6$.
>
> 2. Quali sono gli insiemi $E$ tali che esistano una disposizione $M$ dei folletti e un folletto di partenza $\ell \in M$ con $A_1(M, \ell) = E$?
>
> 3. Quali sono gli insiemi $E$ tali che esista una disposizione $M$ per cui l’unione, su tutti gli $\ell \in M$, degli insiemi $A_1(M, \ell)$ sia uguale a $E$?
>
> 4. In questa domanda si sostituisce la regola della domanda 1 con la seguente: un folletto sorride a esattamente due dei suoi amici, con priorità ai folletti di buon umore. Si indica allora $A_2(M, \ell)$. Riprendere le domande 1 e 2.
>
> D’ora in poi si tolgono le regole delle domande 1 e 4. Si fissa $p \in \, ]0, 1]$. Se $\ell \in M$ è di buon umore, allora per ogni $\ell' \in M$ tale che $\ell$ e $\ell'$ sono amici, $\ell$ sorride a $\ell'$ con probabilità $p$. Sia $\tau$ la variabile aleatoria uguale al numero del primo giorno in cui tutti i folletti sono di buon umore (e $\tau = +\infty$ se quel giorno non esiste).
>
> 5. Calcolare, in funzione di $n$ e di $p$, il valor medio di $\tau$:
>
> a) se ogni folletto è amico di tutti gli altri;
>
> b) se i folletti sono numerati da $1$ a $n$, e ogni folletto $\ell_k$ ha due amici, i folletti $\ell_{k-1}$ e $\ell_{k+1}$ (anche i folletti $\ell_1$ e $\ell_n$ sono amici);
>
> c) se $n$ è pari e i folletti sono divisi in due clan di taglia $n/2$, in modo che ogni folletto di un clan sia amico di tutti i folletti dell’altro clan, e soltanto di quelli. Per questa domanda, a $p$ fissato, determinare anche il limite del valor medio di $\tau$ quando $n \to \infty$;
>
> d) se $M$ è il paese della domanda 1 (qui il risultato può dipendere da $a$, da $b$ e dal folletto di partenza).
>
> 6. Si fissano $p \in \, ]0, 1]$, $n \ge 3$ e $k \ge n - 1$. Si considerano i Paesi delle Meraviglie $M$ con $n$ folletti, $k$ coppie di amici, e tali che per ogni coppia di folletti $\ell$ e $\ell'$ esista una catena di amicizie che li unisce. Tra questi paesi, quanto può valere, al massimo, il valor medio di $\tau$:
>
> a) se $p = 1$?
>
> b) se $0 < p < 1$ e $k = n - 1$?
>
> c) nel caso generale?
>
> 7. Riprendere la domanda 6 sostituendo «massimo» con «minimo».
>
> 8. Proporre e studiare altre piste di ricerca.

![[src_tfjm_2025__q01.png]]

**Topic:** [[topic_probabilita|Probabilità]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_grafi|Grafi]], [[method_casework|Analisi per casi]], [[method_ricorsione|Ricorsione]]
**Abilita:** [[skill_modellizzazione|Modellizzazione]], [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)


<div class="qlang-split" data-lang="en"></div>


*Good mood spreads among lutins: an integer j is realizable if, starting from one lutin in a good mood, all of them are in a good mood from day j onward; then the expectation of the day τ for p in ]0,1] and k ≥ n−1.*

> 1. A contagious good mood
>
> In Wonderland the lutins are in a bad mood. Will a single lutin manage to make them all smile again?
>
> Wonderland, denoted $M$, consists of $n \ge 3$ lutins, each of whom may be in a good or a bad mood. Each pair of lutins is either friends or strangers. Each day, each lutin in a good mood smiles at once at some of his friends (the number is specified below). A lutin in a bad mood who receives at least one smile becomes cheerful, and may start smiling from the next day on.
>
> Starting from a given lutin $\ell$, an integer $j \in \mathbb{N}$ is said to be realizable if it is possible that all the lutins are in a good mood from the $j$-th day onward, when initially $\ell$ is the only one in a good mood. The number $\infty$ is said to be realizable if it is possible that a situation in which every lutin is in a good mood never occurs.
>
> For example, suppose each lutin smiles at exactly $1$ of his friends (any one), that Wonderland $M$ consists of $3$ lutins, one of whom is friends with the other two, and that one starts from the lutin who is friends with the other two. Then every integer greater than or equal to $2$ is realizable. See Figure 1.
>
> Figure 1. An example of propagation, showing that the number $3$ is realizable. Disks are lutins, filled when they are in a good mood. Two lutins are joined if they are friends. Arrows show whom each one smiles at.
>
> Write $A(M, \ell)$ for the set of realizable numbers. In the example above, $A(M, \ell) = \{\infty, 2, 3, 4, \ldots\}$.
>
> 1. At first, a lutin smiles at exactly two of his friends, giving priority to lutins in a bad mood (he may not smile at a lutin in a good mood unless he smiles at all his friends who are in a bad mood). Determine $A(M, \ell)$ (written $A_1(M, \ell)$, to avoid ambiguity) if Wonderland is a friendship grid with $a \in \mathbb{N}$ rows and $b \in \mathbb{N}$ columns, $a, b \ge 2$, as in Figure 2. Vertices are lutins and edges are friendships. Distinguish:
>
> a) the initial lutin $\ell$ has $2$ friends (a corner);
>
> b) the initial lutin $\ell$ has $3$ friends (on a side);
>
> c) the initial lutin $\ell$ has $4$ friends (neither a corner nor a side).
>
> Figure 2. Wonderland for question 1, with $a = 3$ and $b = 6$.
>
> 2. Which sets $E$ are such that there exist an arrangement $M$ of the lutins and a starting lutin $\ell \in M$ with $A_1(M, \ell) = E$?
>
> 3. Which sets $E$ are such that there exists an arrangement $M$ for which the union, over all $\ell \in M$, of the sets $A_1(M, \ell)$ equals $E$?
>
> 4. In this question the rule of question 1 is replaced by the following: a lutin smiles at exactly two of his friends, giving priority to lutins in a good mood. Write $A_2(M, \ell)$. Answer questions 1 and 2 again.
>
> From now on the rules of questions 1 and 4 are dropped. Fix $p \in \, ]0, 1]$. If $\ell \in M$ is in a good mood, then for each $\ell' \in M$ such that $\ell$ and $\ell'$ are friends, $\ell$ smiles at $\ell'$ with probability $p$. Let $\tau$ be the random variable equal to the number of the first day on which every lutin is in a good mood (and $\tau = +\infty$ if that day does not exist).
>
> 5. Compute, as a function of $n$ and $p$, the expectation of $\tau$:
>
> a) if each lutin is friends with all the others;
>
> b) if the lutins are numbered from $1$ to $n$, and each lutin $\ell_k$ has two friends, the lutins $\ell_{k-1}$ and $\ell_{k+1}$ (the lutins $\ell_1$ and $\ell_n$ are friends as well);
>
> c) if $n$ is even and the lutins are split into two clans of size $n/2$, so that each lutin of one clan is friends with every lutin of the other clan, and with no one else. For this question, with $p$ fixed, also find the limit of the expectation of $\tau$ as $n \to \infty$;
>
> d) if $M$ is the country of question 1 (here the result may depend on $a$, $b$ and the starting lutin).
>
> 6. Fix $p \in \, ]0, 1]$, $n \ge 3$ and $k \ge n - 1$. Consider the Wonderlands $M$ with $n$ lutins, $k$ pairs of friends, and such that for any lutins $\ell$ and $\ell'$ there is a chain of friendships joining them. Among these countries, what is the largest possible expectation of $\tau$:
>
> a) if $p = 1$?
>
> b) if $0 < p < 1$ and $k = n - 1$?
>
> c) in the general case?
>
> 7. Answer question 6 again, replacing “maximum” by “minimum”.
>
> 8. Propose and study other lines of research.

![[src_tfjm_2025__q01.png]]

**Topic:** [[topic_probabilita|Probability]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_grafi|Graphs]], [[method_casework|Casework]], [[method_ricorsione|Recursion]]
**Abilita:** [[skill_modellizzazione|Modelling]], [[skill_conteggio_sistematico|Systematic counting]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)



<span class="atom-split" id="q02" data-atom="q02" data-title="Quesito 2" data-tags="topic_combinatoria,topic_algebra,method_conteggio,method_invarianti,method_ricorsione,skill_modellizzazione,skill_manipolazione_algebrica,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="fr"></div>


*L'eau s'écoule vers le bas dans un réseau triangulaire de tubes-toboggans (types I, X, Z), où elle se divise et se rejoint ; déterminez quelles distributions d'entrées/sorties sont réalisables.*

> 2. Drôles de toboggans
>
> Dans un centre de loisirs aquatique, la direction a confié à l’ingénieure Emmy la construction d’une haute tuyauterie de toboggans de hauteur $H \in \mathbb{N}$ mètres. En haut, ses tuyaux présentent $N \geqslant 2$ entrées alignées et numérotées de $1$ à $N$ de même qu’en bas il y a $N$ sorties alignées et numérotées de $1$ à $N$. Pour que ce soit plus amusant, Emmy dispose des tuyaux suivants :
>
> — des tuyaux droits, qu’on nommera tuyaux de type $I$, tels que ce qui rentre en position $K$ sort également en position $K$ ;
>
> — des paires de toboggans voisins qui se croisent sans se rencontrer et échangent leurs sorties, qu’on nommera paire de tuyaux de type $Z$ : c’est-à-dire que ce qui rentre en position $K$ sort en position $K + 1$, et ce qui rentre en position $K + 1$ sort en position $K$ ;
>
> — des paires de toboggans voisins qui fusionnent en un seul puis se séparent, qu’on nommera paire de tuyaux de type $X$ : c’est-à-dire que ce qui rentre en position $K$ s’additionne avec ce qui rentre en position $K + 1$, et le total ressort en proportions égales en $K$ et $K + 1$.
>
> À chaque mètre, Emmy place une rangée composée d’une combinaison de son choix de tels tuyaux.
>
> Figure 3. Une tuyauterie de toboggans de hauteur $H = 3$ avec $N = 5$ entrées. Les quantités d’eau à chaque étage sont indiquées en bleu, et le type de tuyau est indiqué à droite de chaque tuyau ou paire de tuyaux.
>
> Pour le spectacle, on fait entrer une quantité totale de $1$ litre d’eau dans les entrées, selon une répartition à fixer ultérieurement. Ensuite, l’eau descend dans les toboggans en suivant les règles ci-dessus. Enfin, l’eau débouche dans les tuyaux de sortie. On trouvera un exemple sur la figure 3.
>
> 1. Emmy voudrait qu’il sorte de l’eau de tous les toboggans. Pour quelles valeurs de $N$ et $H$ est-il possible de construire des toboggans qui font sortir de l’eau par toutes les sorties si
>
> a) toute l’eau rentre dans un seul tuyau, et Emmy peut choisir dans lequel ;
>
> b) elle fait rentrer la même quantité d’eau dans tous les tuyaux ;
>
> c) toute l’eau rentre dans le tuyau $1$ ;
>
> d) $1/2$ litre d’eau rentre dans le tuyau $1$ et $1/2$ litre d’eau rentre dans le tuyau $N$.
>
> 2. Pour que le spectacle soit grandiose, Emmy voudrait qu’il sorte la même quantité d’eau de tous les toboggans, et ce par toutes les sorties. Pour quelles valeurs de $N$ et $H$ est-il possible de construire des toboggans qui font sortir la même quantité d’eau par toutes les sorties si
>
> a) l’eau rentre dans le tuyau $1$ ;
>
> b) la répartition de l’eau est arbitraire, et la construction du toboggan est indépendante de la répartition. Autrement dit, Emmy souhaite construire une tuyauterie de toboggans telle que, pour tout choix de répartition de l’eau en entrée, la tuyauterie fasse sortir la même quantité d’eau par toutes les sorties.
>
> 3. Pour cette question uniquement, le décor penche légèrement et, en traversant une paire de tuyaux de type $X$, l’eau qui rentre en position $K$ ou $K + 1$ ressort en proportion $P$ dans la position $K$ et $(1 - P)$ dans la position $K + 1$, avec $0 \leqslant P \leqslant 1$. Reprendre la question 2. dans ce cadre.
>
> 4. Emmy choisit que toute l’eau rentre dans le tuyau $1$ uniquement. On appelle spectacle la liste des quantités d’eau $(x_1, \ldots, x_N)$ qui sortent de chaque tuyau, où $x_i$ est la quantité d’eau qui sort du tuyau numéroté $i$. Par exemple, le spectacle correspondant à la figure 1 est : $\left(\frac{3}{8} ; \frac{3}{16} ; \frac{3}{16} ; \frac{1}{8} ; \frac{1}{8}\right)$.
>
> a) En fonction de $N$ et $H$, combien de spectacles différents Emmy peut-elle réaliser ?
>
> b) Emmy a appris qu’un collègue facétieux a décidé de mélanger les entrées juste avant le spectacle, après la construction de la tuyauterie (l’eau pourrait donc rentrer par n’importe quel tuyau, pas nécessairement le $1$). Elle souhaite construire une tuyauterie qui réalise le spectacle qu’elle a choisi, indépendamment du tuyau par lequel son collègue fera rentrer l’eau. Combien de spectacles peut-elle réaliser dans ces conditions, toujours en fonction de $N$ et $H$ ?
>
> c) Suite à une pénurie de matériel, Emmy ne dispose que d’une quantité limitée $M$ de paires de tuyaux de type $X$. En contrepartie, elle peut choisir $H$ aussi grand qu’elle le souhaite, les tuyaux (ou paires de tuyaux) $I$ et $Z$ étant quant à eux disponibles en abondance. Combien de spectacles différents peut-elle réaliser dans ces conditions, en fonction de $M$ et $N$ ? (Heureusement, son collègue a décidé de la laisser tranquille pour cette fois.)
>
> 5. Emmy s’aperçoit que, si les spectateurs sont placés trop loin, ceux-ci ne peuvent pas distinguer deux spectacles qui diffèrent par une quantité d’eau suffisamment petite. Plus précisément, étant donné un $\varepsilon > 0$ fixé, on dit qu’Emmy réalise le spectacle $(x_1, \ldots, x_N)$ en apparence lorsque la quantité d’eau $(y_1, \ldots, y_N)$ qui sort effectivement des tuyaux vérifie $|x_i - y_i| \leqslant \varepsilon$ pour tout $i \in \{1, \ldots, N\}$. On suppose toujours qu’Emmy fait rentrer toute l’eau dans le tuyau $1$.
>
> a) En fonction de $\varepsilon > 0$ et $N$, quels spectacles Emmy peut-elle réaliser en apparence, si elle peut choisir $H$ comme elle le souhaite ?
>
> b) Reprendre le point a) si on fixe également $H$.
>
> 6. Le collègue d’Emmy est de retour pour l’ennuyer. Là encore, il prévoit de mélanger les entrées juste avant le spectacle, mais cette fois-ci, Emmy dispose de nouveaux tuyaux pour l’aider. Plus précisément, elle dispose de tuyaux en $Y$ à gauche, dits de type $\mathcal{Y}$ (respectivement à droite, dits de type $\reflectbox{$\mathcal{Y}$}$), qui rassemblent l’eau rentrant en position $K$ et $K + 1$ pour la faire ressortir entièrement en $K$ (respectivement en $K + 1$). On trouvera une illustration à la figure 4. Combien de spectacles Emmy peut-elle réaliser (de façon exacte) dans ces conditions, en fonction de $N$ et $H$ ?
>
> Figure 4. Portions de tuyauteries avec des tuyaux $\mathcal{Y}$ et $\reflectbox{$\mathcal{Y}$}$.
>
> 7. Proposer et étudier d’autres pistes de recherche.

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_algebra|Algebra]]
**Metodo:** [[method_conteggio|Conteggio]], [[method_invarianti|Invarianti]], [[method_ricorsione|Ricorsione]]
**Abilita:** [[skill_modellizzazione|Modellizzazione]], [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Algebra e Analisi]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.


<div class="qlang-split" data-lang="it"></div>


*L’acqua scende in una tubatura di scivoli di tipi I, Z e X; mezzo litro entra nel tubo 1 e mezzo litro nel tubo N. Quali ripartizioni sono realizzabili.*

> 2. Strani scivoli
>
> In un centro di svago acquatico, la direzione ha affidato all’ingegnera Emmy la costruzione di un’alta tubatura di scivoli di altezza $H \in \mathbb{N}$ metri. In alto, i tubi presentano $N \geqslant 2$ entrate allineate e numerate da $1$ a $N$, e in basso ci sono $N$ uscite allineate e numerate da $1$ a $N$. Perché sia più divertente, Emmy dispone dei tubi seguenti:
>
> — tubi diritti, detti di tipo $I$, tali che ciò che entra in posizione $K$ esce anch’esso in posizione $K$;
>
> — coppie di scivoli vicini che si incrociano senza incontrarsi e si scambiano le uscite, dette coppia di tubi di tipo $Z$: ciò che entra in posizione $K$ esce in posizione $K + 1$, e ciò che entra in posizione $K + 1$ esce in posizione $K$;
>
> — coppie di scivoli vicini che si fondono in uno solo e poi si separano, dette coppia di tubi di tipo $X$: ciò che entra in posizione $K$ si somma a ciò che entra in posizione $K + 1$, e il totale esce in parti uguali in $K$ e in $K + 1$.
>
> A ogni metro, Emmy pone una fila composta da una combinazione a sua scelta di tali tubi.
>
> Figura 3. Una tubatura di scivoli di altezza $H = 3$ con $N = 5$ entrate. Le quantità d’acqua a ogni piano sono indicate in blu, e il tipo di tubo è indicato a destra di ogni tubo o coppia di tubi.
>
> Per lo spettacolo, si fa entrare una quantità totale di $1$ litro d’acqua nelle entrate, secondo una ripartizione da fissare in seguito. Poi l’acqua scende negli scivoli seguendo le regole sopra. Infine l’acqua sbocca nei tubi di uscita. Un esempio è nella figura 3.
>
> 1. Emmy vorrebbe che uscisse acqua da tutti gli scivoli. Per quali valori di $N$ e $H$ è possibile costruire scivoli che fanno uscire acqua da tutte le uscite se
>
> a) tutta l’acqua entra in un solo tubo, e Emmy può scegliere in quale;
>
> b) fa entrare la stessa quantità d’acqua in tutti i tubi;
>
> c) tutta l’acqua entra nel tubo $1$;
>
> d) $1/2$ litro d’acqua entra nel tubo $1$ e $1/2$ litro d’acqua entra nel tubo $N$.
>
> 2. Perché lo spettacolo sia grandioso, Emmy vorrebbe che uscisse la stessa quantità d’acqua da tutti gli scivoli, e questo da tutte le uscite. Per quali valori di $N$ e $H$ è possibile costruire scivoli che fanno uscire la stessa quantità d’acqua da tutte le uscite se
>
> a) l’acqua entra nel tubo $1$;
>
> b) la ripartizione dell’acqua è arbitraria, e la costruzione dello scivolo è indipendente dalla ripartizione. In altre parole, Emmy vuole costruire una tubatura tale che, per ogni scelta della ripartizione in entrata, la tubatura faccia uscire la stessa quantità d’acqua da tutte le uscite.
>
> 3. Solo in questa domanda, la scenografia pende leggermente e, attraversando una coppia di tubi di tipo $X$, l’acqua che entra in posizione $K$ o $K + 1$ esce in proporzione $P$ nella posizione $K$ e $(1 - P)$ nella posizione $K + 1$, con $0 \leqslant P \leqslant 1$. Riprendere la domanda 2 in questo quadro.
>
> 4. Emmy sceglie che tutta l’acqua entri soltanto nel tubo $1$. Si chiama spettacolo la lista delle quantità d’acqua $(x_1, \ldots, x_N)$ che escono da ogni tubo, dove $x_i$ è la quantità d’acqua che esce dal tubo numerato $i$. Per esempio, lo spettacolo corrispondente alla figura 1 è $\left(\frac{3}{8} ; \frac{3}{16} ; \frac{3}{16} ; \frac{1}{8} ; \frac{1}{8}\right)$.
>
> a) In funzione di $N$ e $H$, quanti spettacoli diversi può realizzare Emmy?
>
> b) Emmy ha saputo che un collega faceto ha deciso di mescolare le entrate appena prima dello spettacolo, dopo la costruzione della tubatura (l’acqua potrebbe quindi entrare da un tubo qualunque, non necessariamente l’$1$). Vuole costruire una tubatura che realizzi lo spettacolo che ha scelto, indipendentemente dal tubo da cui il collega farà entrare l’acqua. Quanti spettacoli può realizzare in queste condizioni, sempre in funzione di $N$ e $H$?
>
> c) A seguito di una penuria di materiale, Emmy dispone soltanto di una quantità limitata $M$ di coppie di tubi di tipo $X$. In cambio, può scegliere $H$ grande quanto vuole, i tubi (o le coppie di tubi) $I$ e $Z$ essendo disponibili in abbondanza. Quanti spettacoli diversi può realizzare in queste condizioni, in funzione di $M$ e $N$? (Per fortuna, il collega ha deciso di lasciarla in pace questa volta.)
>
> 5. Emmy si accorge che, se gli spettatori sono troppo lontani, non possono distinguere due spettacoli che differiscono per una quantità d’acqua abbastanza piccola. Più precisamente, dato un $\varepsilon > 0$ fissato, si dice che Emmy realizza lo spettacolo $(x_1, \ldots, x_N)$ in apparenza quando la quantità d’acqua $(y_1, \ldots, y_N)$ che esce effettivamente dai tubi verifica $|x_i - y_i| \leqslant \varepsilon$ per ogni $i \in \{1, \ldots, N\}$. Si suppone sempre che Emmy faccia entrare tutta l’acqua nel tubo $1$.
>
> a) In funzione di $\varepsilon > 0$ e di $N$, quali spettacoli Emmy può realizzare in apparenza, se può scegliere $H$ come vuole?
>
> b) Riprendere il punto a) se si fissa anche $H$.
>
> 6. Il collega di Emmy è tornato per infastidirla. Anche questa volta prevede di mescolare le entrate appena prima dello spettacolo, ma ora Emmy dispone di tubi nuovi. Più precisamente, dispone di tubi a $Y$ a sinistra, detti di tipo $\mathcal{Y}$ (rispettivamente a destra, detti di tipo $\reflectbox{$\mathcal{Y}$}$), che raccolgono l’acqua che entra in posizione $K$ e $K + 1$ per farla uscire interamente in $K$ (rispettivamente in $K + 1$). Un’illustrazione è nella figura 4. Quanti spettacoli Emmy può realizzare (in modo esatto) in queste condizioni, in funzione di $N$ e $H$?
>
> Figura 4. Porzioni di tubature con tubi $\mathcal{Y}$ e $\reflectbox{$\mathcal{Y}$}$.
>
> 7. Proporre e studiare altre piste di ricerca.

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_algebra|Algebra]]
**Metodo:** [[method_conteggio|Conteggio]], [[method_invarianti|Invarianti]], [[method_ricorsione|Ricorsione]]
**Abilita:** [[skill_modellizzazione|Modellizzazione]], [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Algebra e Analisi]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)


<div class="qlang-split" data-lang="en"></div>


*Water flows down a triangular network of toboggan pipes (types I, X, Z) splitting and merging; determine which inflow/outflow distributions are achievable.*

> Problem 2 - Funny toboggans.
> 
> In an aquatic leisure centre, the management entrusted the engineer Emmy with the construction of a tall pipework of toboggans of height $H \in \mathbb{N}$ meters. At the top there are $N \ge 2$ entries aligned and numbered from $1$ to $N$, and at the bottom there will be $N$ outputs aligned and numbered from $1$ to $N$. For each meter, Emmy has at her disposal the following pipes:
> 
> - the straight toboggans, called pipes of type $I$: such a pipe drains the water from input $K$ and re-drains it at output $K$;
> - pairs of neighboring toboggans that cross without meeting and exchange their outputs, called a pair of pipes of type $Z$: such a pipe takes the water in position $K$ and that in position $K + 1$, and re-drains the water of position $K$ into position $K + 1$ and the water of position $K + 1$ into position $K$;
> - pairs of neighboring toboggans where the water in positions $K$ and $K + 1$ re-drains in identical proportions, called a pair of pipes of type $X$: such a pipe takes the water in position $K$ and that in position $K + 1$, and re-drains it into positions $K$ and $K + 1$ in equal proportions (half in $K$ and half in $K + 1$). At each meter, Emmy places a row composed of one combination of her choice of such pipes.
> 
> For the show, she must enter a total quantity of $1$ liter of water into the entries, following a repartition fixed in advance. Then the water descends through the toboggans following the rules above. Finally, the water exits through the output pipes. An example is given in Figure 3. (Figure 3: A pipework of height $H = 3$ with $N = 5$ entries. The quantities of water at each stage are indicated in blue, and the type of pipe is indicated to the right of each pipe or pair of pipes.)
> 
> For the show, Emmy would like the water to come out of all the outputs.
> 
> 1. As a function of $N$ and $H$, is it possible to construct the toboggans so that water comes out of all the outputs if: a) the water enters at a single input, but Emmy can choose which one; b) the water enters in the same quantity at all the inputs; c) the water enters at input $1$; d) $1/2$ liter of water enters at input $1$ and $1/2$ liter enters at input $N$.
> 
> 2. Emmy would like the show to be grandiose: she wants the water to come out in the same quantity from all the outputs. For which values of $N$ and $H$ is it possible to construct the toboggans so that the water comes out in the same quantity from all the outputs if: a) the water enters at input $1$; b) the repartition of the entering water is arbitrary, and the construction of the toboggan is independent of the repartition. Moreover, Emmy would like to construct one pipework such that, for any choice of repartition of the water at the entry, it makes the water come out in the same quantity from all the outputs.
> 
> 3. For this question only, the decor changes slightly: when crossing a pair of pipes of type $X$, the water re-enters in position $K$ in proportion $P$ and in position $K + 1$ in proportion $(1 - P)$, with $0 \le P \le 1$. Repeat question 2 in this frame.
> 
> 4. Emmy chooses to let all the water enter only at input $1$. We call spectacle the list of quantities of water $(x_1, \ldots, x_N)$ that come out of each output. For example, the spectacle corresponding to Figure 3 is $\left(\frac{3}{8}, \frac{3}{16}, \frac{3}{16}, \frac{1}{8}, \frac{1}{8}\right)$. a) As a function of $N$ or $H$, how many different spectacles can Emmy realize? b) Emmy realizes a spectacle she finds very pretty, and decides to mix the entries (the water can enter from whichever input we want), after the construction of the pipework; is it possible to reconstruct a pipework realizing this spectacle, in function of $N$ and $H$?
> 
> 5. Emmy notices that, if the spectators are placed too far away, they cannot tell apart two spectacles that differ by a sufficiently small quantity of water. More precisely, given a fixed $\varepsilon > 0$, one says that Emmy realizes the spectacle $(x_1, \ldots, x_N)$ in appearance when the quantity of water $(y_1, \ldots, y_N)$ that actually comes out of the pipes satisfies $|x_i - y_i| \leqslant \varepsilon$ for every $i \in \{1, \ldots, N\}$. One still assumes that Emmy sends all the water into pipe $1$.
>
> a) As a function of $\varepsilon > 0$ and $N$, which spectacles can Emmy realize in appearance, if she may choose $H$ as she wishes?
>
> b) Answer a) again if $H$ is also fixed.
> 
> 6. Emmy's colleague also wants to realize the show; here again she foresees mixing the entries before the show, but the entries can be partly blocked. She has toboggans of type $Y$ to the left (denoted $\mathcal{Y}$) and to the right (denoted $\mathcal{Y}$), respectively blocking entry $K$ or entry $K + 1$ (see Figure 4, portions of pipework with the pipes $\mathcal{Y}$ and $\mathcal{Y}$). How many spectacles can Emmy realize (exactly) as a function of $N$ and $H$?
> 
> 7. Propose and study other lines of research.

![[src_tfjm_2025__q02.png]]

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_algebra|Algebra]]
**Metodo:** [[method_conteggio|Conteggio]], [[method_invarianti|Invarianti]], [[method_ricorsione|Ricorsione]]
**Abilita:** [[skill_modellizzazione|Modellizzazione]], [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Algebra e Analisi]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.



<span class="atom-split" id="q03" data-atom="q03" data-title="Quesito 3" data-tags="topic_aritmetica,topic_combinatoria,topic_geometria_piana,method_fattorizzazione,method_conteggio,method_congruenze,skill_conteggio_sistematico,skill_riconoscimento_pattern,skill_stima,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="fr"></div>


*Différentes familles de schémas de marquage graduent une assiette ronde à tarte de manière à ce qu’on puisse la découper en morceaux convexes de taille égale ; comparez le nombre de graduations nécessaires.*

> 3. Plats à tarte gradués
>
> Lors d’un tournoi de tartes, différentes familles veulent faire des découpages en parts égales. Chaque famille va fabriquer son propre moule à tarte sur lequel elle va indiquer des graduations qui correspondent aux endroits où il faut découper entre le centre et la graduation pour former des parts égales. C’est-à-dire que pour un nombre $u \in \mathbb{N}^*$, on va faire apparaître $u$ fois un trait avec le numéro $u$ indiqué sur le bord du moule à tarte formant un $u$-gone régulier inscrit dans le cercle.
>
> Bien sûr, un même moule doit pouvoir avoir plusieurs graduations parce que le nombre $u$ de parts de tarte qu’on voudra faire n’est pas toujours le même suivant le nombre de convives. On note alors $N \geqslant 2$ le nombre de numéros de graduations différentes qu’on veut faire apparaître et $S = \{u_1, \cdots, u_N\}$ l’ensemble des numéros qu’on veut faire apparaître. On peut identifier le moule à tarte à un cercle (car on ne veut faire que des tartes rondes) et les graduations à des points de ce cercle.
>
> Par exemple, pour $S = \{1, 2, 3, 4, 6\}$, il est possible d’utiliser $10$ graduations, avec au plus $2$ au même endroit, comme illustré par la figure suivante.
>
> Figure 5. Cercle en bleu, le bord du plat à tarte et ses graduations. En noir, les endroits où il faudra couper en fonction du nombre de parts. En orange, les $u$-gones réguliers pour placer les graduations. Il y a donc $10$ graduations sur le plat à tarte avec au plus $2$ au même endroit sur cet exemple.
>
> 1. On veut $N = 2$ graduations, c’est-à-dire que $S = \{a, b\}$ avec $a, b \in \mathbb{N}^*$ distincts. Quel est le nombre minimal de graduations à mettre sur le plat à tarte afin d’être capable de couper la tarte à la fois en $a$ parts égales ou $b$ parts égales ?
>
> 2. On veut maintenant $N = 3$ graduations, c’est-à-dire que $S = \{a, b, c\}$ avec $a, b, c \in \mathbb{N}^*$ deux à deux distincts. Quel est le nombre minimal de graduations à mettre sur le plat à tarte afin d’être capable de couper la tarte à la fois en $a$ parts égales, $b$ parts égales ou $c$ parts égales ?
>
> Désormais, il y a différentes familles qui s’affrontent dans un tournoi de graduations de moules à tarte. Chaque famille doit choisir $N$ valeurs distinctes à graduer $S = \{u_1, \ldots, u_N\}$.
>
> — La famille Première choisit de graduer les $N$ premiers nombres premiers, soit $S_N^p = \{p_1, p_2, \cdots, p_N\}$.
>
> — La famille Géométrique choisit un entier $a \geqslant 2$ et de graduer les puissances de $a$, soit $S_N^g = \{1, a, a^2, \cdots, a^{N-1}\}$.
>
> — La famille Complète choisit de graduer les $N$ premiers nombres entiers naturels, soit $S_N^c = \{1, 2, \cdots, N\}$.
>
> — La famille Divisée choisit le plus petit entier $\alpha_N$ qui admet exactement $N$ diviseurs $d_{1,\alpha_N}, \ldots, d_{N,\alpha_N}$ et choisit de graduer les $N$ diviseurs de $\alpha_N$, soit $S_N^d = \{d_{1,\alpha_N}, \cdots, d_{N,\alpha_N}\}$.
>
> Par exemple, si $N = 6$, on a :
>
> — $S_6^p = \{2, 3, 5, 7, 11, 13\}$.
>
> — $S_6^g = \{1, 2, 4, 8, 16, 32\}$ pour $a = 2$.
>
> — $S_6^c = \{1, 2, 3, 4, 5, 6\}$.
>
> — $S_6^d = \{1, 2, 3, 4, 6, 12\}$ car $\alpha_6 = 12$.
>
> 3. Les familles choisissent un point initial sur le cercle sur lequel toutes les graduations apparaissent. La famille Première (resp. Géométrique, Complète, Divisée) compte alors le nombre de graduations $G_N^p$ (resp. $G_N^g$, $G_N^c$, $G_N^d$) qui apparaissent sur tout le tour du plat à tarte avec les nombres de $S_N^p$ (resp. $S_N^g$, $S_N^c$, $S_N^d$). Combien y aura-t-il alors de graduations :
>
> a) $G_N^p$ pour la famille Première ;
>
> b) $G_N^g$ pour la famille Géométrique ;
>
> c) $G_N^c$ pour la famille Complète ;
>
> d) $G_N^d$ pour la famille Divisée ?
>
> Donner une valeur exacte ou un encadrement aussi précis que possible de ces valeurs pour les quatre familles.
>
> Les familles cherchent à mettre le moins possible de graduations sur le plat à tarte. Elles se demandent si toutes les faire démarrer à la même origine est vraiment le plus efficace.
>
> 4. Peut-on trouver un exemple d’une famille $S_N^u = \{u_1, \cdots, u_N\}$ pour lequel il est possible de faire mieux quand les graduations ne démarrent pas toutes au même endroit
>
> a) si $N = 3$ ?
>
> b) si $N = 4$ ?
>
> c) pour une autre valeur de $N$ ?
>
> d) Dans ce cas, estimer aussi précisément que possible le nombre $G_{bN}^u$ de graduations qu’on peut mettre en fonction de $N$ et de $S = \{u_1, \ldots, u_N\}$.
>
> 5. Lorsque ce minimum est atteint, pour chacune des quatre familles précédemment décrite, combien doit-on mettre de graduations au même endroit au minimum ?
>
> 6. Existe-t-il un entier $N$ tel que pour $n > N$, l’ordre entre les nombres optimaux de graduations que peuvent mettre les quatre familles $G_{bn}^p$, $G_{bn}^g$, $G_{bn}^c$, $G_{bn}^d$ finit par être toujours le même. Si oui, quel est cet ordre ?
>
> 7. Existe-t-il une suite $(u_n)_{n \in \mathbb{N}^*}$ telle que pour tout $N \in \mathbb{N}^*$, on a $G_{bN}^u \leqslant \min\bigl(G_{bN}^p, G_{bN}^g, G_{bN}^c, G_{bN}^d\bigr)$ ?
>
> 8. Proposer et explorer d’autres pistes de recherche.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_combinatoria|Combinatoria]], [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione]], [[method_conteggio|Conteggio]], [[method_congruenze|Congruenze]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_stima|Stima]], [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Geometria|Geometry]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.


<div class="qlang-split" data-lang="it"></div>


*Diverse famiglie di schemi di marcatura graduano una piastra di torta circolare in modo da poterla tagliare in pezzi convexi di uguale dimensione; confrontano i numeri di graduation necessari.*

> Il problema 3 - piatti di torta graduati.
> 
> Durante un torneo di torte, famiglie diverse vogliono dividere le loro torte in tagli uguali. Ogni famiglia fabbrica il suo modello in modo che sulla targa possa indicare le graduazioni corrispondenti ai tagli; le graduazioni sono posizionate sul bordo (un cerchio) della targa, e una taglia tra due graduazioni deve dare pezzi convexi. Indichiamo $N \ge 2$ il numero di divisioni-numeri distinti che una famiglia desidera laureare. (Cfr. figura 5: in blu, il bordo della tarta e le sue graduazioni; in nero, i punti in cui si deve tagliare a seconda del numero di pezzi; in arancione, i normali $u$-gons utilizzati per posizionare le graduazioni. In questo esempio ci sono $10$ laureati.)
> 
> 1. Vogliamo laureati $N = 2$, cioè $S = \{a, b\}$ con $a, b \in \mathbb{N}^*$ distinto. Qual è il numero minimo di graduazioni sulla tarta per poter tagliare la tarta in parti uguali $a$ o $b$?
> 
> 2. Vogliamo laureati $N = 3$, cioè $S = \{a, b, c\}$ con $a, b, c \in \mathbb{N}^*$ separati in coppia. Qual è il numero minimo di graduazioni per poter tagliare la torta in parti uguali $a$, $b$ o $c$?
> 
> D'ora in poi, quattro famiglie diverse si affrontano. Ogni famiglia deve scegliere $N$ valori distinti per la laurea, $S = \{u_1, \ldots, u_N\}$: - La famiglia Prime sceglie di laurea i primi numeri primi $N$, $S_N^P = \{p_1, p_2, \ldots, p_N\}$. - La famiglia Geometrica sceglie un numero intero $a \ge 2$ e gradua le potenze di $a$, $S_N^G = \{1, a, a^2, \ldots, a^{N-1}\}$. - La famiglia Complete sceglie di graduare i primi numeri naturali $N$, $S_N^C = \{1, 2, \ldots, N\}$. - La famiglia Dividita sceglie il numero intero più piccolo $\alpha_N$ che ammette esattamente $N$ divisori $d_{1,\alpha_N}, \ldots, d_{N,\alpha_N}$, e gradua questi divisori $N$, $S_N^D = \{d_{1,\alpha_N}, \ldots, d_{N,\alpha_N}\}$.
> 
> Per esempio, se $N = 6$: $S_6^P = \{2, 3, 5, 7, 11, 13\}$; $S_6^G = \{1, 2, 4, 8, 16, 32\}$ per $a = 2$; $S_6^C = \{1, 2, 3, 4, 5, 6\}$; $S_6^D = \{1, 2, 3, 4, 6, 12\}$ per $\alpha_6 = 12$.
> 
> 3. Il primo ministro (resp. La famiglia Geometrica, Completa, Divisa conta il numero di laureati $G_N^P$ (resp. $G_N^G$, $G_N^C$, $G_N^D$) che devono apparire sul bordo della tarta. Determinazione: a) $G_N^P$ per la famiglia Prime; b) $G_N^G$ per la famiglia Geometric; c) $G_N^C$ per la famiglia Completa; d) $G_N^D$ per la famiglia Dividita. Indicare un valore esatto o una stima (il più preciso possibile) di questi valori per le quattro famiglie.
> 
> Le famiglie vogliono mettere il minor numero possibile di laureati sul piatto. Non richiedono che tutte le laurea siano partite dalla stessa origine e possono essere inserite in modo efficiente.
> 
> 4. Possiamo dare un esempio di famiglia in cui è possibile inserire meno laurea quando non tutte le laurea iniziano nello stesso punto? a) if $N = 3$? b) if $N = 4$? c) per un altro valore di $N$?
> 
> 5. Quando si raggiunge questo minimo, per ciascuna delle quattro famiglie sopra descritte, quante laureati si metterebbe almeno nello stesso cerchio?
> 
> 6. Esiste un valore $N$ tale che per tutte le $n > N$ l'ordine di ottimizzazione delle laureate poste dalle quattro famiglie $G_N^P, G_N^G, G_N^C, G_N^D$ finisce sempre lo stesso? Se sì, qual è il valore?
> 
> 7. Esiste una sequenza $(u_n)_{n \in \mathbb{N}^*}$ tale che per tutte le $N \in \mathbb{N}^*$, $G_N^C \le \min(G_N^P, G_N^G, G_N^C, G_N^D)$?
> 
> 8. Proporre e esplorare altre linee di ricerca.

![[src_tfjm_2025__q03.png]]

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_combinatoria|Combinatoria]], [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]], [[method_conteggio|Conteggio combinatorio]], [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_stima|Stima e approssimazione]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]], [[Geometria]]


<div class="qlang-split" data-lang="en"></div>


*Different families of marking schemes graduate a circular pie plate so that it can be cut into convex pieces of equal size; compare numbers of graduations needed.*

> Problem 3 - Graduated pie plates.
> 
> During a tournament of pie tarts, different families want to share their pies into equal cuts. Each family fabricates its own mold so that on the plate it can indicate the graduations corresponding to the cuts; the graduations are placed on the border (a circle) of the plate, and a cut between two graduations must give convex pieces. We denote $N \ge 2$ the number of distinct division-numbers a family wishes to graduate. (See Figure 5: in blue, the border of the pie plate and its graduations; in black, the points where one must cut depending on the number of pieces; in orange, the regular $u$-gons used to place the graduations. There are $10$ graduations on this example.)
> 
> 1. We want $N = 2$ graduations, that is $S = \{a, b\}$ with $a, b \in \mathbb{N}^*$ distinct. What is the minimal number of graduations on the pie plate so as to be able to cut the pie into either $a$ equal parts or $b$ equal parts?
> 
> 2. We want $N = 3$ graduations, that is $S = \{a, b, c\}$ with $a, b, c \in \mathbb{N}^*$ pairwise distinct. What is the minimal number of graduations so as to be able to cut the pie into either $a$ equal parts, $b$ equal parts, or $c$ equal parts?
> 
> From now on, four different families confront each other. Each family must choose $N$ distinct values to graduate, $S = \{u_1, \ldots, u_N\}$:
> - The Prime family chooses to graduate the $N$ first prime numbers, $S_N^P = \{p_1, p_2, \ldots, p_N\}$.
> - The Geometric family chooses an integer $a \ge 2$ and graduates the powers of $a$, $S_N^G = \{1, a, a^2, \ldots, a^{N-1}\}$.
> - The Complete family chooses to graduate the $N$ first natural numbers, $S_N^C = \{1, 2, \ldots, N\}$.
> - The Divided family chooses the smallest integer $\alpha_N$ admitting exactly $N$ divisors $d_{1,\alpha_N}, \ldots, d_{N,\alpha_N}$, and graduates these $N$ divisors, $S_N^D = \{d_{1,\alpha_N}, \ldots, d_{N,\alpha_N}\}$.
> 
> For example, if $N = 6$: $S_6^P = \{2, 3, 5, 7, 11, 13\}$; $S_6^G = \{1, 2, 4, 8, 16, 32\}$ for $a = 2$; $S_6^C = \{1, 2, 3, 4, 5, 6\}$; $S_6^D = \{1, 2, 3, 4, 6, 12\}$ for $\alpha_6 = 12$.
> 
> 3. The Prime (resp. Geometric, Complete, Divided) family counts the number of graduations $G_N^P$ (resp. $G_N^G$, $G_N^C$, $G_N^D$) that must appear on the border of the pie plate. Determine: a) $G_N^P$ for the Prime family; b) $G_N^G$ for the Geometric family; c) $G_N^C$ for the Complete family; d) $G_N^D$ for the Divided family. Give an exact value or an estimate (as precise as possible) of these values for the four families.
> 
> The families want to put the least possible number of graduations on the pie plate. They do not require all graduations to start from the same origin and they may place them efficiently.
> 
> 4. Can we give an example of a family $S_N = \{u_1, \ldots, u_N\}$ where it is possible to put fewer graduations when the graduations do not all start at the same point? a) if $N = 3$? b) if $N = 4$? c) for another value of $N$?
> 
> 5. When this minimum is reached, for each of the four families described above, how many graduations would one put on the same circle at minimum?
> 
> 6. Does there exist a value $N$ such that for all $n > N$, the order of optimality of the graduations placed by the four families $G_N^P, G_N^G, G_N^C, G_N^D$ ends up always being the same? If yes, what is that value?
> 
> 7. Does there exist a sequence $(u_n)_{n \in \mathbb{N}^*}$ such that for all $N \in \mathbb{N}^*$, $G_N^C \le \min(G_N^P, G_N^G, G_N^C, G_N^D)$?
> 
> 8. Propose and explore other lines of research.

![[src_tfjm_2025__q03.png]]

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_combinatoria|Combinatoria]], [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione]], [[method_conteggio|Conteggio]], [[method_congruenze|Congruenze]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_stima|Stima]], [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Geometria|Geometry]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_algebra,topic_probabilita,topic_disuguaglianze,method_ricorsione,method_disuguaglianze,method_estremalita,skill_manipolazione_algebrica,skill_stima,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="fr"></div>


*Les envergures des ailes de papillon se transforment par division par deux ou par mise à l'échelle (sélection médiane/maximale, duplication ramifiée) ; étudier si les tailles restent bornées ou croissent, et inférer la loi d'échelle aléatoire.*

> 4. Transformation de papillons
>
> Pour embellir les différents tournois du TFJM$^2$, le comité national d’organisation décide de faire un élevage de $N$ papillons. À l’origine, le papillon numéro $i$ a une envergure égale à $x_i$ centimètres. Chaque jour, certains papillons subissent une transformation qui modifie leur envergure.
>
> 1. Dans cette question uniquement, on suppose que tous les papillons ont une envergure initiale de $1$ cm.
>
> a) Chaque jour, un des papillons d’envergure maximale voit son envergure être divisée par deux. Combien de temps faudra-t-il pour que tous les papillons aient une envergure strictement inférieure à $0{,}5$ cm ? Et pour $0{,}1$ cm ?
>
> b) Supposons que $N$ est impair. Que se passe-t-il si la transformation divise par deux l’envergure d’un des papillons d’envergure médiane ?
>
> 2. Supposons que $N$ est impair. Désormais, on suppose que les transformations alternent :
>
> — La première transformation s’applique à l’un des papillons ayant une envergure médiane, qui perd alors la moitié de son envergure.
>
> — La seconde transformation s’applique à l’un des papillons ayant une envergure médiane, qui gagne alors la moitié de son envergure.
>
> Est-il vrai que, pour tout $M \in \mathbb{R}$, que l’un des papillon va finir par dépasser la taille $M$ ?
>
> 3. Reprendre la question précédente si la seconde transformation multiplie l’envergure du papillon par $2$ à la place.
>
> Nous faisons désormais l’hypothèse que tous les papillons se transforment en même temps.
>
> 4. Chaque jour, chaque papillon se transforme en deux papillons : Le premier hérite de $80\%$ de l’envergure du parent, et le second de $125\%$. Soit $x \in \mathbb{R}_+$. Estimer la proportion de papillons ayant une envergure supérieure à $x$ le $n$-ième jour.
>
> 5. Chaque jour, chaque papillon se transforme en deux papillons, ce qui augmente. Le premier hérite de $80\%$ de l’envergure de son parent, et le second de $125\%$ de l’envergure de son grand-parent. Puisqu’il n’y a pas de grand parent à la première transformation, on supposera que le grand-parent a la même envergure que le parent. Soit $x \in \mathbb{R}_+$. Quelle est la proportion de papillons ayant une envergure strictement supérieure à $x$ le $n$-ème jour ? (On pourra commencer par regarder des valeurs particulières de $x$)
>
> 6. Chaque jour, chaque papillon se transforme en deux papillons. Le pourcentage d’évolution de l’envergure des nouveaux papillons par rapport à leurs parents est tiré aléatoirement selon une loi de probabilité discrète fixée. Peut-on retrouver cette loi de probabilité en observant assez longtemps l’évolution des papillons ?
>
> 7. Proposer et étudier d’autres pistes de recherche.

**Topic:** [[topic_algebra|Algebra]], [[topic_probabilita|Probabilità]], [[topic_disuguaglianze|Disuguaglianze]]
**Metodo:** [[method_ricorsione|Ricorsione]], [[method_disuguaglianze|Disuguaglianze]], [[method_estremalita|Estremalità]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_stima|Stima]], [[skill_modellizzazione|Modellizzazione]]
**Area:** [[Algebra e Analisi]], [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.


<div class="qlang-split" data-lang="it"></div>


*Le aperture alari delle farfalle cambiano dimezzandosi o riscalandosi; si studia se le taglie restano limitate, e se si può ritrovare una legge di scala aleatoria.*

> 4. Trasformazione di farfalle
>
> Per abbellire i vari tornei del TFJM$^2$, il comitato nazionale di organizzazione decide di allevare $N$ farfalle. All’inizio, la farfalla numero $i$ ha apertura alare $x_i$ centimetri. Ogni giorno, alcune farfalle subiscono una trasformazione che modifica la loro apertura.
>
> 1. Solo in questa domanda, si suppone che tutte le farfalle abbiano apertura iniziale di $1$ cm.
>
> a) Ogni giorno, una delle farfalle di apertura massima vede la propria apertura divisa per due. Quanto tempo ci vorrà perché tutte le farfalle abbiano apertura strettamente inferiore a $0{,}5$ cm? E a $0{,}1$ cm?
>
> b) Si supponga che $N$ sia dispari. Che cosa succede se la trasformazione divide per due l’apertura di una delle farfalle di apertura mediana?
>
> 2. Si supponga che $N$ sia dispari. D’ora in poi le trasformazioni si alternano:
>
> — La prima trasformazione si applica a una delle farfalle di apertura mediana, che perde allora la metà della propria apertura.
>
> — La seconda trasformazione si applica a una delle farfalle di apertura mediana, che guadagna allora la metà della propria apertura.
>
> È vero che, per ogni $M \in \mathbb{R}$, una delle farfalle finisce per superare la taglia $M$?
>
> 3. Riprendere la domanda precedente se la seconda trasformazione moltiplica l’apertura per $2$ al posto di quel guadagno.
>
> Si fa ora l’ipotesi che tutte le farfalle si trasformino nello stesso momento.
>
> 4. Ogni giorno, ogni farfalla si trasforma in due farfalle: la prima eredita l’$80\%$ dell’apertura del genitore, e la seconda il $125\%$. Sia $x \in \mathbb{R}_+$. Stimare la proporzione di farfalle con apertura superiore a $x$ il giorno $n$.
>
> 5. Ogni giorno, ogni farfalla si trasforma in due farfalle, il che aumenta. La prima eredita l’$80\%$ dell’apertura del genitore, e la seconda il $125\%$ dell’apertura del nonno. Poiché alla prima trasformazione non c’è un nonno, si suppone che il nonno abbia la stessa apertura del genitore. Sia $x \in \mathbb{R}_+$. Qual è la proporzione di farfalle con apertura strettamente superiore a $x$ il giorno $n$? (Si può cominciare da valori particolari di $x$.)
>
> 6. Ogni giorno, ogni farfalla si trasforma in due farfalle. La percentuale di variazione dell’apertura delle nuove farfalle rispetto ai genitori è estratta a caso secondo una legge di probabilità discreta fissata. Si può ritrovare questa legge osservando le farfalle abbastanza a lungo?
>
> 7. Proporre e studiare altre piste di ricerca.

**Topic:** [[topic_algebra|Algebra]], [[topic_probabilita|Probabilità]], [[topic_disuguaglianze|Disuguaglianze]]
**Metodo:** [[method_ricorsione|Ricorsione]], [[method_disuguaglianze|Disuguaglianze]], [[method_estremalita|Estremalità]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_stima|Stima]], [[skill_modellizzazione|Modellizzazione]]
**Area:** [[Algebra e Analisi]], [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)


<div class="qlang-split" data-lang="en"></div>


*Butterfly wingspans change by halving or by scaling; study whether the sizes stay bounded, and whether a random scaling law can be recovered.*

> 4. Transformation of butterflies
>
> To embellish the various TFJM$^2$ tournaments, the national organising committee decides to breed $N$ butterflies. At the start, butterfly number $i$ has wingspan $x_i$ centimetres. Each day, some butterflies undergo a transformation that changes their wingspan.
>
> 1. In this question only, suppose that all the butterflies have an initial wingspan of $1$ cm.
>
> a) Each day, one of the butterflies of maximal wingspan has its wingspan divided by two. How long will it take until all the butterflies have wingspan strictly less than $0.5$ cm? And until $0.1$ cm?
>
> b) Suppose that $N$ is odd. What happens if the transformation divides by two the wingspan of one of the butterflies of median wingspan?
>
> 2. Suppose that $N$ is odd. From now on the transformations alternate:
>
> — The first transformation applies to one of the butterflies of median wingspan, which then loses half its wingspan.
>
> — The second transformation applies to one of the butterflies of median wingspan, which then gains half its wingspan.
>
> Is it true that, for every $M \in \mathbb{R}$, one of the butterflies eventually exceeds size $M$?
>
> 3. Answer the previous question again if the second transformation multiplies the wingspan by $2$ instead.
>
> One now assumes that all the butterflies transform at the same time.
>
> 4. Each day, each butterfly turns into two butterflies: the first inherits $80\%$ of the parent’s wingspan, and the second $125\%$. Let $x \in \mathbb{R}_+$. Estimate the proportion of butterflies with wingspan greater than $x$ on the $n$-th day.
>
> 5. Each day, each butterfly turns into two butterflies, which increases. The first inherits $80\%$ of its parent’s wingspan, and the second $125\%$ of its grandparent’s wingspan. Since there is no grandparent at the first transformation, one assumes that the grandparent has the same wingspan as the parent. Let $x \in \mathbb{R}_+$. What is the proportion of butterflies with wingspan strictly greater than $x$ on the $n$-th day? (One may begin with particular values of $x$.)
>
> 6. Each day, each butterfly turns into two butterflies. The percentage change in the wingspan of the new butterflies, relative to their parents, is drawn at random according to a fixed discrete probability law. Can one recover this probability law by watching the butterflies long enough?
>
> 7. Propose and study other lines of research.

**Topic:** [[topic_algebra|Algebra]], [[topic_probabilita|Probability]], [[topic_disuguaglianze|Inequalities]]
**Metodo:** [[method_ricorsione|Recursion]], [[method_disuguaglianze|Inequalities]], [[method_estremalita|Extremality]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_stima|Estimation]], [[skill_modellizzazione|Modelling]]
**Area:** [[Algebra e Analisi]], [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)



<span class="atom-split" id="q05" data-atom="q05" data-title="Quesito 5" data-tags="topic_geometria_analitica,topic_geometria_piana,topic_combinatoria,method_coordinate,method_simmetria,method_casework,skill_ragionamento_geometrico,skill_modellizzazione,skill_astrazione"></span>

<div class="qlang-switch" data-default="fr"></div>


*Gerrymandering : déplacer chaque année les chefs-lieux de circonscription à l'intérieur de leur cellule de Voronoï ; caractériser quelles configurations de chefs-lieux sont atteignables sur un disque, dans le plan et en dimensions supérieures.*

> 5. Gerrymandering
>
> Afin de gagner les élections, Elbridge cherche à déplacer les capitales des différents districts vers les emplacements demandés par son parti, en le moins d'années possible.
>
> Soit $P$ une partie du plan, qui représente un pays, et $n \geq 2$. On appelle configuration un choix de $n$ points distincts $A_1, A_2, \ldots, A_n$, qui représentent les capitales des districts où pour une configuration donnée, on découpe $P$ en $n$ parties $D_1, \ldots, D_n$ que l'on appelle des districts : le district $D_i$ est constitué de l'ensemble des points strictement plus proches de $A_i$ que de tous les autres points.
>
> Chaque année, Elbridge peut déplacer, simultanément, chaque capitale $A_i$ vers un nouvel emplacement $A_i' \in D_i$. On dit alors que $(A_1', \ldots, A_n')$ est réalisable à partir de $(A_1, \ldots, A_n)$ en $1$ année. Ensuite le découpage de $P$ en $n$ districts est refait en fonction de cette nouvelle configuration. Plus généralement, on définit, pour une configuration $C'$, le fait d'être réalisable à partir de $C$ comme le fait qu'il existe $a \in \mathbb{N}$ tel que $C'$ soit réalisable à partir de $C$ en $a$ années. Voir Fig. 6.
>
> Figure 6. Exemple où $P$ est l'intérieur d'un rectangle et $n = 3$. La troisième configuration est réalisable à partir de la première en $2$ années (mais pas en $1$ seule).
>
> Dans un premier temps, on se place dans le cas où $P$ est un cercle centré en l'origine. Par conséquent toutes les capitales sont situées à une même distance du centre de $P$.
>
> 1. A partir d'une configuration donnée, quelles configurations sont réalisables ?
>
> 2. On fixe $n$. On part de la configuration $C$ où les capitales forment un polygone régulier centré en l'origine. La configuration où chaque capitale occupe la position symétrique par rapport à l'origine est-elle réalisable ? Si oui, déterminer (aussi précisément que possible), en fonction de $n$, la plus petite valeur de $a$ telle qu'elle soit réalisable en $a$ années.
>
> 3. On fixe $n$ et un demi-cercle $M$ de $P$. Existe-t-il une valeur $a$ telle que, pour toute configuration $C$, il existe une configuration réalisable en $a$ années où toutes les capitales appartiennent à $M$ ? Si oui, déterminer (aussi précisément que possible), en fonction de $n$, la plus petite valeur de $a$ qui convient.
>
> 4. On fixe $n$. Existe-t-il une valeur $a$ telle que, pour toute configuration $C$ et toute configuration $C'$ réalisable à partir de $C$, $C'$ est réalisable en $a$ années à partir de $C$ ? Si oui, déterminer (aussi précisément que possible), en fonction de $n$, la plus petite valeur de $a$ qui convient.
>
> 5. Reprendre les questions précédentes, où $P$ est le plan entier. Dans la question 3, $M$ est un demi-plan.
>
> 6. Généraliser au cas des dimensions supérieures.
>
> 7. Proposer et étudier d'autres pistes de recherche.

**Topic:** [[topic_geometria_analitica|Geometria analitica]], [[topic_geometria_piana|Geometria piana]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_coordinate|Coordinate]], [[method_simmetria|Simmetria]], [[method_casework|Casework]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_modellizzazione|Modellizzazione]], [[skill_astrazione|Astrazione]]
**Area:** [[Geometria]], [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.


<div class="qlang-split" data-lang="it"></div>


*Gerrymandering: spostamento di capitali distrettuali all'interno della loro cella Voronoi ogni anno; caratterizzare quali configurazioni di capitali sono raggiungibili su un disco, piano e dimensioni superiori.*

> Il problema 5 - Gerrymandering.
> 
> Al fine di vincere le elezioni, Elbridge vuole spostare le capitali dei diversi distretti verso posizioni favorevoli al suo partito, nel minor numero di anni possibile.
> 
> Se $P$ è parte del piano che rappresenta un paese, con $n \ge 2$. Chiamiamo una configurazione una scelta di $n$ punti distinti $A_1, A_2, \ldots, A_n$ che rappresentano le capitali dei distretti $n$. Per una data configurazione, tagliamo $P$ in $n$ parti $D_1, \ldots, D_n$ (i distretti): il distretto $D_i$ è costituito dal insieme di punti strettamente più vicini a $A_i$ che a tutti gli altri punti $A_j$.
> 
> Ogni anno, Elbridge può trasferire, contemporaneamente, ogni capitale $A_i$ in una nuova posizione $A_i' \in D_i$. Quindi diciamo che $(A_1', \ldots, A_n')$ è realizzabile da $(A_1, \ldots, A_n)$ in $1$ anno. Poi la partizione di $P$ in distretti $n$ viene rifatta per questa nuova configurazione. Più in generale, diciamo che una configurazione $C'$ è realizzabile da $C$ se esiste $a \in \mathbb{N}$ in modo tale che $C'$ è realizzabile da $C$ in $a$ anni. Cfr. figura 6. (Figura 6: Esempio in cui $P$ è l'interno di un rettangolo e $n = 3$. La terza configurazione è realizzabile a partire dalla prima in $2$ anni, ma non in una sola.)
> 
> In una prima parte, ci mettiamo nel caso in cui $P$ è un cerchio centrato all'origine. Di conseguenza, tutte le capitali sono situate alla stessa distanza dal centro di $P$.
> 
> 1. Da una data configurazione, quali configurazioni sono realizzabili?
> 
> 2. Risparmiare $n$. Partiamo dalla configurazione $C$ dove i capitali formano un poligono regolare centrato all'origine. È realizzabile la configurazione in cui ogni capitale occupa la posizione simmetrica rispetto all'origine? Se sì, determinare (con la massima precisione possibile), come funzione di $n$, il valore più piccolo di $a$ in modo tale che sia realizzabile in $a$ anni.
> 
> 3. Fissare $n$ e un semicircolo $M$ di $P$. Esiste un valore $a$ tale che, per qualsiasi configurazione $C$, esista una configurazione realizzabile in anni $a$ in cui tutti i capitali appartengono a $M$? Se sì, determinare (con la massima precisione possibile), come funzione di $n$, il valore più piccolo di $a$ che funziona.
> 
> 4. Risparmiare $n$. Esiste un valore $a$ tale che, per qualsiasi configurazione $C$ e per qualsiasi configurazione $C'$ realizzabile da $C$, $C'$ sia realizzabile in $a$ anni da $C$? Se sì, determinare (con la massima precisione possibile), come funzione di $n$, il valore più piccolo di $a$ che funziona.
> 
> 5. Riproduci le domande precedenti in cui $P$ è l'intero piano. Nella domanda 3, $M$ è un semiplano.
> 
> 6. Generalizza alle dimensioni superiori.
> 
> 7. Proporre e studiare altre linee di ricerca.

![[src_tfjm_2025__q05.png]]

**Topic:** [[topic_geometria_analitica|Geometria analitica]], [[topic_geometria_piana|Geometria piana]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]], [[method_simmetria|Sfruttamento della simmetria]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_astrazione|Astrazione / generalizzazione]]
**Area:** [[Geometria]], [[Combinatoria, Logica e Probabilita]]


<div class="qlang-split" data-lang="en"></div>


*Gerrymandering: moving district capitals within their Voronoi cell each year; characterize which capital configurations are reachable on a disk, plane, and higher dimensions.*

> Problem 5 - Gerrymandering.
> 
> In order to win the elections, Elbridge wants to move the capitals of the different districts toward positions favorable to his party, in the fewest years possible.
> 
> Let $P$ be a part of the plane representing a country, with $n \ge 2$. We call a configuration a choice of $n$ distinct points $A_1, A_2, \ldots, A_n$ representing the capitals of the $n$ districts. For a given configuration, we cut $P$ into $n$ parts $D_1, \ldots, D_n$ (the districts): district $D_i$ consists of the set of points strictly closer to $A_i$ than to all the other points $A_j$.
> 
> Each year, Elbridge can move, simultaneously, each capital $A_i$ to a new location $A_i' \in D_i$. We then say that $(A_1', \ldots, A_n')$ is realizable from $(A_1, \ldots, A_n)$ in $1$ year. Then the partition of $P$ into $n$ districts is redone for this new configuration. More generally, we say a configuration $C'$ is realizable from $C$ if there exists $a \in \mathbb{N}$ such that $C'$ is realizable from $C$ in $a$ years. See Figure 6. (Figure 6: Example where $P$ is the interior of a rectangle and $n = 3$. The third configuration is realizable from the first in $2$ years, but not in a single one.)
> 
> In a first part, we place ourselves in the case where $P$ is a circle centered at the origin. Consequently all the capitals are situated at the same distance from the center of $P$.
> 
> 1. From a given configuration, which configurations are realizable?
> 
> 2. Fix $n$. Start from the configuration $C$ where the capitals form a regular polygon centered at the origin. Is the configuration where each capital occupies the position symmetric with respect to the origin realizable? If yes, determine (as precisely as possible), as a function of $n$, the smallest value of $a$ such that it is realizable in $a$ years.
> 
> 3. Fix $n$ and a half-circle $M$ of $P$. Does there exist a value $a$ such that, for any configuration $C$, there exists a configuration realizable in $a$ years in which all the capitals belong to $M$? If yes, determine (as precisely as possible), as a function of $n$, the smallest value of $a$ that works.
> 
> 4. Fix $n$. Does there exist a value $a$ such that, for any configuration $C$ and any configuration $C'$ realizable from $C$, $C'$ is realizable in $a$ years from $C$? If yes, determine (as precisely as possible), as a function of $n$, the smallest value of $a$ that works.
> 
> 5. Reproduce the previous questions where $P$ is the whole plane. In question 3, $M$ is a half-plane.
> 
> 6. Generalize to higher dimensions.
> 
> 7. Propose and study other lines of research.

![[src_tfjm_2025__q05.png]]

**Topic:** [[topic_geometria_analitica|Geometria analitica]], [[topic_geometria_piana|Geometria piana]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_coordinate|Coordinate]], [[method_simmetria|Simmetria]], [[method_casework|Casework]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_modellizzazione|Modellizzazione]], [[skill_astrazione|Astrazione]]
**Area:** [[Geometria]], [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.



<span class="atom-split" id="q06" data-atom="q06" data-title="Quesito 6" data-tags="topic_algebra,topic_combinatoria,topic_probabilita,method_ricorsione,method_disuguaglianze,method_casework,skill_modellizzazione,skill_stima,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="fr"></div>


*Optimisation de l'espacement entre les arrêts de bus sur une ligne où la vitesse des bus diminue avec le nombre de passagers V_k = V_0/(1+ln(k+1)) ; minimiser le regroupement des bus et le temps de trajet au moyen de stratégies de maintien en station et de desserte par sauts d'arrêts.*

> 6. Le cauchemar de la ligne 20-25
>
> Dans une contrée lointaine, les conditions de trafic se sont considérablement dégradées sur la ligne de bus 20-25, qui relie une importante gare ferroviaire à la cité universitaire, au grand dam des étudiants. On assiste notamment à des scènes spectaculaires où un bus est tellement bondé qu'il ralentit d'arrêt en arrêt, pour finir par se faire rattraper par celui qui le suit, avec parfois trois bus consécutifs se suivant à la queue leu leu. Face à ce problème, la société des transports TRAP a mandaté Antoine pour effectuer une analyse d'efficacité et proposer des pistes d'amélioration. La situation étant plutôt complexe (c'est le moins qu'on puisse dire !), Antoine décide de travailler sur un modèle simplifié. Il considère la ligne 20-25 comme une ligne droite, avec le dépôt situé en $0$, puis un arrêt en chaque entier $n \geqslant 1$ (le dépôt n'est donc pas considéré comme un arrêt). Après quelques observations, il lui apparaît que les bus se déplacent à une vitesse moyenne initiale $V_0$, mais que leur vitesse moyenne diminue à mesure qu'ils chargent des passagers. Antoine observe que la vitesse moyenne d'un bus contenant $k$ passagers (le chauffeur ne compte pas comme un passager) est donnée par
>
> $$(1) \quad V_k = \frac{V_0}{1 + \ln(k + 1)}.$$
>
> (Antoine considère que les bus se déplacent constamment à leur vitesse moyenne, et le temps passé aux arrêts est compris dans cette vitesse moyenne. Autrement dit, il fait comme si les bus se déplaçaient constamment à vitesse $V_k$, et lorsqu'ils atteignent un arrêt, ils embarquent tous les passagers qui s'y trouvent et changent de vitesse instantanément.) On suppose que les passagers ne descendent jamais, sauf lorsqu'ils arrivent à un terminus.
>
> Les bus ne peuvent pas se dépasser : lorsqu'un bus rattrape son prédécesseur, il le suit à la même vitesse que lui (y compris si cela implique de rouler à une vitesse inférieure à sa vitesse moyenne), et en arrivant à un arrêt, les passagers sont répartis équitablement entre les bus (s'il devait y avoir plus de bus que de passagers, en supposant qu'il y a $N$ passagers, chacun des $N$ bus les moins remplis recevrait un passager). Si deux bus ont le même nombre de passagers, on commencera par remplir le bus qui est arrivé en premier. Par ailleurs, on suppose que les bus ont une capacité de transport infinie. Aussi, on suppose que les bus partent vides du dépôt.
>
> 1. Dans un premier temps, Antoine s'intéresse à ce qui se produit aux heures de pointe. Il considère qu'il y a $N$ passagers à chaque arrêt, et que ceux-ci ne se remplissent pas par la suite. Deux bus quittent le dépôt, le premier au temps $t = 0$, le second démarrant quand le premier arrive au premier arrêt. Finissent-ils par se rattraper ?
>
> 2. Antoine se demande à présent ce qui se passe lorsque la journée commence, et que les arrêts se remplissent progressivement. Il considère donc toujours deux bus, un démarrant au temps $t = 0$, et le suivant démarrant quand le premier arrive au premier arrêt. Au temps $t = 0$, les arrêts sont tous vides, et se remplissent à un taux constant de $\rho$ passagers par unité de temps. Lorsqu'un bus arrive à un arrêt, il récupère tous les passagers qui y sont arrivés depuis le passage du bus précédent, soit $\rho$ multiplié par le temps écoulé (on permet un nombre non entier de passagers, pour simplifier la modélisation).
>
> a) Les deux bus finissent-ils par se rattraper ?
>
> b) Que se passe-t-il dans le cas où on fait démarrer $m$ bus, le premier au temps $t = 0$, chaque bus suivant démarrant lorsque celui qui est parti juste avant lui a atteint le premier arrêt ?
>
> 3. Antoine étant bien conscient que la modélisation qui précède ne tient pas compte des petits aléas de la circulation ou des afflux imprévus de passagers, il souhaite désormais les inclure. Il considère donc les variantes suivantes.
>
> a) Au temps $t = T$, le bus de tête est immobilisé pendant un intervalle de temps de $\frac{1}{10}$ en raison d'un embouteillage, avant de reprendre à vitesse normale.
>
> b) Au temps $t = T$, une quantité $q$ de passagers arrive à l'arrêt situé en $n = 10$ en plus du remplissage normal.
>
> Toujours dans le cas de deux bus séparés d'une unité de temps, évaluer l'impact des deux perturbations ci-dessus sur la suite de leur parcours. (On discutera les résultats en fonction de $T$ et $q$.)
>
> 4. Antoine souhaite à présent concevoir une stratégie pour retenir les bus aux heures de pointe, afin d'éviter qu'ils ne se rattrapent. On suppose donc à présent que, lorsqu'ils arrivent aux arrêts (et uniquement à ce moment), les bus peuvent s'arrêter et attendre un temps arbitraire avant de repartir à leur vitesse normale. Une stratégie est une façon pour le conducteur du bus de décider, en connaissance de la position de tous les bus, du nombre de passagers qu'ils transportent et du nombre de passagers à chaque arrêt, du temps à attendre lorsqu'ils arrivent à un arrêt. Pour ajouter davantage de réalisme à son modèle, Antoine souhaite également tenir compte du fait que les bus font plusieurs rotations sur le même trajet. Il considère donc que la ligne se termine à l'arrêt $n = 20$, considéré comme le dépôt de fin de ligne. Il n'y a aucun passager à cet arrêt, lorsqu'un bus l'atteint, il se vide de tous ses passagers, et repart dans l'autre sens. Il effectue ensuite des allers et retours sur le trajet, et à chaque fois qu'il atteint le dépôt en $n = 0$ ou en $n = 20$, il dépose tous ses passagers et repart dans l'autre sens. Il considère également qu'au temps $t = 0$, il y a $N$ passagers à chaque arrêt et dans chaque sens, et qu'ensuite, les arrêts continuent à se remplir à un taux de $\rho$ passagers par unité de temps.
>
> On suppose que deux bus circulent sur la ligne, partant tous deux du dépôt en $n = 0$, le premier au temps $t = 0$, le second lorsque le précédent atteint le premier arrêt.
>
> a) Existe-il une stratégie pour retenir les bus aux arrêts de façon à éviter qu'ils ne se rattrapent ?
>
> b) Que se passe-t-il dans le cas de $m$ bus, chaque bus après le premier partant lorsque le précédent a atteint le premier arrêt ?
>
> Discuter de l'optimalité d'une éventuelle stratégie par rapport au temps de parcours voyageur (c'est-à-dire qu'on cherche à minimiser le temps écoulé entre l'arrivée d'un passager à un arrêt, et le moment où le bus le dépose au terminus).
>
> 5. Antoine cherche à explorer une dernière idée pour améliorer le temps de parcours voyageur. On se place à nouveau dans le cadre de la question 2, avec deux bus circulant, et où les arrêts sont initialement vides et se remplissent progressivement. On suppose qu'il y a une infinité dénombrable d'arrêts indexés par les entiers naturels. Antoine propose que le premier bus desserve uniquement les arrêts impairs, et le second uniquement les arrêts pairs.
>
> a) Cette stratégie présente-t-elle un gain en terme de temps de parcours voyageur ? Le quantifier aussi précisément que possible.
>
> b) Pour pousser son idée encore plus loin, Antoine suppose à présent qu'un bus démarre à chaque temps $t$ entier, et que les bus parcourent les arrêts de $k$ en $k$. Plus précisément, le premier bus dessert les arrêts multiples de $k$, le suivant les arrêts multiples de $k$ plus $1$, et ainsi de suite. Après $k$ bus, le schéma se répète : le $(k + 1)$-ème bus dessert les arrêts multiples de $k$, le $(k + 2)$-ème bus dessert les arrêts multiples de $k$ plus $1$, et ainsi de suite. Quantifier le gain éventuel en termes de temps de parcours voyageur, et examiner ce qui se produit lorsque $k \to +\infty$.
>
> c) Antoine décide de pousser son idée encore plus loin, et d'ajouter des arrêts, pour répartir les voyageurs sur davantage d'arrêts. Il suppose donc qu'il y a à présent un arrêt en $\frac{n}{k}$ pour chaque entier $n \geqslant 1$, et que les voyageurs arrivent aux arrêts à un taux de $\frac{\rho}{k}$ passagers par unité de temps. On considère toujours qu'un bus quitte le dépôt à chaque unité de temps. Quantifier l'impact de ce changement sur le temps de parcours voyageur, à la fois dans le cas où chaque bus dessert tous les arrêts et dans le cas où les bus desservent les arrêts de $k$ en $k$. On s'intéressera particulièrement à ce qui se produit à la limite lorsque $k \to +\infty$.
>
> 6. Proposer et étudier d'autres pistes de recherche.

**Topic:** [[topic_algebra|Algebra]], [[topic_combinatoria|Combinatoria]], [[topic_probabilita|Probabilità]]
**Metodo:** [[method_ricorsione|Ricorsione]], [[method_disuguaglianze|Disuguaglianze]], [[method_casework|Casework]]
**Abilita:** [[skill_modellizzazione|Modellizzazione]], [[skill_stima|Stima]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]], [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.


<div class="qlang-split" data-lang="it"></div>

*Ottimizzare la spaziatura delle fermate su una linea di autobus in cui la velocità diminuisce con il numero di passeggeri secondo V_k = V_0/(1+ln(k+1)); minimizzare l'accodamento e il tempo di viaggio con strategie di attesa o di salto della fermata.*
> Problema 6 - Il incubo della linea 20-25.
> 
> In un paese lontano, le condizioni del traffico sono notevolmente degradate sulla linea di autobus 20-25, che collega un importante cancello ferroviario al campus universitario, a grande disgusto degli studenti. In particolare si assistono a spettacolari scene in cui un autobus è così affollato che rallenta e si ferma, solo per essere catturato dal bus che lo segue, a volte con tre autobus consecutivi in coda uno dietro l'altro. Di fronte a questo problema, la società di trasporto TRAIP ha incaricato Antoine di effettuare un'analisi dell'efficienza e di proporre miglioramenti. Essendo la situazione piuttosto complessa, Antoine decide di lavorare su un modello semplificato. Egli considera la linea 20-25 come una linea retta, con il deposito situato a $0$, quindi un stop a ogni numero intero $n \ge 1$ (il deposito non è quindi considerato un stop). Dopo alcune osservazioni, gli appare che gli autobus si muovono a una velocità media iniziale $V_0$, ma che la loro velocità media diminuisce con il carico dei passeggeri. Antoine osserva che la velocità media di un autobus contenente $k$ passeggeri (il conducente non conta come passeggero) è data dalla formula
> 
> $(1) \quad V_k = \frac{V_0}{1 + \ln(k + 1)}.$
> 
> (Antoine ritiene che gli autobus si muovano costantemente alla loro velocità media, e il tempo trascorso nelle fermate è incluso in questa velocità media. In altre parole, si comporta come se gli autobus si muovessero costantemente a velocità $V_k$, e quando raggiungono una fermata imbarcano tutti i passeggeri lì e cambiano velocità istantaneamente.)
> 
> Gli autobus non possono superare; quando un autobus raggiunge un predecessore, lo segue alla stessa velocità (anche se questo significa viaggiare più lentamente della sua velocità media), e all'arrivo alla fermata, i passeggeri sono distribuiti in modo equo tra gli autobus (se ci fossero più autobus dei passeggeri, supponiamo di riempire prima l'autobus che è arrivato prima). Inoltre, supponiamo che gli autobus abbiano una capacità di trasporto infinita.
> 
> 1. Innanzitutto, Antoine si interessa di quello che accade nelle ore di punta. Egli ritiene che ci siano $N$ passeggeri in ogni fermata. Due autobus usciranno dal deposito, il primo all'orario $t = 0$, il secondo partendo quando il primo raggiungerà la prima fermata. Si incastrano a vicenda?
> 
> 2. Antoine si chiede cosa succede quando inizia la giornata e gli autobus lasciano il deposito vuoto. a) I due autobus si raggiungono? b) Che cosa succede nel caso in cui gli autobus partono in un blocco, il primo al tempo $t = 0$, ogni autobus successivo partendo quando quello che è partito prima di raggiungere la prima fermata?
> 
> 3. Antoine, ben consapevole del fatto che il modello precedente non tiene conto di piccoli pericoli stradali o di un'inattesa ondata di passeggeri, desidera ora includerli. Egli considera le seguenti varianti. a) All'ora $t = T$, l'autobus principale è immobilizzato per un intervallo di tempo $\frac{1}{10}$ a causa di un ingorghi, prima di riprendere la velocità normale. b) Al momento $t = T$, una quantità $q$ di passeggeri arriva alla fermata situata a $n = 10$, oltre al normale riempimento. Sempre nel caso dei due autobus separati da un'unità di tempo, valutare l'impatto delle due perturbazioni di cui sopra sul resto del loro viaggio. (Discutere i risultati come funzione di $T$ e $q$.)
> 
> 4. Antoine ora desidera progettare una strategia per trattenere gli autobus alle fermate all'ora di punta, per evitare che si raggiungano. Ora supponiamo che, quando arrivano alle fermate (e solo allora), gli autobus possano fermarsi e aspettare un tempo arbitrario prima di riprendere la loro velocità normale. Una strategia è una funzione che, conoscendo la posizione di tutti gli autobus, il numero di passeggeri che trasportano e il numero di passeggeri a ogni fermata, indica a ogni autobus l'ora di attesa quando arriva alla fermata. Per aggiungere più realismo, Antoine ritiene che la linea finisca alla fermata $n = 20$, considerata come il deposito alla fine della linea; non ci sono passeggeri a questa fermata. Quando un autobus si ferma a $n = 20$, scende tutti i suoi passeggeri e parte nell'altra direzione, raccogliendo tutti i passeggeri che lo desiderano. Supponiamo che le fermate continuino a riempire a un ritmo costante di $\rho$ passeggeri per unità di tempo. Supponiamo che due autobus circolino sulla linea, entrambi lasciano il deposito a $n = 0$, il primo a tempo $t = 0$, il secondo quando il predecessore raggiunge la prima fermata. a) Esiste una strategia per trattenere gli autobus alle fermate in modo da evitare che si attraversino? b) Che succede nel caso degli autobus $m$, ogni autobus dopo la prima partenza quando il predecessore ha raggiunto la prima fermata?
> 
> 5. Antoine vuole esplorare un'ultima idea per migliorare il tempo di viaggio dei passeggeri. Ci riportiamo nel quadro della domanda 2, con due autobus in circolazione, dove le fermate sono inizialmente vuote e si riempiono progressivamente. Supponiamo che ci sia un insieme contabile infinito di fermate indicizzate dai numeri naturali. Antoine suppone che il primo autobus serva solo le fermate rare, e il secondo solo le fermate pari. a) Questa strategia presenta un guadagno in termini di tempo di viaggio dei passeggeri? Quantificalo il più precisamente possibile. b) Per far proseguire la sua idea, Antoine suppone ora che un autobus partisca a ogni orario intero $t$, e che gli autobus servano le fermate in passi $k$. Più precisamente, il primo autobus serve i multipli di $k$, il successivo serve i multipli di $k$ più $1$, e così via. Dopo gli autobus $k$, lo schema si ripete: il bus $(k+1)$-th serve i multipli di $k$, il $(k+2)$-th serve i multipli di $k$ più $1$, e così via. Quantificare l'eventuale guadagno nel tempo di viaggio dei passeggeri e esaminare ciò che accade come $k \to +\infty$. c) Antoine decide di spingere ancora di più la sua idea, aggiungendo più fermate per diffondere i passeggeri su più fermate. Egli suppone che ci sia ora una fermata a $\frac{n}{k}$ per ogni numero intero $n \ge 1$, e che i viaggiatori arrivano alle fermate a un tasso di $\frac{\rho}{k}$ passeggeri per unità di tempo. Consideriamo sempre che un autobus lascia il deposito a ogni unità di tempo. Siamo particolarmente interessati a ciò che accade nel limite di $k \to +\infty$.
> 
> 6. Proporre e studiare altre linee di ricerca.

![[src_tfjm_2025__q06.png]]

**Topic:** [[topic_algebra|Algebra]], [[topic_combinatoria|Combinatoria]], [[topic_probabilita|Probabilita e statistica]]
**Metodo:** [[method_ricorsione|Ricorsione]], [[method_disuguaglianze|Disuguaglianze classiche]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_stima|Stima e approssimazione]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]], [[Combinatoria, Logica e Probabilita]]


<div class="qlang-split" data-lang="en"></div>


*Optimizing bus stop spacing on a line where bus speed decreases with passenger count V_k = V_0/(1+ln(k+1)); minimize bunching and travel time with holding/skip-stop strategies.*

> Problem 6 - The nightmare of the 20-25 line.
> 
> In a far country, traffic conditions are considerably degraded on bus line 20-25, which links an important railway gateway to the university campus, to the great displeasure of the students. In particular one witnesses spectacular scenes where a bus is so crowded that it slows down and stops, only to be caught up by the bus following it, sometimes with three consecutive buses queuing one behind another. Faced with this problem, the transport company TRAIP has tasked Antoine with carrying out an efficiency analysis and proposing improvements. The situation being rather complex, Antoine decides to work on a simplified model. He considers line 20-25 as a straight line, with the depot located at $0$, then a stop at each integer $n \ge 1$ (the depot is thus not considered a stop). After some observations, it appears to him that the buses move at an initial average speed $V_0$, but that their average speed decreases as they load passengers. Antoine observes that the average speed of a bus containing $k$ passengers (the driver does not count as a passenger) is given by the formula
> 
> $(1) \quad V_k = \frac{V_0}{1 + \ln(k + 1)}.$
> 
> (Antoine considers that the buses move constantly at their average speed, and the time spent at stops is included in this average speed. In other words, he acts as if the buses moved constantly at speed $V_k$, and when they reach a stop they board all the passengers there and change speed instantaneously.) We suppose passengers never get off, except when arriving at a terminus.
> 
> The buses cannot overtake; when a bus catches up to a predecessor, it follows it at the same speed (even if this means traveling slower than its average speed), and on arriving at a stop, the passengers are distributed equitably between the buses (if there were to be more buses than passengers, we suppose we fill first the bus that arrived first). Moreover, we suppose the buses have infinite transport capacity.
> 
> 1. First, Antoine is interested in what happens at rush hour. He considers that there are $N$ passengers at each stop. Two buses leave the depot, the first at time $t = 0$, the second starting when the first reaches the first stop. Do they end up catching each other?
> 
> 2. Antoine wonders what happens when the day begins and the buses leave the depot empty. a) Do the two buses end up catching each other? b) What happens in the case where the buses start in a block, the first at time $t = 0$, each following bus starting when the one that left before it reached the first stop?
> 
> 3. Antoine, being well aware that the preceding model does not account for small traffic hazards or unexpected passenger surges, now wishes to include them. He considers the following variants. a) At time $t = T$, the lead bus is immobilized for a time interval of $\frac{1}{10}$ due to a traffic jam, before resuming normal speed. b) At time $t = T$, a quantity $q$ of passengers arrives at the stop located at $n = 10$, in addition to the normal filling. Always in the case of the two buses separated by one unit of time, evaluate the impact of the two perturbations above on the rest of their journey. (Discuss the results as a function of $T$ and $q$.)
> 
> 4. Antoine now wishes to design a strategy to hold the buses at the stops at rush hour, to prevent them from catching each other. We now suppose that, when they arrive at the stops (and only then), the buses can stop and wait an arbitrary time before resuming their normal speed. A strategy is a function which, knowing the position of all the buses, the number of passengers they carry, and the number of passengers at each stop, tells each bus the time to wait when arriving at a stop. To add more realism, Antoine considers that the line ends at stop $n = 20$, considered as the depot at the end of the line; there are no passengers at this stop. When a bus stops at $n = 20$, it drops all its passengers and leaves in the other direction, picking up all the passengers who wish. We suppose the stops keep filling at a constant rate of $\rho$ passengers per unit time. Suppose two buses circulate on the line, both leaving the depot at $n = 0$, the first at time $t = 0$, the second when the predecessor reaches the first stop. a) Does there exist a strategy to hold the buses at the stops so as to prevent them from catching each other? b) What happens in the case of $m$ buses, each bus after the first leaving when the predecessor reached the first stop?
> 
> 5. Antoine wishes to explore one last idea to improve passenger travel time. We place ourselves again in the frame of question 2, with two buses circulating, where the stops are initially empty and fill progressively. Suppose there is a countably infinite set of stops indexed by the natural numbers. Antoine supposes the first bus serves only the odd stops, and the second only the even stops. a) Does this strategy present a gain in terms of passenger travel time? Quantify it as precisely as possible. b) To push his idea further, Antoine now supposes a bus starts at each integer time $t$, and that the buses serve the stops in steps of $k$. More precisely, the first bus serves the multiples of $k$, the next serves the multiples of $k$ plus $1$, and so on. After $k$ buses, the scheme repeats: the $(k+1)$-th bus serves the multiples of $k$, the $(k+2)$-th serves the multiples of $k$ plus $1$, and so on. Quantify the eventual gain in passenger travel time, and examine what happens as $k \to +\infty$. c) Antoine decides to push his idea even further, adding more stops to spread the passengers over more stops. He supposes there is now a stop at $\frac{n}{k}$ for each integer $n \ge 1$, and that travelers arrive at the stops at a rate of $\frac{\rho}{k}$ passengers per unit time. We always consider a bus leaves the depot at each unit of time. We are particularly interested in what happens in the limit as $k \to +\infty$.
> 
> 6. Propose and study other lines of research.

![[src_tfjm_2025__q06.png]]

**Topic:** [[topic_algebra|Algebra]], [[topic_combinatoria|Combinatoria]], [[topic_probabilita|Probabilità]]
**Metodo:** [[method_ricorsione|Ricorsione]], [[method_disuguaglianze|Disuguaglianze]], [[method_casework|Casework]]
**Abilita:** [[skill_modellizzazione|Modellizzazione]], [[skill_stima|Stima]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]], [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.



<span class="atom-split" id="q07" data-atom="q07" data-title="Quesito 7" data-tags="topic_combinatoria,topic_combinatoria,topic_aritmetica,topic_logica,method_grafi,method_estremalita,method_casework,skill_conteggio_sistematico,skill_ragionamento_geometrico,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="fr"></div>


*Péages routiers entre n villes numérotées de 1 à n ; le péage sur une route est égal au max des étiquettes de ses extrémités ; optimiser le coût total sur divers graphes de réseau, plus un jeu de numérotation entre le roi et ASMR.*

> 7. Taxes routières
>
> Dans un pays lointain, le roi Louis XLIX-III veut taxer les routes pour maximiser ses revenus. L'Association et Syndicat des Mécontents Routiers (ASMR) essaie de réduire autant que possible les frais pour le peuple.
>
> Dans ce pays, il y a $n$ villes ($n \in \mathbb{N}^*$). Certaines villes sont reliées par une route, formant ainsi le système routier. Le système des taxes est le suivant : toutes les villes se voient attribuer un numéro de $1$ à $n$ (chaque numéro est utilisé exactement une fois). La taxe à payer pour une route reliant une ville de numéro $i$ à une ville de numéro $j$ est le maximum entre $i$ et $j$. Le coût total du système routier est la somme de toutes les taxes à payer pour chacune des routes. Ce coût total dépend de la manière de numéroter les villes. La Figure 7 montre deux exemples.
>
> Figure 7. À gauche, un exemple de coût total $12$. À droite un exemple de coût total $14$.
>
> 1. Quelle est la valeur maximale et minimale du coût total s'il y a $4$ villes formant un carré, illustré dans la Figure 8 ?
>
> Figure 8. Le système routier carré.
>
> 2. Quelle est la valeur maximale et minimale du coût total pour les cas suivants (voir aussi Figures 9 et 10) ?
>
> a) Système routier complet : pour chaque paire de villes, il y a exactement une route.
>
> b) Système routier par paires : il y a $n = 2m$ villes qui sont reliées par paires.
>
> c) Système routier en anneau : les $n$ villes forment un anneau avec $n \geqslant 3$.
>
> d) Système routier en grille : il y a $n = k^2$ villes formant une grille.
>
> Figure 9. Système routier complet avec $n = 6$ (à gauche), par paires avec $m = 3$ (au milieu) et en anneau avec $n = 6$ (à droite).
>
> Figure 10. Système routier en grille avec $k = 3$.
>
> 3. Trouver des formules ou estimations pour le coût total maximal et minimal d'un système routier quelconque.
>
> Après moultes grèves, le roi et l'ASMR s'accordent sur la manière suivante d'attribuer les numéros aux villes : à tour de rôle ils vont attribuer un numéro entre $1$ et $n$ à une ville. Ils n'ont pas le droit de réattribuer un nombre qui a déjà été utilisé, et ils ne peuvent pas attribuer un nombre à une ville qui ait déjà un numéro. Le roi commence. Le but pour le roi est d'obtenir le coût total le plus grand possible, tandis que l'ASMR cherche à obtenir le coût total le plus petit possible.
>
> 4. En reprenant les systèmes routiers des questions précédentes, décrire les stratégies du roi et de l'ASMR. Quel est le coût total du système routier quand les deux attribuent les numéros d'une manière optimale ? Quel est le plus grand coût que le roi peut s'assurer d'obtenir quelle que soit la manière de jouer de l'ASMR ? De même, quel est le plus petit coût que l'ASMR peut s'assurer d'obtenir quelle que soit la manière dont le roi attribue les numéros ?
>
> Le roi Louis XLIX-III abuse de son pouvoir pour changer la taxe sur les route. Au lieu d'utiliser le maximum des deux numéros aux villes extrémales, il utilise une fonction $f$. Le coût total du système routier reste la somme des taxes de toutes les routes.
>
> 5. Reprendre les questions précédentes où le roi utilise pour la fonction $f$ le produit des numéros.
>
> 6. Reprendre les questions précédentes où le roi utilise pour la fonction $f$ le plus petit commun multiple des numéros.
>
> 7. Proposer et étudier d'autres pistes de recherche.

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_combinatoria|Combinatoria]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_grafi|Grafi]], [[method_estremalita|Estremalità]], [[method_casework|Casework]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_modellizzazione|Modellizzazione]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.


<div class="qlang-split" data-lang="it"></div>


*Tollaggi stradali tra n città etichettati 1..n; tollaggio su una strada pari al massimo delle etichette dei suoi punti di fine; ottimizzazione del costo totale su vari grafici di rete, più un gioco di numerazione tra king e ASMR.*

> Il problema 7 - tasse stradali.
> 
> In un paese lontano, il re Luigi XLIX-III vuole tassare le strade per massimizzare le sue entrate. L'Associazione degli utenti stradali insoddisfatti (ASMR) cerca di ridurre il più possibile i costi di viaggio.
> 
> In questo paese ci sono $n$ città ($n \in \mathbb{N}^*$). Alcune città sono collegate da una strada, formando così il sistema stradale. Il sistema fiscale è il seguente: a tutte le città viene assegnato un numero da $1$ a $n$ (ogni numero viene utilizzato esattamente una volta). La tassa da pagare per una strada che collega una città di numero $i$ a una città di numero $j$ è il massimo tra $i$ e $j$. Il costo totale del sistema stradale è la somma di tutte le tasse da pagare per ciascuna strada. Il costo totale dipende dal numero delle città. La figura 7 mostra due esempi. (Figura 7: a sinistra, un esempio del costo totale $12$; a destra, un esempio del costo totale $14$.)
> 
> 1. Qual è il valore massimo e minimo del costo totale se ci sono $4$ città che formano un quadrato, come illustrato nella figura 8? (Figura 8: sistema di strade quadrate.)
> 
> 2. Qual è il valore massimo e minimo del costo totale per i seguenti casi (vedere anche le figure 9 e 10)? a) Sistema stradale completo: per ogni coppia di città esiste esattamente una strada. b) Sistema stradale in coppia: ci sono città collegate in coppie. c) Sistema di strade circolare: le città $n$ formano un anello con $n \ge 3$. d) Sistema stradale di rete: ci sono $n = k^2$ città che formano una rete. (Figura 9: sistema stradale completo con $n = 6$ (a sinistra), in coppia con $m = 3$ (in mezzo), anello con $n = 6$ (a destra). Figura 10: sistema stradale di rete con $k = 3$.)
> 
> 3. Trovare formule o stime per il costo totale massimo e minimo di un sistema stradale arbitrario.
> 
> Dopo molti scioperi, il re e l'ASMR concordano sul seguente modo di assegnare i numeri alle città: a loro volta, assegnano un numero tra $1$ e $n$ a una città. Non possono assegnare nuovamente un numero già usato, e non possono assegnare un numero a una città che ne ha già uno. Il re comincia. L'obiettivo del re è quello di ottenere il costo totale più grande possibile, mentre l'ASMR cerca di ottenere il costo totale più piccolo possibile.
> 
> 4. Considerando i sistemi stradali delle domande precedenti, descrivi le strategie del re e dell'ASMR. Qual è il costo totale del sistema stradale quando entrambi assegnano i numeri in modo ottimale? Qual è il costo più alto che il re può garantire per ottenere qualsiasi cosa l'ASMR gioca? E qual è il costo più basso che l'ASMR può garantire per ottenere qualsiasi cosa il re gioca?
> 
> Il re Luigi XLIX-III abusa del suo potere per cambiare l'imposta sulle strade. Invece di utilizzare il massimo dei due numeri nelle città del punto di fine, utilizza una funzione $f$. Il costo totale del sistema stradale rimane la somma delle tasse di tutte le strade.
> 
> 5. Ripetere le domande precedenti in cui il re usa per $f$ il prodotto dei due numeri.
> 
> 6. Ripetere le domande precedenti in cui il re usa per $f$ il più piccolo comune dei due numeri.
> 
> 7. Proporre e studiare altre linee di ricerca.

![[src_tfjm_2025__q07.png]]

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_combinatoria|Combinatoria]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_grafi|Teoria dei grafi]], [[method_estremalita|Principio di estremalita]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Aritmetica e Teoria dei Numeri]]


<div class="qlang-split" data-lang="en"></div>


*Road tolls between n cities labeled 1..n; toll on a road equals max of its endpoint labels; optimize total cost over various network graphs, plus a numbering game between king and ASMR.*

> Problem 7 - Road taxes.
> 
> In a far country, king Louis XLIX-III wants to tax the roads to maximize his revenue. The Association of the Syndicate of Discontented Road-users (ASMR) tries to reduce the travel costs as much as possible.
> 
> In this country there are $n$ cities ($n \in \mathbb{N}^*$). Certain cities are linked by a road, thus forming the road system. The tax system is as follows: all cities are assigned a number from $1$ to $n$ (each number being used exactly once). The tax to pay for a road linking a city of number $i$ to a city of number $j$ is the maximum between $i$ and $j$. The total cost of the road system is the sum of all taxes to pay for each of the roads. The total cost depends on the way the cities are numbered. Figure 7 shows two examples. (Figure 7: on the left, an example of total cost $12$; on the right, an example of total cost $14$.)
> 
> 1. What is the maximal and minimal value of the total cost if there are $4$ cities forming a square, illustrated in Figure 8? (Figure 8: the square road system.)
> 
> 2. What is the maximal and minimal value of the total cost for the following cases (see also Figures 9 and 10)? a) Complete road system: for each pair of cities there is exactly one road. b) Pairwise road system: there are $n = 2m$ cities linked in pairs. c) Ring road system: the $n$ cities form a ring with $n \ge 3$. d) Grid road system: there are $n = k^2$ cities forming a grid. (Figure 9: complete road system with $n = 6$ (left), pairwise with $m = 3$ (middle), ring with $n = 6$ (right). Figure 10: grid road system with $k = 3$.)
> 
> 3. Find formulas or estimates for the maximal and minimal total cost of an arbitrary road system.
> 
> After many strikes, the king and the ASMR agree on the following way to assign the numbers to the cities: in turn, they assign a number between $1$ and $n$ to a city. They may not reassign a number already used, and they may not assign a number to a city that already has one. The king begins. The king's goal is to obtain the largest possible total cost, while the ASMR seeks to obtain the smallest possible total cost.
> 
> 4. Considering the road systems of the previous questions, describe the strategies of the king and the ASMR. What is the total cost of the road system when both assign the numbers optimally? What is the largest cost the king can guarantee obtaining whatever the ASMR plays? And what is the smallest cost the ASMR can guarantee obtaining whatever the king plays?
> 
> King Louis XLIX-III abuses his power to change the tax on the roads. Instead of using the maximum of the two numbers at the endpoint cities, he uses a function $f$. The total cost of the road system remains the sum of the taxes of all the roads.
> 
> 5. Repeat the previous questions where the king uses for $f$ the product of the two numbers.
> 
> 6. Repeat the previous questions where the king uses for $f$ the least common multiple of the two numbers.
> 
> 7. Propose and study other lines of research.

![[src_tfjm_2025__q07.png]]

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_combinatoria|Combinatoria]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_grafi|Grafi]], [[method_estremalita|Estremalità]], [[method_casework|Casework]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_modellizzazione|Modellizzazione]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.



<span class="atom-split" id="q08" data-atom="q08" data-title="Quesito 8" data-tags="topic_combinatoria,topic_probabilita,topic_logica,method_casework,method_simmetria,method_conteggio,skill_casework_accurato,skill_modellizzazione,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="fr"></div>


*Jeu à deux joueurs consistant à colorier 2n points sur un cercle (orange/bleu) ; le gagnant forme l'arc monochromatique le plus long. Étudier les stratégies et les probabilités de victoire face à des adversaires aléatoires et expérimentés.*

> 8. Points colorés sur un cercle
>
> Lucie a inventé un jeu pour deux joueurs. Les règles sont les suivantes.
>
> Le jeu se déroule sur un cercle. Au départ, les points du cercle sont non colorés. L'un des deux adversaires est désigné pour jouer en premier. Chacun leur tour, Lucie et son adversaire choisissent un point, qui sera alors coloré en leur couleur respective : Orange pour Lucie, Bleu pour son adversaire. Lorsqu'ils jouent, il leur est interdit de choisir un point qui a déjà été coloré par l'un d'eux. Lucie convient à l'avance du nombre de coups que la partie durera. Tous deux jouent le même nombre de coups, de sorte que le nombre de coups est un entier pair, noté $2n$. Par exemple, si le nombre de coups vaut $2n = 6$ coups, ils joueront $n = 3$ coups chacun. La partie s'arrête donc lorsque les $2n$ coups sont joués.
>
> À la fin de la partie, le cercle est découpé en arcs de cercle dont les extrémités sont soit orange, soit bleu. Dans une telle configuration, un arc primitif est un arc dont les deux extrémités sont colorées (en orange ou en bleue) et dont aucun autre n'est coloré (par exemple, le cercle tout entier, vu comme un arc de cercle, n'est jamais primitif). Les arcs primitifs dont les deux extrémités sont orange sont alors colorés en orange, et ceux dont les extrémités sont toutes deux bleues sont colorés en bleu. Le gagnant est alors celui étant parvenu à former l'arc de cercle non nécessairement primitif le plus long entièrement coloré de sa propre couleur. S'il y a égalité de tels arcs, ou s'il n'en existe aucun, la partie est déclarée nulle.
>
> Dans tout le problème, on appelle stratégie une manière déterministe de décrire quoi jouer en fonction des coups qui ont été joués précédemment. Autrement dit, une stratégie est un algorithme qui indique quel coup jouer en fonction de la situation courante, de sorte que, dans deux situations identiques, il indiquera toujours le même coup à jouer.
>
> Comme Lucie n'aime pas perdre, elle commence par se choisir pour adversaire l'Idiot du Village. Ce dernier portant bien son nom, il joue ses coups aléatoirement, sans réfléchir. Chaque coup joué suit alors une loi uniforme sur le cercle. Lucie cherche alors des stratégies qui maximisent sa probabilité de gagner contre cet adversaire.
>
> Figure 11. Deux fins de partie pour $2n = 6$ et une pour $2n = 10$. À gauche, il n'y a pas d'arcs colorés ; la partie est donc nulle. Au centre, Lucie (en orange) gagne : elle a réussi à construire un arc de taille maximale. À droite, l'adversaire (en bleu) gagne car il a formé un arc (non primitif) bleu de taille maximale.
>
> Lucie et son adversaire conviennent de commencer par fixer $2n = 4$.
>
> 1. Est-ce que si Lucie laisse son adversaire jouer en premier, elle dispose d'une stratégie lui permettant de gagner avec certitude ?
>
> 2. Après qu'elle gagne une partie, son adversaire la laisse jouer en premier.
>
> a) Lucie dispose-t-elle d'une stratégie lui permettant de gagner quoi qu'il advienne ?
>
> b) Étudier l'ensemble des $p \in [0, 1]$ tels qu'il existe une stratégie permettant à Lucie de gagner avec une probabilité exactement $p$.
>
> c) Même question pour des probabilités de ne pas perdre.
>
> 3. Lucie et son adversaire choisissent désormais $2n > 4$.
>
> a) Reprendre la question précédente pour $2n > 4$. On pourra commencer par le cas $2n = 6$.
>
> b) Même question pour des probabilités de ne pas perdre.
>
> Lucie propose de changer les règles. Ils conviennent d'un entier $k$, et les règles sont changées de sorte que l'adversaire de Lucie place $k$ points plutôt que $n$. L'adversaire de Lucie placera tous ses points en premier. Ce dernier joue toujours aléatoirement sur le cercle, mais avant Lucie, de sorte que cette dernière a alors toute la liberté de choisir où placer ses points. Lucie a donc plus d'information que son adversaire, mais en contrepartie, ce dernier peut placer plus de points qu'elle.
>
> 4. En fonction de $n$ et $k$, Lucie dispose-t-elle d'une stratégie lui permettant de gagner avec probabilité $1$ ?
>
> Pour essayer, Lucie et son adversaire reprennent exactement la même configuration que la précédente, mais en échangeant les rôles. Lucie place $k$ points, son adversaire en place $n$. Ce dernier joue toujours aléatoirement, et Lucie place tous ses points en premier.
>
> 5. Étudier l'ensemble des $p \in [0, 1]$ tels qu'il existe une stratégie permettant à Lucie de gagner avec une probabilité exactement $p$.
>
> Fatiguée de jouer avec l'Idiot du Village, Lucie se trouve un adversaire à sa taille : Lucien. L'un des deux joueurs est désigné pour jouer en premier, et $2n \in \mathbb{N}$ est fixé. La règle du tour-par-tour est alors appliquée. Lucien commence à jouer.
>
> 6. L'un des deux joueurs dispose-t-il d'une stratégie lui permettant de gagner à coup sûr ? Si oui, en décrire une.
>
> 7. Reprendre le problème si Lucie avait convenu dès le départ que le gagnant n'était non pas celui ayant l'arc le plus long, mais celui étant parvenu à maximiser la somme des longueurs des arcs primitifs de sa couleur.
>
> 8. Proposer et étudier d'autres pistes de recherche.

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_probabilita|Probabilità]], [[topic_logica|Logica]]
**Metodo:** [[method_casework|Casework]], [[method_simmetria|Simmetria]], [[method_conteggio|Conteggio]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_modellizzazione|Modellizzazione]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.


<div class="qlang-split" data-lang="it"></div>


*Gioco per due giocatori colorando 2n punti su un cerchio (arancio/blu); il vincitore forma l'arco monocromatico più lungo. Studiare le strategie e le probabilità di vincere contro avversari casuali e qualificati.*

> Problema 8 - Punti colorati su un cerchio.
> 
> Lucie ha inventato un gioco per due giocatori. Le regole sono le seguenti.
> 
> Il gioco si svolge su un cerchio. All'inizio, i punti del cerchio sono incolori. Uno dei due avversari è designato per giocare per primo. A sua volta, Lucie e il suo avversario scelgono ognuno un punto, che viene poi colorato nel loro rispettivo colore: Orange per Lucie, Blu per il suo avversario. Quando giocano, è vietato scegliere un punto già colorato da uno di loro. Lucie accetta in anticipo il numero di mosse che durerà la partita. Entrambi giocano lo stesso numero di mosse, quindi il numero di mosse è un numero intero pari, indicato $2n$. Ad esempio, se il numero di mosse è $2n = 6$, ognuno di essi gioca $n = 3$ mosse. La partita si ferma una volta che vengono eseguite le mosse $2n$.
> 
> Alla fine del gioco, il cerchio viene tagliato in archi i cui punti terminali sono arancioni o blu. In una tale configurazione, un arco primitivo è un arco i cui due punti finali sono colorati (in arancione o blu) e che non contiene nessun altro punto colorato (ad esempio, l'intero cerchio, visto come un arco, non è mai primitivo). Gli archi primitivi i cui due punti finali hanno colori diversi sono neutrali; ma il vincitore è colui che ha formato l'arco più lungo, non necessariamente primitivo, interamente colorato nel suo colore. Se c'è una parità di tali archi, o se non esiste, la partita è dichiarata nulla (un pareggio).
> 
> In tutto il problema, chiamiamo strategia un modo deterministico di descrivere cosa giocare in funzione delle mosse eseguite in precedenza. In altre parole, una strategia è un algoritmo che indica quale mossa giocare a seconda della situazione attuale, in modo che in due situazioni identiche indica sempre la stessa mossa.
> 
> Poiché a Lucie non piace perdere, inizia scegliendo come avversario l'idiota del villaggio, che, fedele al suo nome, gioca le sue mosse in modo casuale, senza pensare. Ogni mossa giocata segue una legge uniforme sul cerchio. Lucie cerca strategie che massimizzino la sua probabilità di vincere contro questo avversario. (Figura 11: due estremità di gioco per $2n = 6$ e una per $2n = 10$. A sinistra non ci sono archi colorati: il gioco è nullo. Nel centro, Lucie (arancione) vince: riesce a costruire un arco di dimensioni massime. A destra, l'avversario (blu) vince perché ha formato un arco blu (non primitivo) di dimensioni massime.)
> 
> Lucie e il suo avversario concordano di iniziare fissando $2n = 4$.
> 
> 1. Se Lucie lascia che il suo avversario giochi per primo, ha una strategia che le permette di vincere con certezza?
> 
> 2. Dopo aver vinto una partita, il suo avversario la lascia giocare prima. a) Lucie ha una strategia che le permetta di vincere qualsiasi cosa succeda? b) Studiare l'insieme di $p \in [0, 1]$ in modo tale che esista una strategia che consente a Lucie di vincere con probabilità esattamente $p$. c) La stessa domanda per le probabilità di non perdere.
> 
> 3. Lucie e il suo avversario scelgono ora $2n > 4$. a) Ripetere la domanda precedente per $2n > 4$. Si può iniziare con il caso $2n = 6$. b) La stessa domanda per le probabilità di non perdere.
> 
> Lucie propone di cambiare le regole. Sono d'accordo su un intero $k$, e le regole sono cambiate in modo che l'avversario di Lucie collochi $k$ punti piuttosto che $n$. L'avversario gioca tutti i suoi punti prima. Lui gioca ancora a caso sul cerchio, ma Lucie mette tutti i suoi punti dopo, in modo che lei abbia poi piena libertà di scegliere dove mettere i suoi punti. Lucie ha quindi più informazioni del suo avversario, ma a sua volta quest'ultimo gioca più punti di lei.
> 
> 4. Come funzione di $n$ e $k$, Lucie ha una strategia che le consente di vincere con probabilità $1$?
> 
> Per provare, Lucie e il suo avversario assumono esattamente la stessa configurazione di prima, ma scambiando i ruoli. Lucie mette $k$ punti, il suo avversario mette $n$. Quest'ultimo gioca ancora casualmente, e Lucie mette tutti i suoi punti in primo luogo.
> 
> 5. Studiare l'insieme di $p \in [0, 1]$ in modo che esista una strategia che consente a Lucie di vincere con probabilità $p$.
> 
> Stanca di giocare con l'idiota del villaggio, Lucie trova un avversario del suo calibro: Lucien. Uno dei due giocatori è designato per giocare per primo e $2n \in \mathbb{N}$ è fissato. Si applica quindi la regola di turno a turno. Lucien comincia a suonare.
> 
> 6. Uno dei due giocatori ha una strategia che gli permette di vincere con certezza? Se sì, descrivi uno.
> 
> 7. Ripetere il problema se Lucie avesse accettato fin dall'inizio che il vincitore non è colui che ha l'arco più lungo, ma colui che è riuscito a massimizzare la somma delle lunghezze degli archi primitivi del suo colore.
> 
> 8. Proporre e studiare altre linee di ricerca.

![[src_tfjm_2025__q08.png]]

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_probabilita|Probabilita e statistica]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_casework|Analisi per casi]], [[method_simmetria|Sfruttamento della simmetria]], [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Combinatoria, Logica e Probabilita]]


<div class="qlang-split" data-lang="en"></div>


*Two-player game coloring 2n points on a circle (orange/blue); winner forms the longest monochromatic arc. Study strategies and winning probabilities versus random and skilled opponents.*

> Problem 8 - Colored points on a circle.
> 
> Lucie has invented a game for two players. The rules are as follows.
> 
> The game takes place on a circle. At the start, the points of the circle are uncolored. One of the two adversaries is designated to play first. In turn, Lucie and her adversary each choose a point, which is then colored in their respective color: Orange for Lucie, Blue for her adversary. When they play, it is forbidden to choose a point already colored by one of them. Lucie agrees in advance on the number of moves the game will last. Both play the same number of moves, so the number of moves is an even integer, denoted $2n$. For example, if the number of moves is $2n = 6$, they each play $n = 3$ moves. The game stops once the $2n$ moves are played.
> 
> At the end of the game, the circle is cut into arcs whose endpoints are either orange or blue. In such a configuration, a primitive arc is an arc whose two endpoints are colored (in orange or blue) and which contains no other colored point (for example, the whole circle, seen as an arc, is never primitive). Primitive arcs whose two endpoints have different colors are neutral; but the winner is the one who has formed the longest arc, not necessarily primitive, entirely colored in his own color. If there is a tie of such arcs, or if none exists, the game is declared null (a draw).
> 
> Throughout the problem, we call strategy a deterministic way of describing what to play as a function of the moves played previously. In other words, a strategy is an algorithm that indicates which move to play depending on the current situation, so that in two identical situations it always indicates the same move.
> 
> Since Lucie does not like to lose, she begins by choosing as adversary the Village Idiot, who, true to his name, plays his moves randomly, without thinking. Each move played then follows a uniform law on the circle. Lucie seeks strategies that maximize her probability of winning against this adversary. (Figure 11: two ends of game for $2n = 6$ and one for $2n = 10$. On the left, there are no colored arcs: the game is null. In the center, Lucie (orange) wins: she managed to build an arc of maximal size. On the right, the adversary (blue) wins because he formed a (non-primitive) blue arc of maximal size.)
> 
> Lucie and her adversary agree to begin by fixing $2n = 4$.
> 
> 1. If Lucie lets her adversary play first, does she have a strategy allowing her to win with certainty?
> 
> 2. After she wins a game, her adversary lets her play first. a) Does Lucie have a strategy allowing her to win whatever happens? b) Study the set of $p \in [0, 1]$ such that there exists a strategy allowing Lucie to win with probability exactly $p$. c) Same question for the probabilities of not losing.
> 
> 3. Lucie and her adversary now choose $2n > 4$. a) Repeat the previous question for $2n > 4$. One may begin with the case $2n = 6$. b) Same question for the probabilities of not losing.
> 
> Lucie proposes to change the rules. They agree on an integer $k$, and the rules are changed so that Lucie's adversary places $k$ points rather than $n$. The adversary plays all his points first. He still plays randomly on the circle, but Lucie places all her points afterward, so that she then has full liberty to choose where to place her points. Lucie thus has more information than her adversary, but in return the latter plays more points than she does.
> 
> 4. As a function of $n$ and $k$, does Lucie have a strategy allowing her to win with probability $1$?
> 
> To try, Lucie and her adversary take exactly the same configuration as before, but exchanging the roles. Lucie places $k$ points, her adversary places $n$. The latter still plays randomly, and Lucie places all her points first.
> 
> 5. Study the set of $p \in [0, 1]$ such that there exists a strategy allowing Lucie to win with probability $p$.
> 
> Tired of playing with the Village Idiot, Lucie finds an adversary of her caliber: Lucien. One of the two players is designated to play first, and $2n \in \mathbb{N}$ is fixed. The turn-by-turn rule is then applied. Lucien begins to play.
> 
> 6. Does one of the two players have a strategy allowing him to win for sure? If yes, describe one.
> 
> 7. Repeat the problem if Lucie had agreed from the start that the winner is not the one having the longest arc, but the one who managed to maximize the sum of the lengths of the primitive arcs of his color.
> 
> 8. Propose and study other lines of research.

![[src_tfjm_2025__q08.png]]

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_probabilita|Probabilità]], [[topic_logica|Logica]]
**Metodo:** [[method_casework|Casework]], [[method_simmetria|Simmetria]], [[method_conteggio|Conteggio]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_modellizzazione|Modellizzazione]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1lHouVzMpsDZ0eOZtTQ2RMXik8VTIniH-/view)

> [!warning] Estratto/tradotto da verificare con la fonte.
