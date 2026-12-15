---
title: Kangourou Semifinale individuale Benjamin 2024
tipo: gara
competition: Kangourou Semifinale individuale Benjamin 2024
family: kangourou
year: '2024'
level: kangourou
description: >-
  Kangourou Semifinale individuale Benjamin 2024: 18 quesiti (kangourou,
  Italia). Argomenti principali: Aritmetica / Teoria dei Numeri, Combinatoria,
  Algebra.
---
<div class="atom-reader" data-gara="Quesiti/src_kangourou_2024_benjamin_semifinale"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_algebra,method_fattorizzazione,skill_manipolazione_algebrica,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="it"></div>


*Prodotto dei tre numeri pensati da Adele, Beatrice, Cecilia*

> (Punti 2) Adele, Beatrice e Cecilia hanno pensato ciascuna un numero. Sommando il numero di 
> Adele a quello di Beatrice si ottiene 20, sommando il numero di Adele a quello di Cecilia si ottiene 
> 24, sommando il numero di Adele a quello di Beatrice e a quello di Cecilia si ottiene 44. Quanto si 
> ottiene se si moltiplicano tra loro i tre numeri? 
> A) 2024             B) 1012             C) 880             D) 440            E) 0 
> Risposta: E). Soluzione. La somma dei tre numeri coincide con la somma del doppio del numero di Adele e 
> degli altri due: allora il numero di Adele deve essere 0.

**Topic:** [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_lettura_attenta|Lettura attenta del testo]]
**Area:** [[Algebra e Analisi]]
**Risposta:** E
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*Product of the three numbers conceived by Adele, Beatrice, and Cecilia*

> (Point 2) Adele, Beatrice, and Cecilia each thought of a number. Adding Adele's number to Beatrice's gives 20; adding Adele's number to Cecilia's gives 24; adding Adele's number to Beatrice's and Cecilia's gives 44. What do you get if you multiply the three numbers together?
> A) 2024             B) 1012             C) 880             D) 440            E) 0 
> Answer: E). Solution. The sum of the three numbers is equal to the sum of twice Adele's number and the other two numbers; therefore, Adele's number must be 0.


**Topic:** [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_lettura_attenta|Careful reading of the text]]
**Area:** [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q02" data-atom="q02" data-title="Quesito 2" data-tags="topic_geometria_piana,method_estremalita,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Massimo numero di punti comuni a 2024 circonferenze*

> (Punti 3) Nel piano sono tracciate 2024 circonferenze tutte distinte tra loro. Quanti potrebbero 
> essere al massimo i punti comuni a tutte le circonferenze? 
> A) 0             B) 1             C) 2             D) 3            E) 1012 
> Risposta: C). Soluzione. Per due punti passano infinite circonferenze complanari (ogni punto dell’asse del 
> segmento che li ha come estremi è centro di una di esse), per tre punti ne passa una sola.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** C
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*Maximum number of common points of 2024 circles*

> (Point 3) In the plane, 2024 circles are drawn, all distinct from one another. What is the maximum possible number of points common to all the circles?
> A) 0             B) 1             C) 2             D) 3            E) 1012 
> Answer: C). Solution. An infinite number of coplanar circles pass through two points (each point on the perpendicular bisector of the segment having those two points as endpoints is the center of one of them); exactly one circle passes through three points.


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_estremalita|Extremal principle]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q03" data-atom="q03" data-title="Quesito 3" data-tags="topic_logica,topic_combinatoria,method_casework,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Numero al posto del punto interrogativo, consecutivi non connessi*

![[src_kangourou_2024_benjamin_semifinale__prob3.png]]

```tikz
\begin{document}
\begin{tikzpicture}[every node/.style={draw,circle,minimum size=0.7cm,thick}]
  \node (q) at (0,0) {?};
  \node (c) at (1.5,0) {};
  \node (t) at (3,0.8) {};
  \node (b) at (3,-0.8) {};
  \node (r) at (4.5,0) {};
  \draw[thick] (q)--(c)--(t)--(r)--(b)--(c);
\end{tikzpicture}
\end{document}
```

> (Punti 3) Ciascuno dei numeri 1, 2, 3, 4, 5 va collocato in 
> uno dei cerchi in figura (uno solo per cerchio) in modo che 
> due numeri consecutivi non stiano mai in due cerchi 
> connessi da un segmento. Quale numero va collocato al 
> posto del punto di domanda?  
> A) Solo 2.                   B) Solo 3.               C) 2 oppure 4. 
> D) 1 oppure 5.          E) Solo 1. 
> Risposta: B). Soluzione. Per verifica diretta sui 5 numeri. (bisogna che i vertici del rombo contengano 
> coppie di numeri consecutivi disposti ai vertici opposti)

