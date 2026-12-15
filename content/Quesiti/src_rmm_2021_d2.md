---
title: Romanian Master of Mathematics 2021 — Day 2
tipo: gara
competition: Romanian Master of Mathematics 2021 — Day 2
family: rmm
year: '2021'
level: Giorno 2
description: >-
  Romanian Master of Mathematics 2021 — Day 2: 3 quesiti (Giorno 2). Argomenti
  principali: Algebra, Combinatoria, Geometria piana.
---
<div class="atom-reader" data-gara="Quesiti/src_rmm_2021_d2"></div>



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_combinatoria,method_invarianti,method_casework,skill_riconoscimento_pattern,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="en"></div>


*When the sum-and-difference move can leave exactly two numbers*

> Consider an integer $n \ge 2$ and write the numbers $1, 2, \ldots, n$ down on a board. A move consists in erasing any two numbers $a$ and $b$, then writing down the numbers $a+b$ and $|a-b|$ on the board, and then removing repetitions (e.g., if the board contained the numbers $2, 5, 7, 8$, then one could choose the numbers $a = 5$ and $b = 7$, obtaining the board with numbers $2, 8, 12$). For all integers $n \ge 2$, determine whether it is possible to be left with exactly two numbers on the board after a finite number of moves.

**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_invarianti|Invariants]], [[method_casework|Case analysis]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*Quando la mossa somma-e-differenza può lasciare esattamente due numeri*

> Si consideri un intero $n \ge 2$ e si scrivano sulla lavagna i numeri $1, 2, \ldots, n$. Una mossa consiste nel cancellare due numeri $a$ e $b$, scrivere poi sulla lavagna i numeri $a+b$ e $|a-b|$, e infine togliere le ripetizioni (per esempio, se sulla lavagna ci fossero i numeri $2, 5, 7, 8$, si potrebbero scegliere $a = 5$ e $b = 7$, ottenendo la lavagna con i numeri $2, 8, 12$). Per ogni intero $n \ge 2$, stabilire se è possibile restare con esattamente due numeri sulla lavagna dopo un numero finito di mosse.

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_invarianti|Invarianti / monovarianti]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_casework_accurato|Analisi accurata dei casi]]
**Area:** [[Combinatoria, Logica e Probabilita]]



<span class="atom-split" id="q05" data-atom="q05" data-title="Quesito 5" data-tags="topic_geometria_piana,method_simmetria,method_cassetti,skill_ragionamento_geometrico,skill_stima"></span>

<div class="qlang-switch" data-default="en"></div>


*3n^2+3n+1 points at distance at least 1 fit in a 60-degree lattice kingdom*

> Let $n$ be a positive integer. The kingdom of Zoomtopia is a convex polygon with integer sides, perimeter $6n$, and $60^\circ$ rotational symmetry (that is, there is a point $O$ such that a $60^\circ$ rotation about $O$ maps the polygon to itself). In light of the pandemic, the government of Zoomtopia would like to relocate its $3n^2 + 3n + 1$ citizens at $3n^2 + 3n + 1$ points in the kingdom so that every two citizens have a distance of at least $1$ for proper social distancing. Prove that this is possible. (The kingdom is assumed to contain its boundary.)

**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_simmetria|Symmetry]], [[method_cassetti|Pigeonhole principle]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_stima|Estimation]]
**Area:** [[Geometria|Geometry]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*3n^2+3n+1 punti a distanza almeno 1 stanno in un regno reticolare a simmetria di 60 gradi*

> Sia $n$ un intero positivo. Il regno di Zoomtopia è un poligono convesso a lati interi, di perimetro $6n$, con simmetria rotazionale di $60^\circ$ (cioè esiste un punto $O$ tale che una rotazione di $60^\circ$ attorno a $O$ manda il poligono in sé). In vista della pandemia, il governo di Zoomtopia vorrebbe ricollocare i suoi $3n^2 + 3n + 1$ cittadini in $3n^2 + 3n + 1$ punti del regno, in modo che due cittadini distino almeno $1$, per un distanziamento adeguato. Dimostrare che ciò è possibile. (Si suppone che il regno contenga il bordo.)

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]], [[method_cassetti|Principio dei cassetti]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_stima|Stima]]
**Area:** [[Geometria]]



<span class="atom-split" id="q06" data-atom="q06" data-title="Quesito 6" data-tags="topic_algebra,method_casework,method_fattorizzazione,skill_astrazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="en"></div>


*Polynomials that generate an interpolating polynomial for every equal-sized pair of sets*

> Initially, a non-constant polynomial $S(x)$ with real coefficients is written down on a board. Whenever the board contains a polynomial $P(x)$, not necessarily alone, one can write down on the board any polynomial of the form $P(C+x)$ or $C+P(x)$, where $C$ is a real constant. Moreover, if the board contains two (not necessarily distinct) polynomials $P(x)$ and $Q(x)$, one can write $P(Q(x))$ and $P(x)+Q(x)$ down on the board. No polynomial is ever erased from the board.
>
> Given two sets of real numbers, $A = \{a_1, a_2, \ldots, a_n\}$ and $B = \{b_1, b_2, \ldots, b_n\}$, a polynomial $f(x)$ with real coefficients is $(A, B)$-nice if $f(A) = B$, where $f(A) = \{f(a_i) : i = 1, 2, \ldots, n\}$.
>
> Determine all polynomials $S(x)$ that can initially be written down on the board such that, for any two finite sets $A$ and $B$ of real numbers, with $|A| = |B|$, one can produce an $(A, B)$-nice polynomial in a finite number of steps.

**Topic:** [[topic_algebra|Algebra]]
**Metodo:** [[method_casework|Case analysis]], [[method_fattorizzazione|Factorisation]]
**Abilita:** [[skill_astrazione|Abstraction]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*Polinomi da cui si genera un interpolante per ogni coppia di insiemi della stessa cardinalità*

> All'inizio sulla lavagna è scritto un polinomio non costante $S(x)$ a coefficienti reali. Ogni volta che sulla lavagna c'è un polinomio $P(x)$, non necessariamente da solo, si può scrivere un polinomio della forma $P(C+x)$ o $C+P(x)$, dove $C$ è una costante reale. Inoltre, se sulla lavagna ci sono due polinomi $P(x)$ e $Q(x)$ (non necessariamente distinti), si possono scrivere $P(Q(x))$ e $P(x)+Q(x)$. Nessun polinomio viene mai cancellato dalla lavagna.
>
> Dati due insiemi di numeri reali, $A = \{a_1, a_2, \ldots, a_n\}$ e $B = \{b_1, b_2, \ldots, b_n\}$, un polinomio $f(x)$ a coefficienti reali è $(A, B)$-adatto se $f(A) = B$, dove $f(A) = \{f(a_i) : i = 1, 2, \ldots, n\}$.
>
> Determinare tutti i polinomi $S(x)$ che si possono scrivere all'inizio sulla lavagna in modo che, per ogni coppia di insiemi finiti $A$ e $B$ di numeri reali con $|A| = |B|$, si possa produrre in un numero finito di passi un polinomio $(A, B)$-adatto.

**Topic:** [[topic_algebra|Algebra]]
**Metodo:** [[method_casework|Analisi per casi]], [[method_fattorizzazione|Fattorizzazione]]
**Abilita:** [[skill_astrazione|Astrazione]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]]
