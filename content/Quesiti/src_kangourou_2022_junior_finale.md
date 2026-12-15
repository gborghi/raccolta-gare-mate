---
title: Kangourou 2022 Junior finale individuale
tipo: gara
competition: Kangourou 2022 Junior finale individuale
family: kangourou
year: '2022'
level: kangourou
description: >-
  Kangourou 2022 Junior finale individuale: 6 quesiti (kangourou, Italia).
  Argomenti principali: Aritmetica / Teoria dei Numeri, Geometria piana,
  Combinatoria.
---
<div class="atom-reader" data-gara="Quesiti/src_kangourou_2022_junior_finale"></div>



<span class="atom-split" id="qj1" data-atom="qj1" data-title="Quesito J1" data-tags="topic_aritmetica,method_congruenze,method_induzione,skill_manipolazione_algebrica,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Ogni termine della sequenza 1007,10017,... divisibile per 53*

> Considera la sequenza di interi i cui primi due termini sono, nell'ordine, $1007$ e $10017$, e ogni termine successivo è ottenuto dal precedente inserendo un'ulteriore cifra $1$ dopo le tre cifre iniziali $100$ (dunque $1007, 10017, 100117, 1001117, \ldots$). Dimostra che ogni intero della sequenza è divisibile per $53$.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_induzione|Induzione]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1nc-josfBQrvIVQaZGTW6I82lQMtWKEjA/view)


<div class="qlang-split" data-lang="en"></div>


*Prove that every integer of the sequence is divisible by 53.*