**Topic:** [[topic_logica|Logica, giochi, strategie]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** B
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*Number in place of the question mark, consecutive, unconnected*

![[src_kangourou_2024_benjamin_semifinale__prob3.png]]

```tikz
\begin{document}
\begin{tikzpicture}[every node/.style={draw,circle,minimum size=0.7cm,thick}]
  \node (q) at (0,0) {?};
  \node (c) at (1.5,0) {};
  \node (t) at (3,0.8) {};
  \node (b) at (3,-0.8) {};
  \node (r) at (4.5,0) {};
  \draw[thick] (q)--(c)--(t)--(r)--(b)--(c);
\end{tikzpicture}
\end{document}
```

> (Point 3) Each of the numbers 1, 2, 3, 4, 5 must be placed in one of the circles in the figure (only one number per circle) so that two consecutive numbers are never in two circles connected by a line segment. Which number should be placed in place of the question mark?
> A) Only 2. B) Only 3. C) 2 or 4.
> D) 1 or 5. E) Only 1.
> Answer: B). Solution. By direct verification on the 5 numbers. (The vertices of the rhombus must contain pairs of consecutive numbers placed at opposite vertices.)

**Topic:** [[topic_logica|Logic, games and strategies]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_aritmetica,topic_combinatoria,method_congruenze,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*In quale riga si trova 2024 nella disposizione a moduli*

![[src_kangourou_2024_benjamin_semifinale__prob4.png]]

```tikz
\begin{document}
\begin{tikzpicture}[dot/.style={circle,fill,inner sep=2pt}]
  \foreach \x in {0,1,2,3,4} \node[dot] at (\x*0.6, 0) {};
  \foreach \y in {1,2,3} {
    \node[dot] at (0, -\y*0.6) {};
    \node[dot] at (4*0.6, -\y*0.6) {};
  }
  \node[dot] at (0, -4*0.6) {};
  \foreach \x in {3,4,5,6} \node[dot] at (\x*0.6, -4*0.6) {};
\end{tikzpicture}
\end{document}
```

> (Punti 4) Immagina di elencare tutti n numeri interi da 1 in poi disponendoli come indicato dalla 
> figura, dove ogni “segmento verticale” e ogni “segmento orizzontale” di numeri consecutivi ne 
> contiene esattamente 5. In quale riga, partendo dall’alto, si trova il numero 2.024? 
> Riga 1 
> → 
> 5 
> 6 
> 7 
> 8 
> 9 
>  
>  
>  
> 21 
> 22 
> 23 
> 24 
> 25 
>  
>  
>  
> Riga 2 
> → 
> 4 
>  
>  
>  
> 10 
>  
>  
>  
> 20 
>  
>  
>  
> 26 
>  
>  
>  
> Riga 3 
> → 
> 3 
>  
>  
>  
> 11 
>  
>  
>  
> 19 
>  
>  
>  
> 27 
>  
>  
>  
> Riga 4 
> → 
> 2 
>  
>  
>  
> 12 
>  
>  
>  
> 18 
>  
>  
>  
> 28 
>  
>  
>  
> Riga 5 
> → 
> 1 
>  
>  
>  
> 13 
> 14 
> 15 
> 16 
> 17 
>  
>  
>  
> 29 
> 30 
> 31 
> … 
> A) La prima.     B) La seconda.     C) La terza.     D) La quarta.      E) La quinta. 
> Risposta: A). Soluzione.  La disposizione è costituita da un 
> allineamento di moduli come quello in figura, ognuno dei quali 
> ospita 16 interi consecutivi. Si ha 2.024 = 16 × 126 + 8: allora 
> 2.024 si trova nella stessa riga del numero 8, dunque nella prima.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*In which row is 2024 located in the module layout?*

![[src_kangourou_2024_benjamin_semifinale__prob4.png]]

```tikz
\begin{document}
\begin{tikzpicture}[dot/.style={circle,fill,inner sep=2pt}]
  \foreach \x in {0,1,2,3,4} \node[dot] at (\x*0.6, 0) {};
  \foreach \y in {1,2,3} {
    \node[dot] at (0, -\y*0.6) {};
    \node[dot] at (4*0.6, -\y*0.6) {};
  }
  \node[dot] at (0, -4*0.6) {};
  \foreach \x in {3,4,5,6} \node[dot] at (\x*0.6, -4*0.6) {};
\end{tikzpicture}
\end{document}
```

> (Point 4) Imagine listing all n integers starting from 1 and arranging them as shown in the figure, where each "vertical segment" and each "horizontal segment" of consecutive numbers contains exactly 5 numbers. In which row, counting from the top, is the number 2,024 located? Row 1 → 5 6 7 8 9
>
>
>
> 21 22 23 24 25
>
>
>
> Riga 2 → 4
>
>
>
> 10
>
>
>
> 20
>
>
>
> 26
>
>
>
> Riga 3 → 3
>
>
>
> 11
>
>
>
> 19
>
>
>
> 27
>
>
>
> Riga 4 → 2
>
>
>
> 12
>
>
>
> 18
>
>
>
> 28
>
>
>
> Riga 5 → 1
>
>
>
> 13 14 15 16 17
>
>
>
> 29 30 31 …
> A) The first. B) The second. C) The third. D) The fourth. E) The fifth.
> Answer: A). Solution. The arrangement consists of an alignment of modules like the one in the figure, each of which holds 16 consecutive integers. We have 2,024 = 16 × 126 + 8: therefore, 2,024 is in the same row as the number 8, hence in the first row.

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q05" data-atom="q05" data-title="Quesito 5" data-tags="topic_aritmetica,topic_algebra,method_casework,method_fattorizzazione,skill_manipolazione_algebrica,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Numero di cioccolatini regalati (rimasti = ricevuti)*

