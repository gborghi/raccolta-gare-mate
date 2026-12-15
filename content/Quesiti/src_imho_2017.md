---
title: IMO 2017 (LVIII International Mathematical Olympiad)
tipo: gara
competition: IMO 2017 (LVIII International Mathematical Olympiad)
family: imo
year: '2017'
level: IMO
description: >-
  IMO 2017 (LVIII International Mathematical Olympiad): 6 quesiti (Italia).
  Argomenti principali: Algebra, Aritmetica / Teoria dei Numeri, Combinatoria.
---
<div class="atom-reader" data-gara="Quesiti/src_imho_2017"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_aritmetica,topic_algebra,topic_funzionali,method_casework,method_ricorsione,method_invarianti,method_congruenze,skill_riconoscimento_pattern,skill_casework_accurato,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="en"></div>


*Sequence with sqrt rule; find n where A exists for infinitely many a_0*

> For each integer $a_0 > 1$, define the sequence $a_0, a_1, a_2, \ldots$ by:
> $$a_{n+1} = \begin{cases} \sqrt{a_n} & \text{if } \sqrt{a_n} \text{ is an integer,} \\ a_n + 3 & \text{otherwise,} \end{cases} \quad \text{for each } n \ge 0.$$
> Determine all values of $a_0$ for which there is a number $A$ such that $a_n = A$ for infinitely many values of $n$.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]], [[topic_funzionali|Functional equations / sequences]]
**Metodo:** [[method_casework|Casework]], [[method_ricorsione|Ricorsione]], [[method_invarianti|Invarianti]], [[method_congruenze|Modular arithmetic / congruences]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_casework_accurato|Casework accurato]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Algebra e Analisi|Algebra and analysis]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1f-FfFFSte2Xcf0IS6inIxe8_MiXPlKgB/view)


<div class="qlang-split" data-lang="it"></div>


*Successione con regola della radice quadrata; trova n tale che A esista per infiniti a_0*

> Per ogni intero $a_0 > 1$, si definisca la successione $a_0, a_1, a_2, \ldots$ nel modo seguente:
> $$a_{n+1} = \begin{cases} \sqrt{a_n} & \text{if } \sqrt{a_n} \text{ is an integer,} \\ a_n + 3 & \text{otherwise,} \end{cases} \quad \text{for each } n \ge 0.$$
> Si determinino tutti i valori di $a_0$ per i quali esiste un numero $A$ tale che $a_n = A$ per infiniti valori di $n$.


**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]], [[topic_funzionali|Equazioni funzionali / successioni]]
**Metodo:** [[method_casework|Casework]], [[method_ricorsione|Ricorsione]], [[method_invarianti|Invarianti]], [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_casework_accurato|Casework accurato]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]



<span class="atom-split" id="q02" data-atom="q02" data-title="Quesito 2" data-tags="topic_funzionali,topic_algebra,method_casework,method_simmetria,skill_manipolazione_algebrica,skill_lettura_attenta,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="en"></div>


*Functional equation f(f(x)f(y)) = f(x+y) over the reals*

> Let $\mathbb{R}$ be the set of real numbers. Determine all functions $f : \mathbb{R} \to \mathbb{R}$ such that, for all real numbers $x$ and $y$,
> $$f(f(x)f(y)) = f(x + y).$$

**Topic:** [[topic_funzionali|Equazioni funzionali]], [[topic_algebra|Algebra]]
**Metodo:** [[method_casework|Casework]], [[method_simmetria|Simmetria]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_lettura_attenta|Lettura attenta]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Algebra e Analisi]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1f-FfFFSte2Xcf0IS6inIxe8_MiXPlKgB/view)


<div class="qlang-split" data-lang="it"></div>


*Equazione funzionale f(f(x)f(y)) = f(x+y) sui numeri reali*

> Sia $\mathbb{R}$ l'insieme dei numeri reali. Determinare tutte le funzioni $f : \mathbb{R} \to \mathbb{R}$ tali che, per tutti i numeri reali $x$ e $y$,
> $$f(f(x)f(y)) = f(x + y).$$

**Topic:** [[topic_funzionali|Equazioni funzionali]], [[topic_algebra|Algebra]]
**Metodo:** [[method_casework|Casework]], [[method_simmetria|Simmetria]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_lettura_attenta|Lettura attenta]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Algebra e Analisi]]



<span class="atom-split" id="q03" data-atom="q03" data-title="Quesito 3" data-tags="topic_combinatoria,topic_geometria_piana,topic_logica,method_estremalita,method_invarianti,method_casework,skill_modellizzazione,skill_ragionamento_geometrico,skill_stima,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="en"></div>


*Hunter and rabbit game on plane; can hunter guarantee distance at most 100?*

