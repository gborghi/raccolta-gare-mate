---
title: Kangourou 2016 Junior (finale Cervia)
tipo: gara
competition: Kangourou 2016 Junior (finale Cervia)
family: kangourou
year: '2016'
level: kangourou
description: >-
  Kangourou 2016 Junior (finale Cervia): 6 quesiti (kangourou, Italia).
  Argomenti principali: Aritmetica / Teoria dei Numeri, Geometria piana,
  Combinatoria.
---
<div class="atom-reader" data-gara="Quesiti/src_kangourou_2016_junior_finale"></div>



<span class="atom-split" id="qj1" data-atom="qj1" data-title="Quesito J1" data-tags="topic_aritmetica,method_casework,skill_modellizzazione,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="it"></div>


*Comprare gelato da 2 kang con 2 euro, minimo cambi*

> La moneta di Kanglandia è il kang. A Kangcity il cambio euro–kang funziona così: si ottiene 1 kang pagando 1,20 euro, si ottiene 1 euro pagando 1 kang e proporzionalmente se si cambiano monete di valore inferiore. In entrambe le valute la moneta di valore minimo è quella da un centesimo; si può cambiare qualunque quantità di denaro e il risultato del cambio, se non è esprimibile con un numero intero di centesimi, viene arrotondato al centesimo per eccesso. Sono a Kangcity e ho solo euro. Esiste un modo (lecito) di acquistare un gelato che costa 2 kang spendendo solo 2 euro? In caso affermativo, qual è il minimo numero di cambi che mi consente di farlo?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_lettura_attenta|Lettura attenta del testo]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** si, 40
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1BU30qu2TCa9fts5FiD2Cc0ESbI7oLEr9/view)


<div class="qlang-split" data-lang="en"></div>


*Buy ice cream for 2 kang with 2 euros—minimum change*

> Kanglandia's currency is the kang. In Kangcity, the euro–kang exchange rate works like this: you get 1 kang by paying 1.20 euros; you get 1 euro by paying 1 kang; and proportionally, the same applies when exchanging coins of lesser value. In both currencies, the smallest-denomination coin is the one-cent coin; you can exchange any amount of money, and if the exchange result cannot be expressed as a whole number of cents, it is rounded up to the nearest cent. I am in Kangcity and have only euros. Is there a (lawful) way to buy an ice cream that costs 2 kang while spending only 2 euros? If so, what is the minimum number of exchanges that will allow me to do this?


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_modellizzazione|Modelling / translating the text]], [[skill_lettura_attenta|Careful reading of the text]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="qj2" data-atom="qj2" data-title="Quesito J2" data-tags="topic_probabilita,topic_combinatoria,method_casi_conteggio,skill_conteggio_sistematico,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Busta A o B con al massimo un errore*

> L'alunno Fox per essere promosso deve sostenere, commettendo al massimo un errore, una prova a risposta chiusa. Può scegliere tra due buste:
> 
> - la busta A che contiene 7 quesiti, ciascuno con 2 risposte,
> - la busta B che contiene 3 quesiti, ciascuno con 6 risposte.
> 
> Fox è impreparato e pensa di rispondere a caso ai quesiti. Se vuole essere promosso, gli conviene scegliere la busta A o la B?

**Topic:** [[topic_probabilita|Probabilita e statistica]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_casi_conteggio|Conteggio per casi]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** la busta B
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1BU30qu2TCa9fts5FiD2Cc0ESbI7oLEr9/view)


<div class="qlang-split" data-lang="en"></div>


*Envelope A or B with at most one error*

> To be promoted, student Fox must take a closed-response test, making at most one error. They can choose between two envelopes:
>
> - Envelope A, which contains 7 questions, each with 2 answers,
> - Envelope B, which contains 3 questions, each with 6 answers.
>
> Fox is unprepared and thinks he'll just guess his answers to the questions. If he wants to be promoted, should he opt for envelope A or envelope B?


