---
title: Romanian Master of Mathematics 2026 — Day 2
tipo: gara
competition: Romanian Master of Mathematics 2026 — Day 2
family: rmm
year: '2026'
level: Giorno 2
description: >-
  Romanian Master of Mathematics 2026 — Day 2: 3 quesiti (Giorno 2). Argomenti
  principali: Aritmetica / Teoria dei Numeri, Combinatoria, Geometria piana.
---
<div class="atom-reader" data-gara="Quesiti/src_rmm_2026_d2"></div>



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_aritmetica,method_congruenze,method_fattorizzazione,skill_manipolazione_algebrica,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="en"></div>


*The product of the first n+1 iterates of Euler's phi at 2^n-3 has at most n prime factors*

> For any positive integer $m$, let $\varphi(m)$ be the number of positive integers less than or equal to $m$ and coprime to $m$. Define $\varphi_0(m) = m$ and, for each positive integer $k$, $\varphi_k(m) = \varphi(\varphi_{k-1}(m))$. For any integer $n \ge 3$, prove that
> $$\varphi_0(2^n-3) \cdot \varphi_1(2^n-3) \cdot \varphi_2(2^n-3) \cdot \ldots \cdot \varphi_n(2^n-3)$$
> has at most $n$ distinct prime divisors.

**Topic:** [[topic_aritmetica|Arithmetic and number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic]], [[method_fattorizzazione|Factorisation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*Il prodotto delle prime n+1 iterate di phi di Eulero in 2^n-3 ha al più n fattori primi*

> Per ogni intero positivo $m$, sia $\varphi(m)$ il numero degli interi positivi minori o uguali a $m$ e coprimi con $m$. Si definisca $\varphi_0(m) = m$ e, per ogni intero positivo $k$, $\varphi_k(m) = \varphi(\varphi_{k-1}(m))$. Per ogni intero $n \ge 3$, dimostrare che
> $$\varphi_0(2^n-3) \cdot \varphi_1(2^n-3) \cdot \varphi_2(2^n-3) \cdot \ldots \cdot \varphi_n(2^n-3)$$
> ha al più $n$ divisori primi distinti.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_fattorizzazione|Fattorizzazione]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]]



<span class="atom-split" id="q05" data-atom="q05" data-title="Quesito 5" data-tags="topic_geometria_piana,method_simmetria,skill_ragionamento_geometrico,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="en"></div>


*The diagonals of a parallelogram cut by four equal-angle conditions meet on the circumcircle of BOC*

> Let $ABC$ be a triangle with $AB < AC$, let $O$ be its circumcentre and let $XYZT$ be a parallelogram inside triangle $ABC$ such that
> $$\angle AXB = \angle AZC, \qquad \angle AZB = \angle AXC,$$
> $$\angle AYB = \angle ATC, \qquad \angle ATB = \angle AYC.$$
> Prove that the diagonals $XZ$ and $YT$ of the parallelogram intersect on the circumcircle of $BOC$.

**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_simmetria|Symmetry]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_lettura_attenta|Careful reading]]
**Area:** [[Geometria|Geometry]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*Le diagonali di un parallelogramma tagliato da quattro uguaglianze di angoli si incontrano sul circocerchio di BOC*

> Sia $ABC$ un triangolo con $AB < AC$, sia $O$ il suo circocentro e sia $XYZT$ un parallelogramma interno al triangolo $ABC$ tale che
> $$\angle AXB = \angle AZC, \qquad \angle AZB = \angle AXC,$$
> $$\angle AYB = \angle ATC, \qquad \angle ATB = \angle AYC.$$
> Dimostrare che le diagonali $XZ$ e $YT$ del parallelogramma si intersecano sul circocerchio di $BOC$.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_lettura_attenta|Lettura attenta]]
**Area:** [[Geometria]]



<span class="atom-split" id="q06" data-atom="q06" data-title="Quesito 6" data-tags="topic_combinatoria,method_estremalita,method_casework,skill_casework_accurato,skill_astrazione"></span>

<div class="qlang-switch" data-default="en"></div>


*A floor-sum inequality characterises the unique monotone tuple of a permutation*

> Let $k > 1$ be an integer, and let $S$ denote the set of all $(k+1)$-tuples of integers $X = (x_1, \ldots, x_{k+1})$ such that $1 \le x_1 < \cdots < x_{k+1} \le k^2+1$. If $\sigma$ is a permutation of the numbers $1, 2, \ldots, k^2+1$, say that an element $X$ of $S$ is $\sigma$-nice if the sequence $\sigma(x_1), \sigma(x_2), \ldots, \sigma(x_{k+1})$ is monotone. Prove that
> $$\min_{1 \le i \le k} \left\lfloor \frac{x_i}{i} \right\rfloor + \min_{2 \le i \le k+1} \left\lfloor \frac{k^2+2-x_i}{k+2-i} \right\rfloor \ge k+1$$
> if and only if there exists a permutation $\sigma$ such that $X$ is the unique $\sigma$-nice tuple in $S$.

**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_estremalita|Extremal principle]], [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_astrazione|Abstraction]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
**Fonte:** apri PDF


<div class="qlang-split" data-lang="it"></div>


*Una disuguaglianza di parti intere caratterizza l'unica tupla monotona di una permutazione*

> Sia $k > 1$ un intero, e sia $S$ l'insieme di tutte le $(k+1)$-uple di interi $X = (x_1, \ldots, x_{k+1})$ tali che $1 \le x_1 < \cdots < x_{k+1} \le k^2+1$. Se $\sigma$ è una permutazione dei numeri $1, 2, \ldots, k^2+1$, si dice che un elemento $X$ di $S$ è $\sigma$-gradevole se la successione $\sigma(x_1), \sigma(x_2), \ldots, \sigma(x_{k+1})$ è monotona. Dimostrare che
> $$\min_{1 \le i \le k} \left\lfloor \frac{x_i}{i} \right\rfloor + \min_{2 \le i \le k+1} \left\lfloor \frac{k^2+2-x_i}{k+2-i} \right\rfloor \ge k+1$$
> se e solo se esiste una permutazione $\sigma$ tale che $X$ sia l'unica tupla $\sigma$-gradevole di $S$.

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_estremalita|Principio di estremalita]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Analisi accurata dei casi]], [[skill_astrazione|Astrazione]]
**Area:** [[Combinatoria, Logica e Probabilita]]