> (Punti 4) La mamma ha regalato ai suoi figli dei cioccolatini, lo stesso numero a tutti. Quando 
> ognuno ne ha mangiati 6, si sono resi conto che, complessivamente, i cioccolatini rimasti sono tanti 
> quanti ciascuno ne aveva ricevuti dalla mamma. Qual è il numero di cioccolatini che la mamma ha 
> regalato in totale?   
> A) 27             B) 48             C) 36             D) 21            E) Potrebbe non essere alcuno dei precedenti. 
> ?
>  
>  
>  
> • 
>  
>  
>  
> • 
>  
>  
>  
> • 
>  
>  
>  
> • 
>  
>  
>  
> • 
>  
>  
>  
> • 
>  
>  
>  
> • 
>  
>  
>  
> 
> Risposta: E). Soluzione. Se n è il numero dei figli, il numero cercato deve essere tale che, sottraendogli 6n, si 
> ottenga 1/n del numero stesso. Questo è vero per 27 se n = 3 ma anche, per esempio, per 32 se n = 4.  
> Oppure:  
> Se n è il numero dei figli e k il numero di cioccolatini per ogni figlio, 6n = k(n – 1), cioè 𝑘= 
> 6𝑛
> 𝑛−1. Dato che  
> n – 1 divide n solo per n=2, bisogna che n – 1 sia un divisore di 6: per n=2, k=12 e numero totale di cioccolatini 
> 24; per n=3, k=9 e numero totale di cioccolatini 27; per n=4, k=8 e numero totale di cioccolatini 32; per n=7, 
> k=7 e numero totale di cioccolatini 49.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]]
**Metodo:** [[method_casework|Analisi per casi]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_casework_accurato|Casework accurato]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]
**Risposta:** E
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*Number of chocolates given (remaining = received)*

> (Question 4) Mom gave her children some chocolates—the same number to each of them. When each person had eaten 6 chocolates, they realized that, in total, the number of chocolates left was the same as the number each person had received from Mom. What is the total number of chocolates Mom gave?
> A) 27 B) 48 C) 36 D) 21 E) It might not be any of the above.
> ?
>
>
>
> •
>
>
>
> •
>
>
>
> •
>
>
>
> •
>
>
>
> •
>
>
>
> •
>
>
>
> •
>
>
>
>
> Answer: E). Solution. If n is the number of children, the number sought must be such that, when 6n is subtracted from it, 1/n of the number itself is obtained. This holds for 27 if n = 3, but also, for example, for 32 if n = 4. Alternatively: If n is the number of children and k is the number of chocolates per child, then 6n = k(n – 1), that is, k = 6n/(n – 1). Since n – 1 divides n only when n = 2, n – 1 must be a divisor of 6: for n = 2, k = 12 and the total number of chocolates is 24; for n = 3, k = 9 and the total number of chocolates is 27; for n = 4, k = 8 and the total number of chocolates is 32; for n = 7, k = 7 and the total number of chocolates is 49.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_algebra|Algebra]]
**Metodo:** [[method_casework|Case analysis]], [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q06" data-atom="q06" data-title="Quesito 6" data-tags="topic_combinatoria,topic_aritmetica,method_casework,skill_conteggio_sistematico,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*In quanti modi ripartire 1..8 in coppie con differenza costante*

> (Punti 4) Vuoi ripartire l’insieme dei numeri 1, 2, 3, 4, 5, 6, 7, 8 in quattro coppie di numeri tali che 
> la differenza fra il maggiore e il minore dei numeri di ogni coppia sia sempre la stessa. In quanti 
> diversi modi lo puoi fare? 
> A) 2            B) 3            C) 4              D) 5            E) 6 
> Risposta: B). Soluzione.  Le differenze da prendere in esame sono solo 1, 2, 3 e 4: il numero 4 non ha 
> differenza maggiore di 4 con alcuno degli altri. Ogni possibile differenza determina una e una sola ripartizione. 
> Per 1 abbiamo le coppie {1, 2}, {3, 4}, {5, 6}, {7, 8}; per 2 abbiamo le coppie {1, 3}, {2, 4}, {5, 7}, {6, 8}; 
> per 4 abbiamo le coppie {1, 5}, {2, 6}, {3, 7}, {4, 8}. Con 3 non è possibile procedere: sia 2 sia 8 dovrebbero 
> essere in coppia con 5.

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_casework_accurato|Casework accurato]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Aritmetica e Teoria dei Numeri]]
**Risposta:** B
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*In how many ways can 1..8 be partitioned into pairs with a constant difference?*

