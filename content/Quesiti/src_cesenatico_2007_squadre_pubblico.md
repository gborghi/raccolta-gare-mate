---
title: Gara a Squadre Cesenatico 2007 - Gara del Pubblico
tipo: gara
competition: Gara a Squadre Cesenatico 2007 - Gara del Pubblico
family: archimede
year: '2007'
level: squadre
description: >-
  Gara a Squadre Cesenatico 2007 - Gara del Pubblico: 24 quesiti (squadre,
  Italia). Argomenti principali: Aritmetica / Teoria dei Numeri, Combinatoria,
  Algebra.
---
<div class="atom-reader" data-gara="Quesiti/src_cesenatico_2007_squadre_pubblico"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_funzionali,topic_aritmetica,method_estremalita,method_ricorsione,method_induzione,skill_riconoscimento_pattern,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Valore di x che massimizza lunghezza successione a_n=a_(n-2)-a_(n-1)*

> Missione strampalata
> [25]
> Oggi la squadra di Numeruto si trova ad affrontare una missione piuttosto singolare. I tre si ritrovano a
> considerare la successione di naturali a1 = 1000, a2 = x, a3 = a1−a2, . . . , an = an−2−an−1. La successione
> termina al primo ai negativo. Quale valore di x dovrebbe rintracciare la squadra di Numeruto per ottenere
> la sequenza più lunga?

**Topic:** [[topic_funzionali|Equazioni funzionali / successioni]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_estremalita|Principio di estremalita]], [[method_ricorsione|Ricorsione]], [[method_induzione|Induzione]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]], [[Aritmetica e Teoria dei Numeri]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Value of x that makes the sequence a1 = 1000, a2 = x, an = an−2−an−1 as long as possible before the first negative term*

> An odd mission
> [25]
> Today Numeruto's team faces a rather peculiar mission. The three of them find themselves considering the sequence of natural numbers a1 = 1000, a2 = x, a3 = a1−a2, . . . , an = an−2−an−1. The sequence stops at the first negative ai. Which value of x should Numeruto's team track down in order to obtain the longest sequence?


**Topic:** [[topic_funzionali|Functional equations / sequences]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_estremalita|Extremal principle]], [[method_ricorsione|Recursion]], [[method_induzione|Induction]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q02" data-atom="q02" data-title="Quesito 2" data-tags="topic_geometria_piana,method_coordinate,method_casework,skill_ragionamento_geometrico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Massima somma raggi di due cerchi tangenti in rettangolo*

![[src_cesenatico_2007_squadre_pubblico__prob2.png]]

```tikz
\begin{document}
\begin{tikzpicture}[scale=0.5]
  \draw (0,0) rectangle (10,10);
  \draw (2.5,7.5) circle (2.5);
  \fill (2.5,7.5) circle (1.5pt);
  \draw (6.642,3.358) circle (3.358);
  \fill (6.642,3.358) circle (1.5pt);
\end{tikzpicture}
\end{document}
```

> In campo aperto
> [10]
> Numeruto e Sekante si affrontano finalmente, faccia a faccia, in un pianoro.
> Il pianoro ha la forma di un rettangolo 2940×3000, e si devono tracciare
> due circonferenze tangenti esternamente, e ognuna delle due tangente a due
> lati consecutivi del rettangolo, in modo che tutti i lati siano toccati da una
> sola circonferenza. Determinare quanto vale, al massimo, la somma dei
> raggi.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Greatest possible sum of the radii of two externally tangent circles in a rectangle*

> In the open
> [10]
> Numeruto and Sekante finally meet, face to face, on a plateau. The plateau is a 2940×3000 rectangle, and two circles must be drawn, externally tangent to each other, each tangent to two consecutive sides of the rectangle, so that every side is touched by exactly one circle. Find the greatest possible sum of the radii.


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_coordinate|Coordinate method]], [[method_casework|Case analysis]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]
[[src_cesenatico_2007_squadre_pubblico__prob2.png]]



<span class="atom-split" id="q03" data-atom="q03" data-title="Quesito 3" data-tags="topic_geometria_piana,method_coordinate,method_simmetria,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Area parallelogramma formato dalle intersezioni dei segmenti*