> A hunter and an invisible rabbit play a game in the Euclidean plane. The rabbit's starting point, $B_0$, and the hunter's starting point, $A_0$, are the same. After $n - 1$ rounds of the game, the rabbit is at point $B_{n-1}$ and the hunter is at point $A_{n-1}$. In the $n^{\text{th}}$ round of the game, three things occur in order:
> 
> (i) The rabbit moves invisibly to a point $B_n$ such that the distance between $B_{n-1}$ and $B_n$ is exactly $1$.
> 
> (ii) A tracking device reports a point $P_n$ to the hunter. The only guarantee provided by the tracking device to the hunter is that the distance between $P_n$ and $B_n$ is at most $1$.
> 
> (iii) The hunter moves visibly to a point $A_n$ such that the distance between $A_{n-1}$ and $A_n$ is exactly $1$.
> 
> Is it always possible, no matter how the rabbit moves, and no matter what points are reported by the tracking device, for the hunter to choose her moves so that after $10^9$ rounds she can ensure that the distance between her and the rabbit is at most $100$?

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_geometria_piana|Geometria piana]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_estremalita|Estremalità]], [[method_invarianti|Invarianti]], [[method_casework|Casework]]
**Abilita:** [[skill_modellizzazione|Modellizzazione]], [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_stima|Stima]], [[skill_lettura_attenta|Lettura attenta]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Geometria|Geometry]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1f-FfFFSte2Xcf0IS6inIxe8_MiXPlKgB/view)


<div class="qlang-split" data-lang="it"></div>


*Gioco del cacciatore e del coniglio su un aereo; il cacciatore può garantire una distanza massima di 100?*

> Un cacciatore e un coniglio invisibile giocano a un gioco nel piano euclideo. Il punto di partenza del coniglio, $B_0$, e il punto di partenza del cacciatore, $A_0$, coincidono. Dopo $n - 1$ turni del gioco, il coniglio si trova nel punto $B_{n-1}$ e il cacciatore si trova nel punto $A_{n-1}$. Nel $n^{\text{th}}$-esimo turno del gioco, in ordine, accadono tre cose:
>
> (i) Il coniglio si sposta in modo invisibile verso un punto $B_n$ tale che la distanza tra $B_{n-1}$ e $B_n$ è esattamente $1$.
>
> (ii) Un dispositivo di tracciamento comunica al cacciatore un punto $P_n$. L'unica garanzia fornita al cacciatore dal dispositivo di tracciamento è che la distanza tra $P_n$ e $B_n$ è al più $1$.
>
> (iii) Il cacciatore si sposta in modo visibile verso un punto $A_n$ tale che la distanza tra $A_{n-1}$ e $A_n$ è esattamente $1$.
>
> È sempre possibile, indipendentemente da come si muove il coniglio e da quali punti vengono comunicati dal dispositivo di tracciamento, che il cacciatore scelga le proprie mosse in modo tale che, dopo $10^9$ turni, possa assicurarsi che la distanza tra sé e il coniglio sia al più $100$?


**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_geometria_piana|Geometria piana]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_estremalita|Estremalità]], [[method_invarianti|Invarianti]], [[method_casework|Casework]]
**Abilita:** [[skill_modellizzazione|Modellizzazione]], [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_stima|Stima]], [[skill_lettura_attenta|Lettura attenta]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Geometria]]



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_geometria_piana,method_simmetria,method_coordinate,skill_ragionamento_geometrico,skill_manipolazione_algebrica,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="en"></div>


*Circle geometry with tangent line, midpoint, and circumcircle intersection*

> Let $R$ and $S$ be different points on a circle $\Omega$ such that $RS$ is not a diameter. Let $\ell$ be the tangent line to $\Omega$ at $R$. Point $T$ is such that $S$ is the midpoint of the line segment $RT$. Point $J$ is on the shorter arc $RS$ of $\Omega$ so that the circumcircle $\Gamma$ of triangle $JST$ intersects $\ell$ at two distinct points. Let $A$ be the common point of $\Gamma$ and $\ell$ that is closer to $R$. Line $AJ$ meets $\Omega$ again at $K$. Prove that the line $KT$ is tangent to $\Gamma$.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Simmetria]], [[method_coordinate|Coordinate]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_lettura_attenta|Lettura attenta]]
**Area:** [[Geometria]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1f-FfFFSte2Xcf0IS6inIxe8_MiXPlKgB/view)


<div class="qlang-split" data-lang="it"></div>


*Geometria del cerchio con retta tangente, punto medio e intersezione con la circonferenza circoscritta*

