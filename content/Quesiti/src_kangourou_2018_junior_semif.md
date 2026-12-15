---
title: Kangourou 2018 Semifinale Junior
tipo: gara
competition: Kangourou 2018 Semifinale Junior
family: kangourou
year: '2018'
level: kangourou
description: >-
  Kangourou 2018 Semifinale Junior: 18 quesiti (kangourou, Italia). Argomenti
  principali: Aritmetica / Teoria dei Numeri, Algebra, Combinatoria.
---
<div class="atom-reader" data-gara="Quesiti/src_kangourou_2018_junior_semif"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_algebra,method_fattorizzazione,method_casework,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Quante coppie (a,b) reali non nulli con a+b=ab=a/b*

> (Punti 2) Quante diverse coppie ordinate (a, b) di numeri reali non nulli soddisfano le uguaglianze
> a + b = ab = a/b?
> A) 0	
> 	
> B) 1	
> 	
> C) 2	
> 	
> D) 3	
> 	
> E) Infinite

**Topic:** [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]]
**Risposta:** B
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*How many pairs (a,b) of non-zero real numbers satisfy a+b=ab=a/b?*

> (Point 2) How many distinct ordered pairs (a, b) of non-zero real numbers satisfy the equalities a + b = ab = a/b?
> A) 0	
>
> B) 1	
>
> C) 2	
>
> D) 3	
>
> E) Infinite


**Topic:** [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]], [[method_casework|Case analysis]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q02" data-atom="q02" data-title="Quesito 2" data-tags="topic_geometria_piana,method_coordinate,skill_ragionamento_geometrico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Lunghezza circonferenza C inscritta nell occhio*

![[src_kangourou_2018_junior_semif__prob2.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  % Eye shape: two quarter-circle arcs (each 90 deg) meeting at tips (±1.5, 0)
  % Upper arc: center (0, -1.5), radius 2.12132, from 45 to 135 deg
  \draw (1.5,0) arc[start angle=45, end angle=135, radius=2.12132];
  % Lower arc: center (0, 1.5), radius 2.12132, from 225 to 315 deg
  \draw (-1.5,0) arc[start angle=225, end angle=315, radius=2.12132];
  % Inscribed circle C tangent to both arcs: center (0,0), radius 0.62132
  \filldraw[fill=black] (0,0) circle[radius=0.62132];
\end{tikzpicture}
\end{document}
```

> (Punti 3) L’occhio in figura è realizzato da due quarti di circonferenza 
> ciascuno di lunghezza 1 e dal cerchio C di raggio più grande possibile con­
> tenuto nella regione limitata da essi individuata. Quanto è lunga la circon­
> ferenza che delimita C?
> A) 2           B) π - 1            C) 3√2 - 2            D) 4√2 - π          
> E) Un numero diverso dai precedenti.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Risposta:** E
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*Circumference C of the loop inscribed in the eye*

![[src_kangourou_2018_junior_semif__prob2.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  % Eye shape: two quarter-circle arcs (each 90 deg) meeting at tips (±1.5, 0)
  % Upper arc: center (0, -1.5), radius 2.12132, from 45 to 135 deg
  \draw (1.5,0) arc[start angle=45, end angle=135, radius=2.12132];
  % Lower arc: center (0, 1.5), radius 2.12132, from 225 to 315 deg
  \draw (-1.5,0) arc[start angle=225, end angle=315, radius=2.12132];
  % Inscribed circle C tangent to both arcs: center (0,0), radius 0.62132
  \filldraw[fill=black] (0,0) circle[radius=0.62132];
\end{tikzpicture}
\end{document}
```

> (Point 3) The eye in the figure is formed by two quarter-circles, each of length 1, and by the circle C with the largest possible radius that lies within the region bounded by them. How long is the circumference that bounds C?
> A) 2           B) π - 1            C) 3√2 - 2            D) 4√2 - π          
> E) A number different from the preceding ones.


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_coordinate|Coordinate method]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q03" data-atom="q03" data-title="Quesito 3" data-tags="topic_geometria_analitica,topic_geometria_piana,method_casework,method_coordinate,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*triangolo equilatero, quadrato o cerchio*

![[src_kangourou_2018_junior_semif__prob3.png]]