> Un motivo di orgoglio
> [20]
> Il coprifronte è il simbolo che ogni mateninja del villaggio della Retta indossa con fierezza. Oggi a Numeruto è richiesto di costruirsi da s´e il suo coprifronte. Numeruto parte da un parallelogramma ABCD di area
> 12600. Dopo di che denota con E, F, G, H i punti medi rispettivamente dei lati AB, BC, CD, DA e infine
> traccia i segmenti AG, BH, CE, DF. Calcolare l’area del parallelogramma che ha per vertici le intersezioni
> di questi quattro segmenti.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]], [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Area of the parallelogram whose vertices are the intersections of the four segments*

> A point of pride
> [20]
> The forehead protector is the symbol that every mateninja of the village of Retta wears with pride. Today Numeruto has to make his own forehead protector. He starts from a parallelogram ABCD of area 12600. He then marks the midpoints E, F, G and H of the sides AB, BC, CD and DA respectively, and draws the segments AG, BH, CE and DF. Find the area of the parallelogram whose vertices are the intersections of these four segments.

**Topic:** [[topic_geometria_piana|Plane geometry]]
**Method:** [[method_coordinate|Coordinate method]], [[method_simmetria|Using symmetry]]
**Skill:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_aritmetica,method_congruenze,skill_casework_accurato,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Piu grande N 4 cifre con penultima cifra 1 in basi 4,5,6,7*

> Un opportuno accordo
> [30]
> Come tutti sanno, i villaggi mateninja della Retta, della Radice, del Monoide e del Binomio contano in basi
> differenti. Trovare il più grande numero N di 4 cifre decimali la cui penultima cifra sia 1 quando N è scritto
> in base 4, 5, 6, 7.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Largest 4-digit decimal N whose penultimate digit is 1 in bases 4, 5, 6 and 7*

> A timely agreement
> [30]
> As everyone knows, the mateninja villages of Retta, Radice, Monoide and Binomio count in different bases. Find the largest 4-digit decimal number N whose penultimate digit is 1 when N is written in base 4, 5, 6 and 7.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q05" data-atom="q05" data-title="Quesito 5" data-tags="topic_aritmetica,method_congruenze,method_fattorizzazione,skill_casework_accurato,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Piu piccolo b con (mnmn)_b cubo perfetto, risposta b+m+n*

> Invasione!
> [20]
> I mateninja del villaggio della Radice hanno invaso il villaggio di Numeruto! Ogni angolo di strada è teatro
> di cruenti scontri. In uno di questi, due mateninja sono impegnati a trovare il più piccolo intero b > 1 tale
> che esistano m, n naturali minori di b per cui l’intero positivo (mnmn)b (cioè il numero mnmn in base b) sia
> un cubo perfetto. Restituire come risposta il valore b+m+n.
> Gara a Squadre 2007 – Gara del pubblico– Testi dei problemi – Pag. 1 di 4
> 
> Pag. 2 di 4 – Gara a Squadre 2007 – Gara del pubblico– Testi dei problemi

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Smallest integer b > 1 such that (mnmn)b is a perfect cube; give b+m+n*

> Invasion!
> [20]
> The mateninja of the village of Radice have invaded Numeruto's village! Every street corner is the scene of fierce fighting. In one clash, two mateninja are trying to find the smallest integer b > 1 such that there exist natural numbers m and n, both less than b, for which the positive integer (mnmn)b (that is, the number mnmn in base b) is a perfect cube. Give b+m+n as the answer.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]], [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q06" data-atom="q06" data-title="Quesito 6" data-tags="topic_aritmetica,topic_combinatoria,method_conteggio,method_casi_conteggio,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Calcolo a_5N/1000 con numeri di somma cifre 7*

> Una fortuita coincidenza
> [30]
> Il gran consiglio del villaggio della Retta trascrive accuratamente tutti i proventi delle missioni svolte dai
> suoi mateninja. Una pergamena riporta i ricavi di questo anno e Isoshilo ha subito notato che tutti i numeri
> a1, a2, . . . , sono in ordine strettamente crescente e hanno una curiosa caratteristica: sono tutti e soli i numeri
> che hanno 7 per somma delle cifre (in base decimale). Se N è l’indice del primo ricavo che supera 2000,
> calcolare a5N
> 1000

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_casi_conteggio|Conteggio per casi]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*The revenues are exactly the numbers with digit sum 7; compute the broken quantity a5N over 1000, N the first index past 2000*

> A chance coincidence
> [30]
> The grand council of the village of Retta carefully records all the proceeds of the missions carried out by its mateninja. One parchment lists this year's revenues, and Isoshilo noticed at once that the numbers a1, a2, . . . are in strictly increasing order and are all and only the numbers whose digits sum to 7 (in base ten). If N is the index of the first revenue that exceeds 2000, compute
> a5N
> 1000


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_casi_conteggio|Counting by cases]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q07" data-atom="q07" data-title="Quesito 7" data-tags="topic_probabilita,topic_funzionali,topic_algebra,method_ricorsione,method_fattorizzazione,skill_astrazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Probabilita di discendenza infinita (ramificazione)*

> Una tecnica singolare
> [35]
> L’astuto Numeruto Matemaki ha creato una sua copia per confondere gli inseguitori del villaggio del Binomio. La copia però dopo un p´o si dissolve, creando altre due copie di Numeruto con probabilità 5
> 8, oppure
> sparendo senza altre conseguenze con probabilità 3

**Topic:** [[topic_probabilita|Probabilita e statistica]], [[topic_funzionali|Equazioni funzionali / successioni]], [[topic_algebra|Algebra]]
**Metodo:** [[method_ricorsione|Ricorsione]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_astrazione|Astrazione / generalizzazione]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Algebra e Analisi]]
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*A copy dissolves into two further copies with a broken probability 5 over 8, or vanishes with a broken probability 3; the question is cut off*

