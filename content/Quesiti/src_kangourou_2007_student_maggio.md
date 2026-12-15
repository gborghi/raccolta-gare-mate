---
title: Kangourou 2007 Student finale (maggio)
tipo: gara
competition: Kangourou 2007 Student finale (maggio)
family: kangourou
year: '2007'
level: kangourou
description: >-
  Kangourou 2007 Student finale (maggio): 6 quesiti (kangourou, Italia).
  Argomenti principali: Geometria piana, Logica, giochi, strategie, Algebra.
---
<div class="atom-reader" data-gara="Quesiti/src_kangourou_2007_student_maggio"></div>



<span class="atom-split" id="qs1" data-atom="qs1" data-title="Quesito S1" data-tags="topic_geometria_solida,topic_geometria_piana,method_coordinate,skill_ragionamento_geometrico,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Percorso piu breve sulla superficie del cono*

![[src_kangourou_2007_student_maggio__probs1.png]]

> In un cono circolare retto il raggio del cerchio di base misura $3$ cm e la generatrice $6$ cm. Una formica vuole arrampicarsi sulla superficie laterale del cono dal punto $A$ sul cerchio di base al punto medio della generatrice opposta $BC$ (vedi figura). Quanto misura il percorso più breve che può fare la formica? (vedi figura)

**Topic:** [[topic_geometria_solida|Geometria solida]], [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Geometria]]
**Risposta:** 3*sqrt5 cm
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1HUfAMVLA7IpFMgDDc-PE2DVK0jJ_IXLH/view)


<div class="qlang-split" data-lang="en"></div>


*Shortest path on the surface of the cone*

![[src_kangourou_2007_student_maggio__probs1.png]]

> In a right circular cone, the radius of the base circle is $3$ cm, and the slant height is $6$ cm. An ant wants to climb up the lateral surface of the cone from point $A$ on the base circle to the midpoint $BC$ of the opposite slant height (see figure). What is the length of the shortest path the ant can take? (see figure)


**Topic:** [[topic_geometria_solida|Solid geometry]], [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_coordinate|Coordinate method]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="qs2" data-atom="qs2" data-title="Quesito S2" data-tags="topic_logica,method_invarianti,skill_astrazione,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="it"></div>


*Strategia vincente nel gioco delle 52 carte*

> Ho $52$ carte su ciascuna delle quali è indicato un numero intero positivo e la somma di tutti i numeri indicati è un numero dispari. Gioco con un amico in questo modo: dopo aver messo tutte le carte in fila sul tavolo, uno rimuove una carta a un'estremità della fila e poi passa la mano all'altro che fa la stessa cosa; si itera finché non restano più carte sul tavolo. Alla fine per ogni giocatore si sommano i numeri scritti sulle carte che ha scelto; vince chi ha le carte la somma dei cui numeri è maggiore. C'è una strategia vincente per chi inizia il gioco? In caso affermativo indicane una, in caso negativo fornisci una motivazione.