> Siano $R$ e $S$ punti distinti su una circonferenza $\Omega$ tale che $RS$ non sia un diametro. Sia $\ell$ la retta tangente a $\Omega$ in $R$. Il punto $T$ è tale che $S$ è il punto medio del segmento $RT$. Il punto $J$ giace sull'arco minore $RS$ di $\Omega$ in modo che la circonferenza circoscritta $\Gamma$ del triangolo $JST$ intersechi $\ell$ in due punti distinti. Sia $A$ il punto comune a $\Gamma$ e $\ell$ più vicino a $R$. La retta $AJ$ incontra nuovamente $\Omega$ in $K$. Dimostrare che la retta $KT$ è tangente a $\Gamma$.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Simmetria]], [[method_coordinate|Coordinate]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_lettura_attenta|Lettura attenta]]
**Area:** [[Geometria]]



<span class="atom-split" id="q05" data-atom="q05" data-title="Quesito 5" data-tags="topic_combinatoria,method_induzione,method_estremalita,method_casework,skill_ragionamento_geometrico,skill_conteggio_sistematico,skill_lettura_attenta,skill_modellizzazione,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="en"></div>


*Soccer players in a row; remove 2N players preserving tallness conditions*

> An integer $N \ge 2$ is given. A collection of $N(N+1)$ soccer players, no two of whom are of the same height, stand in a row. Sir Alex wants to remove $N(N-1)$ players from this row leaving a new row of $2N$ players in which the following $N$ conditions hold:
> 
> (1) no one stands between the two tallest players,
> 
> (2) no one stands between the third and fourth tallest players,
> 
> $\vdots$
> 
> $(N)$ no one stands between the two shortest players.
> 
> Show that this is always possible.

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_induzione|Induzione]], [[method_estremalita|Estremalità]], [[method_casework|Casework]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_lettura_attenta|Lettura attenta]], [[skill_modellizzazione|Modellizzazione]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1f-FfFFSte2Xcf0IS6inIxe8_MiXPlKgB/view)


<div class="qlang-split" data-lang="it"></div>


*Calciatori allineati; rimuovi 2N giocatori preservando le condizioni di altezza*

> È dato un numero intero $N \ge 2$. Un insieme di $N(N+1)$ calciatori, nessuno dei quali ha la stessa altezza di un altro, sta in fila. Sir Alex vuole rimuovere $N(N-1)$ calciatori da questa fila, lasciando una nuova fila di $2N$ calciatori in cui valgono le seguenti $N$ condizioni:
>
> (1) nessuno si trova tra i due calciatori più alti,
>
> (2) nessuno si trova tra il terzo e il quarto calciatore più alto,
>
> $\vdots$
>
> $(N)$ nessuno si trova tra i due calciatori più bassi.
>
> Dimostrare che ciò è sempre possibile.


**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_induzione|Induzione]], [[method_estremalita|Estremalità]], [[method_casework|Casework]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_lettura_attenta|Lettura attenta]], [[skill_modellizzazione|Modellizzazione]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Combinatoria, Logica e Probabilita]]



<span class="atom-split" id="q06" data-atom="q06" data-title="Quesito 6" data-tags="topic_aritmetica,topic_algebra,method_induzione,method_congruenze,method_fattorizzazione,skill_manipolazione_algebrica,skill_astrazione,skill_lettura_attenta,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="en"></div>


*Primitive point (x,y); finite set S of primitives with polynomial-sum identity*

> An ordered pair $(x, y)$ of integers is called a primitive point if the greatest common divisor of $x$ and $y$ is $1$. Given a finite set $S$ of primitive points, prove that there exist a positive integer $n$ and integers $a_0, a_1, \ldots, a_n$ such that, for each $(x, y)$ in $S$, we have:
> $$a_0 x^n + a_1 x^{n-1} y + a_2 x^{n-2} y^2 + \cdots + a_{n-1} x y^{n-1} + a_n y^n = 1.$$

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]]
**Metodo:** [[method_induzione|Induzione]], [[method_congruenze|Congruenze]], [[method_fattorizzazione|Fattorizzazione]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_astrazione|Astrazione]], [[skill_lettura_attenta|Lettura attenta]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1f-FfFFSte2Xcf0IS6inIxe8_MiXPlKgB/view)


<div class="qlang-split" data-lang="it"></div>


*Punto primitivo (x,y); insieme finito S di primitivi con identità della somma polinomiale*

> Una coppia ordinata $(x, y)$ di interi è detta punto primitivo se il massimo comune divisore di $x$ e $y$ è $1$. Dato un insieme finito $S$ di punti primitivi, dimostrare che esistono un numero intero positivo $n$ e degli interi $a_0, a_1, \ldots, a_n$ tali che, per ogni $(x, y)$ in $S$, si abbia:
> $$a_0 x^n + a_1 x^{n-1} y + a_2 x^{n-2} y^2 + \cdots + a_{n-1} x y^{n-1} + a_n y^n = 1.$$

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]]
**Metodo:** [[method_induzione|Induzione]], [[method_congruenze|Congruenze]], [[method_fattorizzazione|Fattorizzazione]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_astrazione|Astrazione]], [[skill_lettura_attenta|Lettura attenta]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]