> A singular technique
> [35]
> The cunning Numeruto Matemaki has made a copy of himself to confuse the pursuers from the village of Binomio. After a short while the copy dissolves, either creating two further copies of Numeruto with probability 5
> 8, or
> vanishing with no further consequence with probability 3


**Topic:** [[topic_probabilita|Probability and statistics]], [[topic_funzionali|Functional equations / sequences]], [[topic_algebra|Algebra]]
**Metodo:** [[method_ricorsione|Recursion]], [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_astrazione|Abstraction / generalisation]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q08" data-atom="q08" data-title="Quesito 8" data-tags="topic_aritmetica,method_congruenze,method_inclusione_esclusione,skill_riconoscimento_pattern,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Anni divisibili ordinatamente per k,k-1,... piu lunga del 2007*

> Con quale probabilità la copia ha dato inizio ad una
> discendenza che non si estinguerà mai? Dare come soluzione la somma di numeratore e denominatore della
> frazione ridotta ai minimi termini.
> 8. L’attimo fuggente
> [35]
> L’ultimo momento favorevole per il rituale di chiusura del sigillo che imprigiona il demone è stato il 2007,
> in quanto la matemagia è rafforzata dal fatto che 2007 è divisibile per 9, 2008 per 8, 2009 per 7 e 2010
> per 6. Quando inizierà per la prima volta dopo il 2007 una sequenza, più lunga di questa, di anni con la
> caratteristica di essere divisibili ordinatamente per degli interi positivi k, k −1, k −2, . . . ?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_inclusione_esclusione|Inclusione-esclusione]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_casework_accurato|Casework accurato]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Tail of the previous branching question, then the first year after 2007 of a longer run of years divisible in order by k, k−1, k−2, …*