> (Point 4) You want to partition the set of numbers 1, 2, 3, 4, 5, 6, 7, 8 into four pairs of numbers such that the difference between the larger and the smaller number in each pair is always the same. In how many different ways can you do this?
> A) 2            B) 3            C) 4              D) 5            E) 6 
> Answer: B). Solution. The differences to be considered are only 1, 2, 3, and 4: number 4 has no difference greater than 4 with any of the others. Each possible difference determines exactly one partition. For 1, we have the pairs {1, 2}, {3, 4}, {5, 6}, {7, 8}; for 2, we have the pairs {1, 3}, {2, 4}, {5, 7}, {6, 8}; for 4, we have the pairs {1, 5}, {2, 6}, {3, 7}, {4, 8}. With 3, it is impossible to proceed: both 2 and 8 would have to be paired with 5.


**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q07" data-atom="q07" data-title="Quesito 7" data-tags="topic_logica,method_casework,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Chi ha mentito tra i quattro nipotini*

> (Punti 5) La nonna prepara alcuni dolcetti; raccomanda ai suoi nipotini di aspettare a mangiarli e 
> si allontana per pochi minuti. Un nipotino disobbedisce e mangia un dolcetto. La nonna ritorna, 
> scopre che manca un dolcetto e chiede ai nipotini: “Chi è stato?” 
> Angelo risponde: “Non sono stato io”.  
> Bruno risponde: “È stato Carlo”.  
> Donato risponde: “È stato Bruno”.  
> Carlo risponde: “Donato ha detto una bugia”.  
> Uno solo ha mentito. Chi? 
> A) Angelo               B) Bruno               C) Carlo               D) Donato 
> E) Potrebbe aver mentito Bruno oppure Donato, ma non è possibile stabilirlo con certezza. 
> Risposta: D) Sol. Se il disobbediente fosse stato Angelo, mentirebbero sia Bruno, sia Donato. Se fosse stato 
> Bruno, oltre a lui mentirebbe anche Carlo. Se fosse stato Donato, oltre a lui mentirebbe Bruno. Allora è stato 
> Carlo, ed è Donato che ha mentito.

**Topic:** [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** D
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*Who lied among the four grandchildren?*

> (Point 5) The grandmother prepares some little treats; she tells her grandchildren to wait before eating them and leaves for a few minutes. One grandchild disobeys and eats a little treat. The grandmother comes back, finds that one little treat is missing, and asks the grandchildren, "Who did it?" Angelo answers, "It wasn't me." Bruno answers, "It was Carlo." Donato answers, "It was Bruno." Carlo answers, "Donato told a lie." Only one person lied. Who?
> A) Angelo B) Bruno C) Carlo D) Donato
> E) Either Bruno or Donato might have lied, but it cannot be determined with certainty.
> Answer: D) Sol. If the disobedient one had been Angelo, both Bruno and Donato would have lied. If it had been Bruno, besides him, Carlo would also have lied. If it had been Donato, besides him, Bruno would also have lied. So it was Carlo, and it was Donato who lied.

**Topic:** [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q08" data-atom="q08" data-title="Quesito 8" data-tags="topic_algebra,topic_aritmetica,method_casework,method_fattorizzazione,skill_manipolazione_algebrica,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma dei due numeri di Sofia da 2(5x+y)=212*

> (Punti 5) Sofia ha in mente due numeri interi positivi minori di 20 che differiscono per più di 2. 
> Ne moltiplica uno per 5, somma l’altro al prodotto che ha ottenuto e raddoppia il risultato: ottiene 
> così 212. Qual è la somma dei due numeri che aveva in mente?   
> A) 26             B) 27              C) 28            D) 29              E) 30 
> Risposta E). Sol. Se x e y sono i due numeri, deve essere (5x + y) × 2 = 10x + 2y = 212. Poiché 2y può essere 
> al massimo 38, 10x deve essere almeno 174, che per noi significa almeno 180 e, ovviamente, non più di 190. 
> x = 18 comporterebbe y = 16, non accettabili. Allora x = 19 e y = 11.

**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_casework|Analisi per casi]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_lettura_attenta|Lettura attenta del testo]]
**Area:** [[Algebra e Analisi]], [[Aritmetica e Teoria dei Numeri]]
**Risposta:** E
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*Sum of Sofia's two numbers from 2(5x+y)=212*

> (Question 5) Sofia has in mind two positive integers less than 20 that differ by more than 2. She multiplies one of them by 5, adds the other to the product she obtained, and doubles the result: she thus gets 212. What is the sum of the two numbers she had in mind?
> A) 26             B) 27              C) 28            D) 29              E) 30 
> Answer E). Sol. If x and y are the two numbers, then (5x + y) × 2 = 10x + 2y = 212. Since 2y can be at most 38, 10x must be at least 174, which for us means at least 180 and, obviously, no more than 190. x = 18 would give y = 16, which are not acceptable. So x = 19 and y = 11.


