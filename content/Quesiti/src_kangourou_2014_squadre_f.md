---
title: Kangourou Coppa Squadre 2014 Finale
tipo: gara
competition: Kangourou Coppa Squadre 2014 Finale
family: kangourou
year: '2014'
level: squadre
description: >-
  Kangourou Coppa Squadre 2014 Finale: 15 quesiti (squadre, Italia). Argomenti
  principali: Aritmetica / Teoria dei Numeri, Logica, giochi, strategie,
  Algebra.
---
<div class="atom-reader" data-gara="Quesiti/src_kangourou_2014_squadre_f"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_aritmetica,method_colorazione,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Piu grande primo <30 somma di due primi*

> Un numero primo  
> Qual è il più grande numero primo minore di 30 che può essere espresso come somma di due 
> numeri primi?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_colorazione|Colorazione / parita]]
**Abilita:** [[skill_casework_accurato|Casework accurato]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 19
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*Largest prime less than 30 as a sum of two primes*

> A prime number What is the largest prime number less than 30 that can be expressed as the sum of two prime numbers?

**Topic:** [[topic_aritmetica|Arithmetic / number theory]]
**Metodo:** [[method_colorazione|Colouring / parity]]
**Abilita:** [[skill_casework_accurato|Careful casework]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Answer:** 19
**Source:** [open PDF p.1](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)



<span class="atom-split" id="q02" data-atom="q02" data-title="Quesito 2" data-tags="topic_aritmetica,topic_logica,method_fattorizzazione,method_casework,skill_casework_accurato,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma cifre tasti bianchi per ottenere 2014 con 6 tasti*

> La calcolatrice  
> Elena ha una calcolatrice con 15 tasti: 10 sono bianchi e riportano ciascuno una delle 10 cifre (tutte 
> le cifre vi compaiono), 5 sono neri e riportano ciascuno uno dei 5 simboli  “più, meno, per, diviso, 
> uguale” (tutti questi simboli vi compaiono). Per ottenere il risultato del prodotto “2 per 3 per 15” 
> occorre premere i sette tasti (non necessariamente diversi fra loro) 2, ×, 3, ×, 1, 5, =, dopo di che 
> sullo schermo appare il numero 90. Come risultato di un altro prodotto, dopo aver premuto sei tasti 
> Elena ha ottenuto sullo schermo il numero 2014. Qual è la somma delle cifre riportate sui tasti 
> bianchi battuti questa volta da Elena?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_lettura_attenta|Lettura attenta del testo]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** 19
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*Add up the white keys to get 2014 using 6 keys*

> The calculator
> Elena has a calculator with 15 keys: 10 are white, and each bears one of the 10 digits (all 10 digits appear on it); 5 are black, and each bears one of the 5 symbols “plus, minus, times, divided by, equals” (all these symbols appear on it). To obtain the result of the product “2 times 3 times 15”, one must press the seven keys (not necessarily all different) 2, ×, 3, ×, 1, 5, =; after that, the number 90 appears on the screen. As the result of another product, after pressing six keys, Elena obtained the number 2014 on the screen. What is the sum of the digits on the white keys pressed by Elena this time?


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]], [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_lettura_attenta|Careful reading of the text]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q03" data-atom="q03" data-title="Quesito 3" data-tags="topic_geometria_piana,method_simmetria,skill_ragionamento_geometrico,skill_stima,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Area regione ombreggiata cerchio inscritto in quadrato*

