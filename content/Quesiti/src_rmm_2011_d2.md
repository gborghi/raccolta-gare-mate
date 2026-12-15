---
title: Romanian Master of Mathematics 2011 — Day 2
tipo: gara
competition: Romanian Master of Mathematics 2011 — Day 2
family: rmm
year: '2011'
level: Giorno 2
description: >-
  Romanian Master of Mathematics 2011 — Day 2: 3 quesiti (Giorno 2). Argomenti
  principali: Aritmetica / Teoria dei Numeri, Combinatoria, Geometria piana.
---
<div class="atom-reader" data-gara="Quesiti/src_rmm_2011_d2"></div>



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_aritmetica,method_congruenze,method_fattorizzazione,skill_manipolazione_algebrica,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="en"></div>


*Liouville's lambda takes the value +1, and the value -1, on infinitely many consecutive pairs*

> Given a positive integer $n = \prod_{i=1}^{s} p_i^{\alpha_i}$, we write $\Omega(n)$ for the total number $\sum_{i=1}^{s} \alpha_i$ of prime factors of $n$, counted with multiplicity. Let $\lambda(n) = (-1)^{\Omega(n)}$ (so, for example, $\lambda(12) = \lambda(2^2 \cdot 3^1) = (-1)^{2+1} = -1$).
>
> Prove the following two claims:
>
> (i) There are infinitely many positive integers $n$ such that $\lambda(n) = \lambda(n+1) = +1$;
>
> (ii) There are infinitely many positive integers $n$ such that $\lambda(n) = \lambda(n+1) = -1$.

**Topic:** [[topic_aritmetica|Arithmetic and number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic]], [[method_fattorizzazione|Factorisation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*La funzione lambda di Liouville vale +1, e vale -1, su infinite coppie consecutive*

> Dato un intero positivo $n = \prod_{i=1}^{s} p_i^{\alpha_i}$, si scrive $\Omega(n)$ per il numero totale $\sum_{i=1}^{s} \alpha_i$ dei fattori primi di $n$, contati con molteplicità. Sia $\lambda(n) = (-1)^{\Omega(n)}$ (così, per esempio, $\lambda(12) = \lambda(2^2 \cdot 3^1) = (-1)^{2+1} = -1$).
>
> Dimostrare le due affermazioni seguenti:
>
> (i) esistono infiniti interi positivi $n$ tali che $\lambda(n) = \lambda(n+1) = +1$;
>
> (ii) esistono infiniti interi positivi $n$ tali che $\lambda(n) = \lambda(n+1) = -1$.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_fattorizzazione|Fattorizzazione]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]]



<span class="atom-split" id="q05" data-atom="q05" data-title="Quesito 5" data-tags="topic_geometria_piana,method_simmetria,method_casework,skill_ragionamento_geometrico,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="en"></div>


*Point sets in which every pair is related by a distance-preserving permutation*

> For every $n \ge 3$, determine all the configurations of $n$ distinct points $X_1, X_2, \ldots, X_n$ in the plane, with the property that for any pair of distinct points $X_i$, $X_j$ there exists a permutation $\sigma$ of the integers $\{1, \ldots, n\}$, such that $d(X_i, X_k) = d(X_j, X_{\sigma(k)})$ for all $1 \le k \le n$.
>
> (We write $d(X, Y)$ to denote the distance between points $X$ and $Y$.)

**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_simmetria|Symmetry]], [[method_casework|Case analysis]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Geometria|Geometry]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*Insiemi di punti in cui ogni coppia è legata da una permutazione che conserva le distanze*

> Per ogni $n \ge 3$, determinare tutte le configurazioni di $n$ punti distinti $X_1, X_2, \ldots, X_n$ del piano con la proprietà che, per ogni coppia di punti distinti $X_i$, $X_j$, esiste una permutazione $\sigma$ degli interi $\{1, \ldots, n\}$ tale che $d(X_i, X_k) = d(X_j, X_{\sigma(k)})$ per ogni $1 \le k \le n$.
>
> (Si scrive $d(X, Y)$ per la distanza fra i punti $X$ e $Y$.)

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_casework_accurato|Analisi accurata dei casi]]
**Area:** [[Geometria]]



<span class="atom-split" id="q06" data-atom="q06" data-title="Quesito 6" data-tags="topic_combinatoria,method_cassetti,method_estremalita,skill_conteggio_sistematico,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="en"></div>


*Largest forced label gap between neighbours on a labelled torus*

> The cells of a square $2011 \times 2011$ array are labelled with the integers $1, 2, \ldots, 2011^2$, in such a way that every label is used exactly once. We then identify the left-hand and right-hand edges, and then the top and bottom, in the normal way to form a torus (the surface of a doughnut).
>
> Determine the largest positive integer $M$ such that, no matter which labelling we choose, there exist two neighbouring cells with the difference of their labels at least $M$.
>
> Cells with coordinates $(x, y)$ and $(x', y')$ are considered to be neighbours if $x = x'$ and $y - y' \equiv \pm 1 \pmod{2011}$, or if $y = y'$ and $x - x' \equiv \pm 1 \pmod{2011}$.

**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_cassetti|Pigeonhole principle]], [[method_estremalita|Extremal principle]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_modellizzazione|Modelling]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*Massimo salto di etichette fra caselle vicine, su un toro etichettato*

> Le caselle di una griglia quadrata $2011 \times 2011$ sono etichettate con gli interi $1, 2, \ldots, 2011^2$, in modo che ogni etichetta sia usata esattamente una volta. Si identificano poi il bordo sinistro con il bordo destro, e poi il bordo superiore con quello inferiore, nel modo usuale, così da formare un toro (la superficie di una ciambella).
>
> Determinare il massimo intero positivo $M$ tale che, qualunque sia l'etichettatura scelta, esistano due caselle vicine la cui differenza di etichette è almeno $M$.
>
> Le caselle di coordinate $(x, y)$ e $(x', y')$ si considerano vicine se $x = x'$ e $y - y' \equiv \pm 1 \pmod{2011}$, oppure se $y = y'$ e $x - x' \equiv \pm 1 \pmod{2011}$.

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_cassetti|Principio dei cassetti]], [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_modellizzazione|Modellizzazione]]
**Area:** [[Combinatoria, Logica e Probabilita]]