**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_casework|Case analysis]], [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_lettura_attenta|Careful reading of the text]]
**Area:** [[Algebra e Analisi|Algebra and analysis]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q09" data-atom="q09" data-title="Quesito 9" data-tags="topic_aritmetica,topic_combinatoria,method_congruenze,method_conteggio,method_casi_conteggio,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Quanti blocchi di 2024...2024 divisibili per 4*

> (Punti 6) Considera l’allineamento di cifre 
> 202420242024…20242024 
> dove la quaterna ordinata 2024 compare 1.012 volte. Ogni blocco che sia formato da un qualunque 
> numero di cifre consecutive in questo allineamento e non incominci con 0 individua un numero 
> intero un numero intero (ad esempio il blocco 4202420, che parte dalla quarta cifra e termina con la 
> decima oppure dall’ottava e termina con la quattordicesima e così via, individua il numero 
> 4.202.420). Quanti numeri interi tutti diversi tra loro, determinati da blocchi ammissibili, risultano 
> divisibili per 4?   
> A) 2021             B) 2024             C) 2025             D) 6067            E) 6070 
> 
> Risposta: E). Soluzione. Tutti e soli i numeri che ci interessano non possono terminare con 2 (infatti nessun 
> numero di almeno tre cifre che termini con 02 o 42 è divisibile per 4), ma possono terminare con 0 (cioè, per 
> noi, con 20) o con 4. Ogni blocco accettabile che termini con 0 deve iniziare con 20 o con 2420 o con 420 e 
> può essere seguito da una quantità di 2420 consecutivi che varia da 0 a 1.011 per 20 e da 0 a 1.010 per 2420 e 
> 420, per un totale di 3.034 possibilità. Ogni blocco accettabile che termini con 4 deve iniziare con 2024 o con 
> 24 o con 4 e le possibilità sono 1.012 in ciascun caso, per un totale di 3.036. 
>  
>  
> Quesiti a risposta aperta

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_conteggio|Conteggio combinatorio]], [[method_casi_conteggio|Conteggio per casi]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** E
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*How many blocks of 2024...2024 divisible by 4?*

> (Point 6) Consider the sequence of digits 202420242024…20242024 in which the ordered quadruple 2024 appears 1,012 times. Each block formed by any number of consecutive digits in this sequence and not beginning with 0 identifies an integer (for example, the block 4202420, which starts at the fourth digit and ends at the tenth, or starts at the eighth digit and ends at the fourteenth, and so on, identifies the number 4,202,420). How many integers, all distinct from one another, determined by admissible blocks, are divisible by 4?
> A) 2021             B) 2024             C) 2025             D) 6067            E) 6070 
>
> Answer: E). Solution. All and only the numbers that concern us cannot end in 2 (indeed, no number with at least three digits that ends in 02 or 42 is divisible by 4), but they can end in 0 (that is, for us, in 20) or in 4. Every acceptable block that ends in 0 must begin with 20 or with 2420 or with 420 and may be followed by a number of consecutive 2420s ranging from 0 to 1,011 for 20 and from 0 to 1,010 for 2420 and 420, for a total of 3,034 possibilities. Every acceptable block that ends in 4 must begin with 2024 or with 24 or with 4, and there are 1,012 possibilities in each case, for a total of 3,036.
>
>
> Open-ended questions


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]], [[method_conteggio|Combinatorial counting]], [[method_casi_conteggio|Counting by cases]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q10" data-atom="q10" data-title="Quesito 10" data-tags="topic_aritmetica,method_congruenze,method_estremalita,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Numero di tre cifre divisibile per 4 con massima somma cifre*

> (Punti 4) Tra i numeri interi che hanno tre cifre e sono divisibili per 4, qual è quello per il quale 
> la somma delle cifre è la più alta possibile? 
> Risposta: 0988. Soluzione. La somma più alta possibile delle cifre di un numero di tre cifre è 27 (999); il 
> numero (pari) 998 non è divisibile per 4: occorre dunque diminuire ancora di un’unità (e 898 non è divisibile 
> per 4).

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 0988
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*A three-digit number divisible by 4 with the maximum digit sum*

> (Point 4) Among the three-digit integers divisible by 4, which one has the highest possible sum of its digits? Answer: 0988. Solution. The highest possible sum of the digits of a three-digit number is 27 (999); the (even) number 998 is not divisible by 4: therefore, it must be reduced by another unit (and 898 is not divisible by 4).

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]], [[method_estremalita|Extremal principle]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q11" data-atom="q11" data-title="Quesito 11" data-tags="topic_aritmetica,topic_funzionali,method_backward,method_ricorsione,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Francobolli nella prima busta (ricorrenza di Fibonacci a ritroso)*

> (Punti 5) Ci sono sei buste numerate allineate: dalla terza in poi, ognuna contiene tanti francobolli 
> quanti ne contengono complessivamente le due immediatamente precedenti. La sesta contiene 71 
> francobolli, la quinta ne contiene 43. Quanti francobolli contiene la prima? 
> Risposta: 0002. Soluzione. Procedendo a ritroso, la quarta ne contiene 71 – 43 = 28, la terza 43 – 28 = 15, la 
> seconda 28 – 15 = 13, la prima 15 – 13 = 2.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_funzionali|Equazioni funzionali / successioni]]
**Metodo:** [[method_backward|Ragionamento all'indietro]], [[method_ricorsione|Ricorsione]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]
**Risposta:** 0002
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*Stamps in the first envelope (retrograde Fibonacci recurrence)*

> (Point 5) There are six numbered envelopes arranged in a line: from the third onward, each contains as many stamps as the two immediately preceding ones contain in total. The sixth contains 71 stamps, and the fifth contains 43. How many stamps does the first contain? Answer: 0002. Solution. Working backwards, the fourth contains 71 – 43 = 28 stamps, the third contains 43 – 28 = 15 stamps, the second contains 28 – 15 = 13 stamps, and the first contains 15 – 13 = 2 stamps.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_funzionali|Functional equations / sequences]]
**Metodo:** [[method_backward|Working backwards]], [[method_ricorsione|Recursion]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q12" data-atom="q12" data-title="Quesito 12" data-tags="topic_geometria_solida,method_conteggio,skill_ragionamento_geometrico,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Numero di facce di un 2024-antiprisma*

![[src_kangourou_2024_benjamin_semifinale__prob12.png]]

> (Punti 5) Un n-antiprisma è un solido come quello suggerito dalla figura. Ha 
> una base inferiore e una base superiore che sono poligoni regolari congruenti di n 
> lati e una superficie laterale costituita da triangoli ottenuti congiungendo ogni 
> coppia di vertici adiacenti di ciascuna base con uno dei vertici dell’altra, sempre 
> come suggerito dalla figura. Quante facce ha, comprese le basi, un 2024-
> antiprisma? 
> Risposta: 4050. Soluzione. Ogni lato di ogni base genera una e una sola faccia della superficie laterale.

**Topic:** [[topic_geometria_solida|Geometria solida]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Geometria]]
**Risposta:** 4050
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*Number of faces of a 2024-antiprism*