**Topic:** [[topic_probabilita|Probability and statistics]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_casi_conteggio|Counting by cases]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="qj3" data-atom="qj3" data-title="Quesito J3" data-tags="topic_geometria_piana,topic_aritmetica,method_congruenze,skill_ragionamento_geometrico,skill_manipolazione_algebrica,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Diametro moneta B che rotola due giri attorno ad A*

![[src_kangourou_2016_junior_finale__probj3.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \draw (0,0) circle (1.3);
  \node at (0.45,-0.3) {$A$};
  \draw (0,2.1) circle (0.8);
  \node at (0,2.1) {$B$};
\end{tikzpicture}
\end{document}
```

> In figura sono schematizzate due monete circolari sul bordo di ciascuna delle quali c'è una tacca; le due monete si toccano in corrispondenza delle tacche. Il diametro della moneta A, la più grande, misura 18 mm. Se la moneta B inizia a ruotare attorno alla moneta A, rimanendole sempre a contatto, deve compiere esattamente due giri attorno alla A perché si ripresenti per la prima volta la situazione in figura (cioè le due monete vengano a toccarsi ancora in corrispondenza delle tacche). Sapendo che anche il diametro della moneta B misura un numero intero di millimetri, che cosa si può dire di tale lunghezza? (vedi figura)

**Topic:** [[topic_geometria_piana|Geometria piana]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Geometria]], [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 4 o 12 mm
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1BU30qu2TCa9fts5FiD2Cc0ESbI7oLEr9/view)


<div class="qlang-split" data-lang="en"></div>


*Diameter of coin B, which rolls two turns around A*

![[src_kangourou_2016_junior_finale__probj3.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \draw (0,0) circle (1.3);
  \node at (0.45,-0.3) {$A$};
  \draw (0,2.1) circle (0.8);
  \node at (0,2.1) {$B$};
\end{tikzpicture}
\end{document}
```

> The figure schematically shows two circular coins, each of which has a notch on its rim; the two coins touch at the notches. The diameter of coin A, the larger one, is 18 mm. If coin B starts rotating around coin A while always remaining in contact with it, it must complete exactly two revolutions around A for the situation shown in the figure to reappear for the first time (that is, for the two coins to come into contact again at the notches). Given that the diameter of coin B is also an integer number of millimetres, what can be said about this length? (see figure)


**Topic:** [[topic_geometria_piana|Plane geometry]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Geometria|Geometry]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="qj4" data-atom="qj4" data-title="Quesito J4" data-tags="topic_aritmetica,method_casework,method_congruenze,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Giorni festivi in piu aggiungendo i ponti, anno 3000 giorni*

> Nella strana repubblica di Kang gli anni durano 3000 giorni, numerati da 1 a 3000. I giorni festivi sono quelli il cui numero è divisibile per 6 oppure è un numero primo: gli altri sono giorni lavorativi. Se venisse aggiunto ai giorni festivi anche ogni giorno di «ponte», cioè giorno lavorativo preceduto e seguito da un giorno festivo, quanti giorni festivi in più ci sarebbero in ogni anno?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_casework|Analisi per casi]], [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_casework_accurato|Casework accurato]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 2
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1BU30qu2TCa9fts5FiD2Cc0ESbI7oLEr9/view)


<div class="qlang-split" data-lang="en"></div>


*Extra holidays when the long weekends are added—a year of 3000 days*