> With what probability has the copy begun a lineage that will never die out? Give, as the answer, the sum of the numerator and the denominator of the fraction in lowest terms.
> 8. The fleeting moment
> [35]
> The last favourable moment for the closing ritual of the seal that imprisons the demon was 2007, because the mathemagic is strengthened by the fact that 2007 is divisible by 9, 2008 by 8, 2009 by 7 and 2010 by 6. When, for the first time after 2007, will there begin a sequence longer than this one, of years divisible in order by positive integers k, k −1, k −2, . . . ?


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]], [[method_inclusione_esclusione|Inclusion–exclusion]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q09" data-atom="q09" data-title="Quesito 9" data-tags="topic_geometria_piana,topic_trigonometria,method_coordinate,method_trigonometria,method_simmetria,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Area quadrilatero ciclico con riflessione E (raggio 15)*

> Amara medicina
> [40]
> Otenusa è impegnata in una difficile tecnica curativa. Dosi e misure sono essenziali per i mateninja medici.
> Otenusa considera un quadrilatero ABCD inscritto in una circonferenza con raggio pari a 15 mat-shaku.
> Detto E il simmetrico di B rispetto all’asse del segmento AC, Otenusa sa che AC, BD e DE hanno lunghezze pari rispettivamente a 23, 24 e 25 mat-shaku. A quanto ammonta, in mat-shaku2, la superficie del
> quadrilatero ABCD?

**Topic:** [[topic_geometria_piana|Geometria piana]], [[topic_trigonometria|Trigonometria]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]], [[method_trigonometria|Tecniche trigonometriche]], [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Area of a cyclic quadrilateral, given a reflection E and a circumradius of 15*

> Bitter medicine
> [40]
> Otenusa is working on a difficult healing technique. Doses and measurements are essential for mateninja physicians. She considers a quadrilateral ABCD inscribed in a circle of radius 15 mat-shaku. Let E be the reflection of B in the perpendicular bisector of the segment AC. Otenusa knows that AC, BD and DE have lengths 23, 24 and 25 mat-shaku respectively. What is the area of quadrilateral ABCD, in mat-shaku2?


**Topic:** [[topic_geometria_piana|Plane geometry]], [[topic_trigonometria|Trigonometry]]
**Metodo:** [[method_coordinate|Coordinate method]], [[method_trigonometria|Trigonometric techniques]], [[method_simmetria|Using symmetry]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q10" data-atom="q10" data-title="Quesito 10" data-tags="topic_aritmetica,method_congruenze,method_casework,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma N di tre cifre con ultime tre cifre di N^3 = 888*

> Un cliente esigente
> [35]
> Una nuova difficile missione è stata commissionata al villaggio della Retta. Il gran consiglio deve selezionare tutti i mateninja la cui forza vitale sia un numero N di tre cifre per cui le ultime tre cifre di N3 siano
> 888. Trovare la somma di tutti questi valori.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Sum of the three-digit N such that the last three digits of N3 are 888*

> A demanding client
> [35]
> A new and difficult mission has been commissioned from the village of Retta. The grand council must select every mateninja whose vital force is a three-digit number $N$ for which the last three digits of $N^3$ are 888. Find the sum of all such values.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]], [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q11" data-atom="q11" data-title="Quesito 11" data-tags="topic_combinatoria,topic_logica,method_conteggio,method_grafi,method_casi_conteggio,skill_casework_accurato,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Sequenze valide di 12 posizioni zodiaco a partire da tigre*

> Posizioni magiche
> [40]
> I segni dello zodiaco mateninja sono 12 come i nostri. Ogni segno ha esattamente due segni amici e un
> segno nemico. I due amici di un segno sono sempre uno nemico dell’altro. Un segno e il suo nemico hanno
> sempre gli stessi due segni amici. Amicizia e inimicizia sono simmetriche.
> Le tecniche matemagiche dei mateninja richiedono di eseguire con le mani una rapida sequenza di posizioni. Le diverse posizioni in tutto sono 12, ognuna chiamata come il corrispondente segno dello zodiaco
> mateninja. In una sequenza di posizioni valide le posizioni sono tutte diverse, se compare un segno non
> compare il suo nemico e due segni amici non sono mai consecutivi. Quante sono in tutto le sequenze di
> posizioni valide che cominciano con la posizione della tigre?

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_grafi|Teoria dei grafi]], [[method_casi_conteggio|Conteggio per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Valid sequences of 12 zodiac positions starting with the tiger*

> Magic positions
> [40]
> There are 12 mateninja zodiac signs, just as in ours. Each sign has exactly two friend signs and one enemy sign. The two friends of a sign are always enemies of each other. A sign and its enemy always have the same two friend signs. Friendship and enmity are symmetric.
>
> Mateninja mathemagical techniques require a rapid sequence of hand positions. There are 12 positions in all, each named after the corresponding mateninja zodiac sign. In a valid sequence the positions are all different; if a sign appears, its enemy does not; and two friend signs are never consecutive. How many valid sequences of positions begin with the tiger?


**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_grafi|Graph theory]], [[method_casi_conteggio|Counting by cases]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q12" data-atom="q12" data-title="Quesito 12" data-tags="topic_combinatoria,method_conteggio,method_ricorsione,method_doppio_conteggio,skill_modellizzazione,skill_astrazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Numero totale omaggi da fusioni iterate di 95 scuole*

> Una forma di cortesia
> [40]
> Nei tempi antichi esistevano ben 95 scuole Shinobi, ognuna delle quali annoverava un solo maestro mateninja. Ogni anno, le due scuole che annoveravano meno maestri di tutte le altre (o eventualmente due scelte a
> caso tra tutte le scuole con il minimo numero di maestri se più di due) si fondevano. Era tradizione consolidata che, durante i rituali legati alla fusione di due scuole, ognuno dei maestri mateninja delle due scuole
> in via di fusione facesse un omaggio a ognuno dei maestri dell’altra scuola. Oggi, ai tempi di Numeruto,
> non rimangono che 3 scuole, una con 31 maestri e le altre due con 32 maestri. Quanti omaggi sono stati
> scambiati in tutto fino ad oggi?
> 
> Gara a Squadre 2007 – Gara del pubblico– Testi dei problemi – Pag. 3 di 4

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_ricorsione|Ricorsione]], [[method_doppio_conteggio|Doppio conteggio]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_astrazione|Astrazione / generalizzazione]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Total number of homages paid in the successive mergers of 95 schools*

> A form of courtesy
> [40]
> In ancient times there were fully 95 Shinobi schools, and each had only one mateninja master. Every year, the two schools with fewer masters than all the others merged (or, if more than two schools shared that minimum, two chosen at random among them). It was an established tradition that, during the rituals of a merger, each mateninja master of either school paid homage to each master of the other school. Today, in Numeruto's time, only 3 schools remain: one with 31 masters, and the other two with 32 masters each. How many homages have been exchanged in all, up to today?


**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_ricorsione|Recursion]], [[method_doppio_conteggio|Double counting]]
**Abilita:** [[skill_modellizzazione|Modelling / translating the wording]], [[skill_astrazione|Abstraction / generalisation]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q13" data-atom="q13" data-title="Quesito 13" data-tags="topic_aritmetica,topic_algebra,method_disuguaglianze,method_estremalita,skill_astrazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma valori N con N=sum i/a_i, a_i crescenti positivi*

> Una curiosa coincidenza
> [40]
> Recentemente è stata notata una curiosa coincidenza. Tutti i più grandi mateninja nella storia del villaggio
> della Retta hanno avuto per forza vitale un intero positivo N tale che esistono a1, a2, . . . , a2007 interi positivi
> per cui a1 < a2 < ... < a2007 e N = 1
> a1 + 2
> a2 + 3
> a3 +··+ 2007
> a2007. Trovare la somma di tutti i valori N di forza
> vitale (indicare le ultime 4 cifre di tale somma se il risultato è maggiore di 9999).

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]]
**Metodo:** [[method_disuguaglianze|Disuguaglianze classiche]], [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_astrazione|Astrazione / generalizzazione]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Sum of the positive integers N written as the broken sum in strictly increasing positive integers a_i; last four digits if the sum exceeds 9999*

