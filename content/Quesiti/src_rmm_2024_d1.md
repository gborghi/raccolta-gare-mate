---
title: Romanian Master of Mathematics 2024 — Day 1
tipo: gara
competition: Romanian Master of Mathematics 2024 — Day 1
family: rmm
year: '2024'
level: Giorno 1
description: >-
  Romanian Master of Mathematics 2024 — Day 1: 3 quesiti (Giorno 1). Argomenti
  principali: Combinatoria, Aritmetica / Teoria dei Numeri.
---
<div class="atom-reader" data-gara="Quesiti/src_rmm_2024_d1"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_combinatoria,method_conteggio,method_bigezione,skill_conteggio_sistematico,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="en"></div>


*How many permutations of 2^n bishops can be reached by diagonal jumps*

> Let $n$ be a positive integer. Initially, a bishop is placed in each square of the top row of a $2^n \times 2^n$ chessboard; those bishops are numbered from $1$ to $2^n$, from left to right. A jump is a simultaneous move made by all bishops such that the following conditions are satisfied:
>
> - each bishop moves diagonally, in a straight line, some number of squares, and
> - at the end of the jump, the bishops all stand in different squares of the same row.
>
> Find the total number of permutations $\sigma$ of the numbers $1, 2, \ldots, 2^n$ with the following property: there exists a sequence of jumps such that all bishops end up on the bottom row arranged in the order $\sigma(1), \sigma(2), \ldots, \sigma(2^n)$, from left to right.

**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Counting]], [[method_bigezione|Bijection]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*Quante permutazioni di 2^n alfieri si raggiungono con salti in diagonale*

> Sia $n$ un intero positivo. All'inizio si pone un alfiere in ogni casella della prima riga di una scacchiera $2^n \times 2^n$; quegli alfieri sono numerati da $1$ a $2^n$, da sinistra a destra. Un salto è una mossa simultanea di tutti gli alfieri che soddisfa le condizioni seguenti:
>
> - ogni alfiere si muove in diagonale, in linea retta, di un certo numero di caselle, e
> - alla fine del salto gli alfieri stanno tutti in caselle diverse della stessa riga.
>
> Trovare il numero totale delle permutazioni $\sigma$ dei numeri $1, 2, \ldots, 2^n$ con la proprietà seguente: esiste una successione di salti tale che tutti gli alfieri finiscono sull'ultima riga, disposti nell'ordine $\sigma(1), \sigma(2), \ldots, \sigma(2^n)$, da sinistra a destra.

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_bigezione|Bigezione / corrispondenza]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Combinatoria, Logica e Probabilita]]



<span class="atom-split" id="q02" data-atom="q02" data-title="Quesito 2" data-tags="topic_aritmetica,method_congruenze,method_casework,skill_casework_accurato,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="en"></div>


*A permutation whose partial sums avoid 0 mod p*

> Consider an odd prime $p$ and a positive integer $N < 50p$. Let $a_1, a_2, \ldots, a_N$ be a list of positive integers less than $p$ such that any specific value occurs at most $\dfrac{51}{100} N$ times and $a_1 + a_2 + \cdots + a_N$ is not divisible by $p$. Prove that there exists a permutation $b_1, b_2, \ldots, b_N$ of the $a_i$ such that, for all $k = 1, 2, \ldots, N$, the sum $b_1 + b_2 + \cdots + b_k$ is not divisible by $p$.

**Topic:** [[topic_aritmetica|Arithmetic and number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic]], [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*Una permutazione le cui somme parziali evitano 0 modulo p*

> Si considerino un primo dispari $p$ e un intero positivo $N < 50p$. Sia $a_1, a_2, \ldots, a_N$ una lista di interi positivi minori di $p$ tale che ogni valore compare al più $\dfrac{51}{100} N$ volte e $a_1 + a_2 + \cdots + a_N$ non è divisibile per $p$. Dimostrare che esiste una permutazione $b_1, b_2, \ldots, b_N$ degli $a_i$ tale che, per ogni $k = 1, 2, \ldots, N$, la somma $b_1 + b_2 + \cdots + b_k$ non è divisibile per $p$.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Analisi accurata dei casi]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]]



<span class="atom-split" id="q03" data-atom="q03" data-title="Quesito 3" data-tags="topic_combinatoria,method_grafi,method_estremalita,skill_astrazione,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="en"></div>


*Does every n-admissible triple system come from a point set with angles below 61 degrees?*

> Given a positive integer $n$, a set $S$ is $n$-admissible if
>
> - each element of $S$ is an unordered triple of integers in $\{1, 2, \ldots, n\}$,
> - $|S| = n-2$, and
> - for each $1 \le k \le n-2$ and each choice of $k$ distinct $A_1, A_2, \ldots, A_k \in S$, $|A_1 \cup A_2 \cup \cdots \cup A_k| \ge k+2$.
>
> Is it true that, for all $n > 3$ and for each $n$-admissible set $S$, there exist pairwise distinct points $P_1, \ldots, P_n$ in the plane such that the angles of the triangle $P_i P_j P_k$ are all less than $61^\circ$ for any triple $\{i, j, k\}$ in $S$?

**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_grafi|Graph theory]], [[method_estremalita|Extremal principle]]
**Abilita:** [[skill_astrazione|Abstraction]], [[skill_modellizzazione|Modelling]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*Ogni sistema di terne n-ammissibile viene da un insieme di punti con angoli sotto i 61 gradi?*

> Dato un intero positivo $n$, un insieme $S$ è $n$-ammissibile se
>
> - ogni elemento di $S$ è una terna non ordinata di interi in $\{1, 2, \ldots, n\}$,
> - $|S| = n-2$, e
> - per ogni $1 \le k \le n-2$ e per ogni scelta di $k$ elementi distinti $A_1, A_2, \ldots, A_k \in S$, si ha $|A_1 \cup A_2 \cup \cdots \cup A_k| \ge k+2$.
>
> È vero che, per ogni $n > 3$ e per ogni insieme $n$-ammissibile $S$, esistono punti a due a due distinti $P_1, \ldots, P_n$ del piano tali che gli angoli del triangolo $P_i P_j P_k$ sono tutti minori di $61^\circ$, per ogni terna $\{i, j, k\}$ in $S$?

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_grafi|Teoria dei grafi]], [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_astrazione|Astrazione]], [[skill_modellizzazione|Modellizzazione]]
**Area:** [[Combinatoria, Logica e Probabilita]]