> Consider the sequence of integers whose first two terms are, in order, $1007$ and $10017$, and every later term is obtained from the previous one by inserting one further digit $1$ after the three initial digits $100$ (so $1007, 10017, 100117, 1001117, \ldots$). Prove that every integer of the sequence is divisible by $53$.

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]], [[method_induzione|Induction]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="qj2" data-atom="qj2" data-title="Quesito J2" data-tags="topic_geometria_piana,method_coordinate,method_simmetria,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Raggio del cerchio interno alle tre circonferenze*

![[src_kangourou_2022_junior_finale__probj2.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \draw (0,0) circle (1);
  \draw (2,0) circle (1);
  \draw (1,1.732) circle (1);
  \draw (1,0.5774) circle (0.1547);
\end{tikzpicture}
\end{document}
```

> In figura vedi tre circonferenze di raggio $1$, ognuna passante per il centro delle altre due, e una circonferenza più piccola contenuta in ciascuna delle tre e ad esse internamente tangente. Quanto vale il raggio di quest'ultima? (vedi figura)

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]], [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** 1 - 1/raddt3
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1nc-josfBQrvIVQaZGTW6I82lQMtWKEjA/view)


<div class="qlang-split" data-lang="en"></div>


*What is the radius of this last circle?*

![[src_kangourou_2022_junior_finale__probj2.png]]

> In the picture you see three circles of radius $1$, each passing through the centre of the other two, and a smaller circle contained in each of the three and internally tangent to them. What is the radius of this last circle? (see the picture)

**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_coordinate|Coordinate method]], [[method_simmetria|Using symmetry]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]
**Answer:** 1 - 1/raddt3



<span class="atom-split" id="qj3" data-atom="qj3" data-title="Quesito J3" data-tags="topic_combinatoria,method_colorazione,skill_casework_accurato,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Massimo numero di tessere 2x1 nella regione di 36 quadratini*

![[src_kangourou_2022_junior_finale__probj3.png]]

> In figura vedi una regione di piano ottenuta accostando $36$ quadratini tutti uguali fra loro, e una tessera ottenuta accostando due quadratini identici a quelli della regione (tessera $2 \times 1$). Quante tessere di questo tipo puoi disporre al massimo nella regione in modo che ognuna copra esattamente due quadratini della regione e non si sovrappongano (neppure parzialmente)? Puoi utilizzare la figura per indicare come disporre le tessere, ma ricorda che devi anche giustificare il motivo per il quale non ne puoi collocare un numero maggiore. (vedi figura)

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_colorazione|Colorazione / parita]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** 15
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1nc-josfBQrvIVQaZGTW6I82lQMtWKEjA/view)


<div class="qlang-split" data-lang="en"></div>


*How many tiles of this kind can you place in the region at most?*

![[src_kangourou_2022_junior_finale__probj3.png]]

> In the picture you see a region of the plane obtained by placing $36$ little squares, all equal to one another, side by side, and a tile obtained by placing side by side two little squares identical to those of the region (a $2 \times 1$ tile). How many tiles of this kind can you place in the region at most so that each covers exactly two little squares of the region and they do not overlap (not even partly)? You may use the picture to show how to place the tiles, but remember that you must also justify why you cannot place a greater number. (see the picture)

**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_colorazione|Colouring / parity]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
**Answer:** 15



<span class="atom-split" id="qj4" data-atom="qj4" data-title="Quesito J4" data-tags="topic_aritmetica,method_fattorizzazione,skill_manipolazione_algebrica,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Quante coppie (m,n) con 1/m+1/n=1/2022*

> Per quante coppie ordinate $(m, n)$ di numeri interi positivi si ha
> $$\frac{1}{m} + \frac{1}{n} = \frac{1}{2022}\,?$$

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 27
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1nc-josfBQrvIVQaZGTW6I82lQMtWKEjA/view)


<div class="qlang-split" data-lang="en"></div>


*For how many ordered pairs of positive integers does one have the equation?*

> For how many ordered pairs $(m, n)$ of positive integers does one have
>
> $$\frac{1}{m} + \frac{1}{n} = \frac{1}{2022}\,?$$

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Answer:** 27



<span class="atom-split" id="qj5" data-atom="qj5" data-title="Quesito J5" data-tags="topic_geometria_piana,method_simmetria,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Lati rossi e verdi dell'ottagono hanno somma uguale*

![[src_kangourou_2022_junior_finale__probj5.png]]

> Due quadrati congruenti, uno con bordo rosso e l'altro con bordo verde, sono disposti nel piano in modo tale che la loro intersezione sia un ottagono (i centri dei due quadrati possono non coincidere). Dimostra che la somma delle lunghezze dei lati rossi dell'ottagono coincide con la somma delle lunghezze dei lati verdi.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1nc-josfBQrvIVQaZGTW6I82lQMtWKEjA/view)


<div class="qlang-split" data-lang="en"></div>


*Prove that the sum of the lengths of the red sides of the octagon equals the sum of the lengths of the green sides.*

![[src_kangourou_2022_junior_finale__probj5.png]]

> Two congruent squares, one with a red border and the other with a green border, are placed in the plane so that their intersection is an octagon (the centres of the two squares need not coincide). Prove that the sum of the lengths of the red sides of the octagon equals the sum of the lengths of the green sides.

**Topic:** [[topic_geometria_piana|Plane geometry]]
**Method:** [[method_simmetria|Using symmetry]]
**Skill:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="qj6" data-atom="qj6" data-title="Quesito J6" data-tags="topic_aritmetica,method_cassetti,method_congruenze,method_invarianti,skill_astrazione,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Il numero finale di 10 cifre ha almeno due cifre uguali*

> Considera il numero $2023^{2022}$ in notazione decimale; leva la sua prima cifra da destra (quella delle unità) e sommala al numero ottenuto con le cifre rimaste. Procedi in questo modo fino ad ottenere un numero di $10$ cifre. Dimostra che questo numero che hai ottenuto possiede almeno due cifre uguali.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_cassetti|Principio dei cassetti]], [[method_congruenze|Aritmetica modulare / congruenze]], [[method_invarianti|Invarianti / monovarianti]]
**Abilita:** [[skill_astrazione|Astrazione / generalizzazione]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1nc-josfBQrvIVQaZGTW6I82lQMtWKEjA/view)


<div class="qlang-split" data-lang="en"></div>


*Prove that this number you have obtained has at least two equal digits.*

> Consider the number $2023^{2022}$ in decimal notation; remove its first digit from the right (the units digit) and add it to the number obtained from the digits that remain. Proceed in this way until you obtain a number of $10$ digits. Prove that this number you have obtained has at least two equal digits.

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_cassetti|Pigeonhole principle]], [[method_congruenze|Modular arithmetic / congruences]], [[method_invarianti|Invariants / monovariants]]
**Abilita:** [[skill_astrazione|Abstraction / generalisation]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