> A curious coincidence
> [40]
> A curious coincidence has recently been noticed. Every one of the greatest mateninja in the history of the village of Retta has had, as vital force, a positive integer N for which there exist positive integers a1, a2, . . . , a2007 such that a1 < a2 < ... < a2007 and
> N = 1
> a1 + 2
> a2 + 3
> a3 +··+ 2007
> a2007.
> Find the sum of all such values of the vital force N (if that sum is greater than 9999, give its last 4 digits).


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_algebra|Algebra]]
**Metodo:** [[method_disuguaglianze|Classical inequalities]], [[method_estremalita|Extremal principle]]
**Abilita:** [[skill_astrazione|Abstraction / generalisation]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q14" data-atom="q14" data-title="Quesito 14" data-tags="topic_combinatoria,method_conteggio,method_casi_conteggio,skill_conteggio_sistematico,skill_casework_accurato,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="it"></div>


*Modi di assegnare categorie a 8 missioni (1 G,2 M,5 P)*

> Un funzionario distratto
> [30]
> Le missioni vengono catalogate dal gran consiglio del villaggio in ordine di difficoltà decrescente, nelle
> categorie A, B, C, D. Esistono tre livelli di mateninja, i Piccin (gli apprendisti), i Mezzin e i Grandin (i più
> abili). Le missioni A vengono affidate esclusivamente ai Grandin, quelle B soltanto ai Mezzin, quelle C
> possono essere assegnate a Mezzin o Piccin, quelle D solo ai Piccin.
> Un funzionario distratto ha perso il rotolo su cui aveva scritto le categorie delle ultime 8 missioni vagliate
> dal consiglio. Sa soltanto che 1 di queste è stata affidata a un Grandin, 2 a dei Mezzin, 5 a squadre di Piccin.
> Non ricorda però quali missioni siano state affidate a chi. In quanti modi può assegnare a ogni missione la
> sua categoria in modo compatibile con le informazioni in suo possesso?

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_casi_conteggio|Conteggio per casi]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_casework_accurato|Casework accurato]], [[skill_lettura_attenta|Lettura attenta del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Ways to assign categories to 8 missions, of which 1 went to a Grandin, 2 to Mezzin and 5 to Piccin teams*

> An absent-minded official
> [30]
> Missions are catalogued by the village's grand council in decreasing order of difficulty, in the categories A, B, C and D. There are three ranks of mateninja: the Piccin (the apprentices), the Mezzin, and the Grandin (the most skilled). Missions of type A are entrusted exclusively to Grandin, those of type B only to Mezzin, those of type C may be assigned to Mezzin or Piccin, and those of type D only to Piccin.
>
> An absent-minded official has lost the scroll on which he had written the categories of the last 8 missions examined by the council. He knows only that 1 of them was entrusted to a Grandin, 2 to Mezzin, and 5 to teams of Piccin. He does not remember which missions were entrusted to whom. In how many ways can he assign each mission its category, compatibly with the information he has?


**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_casi_conteggio|Counting by cases]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_casework_accurato|Careful case analysis]], [[skill_lettura_attenta|Careful reading of the text]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q15" data-atom="q15" data-title="Quesito 15" data-tags="topic_trigonometria,method_telescoping,method_trigonometria,method_simmetria,skill_manipolazione_algebrica,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Valore di 10000 volte prodotto di seni multipli di pi/5*

> L’ultima prova
> [50]
> L’esame per diventare Mezzin è giunto ormai alla fine. Pochi stremati mateninja sono riusciti a raggiungere
> questo traguardo. Ma solo chi riuscirà a dire quanto vale
> 10000(sin π
> 5)(sin 2
> 5π)(sin 3
> 5π)(sin 4
> 5π)
> si potrà fregiare dell’agognato titolo. Che valore bisogna dire per terminare l’esame?

**Topic:** [[topic_trigonometria|Trigonometria]]
**Metodo:** [[method_telescoping|Somme telescopiche]], [[method_trigonometria|Tecniche trigonometriche]], [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Geometria]]
**Risposta:** **3125** · *risposta dedotta, non ufficiale*
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Value of 10000 times a product of sines; the factors are a broken extraction*

> The last trial
> [50]
> The examination to become a Mezzin is nearly over. Few exhausted mateninja have managed to get this far. But only those who can say what the value of
> $10000\left(\sin\frac{\pi}{5}\right)\left(\sin\frac{2}{5}\pi\right)\left(\sin\frac{3}{5}\pi\right)\left(\sin\frac{4}{5}\pi\right)$
> is will be allowed to bear the longed-for title. What value must one give in order to finish the examination?


**Topic:** [[topic_trigonometria|Trigonometry]]
**Metodo:** [[method_telescoping|Telescoping sums]], [[method_trigonometria|Trigonometric techniques]], [[method_simmetria|Using symmetry]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Geometria|Geometry]]
**Answer:** **3125** · *deduced answer, not official*