![[src_kangourou_2024_benjamin_semifinale__prob12.png]]

> (Point 5) An n-antiprism is a solid such as the one suggested by the figure. It has a lower base and an upper base that are congruent regular n-gons, and a lateral surface consisting of triangles formed by joining each pair of adjacent vertices of each base to one of the vertices of the other base, again as suggested by the figure. How many faces, including the bases, does a 2024-antiprism have? Answer: 4050. Solution. Each side of each base generates exactly one face of the lateral surface.


**Topic:** [[topic_geometria_solida|Solid geometry]]
**Metodo:** [[method_conteggio|Combinatorial counting]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q13" data-atom="q13" data-title="Quesito 13" data-tags="topic_aritmetica,method_estremalita,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma cifre del prodotto di 9 numeri 2 o 3 tra 600 e 1000*

> (Punti 6) Ho moltiplicato fra loro 9 numeri: ognuno di essi è 2 oppure 3. Il risultato di tale 
> operazione è un numero compreso fra 600 e 1.000. Qual è la somma delle cifre di questo numero? 
> Risposta: 0021. Soluzione. Si ha 29 = 512 < 600, dunque almeno uno dei fattori deve essere 3. D’altra parte, 
> se almeno due fattori fossero 3, il prodotto sarebbe maggiore o uguale a 9 × 27 > 1.000. Allora 8 fattori sono 2 
> e uno solo è 3, con 768 come risultato dell’operazione.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 0021
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*Sum of the digits of the product of 9 numbers, each being 2 or 3, between 600 and 1000*

> (Point 6) I multiplied 9 numbers together: each of them is either 2 or 3. The result of this operation is a number between 600 and 1,000. What is the sum of the digits of this number? Answer: 0021. Solution. We have 2^9 = 512 < 600, so at least one of the factors must be 3. On the other hand, if at least two factors were 3, the product would be greater than or equal to 9 × 27 > 1,000. Therefore, 8 factors are 2 and only one is 3, with 768 as the result of the operation.

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_estremalita|Extremal principle]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q14" data-atom="q14" data-title="Quesito 14" data-tags="topic_aritmetica,topic_geometria_solida,method_estremalita,method_casework,skill_casework_accurato,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma minima di sei numeri coprimi sulle facce di un cubo*

