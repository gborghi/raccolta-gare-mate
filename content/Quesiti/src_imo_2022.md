---
title: IMO 2022 papers
tipo: gara
competition: IMO 2022 papers
family: imo
year: '2022'
level: IMO
description: >-
  IMO 2022 papers: 6 quesiti (Italia). Argomenti principali: Combinatoria,
  Aritmetica / Teoria dei Numeri, Disuguaglianze.
---
<div class="atom-reader" data-gara="Quesiti/src_imo_2022"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_combinatoria,topic_logica,method_invarianti,method_casework,skill_conteggio_sistematico,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="en"></div>


*Pairs (n,k) of coins with n on the left, of the same type*

> The Bank of Oslo issues two types of coin: aluminium (denoted A) and bronze (denoted B). Marianne has $n$ aluminium coins and $n$ bronze coins, arranged in a row in some arbitrary initial order. A **chain** is any subsequence of consecutive coins of the same type. Given a fixed positive integer $k \leqslant 2n$, Marianne repeatedly performs the following operation: she identifies the longest chain containing the $k$-th coin from the left, and moves all coins in that chain to the left end of the row. For example, if $n = 4$ and $k = 4$, the process starting from the ordering AABBBABA would be
> $$\text{AABBBABA} \to \text{BBBAAABA} \to \text{AAABBBBA} \to \text{BBBBAAAA} \to \text{BBBBAAAA} \to \cdots$$
> Find all pairs $(n, k)$ with $1 \leqslant k \leqslant 2n$ such that for every initial ordering, at some moment during the process, the leftmost $n$ coins will all be of the same type.

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_invarianti|Invarianti / monovarianti]], [[method_casework|Case analysis]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1tsXgbJ9Pl2aI5mNYIg-TXWZHgI4xJ55P/view)


<div class="qlang-split" data-lang="it"></div>


*Coppie (n,k) di monete con n a sinistra dello stesso tipo*

> La Banca di Oslo emette due tipi di monete: in alluminio (indicate con A) e in bronzo (indicate con B). Marianne ha $n$ monete in alluminio e $n$ monete in bronzo, disposte in una riga in un ordine iniziale arbitrario. Una **catena** è qualsiasi sottosequenza di monete consecutive dello stesso tipo. Dato un intero positivo fisso $k \leqslant 2n$, Marianne esegue ripetutamente l'operazione seguente: individua la catena più lunga che contiene la $k$-esima moneta partendo da sinistra e sposta tutte le monete di quella catena all'estremità sinistra della riga. Ad esempio, se $n = 4$ e $k = 4$, il processo a partire dalla disposizione AABBBABA sarebbe
> $$\text{AABBBABA} \to \text{BBBAAABA} \to \text{AAABBBBA} \to \text{BBBBAAAA} \to \text{BBBBAAAA} \to \cdots$$
> Trova tutte le coppie $(n, k)$ con $1 \leqslant k \leqslant 2n$ tali che, per ogni ordinamento iniziale, in un certo momento durante il processo, le $n$ monete più a sinistra siano tutte dello stesso tipo.


**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_invarianti|Invarianti / monovarianti]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_casework_accurato|Casework accurato]]
**Area:** [[Combinatoria, Logica e Probabilita]]



<span class="atom-split" id="q02" data-atom="q02" data-title="Quesito 2" data-tags="topic_funzionali,topic_disuguaglianze,method_disuguaglianze,skill_manipolazione_algebrica,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="en"></div>


*R+->R+ con unica y soddisfacente*

> Let $\mathbb{R}^+$ denote the set of positive real numbers. Find all functions $f : \mathbb{R}^+ \to \mathbb{R}^+$ such that for each $x \in \mathbb{R}^+$, there is exactly one $y \in \mathbb{R}^+$ satisfying
> $$xf(y) + yf(x) \leqslant 2.$$

**Topic:** [[topic_funzionali|Equazioni funzionali / successioni]], [[topic_disuguaglianze|Inequalities]]
**Metodo:** [[method_disuguaglianze|Classical inequalities]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Algebra e Analisi|Algebra and analysis]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1tsXgbJ9Pl2aI5mNYIg-TXWZHgI4xJ55P/view)


<div class="qlang-split" data-lang="it"></div>


*R+->R+ con y unica e soddisfacente*

> Sia $\mathbb{R}^+$ l'insieme dei numeri reali positivi. Determinare tutte le funzioni $f : \mathbb{R}^+ \to \mathbb{R}^+$ tali che, per ogni $x \in \mathbb{R}^+$, esista esattamente un $y \in \mathbb{R}^+$ che soddisfi
> $$xf(y) + yf(x) \leqslant 2.$$


**Topic:** [[topic_funzionali|Equazioni funzionali / successioni]], [[topic_disuguaglianze|Disuguaglianze]]
**Metodo:** [[method_disuguaglianze|Disuguaglianze classiche]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Algebra e Analisi]]



<span class="atom-split" id="q03" data-atom="q03" data-title="Quesito 3" data-tags="topic_aritmetica,topic_combinatoria,method_congruenze,method_grafi,skill_riconoscimento_pattern,skill_manipolazione_algebrica,skill_ragionamento_geometrico,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="en"></div>


*Unico modo di disporre primi con prodotto x^2+x+k*

> Let $k$ be a positive integer and let $S$ be a finite set of odd prime numbers. Prove that there is at most one way (up to rotation and reflection) to place the elements of $S$ around a circle such that the product of any two neighbours is of the form $x^2 + x + k$ for some positive integer $x$.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_grafi|Graph theory]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1tsXgbJ9Pl2aI5mNYIg-TXWZHgI4xJ55P/view)