<span class="atom-split" id="q16" data-atom="q16" data-title="Quesito 16" data-tags="topic_algebra,topic_combinatoria,method_fattorizzazione,method_ricorsione,method_simmetria,skill_manipolazione_algebrica,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Calcolo somma coefficienti a_(3k+1) di ((x^4+x^2+1)/3)^2007*

> Un percorso accidentato
> [55]
> Numeruto e la sua squadra sono all’inseguimento dei rapitori di Sekante. I nostri mateninja avanzano cauti,
> gli inseguiti hanno disseminato il percorso di trappole. All’improvviso, Numeruto incappa in un tranello.
> Sia p(x) =
> x4+x2+1
> 3
> 2007. Se p(x) = a0 + a1x + a2x2 + ·· + a8028x8028, l’unico modo per sottrarsi alla
> trappola è calcolare a1 +a4 +a7 +...+a3k+1 +...+a8026. Dare come risposta la somma di numeratore e
> denominatore del risultato ridotto ai minimi termini.

**Topic:** [[topic_algebra|Algebra]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]], [[method_ricorsione|Ricorsione]], [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Algebra e Analisi]], [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Sum of the coefficients a1 + a4 + a7 + ... of p(x); the formula for p is a broken extraction, and the answer is numerator plus denominator in lowest terms*

> A rough path
> [55]
> Numeruto and his team are pursuing Sekante's kidnappers. Our mateninja advance cautiously; the fugitives have strewn the path with traps. Suddenly Numeruto walks into a snare.
> Let p(x) =
> x4+x2+1
> 3
> 2007. If p(x) = a0 + a1x + a2x2 + ·· + a8028x8028, the only way out of the trap is to compute a1 +a4 +a7 +...+a3k+1 +...+a8026. Give, as the answer, the sum of the numerator and the denominator of the result reduced to lowest terms.


**Topic:** [[topic_algebra|Algebra]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]], [[method_ricorsione|Recursion]], [[method_simmetria|Using symmetry]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Algebra e Analisi|Algebra and analysis]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q17" data-atom="q17" data-title="Quesito 17" data-tags="topic_algebra,topic_aritmetica,method_backward,method_estremalita,method_casework,skill_modellizzazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Minimo minuti con possibilita di raddoppio velocita*

> Corsa contro il tempo
> [30]
> Numeruto deve accorrere per salvare la sua compagna Otenusa, prigioniera a 265 mat-cho da lui. Numeruto
> può decidere, sin dalla partenza, se continuare a correre oppure spendere un minuto per evocare uno spirito
> che gli raddoppia la velocità, ma tra una invocazione e l’altra deve percorrere almeno 1 mat-cho. Se all’inizio la sua velocità è di 1 mat-cho al minuto, quanti minuti ci metterà al minimo per arrivare da Otenusa?
> Dare come soluzione il numeratore della frazione ridotta ai minimi termini.

**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_backward|Ragionamento all'indietro]], [[method_estremalita|Principio di estremalita]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]], [[Aritmetica e Teoria dei Numeri]]
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Minimum number of minutes to cover 265 mat-cho if speed may be doubled, at a cost of one minute, with at least 1 mat-cho between summons*

> A race against time
> [30]
> Numeruto must hurry to save his companion Otenusa, held prisoner 265 mat-cho away from him. From the very start he may choose whether to keep running or to spend one minute summoning a spirit that doubles his speed, but between one summons and the next he must cover at least 1 mat-cho. If his speed at the beginning is 1 mat-cho per minute, what is the least number of minutes he will take to reach Otenusa? Give, as the answer, the numerator of the fraction in lowest terms.


**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_backward|Working backwards]], [[method_estremalita|Extremal principle]], [[method_casework|Case analysis]]
**Abilita:** [[skill_modellizzazione|Modelling / translating the wording]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q18" data-atom="q18" data-title="Quesito 18" data-tags="topic_combinatoria,topic_aritmetica,method_conteggio,method_grafi,method_fattorizzazione,skill_conteggio_sistematico,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Numero divisori del numero di mazzi mateninja magici*

> Un mazzo truccato
> [40]
> Il classico mazzo mateninja è composto da 16 carte, contrassegnate da un numero tra 1 , 2 , 3 , 4 e da
> un simbolo tra ♥, ♣, ♦, ♠(in modo che per ogni accoppiata numero-simbolo ci sia una carta). Un mazzo
> mateninja diventa magico se carte adiacenti hanno valori adiacenti (il 4 viene considerato adiacente all’ 1
> e viceversa, un valore non è adiacente a se stesso). Quanti sono i possibili mazzi mateninja magici? Dare
> come risposta il numero di tutti i divisori positivi del numero di mazzi magici.

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_grafi|Teoria dei grafi]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Aritmetica e Teoria dei Numeri]]
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Number of positive divisors of the number of magic mateninja decks*