> In the strange Republic of Kang, years last 3000 days, numbered from 1 to 3000. Holidays are the days whose number is divisible by 6 or is a prime number; the others are working days. If every "bridge day"—that is, a working day preceded and followed by a holiday—were also added to the holidays, how many more holidays would there be in each year?


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_casework|Case analysis]], [[method_congruenze|Modular arithmetic / congruences]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="qj5" data-atom="qj5" data-title="Quesito J5" data-tags="topic_geometria_analitica,topic_geometria_solida,method_coordinate,skill_ragionamento_geometrico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Coordinate di un vertice del cubo dati tre vertici*

> Rispetto a un sistema assegnato di assi cartesiani ortogonali nello spazio, le coordinate di tre dei vertici di un cubo sono $(4, 0, 3)$, $(6, 4, 1)$ e $(2, 8, 5)$. Determina, nel modo più veloce in cui riesci a farlo, le coordinate (rispetto allo stesso sistema) di uno dei rimanenti vertici del cubo.

**Topic:** [[topic_geometria_analitica|Geometria analitica]], [[topic_geometria_solida|Geometria solida]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Risposta:** (0,4,7)
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1BU30qu2TCa9fts5FiD2Cc0ESbI7oLEr9/view)


<div class="qlang-split" data-lang="en"></div>


*Coordinates of a vertex of a cube given three vertices*

> Relative to a given system of orthogonal Cartesian axes in space, the coordinates of three of the vertices of a cube are $(4, 0, 3)$, $(6, 4, 1)$, and $(2, 8, 5)$. Determine, in the quickest way you can, the coordinates (with respect to the same system) of one of the remaining vertices of the cube.


**Topic:** [[topic_geometria_analitica|Coordinate geometry]], [[topic_geometria_solida|Solid geometry]]
**Metodo:** [[method_coordinate|Coordinate method]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="qj6" data-atom="qj6" data-title="Quesito J6" data-tags="topic_geometria_piana,method_simmetria,method_coordinate,skill_ragionamento_geometrico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Massimo rapporto area parallelogramma su esagono regolare*

![[src_kangourou_2016_junior_finale__probj6.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \coordinate (A) at (-0.5,0.866);
  \coordinate (F) at (0.5,0.866);
  \coordinate (B) at (-1,0);
  \coordinate (E) at (1,0);
  \coordinate (C) at (-0.5,-0.866);
  \coordinate (D) at (0.5,-0.866);
  \draw (A)--(F)--(E)--(D)--(C)--(B)--cycle;
  \draw[dashed] (A)--(C)--(D)--(F)--cycle;
  \draw[dotted] (C)--(F);
  \node[above left] at (A) {$A$};
  \node[above right] at (F) {$F$};
  \node[left] at (B) {$B$};
  \node[right] at (E) {$E$};
  \node[below left] at (C) {$C$};
  \node[below right] at (D) {$D$};
\end{tikzpicture}
\end{document}
```

> Un parallelogramma è inscritto in un esagono regolare (cioè i suoi vertici sono punti di qualche lato dell'esagono) e i centri (di simmetria) dei due poligoni coincidono. Quanto può valere, al massimo, il rapporto fra l'area del parallelogramma e l'area dell'esagono?

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]], [[method_coordinate|Metodo delle coordinate]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Risposta:** 2/3
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1BU30qu2TCa9fts5FiD2Cc0ESbI7oLEr9/view)


<div class="qlang-split" data-lang="en"></div>


*Maximum ratio of the area of a parallelogram to that of a regular hexagon*

![[src_kangourou_2016_junior_finale__probj6.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \coordinate (A) at (-0.5,0.866);
  \coordinate (F) at (0.5,0.866);
  \coordinate (B) at (-1,0);
  \coordinate (E) at (1,0);
  \coordinate (C) at (-0.5,-0.866);
  \coordinate (D) at (0.5,-0.866);
  \draw (A)--(F)--(E)--(D)--(C)--(B)--cycle;
  \draw[dashed] (A)--(C)--(D)--(F)--cycle;
  \draw[dotted] (C)--(F);
  \node[above left] at (A) {$A$};
  \node[above right] at (F) {$F$};
  \node[left] at (B) {$B$};
  \node[right] at (E) {$E$};
  \node[below left] at (C) {$C$};
  \node[below right] at (D) {$D$};
\end{tikzpicture}
\end{document}
```

> A parallelogram is inscribed in a regular hexagon (that is, its vertices are points on some side of the hexagon), and the centers (of symmetry) of the two polygons coincide. What is the maximum possible value of the ratio of the area of the parallelogram to the area of the hexagon?


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_simmetria|Using symmetry]], [[method_coordinate|Coordinate method]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]