```tikz
\begin{document}
\begin{tikzpicture}[x=0.5cm,y=0.5cm]
  % Squared paper: 11 columns (0..10), 5 rows (0..4), y increases upward
  \draw[gray, thin] (0,0) grid (10,4);
  % B=(col 3, row 0 from top) => tikz (3,4)
  % C=(col 6, row 0 from top) => tikz (6,4)
  % A=(col 2, row 3 from top) => tikz (2,1)
  % D=(col 8, row 3 from top) => tikz (8,1)
  \filldraw (3,4) circle[radius=2.5pt] node[below right, font=\small] {$B$};
  \filldraw (6,4) circle[radius=2.5pt] node[below right, font=\small] {$C$};
  \filldraw (2,1) circle[radius=2.5pt] node[below right, font=\small] {$A$};
  \filldraw (8,1) circle[radius=2.5pt] node[below right, font=\small] {$D$};
\end{tikzpicture}
\end{document}
```

> (Punti 3) Su un foglio di carta quadrettata (in figura ne vedi 
> una porzione) sono marcati i quattro punti A, B, C, D.  Enrico 
> vuole individuare una figura che sia un triangolo equilatero, op­
> pure un quadrato, oppure un cerchio il cui bordo passi per tutti i 
> quattro punti. Allora la figura potrà essere
> A) sia un triangolo equilatero, sia un quadrato, ma non un cerchio.
> B) un quadrato, ma non un triangolo equilatero né un cerchio.
> C) sia un quadrato, sia un cerchio, ma non un triangolo equilatero. 
> D) una qualunque di quelle elencate.
> E) nessuna di quelle elencate.

**Topic:** [[topic_geometria_analitica|Geometria analitica]], [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_casework|Analisi per casi]], [[method_coordinate|Metodo delle coordinate]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*equilateral triangle, square, or circle*

![[src_kangourou_2018_junior_semif__prob3.png]]

```tikz
\begin{document}
\begin{tikzpicture}[x=0.5cm,y=0.5cm]
  % Squared paper: 11 columns (0..10), 5 rows (0..4), y increases upward
  \draw[gray, thin] (0,0) grid (10,4);
  % B=(col 3, row 0 from top) => tikz (3,4)
  % C=(col 6, row 0 from top) => tikz (6,4)
  % A=(col 2, row 3 from top) => tikz (2,1)
  % D=(col 8, row 3 from top) => tikz (8,1)
  \filldraw (3,4) circle[radius=2.5pt] node[below right, font=\small] {$B$};
  \filldraw (6,4) circle[radius=2.5pt] node[below right, font=\small] {$C$};
  \filldraw (2,1) circle[radius=2.5pt] node[below right, font=\small] {$A$};
  \filldraw (8,1) circle[radius=2.5pt] node[below right, font=\small] {$D$};
\end{tikzpicture}
\end{document}
```

> (Point 3) On a sheet of graph paper (a portion of which is shown in the figure), the four points A, B, C, and D are marked. Enrico wants to identify a figure that is an equilateral triangle, or a square, or a circle whose boundary passes through all four points. Then the figure could be
> A) be an equilateral triangle and a square, but not a circle.
> B) a square, but not an equilateral triangle or a circle.
> C) be a square, be a circle, but not an equilateral triangle.
> D) any one of those listed.
> E) None of those listed.


**Topic:** [[topic_geometria_analitica|Coordinate geometry]], [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_casework|Case analysis]], [[method_coordinate|Coordinate method]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_probabilita,method_simmetria,method_conteggio,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Probabilita che il numero di Alice superi quello di Barbara*

> (Punti 4) Alice e Barbara scelgono a caso e separatamente un numero intero compreso fra 1 e 2018. 
> I due numeri vengono quindi confrontati.  Qual è la probabilità che il numero scelto da Alice sia più 
> grande di quello scelto da Barbara?
> A) 2019/4036	
> B) 2017/4036		
> C) 2017/4038		
> D) 1/2
> E) Nessuna delle precedenti.

**Topic:** [[topic_probabilita|Probabilita e statistica]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]], [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** B
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*Probability that Alice's number exceeds Barbara's number*

> (Point 4) Alice and Barbara independently choose a whole number at random from among the numbers between 1 and 2018 inclusive. The two numbers are then compared. What is the probability that the number chosen by Alice is greater than the one chosen by Barbara?
> A) 2019/4036	
> B) 2017/4036		
> C) 2017/4038		
> D) 1/2
> E) None of the above.