<div class="qlang-split" data-lang="it"></div>


*Unico modo per disporre i primi con prodotto x^2+x+k*

> Sia $k$ un numero intero positivo e sia $S$ un insieme finito di numeri primi dispari. Dimostrare che esiste al più un modo (a meno di rotazione e riflessione) di disporre gli elementi di $S$ attorno a un cerchio tale che il prodotto di due elementi vicini qualsiasi sia della forma $x^2 + x + k$ per qualche numero intero positivo $x$.


**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_grafi|Teoria dei grafi]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_geometria_piana,method_simmetria,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="en"></div>


*P,S,Q,R conciclici nel pentagono convesso*

> Let $ABCDE$ be a convex pentagon such that $BC = DE$. Assume that there is a point $T$ inside $ABCDE$ with $TB = TD$, $TC = TE$ and $\angle ABT = \angle TEA$. Let line $AB$ intersect lines $CD$ and $CT$ at points $P$ and $Q$, respectively. Assume that the points $P, B, A, Q$ occur on their line in that order. Let line $AE$ intersect lines $CD$ and $DT$ at points $R$ and $S$, respectively. Assume that the points $R, E, A, S$ occur on their line in that order. Prove that the points $P, S, Q, R$ lie on a circle.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1tsXgbJ9Pl2aI5mNYIg-TXWZHgI4xJ55P/view)


<div class="qlang-split" data-lang="it"></div>


*P, S, Q, R conciclici nel pentagono convesso*

> Sia $ABCDE$ un pentagono convesso tale che $BC = DE$. Si supponga che esista un punto $T$ all'interno di $ABCDE$ con $TB = TD$, $TC = TE$ e $\angle ABT = \angle TEA$. Sia la retta $AB$ a intersecare le rette $CD$ e $CT$ nei punti $P$ e $Q$, rispettivamente. Si supponga che i punti $P, B, A, Q$ si trovino sulla loro retta in tale ordine. Sia la retta $AE$ a intersecare le rette $CD$ e $DT$ nei punti $R$ e $S$, rispettivamente. Si supponga che i punti $R, E, A, S$ si trovino sulla loro retta in tale ordine. Dimostrare che i punti $P, S, Q, R$ giacciono su una circonferenza.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]



<span class="atom-split" id="q05" data-atom="q05" data-title="Quesito 5" data-tags="topic_aritmetica,method_congruenze,method_casework,skill_riconoscimento_pattern,skill_casework_accurato,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="en"></div>


*Triple (a,b,p) con a^p=b!+p, p primo*

> Find all triples $(a, b, p)$ of positive integers with $p$ prime and
> $$a^p = b! + p.$$

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_casework|Case analysis]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_casework_accurato|Careful case analysis]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1tsXgbJ9Pl2aI5mNYIg-TXWZHgI4xJ55P/view)


<div class="qlang-split" data-lang="it"></div>


*Terne di interi positivi (a, b, p), con p primo, tali che a^p = b! + p*

> Trovare tutte le terne $(a, b, p)$ di interi positivi con $p$ primo e
> $$a^p = b! + p.$$


**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di schemi]], [[skill_casework_accurato|Casework accurato]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri|Aritmetica e teoria dei numeri]]



<span class="atom-split" id="q06" data-atom="q06" data-title="Quesito 6" data-tags="topic_combinatoria,method_estremalita,method_grafi,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="en"></div>


*Minimo numero di cammini uphill in quadrato nordico*

> Let $n$ be a positive integer. A **Nordic square** is an $n \times n$ board containing all the integers from $1$ to $n^2$ so that each cell contains exactly one number. Two different cells are considered **adjacent** if they share a common side. Every cell that is adjacent only to cells containing larger numbers is called a **valley**. An **uphill path** is a sequence of one or more cells such that:
> 
> (i) the first cell in the sequence is a valley,
> 
> (ii) each subsequent cell in the sequence is adjacent to the previous cell, and
> 
> (iii) the numbers written in the cells in the sequence are in increasing order.
> 
> Find, as a function of $n$, the smallest possible total number of uphill paths in a Nordic square.

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_estremalita|Principio di estremalita]], [[method_grafi|Teoria dei grafi]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1tsXgbJ9Pl2aI5mNYIg-TXWZHgI4xJ55P/view)


<div class="qlang-split" data-lang="it"></div>


*Numero minimo di percorsi in salita nel quadrato nordico*

> Sia $n$ un numero intero positivo. Un **quadrato nordico** è una scacchiera di dimensioni $n \times n$ che contiene tutti gli interi da $1$ a $n^2$, in modo che ogni casella contenga esattamente un numero. Due caselle distinte si dicono **adiacenti** se condividono un lato. Ogni casella adiacente soltanto a caselle che contengono numeri maggiori è chiamata **valle**. Un **percorso in salita** è una sequenza di una o più caselle tale che:
>
> (i) la prima casella della sequenza è una valle,
>
> (ii) ciascuna casella successiva nella sequenza è adiacente alla casella precedente, e
>
> (iii) i numeri scritti nelle caselle della sequenza sono in ordine crescente.
>
> Determinare, in funzione di $n$, il numero totale minimo possibile di percorsi in salita in un quadrato nordico.

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_estremalita|Principio di estremalita]], [[method_grafi|Teoria dei grafi]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]]