![[src_kangourou_2014_squadre_f__prob3.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \draw (0,0) rectangle (4,4);
  \draw (2,2) circle (2);
  \begin{scope}
    \clip (0,0) rectangle (4,4);
    \fill[gray!50] (2,2) circle (2);
    \fill[white] (0,4) -- (4,4) -- (0,0) -- cycle;
  \end{scope}
  \draw (0,0) rectangle (4,4);
  \draw (2,2) circle (2);
\end{tikzpicture}
\end{document}
```

> Cerchio e quadrato  
> Osservate la figura. Un cerchio è inscritto in un quadrato di lato 8 metri. Qual è 
> l'area, in metri quadrati, della regione ombreggiata? (Scrivete il numero intero 
> più vicino al risultato esatto.)

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_stima|Stima e approssimazione]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Risposta:** 27
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*Shaded area of a circle inscribed in a square*

![[src_kangourou_2014_squadre_f__prob3.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \draw (0,0) rectangle (4,4);
  \draw (2,2) circle (2);
  \begin{scope}
    \clip (0,0) rectangle (4,4);
    \fill[gray!50] (2,2) circle (2);
    \fill[white] (0,4) -- (4,4) -- (0,0) -- cycle;
  \end{scope}
  \draw (0,0) rectangle (4,4);
  \draw (2,2) circle (2);
\end{tikzpicture}
\end{document}
```

> Circle and square. Look at the figure. A circle is inscribed in a square of side 8 metres. What is the area, in square metres, of the shaded region? (Write the integer closest to the exact result.)

**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_simmetria|Using symmetry]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_stima|Estimation and approximation]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]
**Answer:** 27
**Source:** [open PDF p.1](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_aritmetica,topic_algebra,method_casework,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma minima positiva con a^2+b^2=100*

> Somma di quadrati  
> Sapete che due numeri interi relativi a e b sono tali che a2 + b2 = 100 e che la loro somma è il più 
> piccolo numero positivo compatibile con questo presupposto. Quanto vale la loro somma?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]
**Risposta:** 2
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*Minimum positive sum of two squares*

> Sum of squares. You know that two integers a and b are such that a2 + b2 = 100 and that their sum is the smallest positive number compatible with this assumption. What is their sum?

**Topic:** [[topic_aritmetica|Arithmetic / number theory]], [[topic_algebra|Algebra]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful casework]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Algebra e Analisi|Algebra and analysis]]
**Answer:** 2
**Source:** [open PDF p.1](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)



<span class="atom-split" id="q05" data-atom="q05" data-title="Quesito 5" data-tags="topic_logica,method_cassetti,method_casework,skill_astrazione,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Massimo n biglie per trovare la piu pesante in 2 pesate*

> Le biglie indistinguibili  
> In un’urna ci sono n biglie che appaiono identiche. In realtà n − 1 di esse hanno anche  lo stesso 
> peso, mentre la rimanente è leggermente più pesante delle altre. Clara ha una bilancia di precisione 
> a due piatti (che cioè permette solo di confrontare i pesi di due gruppi di oggetti, posti uno su un 
> piatto e uno sull'altro): con al massimo due pesate è in grado di individuare la biglia più pesante. 
> Qual è il massimo valore possibile per n?

**Topic:** [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_cassetti|Principio dei cassetti]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_astrazione|Astrazione / generalizzazione]], [[skill_casework_accurato|Casework accurato]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** 9
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*Maximum number of balls to find the heaviest one in 2 weighings*

> Indistinguishable marbles
> In an urn there are n marbles that appear identical. In reality, n − 1 of them also have the same weight, while the remaining one is slightly heavier than the others. Clara has a two-pan precision scale (that is, one that only allows comparing the weights of two groups of objects, with one group placed on one pan and the other on the other pan): with at most two weighings, she can identify the heaviest marble. What is the maximum possible value of n?


**Topic:** [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_cassetti|Pigeonhole principle]], [[method_casework|Case analysis]]
**Abilita:** [[skill_astrazione|Abstraction / generalisation]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q06" data-atom="q06" data-title="Quesito 6" data-tags="topic_aritmetica,method_inclusione_esclusione,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Interi 1-10000 non divisibili ne per 2 ne per 5*

> !é per 2 né per 5   
> Quanti sono i numeri interi compresi fra 1 e 10.000 (inclusi) che non sono divisibili né per 2 né per 5?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_inclusione_esclusione|Inclusione-esclusione]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 4000
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*Integers from 1 to 10,000 not divisible by 2 or 5*