![[src_kangourou_2024_benjamin_semifinale__prob14.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \def\s{0.8}
  \draw[thick] (\s*0.5,-\s*0.5) rectangle (\s*1.5,\s*0.5); \node at (\s*1,0) {2};
  \draw[thick] (-\s*0.5,-\s*1.5) rectangle (\s*0.5,-\s*0.5); \node at (0,-\s) {1};
  \draw[thick] (\s*0.5,-\s*1.5) rectangle (\s*1.5,-\s*0.5); \node at (\s,-\s) {3};
  \draw[thick] (\s*1.5,-\s*1.5) rectangle (\s*2.5,-\s*0.5); \node at (\s*2,-\s) {5};
  \draw[thick] (\s*2.5,-\s*1.5) rectangle (\s*3.5,-\s*0.5); \node at (\s*3,-\s) {7};
  \draw[thick] (\s*0.5,-\s*2.5) rectangle (\s*1.5,-\s*1.5); \node at (\s,-\s*2) {4};
\end{tikzpicture}
\end{document}
```

> (Punti 6) Su ogni faccia di un cubo è scritto un numero intero positivo e i sei numeri sono tutti 
> diversi fra loro. Sai che, comunque tu consideri due facce adiacenti, l’unico divisore comune ai due 
> numeri che vi compaiono è 1. Quanto deve valere, al minimo, la somma dei sei numeri? Ricordiamo 
> che si dice che due facce sono adiacenti se hanno uno spigolo in comune. 
> Risposta: 0022. Soluzione. È chiaro che il numero 6 non può venire impiegato in quanto 
> si verrebbe necessariamente a trovare in una faccia adiacente a quella con 2 o a quella con 
> 3 o a quella con 4.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_geometria_solida|Geometria solida]]
**Metodo:** [[method_estremalita|Principio di estremalita]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Geometria]]
**Risposta:** 0022
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*Minimum sum of six coprime numbers on the faces of a cube*

![[src_kangourou_2024_benjamin_semifinale__prob14.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \def\s{0.8}
  \draw[thick] (\s*0.5,-\s*0.5) rectangle (\s*1.5,\s*0.5); \node at (\s*1,0) {2};
  \draw[thick] (-\s*0.5,-\s*1.5) rectangle (\s*0.5,-\s*0.5); \node at (0,-\s) {1};
  \draw[thick] (\s*0.5,-\s*1.5) rectangle (\s*1.5,-\s*0.5); \node at (\s,-\s) {3};
  \draw[thick] (\s*1.5,-\s*1.5) rectangle (\s*2.5,-\s*0.5); \node at (\s*2,-\s) {5};
  \draw[thick] (\s*2.5,-\s*1.5) rectangle (\s*3.5,-\s*0.5); \node at (\s*3,-\s) {7};
  \draw[thick] (\s*0.5,-\s*2.5) rectangle (\s*1.5,-\s*1.5); \node at (\s,-\s*2) {4};
\end{tikzpicture}
\end{document}
```

> (Point 6) On each face of a cube, a positive integer is written, and the six numbers are all different from one another. You know that, no matter which two adjacent faces you consider, the only common divisor of the two numbers appearing on them is 1. What must the sum of the six numbers be, at minimum? Recall that two faces are said to be adjacent if they share an edge. Answer: 0022. Solution. It is clear that the number 6 cannot be used, since it would necessarily end up on a face adjacent to the face bearing 2, or to the face bearing 3, or to the face bearing 4.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_geometria_solida|Solid geometry]]
**Metodo:** [[method_estremalita|Extremal principle]], [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Geometria|Geometry]]



<span class="atom-split" id="q15" data-atom="q15" data-title="Quesito 15" data-tags="topic_aritmetica,method_estremalita,skill_astrazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Minimo numero di numeri da dire per cancellare 2..60*

> (Punti 6) Ho scritto su un foglio tutti i numeri interi da 2 a 60 inclusi. Ho poi dato il foglio ad un 
> amico insieme alla seguente istruzione: ogni volta che io dico un numero, devi cancellare dal foglio 
> quel numero e tutti i suoi multipli. Voglio che, alla fine, tutti i numeri scritti sul foglio siano 
> cancellati. Quanti numeri, al minimo, devo dire? 
>  
> 2  
> 1 3 5 7 
>  
> 4  
>  
> 
> Risposta: 0017. Soluzione. Devo chiedergli di cancellare tutti i numeri primi minori di 60, cioè quelli che non 
> hanno divisori diversi da 1 e da sé stessi.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_astrazione|Astrazione / generalizzazione]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 0017
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*Minimum number of numbers to say to cancel 2..60*