**Topic:** [[topic_probabilita|Probability and statistics]]
**Metodo:** [[method_simmetria|Using symmetry]], [[method_conteggio|Combinatorial counting]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q05" data-atom="q05" data-title="Quesito 5" data-tags="topic_geometria_solida,method_coordinate,skill_ragionamento_geometrico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Rapporto volume cubo / tetraedro regolare inscritto*

> (Punti 4) In un cubo viene inscritto un tetraedro regolare i cui spigoli sono diagonali delle facce 
> del cubo. Qual è il rapporto tra il volume del cubo e il volume del tetraedro?
> A) 2	
> 	
> B) 3	
> 	
> C) 4/3		
> D) 3/2	
> E) 5/3

**Topic:** [[topic_geometria_solida|Geometria solida]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Risposta:** B
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*Ratio of volume: cube / inscribed regular tetrahedron*

> (Point 4) A regular tetrahedron is inscribed in a cube, with its edges being the diagonals of the cube's faces. What is the ratio of the volume of the cube to the volume of the tetrahedron?
> A) 2	
>
> B) 3	
>
> C) 4/3		
> D) 3/2	
> E) 5/3


**Topic:** [[topic_geometria_solida|Solid geometry]]
**Metodo:** [[method_coordinate|Coordinate method]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q06" data-atom="q06" data-title="Quesito 6" data-tags="topic_aritmetica,method_congruenze,skill_manipolazione_algebrica,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Cifra A in A111...11 di 2019 cifre divisibile per 7*

> (Punti 4) Il numero di 2019 cifre (in notazione decimale) A111...11, dove A è una cifra e le rimanen­
> ti 2018 cifre sono tutte 1, è divisibile per 7. Quale cifra è A?
> A) 2	
> 	
> B) 3              C) 4	
> 	
> D) 5	
> 	
> E) 9

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** D
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*The digit A in A111...11 of 2019—digits divisible by 7*

> (Point 4) The 2019-digit number (in decimal notation) A111...11, where A is a digit and the remaining 2018 digits are all 1, is divisible by 7. What digit is A?
> A) 2	
>
> B) 3              C) 4	
>
> D) 5	
>
> E) 9


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q07" data-atom="q07" data-title="Quesito 7" data-tags="topic_aritmetica,method_congruenze,method_casework,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Quanti primi r somma di due primi con uguale somma cifre*

> (Punti 5) Un numero primo r è somma di due numeri primi p e q. Accade inoltre che la somma 
> delle cifre di r coincide con la somma delle cifre di p sommata alla somma delle cifre di q. Quanti 
> sono i possibili numeri primi r che si trovano in questa situazione? (Attenzione: 1 non è un numero 
> primo!)
> A) Solo 1	
> 	
> B) Esattamente 2	
> 	
> C) Esattamente 3	
> 	
> D) Esattamente 4           
> E) Più di 4

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** E
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*How many prime numbers r are the sum of two primes with equal digit sums?*

> (Point 5) A prime number r is the sum of two prime numbers p and q. Furthermore, the sum of the digits of r equals the sum of the digits of p plus the sum of the digits of q. How many possible prime numbers r satisfy this condition? (Caution: 1 is not a prime number!)
> A) Only 1
>
> B) Exactly 2
>
> C) Exactly 3
>
> D) Exactly 4
> E) More than 4


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]], [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q08" data-atom="q08" data-title="Quesito 8" data-tags="topic_aritmetica,method_fattorizzazione,skill_casework_accurato,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Per quanti interi n il numero n/(n-10) e intero*

> (Punti 5) Per quanti numeri interi n il numero n/(n - 10) è intero?
> A) 4	
> 	
> B) 5	
> 	
> C) 7	
> 	
> D) 8	
> 	
> E) Infiniti

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** D
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*For how many integers n is n/(n-10) an integer?*

> (Point 5) For how many integer values of n is n/(n - 10) an integer?
> A) 4	
>
> B) 5	
>
> C) 7	
>
> D) 8	
>
> E) Infiniti


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q09" data-atom="q09" data-title="Quesito 9" data-tags="topic_aritmetica,topic_algebra,method_fattorizzazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Per cosa non e divisibile 2019×2018^2 - 2018×2019^2*

> (Punti 6) Il numero 201920182 - 201820192 non è divisibile per
> A) 99	 	
> B) 101		
> C) 121           D) 1001		
> E) 10001
> A
> B
> C
> D
> 
> Quesiti a risposta aperta

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]], [[Aritmetica e Teoria dei Numeri]]
**Risposta:** D
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*By what is 2019*2018^2 - 2018*2019^2 not divisible?*