> !é per 2 né per 5 How many integers between 1 and 10,000 (inclusive) are not divisible by either 2 or 5?

**Topic:** [[topic_aritmetica|Arithmetic / number theory]]
**Method:** [[method_inclusione_esclusione|Inclusion–exclusion]]
**Skill:** [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Answer:** 4000
**Source:** [open PDF p.1](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)



<span class="atom-split" id="q07" data-atom="q07" data-title="Quesito 7" data-tags="topic_geometria_piana,method_coordinate,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Area triangolo ABC dato triangolo DFI per similitudine*

![[src_kangourou_2014_squadre_f__prob7.png]]

```tikz
\begin{document}
\begin{tikzpicture}[scale=1.1]
  \fill[yellow!80!orange] (0.667,2) -- (4.667,2) -- (2.8,1.2) -- cycle;
  \draw[blue,line width=1.5pt] (0,0) -- (2,6) -- (6,0) -- cycle;
  \draw[green!60!black,line width=1pt] (0,0) -- (4.667,2);
  \draw[green!60!black,line width=1pt] (0.667,2) -- (6,0);
  \node[above] at (2,6) {$A$};
  \node[below left] at (0,0) {$C$};
  \node[below right] at (6,0) {$B$};
  \node[left] at (0.667,2) {$D$};
  \node[left] at (1.333,4) {$E$};
  \node[right] at (4.667,2) {$F$};
  \node[right] at (3.333,4) {$G$};
  \node[below] at (2.8,1.2) {$I$};
\end{tikzpicture}
\end{document}
```

> Due triangoli    
> Nel triangolo ABC in figura i segmenti AD, DE e EC hanno la 
> stessa lunghezza; anche i segmenti AF, FG e GB hanno la stessa 
> lunghezza. Il triangolo DFI ha area 10. Quanto vale l'area del 
> triangolo ABC ? 
> A 
> I 
> D 
> F 
> G 
> E 
> B 
> C

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** 180
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*Area of triangle ABC, given triangle DFI by similarity*

![[src_kangourou_2014_squadre_f__prob7.png]]

```tikz
\begin{document}
\begin{tikzpicture}[scale=1.1]
  \fill[yellow!80!orange] (0.667,2) -- (4.667,2) -- (2.8,1.2) -- cycle;
  \draw[blue,line width=1.5pt] (0,0) -- (2,6) -- (6,0) -- cycle;
  \draw[green!60!black,line width=1pt] (0,0) -- (4.667,2);
  \draw[green!60!black,line width=1pt] (0.667,2) -- (6,0);
  \node[above] at (2,6) {$A$};
  \node[below left] at (0,0) {$C$};
  \node[below right] at (6,0) {$B$};
  \node[left] at (0.667,2) {$D$};
  \node[left] at (1.333,4) {$E$};
  \node[right] at (4.667,2) {$F$};
  \node[right] at (3.333,4) {$G$};
  \node[below] at (2.8,1.2) {$I$};
\end{tikzpicture}
\end{document}
```

> Two triangles
> In triangle ABC in the figure, the line segments AD, DE, and EC are all of equal length; the line segments AF, FG, and GB are also all of equal length. Triangle DFI has an area of 10. What is the area of triangle ABC? A I D F G E B C

**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_coordinate|Coordinate method]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q08" data-atom="q08" data-title="Quesito 8" data-tags="topic_aritmetica,topic_logica,method_casework,method_congruenze,skill_casework_accurato,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*eta uguale somma cifre anno*