> A stacked deck
> [40]
> The classic mateninja deck consists of 16 cards, each marked with a number among 1, 2, 3, 4 and a symbol among ♥, ♣, ♦, ♠ (so that there is one card for every number–symbol pair). A mateninja deck becomes magic if adjacent cards have adjacent values (4 is regarded as adjacent to 1 and vice versa; a value is not adjacent to itself). How many magic mateninja decks are there? Give, as the answer, the number of positive divisors of the number of magic decks.


**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_grafi|Graph theory]], [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q19" data-atom="q19" data-title="Quesito 19" data-tags="topic_probabilita,topic_geometria_piana,topic_trigonometria,method_trigonometria,method_simmetria,skill_ragionamento_geometrico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Valore medio del quadrato distanza tra due punti sul bordo*

> L’arena
> [50]
> L’arena per gli scontri di abilità tra mateninja ha la forma di un cerchio di raggio 10 mat-ken. Se due ninja
> si posizionano a caso, indipendentemente l’uno dall’altro, su due punti posti sul bordo dell’arena, qual è il
> valore medio del quadrato della distanza tra i due?
> 
> Pag. 4 di 4 – Gara a Squadre 2007 – Gara del pubblico– Testi dei problemi

**Topic:** [[topic_probabilita|Probabilita e statistica]], [[topic_geometria_piana|Geometria piana]], [[topic_trigonometria|Trigonometria]]
**Metodo:** [[method_trigonometria|Tecniche trigonometriche]], [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Geometria]]
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Mean value of the square of the distance between two points chosen at random on the boundary of a circle*

> The arena
> [50]
> The arena for contests of skill between mateninja is a circle of radius 10 mat-ken. If two ninja take up positions at random, independently of each other, at two points on the boundary of the arena, what is the mean value of the square of the distance between them?


**Topic:** [[topic_probabilita|Probability and statistics]], [[topic_geometria_piana|Plane geometry]], [[topic_trigonometria|Trigonometry]]
**Metodo:** [[method_trigonometria|Trigonometric techniques]], [[method_simmetria|Using symmetry]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Geometria|Geometry]]



<span class="atom-split" id="q20" data-atom="q20" data-title="Quesito 20" data-tags="topic_combinatoria,topic_aritmetica,method_conteggio,method_estremalita,method_casework,skill_casework_accurato,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Massimo numero turni del gioco della palla (permutazioni)*

