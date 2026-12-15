---
title: European Girls' Mathematical Olympiad 2018 — Day 1
tipo: gara
competition: European Girls' Mathematical Olympiad 2018 — Day 1
family: egmo
year: '2018'
level: Giorno 1
description: >-
  European Girls' Mathematical Olympiad 2018 — Day 1: 3 quesiti (Giorno 1,
  Italia). Argomenti principali: Aritmetica / Teoria dei Numeri, Combinatoria,
  Geometria piana.
---
<div class="atom-reader" data-gara="Quesiti/src_egmo_2018_d1"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_geometria_piana,method_simmetria,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="en"></div>


*In an isosceles triangle with angle 120 degrees, the point N lies on a fixed circle*

> Let $ABC$ be a triangle with $CA = CB$ and $\angle ACB = 120^\circ$, and let $M$ be the midpoint of $AB$. Let $P$ be a variable point on the circumcircle of $ABC$, and let $Q$ be the point on the segment $CP$ such that $QP = 2QC$. It is given that the line through $P$ and perpendicular to $AB$ intersects the line $MQ$ at a unique point $N$.
>
> Prove that there exists a fixed circle such that $N$ lies on this circle for all possible positions of $P$.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria|Geometry]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*In un triangolo isoscele con angolo di 120 gradi, il punto N sta su una circonferenza fissa*

> Sia $ABC$ un triangolo con $CA = CB$ e $\angle ACB = 120^\circ$, e sia $M$ il punto medio di $AB$. Sia $P$ un punto variabile sul circocerchio di $ABC$, e sia $Q$ il punto sul segmento $CP$ tale che $QP = 2QC$. È dato che la retta per $P$ perpendicolare ad $AB$ interseca la retta $MQ$ in un unico punto $N$.
>
> Dimostrare che esiste una circonferenza fissa su cui $N$ sta per ogni posizione possibile di $P$.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]



<span class="atom-split" id="q02" data-atom="q02" data-title="Quesito 2" data-tags="topic_aritmetica,method_fattorizzazione,method_induzione,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="en"></div>


*Products of numbers of the form 1+1/k, and a subadditive minimum length f*

> Consider the set
>
> $$A = \left\{1 + \frac{1}{k} : k = 1, 2, 3, \ldots \right\}.$$
>
> (a) Prove that every integer $x \ge 2$ can be written as the product of one or more elements of $A$, which are not necessarily different.
>
> (b) For every integer $x \ge 2$, let $f(x)$ denote the minimum integer such that $x$ can be written as the product of $f(x)$ elements of $A$, which are not necessarily different.
>
> Prove that there exist infinitely many pairs $(x, y)$ of integers with $x \ge 2$, $y \ge 2$, and
>
> $$f(xy) < f(x) + f(y).$$
>
> (Pairs $(x_1, y_1)$ and $(x_2, y_2)$ are different if $x_1 \ne x_2$ or $y_1 \ne y_2$.)

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]], [[method_induzione|Induzione]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*Prodotti di numeri della forma 1+1/k, e una lunghezza minima f subadditiva*

> Si consideri l'insieme
>
> $$A = \left\{1 + \frac{1}{k} : k = 1, 2, 3, \ldots \right\}.$$
>
> (a) Dimostrare che ogni intero $x \ge 2$ si può scrivere come prodotto di uno o più elementi di $A$, non necessariamente distinti.
>
> (b) Per ogni intero $x \ge 2$, sia $f(x)$ il minimo intero tale che $x$ si possa scrivere come prodotto di $f(x)$ elementi di $A$, non necessariamente distinti.
>
> Dimostrare che esistono infinite coppie $(x, y)$ di interi con $x \ge 2$, $y \ge 2$ e
>
> $$f(xy) < f(x) + f(y).$$
>
> (Le coppie $(x_1, y_1)$ e $(x_2, y_2)$ sono diverse se $x_1 \ne x_2$ oppure $y_1 \ne y_2$.)

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]], [[method_induzione|Induzione]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]]



<span class="atom-split" id="q03" data-atom="q03" data-title="Quesito 3" data-tags="topic_combinatoria,topic_logica,method_invarianti,method_estremalita,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="en"></div>


*EGMO contestants in a queue: the process ends, and the Jury's maximum takings*

> The $n$ contestants of an EGMO are named $C_1, \ldots, C_n$. After the competition they queue in front of the restaurant according to the following rules.
>
> - The Jury chooses the initial order of the contestants in the queue.
> - Every minute, the Jury chooses an integer $i$ with $1 \le i \le n$.
> - If contestant $C_i$ has at least $i$ other contestants in front of her, she pays one euro to the Jury and moves forward in the queue by exactly $i$ positions.
> - If contestant $C_i$ has fewer than $i$ other contestants in front of her, the restaurant opens and the process ends.
>
> (a) Prove that the process cannot continue indefinitely, regardless of the Jury's choices.
>
> (b) Determine for every $n$ the maximum number of euros that the Jury can collect by cunningly choosing the initial order and the sequence of moves.

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_invarianti|Invarianti / monovarianti]], [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*Concorrenti EGMO in coda: il processo termina, e l'incasso massimo della giuria*

> Le $n$ concorrenti di una EGMO si chiamano $C_1, \ldots, C_n$. Dopo la gara si mettono in coda davanti al ristorante secondo le regole seguenti.
>
> - La giuria sceglie l'ordine iniziale delle concorrenti in coda.
> - Ogni minuto, la giuria sceglie un intero $i$ con $1 \le i \le n$.
> - Se la concorrente $C_i$ ha davanti a sé almeno $i$ altre concorrenti, paga un euro alla giuria e avanza in coda di esattamente $i$ posizioni.
> - Se la concorrente $C_i$ ha davanti a sé meno di $i$ altre concorrenti, il ristorante apre e il processo termina.
>
> (a) Dimostrare che il processo non può continuare all'infinito, qualunque siano le scelte della giuria.
>
> (b) Determinare, per ogni $n$, il massimo numero di euro che la giuria può incassare scegliendo con astuzia l'ordine iniziale e la successione delle mosse.

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_invarianti|Invarianti / monovarianti]], [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]]