> Elena e sua madre    
> Elena e sua madre sono nate entrambe il primo gennaio. In quest’anno 2014, per ognuna di loro il 
> numero che esprime l’età in anni coincide con la somma delle cifre dei rispettivi anni di nascita. 
> Quanti anni aveva la madre di Elena quando è nata Elena?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_casework|Analisi per casi]], [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** 18
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*eta equals sum of digits of year*

> Elena and her mother
> Elena and her mother were both born on January 1st. In this year, 2014, for each of them, the number representing their age in years is equal to the sum of the digits of their respective birth years. How old was Elena's mother when Elena was born?


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_casework|Case analysis]], [[method_congruenze|Modular arithmetic / congruences]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q09" data-atom="q09" data-title="Quesito 9" data-tags="topic_aritmetica,method_fattorizzazione,skill_casework_accurato,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*N=2014x2014 somma di n consecutivi*

> 2014 volte 2014 
> La scrittura del numero   = 20142014...2014  è ottenuta scrivendo 2014 consecutivamente 2014 
> volte. Qual è il più piccolo numero intero n maggiore o uguale a 2 tale che  sia la somma di n 
> numeri interi positivi consecutivi?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 4
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*2014 times 2014 and consecutive positive integers*

> 2014 times 2014 The writing of the number times. What is the smallest integer n greater than or equal to 2 such that consecutive positive integers?

**Topic:** [[topic_aritmetica|Arithmetic / number theory]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_casework_accurato|Careful casework]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Answer:** 4
**Source:** [open PDF p.2](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)



<span class="atom-split" id="q10" data-atom="q10" data-title="Quesito 10" data-tags="topic_algebra,topic_aritmetica,method_casework,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Massimo di ab-bc+ca con prodotto abc=16*

> Somma di potenze  
> Tre numeri interi positivi a, b, c tutti diversi fra loro sono tali che il loro prodotto è 16. Qual è il 
> massimo valore possibile per l'espressione ab − bc + ca?

**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]]
**Area:** [[Algebra e Analisi]], [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 263
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*Maximum of ab − bc + ca with product abc = 16*

> Sum of powers. Three positive integers a, b, c, all different from each other, are such that their product is 16. What is the maximum possible value of the expression ab − bc + ca?

**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Arithmetic / number theory]]
**Method:** [[method_casework|Case analysis]]
**Skill:** [[skill_casework_accurato|Careful casework]]
**Area:** [[Algebra e Analisi|Algebra and analysis]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Answer:** 263
**Source:** [open PDF p.2](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)



<span class="atom-split" id="q11" data-atom="q11" data-title="Quesito 11" data-tags="topic_aritmetica,method_congruenze,method_conteggio,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*2014! divisibile per 2^a×19^b*

> 2014!    
> Indichiamo con 2014! il prodotto 1 × 2 × 3 × ... × 2012 × 2013 × 2014 dei primi 2014 interi positivi. 
> Considerate tutte le coppie (a, b) di interi positivi tali che 2014! sia divisibile per 2a × 19b. Qual è il 
> valore più alto possibile per la somma a + b?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 2116
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*2014! divisible by 2a × 19b*

> 2014! We denote by 2014! the product 1 × 2 × 3 × ... × 2012 × 2013 × 2014 of the first 2014 positive integers. Consider all pairs (a, b) of positive integers such that 2014! is divisible by 2a × 19b. What is the highest possible value of the sum a + b?

**Topic:** [[topic_aritmetica|Arithmetic / number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]], [[method_conteggio|Combinatorial counting]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Answer:** 2116
**Source:** [open PDF p.2](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)



<span class="atom-split" id="q12" data-atom="q12" data-title="Quesito 12" data-tags="topic_combinatoria,method_conteggio,method_casi_conteggio,skill_conteggio_sistematico,skill_casework_accurato,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Numeri di tre cifre diversi su tre dadi accostati*

![[src_kangourou_2014_squadre_f__prob12.png]]

> I dadi   
> Accostate tre dadi facendo in modo che le facce combacianti di due 
> dadi riportino gli stessi punti. Quanti sono, al variare degli 
> allineamenti dei tre dadi compatibili con questa richiesta, i numeri di 
> tre cifre tra loro diversi che possono venire indicati dalle facce 
> superiori dei tre dadi? (I numeri vanno letti come d'uso da sinistra a 
> destra: nell'esempio in figura il numero letto è 125. Tenete presente 
> che le facce di un dado regolare sono numerate mediante punti da uno 
> a sei e che la somma dei punti su due facce opposte qualunque è 7.)

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_casi_conteggio|Conteggio per casi]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_casework_accurato|Casework accurato]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** 168
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*Three different three-digit numbers on three adjacent dice*