> Ricreazione
> [60]
> La scuola per mateninja è dura, ma per fortuna ogni tanto ci sono momenti di distensione. Oggi i 31 piccoli
> studenti di mateninjutsu giocano a palla con le seguenti regole. Ogni giocatore decide un altro giocatore,
> differente da se stesso, in modo che nessuna persona sia scelta più di una volta. A ognuno poi viene data
> una palla con sopra scritto il proprio nome. A questo punto il gioco inizia e a ogni turno ogni studente passa
> la palla al compagno da lui scelto. Il gioco finisce quando a ogni mateninja torna la palla col proprio nome.
> Quanti turni dura al massimo il gioco?

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_estremalita|Principio di estremalita]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Aritmetica e Teoria dei Numeri]]
**Fonte:** [apri PDF p.4](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Maximum number of turns of the ball game on 31 students*

> Recreation
> [60]
> School for mateninja is hard, but fortunately there is the occasional moment of relaxation. Today the 31 young students of mateninjutsu are playing ball, with the following rules. Each player chooses another player, different from himself, in such a way that no person is chosen more than once. Each is then given a ball with his own name written on it. The game then begins, and at every turn each student passes the ball to the companion he has chosen. The game ends when every mateninja again holds the ball with his own name. What is the maximum number of turns the game can last?


**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_estremalita|Extremal principle]], [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q21" data-atom="q21" data-title="Quesito 21" data-tags="topic_geometria_piana,method_coordinate,method_trigonometria,skill_ragionamento_geometrico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Lunghezza CD in quadrilatero ciclico con AC diametro*

> In trappola
> [65]
> Numeruto è circondato da quattro mateninja del villaggio del Binomio. I quattro mateninja avversari sono ai
> vertici di un quadrilatero non degenere ABCD inscritto in una circonferenza. La diagonale AC è un diametro
> ed è lunga 2 mat-cho. Inoltre, indicato con P il punto di intersezione tra le diagonali, si sa che il segmento
> PC è lungo 2
> 5. Sapendo che AB = BD, determinare la lunghezza di CD. Dare come soluzione il numeratore
> della frazione ai minimi termini.

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]], [[method_trigonometria|Tecniche trigonometriche]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Fonte:** [apri PDF p.4](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Length of CD in a cyclic quadrilateral with AC a diameter; PC is a broken extraction*

> Trapped
> [65]
> Numeruto is surrounded by four mateninja from the village of Binomio. The four opponents stand at the vertices of a non-degenerate quadrilateral ABCD inscribed in a circle. The diagonal AC is a diameter, and it is 2 mat-cho long. Moreover, if P is the intersection of the diagonals, the segment PC has length
> 2
> 5.
> Given that AB = BD, find the length of CD. Give, as the answer, the numerator of the fraction in lowest terms.


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_coordinate|Coordinate method]], [[method_trigonometria|Trigonometric techniques]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q22" data-atom="q22" data-title="Quesito 22" data-tags="topic_aritmetica,topic_combinatoria,method_backward,method_estremalita,method_fattorizzazione,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Minimo L per catena di addizione che raggiunge 12509*

> Di mateninja e rospi
> [70]
> Numeruto è impegnato nella complessa evocazione del saggio mega-rospo gigante. Una catena di evocazioni per un intero N è una sequenza di interi a0, a1, . . . , aL dove a0 = 1, aL = N e ogni elemento (ad eccezione
> di a0) è somma di due elementi, non necessariamente distinti, che lo precedono. Qual è il minimo valore di
> L per cui una catena di evocazioni dia aL = 12509?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_backward|Ragionamento all'indietro]], [[method_estremalita|Principio di estremalita]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF p.4](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Least L for which an addition chain reaches 12509*

> Of mateninja and toads
> [70]
> Numeruto is engaged in the complex summoning of the wise giant mega-toad. A chain of summonings for an integer N is a sequence of integers a0, a1, . . . , aL in which a0 = 1, aL = N, and every term except a0 is the sum of two earlier terms, not necessarily distinct. What is the least value of L for which a chain of summonings has aL = 12509?


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_backward|Working backwards]], [[method_estremalita|Extremal principle]], [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q23" data-atom="q23" data-title="Quesito 23" data-tags="topic_algebra,topic_disuguaglianze,method_disuguaglianze,method_fattorizzazione,method_estremalita,method_casework,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Massimo di f(a,b,c,d) con vincolo quadratico (interi positivi)*

> Questione di misure
> [70]
> La quantità di forza vitale di cui Numeruto necessita per la sua tecnica superiore di moltiplicazione deve
> essere attentamente calibrata, pena il fallimento della tecnica. Numeruto deve trovare il massimo della
> funzione
> f(a,b,c,d) = 2bd −d2 −b2 +100a−100c+280,
> al variare di a, b, c, d tra gli interi positivi che verificano
> (a+b)2 +2a+b = (c+d)2 +2c+d.
> Quanto vale?

**Topic:** [[topic_algebra|Algebra]], [[topic_disuguaglianze|Disuguaglianze]]
**Metodo:** [[method_disuguaglianze|Disuguaglianze classiche]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]], [[method_estremalita|Principio di estremalita]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]]
**Fonte:** [apri PDF p.4](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Maximum of f(a, b, c, d) over positive integers satisfying the given quadratic constraint; the formulae are a broken extraction*

> A question of measurements
> [70]
> The amount of vital force Numeruto needs for his higher multiplication technique must be carefully calibrated, or the technique fails. Numeruto must find the maximum of the function
> $f(a,b,c,d)=2bd-d^{2}-b^{2}+100a-100c+280$,
> as a, b, c, d range over the positive integers satisfying
> $(a+b)^{2}+2a+b=(c+d)^{2}+2c+d$.
> What is that maximum?


**Topic:** [[topic_algebra|Algebra]], [[topic_disuguaglianze|Inequalities]]
**Metodo:** [[method_disuguaglianze|Classical inequalities]], [[method_fattorizzazione|Factorisation / algebraic manipulation]], [[method_estremalita|Extremal principle]], [[method_casework|Case analysis]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q24" data-atom="q24" data-title="Quesito 24" data-tags="topic_algebra,method_fattorizzazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Valore di a^2 b+b^2 c+c^2 a per radici di x^3-10x^2-25x+125*

> L’occhio polinomiale
> [80]
> Una capacità innata del clan di Sekante permette di valutare nel tempo di un istante ogni combinazione
> delle radici di un polinomio. Oggi Sekante ha scoperto di possedere anche lui questa abilità. Infatti, se
> a > b > c sono le tre radici del polinomio x3 −10x2 −25x+125, egli ha subito calcolato il valore esatto di
> a2b+b2c+c2a. Qual è questo valore?

**Topic:** [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]]
**Fonte:** [apri PDF p.4](https://drive.google.com/file/d/1b3GNv_qXRtiTyNSAGgeyLh-h0MsN8kSh/view)


<div class="qlang-split" data-lang="en"></div>


*Value of a2b+b2c+c2a for the roots of x3 −10x2 −25x+125; tokens copied, not rewritten*

> The polynomial eye
> [80]
> An inborn gift of Sekante's clan is the ability to evaluate, in an instant, any combination of the roots of a polynomial. Today Sekante has discovered that he too has this gift. Indeed, if a > b > c are the three roots of the polynomial x3 −10x2 −25x+125, he immediately computed the exact value of a2b+b2c+c2a. What is that value?

**Topic:** [[topic_algebra|Algebra]]
**Method:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Skill:** [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]]
