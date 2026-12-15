---
title: Giochi di Archimede 1999 - Triennio
tipo: gara
competition: Giochi di Archimede 1999 - Triennio
family: archimede
year: '1999'
level: triennio
description: >-
  Giochi di Archimede 1999 - Triennio: 17 quesiti (triennio, Italia). Argomenti
  principali: Aritmetica / Teoria dei Numeri, Geometria piana, Algebra.
---
<div class="atom-reader" data-gara="Quesiti/src_archimede_1999_triennio"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_aritmetica,topic_geometria_piana,method_fattorizzazione,method_casework,skill_modellizzazione,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Perimetro di un frutteto rettangolare con 35 alberi*

![[src_archimede_1999_triennio__prob1.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \foreach \y in {0,1,2,3,4} {
    \fill (0,\y) circle (2.2pt);
    \fill (1,\y) circle (2.2pt);
    \fill (4,\y) circle (2.2pt);
  }
  \foreach \y in {0,4} { \node at (2.5,\y) {$\cdots$}; }
  \node[above left] at (0,4) {$D$};
  \node[above right] at (4,4) {$C$};
  \node[below left] at (0,0) {$A$};
  \node[below right] at (4,0) {$B$};
\end{tikzpicture}
\end{document}
```

> In un frutteto rettangolare c’è un albero ogni 4 metri (come
> in figura). Sapendo che ci sono 35 alberi, quanto misura il
> perimetro del rettangolo che ha per vertici i punti in cui ci
> sono gli alberi A, B, C, D?
>
> - **(A)** 70
> - **(B)** 80
> - **(C)** 96
> - **(D)** 140
> - **(E)** non si può determinare univocamente.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_casework_accurato|Casework accurato]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Geometria]]
**Risposta:** C
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*Perimeter of a rectangular orchard with 35 trees*

![[src_archimede_1999_triennio__prob1.png]]

> In a rectangular orchard there is a tree every 4 metres (as in the figure). Given that there are 35 trees, what is the perimeter of the rectangle whose vertices are the points where the trees A, B, C and D stand?
>
> - **(A)** 70
> - **(B)** 80
> - **(C)** 96
> - **(D)** 140
> - **(E)** it cannot be determined uniquely.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]], [[method_casework|Case analysis]]
**Abilita:** [[skill_modellizzazione|Modelling / translating the text]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Geometria|Geometry]]



<span class="atom-split" id="q09" data-atom="q09" data-title="Quesito 9" data-tags="topic_disuguaglianze,topic_algebra,method_disuguaglianze,method_casework,skill_manipolazione_algebrica,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Quale disuguaglianza e sempre verificata se x>y*

> Siano x e y due numeri reali tali che x > y. Quali delle seguenti disuguaglianze
> è sempre verificata?
>
> - **(A)** $x^2$ > xy
> - **(B)** $x^2$ > $y^2$
> - **(C)** x/y > 1
> - **(D)** $x^3$ > $y^3$
> - **(E)** $x^4$ > y4.

**Topic:** [[topic_disuguaglianze|Disuguaglianze]], [[topic_algebra|Algebra]]
**Metodo:** [[method_disuguaglianze|Disuguaglianze classiche]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_casework_accurato|Casework accurato]]
**Area:** [[Algebra e Analisi]]
**Risposta:** D
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*Which inequality is always true if x>y*

> Let x and y be two real numbers such that x > y. Which of the following inequalities
> is always true?
>
> - **(A)** x2 > xy
> - **(B)** $x^2$ > $y^2$
> - **(C)** x/y > 1
> - **(D)** $x^3$ > $y^3$
> - **(E)** $x^4$ > y4.


**Topic:** [[topic_disuguaglianze|Inequalities]], [[topic_algebra|Algebra]]
**Metodo:** [[method_disuguaglianze|Classical inequalities]], [[method_casework|Case analysis]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q10" data-atom="q10" data-title="Quesito 10" data-tags="topic_aritmetica,skill_modellizzazione,skill_lettura_attenta,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Dopo quanti giri il ciclista veloce raggiunge l'altro*

> Due ciclisti partono contemporaneamente da due punti diametralmente opposti di
> una pista circolare lunga 400 m. Essi girano nello stesso senso a velocità costante
> di 35 km/h e 40 km/h rispettivamente. Dopo quanti giri il ciclista più veloce
> raggiungerà l’altro?
>
> - **(A)** 2
> - **(B)** 3
> - **(C)** 4
> - **(D)** 6
> - **(E)** 8.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_lettura_attenta|Lettura attenta del testo]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** C
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*After how many laps does the faster cyclist catch up with the other?*

> Two cyclists start at the same time from two diametrically opposite points on a circular track 400 m long. They ride in the same direction at constant speeds of 35 km/h and 40 km/h respectively. After how many laps will the faster cyclist catch up with the other?
>
> - **(A)** 2
> - **(B)** 3
> - **(C)** 4
> - **(D)** 6
> - **(E)** 8.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Abilita:** [[skill_modellizzazione|Modelling / translating the text]], [[skill_lettura_attenta|Careful reading of the text]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q11" data-atom="q11" data-title="Quesito 11" data-tags="topic_aritmetica,method_conteggio,method_congruenze,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Numero in posizione 1999 fra i non multipli di 2 e 3*

> Scriviamo in ordine crescente tutti i numeri interi positivi che non sono n´e multipli
> di 2 n´e multipli di 3. Quale numero si trova in 1999–esima posizione?
>
> - **(A)** 1999
> - **(B)** 3997
> - **(C)** 5995
> - **(D)** 11989
> - **(E)** nessuno dei precedenti.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** C
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*The 1999th positive integer not a multiple of 2 or 3*

> We write, in increasing order, all positive integers that are neither multiples of 2 nor multiples of 3. Which number is in the 1999th position?
>
> - **(A)** 1999
> - **(B)** 3997
> - **(C)** 5995
> - **(D)** 11989
> - **(E)** none of the above.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_congruenze|Modular arithmetic / congruences]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q12" data-atom="q12" data-title="Quesito 12" data-tags="topic_geometria_piana,method_coordinate,skill_ragionamento_geometrico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Rapporto fra aree di triangolo interno e ABC*

> Sui tre lati AB, BC, CA di un triangolo ABC si considerino rispettivamente
> tre punti L, M, N tali che AL = 1
> 2BL, BM = 1
> 2MC, CN = 1
> 2NA. Qual è il
> rapporto fra l’area del triangolo LMN e quella del triangolo ABC?
>
> - **(A)** 1 4
> - **(B)** 1 3
> - **(C)** 5 12
> - **(D)** 1 2
> - **(E)** dipende dal particolare triangolo considerato.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Risposta:** B
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*Ratio of the area of an interior triangle to the area of ABC*

> On the three sides AB, BC and CA of a triangle ABC, take points L, M and N respectively such that $AL = \frac{1}{2} BL$, $BM = \frac{1}{2} MC$, $CN = \frac{1}{2} NA$. What is the ratio of the area of triangle LMN to the area of triangle ABC?
>
> - **(A)** $\frac{1}{4}$
> - **(B)** $\frac{1}{3}$
> - **(C)** $\frac{5}{12}$
> - **(D)** $\frac{1}{2}$
> - **(E)** it depends on the particular triangle chosen.


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_coordinate|Coordinate method]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q13" data-atom="q13" data-title="Quesito 13" data-tags="topic_algebra,topic_disuguaglianze,method_disuguaglianze,skill_manipolazione_algebrica,skill_stima"></span>

<div class="qlang-switch" data-default="it"></div>


*Stima di x = 99 meno 70 radice di 2*

> Sia x = 99 −70
> √
> 2. Allora
>
> - **(A)** x ≤−1 100
> - **(B)** −1 100 < x < 0
> - **(C)** x = 0
> - **(D)** 0 < x < 1 100
> - **(E)** x ≥ 1 100.

**Topic:** [[topic_algebra|Algebra]], [[topic_disuguaglianze|Disuguaglianze]]
**Metodo:** [[method_disuguaglianze|Disuguaglianze classiche]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_stima|Stima e approssimazione]]
**Area:** [[Algebra e Analisi]]
**Risposta:** D
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*Estimate of 99 minus 70 times the square root of 2*

> Let x = 99 −70
> √
> 2. Then
>
> - **(A)** x ≤−1 100
> - **(B)** −1 100 < x < 0
> - **(C)** x = 0
> - **(D)** 0 < x < 1 100
> - **(E)** x ≥ 1 100.


**Topic:** [[topic_algebra|Algebra]], [[topic_disuguaglianze|Inequalities]]
**Metodo:** [[method_disuguaglianze|Classical inequalities]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_stima|Estimation and approximation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q14" data-atom="q14" data-title="Quesito 14" data-tags="topic_aritmetica,skill_modellizzazione,skill_lettura_attenta,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Che ore sono data la lancetta sul minuto 23*

> Un orologio analogico ha perso la lancetta dei minuti, ma funziona ancora correttamente. La lancetta delle ore è in corrispondenza del minuto 23. Sapendo che è
> pomeriggio, che ore sono?
>
> - **(A)** Le 15:23
> - **(B)** le 16:23
> - **(C)** le 16:30
> - **(D)** le 16:36
> - **(E)** le 16:40.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_lettura_attenta|Lettura attenta del testo]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** D
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*Time of day when the hour hand is at minute 23*

> An analogue clock has lost its minute hand, but it still works correctly. The hour hand is at the 23-minute mark. Given that it is afternoon, what time is it?
>
> - **(A)** 15:23
> - **(B)** 16:23
> - **(C)** 16:30
> - **(D)** 16:36
> - **(E)** 16:40.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Abilita:** [[skill_modellizzazione|Modelling / translating the text]], [[skill_lettura_attenta|Careful reading of the text]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q15" data-atom="q15" data-title="Quesito 15" data-tags="topic_aritmetica,method_congruenze,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Cifra delle unita della somma dei primi 25 primi*

> Sia N la somma dei 25 numeri primi più piccoli. La cifra delle unità di N è uguale
> a
>
> - **(A)** 1
> - **(B)** 3
> - **(C)** 7
> - **(D)** 9
> - **(E)** 0. NOTA. Si ricorda che il numero 1 non è considerato primo e che quindi il numero primo più piccolo è 2.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** E
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*Units digit of the sum of the 25 smallest primes*

> Let N be the sum of the 25 smallest prime numbers. The units digit of N is equal to
>
> - **(A)** 1
> - **(B)** 3
> - **(C)** 7
> - **(D)** 9
> - **(E)** 0. NOTE. Recall that the number 1 is not considered prime, and therefore the smallest prime number is 2.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Method:** [[method_congruenze|Modular arithmetic / congruences]]
**Skill:** [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q16" data-atom="q16" data-title="Quesito 16" data-tags="topic_algebra,method_fattorizzazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Quante radici reali di una equazione esponenziale*

> Quante radici reali possiede l’equazione 9 −$2^x$ = $2^3$−x?
>
> - **(A)** Due
> - **(B)** più di due, ma un numero finito
> - **(C)** nessuna
> - **(D)** infinite
> - **(E)** una.

**Topic:** [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]]
**Risposta:** A
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*Number of real roots of an exponential equation*

> How many real roots does the equation 9 −$2^x$ = $2^3$−x have?
>
> - **(A)** two
> - **(B)** more than two, but finitely many
> - **(C)** none
> - **(D)** infinitely many
> - **(E)** one.


**Topic:** [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q17" data-atom="q17" data-title="Quesito 17" data-tags="topic_probabilita,topic_combinatoria,method_conteggio,method_casi_conteggio,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Eventualita piu probabile pescando 8 calze*

> Nel mio cassetto ci sono 8 calze blu e 8 calze nere, alla rinfusa. Pesco al buio 8
> calze a caso. Quale tra le seguenti è l’eventualità più probabile?
>
> - **(A)** Pescare 4 calze di un colore e 4 di un altro
> - **(B)** pescare 5 calze di un colore e 3 di un altro
> - **(C)** pescare 6 calze di un colore e 2 di un altro
> - **(D)** pescare 7 calze di un colore e 1 di un altro
> - **(E)** pescare 8 calze di un colore e 0 di un altro.

**Topic:** [[topic_probabilita|Probabilita e statistica]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_casi_conteggio|Conteggio per casi]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** B
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*Most likely outcome when drawing 8 socks*

> In my drawer there are 8 blue socks and 8 black socks, all jumbled together. In the dark I draw 8 socks at random. Which of the following is the most likely outcome?
>
> - **(A)** drawing 4 socks of one colour and 4 of another
> - **(B)** drawing 5 socks of one colour and 3 of another
> - **(C)** drawing 6 socks of one colour and 2 of another
> - **(D)** drawing 7 socks of one colour and 1 of another
> - **(E)** drawing 8 socks of one colour and 0 of another.


**Topic:** [[topic_probabilita|Probability and statistics]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_casi_conteggio|Counting by cases]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q18" data-atom="q18" data-title="Quesito 18" data-tags="topic_geometria_piana,topic_logica,method_casework,skill_ragionamento_geometrico,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Quale affermazione su poligoni e corretta*

> Quale delle seguenti affermazioni è corretta?
>
> - **(A)** Se un quadrilatero ha tutti i lati uguali, allora ha anche tutti gli angoli uguali
> - **(B)** Se un quadrilatero ha tutti gli angoli uguali, allora ha anche tutti i lati uguali
> - **(C)** Se un quadrilatero ha due angoli uguali, allora ha anche due lati uguali
> - **(D)** Esiste un triangolo con tutti gli angoli uguali, ma in cui i lati non sono tutti uguali
> - **(E)** Esiste un pentagono con tutti gli angoli uguali, ma in cui i lati non sono tutti uguali.

**Topic:** [[topic_geometria_piana|Geometria piana]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_casework_accurato|Casework accurato]]
**Area:** [[Geometria]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** E
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*Which statement about polygons is correct*

> Which of the following statements is correct?
>
> - **(A)** if a quadrilateral has all sides equal, then it also has all angles equal
> - **(B)** if a quadrilateral has all angles equal, then it also has all sides equal
> - **(C)** if a quadrilateral has two equal angles, then it also has two equal sides
> - **(D)** there exists a triangle with all angles equal, but in which the sides are not all equal
> - **(E)** there exists a pentagon with all angles equal, but in which the sides are not all equal.


**Topic:** [[topic_geometria_piana|Plane geometry]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Geometria|Geometry]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q19" data-atom="q19" data-title="Quesito 19" data-tags="topic_combinatoria,method_conteggio,skill_conteggio_sistematico,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="it"></div>


*In quanti modi disporre 3 ragazzi e 3 ragazze*

> In quanti modi si possono disporre 3 ragazzi e 3 ragazze per una foto di gruppo,
> sistemando i 3 ragazzi accovacciati e le 3 ragazze in piedi dietro di loro?
>
> - **(A)** 9
> - **(B)** 24
> - **(C)** 36
> - **(D)** 54
> - **(E)** 81.

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_lettura_attenta|Lettura attenta del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** C
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*In how many ways can 3 boys and 3 girls be arranged*

> In how many ways can 3 boys and 3 girls be arranged for a group photo,
> with the 3 boys crouching and the 3 girls standing behind them?
>
> - **(A)** 9
> - **(B)** 24
> - **(C)** 36
> - **(D)** 54
> - **(E)** 81.


**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Combinatorial counting]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_lettura_attenta|Careful reading of the text]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q21" data-atom="q21" data-title="Quesito 21" data-tags="topic_geometria_piana,method_coordinate,method_simmetria,skill_ragionamento_geometrico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Raggio di un cerchio tangente a due lati e passante per A*

> Un quadrato ABCD è inscritto in una circonferenza di raggio unitario. Qual è
> la lunghezza del raggio della circonferenza che passa per A ed è tangente ai lati
> BC e CD?
>
> - **(A)** 1 2
> - **(B)** 2( √ 2 −1)
> - **(C)** 3 4
> - **(D)** √ 2
> - **(E)** √ 2 2 .

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]], [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Risposta:** B
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*Radius of a circle tangent to two sides and passing through A*

> A square ABCD is inscribed in a circle of unit radius. What is the length of the radius of the circle that passes through A and is tangent to the sides BC and CD?
>
> - **(A)** 1 2
> - **(B)** 2( √ 2 −1)
> - **(C)** 3 4
> - **(D)** √ 2
> - **(E)** √ 2 2 .


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_coordinate|Coordinate method]], [[method_simmetria|Using symmetry]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q22" data-atom="q22" data-title="Quesito 22" data-tags="topic_aritmetica,topic_algebra,method_fattorizzazione,skill_casework_accurato,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Quale numero non e esprimibile come a/b + b/a*

> Quale dei seguenti numeri non può essere scritto nella forma a
> b + b
> a con a e b
> interi positivi?
>
> - **(A)** 25 12
> - **(B)** 10 3
> - **(C)** 7 3
> - **(D)** 17 4
> - **(E)** 29 10.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]
**Risposta:** C
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*Which number cannot be written as a/b + b/a*

> Which of the following numbers cannot be written in the form $\frac{a}{b}+\frac{b}{a}$ with $a$ and $b$ positive integers?
>
> - **(A)** $\frac{25}{12}$
> - **(B)** $\frac{10}{3}$
> - **(C)** $\frac{7}{3}$
> - **(D)** $\frac{17}{4}$
> - **(E)** $\frac{29}{10}$.


**Topic:** [[topic_aritmetica|Arithmetic / number theory]], [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q23" data-atom="q23" data-title="Quesito 23" data-tags="topic_logica,method_casework,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Cosa dedurre dalle affermazioni di Andrea sui furfanti*

> Nell’isola dei cavalieri e dei furfanti i cavalieri dicono sempre la verità ed i furfanti
> mentono sempre. Supponi di incontrarvi Andrea che dice “Bruno afferma che
> Carlo è un furfante, ma Carlo afferma che Diego è un furfante e Diego afferma
> che Bruno è un furfante”. Che cosa puoi dedurne?
>
> - **(A)** Bruno, Carlo e Diego sono tutti furfanti
> - **(B)** Bruno, Carlo e Diego sono tutti cavalieri
> - **(C)** tra Bruno, Carlo e Diego ci sono due furfanti e un cavaliere
> - **(D)** tra Bruno, Carlo e Diego ci sono due cavalieri e un furfante
> - **(E)** Andrea è un furfante.

**Topic:** [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** E
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*What follows from Andrea's statement about the knaves*

> On the island of knights and knaves, knights always tell the truth and knaves always lie. Suppose you meet Andrea there, who says “Bruno claims that Carlo is a knave, but Carlo claims that Diego is a knave and Diego claims that Bruno is a knave”. What can you deduce from this?
>
> - **(A)** Bruno, Carlo and Diego are all knaves
> - **(B)** Bruno, Carlo and Diego are all knights
> - **(C)** among Bruno, Carlo and Diego there are two knaves and one knight
> - **(D)** among Bruno, Carlo and Diego there are two knights and one knave
> - **(E)** Andrea is a knave.


**Topic:** [[topic_logica|Logic, games, strategies]]
**Method:** [[method_casework|Case analysis]]
**Skill:** [[skill_casework_accurato|Careful casework]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q24" data-atom="q24" data-title="Quesito 24" data-tags="topic_aritmetica,method_congruenze,method_casework,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Minimo numero di cifre di n con 3 e 5 divisibile per 11*

> L’intero n > 0 in base dieci si scrive solo con le cifre 3 e 5 ed ha un numero dispari
> di cifre. Inoltre è divisibile per 11. Qual è il minimo numero di cifre che può avere
> n?
>
> - **(A)** 5
> - **(B)** 7
> - **(C)** 11
> - **(D)** 15
> - **(E)** non esiste un tale n.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** B
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*Fewest digits of an odd-length multiple of 11 written with 3s and 5s*

> The integer n > 0, in base ten, is written using only the digits 3 and 5 and has an odd number of digits. It is also divisible by 11. What is the smallest number of digits n can have?
>
> - **(A)** 5
> - **(B)** 7
> - **(C)** 11
> - **(D)** 15
> - **(E)** no such n exists.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]], [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful casework]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q25" data-atom="q25" data-title="Quesito 25" data-tags="topic_geometria_piana,method_coordinate,skill_ragionamento_geometrico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Distanza da O per corde una doppia dell'altra*

![[src_archimede_1999_triennio__prob25.png]]

```tikz
\begin{document}
\begin{tikzpicture}[scale=1.3]
  \draw (0,0) circle (2);
  \draw (1,0) circle (1);
  \draw (1,-1.732) -- (1,1.732);
  \draw (-2,0) -- (2,0);
  \fill (1,0) circle (1.3pt);
  \node[below left] at (0,0) {$O$};
  \node[below right] at (1,0) {$P$};
\end{tikzpicture}
\end{document}
```

> Le circonferenze disegnate a fianco hanno raggio 2
> e 1 e sono tangenti internamente nel punto A. A
> che distanza da O deve essere il punto P affinch´e le
> corde intercettate dalla perpendicolare in P ad OA
> siano di lunghezza una il doppio dell’altra?
>
> - **(A)** 1 6
> - **(B)** 1 3
> - **(C)** 1 2
> - **(D)** 2 3
> - **(E)** 3 4. O b P A

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Risposta:** D
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/18xbub-mJ9kvsKbPPlnn6r6WueqOOsVkM/view)


<div class="qlang-split" data-lang="en"></div>


*Distance from O so that one chord is twice the other*

![[src_archimede_1999_triennio__prob25.png]]

> The circles shown alongside have radii 2 and 1, and they touch internally at the point A. How far from O must the point P be so that the chords cut by the line through P perpendicular to OA have lengths one twice the other?
>
> - **(A)** $\frac{1}{6}$
> - **(B)** $\frac{1}{3}$
> - **(C)** $\frac{1}{2}$
> - **(D)** $\frac{2}{3}$
> - **(E)** $\frac{3}{4}$.


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_coordinate|Coordinate method]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]