> (Point 6) I wrote down on a sheet of paper all the integers from 2 to 60 inclusive. I then gave the sheet to a friend along with the following instruction: every time I say a number, you must cross out that number and all of its multiples from the sheet. I want all the numbers written on the sheet to be crossed out in the end. What is the minimum number of numbers I must say?
>
> 2 1 3 5 7
>
> 4
>
>
> Answer: 0017. Solution. I must ask him to delete all prime numbers less than 60, that is, those that have no divisors other than 1 and themselves.

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_estremalita|Extremal principle]]
**Abilita:** [[skill_astrazione|Abstraction / generalisation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q16" data-atom="q16" data-title="Quesito 16" data-tags="topic_aritmetica,topic_combinatoria,method_casework,skill_casework_accurato,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*In quanti modi ripartire 1..18 in coppie con somma quadrato*

> (Punti 7) L’insieme dei numeri interi tra 1 e 18 inclusi va ripartito in nove coppie, in modo che la 
> somma dei due numeri che compongono ogni coppia sia un quadrato perfetto. In quanti diversi 
> modi è possibile farlo? 
> Risposta: 0001. Soluzione. I quadrati perfetti ottenibili sommando i due numeri delle varie coppie possono 
> essere solo 4, 9, 16 o 25. Si vede immediatamente che alcuni accoppiamenti sono obbligati: (18, 7), (17, 8), 
> (16, 9); inoltre, visto che 9 – 2 = 7, è obbligato anche l’accoppiamento (2, 14). Da quest’ultimo segue però che 
> anche tutti gli altri sono obbligati: si deve avere (11, 5), dunque nell’ordine (4, 12), (13, 3), (6, 10), (1, 15).

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** 0001
**Fonte:** [apri PDF p.4](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*In how many ways can 1..18 be split into pairs whose sum is a perfect square?*

> (Point 7) The set of integers from 1 to 18 inclusive is to be divided into nine pairs such that the sum of the two numbers in each pair is a perfect square. In how many different ways is this possible? Answer: 0001. Solution. The perfect squares obtainable by adding the two numbers in the various pairs can only be 4, 9, 16, or 25. It is immediately apparent that some pairings are forced: (18, 7), (17, 8), (16, 9); moreover, since 9 – 2 = 7, the pairing (2, 14) is also forced. However, from this last one it follows that all the others are also forced: we must have (11, 5), and therefore, in order, (4, 12), (13, 3), (6, 10), (1, 15).


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q17" data-atom="q17" data-title="Quesito 17" data-tags="topic_aritmetica,topic_algebra,method_telescoping,skill_manipolazione_algebrica,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Prodotto del primo e ultimo intero con cubi consecutivi = 2024*

> (Punti 7) Sommando i cubi di alcuni numeri interi positivi consecutivi si ottiene come risultato 
> 2024. Quanto vale il prodotto del primo con l’ultimo di questi interi? Può essere utile ricordare che, per 
> ogni intero positivo n, la somma dei cubi dei primi n interi positivi coincide con il quadrato della somma di 
> questi primi n interi.   
> Risposta: 0018. Sol. La somma dei primi n interi positivi vale n(n + 1)/2: velocemente si trova allora che 452 
> = 2025 è la somma dei cubi degli interi da 1 a 9. Dunque 2024 è la somma dei cubi degli interi da 2 a 9.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]]
**Metodo:** [[method_telescoping|Somme telescopiche]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]
**Risposta:** 0018
**Fonte:** [apri PDF p.4](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*Product of the first and last integers with consecutive cubes = 2024*

> (Point 7) By adding the cubes of some consecutive positive integers, the result is
> 2024. What is the product of the first and the last of these integers? It may be helpful to remember that, for
> For every positive integer n, the sum of the cubes of the first n positive integers equals the square of the sum of these first n integers. Answer: 0018. Sol. The sum of the first n positive integers is n(n + 1)/2; it is then quickly found that 452 = 2025 is the sum of the cubes of the integers from 1 to 9. Hence 2024 is the sum of the cubes of the integers from 2 to 9.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_algebra|Algebra]]
**Metodo:** [[method_telescoping|Telescoping sums]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q18" data-atom="q18" data-title="Quesito 18" data-tags="topic_aritmetica,topic_geometria_piana,skill_modellizzazione,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Per quanti secondi Aldo aspetta Bernardo (raggi ruote)*

> (Punti 8) Le ruote della bicicletta di Aldo hanno un raggio di 30 cm, quelle della bicicletta di 
> Bernardo un raggio di 24 cm. Aldo e Bernardo iniziano a pedalare allo stesso istante nella stessa 
> direzione e, a parità di tempo, il numero di giri fatti dalle loro ruote è lo stesso e si mantiene costante 
> durante la pedalata. Dopo 15 minuti Aldo si ferma per aspettare Bernardo. Per quanti secondi lo 
> dovrà aspettare?  
> Risposta: 0225. Soluzione. Il rapporto tra le lunghezze dei raggi (A/B) è 5/4, la lunghezza della circonferenza 
> è proporzionale al raggio dunque la proporzione inversa vale tra i tempi necessari a percorrere una stessa 
> distanza. Allora per arrivare dove è arrivato Aldo, a Bernardo serve 5/4 del tempo impiegato da Aldo, dunque 
> 1/4 in più del tempo da lui impiegato finora.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_geometria_piana|Geometria piana]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Geometria]]
**Risposta:** 0225
**Fonte:** [apri PDF p.4](https://drive.google.com/file/d/1OAmusb-x449TC7MxeV09o-WNl3U7P-Sn/view)


<div class="qlang-split" data-lang="en"></div>


*For how many seconds does Aldo wait for Bernardo (wheel radii)?*

> (Point 8) The wheels of Aldo's bicycle have a radius of 30 cm, and those of Bernardo's bicycle have a radius of 24 cm. Aldo and Bernardo start pedaling at the same instant in the same direction, and, over the same period of time, their wheels complete the same number of revolutions, which remains constant during pedaling. After 15 minutes, Aldo stops to wait for Bernardo. For how many seconds will he have to wait? Answer: 0225. Solution. The ratio of the radii (A/B) is 5/4; the circumference is proportional to the radius, so the inverse proportion holds for the times needed to cover the same distance. Therefore, to reach where Aldo has arrived, Bernardo needs 5/4 of the time Aldo took, which means 1/4 more than the time Aldo has taken so far.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_geometria_piana|Plane geometry]]
**Abilita:** [[skill_modellizzazione|Modelling / translating the text]], [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Geometria|Geometry]]