**Topic:** [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_invarianti|Invarianti / monovarianti]]
**Abilita:** [[skill_astrazione|Astrazione / generalizzazione]], [[skill_lettura_attenta|Lettura attenta del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** si
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1HUfAMVLA7IpFMgDDc-PE2DVK0jJ_IXLH/view)


<div class="qlang-split" data-lang="en"></div>


*The winning strategy in the 52-card game*

> I have $52$ cards, each of which shows a positive integer, and the sum of all the numbers shown is an odd number. I play with a friend in this way: after laying all the cards out in a row on the table, one player removes a card from one end of the row and then passes the turn to the other player, who does the same; this continues until no cards remain on the table. In the end, for each player, the numbers written on the cards they have chosen are added together; the player whose cards have the greater total sum of numbers wins. Is there a winning strategy for the player who starts the game? If so, give one such strategy; if not, provide a reason.


**Topic:** [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_invarianti|Invariants / monovariants]]
**Abilita:** [[skill_astrazione|Abstraction / generalisation]], [[skill_lettura_attenta|Careful reading of the text]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="qs3" data-atom="qs3" data-title="Quesito S3" data-tags="topic_geometria_piana,topic_disuguaglianze,method_disuguaglianze,method_estremalita,skill_ragionamento_geometrico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Area minima del triangolo (altezze vincolate)*

![[src_kangourou_2007_student_maggio__probs3.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \coordinate (A) at (5,5);
  \coordinate (B) at (8,0);
  \coordinate (C) at (0,0);
  \coordinate (FA) at (5,0);
  \coordinate (FB) at (4,4);
  \coordinate (FC) at (5.882,3.529);
  \draw[thick] (A) -- (B) -- (C) -- cycle;
  \draw[dotted] (A) -- (FA);
  \draw[dotted] (B) -- (FB);
  \draw[dotted] (C) -- (FC);
  \node[above] at (A) {$A$};
  \node[right] at (B) {$B$};
  \node[left] at (C) {$C$};
  \node[right] at (5,1.6) {$h_A$};
  \node[above left] at (4.5,4.3) {$h_B$};
  \node[below] at (3,2.0) {$h_C$};
\end{tikzpicture}
\end{document}
```

> Sia $ABC$ un qualunque triangolo le cui altezze relative ai vertici $A$, $B$, $C$ soddisfino rispettivamente le relazioni: $h_A \geq 3$ cm, $h_B \geq 4$ cm, $h_C \geq 5$ cm. Quanti centimetri quadrati misura al minimo l'area di $ABC$?

**Topic:** [[topic_geometria_piana|Geometria piana]], [[topic_disuguaglianze|Disuguaglianze]]
**Metodo:** [[method_disuguaglianze|Disuguaglianze classiche]], [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]], [[Algebra e Analisi]]
**Risposta:** 10
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1HUfAMVLA7IpFMgDDc-PE2DVK0jJ_IXLH/view)


<div class="qlang-split" data-lang="en"></div>


*Minimum area of the triangle (constrained altitudes)*

![[src_kangourou_2007_student_maggio__probs3.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \coordinate (A) at (5,5);
  \coordinate (B) at (8,0);
  \coordinate (C) at (0,0);
  \coordinate (FA) at (5,0);
  \coordinate (FB) at (4,4);
  \coordinate (FC) at (5.882,3.529);
  \draw[thick] (A) -- (B) -- (C) -- cycle;
  \draw[dotted] (A) -- (FA);
  \draw[dotted] (B) -- (FB);
  \draw[dotted] (C) -- (FC);
  \node[above] at (A) {$A$};
  \node[right] at (B) {$B$};
  \node[left] at (C) {$C$};
  \node[right] at (5,1.6) {$h_A$};
  \node[above left] at (4.5,4.3) {$h_B$};
  \node[below] at (3,2.0) {$h_C$};
\end{tikzpicture}
\end{document}
```

> Let $ABC$ be any triangle whose altitudes corresponding to the vertices $A$, $B$, $C$ satisfy, respectively, the relations: $h_A \geq 3$ cm, $h_B \geq 4$ cm, $h_C \geq 5$ cm. What is the minimum area, in square centimeters, of $ABC$?


**Topic:** [[topic_geometria_piana|Plane geometry]], [[topic_disuguaglianze|Inequalities]]
**Metodo:** [[method_disuguaglianze|Classical inequalities]], [[method_estremalita|Extremal principle]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]], [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="qs4" data-atom="qs4" data-title="Quesito S4" data-tags="topic_aritmetica,method_congruenze,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma prime 21 cifre decimali di 2^2007/7*

> Quanto vale la somma delle prime ventuno cifre dopo la virgola della divisione per $7$ di $2^{2007}$?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 88
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1HUfAMVLA7IpFMgDDc-PE2DVK0jJ_IXLH/view)


<div class="qlang-split" data-lang="en"></div>


*Sum of the first 21 decimal digits of 2^2007/7*

> What is the sum of the first twenty-one digits after the decimal point in the division of $2^{2007}$ by $7$?

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="qs5" data-atom="qs5" data-title="Quesito S5" data-tags="topic_combinatoria,method_ricorsione,skill_riconoscimento_pattern,skill_astrazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Numero di sottoinsiemi porosi di {1..10}*

> Un insieme $S$ di numeri naturali positivi è detto "poroso" se è vuoto oppure non contiene tre interi consecutivi. Quanti sono i sottoinsiemi porosi dell'insieme $\{1, 2, 3, \ldots, 10\}$?

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_ricorsione|Ricorsione]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_astrazione|Astrazione / generalizzazione]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** 504
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1HUfAMVLA7IpFMgDDc-PE2DVK0jJ_IXLH/view)


<div class="qlang-split" data-lang="en"></div>


*Number of porous subsets of {1..10}*

> A set $S$ of positive natural numbers is called "porous" if it is empty or does not contain three consecutive integers. How many porous subsets does the set $\{1, 2, 3, \ldots, 10\}$ have?


**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_ricorsione|Recursion]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]], [[skill_astrazione|Abstraction / generalisation]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="qs6" data-atom="qs6" data-title="Quesito S6" data-tags="topic_algebra,topic_logica,method_casework,skill_astrazione,skill_manipolazione_algebrica,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Trovare il sacchetto falso con tre pesate*

> $2007$ sacchetti numerati contengono ciascuno almeno $3000$ monete. Le monete di ogni singolo sacchetto sono tutte uguali tra loro per peso e forma e sono contrassegnate con il numero del sacchetto. Escluso un sacchetto che contiene monete false, tutti gli altri contengono monete ufficiali. Le monete ufficiali hanno tutte lo stesso peso, diverso dal peso delle monete false: i due pesi non sono noti. Hai a disposizione una bilancia elettronica. Trova una strategia per stabilire con tre pesate qual è il sacchetto contenente monete false, mostrandone l'efficacia.

**Topic:** [[topic_algebra|Algebra]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_astrazione|Astrazione / generalizzazione]], [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Algebra e Analisi]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** strategia 3 pesate
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1HUfAMVLA7IpFMgDDc-PE2DVK0jJ_IXLH/view)


<div class="qlang-split" data-lang="en"></div>


*Find the fake bag in three weighings*

> $2007$ Numbered bags each contain at least $3000$ coins. The coins in each individual bag are all identical in weight and shape and are marked with the bag's number. Apart from one bag containing counterfeit coins, all the others contain genuine coins. All genuine coins have the same weight, which is different from the weight of the counterfeit coins; the two weights are unknown. You have an electronic scale at your disposal. Find a strategy to determine, using three weighings, which bag contains the counterfeit coins, and demonstrate its effectiveness.


**Topic:** [[topic_algebra|Algebra]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_astrazione|Abstraction / generalisation]], [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Algebra e Analisi|Algebra and analysis]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