> (Point 6) The number 201920182 - 201820192 is not divisible by
> A) 99	 	
> B) 101		
> C) 121           D) 1001		
> E) 10001
> A B C D
>
> Open-ended questions

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q10" data-atom="q10" data-title="Quesito 10" data-tags="topic_algebra,method_fattorizzazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Prodotto soluzioni intere di (97-x)^(1/4)+x^(1/4)=5*

> (Punti 4) Le soluzioni (reali) dell’equazione (97 - x) 1/4 + x 1/4 = 5 sono numeri interi. Quanto vale 
> il loro prodotto?

**Topic:** [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]]
**Risposta:** 1296
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*Produced complete solutions for (97-x)^(1/4)+x^(1/4)=5*

> (Point 4) The (real) solutions of the equation (97 - x)^{1/4} + x^{1/4} = 5 are integers. What is the value of their product?

**Topic:** [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q11" data-atom="q11" data-title="Quesito 11" data-tags="topic_aritmetica,method_telescoping,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*M-N tra somma dispari e somma pari minori di 1000*

> (Punti 5) Siano M la somma dei numeri interi positivi dispari minori di 1000 e N la somma dei 
> numeri interi positivi pari strettamente minori di 1000. Quanto vale M - N ?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_telescoping|Somme telescopiche]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 500
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*M-N between an odd sum and an even sum both less than 1000*

> (Point 5) Let M be the sum of the positive odd integers less than 1000, and let N be the sum of the positive even integers strictly less than 1000. What is the value of M - N?

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_telescoping|Telescoping sums]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q12" data-atom="q12" data-title="Quesito 12" data-tags="topic_geometria_piana,skill_modellizzazione,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Rapporto lunghezza fune / pezzo piu corto (dischi)*

> (Punti 5) Una fune a sezione circolare è ripartita con un taglio in due pezzi. Entrambi vengono 
> arrotolati a spirale su un tavolo in modo da ottenere approssimativamente due dischi. Il raggio di 
> uno dei due è il doppio del raggio dell’altro. Qual è il rapporto tra la lunghezza dell’intera fune e la 
> lunghezza del pezzo più corto? (Se necessario, approssima la risposta all’intero più vicino.)

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** 5
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*Cable length / shortest piece ratio (discs)*