![[src_kangourou_2014_squadre_f__prob12.png]]

> I dadi
> Place three dice so that the matching faces of two of the dice show the same number of dots. As the alignments of the three dice consistent with this requirement vary, how many distinct three-digit numbers can be indicated by the top faces of the three dice? (Numbers are read in the usual way from left to right: in the example shown in the figure, the number read is 125. Keep in mind that the faces of a standard die are numbered with dots from one to six, and that the sum of the dots on any two opposite faces is 7.)


**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_casi_conteggio|Counting by cases]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_casework_accurato|Careful case analysis]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q13" data-atom="q13" data-title="Quesito 13" data-tags="topic_combinatoria,topic_logica,method_estremalita,method_casework,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma minima griglia 3x3 con sei somme tutte diverse*

> La griglia   
> In ogni cella di una griglia 3 × 3 va inserito un numero intero positivo (celle diverse possono 
> ospitare lo stesso numero) in modo che, sommando i numeri inseriti sia per righe sia per colonne, si 
> ottengano sei risultati tutti diversi fra loro. Qual è il valore più basso possibile per la somma di tutti 
> i numeri inseriti?

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_estremalita|Principio di estremalita]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** 17
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*Minimum sum of a 3x3 grid with six sums, all distinct*

> The grid
> In each cell of a 3 × 3 grid, a positive integer must be placed (different cells may contain the same number) so that, when the numbers placed are summed both row-wise and column-wise, six results are obtained, all of which are different from one another. What is the lowest possible value of the sum of all the numbers placed?


**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_estremalita|Extremal principle]], [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q14" data-atom="q14" data-title="Quesito 14" data-tags="topic_combinatoria,method_conteggio,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Quanti numeri palindromi di 7 cifre*

> !umeri palindromi   
> Un numero intero si dice palindromo se le sue cifre, lette da sinistra a destra o da destra a sinistra, 
> forniscono lo stesso risultato (ad esempio, 575 è palindromo, 576 non lo è). Quanti sono i numeri 
> palindromi di 7 cifre?

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** 9000
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*How many 7-digit palindromic numbers?*

> Palindromic numbers
> An integer is called a palindrome if its digits, read from left to right or from right to left, yield the same result (for example, 575 is a palindrome; 576 is not). How many 7-digit palindromic numbers are there?

**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Combinatorial counting]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q15" data-atom="q15" data-title="Quesito 15" data-tags="topic_algebra,topic_aritmetica,method_fattorizzazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Valore di P-D somma quadrati pari meno dispari*

> Quadrati pari e quadrati dispari  
> Sia D la somma dei quadrati di tutti i numeri interi dispari compresi fra 1 e 99 inclusi. Sia P la 
> somma dei quadrati di tutti i numeri interi pari compresi fra 2 e 100 inclusi. Quanto vale P − D? 
>  
> 
>  
>                        Quesiti e soluzioni

**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]], [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 5050
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/12DVeq4coDfU-PicdOehdUa7A_04LuHVK/view)


<div class="qlang-split" data-lang="en"></div>


*Value of P-D: sum of squares of even minus odd*

> Even squares and odd squares
> Let D be the sum of the squares of all odd integers between 1 and 99 inclusive. Let P be the sum of the squares of all even integers between 2 and 100 inclusive. What is the value of P − D?
>
>
>
> Questions and Solutions

**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