> (Point 5) A rope with a circular cross-section is cut into two pieces. Both pieces are coiled in a spiral on a table to produce roughly two discs. The radius of one of the discs is twice the radius of the other. What is the ratio of the length of the entire rope to the length of the shorter piece? (If necessary, round the answer to the nearest whole number.)


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Abilita:** [[skill_modellizzazione|Modelling / translating the text]], [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q13" data-atom="q13" data-title="Quesito 13" data-tags="topic_probabilita,skill_manipolazione_algebrica,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Probabilità di segnare il primo rigore dato p>=uno=0,999*

> (Punti 6) Marco deve tirare tre calci di rigore. Conoscendosi, sa che la probabilità di segnare è 
> la stessa in tutti e tre e che quella di segnare in almeno uno dei tre è 0,999. Qual è la probabilità che 
> riesca a segnare quando tira il primo rigore? (Indica le cifre decimali dopo la virgola fino alla quarta: ad 
> es. se la probabilità fosse 0,81 scrivi la risposta come 8100.)

**Topic:** [[topic_probabilita|Probabilita e statistica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** 9000
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*Probability of scoring the first penalty, given p >= 1 = 0.999*

> (Point 6) Marco has to take three penalties. Knowing himself, he knows that the probability of scoring is the same for all three, and that the probability of scoring in at least one of the three is 0.999. What is the probability that he will manage to score when he takes the first penalty? (Indicate the decimal digits after the decimal point up to the fourth: e.g., if the probability were 0.81, write the answer as 8100.)


**Topic:** [[topic_probabilita|Probability and statistics]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q14" data-atom="q14" data-title="Quesito 14" data-tags="topic_algebra,topic_combinatoria,method_conteggio,skill_conteggio_sistematico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Quante coppie (a,b) interi in [-2018,2018] con 2a+b+6=0*

> (Punti 6) Per quante diverse coppie ordinate (a, b) di numeri interi relativi compresi fra - 2018 e 
> 2018, estremi inclusi, risulta 2a + b + 6 = 0?

**Topic:** [[topic_algebra|Algebra]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** 2019
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*How many pairs (a,b) of integers in [-2018,2018] satisfy 2a+b+6=0?*

> (Question 6) For how many distinct ordered pairs (a, b) of relative integers between -2018 and 2018, inclusive, does 2a + b + 6 = 0 hold?


**Topic:** [[topic_algebra|Algebra]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Combinatorial counting]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q15" data-atom="q15" data-title="Quesito 15" data-tags="topic_funzionali,topic_combinatoria,method_invarianti,method_estremalita,skill_astrazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Minimo valore tra quelli assegnati ai punti a media*

> (Punti 6) A ogni punto P del piano a coordinate intere è assegnato un numero intero non nega­
> tivo che risulta essere la media dei quattro numeri assegnati ai quattro punti che distano 1 da P. Al 
> punto (2018, 2018) è assegnato il numero 2018.
> Qual è il più piccolo dei valori che compaiono fra quelli assegnati al variare di P?

**Topic:** [[topic_funzionali|Equazioni funzionali / successioni]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_invarianti|Invarianti / monovarianti]], [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_astrazione|Astrazione / generalizzazione]]
**Area:** [[Algebra e Analisi]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** 2018
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*Minimum value among those assigned to the average points*

> (Point 6) To each point P in the plane with integer coordinates, a non-negative integer is assigned; this integer is the average of the four numbers assigned to the four points that are at distance 1 from P. The point (2018, 2018) is assigned the number 2018. What is the smallest of the values that appear among those assigned as P varies?


**Topic:** [[topic_funzionali|Functional equations / sequences]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_invarianti|Invariants / monovariants]], [[method_estremalita|Extremal principle]]
**Abilita:** [[skill_astrazione|Abstraction / generalisation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q16" data-atom="q16" data-title="Quesito 16" data-tags="topic_combinatoria,topic_aritmetica,method_conteggio,method_casi_conteggio,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Numeri tra 1 e 9999 con somma prime due cifre = altre due*

> (Punti 7) Quanti numeri interi compresi fra 0001 e 9999 incluso sono tali che la somma delle pri­
> me due cifre coincide con la somma delle altre due?

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_casi_conteggio|Conteggio per casi]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 669
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*Numbers between 1 and 9999 such that the sum of the first two digits equals the sum of the other two digits*

> (Point 7) How many integers between 0001 and 9999 inclusive are such that the sum of the first two digits equals the sum of the other two digits?


**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_casi_conteggio|Counting by cases]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q17" data-atom="q17" data-title="Quesito 17" data-tags="topic_combinatoria,topic_algebra,method_conteggio,method_fattorizzazione,skill_conteggio_sistematico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Valori m e n con 46 nuovi tipi di biglietti*

> (Punti 7) Una compagnia ferroviaria gestisce una linea con m stazioni. Ne fa poi costruire altre n, 
> con n > 1. Per ogni nuova tratta viene stampato un nuovo tipo di biglietto (attenzione: la tratta dalla 
> stazione A alla stazione B è diversa da quella da B a A). Se in totale vengono stampati 46 nuovi tipi 
> di biglietti, quanto valgono, nell’ordine, m e n?  (Ad esempio, se fosse m = 25 e n = 4, scrivi come risposta 
> 2504.)

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_algebra|Algebra]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Algebra e Analisi]]
**Risposta:** 1102
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*Valori m e n with 46 new types of tickets*

> (Point 7) A railway company operates a line with m stations. It then has n other stations built, where n > 1. For each new route, a new type of ticket is printed (note: the route from station A to station B is different from the route from B to A). If a total of 46 new types of tickets are printed, what are the values of m and n, in that order? (For example, if m = 25 and n = 4, write 2504 as the answer.)


**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_algebra|Algebra]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q18" data-atom="q18" data-title="Quesito 18" data-tags="topic_aritmetica,topic_combinatoria,method_conteggio,method_fattorizzazione,skill_conteggio_sistematico,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Quante terne ordinate (a,b,c) interi con a×b×c=45000*

> (Punti 8) Per quante terne ordinate (a, b, c) di numeri interi relativi accade che 
> a × b × c = 45.000? 
> 
> 1296
> 0500
> 0005
> 9000
> 2019
> 2018
> 0669
> 1102
> 3600

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_casework_accurato|Casework accurato]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** 3600
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/17csch1-7f-cVvjGdqKXJQd6PNOelNdNG/view)


<div class="qlang-split" data-lang="en"></div>


*How many ordered triples (a,b,c) of integers satisfy a*b*c=45000?*

> (Question 8) For how many ordered triples (a, b, c) of relative integers does a × b × c = 45,000?
>
> 1296 0500 0005 9000 2019 2018 0669 1102 3600


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
